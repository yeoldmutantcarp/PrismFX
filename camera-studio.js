(function () {
  'use strict';
  if (window.__prismfxCameraStudioInstalled) return;
  window.__prismfxCameraStudioInstalled = true;

  var families = [
    'Fisheye','Barrel Lens','Pincushion','Swirl','Vortex',
    'Pinch','Bulge','Ripple','Horizontal Wave','Vertical Wave',
    'Kaleidoscope','Mirror Tunnel','Spiral','Horizontal Stretch','Vertical Squeeze',
    'Convex Lens','Concave Lens','Wobble','Zigzag Warp','Starburst',
    'Double Swirl','Tunnel Zoom','Diagonal Bend','Radial Ripples','Pixelate'
  ];
  var presets = [];
  families.forEach(function (family, familyIndex) {
    for (var level = 1; level <= 10; level++) {
      presets.push({
        name: family + ' ' + String(level).padStart(2, '0'),
        family: family,
        familyIndex: familyIndex,
        level: level
      });
    }
  });

  var activeMode = 'photo';
  var selectedPreset = presets[4];
  var intensity = 100;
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
        '<div class="pf-intensity"><span>Intensity</span><input id="pf-intensity" type="range" min="50" max="150" value="100"><strong id="pf-intensity-value">100%</strong></div>' +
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
  var intensityInput = shell.querySelector('#pf-intensity');
  var intensityLabel = shell.querySelector('#pf-intensity-value');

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
      detail.textContent = 'Distortion level ' + preset.level + ' / 10';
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
    renderPresets(search.value);
    buildPixelMap();
    result.textContent = preset.name + ' is active. The effect changes lens geometry, not colour.';
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function buildPixelMap() {
    if (!frameWidth || !frameHeight) return;
    var w = frameWidth;
    var h = frameHeight;
    var map = new Int32Array(w * h);
    var k = (selectedPreset.level / 10) * 0.82 * (intensity / 100);
    var family = selectedPreset.family;
    var pi2 = Math.PI * 2;
    for (var y = 0; y < h; y++) {
      var ny = (y / Math.max(1, h - 1)) * 2 - 1;
      for (var x = 0; x < w; x++) {
        var nx = (x / Math.max(1, w - 1)) * 2 - 1;
        var sx = nx;
        var sy = ny;
        var radius = Math.sqrt(nx * nx + ny * ny);
        var angle = Math.atan2(ny, nx);
        var radial = radius;
        var factor = 1;
        var freq = 7 + selectedPreset.level * 1.25;

        switch (family) {
          case 'Fisheye':
            factor = 1 + k * 1.05 * radius * radius;
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Barrel Lens':
            radial = radius * (1 - k * 0.82 * radius * radius);
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Pincushion':
            radial = radius * (1 + k * 0.72 * radius * radius);
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Swirl':
            angle += k * 4.2 * Math.max(0, 1 - radius / 1.55);
            sx = Math.cos(angle) * radius; sy = Math.sin(angle) * radius;
            break;
          case 'Vortex':
            angle += k * 2.7 / (0.28 + radius);
            sx = Math.cos(angle) * radius; sy = Math.sin(angle) * radius;
            break;
          case 'Pinch':
            radial = radius * (1 + k * 0.9 * (1 - Math.min(1, radius)));
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Bulge':
            radial = radius * (1 - k * 0.82 * Math.pow(Math.max(0, 1 - radius / 1.45), 2));
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Ripple':
            radial = radius + Math.sin(radius * freq * 2.2) * k * 0.095;
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Horizontal Wave':
            sx += Math.sin(ny * freq) * k * 0.36;
            break;
          case 'Vertical Wave':
            sy += Math.sin(nx * freq) * k * 0.36;
            break;
          case 'Kaleidoscope': {
            var sectors = 4 + Math.floor(selectedPreset.level / 2);
            var sector = pi2 / sectors;
            var folded = Math.abs((((angle + sector / 2) % sector) + sector) % sector - sector / 2);
            sx = Math.cos(folded) * radius;
            sy = Math.sin(folded) * radius;
            break;
          }
          case 'Mirror Tunnel':
            radial = Math.abs(Math.sin(radius * (4 + selectedPreset.level * 0.8))) * 0.92;
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Spiral':
            angle += k * 7.0 * radius;
            sx = Math.cos(angle) * radius; sy = Math.sin(angle) * radius;
            break;
          case 'Horizontal Stretch':
            sx = nx * (1 + k * 1.15);
            sy = ny * (1 - k * 0.23);
            break;
          case 'Vertical Squeeze':
            sx = nx * (1 - k * 0.2);
            sy = ny * (1 + k * 1.2);
            break;
          case 'Convex Lens':
            radial = radius / (1 + k * 1.8 * radius * radius);
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Concave Lens':
            radial = radius * (1 + k * 1.1 * radius * radius);
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Wobble':
            sx += Math.sin(ny * freq + nx * 4) * k * 0.22;
            sy += Math.cos(nx * freq + ny * 4) * k * 0.19;
            break;
          case 'Zigzag Warp':
            sx += Math.sin(ny * freq) * Math.sign(Math.sin(ny * freq * 0.38)) * k * 0.24;
            sy += Math.sin(nx * freq) * Math.sign(Math.sin(nx * freq * 0.38)) * k * 0.18;
            break;
          case 'Starburst':
            radial = radius * (1 + k * 0.26 * Math.cos(angle * (6 + selectedPreset.level % 4) * 2));
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Double Swirl':
            angle += k * 3.7 * Math.sin(radius * 5.2);
            sx = Math.cos(angle) * radius; sy = Math.sin(angle) * radius;
            break;
          case 'Tunnel Zoom':
            radial = Math.pow(Math.max(0, radius), 1 + k * 0.7);
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Diagonal Bend':
            sx += Math.sin((nx + ny) * freq) * k * 0.24;
            sy += Math.sin((nx - ny) * freq) * k * 0.18;
            break;
          case 'Radial Ripples':
            radial = radius + Math.sin(radius * freq * 2.8) * k * 0.065 + Math.sin(radius * 23) * k * 0.018;
            factor = radial / (radius || 1);
            sx = nx * factor; sy = ny * factor;
            break;
          case 'Pixelate':
            var block = 2 + selectedPreset.level * 2;
            var px = Math.round((x / block)) * block;
            var py = Math.round((y / block)) * block;
            sx = (px / Math.max(1, w - 1)) * 2 - 1;
            sy = (py / Math.max(1, h - 1)) * 2 - 1;
            break;
        }

        var sourceX = Math.round((clamp(sx, -1, 1) + 1) * 0.5 * (w - 1));
        var sourceY = Math.round((clamp(sy, -1, 1) + 1) * 0.5 * (h - 1));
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
          var si = pixelMap[i] * 4;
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
  intensityInput.addEventListener('input', function () {
    intensity = Number(intensityInput.value);
    intensityLabel.textContent = intensity + '%';
    buildPixelMap();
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