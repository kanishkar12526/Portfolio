// ==========================================================
// KANISHKAR K — BIOLUMINESCENT LIVING FOREST & PORTFOLIO
// ==========================================================

// --- 0. MONOCHROME LUCIDE SVG ICON HELPER (16px, 1.75px stroke) ---
const LUCIDE_PATHS = {
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
  bird: '<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
  trees: '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  footprints: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
  wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  waves: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  volumeOn: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  volumeOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
  menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>',
  link: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'
};

function iconSvg(name) {
  const path = LUCIDE_PATHS[name] || LUCIDE_PATHS.sparkles;
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
}

// --- 1. GROWTH RING INSPECTOR, SKILLS & CASE STUDIES DATA ---
const milestones = {
  'node-btech': {
    ringIndex: 0,
    tag: 'Education • Present',
    badge: '8.89 CGPA',
    title: 'B.Tech in Information Technology',
    subtitle: 'Nandha College of Technology, Erode • 2nd Year Undergraduate',
    metrics: [
      { label: 'Standing', value: '8.89 CGPA' },
      { label: 'Duration', value: '2nd Year (Active)' },
      { label: 'Focus', value: 'DSA & Systems' }
    ],
    points: [
      'Maintaining an 8.89 CGPA across core computer science, data structures, and object-oriented programming coursework.',
      'Applying classroom logic to live systems including emergency response workflows and hackathon builds.'
    ],
    credential: 'VERIFIED ACADEMIC RECORD • NANDHA COLLEGE OF TECHNOLOGY, ERODE'
  },
  'node-hack': {
    ringIndex: 1,
    tag: 'Hackathon • 1st Place',
    badge: '1st Place Winner',
    title: 'KSR College of Engineering Hackathon',
    subtitle: 'Winning Build: Medmitra — Smart Medication Adherence System',
    metrics: [
      { label: 'Award', value: '1st Place' },
      { label: 'Build Time', value: '24-Hour Sprint' },
      { label: 'Role', value: 'Lead & UI/Logic' }
    ],
    points: [
      'Architected and delivered Medmitra within a strict hackathon sprint to solve daily prescription adherence.',
      'Led ideation, state scheduling logic, and final pitch demonstration.'
    ],
    credential: '1ST PLACE HACKATHON WINNER • KSR COLLEGE OF ENGINEERING'
  },
  'node-nptel': {
    ringIndex: 2,
    tag: 'Certifications • 2× NPTEL',
    badge: 'Elite + Silver',
    title: '2× NPTEL Elite + Silver Certifications',
    subtitle: 'Python Programming (85%) & IIT Roorkee EV / Grid Integration (80%)',
    metrics: [
      { label: 'Python (Joy)', value: '85% • Elite+Silver' },
      { label: 'EV & Grid (IITR)', value: '80% • Elite+Silver' },
      { label: 'Issuing Body', value: 'NPTEL / IIT Roorkee' }
    ],
    points: [
      'The Joy of Computing using Python (85%): Computational problem solving, recursion, and clean scripting.',
      'Electric Vehicle: Its Components, Charging Infrastructure & Grid Integration Solution (80%, IIT Roorkee): EV powertrains & grid infrastructure.'
    ],
    credential: '2× VERIFIED NPTEL ELITE + SILVER CREDENTIALS (85% & 80%)'
  },
  'node-samsung': {
    ringIndex: 3,
    tag: 'Industry Exposure',
    badge: 'Industrial Visit',
    title: 'Samsung Manufacturing Unit Industrial Visit',
    subtitle: 'Production Engineering, Quality Assurance & Automated Workflows',
    metrics: [
      { label: 'Organization', value: 'Samsung Unit' },
      { label: 'Domain', value: 'Manufacturing Ops' },
      { label: 'Takeaway', value: 'Scale & QA' }
    ],
    points: [
      'Observed high-precision electronics assembly, real-time factory telemetry, and strict quality control pipelines.',
      'Gained practical perspective on how software monitoring interfaces with large-scale hardware manufacturing.'
    ],
    credential: 'INDUSTRIAL VISIT • SAMSUNG MANUFACTURING UNIT'
  }
};

const skills = [
  { name: 'Python', cat: 'language', icon: 'terminal', level: 90, desc: 'Automation, rapid prototyping & NPTEL Elite+Silver (85%).' },
  { name: 'Java', cat: 'language', icon: 'coffee', level: 84, desc: 'Object-oriented systems & algorithmic problem solving.' },
  { name: 'C / C++', cat: 'language', icon: 'cpu', level: 85, desc: 'Memory-efficient structures & competitive DSA foundations.' },
  { name: 'JavaScript', cat: 'language', icon: 'code', level: 82, desc: 'Interactive web applications, Canvas 2D & Web Audio API.' },
  { name: 'HTML5 & CSS3', cat: 'web', icon: 'layout', level: 88, desc: 'Semantic structure, liquid-glass design & responsive grids.' },
  { name: 'Leadership Skills', cat: 'core', icon: 'compass', level: 90, desc: 'Driving hackathon sprints from architecture to winning demo.' },
  { name: 'Logical Thinking', cat: 'core', icon: 'brain', level: 92, desc: 'Structured debugging & LeetCode/CodeVita complexity analysis.' }
];

const caseStudies = {
  cow: {
    badge: 'Emergency Systems • Architecture',
    title: 'Disaster-Rescue Portable Mobile Network (COW)',
    subtitle: 'Emergency Connectivity & Rapid Rescue Coordination System',
    problem: 'Natural disasters frequently sever local cellular towers right when emergency responders need victim locations, triage alerts, and dispatch coordination most.',
    architecture: 'Designed a portable Cell-on-Wheels (COW) relay workflow paired with a lightweight web telemetry dashboard. Local nodes broadcast status beacons across emergency relays to a central relief map for rapid rescue routing.',
    stack: ['Python', 'Web Telemetry', 'Emergency Mesh Concept', 'HTML5 / CSS3'],
    impact: [
      'Minimizes communication blackout delays in disaster-struck regions.',
      'Consolidates SOS victim coordinates and available rescue supply units in one view.'
    ],
    links: [{ label: 'Explore Code on GitHub', url: 'https://github.com/kanishkar12526' }]
  },
  algo: {
    badge: 'Algorithms • ID: kanishkar12526',
    title: 'TCS CodeVita & LeetCode Algorithmic Engine',
    subtitle: 'Competitive Programming & Complexity Optimization',
    problem: 'Real-world systems and technical interviews demand optimal time and space bounds under tight constraints rather than brute-force approaches.',
    architecture: 'Maintains a structured library of graph traversal (BFS/DFS, shortest paths), dynamic programming states, and greedy heuristics implemented across Java, Python, and C++.',
    stack: ['Java', 'Python', 'C++', 'Graph Theory', 'Dynamic Programming'],
    impact: [
      'Consistent daily problem-solving discipline on LeetCode (ID: kanishkar12526).',
      'Directly strengthens architecture decisions in hackathon and emergency routing apps.'
    ],
    links: [{ label: 'View LeetCode Profile', url: 'https://leetcode.com/u/kanishkar12526/' }]
  },
  medmitra: {
    badge: '1st Place • KSR College of Engineering Hackathon',
    title: 'Medmitra — Medication Adherence System',
    subtitle: 'Patient-Centric Dosage Scheduler & Caregiver Alert App',
    problem: 'Elderly patients and multi-prescription caregivers frequently miss or confuse dosage windows, leading to preventable health complications.',
    architecture: 'Built an accessible, high-contrast reminder engine with time-slotted medication queues, visual confirmation states, and instant schedule tracking delivered in a 24-hour hackathon sprint.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Healthcare UX'],
    impact: [
      'Awarded 1st Place at the KSR College of Engineering Hackathon.',
      'Validated for intuitive readability and rapid onboarding for non-technical users.'
    ],
    links: [{ label: 'View Portfolio Project', url: 'https://github.com/kanishkar12526' }]
  },
  uilab: {
    badge: 'Frontend Craft • Graphics',
    title: 'Liquid-Glass & Interactive UI Lab',
    subtitle: 'Optical Glassmorphism, HiDPI Canvas & Web Audio Synthesis',
    problem: 'Standard dark resumes often feel static or trade away legibility when layered over rich visual artwork.',
    architecture: 'Engineered a multi-canvas HiDPI graphics stack (sky, recursive botanical trees, wildlife) paired with feathered gradient masks, WCAG-tuned frosted glass rims, and zero-dependency Web Audio sound synthesis.',
    stack: ['HTML5 Canvas 2D', 'Modern CSS', 'Vanilla JS', 'Web Audio API'],
    impact: [
      'Delivers smooth 60fps interactive visuals across desktop and mobile with strict prefers-reduced-motion compliance.',
      'Combines spotlight Ctrl+K navigation with a single-page ATS print stylesheet.'
    ],
    links: [{ label: 'View Source on GitHub', url: 'https://github.com/kanishkar12526' }]
  }
};

// --- 2. WILDLIFE FIELD GUIDE (8 SECRETS) & TOAST ---
const secretsCatalog = [
  { key: 'flock', icon: 'bird', name: 'Soaring Canopy Flock', clue: 'Tap sky birds or Call Flock in Ecosystem' },
  { key: 'owl', icon: 'feather', name: 'Oak Branch Owl / Bird', clue: 'Tap the bird perched on the top-left branch' },
  { key: 'squirrel', icon: 'trees', name: 'Tree Hollow Squirrel', clue: 'Tap a tall tree or the mossy stump hollow' },
  { key: 'sky', icon: 'sparkles', name: 'Sky Wish', clue: 'Tap open sky or Sky Wish in Ecosystem' },
  { key: 'deer', icon: 'footprints', name: 'Woodland Deer', clue: 'Click the spotted deer in the Glade' },
  { key: 'fox', icon: 'wind', name: 'Red Fox', clue: 'Click the red fox in the Glade' },
  { key: 'pond', icon: 'waves', name: 'Pond Koi Ripples', clue: 'Tap or glide across the reflective pond' },
  { key: 'fire', icon: 'flame', name: 'Mushrooms & Campfire', clue: 'Click forest mushrooms or stoke the fire' }
];

