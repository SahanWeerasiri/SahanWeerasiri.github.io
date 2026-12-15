// ============================================================
//  CENTRAL BUILD SPEED CONFIG (increase speedMultiplier to slow down)
// ============================================================
const BUILD_CONFIG = {
  speedMultiplier: 1.85,      // 1.0 = fast, 1.85 = relaxed, 2.5 = very slow
  minWordStepMs: 32,          // minimum ms between words
  heroTitleMs: 700,
  heroEyebrowMs: 850,
  heroBioMs: 1650,
  heroCodeMs: 1200,
  sectionTitleMs: 480,
  expItemMs: 560,
  projectTitleMs: 520,
  projectDateMs: 280,
  projectDescMs: 920,
  achievementItemMs: 420,
  footerTitleMs: 550,
  footerSubMs: 780
};

const T = ms => Math.round(ms * BUILD_CONFIG.speedMultiplier);

const PROJECTS = [
  {
    id: "fyp",
    cat: "cyber",
    title: "Intent2Syscall: eBPF Agentic AI Security",
    team: "Group of 4",
    date: "2026 Mar – Present",
    award: "Final Year Project",
    desc: "Protects operating systems from unintended or malicious OS actions by autonomous AI agents. Benchmarking eBPF enforcement mechanisms and evaluating LLMs for intent-to-policy translation.",
    stack: ["eBPF", "BPF-LSM", "Linux Kernel", "C", "Python", "LLMs"],
    links: [
      { label: "Proposal", url: "https://drive.google.com/file/d/1QsnEhUmousvLd-xVqJS9ldXdujq5yCKH/view?usp=drive_link" },
      { label: "Slides", url: "https://drive.google.com/file/d/1BDfQZ5BVLLQWakwJiFcvxCOiGsP8P99t/view?usp=drive_link" }
    ]
  },
  {
    id: "msd",
    cat: "cyber",
    title: "Enterprise Network Security & Firewall Architecture",
    team: "Group of 4",
    date: "2026 Aug – Present",
    desc: "Assessed network architecture vulnerabilities for the Medical Supplies Division (MoH Sri Lanka), authored remediation recommendations, and evaluated perimeter and internal firewall solutions.",
    stack: ["Network Security", "Firewall Policy", "Segmentation"],
    links: []
  },
  {
    id: "zk",
    cat: "cyber",
    title: "Zero-Knowledge Identity Verification Engine",
    team: "Group of 4",
    date: "2026 Aug – 2026 Oct",
    award: "Techno 2026 Showcase",
    desc: "Privacy-preserving digital identity system proving attribute predicates without exposing personal data. Defined end-to-end flow, selected cryptographic primitives, and authored SRS & architecture docs.",
    stack: ["BBS+", "Bulletproofs", "BLS12-381", "System Design"],
    links: [
      { label: "GitHub", url: "https://github.com/ashanuk/zk" },
      { label: "Video", url: "https://drive.google.com/file/d/1OnRhH7VrNnRM_7FCUib1Kdp2hKNSByIt/view?usp=drive_link" }
    ]
  },
  {
    id: "vigilion",
    cat: "cyber",
    title: "Project Vigilion — Web Domain Scanner",
    team: "Group of 15 (3-Member Subgroup)",
    date: "2025 Aug – 2026 Jun",
    desc: "Microservices cybersecurity auditing suite. Co-built the Web Domain Scanner covering passive/active DNS enumeration, multi-mode service discovery, REST/GraphQL/Swagger crawling, and Smart CDN bypass.",
    stack: ["Python", "FastAPI", "Redis", "Nmap", "RustScan", "Selenium", "Docker"],
    links: [
      { label: "Suite Org", url: "https://github.com/Cyber-Suite-CSE" },
      { label: "Scanner Repo", url: "https://github.com/Cyber-Suite-CSE/web-domain-scanner" }
    ]
  },
  {
    id: "ci-insight",
    cat: "cyber",
    title: "CI-Insight: CI/CD Intelligence & DevSecOps",
    team: "Group of 3",
    date: "2025 Dec – 2026 Feb",
    award: "Devthon 2026 · 2nd Runners Up",
    desc: "Unifies CI/CD pipeline telemetry and AI security diagnostics. Personally built the AI workflow log analysis integration and GitHub OAuth authentication flow.",
    stack: ["TypeScript", "NestJS", "Next.js", "LLMs", "GitHub OAuth"],
    links: [{ label: "GitHub", url: "https://github.com/Dark-Side-Mora/dark-side" }]
  },
  {
    id: "firebase-c2",
    cat: "cyber",
    title: "Firebase-Backed Remote Command & Control",
    team: "Solo",
    date: "2025 Jul – 2025 Dec",
    desc: "Multi-client remote administration prototype for authorized testing over Firebase RTDB, featuring SHA-256 client IDs, dead-client cleanup, auto-reconnection, and a Rich CLI panel.",
    stack: ["Python", "Flask", "SocketIO", "PowerShell", "Firebase RTDB"],
    links: [{ label: "GitHub", url: "https://github.com/SahanWeerasiri/web-sockets-for-bash-with-firebase" }]
  },
  {
    id: "relief",
    cat: "apps",
    title: "School Relief Timetable Management System",
    team: "Solo",
    date: "2026 Oct – 2026 Nov",
    award: "In Production · 100+ Teachers",
    desc: "Automated teacher relief scheduling desktop app actively used in daily school operations—four-tier priority engine, burnout caps, absenteeism analytics, and printable PDF relief slips.",
    stack: ["Python", "Desktop GUI", "PDF Automation"],
    links: []
  },
  {
    id: "volt-plan",
    cat: "apps",
    title: "Volt-Plan B2B Suite (John Keells Holdings)",
    team: "Group of 5",
    date: "2026 May – 2026 Jun",
    desc: "B2B EV transition suite for JKCG (BYD commercial vehicles). Analyzed JKH financial reports to identify the fleet-transition gap and designed the JKH-weighted Fleet Matchmaker scoring function.",
    stack: ["TypeScript", "Next.js", "Python", "Docker"],
    links: [{ label: "GitHub", url: "https://github.com/SahanWeerasiri/volt-plan" }]
  },
  {
    id: "smartcare",
    cat: "apps",
    title: "SmartCare: Cardiac Holter Ecosystem",
    team: "Group of 5",
    date: "2025 Jan – 2026 Dec",
    award: "SLIoT 2025 · Open Champions",
    desc: "End-to-end cardiac ECG Holter monitoring platform for patients and clinicians. Personally built the Flutter patient mobile app and Next.js healthcare provider web dashboard.",
    stack: ["Flutter", "Next.js", "TypeScript"],
    links: [{ label: "GitHub", url: "https://github.com/SahanWeerasiri/Smart_Holter_Monitor" }]
  },
  {
    id: "paradise",
    cat: "apps",
    title: "Paradise Sri Lanka",
    team: "Group of 9",
    date: "2024 Aug – 2024 Oct",
    award: "TechTriathlon 2024 · 1st Runners Up",
    desc: "National-scale tourism app streamlining travel planning and visa workflows. Built the Python PyTesseract OCR passport extractor and contributed to Flutter visa application screens.",
    stack: ["Flutter", "Python", "PyTesseract"],
    links: [{ label: "Passport OCR", url: "https://github.com/SahanWeerasiri/Passport-Data-Extractor" }]
  },
  {
    id: "safe-sl",
    cat: "apps",
    title: "Safe Sri Lanka",
    team: "Group of 5",
    date: "2024 Sep – 2025 Mar",
    award: "IEEE Ballerina · Top 10 & Most Popular",
    desc: "Women's safety mobile app. Integrated Google Maps with real-time unsafe-area markers and built the immediate SOS flow notifying trusted contacts and nearby users with live location.",
    stack: ["React Native", "Google Maps API", "Real-Time Location"],
    links: [{ label: "GitHub", url: "https://github.com/Cognic-AI/Safe-Sri-Lanka" }]
  },
  {
    id: "haritha",
    cat: "apps",
    title: "Haritha Agri-Marketplace",
    team: "Group of 5",
    date: "2024 May – 2024 Sep",
    award: "Idealize 2024 · Finalist",
    desc: "Android marketplace connecting small-scale Sri Lankan farmers with buyers and retailers, supported by crop price forecasting.",
    stack: ["Kotlin", "Android", "Python", "Firebase"],
    links: [{ label: "GitHub", url: "https://github.com/CodeBustersCrafter/Idealize_project_draft" }]
  },
  {
    id: "advisor",
    cat: "apps",
    title: "Intelligent Advisor — Personal Finance",
    team: "Group of 20 (5 Subgroups)",
    date: "2025 Apr – 2025 Jul",
    desc: "Built the LLM financial advisory chatbot, Prophet forecasting integration, AI agents for transaction categorization and budget summarization, tests, and schema-generated Next.js UI.",
    stack: ["Python", "FastAPI", "Next.js", "LLMs", "Prophet"],
    links: [
      { label: "Frontend", url: "https://github.com/Intelligent-Advisor-Sem-4/frontend" },
      { label: "Backend", url: "https://github.com/Intelligent-Advisor-Sem-4/backend" }
    ]
  },
  {
    id: "election-hand",
    cat: "apps",
    title: "Sri Lankan Election Insights & Hand2PC",
    team: "Group of 5 / Solo",
    date: "2024 – 2026",
    desc: "Built the Streamlit + FastAPI manifesto comparison web app (Election Insights) and Hand2PC, an ongoing contactless Linux webcam hand-gesture mouse controller.",
    stack: ["Python", "FastAPI", "Streamlit", "MediaPipe", "OpenCV"],
    links: [
      { label: "Election Insights", url: "https://github.com/Cognic-AI/Election-Insights" },
      { label: "Hand2PC", url: "https://github.com/SahanWeerasiri/hand2pc" }
    ]
  }
];

