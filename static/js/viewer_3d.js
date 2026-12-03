/** Complete revision-bound Gaussian preview: supports multi-scene switching with full SH3, no sampling or LOD. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SparkRenderer, SplatMesh } from '../vendor/spark-2.4.0/spark.module.js';

let renderer, scene, camera, controls, mesh, spark, manifest, initialPose, resizeFn;
let engineReady = false;
let loadToken = 0;
let activeAbort = null;

const byId = id => document.getElementById(id);
const status = text => {
  const el = byId('webgl-loading-text');
  if (el) el.textContent = text;
};
const setControlsDisabled = disabled => {
  document.querySelectorAll('[data-viewer-control]').forEach(button => {
    button.disabled = disabled;
  });
};

function restoreCamera() {
  if (!initialPose || !controls || !camera) return;
  const damping = controls.enableDamping;
  controls.enableDamping = false;
  controls.autoRotate = false;
  controls.update(); // Clear OrbitControls' residual rotation/pan/zoom deltas.
  camera.position.copy(initialPose.position);
  camera.quaternion.copy(initialPose.quaternion);
  camera.up.copy(initialPose.up);
  controls.target.copy(initialPose.target);
  controls.update();
  controls.enableDamping = damping;
  byId('btn-auto-rotate')?.setAttribute('aria-pressed', 'false');
}

function setCamera(source, focusDistance) {
  const c2w = new THREE.Matrix4().set(...source.C2W.flat());
  // OpenCV x-right/y-down/z-forward -> Three camera x-right/y-up/z-back.
  const threeCamera = c2w.clone().multiply(new THREE.Matrix4().makeScale(1, -1, -1));
  camera.position.setFromMatrixPosition(threeCamera);
  camera.quaternion.setFromRotationMatrix(threeCamera);
  camera.up.setFromMatrixColumn(threeCamera, 1).normalize();
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  controls.target.copy(camera.position).addScaledVector(forward, focusDistance);
  const k = source.K_3x3, W = source.width, H = source.height;
  // Spark clips projected centers at the CUDA center cutoff recorded for
  // this revision. Native camera intrinsics determine the x/y coefficients.
  const near = manifest.renderer.effective_center_near, far = source.zfar;
  if (!Number.isFinite(near) || !Number.isFinite(far) || near <= 0 || near >= far)
    throw new Error('模型清单中的近远裁剪范围无效');
  camera.near = near;
  camera.far = far;
  camera.fov = 2 * Math.atan(H / (2 * k[1][1])) * 180 / Math.PI;
  camera.aspect = W / H;
  // Preserve calibrated intrinsics; the responsive viewport keeps the native aspect.
  camera.projectionMatrix.set(
    2 * k[0][0] / W, 0, 1 - 2 * k[0][2] / W, 0,
    0, 2 * k[1][1] / H, 2 * k[1][2] / H - 1, 0,
    0, 0, -(far + near) / (far - near), -2 * far * near / (far - near),
    0, 0, -1, 0
  );
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  initialPose = {
    position: camera.position.clone(),
    quaternion: camera.quaternion.clone(),
    up: camera.up.clone(),
    target: controls.target.clone()
  };
  controls.autoRotate = false;
  byId('btn-auto-rotate')?.setAttribute('aria-pressed', 'false');
  controls.update();
}

function ensureEngine(container, initialManifest) {
  if (engineReady) return;
  renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('此查看器需要支持 WebGL 2 的浏览器。');
  renderer.setPixelRatio(1);
  // Spark's shader already treats trained SH RGB as display/sRGB values.
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    const overlay = byId('webgl-loading-overlay');
    if (overlay) overlay.hidden = false;
    status('显卡上下文已丢失，请刷新页面重新载入。');
  });
  container.prepend(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera();
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotateSpeed = 0.35;
  controls.minDistance = 0.02;
  controls.maxDistance = 20;
  resizeFn = () => {
    if (!manifest) return;
    const availableW = container.clientWidth;
    const availableH = container.clientHeight;
    const ratio = manifest.camera.width / manifest.camera.height;
    const width = Math.max(1, Math.floor(Math.min(availableW, availableH * ratio)));
    const height = Math.max(1, Math.floor(width / ratio));
    renderer.setSize(width, height);
  };
  new ResizeObserver(resizeFn).observe(container);
  spark = new SparkRenderer({
    renderer,
    enableLod: false,
    sortRadial: false,
    accumExtSplats: true,
    preBlurAmount: 0.3,
    blurAmount: 0,
    clipXY: initialManifest.renderer.clip_xy
  });
  scene.add(spark);
  engineReady = true;
}

function disposeCurrentMesh() {
  if (!mesh) return;
  try { scene?.remove(mesh); } catch {}
  try { mesh.dispose?.(); } catch {}
  mesh = null;
}

async function loadScene(manifestUrlOverride, expectedRevisionOverride) {
  if (location.protocol === 'file:') {
    throw new Error('请通过 HTTP 本地服务器打开网页，例如 python -m http.server 8765。');
  }
  const container = byId('webgl-canvas-container');
  const overlay = byId('webgl-loading-overlay');
  const loadBtn = byId('load-viewer');

  const token = ++loadToken;
  if (activeAbort) {
    try { activeAbort.abort(); } catch {}
  }
  const abortController = new AbortController();
  activeAbort = abortController;
  const { signal } = abortController;

  if (overlay) overlay.hidden = false;
  if (loadBtn) { loadBtn.hidden = true; loadBtn.disabled = true; }
  setControlsDisabled(true);

  const targetManifestStr = manifestUrlOverride || container.dataset.manifestUrl;
  const targetRevision = expectedRevisionOverride || container.dataset.modelRevision;
  const manifestUrl = targetManifestStr
    ? new URL(targetManifestStr, document.baseURI)
    : new URL('../models/stjohann_20261111_nearclip_fix/manifest.json', import.meta.url);

  status('正在读取场景模型清单…');
  const response = await fetch(manifestUrl, { signal });
  if (token !== loadToken) return null;
  if (!response.ok) throw new Error(`模型清单载入失败（${response.status}）`);

  const nextManifest = await response.json();
  if (token !== loadToken) return null;

  if (!Number.isSafeInteger(nextManifest.primitive_count) || nextManifest.primitive_count < 1
      || nextManifest.sh_degree !== 3 || nextManifest.sampling || nextManifest.lod
      || !/^[a-f0-9]{64}$/.test(nextManifest.sha256)
      || !Number.isSafeInteger(nextManifest.bytes) || nextManifest.bytes < 1) {
    throw new Error('模型清单不符合完整 SH3 / 无采样要求');
  }
  const revision = nextManifest.revision_id || nextManifest.input_version;
  if (!revision || (targetRevision && targetRevision !== revision)) {
    throw new Error('查看器所选 revision 与模型清单不一致');
  }

  ensureEngine(container, nextManifest);
  renderer.setAnimationLoop(null);
  disposeCurrentMesh();

  manifest = nextManifest;
  scene.background = new THREE.Color().setRGB(...manifest.camera.background_rgb, THREE.SRGBColorSpace);
  renderer.domElement.setAttribute('aria-label', `完整 ${manifest.scene} ${revision} Gaussian Splat 交互视图`);
  setCamera(manifest.camera, manifest.initial_focus_distance);
  resizeFn();

  if (!globalThis.crypto?.subtle) {
    throw new Error('模型哈希校验需要 HTTPS 或 localhost 安全上下文。');
  }

  let bytes;
  if (Array.isArray(manifest.model_chunks) && manifest.model_chunks.length > 0) {
    const isGzip = manifest.chunk_encoding === 'gzip';
    const totalWire = Number.isSafeInteger(manifest.compressed_bytes) && manifest.compressed_bytes > 0
      ? manifest.compressed_bytes : manifest.bytes;
    if (isGzip && typeof DecompressionStream !== 'function') {
      throw new Error('当前浏览器不支持原生 Gzip 流式解压，请升级至新版 Chrome / Edge / Safari / Firefox。');
    }
    status(`正在载入 ${manifest.scene} 完整 PLY · ${(totalWire / 1e6).toFixed(1)} MB…`);
    let wireLoaded = 0;
    const chunkUrls = manifest.model_chunks.map(c => new URL(c, manifestUrl));
    const rawStream = new ReadableStream({
      async start(controller) {
        try {
          for (const url of chunkUrls) {
            const resp = await fetch(url, { signal });
            if (!resp.ok) throw new Error(`模型分片载入失败（${resp.status}）`);
            if (!resp.body) throw new Error('浏览器不支持模型流式读取');
            const r = resp.body.getReader();
            while (true) {
              const { value, done } = await r.read();
              if (token !== loadToken) {
                try { await r.cancel(); } catch {}
                controller.close();
                return;
              }
              if (done) break;
              wireLoaded += value.length;
              status(`${manifest.scene} · 完整 PLY · ${(wireLoaded / 1e6).toFixed(1)} / ${(totalWire / 1e6).toFixed(1)} MB（${Math.min(100, Math.round(wireLoaded / totalWire * 100))}%）`);
              controller.enqueue(value);
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      }
    });
    const outStream = isGzip ? rawStream.pipeThrough(new DecompressionStream('gzip')) : rawStream;
    bytes = new Uint8Array(manifest.bytes);
    const outReader = outStream.getReader();
    let loaded = 0;
    while (true) {
      const { value, done } = await outReader.read();
      if (token !== loadToken) {
        try { await outReader.cancel(); } catch {}
        return null;
      }
      if (done) break;
      if (loaded + value.length > bytes.length) throw new Error('模型字节数超过资产清单');
      bytes.set(value, loaded);
      loaded += value.length;
    }
    if (loaded !== manifest.bytes) throw new Error(`模型字节数与资产清单不符（${loaded} / ${manifest.bytes}）`);
  } else {
    status(`正在载入 ${manifest.scene} 完整 PLY · ${(manifest.bytes / 1e6).toFixed(1)} MB…`);
    const modelResponse = await fetch(new URL(manifest.model_url, manifestUrl), { signal });
    if (token !== loadToken) return null;
    if (!modelResponse.ok) throw new Error(`模型载入失败（${modelResponse.status}）`);

    bytes = new Uint8Array(manifest.bytes);
    if (!modelResponse.body) throw new Error('浏览器不支持模型流式读取');
    const reader = modelResponse.body.getReader();
    let loaded = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (token !== loadToken) {
        try { await reader.cancel(); } catch {}
        return null;
      }
      if (done) break;
      if (loaded + value.length > bytes.length) throw new Error('模型字节数超过资产清单');
      bytes.set(value, loaded);
      loaded += value.length;
      status(`${manifest.scene} · 完整 PLY · ${(loaded / 1e6).toFixed(1)} / ${(manifest.bytes / 1e6).toFixed(1)} MB（${Math.round(loaded / manifest.bytes * 100)}%）`);
    }
    if (loaded !== manifest.bytes) throw new Error('模型字节数与资产清单不符');
  }

  status(`正在核对 ${manifest.scene} 模型 SHA-256…`);
  const hash = Array.from(
    new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    b => b.toString(16).padStart(2, '0')
  ).join('');
  if (token !== loadToken) return null;
  if (hash !== manifest.sha256) throw new Error('模型 SHA-256 与本 revision 清单不符');

  status(`${manifest.scene} 哈希通过，正在解码完整 SH3…`);
  const nextMesh = new SplatMesh({
    fileBytes: bytes,
    fileName: manifest.model_url,
    extSplats: true,
    lod: false,
    enableLod: false,
    onProgress: event => {
      if (token === loadToken && event.lengthComputable && event.total > 0) {
        status(`${manifest.scene} · 解码 PLY · ${(event.loaded / 1e6).toFixed(1)} / ${(event.total / 1e6).toFixed(1)} MB（${Math.round(event.loaded / event.total * 100)}%）`);
      }
    }
  });
  await nextMesh.initialized;
  if (token !== loadToken) {
    try { nextMesh.dispose?.(); } catch {}
    return null;
  }

  const numSh = nextMesh.extSplats?.getNumSh();
  if (nextMesh.numSplats !== manifest.primitive_count || numSh !== 3) {
    try { nextMesh.dispose?.(); } catch {}
    throw new Error(`载入校验失败：${nextMesh.numSplats} 个高斯，SH${numSh}`);
  }

  mesh = nextMesh;
  scene.add(mesh);
  mesh.maxSh = 3;
  mesh.updateGenerator();
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });

  if (overlay) overlay.hidden = true;
  const runtimeEl = byId('viewer-runtime-status');
  if (runtimeEl) {
    runtimeEl.textContent = `${manifest.scene} · ${revision} · ${mesh.numSplats.toLocaleString('en-US')} 个高斯 · SH${numSh} · SHA-256 通过 · LOD 关闭`;
  }
  setControlsDisabled(false);

  window.GSViewer = {
    resetView: restoreCamera,
    toggleAutoRotate() {
      controls.autoRotate = !controls.autoRotate;
      byId('btn-auto-rotate')?.setAttribute('aria-pressed', String(controls.autoRotate));
    },
    async fullscreen() {
      const target = byId('gaussian-viewer-card') || byId('webgl-canvas-container');
      if (document.fullscreenElement) await document.exitFullscreen();
      else await target.requestFullscreen();
    },
    switchScene(nextUrl, nextRev) {
      return switchGaussianScene(nextUrl, nextRev);
    },
    getInfo: () => ({
      scene: manifest.scene,
      primitiveCount: mesh.numSplats,
      shDegree: numSh,
      enableLod: spark.enableLod,
      modelTransformIdentity: mesh.matrix.equals(new THREE.Matrix4()),
      sourceSha256: manifest.sha256,
      renderer: 'Spark 2.4.0',
      cameraName: manifest.camera.name,
      revisionId: revision,
      modelHashVerified: hash === manifest.sha256,
      sourceProjectionNear: manifest.camera.znear,
      effectiveCenterNear: camera.near,
      clipXY: spark.clipXY,
      projectionMatrix: camera.projectionMatrix.toArray(),
      position: camera.position.toArray(),
      target: controls.target.toArray()
    })
  };
  return window.GSViewer;
}

export async function switchGaussianScene(manifestUrl, expectedRevision) {
  try {
    return await loadScene(manifestUrl, expectedRevision);
  } catch (error) {
    if (error?.name === 'AbortError') return null;
    renderer?.setAnimationLoop(null);
    console.error('Gaussian viewer:', error);
    status(error.message || 'Gaussian 模型未能载入');
    const overlay = byId('webgl-loading-overlay');
    if (overlay) overlay.hidden = false;
    const loadBtn = byId('load-viewer');
    if (loadBtn) { loadBtn.hidden = false; loadBtn.disabled = false; }
    throw error;
  }
}

export function initGaussianViewer(manifestUrl, expectedRevision) {
  return switchGaussianScene(manifestUrl, expectedRevision);
}