const discovered = new Set();
const ecoToggleBtn = document.getElementById('ecosystem-toggle');
const hudCount = document.getElementById('hud-count');
const guideListEl = document.getElementById('guide-list');
const guideProgressLabel = document.getElementById('guide-progress-label');
const toastEl = document.getElementById('eco-toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}

function renderFieldGuide() {
  if (!guideListEl) return;
  if (guideProgressLabel) {
    guideProgressLabel.textContent = `${discovered.size} / ${secretsCatalog.length}`;
  }
  guideListEl.innerHTML = secretsCatalog
    .map((s) => {
      const found = discovered.has(s.key);
      return `
        <li class="guide-item ${found ? 'found' : ''}">
          <span class="icon-slot">${iconSvg(found ? s.icon : 'lock')}</span>
          <div>
            <strong>${found ? s.name : 'Undiscovered Secret'}</strong>
            <small>${found ? 'Discovered' : s.clue}</small>
          </div>
        </li>
      `;
    })
    .join('');
}

function spotWildlife(key, message) {
  if (!discovered.has(key)) {
    discovered.add(key);
    hudCount.textContent = `${discovered.size}/${secretsCatalog.length}`;
    if (discovered.size === secretsCatalog.length) {
      ecoToggleBtn.classList.add('guardian');
      showToast('All 8 forest secrets discovered! Guardian badge unlocked.');
      spawnBurst(viewW * 0.5, viewH * 0.4, '#fbbf24', 34, false);
      spawnBurst(viewW * 0.5, viewH * 0.4, '#5eead4', 26, true);
    } else {
      showToast(`Discovered: ${message}`);
    }
    renderFieldGuide();
  } else {
    showToast(message);
  }
}

renderFieldGuide();

// --- 3. DISPLAY MODES (NIGHT / DAY / FOCUS), SEASONS, BLUR SLIDER & AUDIO ---
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

let currentMode = localStorage.getItem('eco-display-mode') || 'night';
const modeOrder = ['night', 'day', 'focus'];

function setDisplayMode(mode, shouldRebuild = true, notify = false) {
  currentMode = modeOrder.includes(mode) ? mode : 'night';
  htmlEl.setAttribute('data-theme', currentMode);
  localStorage.setItem('eco-display-mode', currentMode);

  const iconMap = { night: 'moon', day: 'sun', focus: 'eye' };
  const labelMap = { night: 'Night', day: 'Day', focus: 'Focus' };
  const toastMap = { night: 'Bioluminescent Night', day: 'Daylight Forest', focus: 'Recruiter Focus Mode' };

  themeIcon.innerHTML = iconSvg(iconMap[currentMode]);
  themeLabel.textContent = labelMap[currentMode];

  if (themeMeta) {
    themeMeta.setAttribute('content', currentMode === 'day' ? '#a8c2ad' : '#06120f');
  }
  document.querySelectorAll('[data-theme-pref]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.themePref === currentMode);
  });

  if (shouldRebuild && typeof rebuildForestLayers === 'function') {
    rebuildForestLayers();
    if (prefersReducedMotion) {
      renderSkyAndForest(0);
      animatePond(0);
    }
  }
  if (notify) showToast(`Display: ${toastMap[currentMode]}`);
}

themeBtn.addEventListener('click', () => {
  const next = modeOrder[(modeOrder.indexOf(currentMode) + 1) % modeOrder.length];
  setDisplayMode(next, true, true);
});

document.querySelectorAll('[data-theme-pref]').forEach((btn) => {
  btn.addEventListener('click', () => setDisplayMode(btn.dataset.themePref, true, true));
});

// Seasons Engine
const seasons = [
  { id: 'spring', label: 'Spring' },
  { id: 'summer', label: 'Summer' },
  { id: 'monsoon', label: 'Monsoon' },
  { id: 'autumn', label: 'Autumn' },
  { id: 'winter', label: 'Winter' }
];
let seasonIndex = 0;
const autoSeasonCheckbox = document.getElementById('auto-season-toggle');

function setSeason(idx, notify = false, shouldRebuild = true) {
  seasonIndex = (idx + seasons.length) % seasons.length;
  const s = seasons[seasonIndex];
  htmlEl.setAttribute('data-weather', s.id);
  document.querySelectorAll('[data-season]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.season === s.id);
  });
  if (shouldRebuild && typeof rebuildForestLayers === 'function') {
    rebuildForestLayers();
    if (prefersReducedMotion) {
      renderSkyAndForest(0);
      renderWildlifeAndWeather(0);
    }
  }
  updateAmbientAudioFilter();
  if (notify) showToast(`Season shifted to ${s.label}`);
}

document.querySelectorAll('[data-season]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = seasons.findIndex((s) => s.id === btn.dataset.season);
    if (idx !== -1) setSeason(idx, true);
  });
});

let seasonTimer = null;
function resetSeasonTimer() {
  clearInterval(seasonTimer);
  if (autoSeasonCheckbox && autoSeasonCheckbox.checked && !prefersReducedMotion) {
    seasonTimer = setInterval(() => {
      if (currentMode !== 'focus') setSeason(seasonIndex + 1, false);
    }, 28000);
  }
}
if (autoSeasonCheckbox) autoSeasonCheckbox.addEventListener('change', resetSeasonTimer);

// Ecosystem Popover & Live Liquid Glass Blur Slider
const ecoPanel = document.getElementById('ecosystem-panel');
const ecoClose = document.getElementById('ecosystem-close');
const blurSlider = document.getElementById('glass-blur-slider');
const blurValEl = document.getElementById('blur-value');

const savedBlur = localStorage.getItem('eco-glass-blur') || '20';
htmlEl.style.setProperty('--glass-blur', `${savedBlur}px`);
if (blurSlider && blurValEl) {
  blurSlider.value = savedBlur;
  blurValEl.textContent = `${savedBlur}px`;
  blurSlider.addEventListener('input', (e) => {
    const v = e.target.value;
    htmlEl.style.setProperty('--glass-blur', `${v}px`);
    blurValEl.textContent = `${v}px`;
    localStorage.setItem('eco-glass-blur', v);
  });
}

if (ecoToggleBtn && ecoPanel) {
  ecoToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !ecoPanel.hidden;
    ecoPanel.hidden = isOpen;
    ecoToggleBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  ecoClose.addEventListener('click', () => {
    ecoPanel.hidden = true;
    ecoToggleBtn.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('click', (e) => {
    if (!ecoPanel.hidden && !ecoPanel.contains(e.target) && !ecoToggleBtn.contains(e.target)) {
      ecoPanel.hidden = true;
      ecoToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// Mobile Quick Navigation Drawer
const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');
const mobileDrawer = document.getElementById('mobile-drawer');

if (mobileMenuBtn && mobileDrawer) {
  const closeDrawer = () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuIcon.innerHTML = iconSvg('menu');
  };
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    mobileMenuIcon.innerHTML = iconSvg(isOpen ? 'menu' : 'x');
  });
  mobileDrawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));
  document.addEventListener('click', (e) => {
    if (!mobileDrawer.hidden && !mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      closeDrawer();
    }
  });
}

// Synthesized Web Audio (Strictly Muted by Default — Smooth Fade-In Only on Click)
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
  const isMonsoon = seasons[seasonIndex].id === 'monsoon';
  ambientFilter.frequency.setTargetAtTime(isMonsoon ? 1150 : 320, audioCtx.currentTime, 0.35);
}

function toggleSound() {
  initAudioIfNeeded();
  const now = audioCtx.currentTime;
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
    ambientGain.gain.setValueAtTime(0.0001, now);
    ambientGain.gain.linearRampToValueAtTime(0.04, now + 0.6);

    noise.connect(ambientFilter);
    ambientFilter.connect(ambientGain);
    ambientGain.connect(audioCtx.destination);
    noise.start(0);
    isAudioOn = true;
    soundIcon.innerHTML = iconSvg('volumeOn');
    soundBtn.setAttribute('aria-pressed', 'true');
    showToast('Nature soundscape active');
  } else {
    isAudioOn = !isAudioOn;
    ambientGain.gain.cancelScheduledValues(now);
    ambientGain.gain.setTargetAtTime(isAudioOn ? 0.04 : 0, now, 0.25);
    soundIcon.innerHTML = iconSvg(isAudioOn ? 'volumeOn' : 'volumeOff');
    soundBtn.setAttribute('aria-pressed', String(isAudioOn));
    showToast(isAudioOn ? 'Soundscape unmuted' : 'Soundscape muted');
  }
}

