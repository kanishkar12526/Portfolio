// ==========================================================
// KANISHKAR K — LIVING FOREST ECOSYSTEM RESUME
// ==========================================================

// --- 1. RESUME DATA ---
const milestones = {
  'node-btech': {
    tag: 'Education • Present',
    badge: '🎓 2nd Year',
    title: 'B.Tech in Information Technology',
    subtitle: 'Nandha College of Technology, Erode • 2nd Year Student',
    points: [
      'Building a strong foundation in data structures, algorithms, and software engineering.',
      'Actively solving algorithmic challenges on LeetCode (ID: kanishkar12526).',
      'Applying classroom concepts to real-world emergency and healthcare software.'
    ]
  },
  'node-hack': {
    tag: 'Achievement • Hackathon',
    badge: '🏆 1st Place',
    title: '1st Place — KSR College of Engineering Hackathon',
    subtitle: 'Project: Medmitra (Medicine Reminder App)',
    points: [
      'Designed and built Medmitra under hackathon time constraints to help patients never miss a dose.',
      'Led team ideation, logical architecture, and pitch presentation.',
      'Recognized by judges for practical healthcare impact and clean user experience.'
    ]
  },
  'node-nptel1': {
    tag: 'Certification • NPTEL',
    badge: '🥈 Elite + Silver • 85%',
    title: 'The Joy of Computing using Python',
    subtitle: 'National Programme on Technology Enhanced Learning (NPTEL)',
    points: [
      'Achieved Elite + Silver certification with an 85% score.',
      'Mastered Python fundamentals, computational thinking, and problem-solving patterns.'
    ]
  },
  'node-nptel2': {
    tag: 'Certification • NPTEL',
    badge: '🥈 Elite + Silver • 80%',
    title: 'Electric Vehicle: Its Components, Charging Infrastructure and Grid Integration Solution',
    subtitle: 'National Programme on Technology Enhanced Learning (NPTEL)',
    points: [
      'Achieved Elite + Silver certification with an 80% score.',
      'Studied EV powertrains, charging infrastructure standards, and smart grid integration.'
    ]
  }
};

const skills = [
  { name: 'Python', cat: 'language', icon: '🐍', level: 90, desc: 'Scripting, automation & NPTEL Elite+Silver (85%).' },
  { name: 'Java', cat: 'language', icon: '☕', level: 82, desc: 'Object-oriented design & core programming.' },
  { name: 'C / C++', cat: 'language', icon: '⚡', level: 85, desc: 'Memory-efficient logic & algorithmic problem solving.' },
  { name: 'JavaScript', cat: 'language', icon: '✨', level: 80, desc: 'Interactive web experiences & dynamic UIs.' },
  { name: 'HTML5 & CSS3', cat: 'web', icon: '🌿', level: 88, desc: 'Semantic, responsive & accessible web layouts.' },
  { name: 'Leadership Skills', cat: 'core', icon: '🧭', level: 90, desc: 'Guiding hackathon teams from idea to winning demo.' },
  { name: 'Logical Thinking', cat: 'core', icon: '🧩', level: 92, desc: 'Structured debugging & LeetCode problem solving.' }
];

const projectsData = {
  disaster: {
    badge: 'Emergency Tech',
    title: 'Disaster Relief System',
    desc: 'A rapid-response coordination platform built to save lives during natural disasters and critical emergencies.',
    highlights: [
      'Streamlines emergency alerts and victim location tracking.',
      'Connects affected individuals with nearby rescue teams and relief resources.',
      'Designed with reliability and fast decision-making in mind.'
    ]
  },
  medmitra: {
    badge: '🏆 Hackathon Winner — KSR College of Engineering',
    title: 'Medmitra — Medicine Reminder App',
    desc: 'An intuitive healthcare companion that ensures patients take the right medication at the right time.',
    highlights: [
      'Won 1st Place at the KSR College of Engineering Hackathon.',
      'Simple, accessible scheduling for daily prescriptions and dosage alerts.',
      'Built to support elderly patients and busy caregivers.'
    ]
  }
};