const CURSOR_SPECS = [
  { name: "Sahan", color: "#3b82f6" },
  { name: "Kernel.eBPF", color: "#06b6d4" },
  { name: "SecOps.AI", color: "#10b981" },
  { name: "Rust.ZK", color: "#8b5cf6" },
  { name: "NetSec", color: "#f59e0b" },
  { name: "Flutter.UI", color: "#ec4899" },
  { name: "Cloud.K8s", color: "#14b8a6" },
  { name: "DevSecOps", color: "#6366f1" }
];

const cursorsLayer = document.getElementById("cursorsLayer");
const CURSORS = CURSOR_SPECS.map(spec => {
  const el = document.createElement("div");
  el.className = "builder-cursor";
  el.style.setProperty("--c", spec.color);
  el.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M4 2l16 9-7 2-3 7z"/></svg><span>${spec.name}</span>`;
  cursorsLayer.appendChild(el);
  return el;
});

// ---- 3D Movie-Collection Deck State ----
const grid = document.getElementById("projectsGrid");
const deckStage = document.getElementById("deckStage");
const deckCounter = document.getElementById("deckCounter");
const prevBtn = document.getElementById("prevCardBtn");
const nextBtn = document.getElementById("nextCardBtn");

let currentList = PROJECTS;
let activeDeckIdx = 0;
let projectsSectionActivated = false;
const builtProjectIds = new Set(); // remembers built cards so swiping back/forward never rebuilds them