soundBtn.addEventListener('click', toggleSound);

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
    gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
  } else {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(2450, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1900, now + 0.17);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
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
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

setDisplayMode(currentMode, false, false);
setSeason(0, false, false);

// --- 4. SKY, BOTANICAL PROCEDURAL TREES & WILDLIFE CANVASES ---
const skyCanvas = document.getElementById('sky-canvas');
const skyCtx = skyCanvas.getContext('2d');
const forestCanvas = document.getElementById('forest-canvas');
const forestCtx = forestCanvas.getContext('2d');
const wildCanvas = document.getElementById('wildlife-canvas');
const wildCtx = wildCanvas.getContext('2d');

const farForestBuffer = document.createElement('canvas');
const nearForestBuffer = document.createElement('canvas');

const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
let stars = [];
let clouds = [];
let birds = [];
let butterflies = [];
let weatherDrops = [];
let bursts = [];
let shootingStars = [];
let treeAnchors = [];
let treeShakePower = 0;

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawBotanicalLeafCluster(ctx, x, y, count, radius, rng, colors) {
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2;
    const dist = rng() * radius;
    const lx = x + Math.cos(angle) * dist;
    const ly = y + Math.sin(angle) * dist * 0.72;
    const len = 7 + rng() * 9;
    const wid = 3 + rng() * 4;
    const rot = rng() * Math.PI * 2;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.quadraticCurveTo(0, -wid, len * 0.5, 0);
    ctx.quadraticCurveTo(0, wid, -len * 0.5, 0);
    ctx.fill();
    ctx.restore();
  }
}