// --- 2. WILDLIFE DISCOVERY TRACKER & TOAST ---
const discovered = new Set();
const hudCount = document.getElementById('hud-count');
const toastEl = document.getElementById('eco-toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}

function spotWildlife(key, message) {
  if (!discovered.has(key)) {
    discovered.add(key);
    hudCount.textContent = `Wildlife Spotted: ${discovered.size} / 6`;
    showToast(`🌿 Discovered! ${message}`);
  } else {
    showToast(message);
  }
}

// --- 3. THEME, WEATHER & AUDIO SYNTHESIZER ---
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');

const weatherModes = [
  { id: 'clear', icon: '🍃', label: 'Breeze' },
  { id: 'rain', icon: '🌧️', label: 'Rain' },
  { id: 'autumn', icon: '🍂', label: 'Autumn' }
];
let weatherIndex = 0;

const weatherBtn = document.getElementById('weather-toggle');
const weatherIcon = document.getElementById('weather-icon');
const weatherLabel = document.getElementById('weather-label');

themeBtn.addEventListener('click', () => {
  const isNight = htmlEl.getAttribute('data-theme') === 'night';
  const next = isNight ? 'day' : 'night';
  htmlEl.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'night' ? '🌙' : '☀️';
  themeLabel.textContent = next === 'night' ? 'Night' : 'Day';
  rebuildForestLayers();
});

weatherBtn.addEventListener('click', () => {
  weatherIndex = (weatherIndex + 1) % weatherModes.length;
  const w = weatherModes[weatherIndex];
  htmlEl.setAttribute('data-weather', w.id);
  weatherIcon.textContent = w.icon;
  weatherLabel.textContent = w.label;
  rebuildForestLayers();
  updateAmbientAudioFilter();
  showToast(`Weather shifted to ${w.icon} ${w.label}`);
});

// Synthesized Web Audio Nature Soundscape (zero external audio dependencies)
let audioCtx = null;
let ambientGain = null;
let ambientFilter = null;
let isAudioOn = false;
const soundBtn = document.getElementById('sound-toggle');
const soundIcon = document.getElementById('sound-icon');

function initAudioIfNeeded() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function updateAmbientAudioFilter() {
  if (!ambientFilter || !audioCtx) return;
  const isRain = weatherModes[weatherIndex].id === 'rain';
  ambientFilter.frequency.setTargetAtTime(isRain ? 1100 : 320, audioCtx.currentTime, 0.3);
}

soundBtn.addEventListener('click', () => {
  initAudioIfNeeded();
  if (!ambientGain) {
    const bufferSize = 2 * audioCtx.sampleRate;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    ambientFilter = audioCtx.createBiquadFilter();
    ambientFilter.type = 'lowpass';
    updateAmbientAudioFilter();

    ambientGain = audioCtx.createGain();
    ambientGain.gain.value = 0.04;

    noise.connect(ambientFilter);
    ambientFilter.connect(ambientGain);
    ambientGain.connect(audioCtx.destination);
    noise.start(0);
    isAudioOn = true;
    soundIcon.textContent = '🔊';
    showToast('🎧 Nature soundscape active');
  } else {
    isAudioOn = !isAudioOn;
    ambientGain.gain.setTargetAtTime(isAudioOn ? 0.04 : 0, audioCtx.currentTime, 0.2);
    soundIcon.textContent = isAudioOn ? '🔊' : '🔇';
  }
});

function playBirdChirp(isOwl = false) {
  if (!isAudioOn) return;
  initAudioIfNeeded();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  if (isOwl) {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(270, now + 0.35);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
  } else {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(2450, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1900, now + 0.17);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  }
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.45);
}

