(function () {
  'use strict';
  if (window.__prismfxCameraStudioInstalled) return;
  window.__prismfxCameraStudioInstalled = true;

  var effectDefinitions = {
    'Fisheye': { controls: [
      {key:'curvature',label:'Lens curvature',min:0.2,max:2.4,step:0.05,value:1.05,variant:0.035},
      {key:'centerX',label:'Lens center X',min:-0.8,max:0.8,step:0.05,value:0,variant:0},
      {key:'centerY',label:'Lens center Y',min:-0.8,max:0.8,step:0.05,value:0,variant:0}
    ]},
    'Barrel Lens': { controls: [
      {key:'barrel',label:'Barrel strength',min:0.1,max:2.2,step:0.05,value:0.9,variant:0.04},
      {key:'squeeze',label:'Anamorphic squeeze',min:0.5,max:1.8,step:0.05,value:1,variant:0},
      {key:'radius',label:'Lens radius',min:0.5,max:1.8,step:0.05,value:1.1,variant:0}
    ]},
    'Pincushion': { controls: [
      {key:'pinch',label:'Pincushion amount',min:0.1,max:2.2,step:0.05,value:1.1,variant:0.04},
      {key:'axis',label:'Horizontal bias',min:0.4,max:1.8,step:0.05,value:1,variant:0},
      {key:'edge',label:'Edge falloff',min:0.3,max:2.5,step:0.05,value:1.2,variant:0}
    ]},
    'Swirl': { controls: [
      {key:'twist',label:'Twist turns',min:0,max:14,step:0.1,value:5.5,variant:0.22},
      {key:'radius',label:'Swirl radius',min:0.2,max:1.8,step:0.05,value:1.25,variant:0},
      {key:'direction',label:'Twist direction',min:-1,max:1,step:0.1,value:1,variant:0}
    ]},
    'Vortex': { controls: [
      {key:'twist',label:'Vortex torque',min:0,max:15,step:0.1,value:6.5,variant:0.2},
      {key:'reach',label:'Vortex reach',min:0.2,max:2,step:0.05,value:1.15,variant:0},
      {key:'core',label:'Core softness',min:0.05,max:1,step:0.05,value:0.25,variant:0}
    ]},
    'Pinch': { controls: [
      {key:'amount',label:'Pinch amount',min:0.1,max:2.4,step:0.05,value:1.2,variant:0.04},
      {key:'radius',label:'Pinch radius',min:0.15,max:1.7,step:0.05,value:0.85,variant:0},
      {key:'falloff',label:'Falloff softness',min:0.2,max:3,step:0.05,value:1.2,variant:0}
    ]},
    'Bulge': { controls: [
      {key:'amount',label:'Bulge size',min:0.1,max:2.4,step:0.05,value:1.15,variant:0.04},
      {key:'radius',label:'Bulge radius',min:0.15,max:1.8,step:0.05,value:0.95,variant:0},
      {key:'shape',label:'Bulge profile',min:0.4,max:3,step:0.05,value:1.5,variant:0}
    ]},
    'Ripple': { controls: [
      {key:'waves',label:'Wave count',min:1,max:28,step:1,value:9,variant:0.5},
      {key:'amplitude',label:'Ripple height',min:0,max:0.32,step:0.005,value:0.09,variant:0.002},
      {key:'phase',label:'Ripple phase',min:0,max:6.28,step:0.05,value:0.8,variant:0.08}
    ]},
    'Horizontal Wave': { controls: [
      {key:'frequency',label:'Wave frequency',min:1,max:34,step:1,value:12,variant:0.5},
      {key:'amplitude',label:'Wave amplitude',min:0,max:0.65,step:0.01,value:0.18,variant:0.006},
      {key:'phase',label:'Wave offset',min:0,max:6.28,step:0.05,value:0,variant:0.12}
    ]},
    'Vertical Wave': { controls: [
      {key:'frequency',label:'Wave frequency',min:1,max:34,step:1,value:11,variant:0.5},
      {key:'amplitude',label:'Wave amplitude',min:0,max:0.65,step:0.01,value:0.18,variant:0.006},
      {key:'phase',label:'Wave offset',min:0,max:6.28,step:0.05,value:1.2,variant:0.12}
    ]},
    'Kaleidoscope': { controls: [
      {key:'segments',label:'Mirror segments',min:2,max:20,step:1,value:8,variant:0.4},
      {key:'rotation',label:'Segment rotation',min:-180,max:180,step:1,value:12,variant:4},
      {key:'zoom',label:'Pattern zoom',min:0.5,max:2.5,step:0.05,value:1,variant:0}
    ]},
    'Mirror Tunnel': { controls: [
      {key:'rings',label:'Tunnel rings',min:2,max:24,step:1,value:8,variant:0.5},
      {key:'depth',label:'Tunnel depth',min:0.2,max:2.5,step:0.05,value:1.1,variant:0},
      {key:'phase',label:'Ring offset',min:0,max:6.28,step:0.05,value:0.4,variant:0.15}
    ]},
    'Spiral': { controls: [
      {key:'twist',label:'Spiral turns',min:0,max:18,step:0.1,value:7,variant:0.25},
      {key:'power',label:'Spiral falloff',min:0.3,max:3,step:0.05,value:1.35,variant:0},
      {key:'centerX',label:'Center X',min:-0.8,max:0.8,step:0.05,value:0,variant:0}
    ]},
    'Horizontal Stretch': { controls: [
      {key:'stretch',label:'Horizontal stretch',min:0.3,max:3,step:0.05,value:1.6,variant:0.04},
      {key:'squeeze',label:'Vertical compression',min:0.3,max:2,step:0.05,value:0.8,variant:0},
      {key:'shear',label:'Diagonal shear',min:-1,max:1,step:0.05,value:0,variant:0}
    ]},
    'Vertical Squeeze': { controls: [
      {key:'squeeze',label:'Vertical squeeze',min:0.3,max:3,step:0.05,value:1.65,variant:0.04},
      {key:'width',label:'Width compensation',min:0.3,max:2,step:0.05,value:0.85,variant:0},
      {key:'shear',label:'Side lean',min:-1,max:1,step:0.05,value:0,variant:0}
    ]},
    'Convex Lens': { controls: [
      {key:'curvature',label:'Convex curvature',min:0.1,max:3,step:0.05,value:1.4,variant:0.05},
      {key:'focal',label:'Focal distance',min:0.3,max:2.5,step:0.05,value:1,variant:0},
      {key:'centerY',label:'Lens center Y',min:-0.8,max:0.8,step:0.05,value:0,variant:0}
    ]},
    'Concave Lens': { controls: [
      {key:'curvature',label:'Concave curvature',min:0.1,max:3,step:0.05,value:1.25,variant:0.05},
      {key:'spread',label:'Spread radius',min:0.3,max:2.5,step:0.05,value:1,variant:0},
      {key:'centerX',label:'Lens center X',min:-0.8,max:0.8,step:0.05,value:0,variant:0}
    ]},
    'Wobble': { controls: [
      {key:'xAmplitude',label:'Horizontal wobble',min:0,max:0.55,step:0.01,value:0.2,variant:0.005},
      {key:'yAmplitude',label:'Vertical wobble',min:0,max:0.55,step:0.01,value:0.16,variant:0.005},
      {key:'frequency',label:'Wobble frequency',min:1,max:35,step:1,value:13,variant:0.5}
    ]},
    'Zigzag Warp': { controls: [
      {key:'teeth',label:'Zigzag teeth',min:2,max:32,step:1,value:12,variant:0.5},
      {key:'amplitude',label:'Zigzag height',min:0,max:0.6,step:0.01,value:0.22,variant:0.006},
      {key:'angle',label:'Zigzag angle',min:-180,max:180,step:1,value:0,variant:3}
    ]},
    'Starburst': { controls: [
      {key:'rays',label:'Starburst rays',min:3,max:32,step:1,value:10,variant:0.5},
      {key:'pointiness',label:'Point sharpness',min:0.1,max:1,step:0.05,value:0.65,variant:0},
      {key:'rotation',label:'Ray rotation',min:-180,max:180,step:1,value:0,variant:5}
    ]},
    'Double Swirl': { controls: [
      {key:'twist',label:'Dual swirl torque',min:0,max:14,step:0.1,value:5.5,variant:0.2},
      {key:'separation',label:'Center separation',min:0.05,max:1.4,step:0.05,value:0.55,variant:0},
      {key:'balance',label:'Left / right balance',min:0,max:1,step:0.05,value:0.5,variant:0}
    ]},
    'Tunnel Zoom': { controls: [
      {key:'depth',label:'Zoom depth',min:-1.5,max:2.5,step:0.05,value:1.1,variant:0.06},
      {key:'zoom',label:'Zoom amount',min:0.3,max:2.5,step:0.05,value:1.2,variant:0},
      {key:'centerY',label:'Tunnel center Y',min:-0.8,max:0.8,step:0.05,value:0,variant:0}
    ]},
    'Diagonal Bend': { controls: [
      {key:'bend',label:'Bend amount',min:0,max:0.6,step:0.01,value:0.2,variant:0.006},
      {key:'angle',label:'Bend direction',min:-180,max:180,step:1,value:45,variant:3},
      {key:'frequency',label:'Bend frequency',min:1,max:30,step:1,value:9,variant:0.5}
    ]},
    'Radial Ripples': { controls: [
      {key:'rings',label:'Ripple rings',min:1,max:30,step:1,value:11,variant:0.5},
      {key:'amplitude',label:'Ripple depth',min:0,max:0.24,step:0.005,value:0.065,variant:0.002},
      {key:'decay',label:'Outer fade',min:0.1,max:3,step:0.05,value:1.1,variant:0}
    ]},
    'Pixelate': { controls: [
      {key:'block',label:'Pixel block size',min:2,max:48,step:1,value:10,variant:1},
      {key:'rotation',label:'Pixel grid angle',min:-45,max:45,step:1,value:0,variant:2},
      {key:'jitter',label:'Grid offset',min:0,max:1,step:0.05,value:0,variant:0}
    ]}
  };
  var families = Object.keys(effectDefinitions);
  var presets = [];
  families.forEach(function (family, familyIndex) {
    var definition = effectDefinitions[family];
    for (var level = 1; level <= 10; level++) {
      var settings = {};
      definition.controls.forEach(function (control) {
        var value = control.value + (level - 5.5) * (control.variant || 0);
        settings[control.key] = Math.round(value / control.step) * control.step;
        settings[control.key] = Math.max(control.min, Math.min(control.max, settings[control.key]));
      });
      presets.push({
        name: family + ' ' + String(level).padStart(2, '0'),
        family: family,
        familyIndex: familyIndex,
        level: level,
        settings: settings
      });
    }
  });

  var activeMode = 'photo';  var activeMode = 'photo';
  var selectedPreset = presets[4];
  var distortionStrength = 100;
  var effectMix = 100;
  var edgeMode = 'clamp';
  var currentSettings = Object.assign({}, presets[4].settings);
  var mediaStream = null;
  var cameraStarting = false;
  var cameraRequest = 0;
  var videoElement = null;
  var previewCanvas = null;
  var sourceCanvas = null;
  var sourceContext = null;
  var previewContext = null;
  var sourceFrame = null;
  var outputFrame = null;
  var pixelMap = null;
  var frameWidth = 0;
  var frameHeight = 0;
  var rafId = 0;
  var recorder = null;
  var recorderChunks = [];
  var recordStream = null;
  var recordStartedAt = 0;
  var recordTimer = 0;

  var style = document.createElement('style');
  style.id = 'prismfx-camera-style';
  style.textContent = [
    '#prismfx-camera-launcher{position:fixed!important;right:22px!important;bottom:22px!important;z-index:2147483000!important;border:1px solid #8e83ff!important;border-radius:16px!important;padding:13px 18px!important;background:linear-gradient(135deg,#7668ee,#25bcae)!important;color:#071018!important;font:800 14px/1.1 Inter,system-ui,sans-serif!important;box-shadow:0 12px 35px #0008!important;cursor:pointer!important}',
    '#prismfx-camera-shell{position:fixed!important;inset:0!important;z-index:2147483001!important;display:none!important;background:radial-gradient(ellipse at 12% 10%,#2b2853 0,transparent 34%),radial-gradient(ellipse at 90% 85%,#123a3c 0,transparent 35%),#090b12!important;color:#f6f5ff!important;font:14px/1.45 Inter,system-ui,sans-serif!important;overflow:auto!important}',
    '#prismfx-camera-shell.pf-open{display:flex!important;flex-direction:column!important}',
    '#prismfx-camera-shell *{box-sizing:border-box!important}',
    '#prismfx-camera-shell button,#prismfx-camera-shell input,#prismfx-camera-shell select{font:inherit!important}',
    '#prismfx-camera-shell button{cursor:pointer!important}',
    '#prismfx-camera-shell .pf-top{display:flex;align-items:center;gap:16px;padding:15px 22px;border-bottom:1px solid #ffffff20;background:#0d101bdc;position:sticky;top:0;z-index:4;backdrop-filter:blur(16px)}',
    '#prismfx-camera-shell .pf-brand{display:flex;align-items:center;gap:11px;font-weight:900;letter-spacing:.02em;font-size:16px;white-space:nowrap}',
    '#prismfx-camera-shell .pf-mark{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(145deg,#9183ff,#39d7c4);color:#091018;font-size:21px;font-weight:1000}',
    '#prismfx-camera-shell .pf-modebar{display:flex;gap:7px;margin:auto}',
    '#prismfx-camera-shell .pf-mode{border:1px solid #ffffff24;background:#171b2b;color:#c6c8dc;border-radius:11px;padding:9px 16px;font-weight:800}',
    '#prismfx-camera-shell .pf-mode.pf-active{border-color:#8f83ff;background:#39325f;color:#fff;box-shadow:inset 0 0 0 1px #8f83ff44}',
    '#prismfx-camera-shell .pf-close{border:1px solid #ffffff24;background:#1b2030;color:#fff;border-radius:11px;padding:9px 13px;margin-left:auto;font-weight:800}',
    '#prismfx-camera-shell .pf-main{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:18px;padding:18px;max-width:1600px;width:100%;margin:0 auto;min-height:0;flex:1}',
    '#prismfx-camera-shell .pf-stage-card,#prismfx-camera-shell .pf-effects-card{border:1px solid #ffffff1d;border-radius:20px;background:#131827e8;box-shadow:0 18px 60px #0005;min-width:0}',
    '#prismfx-camera-shell .pf-stage-card{padding:16px;display:flex;flex-direction:column;gap:13px}',
    '#prismfx-camera-shell .pf-stage-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
    '#prismfx-camera-shell .pf-heading{font-size:18px;font-weight:900}',
    '#prismfx-camera-shell .pf-sub{font-size:12px;color:#9fa5bf}',
    '#prismfx-camera-shell .pf-status{margin-left:auto;border:1px solid #ffffff1b;border-radius:999px;padding:6px 10px;color:#b8c0d9;font-size:12px;background:#0e1320;max-width:52%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#prismfx-camera-shell .pf-preview-wrap{position:relative;min-height:260px;flex:1;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at center,#1c2435,#05070c);border:1px solid #ffffff1b;border-radius:16px}',
    '#prismfx-camera-preview{display:block;width:100%;height:100%;max-height:66vh;object-fit:contain;aspect-ratio:4/3}',
    '#prismfx-camera-placeholder{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:24px;color:#aeb5cd;pointer-events:none}',
    '#prismfx-camera-placeholder strong{font-size:20px;color:#f4f3ff;margin-bottom:6px}',
    '#prismfx-camera-shell .pf-control-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}',
    '#prismfx-camera-shell .pf-button{border:1px solid #ffffff25;background:#20263a;color:#f8f7ff;border-radius:12px;padding:11px 15px;font-weight:850}',
    '#prismfx-camera-shell .pf-button.pf-primary{background:linear-gradient(135deg,#8274ff,#31c7b6);border-color:transparent;color:#071018}',
    '#prismfx-camera-shell .pf-button.pf-danger{background:#552b3b;border-color:#a34b6a;color:#ffeaf0}',
    '#prismfx-camera-shell .pf-button:disabled{opacity:.45;cursor:not-allowed!important}',
    '#prismfx-camera-shell .pf-camera-select{min-width:150px;max-width:260px;flex:1;border:1px solid #ffffff25;background:#0e1320;color:#fff;border-radius:11px;padding:10px}',
    '#prismfx-camera-shell .pf-effects-card{display:flex;flex-direction:column;overflow:hidden;max-height:calc(100vh - 110px)}',
    '#prismfx-camera-shell .pf-effects-head{padding:16px;border-bottom:1px solid #ffffff18}',
    '#prismfx-camera-shell .pf-count{display:inline-block;margin-top:7px;color:#59dbc8;font-size:12px;font-weight:800}',
    '#prismfx-camera-shell .pf-search{width:100%;margin-top:12px;border:1px solid #ffffff20;background:#0d1220;color:#fff;padding:11px 12px;border-radius:11px;outline:none}',
    '#prismfx-camera-shell .pf-search:focus{border-color:#8e83ff}',
    '#prismfx-camera-shell .pf-effects-list{padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:7px;overflow:auto;overscroll-behavior:contain}',
    '#prismfx-camera-shell .pf-effect{min-width:0;text-align:left;border:1px solid #ffffff14;background:#171d2c;color:#e8e8f5;border-radius:10px;padding:9px 10px;line-height:1.2}',
    '#prismfx-camera-shell .pf-effect small{display:block;color:#8f98b5;font-size:10px;margin-top:5px}',
    '#prismfx-camera-shell .pf-effect.pf-selected{border-color:#8e83ff;background:#302b50;box-shadow:inset 0 0 0 1px #8e83ff55}',
    '#prismfx-camera-shell .pf-intensity{display:flex;align-items:center;gap:12px;padding:12px 16px;border-top:1px solid #ffffff18;color:#c7c9dc;font-size:12px}',
    '#prismfx-camera-shell .pf-intensity input{width:100%;accent-color:#8e83ff}',
    '#prismfx-camera-shell .pf-foot{padding:0 20px 14px;color:#7f88a5;font-size:11px;text-align:center}',
    '#prismfx-camera-shell .pf-settings{padding:13px 15px 16px;border-top:1px solid #ffffff18;display:flex;flex-direction:column;gap:11px}',
    '#prismfx-camera-shell .pf-settings-title{font-size:13px;font-weight:900;color:#f5f3ff;display:flex;align-items:center;justify-content:space-between}',
    '#prismfx-camera-shell .pf-setting{display:grid;grid-template-columns:1fr auto;gap:5px 10px;align-items:center}',
    '#prismfx-camera-shell .pf-setting label{font-size:11px;color:#bbc2d8}',
    '#prismfx-camera-shell .pf-setting output{font-size:11px;font-weight:800;color:#75e2d1;font-variant-numeric:tabular-nums}',
    '#prismfx-camera-shell .pf-setting input{grid-column:1/3;width:100%;accent-color:#8e83ff;margin:0}',
    '#prismfx-camera-shell .pf-global-settings{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-top:5px;border-top:1px solid #ffffff14}',
    '#prismfx-camera-shell .pf-global-settings select{width:100%;border:1px solid #ffffff22;border-radius:9px;padding:7px;background:#0d1220;color:#e9e9f7;font-size:11px}',
    '#prismfx-camera-shell .pf-global-label{font-size:10px;color:#929bb5;margin-bottom:4px;display:block}',
    '#prismfx-camera-shell .pf-intensity{padding:3px 0;border:0;display:grid;grid-template-columns:1fr auto;gap:5px 10px}',
    '#prismfx-camera-shell .pf-intensity input{grid-column:1/3}',
    '#prismfx-camera-shell .pf-effects-card{overflow:auto}',
    '#prismfx-camera-shell .pf-effects-list{max-height:27vh;flex:none}'
    '#prismfx-camera-shell .pf-note{font-size:12px;color:#a8b0c9}',
    '#prismfx-camera-shell .pf-recording{color:#ff9dad;font-weight:900}',
    '@media(max-width:900px){#prismfx-camera-shell .pf-main{grid-template-columns:1fr}#prismfx-camera-shell .pf-effects-card{max-height:42vh}#prismfx-camera-preview{max-height:48vh}}',
    '@media(max-width:560px){#prismfx-camera-shell .pf-top{padding:11px;gap:8px;flex-wrap:wrap}#prismfx-camera-shell .pf-brand{font-size:14px}#prismfx-camera-shell .pf-modebar{order:3;width:100%;justify-content:center}#prismfx-camera-shell .pf-main{padding:10px;gap:10px}#prismfx-camera-shell .pf-stage-card{padding:10px}#prismfx-camera-shell .pf-preview-wrap{min-height:220px}#prismfx-camera-shell .pf-status{max-width:100%;margin-left:0}#prismfx-camera-launcher{right:12px!important;bottom:12px!important}}'
  ].join('');
  document.head.appendChild(style);

  var launcher = document.createElement('button');
  launcher.id = 'prismfx-camera-launcher';
  launcher.type = 'button';
  launcher.textContent = '✦ Camera FX';
  launcher.setAttribute('aria-label', 'Open PrismFX Camera Studio');
  document.body.appendChild(launcher);

  var shell = document.createElement('div');
  shell.id = 'prismfx-camera-shell';
  shell.innerHTML =
    '<header class="pf-top">' +
      '<div class="pf-brand"><span class="pf-mark">P</span><span>PRISMFX <span style="color:#8f83ff">CAMERA LAB</span></span></div>' +
      '<div class="pf-modebar"><button type="button" class="pf-mode pf-active" data-mode="photo">▣ Photo</button><button type="button" class="pf-mode" data-mode="video">● Video</button></div>' +
      '<button type="button" class="pf-close" data-action="close" aria-label="Close camera studio">✕ Close</button>' +
    '</header>' +
    '<main class="pf-main">' +
      '<section class="pf-stage-card">' +
        '<div class="pf-stage-head"><div><div class="pf-heading" id="pf-mode-title">Photo Camera</div><div class="pf-sub">Live webcam effects · no importing</div></div><div class="pf-status" id="pf-status">Camera is not active</div></div>' +
        '<div class="pf-preview-wrap"><canvas id="prismfx-camera-preview" width="640" height="480"></canvas><div id="prismfx-camera-placeholder"><strong>Camera preview</strong><span>Activate your camera to start using lens effects.</span></div></div>' +
        '<div class="pf-control-row"><button type="button" class="pf-button pf-primary" data-action="camera">Activate Camera</button><select id="pf-camera-select" class="pf-camera-select" aria-label="Choose camera"><option value="">Default camera</option></select><button type="button" class="pf-button pf-primary" data-action="photo">Take Photo</button><button type="button" class="pf-button pf-primary" data-action="record" style="display:none">Start Recording</button><button type="button" class="pf-button pf-danger" data-action="stop" style="display:none">Stop & Save</button></div>' +
        '<div class="pf-note" id="pf-result">Photo saves as PNG. Video saves as WebM. Effects distort the image geometry without changing its colours.</div>' +
      '</section>' +
      '<aside class="pf-effects-card">' +
        '<div class="pf-effects-head"><div class="pf-heading">Lens & Distortion Effects</div><div class="pf-sub">Choose a look for your live camera preview.</div><div class="pf-count">250 GEOMETRIC PRESETS · 25 EFFECTS × 10 LEVELS</div><input id="pf-search" class="pf-search" type="search" placeholder="Search fisheye, swirl, ripple…" autocomplete="off"></div>' +
        '<div class="pf-effects-list" id="pf-effects-list"></div>' +
        '<section class="pf-settings"><div class="pf-settings-title"><span id="pf-current-effect">Effect controls</span><span style="color:#65d9c8;font-size:10px">LIVE TUNING</span></div><div id="pf-effect-settings"></div>' +
        '<div class="pf-global-settings"><div><span class="pf-global-label">Edge handling</span><select id="pf-edge-mode"><option value="clamp">Clamp edges</option><option value="mirror">Mirror edges</option><option value="wrap">Wrap edges</option></select></div><div><span class="pf-global-label">Preview orientation</span><select id="pf-orientation"><option value="mirror">Mirror selfie</option><option value="normal">Normal</option></select></div></div>' +
        '<div class="pf-intensity"><label for="pf-distortion">Distortion strength</label><output id="pf-distortion-value">100%</output><input id="pf-distortion" type="range" min="0" max="300" value="100"></div>' +
        '<div class="pf-intensity"><label for="pf-mix">Effect mix</label><output id="pf-mix-value">100%</output><input id="pf-mix" type="range" min="0" max="100" value="100"></div></section>' +
      '</aside>' +
    '</main>' +
    '<footer class="pf-foot">Camera permission is handled by your browser. PrismFX processes the live camera locally on this device.</footer>' +
    '<video id="pf-camera-source" autoplay muted playsinline style="display:none"></video>';
  document.body.appendChild(shell);

  videoElement = shell.querySelector('#pf-camera-source');
  previewCanvas = shell.querySelector('#prismfx-camera-preview');
  sourceCanvas = document.createElement('canvas');
  sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
  previewContext = previewCanvas.getContext('2d', { willReadFrequently: true });

  var placeholder = shell.querySelector('#prismfx-camera-placeholder');
  var status = shell.querySelector('#pf-status');
  var result = shell.querySelector('#pf-result');
  var cameraSelect = shell.querySelector('#pf-camera-select');
  var photoButton = shell.querySelector('[data-action="photo"]');
  var recordButton = shell.querySelector('[data-action="record"]');
  var stopButton = shell.querySelector('[data-action="stop"]');
  var cameraButton = shell.querySelector('[data-action="camera"]');
  var list = shell.querySelector('#pf-effects-list');
  var search = shell.querySelector('#pf-search');
  var settingsHost = shell.querySelector('#pf-effect-settings');
  var currentEffectLabel = shell.querySelector('#pf-current-effect');
  var distortionInput = shell.querySelector('#pf-distortion');
  var distortionLabel = shell.querySelector('#pf-distortion-value');
  var mixInput = shell.querySelector('#pf-mix');
  var mixLabel = shell.querySelector('#pf-mix-value');
  var edgeSelect = shell.querySelector('#pf-edge-mode');
  var orientationSelect = shell.querySelector('#pf-orientation');
  var mirrorOrientation = true;

  function setStatus(message, recording) {
    status.textContent = message;
    status.classList.toggle('pf-recording', !!recording);
  }

  function renderPresets(query) {
    var q = (query || '').trim().toLowerCase();
    var frag = document.createDocumentFragment();
    var visible = 0;
    presets.forEach(function (preset, index) {
      if (q && preset.name.toLowerCase().indexOf(q) === -1 && preset.family.toLowerCase().indexOf(q) === -1) return;
      visible++;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pf-effect' + (selectedPreset === preset ? ' pf-selected' : '');
      button.dataset.index = String(index);
      var title = document.createElement('span');
      title.textContent = preset.name;
      var detail = document.createElement('small');
      detail.textContent = 'Variant ' + preset.level + ' · ' + effectDefinitions[preset.family].controls.length + ' custom controls';
      button.appendChild(title);
      button.appendChild(detail);
      frag.appendChild(button);
    });
    list.replaceChildren(frag);
    if (!visible) {
      var empty = document.createElement('div');
      empty.className = 'pf-note';
      empty.style.padding = '12px';
      empty.textContent = 'No matching effects. Try another search.';
      list.appendChild(empty);
    }
  }

  function setPreset(preset) {
    selectedPreset = preset;
    currentSettings = Object.assign({}, preset.settings);
    renderPresets(search.value);
    renderEffectSettings();
    buildPixelMap();
    result.textContent = preset.name + ' selected. Tune its own controls below the preset list, then adjust distortion strength and effect mix.';
  }

  function renderEffectSettings() {
    var definition = effectDefinitions[selectedPreset.family];
    currentEffectLabel.textContent = selectedPreset.family + ' · ' + selectedPreset.level + ' / 10';
    var fragment = document.createDocumentFragment();
    definition.controls.forEach(function (control) {
      var wrap = document.createElement('div');
      wrap.className = 'pf-setting';
      var label = document.createElement('label');
      label.textContent = control.label;
      var output = document.createElement('output');
      output.id = 'pf-value-' + control.key;
      output.textContent = String(currentSettings[control.key]);
      var input = document.createElement('input');
      input.type = 'range';
      input.min = String(control.min);
      input.max = String(control.max);
      input.step = String(control.step);
      input.value = String(currentSettings[control.key]);
      input.dataset.setting = control.key;
      input.setAttribute('aria-label', control.label);
      wrap.appendChild(label);
      wrap.appendChild(output);
      wrap.appendChild(input);
      fragment.appendChild(wrap);
    });
    settingsHost.replaceChildren(fragment);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function buildPixelMap() {
    if (!frameWidth || !frameHeight || !selectedPreset) return;
    var w = frameWidth;
    var h = frameHeight;
    var map = new Int32Array(w * h);
    var strength = distortionStrength / 100;
    var k = strength * (0.45 + selectedPreset.level * 0.055);
    var mix = effectMix / 100;
    var family = selectedPreset.family;
    var p = currentSettings;
    var pi2 = Math.PI * 2;
    var cx = p.centerX || 0;
    var cy = p.centerY || 0;
    var edge = edgeMode;

    function edgeCoordinate(value) {
      var t = (value + 1) * 0.5;
      if (edge === 'wrap') t = ((t % 1) + 1) % 1;
      else if (edge === 'mirror') {
        t = ((t % 2) + 2) % 2;
        if (t > 1) t = 2 - t;
      } else t = clamp(t, 0, 1);
      return t * 2 - 1;
    }

    for (var y = 0; y < h; y++) {
      var ny = (y / Math.max(1, h - 1)) * 2 - 1;
      for (var x = 0; x < w; x++) {
        var nx = (x / Math.max(1, w - 1)) * 2 - 1;
        var dx = nx - cx;
        var dy = ny - cy;
        var radius = Math.sqrt(dx * dx + dy * dy);
        var angle = Math.atan2(dy, dx);
        var sx = nx;
        var sy = ny;
        var radial;
        var factor;
        var freq;
        var amount;

        switch (family) {
          case 'Fisheye': {
            var fishR = radius / Math.max(0.25, p.curvature);
            factor = 1 + k * p.curvature * fishR * fishR;
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Barrel Lens': {
            var barrelR = radius / Math.max(0.25, p.radius);
            factor = 1 - k * p.barrel * barrelR * barrelR;
            sx = cx + dx * factor * p.squeeze;
            sy = cy + dy * factor;
            break;
          }
          case 'Pincushion': {
            var pinR = Math.sqrt(dx * dx * p.axis * p.axis + dy * dy) / Math.max(0.25, p.edge);
            factor = 1 + k * p.pinch * pinR * pinR;
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Swirl': {
            var swirlFall = Math.max(0, 1 - radius / Math.max(0.12, p.radius));
            var swirlAngle = angle + p.direction * k * p.twist * swirlFall * swirlFall;
            sx = cx + Math.cos(swirlAngle) * radius;
            sy = cy + Math.sin(swirlAngle) * radius;
            break;
          }
          case 'Vortex': {
            var vortexReach = Math.max(0.1, p.reach);
            var vortexAngle = angle + k * p.twist / (radius + p.core) * Math.exp(-radius / vortexReach);
            sx = cx + Math.cos(vortexAngle) * radius;
            sy = cy + Math.sin(vortexAngle) * radius;
            break;
          }
          case 'Pinch': {
            var pinchRadius = Math.max(0.1, p.radius);
            var pinchFall = Math.exp(-Math.pow(radius / pinchRadius, p.falloff));
            radial = radius + k * p.amount * pinchFall * radius;
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Bulge': {
            var bulgeFall = Math.pow(Math.max(0, 1 - radius / Math.max(0.1, p.radius)), p.shape);
            radial = radius - k * p.amount * bulgeFall * radius;
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Ripple': {
            var rippleRadius = radius + Math.sin(radius * p.waves * pi2 + p.phase) * p.amplitude * k;
            factor = rippleRadius / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Horizontal Wave':
            sx += Math.sin(ny * p.frequency * 2.2 + p.phase) * p.amplitude * k;
            sy += Math.sin(ny * p.frequency * 0.37 + p.phase) * p.amplitude * k * 0.18;
            break;
          case 'Vertical Wave':
            sy += Math.sin(nx * p.frequency * 2.2 + p.phase) * p.amplitude * k;
            sx += Math.sin(nx * p.frequency * 0.37 + p.phase + 1.1) * p.amplitude * k * 0.18;
            break;
          case 'Kaleidoscope': {
            var sectors = Math.max(2, Math.round(p.segments));
            var sector = pi2 / sectors;
            var rotatedAngle = angle + p.rotation * Math.PI / 180;
            var folded = Math.abs((((rotatedAngle + sector / 2) % sector) + sector) % sector - sector / 2);
            var kaleidoRadius = radius / Math.max(0.1, p.zoom);
            sx = cx + Math.cos(folded) * kaleidoRadius;
            sy = cy + Math.sin(folded) * kaleidoRadius;
            break;
          }
          case 'Mirror Tunnel': {
            var tunnelWave = Math.cos(radius * p.rings * Math.PI * p.depth + p.phase);
            radial = radius * (0.4 + 0.6 * Math.abs(tunnelWave));
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Spiral': {
            var spiralAngle = angle + k * p.twist * Math.pow(radius, p.power);
            sx = p.centerX + Math.cos(spiralAngle) * radius;
            sy = cy + Math.sin(spiralAngle) * radius;
            break;
          }
          case 'Horizontal Stretch':
            sx = cx + dx * (1 + k * (p.stretch - 1)) + dy * p.shear * k * 0.35;
            sy = cy + dy * (1 - k * (1 - p.squeeze) * 0.45);
            break;
          case 'Vertical Squeeze':
            sy = cy + dy * (1 + k * (p.squeeze - 1));
            sx = cx + dx * (1 - k * (1 - p.width) * 0.42) + dy * p.shear * k * 0.28;
            break;
          case 'Convex Lens': {
            var convexR = radius / Math.max(0.2, p.focal);
            radial = radius / (1 + k * p.curvature * convexR * convexR);
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = p.centerY + dy * factor;
            break;
          }
          case 'Concave Lens': {
            var concaveR = radius / Math.max(0.2, p.spread);
            radial = radius * (1 + k * p.curvature * concaveR * concaveR * 0.72);
            factor = radial / (radius || 1);
            sx = p.centerX + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Wobble':
            freq = p.frequency * pi2;
            sx += Math.sin(ny * freq + Math.cos(nx * 4)) * p.xAmplitude * k;
            sy += Math.cos(nx * freq + Math.sin(ny * 3)) * p.yAmplitude * k;
            break;
          case 'Zigzag Warp': {
            var zigAngle = p.angle * Math.PI / 180;
            var zx = nx * Math.cos(zigAngle) + ny * Math.sin(zigAngle);
            var zy = -nx * Math.sin(zigAngle) + ny * Math.cos(zigAngle);
            var triangle = 2 / Math.PI * Math.asin(Math.sin(zy * p.teeth * pi2));
            var shift = triangle * p.amplitude * k;
            sx += shift * Math.cos(zigAngle);
            sy += shift * Math.sin(zigAngle);
            break;
          }
          case 'Starburst': {
            var rayAngle = angle - p.rotation * Math.PI / 180;
            var rayShape = Math.pow((Math.cos(rayAngle * Math.round(p.rays)) + 1) * 0.5, 0.5 + p.pointiness * 4);
            radial = radius * (1 + k * rayShape * 0.9);
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Double Swirl': {
            var sep = p.separation;
            var leftR = Math.sqrt((nx + sep) * (nx + sep) + ny * ny);
            var rightR = Math.sqrt((nx - sep) * (nx - sep) + ny * ny);
            var leftA = Math.atan2(ny, nx + sep) + k * p.twist * (1 - p.balance) * Math.exp(-leftR * 2.2);
            var rightA = Math.atan2(ny, nx - sep) - k * p.twist * p.balance * Math.exp(-rightR * 2.2);
            var lx = -sep + Math.cos(leftA) * leftR;
            var ly = Math.sin(leftA) * leftR;
            var rx = sep + Math.cos(rightA) * rightR;
            var ry = Math.sin(rightA) * rightR;
            sx = (lx + rx) * 0.5;
            sy = (ly + ry) * 0.5;
            break;
          }
          case 'Tunnel Zoom': {
            var zoomRadius = Math.max(0.001, radius);
            radial = Math.pow(zoomRadius, 1 + k * p.depth * 0.5) * p.zoom;
            factor = radial / zoomRadius;
            sx = nx * factor;
            sy = p.centerY + dy * factor;
            break;
          }
          case 'Diagonal Bend': {
            var bendAngle = p.angle * Math.PI / 180;
            var bx = nx * Math.cos(bendAngle) + ny * Math.sin(bendAngle);
            var by = -nx * Math.sin(bendAngle) + ny * Math.cos(bendAngle);
            bx += Math.sin(by * p.frequency * pi2) * p.bend * k;
            sx = bx * Math.cos(bendAngle) - by * Math.sin(bendAngle);
            sy = bx * Math.sin(bendAngle) + by * Math.cos(bendAngle);
            break;
          }
          case 'Radial Ripples': {
            var rippleFade = Math.exp(-radius * p.decay);
            radial = radius + Math.sin(radius * p.rings * pi2) * p.amplitude * k * rippleFade;
            factor = radial / (radius || 1);
            sx = cx + dx * factor;
            sy = cy + dy * factor;
            break;
          }
          case 'Pixelate': {
            var gridAngle = p.rotation * Math.PI / 180;
            var gx = nx * Math.cos(gridAngle) + ny * Math.sin(gridAngle);
            var gy = -nx * Math.sin(gridAngle) + ny * Math.cos(gridAngle);
            var block = Math.max(2, p.block * (1 + k * 0.3));
            gx = Math.floor(((gx + 1) * 0.5 * w + p.jitter * block) / block) * block;
            gy = Math.floor(((gy + 1) * 0.5 * h + p.jitter * block) / block) * block;
            gx = (gx / w) * 2 - 1;
            gy = (gy / h) * 2 - 1;
            sx = gx * Math.cos(gridAngle) - gy * Math.sin(gridAngle);
            sy = gx * Math.sin(gridAngle) + gy * Math.cos(gridAngle);
            break;
          }
        }

        sx = nx + (sx - nx) * mix;
        sy = ny + (sy - ny) * mix;
        sx = edgeCoordinate(sx);
        sy = edgeCoordinate(sy);
        var sourceX = Math.round((sx + 1) * 0.5 * (w - 1));
        var sourceY = Math.round((sy + 1) * 0.5 * (h - 1));
        map[y * w + x] = sourceY * w + sourceX;
      }
    }
    pixelMap = map;
  }

  function configureCanvas() {
    if (!videoElement.videoWidth || !videoElement.videoHeight) return;
    var ratio = videoElement.videoWidth / videoElement.videoHeight;
    var w = Math.min(640, videoElement.videoWidth);
    var h = Math.max(2, Math.round(w / ratio));
    if (h > 480) { h = 480; w = Math.max(2, Math.round(h * ratio)); }
    if (w === frameWidth && h === frameHeight) return;
    frameWidth = w;
    frameHeight = h;
    sourceCanvas.width = w;
    sourceCanvas.height = h;
    previewCanvas.width = w;
    previewCanvas.height = h;
    sourceFrame = sourceContext.createImageData(w, h);
    outputFrame = previewContext.createImageData(w, h);
    buildPixelMap();
    placeholder.style.display = 'none';
  }

  function drawFrame() {
    if (!shell.classList.contains('pf-open') || !mediaStream) return;
    if (videoElement.readyState >= 2) {
      try {
        configureCanvas();
        sourceContext.drawImage(videoElement, 0, 0, frameWidth, frameHeight);
        sourceFrame = sourceContext.getImageData(0, 0, frameWidth, frameHeight);
        var src = sourceFrame.data;
        var dst = outputFrame.data;
        var total = pixelMap.length;
        for (var i = 0; i < total; i++) {
          var mapped = pixelMap[i];
          var si = Math.round(i + (mapped - i) * (effectMix / 100)) * 4;
          var di = i * 4;
          dst[di] = src[si];
          dst[di + 1] = src[si + 1];
          dst[di + 2] = src[si + 2];
          dst[di + 3] = 255;
        }
        previewContext.putImageData(outputFrame, 0, 0);
      } catch (err) {
        setStatus('Preview error: ' + err.message);
      }
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  async function refreshCameraList() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      var devices = await navigator.mediaDevices.enumerateDevices();
      var cameras = devices.filter(function (device) { return device.kind === 'videoinput'; });
      var current = videoElement.srcObject && videoElement.srcObject.getVideoTracks()[0]
        ? videoElement.srcObject.getVideoTracks()[0].getSettings().deviceId : '';
      cameraSelect.replaceChildren();
      var defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = 'Default camera';
      cameraSelect.appendChild(defaultOption);
      cameras.forEach(function (device, index) {
        var option = document.createElement('option');
        option.value = device.deviceId;
        option.textContent = device.label || ('Camera ' + (index + 1));
        cameraSelect.appendChild(option);
      });
      if (current) cameraSelect.value = current;
    } catch (err) {}
  }

  async function startCamera() {
    if (mediaStream || cameraStarting) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('Camera needs HTTPS and a supported browser');
      result.textContent = 'Open PrismFX using its https:// GitHub Pages address, then allow camera access in your browser.';
      return;
    }
    var requestId = ++cameraRequest;
    cameraStarting = true;
    setStatus('Requesting camera permission…');
    cameraButton.disabled = true;
    try {
      var videoConstraints = { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } };
      if (cameraSelect.value) videoConstraints.deviceId = { exact: cameraSelect.value };
      else videoConstraints.facingMode = 'user';
      var requestedStream = await navigator.mediaDevices.getUserMedia({ video: videoConstraints, audio: false });
      if (requestId !== cameraRequest || !shell.classList.contains('pf-open')) {
        requestedStream.getTracks().forEach(function (track) { track.stop(); });
        cameraStarting = false;
        return;
      }
      mediaStream = requestedStream;
      cameraStarting = false;
      videoElement.srcObject = mediaStream;
      await videoElement.play();
      await refreshCameraList();
      configureCanvas();
      cameraButton.textContent = 'Camera Active';
      cameraButton.disabled = true;
      setStatus('Camera live');
      result.textContent = 'Live camera ready. Select any of the 250 geometric presets, then capture a photo or record a video.';
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(drawFrame);
    } catch (err) {
      cameraStarting = false;
      mediaStream = null;
      cameraButton.disabled = false;
      cameraButton.textContent = 'Activate Camera';
      var message = err && err.name === 'NotAllowedError' ? 'Camera permission was denied.' :
        err && err.name === 'NotFoundError' ? 'No camera was found on this device.' :
        'Could not start the camera: ' + (err.message || err.name || 'unknown error');
      setStatus(message);
      result.textContent = message + ' Check browser camera permissions and try again.';
    }
  }

  function stopCamera() {
    cameraRequest++;
    cameraStarting = false;
    cancelAnimationFrame(rafId);
    if (mediaStream) {
      mediaStream.getTracks().forEach(function (track) { track.stop(); });
      mediaStream = null;
    }
    videoElement.srcObject = null;
    cameraButton.disabled = false;
    cameraButton.textContent = 'Activate Camera';
    cameraSelect.disabled = false;
    placeholder.style.display = 'grid';
    placeholder.querySelector('strong').textContent = 'Camera preview';
    placeholder.querySelector('span').textContent = 'Activate your camera to start using lens effects.';
    setStatus('Camera is not active');
    if (recordTimer) { clearInterval(recordTimer); recordTimer = 0; }
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }

  function takePhoto() {
    if (!mediaStream || !frameWidth || !frameHeight) {
      setStatus('Activate your camera first');
      return;
    }
    previewCanvas.toBlob(function (blob) {
      if (!blob) { setStatus('Could not create the photo'); return; }
      var stamp = new Date().toISOString().replace(/[:.]/g, '-');
      downloadBlob(blob, 'PrismFX-photo-' + stamp + '.png');
      result.textContent = 'Photo captured and saved as a PNG with ' + selectedPreset.name + '.';
      setStatus('Photo captured');
    }, 'image/png');
  }

  function startRecording() {
    if (!mediaStream || !previewCanvas.captureStream || !window.MediaRecorder) {
      setStatus('Video recording is not supported in this browser');
      result.textContent = 'Use a recent version of Chrome or Edge for WebM recording, and activate the camera first.';
      return;
    }
    try {
      recordStream = previewCanvas.captureStream(24);
      var options = {};
      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) options.mimeType = 'video/webm;codecs=vp9';
      else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) options.mimeType = 'video/webm;codecs=vp8';
      else options.mimeType = 'video/webm';
      recorder = new MediaRecorder(recordStream, options);
      recorderChunks = [];
      recorder.ondataavailable = function (event) { if (event.data && event.data.size) recorderChunks.push(event.data); };
      recorder.onerror = function (event) { setStatus('Recording error'); result.textContent = event.error ? event.error.message : 'The video recording failed.'; };
      recorder.onstop = function () {
        var blob = new Blob(recorderChunks, { type: recorder.mimeType || 'video/webm' });
        if (blob.size) {
          var stamp = new Date().toISOString().replace(/[:.]/g, '-');
          downloadBlob(blob, 'PrismFX-video-' + stamp + '.webm');
          result.textContent = 'Video saved as WebM with ' + selectedPreset.name + '.';
        }
        if (recordStream) recordStream.getTracks().forEach(function (track) { track.stop(); });
        recordStream = null;
        recorder = null;
        recorderChunks = [];
        recordButton.style.display = activeMode === 'video' ? '' : 'none';
        stopButton.style.display = 'none';
        setStatus('Camera live');
      };
      recorder.start(250);
      recordStartedAt = Date.now();
      recordButton.style.display = 'none';
      stopButton.style.display = '';
      setStatus('● Recording 00:00', true);
      recordTimer = setInterval(function () {
        var seconds = Math.floor((Date.now() - recordStartedAt) / 1000);
        var mins = String(Math.floor(seconds / 60)).padStart(2, '0');
        var secs = String(seconds % 60).padStart(2, '0');
        setStatus('● Recording ' + mins + ':' + secs, true);
      }, 500);
      result.textContent = 'Recording the live distorted camera preview. Press Stop & Save to download your video.';
    } catch (err) {
      setStatus('Could not start recording');
      result.textContent = err.message || 'This browser does not support canvas recording.';
    }
  }

  function stopRecording() {
    if (recordTimer) { clearInterval(recordTimer); recordTimer = 0; }
    if (recorder && recorder.state !== 'inactive') recorder.stop();
  }

  function setMode(mode) {
    if (activeMode === 'video' && mode !== 'video' && recorder && recorder.state !== 'inactive') stopRecording();
    activeMode = mode;
    shell.querySelectorAll('[data-mode]').forEach(function (button) {
      button.classList.toggle('pf-active', button.dataset.mode === mode);
    });
    shell.querySelector('#pf-mode-title').textContent = mode === 'photo' ? 'Photo Camera' : 'Video Camera';
    photoButton.style.display = mode === 'photo' ? '' : 'none';
    recordButton.style.display = mode === 'video' && !(recorder && recorder.state === 'recording') ? '' : 'none';
    stopButton.style.display = mode === 'video' && recorder && recorder.state === 'recording' ? '' : 'none';
    cameraButton.textContent = mediaStream ? 'Camera Active' : 'Activate Camera';
  }

  function openStudio(mode) {
    shell.classList.add('pf-open');
    if (mode) setMode(mode);
    else setMode(activeMode);
    if (!mediaStream) startCamera();
  }

  function closeStudio() {
    if (recorder && recorder.state !== 'inactive') stopRecording();
    shell.classList.remove('pf-open');
    stopCamera();
  }

  launcher.addEventListener('click', function () { openStudio('photo'); });
  shell.addEventListener('click', function (event) {
    var modeButton = event.target.closest('[data-mode]');
    if (modeButton) { setMode(modeButton.dataset.mode); return; }
    var action = event.target.closest('[data-action]');
    if (!action) return;
    switch (action.dataset.action) {
      case 'close': closeStudio(); break;
      case 'camera': startCamera(); break;
      case 'photo': takePhoto(); break;
      case 'record': startRecording(); break;
      case 'stop': stopRecording(); break;
    }
  });
  list.addEventListener('click', function (event) {
    var button = event.target.closest('[data-index]');
    if (!button) return;
    var preset = presets[Number(button.dataset.index)];
    if (preset) setPreset(preset);
  });
  search.addEventListener('input', function () { renderPresets(search.value); });
  settingsHost.addEventListener('input', function (event) {
    var input = event.target.closest('input[data-setting]');
    if (!input) return;
    var key = input.dataset.setting;
    currentSettings[key] = Number(input.value);
    var output = shell.querySelector('#pf-value-' + key);
    if (output) output.textContent = String(currentSettings[key]);
    buildPixelMap();
  });
  distortionInput.addEventListener('input', function () {
    distortionStrength = Number(distortionInput.value);
    distortionLabel.textContent = distortionStrength + '%';
    buildPixelMap();
  });
  mixInput.addEventListener('input', function () {
    effectMix = Number(mixInput.value);
    mixLabel.textContent = effectMix + '%';
    buildPixelMap();
  });
  edgeSelect.addEventListener('change', function () {
    edgeMode = edgeSelect.value;
    buildPixelMap();
  });
  orientationSelect.addEventListener('change', function () {
    mirrorOrientation = orientationSelect.value === 'mirror';
    previewCanvas.style.transform = mirrorOrientation ? 'scaleX(-1)' : 'none';
  });
  cameraSelect.addEventListener('change', async function () {
    if (mediaStream) stopCamera();
    await startCamera();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && shell.classList.contains('pf-open')) closeStudio();
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('#prismfx-camera-shell') || event.target.closest('#prismfx-camera-launcher')) return;
    var tab = event.target.closest('button,[role="tab"],[role="button"],a,[data-tab]');
    if (!tab) return;
    var label = ((tab.innerText || tab.textContent || '') + ' ' + (tab.getAttribute('aria-label') || '') + ' ' + (tab.title || '')).toLowerCase().trim();
    if (label.indexOf('photo') !== -1 || label.indexOf('image filters') !== -1) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openStudio('photo');
    } else if (label.indexOf('video') !== -1) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openStudio('video');
    }
  }, true);

  renderPresets('');
  setPreset(selectedPreset);
})();