function drawRootFlares(ctx, baseX, baseY, width, rng, isNight) {
  for (let r = -2; r <= 2; r++) {
    const spreadX = baseX + r * (width * 0.95) + (rng() - 0.5) * 6;
    ctx.beginPath();
    ctx.moveTo(baseX + r * (width * 0.2), baseY - 24);
    ctx.quadraticCurveTo(baseX + r * (width * 0.55), baseY - 4, spreadX, baseY + 12);
    ctx.lineWidth = Math.max(3, width * (0.45 - Math.abs(r) * 0.08));
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#24160d';
    ctx.stroke();
  }
  const mossGrad = ctx.createRadialGradient(baseX, baseY + 6, 4, baseX, baseY + 6, width * 2.8);
  mossGrad.addColorStop(0, isNight ? 'rgba(20, 83, 45, 0.72)' : 'rgba(34, 197, 94, 0.55)');
  mossGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = mossGrad;
  ctx.beginPath();
  ctx.ellipse(baseX, baseY + 6, width * 2.8, 18, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawRealisticBranch(ctx, x, y, len, angle, width, depth, rng, leafSet, isNight, hasHollow = false) {
  if (depth <= 0) return;

  const endX = x + Math.cos(angle) * len;
  const endY = y + Math.sin(angle) * len;
  const ctrlX = (x + endX) / 2 + (rng() - 0.5) * len * 0.2;
  const ctrlY = (y + endY) / 2 + (rng() - 0.5) * len * 0.14;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.strokeStyle = depth > 3 ? '#22150d' : '#332116';
  ctx.stroke();

  if (depth >= 3) {
    ctx.beginPath();
    ctx.moveTo(x - width * 0.2, y);
    ctx.quadraticCurveTo(ctrlX - width * 0.2, ctrlY, endX - width * 0.12, endY);
    ctx.lineWidth = Math.max(1.2, width * 0.28);
    ctx.strokeStyle = isNight ? 'rgba(120, 92, 68, 0.32)' : 'rgba(168, 128, 92, 0.45)';
    ctx.stroke();

    if (depth >= 5) {
      ctx.beginPath();
      ctx.moveTo(x + width * 0.12, y - len * 0.18);
      ctx.lineTo(ctrlX + width * 0.08, ctrlY);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = 'rgba(10, 6, 4, 0.45)';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - width * 0.28, y - len * 0.15);
      ctx.lineTo(x - width * 0.24, y - len * 0.55);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = isNight ? 'rgba(16, 185, 129, 0.22)' : 'rgba(22, 163, 74, 0.35)';
      ctx.stroke();

      if (hasHollow) {
        ctx.fillStyle = '#0e0805';
        ctx.beginPath();
        ctx.ellipse((x + endX) * 0.5, (y + endY) * 0.55, width * 0.26, width * 0.42, 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  if (depth === 3 && rng() > 0.48) {
    ctx.beginPath();
    ctx.moveTo(ctrlX, ctrlY);
    ctx.quadraticCurveTo(ctrlX - 6, ctrlY + 18, ctrlX + 3, ctrlY + 34 + rng() * 14);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = isNight ? 'rgba(52, 211, 153, 0.26)' : 'rgba(74, 222, 128, 0.45)';
    ctx.stroke();
  }

  if (depth <= 3) {
    const spreadR = 26 - depth * 4;
    drawBotanicalLeafCluster(ctx, endX, endY, depth === 1 ? 14 : 8, spreadR, rng, leafSet.shadow);
    drawBotanicalLeafCluster(ctx, endX - 2, endY - 3, depth === 1 ? 12 : 7, spreadR * 0.9, rng, leafSet.mid);
    drawBotanicalLeafCluster(ctx, endX + 3, endY - 6, depth === 1 ? 9 : 4, spreadR * 0.78, rng, leafSet.light);
  }

  const spread = 0.35 + rng() * 0.22;
  drawRealisticBranch(ctx, endX, endY, len * (0.69 + rng() * 0.11), angle - spread, width * 0.66, depth - 1, rng, leafSet, isNight);
  drawRealisticBranch(ctx, endX, endY, len * (0.69 + rng() * 0.11), angle + spread, width * 0.66, depth - 1, rng, leafSet, isNight);
  if (depth >= 4 && rng() > 0.3) {
    drawRealisticBranch(ctx, endX, endY, len * 0.64, angle + (rng() - 0.5) * 0.22, width * 0.56, depth - 2, rng, leafSet, isNight);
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

function getSeasonLeafSet(season, isNight) {
  if (season === 'spring') {
    return isNight
      ? { shadow: ['rgba(6, 78, 59, 0.85)'], mid: ['rgba(16, 185, 129, 0.48)', 'rgba(52, 211, 153, 0.35)'], light: ['rgba(244, 114, 182, 0.52)', 'rgba(251, 207, 232, 0.42)'] }
      : { shadow: ['rgba(20, 83, 45, 0.85)'], mid: ['rgba(34, 197, 94, 0.72)', 'rgba(74, 222, 128, 0.62)'], light: ['rgba(244, 114, 182, 0.76)', 'rgba(253, 242, 248, 0.78)'] };
  }
  if (season === 'autumn') {
    return isNight
      ? { shadow: ['rgba(120, 53, 15, 0.82)'], mid: ['rgba(217, 119, 6, 0.65)', 'rgba(185, 28, 28, 0.6)'], light: ['rgba(251, 191, 36, 0.58)'] }
      : { shadow: ['rgba(124, 45, 18, 0.88)'], mid: ['rgba(234, 88, 12, 0.82)', 'rgba(220, 38, 38, 0.72)'], light: ['rgba(250, 204, 21, 0.85)', 'rgba(251, 146, 60, 0.8)'] };
  }
  if (season === 'winter') {
    return isNight
      ? { shadow: ['rgba(15, 42, 38, 0.85)'], mid: ['rgba(51, 95, 92, 0.55)'], light: ['rgba(207, 250, 254, 0.48)', 'rgba(240, 249, 255, 0.55)'] }
      : { shadow: ['rgba(30, 58, 52, 0.8)'], mid: ['rgba(100, 140, 132, 0.68)'], light: ['rgba(241, 245, 249, 0.88)', 'rgba(224, 242, 254, 0.82)'] };
  }
  if (season === 'monsoon') {
    return isNight
      ? { shadow: ['rgba(4, 47, 36, 0.9)'], mid: ['rgba(13, 148, 136, 0.48)', 'rgba(6, 95, 70, 0.72)'], light: ['rgba(94, 234, 212, 0.34)'] }
      : { shadow: ['rgba(14, 65, 42, 0.9)'], mid: ['rgba(21, 128, 61, 0.8)', 'rgba(15, 118, 110, 0.68)'], light: ['rgba(110, 231, 183, 0.62)'] };
  }
  return isNight
    ? { shadow: ['rgba(4, 47, 36, 0.88)'], mid: ['rgba(6, 95, 70, 0.72)', 'rgba(16, 185, 129, 0.36)'], light: ['rgba(52, 211, 153, 0.32)', 'rgba(167, 243, 208, 0.22)'] }
    : { shadow: ['rgba(20, 83, 45, 0.88)'], mid: ['rgba(22, 163, 74, 0.78)', 'rgba(34, 197, 94, 0.68)'], light: ['rgba(134, 239, 172, 0.72)', 'rgba(254, 240, 138, 0.48)'] };
}

function rebuildForestLayers() {
  const w = viewW;
  const h = viewH;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  farForestBuffer.width = Math.floor(w * dpr);
  farForestBuffer.height = Math.floor(h * dpr);
  nearForestBuffer.width = Math.floor(w * dpr);
  nearForestBuffer.height = Math.floor(h * dpr);

  const isNight = currentMode !== 'day';
  const season = seasons[seasonIndex].id;

  const fCtx = farForestBuffer.getContext('2d');
  const nCtx = nearForestBuffer.getContext('2d');
  fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  nCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fCtx.clearRect(0, 0, w, h);
  nCtx.clearRect(0, 0, w, h);

  const rng = mulberry32(4219);

  fCtx.fillStyle = isNight ? 'rgba(8, 25, 20, 0.8)' : 'rgba(84, 124, 98, 0.72)';
  fCtx.beginPath();
  fCtx.moveTo(0, h);
  for (let x = 0; x <= w + 40; x += 40) {
    const ridgeY = h * 0.68 + Math.sin(x * 0.005) * 38 + Math.cos(x * 0.012) * 18;
    fCtx.lineTo(x, ridgeY);
  }
  fCtx.lineTo(w, h);
  fCtx.closePath();
  fCtx.fill();

  const pineStep = w < 640 ? 46 : 36;
  const pineColor = isNight ? 'rgba(9, 32, 24, 0.88)' : 'rgba(46, 94, 65, 0.72)';
  for (let x = 15; x < w; x += pineStep) {
    drawPineSilhouette(fCtx, x + (rng() - 0.5) * 18, h * 0.85, (w < 640 ? 85 : 112) + rng() * 105, pineColor, rng);
  }

  const mistGrad = fCtx.createLinearGradient(0, h * 0.62, 0, h);
  mistGrad.addColorStop(0, 'transparent');
  mistGrad.addColorStop(1, isNight ? 'rgba(6, 18, 15, 0.68)' : 'rgba(168, 194, 173, 0.48)');
  fCtx.fillStyle = mistGrad;
  fCtx.fillRect(0, h * 0.62, w, h * 0.38);

  if (currentMode === 'focus') {
    treeAnchors = [];
    return;
  }

  const leafSet = getSeasonLeafSet(season, isNight);
  const treePositions = w < 640
    ? [
        { x: w * 0.05, len: Math.min(102, h * 0.15), width: 14, depth: 5, hollow: true },
        { x: w * 0.95, len: Math.min(108, h * 0.16), width: 15, depth: 5, hollow: false }
      ]
    : [
        { x: w * 0.08, len: Math.min(134, h * 0.19), width: 19, depth: 6, hollow: true },
        { x: w * 0.92, len: Math.min(142, h * 0.2), width: 20, depth: 6, hollow: false },
        { x: w * 0.22, len: Math.min(98, h * 0.14), width: 13, depth: 5, hollow: false },
        { x: w * 0.78, len: Math.min(106, h * 0.15), width: 14, depth: 5, hollow: false }
      ];

  treeAnchors = treePositions.map((t) => ({ x: t.x, y: h * 0.62, radius: t.len * 1.4 }));
  treePositions.forEach((t) => {
    drawRootFlares(nCtx, t.x, h - 4, t.width, rng, isNight);
    drawRealisticBranch(nCtx, t.x, h + 6, t.len, -Math.PI / 2 + (rng() - 0.5) * 0.12, t.width, t.depth, rng, leafSet, isNight, t.hollow);
  });
}

function initEcosystemActors() {
  const w = viewW;
  const h = viewH;
  const isCompact = w < 768;

  stars = Array.from({ length: isCompact ? 50 : 90 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h * 0.65,
    r: Math.random() * 1.5 + 0.4,
    phase: Math.random() * Math.PI * 2
  }));

  clouds = Array.from({ length: isCompact ? 3 : 5 }, (_, i) => ({
    x: (w / (isCompact ? 3 : 5)) * i,
    y: 45 + Math.random() * 110,
    scale: (isCompact ? 0.55 : 0.7) + Math.random() * 0.55,
    speed: 0.18 + Math.random() * 0.2
  }));

  birds = Array.from({ length: isCompact ? 4 : 7 }, (_, i) => ({
    x: Math.random() * w,
    y: 70 + Math.random() * (h * 0.28),
    vx: 1.1 + Math.random() * 0.9,
    vy: (Math.random() - 0.5) * 0.25,
    wingPhase: i * 0.9,
    scale: (isCompact ? 0.65 : 0.75) + Math.random() * 0.4,
    scatterTimer: 0
  }));

  butterflies = Array.from({ length: isCompact ? 12 : 22 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 0.8,
    phase: Math.random() * Math.PI * 2,
    size: Math.random() * 3.4 + 2.8,
    hue: Math.random() > 0.5 ? '#fb923c' : '#38bdf8'
  }));

  weatherDrops = Array.from({ length: isCompact ? 40 : 80 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    len: Math.random() * 14 + 10,
    speed: Math.random() * 4 + 6,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.06,
    color: ['#f59e0b', '#ea580c', '#dc2626', '#eab308'][Math.floor(Math.random() * 4)]
  }));
}

let viewW = window.innerWidth;
let viewH = window.innerHeight;
let lastResizeW = viewW;
let lastResizeH = viewH;

function resizeAllCanvases(force = false) {
  const nextW = window.innerWidth;
  const nextH = window.innerHeight;
  if (!force && Math.abs(nextW - lastResizeW) < 8 && Math.abs(nextH - lastResizeH) < 120) return;
  viewW = nextW;
  viewH = nextH;
  lastResizeW = nextW;
  lastResizeH = nextH;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  [
    [skyCanvas, skyCtx],
    [forestCanvas, forestCtx],
    [wildCanvas, wildCtx]
  ].forEach(([c, ctx]) => {
    c.width = Math.floor(viewW * dpr);
    c.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  });
  rebuildForestLayers();
  initEcosystemActors();
  if (prefersReducedMotion) {
    renderSkyAndForest(0);
    renderWildlifeAndWeather(0);
  }
}
window.addEventListener('resize', () => resizeAllCanvases(false));
resizeAllCanvases(true);

function spawnBurst(x, y, color, count = 20, upward = true) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 0.8;
    bursts.push({
      x, y,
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
  const w = viewW;
  const h = viewH;
  const isNight = currentMode !== 'day';
  const season = seasons[seasonIndex].id;

  const grad = skyCtx.createLinearGradient(0, 0, 0, h);
  if (currentMode === 'focus') {
    grad.addColorStop(0, '#050c09');
    grad.addColorStop(1, '#08110e');
  } else if (isNight) {
    grad.addColorStop(0, season === 'winter' ? '#040b14' : '#020807');
    grad.addColorStop(0.55, season === 'winter' ? '#0a202c' : '#071a14');
    grad.addColorStop(1, '#06120f');
  } else if (season === 'monsoon') {
    grad.addColorStop(0, '#364454');
    grad.addColorStop(0.55, '#4c5f70');
    grad.addColorStop(1, '#6a7f8f');
  } else if (season === 'winter') {
    grad.addColorStop(0, '#5c7890');
    grad.addColorStop(0.55, '#86a2b6');
    grad.addColorStop(1, '#a9c0ca');
  } else if (season === 'autumn') {
    grad.addColorStop(0, '#4f7887');
    grad.addColorStop(0.55, '#a88c74');
    grad.addColorStop(1, '#baa386');
  } else {
    grad.addColorStop(0, '#3d6f80');
    grad.addColorStop(0.5, '#62948b');
    grad.addColorStop(1, '#8fb39a');
  }
  skyCtx.fillStyle = grad;
  skyCtx.fillRect(0, 0, w, h);

  if (currentMode !== 'focus') {
    if (isNight) {
      stars.forEach((s) => {
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.0015 + s.phase));
        skyCtx.fillStyle = `rgba(236, 253, 245, ${twinkle})`;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        skyCtx.fill();
      });
      if (season === 'winter') {
        const aur = skyCtx.createLinearGradient(0, h * 0.08, w, h * 0.35);
        aur.addColorStop(0, 'rgba(45, 212, 191, 0.08)');
        aur.addColorStop(0.5, 'rgba(167, 139, 250, 0.14)');
        aur.addColorStop(1, 'rgba(56, 189, 248, 0.06)');
        skyCtx.fillStyle = aur;
        skyCtx.fillRect(0, 0, w, h * 0.45);
      }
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

      if (!prefersReducedMotion && Math.random() < 0.004 && shootingStars.length < 2) {
        shootingStars.push({ x: Math.random() * w * 0.7, y: 20 + Math.random() * h * 0.22, vx: 7, vy: 2.8, life: 1 });
      }
    } else if (season !== 'monsoon') {
      const sx = w * 0.82;
      const sy = h * 0.16;
      const sunGlow = skyCtx.createRadialGradient(sx, sy, 14, sx, sy, 145);
      sunGlow.addColorStop(0, 'rgba(254, 243, 199, 0.62)');
      sunGlow.addColorStop(0.32, 'rgba(253, 224, 71, 0.20)');
      sunGlow.addColorStop(1, 'transparent');
      skyCtx.fillStyle = sunGlow;
      skyCtx.beginPath();
      skyCtx.arc(sx, sy, 145, 0, Math.PI * 2);
      skyCtx.fill();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.022;
      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }
      const tail = skyCtx.createLinearGradient(st.x, st.y, st.x - 55, st.y - 22);
      tail.addColorStop(0, `rgba(254, 249, 195, ${st.life})`);
      tail.addColorStop(1, 'transparent');
      skyCtx.strokeStyle = tail;
      skyCtx.lineWidth = 2.6;
      skyCtx.beginPath();
      skyCtx.moveTo(st.x, st.y);
      skyCtx.lineTo(st.x - 55, st.y - 22);
      skyCtx.stroke();
    }

    clouds.forEach((c) => {
      c.x += c.speed;
      if (c.x > w + 180) c.x = -180;
      skyCtx.fillStyle = isNight ? 'rgba(30, 58, 50, 0.26)' : 'rgba(235, 245, 238, 0.30)';
      skyCtx.beginPath();
      skyCtx.arc(c.x, c.y, 28 * c.scale, 0, Math.PI * 2);
      skyCtx.arc(c.x + 26 * c.scale, c.y - 10 * c.scale, 34 * c.scale, 0, Math.PI * 2);
      skyCtx.arc(c.x + 58 * c.scale, c.y, 26 * c.scale, 0, Math.PI * 2);
      skyCtx.fill();
    });
  }

  forestCtx.clearRect(0, 0, w, h);
  const px = currentMode === 'focus' ? 0 : (mouse.x / Math.max(1, w) - 0.5) * 16;
  const windSway = currentMode === 'focus' ? 0 : Math.sin(time * 0.0012) * 4;
  let shakeOffset = 0;
  if (treeShakePower > 0.1) {
    shakeOffset = Math.sin(time * 0.06) * treeShakePower;
    treeShakePower *= 0.92;
  } else {
    treeShakePower = 0;
  }
  forestCtx.drawImage(farForestBuffer, px * 0.4, 0, w, h);
  forestCtx.drawImage(nearForestBuffer, px + windSway + shakeOffset, 0, w, h);
}

function renderWildlifeAndWeather(time) {
  const w = viewW;
  const h = viewH;
  const isNight = currentMode !== 'day';
  const season = seasons[seasonIndex].id;

  wildCtx.clearRect(0, 0, w, h);
  if (currentMode === 'focus') return;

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
    } else if (season !== 'winter' && season !== 'monsoon') {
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

  if (season === 'monsoon') {
    wildCtx.strokeStyle = isNight ? 'rgba(165, 243, 252, 0.42)' : 'rgba(226, 232, 240, 0.72)';
    wildCtx.lineWidth = 1.4;
    weatherDrops.forEach((d) => {
      d.x -= 1.8;
      d.y += d.speed * 1.9;
      if (d.y > h) { d.y = -20; d.x = Math.random() * (w + 150); }
      wildCtx.beginPath();
      wildCtx.moveTo(d.x, d.y);
      wildCtx.lineTo(d.x - 4, d.y + d.len);
      wildCtx.stroke();
    });
  } else if (season === 'autumn') {
    weatherDrops.forEach((d) => {
      d.rot += d.spin;
      d.x += Math.sin(time * 0.002 + d.rot) * 1.1;
      d.y += d.speed * 0.28;
      if (d.y > h) { d.y = -15; d.x = Math.random() * w; }
      wildCtx.save();
      wildCtx.translate(d.x, d.y);
      wildCtx.rotate(d.rot);
      wildCtx.fillStyle = d.color;
      wildCtx.beginPath();
      wildCtx.ellipse(0, 0, 7, 3.8, 0, 0, Math.PI * 2);
      wildCtx.fill();
      wildCtx.restore();
    });
  } else if (season === 'spring') {
    weatherDrops.forEach((d, i) => {
      d.rot += d.spin * 0.7;
      d.x += Math.sin(time * 0.0018 + i) * 0.9 + 0.35;
      d.y += d.speed * 0.22;
      if (d.y > h || d.x > w + 20) { d.y = -12; d.x = Math.random() * w; }
      wildCtx.save();
      wildCtx.translate(d.x, d.y);
      wildCtx.rotate(d.rot);
      wildCtx.fillStyle = i % 2 === 0 ? 'rgba(249, 168, 212, 0.82)' : 'rgba(253, 242, 248, 0.85)';
      wildCtx.beginPath();
      wildCtx.ellipse(0, 0, 5.5, 3.2, 0, 0, Math.PI * 2);
      wildCtx.fill();
      wildCtx.restore();
    });
  } else if (season === 'winter') {
    weatherDrops.forEach((d, i) => {
      d.x += Math.sin(time * 0.0014 + i) * 0.65;
      d.y += d.speed * 0.18;
      if (d.y > h) { d.y = -10; d.x = Math.random() * w; }
      wildCtx.fillStyle = 'rgba(241, 245, 249, 0.85)';
      wildCtx.beginPath();
      wildCtx.arc(d.x, d.y, 2 + (i % 3) * 0.8, 0, Math.PI * 2);
      wildCtx.fill();
    });
  }

  for (let i = bursts.length - 1; i >= 0; i--) {
    const p = bursts[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0) { bursts.splice(i, 1); continue; }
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
  if (!prefersReducedMotion) requestAnimationFrame(mainLoop);
}
requestAnimationFrame(mainLoop);

// Lantern Cursor & Global Pointer Tracking
const lanternEl = document.getElementById('lantern-cursor');
window.addEventListener('pointermove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  if (lanternEl && isFinePointer && currentMode === 'night') {
    lanternEl.style.left = `${e.clientX}px`;
    lanternEl.style.top = `${e.clientY}px`;
    lanternEl.style.opacity = '1';
  }
}, { passive: true });

window.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches[0]) {
    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;
  }
}, { passive: true });

