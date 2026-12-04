/* SLiM-GS · Interactive Flagship Project Page Controller */
(() => {
  'use strict';

  const SHOWCASE = 'static/images/v10_showcase';

  /* ==================== 1. VERIFIED DATA ==================== */
  const COMPLEMENTARY_SCENES = {
    europa_B0: {
      label: 'europa · View B0',
      tag: 'Occluded Submap A recovered cleanly by SLiM-GS',
      weak: 'SubmapA',
      defaultLeft: 'SubmapA',
      roi: { x: 0.44, y: 0.44 },
      metrics: {
        SubmapA:       { psnr: 8.83,  lpips: 0.665, label: 'Submap A Only (Degraded)' },
        SubmapB:       { psnr: 21.09, lpips: 0.228, label: 'Submap B Only' },
        NanoGS:        { psnr: 9.63,  lpips: 0.615, label: 'NanoGS (50%)' },
        FlexGaussian:  { psnr: 9.30,  lpips: 0.651, label: 'FlexGaussian (50%)' },
        PUP3DGS:       { psnr: 19.27, lpips: 0.292, label: 'PUP 3D-GS (50%)' },
        LightGaussian: { psnr: 19.36, lpips: 0.285, label: 'LightGaussian (50%)' },
        Ours:          { psnr: 19.46, lpips: 0.283, label: 'Ours · SLiM-GS' },
        GT:            { psnr: null,  lpips: null,  label: 'Real Photo (GT)' },
      }
    },
    europa_A1: {
      label: 'europa · View A1',
      tag: 'Smeared right facade in Submap B recovered cleanly',
      weak: 'SubmapB',
      defaultLeft: 'SubmapB',
      roi: { x: 0.72, y: 0.48 },
      metrics: {
        SubmapA:       { psnr: 19.21, lpips: 0.282, label: 'Submap A Only' },
        SubmapB:       { psnr: 13.83, lpips: 0.431, label: 'Submap B Only (Smeared)' },
        NanoGS:        { psnr: 14.96, lpips: 0.386, label: 'NanoGS (50%)' },
        FlexGaussian:  { psnr: 15.20, lpips: 0.391, label: 'FlexGaussian (50%)' },
        PUP3DGS:       { psnr: 17.19, lpips: 0.301, label: 'PUP 3D-GS (50%)' },
        LightGaussian: { psnr: 17.38, lpips: 0.293, label: 'LightGaussian (50%)' },
        Ours:          { psnr: 17.42, lpips: 0.295, label: 'Ours · SLiM-GS' },
        GT:            { psnr: null,  lpips: null,  label: 'Real Photo (GT)' },
      }
    },
    lwp_B0: {
      label: 'lwp · View B0',
      tag: 'Foreground haze & floaters in Submap A removed',
      weak: 'SubmapA',
      defaultLeft: 'SubmapA',
      roi: { x: 0.26, y: 0.62 },
      metrics: {
        SubmapA:       { psnr: 11.04, lpips: 0.525, label: 'Submap A Only (Blurry/Floater)' },
        SubmapB:       { psnr: 21.39, lpips: 0.326, label: 'Submap B Only' },
        NanoGS:        { psnr: 14.71, lpips: 0.457, label: 'NanoGS (50%)' },
        FlexGaussian:  { psnr: 14.48, lpips: 0.456, label: 'FlexGaussian (50%)' },
        PUP3DGS:       { psnr: 19.42, lpips: 0.347, label: 'PUP 3D-GS (50%)' },
        LightGaussian: { psnr: 19.60, lpips: 0.347, label: 'LightGaussian (50%)' },
        Ours:          { psnr: 19.80, lpips: 0.345, label: 'Ours · SLiM-GS' },
        GT:            { psnr: null,  lpips: null,  label: 'Real Photo (GT)' },
      }
    },
    stjohann_A1: {
      label: 'stjohann · View A1',
      tag: 'Blurred stonework in Submap B restored crisply',
      weak: 'SubmapB',
      defaultLeft: 'SubmapB',
      roi: { x: 0.40, y: 0.45 },
      metrics: {
        SubmapA:       { psnr: 16.44, lpips: 0.260, label: 'Submap A Only' },
        SubmapB:       { psnr: 13.00, lpips: 0.453, label: 'Submap B Only (Blurred)' },
        NanoGS:        { psnr: 12.66, lpips: 0.541, label: 'NanoGS (43% cut)' },
        FlexGaussian:  { psnr: 13.22, lpips: 0.451, label: 'FlexGaussian (43% cut)' },
        PUP3DGS:       { psnr: 16.15, lpips: 0.307, label: 'PUP 3D-GS' },
        LightGaussian: { psnr: 16.04, lpips: 0.354, label: 'LightGaussian' },
        Ours:          { psnr: 16.01, lpips: 0.311, label: 'Ours · SLiM-GS' },
        GT:            { psnr: null,  lpips: null,  label: 'Real Photo (GT)' },
      }
    },
    stjohann_B0: {
      label: 'stjohann · View B0',
      tag: 'Tower smoke artifact in Submap A eliminated',
      weak: 'SubmapA',
      defaultLeft: 'SubmapA',
      roi: { x: 0.38, y: 0.42 },
      metrics: {
        SubmapA:       { psnr: 12.37, lpips: 0.358, label: 'Submap A Only (Smoky)' },
        SubmapB:       { psnr: 16.04, lpips: 0.176, label: 'Submap B Only' },
        NanoGS:        { psnr: 13.83, lpips: 0.331, label: 'NanoGS' },
        FlexGaussian:  { psnr: 13.45, lpips: 0.315, label: 'FlexGaussian' },
        PUP3DGS:       { psnr: 15.56, lpips: 0.192, label: 'PUP 3D-GS' },
        LightGaussian: { psnr: 16.09, lpips: 0.194, label: 'LightGaussian' },
        Ours:          { psnr: 15.72, lpips: 0.189, label: 'Ours · SLiM-GS' },
        GT:            { psnr: null,  lpips: null,  label: 'Real Photo (GT)' },
      }
    }
  };

  // Verified 5-Scene Benchmark Data
  const BENCH_TABLES = {
    mean5: {
      note: 'Equal-weight means across all 5 NeRF-OSR scenes (lk2, stjohann, stjacob, europa, lwp) at exact matched budgets (mean 48.6% reduction; 674,271 primitives).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'A-SSIM ↑', 'Shared Warp* ↓', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, true, false, false, false],
      rows: [
        { name: 'Concatenation (full, 1.31M)', vals: [14.62, 0.4195, 0.6273, 0.0268, 942.6, 3.97], ref: true },
        { name: 'NanoGS (ECCV\'26)',           vals: [14.33, 0.4635, 0.5975, 0.0276, 557.3, 2.22] },
        { name: 'FlexGaussian (ACM MM\'25)',   vals: [14.62, 0.4218, 0.6267, 0.0265, 595.8, 2.69] },
        { name: 'PUP 3D-GS (CVPR\'25)',        vals: [15.73, 0.3625, 0.6719, 0.0262, 590.0, 2.71] },
        { name: 'LightGaussian (NeurIPS\'24)', vals: [15.77, 0.3735, 0.6750, 0.0320, 745.3, 4.08] },
        { name: 'SLiM-GS (Ours)',     vals: [15.81, 0.3613, 0.6751, 0.0256, 544.8, 2.22], ours: true },
      ]
    },
    europa: {
      note: 'Zero-retuning generalization scene: europa (720,093 primitives; exact 50.0% reduction from 1.44M concatenation).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'A-SSIM ↑', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, true, false, false],
      rows: [
        { name: 'Concatenation (1.44M)', vals: [13.73, 0.4310, 0.6124, 1163.9, 5.72], ref: true },
        { name: 'NanoGS',                vals: [13.84, 0.4162, 0.6116, 605.3, 2.75] },
        { name: 'FlexGaussian',          vals: [13.74, 0.4302, 0.6124, 668.5, 3.49] },
        { name: 'PUP 3D-GS',             vals: [16.00, 0.3674, 0.6616, 656.6, 3.44] },
        { name: 'LightGaussian',         vals: [16.06, 0.3625, 0.6663, 651.1, 3.47] },
        { name: 'SLiM-GS (Ours)', vals: [16.12, 0.3679, 0.6645, 595.3, 2.67], ours: true },
      ]
    },
    lwp: {
      note: 'Zero-retuning generalization scene: lwp (596,754 primitives; exact 50.0% reduction from 1.19M concatenation).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'A-SSIM ↑', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, true, false, false],
      rows: [
        { name: 'Concatenation (1.19M)', vals: [12.70, 0.5648, 0.5110, 1058.5, 5.16], ref: true },
        { name: 'NanoGS',                vals: [12.70, 0.5716, 0.5092, 542.1, 2.52] },
        { name: 'FlexGaussian',          vals: [12.73, 0.5657, 0.5095, 585.1, 3.17] },
        { name: 'PUP 3D-GS',             vals: [13.18, 0.5460, 0.5230, 572.1, 3.08] },
        { name: 'LightGaussian',         vals: [13.16, 0.5398, 0.5250, 580.4, 3.21] },
        { name: 'SLiM-GS (Ours)', vals: [13.27, 0.5449, 0.5264, 533.1, 2.53], ours: true },
      ]
    },
    lk2: {
      note: 'Core scene: lk2 (514,428 primitives; 50.5% cut; 43.2% shared trajectory coverage).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'Shared Warp ↓', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, false, false, false],
      rows: [
        { name: 'NanoGS',                vals: [16.07, 0.4387, 0.0260, 423.0, 1.34] },
        { name: 'FlexGaussian',          vals: [16.84, 0.3687, 0.0223, 451.0, 1.69] },
        { name: 'PUP 3D-GS',             vals: [17.70, 0.3216, 0.0223, 449.1, 1.80] },
        { name: 'LightGaussian',         vals: [17.71, 0.3331, 0.0254, 595.0, 3.24] },
        { name: 'SLiM-GS (Ours)', vals: [17.74, 0.3197, 0.0204, 415.3, 1.41], ours: true },
      ]
    },
    stjohann: {
      note: 'Core scene: stjohann (804,870 primitives; 42.7% cut; 49.8% shared trajectory coverage).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'Shared Warp ↓', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, false, false, false],
      rows: [
        { name: 'NanoGS',                vals: [15.04, 0.3272, 0.0190, 682.8, 2.69] },
        { name: 'FlexGaussian',          vals: [15.12, 0.2831, 0.0188, 694.8, 2.80] },
        { name: 'PUP 3D-GS',             vals: [16.36, 0.2020, 0.0162, 701.7, 2.96] },
        { name: 'LightGaussian',         vals: [16.40, 0.2164, 0.0237, 1048.8, 5.56] },
        { name: 'SLiM-GS (Ours)', vals: [16.36, 0.2029, 0.0159, 640.1, 2.52], ours: true },
      ]
    },
    stjacob: {
      note: 'Core scene: stjacob (735,211 primitives; 49.8% cut; 9.5% shared trajectory coverage).',
      cols: ['Method', 'Bi-PSNR ↑', 'A-LPIPS ↓', 'Shared Warp ↓', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, false, false, false, false],
      rows: [
        { name: 'NanoGS',                vals: [13.98, 0.5641, 0.0377, 533.4, 1.82] },
        { name: 'FlexGaussian',          vals: [14.67, 0.4611, 0.0384, 580.0, 2.32] },
        { name: 'PUP 3D-GS',             vals: [15.42, 0.3756, 0.0401, 570.4, 2.26] },
        { name: 'LightGaussian',         vals: [15.55, 0.4155, 0.0469, 851.4, 4.95] },
        { name: 'SLiM-GS (Ours)', vals: [15.54, 0.3711, 0.0406, 539.8, 1.93], ours: true },
      ]
    },
    ablation: {
      note: 'Progressive ablation, angular-regularizer causality (+45.9 MiB isolated VRAM / +19.7% latency without L_ang), and 15k-step Joint 3DGS controls (3-scene means).',
      cols: ['Configuration', 'Bi-PSNR ↑', 'A-SSIM ↑', 'A-LPIPS ↓', 'Peak MiB ↓', 'Render ms ↓'],
      higher: [null, true, true, false, false, false],
      rows: [
        { name: 'Spatial hard crop (0 steps)',          vals: [15.81, 0.7036, 0.3315, 501.1, 1.71] },
        { name: 'Fisher pruning only (0 steps)',        vals: [15.49, 0.6839, 0.3483, 500.9, 1.66] },
        { name: '+ Gauge-aligned SLERP (Stage 2, 0s)',  vals: [15.70, 0.6846, 0.3484, 499.8, 1.65] },
        { name: '+ Balanced refinement (500 steps)',    vals: [16.31, 0.7128, 0.3247, 502.0, 1.68] },
        { name: '+ Refinement w/o L_ang (5,000 steps)', vals: [16.55, 0.7279, 0.2981, 569.8, 2.34] },
        { name: 'Full SLiM-GS (5,000 steps)',  vals: [16.55, 0.7282, 0.2979, 531.8, 1.96], ours: true },
        { name: 'Joint ColorTransfer (Budget, 15k)',    vals: [17.08, 0.7358, 0.3370, 473.2, 1.71], ref: true },
        { name: 'Joint ColorTransfer (Free 945k, 15k)', vals: [16.87, 0.7465, 0.3175, 695.2, 3.01], ref: true },
      ]
    },
    cov: {
      note: 'Stage-2 covariance interpolation operators (0 steps prior to refinement); positions, opacity, SH, and matched pairs are held fixed.',
      cols: ['Covariance Operator', 'Volume Ratio ↓', 'Thickness Ratio ↓', 'Worst-Anchor Angle (°) ↓', 'Solve ms ↓'],
      higher: [null, false, false, false, false],
      rows: [
        { name: 'Covariance arithmetic mean',   vals: [4.15, 2.33, 17.94, 7.54] },
        { name: 'Scale LERP + raw SLERP',       vals: [2.01, 1.51, 28.98, 0.43] },
        { name: 'Factored McCann (OT)',         vals: [1.65, 1.35, 13.80, 40.81] },
        { name: 'Gauge-Aligned SLERP (Ours)',   vals: [1.35, 1.11, 12.07, 4.88], ours: true },
      ]
    }
  };

  /* ==================== 2. HERO AMBIENT GAUSSIAN BOKEH ==================== */
  function initHeroBokeh() {
    const cvs = document.getElementById('hero-bokeh');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    let W = 0, H = 0;
    const splats = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      rx: 45 + Math.random() * 90, ry: 18 + Math.random() * 42,
      ang: Math.random() * Math.PI,
      vx: (Math.random() - 0.5) * 0.00018, vy: (Math.random() - 0.5) * 0.00014,
      va: (Math.random() - 0.5) * 0.0025,
      hue: i % 3 === 0 ? '45, 212, 191' : i % 3 === 1 ? '96, 165, 250' : '245, 158, 11',
      a: 0.05 + Math.random() * 0.07
    }));
    function resize() {
      W = cvs.width = cvs.offsetWidth * Math.min(window.devicePixelRatio || 1, 2);
      H = cvs.height = cvs.offsetHeight * Math.min(window.devicePixelRatio || 1, 2);
    }
    resize();
    window.addEventListener('resize', resize);
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (const s of splats) {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
        s.ang += s.va;
        ctx.save();
        ctx.translate(s.x * W, s.y * H);
        ctx.rotate(s.ang);
        ctx.scale(1, s.ry / s.rx);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s.rx);
        grad.addColorStop(0, `rgba(${s.hue}, ${s.a})`);
        grad.addColorStop(1, `rgba(${s.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, s.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ==================== 3. HERO INTERACTIVE WIPE ==================== */
  function initHeroWipe() {
    let activeKey = 'europa_B0';
    const baseImg = document.getElementById('hero-base-img');
    const leftImg = document.getElementById('hero-left-img');
    const leftWrap = document.getElementById('hero-wipe-left');
    const line = document.getElementById('hero-wipe-line');
    const range = document.getElementById('hero-range');
    const leftTag = document.getElementById('hero-left-tag');
    const rightTag = document.getElementById('hero-right-tag');
    const footNote = document.getElementById('hero-foot-note');

    function setPos(v) {
      leftWrap.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      line.style.left = `${v}%`;
    }
    function loadHero(key) {
      activeKey = key;
      const sc = COMPLEMENTARY_SCENES[key];
      const wk = sc.weak;
      baseImg.src = `${SHOWCASE}/${key}/Ours.webp`;
      leftImg.src = `${SHOWCASE}/${key}/${wk}.webp`;
      leftTag.textContent = `${sc.metrics[wk].label} · ${sc.metrics[wk].psnr.toFixed(2)} dB`;
      rightTag.textContent = `SLiM-GS · ${sc.metrics.Ours.psnr.toFixed(2)} dB`;
      footNote.innerHTML = `${sc.tag} · <code>+${(sc.metrics.Ours.psnr - sc.metrics[wk].psnr).toFixed(2)} dB</code>`;
      document.querySelectorAll('[data-hero-scene]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.heroScene === key)));
    }
    range.addEventListener('input', e => setPos(Number(e.target.value)));
    document.querySelectorAll('[data-hero-scene]').forEach(b =>
      b.addEventListener('click', () => loadHero(b.dataset.heroScene)));
    setPos(48);
    loadHero(activeKey);
  }

  /* ==================== 4. COMPLEMENTARY STUDIO + 3× LOUPE ==================== */
  function initStudio() {
    let scKey = 'europa_B0';
    let leftMethod = 'SubmapA';
    let focus = { x: 0.44, y: 0.44 };

    const baseImg = document.getElementById('studio-base');
    const leftImg = document.getElementById('studio-left');
    const leftWrap = document.getElementById('studio-wipe-left');
    const line = document.getElementById('studio-wipe-line');
    const range = document.getElementById('studio-range');
    const leftTag = document.getElementById('studio-left-tag');
    const rightTag = document.getElementById('studio-right-tag');
    const loupeL = document.getElementById('loupe-left');
    const loupeR = document.getElementById('loupe-right');
    const loupeCapL = document.getElementById('loupe-cap-left');
    const filmstrip = document.getElementById('studio-filmstrip');
    const psnrVal = document.getElementById('delta-psnr');
    const psnrSub = document.getElementById('delta-psnr-sub');
    const lpipsVal = document.getElementById('delta-lpips');
    const lpipsSub = document.getElementById('delta-lpips-sub');

    function updateLoupe() {
      const sc = COMPLEMENTARY_SCENES[scKey];
      const uL = `${SHOWCASE}/${scKey}/${leftMethod}.webp`;
      const uR = `${SHOWCASE}/${scKey}/Ours.webp`;
      const px = `${(focus.x * 100).toFixed(1)}% ${(focus.y * 100).toFixed(1)}%`;
      loupeL.style.backgroundImage = `url('${uL}')`;
      loupeL.style.backgroundSize = '320%';
      loupeL.style.backgroundPosition = px;
      loupeR.style.backgroundImage = `url('${uR}')`;
      loupeR.style.backgroundSize = '320%';
      loupeR.style.backgroundPosition = px;
      loupeCapL.textContent = sc.metrics[leftMethod].label;
    }

    function renderStudio() {
      const sc = COMPLEMENTARY_SCENES[scKey];
      const mL = sc.metrics[leftMethod];
      const mO = sc.metrics.Ours;
      baseImg.src = `${SHOWCASE}/${scKey}/Ours.webp`;
      leftImg.src = `${SHOWCASE}/${scKey}/${leftMethod}.webp`;
      leftTag.textContent = mL.psnr !== null ? `${mL.label} · ${mL.psnr.toFixed(2)} dB` : mL.label;
      rightTag.textContent = `Ours (Fused) · ${mO.psnr.toFixed(2)} dB`;

      if (mL.psnr !== null) {
        const dp = mO.psnr - mL.psnr;
        psnrVal.textContent = `${dp >= 0 ? '+' : ''}${dp.toFixed(2)} dB`;
        psnrSub.textContent = `Ours ${mO.psnr.toFixed(2)} vs ${mL.psnr.toFixed(2)} dB`;
        const dl = mO.lpips - mL.lpips;
        lpipsVal.textContent = `${dl >= 0 ? '+' : ''}${dl.toFixed(3)}`;
        lpipsSub.textContent = `LPIPS ↓ (${mO.lpips.toFixed(3)} vs ${mL.lpips.toFixed(3)})`;
      } else {
        psnrVal.textContent = `${mO.psnr.toFixed(2)} dB`;
        psnrSub.textContent = 'Held-out ground-truth reference';
        lpipsVal.textContent = `${mO.lpips.toFixed(3)}`;
        lpipsSub.textContent = 'Perceptual distance (AlexNet)';
      }

      document.querySelectorAll('[data-studio-scene]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.studioScene === scKey)));
      document.querySelectorAll('[data-studio-method]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.studioMethod === leftMethod)));

      // Rebuild 4-tile filmstrip: SubmapA | SubmapB | Ours | GT
      filmstrip.replaceChildren();
      for (const k of ['SubmapA', 'SubmapB', 'Ours', 'GT']) {
        const fig = document.createElement('figure');
        fig.className = 'film-tile' + (k === sc.weak ? ' degraded' : k === 'Ours' ? ' ours-tile' : '');
        const mk = sc.metrics[k];
        const badge = mk.psnr !== null ? `${mk.psnr.toFixed(2)} dB` : 'Ground Truth';
        fig.innerHTML = `<img src="${SHOWCASE}/${scKey}/${k}.webp" alt="${mk.label}" loading="lazy"><figcaption><b>${k === 'SubmapA' ? 'Submap A Only' : k === 'SubmapB' ? 'Submap B Only' : k === 'Ours' ? 'Ours (Fused)' : 'Real Photo'}</b><code>${badge}</code></figcaption>`;
        fig.addEventListener('click', () => {
          if (k !== 'Ours') { leftMethod = k; renderStudio(); }
          else openLightbox(`${SHOWCASE}/${scKey}/Ours.webp`, `${sc.label} · Ours (SLiM-GS)`);
        });
        filmstrip.append(fig);
      }
      updateLoupe();
    }

    range.addEventListener('input', e => {
      const v = Number(e.target.value);
      leftWrap.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      line.style.left = `${v}%`;
    });
    const stage = document.getElementById('studio-optic');
    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      focus = {
        x: Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width)),
        y: Math.max(0.05, Math.min(0.95, (e.clientY - r.top) / r.height)),
      };
      updateLoupe();
    });

    document.querySelectorAll('[data-studio-scene]').forEach(b =>
      b.addEventListener('click', () => {
        scKey = b.dataset.studioScene;
        leftMethod = COMPLEMENTARY_SCENES[scKey].defaultLeft;
        focus = { ...COMPLEMENTARY_SCENES[scKey].roi };
        renderStudio();
      }));
    document.querySelectorAll('[data-studio-method]').forEach(b =>
      b.addEventListener('click', () => { leftMethod = b.dataset.studioMethod; renderStudio(); }));

    renderStudio();
  }

  /* ==================== 5. INTERACTIVE O(3)->V4 GAUGE PLAYGROUND ==================== */
  function initGaugePlayground() {
    const cvs = document.getElementById('gauge-canvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const slider = document.getElementById('gauge-t');
    const tLabel = document.getElementById('gauge-t-val');
    const playBtn = document.getElementById('gauge-play');
    let mode = 'ours';
    let tVal = 0.5;
    let playing = true;

    const STATS = {
      ours:  { vol: '1.35×', thick: '1.11×', ang: '12.07°', ms: '4.88 ms', good: true },
      raw:   { vol: '2.01×', thick: '1.51×', ang: '28.98°', ms: '0.43 ms', good: false },
      arith: { vol: '4.15×', thick: '2.33×', ang: '17.94°', ms: '7.54 ms', good: false },
    };

    function updateStats() {
      const st = STATS[mode];
      document.getElementById('gs-vol').textContent = st.vol;
      document.getElementById('gs-thick').textContent = st.thick;
      document.getElementById('gs-ang').textContent = st.ang;
      document.getElementById('gs-ms').textContent = st.ms;
      document.querySelectorAll('.g-stat[data-eval]').forEach(el => {
        el.classList.toggle('good', st.good);
        el.classList.toggle('bad', !st.good);
      });
      document.querySelectorAll('[data-gauge-mode]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.gaugeMode === mode)));
    }

    function drawEllipsoid(cx, cy, rx, ry, angle, stroke, fill, normalColor, flipNormal = false) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      // Soft glow
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, Math.max(rx, ry));
      g.addColorStop(0, fill);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 1.15, ry * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wireframe contour + equatorial ribs
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = stroke;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-rx, 0); ctx.lineTo(rx, 0);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Principal normal vector
      const dir = flipNormal ? 1 : -1;
      const nLen = Math.max(46, ry + 34);
      ctx.strokeStyle = normalColor;
      ctx.fillStyle = normalColor;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(0, dir * nLen);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, dir * (nLen + 8));
      ctx.lineTo(-6, dir * (nLen - 4));
      ctx.lineTo(6, dir * (nLen - 4));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cvs.width = cvs.offsetWidth * dpr;
      const H = cvs.height = cvs.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
      const w = cvs.offsetWidth, h = cvs.offsetHeight;

      ctx.clearRect(0, 0, w, h);
      // Subtle engineering grid
      ctx.strokeStyle = 'rgba(148,163,184,0.07)';
      ctx.lineWidth = 1;
      for (let gx = 32; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 32; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      const cx = w * 0.5, cy = h * 0.54;
      const t = tVal;
      const swell = Math.sin(t * Math.PI); // peaks at t=0.5

      // Ghost anchors: Submap A (left-tilted thin surfel) & Submap B (right-tilted thin surfel)
      const angA = -0.22, angB = 0.18;
      ctx.globalAlpha = 0.42;
      drawEllipsoid(cx - 105, cy + 8, 76, 15, angA, '#60a5fa', 'rgba(96,165,250,0.22)', '#60a5fa', false);
      drawEllipsoid(cx + 105, cy + 8, 76, 15, angB, '#f59e0b', 'rgba(245,158,11,0.22)', '#f59e0b', mode === 'raw');
      ctx.globalAlpha = 1;

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#93c5fd'; ctx.textAlign = 'center';
      ctx.fillText('Submap A (s1 ≤ s2 ≤ s3)', cx - 105, cy + 68);
      ctx.fillStyle = '#fcd34d';
      ctx.fillText(mode === 'raw' ? 'Submap B (Permuted / Flipped!)' : 'Submap B (Aligned via V4)', cx + 105, cy + 68);

      // Interpolated center ellipsoid
      let rx, ry, ang, col, fill, label;
      if (mode === 'ours') {
        rx = 82;
        ry = 15 + 2.2 * swell; // 1.11x thin!
        ang = angA * (1 - t) + angB * t;
        col = '#86a7ff'; fill = 'rgba(134,167,255,0.28)';
        label = 'SLiM-GS · Klein-V4 Aligned Surfel (1.11× thickness)';
      } else if (mode === 'raw') {
        // Permuted axes mix long & thin + 180deg false twist
        rx = 82 - 18 * swell;
        ry = 15 + 34 * swell;
        ang = angA * (1 - t) + (angB + Math.PI * 0.62) * t;
        col = '#f87171'; fill = 'rgba(248,113,113,0.32)';
        label = 'Raw SLERP · Permuted Axis Swelling & Normal Twist (1.51× / 28.98°)';
      } else {
        rx = 82 + 24 * swell;
        ry = 15 + 52 * swell;
        ang = angA * (1 - t) + angB * t;
        col = '#fb923c'; fill = 'rgba(251,146,60,0.30)';
        label = 'Arithmetic Mean · Severe Volume Bloat (4.15× volume / 2.33× thick)';
      }

      drawEllipsoid(cx, cy - 10, rx, ry, ang, col, fill, col, false);

      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.fillStyle = col; ctx.textAlign = 'center';
      ctx.fillText(label, cx, 28);
    }

    let phase = 0;
    let gaugeRaf = 0;
    let gaugeVisible = false;
    function loop() {
      gaugeRaf = 0;
      if (!gaugeVisible || !playing) return;
      phase += 0.016;
      tVal = 0.5 + 0.45 * Math.sin(phase);
      slider.value = String(Math.round(tVal * 100));
      tLabel.textContent = `t = ${tVal.toFixed(2)}`;
      draw();
      gaugeRaf = requestAnimationFrame(loop);
    }
    function ensureLoop() {
      draw();
      if (gaugeVisible && playing && !gaugeRaf) {
        gaugeRaf = requestAnimationFrame(loop);
      }
    }

    slider.addEventListener('input', e => {
      playing = false; playBtn.textContent = '▶ Play';
      tVal = Number(e.target.value) / 100;
      tLabel.textContent = `t = ${tVal.toFixed(2)}`;
      draw();
    });
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '❚❚ Pause' : '▶ Play';
      ensureLoop();
    });
    document.querySelectorAll('[data-gauge-mode]').forEach(b =>
      b.addEventListener('click', () => { mode = b.dataset.gaugeMode; updateStats(); draw(); }));

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(obs => {
        gaugeVisible = obs.some(o => o.isIntersecting);
        if (gaugeVisible) ensureLoop();
        else if (gaugeRaf) { cancelAnimationFrame(gaugeRaf); gaugeRaf = 0; }
      }, { threshold: 0.05 }).observe(cvs);
    } else {
      gaugeVisible = true;
    }
    updateStats();
    draw();
  }

  /* ==================== 6. PARETO FRONTIER SVG & INTERACTIVE TABLES ==================== */
  function initBenchmark() {
    const pts = [
      { id: 'Concat', label: 'Concat (1.31M)', psnr: 14.62, lpips: 0.4195, ms: 3.97, vram: 942.6, col: '#94a3b8' },
      { id: 'NanoGS', label: 'NanoGS',         psnr: 14.33, lpips: 0.4635, ms: 2.22, vram: 557.3, col: '#b45309' },
      { id: 'Flex',   label: 'FlexGaussian',   psnr: 14.62, lpips: 0.4218, ms: 2.69, vram: 595.8, col: '#64748b' },
      { id: 'PUP',    label: 'PUP 3D-GS',      psnr: 15.73, lpips: 0.3625, ms: 2.71, vram: 590.0, col: '#6366f1' },
      { id: 'Light',  label: 'LightGaussian',  psnr: 15.77, lpips: 0.3735, ms: 4.08, vram: 745.3, col: '#d97706' },
      { id: 'Ours',   label: 'SLiM-GS (Ours)', psnr: 15.81, lpips: 0.3613, ms: 2.22, vram: 544.8, col: '#2346c8', ours: true },
    ];

    let pMode = 'psnr_ms';
    const svgBox = document.getElementById('pareto-svg-box');

    function drawPareto() {
      const cfg = {
        psnr_ms: {
          xk: 'ms', yk: 'psnr',
          xl: 'Render Latency (ms) ↓  [Lower is Faster]',
          yl: 'Bi-PSNR (dB) ↑',
          xmin: 1.8, xmax: 4.45, ymin: 14.05, ymax: 16.10, yflip: false,
          offsets: {
            Ours:   { dx: 13,  dy: 4,  anchor: 'start' },
            PUP:    { dx: 0,   dy: 20, anchor: 'middle' },
            Light:  { dx: -11, dy: 4,  anchor: 'end' },
            Flex:   { dx: 11,  dy: 4,  anchor: 'start' },
            Concat: { dx: -11, dy: 4,  anchor: 'end' },
            NanoGS: { dx: 11,  dy: 4,  anchor: 'start' },
          }
        },
        psnr_vram: {
          xk: 'vram', yk: 'psnr',
          xl: 'Isolated Peak VRAM (MiB) ↓  [Lower is Better]',
          yl: 'Bi-PSNR (dB) ↑',
          xmin: 480, xmax: 1000, ymin: 14.05, ymax: 16.10, yflip: false,
          offsets: {
            Ours:   { dx: 13,  dy: -6, anchor: 'start' },
            PUP:    { dx: 8,   dy: 20, anchor: 'start' },
            Light:  { dx: 11,  dy: 4,  anchor: 'start' },
            Flex:   { dx: 11,  dy: 4,  anchor: 'start' },
            Concat: { dx: -11, dy: 4,  anchor: 'end' },
            NanoGS: { dx: 11,  dy: 4,  anchor: 'start' },
          }
        },
        lpips_vram: {
          xk: 'vram', yk: 'lpips',
          xl: 'Isolated Peak VRAM (MiB) ↓',
          yl: 'A-LPIPS ↓  [Lower is Sharper]',
          xmin: 480, xmax: 1000, ymin: 0.340, ymax: 0.485, yflip: true,
          offsets: {
            Ours:   { dx: 13,  dy: -7, anchor: 'start' },
            PUP:    { dx: 8,   dy: 21, anchor: 'start' },
            Light:  { dx: 11,  dy: 4,  anchor: 'start' },
            Flex:   { dx: 11,  dy: 4,  anchor: 'start' },
            Concat: { dx: -11, dy: 4,  anchor: 'end' },
            NanoGS: { dx: 11,  dy: 4,  anchor: 'start' },
          }
        },
      }[pMode];

      const W = 560, H = 352, L = 62, R = 26, T = 28, B = 48;
      const sx = v => L + ((v - cfg.xmin) / (cfg.xmax - cfg.xmin)) * (W - L - R);
      const sy = v => cfg.yflip
        ? T + ((v - cfg.ymin) / (cfg.ymax - cfg.ymin)) * (H - T - B)
        : T + (1 - (v - cfg.ymin) / (cfg.ymax - cfg.ymin)) * (H - T - B);

      let out = `<svg class="pareto-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="5-Scene Pareto Frontier">`;
      // Ideal top-left shaded corner
      out += `<defs><radialGradient id="idealCorner" cx="0%" cy="0%" r="75%"><stop offset="0%" stop-color="#2346c8" stop-opacity="0.14"/><stop offset="100%" stop-color="#2346c8" stop-opacity="0"/></radialGradient></defs>`;
      out += `<rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="#ffffff" stroke="#e5e5e0" stroke-width="1" rx="8"/>`;
      out += `<rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="url(#idealCorner)" rx="8"/>`;
      out += `<text x="${L + 10}" y="${T + 16}" fill="#2346c8" font-size="10.5" font-weight="700" font-family="JetBrains Mono,monospace">★ PARETO IDEAL</text>`;

      // Grid lines
      for (let i = 0; i <= 4; i++) {
        const yv = cfg.ymin + (cfg.ymax - cfg.ymin) * (i / 4);
        const y = sy(yv);
        out += `<line x1="${L}" y1="${y}" x2="${W - R}" y2="${y}" stroke="#eceae2" stroke-dasharray="3 3"/>`;
        out += `<text x="${L - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="10.5" font-family="JetBrains Mono,monospace">${cfg.yk === 'lpips' ? yv.toFixed(3) : yv.toFixed(2)}</text>`;
      }
      for (let i = 0; i <= 4; i++) {
        const xv = cfg.xmin + (cfg.xmax - cfg.xmin) * (i / 4);
        const x = sx(xv);
        out += `<line x1="${x}" y1="${T}" x2="${x}" y2="${H - B}" stroke="#eceae2" stroke-dasharray="3 3"/>`;
        out += `<text x="${x}" y="${H - B + 17}" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono,monospace">${cfg.xk === 'vram' ? Math.round(xv) : xv.toFixed(1)}</text>`;
      }
      out += `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="600">${cfg.xl}</text>`;
      out += `<text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="600">${cfg.yl}</text>`;

      // Points & haloed labels
      for (const p of pts) {
        const x = sx(p[cfg.xk]), y = sy(p[cfg.yk]);
        const pos = cfg.offsets[p.id] || { dx: 10, dy: 4, anchor: 'start' };
        if (p.ours) {
          out += `<circle cx="${x}" cy="${y}" r="14" fill="#2346c8" opacity="0.16"/>`;
          out += `<circle cx="${x}" cy="${y}" r="7.5" fill="#2346c8" stroke="#fff" stroke-width="2.2"/>`;
          out += `<text x="${x + pos.dx}" y="${y + pos.dy}" text-anchor="${pos.anchor}" fill="#2346c8" stroke="#ffffff" stroke-width="3.5" paint-order="stroke" font-size="12" font-weight="800">${p.label}</text>`;
        } else {
          out += `<circle cx="${x}" cy="${y}" r="5.5" fill="${p.col}" stroke="#fff" stroke-width="1.6"/>`;
          out += `<text x="${x + pos.dx}" y="${y + pos.dy}" text-anchor="${pos.anchor}" fill="#334155" stroke="#ffffff" stroke-width="3.2" paint-order="stroke" font-size="11" font-weight="600">${p.label}</text>`;
        }
      }
      out += '</svg>';
      svgBox.innerHTML = out;
      document.querySelectorAll('[data-pareto]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.pareto === pMode)));
    }

    document.querySelectorAll('[data-pareto]').forEach(b =>
      b.addEventListener('click', () => { pMode = b.dataset.pareto; drawPareto(); }));
    drawPareto();

    // Tables
    const tbody = document.getElementById('bench-tbody');
    const thead = document.getElementById('bench-thead');
    const tnote = document.getElementById('bench-note');

    function renderTable(key) {
      const t = BENCH_TABLES[key];
      tnote.textContent = t.note;
      thead.innerHTML = `<tr>${t.cols.map(c => `<th>${c}</th>`).join('')}</tr>`;
      // Compute rank 1 & 2 among non-ref rows
      const ranked = t.rows.filter(r => !r.ref);
      const best = [], second = [];
      for (let ci = 0; ci < t.cols.length - 1; ci++) {
        const hi = t.higher[ci + 1];
        const vals = [...new Set(ranked.map(r => r.vals[ci]))].sort((a, b) => hi ? b - a : a - b);
        best.push(vals[0]);
        second.push(vals[1]);
      }
      tbody.innerHTML = t.rows.map(r => {
        const cls = r.ours ? 'ours-row' : r.ref ? 'ref-row' : '';
        const cells = r.vals.map((v, ci) => {
          const dec = t.cols[ci + 1].includes('LPIPS') || t.cols[ci + 1].includes('SSIM') || t.cols[ci + 1].includes('Warp') ? 4
                    : t.cols[ci + 1].includes('MiB') ? 1 : 2;
          const s = v.toFixed(dec);
          if (r.ref) return `<td>${s}</td>`;
          if (v === best[ci]) return `<td class="best">${s}</td>`;
          if (v === second[ci]) return `<td class="second">${s}</td>`;
          return `<td>${s}</td>`;
        }).join('');
        return `<tr class="${cls}"><td>${r.name}</td>${cells}</tr>`;
      }).join('');
      document.querySelectorAll('[data-bench-tab]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.benchTab === key)));
    }
    document.querySelectorAll('[data-bench-tab]').forEach(b =>
      b.addEventListener('click', () => renderTable(b.dataset.benchTab)));
    renderTable('mean5');
  }

  /* ==================== 7. REAL-TIME LATENCY & SMOOTHNESS CINEMA ==================== */
  function initCinema() {
    const CINEMA_DATA = {
      lk2: {
        ymaxMs: 4.0,
        cards: [
          { id: 'pup',   file: 'PUP3DGS.mp4',                     title: 'PUP 3D-GS',               ms: 1.80, vram: 449.1, tier: 'mid' },
          { id: 'light', file: 'LightGaussian_PruneRecovery.mp4', title: 'LightGaussian',           ms: 3.24, vram: 595.0, tier: 'slow' },
          { id: 'ours',  file: 'Ours_Gauge_Aligned.mp4',          title: 'Ours (SLiM-GS)', ms: 1.41, vram: 415.3, tier: 'ours' },
        ]
      },
      stjohann: {
        ymaxMs: 6.4,
        cards: [
          { id: 'pup',   file: 'PUP3DGS.mp4',                     title: 'PUP 3D-GS',               ms: 2.96, vram: 701.7,  tier: 'mid' },
          { id: 'light', file: 'LightGaussian_PruneRecovery.mp4', title: 'LightGaussian',           ms: 5.56, vram: 1048.8, tier: 'slow' },
          { id: 'ours',  file: 'Ours_Gauge_Aligned.mp4',          title: 'Ours (SLiM-GS)', ms: 2.52, vram: 640.1,  tier: 'ours' },
        ]
      },
      stjacob: {
        ymaxMs: 5.8,
        cards: [
          { id: 'pup',   file: 'PUP3DGS.mp4',                     title: 'PUP 3D-GS',               ms: 2.26, vram: 570.4, tier: 'mid' },
          { id: 'light', file: 'LightGaussian_PruneRecovery.mp4', title: 'LightGaussian',           ms: 4.95, vram: 851.4, tier: 'slow' },
          { id: 'ours',  file: 'Ours_Gauge_Aligned.mp4',          title: 'Ours (SLiM-GS)', ms: 1.93, vram: 539.8, tier: 'ours' },
        ]
      }
    };

    const MODE_COPY = {
      race: '<strong>Latency Race:</strong> Playback speed scaled strictly by measured RTX 4090 latency ratio (t_ours / t_method).',
      cadence: '<strong>60 Hz Cadence Demo:</strong> Equal total duration with frame updates scaled to 60 Hz relative to measured RTX 4090 latency.',
      sync: '<strong>Frame-Locked Sync:</strong> Identical 1.00× frame index across all three streams for pixel-level inspection.'
    };

    let sc = 'lk2';
    let mode = 'race';
    let isPlaying = false;
    let raf = 0;
    let entries = [];
    let lastTick = 0;
    let userPaused = false;

    const section = document.getElementById('cinema');
    const grid = document.getElementById('cinema-grid');
    const playBtn = document.getElementById('cinema-play');
    const restartBtn = document.getElementById('cinema-restart');
    const modeBanner = document.getElementById('cinema-mode-banner');

    function updatePlayLabel() {
      if (!playBtn) return;
      playBtn.textContent = isPlaying ? '❚❚ Pause' : '▶ Play';
    }

    function drawOscilloscope(entry, jitterAmp) {
      const cvs = entry.oscCanvas;
      if (!cvs) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cvs.clientWidth || 300;
      const h = cvs.clientHeight || 54;
      if (cvs.width !== Math.round(w * dpr) || cvs.height !== Math.round(h * dpr)) {
        cvs.width = Math.round(w * dpr);
        cvs.height = Math.round(h * dpr);
      }
      const ctx = cvs.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Push subtle realistic sample around exact measured RTX 4090 mean
      if (isPlaying) {
        const wave = Math.sin(entry.oscPhase * 0.45) * 0.55 + Math.cos(entry.oscPhase * 1.13) * 0.45;
        const val = Math.max(0.2, entry.meta.ms * (1 + wave * jitterAmp));
        entry.history.push(val);
        if (entry.history.length > 72) entry.history.shift();
        entry.oscPhase += 0.35;
      }

      const ymax = CINEMA_DATA[sc].ymaxMs;
      const topPad = 16, botPad = 6, plotH = h - topPad - botPad;
      const yOf = ms => topPad + (1 - Math.min(ms, ymax) / ymax) * plotH;

      // Subtle reference baseline for Ours measured latency
      const oursY = yOf(entry.oursMs);
      ctx.strokeStyle = 'rgba(134, 167, 255, 0.30)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, oursY); ctx.lineTo(w, oursY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Area fill + trace line
      const strokeCol = entry.meta.tier === 'ours' ? '#7aa2ff' : entry.meta.tier === 'slow' ? '#f87171' : '#fbbf24';
      const fillCol = entry.meta.tier === 'ours' ? 'rgba(122, 162, 255, 0.22)' : entry.meta.tier === 'slow' ? 'rgba(248, 113, 113, 0.22)' : 'rgba(251, 191, 36, 0.16)';

      const n = entry.history.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const x = (i / Math.max(1, n - 1)) * w;
        const y = yOf(entry.history[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
    }

    function applyPlaybackRates() {
      const baseRaceRate = 1.15;
      for (const e of entries) {
        const ratio = e.oursMs / e.meta.ms;
        const isCadence = (mode === 'cadence');
        e.card.classList.toggle('cadence-active', isCadence);
        if (e.cadenceCanvas) e.cadenceCanvas.style.display = isCadence ? 'block' : 'none';
        e.video.controls = (mode === 'sync');
        if (mode === 'race') {
          e.video.playbackRate = Math.max(0.25, Math.min(2.0, baseRaceRate * ratio));
          e.paceTag.textContent = e.meta.tier === 'ours'
            ? 'PACE 1.00× · FASTEST'
            : `PACE ${ratio.toFixed(2)}× · ${(1 / ratio).toFixed(2)}× SLOWER`;
        } else if (isCadence) {
          e.video.playbackRate = 0.85;
          const eqHz = Math.round(60 * ratio);
          e.paceTag.textContent = e.meta.tier === 'ours'
            ? '60 Hz EQ. · 0% DROP'
            : `${eqHz} Hz EQ. · HOLD ${(1 / ratio).toFixed(2)}×`;
          e.cadenceHoldAccum = 9999; // Force immediate fresh frame draw
          if (e.video.readyState >= 2 && e.cadenceCanvas) {
            const cw = e.video.videoWidth || 640, ch = e.video.videoHeight || 422;
            e.cadenceCanvas.width = cw;
            e.cadenceCanvas.height = ch;
            e.cadenceCanvas.getContext('2d').drawImage(e.video, 0, 0, cw, ch);
          }
        } else {
          e.video.playbackRate = 1.0;
          e.paceTag.textContent = '1.00× FRAME-LOCKED';
        }
      }
      if (modeBanner) modeBanner.innerHTML = MODE_COPY[mode];
      document.querySelectorAll('[data-cinema-mode]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.cinemaMode === mode)));
      updatePlayLabel();
    }

    function resetPositions() {
      for (const e of entries) {
        e.video.currentTime = 0;
        e.laps = 0;
        e.prevTime = 0;
        e.cadenceHoldAccum = 9999;
        e.framesRendered = 0;
        e.raceFill.style.width = '0%';
        e.raceLeft.textContent = mode === 'race' ? 'LAP 1 · 0%' : 'FRAME 1 / 25';
        e.hudLeft.textContent = mode === 'race' ? 'LAP 1 · 0%' : mode === 'cadence' ? `${Math.round(60 * e.oursMs / e.meta.ms)} Hz EQ.` : 'FRAME 1/25';
      }
    }

    function stepLoop(now) {
      if (!lastTick) lastTick = now;
      const dt = Math.min(100, now - lastTick);
      lastTick = now;

      const leader = entries.find(e => e.meta.tier === 'ours') || entries[0];

      for (const e of entries) {
        const v = e.video;
        const dur = (Number.isFinite(v.duration) && v.duration > 0) ? v.duration : 2.5;
        const cur = v.currentTime || 0;

        if (isPlaying && cur + 0.35 < e.prevTime) {
          e.laps += 1;
        }
        e.prevTime = cur;

        const pct = Math.min(100, Math.round((cur / dur) * 100));
        const frameIdx = Math.min(25, Math.floor((cur / dur) * 25) + 1);
        const ratio = e.oursMs / e.meta.ms;

        if (mode === 'race') {
          e.raceFill.style.width = `${pct}%`;
          const lapNum = e.laps + 1;
          e.raceLeft.textContent = `LAP ${lapNum} · ${pct}%`;
          e.raceRight.textContent = e.meta.tier === 'ours'
            ? `1.00× SPEED · ${Math.round(1000 / e.meta.ms)} FPS`
            : `${ratio.toFixed(2)}× SPEED · ${Math.round(1000 / e.meta.ms)} FPS`;
          e.hudLeft.textContent = `LAP ${lapNum} · ${pct}%`;
        } else if (mode === 'cadence') {
          // Keep underlying video phase locked to leader, then step-sample onto canvas at exact relative cadence
          if (leader && e !== leader && Math.abs(v.currentTime - leader.video.currentTime) > 0.045) {
            v.currentTime = leader.video.currentTime;
          }
          const holdIntervalMs = (1000 / 10 / 0.85) * (e.meta.ms / e.oursMs); // native 10fps @0.85x scaled by measured latency ratio
          e.cadenceHoldAccum += dt;
          if (e.cadenceHoldAccum >= holdIntervalMs && v.readyState >= 2) {
            e.cadenceHoldAccum = e.meta.tier === 'ours' ? 0 : (e.cadenceHoldAccum % holdIntervalMs);
            const c = e.cadenceCanvas;
            const cw = v.videoWidth || 640, ch = v.videoHeight || 422;
            if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
            const ctx = c.getContext('2d');
            ctx.drawImage(v, 0, 0, cw, ch);
          }
          const eqHz = Math.round(60 * ratio);
          e.raceFill.style.width = `${pct}%`;
          e.raceLeft.textContent = e.meta.tier === 'ours' ? `SMOOTH · ${eqHz} Hz EQ.` : `STUTTER · ${eqHz} Hz EQ.`;
          e.raceRight.textContent = `HOLD ${(1 / ratio).toFixed(2)}×`;
          e.hudLeft.textContent = e.meta.tier === 'ours' ? '60 Hz SMOOTH' : `${eqHz} Hz STUTTER`;
        } else {
          // Frame-locked strict sync
          if (leader && e !== leader && Math.abs(v.currentTime - leader.video.currentTime) > 0.035) {
            v.currentTime = leader.video.currentTime;
          }
          e.raceFill.style.width = `${pct}%`;
          e.raceLeft.textContent = `FRAME ${frameIdx} / 25`;
          e.raceRight.textContent = `${e.meta.ms.toFixed(2)} ms · ${Math.round(1000 / e.meta.ms)} FPS`;
          e.hudLeft.textContent = `FRAME ${frameIdx}/25`;
        }

        drawOscilloscope(e, e.meta.tier === 'slow' ? 0.045 : 0.022);
      }

      if (isPlaying) {
        raf = requestAnimationFrame(stepLoop);
      }
    }

    function ensureVideoSources() {
      entries.forEach(e => {
        if (!e.video.getAttribute('src') && e.video.dataset.src) {
          e.video.src = e.video.dataset.src;
        }
      });
    }

    async function startPlayback(fromStart = false) {
      ensureVideoSources();
      if (fromStart) resetPositions();
      applyPlaybackRates();
      isPlaying = true;
      lastTick = 0;
      await Promise.all(entries.map(e => e.video.play().catch(() => {})));
      updatePlayLabel();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(stepLoop);
    }

    function pausePlayback() {
      isPlaying = false;
      cancelAnimationFrame(raf);
      entries.forEach(e => e.video.pause());
      updatePlayLabel();
    }

    function loadVideos(key, autoStart = false) {
      sc = key;
      pausePlayback();
      const spec = CINEMA_DATA[key];
      const base = `static/videos/20261111_pup_light_matched_budget/${key}`;
      const oursCard = spec.cards.find(c => c.tier === 'ours');
      const oursMs = oursCard.ms;
      const oursVram = oursCard.vram;

      grid.innerHTML = spec.cards.map(c => {
        const fps = Math.round(1000 / c.ms);
        const slower = c.ms / oursMs;
        const vramDiff = c.vram - oursVram;
        const cardCls = c.tier === 'ours' ? 'ours-vid' : c.tier === 'slow' ? 'slow-vid' : '';
        const pillCls = c.tier === 'ours' ? 'ours-pill' : c.tier === 'slow' ? 'slow-pill' : 'mid-pill';
        const paceCls = c.tier === 'ours' ? 'ours-pace' : c.tier === 'slow' ? 'slow-pace' : '';
        const speedText = c.tier === 'ours' ? '1.00× Fastest' : `${slower.toFixed(2)}× slower`;
        const vramTag = c.tier === 'ours' ? 'Lowest VRAM' : `+${vramDiff.toFixed(1)} MiB`;

        return `
        <article class="vid-card ${cardCls}" data-card-id="${c.id}">
          <div class="vid-stage">
            <video data-src="${base}/${c.file}" muted loop playsinline preload="none"></video>
            <canvas class="cadence-canvas" aria-hidden="true"></canvas>
            <div class="hud-top">
              <span class="hud-pill" data-hud-left>LAP 1 · 0%</span>
              <span class="hud-pill ${pillCls}">${fps} FPS · ${c.ms.toFixed(2)} ms</span>
            </div>
            <div class="hud-bottom-strip">
              <span class="hud-pace-tag ${paceCls}" data-pace-tag>${speedText}</span>
            </div>
          </div>
          <div class="vid-telemetry">
            <div class="vid-meta">
              <span>${c.title}</span>
              <span class="speed-badge">${speedText}</span>
            </div>
            <div class="race-track">
              <div class="race-track-head">
                <span data-race-left>LAP 1 · 0%</span>
                <span data-race-right>${fps} FPS</span>
              </div>
              <div class="race-bar-bg"><div class="race-bar-fill" data-race-fill></div></div>
            </div>
            <div class="osc-wrap">
              <canvas class="osc-canvas"></canvas>
              <div class="osc-label">
                <span>FRAMETIME (RTX 4090)</span>
                <span>${c.ms.toFixed(2)} ms / ${spec.ymaxMs.toFixed(1)} ms</span>
              </div>
            </div>
            <div class="vram-foot">
              <span>Isolated Peak VRAM</span>
              <strong>${c.vram.toFixed(1)} MiB (${vramTag})</strong>
            </div>
          </div>
        </article>`;
      }).join('');

      entries = [...grid.querySelectorAll('.vid-card')].map((card, i) => {
        const meta = spec.cards[i];
        const history = Array.from({ length: 48 }, (_, k) =>
          meta.ms * (1 + Math.sin(k * 0.4) * (meta.tier === 'slow' ? 0.03 : 0.015))
        );
        return {
          card,
          meta,
          oursMs,
          video: card.querySelector('video'),
          cadenceCanvas: card.querySelector('.cadence-canvas'),
          oscCanvas: card.querySelector('.osc-canvas'),
          hudLeft: card.querySelector('[data-hud-left]'),
          paceTag: card.querySelector('[data-pace-tag]'),
          raceLeft: card.querySelector('[data-race-left]'),
          raceRight: card.querySelector('[data-race-right]'),
          raceFill: card.querySelector('[data-race-fill]'),
          history,
          oscPhase: i * 1.7,
          laps: 0,
          prevTime: 0,
          cadenceHoldAccum: 9999,
          framesRendered: 0
        };
      });

      document.querySelectorAll('[data-cinema-scene]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.cinemaScene === key)));

      applyPlaybackRates();
      entries.forEach(e => drawOscilloscope(e, 0));
      if (autoStart) startPlayback(true);
    }

    playBtn?.addEventListener('click', () => {
      if (isPlaying) {
        userPaused = true;
        pausePlayback();
      } else {
        userPaused = false;
        startPlayback(false);
      }
    });

    restartBtn?.addEventListener('click', () => {
      userPaused = false;
      startPlayback(true);
    });

    document.querySelectorAll('[data-cinema-mode]').forEach(b =>
      b.addEventListener('click', () => {
        mode = b.dataset.cinemaMode;
        resetPositions();
        applyPlaybackRates();
        if (isPlaying) startPlayback(true);
      }));

    document.querySelectorAll('[data-cinema-scene]').forEach(b =>
      b.addEventListener('click', () => loadVideos(b.dataset.cinemaScene, isPlaying || !userPaused)));

    // Auto-start muted race when visitor scrolls to Section 04
    if ('IntersectionObserver' in window && section) {
      const io = new IntersectionObserver(obs => {
        for (const item of obs) {
          if (item.isIntersecting && !isPlaying && !userPaused) {
            startPlayback(true);
          } else if (!item.isIntersecting && isPlaying) {
            pausePlayback();
          }
        }
      }, { threshold: 0.25 });
      io.observe(section);
    }

    loadVideos('lk2', false);
  }

  /* ==================== 8. IN-THE-WILD AIR-GROUND FEATURE CHAPTER (YIXIAN HALL) ==================== */
  function initAirGround() {
    const AG_DIR = 'static/images/yixian_airground';
    const STORIES = {
      entry_recovery: {
        leftImg:  `${AG_DIR}/ground_0026/aerial.webp`,
        rightImg: `${AG_DIR}/ground_0026/v9.webp`,
        leftTag:  'Drone Only · 13.53 dB',
        rightTag: 'SLiM-GS (50%) · 24.30 dB',
        leftCap:  'Drone Only (Foggy)',
        rightCap: 'SLiM-GS (Ours)',
        roi: { x: 0.56, y: 0.54 },
        desc: 'Drone block models degrade into opaque white fog at pedestrian height. SLiM-GS transfers eye-level brick and arch geometry from Insta360 while holding the exact 50% budget.',
        delta: '+12.98 dB',
        deltaSub: 'Entry Arch ROI (11.05 → 24.03 dB) · 553 FPS'
      },
      aerial_clean: {
        leftImg:  `${AG_DIR}/air_000017/concat.webp`,
        rightImg: `${AG_DIR}/air_000017/v9.webp`,
        leftTag:  'Direct Concat (2×) · 13.53 dB',
        rightTag: 'SLiM-GS (50%) · 24.09 dB',
        leftCap:  'Concat (2×, Floaters)',
        rightCap: 'SLiM-GS (Ours)',
        roi: { x: 0.50, y: 0.44 },
        desc: 'Directly combining drone and ground Gaussians doubles primitives to 593k yet collapses aerial views with blue sky floaters. SLiM-GS prunes bloaters while cutting VRAM by 49.3%.',
        delta: '+10.56 dB',
        deltaSub: 'Aerial Overview · 2.62× faster than Concat'
      },
      lighting_shift: {
        leftImg:  `${AG_DIR}/lighting_demo/0026_aerial_exp.webp`,
        rightImg: `${AG_DIR}/lighting_demo/0026_ground_exp.webp`,
        leftTag:  'Jan Cold Daylight (Drone Exp.)',
        rightTag: 'Dec Golden Sunset (360 Exp.)',
        leftCap:  'Jan Cold Daylight',
        rightCap: 'Dec Golden Sunset',
        roi: { x: 0.52, y: 0.48 },
        desc: 'The drone flight (January midday) and Insta360 walk (December sunset) are 10.5 months apart. Frozen per-domain affine exposures switch cleanly between both lighting conditions from the exact same 296k SH3 model.',
        delta: '1 Model · 2 Seasons',
        deltaSub: '296k canonical SH3 · zero gray washout'
      }
    };

    let activeStory = 'entry_recovery';
    let focus = { ...STORIES.entry_recovery.roi };
    let vidRaf = 0;
    let userPaused = false;

    const section = document.getElementById('airground');
    const baseImg = document.getElementById('ag-base-img');
    const leftImg = document.getElementById('ag-left-img');
    const leftWrap = document.getElementById('ag-wipe-left');
    const line = document.getElementById('ag-wipe-line');
    const range = document.getElementById('ag-range');
    const optic = document.getElementById('ag-hero-optic');
    const leftTag = document.getElementById('ag-left-tag');
    const rightTag = document.getElementById('ag-right-tag');
    const loupeL = document.getElementById('ag-loupe-left');
    const loupeR = document.getElementById('ag-loupe-right');
    const capL = document.getElementById('ag-loupe-cap-left');
    const capR = document.getElementById('ag-loupe-cap-right');
    const descEl = document.getElementById('ag-story-desc');
    const deltaEl = document.getElementById('ag-story-delta');
    const deltaSubEl = document.getElementById('ag-story-delta-sub');
    const vidAerial = document.getElementById('ag-vid-aerial');
    const vidOurs = document.getElementById('ag-vid-ours');
    const vidPlayBtn = document.getElementById('ag-vid-play');
    const vidRestartBtn = document.getElementById('ag-vid-restart');

    if (!baseImg) return;

    function updateLoupe() {
      const st = STORIES[activeStory];
      const pos = `${(focus.x * 100).toFixed(1)}% ${(focus.y * 100).toFixed(1)}%`;
      if (loupeL) {
        loupeL.style.backgroundImage = `url('${st.leftImg}')`;
        loupeL.style.backgroundSize = '310%';
        loupeL.style.backgroundPosition = pos;
      }
      if (loupeR) {
        loupeR.style.backgroundImage = `url('${st.rightImg}')`;
        loupeR.style.backgroundSize = '310%';
        loupeR.style.backgroundPosition = pos;
      }
    }

    function renderStory() {
      const st = STORIES[activeStory];
      baseImg.src = st.rightImg;
      leftImg.src = st.leftImg;
      leftTag.textContent = st.leftTag;
      rightTag.textContent = st.rightTag;
      if (capL) capL.textContent = st.leftCap;
      if (capR) capR.textContent = st.rightCap;
      if (descEl) descEl.textContent = st.desc;
      if (deltaEl) deltaEl.textContent = st.delta;
      if (deltaSubEl) deltaSubEl.textContent = st.deltaSub;
      document.querySelectorAll('[data-ag-story]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.agStory === activeStory)));
      updateLoupe();
    }

    range?.addEventListener('input', e => {
      const v = Number(e.target.value);
      leftWrap.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      line.style.left = `${v}%`;
    });

    optic?.addEventListener('mousemove', e => {
      const r = optic.getBoundingClientRect();
      focus = {
        x: Math.max(0.06, Math.min(0.94, (e.clientX - r.left) / r.width)),
        y: Math.max(0.06, Math.min(0.94, (e.clientY - r.top) / r.height)),
      };
      updateLoupe();
    });

    document.querySelectorAll('[data-ag-story]').forEach(b =>
      b.addEventListener('click', () => {
        activeStory = b.dataset.agStory;
        focus = { ...STORIES[activeStory].roi };
        renderStory();
      }));

    function stopAgVideos() {
      cancelAnimationFrame(vidRaf);
      vidAerial?.pause();
      vidOurs?.pause();
      if (vidPlayBtn) vidPlayBtn.textContent = '▶ Play';
    }

    async function playAgVideos(fromZero = false) {
      if (!vidAerial || !vidOurs) return;
      if (fromZero) { vidAerial.currentTime = 0; vidOurs.currentTime = 0; }
      await Promise.all([vidAerial.play().catch(() => {}), vidOurs.play().catch(() => {})]);
      if (vidPlayBtn) vidPlayBtn.textContent = '❚❚ Pause';
      function sync() {
        if (vidOurs.paused) return;
        if (Math.abs(vidAerial.currentTime - vidOurs.currentTime) > 0.04) {
          vidAerial.currentTime = vidOurs.currentTime;
        }
        vidRaf = requestAnimationFrame(sync);
      }
      cancelAnimationFrame(vidRaf);
      vidRaf = requestAnimationFrame(sync);
    }

    vidPlayBtn?.addEventListener('click', () => {
      if (vidOurs && !vidOurs.paused) { userPaused = true; stopAgVideos(); }
      else { userPaused = false; playAgVideos(false); }
    });
    vidRestartBtn?.addEventListener('click', () => { userPaused = false; playAgVideos(true); });

    if ('IntersectionObserver' in window && section) {
      const io = new IntersectionObserver(obs => {
        for (const item of obs) {
          if (item.isIntersecting && !userPaused && vidOurs?.paused) playAgVideos(false);
          else if (!item.isIntersecting && vidOurs && !vidOurs.paused) stopAgVideos();
        }
      }, { threshold: 0.15 });
      io.observe(section);
    }

    renderStory();
  }

  /* ==================== 9. LIVE 3DGS SPARK VIEWER (ALL 6 SCENES) ==================== */
  const VIEWER_SCENES = {
    yixian: {
      name: 'yixian (Air–Ground)',
      prims: '296,412',
      mb: '70.1',
      biPsnr: '24.47 dB Ground / 22.56 dB Aerial',
      cut: '50.0% cut · Drone + Insta360',
      manifest: 'static/models/yixian_airground/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/yixian_ours_gauge_aligned.ply',
      revision: '20261202_airground_yixian'
    },
    stjohann: {
      name: 'stjohann',
      prims: '804,870',
      mb: '199.6',
      biPsnr: '16.36 dB',
      cut: '42.7% cut',
      manifest: 'static/models/stjohann_20261111_nearclip_fix/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/stjohann_ours_gauge_aligned.ply',
      revision: '20261118_coverage_v9'
    },
    lk2: {
      name: 'lk2',
      prims: '514,428',
      mb: '127.6',
      biPsnr: '17.74 dB',
      cut: '50.5% cut',
      manifest: 'static/models/lk2_v10/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/lk2_ours_gauge_aligned.ply',
      revision: '20261118_coverage_v9'
    },
    stjacob: {
      name: 'stjacob',
      prims: '735,211',
      mb: '182.3',
      biPsnr: '15.54 dB',
      cut: '49.8% cut',
      manifest: 'static/models/stjacob_v10/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/stjacob_ours_gauge_aligned.ply',
      revision: '20261118_coverage_v9'
    },
    europa: {
      name: 'europa',
      prims: '720,093',
      mb: '178.6',
      biPsnr: '16.12 dB',
      cut: '50.0% cut · Zero-retuning',
      manifest: 'static/models/europa_v10/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/europa_ours_gauge_aligned.ply',
      revision: '20261125_nerfosr_ext'
    },
    lwp: {
      name: 'lwp',
      prims: '596,754',
      mb: '148.0',
      biPsnr: '13.27 dB',
      cut: '50.0% cut · Zero-retuning',
      manifest: 'static/models/lwp_v10/manifest.json',
      ply: 'https://github.com/s-team-git/SLiM-GS/releases/download/v1.0-models/lwp_ours_gauge_aligned.ply',
      revision: '20261125_nerfosr_ext'
    }
  };

  function init3DViewer() {
    let currentSceneKey = 'stjohann';
    let viewerModule = null;
    let viewerLaunched = false;

    const container = document.getElementById('webgl-canvas-container');
    const loadBtn = document.getElementById('load-viewer');
    const status = document.getElementById('viewer-runtime-status');
    const loadTxt = document.getElementById('webgl-loading-text');
    const dlLink = document.getElementById('viewer-download-ply');

    function applySceneMeta(key) {
      currentSceneKey = key;
      const sc = VIEWER_SCENES[key];
      if (!sc || !container) return;
      container.dataset.manifestUrl = sc.manifest;
      container.dataset.modelRevision = sc.revision;
      if (dlLink) {
        dlLink.href = sc.ply;
        dlLink.setAttribute('download', `${sc.name}_ours_gauge_aligned.ply`);
        dlLink.textContent = `Download ${sc.name} .ply (${sc.mb} MB) ↓`;
      }
      document.querySelectorAll('[data-viewer-scene]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.viewerScene === key)));
      if (!viewerLaunched) {
        if (loadTxt) {
          loadTxt.textContent = `${sc.name} · ${sc.prims} SH3 Gaussians · ${sc.mb} MB · ${sc.biPsnr} Bi-PSNR (${sc.cut}) · WebGL 2`;
        }
        if (status) {
          status.textContent = `${sc.name} · ${sc.prims} Gaussians · SH3 .ply · Drag to orbit, scroll to zoom, right-drag to pan`;
        }
      }
    }

    async function launchOrSwitch(key) {
      const sc = VIEWER_SCENES[key];
      if (!sc) return;
      applySceneMeta(key);
      viewerLaunched = true;
      if (loadBtn) { loadBtn.disabled = true; loadBtn.hidden = true; }
      if (loadTxt) loadTxt.textContent = `Loading ${sc.name} (${sc.prims} SH3 Gaussians · ${sc.mb} MB) into WebGL 2 Spark engine…`;
      try {
        if (!viewerModule) {
          viewerModule = await import('./viewer_3d.js?v=20261203a');
        }
        await viewerModule.switchGaussianScene(sc.manifest, sc.revision);
      } catch (err) {
        if (err?.name === 'AbortError') return;
        viewerLaunched = false;
        if (loadTxt) {
          loadTxt.textContent = err?.message || `Please open via local HTTP server to load ${sc.name} (${sc.mb} MB .ply).`;
        }
        if (loadBtn) { loadBtn.disabled = false; loadBtn.hidden = false; }
      }
    }

    loadBtn?.addEventListener('click', () => launchOrSwitch(currentSceneKey));
    document.querySelectorAll('[data-viewer-scene]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.viewerScene;
        if (viewerLaunched) {
          launchOrSwitch(key);
        } else {
          applySceneMeta(key);
        }
      });
    });

    document.getElementById('btn-auto-rotate')?.addEventListener('click', () => window.GSViewer?.toggleAutoRotate());
    document.getElementById('viewer-reset')?.addEventListener('click', () => window.GSViewer?.resetView());
    document.getElementById('viewer-fullscreen')?.addEventListener('click', () =>
      window.GSViewer?.fullscreen().catch(e => { if (status) status.textContent = e.message; }));

    document.getElementById('ag-jump-3d')?.addEventListener('click', () => {
      document.getElementById('viewer-3d')?.scrollIntoView({ behavior: 'smooth' });
      launchOrSwitch('yixian');
    });

    applySceneMeta(currentSceneKey);
  }

  /* ==================== 10. LIGHTBOX & BIBTEX ==================== */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  function openLightbox(src, title) {
    lbImg.src = src; lbTitle.textContent = title; lb.showModal();
  }
  document.getElementById('lightbox-close')?.addEventListener('click', () => lb.close());
  lb?.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  document.querySelectorAll('[data-lightbox]').forEach(el =>
    el.addEventListener('click', () => openLightbox(el.dataset.lightbox, el.dataset.lightboxTitle || 'Figure')));

  const copyBtn = document.getElementById('copy-bibtex');
  copyBtn?.addEventListener('click', async () => {
    const txt = document.getElementById('bibtex-code').textContent.trim();
    try { await navigator.clipboard.writeText(txt); copyBtn.textContent = '✓ Copied'; }
    catch { copyBtn.textContent = 'Select & Ctrl+C'; }
    setTimeout(() => { copyBtn.textContent = 'Copy BibTeX'; }, 2000);
  });

  /* ==================== BOOT ==================== */
  initHeroBokeh();
  initHeroWipe();
  initStudio();
  initGaugePlayground();
  initBenchmark();
  initCinema();
  initAirGround();
  init3DViewer();
})();