function playFireCrackle() {
  if (!isAudioOn || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(130, now);
  osc.frequency.exponentialRampToValueAtTime(55, now + 0.14);
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

// --- 4. SKY, REALISTIC PROCEDURAL TREES & WILDLIFE CANVASES ---
const skyCanvas = document.getElementById('sky-canvas');
const skyCtx = skyCanvas.getContext('2d');
const forestCanvas = document.getElementById('forest-canvas');
const forestCtx = forestCanvas.getContext('2d');
const wildCanvas = document.getElementById('wildlife-canvas');
const wildCtx = wildCanvas.getContext('2d');

// Offscreen buffers for realistic procedural trees
const farForestBuffer = document.createElement('canvas');
const nearForestBuffer = document.createElement('canvas');

const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
let stars = [];
let clouds = [];
let birds = [];
let butterflies = [];
let weatherDrops = [];
let bursts = [];

// Seeded PRNG so trees stay consistent across frames
function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRealisticBranch(ctx, x, y, len, angle, width, depth, rng, leafPalette) {
  if (depth <= 0) return;

  const endX = x + Math.cos(angle) * len;
  const endY = y + Math.sin(angle) * len;
  const ctrlX = (x + endX) / 2 + (rng() - 0.5) * len * 0.18;
  const ctrlY = (y + endY) / 2 + (rng() - 0.5) * len * 0.12;

  // Bark shadow + highlight stroke
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.strokeStyle = depth > 3 ? '#261911' : '#352419';
  ctx.stroke();

  if (depth > 3) {
    ctx.beginPath();
    ctx.moveTo(x - width * 0.15, y);
    ctx.quadraticCurveTo(ctrlX - width * 0.15, ctrlY, endX, endY);
    ctx.lineWidth = Math.max(1, width * 0.25);
    ctx.strokeStyle = 'rgba(130, 95, 68, 0.35)';
    ctx.stroke();
  }

  // Realistic layered foliage clusters at outer branches
  if (depth <= 3) {
    const clusterCount = depth === 1 ? 7 : 4;
    for (let i = 0; i < clusterCount; i++) {
      const lx = endX + (rng() - 0.5) * (34 - depth * 4);
      const ly = endY + (rng() - 0.5) * (24 - depth * 3);
      const rad = (rng() * 14 + 10) * (depth === 1 ? 1.1 : 0.9);
      ctx.beginPath();
      ctx.ellipse(lx, ly, rad, rad * 0.72, rng() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = leafPalette[Math.floor(rng() * leafPalette.length)];
      ctx.fill();
    }
  }

  const spread = 0.34 + rng() * 0.22;
  drawRealisticBranch(ctx, endX, endY, len * (0.68 + rng() * 0.12), angle - spread, width * 0.66, depth - 1, rng, leafPalette);
  drawRealisticBranch(ctx, endX, endY, len * (0.68 + rng() * 0.12), angle + spread, width * 0.66, depth - 1, rng, leafPalette);
  if (depth >= 4 && rng() > 0.35) {
    drawRealisticBranch(ctx, endX, endY, len * 0.62, angle + (rng() - 0.5) * 0.2, width * 0.55, depth - 2, rng, leafPalette);
  }
}

function drawPineSilhouette(ctx, baseX, baseY, height, color, rng) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY - height);
  const tiers = 7;
  for (let i = 1; i <= tiers; i++) {
    const ty = baseY - height + (height * i) / tiers;
    const w = (i / tiers) * (height * 0.28) + rng() * 6;
    ctx.lineTo(baseX + w, ty);
    ctx.lineTo(baseX + w * 0.45, ty - height * 0.04);
  }
  ctx.lineTo(baseX + 5, baseY);
  ctx.lineTo(baseX - 5, baseY);
  for (let i = tiers; i >= 1; i--) {
    const ty = baseY - height + (height * i) / tiers;
    const w = (i / tiers) * (height * 0.28) + rng() * 6;
    ctx.lineTo(baseX - w * 0.45, ty - height * 0.04);
    ctx.lineTo(baseX - w, ty);
  }
  ctx.closePath();
  ctx.fill();
}

function rebuildForestLayers() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  farForestBuffer.width = w;
  farForestBuffer.height = h;
  nearForestBuffer.width = w;
  nearForestBuffer.height = h;

  const isNight = htmlEl.getAttribute('data-theme') === 'night';
  const weather = weatherModes[weatherIndex].id;

  const fCtx = farForestBuffer.getContext('2d');
  const nCtx = nearForestBuffer.getContext('2d');
  fCtx.clearRect(0, 0, w, h);
  nCtx.clearRect(0, 0, w, h);

  const rng = mulberry32(4219);

  // Distant mountain ridge + atmospheric pines
  fCtx.fillStyle = isNight ? 'rgba(9, 28, 22, 0.78)' : 'rgba(130, 175, 145, 0.65)';
  fCtx.beginPath();
  fCtx.moveTo(0, h);
  for (let x = 0; x <= w; x += 40) {
    const ridgeY = h * 0.68 + Math.sin(x * 0.005) * 38 + Math.cos(x * 0.012) * 18;
    fCtx.lineTo(x, ridgeY);
  }
  fCtx.lineTo(w, h);
  fCtx.closePath();
  fCtx.fill();

  const pineColor = isNight ? 'rgba(10, 34, 26, 0.85)' : 'rgba(72, 128, 92, 0.62)';
  for (let x = 15; x < w; x += 38) {
    drawPineSilhouette(fCtx, x + (rng() - 0.5) * 18, h * 0.85, 110 + rng() * 110, pineColor, rng);
  }

  // Leaf palette based on theme & weather
  let leafPalette;
  if (weather === 'autumn') {
    leafPalette = isNight
      ? ['rgba(180, 83, 9, 0.72)', 'rgba(217, 119, 6, 0.68)', 'rgba(153, 27, 27, 0.7)', 'rgba(245, 158, 11, 0.58)']
      : ['rgba(217, 119, 6, 0.82)', 'rgba(234, 88, 12, 0.78)', 'rgba(185, 28, 28, 0.75)', 'rgba(250, 204, 21, 0.72)'];
  } else if (isNight) {
    leafPalette = ['rgba(6, 78, 59, 0.75)', 'rgba(16, 185, 129, 0.35)', 'rgba(4, 47, 36, 0.85)', 'rgba(52, 211, 153, 0.25)'];
  } else {
    leafPalette = ['rgba(21, 128, 61, 0.78)', 'rgba(34, 197, 94, 0.58)', 'rgba(20, 83, 45, 0.82)', 'rgba(74, 222, 128, 0.45)'];
  }

  // Realistic branching oak/woodland trees along left, right, and mid-flanks
  const treePositions = [
    { x: w * 0.08, len: Math.min(130, h * 0.19), width: 17, depth: 6 },
    { x: w * 0.92, len: Math.min(138, h * 0.2), width: 18, depth: 6 },
    { x: w * 0.22, len: Math.min(95, h * 0.14), width: 12, depth: 5 },
    { x: w * 0.78, len: Math.min(102, h * 0.15), width: 13, depth: 5 }
  ];

  treePositions.forEach((t) => {
    drawRealisticBranch(nCtx, t.x, h + 10, t.len, -Math.PI / 2 + (rng() - 0.5) * 0.12, t.width, t.depth, rng, leafPalette);
  });
}