const TECH_ICONS = {
  "Python": "devicon-python-plain colored",
  "C": "devicon-c-plain colored",
  "C++": "devicon-cplusplus-plain colored",
  "Java": "devicon-java-plain colored",
  "Kotlin": "devicon-kotlin-plain colored",
  "TypeScript": "devicon-typescript-plain colored",
  "JavaScript": "devicon-javascript-plain colored",
  "React Native": "devicon-react-original colored",
  "React": "devicon-react-original colored",
  "Next.js": "devicon-nextjs-plain",
  "NestJS": "devicon-nestjs-original colored",
  "Flutter": "devicon-flutter-plain colored",
  "FastAPI": "devicon-fastapi-plain colored",
  "Flask": "devicon-flask-original",
  "Node.js": "devicon-nodejs-plain colored",
  "Docker": "devicon-docker-plain colored",
  "Linux Kernel": "devicon-linux-plain",
  "Linux": "devicon-linux-plain",
  "Redis": "devicon-redis-plain colored",
  "Firebase RTDB": "devicon-firebase-plain colored",
  "Firebase": "devicon-firebase-plain colored",
  "MySQL": "devicon-mysql-plain colored",
  "Android": "devicon-android-plain colored",
  "OpenCV": "devicon-opencv-plain colored",
  "Streamlit": "devicon-streamlit-plain colored",
  "PowerShell": "devicon-powershell-plain colored",
  "GitHub OAuth": "devicon-github-original",
  "Google Maps API": "devicon-google-plain colored"
};