function scatterBirds(cx, cy) {
  birds.forEach((b) => {
    b.scatterTimer = 55;
    b.vy = (Math.random() - 0.5) * 2.2;
  });
  playBirdChirp(false);
  spawnBurst(cx, cy, '#fef08a', 14, false);
  spotWildlife('flock', 'The forest flock sang and swooped across the canopy.');
}

function triggerSkyWish(x, y) {
  shootingStars.push({ x, y, vx: 8.5, vy: 3.2, life: 1 });
  spawnBurst(x, y, '#fef08a', 20, false);
  spotWildlife('sky', 'You summoned a sky wish across the woodland heavens.');
}

function triggerTreeShake(x, y) {
  treeShakePower = 9;
  const season = seasons[seasonIndex].id;
  const colorMap = { spring: '#f9a8d4', summer: '#4ade80', monsoon: '#7dd3fc', autumn: '#fb923c', winter: '#f8fafc' };
  spawnBurst(x, y, colorMap[season] || '#4ade80', 22, false);
  const squirrelEl = document.getElementById('interactive-squirrel');
  if (squirrelEl) {
    squirrelEl.classList.add('awake');
    setTimeout(() => squirrelEl.classList.remove('awake'), 1600);
  }
  spotWildlife('squirrel', 'You shook the oak canopy and woke the woodland squirrel.');
}

document.addEventListener('click', (e) => {
  for (const b of birds) {
    if (Math.hypot(e.clientX - b.x, e.clientY - b.y) < 42) {
      scatterBirds(b.x, b.y);
      return;
    }
  }
  if (e.target.closest('button, a, input, textarea, .liquid-glass, .interactive-creature, .bento-card')) return;
  for (const t of treeAnchors) {
    if (Math.hypot(e.clientX - t.x, e.clientY - t.y) < t.radius) {
      triggerTreeShake(e.clientX, e.clientY);
      return;
    }
  }
  if (e.clientY < viewH * 0.45) triggerSkyWish(e.clientX, e.clientY);
});

document.getElementById('call-birds-btn').addEventListener('click', () => {
  scatterBirds(viewW * 0.5, viewH * 0.25);
});
document.getElementById('wish-sky-btn').addEventListener('click', () => {
  triggerSkyWish(viewW * (0.2 + Math.random() * 0.4), viewH * 0.14);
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

let pondW = 0;
let pondH = 0;

function resizePond() {
  const parent = pondCanvas.parentElement;
  pondW = parent.clientWidth;
  pondH = parent.clientHeight;
  const pDpr = Math.min(window.devicePixelRatio || 1, 2);
  pondCanvas.width = Math.floor(pondW * pDpr);
  pondCanvas.height = Math.floor(pondH * pDpr);
  pondCtx.setTransform(pDpr, 0, 0, pDpr, 0, 0);
  if (prefersReducedMotion) animatePond(0);
}
window.addEventListener('resize', resizePond);
resizePond();

function updatePondPointer(clientX, clientY, isTap = false) {
  const rect = pondCanvas.getBoundingClientRect();
  pondMouse.x = clientX - rect.left;
  pondMouse.y = clientY - rect.top;
  if (isTap) {
    pondRipples.push({ x: pondMouse.x, y: pondMouse.y, r: 6, alpha: 0.95 });
    pondRipples.push({ x: pondMouse.x, y: pondMouse.y, r: 16, alpha: 0.65 });
    spotWildlife('pond', 'You rippled the woodland pond—the koi swam closer.');
  } else if (Math.random() > 0.65) {
    pondRipples.push({ x: pondMouse.x, y: pondMouse.y, r: 4, alpha: 0.75 });
  }
}

pondCanvas.addEventListener('pointermove', (e) => updatePondPointer(e.clientX, e.clientY, false));
pondCanvas.addEventListener('pointerdown', (e) => updatePondPointer(e.clientX, e.clientY, true));

function animatePond(time) {
  const w = pondW;
  const h = pondH;
  const isNight = currentMode !== 'day';

  pondCtx.clearRect(0, 0, w, h);
  const cx = w * 0.5;
  const cy = h * 0.58;
  const rx = w < 540 ? w * 0.31 : w * 0.34;
  const ry = h * 0.34;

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
    const normDist = ((fish.x - cx) / (rx * 0.82)) ** 2 + ((fish.y - cy) / (ry * 0.82)) ** 2;
    if (normDist > 1) fish.angle = Math.atan2(cy - fish.y, cx - fish.x);

    pondCtx.save();
    pondCtx.translate(fish.x, fish.y);
    pondCtx.rotate(fish.angle);
    const tailWag = Math.sin(time * 0.01 + idx) * 5;
    pondCtx.fillStyle = fish.color;
    pondCtx.beginPath();
    pondCtx.moveTo(-12, 0);
    pondCtx.lineTo(-22, -6 + tailWag);
    pondCtx.lineTo(-22, 6 + tailWag);
    pondCtx.closePath();
    pondCtx.fill();
    pondCtx.beginPath();
    pondCtx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2);
    pondCtx.fill();
    pondCtx.fillStyle = fish.spot;
    pondCtx.beginPath();
    pondCtx.arc(3, 0, 3.2, 0, Math.PI * 2);
    pondCtx.fill();
    pondCtx.restore();
  });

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

  for (let i = pondRipples.length - 1; i >= 0; i--) {
    const rp = pondRipples[i];
    rp.r += 1.4;
    rp.alpha -= 0.016;
    if (rp.alpha <= 0) { pondRipples.splice(i, 1); continue; }
    pondCtx.strokeStyle = `rgba(224, 242, 254, ${rp.alpha})`;
    pondCtx.lineWidth = 1.6;
    pondCtx.beginPath();
    pondCtx.ellipse(rp.x, rp.y, rp.r * 1.4, rp.r * 0.85, 0, 0, Math.PI * 2);
    pondCtx.stroke();
  }
  pondCtx.restore();
  if (!prefersReducedMotion) requestAnimationFrame(animatePond);
}
requestAnimationFrame(animatePond);