function initEcosystemActors() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  stars = Array.from({ length: 95 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h * 0.65,
    r: Math.random() * 1.6 + 0.4,
    phase: Math.random() * Math.PI * 2
  }));

  clouds = Array.from({ length: 5 }, (_, i) => ({
    x: (w / 5) * i,
    y: 45 + Math.random() * 110,
    scale: 0.7 + Math.random() * 0.65,
    speed: 0.18 + Math.random() * 0.22
  }));

  birds = Array.from({ length: 7 }, (_, i) => ({
    x: Math.random() * w,
    y: 70 + Math.random() * (h * 0.28),
    vx: 1.1 + Math.random() * 0.9,
    vy: (Math.random() - 0.5) * 0.25,
    wingPhase: i * 0.9,
    scale: 0.75 + Math.random() * 0.45,
    scatterTimer: 0
  }));

  butterflies = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 0.8,
    phase: Math.random() * Math.PI * 2,
    size: Math.random() * 3.5 + 3,
    hue: Math.random() > 0.5 ? '#fb923c' : '#38bdf8'
  }));

  weatherDrops = Array.from({ length: 85 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    len: Math.random() * 14 + 10,
    speed: Math.random() * 4 + 6,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.06,
    color: ['#f59e0b', '#ea580c', '#dc2626', '#eab308'][Math.floor(Math.random() * 4)]
  }));
}

function resizeAllCanvases() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  [skyCanvas, forestCanvas, wildCanvas].forEach((c) => {
    c.width = w;
    c.height = h;
  });
  rebuildForestLayers();
  initEcosystemActors();
}
window.addEventListener('resize', resizeAllCanvases);
resizeAllCanvases();

function spawnBurst(x, y, color, count = 20, upward = true) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 0.8;
    bursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: upward ? -Math.abs(Math.sin(angle) * speed) - 1.2 : Math.sin(angle) * speed,
      life: 1,
      decay: 0.015 + Math.random() * 0.015,
      size: Math.random() * 3.5 + 2,
      color
    });
  }
}

function renderSkyAndForest(time) {
  const w = skyCanvas.width;
  const h = skyCanvas.height;
  const isNight = htmlEl.getAttribute('data-theme') === 'night';
  const weather = weatherModes[weatherIndex].id;

  // Sky Gradient
  const grad = skyCtx.createLinearGradient(0, 0, 0, h);
  if (isNight) {
    grad.addColorStop(0, '#020807');
    grad.addColorStop(0.55, '#071a14');
    grad.addColorStop(1, '#0c2920');
  } else if (weather === 'rain') {
    grad.addColorStop(0, '#64748b');
    grad.addColorStop(0.6, '#94a3b8');
    grad.addColorStop(1, '#cbd5e1');
  } else {
    grad.addColorStop(0, '#7dd3fc');
    grad.addColorStop(0.5, '#bae6fd');
    grad.addColorStop(1, '#dcfce7');
  }
  skyCtx.fillStyle = grad;
  skyCtx.fillRect(0, 0, w, h);

  // Stars & Moon (Night) or Sun & Sunbeams (Day)
  if (isNight) {
    stars.forEach((s) => {
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.0015 + s.phase));
      skyCtx.fillStyle = `rgba(236, 253, 245, ${twinkle})`;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    });
    // Moon
    const mx = w * 0.82;
    const my = h * 0.18;
    const moonGlow = skyCtx.createRadialGradient(mx, my, 12, mx, my, 110);
    moonGlow.addColorStop(0, 'rgba(236, 253, 245, 0.95)');
    moonGlow.addColorStop(0.25, 'rgba(94, 234, 212, 0.25)');
    moonGlow.addColorStop(1, 'transparent');
    skyCtx.fillStyle = moonGlow;
    skyCtx.beginPath();
    skyCtx.arc(mx, my, 110, 0, Math.PI * 2);
    skyCtx.fill();
  } else if (weather !== 'rain') {
    const sx = w * 0.82;
    const sy = h * 0.16;
    const sunGlow = skyCtx.createRadialGradient(sx, sy, 18, sx, sy, 170);
    sunGlow.addColorStop(0, 'rgba(254, 249, 195, 0.98)');
    sunGlow.addColorStop(0.3, 'rgba(253, 224, 71, 0.35)');
    sunGlow.addColorStop(1, 'transparent');
    skyCtx.fillStyle = sunGlow;
    skyCtx.beginPath();
    skyCtx.arc(sx, sy, 170, 0, Math.PI * 2);
    skyCtx.fill();

    // Volumetric Sunbeams
    skyCtx.save();
    for (let i = 0; i < 4; i++) {
      skyCtx.beginPath();
      skyCtx.moveTo(sx, sy);
      const spreadX = w * (0.15 + i * 0.22) + Math.sin(time * 0.0004 + i) * 30;
      skyCtx.lineTo(spreadX - 80, h);
      skyCtx.lineTo(spreadX + 80, h);
      skyCtx.closePath();
      const beamGrad = skyCtx.createLinearGradient(sx, sy, spreadX, h);
      beamGrad.addColorStop(0, 'rgba(254, 243, 199, 0.14)');
      beamGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
      skyCtx.fillStyle = beamGrad;
      skyCtx.fill();
    }
    skyCtx.restore();
  }

  // Drifting Clouds
  clouds.forEach((c) => {
    c.x += c.speed;
    if (c.x > w + 180) c.x = -180;
    skyCtx.fillStyle = isNight ? 'rgba(30, 58, 50, 0.28)' : 'rgba(255, 255, 255, 0.52)';
    skyCtx.beginPath();
    skyCtx.arc(c.x, c.y, 28 * c.scale, 0, Math.PI * 2);
    skyCtx.arc(c.x + 26 * c.scale, c.y - 10 * c.scale, 34 * c.scale, 0, Math.PI * 2);
    skyCtx.arc(c.x + 58 * c.scale, c.y, 26 * c.scale, 0, Math.PI * 2);
    skyCtx.fill();
  });

  // Forest Canvas with subtle wind sway & mouse parallax
  forestCtx.clearRect(0, 0, w, h);
  const px = (mouse.x / w - 0.5) * 16;
  const windSway = Math.sin(time * 0.0012) * 4;
  forestCtx.drawImage(farForestBuffer, px * 0.4, 0);
  forestCtx.drawImage(nearForestBuffer, px + windSway, 0);
}

