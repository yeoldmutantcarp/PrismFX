(function () {
  'use strict';
  if (window.__prismfxCameraStudioInstalled) return;
  window.__prismfxCameraStudioInstalled = true;

  var kernelNames = ["Spherical Lens Expansion","Barrel Lens Compression","Pincushion Expansion","Radial Pinch","Radial Bulge","Angular Twist","Vortex Torque","Concentric Ripples","Dual Ring Waves","Horizontal Sine Drift","Vertical Sine Drift","Cross Current","Diagonal Current","Zigzag Fold","Kaleidoscope Facets","Mirror Fan","Tunnel Rings","Starburst Rays","Petal Projection","Pixel Grid","Honeycomb Cells","Logarithmic Spiral","Orbit Displacement","Saddle Surface","Diagonal Shear","Anamorphic Projection","Panorama Projection","Polar Waves","Checker Displacement","Orbiting Lens","Gaussian Lens","Prism Fold"];
  var effectPrefixes = ["Prismatic","Orbital","Liquid","Celestial","Glacial","Volcanic","Botanical","Mechanical","Optical","Mirrored","Elastic","Fractal","Sonic","Magnetic","Paperfold","Neon","Crystal","Cosmic","Geometric","Spectral","Gravity","Dreamlike","Cellular","Architectural","Temporal"];
  var effectMotifs = ["Bloom","Corridor","Aperture","Mosaic","Vortex","Lattice","Halo","Tapestry","Chamber","Portal"];
  var effectNames = [
    "Fisheye",
    "Swirl",
    "Vortex",
    "Barrel Lens",
    "Pincushion Lens",
    "Bubble Lens",
    "Tiny Planet",
    "Kaleidoscope",
    "Mirror Tunnel",
    "Spiral Warp",
    "Radial Ripple",
    "Double Helix",
    "Starburst Lens",
    "Pinch Field",
    "Bulge Lens",
    "Honeycomb Mosaic",
    "Pixelated Orbit",
    "Anamorphic Stretch",
    "Panorama Bend",
    "Zigzag Prism",
    "Saddle Warp",
    "Liquid Mercury",
    "Gravity Well",
    "Petal Kaleidoscope",
    "Orbiting Lens",
    "Crystal Cathedral",
    "Liquid Glass Melt",
    "Infinity Corridor",
    "Fractal Bloom",
    "Solar Flare Fold",
    "Lunar Tide Distortion",
    "Prism Rain",
    "Aurora Twist",
    "Optical Mirage",
    "Glass Marble",
    "Frosted Aperture",
    "Molten Window",
    "Velvet Refraction",
    "Sapphire Refraction",
    "Emerald Lens",
    "Obsidian Portal",
    "Opal Distortion",
    "Diamond Echo",
    "Quartz Current",
    "Amber Lensfall",
    "Ruby Refraction",
    "Pearl Horizon",
    "Topaz Tunnel",
    "Onyx Spiral",
    "Jade Projection",
    "Amethyst Drift",
    "Corkscrew Horizon",
    "Tornado Chamber",
    "Whirlpool Gate",
    "Cyclone Aperture",
    "Maelstrom Mirror",
    "Turbine Spiral",
    "Pinwheel Geometry",
    "Tidal Vortex",
    "Comet Corkscrew",
    "Helix Current",
    "Gyroscope Field",
    "Orbit Cascade",
    "Saturn Rings",
    "Wormhole Aperture",
    "Event Horizon Bend",
    "Black Hole Bloom",
    "Nebula Fold",
    "Galaxy Lens",
    "Quasar Drift",
    "Meteor Scatter",
    "Asteroid Shear",
    "Supernova Ripple",
    "Pulsar Spiral",
    "Cosmic String",
    "Stardust Funnel",
    "Moonpool Distortion",
    "Planetary Parallax",
    "Celestial Refraction",
    "Solaris Aperture",
    "Eclipse Corridor",
    "Aurora Borealis Glass",
    "Northern Lights Fold",
    "Magnetosphere Warp",
    "Quantum Foam",
    "Space-Time Lattice",
    "Time Dilation Lens",
    "Relativity Bend",
    "Photon Stream",
    "Warp Drive Window",
    "Singularity Chamber",
    "Hyperbolic Hall",
    "Non-Euclidean Room",
    "Penrose Staircase",
    "Escher Illusion",
    "Impossible Triangle",
    "Recursive Doorway",
    "Infinite Stairwell",
    "Paradox Mirror",
    "Upside-Down Gallery",
    "Inverted Horizon",
    "Looping Landscape",
    "Fractal Staircase",
    "Tesseract Window",
    "Mobius Passage",
    "Klein Bottle Lens",
    "Recursive Bloom",
    "Endless Atrium",
    "Folded Dimension",
    "Euclidean Break",
    "Topology Twist",
    "Voronoi Drift",
    "Delaunay Mosaic",
    "Hexagonal Hall",
    "Triangular Tunnel",
    "Octagon Aperture",
    "Pentagonal Prism",
    "Decagon Distortion",
    "Geodesic Dome",
    "Polyhedron Shift",
    "Icosahedral Lens",
    "Dodecahedron Dream",
    "Tessellation Field",
    "Checkerboard Collapse",
    "Lattice Mirage",
    "Mesh Displacement",
    "Wireframe Bloom",
    "Circuit Board Warp",
    "Motherboard Maze",
    "Binary Corridor",
    "Datastream Ripple",
    "Glitch Geometry",
    "Pixel Storm",
    "Scanline Spiral",
    "Raster Rift",
    "Vector Vortex",
    "Voxel Chamber",
    "Bitcrush Bend",
    "Codec Fracture",
    "Signal Interference",
    "Digital Shatter",
    "Buffer Echo",
    "Data Mosaic",
    "Matrix Fold",
    "Neon Grid Collapse",
    "Laser Lattice",
    "Hologram Drift",
    "Retina Burn Warp",
    "Screen Tear",
    "Analog Tracking Error",
    "VHS Wave",
    "Tape Flutter",
    "Film Gate Weave",
    "Celluloid Melt",
    "Prism Film Grain",
    "Halftone Halo",
    "Inkblot Expansion",
    "Woodcut Warp",
    "Paper Quake",
    "Origami Aperture",
    "Folded Paper Vortex",
    "Collage Collapse",
    "Stencil Ripple",
    "Lithograph Drift",
    "Risograph Split",
    "Comic Burst Lens",
    "Pop Art Bend",
    "Posterize Geometry",
    "Cutout Corridor",
    "Etching Spiral",
    "Charcoal Distortion",
    "Watercolor Warp",
    "Oil Paint Swirl",
    "Sculpted Canvas",
    "Brushstroke Bend",
    "Pigment Drift",
    "Ink Flow Tunnel",
    "Liquid Chromatic Glass",
    "Water Drop Lens",
    "Ocean Surface Tension",
    "Tidal Pool Ripple",
    "Rainfall Refraction",
    "Pond Reflection Warp",
    "Pebble Wake",
    "Underwater Pressure",
    "Deep Sea Lens",
    "Jellyfish Drift",
    "Coral Reef Kaleidoscope",
    "Sea Anemone Bloom",
    "Kelp Forest Spiral",
    "Tsunami Fold",
    "Whale Song Ripple",
    "Iceberg Refraction",
    "Glacier Fracture",
    "Snowflake Geometry",
    "Frostline Distortion",
    "Icicle Prism",
    "Frozen Lake Mirror",
    "Avalanche Fold",
    "Permafrost Lens",
    "Hailstorm Scatter",
    "Polar Vortex",
    "Heat Haze Corridor",
    "Desert Mirage",
    "Sand Dune Ripple",
    "Dust Devil Spiral",
    "Canyon Perspective",
    "Dune Sea Warp",
    "Volcanic Glass",
    "Magma Chamber",
    "Lava Flow Distortion",
    "Ember Scatter",
    "Smoke Ring Aperture",
    "Ash Cloud Fold",
    "Flame Tongue Warp",
    "Phoenix Feather Spiral",
    "Inferno Tunnel",
    "Cinder Cone Projection",
    "Firestorm Lens",
    "Thunderhead Distortion",
    "Lightning Fork Warp",
    "Stormfront Shear",
    "Rainstorm Window",
    "Wind Tunnel Fold",
    "Turbulence Field",
    "Cloud Chamber",
    "Cirrus Drift",
    "Cumulus Bloom",
    "Stratus Ripple",
    "Weather Radar Warp",
    "Atmospheric Lens",
    "Prismatic Rainfall",
    "Rainbow Refraction",
    "Sun Dog Halo",
    "Solar Corona",
    "Moon Halo",
    "Starlight Aberration",
    "Comet Tail Warp",
    "Meteor Shower Lens",
    "Aurora Curtain",
    "Magnetic North Fold",
    "Compass Rose Distortion",
    "Atlas Projection Melt",
    "Mercator Collapse",
    "Longitude Spiral",
    "Latitude Ripple",
    "Equator Bend",
    "Meridian Crossing",
    "Continental Drift",
    "Pangaea Split"
  ];
  var coreRecipePairs = [
    [0,25],[5,6],[6,21],[1,23],[2,24],
    [4,30],[26,14],[14,15],[15,16],[21,5],
    [7,8],[22,5],[17,18],[3,30],[4,0],
    [20,19],[19,22],[25,24],[26,27],[13,31],
    [23,12],[11,7],[30,6],[18,14],[29,22]
  ];
  var usedRecipePairs = new Set(coreRecipePairs.map(function(pair){return pair[0]+':'+pair[1];}));
  var recipePairs = coreRecipePairs.slice();
  for (var candidate=0; candidate<1024 && recipePairs.length<250; candidate++) {
    var candidateA = candidate % 32;
    var candidateB = Math.floor(candidate / 32);
    var pairKey = candidateA + ':' + candidateB;
    if (!usedRecipePairs.has(pairKey)) {
      usedRecipePairs.add(pairKey);
      recipePairs.push([candidateA,candidateB]);
    }
  }
  var controlLabelSets = [
    ['Primary warp depth','Secondary warp depth','Pattern density','Phase shift','Rotation','Focus X','Focus Y'],
    ['Lens curvature','Refraction scale','Surface detail','Wave phase','Optic angle','Lens center X','Lens center Y'],
    ['Distortion amount','Pattern spread','Feature frequency','Pattern offset','Field rotation','Field origin X','Field origin Y'],
    ['Shape pressure','Field radius','Repeat count','Field phase','Axis angle','Warp point X','Warp point Y'],
    ['Warp strength','Texture scale','Detail frequency','Animation phase','Tilt angle','Center position X','Center position Y']
  ];
  var baseControls = [
    {key:'depth',min:0,max:3,step:0.01},
    {key:'scale',min:0.2,max:3.5,step:0.01},
    {key:'frequency',min:1,max:32,step:1},
    {key:'phase',min:0,max:6.283,step:0.01},
    {key:'angle',min:-180,max:180,step:1},
    {key:'centerX',min:-0.8,max:0.8,step:0.01},
    {key:'centerY',min:-0.8,max:0.8,step:0.01}
  ];
  var presets = effectNames.map(function(name,index) {
    var a = recipePairs[index][0];
    var b = recipePairs[index][1];
    var labels = controlLabelSets[index % controlLabelSets.length];
    var settings = {
      depth:0.42 + ((index * 7) % 23) * 0.071,
      scale:0.35 + ((index * 11) % 25) * 0.109,
      frequency:2 + ((index * 13) % 29),
      phase:(index * 0.381966) % 6.283,
      angle:((index * 47) % 360) - 180,
      centerX:(((index * 7) % 17) - 8) * 0.075,
      centerY:(((index * 11) % 17) - 8) * 0.075
    };
    return {
      name:name,index:index,kernelA:a,kernelB:b,
      recipe:kernelNames[a] + ' → ' + kernelNames[b],
      settings:settings,
      controls:baseControls.map(function(control,controlIndex) {
        return {
          key:control.key,label:labels[controlIndex],min:control.min,max:control.max,step:control.step
        };
      })
    };
  });
  if (presets.length !== 250 || new Set(effectNames).size !== 250 ||
      new Set(presets.map(function(p){return p.kernelA + ':' + p.kernelB;})).size !== 250) {
    throw new Error('PrismFX requires 250 individually named effects with unique warp recipes.');
  }

  var activeMode = 'photo';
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
    '#prismfx-camera-shell .pf-effects-list{max-height:27vh;flex:none}',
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
        '<div class="pf-effects-head"><div class="pf-heading">Lens & Distortion Effects</div><div class="pf-sub">Choose a look for your live camera preview.</div><div class="pf-count">250 UNIQUE EFFECTS · 250 DISTINCT WARP RECIPES</div><input id="pf-search" class="pf-search" type="search" placeholder="Search fisheye, swirl, ripple…" autocomplete="off"></div>' +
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
      if (q && preset.name.toLowerCase().indexOf(q) === -1 && preset.recipe.toLowerCase().indexOf(q) === -1) return;
      visible++;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pf-effect' + (selectedPreset === preset ? ' pf-selected' : '');
      button.dataset.index = String(index);
      var title = document.createElement('span');
      title.textContent = preset.name;
      var detail = document.createElement('small');
      detail.textContent = 'Unique FX · ' + preset.recipe;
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
    result.textContent = preset.name + ' selected. This is a distinct two-stage effect with its own seven settings.';
  }

  function renderEffectSettings() {
    currentEffectLabel.textContent = selectedPreset.name + ' · INDIVIDUAL CONTROLS';
    var fragment = document.createDocumentFragment();
    selectedPreset.controls.forEach(function (control) {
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

  function warpPoint(kernel, x, y, p, seed) {
    var cx=p.centerX, cy=p.centerY, dx=x-cx, dy=y-cy;
    var r=Math.sqrt(dx*dx+dy*dy), a=Math.atan2(dy,dx);
    var phase=p.phase+seed*0.731;
    var freq=p.frequency*(0.73+seed*0.11);
    var depth=p.depth*(0.76+seed*0.19);
    var scale=Math.max(0.12,p.scale*(0.83+seed*0.13));
    var c=Math.cos, s=Math.sin, f, rr, theta, xx=x, yy=y;
    switch(kernel) {
      case 0: f=1+depth*0.34*r*r/scale; xx=cx+dx*f; yy=cy+dy*f; break;
      case 1: f=1-depth*0.31*r*r/scale; xx=cx+dx*f; yy=cy+dy*f; break;
      case 2: f=1+depth*0.27*Math.pow(r/scale,2); xx=cx+dx*f; yy=cy+dy*f; break;
      case 3: rr=r*(1-depth*0.32*Math.exp(-r*r*scale*2)); f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 4: rr=r*(1+depth*0.38*Math.exp(-r*r*scale)); f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 5: theta=a+depth*2.7*Math.exp(-r*r*scale); xx=cx+c(theta)*r; yy=cy+s(theta)*r; break;
      case 6: theta=a+depth*1.9/(0.2+r*scale); xx=cx+c(theta)*r; yy=cy+s(theta)*r; break;
      case 7: rr=r+Math.sin(r*freq*2.1+phase)*depth*0.075; f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 8: rr=r+Math.sin(r*freq*1.37+phase)*depth*0.05+Math.sin(r*freq*3.1-phase)*depth*0.022; f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 9: xx=x+Math.sin(y*freq+phase)*depth*0.24; break;
      case 10: yy=y+Math.sin(x*freq+phase)*depth*0.24; break;
      case 11: xx=x+Math.sin(y*freq+phase)*depth*0.17; yy=y+Math.cos(x*freq-phase)*depth*0.17; break;
      case 12: xx=x+Math.sin((x+y)*freq+phase)*depth*0.16; yy=y+Math.cos((x-y)*freq-phase)*depth*0.13; break;
      case 13: xx=x+Math.asin(Math.sin(y*freq+phase))*depth*0.14; yy=y+Math.asin(Math.sin(x*freq-phase))*depth*0.14; break;
      case 14: { var sectors=3+Math.round(freq%9), seg=Math.PI*2/sectors; var fold=Math.abs((((a+p.angle*Math.PI/180+seg/2)%seg)+seg)%seg-seg/2); xx=cx+c(fold)*r; yy=cy+s(fold)*r; break; }
      case 15: { var petal=Math.PI*2/(3+Math.round(freq%7)); var fan=Math.abs((((a+petal/2)%petal)+petal)%petal-petal/2); xx=cx+c(fan)*r; yy=cy+s(fan)*r; break; }
      case 16: rr=r*(0.42+0.58*Math.abs(Math.cos(r*freq*1.4+phase))); f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 17: rr=r*(1+depth*0.25*Math.cos(a*(4+Math.round(freq%9)))); f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break;
      case 18: { var petals=4+Math.round(freq%8); rr=r*(1+depth*0.18*Math.cos(a*petals+phase)); f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break; }
      case 19: { var cell=Math.max(0.025,0.055/(0.4+depth)); xx=Math.floor((x+1)/cell)*cell-1; yy=Math.floor((y+1)/cell)*cell-1; break; }
      case 20: { var hx=x+Math.round(y*freq/8)/Math.max(2,freq/3)*0.1; xx=Math.round(hx*freq/3)/(freq/3); yy=Math.round(y*freq/2)/(freq/2); break; }
      case 21: theta=a+depth*1.6*Math.log(1+r*scale); rr=r*(1+depth*0.07*Math.sin(r*freq+phase)); xx=cx+c(theta)*rr; yy=cy+s(theta)*rr; break;
      case 22: { var orbit=Math.sin(a*3+phase)*depth*0.12; xx=x-dy*orbit; yy=y+dx*orbit; break; }
      case 23: xx=x+depth*0.2*dx*dy/scale; yy=y-depth*0.2*(dx*dx-dy*dy)/scale; break;
      case 24: xx=x+depth*0.23*dy/scale; yy=y+depth*0.1*dx/scale; break;
      case 25: xx=cx+dx*(1+depth*0.23/scale); yy=cy+dy*(1-depth*0.11/scale); break;
      case 26: { var pano=Math.max(0.2,Math.cos(Math.min(1.55,Math.abs(dx)*1.45))); xx=cx+Math.atan(dx*scale)/Math.atan(scale); yy=cy+dy/pano; break; }
      case 27: yy=y+Math.sin(r*freq*2+phase)*depth*0.13*Math.cos(a*2); xx=x+Math.cos(r*freq+phase)*depth*0.1*Math.sin(a*2); break;
      case 28: xx=x+Math.sign(Math.sin(x*freq+phase))*depth*0.08; yy=y+Math.sign(Math.sin(y*freq-phase))*depth*0.08; break;
      case 29: { theta=a+Math.sin(r*freq+phase)*depth*0.2; rr=r+Math.cos(a*4+phase)*depth*0.08; xx=cx+c(theta)*rr; yy=cy+s(theta)*rr; break; }
      case 30: { var gaussian=Math.exp(-r*r*scale*1.8); rr=r-depth*0.36*gaussian; f=rr/(r||1); xx=cx+dx*f; yy=cy+dy*f; break; }
      case 31: { var prism=Math.PI/3, pa=((a+p.angle*Math.PI/180+Math.PI*4)%prism)-prism/2; xx=cx+c(pa)*r+depth*0.04*Math.sin(r*freq+phase); yy=cy+s(pa)*r; break; }
    }
    return [xx,yy];
  }

  function buildPixelMap() {
    if (!frameWidth || !frameHeight || !selectedPreset) return;
    var w=frameWidth, h=frameHeight, map=new Int32Array(w*h);
    var strength=distortionStrength/100, mix=effectMix/100, p=currentSettings;
    for (var y=0;y<h;y++) {
      var ny=(y/Math.max(1,h-1))*2-1;
      for (var x=0;x<w;x++) {
        var nx=(x/Math.max(1,w-1))*2-1;
        var first=warpPoint(selectedPreset.kernelA,nx,ny,p,1);
        var second=warpPoint(selectedPreset.kernelB,first[0],first[1],p,2);
        var sx=nx+(second[0]-nx)*strength*mix;
        var sy=ny+(second[1]-ny)*strength*mix;
        var u=(sx+1)*0.5, v=(sy+1)*0.5;
        if(edgeMode==='wrap') { u=((u%1)+1)%1; v=((v%1)+1)%1; }
        else if(edgeMode==='mirror') { u=((u%2)+2)%2; if(u>1)u=2-u; v=((v%2)+2)%2; if(v>1)v=2-v; }
        else { u=clamp(u,0,1); v=clamp(v,0,1); }
        map[y*w+x]=Math.round(v*(h-1))*w+Math.round(u*(w-1));
      }
    }
    pixelMap=map;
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
      result.textContent = 'Live camera ready. Choose any of the 250 unique effects, customise its seven individual settings, then capture a photo or record a video.';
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