// --- 6. INTERACTIVE CREATURES & HERO WHISPERS ---
const perchedBird = document.getElementById('interactive-bird');
perchedBird.addEventListener('click', () => {
  perchedBird.classList.remove('chirping');
  void perchedBird.offsetWidth;
  perchedBird.classList.add('chirping');
  const isNight = currentMode !== 'day';
  playBirdChirp(isNight);
  const rect = perchedBird.getBoundingClientRect();
  spawnBurst(rect.left + 20, rect.top + 20, '#fef08a', 15, true);
  spotWildlife('owl', isNight ? 'The woodland owl hooted from the oak branch.' : 'The perched songbird whistled a bright melody.');
});

const deerEl = document.getElementById('interactive-deer');
deerEl.addEventListener('click', () => {
  deerEl.classList.toggle('alert');
  const rect = deerEl.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fde68a', 16, true);
  spotWildlife('deer', 'The woodland deer perked its ears in the clearing.');
});

const foxEl = document.getElementById('interactive-fox');
foxEl.addEventListener('click', () => {
  foxEl.classList.add('bounding');
  const rect = foxEl.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fb923c', 16, true);
  setTimeout(() => foxEl.classList.remove('bounding'), 900);
  spotWildlife('fox', 'The red fox bounded gracefully across the moss.');
});

const squirrelStump = document.getElementById('interactive-squirrel');
if (squirrelStump) {
  squirrelStump.addEventListener('click', () => {
    const rect = squirrelStump.getBoundingClientRect();
    triggerTreeShake(rect.left + rect.width / 2, rect.top + 20);
  });
}

document.querySelector('[data-creature="mushrooms"]').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  btn.classList.add('glowing');
  const rect = btn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 20, '#5eead4', 24, true);
  setTimeout(() => btn.classList.remove('glowing'), 1400);
  spotWildlife('fire', 'Bioluminescent mushrooms released glowing spores.');
});

document.querySelector('[data-creature="wildflowers"]').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  btn.classList.remove('bloom-pulse');
  void btn.offsetWidth;
  btn.classList.add('bloom-pulse');
  const rect = btn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 20, '#f472b6', 18, true);
  showToast('Glade wildflowers bloomed and scattered petals.');
});

const campfireSection = document.getElementById('campfire');
const campfireBtn = document.getElementById('interactive-campfire');
const fireCanvas = document.getElementById('campfire-canvas');

if (fireCanvas && campfireBtn) {
  const fCtx = fireCanvas.getContext('2d');
  let fw = 300;
  let fh = 225;
  let fireStoke = 0;
  const flameParts = [];
  const smokeParts = [];
  const sparkParts = [];

  function resizeFireCanvas() {
    const r = campfireBtn.getBoundingClientRect();
    fw = Math.max(220, r.width || 300);
    fh = Math.max(180, r.height || 225);
    const fDpr = Math.min(window.devicePixelRatio || 1, 2);
    fireCanvas.width = Math.floor(fw * fDpr);
    fireCanvas.height = Math.floor(fh * fDpr);
    fCtx.setTransform(fDpr, 0, 0, fDpr, 0, 0);
  }
  window.addEventListener('resize', resizeFireCanvas);
  resizeFireCanvas();

  function spawnFireParticle(boost = 0) {
    const cx = fw * 0.5;
    const baseY = fh * 0.72;
    flameParts.push({
      x: cx + (Math.random() - 0.5) * (24 + boost * 8),
      y: baseY + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(1.4 + Math.random() * 1.4 + boost * 1.1),
      size: 14 + Math.random() * 14 + boost * 6,
      life: 1,
      decay: 0.019 + Math.random() * 0.015,
      seed: Math.random() * 10
    });
  }

  function spawnSpark(high = false) {
    const cx = fw * 0.5;
    const baseY = fh * 0.68;
    sparkParts.push({
      x: cx + (Math.random() - 0.5) * 28,
      y: baseY,
      vx: (Math.random() - 0.5) * (high ? 2.4 : 1.1),
      vy: -(1.6 + Math.random() * (high ? 2.8 : 1.6)),
      size: 1.1 + Math.random() * 1.6,
      life: 1,
      decay: 0.012 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2
    });
  }

  function drawSplitLog(x1, y1, x2, y2, thickness, emberSide = 'top') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx);
    const len = Math.hypot(dx, dy);

    fCtx.save();
    fCtx.translate(x1, y1);
    fCtx.rotate(angle);

    // Log cylinder gradient
    const logGrad = fCtx.createLinearGradient(0, -thickness / 2, 0, thickness / 2);
    logGrad.addColorStop(0, emberSide === 'top' ? '#7c2d12' : '#4a2e1b');
    logGrad.addColorStop(0.35, '#3b2314');
    logGrad.addColorStop(1, '#1a0f08');

    fCtx.fillStyle = logGrad;
    fCtx.beginPath();
    if (fCtx.roundRect) {
      fCtx.roundRect(0, -thickness / 2, len, thickness, thickness * 0.35);
    } else {
      fCtx.rect(0, -thickness / 2, len, thickness);
    }
    fCtx.fill();

    // Glowing charred ember edge facing flame
    fCtx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
    fCtx.lineWidth = 1.6;
    fCtx.beginPath();
    fCtx.moveTo(len * 0.25, emberSide === 'top' ? -thickness / 2 + 1 : thickness / 2 - 1);
    fCtx.lineTo(len * 0.75, emberSide === 'top' ? -thickness / 2 + 1 : thickness / 2 - 1);
    fCtx.stroke();

    // Cut wood end-grain ellipse
    fCtx.fillStyle = '#9a6b48';
    fCtx.beginPath();
    fCtx.ellipse(len - 2, 0, 3.5, thickness * 0.44, 0, 0, Math.PI * 2);
    fCtx.fill();

    fCtx.restore();
  }

  function drawFireStone(x, y, rx, ry, rot, fireCx, fireCy, intensity) {
    fCtx.save();
    fCtx.translate(x, y);
    fCtx.rotate(rot);

    // Stone shadow base
    fCtx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    fCtx.beginPath();
    fCtx.ellipse(0, 4, rx * 1.08, ry * 0.9, 0, 0, Math.PI * 2);
    fCtx.fill();

    // Stone body directional lighting from fire center
    const lx = Math.max(-rx, Math.min(rx, (fireCx - x) * 0.25));
    const ly = Math.max(-ry, Math.min(ry, (fireCy - y) * 0.25));
    const stGrad = fCtx.createRadialGradient(lx, ly, 1, 0, 0, rx * 1.25);
    stGrad.addColorStop(0, `rgba(251, 146, 60, ${0.42 * intensity})`);
    stGrad.addColorStop(0.42, '#57534e');
    stGrad.addColorStop(1, '#1c1917');

    fCtx.fillStyle = stGrad;
    fCtx.beginPath();
    fCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.restore();
  }

  // Seed initial flames so static frame (or reduced motion) looks full immediately
  for (let i = 0; i < 32; i++) spawnFireParticle(0);

  function animateCampfire(time) {
    fCtx.clearRect(0, 0, fw, fh);
    const cx = fw * 0.5;
    const baseY = fh * 0.74;
    const flicker = 0.92 + Math.sin(time * 0.008) * 0.06 + Math.sin(time * 0.019) * 0.04;
    const intensity = flicker + fireStoke * 0.55;
    if (fireStoke > 0.01) fireStoke *= 0.96;
    else fireStoke = 0;

    if (campfireSection) {
      campfireSection.style.setProperty('--fire-intensity', (0.95 + (intensity - 0.9) * 0.65).toFixed(3));
    }

    // 1. Wide warm ground & air illumination pool
    const groundGlow = fCtx.createRadialGradient(cx, baseY - 12, 8, cx, baseY - 6, fw * 0.48 * intensity);
    groundGlow.addColorStop(0, `rgba(254, 215, 170, ${0.42 * intensity})`);
    groundGlow.addColorStop(0.28, `rgba(249, 115, 22, ${0.28 * intensity})`);
    groundGlow.addColorStop(0.65, `rgba(194, 65, 12, ${0.1 * intensity})`);
    groundGlow.addColorStop(1, 'transparent');
    fCtx.fillStyle = groundGlow;
    fCtx.beginPath();
    fCtx.ellipse(cx, baseY, fw * 0.48 * intensity, fh * 0.28 * intensity, 0, 0, Math.PI * 2);
    fCtx.fill();

    // 2. Back ring river stones
    [
      { x: cx - 42, y: baseY - 10, rx: 14, ry: 9, r: -0.2 },
      { x: cx - 18, y: baseY - 15, rx: 15, ry: 9, r: 0.1 },
      { x: cx + 16, y: baseY - 15, rx: 14, ry: 9, r: -0.1 },
      { x: cx + 42, y: baseY - 9, rx: 13, ry: 9, r: 0.25 }
    ].forEach((s) => drawFireStone(s.x, s.y, s.rx, s.ry, s.r, cx, baseY - 16, intensity));

    // 3. Glowing ash & hot charcoal ember bed
    const coalGrad = fCtx.createRadialGradient(cx, baseY - 2, 4, cx, baseY - 2, 42);
    coalGrad.addColorStop(0, '#fef08a');
    coalGrad.addColorStop(0.35, '#ea580c');
    coalGrad.addColorStop(0.75, '#431407');
    coalGrad.addColorStop(1, '#1c1410');
    fCtx.fillStyle = coalGrad;
    fCtx.beginPath();
    fCtx.ellipse(cx, baseY - 2, 42, 13, 0, 0, Math.PI * 2);
    fCtx.fill();

    // 4. Crossed split firewood logs
    drawSplitLog(cx - 46, baseY + 2, cx + 36, baseY - 14, 13, 'top');
    drawSplitLog(cx + 46, baseY + 2, cx - 34, baseY - 15, 13, 'top');
    drawSplitLog(cx - 26, baseY - 6, cx + 26, baseY - 6, 11, 'top');

    // 5. Rising soft smoke wisps
    if (!prefersReducedMotion && Math.random() < 0.22) {
      smokeParts.push({
        x: cx + (Math.random() - 0.5) * 18,
        y: baseY - 56,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.55 + Math.random() * 0.4),
        size: 10 + Math.random() * 10,
        life: 1,
        decay: 0.011
      });
    }
    for (let i = smokeParts.length - 1; i >= 0; i--) {
      const sm = smokeParts[i];
      sm.x += sm.vx + Math.sin(time * 0.002 + i) * 0.25;
      sm.y += sm.vy;
      sm.size += 0.22;
      sm.life -= sm.decay;
      if (sm.life <= 0) { smokeParts.splice(i, 1); continue; }
      fCtx.fillStyle = `rgba(203, 213, 225, ${sm.life * 0.075})`;
      fCtx.beginPath();
      fCtx.arc(sm.x, sm.y, sm.size, 0, Math.PI * 2);
      fCtx.fill();
    }

    // 6. Physics-driven additive flame plume
    if (!prefersReducedMotion) {
      const spawnCount = fireStoke > 0.2 ? 3 : 2;
      for (let i = 0; i < spawnCount; i++) spawnFireParticle(fireStoke);
      if (Math.random() < 0.25 + fireStoke * 0.6) spawnSpark(fireStoke > 0.25);
    }

    fCtx.save();
    fCtx.globalCompositeOperation = 'lighter';
    for (let i = flameParts.length - 1; i >= 0; i--) {
      const fl = flameParts[i];
      if (!prefersReducedMotion) {
        fl.x += fl.vx + Math.sin(time * 0.007 + fl.seed) * 0.48 + (cx - fl.x) * 0.045;
        fl.y += fl.vy;
        fl.size *= 0.968;
        fl.life -= fl.decay;
      }
      if (fl.life <= 0 || fl.size < 1.5) {
        flameParts.splice(i, 1);
        continue;
      }

      const g = fCtx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.size);
      if (fl.life > 0.72) {
        g.addColorStop(0, `rgba(254, 252, 232, ${fl.life * 0.65})`);
        g.addColorStop(0.45, `rgba(253, 224, 71, ${fl.life * 0.48})`);
        g.addColorStop(1, 'transparent');
      } else if (fl.life > 0.36) {
        g.addColorStop(0, `rgba(253, 186, 116, ${fl.life * 0.6})`);
        g.addColorStop(0.55, `rgba(249, 115, 22, ${fl.life * 0.45})`);
        g.addColorStop(1, 'transparent');
      } else {
        g.addColorStop(0, `rgba(239, 68, 68, ${fl.life * 0.55})`);
        g.addColorStop(1, 'transparent');
      }
      fCtx.fillStyle = g;
      fCtx.beginPath();
      fCtx.arc(fl.x, fl.y, fl.size, 0, Math.PI * 2);
      fCtx.fill();
    }

    // 7. Spiraling hot sparks
    for (let i = sparkParts.length - 1; i >= 0; i--) {
      const sp = sparkParts[i];
      sp.x += sp.vx + Math.sin(time * 0.01 + sp.phase) * 0.55;
      sp.y += sp.vy;
      sp.life -= sp.decay;
      if (sp.life <= 0) { sparkParts.splice(i, 1); continue; }
      fCtx.fillStyle = `rgba(254, 240, 138, ${sp.life})`;
      fCtx.beginPath();
      fCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.restore();

    // 8. Front river stones catching bright warm bounce light
    [
      { x: cx - 50, y: baseY + 2, rx: 14, ry: 9, r: -0.35 },
      { x: cx - 28, y: baseY + 11, rx: 15, ry: 9.5, r: -0.15 },
      { x: cx, y: baseY + 14, rx: 16, ry: 9.5, r: 0 },
      { x: cx + 29, y: baseY + 11, rx: 15, ry: 9.5, r: 0.16 },
      { x: cx + 50, y: baseY + 2, rx: 14, ry: 9, r: 0.35 }
    ].forEach((s) => drawFireStone(s.x, s.y, s.rx, s.ry, s.r, cx, baseY - 14, intensity));

    if (!prefersReducedMotion) requestAnimationFrame(animateCampfire);
  }
  requestAnimationFrame(animateCampfire);

  campfireBtn.addEventListener('click', () => {
    fireStoke = 1.0;
    for (let i = 0; i < 20; i++) spawnSpark(true);
    playFireCrackle();
    const rect = campfireBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + 80, '#fb923c', 26, true);
    spotWildlife('fire', 'You stoked the campfire—warm embers drifted into the night.');
  });
}