function renderWildlifeAndWeather(time) {
  const w = wildCanvas.width;
  const h = wildCanvas.height;
  const isNight = htmlEl.getAttribute('data-theme') === 'night';
  const weather = weatherModes[weatherIndex].id;

  wildCtx.clearRect(0, 0, w, h);

  // 1. Soaring Flock of Birds
  birds.forEach((b) => {
    b.wingPhase += b.scatterTimer > 0 ? 0.36 : 0.14;
    if (b.scatterTimer > 0) b.scatterTimer--;

    b.x += b.vx * (b.scatterTimer > 0 ? 2.6 : 1);
    b.y += b.vy + Math.sin(time * 0.002 + b.wingPhase) * 0.2;
    if (b.x > w + 40) {
      b.x = -40;
      b.y = 60 + Math.random() * (h * 0.28);
    }

    const flap = Math.sin(b.wingPhase) * 8 * b.scale;
    wildCtx.save();
    wildCtx.translate(b.x, b.y);
    wildCtx.strokeStyle = isNight ? '#cbd5e1' : '#1e293b';
    wildCtx.lineWidth = 2.2 * b.scale;
    wildCtx.lineCap = 'round';
    wildCtx.beginPath();
    wildCtx.moveTo(-12 * b.scale, -flap);
    wildCtx.quadraticCurveTo(-5 * b.scale, -4 * b.scale, 0, 0);
    wildCtx.quadraticCurveTo(5 * b.scale, -4 * b.scale, 12 * b.scale, -flap);
    wildCtx.stroke();
    wildCtx.restore();
  });

  // 2. Butterflies (Day) or Bioluminescent Fireflies (Night)
  butterflies.forEach((f) => {
    const dx = f.x - mouse.x;
    const dy = f.y - mouse.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 110 && dist > 0) {
      f.x += (dx / dist) * 2.4;
      f.y += (dy / dist) * 2.4;
    }

    f.phase += 0.15;
    f.x += f.vx + Math.sin(time * 0.001 + f.phase) * 0.4;
    f.y += f.vy + Math.cos(time * 0.0012 + f.phase) * 0.35;

    if (f.x < 0) f.x = w;
    if (f.x > w) f.x = 0;
    if (f.y < 0) f.y = h;
    if (f.y > h) f.y = 0;

    if (isNight) {
      const glow = 0.45 + 0.55 * Math.sin(f.phase * 0.4);
      wildCtx.beginPath();
      wildCtx.arc(f.x, f.y, f.size * 0.9, 0, Math.PI * 2);
      wildCtx.fillStyle = `rgba(94, 234, 212, ${glow})`;
      wildCtx.shadowColor = '#5eead4';
      wildCtx.shadowBlur = 10;
      wildCtx.fill();
      wildCtx.shadowBlur = 0;
    } else {
      const wingW = Math.abs(Math.sin(f.phase)) * f.size * 1.4 + 1.5;
      wildCtx.save();
      wildCtx.translate(f.x, f.y);
      wildCtx.fillStyle = f.hue;
      wildCtx.beginPath();
      wildCtx.ellipse(-wingW * 0.5, 0, wingW, f.size * 0.9, -0.3, 0, Math.PI * 2);
      wildCtx.ellipse(wingW * 0.5, 0, wingW, f.size * 0.9, 0.3, 0, Math.PI * 2);
      wildCtx.fill();
      wildCtx.restore();
    }
  });

  // 3. Weather Particles (Rain or Autumn Leaves)
  if (weather === 'rain') {
    wildCtx.strokeStyle = isNight ? 'rgba(165, 243, 252, 0.38)' : 'rgba(226, 232, 240, 0.65)';
    wildCtx.lineWidth = 1.4;
    weatherDrops.forEach((d) => {
      d.x -= 1.8;
      d.y += d.speed * 1.8;
      if (d.y > h) {
        d.y = -20;
        d.x = Math.random() * (w + 150);
      }
      wildCtx.beginPath();
      wildCtx.moveTo(d.x, d.y);
      wildCtx.lineTo(d.x - 4, d.y + d.len);
      wildCtx.stroke();
    });
  } else if (weather === 'autumn') {
    weatherDrops.forEach((d) => {
      d.rot += d.spin;
      d.x += Math.sin(time * 0.002 + d.rot) * 1.1;
      d.y += d.speed * 0.28;
      if (d.y > h) {
        d.y = -15;
        d.x = Math.random() * w;
      }
      wildCtx.save();
      wildCtx.translate(d.x, d.y);
      wildCtx.rotate(d.rot);
      wildCtx.fillStyle = d.color;
      wildCtx.beginPath();
      wildCtx.ellipse(0, 0, 7, 3.8, 0, 0, Math.PI * 2);
      wildCtx.fill();
      wildCtx.restore();
    });
  }

  // 4. Interactive Particle Bursts (spores, petals, campfire embers)
  for (let i = bursts.length - 1; i >= 0; i--) {
    const p = bursts[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    wildCtx.globalAlpha = p.life;
    wildCtx.fillStyle = p.color;
    wildCtx.beginPath();
    wildCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    wildCtx.fill();
    wildCtx.globalAlpha = 1;
  }
}

