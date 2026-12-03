# Pinned local Gaussian viewer dependencies

Spark 2.4.0 (MIT, World Labs) and Three.js 0.180.0 (MIT) are served locally.
The original license files are retained alongside the bundles.

- Spark: https://sparkjs.dev/releases/spark/2.4.0/spark.module.js
- Spark documentation: https://sparkjs.dev/docs/
- Three modules: https://cdn.jsdelivr.net/npm/three@0.180.0/build/
- Three addons: https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/

Spark includes its worker/WASM payload. The page import map resolves `three`
and `three/addons/` locally. No CDN is required at viewing time. Run an HTTP
server with `project_page` as its root; ES modules cannot be loaded from file://.

The viewer reads the complete, uncompressed 922,821-Gaussian SH3 PLY. No SPZ,
point sampling, LOD, model transform, sharpening, or artificial lighting is used.
Spark ExtSplats uses browser GPU attribute encoding and its own rasterizer;
the preview is not a pixel-identical reproduction of the CUDA metric renderer.
The canvas uses the official/default `SRGBColorSpace` and `NoToneMapping`.
Spark's own shader converts SH RGB to linear only for a non-sRGB render target;
forcing a linear canvas output would therefore darken the trained display RGB.

The effective WebGL center near cutoff is 0.2 in unchanged training coordinates,
matching Graphdeco CUDA `in_frustum`'s independent `p_view.z <= 0.2` rejection.
The source camera metadata retains its original projection znear=0.01. Only
the two depth coefficients of the browser projection change; image intrinsics
remain unchanged. Spark's public `clipXY` is set to 1e6 to avoid its default
lateral center clipping for this finite scene, as CUDA's XY center test is
commented out. No vendor shader is patched and no PLY point is removed.

Rebuild/verify model assets from the repository root:

    python -B experiments/prepare_gaussian_viewer_assets.py
    python -B experiments/prepare_gaussian_viewer_assets.py --check