const whisperData = {
  why: 'Full-stack and systems builder proficient in Java, Python, C, C++, HTML5, CSS3, and JavaScript—focused on reliable architectures and user-first engineering.',
  hackathon: 'Designed and shipped Medmitra under 24-hour hackathon constraints at KSR College of Engineering, solving medication adherence with intuitive schedule alerts.',
  emergency: 'Architected a Disaster-Rescue COW (Cell on Wheels) and Disaster Relief coordination system to restore emergency connectivity, track victim locations, and accelerate rescue dispatch.',
  mindset: 'Sharpening algorithmic efficiency across data structures, dynamic programming, and graph theory through CodeVita prep and daily LeetCode challenges.'
};
const whisperText = document.getElementById('whisper-text');
if (whisperText) {
  whisperText.textContent = whisperData.why;
  document.querySelectorAll('.whisper-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.whisper-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      whisperText.textContent = whisperData[pill.dataset.whisper] || whisperData.why;
    });
  });
}

resetSeasonTimer();

// --- 7. ROOTS-TO-CIRCUITS SCROLL SPINE, READING PROGRESS & SCROLL REVEAL ---
const spinePath = document.getElementById('spine-glow-path');
const spineLength = spinePath ? spinePath.getTotalLength() : 0;
const progressEl = document.getElementById('reading-progress');
if (spinePath) {
  spinePath.style.strokeDasharray = spineLength;
  spinePath.style.strokeDashoffset = spineLength;
}

function updateScrollTelemetry() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

  if (progressEl) progressEl.style.width = `${progress * 100}%`;
  if (spinePath) {
    spinePath.style.strokeDashoffset = spineLength * (1 - progress);
    document.querySelectorAll('.spine-branch, .spine-node').forEach((el) => {
      const threshold = parseFloat(el.dataset.at || 0);
      el.classList.toggle('lit', progress >= threshold);
    });
  }
}
window.addEventListener('scroll', updateScrollTelemetry, { passive: true });
updateScrollTelemetry();

const revealTargets = document.querySelectorAll('.reveal-on-scroll');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('revealed'));
}

// --- 8. GROWTH RING INSPECTOR ---
const rootDetailContent = document.getElementById('root-detail-content');
const ringRadii = [24, 42, 60, 78];
const pulseDot = document.getElementById('gr-pulse-dot');

function renderMilestone(id) {
  const data = milestones[id];
  if (!data || !rootDetailContent) return;

  document.querySelectorAll('.gr-ring').forEach((r) => {
    r.classList.toggle('active', Number(r.dataset.ring) === data.ringIndex);
  });
  if (pulseDot) {
    pulseDot.setAttribute('cy', String(90 - ringRadii[data.ringIndex]));
  }

  rootDetailContent.innerHTML = `
    <div class="detail-header-row">
      <span class="section-tag" style="margin-bottom:0">${data.tag}</span>
      <span class="detail-badge-chip">${data.badge}</span>
    </div>
    <h3>${data.title}</h3>
    <p class="detail-subtitle">${data.subtitle}</p>
    <div class="telemetry-metrics-grid">
      ${data.metrics.map((m) => `<div class="tel-cell"><small>${m.label}</small><strong>${m.value}</strong></div>`).join('')}
    </div>
    <ul class="detail-points">${data.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>
    <div class="cred-preview-bar">${data.credential}</div>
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
          <span class="skill-icon-orb">${iconSvg(s.icon)}</span>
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

// --- 10. ALIVE BENTO-GRID (CODE TABS, UI LAB MINI-CANVAS & CASE STUDY DRAWER) ---
const codeSnippets = {
  java: {
    complexity: 'O(V + E)',
    code: `// Shortest rescue path (BFS)\nQueue<Node> q = new ArrayDeque<>();\nq.offer(source); dist[source] = 0;`
  },
  python: {
    complexity: 'O(N log N)',
    code: `# Priority dispatch queue\nheapq.heappush(pq, (dist, node))\nwhile pq: cost, u = heapq.heappop(pq)`
  }
};
const algoCodeEl = document.getElementById('algo-code-preview');
const algoCompEl = document.getElementById('algo-complexity');

document.querySelectorAll('.code-tab').forEach((tab) => {
  tab.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.code-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const lang = tab.dataset.lang;
    if (codeSnippets[lang] && algoCodeEl && algoCompEl) {
      algoCompEl.textContent = codeSnippets[lang].complexity;
      algoCodeEl.innerHTML = `<code>${codeSnippets[lang].code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`;
    }
  });
});