function mainLoop(time) {
  renderSkyAndForest(time);
  renderWildlifeAndWeather(time);
  requestAnimationFrame(mainLoop);
}
requestAnimationFrame(mainLoop);

// Global mouse & sky-bird click interactions
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
});

function scatterBirds(cx, cy) {
  birds.forEach((b) => {
    b.scatterTimer = 55;
    b.vy = (Math.random() - 0.5) * 2.2;
  });
  playBirdChirp(false);
  spawnBurst(cx, cy, '#fef08a', 14, false);
  spotWildlife('flock', '🐦 The forest flock sang and swooped across the canopy!');
}

document.addEventListener('click', (e) => {
  // Check if user clicked near any flying bird
  for (const b of birds) {
    if (Math.hypot(e.clientX - b.x, e.clientY - b.y) < 42) {
      scatterBirds(b.x, b.y);
      return;
    }
  }
});

document.getElementById('call-birds-btn').addEventListener('click', (e) => {
  const rect = e.target.getBoundingClientRect();
  scatterBirds(rect.left + rect.width / 2, rect.top);
});

// --- 5. INTERACTIVE POND & KOI FISH ---
const pondCanvas = document.getElementById('pond-canvas');
const pondCtx = pondCanvas.getContext('2d');
let pondRipples = [];
let pondMouse = { x: -1, y: -1 };

const koiFish = Array.from({ length: 4 }, (_, i) => ({
  x: 120 + i * 130,
  y: 120 + (i % 2) * 75,
  angle: Math.random() * Math.PI * 2,
  speed: 1.1 + i * 0.18,
  color: i % 2 === 0 ? '#f97316' : '#f8fafc',
  spot: i % 2 === 0 ? '#fef08a' : '#ef4444'
}));

function resizePond() {
  const parent = pondCanvas.parentElement;
  pondCanvas.width = parent.clientWidth;
  pondCanvas.height = parent.clientHeight;
}
window.addEventListener('resize', resizePond);
resizePond();

pondCanvas.addEventListener('mousemove', (e) => {
  const rect = pondCanvas.getBoundingClientRect();
  pondMouse.x = e.clientX - rect.left;
  pondMouse.y = e.clientY - rect.top;
  if (Math.random() > 0.65) {
    pondRipples.push({ x: pondMouse.x, y: pondMouse.y, r: 4, alpha: 0.75 });
  }
});

pondCanvas.addEventListener('click', (e) => {
  const rect = pondCanvas.getBoundingClientRect();
  const rx = e.clientX - rect.left;
  const ry = e.clientY - rect.top;
  pondRipples.push({ x: rx, y: ry, r: 6, alpha: 0.95 });
  pondRipples.push({ x: rx, y: ry, r: 16, alpha: 0.65 });
  spotWildlife('pond', '🐟 You rippled the woodland pond—the koi swam closer!');
});

