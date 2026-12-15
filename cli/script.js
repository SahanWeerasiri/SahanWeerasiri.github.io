const PROJECTS = [
  {
    slug: "intent2syscall",
    title: "Intent2Syscall: eBPF Agentic AI Security",
    cat: "cyber",
    anim: "ebpf",
    date: "2026 Mar – Present",
    team: "Group of 4",
    badge: "Final Year Project",
    desc: "Protects operating systems from unintended actions by autonomous AI agents. Benchmarking eBPF enforcement mechanisms and evaluating LLMs for intent-to-policy translation.",
    stack: ["eBPF", "BPF-LSM", "Linux Kernel", "C", "Python", "LLMs"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "firewall",
    title: "Enterprise Network Security & Firewall Architecture",
    cat: "cyber",
    anim: "firewall",
    date: "2026 Aug – Present",
    team: "Group of 4",
    desc: "Assessed network architecture vulnerabilities for the Medical Supplies Division (MoH Sri Lanka), authored remediation recommendations, and evaluated perimeter and internal firewall solutions.",
    stack: ["Network Security", "Firewall Policy", "Segmentation"],
    links: []
  },
  {
    slug: "zk",
    title: "Zero-Knowledge Identity Verification Engine",
    cat: "cyber",
    anim: "zk",
    date: "2026 Aug – 2026 Oct",
    team: "Group of 4",
    badge: "Techno 2026 Showcase",
    desc: "Privacy-preserving digital identity system proving attribute predicates without exposing personal data. Defined end-to-end flow, selected cryptographic primitives, and authored SRS & architecture docs.",
    stack: ["BBS+", "Bulletproofs", "BLS12-381", "System Design"],
    links: [
      { label: "GitHub", href: "https://github.com/SahanWeerasiri" },
      { label: "Demo Video", href: "#" }
    ]
  },
  {
    slug: "vigilion",
    title: "Web Domain Scanner (Project Vigilion)",
    cat: "cyber",
    anim: "recon",
    date: "2025",
    team: "Group of 3 (15-person Suite)",
    desc: "Built the domain discovery engine for Cyber-Suite CSE's Vigilion platform: passive/active DNS enumeration, port-scan service discovery, CDN detection with browser-automated bypass, and AI-enhanced API discovery.",
    stack: ["Python", "DNS", "Browser Automation", "REST / GraphQL / Swagger"],
    links: [{ label: "Cyber-Suite CSE", href: "https://github.com/orgs/Cyber-Suite-CSE/repositories" }]
  },
  {
    slug: "ci-insight",
    title: "CI Insight",
    cat: "cyber",
    anim: "ci",
    date: "2026",
    team: "Group of 3",
    badge: "2nd Runners Up · Devthon 2026",
    desc: "AI-powered CI/CD failure diagnostic platform that classifies build/test errors and surfaces root causes. Built the AI log analysis engine and GitHub OAuth integration.",
    stack: ["Python", "LLMs", "GitHub OAuth", "CI/CD"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "defense",
    title: "Defensive Programming & Security Lab",
    cat: "cyber",
    anim: "ebpf",
    date: "2025",
    team: "Solo",
    desc: "Demonstrated practical software hardening against buffer overflows, integer issues, injection, and unsafe input handling with secure C/C++ coding patterns.",
    stack: ["C", "C++", "Secure Coding", "Memory Safety"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "relief",
    title: "School Relief Management System",
    cat: "app",
    anim: "app",
    date: "2025 – Present",
    team: "Solo",
    badge: "In Production (100+ Teachers)",
    desc: "Automated teacher relief scheduling desktop app actively used daily by a school—four-tier priority matching, workload balancing, and printable duty slips.",
    stack: ["Python", "Desktop UI", "Scheduling"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "voltplan",
    title: "Volt-Plan B2B Suite (John Keells Holdings)",
    cat: "app",
    anim: "app",
    date: "2026 May – 2026 Jun",
    team: "Group of 5",
    desc: "B2B EV transition suite for JKCG (BYD commercial vehicles). Analyzed JKH financial reports to identify the fleet-transition gap and designed the JKH-weighted Fleet Matchmaker scoring function.",
    stack: ["TypeScript", "Next.js", "Python", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri/volt-plan" }]
  },
  {
    slug: "holter",
    title: "Cardiac Holter Monitoring Ecosystem",
    cat: "app",
    anim: "app",
    date: "2025",
    team: "Group of 5",
    badge: "Champions · SLIoT 2025",
    desc: "End-to-end cardiac ECG Holter monitoring platform for patients and clinicians. Personally built the Flutter patient mobile app and Next.js healthcare provider web dashboard.",
    stack: ["Flutter", "Next.js", "IoT", "Healthcare"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "paradise",
    title: "Paradise Sri Lanka",
    cat: "app",
    anim: "app",
    date: "2024",
    team: "Group of 9",
    badge: "1st Runners Up · Tech-Triathlon 2024",
    desc: "Smart tourism companion platform. Implemented OCR document extraction for automated visa/form filling and contributed to the Flutter visa-application workflow.",
    stack: ["Flutter", "Python", "OCR"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "safeher",
    title: "SafeHer",
    cat: "app",
    anim: "app",
    date: "2024",
    team: "Group of 5",
    badge: "Finalist · Idealize 2024",
    desc: "Women's safety mobile app. Integrated Google Maps with real-time unsafe-area markers and built the immediate SOS flow notifying trusted contacts and nearby users with live location.",
    stack: ["Kotlin", "Google Maps", "Firebase"],
    links: [{ label: "GitHub", href: "https://github.com/CodeBustersCrafter/Idealize_project_draft" }]
  },
  {
    slug: "advisor",
    title: "Intelligent Financial Advisor",
    cat: "app",
    anim: "app",
    date: "2025",
    team: "20-Person Capstone",
    desc: "Multi-agent personal finance platform. Built the LLM chatbot, budget summarization, Prophet-based expense forecasting, and categorization/prediction agents.",
    stack: ["Python", "LLMs", "Prophet", "AI Agents"],
    links: [{ label: "GitHub", href: "https://github.com/Intelligent-Advisor-Sem-4/backend/tree/main/llm" }]
  },
  {
    slug: "cybercrime",
    title: "Sri Lanka Cyber Crime Portal",
    cat: "app",
    anim: "recon",
    date: "2025",
    team: "Group of 5",
    desc: "Cyber incident reporting and awareness web platform. Built the interactive web application frontend and API integration with Streamlit and FastAPI.",
    stack: ["Streamlit", "FastAPI", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  },
  {
    slug: "hand2pc",
    title: "Hand2PC: Gesture Mouse Controller",
    cat: "app",
    anim: "app",
    date: "2025 – Present",
    team: "Solo",
    desc: "Contactless Linux desktop controller translating webcam hand gestures into cursor navigation and clicks; actively refining precision and two-hand action separation.",
    stack: ["Python", "Computer Vision", "Linux"],
    links: [{ label: "GitHub", href: "https://github.com/SahanWeerasiri" }]
  }
];

const COMMANDS = [
  "whoami", "experience", "projects", "projects --cyber", "projects --app", "projects --all",
  "next", "prev", "open ", "skills", "awards", "cv",
  "download cv", "download cv --full",
  "portrait --braille", "portrait --photo",
  "theme dark", "theme light", "theme toggle",
  "scroll up", "scroll down", "help", "clear"
];

const promptPath = document.getElementById("promptPath");
const cmdInput = document.getElementById("cmdInput");
const promptForm = document.getElementById("promptForm");
const promptFeedback = document.getElementById("promptFeedback");
const themeToggle = document.getElementById("themeToggle");
const brailleArt = document.getElementById("brailleArt");
const photoCutout = document.getElementById("photoCutout");
const portraitModeLabel = document.getElementById("portraitModeLabel");
const portraitToggleBtn = document.getElementById("portraitToggleBtn");

const filterTabs = document.getElementById("filterTabs");
const projectList = document.getElementById("projectList");
const inspectorCmd = document.getElementById("inspectorCmd");
const buildTrace = document.getElementById("buildTrace");
const projectDetail = document.getElementById("projectDetail");
const projCounter = document.getElementById("projCounter");
const prevProjBtn = document.getElementById("prevProjBtn");
const nextProjBtn = document.getElementById("nextProjBtn");

let activePane = "whoami";
let currentFilter = "all";
let filteredProjects = [...PROJECTS];
let activeProjIdx = 0;
let cmdHistory = [];
let historyIdx = -1;
let animTimers = [];
let isAutoTyping = false;

// Render Braille portrait
if (Array.isArray(window.BRAILLE_PORTRAIT)) {
  brailleArt.textContent = window.BRAILLE_PORTRAIT.join("\n");
}

function setPortraitMode(mode) {
  const isPhoto = mode === "photo";
  brailleArt.classList.toggle("hidden", isPhoto);
  photoCutout.classList.toggle("hidden", !isPhoto);
  portraitModeLabel.textContent = isPhoto ? "profile-cutout.png" : "portrait.braille";
  portraitToggleBtn.textContent = isPhoto ? "Switch to Braille" : "Switch to Photo";
}
portraitToggleBtn.addEventListener("click", () => {
  const showingPhoto = !photoCutout.classList.contains("hidden");
  setPortraitMode(showingPhoto ? "braille" : "photo");
});

// Theme Toggle
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀ Light" : "🌙 Dark";
  localStorage.setItem("cli_portfolio_theme", theme);
}
const savedTheme = localStorage.getItem("cli_portfolio_theme");
if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(cur === "dark" ? "light" : "dark");
});

// Pane Switching
function switchPane(paneName) {
  activePane = paneName;
  document.querySelectorAll(".pane").forEach(p => p.classList.toggle("active", p.dataset.pane === paneName));
  document.querySelectorAll(".cmd-chip").forEach(c => c.classList.toggle("active", c.dataset.cmd === paneName));
  promptPath.textContent = `~/${paneName}`;
  if (paneName === "projects") {
    renderProjectList();
    selectProject(activeProjIdx);
  }
}

// Clear running animation timers
function clearAnimTimers() {
  animTimers.forEach(clearTimeout);
  animTimers = [];
}

function scheduleAnim(fn, ms) {
  const id = setTimeout(fn, ms);
  animTimers.push(id);
}

// Domain-specific build traces per project animation type
function getTraceSteps(proj) {
  switch (proj.anim) {
    case "zk":
      return [
        { tag: "[BLS12-381]", text: "Loading BBS+ issuer public key & Pedersen commitments...", status: "OK" },
        { tag: "[BULLETPROOF]", text: "Verifying range & predicate proof without revealing attributes...", status: "VERIFIED" },
        { tag: "[CIPHER]", text: `Decrypting ./projects/${proj.slug}.enc -> plaintext`, status: "DONE" }
      ];
    case "ebpf":
      return [
        { tag: "[eBPF-PROBE]", text: "Attaching tracepoints: sys_enter_execve, sys_enter_openat...", status: "ATTACHED" },
        { tag: "[BPF-LSM]", text: "Evaluating intent-to-syscall policy graph...", status: "ALLOW" },
        { tag: "[KERNEL]", text: `Streaming verified metadata for ${proj.slug}`, status: "READY" }
      ];
    case "firewall":
      return [
        { tag: "[NET-AUDIT]", text: "Scanning WAN <-> DMZ <-> Internal VLANs...", status: "MAPPED" },
        { tag: "[ACL-CHECK]", text: "WAN:443 -> DMZ [ALLOW] | WAN:22 -> INT [DROP]", status: "ENFORCED" },
        { tag: "[POLICY]", text: "Loading architecture review & firewall recommendations", status: "READY" }
      ];
    case "recon":
      return [
        { tag: "[DNS-ENUM]", text: "Querying CT logs, Wayback & DNS records...", status: "200 OK" },
        { tag: "[PORT-SCAN]", text: "Probing top ports & fingerprinting services (CDN bypass)...", status: "OPEN" },
        { tag: "[API-DISCO]", text: "Enumerating REST / GraphQL / Swagger endpoints", status: "COMPLETE" }
      ];
    case "ci":
      return [
        { tag: "[OAUTH]", text: "Authenticating GitHub repository workflow run...", status: "OK" },
        { tag: "[AI-DIFF]", text: "Parsing failed job logs & classifying root cause...", status: "DIAGNOSED" },
        { tag: "[PIPELINE]", text: "Rendering build insight report", status: "PASS" }
      ];
    default:
      return [
        { tag: "[MOUNT]", text: `Resolving module ./apps/${proj.slug}...`, status: "OK" },
        { tag: "[RUNTIME]", text: `Loaded stack (${proj.stack.slice(0, 3).join(", ")})`, status: "READY" }
      ];
  }
}

// Scramble / decrypt text effect for ZK & cyber projects
function scrambleReveal(el, finalText, durationMs = 520) {
  const glyphs = "0123456789abcdef#$%@!*";
  const start = performance.now();
  function frame(now) {
    const progress = Math.min(1, (now - start) / durationMs);
    const lockCount = Math.floor(progress * finalText.length);
    let out = "";
    for (let i = 0; i < finalText.length; i++) {
      if (i < lockCount || finalText[i] === " ") {
        out += finalText[i];
      } else {
        out += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) {
      const id = setTimeout(() => requestAnimationFrame(frame), 28);
      animTimers.push(id);
    } else {
      el.textContent = finalText;
    }
  }
  requestAnimationFrame(frame);
}

function renderProjectList() {
  projectList.innerHTML = filteredProjects.map((p, i) => `
    <button type="button" class="proj-item ${i === activeProjIdx ? "active" : ""}" data-idx="${i}">
      <span><span class="proj-item-idx">${String(i + 1).padStart(2, "0")}</span> ${p.title}</span>
      <span class="proj-item-anim">${p.anim}</span>
    </button>
  `).join("");
}

function renderProjectContent(proj, animate = true) {
  const linksHtml = proj.links.length
    ? `<div class="proj-links">${proj.links.map(l => `<a href="${l.href}" target="_blank" rel="noreferrer">↗ ${l.label}</a>`).join("")}</div>`
    : "";

  projectDetail.innerHTML = `
    <div>
      <div class="proj-detail-top">
        <h3 id="projTitleEl">${proj.title}</h3>
        <span class="date">${proj.date}</span>
      </div>
      <div class="proj-badges">
        <span class="tag">${proj.team}</span>
        ${proj.badge ? `<span class="tag award">★ ${proj.badge}</span>` : ""}
      </div>
    </div>
    <p class="proj-desc" id="projDescEl">${proj.desc}</p>
    <div>
      <div class="proj-stack">${proj.stack.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      ${linksHtml ? `<div style="margin-top:0.75rem">${linksHtml}</div>` : ""}
    </div>
  `;

  if (animate && (proj.anim === "zk" || proj.anim === "recon" || proj.anim === "ebpf")) {
    const titleEl = document.getElementById("projTitleEl");
    const descEl = document.getElementById("projDescEl");
    if (titleEl) scrambleReveal(titleEl, proj.title, 650);
    if (descEl) scrambleReveal(descEl, proj.desc, 650);
  }
}

function selectProject(idx) {
  clearAnimTimers();
  activeProjIdx = Math.max(0, Math.min(filteredProjects.length - 1, idx));
  const proj = filteredProjects[activeProjIdx];

  projectList.querySelectorAll(".proj-item").forEach((el, i) => el.classList.toggle("active", i === activeProjIdx));
  const activeEl = projectList.querySelector(".proj-item.active");
  if (activeEl) activeEl.scrollIntoView({ block: "nearest", inline: "nearest" });

  inspectorCmd.textContent = `$ ./inspect --mode=${proj.anim} ${proj.slug}`;
  projCounter.textContent = `${activeProjIdx + 1} / ${filteredProjects.length}`;
  prevProjBtn.disabled = activeProjIdx === 0;
  nextProjBtn.disabled = activeProjIdx === filteredProjects.length - 1;

  const steps = getTraceSteps(proj);
  buildTrace.innerHTML = "";
  projectDetail.innerHTML = `<p class="muted" style="font-family:var(--mono);font-size:0.84rem;">Executing ${proj.anim} sequence...</p>`;

  steps.forEach((step, stepIdx) => {
    scheduleAnim(() => {
      const line = document.createElement("div");
      line.className = "trace-line";
      const tagSpan = document.createElement("span");
      tagSpan.className = "trace-tag";
      tagSpan.textContent = step.tag;
      const textSpan = document.createElement("span");
      textSpan.textContent = step.text;
      const okSpan = document.createElement("span");
      okSpan.className = "trace-ok";
      okSpan.textContent = `[${step.status}]`;
      line.append(tagSpan, textSpan, okSpan);
      buildTrace.appendChild(line);

      if (stepIdx === steps.length - 1) {
        scheduleAnim(() => {
          renderProjectContent(proj, true);
        }, 220);
      }
    }, stepIdx * 460);
  });
}

// Project Filters & Navigation
function applyProjectFilter(cat) {
  currentFilter = cat;
  filterTabs.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.filter === cat));
  filteredProjects = cat === "all" ? [...PROJECTS] : PROJECTS.filter(p => p.cat === cat);
  activeProjIdx = 0;
  if (activePane !== "projects") {
    switchPane("projects");
  } else {
    renderProjectList();
    selectProject(0);
  }
}

filterTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  applyProjectFilter(btn.dataset.filter);
});

projectList.addEventListener("click", (e) => {
  const item = e.target.closest(".proj-item");
  if (!item) return;
  selectProject(Number(item.dataset.idx));
});

prevProjBtn.addEventListener("click", () => selectProject(activeProjIdx - 1));
nextProjBtn.addEventListener("click", () => selectProject(activeProjIdx + 1));

function triggerDownload(href, filename) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  promptFeedback.textContent = `downloading ${filename}...`;
}

const UNSAFE_INPUT_RE = /(\.\.|[/\\]|%2e|\0|[;|&`$<>(){}])/i;
const SAFE_QUERY_RE = /^[a-z0-9-\s]+$/;

// Command Execution
function executeCommand(raw) {
  const trimmed = String(raw || "").slice(0, 80).trim();
  promptFeedback.textContent = "";
  if (!trimmed) return;

  if (UNSAFE_INPUT_RE.test(trimmed)) {
    promptFeedback.textContent = "[SEC-GUARD] blocked unsafe path or payload";
    return;
  }

  const cmd = trimmed.toLowerCase();
  if (cmdHistory[cmdHistory.length - 1] !== cmd) {
    cmdHistory.push(cmd);
    if (cmdHistory.length > 50) cmdHistory.shift();
  }
  historyIdx = cmdHistory.length;

  if (cmd === "clear" || cmd === "cls" || cmd === "whoami" || cmd === "about") {
    switchPane("whoami");
    return;
  }
  if (cmd === "exp" || cmd === "experience" || cmd === "work") {
    switchPane("experience");
    return;
  }
  if (cmd === "projects" || cmd === "ls" || cmd === "ls projects" || cmd === "projects --all" || cmd === "filter all") {
    if (cmd.includes("--all") || cmd.includes("filter")) applyProjectFilter("all");
    else switchPane("projects");
    return;
  }
  if (cmd === "projects --cyber" || cmd === "filter cyber") {
    applyProjectFilter("cyber");
    return;
  }
  if (cmd === "projects --app" || cmd === "projects --apps" || cmd === "filter app") {
    applyProjectFilter("app");
    return;
  }
  if (cmd === "next" || cmd === "n") {
    if (activePane !== "projects") switchPane("projects");
    else selectProject(activeProjIdx + 1);
    return;
  }
  if (cmd === "prev" || cmd === "p" || cmd === "previous") {
    if (activePane !== "projects") switchPane("projects");
    else selectProject(activeProjIdx - 1);
    return;
  }
  if (cmd === "skills" || cmd === "stack") {
    switchPane("skills");
    return;
  }
  if (cmd === "awards" || cmd === "certs" || cmd === "achievements") {
    switchPane("awards");
    return;
  }
  if (cmd === "cv" || cmd === "resume") {
    switchPane("cv");
    return;
  }
  if (cmd === "download cv" || cmd === "download cv --1page" || cmd === "cv --download") {
    triggerDownload("../Sahan_Weerasiri_CV_1Page.pdf", "Sahan_Weerasiri_CV_1Page.pdf");
    return;
  }
  if (cmd === "download cv --full" || cmd === "cv --full") {
    triggerDownload("../Sahan_Weerasiri_Full_CV.pdf", "Sahan_Weerasiri_Full_CV.pdf");
    return;
  }
  if (cmd === "help" || cmd === "?") {
    switchPane("help");
    return;
  }
  if (cmd === "portrait --photo") {
    switchPane("whoami");
    setPortraitMode("photo");
    return;
  }
  if (cmd === "portrait --braille" || cmd === "portrait --ascii") {
    switchPane("whoami");
    setPortraitMode("braille");
    return;
  }
  if (cmd === "theme light" || cmd === "light") {
    setTheme("light");
    return;
  }
  if (cmd === "theme dark" || cmd === "dark") {
    setTheme("dark");
    return;
  }
  if (cmd === "theme toggle" || cmd === "theme") {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(cur === "dark" ? "light" : "dark");
    return;
  }
  if (cmd === "scroll down") {
    const target = activePane === "projects" ? projectList : document.getElementById("termViewport");
    target.scrollBy({ top: 220, left: 220, behavior: "smooth" });
    return;
  }
  if (cmd === "scroll up") {
    const target = activePane === "projects" ? projectList : document.getElementById("termViewport");
    target.scrollBy({ top: -220, left: -220, behavior: "smooth" });
    return;
  }
  if (cmd.startsWith("open ")) {
    const query = cmd.slice(5).trim();
    if (!SAFE_QUERY_RE.test(query)) {
      promptFeedback.textContent = "[SEC-GUARD] invalid project identifier";
      return;
    }
    const allIdx = PROJECTS.findIndex(p => p.slug.includes(query) || p.title.toLowerCase().includes(query));
    if (allIdx !== -1) {
      currentFilter = "all";
      filteredProjects = [...PROJECTS];
      filterTabs.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.filter === "all"));
      activeProjIdx = allIdx;
      switchPane("projects");
      return;
    }
    promptFeedback.textContent = `project not found: ${query}`;
    return;
  }

  promptFeedback.textContent = `unknown cmd: ${cmd} (try 'help')`;
}

// Mouse-First Auto-Type into Prompt
function autoTypeAndRun(cmd) {
  if (isAutoTyping) return;
  isAutoTyping = true;
  cmdInput.value = "";
  let i = 0;
  const tick = setInterval(() => {
    cmdInput.value += cmd[i];
    i++;
    if (i >= cmd.length) {
      clearInterval(tick);
      setTimeout(() => {
        executeCommand(cmd);
        cmdInput.value = "";
        isAutoTyping = false;
      }, 90);
    }
  }, 24);
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(".cmd-trigger");
  if (!trigger) return;
  const cmd = trigger.dataset.cmd;
  if (cmd) autoTypeAndRun(cmd);
});

promptForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = cmdInput.value;
  cmdInput.value = "";
  executeCommand(val);
});

// Keyboard shortcuts: Tab autocomplete, Up/Down history, Left/Right in Projects
cmdInput.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const val = cmdInput.value.trim().toLowerCase();
    if (!val) return;
    const match = COMMANDS.find(c => c.startsWith(val));
    if (match) cmdInput.value = match;
  } else if (e.key === "ArrowUp") {
    if (cmdHistory.length && historyIdx > 0) {
      e.preventDefault();
      historyIdx--;
      cmdInput.value = cmdHistory[historyIdx];
    }
  } else if (e.key === "ArrowDown") {
    if (historyIdx < cmdHistory.length - 1) {
      e.preventDefault();
      historyIdx++;
      cmdInput.value = cmdHistory[historyIdx];
    } else {
      historyIdx = cmdHistory.length;
      cmdInput.value = "";
    }
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== cmdInput) {
    e.preventDefault();
    cmdInput.focus();
  } else if (activePane === "projects" && document.activeElement !== cmdInput) {
    if (e.key === "ArrowRight") selectProject(activeProjIdx + 1);
    else if (e.key === "ArrowLeft") selectProject(activeProjIdx - 1);
  }
});