// UI Lab Mini-Canvas
const uiLabCanvas = document.getElementById('ui-lab-canvas');
if (uiLabCanvas) {
  const uCtx = uiLabCanvas.getContext('2d');
  const labPointer = { x: 0.5, y: 0.5 };
  let uw = 0;
  let uh = 0;

  function resizeLab() {
    const p = uiLabCanvas.parentElement;
    uw = p.clientWidth;
    uh = p.clientHeight;
    uiLabCanvas.width = uw;
    uiLabCanvas.height = uh;
  }
  window.addEventListener('resize', resizeLab);
  resizeLab();

  uiLabCanvas.parentElement.addEventListener('pointermove', (e) => {
    const r = uiLabCanvas.getBoundingClientRect();
    labPointer.x = (e.clientX - r.left) / Math.max(1, r.width);
    labPointer.y = (e.clientY - r.top) / Math.max(1, r.height);
  });

  function renderUiLab(t) {
    uCtx.clearRect(0, 0, uw, uh);
    const ox = labPointer.x * uw;
    const oy = labPointer.y * uh;
    const g1 = uCtx.createRadialGradient(ox, oy, 6, ox, oy, 110);
    g1.addColorStop(0, 'rgba(94, 234, 212, 0.72)');
    g1.addColorStop(1, 'transparent');
    uCtx.fillStyle = g1;
    uCtx.fillRect(0, 0, uw, uh);

    const bx = uw * (0.5 + Math.sin(t * 0.0015) * 0.28);
    const by = uh * (0.5 + Math.cos(t * 0.002) * 0.22);
    const g2 = uCtx.createRadialGradient(bx, by, 4, bx, by, 85);
    g2.addColorStop(0, 'rgba(251, 191, 36, 0.48)');
    g2.addColorStop(1, 'transparent');
    uCtx.fillStyle = g2;
    uCtx.fillRect(0, 0, uw, uh);

    if (!prefersReducedMotion) requestAnimationFrame(renderUiLab);
  }
  requestAnimationFrame(renderUiLab);
}

// Slide-Over Engineering Case Study Drawer
const drawerEl = document.getElementById('case-study-drawer');
const drawerCloseBtn = document.getElementById('drawer-close');

function openCaseStudy(id) {
  const cs = caseStudies[id];
  if (!cs || !drawerEl) return;
  document.getElementById('drawer-badge').textContent = cs.badge;
  document.getElementById('drawer-title').textContent = cs.title;
  document.getElementById('drawer-subtitle').textContent = cs.subtitle;
  document.getElementById('cs-problem').textContent = cs.problem;
  document.getElementById('cs-architecture').textContent = cs.architecture;
  document.getElementById('cs-stack').innerHTML = cs.stack.map((t) => `<span>${t}</span>`).join('');
  document.getElementById('cs-impact').innerHTML = cs.impact.map((i) => `<li>${i}</li>`).join('');
  document.getElementById('cs-links').innerHTML = cs.links
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn-secondary liquid-pill">${iconSvg('link')}<span>${l.label}</span></a>`)
    .join('');
  drawerEl.hidden = false;
  drawerCloseBtn.focus();
}

function closeCaseStudy() {
  if (drawerEl) drawerEl.hidden = true;
}

document.querySelectorAll('[data-open]').forEach((card) => {
  card.addEventListener('click', () => openCaseStudy(card.dataset.open));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCaseStudy(card.dataset.open);
    }
  });
});

if (drawerCloseBtn && drawerEl) {
  drawerCloseBtn.addEventListener('click', closeCaseStudy);
  drawerEl.addEventListener('click', (e) => {
    if (e.target === drawerEl) closeCaseStudy();
  });
}

// --- 11. DEVELOPER COMMAND PALETTE (Ctrl+K / Cmd+K) ---
const cmdTrigger = document.getElementById('cmd-trigger');
const cmdBackdrop = document.getElementById('command-palette');
const cmdSearch = document.getElementById('cmd-search');
const cmdResults = document.getElementById('cmd-results');
let cmdSelectedIndex = 0;

const commandItems = [
  { label: 'Jump to Overview (Canopy)', cat: 'Navigate', icon: 'trees', run: () => document.getElementById('canopy').scrollIntoView() },
  { label: 'Jump to Growth Ring Inspector', cat: 'Navigate', icon: 'compass', run: () => document.getElementById('roots').scrollIntoView() },
  { label: 'Jump to Technical Skills', cat: 'Navigate', icon: 'cpu', run: () => document.getElementById('terrarium').scrollIntoView() },
  { label: 'Jump to Engineering Bento Projects', cat: 'Navigate', icon: 'layout', run: () => document.getElementById('clearing').scrollIntoView() },
  { label: 'Jump to Contact & Campfire', cat: 'Navigate', icon: 'flame', run: () => document.getElementById('campfire').scrollIntoView() },
  {
    label: 'Copy Email (kanishkar12526@gmail.com)',
    cat: 'Action',
    icon: 'copy',
    run: () => {
      if (navigator.clipboard) navigator.clipboard.writeText('kanishkar12526@gmail.com');
      showToast('Copied email: kanishkar12526@gmail.com');
    }
  },
  { label: 'Download / Print ATS Resume (PDF)', cat: 'Action', icon: 'file', run: () => window.print() },
  { label: 'Toggle Recruiter Focus Mode', cat: 'Mode', icon: 'eye', run: () => setDisplayMode(currentMode === 'focus' ? 'night' : 'focus', true, true) },
  { label: 'Switch Night / Daylight Forest', cat: 'Mode', icon: 'sun', run: () => setDisplayMode(currentMode === 'day' ? 'night' : 'day', true, true) },
  { label: 'Toggle Nature Soundscape', cat: 'Audio', icon: 'volumeOn', run: () => toggleSound() },
  { label: 'Open LinkedIn (Kanishkar K)', cat: 'Link', icon: 'link', run: () => window.open('https://www.linkedin.com/in/kanishkar-karthikeyan-86299a383', '_blank', 'noopener') },
  { label: 'Open GitHub (kanishkar12526)', cat: 'Link', icon: 'code', run: () => window.open('https://github.com/kanishkar12526', '_blank', 'noopener') },
  { label: 'Open LeetCode (kanishkar12526)', cat: 'Link', icon: 'terminal', run: () => window.open('https://leetcode.com/u/kanishkar12526/', '_blank', 'noopener') },
  { label: 'Call Canopy Flock (Easter Egg)', cat: 'Forest', icon: 'bird', run: () => scatterBirds(viewW * 0.5, viewH * 0.25) },
  { label: 'Trigger Sky Wish (Easter Egg)', cat: 'Forest', icon: 'sparkles', run: () => triggerSkyWish(viewW * 0.4, viewH * 0.16) }
];

function getFilteredCommands() {
  const q = (cmdSearch ? cmdSearch.value : '').trim().toLowerCase();
  return q ? commandItems.filter((c) => c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)) : commandItems;
}

function renderCommands() {
  if (!cmdResults) return;
  const list = getFilteredCommands();
  if (cmdSelectedIndex >= list.length) cmdSelectedIndex = 0;
  cmdResults.innerHTML = list.length
    ? list
        .map(
          (c, idx) => `
          <li class="cmd-item ${idx === cmdSelectedIndex ? 'selected' : ''}" data-idx="${idx}" role="option">
            <span class="cmd-item-left">${iconSvg(c.icon)}<span>${c.label}</span></span>
            <span class="cmd-cat">${c.cat}</span>
          </li>
        `
        )
        .join('')
    : '<li class="cmd-item"><span class="cmd-item-left">No matching commands</span></li>';

  cmdResults.querySelectorAll('.cmd-item[data-idx]').forEach((li) => {
    li.addEventListener('click', () => {
      const item = list[Number(li.dataset.idx)];
      closeCommandPalette();
      if (item) item.run();
    });
  });
}

function openCommandPalette() {
  if (!cmdBackdrop) return;
  cmdBackdrop.hidden = false;
  if (cmdSearch) {
    cmdSearch.value = '';
    cmdSelectedIndex = 0;
    renderCommands();
    cmdSearch.focus();
  }
}

function closeCommandPalette() {
  if (cmdBackdrop) cmdBackdrop.hidden = true;
}

if (cmdTrigger) cmdTrigger.addEventListener('click', openCommandPalette);
if (cmdBackdrop) {
  cmdBackdrop.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCommandPalette();
  });
}
if (cmdSearch) {
  cmdSearch.addEventListener('input', () => {
    cmdSelectedIndex = 0;
    renderCommands();
  });
  cmdSearch.addEventListener('keydown', (e) => {
    const list = getFilteredCommands();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdSelectedIndex = (cmdSelectedIndex + 1) % Math.max(1, list.length);
      renderCommands();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdSelectedIndex = (cmdSelectedIndex - 1 + Math.max(1, list.length)) % Math.max(1, list.length);
      renderCommands();
    } else if (e.key === 'Enter' && list[cmdSelectedIndex]) {
      e.preventDefault();
      const item = list[cmdSelectedIndex];
      closeCommandPalette();
      item.run();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdBackdrop && !cmdBackdrop.hidden) closeCommandPalette();
    else openCommandPalette();
  } else if (e.key === 'Escape') {
    closeCommandPalette();
    closeCaseStudy();
  }
});

// --- 12. MAGNETIC BUTTONS, 3D TILT, CONTACT FORM, PRINT & GLASS CAUSTICS ---
if (isFinePointer && !prefersReducedMotion) {
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('form-status').textContent = 'Message received. Thank you for reaching out to Kanishkar K.';
  const rect = e.target.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + 30, '#fbbf24', 20, true);
  e.target.reset();
});

document.getElementById('print-resume').addEventListener('click', () => window.print());

function updateGlassSpecular(e) {
  const panel = e.target.closest('.liquid-glass');
  if (!panel) return;
  const rect = panel.getBoundingClientRect();
  panel.style.setProperty('--glass-x', `${e.clientX - rect.left}px`);
  panel.style.setProperty('--glass-y', `${e.clientY - rect.top}px`);
}

if (isFinePointer) {
  document.addEventListener('pointermove', updateGlassSpecular, { passive: true });
} else {
  document.addEventListener('pointerdown', updateGlassSpecular, { passive: true });
}