function animatePond(time) {
  const w = pondCanvas.width;
  const h = pondCanvas.height;
  const isNight = htmlEl.getAttribute('data-theme') === 'night';

  pondCtx.clearRect(0, 0, w, h);

  // Draw reflective pond ellipse in center of glade
  const cx = w * 0.5;
  const cy = h * 0.58;
  const rx = w * 0.34;
  const ry = h * 0.36;

  const waterGrad = pondCtx.createRadialGradient(cx, cy, 15, cx, cy, rx);
  waterGrad.addColorStop(0, isNight ? 'rgba(13, 148, 136, 0.55)' : 'rgba(56, 189, 248, 0.6)');
  waterGrad.addColorStop(0.75, isNight ? 'rgba(15, 76, 68, 0.7)' : 'rgba(14, 116, 144, 0.58)');
  waterGrad.addColorStop(1, 'rgba(6, 30, 24, 0.08)');

  pondCtx.save();
  pondCtx.beginPath();
  pondCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  pondCtx.fillStyle = waterGrad;
  pondCtx.fill();
  pondCtx.clip();

  // Swimming Koi Fish
  koiFish.forEach((fish, idx) => {
    if (pondMouse.x > 0) {
      const targetAngle = Math.atan2(pondMouse.y - fish.y, pondMouse.x - fish.x);
      let diff = targetAngle - fish.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      fish.angle += diff * 0.02;
    } else {
      fish.angle += Math.sin(time * 0.001 + idx) * 0.02;
    }

    fish.x += Math.cos(fish.angle) * fish.speed;
    fish.y += Math.sin(fish.angle) * fish.speed;

    // Keep inside pond
    const normDist = ((fish.x - cx) / (rx * 0.82)) ** 2 + ((fish.y - cy) / (ry * 0.82)) ** 2;
    if (normDist > 1) {
      fish.angle = Math.atan2(cy - fish.y, cx - fish.x);
    }

    pondCtx.save();
    pondCtx.translate(fish.x, fish.y);
    pondCtx.rotate(fish.angle);
    const tailWag = Math.sin(time * 0.01 + idx) * 5;
    // Tail
    pondCtx.fillStyle = fish.color;
    pondCtx.beginPath();
    pondCtx.moveTo(-12, 0);
    pondCtx.lineTo(-22, -6 + tailWag);
    pondCtx.lineTo(-22, 6 + tailWag);
    pondCtx.closePath();
    pondCtx.fill();
    // Body
    pondCtx.beginPath();
    pondCtx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2);
    pondCtx.fill();
    pondCtx.fillStyle = fish.spot;
    pondCtx.beginPath();
    pondCtx.arc(3, 0, 3.2, 0, Math.PI * 2);
    pondCtx.fill();
    pondCtx.restore();
  });

  // Lily pads
  [
    { x: cx - rx * 0.45, y: cy - ry * 0.25, r: 16 },
    { x: cx + rx * 0.42, y: cy + ry * 0.2, r: 14 }
  ].forEach((pad) => {
    pondCtx.fillStyle = isNight ? '#115e59' : '#22c55e';
    pondCtx.beginPath();
    pondCtx.arc(pad.x, pad.y, pad.r, 0.25, Math.PI * 2 - 0.25);
    pondCtx.lineTo(pad.x, pad.y);
    pondCtx.fill();
  });

  // Water Ripples
  for (let i = pondRipples.length - 1; i >= 0; i--) {
    const rp = pondRipples[i];
    rp.r += 1.4;
    rp.alpha -= 0.016;
    if (rp.alpha <= 0) {
      pondRipples.splice(i, 1);
      continue;
    }
    pondCtx.strokeStyle = `rgba(224, 242, 254, ${rp.alpha})`;
    pondCtx.lineWidth = 1.6;
    pondCtx.beginPath();
    pondCtx.ellipse(rp.x, rp.y, rp.r * 1.4, rp.r * 0.85, 0, 0, Math.PI * 2);
    pondCtx.stroke();
  }

  pondCtx.restore();
  requestAnimationFrame(animatePond);
}
requestAnimationFrame(animatePond);

// --- 6. INTERACTIVE CREATURES & PROPS ---
const perchedBird = document.getElementById('interactive-bird');
perchedBird.addEventListener('click', () => {
  perchedBird.classList.remove('chirping');
  void perchedBird.offsetWidth;
  perchedBird.classList.add('chirping');
  const isNight = htmlEl.getAttribute('data-theme') === 'night';
  playBirdChirp(isNight);
  const rect = perchedBird.getBoundingClientRect();
  spawnBurst(rect.left + 20, rect.top + 20, '#fef08a', 15, true);
  spotWildlife('owl', isNight ? '🦉 The woodland owl hooted from the oak branch!' : '🐦 The perched songbird whistled a bright melody!');
});

const deerEl = document.getElementById('interactive-deer');
deerEl.addEventListener('click', () => {
  deerEl.classList.toggle('alert');
  const rect = deerEl.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fde68a', 16, true);
  spotWildlife('deer', '🦌 The woodland deer perked its ears in the clearing!');
});

