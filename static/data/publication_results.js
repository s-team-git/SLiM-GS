window.PUBLICATION_RESULTS = {
  "schema_version": 2,
  "generated_at": "2026-11-18",
  "scenes": [
    "lk2",
    "stjohann",
    "stjacob"
  ],
  "sources": [
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/fusion_benchmark_results.json",
      "sha256": "72d8c01bb1793870603e014e7625aa2b42ba6c5f92fef3992020e4f458e35464"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/per_view_results.json",
      "sha256": "385b996bfb50ada13067ffc31b58b4a460a90ec67572ff9faf40f316d7868616"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/per_frame_trajectory_results.json",
      "sha256": "1c81a98e36db3a368472a713692e8eeac22f5081952223b75116f93d3bc9fe29"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/execution_config.json",
      "sha256": "03c3eb139dd394fb7db436a4556cf9262af51e53b5e526ce66a2e71105040197"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/covariance_ablation_results.json",
      "sha256": "1365fe71ea4aa399240d1a84f94c6037d0f000211ccaf725104164fad1521c0d"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/timing_breakdown.json",
      "sha256": "a488e0087005361ad1ab96b474f43bb638e01e374f4504edee3eb935d3fc6efa"
    },
    {
      "path": "outputs/baseline_extension_20261111/lk2/evaluation/flexgaussian_prune_provenance.json",
      "sha256": "9db7eefe04543e40659e0b31991a4bafbcc228e671f5eebca4a020aad4cb23b7"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/fusion_benchmark_results.json",
      "sha256": "3d31f1c4f6558ec34fecfb84b25d36ba2f4e2714c606f82a823ea0dded7e7377"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/per_view_results.json",
      "sha256": "4b97f37376e29af151d9e231e31514bd2504de99f9eae7fe7cd1d804618a512d"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/per_frame_trajectory_results.json",
      "sha256": "22df77ec335066ecc9ff913742e838c59605600ac27ae95ff24e7d496102ded1"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/execution_config.json",
      "sha256": "739cae77b6c55f986d1a8ee67b0256c6a5aef80ae7a6e76313050fd71f406803"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/covariance_ablation_results.json",
      "sha256": "89047d0c8f6dc85640f5e828f63f2ca558dcb8b1e188433daf5316ec195cd0df"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/timing_breakdown.json",
      "sha256": "7f06b70654d3e3273f39a812da53a0d5639d741470e0243b2b74a43f8889ad63"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjohann/evaluation/flexgaussian_prune_provenance.json",
      "sha256": "c2351aacba4409105ac5bf947663db786745d18fd0d23d6558ec10f0d924a582"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/fusion_benchmark_results.json",
      "sha256": "8205ecae6a69551abc23d4e700364ad6b5337ba0552253b440ed6ebaea429c44"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/per_view_results.json",
      "sha256": "6bbc8cc5f8ea04573f8691d83bafe795f23b7d365c1d8a476beede1eb74d32d1"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/per_frame_trajectory_results.json",
      "sha256": "e0b2cc5ec739406fcb1bab8cc9c6360e389e02af5590aad4579632388c44f06b"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/execution_config.json",
      "sha256": "a9d7aa3fb121d0e5501daa6e6f0708d18de972db7fdd586add559fc00a99be04"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/covariance_ablation_results.json",
      "sha256": "5fae5921c10d4f0dfe05de5b821b7c52e6758bbdd3c5f37683e56bed4c847105"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/timing_breakdown.json",
      "sha256": "28bb0ca1b28c308691b608a85e395ff1bee96426ae85ca571ec73a92d5114e91"
    },
    {
      "path": "outputs/baseline_extension_20261111/stjacob/evaluation/flexgaussian_prune_provenance.json",
      "sha256": "e5837340420e27b75fe1f7869eae508d070fb41a8560fe522d5dca74a3edd5b0"
    }
  ],
  "aggregation": "Equal-weight scene means; FPS averages scene FPS; median columns average scene medians.",
  "method_labels": {
    "Naive_Concat": "Naive Concat (full reference)",
    "NanoGS": "NanoGS",
    "FlexGaussian_Prune": "FlexGaussian (row pruning)",
    "Ours_Gauge_Aligned": "Ours (ElasticSubmap-GS)",
    "Covariance_Arithmetic_Mean": "Covariance arithmetic mean",
    "Raw_Scale_LERP_True_SLERP": "Scale LERP + raw SLERP",
    "Gauge_Aligned_SLERP": "Gauge-Aligned SLERP",
    "Factored_McCann_Wasserstein": "Factored McCann",
    "Keep_Anchor_A_Covariance": "Keep A (no interpolation)",
    "PUP3DGS": "PUP 3D-GS (prune + refinement)",
    "LightGaussian_PruneRecovery": "LightGaussian (prune + recovery)"
  },
  "shared_mask_method_count": 9,
  "system": {
    "Naive_Concat": {
      "bi_psnr": 15.56391903391612,
      "morning_psnr": 14.703241159397955,
      "sunset_psnr": 16.42459690843428,
      "morning_ssim": 0.6710260609785715,
      "sunset_ssim": 0.6967882464329401,
      "bi_ssim": 0.6839071537057558,
      "morning_lpips": 0.3671874950329463,
      "sunset_lpips": 0.34466489404439926,
      "bi_lpips": 0.3559261945386728,
      "shared_warp": 0.02679058851531914,
      "individual_warp": 0.029765968175423846,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5692293675269555,
      "fps": 356.9415770179118,
      "latency_ms": 2.985578155517578,
      "render_latency_status": "baseline_verified",
      "fusion_time": 0.0010755093296368917,
      "measured_stage_sum_s": 0.736102044946514,
      "primitives": 1302934.6666666667,
      "model_mib": 308.15868123372394,
      "peak_mib": 830.2755533854166,
      "isolated_mib": 722.1502176920573,
      "render_delta_mib": 722.1502176920573,
      "reduction_pct": 0.0
    },
    "NanoGS": {
      "bi_psnr": 15.029341668608055,
      "morning_psnr": 14.12961356403382,
      "sunset_psnr": 15.92906977318229,
      "morning_ssim": 0.6223293965061506,
      "sunset_ssim": 0.6499340708057085,
      "bi_ssim": 0.6361317336559296,
      "morning_lpips": 0.4433426037430763,
      "sunset_lpips": 0.41476111362377804,
      "bi_lpips": 0.4290518586834272,
      "shared_warp": 0.027565631071209077,
      "individual_warp": 0.029473527470448364,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5469170354602968,
      "fps": 556.217161532586,
      "latency_ms": 1.9486048889160157,
      "render_latency_status": "baseline_verified",
      "fusion_time": 156.70545581468227,
      "measured_stage_sum_s": 157.4380482940081,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 546.3951822916666,
      "isolated_mib": 438.8005854288737,
      "render_delta_mib": 438.8005854288737,
      "reduction_pct": 47.668112859248254
    },
    "FlexGaussian_Prune": {
      "bi_psnr": 15.54321944876682,
      "morning_psnr": 14.676607851586747,
      "sunset_psnr": 16.40983104594689,
      "morning_ssim": 0.6706022073825201,
      "sunset_ssim": 0.6961331069469452,
      "bi_ssim": 0.6833676571647327,
      "morning_lpips": 0.3709699275592963,
      "sunset_lpips": 0.3473972740272681,
      "bi_lpips": 0.3591836007932822,
      "shared_warp": 0.02646220854431805,
      "individual_warp": 0.029478329790031742,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5701692786434867,
      "fps": 459.7680700137691,
      "latency_ms": 2.2703848775227864,
      "render_latency_status": "baseline_verified",
      "fusion_time": 0.49436213933707523,
      "measured_stage_sum_s": 1.2310595500360553,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 575.2410481770834,
      "isolated_mib": 467.64645131429035,
      "render_delta_mib": 467.64645131429035,
      "reduction_pct": 47.668112859248254
    },
    "PUP3DGS": {
      "bi_psnr": 16.490342296179012,
      "morning_psnr": 15.521056565533655,
      "sunset_psnr": 17.459628026824365,
      "morning_ssim": 0.7249623090028763,
      "sunset_ssim": 0.7514701733986536,
      "bi_ssim": 0.7382162412007649,
      "morning_lpips": 0.29973725229501724,
      "sunset_lpips": 0.2780872732400894,
      "bi_lpips": 0.28891226276755333,
      "shared_warp": 0.02620512279423161,
      "individual_warp": 0.029455166394149676,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6092931714797712,
      "fps": 445.05637520781767,
      "latency_ms": 2.340495096842448,
      "render_latency_status": "baseline_verified",
      "fusion_time": 114.72853514171827,
      "measured_stage_sum_s": 115.46150612838876,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 573.73974609375,
      "isolated_mib": 466.14514923095703,
      "render_delta_mib": 466.14514923095703,
      "reduction_pct": 47.668112859248254
    },
    "LightGaussian_PruneRecovery": {
      "bi_psnr": 16.552341094423976,
      "morning_psnr": 15.568781011734174,
      "sunset_psnr": 17.535901177113782,
      "morning_ssim": 0.7278912017742792,
      "sunset_ssim": 0.7531343350807825,
      "bi_ssim": 0.7405127684275309,
      "morning_lpips": 0.3216810853530963,
      "sunset_lpips": 0.2949920979638894,
      "bi_lpips": 0.30833659165849286,
      "shared_warp": 0.03200802601188318,
      "individual_warp": 0.03396750751481805,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6094063576366345,
      "fps": 230.27119220038398,
      "latency_ms": 4.581553649902344,
      "render_latency_status": "baseline_verified",
      "fusion_time": 290.91737043558777,
      "measured_stage_sum_s": 291.65350605725934,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 831.728515625,
      "isolated_mib": 724.133918762207,
      "render_delta_mib": 724.133918762207,
      "reduction_pct": 47.668112859248254
    },
    "Ours_Gauge_Aligned": {
      "bi_psnr": 16.545527196616657,
      "morning_psnr": 15.593733606886955,
      "sunset_psnr": 17.49732078634636,
      "morning_ssim": 0.7282142887512842,
      "sunset_ssim": 0.7541621724764506,
      "bi_ssim": 0.7411882306138674,
      "morning_lpips": 0.29789106485744316,
      "sunset_lpips": 0.2771984077990055,
      "bi_lpips": 0.2875447363282243,
      "shared_warp": 0.025638344949887443,
      "individual_warp": 0.028218734233329695,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6080661830989221,
      "fps": 540.424228321679,
      "latency_ms": 1.9550246175130208,
      "render_latency_status": "exclusive_verified",
      "fusion_time": 150.67863712001903,
      "measured_stage_sum_s": 151.42091635560305,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 531.7581380208334,
      "isolated_mib": 416.3259760538737,
      "render_delta_mib": 416.3259760538737,
      "reduction_pct": 47.668112859248254
    }
  },
  "all_system": {
    "Naive_Concat": {
      "bi_psnr": 15.56391903391612,
      "morning_psnr": 14.703241159397955,
      "sunset_psnr": 16.42459690843428,
      "morning_ssim": 0.6710260609785715,
      "sunset_ssim": 0.6967882464329401,
      "bi_ssim": 0.6839071537057558,
      "morning_lpips": 0.3671874950329463,
      "sunset_lpips": 0.34466489404439926,
      "bi_lpips": 0.3559261945386728,
      "shared_warp": 0.02679058851531914,
      "individual_warp": 0.029765968175423846,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5692293675269555,
      "fps": 356.9415770179118,
      "latency_ms": 2.985578155517578,
      "render_latency_status": "baseline_verified",
      "fusion_time": 0.0010755093296368917,
      "measured_stage_sum_s": 0.736102044946514,
      "primitives": 1302934.6666666667,
      "model_mib": 308.15868123372394,
      "peak_mib": 830.2755533854166,
      "isolated_mib": 722.1502176920573,
      "render_delta_mib": 722.1502176920573,
      "reduction_pct": 0.0
    },
    "NanoGS": {
      "bi_psnr": 15.029341668608055,
      "morning_psnr": 14.12961356403382,
      "sunset_psnr": 15.92906977318229,
      "morning_ssim": 0.6223293965061506,
      "sunset_ssim": 0.6499340708057085,
      "bi_ssim": 0.6361317336559296,
      "morning_lpips": 0.4433426037430763,
      "sunset_lpips": 0.41476111362377804,
      "bi_lpips": 0.4290518586834272,
      "shared_warp": 0.027565631071209077,
      "individual_warp": 0.029473527470448364,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5469170354602968,
      "fps": 556.217161532586,
      "latency_ms": 1.9486048889160157,
      "render_latency_status": "baseline_verified",
      "fusion_time": 156.70545581468227,
      "measured_stage_sum_s": 157.4380482940081,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 546.3951822916666,
      "isolated_mib": 438.8005854288737,
      "render_delta_mib": 438.8005854288737,
      "reduction_pct": 47.668112859248254
    },
    "FlexGaussian_Prune": {
      "bi_psnr": 15.54321944876682,
      "morning_psnr": 14.676607851586747,
      "sunset_psnr": 16.40983104594689,
      "morning_ssim": 0.6706022073825201,
      "sunset_ssim": 0.6961331069469452,
      "bi_ssim": 0.6833676571647327,
      "morning_lpips": 0.3709699275592963,
      "sunset_lpips": 0.3473972740272681,
      "bi_lpips": 0.3591836007932822,
      "shared_warp": 0.02646220854431805,
      "individual_warp": 0.029478329790031742,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.5701692786434867,
      "fps": 459.7680700137691,
      "latency_ms": 2.2703848775227864,
      "render_latency_status": "baseline_verified",
      "fusion_time": 0.49436213933707523,
      "measured_stage_sum_s": 1.2310595500360553,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 575.2410481770834,
      "isolated_mib": 467.64645131429035,
      "render_delta_mib": 467.64645131429035,
      "reduction_pct": 47.668112859248254
    },
    "PUP3DGS": {
      "bi_psnr": 16.490342296179012,
      "morning_psnr": 15.521056565533655,
      "sunset_psnr": 17.459628026824365,
      "morning_ssim": 0.7249623090028763,
      "sunset_ssim": 0.7514701733986536,
      "bi_ssim": 0.7382162412007649,
      "morning_lpips": 0.29973725229501724,
      "sunset_lpips": 0.2780872732400894,
      "bi_lpips": 0.28891226276755333,
      "shared_warp": 0.02620512279423161,
      "individual_warp": 0.029455166394149676,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6092931714797712,
      "fps": 445.05637520781767,
      "latency_ms": 2.340495096842448,
      "render_latency_status": "baseline_verified",
      "fusion_time": 114.72853514171827,
      "measured_stage_sum_s": 115.46150612838876,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 573.73974609375,
      "isolated_mib": 466.14514923095703,
      "render_delta_mib": 466.14514923095703,
      "reduction_pct": 47.668112859248254
    },
    "LightGaussian_PruneRecovery": {
      "bi_psnr": 16.552341094423976,
      "morning_psnr": 15.568781011734174,
      "sunset_psnr": 17.535901177113782,
      "morning_ssim": 0.7278912017742792,
      "sunset_ssim": 0.7531343350807825,
      "bi_ssim": 0.7405127684275309,
      "morning_lpips": 0.3216810853530963,
      "sunset_lpips": 0.2949920979638894,
      "bi_lpips": 0.30833659165849286,
      "shared_warp": 0.03200802601188318,
      "individual_warp": 0.03396750751481805,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6094063576366345,
      "fps": 230.27119220038398,
      "latency_ms": 4.581553649902344,
      "render_latency_status": "baseline_verified",
      "fusion_time": 290.91737043558777,
      "measured_stage_sum_s": 291.65350605725934,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 831.728515625,
      "isolated_mib": 724.133918762207,
      "render_delta_mib": 724.133918762207,
      "reduction_pct": 47.668112859248254
    },
    "Ours_Gauge_Aligned": {
      "bi_psnr": 16.545527196616657,
      "morning_psnr": 15.593733606886955,
      "sunset_psnr": 17.49732078634636,
      "morning_ssim": 0.7282142887512842,
      "sunset_ssim": 0.7541621724764506,
      "bi_ssim": 0.7411882306138674,
      "morning_lpips": 0.29789106485744316,
      "sunset_lpips": 0.2771984077990055,
      "bi_lpips": 0.2875447363282243,
      "shared_warp": 0.025638344949887443,
      "individual_warp": 0.028218734233329695,
      "shared_coverage": 0.3418741508368952,
      "individual_coverage": 0.6080661830989221,
      "fps": 540.424228321679,
      "latency_ms": 1.9550246175130208,
      "render_latency_status": "exclusive_verified",
      "fusion_time": 150.67863712001903,
      "measured_stage_sum_s": 151.42091635560305,
      "primitives": 684836.3333333334,
      "model_mib": 161.9714838663737,
      "peak_mib": 531.7581380208334,
      "isolated_mib": 416.3259760538737,
      "render_delta_mib": 416.3259760538737,
      "reduction_pct": 47.668112859248254
    }
  },
  "main_order": [
    "Naive_Concat",
    "NanoGS",
    "FlexGaussian_Prune",
    "PUP3DGS",
    "LightGaussian_PruneRecovery",
    "Ours_Gauge_Aligned"
  ],
  "covariance": {
    "Covariance_Arithmetic_Mean": {
      "med_vol": 4.151642958323161,
      "mean_vol": 707.251340230306,
      "med_thick": 2.3324812253316245,
      "normal_dev": 17.93604914347331,
      "oblate": 19.118369619051617,
      "solve_time_ms": 7.535946655273437,
      "bi_psnr": 15.736379365334138,
      "morning_ssim": 0.6850476364294688,
      "shared_warp": 0.026931753446761932,
      "dev_a": 13.161371231079102,
      "dev_b": 12.419132232666016
    },
    "Raw_Scale_LERP_True_SLERP": {
      "med_vol": 2.0080467462539673,
      "mean_vol": 28.249099731445312,
      "med_thick": 1.5125235319137573,
      "normal_dev": 28.97701581319173,
      "oblate": 29.547396302223206,
      "solve_time_ms": 0.427454408009847,
      "bi_psnr": 15.645167975394305,
      "morning_ssim": 0.677838534116745,
      "shared_warp": 0.027526633047576375,
      "dev_a": 25.09515444437663,
      "dev_b": 24.6710205078125
    },
    "Gauge_Aligned_SLERP": {
      "med_vol": 1.3501570622126262,
      "mean_vol": 5.032447497049968,
      "med_thick": 1.1113658746083577,
      "normal_dev": 12.06945546468099,
      "oblate": 36.52469416459402,
      "solve_time_ms": 4.87534662882487,
      "bi_psnr": 15.704963201294703,
      "morning_ssim": 0.6846417039632797,
      "shared_warp": 0.027850277569895197,
      "dev_a": 10.358501434326172,
      "dev_b": 9.895493189493815
    },
    "Factored_McCann_Wasserstein": {
      "med_vol": 1.6468408505121868,
      "mean_vol": 6.244705677032471,
      "med_thick": 1.34703795115153,
      "normal_dev": 13.80214786529541,
      "oblate": 31.741759181022644,
      "solve_time_ms": 40.80576985677083,
      "bi_psnr": 15.7256879013415,
      "morning_ssim": 0.6882809102535248,
      "shared_warp": 0.027850028437872727,
      "dev_a": 10.610641797383627,
      "dev_b": 9.82794157663981
    },
    "Keep_Anchor_A_Covariance": {
      "med_vol": 0.9454493522644043,
      "mean_vol": 7.4391105969746905,
      "med_thick": 0.9766898949941,
      "normal_dev": 19.94679005940755,
      "oblate": 39.19194142023722,
      "solve_time_ms": 0.0,
      "bi_psnr": 15.52543831993232,
      "morning_ssim": 0.6803483640154203,
      "shared_warp": 0.028601309268399037,
      "dev_a": 0.000508659907306234,
      "dev_b": 19.94679005940755
    }
  },
  "per_scene": {
    "lk2": {
      "Naive_Concat": {
        "morning_psnr": 14.50786558278346,
        "morning_ssim": 0.6802444756031036,
        "morning_lpips": 0.3678109869360924,
        "sunset_psnr": 19.134134171033825,
        "sunset_ssim": 0.7560161650180817,
        "sunset_lpips": 0.257010567933321,
        "primitives": 1038208,
        "bidirectional_mean_psnr": 16.820999876908644,
        "pure_render_latency_ms": 2.061998138427734,
        "fps": 484.96649020376725,
        "model_tensor_vram_mb": 245.5478515625,
        "peak_vram_mb": 646.22998046875,
        "isolated_model_and_render_vram_mb": 538.53076171875,
        "renderer_scratch_peak_mib": 292.98291015625,
        "fusion_stage_latency_s": 0.0009729920029640198,
        "end_to_end_latency_s": 0.5906392789520323,
        "frozen_mapping_validation_and_apply_s": 0.5896662869490683,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 14.357920975035988,
        "optimization_iterations": 0,
        "reduction_pct": 0.0,
        "shared_mask_warped_l1": 0.02236853528302163,
        "individual_warped_l1": 0.025589517511737842,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6912239737608609,
        "render_latency_status": "baseline_verified"
      },
      "NanoGS": {
        "morning_psnr": 13.792843095134902,
        "morning_ssim": 0.6307069659233093,
        "morning_lpips": 0.43871988356113434,
        "sunset_psnr": 18.342637646846498,
        "sunset_ssim": 0.7018764615058899,
        "sunset_lpips": 0.3454446867108345,
        "primitives": 514428,
        "bidirectional_mean_psnr": 16.0677403709907,
        "pure_render_latency_ms": 1.33925537109375,
        "fps": 746.6835837166102,
        "model_tensor_vram_mb": 121.66799926757812,
        "peak_vram_mb": 423.0009765625,
        "isolated_model_and_render_vram_mb": 315.8154602050781,
        "renderer_scratch_peak_mib": 194.1474609375,
        "fusion_stage_latency_s": 120.914868235006,
        "end_to_end_latency_s": 121.51401817100123,
        "frozen_mapping_validation_and_apply_s": 0.5991499359952286,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 135.28129986708518,
        "optimization_iterations": 0,
        "reduction_pct": 50.45039144371841,
        "shared_mask_warped_l1": 0.025970212067477405,
        "individual_warped_l1": 0.0257414688821882,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6510937731412915,
        "render_latency_status": "baseline_verified"
      },
      "FlexGaussian_Prune": {
        "morning_psnr": 14.509255606561203,
        "morning_ssim": 0.6795767247676849,
        "morning_lpips": 0.3687313124537468,
        "sunset_psnr": 19.168187055800576,
        "sunset_ssim": 0.7568774223327637,
        "sunset_lpips": 0.2578228674829006,
        "primitives": 514428,
        "bidirectional_mean_psnr": 16.83872133118089,
        "pure_render_latency_ms": 1.6932025146484375,
        "fps": 590.5968077348572,
        "model_tensor_vram_mb": 121.66799926757812,
        "peak_vram_mb": 451.0009765625,
        "isolated_model_and_render_vram_mb": 343.8154602050781,
        "renderer_scratch_peak_mib": 222.1474609375,
        "fusion_stage_latency_s": 0.4062495110556483,
        "end_to_end_latency_s": 1.0002368431305513,
        "frozen_mapping_validation_and_apply_s": 0.593987332074903,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 14.767518539214507,
        "optimization_iterations": 0,
        "reduction_pct": 50.45039144371841,
        "shared_mask_warped_l1": 0.02225902284650753,
        "individual_warped_l1": 0.025463433858628075,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6911315628702607,
        "render_latency_status": "baseline_verified"
      },
      "PUP3DGS": {
        "morning_psnr": 14.689429327703659,
        "morning_ssim": 0.7247124761343002,
        "morning_lpips": 0.32163579761981964,
        "sunset_psnr": 20.711972960812904,
        "sunset_ssim": 0.8064852356910706,
        "sunset_lpips": 0.18920179083943367,
        "primitives": 514428,
        "bidirectional_mean_psnr": 17.700701144258282,
        "pure_render_latency_ms": 1.803785858154297,
        "fps": 554.3895332582541,
        "model_tensor_vram_mb": 121.66799926757812,
        "peak_vram_mb": 449.1279296875,
        "isolated_model_and_render_vram_mb": 341.9424133300781,
        "renderer_scratch_peak_mib": 220.2744140625,
        "fusion_stage_latency_s": 104.71293223800603,
        "end_to_end_latency_s": 105.30481794395018,
        "frozen_mapping_validation_and_apply_s": 0.5918857059441507,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 119.07209964003414,
        "optimization_iterations": 5000,
        "reduction_pct": 50.45039144371841,
        "shared_mask_warped_l1": 0.022303292974053573,
        "individual_warped_l1": 0.025347314833197743,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6630545810500593,
        "render_latency_status": "baseline_verified"
      },
      "LightGaussian_PruneRecovery": {
        "morning_psnr": 14.751921148632764,
        "morning_ssim": 0.7274209558963776,
        "morning_lpips": 0.3331439420580864,
        "sunset_psnr": 20.66017591438483,
        "sunset_ssim": 0.8071397840976715,
        "sunset_lpips": 0.2041478492319584,
        "primitives": 514428,
        "bidirectional_mean_psnr": 17.7060485315088,
        "pure_render_latency_ms": 3.2385025024414062,
        "fps": 308.7846926924191,
        "model_tensor_vram_mb": 121.66799926757812,
        "peak_vram_mb": 595.0009765625,
        "isolated_model_and_render_vram_mb": 487.8154602050781,
        "renderer_scratch_peak_mib": 366.1474609375,
        "fusion_stage_latency_s": 253.23779061902314,
        "end_to_end_latency_s": 253.8289142550202,
        "frozen_mapping_validation_and_apply_s": 0.5911236359970644,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 267.59619595110416,
        "optimization_iterations": 5000,
        "reduction_pct": 50.45039144371841,
        "shared_mask_warped_l1": 0.02541413443395868,
        "individual_warped_l1": 0.02772715761481474,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6899018346415877,
        "render_latency_status": "baseline_verified"
      },
      "Ours_Gauge_Aligned": {
        "morning_psnr": 14.79074839967726,
        "morning_ssim": 0.7280830144882202,
        "morning_lpips": 0.3196719139814377,
        "sunset_psnr": 20.686276343036855,
        "sunset_ssim": 0.8066681623458862,
        "sunset_lpips": 0.1895415559411049,
        "primitives": 514428,
        "bidirectional_mean_psnr": 17.738512371357057,
        "pure_render_latency_ms": 1.4149612426757812,
        "fps": 706.7331385762459,
        "model_tensor_vram_mb": 121.66799926757812,
        "peak_vram_mb": 415.33935546875,
        "isolated_model_and_render_vram_mb": 302.2666320800781,
        "renderer_scratch_peak_mib": 180.5986328125,
        "fusion_stage_latency_s": 135.9325269688852,
        "end_to_end_latency_s": 136.5437696997542,
        "frozen_mapping_validation_and_apply_s": 0.6112427308689803,
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "calibrated_stage_total_s": 150.31105139583815,
        "optimization_iterations": 5000,
        "reduction_pct": 50.45039144371841,
        "shared_mask_warped_l1": 0.02040997927542776,
        "individual_warped_l1": 0.02351149540239324,
        "shared_mask_coverage": 0.43249276448953394,
        "individual_coverage": 0.6624200854067931,
        "render_latency_status": "exclusive_verified"
      }
    },
    "stjohann": {
      "Naive_Concat": {
        "morning_psnr": 16.03697761152327,
        "morning_ssim": 0.7528281360864639,
        "morning_lpips": 0.2814030423760414,
        "sunset_psnr": 14.427736822748148,
        "sunset_ssim": 0.7065956294536591,
        "sunset_lpips": 0.312032338231802,
        "primitives": 1405724,
        "bidirectional_mean_psnr": 15.232357217135709,
        "pure_render_latency_ms": 3.787572021484375,
        "fps": 264.0213821222846,
        "model_tensor_vram_mb": 332.4695129394531,
        "peak_vram_mb": 982.6337890625,
        "isolated_model_and_render_vram_mb": 873.4211730957031,
        "renderer_scratch_peak_mib": 540.95166015625,
        "fusion_stage_latency_s": 0.0011783360242843628,
        "end_to_end_latency_s": 0.8027747240122408,
        "frozen_mapping_validation_and_apply_s": 0.8015963879879564,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 17.28662797300797,
        "optimization_iterations": 0,
        "reduction_pct": 0.0,
        "shared_mask_warped_l1": 0.0190411373526634,
        "individual_warped_l1": 0.017648867496366922,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.705494153691952,
        "render_latency_status": "baseline_verified"
      },
      "NanoGS": {
        "morning_psnr": 15.764786495946955,
        "morning_ssim": 0.7233364284038544,
        "morning_lpips": 0.3272338882088661,
        "sunset_psnr": 14.316084012810064,
        "sunset_ssim": 0.6786610633134842,
        "sunset_lpips": 0.3509248420596123,
        "primitives": 804870,
        "bidirectional_mean_psnr": 15.04043525437851,
        "pure_render_latency_ms": 2.6883551025390626,
        "fps": 371.9746692152138,
        "model_tensor_vram_mb": 190.3607940673828,
        "peak_vram_mb": 682.75341796875,
        "isolated_model_and_render_vram_mb": 574.6200714111328,
        "renderer_scratch_peak_mib": 384.25927734375,
        "fusion_stage_latency_s": 168.32945824903436,
        "end_to_end_latency_s": 169.1217857709853,
        "frozen_mapping_validation_and_apply_s": 0.7923275219509378,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 185.60563901998103,
        "optimization_iterations": 0,
        "reduction_pct": 42.74338348068326,
        "shared_mask_warped_l1": 0.01900225334490339,
        "individual_warped_l1": 0.01721419411478564,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.7091408709661552,
        "render_latency_status": "baseline_verified"
      },
      "FlexGaussian_Prune": {
        "morning_psnr": 15.908106106545766,
        "morning_ssim": 0.7529530674219131,
        "morning_lpips": 0.28311075642704964,
        "sunset_psnr": 14.327768940829419,
        "sunset_ssim": 0.7045453786849976,
        "sunset_lpips": 0.3157050907611847,
        "primitives": 804870,
        "bidirectional_mean_psnr": 15.117937523687592,
        "pure_render_latency_ms": 2.802534484863281,
        "fps": 356.81987336858197,
        "model_tensor_vram_mb": 190.3607940673828,
        "peak_vram_mb": 694.75341796875,
        "isolated_model_and_render_vram_mb": 586.6200714111328,
        "renderer_scratch_peak_mib": 396.25927734375,
        "fusion_stage_latency_s": 0.5411535439779982,
        "end_to_end_latency_s": 1.337521221023053,
        "frozen_mapping_validation_and_apply_s": 0.7963676770450547,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 17.82137447001878,
        "optimization_iterations": 0,
        "reduction_pct": 42.74338348068326,
        "shared_mask_warped_l1": 0.018768359169674415,
        "individual_warped_l1": 0.017458149425995845,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.7067615327380953,
        "render_latency_status": "baseline_verified"
      },
      "PUP3DGS": {
        "morning_psnr": 17.35160532129646,
        "morning_ssim": 0.8080195486545563,
        "morning_lpips": 0.201982319355011,
        "sunset_psnr": 15.358551579660721,
        "sunset_ssim": 0.7579598128795624,
        "sunset_lpips": 0.2487322874367237,
        "primitives": 804870,
        "bidirectional_mean_psnr": 16.35507845047859,
        "pure_render_latency_ms": 2.960158386230469,
        "fps": 337.8197614869595,
        "model_tensor_vram_mb": 190.3607940673828,
        "peak_vram_mb": 701.7021484375,
        "isolated_model_and_render_vram_mb": 593.5688018798828,
        "renderer_scratch_peak_mib": 403.2080078125,
        "fusion_stage_latency_s": 125.19065249501728,
        "end_to_end_latency_s": 125.98064110509586,
        "frozen_mapping_validation_and_apply_s": 0.7899886100785807,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 142.46449435409158,
        "optimization_iterations": 5000,
        "reduction_pct": 42.74338348068326,
        "shared_mask_warped_l1": 0.01618837353695805,
        "individual_warped_l1": 0.019590835513857503,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.7782886443575364,
        "render_latency_status": "baseline_verified"
      },
      "LightGaussian_PruneRecovery": {
        "morning_psnr": 17.28935844692363,
        "morning_ssim": 0.8084353655576706,
        "morning_lpips": 0.21641099639236927,
        "sunset_psnr": 15.50870404975762,
        "sunset_ssim": 0.7597388476133347,
        "sunset_lpips": 0.25505438446998596,
        "primitives": 804870,
        "bidirectional_mean_psnr": 16.399031248340624,
        "pure_render_latency_ms": 5.559490966796875,
        "fps": 179.87258293472044,
        "model_tensor_vram_mb": 190.3607940673828,
        "peak_vram_mb": 1048.75341796875,
        "isolated_model_and_render_vram_mb": 940.6200714111328,
        "renderer_scratch_peak_mib": 750.25927734375,
        "fusion_stage_latency_s": 330.26842434192076,
        "end_to_end_latency_s": 331.0568864789093,
        "frozen_mapping_validation_and_apply_s": 0.7884621369885281,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 347.540739727905,
        "optimization_iterations": 5000,
        "reduction_pct": 42.74338348068326,
        "shared_mask_warped_l1": 0.02367296443359616,
        "individual_warped_l1": 0.026350983971497044,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.7297427270882526,
        "render_latency_status": "baseline_verified"
      },
      "Ours_Gauge_Aligned": {
        "morning_psnr": 17.304778759479383,
        "morning_ssim": 0.809320256114006,
        "morning_lpips": 0.20293845795094967,
        "sunset_psnr": 15.410734329089813,
        "sunset_ssim": 0.7602695971727371,
        "sunset_lpips": 0.24803825840353966,
        "primitives": 804870,
        "bidirectional_mean_psnr": 16.357756544284598,
        "pure_render_latency_ms": 2.516459503173828,
        "fps": 397.38370466076344,
        "model_tensor_vram_mb": 190.3607940673828,
        "peak_vram_mb": 640.08984375,
        "isolated_model_and_render_vram_mb": 522.7450714111328,
        "renderer_scratch_peak_mib": 332.38427734375,
        "fusion_stage_latency_s": 171.4761986550875,
        "end_to_end_latency_s": 172.26067709596828,
        "frozen_mapping_validation_and_apply_s": 0.7844784408807755,
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "calibrated_stage_total_s": 188.744530344964,
        "optimization_iterations": 5000,
        "reduction_pct": 42.74338348068326,
        "shared_mask_warped_l1": 0.015893624416397262,
        "individual_warped_l1": 0.018905162073982257,
        "shared_mask_coverage": 0.49779825702233377,
        "individual_coverage": 0.7829130386658796,
        "render_latency_status": "exclusive_verified"
      }
    },
    "stjacob": {
      "Naive_Concat": {
        "morning_psnr": 13.564880283887135,
        "morning_ssim": 0.5800055712461472,
        "morning_lpips": 0.452348455786705,
        "sunset_psnr": 15.711919731520872,
        "sunset_ssim": 0.6277529448270798,
        "sunset_lpips": 0.4649517759680748,
        "primitives": 1464872,
        "bidirectional_mean_psnr": 14.638400007704004,
        "pure_render_latency_ms": 3.107164306640625,
        "fps": 321.83685872768365,
        "model_tensor_vram_mb": 346.45867919921875,
        "peak_vram_mb": 861.962890625,
        "isolated_model_and_render_vram_mb": 754.4987182617188,
        "renderer_scratch_peak_mib": 408.0400390625,
        "fusion_stage_latency_s": 0.0010751999616622925,
        "end_to_end_latency_s": 0.8148921318752691,
        "frozen_mapping_validation_and_apply_s": 0.8138169319136068,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 17.042391409904695,
        "optimization_iterations": 0,
        "reduction_pct": 0.0,
        "shared_mask_warped_l1": 0.03896209291027238,
        "individual_warped_l1": 0.04605951951816678,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.3109699751280536,
        "render_latency_status": "baseline_verified"
      },
      "NanoGS": {
        "morning_psnr": 12.831211101019605,
        "morning_ssim": 0.512944795191288,
        "morning_lpips": 0.5640740394592285,
        "sunset_psnr": 15.128487659890304,
        "sunset_ssim": 0.5692646875977516,
        "sunset_lpips": 0.5479138121008873,
        "primitives": 735211,
        "bidirectional_mean_psnr": 13.979849380454954,
        "pure_render_latency_ms": 1.8182041931152344,
        "fps": 549.9932316659341,
        "model_tensor_vram_mb": 173.88565826416016,
        "peak_vram_mb": 533.43115234375,
        "isolated_model_and_render_vram_mb": 425.96622467041016,
        "renderer_scratch_peak_mib": 252.08056640625,
        "fusion_stage_latency_s": 180.87204096000642,
        "end_to_end_latency_s": 181.67834094003774,
        "frozen_mapping_validation_and_apply_s": 0.8062999800313264,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 197.90584021806717,
        "optimization_iterations": 0,
        "reduction_pct": 49.81056365334309,
        "shared_mask_warped_l1": 0.03772442780124644,
        "individual_warped_l1": 0.04546491941437125,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.2805164622734437,
        "render_latency_status": "baseline_verified"
      },
      "FlexGaussian_Prune": {
        "morning_psnr": 13.612461841653275,
        "morning_ssim": 0.579276829957962,
        "morning_lpips": 0.46106771379709244,
        "sunset_psnr": 15.733537141210686,
        "sunset_ssim": 0.6269765198230743,
        "sunset_lpips": 0.46866386383771896,
        "primitives": 735211,
        "bidirectional_mean_psnr": 14.67299949143198,
        "pure_render_latency_ms": 2.3154176330566405,
        "fps": 431.8875289378681,
        "model_tensor_vram_mb": 173.88565826416016,
        "peak_vram_mb": 579.96875,
        "isolated_model_and_render_vram_mb": 472.50382232666016,
        "renderer_scratch_peak_mib": 298.6181640625,
        "fusion_stage_latency_s": 0.5356833629775792,
        "end_to_end_latency_s": 1.3554205859545618,
        "frozen_mapping_validation_and_apply_s": 0.8197372229769826,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 17.58291986398399,
        "optimization_iterations": 0,
        "reduction_pct": 49.81056365334309,
        "shared_mask_warped_l1": 0.0383592436167722,
        "individual_warped_l1": 0.04551340608547131,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.31261474032210407,
        "render_latency_status": "baseline_verified"
      },
      "PUP3DGS": {
        "morning_psnr": 14.522135047600846,
        "morning_ssim": 0.6421549022197723,
        "morning_lpips": 0.3755936399102211,
        "sunset_psnr": 16.308359539999472,
        "sunset_ssim": 0.6899654716253281,
        "sunset_lpips": 0.39632774144411087,
        "primitives": 735211,
        "bidirectional_mean_psnr": 15.41524729380016,
        "pure_render_latency_ms": 2.257541046142578,
        "fps": 442.9598308782394,
        "model_tensor_vram_mb": 173.88565826416016,
        "peak_vram_mb": 570.38916015625,
        "isolated_model_and_render_vram_mb": 462.92423248291016,
        "renderer_scratch_peak_mib": 289.03857421875,
        "fusion_stage_latency_s": 114.28202069213148,
        "end_to_end_latency_s": 115.09905933612026,
        "frozen_mapping_validation_and_apply_s": 0.8170386439887807,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 131.3265586141497,
        "optimization_iterations": 5000,
        "reduction_pct": 49.81056365334309,
        "shared_mask_warped_l1": 0.0401237018716832,
        "individual_warped_l1": 0.043427348835393786,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.3865362890317179,
        "render_latency_status": "baseline_verified"
      },
      "LightGaussian_PruneRecovery": {
        "morning_psnr": 14.66506343964613,
        "morning_ssim": 0.6478172838687897,
        "morning_lpips": 0.4154883176088333,
        "sunset_psnr": 16.438823567198895,
        "sunset_ssim": 0.6925243735313416,
        "sunset_lpips": 0.42577406018972397,
        "primitives": 735211,
        "bidirectional_mean_psnr": 15.551943503422512,
        "pure_render_latency_ms": 4.94666748046875,
        "fps": 202.15630097401237,
        "model_tensor_vram_mb": 173.88565826416016,
        "peak_vram_mb": 851.43115234375,
        "isolated_model_and_render_vram_mb": 743.9662246704102,
        "renderer_scratch_peak_mib": 570.08056640625,
        "fusion_stage_latency_s": 289.24589634581935,
        "end_to_end_latency_s": 290.07471743784845,
        "frozen_mapping_validation_and_apply_s": 0.8288210920291021,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 306.3022167158779,
        "optimization_iterations": 5000,
        "reduction_pct": 49.81056365334309,
        "shared_mask_warped_l1": 0.046936979168094695,
        "individual_warped_l1": 0.04782438095814238,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.4085745111800631,
        "render_latency_status": "baseline_verified"
      },
      "Ours_Gauge_Aligned": {
        "morning_psnr": 14.685673661504218,
        "morning_ssim": 0.6472395956516266,
        "morning_lpips": 0.37106282263994217,
        "sunset_psnr": 16.394951686912407,
        "sunset_ssim": 0.6955487579107285,
        "sunset_lpips": 0.394015409052372,
        "primitives": 735211,
        "bidirectional_mean_psnr": 15.540312674208312,
        "pure_render_latency_ms": 1.9336531066894531,
        "fps": 517.1558417280278,
        "model_tensor_vram_mb": 173.88565826416016,
        "peak_vram_mb": 539.84521484375,
        "isolated_model_and_render_vram_mb": 423.96622467041016,
        "renderer_scratch_peak_mib": 250.08056640625,
        "fusion_stage_latency_s": 144.62718573608436,
        "end_to_end_latency_s": 145.45830227108672,
        "frozen_mapping_validation_and_apply_s": 0.8311165350023657,
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "calibrated_stage_total_s": 161.68580154911615,
        "optimization_iterations": 5000,
        "reduction_pct": 49.81056365334309,
        "shared_mask_warped_l1": 0.04061143115783731,
        "individual_warped_l1": 0.04223954522361358,
        "shared_mask_coverage": 0.09533143099881797,
        "individual_coverage": 0.3788654252240938,
        "render_latency_status": "exclusive_verified"
      }
    }
  },
  "covariance_per_scene": {
    "lk2": {
      "Covariance_Arithmetic_Mean": {
        "mean_volume_inflation": 47.81262969970703,
        "median_volume_inflation": 4.055469036102295,
        "p90_volume_inflation": 21.796297073364258,
        "mean_thickness_ratio": 5.09956169128418,
        "median_thickness_ratio": 2.4226362705230713,
        "morning_psnr": 14.717059053849264,
        "sunset_psnr": 18.746215200541123,
        "bidirectional_mean_psnr": 16.731637127195192,
        "morning_ssim": 0.6871598213911057,
        "deviation_vs_anchor_a_deg": 12.377619743347168,
        "deviation_vs_anchor_b_deg": 11.7980375289917,
        "max_bidirectional_deviation_deg": 17.251924514770508,
        "pct_oblate_surfel": 20.53965926170349,
        "pct_approx_rot_symmetric": 0.6048488896340132,
        "solve_time_ms": 5.6048126220703125,
        "shared_mask_warped_l1": 0.023983898980077356,
        "individual_warped_l1": 0.026034492553056527,
        "shared_mask_coverage": 0.543007203112658
      },
      "Raw_Scale_LERP_True_SLERP": {
        "mean_volume_inflation": 11.43218994140625,
        "median_volume_inflation": 1.9080612659454346,
        "p90_volume_inflation": 8.361973762512207,
        "mean_thickness_ratio": 3.03647518157959,
        "median_thickness_ratio": 1.4866586923599243,
        "morning_psnr": 14.472343677539186,
        "sunset_psnr": 18.55648536644713,
        "bidirectional_mean_psnr": 16.51441452199316,
        "morning_ssim": 0.680460974574089,
        "deviation_vs_anchor_a_deg": 20.42776107788086,
        "deviation_vs_anchor_b_deg": 22.395862579345703,
        "max_bidirectional_deviation_deg": 25.609580993652344,
        "pct_oblate_surfel": 32.739126682281494,
        "pct_approx_rot_symmetric": 2.663015201687813,
        "solve_time_ms": 0.5335984230041504,
        "shared_mask_warped_l1": 0.025009182223584503,
        "individual_warped_l1": 0.026522007285772514,
        "shared_mask_coverage": 0.543007203112658
      },
      "Gauge_Aligned_SLERP": {
        "mean_volume_inflation": 4.780694961547852,
        "median_volume_inflation": 1.3196601867675781,
        "p90_volume_inflation": 3.3121232986450195,
        "mean_thickness_ratio": 1.4418691396713257,
        "median_thickness_ratio": 1.1058049201965332,
        "morning_psnr": 14.602880255233053,
        "sunset_psnr": 18.736512465840292,
        "bidirectional_mean_psnr": 16.669696360536673,
        "morning_ssim": 0.6880930811166763,
        "deviation_vs_anchor_a_deg": 8.80744743347168,
        "deviation_vs_anchor_b_deg": 11.208166122436523,
        "max_bidirectional_deviation_deg": 12.646596908569336,
        "pct_oblate_surfel": 41.274213790893555,
        "pct_approx_rot_symmetric": 0.2805826719850302,
        "solve_time_ms": 6.149331283569336,
        "shared_mask_warped_l1": 0.025068195556135226,
        "individual_warped_l1": 0.027093342951654147,
        "shared_mask_coverage": 0.543007203112658
      },
      "Factored_McCann_Wasserstein": {
        "mean_volume_inflation": 5.575229167938232,
        "median_volume_inflation": 1.602742075920105,
        "p90_volume_inflation": 4.3689656257629395,
        "mean_thickness_ratio": 1.8051872253417969,
        "median_thickness_ratio": 1.3421238660812378,
        "morning_psnr": 14.635993582590707,
        "sunset_psnr": 18.76920869180439,
        "bidirectional_mean_psnr": 16.702601137197547,
        "morning_ssim": 0.692242294549942,
        "deviation_vs_anchor_a_deg": 9.815389633178711,
        "deviation_vs_anchor_b_deg": 10.342378616333008,
        "max_bidirectional_deviation_deg": 13.836637496948242,
        "pct_oblate_surfel": 35.958266258239746,
        "pct_approx_rot_symmetric": 0.6955761928111315,
        "solve_time_ms": 27.11377868652344,
        "shared_mask_warped_l1": 0.02492357004666701,
        "individual_warped_l1": 0.026917011748688918,
        "shared_mask_coverage": 0.543007203112658
      },
      "Keep_Anchor_A_Covariance": {
        "mean_volume_inflation": 6.196686744689941,
        "median_volume_inflation": 0.8291524648666382,
        "p90_volume_inflation": 4.124212265014648,
        "mean_thickness_ratio": 1.345833420753479,
        "median_thickness_ratio": 0.9501276612281799,
        "morning_psnr": 14.198103458030047,
        "sunset_psnr": 18.242648543088528,
        "bidirectional_mean_psnr": 16.220376000559288,
        "morning_ssim": 0.688799187541008,
        "deviation_vs_anchor_a_deg": 0.00044246495235711336,
        "deviation_vs_anchor_b_deg": 19.742555618286133,
        "max_bidirectional_deviation_deg": 19.742555618286133,
        "pct_oblate_surfel": 43.49367320537567,
        "pct_approx_rot_symmetric": 1.96743905544281,
        "solve_time_ms": 0.0,
        "shared_mask_warped_l1": 0.02790771403427546,
        "individual_warped_l1": 0.029042107053101063,
        "shared_mask_coverage": 0.543007203112658
      }
    },
    "stjohann": {
      "Covariance_Arithmetic_Mean": {
        "mean_volume_inflation": 155.95750427246094,
        "median_volume_inflation": 4.99090051651001,
        "p90_volume_inflation": 42.657405853271484,
        "mean_thickness_ratio": 9.048272132873535,
        "median_thickness_ratio": 2.6042675971984863,
        "morning_psnr": 16.625941785600737,
        "sunset_psnr": 14.193546522239068,
        "bidirectional_mean_psnr": 15.409744153919902,
        "morning_ssim": 0.778575211763382,
        "deviation_vs_anchor_a_deg": 15.13664436340332,
        "deviation_vs_anchor_b_deg": 13.766680717468262,
        "max_bidirectional_deviation_deg": 19.913576126098633,
        "pct_oblate_surfel": 22.26540893316269,
        "pct_approx_rot_symmetric": 0.470559811219573,
        "solve_time_ms": 8.804558563232423,
        "shared_mask_warped_l1": 0.015488751096806178,
        "individual_warped_l1": 0.014560558057079712,
        "shared_mask_coverage": 0.6264722995990751
      },
      "Raw_Scale_LERP_True_SLERP": {
        "mean_volume_inflation": 64.24870300292969,
        "median_volume_inflation": 2.1507809162139893,
        "p90_volume_inflation": 13.050841331481934,
        "mean_thickness_ratio": 5.936717987060547,
        "median_thickness_ratio": 1.578116536140442,
        "morning_psnr": 16.578398311531828,
        "sunset_psnr": 14.228975161086698,
        "bidirectional_mean_psnr": 15.403686736309263,
        "morning_ssim": 0.7717491537332535,
        "deviation_vs_anchor_a_deg": 27.16961669921875,
        "deviation_vs_anchor_b_deg": 25.140979766845703,
        "max_bidirectional_deviation_deg": 30.51971435546875,
        "pct_oblate_surfel": 32.32642412185669,
        "pct_approx_rot_symmetric": 2.43984404951334,
        "solve_time_ms": 0.37527999877929685,
        "shared_mask_warped_l1": 0.01591749024616244,
        "individual_warped_l1": 0.01569991683936678,
        "shared_mask_coverage": 0.6264722995990751
      },
      "Gauge_Aligned_SLERP": {
        "mean_volume_inflation": 5.308472633361816,
        "median_volume_inflation": 1.429581642150879,
        "p90_volume_inflation": 4.088911056518555,
        "mean_thickness_ratio": 1.6133191585540771,
        "median_thickness_ratio": 1.1423680782318115,
        "morning_psnr": 16.589675764660385,
        "sunset_psnr": 14.181672367236715,
        "bidirectional_mean_psnr": 15.38567406594855,
        "morning_ssim": 0.7769150584936142,
        "deviation_vs_anchor_a_deg": 11.447070121765137,
        "deviation_vs_anchor_b_deg": 9.379459381103516,
        "max_bidirectional_deviation_deg": 12.529515266418457,
        "pct_oblate_surfel": 40.427640080451965,
        "pct_approx_rot_symmetric": 0.17236623680219054,
        "solve_time_ms": 4.271806335449218,
        "shared_mask_warped_l1": 0.016190326724123832,
        "individual_warped_l1": 0.015689740549229707,
        "shared_mask_coverage": 0.6264722995990751
      },
      "Factored_McCann_Wasserstein": {
        "mean_volume_inflation": 6.553347110748291,
        "median_volume_inflation": 1.756337285041809,
        "p90_volume_inflation": 5.42547607421875,
        "mean_thickness_ratio": 2.0197391510009766,
        "median_thickness_ratio": 1.3957624435424805,
        "morning_psnr": 16.59577302733243,
        "sunset_psnr": 14.200120818782615,
        "bidirectional_mean_psnr": 15.397946923057523,
        "morning_ssim": 0.7797559648752213,
        "deviation_vs_anchor_a_deg": 11.538765907287598,
        "deviation_vs_anchor_b_deg": 9.580347061157227,
        "max_bidirectional_deviation_deg": 14.418176651000977,
        "pct_oblate_surfel": 35.471248626708984,
        "pct_approx_rot_symmetric": 0.4990002606064081,
        "solve_time_ms": 48.749212646484374,
        "shared_mask_warped_l1": 0.016229193832259625,
        "individual_warped_l1": 0.015555197043189159,
        "shared_mask_coverage": 0.6264722995990751
      },
      "Keep_Anchor_A_Covariance": {
        "mean_volume_inflation": 8.904293060302734,
        "median_volume_inflation": 0.9121756553649902,
        "p90_volume_inflation": 5.0394697189331055,
        "mean_thickness_ratio": 1.4554665088653564,
        "median_thickness_ratio": 0.9303707480430603,
        "morning_psnr": 16.530450495471165,
        "sunset_psnr": 14.236595001046073,
        "bidirectional_mean_psnr": 15.383522748258619,
        "morning_ssim": 0.7702219933271408,
        "deviation_vs_anchor_a_deg": 0.0005542789003811777,
        "deviation_vs_anchor_b_deg": 20.53169059753418,
        "max_bidirectional_deviation_deg": 20.53169059753418,
        "pct_oblate_surfel": 42.78043806552887,
        "pct_approx_rot_symmetric": 1.2746483087539673,
        "solve_time_ms": 0.0,
        "shared_mask_warped_l1": 0.0164797909965273,
        "individual_warped_l1": 0.016907319572055712,
        "shared_mask_coverage": 0.6264722995990751
      }
    },
    "stjacob": {
      "Covariance_Arithmetic_Mean": {
        "mean_volume_inflation": 1917.98388671875,
        "median_volume_inflation": 3.4085593223571777,
        "p90_volume_inflation": 13.509712219238281,
        "mean_thickness_ratio": 8.136632919311523,
        "median_thickness_ratio": 1.9705398082733154,
        "morning_psnr": 14.096261703408368,
        "sunset_psnr": 16.03925192636627,
        "bidirectional_mean_psnr": 15.067756814887318,
        "morning_ssim": 0.5894078761339188,
        "deviation_vs_anchor_a_deg": 11.969849586486816,
        "deviation_vs_anchor_b_deg": 11.692678451538086,
        "max_bidirectional_deviation_deg": 16.64264678955078,
        "pct_oblate_surfel": 14.550040662288666,
        "pct_approx_rot_symmetric": 0.4410820547491312,
        "solve_time_ms": 8.198468780517578,
        "shared_mask_warped_l1": 0.04132261026340226,
        "individual_warped_l1": 0.04416085360571742,
        "shared_mask_coverage": 0.2522669486308116
      },
      "Raw_Scale_LERP_True_SLERP": {
        "mean_volume_inflation": 9.06640625,
        "median_volume_inflation": 1.965298056602478,
        "p90_volume_inflation": 7.055556297302246,
        "mean_thickness_ratio": 2.7470571994781494,
        "median_thickness_ratio": 1.4727953672409058,
        "morning_psnr": 14.084721953309357,
        "sunset_psnr": 15.95008338245163,
        "bidirectional_mean_psnr": 15.017402667880493,
        "morning_ssim": 0.5813054740428925,
        "deviation_vs_anchor_a_deg": 27.688085556030273,
        "deviation_vs_anchor_b_deg": 26.476219177246094,
        "max_bidirectional_deviation_deg": 30.8017520904541,
        "pct_oblate_surfel": 23.576638102531433,
        "pct_approx_rot_symmetric": 2.8165023773908615,
        "solve_time_ms": 0.37348480224609376,
        "shared_mask_warped_l1": 0.04165322667298218,
        "individual_warped_l1": 0.044824298936873674,
        "shared_mask_coverage": 0.2522669486308116
      },
      "Gauge_Aligned_SLERP": {
        "mean_volume_inflation": 5.008174896240234,
        "median_volume_inflation": 1.3012293577194214,
        "p90_volume_inflation": 2.551734447479248,
        "mean_thickness_ratio": 1.3231635093688965,
        "median_thickness_ratio": 1.0859246253967285,
        "morning_psnr": 14.14689418171466,
        "sunset_psnr": 15.972144173083114,
        "bidirectional_mean_psnr": 15.059519177398887,
        "morning_ssim": 0.5889169722795486,
        "deviation_vs_anchor_a_deg": 10.8209867477417,
        "deviation_vs_anchor_b_deg": 9.098854064941406,
        "max_bidirectional_deviation_deg": 11.032254219055176,
        "pct_oblate_surfel": 27.872228622436523,
        "pct_approx_rot_symmetric": 0.19362273160368204,
        "solve_time_ms": 4.204902267456054,
        "shared_mask_warped_l1": 0.04229231042942653,
        "individual_warped_l1": 0.04505635421567907,
        "shared_mask_coverage": 0.2522669486308116
      },
      "Factored_McCann_Wasserstein": {
        "mean_volume_inflation": 6.605540752410889,
        "median_volume_inflation": 1.581443190574646,
        "p90_volume_inflation": 3.5200536251068115,
        "mean_thickness_ratio": 1.6568591594696045,
        "median_thickness_ratio": 1.3032275438308716,
        "morning_psnr": 14.15449168501676,
        "sunset_psnr": 15.9985396025221,
        "bidirectional_mean_psnr": 15.07651564376943,
        "morning_ssim": 0.5928444713354111,
        "deviation_vs_anchor_a_deg": 10.47776985168457,
        "deviation_vs_anchor_b_deg": 9.5610990524292,
        "max_bidirectional_deviation_deg": 13.151629447937012,
        "pct_oblate_surfel": 23.7957626581192,
        "pct_approx_rot_symmetric": 0.5194756202399731,
        "solve_time_ms": 46.554318237304685,
        "shared_mask_warped_l1": 0.04239732143469155,
        "individual_warped_l1": 0.04506748367566615,
        "shared_mask_coverage": 0.2522669486308116
      },
      "Keep_Anchor_A_Covariance": {
        "mean_volume_inflation": 7.2163519859313965,
        "median_volume_inflation": 1.0950199365615845,
        "p90_volume_inflation": 4.937899589538574,
        "mean_thickness_ratio": 1.3805928230285645,
        "median_thickness_ratio": 1.0495712757110596,
        "morning_psnr": 14.092814895548997,
        "sunset_psnr": 15.85201752640911,
        "bidirectional_mean_psnr": 14.972416210979054,
        "morning_ssim": 0.582023911178112,
        "deviation_vs_anchor_a_deg": 0.0005292358691804111,
        "deviation_vs_anchor_b_deg": 19.566123962402344,
        "max_bidirectional_deviation_deg": 19.566123962402344,
        "pct_oblate_surfel": 31.30171298980713,
        "pct_approx_rot_symmetric": 1.6594884917140007,
        "solve_time_ms": 0.0,
        "shared_mask_warped_l1": 0.041416422774394356,
        "individual_warped_l1": 0.043888183504653476,
        "shared_mask_coverage": 0.2522669486308116
      }
    }
  },
  "trajectories": {
    "lk2": [
      {
        "frame_t": 0,
        "frame_t_plus_1": 1,
        "shared_valid_pixels": 575221,
        "shared_coverage": 0.5324542728080569,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.009295094758272171,
            "warped_l1_indiv": 0.008454523049294949,
            "coverage_indiv": 0.766107264514218
          },
          "NanoGS": {
            "warped_l1_shared": 0.012594882398843765,
            "warped_l1_indiv": 0.010638570412993431,
            "coverage_indiv": 0.8846675059241706
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.009237037040293217,
            "warped_l1_indiv": 0.008403468877077103,
            "coverage_indiv": 0.7658869594194313
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.008855444379150867,
            "warped_l1_indiv": 0.008604655042290688,
            "coverage_indiv": 0.665051095971564
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.009339573793113232,
            "warped_l1_indiv": 0.008604965172708035,
            "coverage_indiv": 0.7485819016587678
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.009327352046966553,
            "warped_l1_indiv": 0.008866211399435997,
            "coverage_indiv": 0.6805363225710901
          }
        }
      },
      {
        "frame_t": 1,
        "frame_t_plus_1": 2,
        "shared_valid_pixels": 370193,
        "shared_coverage": 0.342669764514218,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.019358497112989426,
            "warped_l1_indiv": 0.01809852197766304,
            "coverage_indiv": 0.7131007479265403
          },
          "NanoGS": {
            "warped_l1_shared": 0.024843744933605194,
            "warped_l1_indiv": 0.02157835103571415,
            "coverage_indiv": 0.6841806131516588
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.019246667623519897,
            "warped_l1_indiv": 0.018010495230555534,
            "coverage_indiv": 0.7129017328199052
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.016562853008508682,
            "warped_l1_indiv": 0.01681504212319851,
            "coverage_indiv": 0.6218805539099526
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.01857140101492405,
            "warped_l1_indiv": 0.018242260441184044,
            "coverage_indiv": 0.6830605746445497
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.017375072464346886,
            "warped_l1_indiv": 0.017054157331585884,
            "coverage_indiv": 0.5792987263033176
          }
        }
      },
      {
        "frame_t": 2,
        "frame_t_plus_1": 3,
        "shared_valid_pixels": 227894,
        "shared_coverage": 0.21095045912322274,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.02517443522810936,
            "warped_l1_indiv": 0.026880498975515366,
            "coverage_indiv": 0.657430205864929
          },
          "NanoGS": {
            "warped_l1_shared": 0.02895643748342991,
            "warped_l1_indiv": 0.024630749598145485,
            "coverage_indiv": 0.4319257257109005
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.025068942457437515,
            "warped_l1_indiv": 0.026746388524770737,
            "coverage_indiv": 0.6572487781398104
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.023175185546278954,
            "warped_l1_indiv": 0.02364371158182621,
            "coverage_indiv": 0.598696682464455
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02277303673326969,
            "warped_l1_indiv": 0.023404791951179504,
            "coverage_indiv": 0.6759358338270142
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01908266358077526,
            "warped_l1_indiv": 0.022052787244319916,
            "coverage_indiv": 0.6073376406990522
          }
        }
      },
      {
        "frame_t": 3,
        "frame_t_plus_1": 4,
        "shared_valid_pixels": 351656,
        "shared_coverage": 0.3255109597156398,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.028189077973365784,
            "warped_l1_indiv": 0.029162442311644554,
            "coverage_indiv": 0.6381738744075829
          },
          "NanoGS": {
            "warped_l1_shared": 0.0338885523378849,
            "warped_l1_indiv": 0.02803974784910679,
            "coverage_indiv": 0.6498037618483412
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.028047315776348114,
            "warped_l1_indiv": 0.029019834473729134,
            "coverage_indiv": 0.6380303984004739
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02733328379690647,
            "warped_l1_indiv": 0.02898370660841465,
            "coverage_indiv": 0.5803854413507109
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.027088217437267303,
            "warped_l1_indiv": 0.027715163305401802,
            "coverage_indiv": 0.6458105005924171
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02222433313727379,
            "warped_l1_indiv": 0.024874821305274963,
            "coverage_indiv": 0.5917746593601896
          }
        }
      },
      {
        "frame_t": 4,
        "frame_t_plus_1": 5,
        "shared_valid_pixels": 278481,
        "shared_coverage": 0.25777639958530807,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03083241917192936,
            "warped_l1_indiv": 0.03434170410037041,
            "coverage_indiv": 0.6213723711492891
          },
          "NanoGS": {
            "warped_l1_shared": 0.03911392018198967,
            "warped_l1_indiv": 0.03202513977885246,
            "coverage_indiv": 0.577379850414692
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03070894442498684,
            "warped_l1_indiv": 0.03416989743709564,
            "coverage_indiv": 0.6213344194312796
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.03263194486498833,
            "warped_l1_indiv": 0.03612404316663742,
            "coverage_indiv": 0.5586937203791469
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03242696449160576,
            "warped_l1_indiv": 0.0344395637512207,
            "coverage_indiv": 0.6164053243483413
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.027435021474957466,
            "warped_l1_indiv": 0.03134699538350105,
            "coverage_indiv": 0.5668949940758294
          }
        }
      },
      {
        "frame_t": 5,
        "frame_t_plus_1": 6,
        "shared_valid_pixels": 92806,
        "shared_coverage": 0.08590602784360189,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.02834884636104107,
            "warped_l1_indiv": 0.034612834453582764,
            "coverage_indiv": 0.5643790728672986
          },
          "NanoGS": {
            "warped_l1_shared": 0.042788270860910416,
            "warped_l1_indiv": 0.03374837711453438,
            "coverage_indiv": 0.29884386107819905
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.028218569234013557,
            "warped_l1_indiv": 0.03442408889532089,
            "coverage_indiv": 0.5643633367890996
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.0301702581346035,
            "warped_l1_indiv": 0.03361409157514572,
            "coverage_indiv": 0.3282064573459716
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.031284820288419724,
            "warped_l1_indiv": 0.03644843399524689,
            "coverage_indiv": 0.4538747778436019
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.030099578201770782,
            "warped_l1_indiv": 0.03177335113286972,
            "coverage_indiv": 0.3638060944905213
          }
        }
      },
      {
        "frame_t": 6,
        "frame_t_plus_1": 7,
        "shared_valid_pixels": 217998,
        "shared_coverage": 0.20179021030805688,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.027112886309623718,
            "warped_l1_indiv": 0.03086787648499012,
            "coverage_indiv": 0.6204809686018957
          },
          "NanoGS": {
            "warped_l1_shared": 0.03321008011698723,
            "warped_l1_indiv": 0.03042294643819332,
            "coverage_indiv": 0.4158434537914692
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.026930678635835648,
            "warped_l1_indiv": 0.030693378299474716,
            "coverage_indiv": 0.6204809686018957
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02591462805867195,
            "warped_l1_indiv": 0.02918234094977379,
            "coverage_indiv": 0.5868548207938389
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.030879173427820206,
            "warped_l1_indiv": 0.032108765095472336,
            "coverage_indiv": 0.6000907138625592
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02588563784956932,
            "warped_l1_indiv": 0.028938617557287216,
            "coverage_indiv": 0.5964797467417061
          }
        }
      },
      {
        "frame_t": 7,
        "frame_t_plus_1": 8,
        "shared_valid_pixels": 100459,
        "shared_coverage": 0.09299003998815165,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03918807953596115,
            "warped_l1_indiv": 0.04671106114983559,
            "coverage_indiv": 0.4292857671800948
          },
          "NanoGS": {
            "warped_l1_shared": 0.05235522985458374,
            "warped_l1_indiv": 0.04759381711483002,
            "coverage_indiv": 0.1511663210900474
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03904123976826668,
            "warped_l1_indiv": 0.046490464359521866,
            "coverage_indiv": 0.4292274511255924
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.029381921514868736,
            "warped_l1_indiv": 0.035925980657339096,
            "coverage_indiv": 0.5357495927132702
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03398951515555382,
            "warped_l1_indiv": 0.03988931328058243,
            "coverage_indiv": 0.5781296282582938
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.029446963220834732,
            "warped_l1_indiv": 0.03508285805583,
            "coverage_indiv": 0.5351886478080569
          }
        }
      },
      {
        "frame_t": 8,
        "frame_t_plus_1": 9,
        "shared_valid_pixels": 39448,
        "shared_coverage": 0.03651510663507109,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03867806866765022,
            "warped_l1_indiv": 0.0561022013425827,
            "coverage_indiv": 0.2219434982227488
          },
          "NanoGS": {
            "warped_l1_shared": 0.06274835020303726,
            "warped_l1_indiv": 0.06553638726472855,
            "coverage_indiv": 0.05413210900473934
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.038452766835689545,
            "warped_l1_indiv": 0.05575475096702576,
            "coverage_indiv": 0.22192220823459716
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.030546583235263824,
            "warped_l1_indiv": 0.04330110177397728,
            "coverage_indiv": 0.2983912174170616
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04343399778008461,
            "warped_l1_indiv": 0.05092257633805275,
            "coverage_indiv": 0.3179946682464455
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.027085399255156517,
            "warped_l1_indiv": 0.04023434966802597,
            "coverage_indiv": 0.28388255331753554
          }
        }
      },
      {
        "frame_t": 9,
        "frame_t_plus_1": 10,
        "shared_valid_pixels": 425977,
        "shared_coverage": 0.39430631664691945,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.018480706959962845,
            "warped_l1_indiv": 0.023396167904138565,
            "coverage_indiv": 0.5664136552132701
          },
          "NanoGS": {
            "warped_l1_shared": 0.021777980029582977,
            "warped_l1_indiv": 0.02404237724840641,
            "coverage_indiv": 0.5628054650473934
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.01840575598180294,
            "warped_l1_indiv": 0.02334021031856537,
            "coverage_indiv": 0.5664479043246445
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.019289463758468628,
            "warped_l1_indiv": 0.024027569219470024,
            "coverage_indiv": 0.5959817461492891
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02326735109090805,
            "warped_l1_indiv": 0.027159936726093292,
            "coverage_indiv": 0.5743668542654028
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.017632517963647842,
            "warped_l1_indiv": 0.0217891838401556,
            "coverage_indiv": 0.5905305835308057
          }
        }
      },
      {
        "frame_t": 10,
        "frame_t_plus_1": 11,
        "shared_valid_pixels": 488443,
        "shared_coverage": 0.4521280731635071,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.019513653591275215,
            "warped_l1_indiv": 0.022926833480596542,
            "coverage_indiv": 0.6035128480450237
          },
          "NanoGS": {
            "warped_l1_shared": 0.019650282338261604,
            "warped_l1_indiv": 0.02261514961719513,
            "coverage_indiv": 0.6380692757701422
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.01943223923444748,
            "warped_l1_indiv": 0.02285752072930336,
            "coverage_indiv": 0.6034249111374408
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01759492978453636,
            "warped_l1_indiv": 0.021953925490379333,
            "coverage_indiv": 0.6013134997037914
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.024843167513608932,
            "warped_l1_indiv": 0.028104621917009354,
            "coverage_indiv": 0.5677919505331753
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.016159700229763985,
            "warped_l1_indiv": 0.02004246972501278,
            "coverage_indiv": 0.5897771030805687
          }
        }
      },
      {
        "frame_t": 11,
        "frame_t_plus_1": 12,
        "shared_valid_pixels": 511414,
        "shared_coverage": 0.47339121741706164,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03434419631958008,
            "warped_l1_indiv": 0.038847532123327255,
            "coverage_indiv": 0.6276797615521327
          },
          "NanoGS": {
            "warped_l1_shared": 0.03268890827894211,
            "warped_l1_indiv": 0.03568946197628975,
            "coverage_indiv": 0.6468296430687204
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03414681926369667,
            "warped_l1_indiv": 0.038632672280073166,
            "coverage_indiv": 0.6275686833530806
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.025236042216420174,
            "warped_l1_indiv": 0.029411662369966507,
            "coverage_indiv": 0.6044218379739337
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04394154250621796,
            "warped_l1_indiv": 0.04674282297492027,
            "coverage_indiv": 0.602359486078199
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.022807767614722252,
            "warped_l1_indiv": 0.02718529663980007,
            "coverage_indiv": 0.6006322200829384
          }
        }
      },
      {
        "frame_t": 12,
        "frame_t_plus_1": 13,
        "shared_valid_pixels": 440736,
        "shared_coverage": 0.407968009478673,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03546023368835449,
            "warped_l1_indiv": 0.03836565092206001,
            "coverage_indiv": 0.6205976007109004
          },
          "NanoGS": {
            "warped_l1_shared": 0.03399886190891266,
            "warped_l1_indiv": 0.03486723452806473,
            "coverage_indiv": 0.6505896401066351
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.035208560526371,
            "warped_l1_indiv": 0.03814491629600525,
            "coverage_indiv": 0.6204920764218009
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.023443659767508507,
            "warped_l1_indiv": 0.031024906784296036,
            "coverage_indiv": 0.5981736892772512
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03699665516614914,
            "warped_l1_indiv": 0.04046011343598366,
            "coverage_indiv": 0.4851599526066351
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02219597063958645,
            "warped_l1_indiv": 0.029462555423378944,
            "coverage_indiv": 0.6022909878554502
          }
        }
      },
      {
        "frame_t": 13,
        "frame_t_plus_1": 14,
        "shared_valid_pixels": 617327,
        "shared_coverage": 0.5714297615521327,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.018949879333376884,
            "warped_l1_indiv": 0.02140994556248188,
            "coverage_indiv": 0.7212686981635071
          },
          "NanoGS": {
            "warped_l1_shared": 0.01860758103430271,
            "warped_l1_indiv": 0.019939515739679337,
            "coverage_indiv": 0.7337140847156398
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.018908541649580002,
            "warped_l1_indiv": 0.02134832739830017,
            "coverage_indiv": 0.7212020512440759
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.022408077493309975,
            "warped_l1_indiv": 0.02536441572010517,
            "coverage_indiv": 0.675872889514218
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02391621842980385,
            "warped_l1_indiv": 0.02667735330760479,
            "coverage_indiv": 0.684478672985782
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.021710077300667763,
            "warped_l1_indiv": 0.024571631103754044,
            "coverage_indiv": 0.676056168542654
          }
        }
      },
      {
        "frame_t": 14,
        "frame_t_plus_1": 15,
        "shared_valid_pixels": 564687,
        "shared_coverage": 0.5227034582345972,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.020215854048728943,
            "warped_l1_indiv": 0.02354148030281067,
            "coverage_indiv": 0.6805094786729858
          },
          "NanoGS": {
            "warped_l1_shared": 0.020283402875065804,
            "warped_l1_indiv": 0.022235799580812454,
            "coverage_indiv": 0.6778352710308057
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.020145660266280174,
            "warped_l1_indiv": 0.02345096878707409,
            "coverage_indiv": 0.6804345008886256
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.022478550672531128,
            "warped_l1_indiv": 0.025374654680490494,
            "coverage_indiv": 0.6492585530213271
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.023365957662463188,
            "warped_l1_indiv": 0.026108385995030403,
            "coverage_indiv": 0.659952606635071
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.021537424996495247,
            "warped_l1_indiv": 0.0243244506418705,
            "coverage_indiv": 0.6521697274881516
          }
        }
      },
      {
        "frame_t": 15,
        "frame_t_plus_1": 16,
        "shared_valid_pixels": 532926,
        "shared_coverage": 0.49330383590047394,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.022114811465144157,
            "warped_l1_indiv": 0.02545635774731636,
            "coverage_indiv": 0.6345110707938388
          },
          "NanoGS": {
            "warped_l1_shared": 0.021759528666734695,
            "warped_l1_indiv": 0.023602917790412903,
            "coverage_indiv": 0.6300401732819905
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.021989114582538605,
            "warped_l1_indiv": 0.025303658097982407,
            "coverage_indiv": 0.6343685204383887
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02221512980759144,
            "warped_l1_indiv": 0.027111556380987167,
            "coverage_indiv": 0.6698635589454977
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.022277746349573135,
            "warped_l1_indiv": 0.028234411031007767,
            "coverage_indiv": 0.6859356486966824
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.0221183393150568,
            "warped_l1_indiv": 0.026424653828144073,
            "coverage_indiv": 0.6716084123222749
          }
        }
      },
      {
        "frame_t": 16,
        "frame_t_plus_1": 17,
        "shared_valid_pixels": 600664,
        "shared_coverage": 0.5560056279620853,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.023125752806663513,
            "warped_l1_indiv": 0.024904178455471992,
            "coverage_indiv": 0.6993770364336492
          },
          "NanoGS": {
            "warped_l1_shared": 0.022676177322864532,
            "warped_l1_indiv": 0.024092068895697594,
            "coverage_indiv": 0.7111679872630332
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.022995255887508392,
            "warped_l1_indiv": 0.024769440293312073,
            "coverage_indiv": 0.6992622556279621
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.024561168625950813,
            "warped_l1_indiv": 0.027384275570511818,
            "coverage_indiv": 0.7322719194312797
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.023973161354660988,
            "warped_l1_indiv": 0.02624104917049408,
            "coverage_indiv": 0.7452217861374407
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.024264944717288017,
            "warped_l1_indiv": 0.02632502280175686,
            "coverage_indiv": 0.7284063981042654
          }
        }
      },
      {
        "frame_t": 17,
        "frame_t_plus_1": 18,
        "shared_valid_pixels": 688619,
        "shared_coverage": 0.6374213196090047,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.019719120115041733,
            "warped_l1_indiv": 0.021194346249103546,
            "coverage_indiv": 0.7867779917061611
          },
          "NanoGS": {
            "warped_l1_shared": 0.018767159432172775,
            "warped_l1_indiv": 0.02010386437177658,
            "coverage_indiv": 0.8027334493483412
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.019634366035461426,
            "warped_l1_indiv": 0.021073684096336365,
            "coverage_indiv": 0.7867131960900474
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.023448793217539787,
            "warped_l1_indiv": 0.02576170675456524,
            "coverage_indiv": 0.7678576718009479
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02069106325507164,
            "warped_l1_indiv": 0.022675981745123863,
            "coverage_indiv": 0.8106922023104265
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.021991845220327377,
            "warped_l1_indiv": 0.024545112624764442,
            "coverage_indiv": 0.7630202162322275
          }
        }
      },
      {
        "frame_t": 18,
        "frame_t_plus_1": 19,
        "shared_valid_pixels": 687772,
        "shared_coverage": 0.6366372926540285,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.016083188354969025,
            "warped_l1_indiv": 0.017676936462521553,
            "coverage_indiv": 0.8285730154028436
          },
          "NanoGS": {
            "warped_l1_shared": 0.016093311831355095,
            "warped_l1_indiv": 0.017755568027496338,
            "coverage_indiv": 0.84296875
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.016011632978916168,
            "warped_l1_indiv": 0.017607996240258217,
            "coverage_indiv": 0.8287377813981043
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.021568618714809418,
            "warped_l1_indiv": 0.024209124967455864,
            "coverage_indiv": 0.7978932168246445
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.018142929300665855,
            "warped_l1_indiv": 0.020489521324634552,
            "coverage_indiv": 0.8531064869668247
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02024764008820057,
            "warped_l1_indiv": 0.02300485037267208,
            "coverage_indiv": 0.7953532286729857
          }
        }
      },
      {
        "frame_t": 19,
        "frame_t_plus_1": 20,
        "shared_valid_pixels": 642478,
        "shared_coverage": 0.594710826421801,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.015828048810362816,
            "warped_l1_indiv": 0.017704354599118233,
            "coverage_indiv": 0.8477451125592417
          },
          "NanoGS": {
            "warped_l1_shared": 0.015760738402605057,
            "warped_l1_indiv": 0.017480723559856415,
            "coverage_indiv": 0.8399464973341232
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.015752144157886505,
            "warped_l1_indiv": 0.017625199630856514,
            "coverage_indiv": 0.8477469638625592
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.020782018080353737,
            "warped_l1_indiv": 0.022945435717701912,
            "coverage_indiv": 0.8148178317535545
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.019569652155041695,
            "warped_l1_indiv": 0.02126540057361126,
            "coverage_indiv": 0.8376138551540284
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01903366670012474,
            "warped_l1_indiv": 0.02172039821743965,
            "coverage_indiv": 0.8140254739336493
          }
        }
      },
      {
        "frame_t": 20,
        "frame_t_plus_1": 21,
        "shared_valid_pixels": 633295,
        "shared_coverage": 0.5862105672393365,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.014894230291247368,
            "warped_l1_indiv": 0.01668875478208065,
            "coverage_indiv": 0.8834289840047393
          },
          "NanoGS": {
            "warped_l1_shared": 0.01457574125379324,
            "warped_l1_indiv": 0.016094788908958435,
            "coverage_indiv": 0.8765476895734597
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.014825779013335705,
            "warped_l1_indiv": 0.01660316251218319,
            "coverage_indiv": 0.8832956901658767
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02495555393397808,
            "warped_l1_indiv": 0.024260414764285088,
            "coverage_indiv": 0.8488660767180095
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.028461376205086708,
            "warped_l1_indiv": 0.02743593044579029,
            "coverage_indiv": 0.882907842120853
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01792566478252411,
            "warped_l1_indiv": 0.018717315047979355,
            "coverage_indiv": 0.845105154028436
          }
        }
      },
      {
        "frame_t": 21,
        "frame_t_plus_1": 22,
        "shared_valid_pixels": 657694,
        "shared_coverage": 0.6087955420616113,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.014303606934845448,
            "warped_l1_indiv": 0.015474825166165829,
            "coverage_indiv": 0.9264384626777251
          },
          "NanoGS": {
            "warped_l1_shared": 0.014145031571388245,
            "warped_l1_indiv": 0.01598103530704975,
            "coverage_indiv": 0.9313545986374407
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.014236642979085445,
            "warped_l1_indiv": 0.01540494617074728,
            "coverage_indiv": 0.926267217120853
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.019053990021348,
            "warped_l1_indiv": 0.01864619366824627,
            "coverage_indiv": 0.8909730450236967
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.024438049644231796,
            "warped_l1_indiv": 0.02371036261320114,
            "coverage_indiv": 0.9212205642772512
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.014555733650922775,
            "warped_l1_indiv": 0.015213909558951855,
            "coverage_indiv": 0.8825070349526066
          }
        }
      },
      {
        "frame_t": 22,
        "frame_t_plus_1": 23,
        "shared_valid_pixels": 694615,
        "shared_coverage": 0.6429715269549763,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.012092058546841145,
            "warped_l1_indiv": 0.014519963413476944,
            "coverage_indiv": 0.9526862411137441
          },
          "NanoGS": {
            "warped_l1_shared": 0.014171496964991093,
            "warped_l1_indiv": 0.01870756596326828,
            "coverage_indiv": 0.9533314203199053
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.012044372037053108,
            "warped_l1_indiv": 0.014464608393609524,
            "coverage_indiv": 0.9524585308056872
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.018613744527101517,
            "warped_l1_indiv": 0.01901960000395775,
            "coverage_indiv": 0.9276131146327015
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.019832467660307884,
            "warped_l1_indiv": 0.021173419430851936,
            "coverage_indiv": 0.9487920245853081
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.014708754606544971,
            "warped_l1_indiv": 0.015229359269142151,
            "coverage_indiv": 0.9225322126777251
          }
        }
      },
      {
        "frame_t": 23,
        "frame_t_plus_1": 24,
        "shared_valid_pixels": 772731,
        "shared_coverage": 0.7152797319312796,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.00554210040718317,
            "warped_l1_indiv": 0.00680942926555872,
            "coverage_indiv": 0.9775816424763033
          },
          "NanoGS": {
            "warped_l1_shared": 0.00782941933721304,
            "warped_l1_indiv": 0.01037309505045414,
            "coverage_indiv": 0.980373407879147
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.005527501925826073,
            "warped_l1_indiv": 0.0067823342978954315,
            "coverage_indiv": 0.9773409730450237
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.005057188216596842,
            "warped_l1_indiv": 0.005645440425723791,
            "coverage_indiv": 0.964221712085308
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.006435187999159098,
            "warped_l1_indiv": 0.007196638733148575,
            "coverage_indiv": 0.9781601747630332
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.004987433552742004,
            "warped_l1_indiv": 0.0054955314844846725,
            "coverage_indiv": 0.9588677428909953
          }
        }
      }
    ],
    "stjohann": [
      {
        "frame_t": 0,
        "frame_t_plus_1": 1,
        "shared_valid_pixels": 528187,
        "shared_coverage": 0.48718547077922075,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.008238035254180431,
            "warped_l1_indiv": 0.007209899835288525,
            "coverage_indiv": 0.8209378689492326
          },
          "NanoGS": {
            "warped_l1_shared": 0.009271432645618916,
            "warped_l1_indiv": 0.0075309607200324535,
            "coverage_indiv": 0.8039099394923258
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.008094954304397106,
            "warped_l1_indiv": 0.00714894337579608,
            "coverage_indiv": 0.816841610094451
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.008171895518898964,
            "warped_l1_indiv": 0.006820823531597853,
            "coverage_indiv": 0.9263485094451004
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.008723068051040173,
            "warped_l1_indiv": 0.007704161573201418,
            "coverage_indiv": 0.9324675324675324
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.007665571756660938,
            "warped_l1_indiv": 0.006039293948560953,
            "coverage_indiv": 0.9210762249114521
          }
        }
      },
      {
        "frame_t": 1,
        "frame_t_plus_1": 2,
        "shared_valid_pixels": 433233,
        "shared_coverage": 0.399602457201889,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.012674717232584953,
            "warped_l1_indiv": 0.011421346105635166,
            "coverage_indiv": 0.7249584932113341
          },
          "NanoGS": {
            "warped_l1_shared": 0.014847754500806332,
            "warped_l1_indiv": 0.012289541773498058,
            "coverage_indiv": 0.7067324011216056
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.012355389073491096,
            "warped_l1_indiv": 0.011267085559666157,
            "coverage_indiv": 0.7241892340613931
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.013555101118981838,
            "warped_l1_indiv": 0.011637010611593723,
            "coverage_indiv": 0.869684363931523
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.01618466153740883,
            "warped_l1_indiv": 0.014527799561619759,
            "coverage_indiv": 0.869095889905549
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.013610408641397953,
            "warped_l1_indiv": 0.01100650429725647,
            "coverage_indiv": 0.8663905696576151
          }
        }
      },
      {
        "frame_t": 2,
        "frame_t_plus_1": 3,
        "shared_valid_pixels": 380174,
        "shared_coverage": 0.35066226387249116,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.014537623152136803,
            "warped_l1_indiv": 0.01497246976941824,
            "coverage_indiv": 0.6670030253837071
          },
          "NanoGS": {
            "warped_l1_shared": 0.017636077478528023,
            "warped_l1_indiv": 0.0160856693983078,
            "coverage_indiv": 0.6421487603305785
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.014062641188502312,
            "warped_l1_indiv": 0.014673150144517422,
            "coverage_indiv": 0.6666257747933885
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.016490323469042778,
            "warped_l1_indiv": 0.0168367400765419,
            "coverage_indiv": 0.7946945100354191
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02072363905608654,
            "warped_l1_indiv": 0.02054656483232975,
            "coverage_indiv": 0.7752213695395513
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01617184840142727,
            "warped_l1_indiv": 0.015465276315808296,
            "coverage_indiv": 0.7936310138724911
          }
        }
      },
      {
        "frame_t": 3,
        "frame_t_plus_1": 4,
        "shared_valid_pixels": 309819,
        "shared_coverage": 0.2857687057260921,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.01572285406291485,
            "warped_l1_indiv": 0.016004445031285286,
            "coverage_indiv": 0.5937131050767415
          },
          "NanoGS": {
            "warped_l1_shared": 0.01922362670302391,
            "warped_l1_indiv": 0.016679901629686356,
            "coverage_indiv": 0.5672382305194805
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.015322662889957428,
            "warped_l1_indiv": 0.015756815671920776,
            "coverage_indiv": 0.5953309474616293
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01908760890364647,
            "warped_l1_indiv": 0.01950724422931671,
            "coverage_indiv": 0.6682869687131051
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.023892397060990334,
            "warped_l1_indiv": 0.02468445524573326,
            "coverage_indiv": 0.6499667945690673
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01897321455180645,
            "warped_l1_indiv": 0.019345764070749283,
            "coverage_indiv": 0.6670639020070839
          }
        }
      },
      {
        "frame_t": 4,
        "frame_t_plus_1": 5,
        "shared_valid_pixels": 185876,
        "shared_coverage": 0.1714470188902007,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.018551014363765717,
            "warped_l1_indiv": 0.01978149265050888,
            "coverage_indiv": 0.4772256862455726
          },
          "NanoGS": {
            "warped_l1_shared": 0.01874966360628605,
            "warped_l1_indiv": 0.017393188551068306,
            "coverage_indiv": 0.45641418240850057
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.018466709181666374,
            "warped_l1_indiv": 0.01956436038017273,
            "coverage_indiv": 0.4830357142857143
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02157268486917019,
            "warped_l1_indiv": 0.029943782836198807,
            "coverage_indiv": 0.5649977863046045
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03145572915673256,
            "warped_l1_indiv": 0.03850279375910759,
            "coverage_indiv": 0.4920888060802833
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.027220314368605614,
            "warped_l1_indiv": 0.030609797686338425,
            "coverage_indiv": 0.5566456980519481
          }
        }
      },
      {
        "frame_t": 5,
        "frame_t_plus_1": 6,
        "shared_valid_pixels": 99376,
        "shared_coverage": 0.09166174734356553,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.036659542471170425,
            "warped_l1_indiv": 0.030798587948083878,
            "coverage_indiv": 0.4304014167650531
          },
          "NanoGS": {
            "warped_l1_shared": 0.036465052515268326,
            "warped_l1_indiv": 0.030967388302087784,
            "coverage_indiv": 0.42491606404958676
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03659958392381668,
            "warped_l1_indiv": 0.02899026684463024,
            "coverage_indiv": 0.4399811835891381
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.04231327399611473,
            "warped_l1_indiv": 0.043162498623132706,
            "coverage_indiv": 0.3302436909681228
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.045708030462265015,
            "warped_l1_indiv": 0.06015244498848915,
            "coverage_indiv": 0.20204305637544273
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.04181656613945961,
            "warped_l1_indiv": 0.044738464057445526,
            "coverage_indiv": 0.36333382526564345
          }
        }
      },
      {
        "frame_t": 6,
        "frame_t_plus_1": 7,
        "shared_valid_pixels": 30,
        "shared_coverage": 2.7671192443919717e-05,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.04913437366485596,
            "warped_l1_indiv": 0.031922824680805206,
            "coverage_indiv": 0.17494926948051948
          },
          "NanoGS": {
            "warped_l1_shared": 0.04828191548585892,
            "warped_l1_indiv": 0.0314643457531929,
            "coverage_indiv": 0.1835273391381346
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.04748164117336273,
            "warped_l1_indiv": 0.032256901264190674,
            "coverage_indiv": 0.18641252213695395
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.008091894909739494,
            "warped_l1_indiv": 0.06059439107775688,
            "coverage_indiv": 0.10852549439197166
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04037758335471153,
            "warped_l1_indiv": 0.08600025624036789,
            "coverage_indiv": 0.07499262101534829
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.00757994968444109,
            "warped_l1_indiv": 0.05205731838941574,
            "coverage_indiv": 0.11875276711924439
          }
        }
      },
      {
        "frame_t": 7,
        "frame_t_plus_1": 8,
        "shared_valid_pixels": 90670,
        "shared_coverage": 0.08363156729634003,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.02063084952533245,
            "warped_l1_indiv": 0.02196008525788784,
            "coverage_indiv": 0.2877296708972845
          },
          "NanoGS": {
            "warped_l1_shared": 0.021788910031318665,
            "warped_l1_indiv": 0.021325193345546722,
            "coverage_indiv": 0.39647469008264463
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02052042819559574,
            "warped_l1_indiv": 0.022592131048440933,
            "coverage_indiv": 0.2939234061393152
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.020905915647745132,
            "warped_l1_indiv": 0.029933011159300804,
            "coverage_indiv": 0.25748136806375443
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.0431310199201107,
            "warped_l1_indiv": 0.04623449593782425,
            "coverage_indiv": 0.14788592089728453
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.025280771777033806,
            "warped_l1_indiv": 0.033347517251968384,
            "coverage_indiv": 0.2953659976387249
          }
        }
      },
      {
        "frame_t": 8,
        "frame_t_plus_1": 9,
        "shared_valid_pixels": 569822,
        "shared_coverage": 0.525588474025974,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.021093204617500305,
            "warped_l1_indiv": 0.018707631155848503,
            "coverage_indiv": 0.8863996089138134
          },
          "NanoGS": {
            "warped_l1_shared": 0.0211178008466959,
            "warped_l1_indiv": 0.01869978941977024,
            "coverage_indiv": 0.884400826446281
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02088743820786476,
            "warped_l1_indiv": 0.018628964200615883,
            "coverage_indiv": 0.8871725575560803
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01818878948688507,
            "warped_l1_indiv": 0.01583966426551342,
            "coverage_indiv": 0.871873155253837
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03021378070116043,
            "warped_l1_indiv": 0.02869417332112789,
            "coverage_indiv": 0.6689095705430933
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.019093623384833336,
            "warped_l1_indiv": 0.01648530177772045,
            "coverage_indiv": 0.8562094155844155
          }
        }
      },
      {
        "frame_t": 9,
        "frame_t_plus_1": 10,
        "shared_valid_pixels": 827878,
        "shared_coverage": 0.7636123819362456,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.01731969602406025,
            "warped_l1_indiv": 0.017227647826075554,
            "coverage_indiv": 0.8807685212514758
          },
          "NanoGS": {
            "warped_l1_shared": 0.01745697297155857,
            "warped_l1_indiv": 0.017135662958025932,
            "coverage_indiv": 0.874192923553719
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.01717972755432129,
            "warped_l1_indiv": 0.017125898972153664,
            "coverage_indiv": 0.8814538444510035
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.017034508287906647,
            "warped_l1_indiv": 0.017246495932340622,
            "coverage_indiv": 0.9023529737308147
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02998354472219944,
            "warped_l1_indiv": 0.028599122539162636,
            "coverage_indiv": 0.8893216868358914
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01609593816101551,
            "warped_l1_indiv": 0.016502363607287407,
            "coverage_indiv": 0.9018548922668241
          }
        }
      },
      {
        "frame_t": 10,
        "frame_t_plus_1": 11,
        "shared_valid_pixels": 829765,
        "shared_coverage": 0.7653528999409681,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.01894565485417843,
            "warped_l1_indiv": 0.020467085763812065,
            "coverage_indiv": 0.8656065525383707
          },
          "NanoGS": {
            "warped_l1_shared": 0.018832223489880562,
            "warped_l1_indiv": 0.020223155617713928,
            "coverage_indiv": 0.8584941337072018
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.018780523911118507,
            "warped_l1_indiv": 0.02033207193017006,
            "coverage_indiv": 0.8662540584415584
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01865232363343239,
            "warped_l1_indiv": 0.019169559702277184,
            "coverage_indiv": 0.9137608840023613
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02364497072994709,
            "warped_l1_indiv": 0.024539653211832047,
            "coverage_indiv": 0.9117122933884297
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.016251103952527046,
            "warped_l1_indiv": 0.01670389622449875,
            "coverage_indiv": 0.9134463547815821
          }
        }
      },
      {
        "frame_t": 11,
        "frame_t_plus_1": 12,
        "shared_valid_pixels": 627507,
        "shared_coverage": 0.5787955652302244,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.018254831433296204,
            "warped_l1_indiv": 0.020741237327456474,
            "coverage_indiv": 0.6306273981700118
          },
          "NanoGS": {
            "warped_l1_shared": 0.018346639350056648,
            "warped_l1_indiv": 0.020695878192782402,
            "coverage_indiv": 0.6271057777449823
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.01812000572681427,
            "warped_l1_indiv": 0.020613249391317368,
            "coverage_indiv": 0.63091610094451
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01589677296578884,
            "warped_l1_indiv": 0.019520394504070282,
            "coverage_indiv": 0.8295740481109799
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.020455466583371162,
            "warped_l1_indiv": 0.0241562370210886,
            "coverage_indiv": 0.7360813902007084
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.014416852034628391,
            "warped_l1_indiv": 0.017952555790543556,
            "coverage_indiv": 0.816700487012987
          }
        }
      },
      {
        "frame_t": 12,
        "frame_t_plus_1": 13,
        "shared_valid_pixels": 263422,
        "shared_coverage": 0.24297336186540733,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.029590686783194542,
            "warped_l1_indiv": 0.031787097454071045,
            "coverage_indiv": 0.2752711776859504
          },
          "NanoGS": {
            "warped_l1_shared": 0.029617955908179283,
            "warped_l1_indiv": 0.031520918011665344,
            "coverage_indiv": 0.2689603010625738
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02942933328449726,
            "warped_l1_indiv": 0.03161817416548729,
            "coverage_indiv": 0.2754833234946871
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.021923888474702835,
            "warped_l1_indiv": 0.03047488071024418,
            "coverage_indiv": 0.5933755165289256
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03098767064511776,
            "warped_l1_indiv": 0.04054117202758789,
            "coverage_indiv": 0.4696078069657615
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.018481820821762085,
            "warped_l1_indiv": 0.02789994515478611,
            "coverage_indiv": 0.6321732954545455
          }
        }
      },
      {
        "frame_t": 13,
        "frame_t_plus_1": 14,
        "shared_valid_pixels": 558857,
        "shared_coverage": 0.5154746531877213,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.022790653631091118,
            "warped_l1_indiv": 0.024442406371235847,
            "coverage_indiv": 0.6796164772727272
          },
          "NanoGS": {
            "warped_l1_shared": 0.02289605513215065,
            "warped_l1_indiv": 0.02427820675075054,
            "coverage_indiv": 0.6728720853010626
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02257568947970867,
            "warped_l1_indiv": 0.024267572909593582,
            "coverage_indiv": 0.6798821207201889
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02698400244116783,
            "warped_l1_indiv": 0.02929442748427391,
            "coverage_indiv": 0.778508707201889
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03746802359819412,
            "warped_l1_indiv": 0.03545603156089783,
            "coverage_indiv": 0.7098813828217237
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02288922294974327,
            "warped_l1_indiv": 0.026980672031641006,
            "coverage_indiv": 0.8160889536599764
          }
        }
      },
      {
        "frame_t": 14,
        "frame_t_plus_1": 15,
        "shared_valid_pixels": 799433,
        "shared_coverage": 0.7373754796340024,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.019816946238279343,
            "warped_l1_indiv": 0.01861596293747425,
            "coverage_indiv": 0.8811549955726092
          },
          "NanoGS": {
            "warped_l1_shared": 0.01945284567773342,
            "warped_l1_indiv": 0.018415160477161407,
            "coverage_indiv": 0.8783721959858324
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.019630447030067444,
            "warped_l1_indiv": 0.018454724922776222,
            "coverage_indiv": 0.8813164108618654
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.015619849786162376,
            "warped_l1_indiv": 0.01569647155702114,
            "coverage_indiv": 0.9417816558441559
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.01999329961836338,
            "warped_l1_indiv": 0.019480347633361816,
            "coverage_indiv": 0.9457017414403778
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.014814482070505619,
            "warped_l1_indiv": 0.014860233291983604,
            "coverage_indiv": 0.9404949453955136
          }
        }
      },
      {
        "frame_t": 15,
        "frame_t_plus_1": 16,
        "shared_valid_pixels": 318638,
        "shared_coverage": 0.293903113931523,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.036150164902210236,
            "warped_l1_indiv": 0.030611764639616013,
            "coverage_indiv": 0.4480049070247934
          },
          "NanoGS": {
            "warped_l1_shared": 0.03278707340359688,
            "warped_l1_indiv": 0.027774281799793243,
            "coverage_indiv": 0.4958972845336482
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03568674996495247,
            "warped_l1_indiv": 0.030310653150081635,
            "coverage_indiv": 0.44844118949232586
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02205255813896656,
            "warped_l1_indiv": 0.024693194776773453,
            "coverage_indiv": 0.7653427538370721
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.033136460930109024,
            "warped_l1_indiv": 0.031928010284900665,
            "coverage_indiv": 0.619890975501771
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.022388815879821777,
            "warped_l1_indiv": 0.025552257895469666,
            "coverage_indiv": 0.7648151564344746
          }
        }
      },
      {
        "frame_t": 16,
        "frame_t_plus_1": 17,
        "shared_valid_pixels": 332143,
        "shared_coverage": 0.3063597623966942,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.036969076842069626,
            "warped_l1_indiv": 0.03012114390730858,
            "coverage_indiv": 0.475487012987013
          },
          "NanoGS": {
            "warped_l1_shared": 0.03299889340996742,
            "warped_l1_indiv": 0.026770208030939102,
            "coverage_indiv": 0.5199592311097992
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03651893138885498,
            "warped_l1_indiv": 0.02984556555747986,
            "coverage_indiv": 0.47574896694214874
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.02469525672495365,
            "warped_l1_indiv": 0.026385586708784103,
            "coverage_indiv": 0.7657200044273907
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04045647755265236,
            "warped_l1_indiv": 0.035626087337732315,
            "coverage_indiv": 0.6138153040141676
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.023317301645874977,
            "warped_l1_indiv": 0.026335690170526505,
            "coverage_indiv": 0.7685535345336482
          }
        }
      },
      {
        "frame_t": 17,
        "frame_t_plus_1": 18,
        "shared_valid_pixels": 747255,
        "shared_coverage": 0.6892478969893743,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.015882164239883423,
            "warped_l1_indiv": 0.014709549956023693,
            "coverage_indiv": 0.8755312868949232
          },
          "NanoGS": {
            "warped_l1_shared": 0.014470549300312996,
            "warped_l1_indiv": 0.013506697490811348,
            "coverage_indiv": 0.9017986275088548
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.015695098787546158,
            "warped_l1_indiv": 0.014484867453575134,
            "coverage_indiv": 0.8750986939197166
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.014492933638393879,
            "warped_l1_indiv": 0.013441440649330616,
            "coverage_indiv": 0.9436079545454545
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02061246894299984,
            "warped_l1_indiv": 0.01828102208673954,
            "coverage_indiv": 0.9327119613341204
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.013631823472678661,
            "warped_l1_indiv": 0.01286302786320448,
            "coverage_indiv": 0.9433985758559622
          }
        }
      },
      {
        "frame_t": 18,
        "frame_t_plus_1": 19,
        "shared_valid_pixels": 829857,
        "shared_coverage": 0.7654377582644628,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.012934356927871704,
            "warped_l1_indiv": 0.012315412051975727,
            "coverage_indiv": 0.9573300988783944
          },
          "NanoGS": {
            "warped_l1_shared": 0.012325198389589787,
            "warped_l1_indiv": 0.01184199471026659,
            "coverage_indiv": 0.9567204102715466
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.012642421759665012,
            "warped_l1_indiv": 0.012022793292999268,
            "coverage_indiv": 0.9569463916765053
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.011447313241660595,
            "warped_l1_indiv": 0.010875132866203785,
            "coverage_indiv": 0.9589331832939787
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.014764300547540188,
            "warped_l1_indiv": 0.013506065122783184,
            "coverage_indiv": 0.9627988488783943
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01110270619392395,
            "warped_l1_indiv": 0.010510949417948723,
            "coverage_indiv": 0.9593150457497048
          }
        }
      },
      {
        "frame_t": 19,
        "frame_t_plus_1": 20,
        "shared_valid_pixels": 830978,
        "shared_coverage": 0.7664717384887839,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.009916462935507298,
            "warped_l1_indiv": 0.00942330714315176,
            "coverage_indiv": 0.9657107806965761
          },
          "NanoGS": {
            "warped_l1_shared": 0.009427829645574093,
            "warped_l1_indiv": 0.009059028699994087,
            "coverage_indiv": 0.9654700413223141
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.009696068242192268,
            "warped_l1_indiv": 0.00919146928936243,
            "coverage_indiv": 0.9652754206021251
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.009415497072041035,
            "warped_l1_indiv": 0.008800502866506577,
            "coverage_indiv": 0.9662900309917355
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.011674522422254086,
            "warped_l1_indiv": 0.01078220084309578,
            "coverage_indiv": 0.9698568476977568
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.009131857194006443,
            "warped_l1_indiv": 0.00856664590537548,
            "coverage_indiv": 0.9665898022432113
          }
        }
      },
      {
        "frame_t": 20,
        "frame_t_plus_1": 21,
        "shared_valid_pixels": 834961,
        "shared_coverage": 0.770145550472255,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.007999876514077187,
            "warped_l1_indiv": 0.007706013973802328,
            "coverage_indiv": 0.9737252804014168
          },
          "NanoGS": {
            "warped_l1_shared": 0.007622022181749344,
            "warped_l1_indiv": 0.007424396462738514,
            "coverage_indiv": 0.9736201298701299
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.007842275314033031,
            "warped_l1_indiv": 0.007533826399594545,
            "coverage_indiv": 0.9731856921487604
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.008004737086594105,
            "warped_l1_indiv": 0.007473513018339872,
            "coverage_indiv": 0.9729255829397875
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.00933991651982069,
            "warped_l1_indiv": 0.008570656180381775,
            "coverage_indiv": 0.9767432851239669
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.007776801008731127,
            "warped_l1_indiv": 0.007287860382348299,
            "coverage_indiv": 0.9731884592680047
          }
        }
      },
      {
        "frame_t": 21,
        "frame_t_plus_1": 22,
        "shared_valid_pixels": 842710,
        "shared_coverage": 0.7772930194805194,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.006025318522006273,
            "warped_l1_indiv": 0.005810799542814493,
            "coverage_indiv": 0.9802095631641086
          },
          "NanoGS": {
            "warped_l1_shared": 0.005780065897852182,
            "warped_l1_indiv": 0.005615521688014269,
            "coverage_indiv": 0.9803451520070838
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.005893190857023001,
            "warped_l1_indiv": 0.005676866043359041,
            "coverage_indiv": 0.9797668240850059
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.0062165819108486176,
            "warped_l1_indiv": 0.0058862329460680485,
            "coverage_indiv": 0.9790030991735538
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.006933606695383787,
            "warped_l1_indiv": 0.006420545279979706,
            "coverage_indiv": 0.9823623819362456
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.006058596074581146,
            "warped_l1_indiv": 0.005746427923440933,
            "coverage_indiv": 0.9791303866587957
          }
        }
      },
      {
        "frame_t": 22,
        "frame_t_plus_1": 23,
        "shared_valid_pixels": 851477,
        "shared_coverage": 0.7853794642857143,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.0043044001795351505,
            "warped_l1_indiv": 0.004019598010927439,
            "coverage_indiv": 0.9864604855371901
          },
          "NanoGS": {
            "warped_l1_shared": 0.004115716088563204,
            "warped_l1_indiv": 0.003870556829497218,
            "coverage_indiv": 0.9866385035419126
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.004205911885946989,
            "warped_l1_indiv": 0.0039251153357326984,
            "coverage_indiv": 0.9861662485242031
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.004481717478483915,
            "warped_l1_indiv": 0.004131397232413292,
            "coverage_indiv": 0.9845733102125147
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.004998937714844942,
            "warped_l1_indiv": 0.004610481206327677,
            "coverage_indiv": 0.9874354338842976
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.004495264030992985,
            "warped_l1_indiv": 0.004105978645384312,
            "coverage_indiv": 0.9846046708972845
          }
        }
      },
      {
        "frame_t": 23,
        "frame_t_plus_1": 24,
        "shared_valid_pixels": 860563,
        "shared_coverage": 0.7937601461038961,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.002844792092218995,
            "warped_l1_indiv": 0.0027950105722993612,
            "coverage_indiv": 0.9930370056080283
          },
          "NanoGS": {
            "warped_l1_shared": 0.0025418056175112724,
            "warped_l1_indiv": 0.0025730121415108442,
            "coverage_indiv": 0.9931716720779221
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.002752796746790409,
            "warped_l1_indiv": 0.0027141189202666283,
            "coverage_indiv": 0.9928285492916175
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.003225536085665226,
            "warped_l1_indiv": 0.002815654966980219,
            "coverage_indiv": 0.9910419126328217
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.003291569883003831,
            "warped_l1_indiv": 0.0028788375202566385,
            "coverage_indiv": 0.9932325487012987
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.0031821317970752716,
            "warped_l1_indiv": 0.002760147675871849,
            "coverage_indiv": 0.9910889536599764
          }
        }
      }
    ],
    "stjacob": [
      {
        "frame_t": 0,
        "frame_t_plus_1": 1,
        "shared_valid_pixels": 441566,
        "shared_coverage": 0.4077700206855792,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.013359901495277882,
            "warped_l1_indiv": 0.015669267624616623,
            "coverage_indiv": 0.7445866578014184
          },
          "NanoGS": {
            "warped_l1_shared": 0.009144598618149757,
            "warped_l1_indiv": 0.011769041419029236,
            "coverage_indiv": 0.7743711214539007
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.013067287392914295,
            "warped_l1_indiv": 0.01454179733991623,
            "coverage_indiv": 0.7401291001773049
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.015740476548671722,
            "warped_l1_indiv": 0.016282837837934494,
            "coverage_indiv": 0.7317431294326241
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.011051313020288944,
            "warped_l1_indiv": 0.012299935333430767,
            "coverage_indiv": 0.8267970596926714
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01569046638906002,
            "warped_l1_indiv": 0.01555945910513401,
            "coverage_indiv": 0.731357121749409
          }
        }
      },
      {
        "frame_t": 1,
        "frame_t_plus_1": 2,
        "shared_valid_pixels": 312015,
        "shared_coverage": 0.2881344193262411,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.023331087082624435,
            "warped_l1_indiv": 0.02546965889632702,
            "coverage_indiv": 0.6283161569148936
          },
          "NanoGS": {
            "warped_l1_shared": 0.01644492708146572,
            "warped_l1_indiv": 0.02009243704378605,
            "coverage_indiv": 0.6537040115248227
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02241603471338749,
            "warped_l1_indiv": 0.02338438667356968,
            "coverage_indiv": 0.625782173463357
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.028108688071370125,
            "warped_l1_indiv": 0.028181733563542366,
            "coverage_indiv": 0.596484375
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.022854020819067955,
            "warped_l1_indiv": 0.024701742455363274,
            "coverage_indiv": 0.6877234781323877
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.02796163037419319,
            "warped_l1_indiv": 0.028130652382969856,
            "coverage_indiv": 0.5976174645390071
          }
        }
      },
      {
        "frame_t": 2,
        "frame_t_plus_1": 3,
        "shared_valid_pixels": 252832,
        "shared_coverage": 0.23348108747044918,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03238408640027046,
            "warped_l1_indiv": 0.03327463939785957,
            "coverage_indiv": 0.5639701536643026
          },
          "NanoGS": {
            "warped_l1_shared": 0.02316240593791008,
            "warped_l1_indiv": 0.02658526785671711,
            "coverage_indiv": 0.5850445109338062
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03120887279510498,
            "warped_l1_indiv": 0.030405499041080475,
            "coverage_indiv": 0.557848515070922
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.03820779547095299,
            "warped_l1_indiv": 0.03724846988916397,
            "coverage_indiv": 0.5226673315602837
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03367234766483307,
            "warped_l1_indiv": 0.03540175408124924,
            "coverage_indiv": 0.593183916962175
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.03796597570180893,
            "warped_l1_indiv": 0.03688376769423485,
            "coverage_indiv": 0.5175476507092198
          }
        }
      },
      {
        "frame_t": 3,
        "frame_t_plus_1": 4,
        "shared_valid_pixels": 202359,
        "shared_coverage": 0.1868711214539007,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03751455992460251,
            "warped_l1_indiv": 0.03575275465846062,
            "coverage_indiv": 0.5095033614066193
          },
          "NanoGS": {
            "warped_l1_shared": 0.02925451658666134,
            "warped_l1_indiv": 0.0303211510181427,
            "coverage_indiv": 0.5227208924349882
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.035377196967601776,
            "warped_l1_indiv": 0.03223668411374092,
            "coverage_indiv": 0.5066147680260047
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.042919714003801346,
            "warped_l1_indiv": 0.04017408564686775,
            "coverage_indiv": 0.4638390218676123
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.040781229734420776,
            "warped_l1_indiv": 0.040096648037433624,
            "coverage_indiv": 0.5154661643026005
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.04274275526404381,
            "warped_l1_indiv": 0.039912447333335876,
            "coverage_indiv": 0.45536070478723406
          }
        }
      },
      {
        "frame_t": 4,
        "frame_t_plus_1": 5,
        "shared_valid_pixels": 175136,
        "shared_coverage": 0.16173167848699763,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.030904429033398628,
            "warped_l1_indiv": 0.030727431178092957,
            "coverage_indiv": 0.49473256501182034
          },
          "NanoGS": {
            "warped_l1_shared": 0.027529584243893623,
            "warped_l1_indiv": 0.029528040438890457,
            "coverage_indiv": 0.49699689716312057
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.030509840697050095,
            "warped_l1_indiv": 0.03001413494348526,
            "coverage_indiv": 0.4987422429078014
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.033581022173166275,
            "warped_l1_indiv": 0.03407832235097885,
            "coverage_indiv": 0.44171838061465724
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.03835705295205116,
            "warped_l1_indiv": 0.03925735130906105,
            "coverage_indiv": 0.4593916223404255
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.0349576510488987,
            "warped_l1_indiv": 0.03395308181643486,
            "coverage_indiv": 0.43712784426713946
          }
        }
      },
      {
        "frame_t": 5,
        "frame_t_plus_1": 6,
        "shared_valid_pixels": 137988,
        "shared_coverage": 0.12742686170212766,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.035352032631635666,
            "warped_l1_indiv": 0.03158457577228546,
            "coverage_indiv": 0.47490026595744683
          },
          "NanoGS": {
            "warped_l1_shared": 0.030979352071881294,
            "warped_l1_indiv": 0.02938336320221424,
            "coverage_indiv": 0.4330581412529551
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03526788577437401,
            "warped_l1_indiv": 0.03169224038720131,
            "coverage_indiv": 0.4778017878250591
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.04241963475942612,
            "warped_l1_indiv": 0.038591865450143814,
            "coverage_indiv": 0.36098829048463354
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.05123298615217209,
            "warped_l1_indiv": 0.04844866693019867,
            "coverage_indiv": 0.36354813091016547
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.04304858669638634,
            "warped_l1_indiv": 0.03739713877439499,
            "coverage_indiv": 0.3556312795508274
          }
        }
      },
      {
        "frame_t": 6,
        "frame_t_plus_1": 7,
        "shared_valid_pixels": 122953,
        "shared_coverage": 0.11354259013002364,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.030571486800909042,
            "warped_l1_indiv": 0.03358641639351845,
            "coverage_indiv": 0.42819703014184396
          },
          "NanoGS": {
            "warped_l1_shared": 0.026010150089859962,
            "warped_l1_indiv": 0.03357331454753876,
            "coverage_indiv": 0.3970716976950355
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.030537854880094528,
            "warped_l1_indiv": 0.03332876041531563,
            "coverage_indiv": 0.4282819887706856
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.044479142874479294,
            "warped_l1_indiv": 0.03981931507587433,
            "coverage_indiv": 0.33059434101654844
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.047212813049554825,
            "warped_l1_indiv": 0.048669081181287766,
            "coverage_indiv": 0.3028553486997636
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.03210758417844772,
            "warped_l1_indiv": 0.03384530544281006,
            "coverage_indiv": 0.34740968528368793
          }
        }
      },
      {
        "frame_t": 7,
        "frame_t_plus_1": 8,
        "shared_valid_pixels": 206507,
        "shared_coverage": 0.19070164745862883,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.023656809702515602,
            "warped_l1_indiv": 0.032569628208875656,
            "coverage_indiv": 0.4032635195035461
          },
          "NanoGS": {
            "warped_l1_shared": 0.02431822381913662,
            "warped_l1_indiv": 0.032010339200496674,
            "coverage_indiv": 0.3567071143617021
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02363525703549385,
            "warped_l1_indiv": 0.03238394111394882,
            "coverage_indiv": 0.40278608894799056
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.01775243878364563,
            "warped_l1_indiv": 0.02594585344195366,
            "coverage_indiv": 0.4827275413711584
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.023403799161314964,
            "warped_l1_indiv": 0.035523898899555206,
            "coverage_indiv": 0.5049931663711584
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.017678556963801384,
            "warped_l1_indiv": 0.025413071736693382,
            "coverage_indiv": 0.4819001182033097
          }
        }
      },
      {
        "frame_t": 8,
        "frame_t_plus_1": 9,
        "shared_valid_pixels": 145617,
        "shared_coverage": 0.13447196365248226,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.023732541128993034,
            "warped_l1_indiv": 0.03158075362443924,
            "coverage_indiv": 0.3634271572104019
          },
          "NanoGS": {
            "warped_l1_shared": 0.02711946703493595,
            "warped_l1_indiv": 0.03323449194431305,
            "coverage_indiv": 0.31393967937352246
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.02360101230442524,
            "warped_l1_indiv": 0.031441837549209595,
            "coverage_indiv": 0.3635047281323877
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.015706393867731094,
            "warped_l1_indiv": 0.02461928501725197,
            "coverage_indiv": 0.4582419104609929
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.020826514810323715,
            "warped_l1_indiv": 0.03498706966638565,
            "coverage_indiv": 0.47286033540189126
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.01581748016178608,
            "warped_l1_indiv": 0.02441219426691532,
            "coverage_indiv": 0.4499362810283688
          }
        }
      },
      {
        "frame_t": 9,
        "frame_t_plus_1": 10,
        "shared_valid_pixels": 35408,
        "shared_coverage": 0.03269799054373523,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.04748827591538429,
            "warped_l1_indiv": 0.03937077894806862,
            "coverage_indiv": 0.21404772458628843
          },
          "NanoGS": {
            "warped_l1_shared": 0.048941683024168015,
            "warped_l1_indiv": 0.0437263585627079,
            "coverage_indiv": 0.16795582151300237
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.047202710062265396,
            "warped_l1_indiv": 0.038970768451690674,
            "coverage_indiv": 0.2168929151891253
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.03433651104569435,
            "warped_l1_indiv": 0.026717443019151688,
            "coverage_indiv": 0.38169510933806144
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.052076347172260284,
            "warped_l1_indiv": 0.044425707310438156,
            "coverage_indiv": 0.31828272754137116
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.038055893033742905,
            "warped_l1_indiv": 0.025829287245869637,
            "coverage_indiv": 0.3609199541962175
          }
        }
      },
      {
        "frame_t": 10,
        "frame_t_plus_1": 11,
        "shared_valid_pixels": 17451,
        "shared_coverage": 0.016115359042553193,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.06315402686595917,
            "warped_l1_indiv": 0.05466124787926674,
            "coverage_indiv": 0.14512873079196217
          },
          "NanoGS": {
            "warped_l1_shared": 0.060584284365177155,
            "warped_l1_indiv": 0.05783294886350632,
            "coverage_indiv": 0.12929779846335698
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.06285394728183746,
            "warped_l1_indiv": 0.05353376269340515,
            "coverage_indiv": 0.1509844119385343
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.053573668003082275,
            "warped_l1_indiv": 0.04804757609963417,
            "coverage_indiv": 0.2870558141252955
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.07394415885210037,
            "warped_l1_indiv": 0.06255509704351425,
            "coverage_indiv": 0.2545268173758865
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.059977877885103226,
            "warped_l1_indiv": 0.05227138474583626,
            "coverage_indiv": 0.2722083702718676
          }
        }
      },
      {
        "frame_t": 11,
        "frame_t_plus_1": 12,
        "shared_valid_pixels": 11791,
        "shared_coverage": 0.010888556442080378,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.056283529847860336,
            "warped_l1_indiv": 0.05217700079083443,
            "coverage_indiv": 0.1105007018321513
          },
          "NanoGS": {
            "warped_l1_shared": 0.06753192096948624,
            "warped_l1_indiv": 0.06651557981967926,
            "coverage_indiv": 0.09088172281323877
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.05575227737426758,
            "warped_l1_indiv": 0.050552427768707275,
            "coverage_indiv": 0.11894577423167849
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.051407743245363235,
            "warped_l1_indiv": 0.0500124990940094,
            "coverage_indiv": 0.20538471483451537
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.06718477606773376,
            "warped_l1_indiv": 0.06032971292734146,
            "coverage_indiv": 0.11646627511820332
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.033365849405527115,
            "warped_l1_indiv": 0.045618679374456406,
            "coverage_indiv": 0.1869034426713948
          }
        }
      },
      {
        "frame_t": 12,
        "frame_t_plus_1": 13,
        "shared_valid_pixels": 60964,
        "shared_coverage": 0.05629802009456265,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03354832902550697,
            "warped_l1_indiv": 0.055319223552942276,
            "coverage_indiv": 0.26301898640661936
          },
          "NanoGS": {
            "warped_l1_shared": 0.05196695402264595,
            "warped_l1_indiv": 0.0600818507373333,
            "coverage_indiv": 0.1290586214539007
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03313169255852699,
            "warped_l1_indiv": 0.05344753339886665,
            "coverage_indiv": 0.26884049940898347
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.025964614003896713,
            "warped_l1_indiv": 0.03679738938808441,
            "coverage_indiv": 0.44019374261229316
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04674183949828148,
            "warped_l1_indiv": 0.04133371636271477,
            "coverage_indiv": 0.475746158392435
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.022735904902219772,
            "warped_l1_indiv": 0.02998960390686989,
            "coverage_indiv": 0.46099013741134753
          }
        }
      },
      {
        "frame_t": 13,
        "frame_t_plus_1": 14,
        "shared_valid_pixels": 28152,
        "shared_coverage": 0.025997340425531916,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.01761407032608986,
            "warped_l1_indiv": 0.04034760594367981,
            "coverage_indiv": 0.1255790115248227
          },
          "NanoGS": {
            "warped_l1_shared": 0.018394187092781067,
            "warped_l1_indiv": 0.0503452904522419,
            "coverage_indiv": 0.10410387115839244
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.017355557531118393,
            "warped_l1_indiv": 0.04039022698998451,
            "coverage_indiv": 0.1263242464539007
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.018817851319909096,
            "warped_l1_indiv": 0.041564080864191055,
            "coverage_indiv": 0.43060819296690306
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02451462484896183,
            "warped_l1_indiv": 0.04406983032822609,
            "coverage_indiv": 0.42285571808510636
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.016315728425979614,
            "warped_l1_indiv": 0.030173465609550476,
            "coverage_indiv": 0.39477781471631207
          }
        }
      },
      {
        "frame_t": 14,
        "frame_t_plus_1": 15,
        "shared_valid_pixels": 4312,
        "shared_coverage": 0.003981973995271867,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.06245748698711395,
            "warped_l1_indiv": 0.07630197703838348,
            "coverage_indiv": 0.10777463800236406
          },
          "NanoGS": {
            "warped_l1_shared": 0.05486325919628143,
            "warped_l1_indiv": 0.07702483236789703,
            "coverage_indiv": 0.0962996823286052
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.061916593462228775,
            "warped_l1_indiv": 0.07645653188228607,
            "coverage_indiv": 0.10941101507092199
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.08150900900363922,
            "warped_l1_indiv": 0.06019851565361023,
            "coverage_indiv": 0.30735907949172575
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.09094738215208054,
            "warped_l1_indiv": 0.0675421953201294,
            "coverage_indiv": 0.3802979092789598
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.07210680097341537,
            "warped_l1_indiv": 0.057329852133989334,
            "coverage_indiv": 0.32508772901891253
          }
        }
      },
      {
        "frame_t": 15,
        "frame_t_plus_1": 16,
        "shared_valid_pixels": 6212,
        "shared_coverage": 0.005736554373522458,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.05502009019255638,
            "warped_l1_indiv": 0.0497591458261013,
            "coverage_indiv": 0.19116153221040189
          },
          "NanoGS": {
            "warped_l1_shared": 0.05666796863079071,
            "warped_l1_indiv": 0.05183658376336098,
            "coverage_indiv": 0.1290798611111111
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.05439494550228119,
            "warped_l1_indiv": 0.04981164261698723,
            "coverage_indiv": 0.19233894799054374
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.04216156154870987,
            "warped_l1_indiv": 0.055455781519412994,
            "coverage_indiv": 0.3674146719858156
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.061291154474020004,
            "warped_l1_indiv": 0.060612209141254425,
            "coverage_indiv": 0.48850288120567376
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.03840054199099541,
            "warped_l1_indiv": 0.052492041140794754,
            "coverage_indiv": 0.3839391252955083
          }
        }
      },
      {
        "frame_t": 16,
        "frame_t_plus_1": 17,
        "shared_valid_pixels": 13685,
        "shared_coverage": 0.012637596040189126,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.058919116854667664,
            "warped_l1_indiv": 0.06465451419353485,
            "coverage_indiv": 0.19830082742316785
          },
          "NanoGS": {
            "warped_l1_shared": 0.06651929020881653,
            "warped_l1_indiv": 0.06609249114990234,
            "coverage_indiv": 0.14485446217494088
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.05870208516716957,
            "warped_l1_indiv": 0.06451801210641861,
            "coverage_indiv": 0.20106752364066194
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.05384936183691025,
            "warped_l1_indiv": 0.06617506593465805,
            "coverage_indiv": 0.2863706043144208
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.06710647791624069,
            "warped_l1_indiv": 0.06713958829641342,
            "coverage_indiv": 0.3195016991725768
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.043171342462301254,
            "warped_l1_indiv": 0.06242572143673897,
            "coverage_indiv": 0.3075151447990544
          }
        }
      },
      {
        "frame_t": 17,
        "frame_t_plus_1": 18,
        "shared_valid_pixels": 16256,
        "shared_coverage": 0.015011820330969268,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.04951966926455498,
            "warped_l1_indiv": 0.07105690240859985,
            "coverage_indiv": 0.16066877216312056
          },
          "NanoGS": {
            "warped_l1_shared": 0.04799768701195717,
            "warped_l1_indiv": 0.06843855232000351,
            "coverage_indiv": 0.0824892878250591
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.04884391278028488,
            "warped_l1_indiv": 0.07133084535598755,
            "coverage_indiv": 0.16391566932624113
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.06501014530658722,
            "warped_l1_indiv": 0.06506560742855072,
            "coverage_indiv": 0.25053745567375885
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.0769333690404892,
            "warped_l1_indiv": 0.06450030952692032,
            "coverage_indiv": 0.20488512115839244
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.0766441747546196,
            "warped_l1_indiv": 0.059791963547468185,
            "coverage_indiv": 0.23140237145390072
          }
        }
      },
      {
        "frame_t": 18,
        "frame_t_plus_1": 19,
        "shared_valid_pixels": 1356,
        "shared_coverage": 0.0012522163120567377,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.0525415800511837,
            "warped_l1_indiv": 0.08057625591754913,
            "coverage_indiv": 0.11567948433806147
          },
          "NanoGS": {
            "warped_l1_shared": 0.04555258899927139,
            "warped_l1_indiv": 0.06946299970149994,
            "coverage_indiv": 0.09749002659574468
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.04686732217669487,
            "warped_l1_indiv": 0.08100232481956482,
            "coverage_indiv": 0.11731216755319149
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.048541728407144547,
            "warped_l1_indiv": 0.07169558107852936,
            "coverage_indiv": 0.18254838947990543
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04959571361541748,
            "warped_l1_indiv": 0.0643111988902092,
            "coverage_indiv": 0.14733950206855792
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.05263908579945564,
            "warped_l1_indiv": 0.08154720813035965,
            "coverage_indiv": 0.126421210106383
          }
        }
      },
      {
        "frame_t": 19,
        "frame_t_plus_1": 20,
        "shared_valid_pixels": 2084,
        "shared_coverage": 0.001924497635933806,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.05048473924398422,
            "warped_l1_indiv": 0.07377798855304718,
            "coverage_indiv": 0.16028276447990544
          },
          "NanoGS": {
            "warped_l1_shared": 0.0360112227499485,
            "warped_l1_indiv": 0.06261693686246872,
            "coverage_indiv": 0.12276429521276595
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.05142070725560188,
            "warped_l1_indiv": 0.07535400241613388,
            "coverage_indiv": 0.16305684840425533
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.0659138634800911,
            "warped_l1_indiv": 0.06106976419687271,
            "coverage_indiv": 0.24231493794326242
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.06467799097299576,
            "warped_l1_indiv": 0.06817511469125748,
            "coverage_indiv": 0.2750073877068558
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.09183462709188461,
            "warped_l1_indiv": 0.06324733048677444,
            "coverage_indiv": 0.2002696513002364
          }
        }
      },
      {
        "frame_t": 20,
        "frame_t_plus_1": 21,
        "shared_valid_pixels": 19613,
        "shared_coverage": 0.01811188682033097,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.0332915224134922,
            "warped_l1_indiv": 0.05913392826914787,
            "coverage_indiv": 0.1467540263002364
          },
          "NanoGS": {
            "warped_l1_shared": 0.038602858781814575,
            "warped_l1_indiv": 0.05850105360150337,
            "coverage_indiv": 0.11710992907801418
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.03315317630767822,
            "warped_l1_indiv": 0.059352174401283264,
            "coverage_indiv": 0.15137319001182034
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.03694542869925499,
            "warped_l1_indiv": 0.0591711550951004,
            "coverage_indiv": 0.2595384530141844
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04420182481408119,
            "warped_l1_indiv": 0.05787757411599159,
            "coverage_indiv": 0.25927249556737586
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.04727776721119881,
            "warped_l1_indiv": 0.060725875198841095,
            "coverage_indiv": 0.23528184101654848
          }
        }
      },
      {
        "frame_t": 21,
        "frame_t_plus_1": 22,
        "shared_valid_pixels": 16522,
        "shared_coverage": 0.01525746158392435,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.049308259040117264,
            "warped_l1_indiv": 0.05552388355135918,
            "coverage_indiv": 0.17864952718676122
          },
          "NanoGS": {
            "warped_l1_shared": 0.04579406604170799,
            "warped_l1_indiv": 0.05702458322048187,
            "coverage_indiv": 0.1328051122931442
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.04896415024995804,
            "warped_l1_indiv": 0.05532940477132797,
            "coverage_indiv": 0.17930703309692672
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.04859558865427971,
            "warped_l1_indiv": 0.05019092932343483,
            "coverage_indiv": 0.28381999852245865
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.05104583129286766,
            "warped_l1_indiv": 0.05352563038468361,
            "coverage_indiv": 0.2952654033687943
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.06018098071217537,
            "warped_l1_indiv": 0.05206247419118881,
            "coverage_indiv": 0.3185690011820331
          }
        }
      },
      {
        "frame_t": 22,
        "frame_t_plus_1": 23,
        "shared_valid_pixels": 48620,
        "shared_coverage": 0.04489878841607565,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.03380376845598221,
            "warped_l1_indiv": 0.04086023569107056,
            "coverage_indiv": 0.27516529994089833
          },
          "NanoGS": {
            "warped_l1_shared": 0.03327789157629013,
            "warped_l1_indiv": 0.03640938550233841,
            "coverage_indiv": 0.22278368794326242
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.033581897616386414,
            "warped_l1_indiv": 0.04114381596446037,
            "coverage_indiv": 0.27950003693853426
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.036731671541929245,
            "warped_l1_indiv": 0.04132945463061333,
            "coverage_indiv": 0.3806035756501182
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.04206869751214981,
            "warped_l1_indiv": 0.04525749012827873,
            "coverage_indiv": 0.39930647901891253
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.034579791128635406,
            "warped_l1_indiv": 0.04273875430226326,
            "coverage_indiv": 0.3537086288416076
          }
        }
      },
      {
        "frame_t": 23,
        "frame_t_plus_1": 24,
        "shared_valid_pixels": 198181,
        "shared_coverage": 0.18301289154846337,
        "methods": {
          "Naive_Concat": {
            "warped_l1_shared": 0.02084883116185665,
            "warped_l1_indiv": 0.021692654117941856,
            "coverage_indiv": 0.45967050827423167
          },
          "NanoGS": {
            "warped_l1_shared": 0.01871717907488346,
            "warped_l1_indiv": 0.018751172348856926,
            "coverage_indiv": 0.4318068484042553
          },
          "FlexGaussian_Prune": {
            "warped_l1_shared": 0.020859628915786743,
            "warped_l1_indiv": 0.02169899083673954,
            "coverage_indiv": 0.4619920951536643
          },
          "PUP3DGS": {
            "warped_l1_shared": 0.0206947922706604,
            "warped_l1_indiv": 0.023823760449886322,
            "coverage_indiv": 0.582421875
          },
          "LightGaussian_PruneRecovery": {
            "warped_l1_shared": 0.02476523444056511,
            "warped_l1_indiv": 0.02674362063407898,
            "coverage_indiv": 0.7217124704491725
          },
          "Ours_Gauge_Aligned": {
            "warped_l1_shared": 0.0194172952324152,
            "warped_l1_indiv": 0.021998325362801552,
            "coverage_indiv": 0.5608876329787233
          }
        }
      }
    ]
  },
  "configs": {
    "lk2": {
      "schema_version": "nine_method_extended_evaluation_v1",
      "passed": true,
      "scene": "lk2",
      "source_revision": "20261111_nearclip_fix",
      "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
      "system_methods": [
        "Naive_Concat",
        "Hard_Crop",
        "Simple_Pruning",
        "NanoGS",
        "FlexGaussian_Prune",
        "PUP3DGS",
        "LightGaussian_PruneRecovery",
        "Ours_Factored_McCann",
        "Ours_Gauge_Aligned"
      ],
      "shared_mask_method_count": 9,
      "matched_primitives": 514428,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "near_plane": 0.01,
      "all_methods_same_inputs": true,
      "heldout_used_for_training": false,
      "renderer_runtime": {
        "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001",
        "module": "diff_gaussian_rasterization",
        "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "manifest_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/backend_manifest.json",
        "manifest_sha256": "352251740246c47640387f8cd9f0c3066af302ef298a71544daba7a54d040898",
        "near_plane": 0.01,
        "package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "package_init_sha256": "eafa9c3f670258b34535b7ee2832e6d8410d6a68762037216f04935ccdafba34",
        "actual_extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "actual_extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "actual_package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "torch_version": "2.5.1"
      },
      "trajectory_parameters": {
        "n_frames": 25,
        "start_cam": "12-04_10_00_DSC_0384.jpg",
        "end_cam": "01-08_07_30_IMG_6680.JPG",
        "measured_endpoint_0_angular_error_deg": 0.0,
        "measured_endpoint_1_angular_error_deg": 0.0
      },
      "shared_visibility_rule": "Intersection of all nine individual masks; every method scored on identical support.",
      "raw_reprojection_cache": "Exact float32 error map + bool valid mask for each pair. PNGs are display only.",
      "static_original_parity_tolerance": 0.0005,
      "old_warp_parity_tolerance": 2e-06,
      "source_models": {
        "A": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
          "sha256": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca"
        },
        "B": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
          "sha256": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103"
        }
      },
      "original_covariance_ablation": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/outputs/protocol_v1_acceptance/lk2/covariance_ablation_results.json",
        "sha256": "1365fe71ea4aa399240d1a84f94c6037d0f000211ccaf725104164fad1521c0d",
        "unchanged": true,
        "visibility_scope": "Its original five-rule shared intersection"
      },
      "method_receipts": {
        "Naive_Concat": {
          "path": "methods/Naive_Concat/evaluation.json",
          "sha256": "bc28b20aa90c0c0b9cfbe1957b404f0c52a5b8b73b29a911bc37ffa44923c2e6",
          "bytes": 33245
        },
        "Hard_Crop": {
          "path": "methods/Hard_Crop/evaluation.json",
          "sha256": "035574b6908f6b93b45f83d3feec006201229efe7d45a29ab634da2e6bb25899",
          "bytes": 33183
        },
        "Simple_Pruning": {
          "path": "methods/Simple_Pruning/evaluation.json",
          "sha256": "e9bb2db91a7036bb003c12540816ab6ed898de5b11993b36aa502763b220366c",
          "bytes": 33329
        },
        "NanoGS": {
          "path": "methods/NanoGS/evaluation.json",
          "sha256": "e15d7e8334bebc828238441411a44135001acf290e38d0e4ad78d6da516605c9",
          "bytes": 33076
        },
        "FlexGaussian_Prune": {
          "path": "methods/FlexGaussian_Prune/evaluation.json",
          "sha256": "0810cab88ba5969f709987bb166d1b40072430093794ff3c48864c59e4c44ac8",
          "bytes": 33453
        },
        "PUP3DGS": {
          "path": "methods/PUP3DGS/evaluation.json",
          "sha256": "7858659a8e5fcbc5d308c2a594ff2795f2254a7c75da763b3839b3ee6e0191e5",
          "bytes": 52153
        },
        "LightGaussian_PruneRecovery": {
          "path": "methods/LightGaussian_PruneRecovery/evaluation.json",
          "sha256": "a28930732a9d8326b5f53ab60ac678cddf2f9216b53ba6c1094050c03bd35011",
          "bytes": 57846
        },
        "Ours_Factored_McCann": {
          "path": "methods/Ours_Factored_McCann/evaluation.json",
          "sha256": "b93c679d5352c7eaf5af2911142749d9ffc1e5f2280270b24f16a1e793dde63e",
          "bytes": 33500
        },
        "Ours_Gauge_Aligned": {
          "path": "methods/Ours_Gauge_Aligned/evaluation.json",
          "sha256": "71cd3dce0a5f19b5f46840c9dfa4ef321bfaac060b3b90be0b09c67c5c1f9bb1",
          "bytes": 33458
        }
      },
      "finished_at": "2026-11-11T15:32:43.975702+00:00",
      "implementation_sha256": "5205485eced1b64d545974bc572625a1796e7a8da762939e98b5d6cd44ddfd2c"
    },
    "stjohann": {
      "schema_version": "nine_method_extended_evaluation_v1",
      "passed": true,
      "scene": "stjohann",
      "source_revision": "20261111_nearclip_fix",
      "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
      "system_methods": [
        "Naive_Concat",
        "Hard_Crop",
        "Simple_Pruning",
        "NanoGS",
        "FlexGaussian_Prune",
        "PUP3DGS",
        "LightGaussian_PruneRecovery",
        "Ours_Factored_McCann",
        "Ours_Gauge_Aligned"
      ],
      "shared_mask_method_count": 9,
      "matched_primitives": 804870,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "near_plane": 0.01,
      "all_methods_same_inputs": true,
      "heldout_used_for_training": false,
      "renderer_runtime": {
        "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001",
        "module": "diff_gaussian_rasterization",
        "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "manifest_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/backend_manifest.json",
        "manifest_sha256": "352251740246c47640387f8cd9f0c3066af302ef298a71544daba7a54d040898",
        "near_plane": 0.01,
        "package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "package_init_sha256": "eafa9c3f670258b34535b7ee2832e6d8410d6a68762037216f04935ccdafba34",
        "actual_extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "actual_extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "actual_package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "torch_version": "2.5.1"
      },
      "trajectory_parameters": {
        "n_frames": 25,
        "start_cam": "21-11_09_50_IMG_3562.JPG",
        "end_cam": "01-08_07_30_IMG_6600.JPG",
        "measured_endpoint_0_angular_error_deg": 0.0,
        "measured_endpoint_1_angular_error_deg": 0.0
      },
      "shared_visibility_rule": "Intersection of all nine individual masks; every method scored on identical support.",
      "raw_reprojection_cache": "Exact float32 error map + bool valid mask for each pair. PNGs are display only.",
      "static_original_parity_tolerance": 0.0005,
      "old_warp_parity_tolerance": 2e-06,
      "source_models": {
        "A": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
          "sha256": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70"
        },
        "B": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
          "sha256": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9"
        }
      },
      "original_covariance_ablation": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/outputs/protocol_v1_acceptance/stjohann/covariance_ablation_results.json",
        "sha256": "89047d0c8f6dc85640f5e828f63f2ca558dcb8b1e188433daf5316ec195cd0df",
        "unchanged": true,
        "visibility_scope": "Its original five-rule shared intersection"
      },
      "method_receipts": {
        "Naive_Concat": {
          "path": "methods/Naive_Concat/evaluation.json",
          "sha256": "47e548e4514bb0776dc4f8f6a6e762ac5f95b7e140884699b27f9b7319a9ac3d",
          "bytes": 33132
        },
        "Hard_Crop": {
          "path": "methods/Hard_Crop/evaluation.json",
          "sha256": "a494ec722b3732c70f3d59076d92fe27e8e3af260a5bc4c6016d324a8cf0ed7c",
          "bytes": 33053
        },
        "Simple_Pruning": {
          "path": "methods/Simple_Pruning/evaluation.json",
          "sha256": "a79ec44b0e541c8447dd8718727ea20dc906eb460e243a303b8f014a0f6e3092",
          "bytes": 33194
        },
        "NanoGS": {
          "path": "methods/NanoGS/evaluation.json",
          "sha256": "87c6a610a922b94556f08b51150be5d5bb64dc82ce8c81b45b7207039ecf014c",
          "bytes": 32959
        },
        "FlexGaussian_Prune": {
          "path": "methods/FlexGaussian_Prune/evaluation.json",
          "sha256": "17656203a9b9f764c397f05f0a388aba02fe12fe9b8ef0b75e174d4324dff428",
          "bytes": 33324
        },
        "PUP3DGS": {
          "path": "methods/PUP3DGS/evaluation.json",
          "sha256": "0b81a8dd814c0e2da8da9057f6bf46515a544a355861f2ffa136c42f85f31381",
          "bytes": 51041
        },
        "LightGaussian_PruneRecovery": {
          "path": "methods/LightGaussian_PruneRecovery/evaluation.json",
          "sha256": "a8654768bb9f0fd7a162548310ce3a4500ee08e4eee9839390c64cbb770c07e9",
          "bytes": 55721
        },
        "Ours_Factored_McCann": {
          "path": "methods/Ours_Factored_McCann/evaluation.json",
          "sha256": "5333cb938a9ee25201569bb904e2a44d96cdcbe37cdec2c1b3066b786638606c",
          "bytes": 33381
        },
        "Ours_Gauge_Aligned": {
          "path": "methods/Ours_Gauge_Aligned/evaluation.json",
          "sha256": "cca8b5353ed792d09ca6e72fa6b5948c6492a3e87d562b37711050f3bc8214ee",
          "bytes": 33317
        }
      },
      "finished_at": "2026-11-11T15:40:47.501372+00:00",
      "implementation_sha256": "5205485eced1b64d545974bc572625a1796e7a8da762939e98b5d6cd44ddfd2c"
    },
    "stjacob": {
      "schema_version": "nine_method_extended_evaluation_v1",
      "passed": true,
      "scene": "stjacob",
      "source_revision": "20261111_nearclip_fix",
      "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
      "system_methods": [
        "Naive_Concat",
        "Hard_Crop",
        "Simple_Pruning",
        "NanoGS",
        "FlexGaussian_Prune",
        "PUP3DGS",
        "LightGaussian_PruneRecovery",
        "Ours_Factored_McCann",
        "Ours_Gauge_Aligned"
      ],
      "shared_mask_method_count": 9,
      "matched_primitives": 735211,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "near_plane": 0.01,
      "all_methods_same_inputs": true,
      "heldout_used_for_training": false,
      "renderer_runtime": {
        "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001",
        "module": "diff_gaussian_rasterization",
        "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "manifest_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/backend_manifest.json",
        "manifest_sha256": "352251740246c47640387f8cd9f0c3066af302ef298a71544daba7a54d040898",
        "near_plane": 0.01,
        "package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "package_init_sha256": "eafa9c3f670258b34535b7ee2832e6d8410d6a68762037216f04935ccdafba34",
        "actual_extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
        "actual_extension_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "actual_package_init_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/nearclip_001/diff_gaussian_rasterization/__init__.py",
        "torch_version": "2.5.1"
      },
      "trajectory_parameters": {
        "n_frames": 25,
        "start_cam": "21-11_10_45_IMG_3817.JPG",
        "end_cam": "21-11_10_45_IMG_3937.JPG",
        "measured_endpoint_0_angular_error_deg": 0.0,
        "measured_endpoint_1_angular_error_deg": 0.0
      },
      "shared_visibility_rule": "Intersection of all nine individual masks; every method scored on identical support.",
      "raw_reprojection_cache": "Exact float32 error map + bool valid mask for each pair. PNGs are display only.",
      "static_original_parity_tolerance": 0.0005,
      "old_warp_parity_tolerance": 2e-06,
      "source_models": {
        "A": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
          "sha256": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b"
        },
        "B": {
          "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
          "sha256": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350"
        }
      },
      "original_covariance_ablation": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/outputs/protocol_v1_acceptance/stjacob/covariance_ablation_results.json",
        "sha256": "5fae5921c10d4f0dfe05de5b821b7c52e6758bbdd3c5f37683e56bed4c847105",
        "unchanged": true,
        "visibility_scope": "Its original five-rule shared intersection"
      },
      "method_receipts": {
        "Naive_Concat": {
          "path": "methods/Naive_Concat/evaluation.json",
          "sha256": "1b0c46a348123bd5029e2d993fc2029774871b21db989d6ec619bdb5fa1ce70f",
          "bytes": 33183
        },
        "Hard_Crop": {
          "path": "methods/Hard_Crop/evaluation.json",
          "sha256": "8d9fbaaa1a67ee18e8cc5884e4483b8a8626ef085eabfba3c32e2de6b2b107dd",
          "bytes": 33097
        },
        "Simple_Pruning": {
          "path": "methods/Simple_Pruning/evaluation.json",
          "sha256": "6c579908fd2446819f67089b32c59c4c31996904c6752e1a62e1ff872549093e",
          "bytes": 33261
        },
        "NanoGS": {
          "path": "methods/NanoGS/evaluation.json",
          "sha256": "45d5a74b2db62f1037773b2fcdff276b47e4f74bc6b5a74cfc80136f3311352b",
          "bytes": 33007
        },
        "FlexGaussian_Prune": {
          "path": "methods/FlexGaussian_Prune/evaluation.json",
          "sha256": "9cdc064ded2e81c34ffc2a866a5154cab556882e3e0e306b9487bae06fe6ecad",
          "bytes": 33363
        },
        "PUP3DGS": {
          "path": "methods/PUP3DGS/evaluation.json",
          "sha256": "6a5a7529d7f831f2dd2ef34860d335c08cc294dbd2069f0bce63c2c8ef879b32",
          "bytes": 53483
        },
        "LightGaussian_PruneRecovery": {
          "path": "methods/LightGaussian_PruneRecovery/evaluation.json",
          "sha256": "3a882f1fac4781ecf579009d9592367e069c6845f0a4c8af911db35d5461983e",
          "bytes": 60753
        },
        "Ours_Factored_McCann": {
          "path": "methods/Ours_Factored_McCann/evaluation.json",
          "sha256": "cc339a4c983acd02704272fc2fb840732c8047b11731b8c42a52803ad9c50645",
          "bytes": 33425
        },
        "Ours_Gauge_Aligned": {
          "path": "methods/Ours_Gauge_Aligned/evaluation.json",
          "sha256": "50646b2d928504bbc25c0c83dac7ad0fb7414d81f485f39009746ad1eca46603",
          "bytes": 33369
        }
      },
      "finished_at": "2026-11-11T15:49:16.134257+00:00",
      "implementation_sha256": "5205485eced1b64d545974bc572625a1796e7a8da762939e98b5d6cd44ddfd2c"
    }
  },
  "timing": {
    "lk2": {
      "scope": "Recorded method construction or prune-and-recovery core, plus separately measured shared frozen mapping. Legacy end_to_end key is a sum of these stages, not file-to-file time.",
      "methods": {
        "Naive_Concat": {
          "fusion_stage_latency_ms": 0.9729920029640198,
          "pure_render_latency_ms": 2.061998138427734,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Hard_Crop": {
          "fusion_stage_latency_ms": 1.7127039432525635,
          "pure_render_latency_ms": 1.3243904113769531,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Simple_Pruning": {
          "fusion_stage_latency_ms": 706.8940471056849,
          "pure_render_latency_ms": 1.2690399932861327,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "NanoGS": {
          "fusion_stage_latency_ms": 120914.868235006,
          "pure_render_latency_ms": 1.33925537109375,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "FlexGaussian_Prune": {
          "fusion_stage_latency_ms": 406.2495110556483,
          "pure_render_latency_ms": 1.6932025146484375,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "PUP3DGS": {
          "fusion_stage_latency_ms": 104712.93223800603,
          "pure_render_latency_ms": 1.803785858154297,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "LightGaussian_PruneRecovery": {
          "fusion_stage_latency_ms": 253237.79061902314,
          "pure_render_latency_ms": 3.2385025024414062,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "Ours_Factored_McCann": {
          "fusion_stage_latency_ms": 702.1165550565347,
          "pure_render_latency_ms": 1.316230010986328,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Ours_Gauge_Aligned": {
          "fusion_stage_latency_ms": 722.8342884145677,
          "pure_render_latency_ms": 1.3609671020507812,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        }
      }
    },
    "stjohann": {
      "scope": "Recorded method construction or prune-and-recovery core, plus separately measured shared frozen mapping. Legacy end_to_end key is a sum of these stages, not file-to-file time.",
      "methods": {
        "Naive_Concat": {
          "fusion_stage_latency_ms": 1.1783360242843628,
          "pure_render_latency_ms": 3.787572021484375,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Hard_Crop": {
          "fusion_stage_latency_ms": 1.9372800588607788,
          "pure_render_latency_ms": 2.0459417724609374,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Simple_Pruning": {
          "fusion_stage_latency_ms": 1214.2095729364082,
          "pure_render_latency_ms": 1.9804537963867188,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "NanoGS": {
          "fusion_stage_latency_ms": 168329.45824903436,
          "pure_render_latency_ms": 2.6883551025390626,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "FlexGaussian_Prune": {
          "fusion_stage_latency_ms": 541.1535439779982,
          "pure_render_latency_ms": 2.802534484863281,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "PUP3DGS": {
          "fusion_stage_latency_ms": 125190.65249501728,
          "pure_render_latency_ms": 2.960158386230469,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "LightGaussian_PruneRecovery": {
          "fusion_stage_latency_ms": 330268.42434192076,
          "pure_render_latency_ms": 5.559490966796875,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "Ours_Factored_McCann": {
          "fusion_stage_latency_ms": 1497.9966269051656,
          "pure_render_latency_ms": 1.9132850646972657,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Ours_Gauge_Aligned": {
          "fusion_stage_latency_ms": 1463.12653160654,
          "pure_render_latency_ms": 1.9251507568359374,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        }
      }
    },
    "stjacob": {
      "scope": "Recorded method construction or prune-and-recovery core, plus separately measured shared frozen mapping. Legacy end_to_end key is a sum of these stages, not file-to-file time.",
      "methods": {
        "Naive_Concat": {
          "fusion_stage_latency_ms": 1.0751999616622925,
          "pure_render_latency_ms": 3.107164306640625,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Hard_Crop": {
          "fusion_stage_latency_ms": 1.920032024383545,
          "pure_render_latency_ms": 1.7464729309082032,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Simple_Pruning": {
          "fusion_stage_latency_ms": 977.1793389562517,
          "pure_render_latency_ms": 1.7429708862304687,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "NanoGS": {
          "fusion_stage_latency_ms": 180872.04096000642,
          "pure_render_latency_ms": 1.8182041931152344,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "FlexGaussian_Prune": {
          "fusion_stage_latency_ms": 535.6833629775792,
          "pure_render_latency_ms": 2.3154176330566405,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "PUP3DGS": {
          "fusion_stage_latency_ms": 114282.02069213148,
          "pure_render_latency_ms": 2.257541046142578,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "LightGaussian_PruneRecovery": {
          "fusion_stage_latency_ms": 289245.89634581935,
          "pure_render_latency_ms": 4.94666748046875,
          "optimization_iterations": 5000,
          "recorded_method_scope": "recorded optimization pipeline"
        },
        "Ours_Factored_McCann": {
          "fusion_stage_latency_ms": 1018.2000619126484,
          "pure_render_latency_ms": 1.6566886901855469,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        },
        "Ours_Gauge_Aligned": {
          "fusion_stage_latency_ms": 1039.4327278612182,
          "pure_render_latency_ms": 1.66808349609375,
          "optimization_iterations": 0,
          "recorded_method_scope": "same accepted resident model-construction branch"
        }
      }
    }
  },
  "highlights": {
    "reduction_pct": 47.668112859248254,
    "bi_psnr": 16.545527196616657,
    "morning_lpips": 0.29789106485744316,
    "bi_lpips": 0.2875447363282243,
    "morning_ssim": 0.7282142887512842,
    "peak_mib": 531.7581380208334,
    "shared_warp": 0.025638344949887443,
    "warp_reduction_vs_nanogs": 6.991627060316379,
    "warp_reduction_vs_flex": 3.113359162939202,
    "warp_reduction_vs_light": 19.900262076864568,
    "warp_change_pct_vs_concat": -4.300926665992538,
    "peak_reduction_vs_light_pct": 36.06590034715291,
    "ours_stage_s": 150.67863712001903,
    "stage_speedup_vs_light": 1.9307141078258183,
    "ours_fps": 540.424228321679,
    "latency_ms": 1.9550246175130208,
    "model_memory_reduction_pct_vs_concat": 47.438935285575845
  },
  "baseline_provenance": {
    "lk2": {
      "method_key": "FlexGaussian_Prune",
      "method_label": "FlexGaussian (row-pruning configuration; no SH pruning or quantization)",
      "scene": "lk2",
      "timestamp_iso": "2026-11-11T12:49:05.720804",
      "official_repository": "https://github.com/Supercomputing-System-AI-Lab/FlexGaussian",
      "official_commit": "16f7644735d539a90f51d0de18a9d8a9d697b397",
      "official_git_status": " M submodules/LightGS-rasterizer/cuda_rasterizer/rasterizer_impl.h\n?? submodules/LightGS-rasterizer/diff_gaussian_rasterization_LightGS.egg-info/\n",
      "official_source_sha256": {
        "gaussian_renderer/__init__.py": "f332e135c42b31f4e0b52a3189dae4020aaecb7c4da65f479001f6ddc0b58948",
        "prune.py": "47f52167e9c52a4f466ce2086028587b161c4cfd0997a3b68618af2c99a12ed5",
        "modules.py": "5f4bb1797eeef0e833ba08b0e54745ffd177aa9c50edd8664c02a5d436c15531"
      },
      "input_sha256": {
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/outputs/nerfosr_multitemporal/submap_a_morning.ply": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/outputs/nerfosr_multitemporal/submap_b_sunset.ply": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/outputs/nerfosr_multitemporal/manifest_test_views.json": "745bbcef037638fac96e2c3de85ba26d902b337223ea0e3152afffc939384c69",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/data/nerf_osr/lk2/kai_cameras_normalized.json": "9cdee5399b334f5e16c1e7cf5437dde519204b8b1b27f207f7c9fcf83783a607"
      },
      "adapter_sha256": "08b8296416cc66891b4a4a537bbc315d28bc33d1258d3f8143df2537a8f83895",
      "calibration_camera_names": [
        "01-08_07_30_IMG_6675.JPG",
        "01-08_07_30_IMG_6695.JPG",
        "01-08_07_30_IMG_6700.JPG",
        "07-04_17_30_DSC_0064.jpg",
        "07-04_17_30_DSC_0089.jpg",
        "07-04_17_30_DSC_0119.jpg",
        "07-04_17_30_DSC_0154.jpg",
        "08-04_15_00_DSC_0008.jpg",
        "08-04_18_30_DSC_0178.jpg",
        "08-04_18_30_DSC_0183.jpg",
        "08-08_16_00_IMG_7915.JPG",
        "09-04_13_00_DSC_0254.jpg",
        "09-04_13_00_DSC_0294.jpg",
        "12-04_10_00_DSC_0334.jpg",
        "12-04_10_00_DSC_0399.jpg",
        "28-07_10_00_IMG_5297.JPG",
        "29-07_12_00_IMG_5384.JPG",
        "29-07_12_00_IMG_5492.JPG",
        "29-07_20_30_IMG_5547.JPG",
        "29-07_20_30_IMG_5562.JPG",
        "29-07_20_30_IMG_5567.JPG",
        "C1_DSC_4_5.png",
        "C1_DSC_9_4.png",
        "C3_DSC_3_4.png",
        "C3_DSC_9_3.png",
        "C4_DSC_2_3.png",
        "C4_DSC_3_5.png",
        "C5_DSC_4_5.png",
        "C5_DSC_7_4.png",
        "C6_DSC_10_5.png"
      ],
      "calibration_seed": 42,
      "calibration_selection": "30 sorted-then-seeded non-heldout camera poses; RGB used only for dimensions",
      "excluded_heldout_camera_names": [
        "01-08_07_30_IMG_6680.JPG",
        "07-04_17_30_DSC_0049.jpg",
        "07-04_17_30_DSC_0104.jpg",
        "08-04_15_00_DSC_0058.jpg",
        "08-08_16_00_IMG_7870.JPG",
        "12-04_10_00_DSC_0369.jpg",
        "12-04_10_00_DSC_0374.jpg",
        "12-04_10_00_DSC_0384.jpg"
      ],
      "test_image_values_used_for_selection": false,
      "v_pow": 0.1,
      "sh_rate": 0.0,
      "quantization": false,
      "prune_rate": 0.5045041552367155,
      "input_primitives": 1038208,
      "primitives": 514428,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "score_wall_s": 0.19241630902979523,
      "score_cuda_ms": 192.31869506835938,
      "prune_gather_wall_s": 0.2138332020258531,
      "core_pruning_time_s": 0.4062495110556483,
      "input_load_s": 1.8420972600579262,
      "m2_concat_prepare_s": 0.5745927740354091,
      "build_with_load_m2_warmup_and_ply_write_s": 6.4031337320338935,
      "timing_note": "Core = 30-view official importance + volume score + CPU ranking/pruning + GPU gather. File I/O, M2 and warmup excluded.",
      "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/outputs/protocol_v1_acceptance/lk2/flexgaussian_prune_lk2.ply",
      "output_sha256": "594628435ef24f117282cdc23a39b0b01dc3423ce59c037b126b3c835d8d2b07",
      "output_size_bytes": 127579675,
      "official_pruner_selection_verified": true,
      "ply_roundtrip_max_abs_error": {
        "means": 0.0,
        "scales": 1.4901161193847656e-08,
        "quats": 1.7881393432617188e-07,
        "opacities": 5.960464477539063e-08,
        "shs": 0.0,
        "colors": 0.0
      },
      "evaluation": "Common protocol runner only; no independent metric values written here.",
      "color_alignment_artifact": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/color_alignment.json",
        "sha256": "25fab52ac914a70e16e24c7d5658463a0fcd10c22287d9c1a32c9d6f1d53ab25",
        "schema_version": "color_alignment_v1",
        "revision_id": "20261111_nearclip_fix",
        "selected_candidate": "identity",
        "calibration_config_sha256": "93aea4e4864ba1f6c32c502178493538fb93fe634fe8b6da6ca97c42c001c5df",
        "input_source_sha256": {
          "A": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca",
          "B": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103"
        },
        "shared_calibration_preprocessing_s": 13.767281696083955,
        "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
      }
    },
    "stjohann": {
      "method_key": "FlexGaussian_Prune",
      "method_label": "FlexGaussian (row-pruning configuration; no SH pruning or quantization)",
      "scene": "stjohann",
      "timestamp_iso": "2026-11-11T12:53:46.807839",
      "official_repository": "https://github.com/Supercomputing-System-AI-Lab/FlexGaussian",
      "official_commit": "16f7644735d539a90f51d0de18a9d8a9d697b397",
      "official_git_status": " M submodules/LightGS-rasterizer/cuda_rasterizer/rasterizer_impl.h\n?? submodules/LightGS-rasterizer/diff_gaussian_rasterization_LightGS.egg-info/\n",
      "official_source_sha256": {
        "gaussian_renderer/__init__.py": "f332e135c42b31f4e0b52a3189dae4020aaecb7c4da65f479001f6ddc0b58948",
        "prune.py": "47f52167e9c52a4f466ce2086028587b161c4cfd0997a3b68618af2c99a12ed5",
        "modules.py": "5f4bb1797eeef0e833ba08b0e54745ffd177aa9c50edd8664c02a5d436c15531"
      },
      "input_sha256": {
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/outputs/nerfosr_multitemporal/stjohann/submap_a_morning.ply": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/outputs/nerfosr_multitemporal/stjohann/submap_b_sunset.ply": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/outputs/nerfosr_multitemporal/stjohann/manifest_test_views.json": "9f6449d2220842c023f98f6b5b6f217c00ea153c831c914b47c967c5aa89de78",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/data/nerf_osr/stjohann/kai_cameras_normalized.json": "8286cab6ec3cd7aec06e364e9e398f7129aa3c5de75b60ddb16c59cbe909df45"
      },
      "adapter_sha256": "08b8296416cc66891b4a4a537bbc315d28bc33d1258d3f8143df2537a8f83895",
      "calibration_camera_names": [
        "01-08_07_30_IMG_6530.JPG",
        "01-08_07_30_IMG_6580.JPG",
        "01-08_07_30_IMG_6620.JPG",
        "01-08_07_30_IMG_6625.JPG",
        "01-08_07_30_IMG_6630.JPG",
        "08-08_16_00_IMG_8060.JPG",
        "08-08_16_00_IMG_8080.JPG",
        "08-08_16_00_IMG_8095.JPG",
        "08-08_16_00_IMG_8120.JPG",
        "08-08_16_00_IMG_8140.JPG",
        "19-11_15_50_IMG_2732.JPG",
        "19-11_15_50_IMG_2742.JPG",
        "19-11_15_50_IMG_2772.JPG",
        "19-11_15_50_IMG_2777.JPG",
        "19-11_15_50_IMG_2787.JPG",
        "19-11_15_50_IMG_2797.JPG",
        "19-11_15_50_IMG_2812.JPG",
        "19-11_15_50_IMG_2822.JPG",
        "21-11_09_50_IMG_3502.JPG",
        "21-11_09_50_IMG_3512.JPG",
        "21-11_09_50_IMG_3517.JPG",
        "21-11_09_50_IMG_3532.JPG",
        "21-11_09_50_IMG_3542.JPG",
        "21-11_09_50_IMG_3557.JPG",
        "21-11_09_50_IMG_3572.JPG",
        "21-11_15_30_IMG_4487.JPG",
        "21-11_15_30_IMG_4492.JPG",
        "21-11_15_30_IMG_4507.JPG",
        "21-11_15_30_IMG_4537.JPG",
        "21-11_15_30_IMG_4562.JPG"
      ],
      "calibration_seed": 42,
      "calibration_selection": "30 sorted-then-seeded non-heldout camera poses; RGB used only for dimensions",
      "excluded_heldout_camera_names": [
        "01-08_07_30_IMG_6570.JPG",
        "01-08_07_30_IMG_6600.JPG",
        "01-08_07_30_IMG_6610.JPG",
        "08-08_16_00_IMG_8065.JPG",
        "08-08_16_00_IMG_8105.JPG",
        "21-11_09_50_IMG_3562.JPG",
        "21-11_15_30_IMG_4502.JPG",
        "21-11_15_30_IMG_4557.JPG"
      ],
      "test_image_values_used_for_selection": false,
      "v_pow": 0.1,
      "sh_rate": 0.0,
      "quantization": false,
      "prune_rate": 0.42743401265113207,
      "input_primitives": 1405724,
      "primitives": 804870,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "score_wall_s": 0.23856759397313,
      "score_cuda_ms": 238.47727966308594,
      "prune_gather_wall_s": 0.3025859500048682,
      "core_pruning_time_s": 0.5411535439779982,
      "input_load_s": 2.5027933090459555,
      "m2_concat_prepare_s": 0.7793771249707788,
      "build_with_load_m2_warmup_and_ply_write_s": 6.63124305405654,
      "timing_note": "Core = 30-view official importance + volume score + CPU ranking/pruning + GPU gather. File I/O, M2 and warmup excluded.",
      "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/outputs/protocol_v1_acceptance/stjohann/flexgaussian_prune_stjohann.ply",
      "output_sha256": "8b49ab6f0dbb903df69c4d5f9a82c8420378848a9cecc469eb446095521fd36f",
      "output_size_bytes": 199609291,
      "official_pruner_selection_verified": true,
      "ply_roundtrip_max_abs_error": {
        "means": 0.0,
        "scales": 1.1175870895385742e-08,
        "quats": 1.7881393432617188e-07,
        "opacities": 8.940696716308594e-08,
        "shs": 0.0,
        "colors": 0.0
      },
      "evaluation": "Common protocol runner only; no independent metric values written here.",
      "color_alignment_artifact": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/color_alignment.json",
        "sha256": "39de4224207d9c8770c8d5374be25fca04135cf51d9dc4ec9612d6cb656c3952",
        "schema_version": "color_alignment_v1",
        "revision_id": "20261111_nearclip_fix",
        "selected_candidate": "identity",
        "calibration_config_sha256": "25437f0f50d8e527942c49886ae0621aa987d3435f136596f7d143c67cd611ec",
        "input_source_sha256": {
          "A": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70",
          "B": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9"
        },
        "shared_calibration_preprocessing_s": 16.48385324899573,
        "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
      }
    },
    "stjacob": {
      "method_key": "FlexGaussian_Prune",
      "method_label": "FlexGaussian (row-pruning configuration; no SH pruning or quantization)",
      "scene": "stjacob",
      "timestamp_iso": "2026-11-11T12:45:14.849980",
      "official_repository": "https://github.com/Supercomputing-System-AI-Lab/FlexGaussian",
      "official_commit": "16f7644735d539a90f51d0de18a9d8a9d697b397",
      "official_git_status": " M submodules/LightGS-rasterizer/cuda_rasterizer/rasterizer_impl.h\n?? submodules/LightGS-rasterizer/diff_gaussian_rasterization_LightGS.egg-info/\n",
      "official_source_sha256": {
        "gaussian_renderer/__init__.py": "f332e135c42b31f4e0b52a3189dae4020aaecb7c4da65f479001f6ddc0b58948",
        "prune.py": "47f52167e9c52a4f466ce2086028587b161c4cfd0997a3b68618af2c99a12ed5",
        "modules.py": "5f4bb1797eeef0e833ba08b0e54745ffd177aa9c50edd8664c02a5d436c15531"
      },
      "input_sha256": {
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/outputs/nerfosr_multitemporal/stjacob/submap_a_morning.ply": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/outputs/nerfosr_multitemporal/stjacob/submap_b_sunset.ply": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/outputs/nerfosr_multitemporal/stjacob/manifest_test_views.json": "1efcf2c61a34e70e98e9e6625af6765837f53052ea0ed12f6733624d2ca34812",
        "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/data/nerf_osr/stjacob/kai_cameras_normalized.json": "f2daa136e3d4c208cbca64ba505941c64749f506ae52208ca2de5eb16b40e07d"
      },
      "adapter_sha256": "08b8296416cc66891b4a4a537bbc315d28bc33d1258d3f8143df2537a8f83895",
      "calibration_camera_names": [
        "01-08_7_30_IMG_6745.JPG",
        "01-08_7_30_IMG_6780.JPG",
        "01-08_7_30_IMG_6785.JPG",
        "01-08_7_30_IMG_6790.JPG",
        "01-08_7_30_IMG_6815.JPG",
        "01-08_7_30_IMG_6825.JPG",
        "01-08_7_30_IMG_6830.JPG",
        "01-08_7_30_IMG_6865.JPG",
        "01-08_7_30_IMG_6870.JPG",
        "01-08_7_30_IMG_6890.JPG",
        "10-08_19_00_IMG_8325.JPG",
        "10-08_19_00_IMG_8340.JPG",
        "10-08_19_00_IMG_8350.JPG",
        "10-08_19_00_IMG_8355.JPG",
        "10-08_19_00_IMG_8385.JPG",
        "19-11_16_50_IMG_3027.JPG",
        "19-11_16_50_IMG_3052.JPG",
        "21-11_10_45_IMG_3802.JPG",
        "21-11_10_45_IMG_3807.JPG",
        "21-11_10_45_IMG_3827.JPG",
        "21-11_10_45_IMG_3832.JPG",
        "21-11_10_45_IMG_3897.JPG",
        "21-11_10_45_IMG_3907.JPG",
        "21-11_10_45_IMG_3932.JPG",
        "24-08_16_30_IMG_0006.JPG",
        "24-08_16_30_IMG_0011.JPG",
        "24-08_16_30_IMG_9920.JPG",
        "24-08_16_30_IMG_9940.JPG",
        "24-08_16_30_IMG_9950.JPG",
        "24-08_16_30_IMG_9965.JPG"
      ],
      "calibration_seed": 42,
      "calibration_selection": "30 sorted-then-seeded non-heldout camera poses; RGB used only for dimensions",
      "excluded_heldout_camera_names": [
        "01-08_7_30_IMG_6755.JPG",
        "01-08_7_30_IMG_6800.JPG",
        "10-08_19_00_IMG_8330.JPG",
        "10-08_19_00_IMG_8390.JPG",
        "21-11_10_45_IMG_3817.JPG",
        "21-11_10_45_IMG_3937.JPG",
        "24-08_16_30_IMG_0021.JPG",
        "24-08_16_30_IMG_9890.JPG"
      ],
      "test_image_values_used_for_selection": false,
      "v_pow": 0.1,
      "sh_rate": 0.0,
      "quantization": false,
      "prune_rate": 0.49810580719680625,
      "input_primitives": 1464872,
      "primitives": 735211,
      "background_rgb": [
        0.87,
        0.87,
        0.89
      ],
      "score_wall_s": 0.22044616099447012,
      "score_cuda_ms": 220.36685180664062,
      "prune_gather_wall_s": 0.3152372019831091,
      "core_pruning_time_s": 0.5356833629775792,
      "input_load_s": 2.6220387449720874,
      "m2_concat_prepare_s": 0.8036037359852344,
      "build_with_load_m2_warmup_and_ply_write_s": 7.390801279922016,
      "timing_note": "Core = 30-view official importance + volume score + CPU ranking/pruning + GPU gather. File I/O, M2 and warmup excluded.",
      "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/outputs/protocol_v1_acceptance/stjacob/flexgaussian_prune_stjacob.ply",
      "output_sha256": "79be109e6833487cf6452f304a4995eb41d642bbd20c5e335a3ccea8b8036f01",
      "output_size_bytes": 182333859,
      "official_pruner_selection_verified": true,
      "ply_roundtrip_max_abs_error": {
        "means": 0.0,
        "scales": 3.725290298461914e-09,
        "quats": 1.7881393432617188e-07,
        "opacities": 8.940696716308594e-08,
        "shs": 0.0,
        "colors": 0.0
      },
      "evaluation": "Common protocol runner only; no independent metric values written here.",
      "color_alignment_artifact": {
        "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/color_alignment.json",
        "sha256": "cd2efd1ba9438a76e7602169638c21a6525516d1ab38142dfed7cde4a34bb322",
        "schema_version": "color_alignment_v1",
        "revision_id": "20261111_nearclip_fix",
        "selected_candidate": "identity",
        "calibration_config_sha256": "3ebecf38e1de5c0a040d486f18a4a39f05fdd6285f70c6e8b17e9b398f0eb085",
        "input_source_sha256": {
          "A": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b",
          "B": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350"
        },
        "shared_calibration_preprocessing_s": 16.227499278029427,
        "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
      }
    }
  },
  "ranks": {
    "system": {
      "latency_ms": {
        "NanoGS": 1,
        "FlexGaussian_Prune": 3,
        "PUP3DGS": 4,
        "LightGaussian_PruneRecovery": 5,
        "Ours_Gauge_Aligned": 2
      },
      "peak_mib": {
        "NanoGS": 2,
        "FlexGaussian_Prune": 4,
        "PUP3DGS": 3,
        "LightGaussian_PruneRecovery": 5,
        "Ours_Gauge_Aligned": 1
      },
      "shared_warp": {
        "NanoGS": 4,
        "FlexGaussian_Prune": 3,
        "PUP3DGS": 2,
        "LightGaussian_PruneRecovery": 5,
        "Ours_Gauge_Aligned": 1
      },
      "bi_psnr": {
        "NanoGS": 5,
        "FlexGaussian_Prune": 4,
        "PUP3DGS": 3,
        "LightGaussian_PruneRecovery": 1,
        "Ours_Gauge_Aligned": 1
      },
      "morning_lpips": {
        "NanoGS": 5,
        "FlexGaussian_Prune": 4,
        "PUP3DGS": 2,
        "LightGaussian_PruneRecovery": 3,
        "Ours_Gauge_Aligned": 1
      },
      "morning_ssim": {
        "NanoGS": 5,
        "FlexGaussian_Prune": 4,
        "PUP3DGS": 3,
        "LightGaussian_PruneRecovery": 2,
        "Ours_Gauge_Aligned": 1
      }
    },
    "covariance": {
      "med_vol": {
        "Covariance_Arithmetic_Mean": 4,
        "Raw_Scale_LERP_True_SLERP": 3,
        "Gauge_Aligned_SLERP": 1,
        "Factored_McCann_Wasserstein": 2
      },
      "med_thick": {
        "Covariance_Arithmetic_Mean": 4,
        "Raw_Scale_LERP_True_SLERP": 3,
        "Gauge_Aligned_SLERP": 1,
        "Factored_McCann_Wasserstein": 2
      },
      "normal_dev": {
        "Covariance_Arithmetic_Mean": 3,
        "Raw_Scale_LERP_True_SLERP": 4,
        "Gauge_Aligned_SLERP": 1,
        "Factored_McCann_Wasserstein": 2
      },
      "solve_time_ms": {
        "Covariance_Arithmetic_Mean": 3,
        "Raw_Scale_LERP_True_SLERP": 1,
        "Gauge_Aligned_SLERP": 2,
        "Factored_McCann_Wasserstein": 4
      }
    }
  },
  "ranking_policy": "Ranks 1/2/3 among four published compression baselines and ElasticSubmap-GS (ours); display-precision ties share competition ranks. Concat is an unranked full-model reference. Internal variants and ablations are reported separately rather than competing inside main benchmark rows.",
  "timing_scope": "All rendering measurements rerun in separate method processes on an idle GPU. Stage times include each declared construction/pruning/recovery scope; optimization iteration counts are explicit. Recovery costs are observed wall times: LightGaussian recovery shared GPU1 with another task, whereas PUP recovery used idle GPU0; these costs are not ranked or used for recovery-speed ratios. Peak allocated memory covers the output model and evaluation cameras after releasing the source-builder context.",
  "flex_configuration": "Official FlexGaussian row pruning, SH pruning disabled, original floating-point precision; calibration excludes held-out views.",
  "version": {
    "id": "20261118_coverage_v9",
    "parent": "20261111_pup_light_matched_budget",
    "status": "published"
  },
  "comparison_order": [
    "NanoGS",
    "FlexGaussian_Prune",
    "PUP3DGS",
    "LightGaussian_PruneRecovery",
    "Ours_Gauge_Aligned"
  ],
  "external_method_count": 4,
  "ranked_method_count": 5,
  "evaluation_audit": {
    "lk2": {
      "validation_sha256": "8fa7188c63818a7c30054fd46c4fe201ac6ec9e8356fcf57f6a0cd6fb6a7d219",
      "execution_config_sha256": "03c3eb139dd394fb7db436a4556cf9262af51e53b5e526ce66a2e71105040197",
      "covariance_sha256": "1365fe71ea4aa399240d1a84f94c6037d0f000211ccaf725104164fad1521c0d",
      "source_sha256_verified": true
    },
    "stjohann": {
      "validation_sha256": "dc5dbc11de35c772cab3d7038230ad7c3f936e6bd3d22e637cc0403c3fd0ada1",
      "execution_config_sha256": "739cae77b6c55f986d1a8ee67b0256c6a5aef80ae7a6e76313050fd71f406803",
      "covariance_sha256": "89047d0c8f6dc85640f5e828f63f2ca558dcb8b1e188433daf5316ec195cd0df",
      "source_sha256_verified": true
    },
    "stjacob": {
      "validation_sha256": "11b859de092845e529c9fc55be793c6dfb5d8d62239d63161434932552e5cd10",
      "execution_config_sha256": "a9d7aa3fb121d0e5501daa6e6f0708d18de972db7fdd586add559fc00a99be04",
      "covariance_sha256": "5fae5921c10d4f0dfe05de5b821b7c52e6758bbdd3c5f37683e56bed4c847105",
      "source_sha256_verified": true
    }
  },
  "experiment_plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
  "covariance_scope": {
    "unchanged": true,
    "source_revision": "20261111_nearclip_fix",
    "shared_mask_method_count": 5,
    "main_order": [
      "Covariance_Arithmetic_Mean",
      "Raw_Scale_LERP_True_SLERP",
      "Factored_McCann_Wasserstein",
      "Gauge_Aligned_SLERP"
    ],
    "full_order": [
      "Covariance_Arithmetic_Mean",
      "Raw_Scale_LERP_True_SLERP",
      "Gauge_Aligned_SLERP",
      "Factored_McCann_Wasserstein",
      "Keep_Anchor_A_Covariance"
    ]
  },
  "extended_baseline_provenance": {
    "lk2": {
      "PUP3DGS": {
        "schema_version": "external_baseline_provenance_v1",
        "method_key": "PUP3DGS",
        "method_label": "PUP 3D-GS (matched-budget prune + refinement)",
        "scene": "lk2",
        "experiment_plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "parent_revision": "20261111_nearclip_fix",
        "source_models": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103"
          }
        },
        "input_primitives": 1038208,
        "primitives": 514428,
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/color_alignment.json",
          "sha256": "25fab52ac914a70e16e24c7d5658463a0fcd10c22287d9c1a32c9d6f1d53ab25",
          "schema_version": "color_alignment_v1",
          "revision_id": "20261111_nearclip_fix",
          "selected_candidate": "identity",
          "calibration_config_sha256": "93aea4e4864ba1f6c32c502178493538fb93fe634fe8b6da6ca97c42c001c5df",
          "input_source_sha256": {
            "A": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca",
            "B": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103"
          },
          "shared_calibration_preprocessing_s": 13.767281696083955,
          "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
        },
        "training_camera_names": [
          "01-08_07_30_IMG_6645.JPG",
          "01-08_07_30_IMG_6650.JPG",
          "01-08_07_30_IMG_6655.JPG",
          "01-08_07_30_IMG_6660.JPG",
          "01-08_07_30_IMG_6665.JPG",
          "01-08_07_30_IMG_6670.JPG",
          "01-08_07_30_IMG_6675.JPG",
          "01-08_07_30_IMG_6685.JPG",
          "01-08_07_30_IMG_6690.JPG",
          "01-08_07_30_IMG_6695.JPG",
          "01-08_07_30_IMG_6700.JPG",
          "01-08_07_30_IMG_6705.JPG",
          "01-08_07_30_IMG_6710.JPG",
          "01-08_07_30_IMG_6715.JPG",
          "07-04_17_30_DSC_0059.jpg",
          "07-04_17_30_DSC_0064.jpg",
          "07-04_17_30_DSC_0069.jpg",
          "07-04_17_30_DSC_0079.jpg",
          "07-04_17_30_DSC_0084.jpg",
          "07-04_17_30_DSC_0089.jpg",
          "07-04_17_30_DSC_0094.jpg",
          "07-04_17_30_DSC_0099.jpg",
          "07-04_17_30_DSC_0109.jpg",
          "07-04_17_30_DSC_0114.jpg",
          "07-04_17_30_DSC_0119.jpg",
          "07-04_17_30_DSC_0129.jpg",
          "07-04_17_30_DSC_0134.jpg",
          "07-04_17_30_DSC_0139.jpg",
          "07-04_17_30_DSC_0144.jpg",
          "07-04_17_30_DSC_0149.jpg",
          "07-04_17_30_DSC_0154.jpg",
          "07-04_17_30_DSC_0159.jpg",
          "08-04_15_00_DSC_0003.jpg",
          "08-04_15_00_DSC_0008.jpg",
          "08-04_15_00_DSC_0013.jpg",
          "08-04_15_00_DSC_0018.jpg",
          "08-04_15_00_DSC_0023.jpg",
          "08-04_15_00_DSC_0028.jpg",
          "08-04_15_00_DSC_0033.jpg",
          "08-04_15_00_DSC_0038.jpg",
          "08-04_15_00_DSC_0043.jpg",
          "08-04_15_00_DSC_0048.jpg",
          "08-04_15_00_DSC_0053.jpg",
          "08-04_15_00_DSC_0063.jpg",
          "08-04_15_00_DSC_0068.jpg",
          "08-04_15_00_DSC_0073.jpg",
          "08-04_15_00_DSC_0078.jpg",
          "08-04_15_00_DSC_0083.jpg",
          "08-04_15_00_DSC_0088.jpg",
          "08-04_15_00_DSC_0093.jpg",
          "08-04_15_00_DSC_0098.jpg",
          "08-08_16_00_IMG_7840.JPG",
          "08-08_16_00_IMG_7845.JPG",
          "08-08_16_00_IMG_7850.JPG",
          "08-08_16_00_IMG_7855.JPG",
          "08-08_16_00_IMG_7860.JPG",
          "08-08_16_00_IMG_7865.JPG",
          "08-08_16_00_IMG_7875.JPG",
          "08-08_16_00_IMG_7880.JPG",
          "08-08_16_00_IMG_7885.JPG",
          "08-08_16_00_IMG_7890.JPG",
          "08-08_16_00_IMG_7895.JPG",
          "08-08_16_00_IMG_7900.JPG",
          "08-08_16_00_IMG_7905.JPG",
          "08-08_16_00_IMG_7910.JPG",
          "08-08_16_00_IMG_7915.JPG",
          "12-04_10_00_DSC_0324.jpg",
          "12-04_10_00_DSC_0329.jpg",
          "12-04_10_00_DSC_0334.jpg",
          "12-04_10_00_DSC_0339.jpg",
          "12-04_10_00_DSC_0344.jpg",
          "12-04_10_00_DSC_0359.jpg",
          "12-04_10_00_DSC_0364.jpg",
          "12-04_10_00_DSC_0379.jpg",
          "12-04_10_00_DSC_0389.jpg",
          "12-04_10_00_DSC_0394.jpg",
          "12-04_10_00_DSC_0399.jpg",
          "12-04_10_00_DSC_0404.jpg",
          "12-04_10_00_DSC_0409.jpg",
          "12-04_10_00_DSC_0414.jpg",
          "12-04_10_00_DSC_0419.jpg",
          "12-04_10_00_DSC_0429.jpg",
          "12-04_10_00_DSC_0434.jpg",
          "28-07_10_00_DSC_0026.jpg",
          "28-07_10_00_DSC_0036.jpg",
          "28-07_10_00_DSC_0041.jpg",
          "28-07_10_00_DSC_0046.jpg",
          "28-07_10_00_DSC_0050.jpg",
          "28-07_10_00_DSC_0055.jpg",
          "28-07_10_00_DSC_0060.jpg",
          "28-07_10_00_DSC_0063.jpg",
          "28-07_10_00_DSC_0067.jpg",
          "28-07_10_00_DSC_0077.jpg",
          "28-07_10_00_DSC_0081.jpg",
          "28-07_10_00_DSC_0085.jpg",
          "28-07_10_00_DSC_0090.jpg",
          "28-07_10_00_DSC_0095.jpg",
          "28-07_10_00_DSC_0100.jpg",
          "28-07_10_00_IMG_5227.JPG",
          "28-07_10_00_IMG_5232.JPG",
          "28-07_10_00_IMG_5237.JPG",
          "28-07_10_00_IMG_5242.JPG",
          "28-07_10_00_IMG_5252.JPG",
          "28-07_10_00_IMG_5257.JPG",
          "28-07_10_00_IMG_5262.JPG",
          "28-07_10_00_IMG_5267.JPG",
          "28-07_10_00_IMG_5272.JPG",
          "28-07_10_00_IMG_5277.JPG",
          "28-07_10_00_IMG_5282.JPG",
          "28-07_10_00_IMG_5287.JPG",
          "28-07_10_00_IMG_5292.JPG",
          "28-07_10_00_IMG_5297.JPG"
        ],
        "heldout_camera_names": [
          "01-08_07_30_IMG_6680.JPG",
          "07-04_17_30_DSC_0049.jpg",
          "07-04_17_30_DSC_0104.jpg",
          "08-04_15_00_DSC_0058.jpg",
          "08-08_16_00_IMG_7870.JPG",
          "12-04_10_00_DSC_0369.jpg",
          "12-04_10_00_DSC_0374.jpg",
          "12-04_10_00_DSC_0384.jpg"
        ],
        "test_images_used": false,
        "exposure_sidecars": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/A/exposure_sidecar.json",
            "sha256": "e985901bec9facad7ab1357cd9b09c44cf7bbe011405b84d273a9bdbf7dcbc20"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/B/exposure_sidecar.json",
            "sha256": "be7992de6374b457ae1b4dfc09cc9ba8e218a6d74886a789d95deba6e8855664"
          }
        },
        "frozen_exposure_optimized": false,
        "exposure_in_fisher": false,
        "exposure_in_recovery": true,
        "official_repository": "https://github.com/j-alex-hanson/gaussian-splatting-pup",
        "official_commit": "e971ea4802908c69eab7e8601bb1eddd2e443754",
        "official_source_sha256": {
          "fisher_pool_xyz_scaling.py": "d9a65b31a0739f6b13251697d543914704b34abe9c8ebafa50576a1dbcad262d",
          "fisher_renderer/__init__.py": "47d703a97a33abc11dbae9002e955d4d9c6ed5fff2a2a5f07c0dbc07a2e73f02",
          "prune_finetune.py": "0e0700170fc51ec1c05e47c2094e7654a7ff388ebda663cb7aa6eca88a541e8e",
          "scene/gaussian_model.py": "4194473a769d4c2f437ef5dfb443bef0f749c8742c308a99d0dc21644e7fd6ed",
          "arguments/__init__.py": "657b3a799166329281347a40002384b8c6952db1c9c0f908444c505a9fa9df83"
        },
        "fisher_backend_manifest": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/pup_nearclip_001/backend_manifest.json",
          "sha256": "3fdeaa47330ec8c4034488621af67d0c2af2d04a97d0835a599742888e67f188"
        },
        "common_backend_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "score_downsample": 4,
        "score_definition": "log(svdvals(sum per-view spatial Fisher)).sum",
        "score_camera_names": [
          "01-08_07_30_IMG_6645.JPG",
          "01-08_07_30_IMG_6650.JPG",
          "01-08_07_30_IMG_6655.JPG",
          "01-08_07_30_IMG_6660.JPG",
          "01-08_07_30_IMG_6665.JPG",
          "01-08_07_30_IMG_6670.JPG",
          "01-08_07_30_IMG_6675.JPG",
          "01-08_07_30_IMG_6685.JPG",
          "01-08_07_30_IMG_6690.JPG",
          "01-08_07_30_IMG_6695.JPG",
          "01-08_07_30_IMG_6700.JPG",
          "01-08_07_30_IMG_6705.JPG",
          "01-08_07_30_IMG_6710.JPG",
          "01-08_07_30_IMG_6715.JPG",
          "07-04_17_30_DSC_0059.jpg",
          "07-04_17_30_DSC_0064.jpg",
          "07-04_17_30_DSC_0069.jpg",
          "07-04_17_30_DSC_0079.jpg",
          "07-04_17_30_DSC_0084.jpg",
          "07-04_17_30_DSC_0089.jpg",
          "07-04_17_30_DSC_0094.jpg",
          "07-04_17_30_DSC_0099.jpg",
          "07-04_17_30_DSC_0109.jpg",
          "07-04_17_30_DSC_0114.jpg",
          "07-04_17_30_DSC_0119.jpg",
          "07-04_17_30_DSC_0129.jpg",
          "07-04_17_30_DSC_0134.jpg",
          "07-04_17_30_DSC_0139.jpg",
          "07-04_17_30_DSC_0144.jpg",
          "07-04_17_30_DSC_0149.jpg",
          "07-04_17_30_DSC_0154.jpg",
          "07-04_17_30_DSC_0159.jpg",
          "08-04_15_00_DSC_0003.jpg",
          "08-04_15_00_DSC_0008.jpg",
          "08-04_15_00_DSC_0013.jpg",
          "08-04_15_00_DSC_0018.jpg",
          "08-04_15_00_DSC_0023.jpg",
          "08-04_15_00_DSC_0028.jpg",
          "08-04_15_00_DSC_0033.jpg",
          "08-04_15_00_DSC_0038.jpg",
          "08-04_15_00_DSC_0043.jpg",
          "08-04_15_00_DSC_0048.jpg",
          "08-04_15_00_DSC_0053.jpg",
          "08-04_15_00_DSC_0063.jpg",
          "08-04_15_00_DSC_0068.jpg",
          "08-04_15_00_DSC_0073.jpg",
          "08-04_15_00_DSC_0078.jpg",
          "08-04_15_00_DSC_0083.jpg",
          "08-04_15_00_DSC_0088.jpg",
          "08-04_15_00_DSC_0093.jpg",
          "08-04_15_00_DSC_0098.jpg",
          "08-08_16_00_IMG_7840.JPG",
          "08-08_16_00_IMG_7845.JPG",
          "08-08_16_00_IMG_7850.JPG",
          "08-08_16_00_IMG_7855.JPG",
          "08-08_16_00_IMG_7860.JPG",
          "08-08_16_00_IMG_7865.JPG",
          "08-08_16_00_IMG_7875.JPG",
          "08-08_16_00_IMG_7880.JPG",
          "08-08_16_00_IMG_7885.JPG",
          "08-08_16_00_IMG_7890.JPG",
          "08-08_16_00_IMG_7895.JPG",
          "08-08_16_00_IMG_7900.JPG",
          "08-08_16_00_IMG_7905.JPG",
          "08-08_16_00_IMG_7910.JPG",
          "08-08_16_00_IMG_7915.JPG",
          "12-04_10_00_DSC_0324.jpg",
          "12-04_10_00_DSC_0329.jpg",
          "12-04_10_00_DSC_0334.jpg",
          "12-04_10_00_DSC_0339.jpg",
          "12-04_10_00_DSC_0344.jpg",
          "12-04_10_00_DSC_0359.jpg",
          "12-04_10_00_DSC_0364.jpg",
          "12-04_10_00_DSC_0379.jpg",
          "12-04_10_00_DSC_0389.jpg",
          "12-04_10_00_DSC_0394.jpg",
          "12-04_10_00_DSC_0399.jpg",
          "12-04_10_00_DSC_0404.jpg",
          "12-04_10_00_DSC_0409.jpg",
          "12-04_10_00_DSC_0414.jpg",
          "12-04_10_00_DSC_0419.jpg",
          "12-04_10_00_DSC_0429.jpg",
          "12-04_10_00_DSC_0434.jpg",
          "28-07_10_00_DSC_0026.jpg",
          "28-07_10_00_DSC_0036.jpg",
          "28-07_10_00_DSC_0041.jpg",
          "28-07_10_00_DSC_0046.jpg",
          "28-07_10_00_DSC_0050.jpg",
          "28-07_10_00_DSC_0055.jpg",
          "28-07_10_00_DSC_0060.jpg",
          "28-07_10_00_DSC_0063.jpg",
          "28-07_10_00_DSC_0067.jpg",
          "28-07_10_00_DSC_0077.jpg",
          "28-07_10_00_DSC_0081.jpg",
          "28-07_10_00_DSC_0085.jpg",
          "28-07_10_00_DSC_0090.jpg",
          "28-07_10_00_DSC_0095.jpg",
          "28-07_10_00_DSC_0100.jpg",
          "28-07_10_00_IMG_5227.JPG",
          "28-07_10_00_IMG_5232.JPG",
          "28-07_10_00_IMG_5237.JPG",
          "28-07_10_00_IMG_5242.JPG",
          "28-07_10_00_IMG_5252.JPG",
          "28-07_10_00_IMG_5257.JPG",
          "28-07_10_00_IMG_5262.JPG",
          "28-07_10_00_IMG_5267.JPG",
          "28-07_10_00_IMG_5272.JPG",
          "28-07_10_00_IMG_5277.JPG",
          "28-07_10_00_IMG_5282.JPG",
          "28-07_10_00_IMG_5287.JPG",
          "28-07_10_00_IMG_5292.JPG",
          "28-07_10_00_IMG_5297.JPG"
        ],
        "score_statistics": {
          "negative_infinity_count": 59248,
          "retained_boundary_tie_count": 1
        },
        "pruning_rounds": 1,
        "densification": false,
        "further_pruning": false,
        "rank_tie_break": "Stable descending score, original concatenated row index ascending",
        "optimization_iterations": 5000,
        "checkpoint_selection": "Final fixed update only",
        "optimizer": {
          "iterations": 35000,
          "position_lr_init": 0.00016,
          "position_lr_final": 1.6e-06,
          "position_lr_delay_mult": 0.01,
          "position_lr_max_steps": 35000,
          "feature_lr": 0.0025,
          "opacity_lr": 0.05,
          "scaling_lr": 0.005,
          "rotation_lr": 0.001,
          "percent_dense": 0.01,
          "lambda_dssim": 0.2,
          "densification_interval": 100,
          "opacity_reset_interval": 3000,
          "densify_from_iter": 500,
          "densify_until_iter": 15000,
          "densify_grad_threshold": 0.0002,
          "random_background": false
        },
        "spatial_lr_scale": 0.3477560937404633,
        "recovery_virtual_iterations": [
          30001,
          35000
        ],
        "scheduler": "Official ExponentialLR gamma=0.95 every virtual 400 iterations; xyz schedule from official model",
        "adaptations": [
          "Exact target count instead of threshold-tie percentile removal",
          "One prune/refine round at the common ~50% output budget",
          "Fixed source per-image exposure for refinement only; canonical Fisher scoring",
          "Common normalized cameras, background and 0.01 near-plane rasterization",
          "5000 actual optimizer updates; no final-update skip"
        ],
        "core_method_time_s": 104.71293223800603,
        "stage_timings": {
          "input_and_camera_preparation_s": 6.450431896955706,
          "fisher_score_s": 3.6834721319610253,
          "ranking_pruning_and_score_export_s": 0.10996576002798975,
          "recovery_s": 100.91949434601702,
          "total_with_io_s": 122.65278761996888
        },
        "train_loss_trace": [
          {
            "update": 1,
            "loss": 0.17461203038692474,
            "l1": 0.12120849639177322,
            "elapsed_s": 0.0852629040600732
          },
          {
            "update": 250,
            "loss": 0.0946262776851654,
            "l1": 0.055737774819135666,
            "elapsed_s": 5.060904111014679
          },
          {
            "update": 500,
            "loss": 0.055364616215229034,
            "l1": 0.041329558938741684,
            "elapsed_s": 10.071859110030346
          },
          {
            "update": 750,
            "loss": 0.058029524981975555,
            "l1": 0.034004826098680496,
            "elapsed_s": 15.035748937982135
          },
          {
            "update": 1000,
            "loss": 0.06338176131248474,
            "l1": 0.045195259153842926,
            "elapsed_s": 20.092735017999075
          },
          {
            "update": 1250,
            "loss": 0.07293826341629028,
            "l1": 0.04786400869488716,
            "elapsed_s": 25.157599266036414
          },
          {
            "update": 1500,
            "loss": 0.034666337072849274,
            "l1": 0.026852477341890335,
            "elapsed_s": 30.22255305002909
          },
          {
            "update": 1750,
            "loss": 0.048620328307151794,
            "l1": 0.027103640139102936,
            "elapsed_s": 35.255120918969624
          },
          {
            "update": 2000,
            "loss": 0.051742590963840485,
            "l1": 0.040663186460733414,
            "elapsed_s": 40.20995795598719
          },
          {
            "update": 2250,
            "loss": 0.0924878865480423,
            "l1": 0.05651790276169777,
            "elapsed_s": 45.24887623405084
          },
          {
            "update": 2500,
            "loss": 0.05716762691736221,
            "l1": 0.041026026010513306,
            "elapsed_s": 50.28985313803423
          },
          {
            "update": 2750,
            "loss": 0.04432343691587448,
            "l1": 0.02435137890279293,
            "elapsed_s": 55.33430424402468
          },
          {
            "update": 3000,
            "loss": 0.035812899470329285,
            "l1": 0.028335360810160637,
            "elapsed_s": 60.3609848190099
          },
          {
            "update": 3250,
            "loss": 0.04457711800932884,
            "l1": 0.02742750197649002,
            "elapsed_s": 65.41387661499903
          },
          {
            "update": 3500,
            "loss": 0.1750088334083557,
            "l1": 0.13662923872470856,
            "elapsed_s": 70.47116546006873
          },
          {
            "update": 3750,
            "loss": 0.11797572672367096,
            "l1": 0.10628768056631088,
            "elapsed_s": 75.54305958899204
          },
          {
            "update": 4000,
            "loss": 0.03355349972844124,
            "l1": 0.02129567600786686,
            "elapsed_s": 80.6040052230237
          },
          {
            "update": 4250,
            "loss": 0.03948536515235901,
            "l1": 0.024330221116542816,
            "elapsed_s": 85.65998414705973
          },
          {
            "update": 4500,
            "loss": 0.062323056161403656,
            "l1": 0.038971465080976486,
            "elapsed_s": 90.70710764103569
          },
          {
            "update": 4750,
            "loss": 0.07492982596158981,
            "l1": 0.044340405613183975,
            "elapsed_s": 95.79649187298492
          },
          {
            "update": 5000,
            "loss": 0.03790556266903877,
            "l1": 0.027651354670524597,
            "elapsed_s": 100.91534413804766
          }
        ],
        "seed": 42,
        "first_update_gradient_l1": {
          "_xyz": 186.9890594482422,
          "_features_dc": 0.13616809248924255,
          "_features_rest": 1.4484224319458008,
          "_scaling": 0.1214740201830864,
          "_rotation": 0.9094963073730469,
          "_opacity": 0.0233125239610672
        },
        "ply_roundtrip_max_abs_error": {
          "_xyz": 0.0,
          "_features_dc": 0.0,
          "_features_rest": 0.0,
          "_scaling": 0.0,
          "_rotation": 0.0,
          "_opacity": 0.0
        },
        "common_renderer_ply_roundtrip_max_abs_error": 0.0,
        "gpu_workload_start": {
          "cuda_visible_devices": "0",
          "pid": 2769994,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 425 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 15577 MiB, 52 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2769994, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 386 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\n"
        },
        "gpu_workload_recovery_start": {
          "cuda_visible_devices": "0",
          "pid": 2769994,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 947 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 16364 MiB, 53 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2769994, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 908 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2770260, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 782 MiB\n"
        },
        "gpu_workload_recovery_end": {
          "cuda_visible_devices": "0",
          "pid": 2769994,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 2793 MiB, 89 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 19738 MiB, 99 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2769994, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 2754 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2770260, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 4156 MiB\n"
        },
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/lk2/PUP3DGS/model.ply",
        "output_sha256": "8b348e5c99abaa0f7c99fc5e4b35387f361460e164834b855de3722b4796a600",
        "adapter_sha256": "bf8cc62d0693d8c2a95654fdf73cbc61303264ed8443971bf0ead4faffcb6b0f",
        "pre_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/lk2/PUP3DGS/pre_recovery.ply",
        "pre_recovery_sha256": "556f601bde03e5ad0d48bbe945f252178a09e490f083651f475fe5709e46c373",
        "started_at_utc": "2026-11-11T15:20:46.667867+00:00",
        "completed_at_utc": "2026-11-11T15:22:49.450944+00:00",
        "smoke_only": false,
        "evaluation": "Common evaluator only; this script produces no held-out quality metrics"
      },
      "LightGaussian_PruneRecovery": {
        "schema_version": "matched_budget_baseline_v1",
        "method_key": "LightGaussian_PruneRecovery",
        "smoke_only": false,
        "method_label": "LightGaussian (prune + recovery; SH3, no quantization)",
        "scene": "lk2",
        "official_repository": "https://github.com/VITA-Group/LightGaussian",
        "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
        "official_source_sha256": {
          "scene/gaussian_model.py": "d59fcb30546b079683e627fc4f6085d1f1ba9e472854c14ea09728a3e4a011fe",
          "prune.py": "9abe0801d566776234e65c03ff1a81510f8aa3b560bd9a343719eaec2882f23d",
          "prune_finetune.py": "993cc63be2ea4edab96f117685c3727ba4d736908fdcc18a0371c93d9ea9d2f9",
          "gaussian_renderer/__init__.py": "33cff78749e151683fb5b95bc35d554718c340db629e0b7010a4badb4a34878d",
          "scripts/run_prune_finetune.sh": "2bf55679688cc9cbb1c09a2621845495dec21502617907e33c37be67e661b2f3"
        },
        "adapter_sha256": "a63e7c2f1daea1a11707a047f2bcbb1fd4d2178a6f47ac099cb86fe22cd198fa",
        "plan_path": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/experiment_plan.json",
        "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "source_models": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "de8659e3cd299bd3dbfbd1e79fd153ecdda085725f3bb380b422722328630cca"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "27a47438d73d86cb37cbb1f35f22e4160e4c2802a731caec259def9b6eb43103"
          }
        },
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/benchmark_workspace/color_alignment.json",
          "sha256": "25fab52ac914a70e16e24c7d5658463a0fcd10c22287d9c1a32c9d6f1d53ab25"
        },
        "exposure_sidecars": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/A/exposure_sidecar.json",
            "sha256": "e985901bec9facad7ab1357cd9b09c44cf7bbe011405b84d273a9bdbf7dcbc20"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/lk2/B/exposure_sidecar.json",
            "sha256": "be7992de6374b457ae1b4dfc09cc9ba8e218a6d74886a789d95deba6e8855664"
          }
        },
        "training_camera_names": [
          "01-08_07_30_IMG_6645.JPG",
          "01-08_07_30_IMG_6650.JPG",
          "01-08_07_30_IMG_6655.JPG",
          "01-08_07_30_IMG_6660.JPG",
          "01-08_07_30_IMG_6665.JPG",
          "01-08_07_30_IMG_6670.JPG",
          "01-08_07_30_IMG_6675.JPG",
          "01-08_07_30_IMG_6685.JPG",
          "01-08_07_30_IMG_6690.JPG",
          "01-08_07_30_IMG_6695.JPG",
          "01-08_07_30_IMG_6700.JPG",
          "01-08_07_30_IMG_6705.JPG",
          "01-08_07_30_IMG_6710.JPG",
          "01-08_07_30_IMG_6715.JPG",
          "07-04_17_30_DSC_0059.jpg",
          "07-04_17_30_DSC_0064.jpg",
          "07-04_17_30_DSC_0069.jpg",
          "07-04_17_30_DSC_0079.jpg",
          "07-04_17_30_DSC_0084.jpg",
          "07-04_17_30_DSC_0089.jpg",
          "07-04_17_30_DSC_0094.jpg",
          "07-04_17_30_DSC_0099.jpg",
          "07-04_17_30_DSC_0109.jpg",
          "07-04_17_30_DSC_0114.jpg",
          "07-04_17_30_DSC_0119.jpg",
          "07-04_17_30_DSC_0129.jpg",
          "07-04_17_30_DSC_0134.jpg",
          "07-04_17_30_DSC_0139.jpg",
          "07-04_17_30_DSC_0144.jpg",
          "07-04_17_30_DSC_0149.jpg",
          "07-04_17_30_DSC_0154.jpg",
          "07-04_17_30_DSC_0159.jpg",
          "08-04_15_00_DSC_0003.jpg",
          "08-04_15_00_DSC_0008.jpg",
          "08-04_15_00_DSC_0013.jpg",
          "08-04_15_00_DSC_0018.jpg",
          "08-04_15_00_DSC_0023.jpg",
          "08-04_15_00_DSC_0028.jpg",
          "08-04_15_00_DSC_0033.jpg",
          "08-04_15_00_DSC_0038.jpg",
          "08-04_15_00_DSC_0043.jpg",
          "08-04_15_00_DSC_0048.jpg",
          "08-04_15_00_DSC_0053.jpg",
          "08-04_15_00_DSC_0063.jpg",
          "08-04_15_00_DSC_0068.jpg",
          "08-04_15_00_DSC_0073.jpg",
          "08-04_15_00_DSC_0078.jpg",
          "08-04_15_00_DSC_0083.jpg",
          "08-04_15_00_DSC_0088.jpg",
          "08-04_15_00_DSC_0093.jpg",
          "08-04_15_00_DSC_0098.jpg",
          "08-08_16_00_IMG_7840.JPG",
          "08-08_16_00_IMG_7845.JPG",
          "08-08_16_00_IMG_7850.JPG",
          "08-08_16_00_IMG_7855.JPG",
          "08-08_16_00_IMG_7860.JPG",
          "08-08_16_00_IMG_7865.JPG",
          "08-08_16_00_IMG_7875.JPG",
          "08-08_16_00_IMG_7880.JPG",
          "08-08_16_00_IMG_7885.JPG",
          "08-08_16_00_IMG_7890.JPG",
          "08-08_16_00_IMG_7895.JPG",
          "08-08_16_00_IMG_7900.JPG",
          "08-08_16_00_IMG_7905.JPG",
          "08-08_16_00_IMG_7910.JPG",
          "08-08_16_00_IMG_7915.JPG",
          "12-04_10_00_DSC_0324.jpg",
          "12-04_10_00_DSC_0329.jpg",
          "12-04_10_00_DSC_0334.jpg",
          "12-04_10_00_DSC_0339.jpg",
          "12-04_10_00_DSC_0344.jpg",
          "12-04_10_00_DSC_0359.jpg",
          "12-04_10_00_DSC_0364.jpg",
          "12-04_10_00_DSC_0379.jpg",
          "12-04_10_00_DSC_0389.jpg",
          "12-04_10_00_DSC_0394.jpg",
          "12-04_10_00_DSC_0399.jpg",
          "12-04_10_00_DSC_0404.jpg",
          "12-04_10_00_DSC_0409.jpg",
          "12-04_10_00_DSC_0414.jpg",
          "12-04_10_00_DSC_0419.jpg",
          "12-04_10_00_DSC_0429.jpg",
          "12-04_10_00_DSC_0434.jpg",
          "28-07_10_00_DSC_0026.jpg",
          "28-07_10_00_DSC_0036.jpg",
          "28-07_10_00_DSC_0041.jpg",
          "28-07_10_00_DSC_0046.jpg",
          "28-07_10_00_DSC_0050.jpg",
          "28-07_10_00_DSC_0055.jpg",
          "28-07_10_00_DSC_0060.jpg",
          "28-07_10_00_DSC_0063.jpg",
          "28-07_10_00_DSC_0067.jpg",
          "28-07_10_00_DSC_0077.jpg",
          "28-07_10_00_DSC_0081.jpg",
          "28-07_10_00_DSC_0085.jpg",
          "28-07_10_00_DSC_0090.jpg",
          "28-07_10_00_DSC_0095.jpg",
          "28-07_10_00_DSC_0100.jpg",
          "28-07_10_00_IMG_5227.JPG",
          "28-07_10_00_IMG_5232.JPG",
          "28-07_10_00_IMG_5237.JPG",
          "28-07_10_00_IMG_5242.JPG",
          "28-07_10_00_IMG_5252.JPG",
          "28-07_10_00_IMG_5257.JPG",
          "28-07_10_00_IMG_5262.JPG",
          "28-07_10_00_IMG_5267.JPG",
          "28-07_10_00_IMG_5272.JPG",
          "28-07_10_00_IMG_5277.JPG",
          "28-07_10_00_IMG_5282.JPG",
          "28-07_10_00_IMG_5287.JPG",
          "28-07_10_00_IMG_5292.JPG",
          "28-07_10_00_IMG_5297.JPG"
        ],
        "training_image_sha256": {
          "01-08_07_30_IMG_6645.JPG": "cf0cba8760e2f28a0c27545a0208ad679155cb0917c671e2d5bd28ef70242f53",
          "01-08_07_30_IMG_6650.JPG": "762001f838e2041201db68ec868dd7dfd858d55f0f6521cddbb86f923b8ceb15",
          "01-08_07_30_IMG_6655.JPG": "f30d5cc153c71bf18f397300540ac5b000ca6cfccdb4644b578e24dc02329d6b",
          "01-08_07_30_IMG_6660.JPG": "1a2a339cbb2c09db116a43367631888e428083ea0dfd8ce303aa0196c324604d",
          "01-08_07_30_IMG_6665.JPG": "cc2a53799746dce3eefa722794bb0a336330679a0b4eec6695b1bf9e3757806c",
          "01-08_07_30_IMG_6670.JPG": "5431fb1f8fb08a6b9c0dc8ab89115d9cd4388aef580d7fd991f725d8867fc462",
          "01-08_07_30_IMG_6675.JPG": "98a3da6994fee23171ac6a9faa12c783e68ac73148ac743318007679e76ec688",
          "01-08_07_30_IMG_6685.JPG": "07bc0e7e967dc2e625127772d032ca4f1e0cc10511fc695d1b7b6a926911bbf3",
          "01-08_07_30_IMG_6690.JPG": "ec6e515d02b88cac1a1c44e3328015fe4b01150447146d66111f1a32a4a5bc5d",
          "01-08_07_30_IMG_6695.JPG": "ff458f00920469e043cc46aa0393e17ae1d197bcef999e514983a3bdd3123fa0",
          "01-08_07_30_IMG_6700.JPG": "0bea189adbd4cf58231fad08b65aded56fcd4b9f8d164c3ece718addb0e533e3",
          "01-08_07_30_IMG_6705.JPG": "4980c0eb01886f6728179dffb73c53c9c2fa4a5e1c7cd2ff017e725e38c09506",
          "01-08_07_30_IMG_6710.JPG": "a4a12e27288630a3e0fe305607b8b8091d93efe7378f7295d0dfd58542abd8bc",
          "01-08_07_30_IMG_6715.JPG": "6a4055760a18af2d28e5a62c2bdca81598e72eddf69fd2a6ff8450a7cc72b5a0",
          "07-04_17_30_DSC_0059.jpg": "050286ca675ec1c613af9b1d91b90535fec3c0453e325de215818b592d87d0e1",
          "07-04_17_30_DSC_0064.jpg": "1db74f58705ecff54a11d361ec1d107fbb58a5a14734809c71eb653086e1fa96",
          "07-04_17_30_DSC_0069.jpg": "bf49cea2e134065557e82021d177c61c8d14ade305df8a5574cca435816e10f6",
          "07-04_17_30_DSC_0079.jpg": "57be541800af0cfafabd888c14cc75ec0643070c3e47631800367d50bac8865f",
          "07-04_17_30_DSC_0084.jpg": "c4d22ad50259952e89068fa9659fdf8bb401a98158b3c4065b780bb78cc1ef0b",
          "07-04_17_30_DSC_0089.jpg": "438190dfcd372a74ffe7a417df9895f0be6fc411f62f688ba7e6084799b4ae23",
          "07-04_17_30_DSC_0094.jpg": "c22d914d9224b5856acd59f54c52a4850e50033c20d87be1747e396f7835ffc4",
          "07-04_17_30_DSC_0099.jpg": "faa52c62bb70013ad635e92460fc1cc799f4f732970304aea474019b3333f623",
          "07-04_17_30_DSC_0109.jpg": "e63bbfecbc3efdfc285f672fceeac64c3216c909a5c8bfd1a9e1bd698c041141",
          "07-04_17_30_DSC_0114.jpg": "9833e6e0da0f256d2342d15cc9204e79279e3b7b124bb42b45cce3ee4d2dd10e",
          "07-04_17_30_DSC_0119.jpg": "2a4ee2f0c8d461a44b2a875eb49707081a471894d9355779ec5e6df148249b85",
          "07-04_17_30_DSC_0129.jpg": "6e6c480a14787346c4d3fc0a6de5c61b847570634957bbe90dde41c859c70692",
          "07-04_17_30_DSC_0134.jpg": "49d0e8304aff7045551f45914b9d9268017061194ba6f6972750284eb0e09347",
          "07-04_17_30_DSC_0139.jpg": "df982b6a3ea7886352dfe99a53817e59813de4d546e762174104217b6e4721ff",
          "07-04_17_30_DSC_0144.jpg": "7f1f010b0db4d7de1f62b5ffb74850abd30fb9c35e49d6d7248615b488a0f423",
          "07-04_17_30_DSC_0149.jpg": "e1c1ff8e8aa13937367e83adbe9672f287a9f87b1bb848855118a34062177e82",
          "07-04_17_30_DSC_0154.jpg": "cedf0a4b3cb2201ee12b62e3883b91ef5aa272e7eb788fdc86e8a2ba89f5828d",
          "07-04_17_30_DSC_0159.jpg": "67553a1f282a27dd4f8b1bcc45d3be3560094e233845030b0f31b2d1d2a440a4",
          "08-04_15_00_DSC_0003.jpg": "b4f349d9308afe5e3ae1dccee1e6031df9d7ff2d322144d97572805f9b0fb8c4",
          "08-04_15_00_DSC_0008.jpg": "30c144487e911035b1c4ac72f5f32b63f666590d75cb40fde2e135a7978d6fed",
          "08-04_15_00_DSC_0013.jpg": "0db09eece6f04aec23e6369924094adf69da8a320aa8bd6f84cc42dfaef8b15d",
          "08-04_15_00_DSC_0018.jpg": "db37bfcc328c7b3476cc91b4efefa99e55ec95e27f5aec9ce5b78dc0c938673f",
          "08-04_15_00_DSC_0023.jpg": "c12827b9a0dcd6a5de6a1f6c3152d8b0eb90ac854ff94d578b9f8143917eb814",
          "08-04_15_00_DSC_0028.jpg": "30a6bdb9dd461a4ff2cd9526b1a45bfcdbac9d04cacd31afa61ec8a56eae25db",
          "08-04_15_00_DSC_0033.jpg": "35d84c6dc44a2febe88e79941610fef990fee3090f05a142ce3273e21732a980",
          "08-04_15_00_DSC_0038.jpg": "68d39fa23805ed716f11cd52e14cd20baebe59707d379160a608fcad7afd8b4a",
          "08-04_15_00_DSC_0043.jpg": "6588d61b844d652c7710f98b48d0e8209f216db138babca0bc81f41bc2e15daa",
          "08-04_15_00_DSC_0048.jpg": "f454ae12184a8fb1cf45942e709b9d52bcbfea0af2b772750fdd056f42a9920d",
          "08-04_15_00_DSC_0053.jpg": "00547a64bf1ec59f5f88ee2abe3ad406dc368c0783ff4a8895e170bb965a4d79",
          "08-04_15_00_DSC_0063.jpg": "888be190d3393c276cab7ee784fa1867aa99357a6f784237b04b27c0f08b8e85",
          "08-04_15_00_DSC_0068.jpg": "45086844a636f61a1179c6a00755700f25ee0597f5f6164d4064963d2d22a5ee",
          "08-04_15_00_DSC_0073.jpg": "164bd1dd9656bde54439910c3171d8be7aa77122714858a6388538995bc542f2",
          "08-04_15_00_DSC_0078.jpg": "90513ed21215b4574737d2da3610fd929afc4e2333c70cbbeb2d5c4c4fe59bb0",
          "08-04_15_00_DSC_0083.jpg": "fd0fd910c5808ba04b04f3e55e5dd202e3acca62fee4e43d880c8453cb340efb",
          "08-04_15_00_DSC_0088.jpg": "91a582bbfe3d7aa6b9b81bc423ab4aa1b3fa26165c6389282e3b6010b169eb0a",
          "08-04_15_00_DSC_0093.jpg": "4ba8894c7bcbcb59693067e563cdd8393c32324c611c1b850b8417cc7b54177c",
          "08-04_15_00_DSC_0098.jpg": "986c33c253fd1602206b155d95b4e65d8ced8cce6e30cd37533035cf74a6e9a1",
          "08-08_16_00_IMG_7840.JPG": "cc2e3e07216c9ccee7903357ecae742e51b2163ddbe89b2d040f8cfcbb776474",
          "08-08_16_00_IMG_7845.JPG": "f79192b4305252abca07aa568f8d16486d195de2ec98637a6e24e12072274b82",
          "08-08_16_00_IMG_7850.JPG": "7c5eec8e113cee19dfdd8bde7531c8d8dd9245e8211840dff78ef79bcaddbb53",
          "08-08_16_00_IMG_7855.JPG": "2035e5b3d64de1a4191a299de96b466b2d2401ad7518c11357dd0d35f7841cd5",
          "08-08_16_00_IMG_7860.JPG": "9138173482d06da2f39210287657188e49d3501c8a5f1fbc4285c75393a6e46e",
          "08-08_16_00_IMG_7865.JPG": "dab9185e1988c4da0bddb9f4cb7893002f97f316d8e9f1e2c406a66fd7244567",
          "08-08_16_00_IMG_7875.JPG": "8e3ff5bae23aadb398775ff9499bad14a50ac38509b858848ad34285f8bcf188",
          "08-08_16_00_IMG_7880.JPG": "8720768cc194fbc42cee6c6e48c720625fd27abddcc2d057a4074b5b6b074a84",
          "08-08_16_00_IMG_7885.JPG": "9900e2a37a5af3e1a52302aae2a2ac9c0cec4d266d1b19f36b6c157f70176879",
          "08-08_16_00_IMG_7890.JPG": "8876db63a2fe294fd9322801f8faf5cd142e211b95ebff883c574575a6d62f2e",
          "08-08_16_00_IMG_7895.JPG": "416bd1626c34ffd890a341bd1c1e8b07c1ec80f6fe1a2b78ef002e8191f355d9",
          "08-08_16_00_IMG_7900.JPG": "15f57e4c6f2adb403ab7aa2f5ee0ee22acea852c33f9d44aaf0381d012e9626c",
          "08-08_16_00_IMG_7905.JPG": "67c8d30b40923e708013fe218ae52239a82301b6c985e8bdab61ab6f0ba6803f",
          "08-08_16_00_IMG_7910.JPG": "6fc6b13b200a5d388f0c015cfadc85ba265fc070f0804a21050db89ac2bea7f7",
          "08-08_16_00_IMG_7915.JPG": "caf690c1a0818394f1514f86db9d5b688478db82d5c4eb04e2c3788421e188e6",
          "12-04_10_00_DSC_0324.jpg": "05a64998a949929da6d107c2c119a467e0b3372b07f22dbb7d63e1dd16e8e43e",
          "12-04_10_00_DSC_0329.jpg": "7ea3ce4a3965a0a4cf60a91866a6087491056c0483fdefd1a05800d54e431a95",
          "12-04_10_00_DSC_0334.jpg": "b001cf505ca0be6f9e8337815b9a5c169b033b15f02c0ab195292e294d383982",
          "12-04_10_00_DSC_0339.jpg": "48e8af9932a8a74cad01687c0bb5e860f8db0022dc95df3624922a49724c29d4",
          "12-04_10_00_DSC_0344.jpg": "8ca1b54062be80bd29d192a28701c820013ed19507dccf44c6a1608d86ed230e",
          "12-04_10_00_DSC_0359.jpg": "3492f8d4c1ff2237b7fb90b8a09d14b81a32d37430787d093d86aba53ac1f47b",
          "12-04_10_00_DSC_0364.jpg": "011e0f9409a90547456a0dda561b3c7f95fb2cfa17ee8071f2b6e1a19b7dd3f6",
          "12-04_10_00_DSC_0379.jpg": "67e659e92d3be5ce493c2a95cc4f2a55b6dc3ba14e9ee5abec4478624b806f93",
          "12-04_10_00_DSC_0389.jpg": "485c0b9473ff54d920fcaf7fe59cda03a44f6fca4e89172e41d61315514d04da",
          "12-04_10_00_DSC_0394.jpg": "94ffe14be8b46295227080550644f04de5a9b3c3cd0742f6b05c1066b252cea4",
          "12-04_10_00_DSC_0399.jpg": "d2d3c851da6415505939cc3d91dd42cdbd3de822e6fe0bbc6972c0a4e9c02a38",
          "12-04_10_00_DSC_0404.jpg": "8938a0aad992f449ea2a6f3f13ceb19be709799710f46c781d8e05e5b31fe971",
          "12-04_10_00_DSC_0409.jpg": "3bdd49142ea37b14b0b73f8b86c834ee69e993c73a6c9757b5bf3f5af01f6e3c",
          "12-04_10_00_DSC_0414.jpg": "62f823aca85362563880a62caccb9535b6cfa4521f2585436ef8d3568675766f",
          "12-04_10_00_DSC_0419.jpg": "33329dd53899bcfea3738c68bda604817f90409d325f79195a4999087980d67b",
          "12-04_10_00_DSC_0429.jpg": "e53eb6638c683820ae547005dfb9bee572bfeb57e8aef03d63cee538ca05d3af",
          "12-04_10_00_DSC_0434.jpg": "39603229682f93177431af3f4070045e9ee127e44ccc8aa7e6c8aaee56837287",
          "28-07_10_00_DSC_0026.jpg": "b3469b83254d88bd59a13adf9793ba29e6af3ffa6d8907e864494ff98c60cf41",
          "28-07_10_00_DSC_0036.jpg": "733c8da94db414ab6b2c0b76fb9df208ffb2b19b33c4f381c18bb60218510f83",
          "28-07_10_00_DSC_0041.jpg": "5da3d7f874b64aef321468ed576cefab7a19e87fee71774276008f815ea53c51",
          "28-07_10_00_DSC_0046.jpg": "6f379abc0570067eb85198f88f239feb59c3c0d325baff9bea97d146665e7ce8",
          "28-07_10_00_DSC_0050.jpg": "c1571a9e5dcd052c50fba1789362e372efee4e8cc51160a1e18f460b967fa95c",
          "28-07_10_00_DSC_0055.jpg": "13b393d2d52657964226a36c815ede5dd061b1d62cae0addc6cc83794ed08b2f",
          "28-07_10_00_DSC_0060.jpg": "1683af7c52ad852fda17ff81127e685089583b72ccf954b25d7d5a331b654f30",
          "28-07_10_00_DSC_0063.jpg": "53709c6770e26af2370fb1bc28a192eda46b369ed98fb6d6486b9833d683413e",
          "28-07_10_00_DSC_0067.jpg": "d8ab37bae38f26713e8e3ce7e9ff963505ec73122307a5111ad5807f3d6f4c75",
          "28-07_10_00_DSC_0077.jpg": "04f78e1faa2515e2782a170ae4a1c04c01291fa575944e6cd971eda4c0053c82",
          "28-07_10_00_DSC_0081.jpg": "6f1e2bd0a7a8a7c9c3b0dccd2297b431c3e46c7cdda9c02fccc72b724da517fe",
          "28-07_10_00_DSC_0085.jpg": "d147040eca41455a52a8fd85d45bf6b14a33dae1398439993a0750d8e9642c01",
          "28-07_10_00_DSC_0090.jpg": "1fa1e652e82ce780a4e42acd4b3826d0450d3bd38c2cf73ffb95dc1f31df0051",
          "28-07_10_00_DSC_0095.jpg": "161c70818b599cb6a9ff3fed17d6369b3f4c2d11c3a741cffc2d98dae43387a5",
          "28-07_10_00_DSC_0100.jpg": "ce763d58267bb677e94ae9e087d5ab4400309a55793b452aa21a81978e07aac4",
          "28-07_10_00_IMG_5227.JPG": "646947d88f8344624fe387888634910b824a910cc13ad239d31818a3fa23d69a",
          "28-07_10_00_IMG_5232.JPG": "6d9ccf0bfb55567e6cb6945814406e43d5c944e6806ffbc1c7d03bd8889f4532",
          "28-07_10_00_IMG_5237.JPG": "471f2d16168cab5b4c0d620252c5c635ebe25d71bdd83eeec77d9158e709dd24",
          "28-07_10_00_IMG_5242.JPG": "4acbbbf9f80e5a7a03a39e583f1d3542c4958ae4603b01bd5b1224ac5d62d3f3",
          "28-07_10_00_IMG_5252.JPG": "79e1537a4b58248986d5885870f6986e4f480b328b3a8faa31fb02aeeea69c2f",
          "28-07_10_00_IMG_5257.JPG": "58b734e2f042fbcf5b4d9ab8c6f5908302a07a067da120db337e73c3c0b6339a",
          "28-07_10_00_IMG_5262.JPG": "4c2c0ef4806b2e7d96b81b32510ee51fc37dbf3c4e20bac3b4822cb9ebc40dad",
          "28-07_10_00_IMG_5267.JPG": "ee0b31fa7d622c802f88b009a5b718173697f13edacc51fa6d63673ecacf6814",
          "28-07_10_00_IMG_5272.JPG": "5a8f09272d3c0e680aad61dc7bcc33aec672d1082d0066144f9d55e0b96c90a7",
          "28-07_10_00_IMG_5277.JPG": "eb9b9b25800009597471f3c1df498b779280f635e648cd9866e6e849059acf17",
          "28-07_10_00_IMG_5282.JPG": "90ee228f91c576e3f380ba0ab4190d838afca4ec3d0ccf2894b201b942b1676b",
          "28-07_10_00_IMG_5287.JPG": "d4e8c543b54b519b392f697b818ec8816e4fabd3bbd6048c80d96b392bad5efb",
          "28-07_10_00_IMG_5292.JPG": "7ce8ab6f01332c38fa2a0788b91dae8b4ee9e6157a3a1e320961dd33d4343496",
          "28-07_10_00_IMG_5297.JPG": "560a976af9cc36f0eaf23ea8b760946fbc1adc9eb7b16f5390fc50a05a110703"
        },
        "heldout_camera_names": [
          "01-08_07_30_IMG_6680.JPG",
          "07-04_17_30_DSC_0049.jpg",
          "07-04_17_30_DSC_0104.jpg",
          "08-04_15_00_DSC_0058.jpg",
          "08-08_16_00_IMG_7870.JPG",
          "12-04_10_00_DSC_0369.jpg",
          "12-04_10_00_DSC_0374.jpg",
          "12-04_10_00_DSC_0384.jpg"
        ],
        "heldout_used_for_training_or_selection": false,
        "cameras_json": {
          "path": "/data2/Hairo/ElasticSubmap-GS/data/nerf_osr/lk2/kai_cameras_normalized.json",
          "sha256": "9cdee5399b334f5e16c1e7cf5437dde519204b8b1b27f207f7c9fcf83783a607"
        },
        "input_primitives": 1038208,
        "primitives": 514428,
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/lk2/LightGaussian_PruneRecovery/model.ply",
        "output_sha256": "7ee765596683378f63c01f4b413e490970aa9749158ca40b9be3a017d87b1bee",
        "before_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/lk2/LightGaussian_PruneRecovery/model_before_recovery.ply",
        "before_recovery_sha256": "87751c0d1de031b3cee4e76b79af975c519be6acfe1fab4f4b7671bfbe53b9f4",
        "core_method_time_s": 253.23779061902314,
        "optimization_iterations": 5000,
        "optimizer_updates": 5000,
        "stage_timings": {
          "load_and_prepare_s": 9.358531316975132,
          "importance_and_pruning_s": 0.8973041370045394,
          "recovery_s": 252.3404864820186,
          "total_with_io_s": 273.2526182139991
        },
        "recovery_peak_allocated_mib": 1111.4951171875,
        "recovery_configuration": {
          "optimizer": "Official GaussianModel.training_setup (AdamW)",
          "adamw_default_weight_decay": 0.01,
          "exponential_scheduler_gamma": 0.95,
          "scheduler_every_global_steps": 400,
          "virtual_iterations_start": 30001,
          "virtual_iterations_end": 35000,
          "hyperparameters": {
            "percent_dense": 0.01,
            "position_lr_init": 0.00016,
            "position_lr_final": 1.6e-06,
            "position_lr_delay_mult": 0.01,
            "position_lr_max_steps": 35000,
            "feature_lr": 0.0025,
            "opacity_lr": 0.05,
            "scaling_lr": 0.005,
            "rotation_lr": 0.001,
            "lambda_dssim": 0.2
          },
          "spatial_lr_scale": 0.3477560937404633,
          "loss": ".8 L1 + .2 (1-SSIM)",
          "seed": 42,
          "densification": false,
          "additional_pruning": false,
          "exposure": "Frozen source per-image exp(log_gain) and bias on rendered prediction; no fitting",
          "camera_sampling": "Uniform random without replacement, refilled each epoch"
        },
        "budget_adaptation": {
          "rule": "Stable ascending official global-significance ranking; keep exact N",
          "v_pow": 0.1,
          "threshold": 25.878408432006836,
          "threshold_ties": 1
        },
        "scope": "Official prune-and-recovery option; no SH distillation or VecTree quantization",
        "dataset_adaptations": [
          "Provided common 15000-step source models replace the official 30000-step input",
          "Official terminal recovery learning-rate clock 30001..35000 is retained",
          "Frozen source exposure sidecars adapt the loss to multi-session training photographs",
          "Background .87/.87/.89 and center near cutoff .01 match the shared evaluation protocol",
          "Exact-count rank mask replaces quantile thresholding only to enforce shared primitive budget"
        ],
        "renderer_backend": {
          "role": "Official LightGaussian importance pruning and recovery rendering",
          "official_repository": "https://github.com/VITA-Group/LightGaussian",
          "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
          "rasterizer_commit": "240618bbc5fb21c270a0c5babb292615011a2f15",
          "module": "diff_gaussian_rasterization",
          "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source",
          "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
          "extension_sha256": "bf7b7a9bd37282be68ddffeac7f8c5cf4658d207afcb4b5748fc8b52414dda54",
          "original_near_plane": 0.2,
          "near_plane": 0.01,
          "changed_source_files": [
            "cuda_rasterizer/auxiliary.h",
            "cuda_rasterizer/rasterizer_impl.h"
          ],
          "compatibility_patch": "Explicit cstdint include required by CUDA12.4; no math change",
          "integer_header_original_sha256": "4ead5b624a1f36197a6da3cba9e032a651318c96bc8d1f856eb196a3120fa544",
          "integer_header_patched_sha256": "c3b734ce6b07340a56582554304c614b1fa8672f2e5adbb0ede28e136fa83739",
          "original_header_sha256": "f529a2ba6ca075793da65c3fc4deb2b3a4aacc7f1618feac658884dd608ba602",
          "modified_header_sha256": "c140a872697635f31a52c46edef4c7599a035726ebf280237f6618aa0873e9f1",
          "builder_sha256": "58d676d0a9b959cfc233f2fd42c2d06a71d93b91158c4c736a79a637cd2d177e",
          "global_install_modified": false,
          "python": "/home/hairo/miniconda3/envs/elasticsubmap/bin/python",
          "built_at_utc": "2026-11-11T15:18:29.764104+00:00",
          "manifest_sha256": "636b18cd0dfed01ba9ade9c498b4b67f9518c8d28bd13a6e763d1b58f58b3a44"
        },
        "device": "cuda:0",
        "device_name": "NVIDIA GeForce RTX 4090",
        "cuda_visible_devices": "1",
        "process_id": 2770260,
        "gpu_workload_start": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 1295 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 15577 MiB, 51 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2769994, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 1256 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB"
        },
        "gpu_workload_end": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 3577 MiB, 91 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 20952 MiB, 51 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2771992, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 3538 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2770260, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 5370 MiB"
        },
        "started_at_utc": "2026-11-11T15:20:55.014590+00:00",
        "completed_at_utc": "2026-11-11T15:25:29.739134+00:00",
        "metrics": "No held-out metric is calculated here; use the common evaluator",
        "runtime_context": {
          "memory_fraction_limit": 0.27,
          "physical_gpu_index": 1,
          "observed_shared_gpu": true,
          "limit_source": "Explicit --memory-fraction .27 and CUDA_VISIBLE_DEVICES=1 in launch command",
          "timing_scope": "Observed wall time on a shared GPU; not an isolated speed comparison",
          "external_process_snapshots": "gpu_workload_start/processes and gpu_workload_end/processes contain external PIDs and memory; original snapshots retained"
        }
      }
    },
    "stjohann": {
      "PUP3DGS": {
        "schema_version": "external_baseline_provenance_v1",
        "method_key": "PUP3DGS",
        "method_label": "PUP 3D-GS (matched-budget prune + refinement)",
        "scene": "stjohann",
        "experiment_plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "parent_revision": "20261111_nearclip_fix",
        "source_models": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9"
          }
        },
        "input_primitives": 1405724,
        "primitives": 804870,
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/color_alignment.json",
          "sha256": "39de4224207d9c8770c8d5374be25fca04135cf51d9dc4ec9612d6cb656c3952",
          "schema_version": "color_alignment_v1",
          "revision_id": "20261111_nearclip_fix",
          "selected_candidate": "identity",
          "calibration_config_sha256": "25437f0f50d8e527942c49886ae0621aa987d3435f136596f7d143c67cd611ec",
          "input_source_sha256": {
            "A": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70",
            "B": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9"
          },
          "shared_calibration_preprocessing_s": 16.48385324899573,
          "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
        },
        "training_camera_names": [
          "01-08_07_30_IMG_6530.JPG",
          "01-08_07_30_IMG_6550.JPG",
          "01-08_07_30_IMG_6555.JPG",
          "01-08_07_30_IMG_6575.JPG",
          "01-08_07_30_IMG_6580.JPG",
          "01-08_07_30_IMG_6585.JPG",
          "01-08_07_30_IMG_6590.JPG",
          "01-08_07_30_IMG_6595.JPG",
          "01-08_07_30_IMG_6615.JPG",
          "01-08_07_30_IMG_6620.JPG",
          "01-08_07_30_IMG_6625.JPG",
          "01-08_07_30_IMG_6630.JPG",
          "08-08_16_00_IMG_8060.JPG",
          "08-08_16_00_IMG_8070.JPG",
          "08-08_16_00_IMG_8075.JPG",
          "08-08_16_00_IMG_8080.JPG",
          "08-08_16_00_IMG_8085.JPG",
          "08-08_16_00_IMG_8090.JPG",
          "08-08_16_00_IMG_8095.JPG",
          "08-08_16_00_IMG_8100.JPG",
          "08-08_16_00_IMG_8110.JPG",
          "08-08_16_00_IMG_8115.JPG",
          "08-08_16_00_IMG_8120.JPG",
          "08-08_16_00_IMG_8125.JPG",
          "08-08_16_00_IMG_8130.JPG",
          "08-08_16_00_IMG_8135.JPG",
          "08-08_16_00_IMG_8140.JPG",
          "08-08_16_00_IMG_8145.JPG",
          "08-08_16_00_IMG_8150.JPG",
          "19-11_15_50_IMG_2722.JPG",
          "19-11_15_50_IMG_2727.JPG",
          "19-11_15_50_IMG_2732.JPG",
          "19-11_15_50_IMG_2737.JPG",
          "19-11_15_50_IMG_2742.JPG",
          "19-11_15_50_IMG_2747.JPG",
          "19-11_15_50_IMG_2752.JPG",
          "19-11_15_50_IMG_2757.JPG",
          "19-11_15_50_IMG_2762.JPG",
          "19-11_15_50_IMG_2767.JPG",
          "19-11_15_50_IMG_2772.JPG",
          "19-11_15_50_IMG_2777.JPG",
          "19-11_15_50_IMG_2782.JPG",
          "19-11_15_50_IMG_2787.JPG",
          "19-11_15_50_IMG_2792.JPG",
          "19-11_15_50_IMG_2797.JPG",
          "19-11_15_50_IMG_2802.JPG",
          "19-11_15_50_IMG_2807.JPG",
          "19-11_15_50_IMG_2812.JPG",
          "19-11_15_50_IMG_2817.JPG",
          "19-11_15_50_IMG_2822.JPG",
          "19-11_15_50_IMG_2827.JPG",
          "19-11_15_50_IMG_2832.JPG",
          "19-11_15_50_IMG_2837.JPG",
          "21-11_09_50_IMG_3457.JPG",
          "21-11_09_50_IMG_3462.JPG",
          "21-11_09_50_IMG_3467.JPG",
          "21-11_09_50_IMG_3472.JPG",
          "21-11_09_50_IMG_3477.JPG",
          "21-11_09_50_IMG_3482.JPG",
          "21-11_09_50_IMG_3487.JPG",
          "21-11_09_50_IMG_3492.JPG",
          "21-11_09_50_IMG_3497.JPG",
          "21-11_09_50_IMG_3502.JPG",
          "21-11_09_50_IMG_3507.JPG",
          "21-11_09_50_IMG_3512.JPG",
          "21-11_09_50_IMG_3517.JPG",
          "21-11_09_50_IMG_3522.JPG",
          "21-11_09_50_IMG_3527.JPG",
          "21-11_09_50_IMG_3532.JPG",
          "21-11_09_50_IMG_3537.JPG",
          "21-11_09_50_IMG_3542.JPG",
          "21-11_09_50_IMG_3547.JPG",
          "21-11_09_50_IMG_3552.JPG",
          "21-11_09_50_IMG_3557.JPG",
          "21-11_09_50_IMG_3567.JPG",
          "21-11_09_50_IMG_3572.JPG",
          "21-11_09_50_IMG_3577.JPG",
          "21-11_09_50_IMG_3582.JPG",
          "21-11_15_30_IMG_4477.JPG",
          "21-11_15_30_IMG_4482.JPG",
          "21-11_15_30_IMG_4487.JPG",
          "21-11_15_30_IMG_4492.JPG",
          "21-11_15_30_IMG_4497.JPG",
          "21-11_15_30_IMG_4507.JPG",
          "21-11_15_30_IMG_4512.JPG",
          "21-11_15_30_IMG_4517.JPG",
          "21-11_15_30_IMG_4522.JPG",
          "21-11_15_30_IMG_4527.JPG",
          "21-11_15_30_IMG_4532.JPG",
          "21-11_15_30_IMG_4537.JPG",
          "21-11_15_30_IMG_4542.JPG",
          "21-11_15_30_IMG_4547.JPG",
          "21-11_15_30_IMG_4552.JPG",
          "21-11_15_30_IMG_4562.JPG",
          "21-11_15_30_IMG_4567.JPG",
          "21-11_15_30_IMG_4572.JPG",
          "21-11_15_30_IMG_4577.JPG"
        ],
        "heldout_camera_names": [
          "01-08_07_30_IMG_6570.JPG",
          "01-08_07_30_IMG_6600.JPG",
          "01-08_07_30_IMG_6610.JPG",
          "08-08_16_00_IMG_8065.JPG",
          "08-08_16_00_IMG_8105.JPG",
          "21-11_09_50_IMG_3562.JPG",
          "21-11_15_30_IMG_4502.JPG",
          "21-11_15_30_IMG_4557.JPG"
        ],
        "test_images_used": false,
        "exposure_sidecars": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/A/exposure_sidecar.json",
            "sha256": "1035f1b04a13a3961594e2a6d0a4e498ff731c8d493d96f209c068f380ab5ead"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/B/exposure_sidecar.json",
            "sha256": "cb2a0c6892c78b3cb5696feec6a809d1ba146e7961fc4258f1b109290ef591d4"
          }
        },
        "frozen_exposure_optimized": false,
        "exposure_in_fisher": false,
        "exposure_in_recovery": true,
        "official_repository": "https://github.com/j-alex-hanson/gaussian-splatting-pup",
        "official_commit": "e971ea4802908c69eab7e8601bb1eddd2e443754",
        "official_source_sha256": {
          "fisher_pool_xyz_scaling.py": "d9a65b31a0739f6b13251697d543914704b34abe9c8ebafa50576a1dbcad262d",
          "fisher_renderer/__init__.py": "47d703a97a33abc11dbae9002e955d4d9c6ed5fff2a2a5f07c0dbc07a2e73f02",
          "prune_finetune.py": "0e0700170fc51ec1c05e47c2094e7654a7ff388ebda663cb7aa6eca88a541e8e",
          "scene/gaussian_model.py": "4194473a769d4c2f437ef5dfb443bef0f749c8742c308a99d0dc21644e7fd6ed",
          "arguments/__init__.py": "657b3a799166329281347a40002384b8c6952db1c9c0f908444c505a9fa9df83"
        },
        "fisher_backend_manifest": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/pup_nearclip_001/backend_manifest.json",
          "sha256": "3fdeaa47330ec8c4034488621af67d0c2af2d04a97d0835a599742888e67f188"
        },
        "common_backend_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "score_downsample": 4,
        "score_definition": "log(svdvals(sum per-view spatial Fisher)).sum",
        "score_camera_names": [
          "01-08_07_30_IMG_6530.JPG",
          "01-08_07_30_IMG_6550.JPG",
          "01-08_07_30_IMG_6555.JPG",
          "01-08_07_30_IMG_6575.JPG",
          "01-08_07_30_IMG_6580.JPG",
          "01-08_07_30_IMG_6585.JPG",
          "01-08_07_30_IMG_6590.JPG",
          "01-08_07_30_IMG_6595.JPG",
          "01-08_07_30_IMG_6615.JPG",
          "01-08_07_30_IMG_6620.JPG",
          "01-08_07_30_IMG_6625.JPG",
          "01-08_07_30_IMG_6630.JPG",
          "08-08_16_00_IMG_8060.JPG",
          "08-08_16_00_IMG_8070.JPG",
          "08-08_16_00_IMG_8075.JPG",
          "08-08_16_00_IMG_8080.JPG",
          "08-08_16_00_IMG_8085.JPG",
          "08-08_16_00_IMG_8090.JPG",
          "08-08_16_00_IMG_8095.JPG",
          "08-08_16_00_IMG_8100.JPG",
          "08-08_16_00_IMG_8110.JPG",
          "08-08_16_00_IMG_8115.JPG",
          "08-08_16_00_IMG_8120.JPG",
          "08-08_16_00_IMG_8125.JPG",
          "08-08_16_00_IMG_8130.JPG",
          "08-08_16_00_IMG_8135.JPG",
          "08-08_16_00_IMG_8140.JPG",
          "08-08_16_00_IMG_8145.JPG",
          "08-08_16_00_IMG_8150.JPG",
          "19-11_15_50_IMG_2722.JPG",
          "19-11_15_50_IMG_2727.JPG",
          "19-11_15_50_IMG_2732.JPG",
          "19-11_15_50_IMG_2737.JPG",
          "19-11_15_50_IMG_2742.JPG",
          "19-11_15_50_IMG_2747.JPG",
          "19-11_15_50_IMG_2752.JPG",
          "19-11_15_50_IMG_2757.JPG",
          "19-11_15_50_IMG_2762.JPG",
          "19-11_15_50_IMG_2767.JPG",
          "19-11_15_50_IMG_2772.JPG",
          "19-11_15_50_IMG_2777.JPG",
          "19-11_15_50_IMG_2782.JPG",
          "19-11_15_50_IMG_2787.JPG",
          "19-11_15_50_IMG_2792.JPG",
          "19-11_15_50_IMG_2797.JPG",
          "19-11_15_50_IMG_2802.JPG",
          "19-11_15_50_IMG_2807.JPG",
          "19-11_15_50_IMG_2812.JPG",
          "19-11_15_50_IMG_2817.JPG",
          "19-11_15_50_IMG_2822.JPG",
          "19-11_15_50_IMG_2827.JPG",
          "19-11_15_50_IMG_2832.JPG",
          "19-11_15_50_IMG_2837.JPG",
          "21-11_09_50_IMG_3457.JPG",
          "21-11_09_50_IMG_3462.JPG",
          "21-11_09_50_IMG_3467.JPG",
          "21-11_09_50_IMG_3472.JPG",
          "21-11_09_50_IMG_3477.JPG",
          "21-11_09_50_IMG_3482.JPG",
          "21-11_09_50_IMG_3487.JPG",
          "21-11_09_50_IMG_3492.JPG",
          "21-11_09_50_IMG_3497.JPG",
          "21-11_09_50_IMG_3502.JPG",
          "21-11_09_50_IMG_3507.JPG",
          "21-11_09_50_IMG_3512.JPG",
          "21-11_09_50_IMG_3517.JPG",
          "21-11_09_50_IMG_3522.JPG",
          "21-11_09_50_IMG_3527.JPG",
          "21-11_09_50_IMG_3532.JPG",
          "21-11_09_50_IMG_3537.JPG",
          "21-11_09_50_IMG_3542.JPG",
          "21-11_09_50_IMG_3547.JPG",
          "21-11_09_50_IMG_3552.JPG",
          "21-11_09_50_IMG_3557.JPG",
          "21-11_09_50_IMG_3567.JPG",
          "21-11_09_50_IMG_3572.JPG",
          "21-11_09_50_IMG_3577.JPG",
          "21-11_09_50_IMG_3582.JPG",
          "21-11_15_30_IMG_4477.JPG",
          "21-11_15_30_IMG_4482.JPG",
          "21-11_15_30_IMG_4487.JPG",
          "21-11_15_30_IMG_4492.JPG",
          "21-11_15_30_IMG_4497.JPG",
          "21-11_15_30_IMG_4507.JPG",
          "21-11_15_30_IMG_4512.JPG",
          "21-11_15_30_IMG_4517.JPG",
          "21-11_15_30_IMG_4522.JPG",
          "21-11_15_30_IMG_4527.JPG",
          "21-11_15_30_IMG_4532.JPG",
          "21-11_15_30_IMG_4537.JPG",
          "21-11_15_30_IMG_4542.JPG",
          "21-11_15_30_IMG_4547.JPG",
          "21-11_15_30_IMG_4552.JPG",
          "21-11_15_30_IMG_4562.JPG",
          "21-11_15_30_IMG_4567.JPG",
          "21-11_15_30_IMG_4572.JPG",
          "21-11_15_30_IMG_4577.JPG"
        ],
        "score_statistics": {
          "negative_infinity_count": 82313,
          "retained_boundary_tie_count": 1
        },
        "pruning_rounds": 1,
        "densification": false,
        "further_pruning": false,
        "rank_tie_break": "Stable descending score, original concatenated row index ascending",
        "optimization_iterations": 5000,
        "checkpoint_selection": "Final fixed update only",
        "optimizer": {
          "iterations": 35000,
          "position_lr_init": 0.00016,
          "position_lr_final": 1.6e-06,
          "position_lr_delay_mult": 0.01,
          "position_lr_max_steps": 35000,
          "feature_lr": 0.0025,
          "opacity_lr": 0.05,
          "scaling_lr": 0.005,
          "rotation_lr": 0.001,
          "percent_dense": 0.01,
          "lambda_dssim": 0.2,
          "densification_interval": 100,
          "opacity_reset_interval": 3000,
          "densify_from_iter": 500,
          "densify_until_iter": 15000,
          "densify_grad_threshold": 0.0002,
          "random_background": false
        },
        "spatial_lr_scale": 0.3017892807722092,
        "recovery_virtual_iterations": [
          30001,
          35000
        ],
        "scheduler": "Official ExponentialLR gamma=0.95 every virtual 400 iterations; xyz schedule from official model",
        "adaptations": [
          "Exact target count instead of threshold-tie percentile removal",
          "One prune/refine round at the common ~50% output budget",
          "Fixed source per-image exposure for refinement only; canonical Fisher scoring",
          "Common normalized cameras, background and 0.01 near-plane rasterization",
          "5000 actual optimizer updates; no final-update skip"
        ],
        "core_method_time_s": 125.19065249501728,
        "stage_timings": {
          "input_and_camera_preparation_s": 7.074559354921803,
          "fisher_score_s": 4.338870832929388,
          "ranking_pruning_and_score_export_s": 0.15874152106698602,
          "recovery_s": 120.6930401410209,
          "total_with_io_s": 148.93953909701668
        },
        "train_loss_trace": [
          {
            "update": 1,
            "loss": 0.043289653956890106,
            "l1": 0.03395303338766098,
            "elapsed_s": 0.08468148799147457
          },
          {
            "update": 250,
            "loss": 0.09816688299179077,
            "l1": 0.07950910180807114,
            "elapsed_s": 6.152197896037251
          },
          {
            "update": 500,
            "loss": 0.040658220648765564,
            "l1": 0.03141702339053154,
            "elapsed_s": 12.233461339958012
          },
          {
            "update": 750,
            "loss": 0.03932106867432594,
            "l1": 0.031671036034822464,
            "elapsed_s": 18.300131813972257
          },
          {
            "update": 1000,
            "loss": 0.07585121691226959,
            "l1": 0.05548984184861183,
            "elapsed_s": 24.344925793935545
          },
          {
            "update": 1250,
            "loss": 0.0721498504281044,
            "l1": 0.05219791829586029,
            "elapsed_s": 30.38966046902351
          },
          {
            "update": 1500,
            "loss": 0.03582700341939926,
            "l1": 0.022863563150167465,
            "elapsed_s": 36.360907312016934
          },
          {
            "update": 1750,
            "loss": 0.05936569720506668,
            "l1": 0.042894016951322556,
            "elapsed_s": 42.34155050595291
          },
          {
            "update": 2000,
            "loss": 0.02213292196393013,
            "l1": 0.020118772983551025,
            "elapsed_s": 48.32603742496576
          },
          {
            "update": 2250,
            "loss": 0.04083335027098656,
            "l1": 0.029152164235711098,
            "elapsed_s": 54.32184342993423
          },
          {
            "update": 2500,
            "loss": 0.05728510394692421,
            "l1": 0.03684930130839348,
            "elapsed_s": 60.31927526392974
          },
          {
            "update": 2750,
            "loss": 0.05649522691965103,
            "l1": 0.03579487279057503,
            "elapsed_s": 66.30729882093146
          },
          {
            "update": 3000,
            "loss": 0.035490792244672775,
            "l1": 0.027239330112934113,
            "elapsed_s": 72.31618990702555
          },
          {
            "update": 3250,
            "loss": 0.03022965043783188,
            "l1": 0.022392941638827324,
            "elapsed_s": 78.31329713703599
          },
          {
            "update": 3500,
            "loss": 0.03423488885164261,
            "l1": 0.031052283942699432,
            "elapsed_s": 84.37677514599636
          },
          {
            "update": 3750,
            "loss": 0.19909510016441345,
            "l1": 0.1624373197555542,
            "elapsed_s": 90.4557466020342
          },
          {
            "update": 4000,
            "loss": 0.03938492015004158,
            "l1": 0.02948402613401413,
            "elapsed_s": 96.51336824102327
          },
          {
            "update": 4250,
            "loss": 0.0342426560819149,
            "l1": 0.03125106170773506,
            "elapsed_s": 102.57379580894485
          },
          {
            "update": 4500,
            "loss": 0.026379257440567017,
            "l1": 0.024511106312274933,
            "elapsed_s": 108.57025156298187
          },
          {
            "update": 4750,
            "loss": 0.07179230451583862,
            "l1": 0.04531434550881386,
            "elapsed_s": 114.6467336990172
          },
          {
            "update": 5000,
            "loss": 0.06947825849056244,
            "l1": 0.04370829835534096,
            "elapsed_s": 120.68851253995672
          }
        ],
        "seed": 42,
        "first_update_gradient_l1": {
          "_xyz": 215.59100341796875,
          "_features_dc": 0.19830775260925293,
          "_features_rest": 2.1613118648529053,
          "_scaling": 0.1823199987411499,
          "_rotation": 0.9343042969703674,
          "_opacity": 0.028315026313066483
        },
        "ply_roundtrip_max_abs_error": {
          "_xyz": 0.0,
          "_features_dc": 0.0,
          "_features_rest": 0.0,
          "_scaling": 0.0,
          "_rotation": 0.0,
          "_opacity": 0.0
        },
        "common_renderer_ply_roundtrip_max_abs_error": 0.0,
        "gpu_workload_start": {
          "cuda_visible_devices": "0",
          "pid": 2771992,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 425 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 20734 MiB, 99 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2771992, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 386 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2770260, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 5152 MiB\n"
        },
        "gpu_workload_recovery_start": {
          "cuda_visible_devices": "0",
          "pid": 2771992,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 1117 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 21524 MiB, 100 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2771992, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 1078 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2770260, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 5942 MiB\n"
        },
        "gpu_workload_recovery_end": {
          "cuda_visible_devices": "0",
          "pid": 2771992,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 3577 MiB, 92 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 15577 MiB, 50 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2771992, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 3538 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\n"
        },
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjohann/PUP3DGS/model.ply",
        "output_sha256": "c650d31d420efca20a5ba9547783e42ec189278d001fc94f5416f4a8bdb9f81b",
        "adapter_sha256": "bf8cc62d0693d8c2a95654fdf73cbc61303264ed8443971bf0ead4faffcb6b0f",
        "pre_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjohann/PUP3DGS/pre_recovery.ply",
        "pre_recovery_sha256": "c8afca5e59e4bd87705f509751ea381fed560284143a191510c8e413ee9dd863",
        "started_at_utc": "2026-11-11T15:23:13.803764+00:00",
        "completed_at_utc": "2026-11-11T15:25:42.881977+00:00",
        "smoke_only": false,
        "evaluation": "Common evaluator only; this script produces no held-out quality metrics"
      },
      "LightGaussian_PruneRecovery": {
        "schema_version": "matched_budget_baseline_v1",
        "method_key": "LightGaussian_PruneRecovery",
        "smoke_only": false,
        "method_label": "LightGaussian (prune + recovery; SH3, no quantization)",
        "scene": "stjohann",
        "official_repository": "https://github.com/VITA-Group/LightGaussian",
        "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
        "official_source_sha256": {
          "scene/gaussian_model.py": "d59fcb30546b079683e627fc4f6085d1f1ba9e472854c14ea09728a3e4a011fe",
          "prune.py": "9abe0801d566776234e65c03ff1a81510f8aa3b560bd9a343719eaec2882f23d",
          "prune_finetune.py": "993cc63be2ea4edab96f117685c3727ba4d736908fdcc18a0371c93d9ea9d2f9",
          "gaussian_renderer/__init__.py": "33cff78749e151683fb5b95bc35d554718c340db629e0b7010a4badb4a34878d",
          "scripts/run_prune_finetune.sh": "2bf55679688cc9cbb1c09a2621845495dec21502617907e33c37be67e661b2f3"
        },
        "adapter_sha256": "a63e7c2f1daea1a11707a047f2bcbb1fd4d2178a6f47ac099cb86fe22cd198fa",
        "plan_path": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/experiment_plan.json",
        "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "source_models": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "375f953d37379c749ab7cf8fba7690aee3966b1aa6fdfa211f0016b036fc2f70"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "3ffecfa04606c0eaac1c0ad84e5f795e6034cefdaec628a5e1229d665e5a71b9"
          }
        },
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/benchmark_workspace/color_alignment.json",
          "sha256": "39de4224207d9c8770c8d5374be25fca04135cf51d9dc4ec9612d6cb656c3952"
        },
        "exposure_sidecars": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/A/exposure_sidecar.json",
            "sha256": "1035f1b04a13a3961594e2a6d0a4e498ff731c8d493d96f209c068f380ab5ead"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjohann/B/exposure_sidecar.json",
            "sha256": "cb2a0c6892c78b3cb5696feec6a809d1ba146e7961fc4258f1b109290ef591d4"
          }
        },
        "training_camera_names": [
          "01-08_07_30_IMG_6530.JPG",
          "01-08_07_30_IMG_6550.JPG",
          "01-08_07_30_IMG_6555.JPG",
          "01-08_07_30_IMG_6575.JPG",
          "01-08_07_30_IMG_6580.JPG",
          "01-08_07_30_IMG_6585.JPG",
          "01-08_07_30_IMG_6590.JPG",
          "01-08_07_30_IMG_6595.JPG",
          "01-08_07_30_IMG_6615.JPG",
          "01-08_07_30_IMG_6620.JPG",
          "01-08_07_30_IMG_6625.JPG",
          "01-08_07_30_IMG_6630.JPG",
          "08-08_16_00_IMG_8060.JPG",
          "08-08_16_00_IMG_8070.JPG",
          "08-08_16_00_IMG_8075.JPG",
          "08-08_16_00_IMG_8080.JPG",
          "08-08_16_00_IMG_8085.JPG",
          "08-08_16_00_IMG_8090.JPG",
          "08-08_16_00_IMG_8095.JPG",
          "08-08_16_00_IMG_8100.JPG",
          "08-08_16_00_IMG_8110.JPG",
          "08-08_16_00_IMG_8115.JPG",
          "08-08_16_00_IMG_8120.JPG",
          "08-08_16_00_IMG_8125.JPG",
          "08-08_16_00_IMG_8130.JPG",
          "08-08_16_00_IMG_8135.JPG",
          "08-08_16_00_IMG_8140.JPG",
          "08-08_16_00_IMG_8145.JPG",
          "08-08_16_00_IMG_8150.JPG",
          "19-11_15_50_IMG_2722.JPG",
          "19-11_15_50_IMG_2727.JPG",
          "19-11_15_50_IMG_2732.JPG",
          "19-11_15_50_IMG_2737.JPG",
          "19-11_15_50_IMG_2742.JPG",
          "19-11_15_50_IMG_2747.JPG",
          "19-11_15_50_IMG_2752.JPG",
          "19-11_15_50_IMG_2757.JPG",
          "19-11_15_50_IMG_2762.JPG",
          "19-11_15_50_IMG_2767.JPG",
          "19-11_15_50_IMG_2772.JPG",
          "19-11_15_50_IMG_2777.JPG",
          "19-11_15_50_IMG_2782.JPG",
          "19-11_15_50_IMG_2787.JPG",
          "19-11_15_50_IMG_2792.JPG",
          "19-11_15_50_IMG_2797.JPG",
          "19-11_15_50_IMG_2802.JPG",
          "19-11_15_50_IMG_2807.JPG",
          "19-11_15_50_IMG_2812.JPG",
          "19-11_15_50_IMG_2817.JPG",
          "19-11_15_50_IMG_2822.JPG",
          "19-11_15_50_IMG_2827.JPG",
          "19-11_15_50_IMG_2832.JPG",
          "19-11_15_50_IMG_2837.JPG",
          "21-11_09_50_IMG_3457.JPG",
          "21-11_09_50_IMG_3462.JPG",
          "21-11_09_50_IMG_3467.JPG",
          "21-11_09_50_IMG_3472.JPG",
          "21-11_09_50_IMG_3477.JPG",
          "21-11_09_50_IMG_3482.JPG",
          "21-11_09_50_IMG_3487.JPG",
          "21-11_09_50_IMG_3492.JPG",
          "21-11_09_50_IMG_3497.JPG",
          "21-11_09_50_IMG_3502.JPG",
          "21-11_09_50_IMG_3507.JPG",
          "21-11_09_50_IMG_3512.JPG",
          "21-11_09_50_IMG_3517.JPG",
          "21-11_09_50_IMG_3522.JPG",
          "21-11_09_50_IMG_3527.JPG",
          "21-11_09_50_IMG_3532.JPG",
          "21-11_09_50_IMG_3537.JPG",
          "21-11_09_50_IMG_3542.JPG",
          "21-11_09_50_IMG_3547.JPG",
          "21-11_09_50_IMG_3552.JPG",
          "21-11_09_50_IMG_3557.JPG",
          "21-11_09_50_IMG_3567.JPG",
          "21-11_09_50_IMG_3572.JPG",
          "21-11_09_50_IMG_3577.JPG",
          "21-11_09_50_IMG_3582.JPG",
          "21-11_15_30_IMG_4477.JPG",
          "21-11_15_30_IMG_4482.JPG",
          "21-11_15_30_IMG_4487.JPG",
          "21-11_15_30_IMG_4492.JPG",
          "21-11_15_30_IMG_4497.JPG",
          "21-11_15_30_IMG_4507.JPG",
          "21-11_15_30_IMG_4512.JPG",
          "21-11_15_30_IMG_4517.JPG",
          "21-11_15_30_IMG_4522.JPG",
          "21-11_15_30_IMG_4527.JPG",
          "21-11_15_30_IMG_4532.JPG",
          "21-11_15_30_IMG_4537.JPG",
          "21-11_15_30_IMG_4542.JPG",
          "21-11_15_30_IMG_4547.JPG",
          "21-11_15_30_IMG_4552.JPG",
          "21-11_15_30_IMG_4562.JPG",
          "21-11_15_30_IMG_4567.JPG",
          "21-11_15_30_IMG_4572.JPG",
          "21-11_15_30_IMG_4577.JPG"
        ],
        "training_image_sha256": {
          "01-08_07_30_IMG_6530.JPG": "766fe749defffa6a5a89075e3a78c326d5133760951d2541b3cc2c7a68edc2a9",
          "01-08_07_30_IMG_6550.JPG": "b869e4e50014747b70224c83642964bda74d464c54774c3ea4bba786d3e8d7e2",
          "01-08_07_30_IMG_6555.JPG": "265051a4652e35cc8e6f016346eb51e7d511c557e0ea08447b5c88493260fdf8",
          "01-08_07_30_IMG_6575.JPG": "6d96ff7e8d85c28f279720bf51c4c830d40ed4b6771cc95a574ca0f7f458fa6b",
          "01-08_07_30_IMG_6580.JPG": "4fd473b40bd6a52a619f62c213ed4e73d42d2badca134e68ceb9fe63b03f704f",
          "01-08_07_30_IMG_6585.JPG": "a135cfc31f7da0f39236a63c4bb5c19c14394d9ae3cb8724ea91cfbd63a07944",
          "01-08_07_30_IMG_6590.JPG": "70c9de12be0c7aecbf894c8000abe66ee2c280cc6eef2650725079d7c0d788a3",
          "01-08_07_30_IMG_6595.JPG": "064c9ca74bb60dd6b446885b16be86ad1589b272c90e919814faaebd4eed9c69",
          "01-08_07_30_IMG_6615.JPG": "86b10ca6306f870bfba9202e28be72b8014391110047aa34d034ca7e9da92894",
          "01-08_07_30_IMG_6620.JPG": "75a59f7fdf7e0e13c48af340685a7735189d4bdb8251849e70ac58a008543662",
          "01-08_07_30_IMG_6625.JPG": "3ca5012826cf304ac24f1ff453a2c4afeac9d3fc4b89daca6f8c178e13c74fb7",
          "01-08_07_30_IMG_6630.JPG": "0f5dd8d469c0a2edb4161bf3d5a56a6fdf0f526cacb88f561c95b5216ff0d36a",
          "08-08_16_00_IMG_8060.JPG": "5c69b1c72e552ba6904fddea58fae763ae5e77826b7399cd189fac8c3583353f",
          "08-08_16_00_IMG_8070.JPG": "b8851e696fdd67c1507eb9fd3987856d2030662978ff12620f382de5728c712c",
          "08-08_16_00_IMG_8075.JPG": "62dd5028545423838495558160d616a29dde3954bfcc5e21d293a16a6a3934bb",
          "08-08_16_00_IMG_8080.JPG": "55f112033b2a4c238cf7104bd52d9be5a27662dd77e631db234d090c44070267",
          "08-08_16_00_IMG_8085.JPG": "f0ce4aff16286c4f9aae89492f85cc013c5a1c1711a65cea6e1328f340396e4a",
          "08-08_16_00_IMG_8090.JPG": "5b5dc59efe259f185799a858defe7bb235a02e4442885ca33d594752a9a79c1c",
          "08-08_16_00_IMG_8095.JPG": "3021982faea178510918b76ba72efebb6eb6714723a59e38a4229e3c13b1639a",
          "08-08_16_00_IMG_8100.JPG": "811313ad2d00be7ae463c05410f7754e5a8dc51c192b55869d83691ecba7eb4a",
          "08-08_16_00_IMG_8110.JPG": "c1a7c411e2c66db6fbbf7f925a0e163db5451f9b05d968c9e58d791a762addb5",
          "08-08_16_00_IMG_8115.JPG": "a016f621b2c1adfbe1d6435211269bfceddd0a91e11452a684e3a3c8544bcfd6",
          "08-08_16_00_IMG_8120.JPG": "4d46fb8256980dd161c7364958640d37e83417bd6f2b4fac8c10787eeb7d5882",
          "08-08_16_00_IMG_8125.JPG": "b248b2fff17d882884a0010166135bf52aa2c053b6a852d18fd58e10430de3c8",
          "08-08_16_00_IMG_8130.JPG": "636720addd0d85184752f57f7fd28dd3754fd498a9a499b4b2fbd12bd779e80b",
          "08-08_16_00_IMG_8135.JPG": "60ca63cb24a42c533c0cf9c959ac008121aa3f2d2acb96bb573bda5d1b9dee6f",
          "08-08_16_00_IMG_8140.JPG": "9701c44fe4f873c5baefbf049555ae8c4e13e54bb5bebb670c8a1d45e2efd053",
          "08-08_16_00_IMG_8145.JPG": "8c1f8a020faded39bda3d85863d61172c60dfc76e1c0b3981ea9a3d02e95915a",
          "08-08_16_00_IMG_8150.JPG": "1ff8c8f7572ed880b145a3bafdb6cdb0c500e7534f96ecc41e59c88387ee7fe5",
          "19-11_15_50_IMG_2722.JPG": "6b95d6c6a514cd325e1389ec07a48955b865dc05d5f2aa3ee03775f2c41c1a8d",
          "19-11_15_50_IMG_2727.JPG": "b886564325e069237b93237dbfac63766aa19a9898b66fd936cfa2beaa4d192f",
          "19-11_15_50_IMG_2732.JPG": "7e41cf13d7b217426a9f604d8b01fab0c04d8a55d28835088e6b880250455e5c",
          "19-11_15_50_IMG_2737.JPG": "13066581130932e34f967eaa8a06d25fa180a8144b81cea87a8b0fc948813b64",
          "19-11_15_50_IMG_2742.JPG": "02f1c3672f09ef546e5dd4e729e899bdae3ae4d217cf0dad3c1f25ed929b4ab8",
          "19-11_15_50_IMG_2747.JPG": "c471361c86024c937fc80ddf2fd9919f3e575f1731de2c46a671d2ae13a96d7f",
          "19-11_15_50_IMG_2752.JPG": "03aa759d9d318e1dee89fcab17a0426f9bafb06033fba95e6a978410161a9b6a",
          "19-11_15_50_IMG_2757.JPG": "ac622376b0bb7905eb63359540ff80f092a86be2984a804d2286ae6033237fdb",
          "19-11_15_50_IMG_2762.JPG": "a4c4a169b02ade9cd68404c355aaf18e8960c4572e105bac5348eadbfd6f02bd",
          "19-11_15_50_IMG_2767.JPG": "d9536637c7b051be21537f4d701941d20f9aab0b55315f69980e51983b5b50f4",
          "19-11_15_50_IMG_2772.JPG": "9836835597eed733de3bbaed32703a052cb3097eea906cf24f01769f3fbb8af6",
          "19-11_15_50_IMG_2777.JPG": "b18c681dab15d83483d46db596a17ba07964d33247edfdc6480faeccd33d59d6",
          "19-11_15_50_IMG_2782.JPG": "cbaf5827b3f77cda04665dfb9f967681418bc61f347215619ec8d93b23f64d5d",
          "19-11_15_50_IMG_2787.JPG": "d65f4ea0a0183443e51d71a15e17980125e575ee910f082455779e14b9e2a5ec",
          "19-11_15_50_IMG_2792.JPG": "00ddf4fe489c73f1e228598f1be6dfa09ec20344529f50d94d08c0f8cca1f18e",
          "19-11_15_50_IMG_2797.JPG": "2cec85b2bb90a83f7c1d50f57ddf2e2da321a6c4249f435af144e039a471bfbc",
          "19-11_15_50_IMG_2802.JPG": "2e65fcfa4f4ee3708e85b1f5900b9329dfded8498c8e1a265123f5ae5a95acb6",
          "19-11_15_50_IMG_2807.JPG": "fd8e9163dbc23e6498ba406e9f9b464572291ee6c3656bdfef3ee73c06a917bc",
          "19-11_15_50_IMG_2812.JPG": "200bc6ca4b9e9e03c7d4473e8fe5491871d32f4571b0ed8b658f237ce9509698",
          "19-11_15_50_IMG_2817.JPG": "dacdbc9eefb506cca13fa84e1f0829a1091062d9268fe163bf11d39d21457d6d",
          "19-11_15_50_IMG_2822.JPG": "0c75b420baa93133dec1d97c8c97a72d760bc98f8b2486f70937481fcfd10739",
          "19-11_15_50_IMG_2827.JPG": "d507110ed99588f0117013dd5dce80927adeae5dff17fe576ed4e784b9fa7c36",
          "19-11_15_50_IMG_2832.JPG": "fa84e22fc273aaf5fc3b8a72ecb021c30c5e735bd168ca72ec5e214a52b73b1d",
          "19-11_15_50_IMG_2837.JPG": "d20c2cc5be373a078630079515157385afb92dbaf6efd1fe7bb91ff4b25e9644",
          "21-11_09_50_IMG_3457.JPG": "1f41c85356f61521d4b21f46670663e534915a5ea8ce53603a365c6bac0ba760",
          "21-11_09_50_IMG_3462.JPG": "969fe55cf68aa58b689ff978b9bfcbb8ada170b2dae5da864b0faefcedf8b0df",
          "21-11_09_50_IMG_3467.JPG": "3555b42d6086dd2fd0f55386f78d349f4a1f2f64195fa386e9d7e6e24e279cb7",
          "21-11_09_50_IMG_3472.JPG": "5a52b4d9f7b889baaa082220fa7dc6b3fe5c4f35a1292d71c75e0896fcc40a42",
          "21-11_09_50_IMG_3477.JPG": "121c34c9facc3ac2b38fa188d664e691e156f52b9ca12737077f5828e11c7ecd",
          "21-11_09_50_IMG_3482.JPG": "741d7f13910b8f9edb9f525172524e2964c222721979c768a769eb52b01b3fa6",
          "21-11_09_50_IMG_3487.JPG": "51b3ad86682bb0fc9f429fd86cb173964637cdde5a775b095d39c1487bf31d3f",
          "21-11_09_50_IMG_3492.JPG": "490661ededd6ddb18f2e749c5f0fd7eda9f36d92d9b83cb9ef52a9ee56288ea2",
          "21-11_09_50_IMG_3497.JPG": "b40d07b23634ad31e64e5aa7b72377a288e0ab4ad263e6eb86b0184af12cf86a",
          "21-11_09_50_IMG_3502.JPG": "5b428302e89f5f6af0da7d46f1c27f1461bae8f400018c09ea24f256d81de232",
          "21-11_09_50_IMG_3507.JPG": "aa31986a46d37a3013c0dd4dff427504f5a26b147ef9e408f20eb5c44af0cedc",
          "21-11_09_50_IMG_3512.JPG": "3e198dbee9b9994bcbcc3e014ca85a03cddde1f752f0b4e31dbd352e8f0e65ee",
          "21-11_09_50_IMG_3517.JPG": "e4bcf4387de6508e6635500f207d547428418c0c824464b0fae90f11cffbd0e5",
          "21-11_09_50_IMG_3522.JPG": "1cbe9be8b90576d4dc35f7279412084957424d67ef6ac3937eac919d33b9e7ce",
          "21-11_09_50_IMG_3527.JPG": "59aa782c0dddb7e54bc6c982be9fb87bab31758088e15b4d84c0a9956f7cdcb4",
          "21-11_09_50_IMG_3532.JPG": "d833c795ece7581125e90114f6727b1015d1f86f9202bbc71f5916da9f6d3f96",
          "21-11_09_50_IMG_3537.JPG": "5caf04cc9353fd31449081a68d880791bdc9512192ddbb3a29ea95e373f01d56",
          "21-11_09_50_IMG_3542.JPG": "c4917e90fac8927d482dd581b35cd5f9bc5ae956d925f859722b706bc8378a9c",
          "21-11_09_50_IMG_3547.JPG": "0ae26dabbae73a878a026977f8924ed6c7e32c16153881fad3fc6fbd0528eb55",
          "21-11_09_50_IMG_3552.JPG": "08072ec9273da9e0e7216da27b38d9729c96a13847226c93e201d280544be52d",
          "21-11_09_50_IMG_3557.JPG": "07869db42e366d456f9e3744c464738ccf53661238194f5460944aef59ac01df",
          "21-11_09_50_IMG_3567.JPG": "a9ca43e1f13ec00792d0650caa6b4ad4b8870b52d47ee614d400932873873fb1",
          "21-11_09_50_IMG_3572.JPG": "e068f9eb305397809c6443b7641a17c50918de4d3a9eba9ab55ebd98948267ef",
          "21-11_09_50_IMG_3577.JPG": "1c55e2dad2842b71f52984c86e29b8cd744bd2e45b19a20175c38eb5f122d684",
          "21-11_09_50_IMG_3582.JPG": "ec856f1d42f24aef765ae91358f485701c47423ef2e430f750911b8b408c58ee",
          "21-11_15_30_IMG_4477.JPG": "f532ee0e916607c9e71bd65eb4bbd9f88ead7f6f489cfa9ec0e8a010af29a926",
          "21-11_15_30_IMG_4482.JPG": "948612466f57bbb4049c9ff9ba46aae66a3d95f0a02ccd3dcd291ecf6a0bd750",
          "21-11_15_30_IMG_4487.JPG": "540e69842c54268f250ea283676fc55d9cbb2fbee5b481b1045c85bd5945d045",
          "21-11_15_30_IMG_4492.JPG": "4ef9d28c178ce15aaf75af86906603fcfeafa70916a6625276cb4852d3f15265",
          "21-11_15_30_IMG_4497.JPG": "0039e01ec54b9575e444ce48ae2fea3b5e5f445d4495473ca3e7fb49c69b0479",
          "21-11_15_30_IMG_4507.JPG": "a885d4a6d4492503a4548447668764bf3c1678fcf60a31d4a87a2890f778c564",
          "21-11_15_30_IMG_4512.JPG": "bb6e77fe82d46ae50cc003cd422a3aa51c6ff24ad3e1b4586f8cd9a407548646",
          "21-11_15_30_IMG_4517.JPG": "67a7d8cccf4fa8f08c355a2173fcbf7d969d7e33270d1d1dc2d0b1f37d5a89d3",
          "21-11_15_30_IMG_4522.JPG": "2ce6b337a7b260e82b11a039fe5b6a5c1d8615162fb3f199856addab3fda1d39",
          "21-11_15_30_IMG_4527.JPG": "c1f46776b69037ec8d4fad6d98976144a2758c17a7297fa061b086df76cd32ad",
          "21-11_15_30_IMG_4532.JPG": "9eee1862b212811d403cb4b8067ee00b5d74de525b3e8b95a51fdac9fd916fb1",
          "21-11_15_30_IMG_4537.JPG": "34fc326c77f76adb70135ed8ffdd4538489f0b003dd76bf760402bf820bb8df7",
          "21-11_15_30_IMG_4542.JPG": "1ff7a27ef9ce9b4d690b087c3d15ce2079f3888deb16e320312531a96d57549c",
          "21-11_15_30_IMG_4547.JPG": "d19a0497db2df5dddbf373b2cb3c821f5992c30929251947d5300aa91d1c222e",
          "21-11_15_30_IMG_4552.JPG": "4ce56a65c2f8f5b4b43f23e606251e940029d9786bd92c46e8bc3665d9f1faf4",
          "21-11_15_30_IMG_4562.JPG": "3b1f156b956cb9e10e30b4a4765f1e9fef9bef26b823af03ac99d717ccc799ed",
          "21-11_15_30_IMG_4567.JPG": "11a75ebd399a0226d5c1d126c38bce830e3a956a88dae72151d6ef6cca1f5264",
          "21-11_15_30_IMG_4572.JPG": "d8ae76f0dfa5ce99018b9b8f9f8f3c46f855c782c4b6070d98df8a0ac0d84056",
          "21-11_15_30_IMG_4577.JPG": "6f802264ee0e2f815e7254b7cc9cf63f00dd9aea48874b74d605ef7c3d3ccfc6"
        },
        "heldout_camera_names": [
          "01-08_07_30_IMG_6570.JPG",
          "01-08_07_30_IMG_6600.JPG",
          "01-08_07_30_IMG_6610.JPG",
          "08-08_16_00_IMG_8065.JPG",
          "08-08_16_00_IMG_8105.JPG",
          "21-11_09_50_IMG_3562.JPG",
          "21-11_15_30_IMG_4502.JPG",
          "21-11_15_30_IMG_4557.JPG"
        ],
        "heldout_used_for_training_or_selection": false,
        "cameras_json": {
          "path": "/data2/Hairo/ElasticSubmap-GS/data/nerf_osr/stjohann/kai_cameras_normalized.json",
          "sha256": "8286cab6ec3cd7aec06e364e9e398f7129aa3c5de75b60ddb16c59cbe909df45"
        },
        "input_primitives": 1405724,
        "primitives": 804870,
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjohann/LightGaussian_PruneRecovery/model.ply",
        "output_sha256": "bcb0308e9210b694b98b31efd7a42d991cdf0b4033e9a561dbff1ebfc516d26b",
        "before_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjohann/LightGaussian_PruneRecovery/model_before_recovery.ply",
        "before_recovery_sha256": "dbc8f0b6399daf2dfb955fe0a2a0d2b11895d7c403bcafc90a1db083bb01e4d1",
        "core_method_time_s": 330.26842434192076,
        "optimization_iterations": 5000,
        "optimizer_updates": 5000,
        "stage_timings": {
          "load_and_prepare_s": 7.900674760923721,
          "importance_and_pruning_s": 1.1880071929190308,
          "recovery_s": 329.08041714900173,
          "total_with_io_s": 353.64563607098535
        },
        "recovery_peak_allocated_mib": 1705.99560546875,
        "recovery_configuration": {
          "optimizer": "Official GaussianModel.training_setup (AdamW)",
          "adamw_default_weight_decay": 0.01,
          "exponential_scheduler_gamma": 0.95,
          "scheduler_every_global_steps": 400,
          "virtual_iterations_start": 30001,
          "virtual_iterations_end": 35000,
          "hyperparameters": {
            "percent_dense": 0.01,
            "position_lr_init": 0.00016,
            "position_lr_final": 1.6e-06,
            "position_lr_delay_mult": 0.01,
            "position_lr_max_steps": 35000,
            "feature_lr": 0.0025,
            "opacity_lr": 0.05,
            "scaling_lr": 0.005,
            "rotation_lr": 0.001,
            "lambda_dssim": 0.2
          },
          "spatial_lr_scale": 0.3017892807722092,
          "loss": ".8 L1 + .2 (1-SSIM)",
          "seed": 42,
          "densification": false,
          "additional_pruning": false,
          "exposure": "Frozen source per-image exp(log_gain) and bias on rendered prediction; no fitting",
          "camera_sampling": "Uniform random without replacement, refilled each epoch"
        },
        "budget_adaptation": {
          "rule": "Stable ascending official global-significance ranking; keep exact N",
          "v_pow": 0.1,
          "threshold": 17.838359832763672,
          "threshold_ties": 1
        },
        "scope": "Official prune-and-recovery option; no SH distillation or VecTree quantization",
        "dataset_adaptations": [
          "Provided common 15000-step source models replace the official 30000-step input",
          "Official terminal recovery learning-rate clock 30001..35000 is retained",
          "Frozen source exposure sidecars adapt the loss to multi-session training photographs",
          "Background .87/.87/.89 and center near cutoff .01 match the shared evaluation protocol",
          "Exact-count rank mask replaces quantile thresholding only to enforce shared primitive budget"
        ],
        "renderer_backend": {
          "role": "Official LightGaussian importance pruning and recovery rendering",
          "official_repository": "https://github.com/VITA-Group/LightGaussian",
          "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
          "rasterizer_commit": "240618bbc5fb21c270a0c5babb292615011a2f15",
          "module": "diff_gaussian_rasterization",
          "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source",
          "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
          "extension_sha256": "bf7b7a9bd37282be68ddffeac7f8c5cf4658d207afcb4b5748fc8b52414dda54",
          "original_near_plane": 0.2,
          "near_plane": 0.01,
          "changed_source_files": [
            "cuda_rasterizer/auxiliary.h",
            "cuda_rasterizer/rasterizer_impl.h"
          ],
          "compatibility_patch": "Explicit cstdint include required by CUDA12.4; no math change",
          "integer_header_original_sha256": "4ead5b624a1f36197a6da3cba9e032a651318c96bc8d1f856eb196a3120fa544",
          "integer_header_patched_sha256": "c3b734ce6b07340a56582554304c614b1fa8672f2e5adbb0ede28e136fa83739",
          "original_header_sha256": "f529a2ba6ca075793da65c3fc4deb2b3a4aacc7f1618feac658884dd608ba602",
          "modified_header_sha256": "c140a872697635f31a52c46edef4c7599a035726ebf280237f6618aa0873e9f1",
          "builder_sha256": "58d676d0a9b959cfc233f2fd42c2d06a71d93b91158c4c736a79a637cd2d177e",
          "global_install_modified": false,
          "python": "/home/hairo/miniconda3/envs/elasticsubmap/bin/python",
          "built_at_utc": "2026-11-11T15:18:29.764104+00:00",
          "manifest_sha256": "636b18cd0dfed01ba9ade9c498b4b67f9518c8d28bd13a6e763d1b58f58b3a44"
        },
        "device": "cuda:0",
        "device_name": "NVIDIA GeForce RTX 4090",
        "cuda_visible_devices": "1",
        "process_id": 2775323,
        "gpu_workload_start": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 3037 MiB, 91 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 15577 MiB, 51 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2774687, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 2998 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB"
        },
        "gpu_workload_end": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 1397 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 22060 MiB, 52 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2781890, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 1358 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2775323, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 6478 MiB"
        },
        "started_at_utc": "2026-11-11T15:26:31.535735+00:00",
        "completed_at_utc": "2026-11-11T15:32:27.468683+00:00",
        "metrics": "No held-out metric is calculated here; use the common evaluator",
        "runtime_context": {
          "memory_fraction_limit": 0.27,
          "physical_gpu_index": 1,
          "observed_shared_gpu": true,
          "limit_source": "Explicit --memory-fraction .27 and CUDA_VISIBLE_DEVICES=1 in launch command",
          "timing_scope": "Observed wall time on a shared GPU; not an isolated speed comparison",
          "external_process_snapshots": "gpu_workload_start/processes and gpu_workload_end/processes contain external PIDs and memory; original snapshots retained"
        }
      }
    },
    "stjacob": {
      "PUP3DGS": {
        "schema_version": "external_baseline_provenance_v1",
        "method_key": "PUP3DGS",
        "method_label": "PUP 3D-GS (matched-budget prune + refinement)",
        "scene": "stjacob",
        "experiment_plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "parent_revision": "20261111_nearclip_fix",
        "source_models": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350"
          }
        },
        "input_primitives": 1464872,
        "primitives": 735211,
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/color_alignment.json",
          "sha256": "cd2efd1ba9438a76e7602169638c21a6525516d1ab38142dfed7cde4a34bb322",
          "schema_version": "color_alignment_v1",
          "revision_id": "20261111_nearclip_fix",
          "selected_candidate": "identity",
          "calibration_config_sha256": "3ebecf38e1de5c0a040d486f18a4a39f05fdd6285f70c6e8b17e9b398f0eb085",
          "input_source_sha256": {
            "A": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b",
            "B": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350"
          },
          "shared_calibration_preprocessing_s": 16.227499278029427,
          "B_domain_protocol": "Entire A-canonical fused/compressed model transformed using frozen A_to_B"
        },
        "training_camera_names": [
          "01-08_7_30_IMG_6725.JPG",
          "01-08_7_30_IMG_6730.JPG",
          "01-08_7_30_IMG_6735.JPG",
          "01-08_7_30_IMG_6740.JPG",
          "01-08_7_30_IMG_6745.JPG",
          "01-08_7_30_IMG_6750.JPG",
          "01-08_7_30_IMG_6760.JPG",
          "01-08_7_30_IMG_6765.JPG",
          "01-08_7_30_IMG_6770.JPG",
          "01-08_7_30_IMG_6775.JPG",
          "01-08_7_30_IMG_6780.JPG",
          "01-08_7_30_IMG_6785.JPG",
          "01-08_7_30_IMG_6790.JPG",
          "01-08_7_30_IMG_6795.JPG",
          "01-08_7_30_IMG_6805.JPG",
          "01-08_7_30_IMG_6810.JPG",
          "01-08_7_30_IMG_6815.JPG",
          "01-08_7_30_IMG_6820.JPG",
          "01-08_7_30_IMG_6825.JPG",
          "01-08_7_30_IMG_6830.JPG",
          "01-08_7_30_IMG_6835.JPG",
          "01-08_7_30_IMG_6840.JPG",
          "01-08_7_30_IMG_6845.JPG",
          "01-08_7_30_IMG_6850.JPG",
          "01-08_7_30_IMG_6855.JPG",
          "01-08_7_30_IMG_6860.JPG",
          "01-08_7_30_IMG_6865.JPG",
          "01-08_7_30_IMG_6870.JPG",
          "01-08_7_30_IMG_6875.JPG",
          "01-08_7_30_IMG_6880.JPG",
          "01-08_7_30_IMG_6885.JPG",
          "01-08_7_30_IMG_6890.JPG",
          "10-08_19_00_IMG_8285.JPG",
          "10-08_19_00_IMG_8290.JPG",
          "10-08_19_00_IMG_8295.JPG",
          "10-08_19_00_IMG_8300.JPG",
          "10-08_19_00_IMG_8305.JPG",
          "10-08_19_00_IMG_8310.JPG",
          "10-08_19_00_IMG_8315.JPG",
          "10-08_19_00_IMG_8320.JPG",
          "10-08_19_00_IMG_8325.JPG",
          "10-08_19_00_IMG_8335.JPG",
          "10-08_19_00_IMG_8340.JPG",
          "10-08_19_00_IMG_8345.JPG",
          "10-08_19_00_IMG_8350.JPG",
          "10-08_19_00_IMG_8355.JPG",
          "10-08_19_00_IMG_8360.JPG",
          "10-08_19_00_IMG_8365.JPG",
          "10-08_19_00_IMG_8370.JPG",
          "10-08_19_00_IMG_8375.JPG",
          "10-08_19_00_IMG_8380.JPG",
          "10-08_19_00_IMG_8385.JPG",
          "10-08_19_00_IMG_8395.JPG",
          "10-08_19_00_IMG_8400.JPG",
          "10-08_19_00_IMG_8405.JPG",
          "10-08_19_00_IMG_8410.JPG",
          "10-08_19_00_IMG_8415.JPG",
          "19-11_16_50_IMG_3002.JPG",
          "19-11_16_50_IMG_3007.JPG",
          "19-11_16_50_IMG_3012.JPG",
          "19-11_16_50_IMG_3017.JPG",
          "19-11_16_50_IMG_3022.JPG",
          "19-11_16_50_IMG_3027.JPG",
          "19-11_16_50_IMG_3032.JPG",
          "19-11_16_50_IMG_3037.JPG",
          "19-11_16_50_IMG_3042.JPG",
          "19-11_16_50_IMG_3047.JPG",
          "19-11_16_50_IMG_3052.JPG",
          "19-11_16_50_IMG_3057.JPG",
          "19-11_16_50_IMG_3062.JPG",
          "19-11_16_50_IMG_3067.JPG",
          "19-11_16_50_IMG_3072.JPG",
          "19-11_16_50_IMG_3077.JPG",
          "19-11_16_50_IMG_3082.JPG",
          "19-11_16_50_IMG_3087.JPG",
          "21-11_10_45_IMG_3777.JPG",
          "21-11_10_45_IMG_3782.JPG",
          "21-11_10_45_IMG_3787.JPG",
          "21-11_10_45_IMG_3792.JPG",
          "21-11_10_45_IMG_3797.JPG",
          "21-11_10_45_IMG_3802.JPG",
          "21-11_10_45_IMG_3807.JPG",
          "21-11_10_45_IMG_3812.JPG",
          "21-11_10_45_IMG_3822.JPG",
          "21-11_10_45_IMG_3827.JPG",
          "21-11_10_45_IMG_3832.JPG",
          "21-11_10_45_IMG_3837.JPG",
          "21-11_10_45_IMG_3842.JPG",
          "21-11_10_45_IMG_3847.JPG",
          "21-11_10_45_IMG_3852.JPG",
          "21-11_10_45_IMG_3857.JPG",
          "21-11_10_45_IMG_3862.JPG",
          "21-11_10_45_IMG_3867.JPG",
          "21-11_10_45_IMG_3872.JPG",
          "21-11_10_45_IMG_3877.JPG",
          "21-11_10_45_IMG_3882.JPG",
          "21-11_10_45_IMG_3887.JPG",
          "21-11_10_45_IMG_3892.JPG",
          "21-11_10_45_IMG_3897.JPG",
          "21-11_10_45_IMG_3902.JPG",
          "21-11_10_45_IMG_3907.JPG",
          "21-11_10_45_IMG_3912.JPG",
          "21-11_10_45_IMG_3917.JPG",
          "21-11_10_45_IMG_3922.JPG",
          "21-11_10_45_IMG_3927.JPG",
          "21-11_10_45_IMG_3932.JPG",
          "21-11_10_45_IMG_3942.JPG",
          "21-11_10_45_IMG_3947.JPG",
          "21-11_10_45_IMG_3952.JPG",
          "24-08_16_30_IMG_0001.JPG",
          "24-08_16_30_IMG_0006.JPG",
          "24-08_16_30_IMG_0011.JPG",
          "24-08_16_30_IMG_0016.JPG",
          "24-08_16_30_IMG_0026.JPG",
          "24-08_16_30_IMG_9895.JPG",
          "24-08_16_30_IMG_9900.JPG",
          "24-08_16_30_IMG_9905.JPG",
          "24-08_16_30_IMG_9910.JPG",
          "24-08_16_30_IMG_9915.JPG",
          "24-08_16_30_IMG_9920.JPG",
          "24-08_16_30_IMG_9925.JPG",
          "24-08_16_30_IMG_9930.JPG",
          "24-08_16_30_IMG_9935.JPG",
          "24-08_16_30_IMG_9940.JPG",
          "24-08_16_30_IMG_9945.JPG",
          "24-08_16_30_IMG_9950.JPG",
          "24-08_16_30_IMG_9955.JPG",
          "24-08_16_30_IMG_9960.JPG",
          "24-08_16_30_IMG_9965.JPG",
          "24-08_16_30_IMG_9970.JPG",
          "24-08_16_30_IMG_9975.JPG",
          "24-08_16_30_IMG_9980.JPG",
          "24-08_16_30_IMG_9985.JPG",
          "24-08_16_30_IMG_9990.JPG",
          "24-08_16_30_IMG_9995.JPG"
        ],
        "heldout_camera_names": [
          "01-08_7_30_IMG_6755.JPG",
          "01-08_7_30_IMG_6800.JPG",
          "10-08_19_00_IMG_8330.JPG",
          "10-08_19_00_IMG_8390.JPG",
          "21-11_10_45_IMG_3817.JPG",
          "21-11_10_45_IMG_3937.JPG",
          "24-08_16_30_IMG_0021.JPG",
          "24-08_16_30_IMG_9890.JPG"
        ],
        "test_images_used": false,
        "exposure_sidecars": {
          "A": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/A/exposure_sidecar.json",
            "sha256": "8249c32e66799121675dfd81d4d6b54498d7d3a24b374e92357f78e2f0bf1c43"
          },
          "B": {
            "path": "outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/B/exposure_sidecar.json",
            "sha256": "1afac4ed2ca7ef1f3c989810587374119ec39e4de7eff08a976191a07dd35690"
          }
        },
        "frozen_exposure_optimized": false,
        "exposure_in_fisher": false,
        "exposure_in_recovery": true,
        "official_repository": "https://github.com/j-alex-hanson/gaussian-splatting-pup",
        "official_commit": "e971ea4802908c69eab7e8601bb1eddd2e443754",
        "official_source_sha256": {
          "fisher_pool_xyz_scaling.py": "d9a65b31a0739f6b13251697d543914704b34abe9c8ebafa50576a1dbcad262d",
          "fisher_renderer/__init__.py": "47d703a97a33abc11dbae9002e955d4d9c6ed5fff2a2a5f07c0dbc07a2e73f02",
          "prune_finetune.py": "0e0700170fc51ec1c05e47c2094e7654a7ff388ebda663cb7aa6eca88a541e8e",
          "scene/gaussian_model.py": "4194473a769d4c2f437ef5dfb443bef0f749c8742c308a99d0dc21644e7fd6ed",
          "arguments/__init__.py": "657b3a799166329281347a40002384b8c6952db1c9c0f908444c505a9fa9df83"
        },
        "fisher_backend_manifest": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/pup_nearclip_001/backend_manifest.json",
          "sha256": "3fdeaa47330ec8c4034488621af67d0c2af2d04a97d0835a599742888e67f188"
        },
        "common_backend_sha256": "95adac4308278fc4e2b69c67898ac849154c75d1093045c49448946ab653df0d",
        "score_downsample": 4,
        "score_definition": "log(svdvals(sum per-view spatial Fisher)).sum",
        "score_camera_names": [
          "01-08_7_30_IMG_6725.JPG",
          "01-08_7_30_IMG_6730.JPG",
          "01-08_7_30_IMG_6735.JPG",
          "01-08_7_30_IMG_6740.JPG",
          "01-08_7_30_IMG_6745.JPG",
          "01-08_7_30_IMG_6750.JPG",
          "01-08_7_30_IMG_6760.JPG",
          "01-08_7_30_IMG_6765.JPG",
          "01-08_7_30_IMG_6770.JPG",
          "01-08_7_30_IMG_6775.JPG",
          "01-08_7_30_IMG_6780.JPG",
          "01-08_7_30_IMG_6785.JPG",
          "01-08_7_30_IMG_6790.JPG",
          "01-08_7_30_IMG_6795.JPG",
          "01-08_7_30_IMG_6805.JPG",
          "01-08_7_30_IMG_6810.JPG",
          "01-08_7_30_IMG_6815.JPG",
          "01-08_7_30_IMG_6820.JPG",
          "01-08_7_30_IMG_6825.JPG",
          "01-08_7_30_IMG_6830.JPG",
          "01-08_7_30_IMG_6835.JPG",
          "01-08_7_30_IMG_6840.JPG",
          "01-08_7_30_IMG_6845.JPG",
          "01-08_7_30_IMG_6850.JPG",
          "01-08_7_30_IMG_6855.JPG",
          "01-08_7_30_IMG_6860.JPG",
          "01-08_7_30_IMG_6865.JPG",
          "01-08_7_30_IMG_6870.JPG",
          "01-08_7_30_IMG_6875.JPG",
          "01-08_7_30_IMG_6880.JPG",
          "01-08_7_30_IMG_6885.JPG",
          "01-08_7_30_IMG_6890.JPG",
          "10-08_19_00_IMG_8285.JPG",
          "10-08_19_00_IMG_8290.JPG",
          "10-08_19_00_IMG_8295.JPG",
          "10-08_19_00_IMG_8300.JPG",
          "10-08_19_00_IMG_8305.JPG",
          "10-08_19_00_IMG_8310.JPG",
          "10-08_19_00_IMG_8315.JPG",
          "10-08_19_00_IMG_8320.JPG",
          "10-08_19_00_IMG_8325.JPG",
          "10-08_19_00_IMG_8335.JPG",
          "10-08_19_00_IMG_8340.JPG",
          "10-08_19_00_IMG_8345.JPG",
          "10-08_19_00_IMG_8350.JPG",
          "10-08_19_00_IMG_8355.JPG",
          "10-08_19_00_IMG_8360.JPG",
          "10-08_19_00_IMG_8365.JPG",
          "10-08_19_00_IMG_8370.JPG",
          "10-08_19_00_IMG_8375.JPG",
          "10-08_19_00_IMG_8380.JPG",
          "10-08_19_00_IMG_8385.JPG",
          "10-08_19_00_IMG_8395.JPG",
          "10-08_19_00_IMG_8400.JPG",
          "10-08_19_00_IMG_8405.JPG",
          "10-08_19_00_IMG_8410.JPG",
          "10-08_19_00_IMG_8415.JPG",
          "19-11_16_50_IMG_3002.JPG",
          "19-11_16_50_IMG_3007.JPG",
          "19-11_16_50_IMG_3012.JPG",
          "19-11_16_50_IMG_3017.JPG",
          "19-11_16_50_IMG_3022.JPG",
          "19-11_16_50_IMG_3027.JPG",
          "19-11_16_50_IMG_3032.JPG",
          "19-11_16_50_IMG_3037.JPG",
          "19-11_16_50_IMG_3042.JPG",
          "19-11_16_50_IMG_3047.JPG",
          "19-11_16_50_IMG_3052.JPG",
          "19-11_16_50_IMG_3057.JPG",
          "19-11_16_50_IMG_3062.JPG",
          "19-11_16_50_IMG_3067.JPG",
          "19-11_16_50_IMG_3072.JPG",
          "19-11_16_50_IMG_3077.JPG",
          "19-11_16_50_IMG_3082.JPG",
          "19-11_16_50_IMG_3087.JPG",
          "21-11_10_45_IMG_3777.JPG",
          "21-11_10_45_IMG_3782.JPG",
          "21-11_10_45_IMG_3787.JPG",
          "21-11_10_45_IMG_3792.JPG",
          "21-11_10_45_IMG_3797.JPG",
          "21-11_10_45_IMG_3802.JPG",
          "21-11_10_45_IMG_3807.JPG",
          "21-11_10_45_IMG_3812.JPG",
          "21-11_10_45_IMG_3822.JPG",
          "21-11_10_45_IMG_3827.JPG",
          "21-11_10_45_IMG_3832.JPG",
          "21-11_10_45_IMG_3837.JPG",
          "21-11_10_45_IMG_3842.JPG",
          "21-11_10_45_IMG_3847.JPG",
          "21-11_10_45_IMG_3852.JPG",
          "21-11_10_45_IMG_3857.JPG",
          "21-11_10_45_IMG_3862.JPG",
          "21-11_10_45_IMG_3867.JPG",
          "21-11_10_45_IMG_3872.JPG",
          "21-11_10_45_IMG_3877.JPG",
          "21-11_10_45_IMG_3882.JPG",
          "21-11_10_45_IMG_3887.JPG",
          "21-11_10_45_IMG_3892.JPG",
          "21-11_10_45_IMG_3897.JPG",
          "21-11_10_45_IMG_3902.JPG",
          "21-11_10_45_IMG_3907.JPG",
          "21-11_10_45_IMG_3912.JPG",
          "21-11_10_45_IMG_3917.JPG",
          "21-11_10_45_IMG_3922.JPG",
          "21-11_10_45_IMG_3927.JPG",
          "21-11_10_45_IMG_3932.JPG",
          "21-11_10_45_IMG_3942.JPG",
          "21-11_10_45_IMG_3947.JPG",
          "21-11_10_45_IMG_3952.JPG",
          "24-08_16_30_IMG_0001.JPG",
          "24-08_16_30_IMG_0006.JPG",
          "24-08_16_30_IMG_0011.JPG",
          "24-08_16_30_IMG_0016.JPG",
          "24-08_16_30_IMG_0026.JPG",
          "24-08_16_30_IMG_9895.JPG",
          "24-08_16_30_IMG_9900.JPG",
          "24-08_16_30_IMG_9905.JPG",
          "24-08_16_30_IMG_9910.JPG",
          "24-08_16_30_IMG_9915.JPG",
          "24-08_16_30_IMG_9920.JPG",
          "24-08_16_30_IMG_9925.JPG",
          "24-08_16_30_IMG_9930.JPG",
          "24-08_16_30_IMG_9935.JPG",
          "24-08_16_30_IMG_9940.JPG",
          "24-08_16_30_IMG_9945.JPG",
          "24-08_16_30_IMG_9950.JPG",
          "24-08_16_30_IMG_9955.JPG",
          "24-08_16_30_IMG_9960.JPG",
          "24-08_16_30_IMG_9965.JPG",
          "24-08_16_30_IMG_9970.JPG",
          "24-08_16_30_IMG_9975.JPG",
          "24-08_16_30_IMG_9980.JPG",
          "24-08_16_30_IMG_9985.JPG",
          "24-08_16_30_IMG_9990.JPG",
          "24-08_16_30_IMG_9995.JPG"
        ],
        "score_statistics": {
          "negative_infinity_count": 85150,
          "retained_boundary_tie_count": 1
        },
        "pruning_rounds": 1,
        "densification": false,
        "further_pruning": false,
        "rank_tie_break": "Stable descending score, original concatenated row index ascending",
        "optimization_iterations": 5000,
        "checkpoint_selection": "Final fixed update only",
        "optimizer": {
          "iterations": 35000,
          "position_lr_init": 0.00016,
          "position_lr_final": 1.6e-06,
          "position_lr_delay_mult": 0.01,
          "position_lr_max_steps": 35000,
          "feature_lr": 0.0025,
          "opacity_lr": 0.05,
          "scaling_lr": 0.005,
          "rotation_lr": 0.001,
          "percent_dense": 0.01,
          "lambda_dssim": 0.2,
          "densification_interval": 100,
          "opacity_reset_interval": 3000,
          "densify_from_iter": 500,
          "densify_until_iter": 15000,
          "densify_grad_threshold": 0.0002,
          "random_background": false
        },
        "spatial_lr_scale": 0.276367524266243,
        "recovery_virtual_iterations": [
          30001,
          35000
        ],
        "scheduler": "Official ExponentialLR gamma=0.95 every virtual 400 iterations; xyz schedule from official model",
        "adaptations": [
          "Exact target count instead of threshold-tie percentile removal",
          "One prune/refine round at the common ~50% output budget",
          "Fixed source per-image exposure for refinement only; canonical Fisher scoring",
          "Common normalized cameras, background and 0.01 near-plane rasterization",
          "5000 actual optimizer updates; no final-update skip"
        ],
        "core_method_time_s": 114.28202069213148,
        "stage_timings": {
          "input_and_camera_preparation_s": 8.02910882094875,
          "fisher_score_s": 5.9076535439817235,
          "ranking_pruning_and_score_export_s": 0.17109331709798425,
          "recovery_s": 108.20327383105177,
          "total_with_io_s": 137.30680896400008
        },
        "train_loss_trace": [
          {
            "update": 1,
            "loss": 0.16254103183746338,
            "l1": 0.11392863839864731,
            "elapsed_s": 0.08064335805829614
          },
          {
            "update": 250,
            "loss": 0.10181659460067749,
            "l1": 0.060024283826351166,
            "elapsed_s": 5.448574836947955
          },
          {
            "update": 500,
            "loss": 0.05291473865509033,
            "l1": 0.03674508258700371,
            "elapsed_s": 10.813715419964865
          },
          {
            "update": 750,
            "loss": 0.1205272376537323,
            "l1": 0.07203969359397888,
            "elapsed_s": 16.244434654945508
          },
          {
            "update": 1000,
            "loss": 0.07929134368896484,
            "l1": 0.03426559269428253,
            "elapsed_s": 21.673767362022772
          },
          {
            "update": 1250,
            "loss": 0.02254796400666237,
            "l1": 0.018469635397195816,
            "elapsed_s": 27.129397253040224
          },
          {
            "update": 1500,
            "loss": 0.08692176640033722,
            "l1": 0.051089681684970856,
            "elapsed_s": 32.53293354494963
          },
          {
            "update": 1750,
            "loss": 0.08144131302833557,
            "l1": 0.05021563917398453,
            "elapsed_s": 37.95210957003292
          },
          {
            "update": 2000,
            "loss": 0.055718496441841125,
            "l1": 0.033924300223588943,
            "elapsed_s": 43.40254955296405
          },
          {
            "update": 2250,
            "loss": 0.0691329836845398,
            "l1": 0.04561050236225128,
            "elapsed_s": 48.83516589098144
          },
          {
            "update": 2500,
            "loss": 0.046683065593242645,
            "l1": 0.035974446684122086,
            "elapsed_s": 54.283185655018315
          },
          {
            "update": 2750,
            "loss": 0.07187977433204651,
            "l1": 0.04260758310556412,
            "elapsed_s": 59.646772854961455
          },
          {
            "update": 3000,
            "loss": 0.09519550949335098,
            "l1": 0.05915103852748871,
            "elapsed_s": 65.00678805098869
          },
          {
            "update": 3250,
            "loss": 0.04302225634455681,
            "l1": 0.027590816840529442,
            "elapsed_s": 70.38513503200375
          },
          {
            "update": 3500,
            "loss": 0.030342083424329758,
            "l1": 0.024877049028873444,
            "elapsed_s": 75.77577339904383
          },
          {
            "update": 3750,
            "loss": 0.08023178577423096,
            "l1": 0.045882176607847214,
            "elapsed_s": 81.16811216203496
          },
          {
            "update": 4000,
            "loss": 0.06504663825035095,
            "l1": 0.06288451701402664,
            "elapsed_s": 86.56780792900827
          },
          {
            "update": 4250,
            "loss": 0.03732457011938095,
            "l1": 0.025929968804121017,
            "elapsed_s": 91.9828483449528
          },
          {
            "update": 4500,
            "loss": 0.056975796818733215,
            "l1": 0.03288858011364937,
            "elapsed_s": 97.38330163201317
          },
          {
            "update": 4750,
            "loss": 0.08887145668268204,
            "l1": 0.05538037419319153,
            "elapsed_s": 102.77704333898146
          },
          {
            "update": 5000,
            "loss": 0.04173201322555542,
            "l1": 0.024892672896385193,
            "elapsed_s": 108.19895314099267
          }
        ],
        "seed": 42,
        "first_update_gradient_l1": {
          "_xyz": 275.667236328125,
          "_features_dc": 0.17308096587657928,
          "_features_rest": 2.035264492034912,
          "_scaling": 0.20524010062217712,
          "_rotation": 0.8041971921920776,
          "_opacity": 0.027027908712625504
        },
        "ply_roundtrip_max_abs_error": {
          "_xyz": 0.0,
          "_features_dc": 0.0,
          "_features_rest": 0.0,
          "_scaling": 0.0,
          "_rotation": 0.0,
          "_opacity": 0.0
        },
        "common_renderer_ply_roundtrip_max_abs_error": 0.0,
        "gpu_workload_start": {
          "cuda_visible_devices": "0",
          "pid": 2774687,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 425 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 15577 MiB, 52 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2774687, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 386 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\n"
        },
        "gpu_workload_recovery_start": {
          "cuda_visible_devices": "0",
          "pid": 2774687,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 899 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 15577 MiB, 52 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2774687, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 860 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\n"
        },
        "gpu_workload_recovery_end": {
          "cuda_visible_devices": "0",
          "pid": 2774687,
          "gpus": "index, uuid, name, memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 4603 MiB, 92 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 18896 MiB, 100 %\n",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2774687, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 4564 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2775323, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 3314 MiB\n"
        },
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjacob/PUP3DGS/model.ply",
        "output_sha256": "1e9abbd6a734be9f7f9ec5af4296fb9901ced612d977eb60c09f9c3d69f12632",
        "adapter_sha256": "bf8cc62d0693d8c2a95654fdf73cbc61303264ed8443971bf0ead4faffcb6b0f",
        "pre_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjacob/PUP3DGS/pre_recovery.ply",
        "pre_recovery_sha256": "a7cdee951363856c4978a05e4d9d7cf968b6aafeb604816c8aeaf88139baece7",
        "started_at_utc": "2026-11-11T15:26:00.813955+00:00",
        "completed_at_utc": "2026-11-11T15:28:18.269128+00:00",
        "smoke_only": false,
        "evaluation": "Common evaluator only; this script produces no held-out quality metrics"
      },
      "LightGaussian_PruneRecovery": {
        "schema_version": "matched_budget_baseline_v1",
        "method_key": "LightGaussian_PruneRecovery",
        "smoke_only": false,
        "method_label": "LightGaussian (prune + recovery; SH3, no quantization)",
        "scene": "stjacob",
        "official_repository": "https://github.com/VITA-Group/LightGaussian",
        "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
        "official_source_sha256": {
          "scene/gaussian_model.py": "d59fcb30546b079683e627fc4f6085d1f1ba9e472854c14ea09728a3e4a011fe",
          "prune.py": "9abe0801d566776234e65c03ff1a81510f8aa3b560bd9a343719eaec2882f23d",
          "prune_finetune.py": "993cc63be2ea4edab96f117685c3727ba4d736908fdcc18a0371c93d9ea9d2f9",
          "gaussian_renderer/__init__.py": "33cff78749e151683fb5b95bc35d554718c340db629e0b7010a4badb4a34878d",
          "scripts/run_prune_finetune.sh": "2bf55679688cc9cbb1c09a2621845495dec21502617907e33c37be67e661b2f3"
        },
        "adapter_sha256": "a63e7c2f1daea1a11707a047f2bcbb1fd4d2178a6f47ac099cb86fe22cd198fa",
        "plan_path": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/experiment_plan.json",
        "plan_sha256": "797be3a32f09613e9c354e4125c632142783d2e30791b94038ecf6e8adeef342",
        "source_models": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/A/submap_a_morning.ply",
            "sha256": "446ee3d10684157104989ff9821a3dea107d677caa9d3a3f1167843accbd9c6b"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/source_inputs/B/submap_b_sunset.ply",
            "sha256": "8c67e3548978d4e8da3ddcfa6edca317af953f990445ad0a12df86f270ea2350"
          }
        },
        "calibration_artifact": {
          "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/benchmark_workspace/color_alignment.json",
          "sha256": "cd2efd1ba9438a76e7602169638c21a6525516d1ab38142dfed7cde4a34bb322"
        },
        "exposure_sidecars": {
          "A": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/A/exposure_sidecar.json",
            "sha256": "8249c32e66799121675dfd81d4d6b54498d7d3a24b374e92357f78e2f0bf1c43"
          },
          "B": {
            "path": "/data2/Hairo/ElasticSubmap-GS/outputs/source_quality_v2_revisions/20261111_nearclip_fix/stjacob/B/exposure_sidecar.json",
            "sha256": "1afac4ed2ca7ef1f3c989810587374119ec39e4de7eff08a976191a07dd35690"
          }
        },
        "training_camera_names": [
          "01-08_7_30_IMG_6725.JPG",
          "01-08_7_30_IMG_6730.JPG",
          "01-08_7_30_IMG_6735.JPG",
          "01-08_7_30_IMG_6740.JPG",
          "01-08_7_30_IMG_6745.JPG",
          "01-08_7_30_IMG_6750.JPG",
          "01-08_7_30_IMG_6760.JPG",
          "01-08_7_30_IMG_6765.JPG",
          "01-08_7_30_IMG_6770.JPG",
          "01-08_7_30_IMG_6775.JPG",
          "01-08_7_30_IMG_6780.JPG",
          "01-08_7_30_IMG_6785.JPG",
          "01-08_7_30_IMG_6790.JPG",
          "01-08_7_30_IMG_6795.JPG",
          "01-08_7_30_IMG_6805.JPG",
          "01-08_7_30_IMG_6810.JPG",
          "01-08_7_30_IMG_6815.JPG",
          "01-08_7_30_IMG_6820.JPG",
          "01-08_7_30_IMG_6825.JPG",
          "01-08_7_30_IMG_6830.JPG",
          "01-08_7_30_IMG_6835.JPG",
          "01-08_7_30_IMG_6840.JPG",
          "01-08_7_30_IMG_6845.JPG",
          "01-08_7_30_IMG_6850.JPG",
          "01-08_7_30_IMG_6855.JPG",
          "01-08_7_30_IMG_6860.JPG",
          "01-08_7_30_IMG_6865.JPG",
          "01-08_7_30_IMG_6870.JPG",
          "01-08_7_30_IMG_6875.JPG",
          "01-08_7_30_IMG_6880.JPG",
          "01-08_7_30_IMG_6885.JPG",
          "01-08_7_30_IMG_6890.JPG",
          "10-08_19_00_IMG_8285.JPG",
          "10-08_19_00_IMG_8290.JPG",
          "10-08_19_00_IMG_8295.JPG",
          "10-08_19_00_IMG_8300.JPG",
          "10-08_19_00_IMG_8305.JPG",
          "10-08_19_00_IMG_8310.JPG",
          "10-08_19_00_IMG_8315.JPG",
          "10-08_19_00_IMG_8320.JPG",
          "10-08_19_00_IMG_8325.JPG",
          "10-08_19_00_IMG_8335.JPG",
          "10-08_19_00_IMG_8340.JPG",
          "10-08_19_00_IMG_8345.JPG",
          "10-08_19_00_IMG_8350.JPG",
          "10-08_19_00_IMG_8355.JPG",
          "10-08_19_00_IMG_8360.JPG",
          "10-08_19_00_IMG_8365.JPG",
          "10-08_19_00_IMG_8370.JPG",
          "10-08_19_00_IMG_8375.JPG",
          "10-08_19_00_IMG_8380.JPG",
          "10-08_19_00_IMG_8385.JPG",
          "10-08_19_00_IMG_8395.JPG",
          "10-08_19_00_IMG_8400.JPG",
          "10-08_19_00_IMG_8405.JPG",
          "10-08_19_00_IMG_8410.JPG",
          "10-08_19_00_IMG_8415.JPG",
          "19-11_16_50_IMG_3002.JPG",
          "19-11_16_50_IMG_3007.JPG",
          "19-11_16_50_IMG_3012.JPG",
          "19-11_16_50_IMG_3017.JPG",
          "19-11_16_50_IMG_3022.JPG",
          "19-11_16_50_IMG_3027.JPG",
          "19-11_16_50_IMG_3032.JPG",
          "19-11_16_50_IMG_3037.JPG",
          "19-11_16_50_IMG_3042.JPG",
          "19-11_16_50_IMG_3047.JPG",
          "19-11_16_50_IMG_3052.JPG",
          "19-11_16_50_IMG_3057.JPG",
          "19-11_16_50_IMG_3062.JPG",
          "19-11_16_50_IMG_3067.JPG",
          "19-11_16_50_IMG_3072.JPG",
          "19-11_16_50_IMG_3077.JPG",
          "19-11_16_50_IMG_3082.JPG",
          "19-11_16_50_IMG_3087.JPG",
          "21-11_10_45_IMG_3777.JPG",
          "21-11_10_45_IMG_3782.JPG",
          "21-11_10_45_IMG_3787.JPG",
          "21-11_10_45_IMG_3792.JPG",
          "21-11_10_45_IMG_3797.JPG",
          "21-11_10_45_IMG_3802.JPG",
          "21-11_10_45_IMG_3807.JPG",
          "21-11_10_45_IMG_3812.JPG",
          "21-11_10_45_IMG_3822.JPG",
          "21-11_10_45_IMG_3827.JPG",
          "21-11_10_45_IMG_3832.JPG",
          "21-11_10_45_IMG_3837.JPG",
          "21-11_10_45_IMG_3842.JPG",
          "21-11_10_45_IMG_3847.JPG",
          "21-11_10_45_IMG_3852.JPG",
          "21-11_10_45_IMG_3857.JPG",
          "21-11_10_45_IMG_3862.JPG",
          "21-11_10_45_IMG_3867.JPG",
          "21-11_10_45_IMG_3872.JPG",
          "21-11_10_45_IMG_3877.JPG",
          "21-11_10_45_IMG_3882.JPG",
          "21-11_10_45_IMG_3887.JPG",
          "21-11_10_45_IMG_3892.JPG",
          "21-11_10_45_IMG_3897.JPG",
          "21-11_10_45_IMG_3902.JPG",
          "21-11_10_45_IMG_3907.JPG",
          "21-11_10_45_IMG_3912.JPG",
          "21-11_10_45_IMG_3917.JPG",
          "21-11_10_45_IMG_3922.JPG",
          "21-11_10_45_IMG_3927.JPG",
          "21-11_10_45_IMG_3932.JPG",
          "21-11_10_45_IMG_3942.JPG",
          "21-11_10_45_IMG_3947.JPG",
          "21-11_10_45_IMG_3952.JPG",
          "24-08_16_30_IMG_0001.JPG",
          "24-08_16_30_IMG_0006.JPG",
          "24-08_16_30_IMG_0011.JPG",
          "24-08_16_30_IMG_0016.JPG",
          "24-08_16_30_IMG_0026.JPG",
          "24-08_16_30_IMG_9895.JPG",
          "24-08_16_30_IMG_9900.JPG",
          "24-08_16_30_IMG_9905.JPG",
          "24-08_16_30_IMG_9910.JPG",
          "24-08_16_30_IMG_9915.JPG",
          "24-08_16_30_IMG_9920.JPG",
          "24-08_16_30_IMG_9925.JPG",
          "24-08_16_30_IMG_9930.JPG",
          "24-08_16_30_IMG_9935.JPG",
          "24-08_16_30_IMG_9940.JPG",
          "24-08_16_30_IMG_9945.JPG",
          "24-08_16_30_IMG_9950.JPG",
          "24-08_16_30_IMG_9955.JPG",
          "24-08_16_30_IMG_9960.JPG",
          "24-08_16_30_IMG_9965.JPG",
          "24-08_16_30_IMG_9970.JPG",
          "24-08_16_30_IMG_9975.JPG",
          "24-08_16_30_IMG_9980.JPG",
          "24-08_16_30_IMG_9985.JPG",
          "24-08_16_30_IMG_9990.JPG",
          "24-08_16_30_IMG_9995.JPG"
        ],
        "training_image_sha256": {
          "01-08_7_30_IMG_6725.JPG": "a9d17b575ea5bceb0d14301ed696f45f9aee46b306e1c567d96cc0ecde633e73",
          "01-08_7_30_IMG_6730.JPG": "f4bf86be9acc4d96066c7ff1b8173193ea2fbdaa9b48bddc2f02eec29b6888be",
          "01-08_7_30_IMG_6735.JPG": "83447714ced1681ab438c02ea4b5b5e91b66d4d60a8269c271aee8783fa9d98e",
          "01-08_7_30_IMG_6740.JPG": "f0e9917b390aa4e38484343885ee1803742a710b4973afa45a5f5eef7edaf6d5",
          "01-08_7_30_IMG_6745.JPG": "430d692a7fcc63703fce4bb1d21bfce82b254e5f58c573a21249c23b3a84d6a2",
          "01-08_7_30_IMG_6750.JPG": "cf126abc06d7dfb37b4ac45c603a7b2d3154e5468ed6036baf37a70446f362a6",
          "01-08_7_30_IMG_6760.JPG": "146478a2c3e5ea90ae4be2b313d9ae937629e8015c0211fdac083089f82ff645",
          "01-08_7_30_IMG_6765.JPG": "ae1f43d18540f513df2db50e53015a02cc37ec824380be3607579e6cb3859bd0",
          "01-08_7_30_IMG_6770.JPG": "977574515bfac555ef6e6f35be5222258de65c1843850994d0d3472a571246ef",
          "01-08_7_30_IMG_6775.JPG": "9828b4de0d07c8a694393bd30fe1f155ba10754685113c25d825273c5da00ed7",
          "01-08_7_30_IMG_6780.JPG": "8101ca4c9c297d4fe82722b5269e6bcd6a172c06836de6dc1b841f3ec748f461",
          "01-08_7_30_IMG_6785.JPG": "3cbab42db9968b2a702803d2548917a988f435c1770915c7fd6e47e833d0b315",
          "01-08_7_30_IMG_6790.JPG": "eb5afe25e90b4abd922c14c96248a0c923b326edf12cf099df1939f284952d8c",
          "01-08_7_30_IMG_6795.JPG": "f860d1cc3b0b2f6d9648ce3899fcfc244d11eec1a0d1a4cc21b26e16d1ec165e",
          "01-08_7_30_IMG_6805.JPG": "ebcd3f283959e00f603d9100c896076aca965d6eb33df500b06b3c878aed933e",
          "01-08_7_30_IMG_6810.JPG": "31c18944c4c5d2b310fb9c81b6d3fad051f44a82a8baa6a2b9efb832e4e3fb0a",
          "01-08_7_30_IMG_6815.JPG": "dec3660b5406ced3b50ca60cc4bae081e6c348c2ab7aee4080d55cbe957e3d5c",
          "01-08_7_30_IMG_6820.JPG": "e89a9ee6adcae2423133529bd85e4f82b42aec9c7cd5722bb03307ea1236e619",
          "01-08_7_30_IMG_6825.JPG": "f8a75b17cb6cc7ed454e925160070d60454f56a93c2548573f9530390676c84a",
          "01-08_7_30_IMG_6830.JPG": "1a16913751e00540cd839cf72f6b0ec1c408f739c20166cd51162e023c3dd60b",
          "01-08_7_30_IMG_6835.JPG": "83eab983191eaa38bfe23fc5c5be2704bce1a94b1a38bc02aef51eba0cd7371c",
          "01-08_7_30_IMG_6840.JPG": "24aefedb6443022844d25341983e86848e08aacf4b0ebd64d1874c64c5c381b1",
          "01-08_7_30_IMG_6845.JPG": "f1fb6aee91bd80af1b0b726065d4c235eeb0e679ac5e9a078fe5a52c1fb2dc9e",
          "01-08_7_30_IMG_6850.JPG": "34ed4fa1b178287bc194cd0197ba11fa8b8bbf13420bc740b5804e20fc57e532",
          "01-08_7_30_IMG_6855.JPG": "df2d1835f900f17af985f7c6dc3ef90bb75f50c241d0b4afef46b7ff02cfae17",
          "01-08_7_30_IMG_6860.JPG": "4bba286658d6be78dde4074d05cd7e9c9b3841111450fc67ab165ffd60320af4",
          "01-08_7_30_IMG_6865.JPG": "1e4a192c969d256bac8180017bfe57b7d497ada406a520b8b50e840d065f834e",
          "01-08_7_30_IMG_6870.JPG": "a4c3ff34c5471e9797331d3ac1b4b52f1dbdf5b0ead0d20826e59d5b8731b511",
          "01-08_7_30_IMG_6875.JPG": "1d011db9dcbe5826bbf293eff2530b5193f4a3a62663c87d506ca8be6f555406",
          "01-08_7_30_IMG_6880.JPG": "b51a559b0d8736db710691b381ba7cc1901a766057d7426aa18b0fc4082ab233",
          "01-08_7_30_IMG_6885.JPG": "9f5ca77da6b9bb3174cb2941ad9109ad89b0eb508ff72dbba79288157d5f8b5c",
          "01-08_7_30_IMG_6890.JPG": "424a665c81f78bf42bf6d3671b1cbba97f4d5137f00e3abdceb19b0e48514e86",
          "10-08_19_00_IMG_8285.JPG": "2672a03761a6108d09c10388254e4b186d3ed2527bdeefd1b5e61159e242b8f6",
          "10-08_19_00_IMG_8290.JPG": "644d3a80dc73c28c6560b5e34c2410650aa5704da06637b18e76231046630f05",
          "10-08_19_00_IMG_8295.JPG": "5d607b8234688f824a360b151ccdc110c64e7d2d75d0f8d3941c2813ffba39c2",
          "10-08_19_00_IMG_8300.JPG": "a045474f890b4198f6b6b846f956bfc3b24f0f18b4290d0ef938cdf28296c71c",
          "10-08_19_00_IMG_8305.JPG": "fdf955cec2eb5081dd3b49516c7b3c1d5b44878b5fada8ac7678c2808557a0a4",
          "10-08_19_00_IMG_8310.JPG": "690dc1e31a697c731b7c13dd1f60a7edde426da4e074e2a5ddbe8b432506952f",
          "10-08_19_00_IMG_8315.JPG": "676ace0dc774773fd74e22f03a2c2a2318a5d54f5fc8c62b1c1cfa72baf32445",
          "10-08_19_00_IMG_8320.JPG": "99f3197d415033d9fa2e886c714ea8f7c27cfccb618ebb4fbc9c9f199696a6a7",
          "10-08_19_00_IMG_8325.JPG": "fe09b092dd6374c41eaefa0aeea3450de40fcffa0ea54f81f1dfe260d1d4670a",
          "10-08_19_00_IMG_8335.JPG": "9b0e9fbe8cfdc1c69930b479f055a2cd200e88cae322d02f804f4a0030d2bde7",
          "10-08_19_00_IMG_8340.JPG": "08e702e3f329f3be3b3bed5b4ed6961c7bfad011d08d6c37f12c487df60425dc",
          "10-08_19_00_IMG_8345.JPG": "043d554d37dd50624282dc8ccd5105fc8703ca435ec7a74fac53d16af263db1c",
          "10-08_19_00_IMG_8350.JPG": "a8d9c49fb3b0c07659b0a909c17c3b743605ac17ba6809c9971476613f1f4995",
          "10-08_19_00_IMG_8355.JPG": "a44198b36004bd86fd10db56204932e29044930aabcf17418c0659ed2947f3c6",
          "10-08_19_00_IMG_8360.JPG": "6e97e463952595ffb0a9d1e41c67c190d3087bb9a3ba871f075aa84577ffc8b7",
          "10-08_19_00_IMG_8365.JPG": "3a39910a7196a574d831ad2b4727f694f1aa54e470dc23e72ee29216ddc994c4",
          "10-08_19_00_IMG_8370.JPG": "69145f477afcb037944d6f6867e4ae178e2d03b815dc2a872e537a37fa900186",
          "10-08_19_00_IMG_8375.JPG": "38af43e5bbfe5e941081d24764352b9f457251ae984e034d3eb1a77ae1e2331a",
          "10-08_19_00_IMG_8380.JPG": "7b33ef9b08a3707ea10807178cfe5be67dd7c9fbb185fcd5b6bbf8b9a75c1cfc",
          "10-08_19_00_IMG_8385.JPG": "e90b78232752c69dec84b76d82c81aad3fd4883d5c94a5ac60744f5307afd43f",
          "10-08_19_00_IMG_8395.JPG": "8117e1a65381b8504b3a0dd349a7a10fe01c46287d3270ff192cb51c7898bde4",
          "10-08_19_00_IMG_8400.JPG": "0f7f19139a6803d372e0f0201c4599abf77730171b16c9b8548c9f13db7275e7",
          "10-08_19_00_IMG_8405.JPG": "03f2aaf82d14f947b68a46af435259dbcd0e36b2e3b4ea2e25fc5b7a6aa710d2",
          "10-08_19_00_IMG_8410.JPG": "52a64b567c1d6876c179e843e4dc51efcaa1957149a9dfad4628233cf28537c1",
          "10-08_19_00_IMG_8415.JPG": "452d2780402d19f5a59a9bd5224bc355b845cefae79af4387d16ff5c6f2dabba",
          "19-11_16_50_IMG_3002.JPG": "874c8fdfefffbef56c27e999c2458e07266c6344a2091da04c6d35ba6a99e7be",
          "19-11_16_50_IMG_3007.JPG": "a4e9821cbc98c3132b30453aa442c09600a37151730163a9bad5bb0b3c0b04e3",
          "19-11_16_50_IMG_3012.JPG": "f0774f55b968d000f8127b5b79870ffbca0a48e12b7f9b2763215f6ee74c7f41",
          "19-11_16_50_IMG_3017.JPG": "65ae429960019b07e4d340ac69c051d630b458a1e620b4d9bc6e5a17ecaee4b6",
          "19-11_16_50_IMG_3022.JPG": "f423982266f161cf22a2e3e2577d78869c1d64c596ccf636c7fa2e71735c426f",
          "19-11_16_50_IMG_3027.JPG": "80c1eb1de6b82c70c5422285574741ffa4cf50264e48bfda361ef189e2724bd4",
          "19-11_16_50_IMG_3032.JPG": "f5ece0d2c205316f6552440002e67b65e413606c160c9169aaa2ad77faf52aa2",
          "19-11_16_50_IMG_3037.JPG": "e7275337eba7eea5c56fbd47e5b83e1296696aba4a859dbf74eace270356c216",
          "19-11_16_50_IMG_3042.JPG": "89d1ced3e28883de0d703d6153daaf3fb065cd52e32f95008b9738707548e1fa",
          "19-11_16_50_IMG_3047.JPG": "c1341bee45080576688607ed71bfd574b94496daeedb2cf138ab42ffb9b70668",
          "19-11_16_50_IMG_3052.JPG": "d64c550cc35a86faca18d8f5719af7c7f095290a86c31f301490dc9d321861bb",
          "19-11_16_50_IMG_3057.JPG": "a46c63f5626799f3142e228070e419a92f36945cafd503c9d69fcbba55cb3e96",
          "19-11_16_50_IMG_3062.JPG": "4ea30e83e4ae539c13a73b51858b2c49cf2767bc5aed01e825ea2f1125cd42ad",
          "19-11_16_50_IMG_3067.JPG": "230a7cf4043898a0a1d3d4da8c0bc9f612687fb410a558c25f138abc7236e672",
          "19-11_16_50_IMG_3072.JPG": "57d1f3d7a6167aa51f9805a29163ed347e99a6828df2d82a522967bbfbda66a0",
          "19-11_16_50_IMG_3077.JPG": "0629c9b393fbe535eb89a3392be75b108affea5f09cd988b6f8e22468673af93",
          "19-11_16_50_IMG_3082.JPG": "1d43d1f61a4fe253e6878cfcec30f115ceb8a1cdb9f574c831b01c5ff9f697bd",
          "19-11_16_50_IMG_3087.JPG": "8c3dfe0a9e6fe57ba23eead6b52aa1664eb9cb7d8f4ce28dc5f1e81252089004",
          "21-11_10_45_IMG_3777.JPG": "c4bbf09fd95d92d2cc793dc90d0b736091bc6d923863339944fd417c476e33d7",
          "21-11_10_45_IMG_3782.JPG": "142cb6ffc209b6ec01dbb8671d286dd37fbea079af3833fbc763f4d255b2d3af",
          "21-11_10_45_IMG_3787.JPG": "2192c517f3d385c47787860235b680fb50a1d2333a3a9fca945f450e2eee4a30",
          "21-11_10_45_IMG_3792.JPG": "836489706d94ff01f211bda8b3686e31a467d3404217c69b48caf3cc124d70ca",
          "21-11_10_45_IMG_3797.JPG": "9dd7709488530919230c4c2b9444fa9c2266b7ec87001db36aa55f6d753ccf36",
          "21-11_10_45_IMG_3802.JPG": "2bb0af39aaf69a9aad5279043bd6ed66de9749f180043698cb2c97320b26dc9e",
          "21-11_10_45_IMG_3807.JPG": "34aeb0f7d12e261faefffa55d416b004af2d9be74d93adde34da91921b83e3c7",
          "21-11_10_45_IMG_3812.JPG": "f74924f28b9a4411f3dec4ad19d91532ba109ac033a31130bab4ba4d8b0447de",
          "21-11_10_45_IMG_3822.JPG": "c2d85cfde78d15504060617dea784a32607d75d5887e9479c36f6cd31529cdca",
          "21-11_10_45_IMG_3827.JPG": "327bb570849edc63313cdc7003567801865c335ab48db75f7c980a7e0adf58df",
          "21-11_10_45_IMG_3832.JPG": "34199b566b58c85a7307427e8abb8f02ba97102aad7e834fba461f5de0b7d39f",
          "21-11_10_45_IMG_3837.JPG": "f7ae45e27016deb5f53855969dc3e2e617f79fb0609634d0f76ccab4539893e1",
          "21-11_10_45_IMG_3842.JPG": "bceeaa5edf88d1e4ba79d274d0d82225cff5d462f1367c87c1104b7a54fe9acf",
          "21-11_10_45_IMG_3847.JPG": "c401d5dada1ae19f9c325f072b43e9f92f0ab208ea6e6a9302a3d8a6defd2c6f",
          "21-11_10_45_IMG_3852.JPG": "b68bbf5d6b52879a2b4eb9fed2fdcdf4c8df13badf6f27c079ebf8f22068a5bf",
          "21-11_10_45_IMG_3857.JPG": "0cf0b65d3172b51cee373ddc3e73d7ef013aff81474a96fd80153ba33ed9987b",
          "21-11_10_45_IMG_3862.JPG": "90a11cdc776060b1ca4afb084c4e67747a63ecaae148cdfedf45dc444f82c6ba",
          "21-11_10_45_IMG_3867.JPG": "3d65e5dc67e0d0c0c41970e9e793a0e40680cff5cd368283170c466a017ea449",
          "21-11_10_45_IMG_3872.JPG": "c7a5ae24dfa108f69c9b0afc3ed4c96882338329ef2abae2d5af1cf807a82bb8",
          "21-11_10_45_IMG_3877.JPG": "4f7be81f0f5b3c53fdacc24b0689eaf7ec9e2ee5f1a303248a2f0dede57f5cf5",
          "21-11_10_45_IMG_3882.JPG": "eba2fa789c1c0402f26c7d7534f2cd386ad51cf869ad932bd61bb77415b36013",
          "21-11_10_45_IMG_3887.JPG": "509388bceac7e2428a7bf13d428e918345dbc3ab50182e577cf1128b4c438999",
          "21-11_10_45_IMG_3892.JPG": "f444d0ee33e056adee474aa1482a7bf6b1fa456f20dab8d19e240ce1d7069dba",
          "21-11_10_45_IMG_3897.JPG": "64c31935bddc75b6e1648cc447ba0db213a90a9b9711dee7de2ce0933e286cea",
          "21-11_10_45_IMG_3902.JPG": "b461f84e8e0e5238621882172b8da2a6265684f70f4c905c63f59bd926294cec",
          "21-11_10_45_IMG_3907.JPG": "638ef3987c1b614f088c1f7eaebdf08cba046e31c10e5ca2b1c618556001e06d",
          "21-11_10_45_IMG_3912.JPG": "8f1f7aae7a31e1025eeafc8c2ea64b40b47aeb794df87156f4d3969c0f1334b7",
          "21-11_10_45_IMG_3917.JPG": "15290d52c9a7f45aa4341aee8ed4034fc04acb1dc023ac2a58b701a1ffeab371",
          "21-11_10_45_IMG_3922.JPG": "cae1d64de5cba104f58f05b0e6772de85ff5b48a6b70ec84957237da5172eccc",
          "21-11_10_45_IMG_3927.JPG": "04ef5ab985ce6c4d166f23e73626348904c4a31cd3a47eaabe0a78856f1cf989",
          "21-11_10_45_IMG_3932.JPG": "77c66877e7fe7a8ea9bfced155311a29f6626c516bf7c0cf1947108a0ff77fa9",
          "21-11_10_45_IMG_3942.JPG": "a29eba967e685be8314225247d8298cdb7028ec107c6970d32e68ad7fab0ce93",
          "21-11_10_45_IMG_3947.JPG": "108b41341d1a2b0e0c232b6649a74b5fbb9838b838e8f188b0ab6e860084343c",
          "21-11_10_45_IMG_3952.JPG": "97c7c17f344f6bee3b88411441d3c5c42192d3a75326c279634df5ca8c63fe7d",
          "24-08_16_30_IMG_0001.JPG": "9e69d0fac73c3a44c1927828dceae6c4642c8a1ae5a315bdc587ae3c65682d5c",
          "24-08_16_30_IMG_0006.JPG": "5e1bd6a45f79a167a2a40d9a9a02cf1b2d93b3d9ad1e2c33ea167ee27d17f8bc",
          "24-08_16_30_IMG_0011.JPG": "226a86f929e36edb667ee6d6f9211a93990fb3f8cd8d528732f0f0f932bc9b62",
          "24-08_16_30_IMG_0016.JPG": "83476484080d9724b00765df2c170502ae4d81735c211ac669768136f5387782",
          "24-08_16_30_IMG_0026.JPG": "8f4dc25bb2610c78f95730be72e6e71a0b8ed9dffaa26db0b931d97d58491e29",
          "24-08_16_30_IMG_9895.JPG": "2723c0c87941ab2eb931c8311a46f0aa7482372cb511362b12f518c81f0efab4",
          "24-08_16_30_IMG_9900.JPG": "76a509fde2d136998858ff5aa926d143bb1097c7a9b35fb73d049a9445f9ca71",
          "24-08_16_30_IMG_9905.JPG": "79737af6fe3e0d30fdf4222d7bfadc995056a55933306f1962d692b2fa861316",
          "24-08_16_30_IMG_9910.JPG": "e70b036b33c1e6d4231b9ebf0068f4fa4d2ed6a81781a750e86892826b2960a7",
          "24-08_16_30_IMG_9915.JPG": "db9b4e03b9df835b9b068c92e92438a95ac4c55e2c6719ad51b58121448d9abc",
          "24-08_16_30_IMG_9920.JPG": "f965d24f9a3fcccfa592232eeb56dfc3e25ab3f41a95a45d35721a8ae099ddc5",
          "24-08_16_30_IMG_9925.JPG": "0d7b362d5c51f14f9503d6cd87208fee9d63d723938a364b65980de7167da3e6",
          "24-08_16_30_IMG_9930.JPG": "fa2cdbe505303ff28d0b56510324c0eb6e0e18af6f9420d8341c8d96a6fd219a",
          "24-08_16_30_IMG_9935.JPG": "4cb618cfc2406b08bf811b2044f30bd7d5f4edf73e2ea6d6c138dfbf95d253da",
          "24-08_16_30_IMG_9940.JPG": "79d771dd2c02f248bcb163f9da9a55c992be966c385f562350311d1f306e7022",
          "24-08_16_30_IMG_9945.JPG": "869de1986f37d2f4a583780122dfc8bad2d154ee8fdff1743789ac503f2f78b3",
          "24-08_16_30_IMG_9950.JPG": "252dc5190bedc0d9bf9d79ec8cd4f5f8946ecb37a8545655c224776d34f136bc",
          "24-08_16_30_IMG_9955.JPG": "67febbfa2028fee63fa37b4923c59452827b403d54c94be65df6d56e8ab8d09e",
          "24-08_16_30_IMG_9960.JPG": "03319f9c5ee0faa60db0ae5a5726b4004da1f8aca8266d88e979827a3bfbcf4c",
          "24-08_16_30_IMG_9965.JPG": "81aaba4c9a317d3a31bb41f95fe5de7edff6a8c8ea6ec4ea947d8a0e4e9d1c09",
          "24-08_16_30_IMG_9970.JPG": "aa425594e4b056ba63242fd68fe15cc0fa9b941eaa334e24c1e77bb9c62eb7f5",
          "24-08_16_30_IMG_9975.JPG": "36d963f2097b2cbaf6a37362ff29be2971698af7d78c6f0038c3cf7847a876b9",
          "24-08_16_30_IMG_9980.JPG": "8ac348346a29778f0b8d71ae5721ac3d8c09b42d27239616d31ab70a721cf6c4",
          "24-08_16_30_IMG_9985.JPG": "1636bc7418f5e8df71b2aac0c75618a3544ae5254823804b9f11b458bf56efa4",
          "24-08_16_30_IMG_9990.JPG": "a44941b07129fe7e4095f70b136f71604d307560e9970755ded26dc6659d3765",
          "24-08_16_30_IMG_9995.JPG": "c19a52ea14336b4f2de4d07e243e59e05fa648b9d2e889c69c2aed15c6b2342b"
        },
        "heldout_camera_names": [
          "01-08_7_30_IMG_6755.JPG",
          "01-08_7_30_IMG_6800.JPG",
          "10-08_19_00_IMG_8330.JPG",
          "10-08_19_00_IMG_8390.JPG",
          "21-11_10_45_IMG_3817.JPG",
          "21-11_10_45_IMG_3937.JPG",
          "24-08_16_30_IMG_0021.JPG",
          "24-08_16_30_IMG_9890.JPG"
        ],
        "heldout_used_for_training_or_selection": false,
        "cameras_json": {
          "path": "/data2/Hairo/ElasticSubmap-GS/data/nerf_osr/stjacob/kai_cameras_normalized.json",
          "sha256": "f2daa136e3d4c208cbca64ba505941c64749f506ae52208ca2de5eb16b40e07d"
        },
        "input_primitives": 1464872,
        "primitives": 735211,
        "output_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjacob/LightGaussian_PruneRecovery/model.ply",
        "output_sha256": "48cac56ac66e66fdd092cbb7289862ceca4b1b6d86edff9180ddd86a9b0e0d59",
        "before_recovery_ply": "/data2/Hairo/ElasticSubmap-GS/outputs/baseline_extension_20261111/stjacob/LightGaussian_PruneRecovery/model_before_recovery.ply",
        "before_recovery_sha256": "858f7f27a1160710573cb5894a2b5224d15ce8257b180aeac86a1323962c37e2",
        "core_method_time_s": 289.24589634581935,
        "optimization_iterations": 5000,
        "optimizer_updates": 5000,
        "stage_timings": {
          "load_and_prepare_s": 19.52356401004363,
          "importance_and_pruning_s": 1.3900778879178688,
          "recovery_s": 287.8558184579015,
          "total_with_io_s": 322.5257390839979
        },
        "recovery_peak_allocated_mib": 1659.2783203125,
        "recovery_configuration": {
          "optimizer": "Official GaussianModel.training_setup (AdamW)",
          "adamw_default_weight_decay": 0.01,
          "exponential_scheduler_gamma": 0.95,
          "scheduler_every_global_steps": 400,
          "virtual_iterations_start": 30001,
          "virtual_iterations_end": 35000,
          "hyperparameters": {
            "percent_dense": 0.01,
            "position_lr_init": 0.00016,
            "position_lr_final": 1.6e-06,
            "position_lr_delay_mult": 0.01,
            "position_lr_max_steps": 35000,
            "feature_lr": 0.0025,
            "opacity_lr": 0.05,
            "scaling_lr": 0.005,
            "rotation_lr": 0.001,
            "lambda_dssim": 0.2
          },
          "spatial_lr_scale": 0.276367524266243,
          "loss": ".8 L1 + .2 (1-SSIM)",
          "seed": 42,
          "densification": false,
          "additional_pruning": false,
          "exposure": "Frozen source per-image exp(log_gain) and bias on rendered prediction; no fitting",
          "camera_sampling": "Uniform random without replacement, refilled each epoch"
        },
        "budget_adaptation": {
          "rule": "Stable ascending official global-significance ranking; keep exact N",
          "v_pow": 0.1,
          "threshold": 41.12778091430664,
          "threshold_ties": 1
        },
        "scope": "Official prune-and-recovery option; no SH distillation or VecTree quantization",
        "dataset_adaptations": [
          "Provided common 15000-step source models replace the official 30000-step input",
          "Official terminal recovery learning-rate clock 30001..35000 is retained",
          "Frozen source exposure sidecars adapt the loss to multi-session training photographs",
          "Background .87/.87/.89 and center near cutoff .01 match the shared evaluation protocol",
          "Exact-count rank mask replaces quantile thresholding only to enforce shared primitive budget"
        ],
        "renderer_backend": {
          "role": "Official LightGaussian importance pruning and recovery rendering",
          "official_repository": "https://github.com/VITA-Group/LightGaussian",
          "official_commit": "6676b983e77baadd909effc56a6aaadafa964dcc",
          "rasterizer_commit": "240618bbc5fb21c270a0c5babb292615011a2f15",
          "module": "diff_gaussian_rasterization",
          "import_root": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source",
          "extension_path": "/data2/Hairo/ElasticSubmap-GS/outputs/renderer_backends/lightgaussian_recovery_nearclip_001/source/diff_gaussian_rasterization/_C.cpython-39-x86_64-linux-gnu.so",
          "extension_sha256": "bf7b7a9bd37282be68ddffeac7f8c5cf4658d207afcb4b5748fc8b52414dda54",
          "original_near_plane": 0.2,
          "near_plane": 0.01,
          "changed_source_files": [
            "cuda_rasterizer/auxiliary.h",
            "cuda_rasterizer/rasterizer_impl.h"
          ],
          "compatibility_patch": "Explicit cstdint include required by CUDA12.4; no math change",
          "integer_header_original_sha256": "4ead5b624a1f36197a6da3cba9e032a651318c96bc8d1f856eb196a3120fa544",
          "integer_header_patched_sha256": "c3b734ce6b07340a56582554304c614b1fa8672f2e5adbb0ede28e136fa83739",
          "original_header_sha256": "f529a2ba6ca075793da65c3fc4deb2b3a4aacc7f1618feac658884dd608ba602",
          "modified_header_sha256": "c140a872697635f31a52c46edef4c7599a035726ebf280237f6618aa0873e9f1",
          "builder_sha256": "58d676d0a9b959cfc233f2fd42c2d06a71d93b91158c4c736a79a637cd2d177e",
          "global_install_modified": false,
          "python": "/home/hairo/miniconda3/envs/elasticsubmap/bin/python",
          "built_at_utc": "2026-11-11T15:18:29.764104+00:00",
          "manifest_sha256": "636b18cd0dfed01ba9ade9c498b4b67f9518c8d28bd13a6e763d1b58f58b3a44"
        },
        "device": "cuda:0",
        "device_name": "NVIDIA GeForce RTX 4090",
        "cuda_visible_devices": "1",
        "process_id": 2783729,
        "gpu_workload_start": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 30 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 15577 MiB, 52 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB"
        },
        "gpu_workload_end": {
          "gpus": "index, uuid, name, memory.total [MiB], memory.used [MiB], utilization.gpu [%]\n0, GPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, NVIDIA GeForce RTX 4090, 24564 MiB, 3181 MiB, 0 %\n1, GPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, NVIDIA GeForce RTX 4090, 24564 MiB, 22060 MiB, 50 %",
          "processes": "gpu_uuid, pid, process_name, used_gpu_memory [MiB]\nGPU-a152aae1-f4c2-a69c-a5c8-1ed1a64496d1, 2789110, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 3142 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2755891, /data1/kzr/conda_envs/bca/bin/python, 15542 MiB\nGPU-75b7a9ad-04a9-1c05-30af-b9b010240a56, 2783729, /home/hairo/miniconda3/envs/elasticsubmap/bin/python, 6478 MiB"
        },
        "started_at_utc": "2026-11-11T15:33:44.010238+00:00",
        "completed_at_utc": "2026-11-11T15:39:08.528139+00:00",
        "metrics": "No held-out metric is calculated here; use the common evaluator",
        "runtime_context": {
          "memory_fraction_limit": 0.27,
          "physical_gpu_index": 1,
          "observed_shared_gpu": true,
          "limit_source": "Explicit --memory-fraction .27 and CUDA_VISIBLE_DEVICES=1 in launch command",
          "timing_scope": "Observed wall time on a shared GPU; not an isolated speed comparison",
          "external_process_snapshots": "gpu_workload_start/processes and gpu_workload_end/processes contain external PIDs and memory; original snapshots retained"
        }
      }
    }
  },
  "progressive_ablation": [
    {
      "id": "Hard_Crop",
      "label": "Spatial hard crop (plane partition)",
      "bi_psnr": 15.809409547130093,
      "morning_ssim": 0.7035910983880361,
      "sunset_ssim": 0.7112625539302826,
      "morning_lpips": 0.3314773341019948,
      "bi_lpips": 0.33540445131560165,
      "peak_mib": 501.0621744791667,
      "latency_ms": 1.7056017049153647,
      "stage_s": 0.0018566720088322955,
      "steps": 0,
      "is_reference": true
    },
    {
      "id": "Simple_Pruning",
      "label": "Fisher pruning only (w/o gauge fusion)",
      "bi_psnr": 15.488460558670264,
      "morning_ssim": 0.6839325850208601,
      "sunset_ssim": 0.685882622996966,
      "morning_lpips": 0.34834395721554756,
      "bi_lpips": 0.3528356421738863,
      "peak_mib": 500.8634440104167,
      "latency_ms": 1.6641548919677733,
      "stage_s": 0.9660943196661149,
      "steps": 0,
      "is_reference": false
    },
    {
      "id": "Ours_Step0",
      "label": "+ Gauge-aligned SLERP fusion (Stage 2, 0 steps)",
      "bi_psnr": 15.704963201294703,
      "morning_ssim": 0.6846417039632797,
      "sunset_ssim": 0.6923511425654093,
      "morning_lpips": 0.3483504268030326,
      "bi_lpips": 0.3512508279333512,
      "peak_mib": 499.7581380208333,
      "latency_ms": 1.6514004516601561,
      "stage_s": 1.075131182627442,
      "steps": 0,
      "is_reference": false
    },
    {
      "id": "Ours_Balanced_500",
      "label": "+ Unregularized balanced refinement (500 steps)",
      "bi_psnr": 16.308011758264765,
      "morning_ssim": 0.7128190050522486,
      "sunset_ssim": 0.7290457089742025,
      "morning_lpips": 0.3247416267792384,
      "bi_lpips": 0.32540942045549553,
      "peak_mib": 501.9689127604167,
      "latency_ms": 1.6827368672688803,
      "stage_s": 11.72582635121482,
      "steps": 500,
      "is_reference": false
    },
    {
      "id": "Ours_Full_v9",
      "label": "Full ElasticSubmap-GS (Coverage + sky-reg. refinement)",
      "bi_psnr": 16.545527196616657,
      "morning_ssim": 0.7282142887512842,
      "sunset_ssim": 0.7541621724764506,
      "morning_lpips": 0.29789106485744316,
      "bi_lpips": 0.2875447363282243,
      "peak_mib": 531.7581380208334,
      "latency_ms": 1.9550246175130208,
      "stage_s": 150.67863712001903,
      "steps": 5000,
      "is_reference": false,
      "is_ours": true
    }
  ]
};