function renderTechTag(label) {
  const iconClass = TECH_ICONS[label];
  return `<span class="tag">${iconClass ? `<i class="${iconClass}"></i>` : ""}${label}</span>`;
}

function renderDeck(filter = "all") {
  currentList = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.cat === filter);
  activeDeckIdx = 0;

  grid.innerHTML = currentList.map((p, idx) => {
    const isAlreadyBuilt = builtProjectIds.has(p.id);
    return `
      <article class="project-card ${isAlreadyBuilt ? "built-card" : "unbuilt"}" data-proj-id="${p.id}" data-idx="${idx}">
        <div>
          <div class="proj-top">
            <h3>${isAlreadyBuilt ? p.title : ""}</h3>
            <span class="date">${isAlreadyBuilt ? p.date : ""}</span>
          </div>
          <div class="proj-meta">
            <span class="tag">${p.team}</span>
            ${p.award ? `<span class="tag award">${p.award}</span>` : ""}
          </div>
          <p class="proj-desc" style="margin-top:0.55rem">${isAlreadyBuilt ? p.desc : ""}</p>
        </div>
        <div>
          <div class="proj-meta" style="margin-bottom:0.55rem">
            ${p.stack.map(renderTechTag).join("")}
          </div>
          ${p.links.length ? `<div class="proj-links">${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noreferrer">↗ ${l.label}</a>`).join("")}</div>` : ""}
        </div>
      </article>
    `;
  }).join("");

  updateDeckTransforms();
}

function updateDeckTransforms() {
  const cards = [...grid.querySelectorAll(".project-card")];
  const stepX = window.innerWidth <= 640 ? 90 : 195;
  cards.forEach((card, idx) => {
    const offset = idx - activeDeckIdx;
    card.classList.toggle("is-active", offset === 0);

    if (offset === 0) {
      card.style.transform = "translate3d(0px, 0px, 90px) scale(1) rotateY(0deg)";
      card.style.zIndex = 30;
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
    } else if (offset < 0) {
      // Previous cards stack to the LEFT and BEHIND the active card
      const dist = Math.abs(offset);
      const tx = -Math.min(dist, 3) * stepX;
      const tz = -dist * 95;
      const sc = Math.max(0.72, 1 - dist * 0.11);
      card.style.transform = `translate3d(${tx}px, 0px, ${tz}px) scale(${sc}) rotateY(10deg)`;
      card.style.zIndex = Math.max(1, 20 - dist);
      card.style.opacity = dist > 2 ? "0" : String(Math.max(0.45, 1 - dist * 0.25));
      card.style.pointerEvents = dist <= 2 ? "auto" : "none";
    } else {
      // Upcoming cards stack to the RIGHT and BEHIND the active card
      const dist = offset;
      const tx = Math.min(dist, 3) * stepX;
      const tz = -dist * 95;
      const sc = Math.max(0.72, 1 - dist * 0.11);
      card.style.transform = `translate3d(${tx}px, 0px, ${tz}px) scale(${sc}) rotateY(-10deg)`;
      card.style.zIndex = Math.max(1, 20 - dist);
      card.style.opacity = dist > 2 ? "0" : String(Math.max(0.45, 1 - dist * 0.25));
      card.style.pointerEvents = dist <= 2 ? "auto" : "none";
    }
  });

  deckCounter.textContent = `${activeDeckIdx + 1} / ${currentList.length}`;
  prevBtn.disabled = activeDeckIdx === 0;
  nextBtn.disabled = activeDeckIdx === currentList.length - 1;

  if (projectsSectionActivated) {
    buildActiveDeckCard();
  }
}

function goToCard(idx) {
  const clamped = Math.max(0, Math.min(currentList.length - 1, idx));
  if (clamped === activeDeckIdx) return;
  activeDeckIdx = clamped;
  updateDeckTransforms();
}

prevBtn.addEventListener("click", () => goToCard(activeDeckIdx - 1));
nextBtn.addEventListener("click", () => goToCard(activeDeckIdx + 1));
window.addEventListener("resize", updateDeckTransforms);

// Click side card to bring it to center
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const idx = Number(card.dataset.idx);
  if (idx !== activeDeckIdx) goToCard(idx);
});

// Touch / Pointer Swipe Left & Right
let dragStartX = null;
deckStage.addEventListener("pointerdown", e => {
  if (e.target.closest("a, button")) return;
  dragStartX = e.clientX;
});
deckStage.addEventListener("pointerup", e => {
  if (dragStartX === null) return;
  const dx = e.clientX - dragStartX;
  dragStartX = null;
  if (dx < -45) goToCard(activeDeckIdx + 1);
  else if (dx > 45) goToCard(activeDeckIdx - 1);
});

// Keyboard Arrow navigation when Projects is near viewport
document.addEventListener("keydown", e => {
  if (!projectsSectionActivated) return;
  const rect = document.getElementById("projects").getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    if (e.key === "ArrowRight") goToCard(activeDeckIdx + 1);
    else if (e.key === "ArrowLeft") goToCard(activeDeckIdx - 1);
  }
});

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderDeck(btn.dataset.filter);
  });
});

// ---- Multi-Cursor Parallel Word-by-Word Builder Engine ----
const heroEyebrow = document.getElementById("heroEyebrow");
const heroName = document.getElementById("heroName");
const heroBio = document.getElementById("heroBio");
const buildStatus = document.getElementById("buildStatus");
const buildDot = document.getElementById("buildDot");
const codeInspector = document.getElementById("codeInspector");
const liveCode = document.getElementById("liveCode");
const colorPicker = document.getElementById("colorPicker");

const EYEBROW_TXT = "// BSc Eng (Hons) CSE · Cyber Security · University of Moratuwa";
const NAME_TXT = "Sahan Weerasiri";
const BIO_TXT = "I build security-first systems and practical software across the stack—from Linux kernel enforcement for AI agents and enterprise security automation at WSO2 to distributed scanners, applied cryptography, and production apps.";

let activeTimers = [];
let builtSections = new Set();
let observer = null;
const originalTextMap = new Map();

function schedule(fn, ms) {
  const id = setTimeout(fn, ms);
  activeTimers.push(id);
}

function moveCursor(cursorEl, targetEl, offsetX = 16, offsetY = 12, click = false) {
  if (!targetEl) return;
  const r = targetEl.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return;
  const x = Math.max(8, Math.min(window.innerWidth - 115, r.left + offsetX));
  const y = Math.max(58, Math.min(window.innerHeight - 40, r.top + offsetY));
  cursorEl.classList.add("active");
  cursorEl.style.transform = `translate(${x}px, ${y}px)`;
  if (click) {
    setTimeout(() => cursorEl.classList.add("click"), 160);
    setTimeout(() => cursorEl.classList.remove("click"), 320);
  }
}

function hideCursors() {
  CURSORS.forEach(c => c.classList.remove("active"));
}

function typeWords(el, cursorEl, baseDurationMs = 700, explicitText = null, onDone = null) {
  const full = explicitText ?? originalTextMap.get(el) ?? el.textContent;
  if (!originalTextMap.has(el)) originalTextMap.set(el, full);
  const words = full.split(/(\s+)/);
  el.textContent = "";
  let idx = 0;
  const totalDurationMs = T(baseDurationMs);
  const stepMs = Math.max(BUILD_CONFIG.minWordStepMs, Math.floor(totalDurationMs / Math.max(1, words.length)));

  const iv = setInterval(() => {
    if (idx < words.length) {
      el.textContent += words[idx++];
      if (cursorEl && idx % 2 === 1) {
        const progress = idx / words.length;
        const r = el.getBoundingClientRect();
        moveCursor(cursorEl, el, Math.min(r.width * 0.9, 20 + progress * r.width * 0.75), Math.min(r.height - 6, 10));
      }
    } else {
      clearInterval(iv);
      if (onDone) onDone();
    }
  }, stepMs);
  activeTimers.push(iv);
}

function runCursorQueue(cursorEl, elements, durationPerEl = 450) {
  let i = 0;
  function next() {
    if (i >= elements.length) return;
    const el = elements[i++];
    el.classList.add("built");
    moveCursor(cursorEl, el, 10, 8, true);
    typeWords(el, cursorEl, durationPerEl, null, next);
  }
  next();
}

function buildActiveDeckCard() {
  const proj = currentList[activeDeckIdx];
  if (!proj || builtProjectIds.has(proj.id)) return;
  builtProjectIds.add(proj.id);

  const card = grid.querySelector(`.project-card[data-idx="${activeDeckIdx}"]`);
  if (!card) return;

  const h3 = card.querySelector("h3");
  const date = card.querySelector(".date");
  const desc = card.querySelector(".proj-desc");

  // Wait briefly for the slide-in transition before cursors start building the empty card
  schedule(() => {
    moveCursor(CURSORS[0], h3, 12, 10, true);
    moveCursor(CURSORS[1], date, 8, 8, true);
    moveCursor(CURSORS[2], desc, 16, 14);
    moveCursor(CURSORS[3], card, 260, 200, true);

    typeWords(h3, CURSORS[0], BUILD_CONFIG.projectTitleMs, proj.title);
    typeWords(date, CURSORS[1], BUILD_CONFIG.projectDateMs, proj.date);
    schedule(() => {
      typeWords(desc, CURSORS[2], BUILD_CONFIG.projectDescMs, proj.desc);
    }, T(180));

    // Reveal each tag & link one by one as Rust.ZK (CURSORS[3]) clicks it
    const stackTags = [...card.querySelectorAll(".tag, .proj-links a")];
    const tagDelayStep = 145;
    stackTags.forEach((tag, tIdx) => {
      schedule(() => {
        moveCursor(CURSORS[3], tag, 14, 10, true);
        tag.classList.add("tag-shown");
      }, T(140 + tIdx * tagDelayStep));
    });

    const totalBuildMs = Math.max(
      BUILD_CONFIG.projectTitleMs,
      BUILD_CONFIG.projectDescMs + 180,
      140 + stackTags.length * tagDelayStep + 180
    );

    schedule(() => {
      card.classList.remove("unbuilt");
      card.classList.add("built-card");
      hideCursors();
    }, T(totalBuildMs));
  }, 280);
}

function setThemeColor(hex) {
  document.documentElement.style.setProperty("--accent", hex);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  document.documentElement.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.16)`);
  document.querySelectorAll(".swatch").forEach(s => s.classList.toggle("active", s.dataset.color === hex));
}

document.querySelectorAll(".swatch").forEach(s => {
  s.addEventListener("click", () => setThemeColor(s.dataset.color));
});

function captureAndBlankSectionText(sectionEl) {
  if (sectionEl.id === "projects") {
    const title = sectionEl.querySelector(".section-title");
    if (title) {
      originalTextMap.set(title, title.textContent);
      title.textContent = "";
    }
    return;
  }
  const textEls = sectionEl.querySelectorAll("h2, h3, p, li, .date, .role, .skill-group > span");
  textEls.forEach(el => {
    if (el.children.length === 0 || el.tagName === "LI") {
      if (!originalTextMap.has(el)) originalTextMap.set(el, el.textContent);
      el.textContent = "";
    }
  });
}

function buildSection(sectionEl) {
  const id = sectionEl.id;
  if (builtSections.has(id)) return;
  builtSections.add(id);
  sectionEl.classList.add("drawn");

  if (id === "about") {
    buildStatus.textContent = "8 Cursors Building: Hero Section...";
    codeInspector.classList.add("visible");
    originalTextMap.set(heroEyebrow, EYEBROW_TXT);
    originalTextMap.set(heroName, NAME_TXT);
    originalTextMap.set(heroBio, BIO_TXT);

    sectionEl.querySelector(".avatar-wrap").classList.add("built");
    moveCursor(CURSORS[0], heroName, 10, 14, true);
    moveCursor(CURSORS[1], heroEyebrow, 10, 8, true);
    moveCursor(CURSORS[2], heroBio, 10, 12);
    moveCursor(CURSORS[3], sectionEl.querySelector(".avatar-wrap"), 60, 60, true);

    typeWords(heroEyebrow, CURSORS[1], BUILD_CONFIG.heroEyebrowMs);
    typeWords(heroName, CURSORS[0], BUILD_CONFIG.heroTitleMs);
    typeWords(heroBio, CURSORS[2], BUILD_CONFIG.heroBioMs);

    originalTextMap.set(liveCode, `const engineer = {\n  name: "Sahan Weerasiri",\n  focus: ["eBPF", "AppSec", "Full-Stack"]\n};`);
    typeWords(liveCode, CURSORS[4], BUILD_CONFIG.heroCodeMs);

    schedule(() => {
      colorPicker.classList.add("visible");
      const cyan = document.querySelector('.swatch[data-color="#06b6d4"]');
      moveCursor(CURSORS[5], cyan, 12, 12, true);
    }, T(1250));

    schedule(() => {
      setThemeColor("#06b6d4");
      const blue = document.querySelector('.swatch[data-color="#3b82f6"]');
      moveCursor(CURSORS[5], blue, 12, 12, true);
    }, T(1650));

    schedule(() => {
      setThemeColor("#3b82f6");
      document.getElementById("heroLinks").classList.add("built");
      sectionEl.classList.add("styled");
      codeInspector.classList.remove("visible");
      colorPicker.classList.remove("visible");
      hideCursors();
      buildStatus.textContent = "Scroll down to build next section ↓";
    }, T(2050));
  }

  else if (id === "experience") {
    buildStatus.textContent = "8 Cursors Typing: Experience & Education...";
    const cards = [...sectionEl.querySelectorAll(".card")];
    cards.forEach(c => c.classList.add("built"));

    const title = sectionEl.querySelector(".section-title");
    typeWords(title, CURSORS[0], BUILD_CONFIG.sectionTitleMs);

    const targets = [...sectionEl.querySelectorAll("h3, .date, .role, .muted, li")];
    const buckets = Array.from({ length: 6 }, () => []);
    targets.forEach((t, idx) => buckets[idx % 6].push(t));
    buckets.forEach((bucket, bIdx) => runCursorQueue(CURSORS[bIdx + 1], bucket, BUILD_CONFIG.expItemMs));

    schedule(() => {
      sectionEl.classList.add("styled");
      hideCursors();
      buildStatus.textContent = "Scroll down to build Projects ↓";
    }, T(1900));
  }

  else if (id === "projects") {
    projectsSectionActivated = true;
    buildStatus.textContent = "Swipe / Click Cards to Build Each Project →";
    const title = sectionEl.querySelector(".section-title");
    typeWords(title, CURSORS[0], BUILD_CONFIG.sectionTitleMs);
    schedule(() => sectionEl.classList.add("styled"), T(480));
    buildActiveDeckCard();
  }

  else if (id === "achievements") {
    buildStatus.textContent = "8 Cursors Typing: Skills, Awards & Certs...";
    sectionEl.querySelectorAll(".card, .skill-group, .contact-banner").forEach(el => el.classList.add("built"));
    sectionEl.querySelectorAll(".section-title, .bento-title").forEach((t, i) => typeWords(t, CURSORS[i % CURSORS.length], BUILD_CONFIG.sectionTitleMs));

    const targets = [...sectionEl.querySelectorAll(".skill-group > span, li, .contact-banner h3, .contact-banner p")];
    const buckets = Array.from({ length: 6 }, () => []);
    targets.forEach((t, idx) => buckets[idx % 6].push(t));
    buckets.forEach((bucket, bIdx) => runCursorQueue(CURSORS[bIdx + 2], bucket, BUILD_CONFIG.achievementItemMs));

    schedule(() => {
      sectionEl.classList.add("styled");
      hideCursors();
      document.body.classList.remove("building");
      buildDot.classList.add("done");
      buildStatus.textContent = "Interactive Mode · Swipe Projects Anytime";
    }, T(1850));
  }
}

function startScrollBuilder() {
  activeTimers.forEach(t => { clearTimeout(t); clearInterval(t); });
  activeTimers = [];
  builtSections.clear();
  builtProjectIds.clear();
  projectsSectionActivated = false;
  if (observer) observer.disconnect();

  document.body.classList.add("building");
  buildDot.classList.remove("done");
  setThemeColor("#3b82f6");

  renderDeck("all");
  document.querySelectorAll("#experience .card, #achievements .card, #achievements .skill-group, #contact .footer-inner > div, #heroLinks")
    .forEach(el => el.classList.add("build-item"));

  document.querySelectorAll(".frame").forEach(frame => {
    frame.classList.remove("drawn", "styled");
    captureAndBlankSectionText(frame);
  });
  document.querySelectorAll(".build-item, .avatar-wrap").forEach(el => el.classList.remove("built"));

  heroEyebrow.textContent = "";
  heroName.textContent = "";
  heroBio.textContent = "";
  liveCode.textContent = "";

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        buildSection(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".frame").forEach(frame => observer.observe(frame));
}

// ---- Fixed-Position Section Scroll Snapper ----
const SECTION_LIST = [...document.querySelectorAll(".frame")];
let currentSectionIdx = 0;
let isWheelLocked = false;

function scrollToSection(idx) {
  const clamped = Math.max(0, Math.min(SECTION_LIST.length - 1, idx));
  currentSectionIdx = clamped;
  const target = SECTION_LIST[clamped];
  const top = target.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

window.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) < 8) return;
  e.preventDefault();
  if (isWheelLocked) return;
  isWheelLocked = true;
  if (e.deltaY > 0) scrollToSection(currentSectionIdx + 1);
  else scrollToSection(currentSectionIdx - 1);
  setTimeout(() => { isWheelLocked = false; }, 650);
}, { passive: false });

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "PageDown") {
    e.preventDefault();
    scrollToSection(currentSectionIdx + 1);
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    scrollToSection(currentSectionIdx - 1);
  }
});

// Sync currentSectionIdx if user clicks nav links
document.querySelectorAll(".studio-nav a").forEach(a => {
  a.addEventListener("click", (e) => {
    const targetId = a.getAttribute("href").slice(1);
    const idx = SECTION_LIST.findIndex(s => s.id === targetId);
    if (idx !== -1) {
      e.preventDefault();
      scrollToSection(idx);
    }
  });
});

// ---- Light / Dark Theme Toggle ----
const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.textContent = theme === "light" ? "🌙 Dark" : "☀️ Light";
}
applyTheme(localStorage.getItem("portfolio-theme") || "dark");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "light" ? "dark" : "light");
});

startScrollBuilder();