const foxEl = document.getElementById('interactive-fox');
foxEl.addEventListener('click', () => {
  foxEl.classList.add('bounding');
  const rect = foxEl.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fb923c', 16, true);
  setTimeout(() => foxEl.classList.remove('bounding'), 900);
  spotWildlife('fox', '🦊 The red fox bounded gracefully across the moss!');
});

document.querySelector('[data-creature="mushrooms"]').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  btn.classList.add('glowing');
  const rect = btn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 20, '#5eead4', 24, true);
  setTimeout(() => btn.classList.remove('glowing'), 1400);
  spotWildlife('mushrooms', '🍄 Bioluminescent mushrooms released glowing spores!');
});

document.querySelector('[data-creature="wildflowers"]').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  btn.classList.remove('bloom-pulse');
  void btn.offsetWidth;
  btn.classList.add('bloom-pulse');
  const rect = btn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 20, '#f472b6', 18, true);
  showToast('🌸 Glade wildflowers bloomed and scattered petals!');
});

const campfireBtn = document.getElementById('interactive-campfire');
campfireBtn.addEventListener('click', () => {
  campfireBtn.classList.add('stoked');
  playFireCrackle();
  const rect = campfireBtn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 45, '#fb923c', 28, true);
  setTimeout(() => campfireBtn.classList.remove('stoked'), 1100);
  spotWildlife('campfire', '🔥 You stoked the campfire—warm embers drifted into the night!');
});

// --- 7. LIVING SCROLL VINE ---
const vinePath = document.getElementById('vine-path');
const vineLength = vinePath ? vinePath.getTotalLength() : 0;
if (vinePath) {
  vinePath.style.strokeDasharray = vineLength;
  vinePath.style.strokeDashoffset = vineLength;
}

function updateScrollVine() {
  if (!vinePath) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  vinePath.style.strokeDashoffset = vineLength * (1 - progress);

  document.querySelectorAll('.vine-leaf, .vine-blossom').forEach((el) => {
    const threshold = parseFloat(el.dataset.at || 0);
    el.classList.toggle('bloomed', progress >= threshold);
  });
}
window.addEventListener('scroll', updateScrollVine, { passive: true });
updateScrollVine();

// --- 8. ROOTS TIMELINE ---
const rootDetail = document.getElementById('root-detail');
function renderMilestone(id) {
  const data = milestones[id];
  if (!data) return;
  rootDetail.innerHTML = `
    <div class="detail-header-row">
      <span class="section-tag" style="margin-bottom:0">${data.tag}</span>
      <span class="detail-badge-chip">${data.badge}</span>
    </div>
    <h3>${data.title}</h3>
    <p class="detail-subtitle">${data.subtitle}</p>
    <ul class="detail-points">${data.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>
  `;
}

document.querySelectorAll('.root-node').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.root-node').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderMilestone(btn.dataset.target);
  });
});
renderMilestone('node-btech');

// --- 9. TERRARIUM SKILLS ---
const skillsGrid = document.getElementById('skills-grid');
function renderSkills(filter = 'all') {
  const list = filter === 'all' ? skills : skills.filter((s) => s.cat === filter);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <div class="skill-card liquid-glass" role="button" tabindex="0">
        <div class="skill-top">
          <span class="skill-icon-orb">${s.icon}</span>
          <span class="skill-level-pill">${s.level}%</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="vine-meter" title="Growth level ${s.level}%">
          <div class="vine-fill" style="width: ${s.level}%"></div>
        </div>
      </div>
    `
    )
    .join('');

  skillsGrid.querySelectorAll('.skill-card').forEach((card) => {
    card.addEventListener('click', () => {
      const rect = card.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 24, '#4ade80', 14, true);
    });
  });
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.filter);
  });
});
renderSkills();

// --- 10. 3D TILT CARDS & PROJECT MODAL ---
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('[data-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const p = projectsData[btn.dataset.open];
    if (!p) return;
    document.getElementById('modal-badge').textContent = p.badge;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-desc').textContent = p.desc;
    document.getElementById('modal-highlights').innerHTML = p.highlights
      .map((h) => `<li>${h}</li>`)
      .join('');
    modal.hidden = false;
  });
});

modalClose.addEventListener('click', () => (modal.hidden = true));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});

// --- 11. CONTACT FORM & PRINT ---
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('form-status').textContent =
    '🔥 Signal received! Thanks for reaching out to Kanishkar K.';
  const rect = e.target.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fbbf24', 22, true);
  e.target.reset();
});

document.getElementById('print-resume').addEventListener('click', () => {
  window.print();
});

// --- 12. REAL-TIME LIQUID GLASS SPECULAR CAUSTICS ---
document.addEventListener('pointermove', (e) => {
  const panel = e.target.closest('.liquid-glass');
  if (!panel) return;
  const rect = panel.getBoundingClientRect();
  panel.style.setProperty('--glass-x', `${e.clientX - rect.left}px`);
  panel.style.setProperty('--glass-y', `${e.clientY - rect.top}px`);
}, { passive: true });
