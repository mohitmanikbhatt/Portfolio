/* ==========================================================================
   MOTION & 3D CRYSTAL CONFIGURATION (Tweak speed & intensity here)
   ========================================================================== */
const MOTION_CONFIG = {
  // Entry gate [ ENTER ] auto-dismiss delay in ms (click [ ENTER ] to skip immediately)
  entryAutoDismissMs: 1100,

  // Persistent 3D Crystal Companion settings
  crystal: {
    fov: 540,
    baseSize: 135,
    rotSpeedY: 0.006,
    rotSpeedX: 0.0025,
    mouseSteer: 0.55,
    shardCount: 8,
  },

  // Difference-blend cursor smoothing
  cursorLerp: 0.2,

  // Animated counter duration (ms)
  counterDurationMs: 1200,
};

const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  initEntryGate();
  initMenuDrawer();
  initScrollReveals();
  initCounters();
  initWorksControls();
  initScrollOrchestration();
  initDisciplineInteractions();
  initWakeDreamSystem();
  initCopyEmail();
  initContactForm();

  if (!PREFERS_REDUCED_MOTION && IS_FINE_POINTER) {
    initCustomCursor();
  }

  if (!PREFERS_REDUCED_MOTION) {
    init3DCrystalCompanion();
  }
});

/* ==========================================================================
   1. ENTRY GATE ([ ENTER ])
   ========================================================================== */
function initEntryGate() {
  const gate = document.getElementById("entry-gate");
  const btn = document.getElementById("entry-btn");
  if (!gate) return;

  const dismiss = () => gate.classList.add("is-dismissed");

  if (PREFERS_REDUCED_MOTION) {
    dismiss();
    return;
  }

  if (btn) btn.addEventListener("click", dismiss);
  setTimeout(dismiss, MOTION_CONFIG.entryAutoDismissMs);
}

/* ==========================================================================
   2. MINIMALIST RIGHT-ALIGNED MENU DRAWER
   ========================================================================== */
function initMenuDrawer() {
  const toggle = document.getElementById("menu-toggle");
  const toggleText = toggle ? toggle.querySelector(".menu-toggle-text") : null;
  const drawer = document.getElementById("menu-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (toggleText) toggleText.textContent = open ? "CLOSE" : "MENU";
  };

  toggle.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ==========================================================================
   3. DIFFERENCE-BLEND CUSTOM CURSOR ("OPEN")
   ========================================================================== */
function initCustomCursor() {
  const badge = document.getElementById("cursor-badge");
  const label = document.getElementById("cursor-label");
  if (!badge || !label) return;

  document.body.classList.add("has-custom-cursor");

  let targetX = -100;
  let targetY = -100;
  let curX = -100;
  let curY = -100;
  let visible = false;

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!visible) {
      visible = true;
      curX = targetX;
      curY = targetY;
      badge.classList.add("is-visible");
    }

    const openTarget = e.target.closest("[data-cursor]");
    if (openTarget) {
      badge.classList.add("is-open");
      badge.classList.remove("is-pointer");
      label.textContent = openTarget.getAttribute("data-cursor") || "OPEN";
    } else if (e.target.closest("a, button, input, textarea, .discipline-row")) {
      badge.classList.remove("is-open");
      badge.classList.add("is-pointer");
      label.textContent = "";
    } else {
      badge.classList.remove("is-open", "is-pointer");
      label.textContent = "";
    }
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    badge.classList.remove("is-visible");
  });

  const loop = () => {
    curX += (targetX - curX) * MOTION_CONFIG.cursorLerp;
    curY += (targetY - curY) * MOTION_CONFIG.cursorLerp;
    badge.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ==========================================================================
   4. PERSISTENT 3D REFRACTIVE CRYSTAL COMPANION (Pure-JS 3D Facet Engine)
   ========================================================================== */
function init3DCrystalCompanion() {
  const canvas = document.getElementById("crystal-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cfg = MOTION_CONFIG.crystal;
  let width = 0;
  let height = 0;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  };
  resize();
  window.addEventListener("resize", resize);

  // Elongated hexagonal bipyramid crystal vertices (10 verts)
  const sides = 6;
  const ringR = 0.72;
  const midY = 0.28;
  const tipY = 1.25;
  const verts = [
    { x: 0, y: -tipY, z: 0 }, // 0: top tip
    { x: 0, y: tipY, z: 0 },  // 1: bottom tip
  ];

  for (let i = 0; i < sides; i += 1) {
    const a = (i / sides) * Math.PI * 2;
    verts.push({ x: Math.cos(a) * ringR, y: -midY, z: Math.sin(a) * ringR });
  }
  for (let i = 0; i < sides; i += 1) {
    const a = ((i + 0.5) / sides) * Math.PI * 2;
    verts.push({ x: Math.cos(a) * (ringR * 0.92), y: midY, z: Math.sin(a) * (ringR * 0.92) });
  }

  // Triangular faces connecting top, upper ring, lower ring, bottom
  const faces = [];
  for (let i = 0; i < sides; i += 1) {
    const next = (i + 1) % sides;
    const u0 = 2 + i;
    const u1 = 2 + next;
    const l0 = 2 + sides + i;
    const l1 = 2 + sides + next;
    faces.push([0, u1, u0]);     // top cap
    faces.push([u0, u1, l0]);    // upper belt
    faces.push([u1, l1, l0]);    // lower belt
    faces.push([1, l0, l1]);     // bottom cap
  }

  // Floating 3D crystal shards
  const shards = Array.from({ length: cfg.shardCount }, (_, idx) => ({
    angle: (idx / cfg.shardCount) * Math.PI * 2,
    orbitR: 1.55 + (idx % 3) * 0.32,
    yOff: ((idx % 2 === 0 ? 1 : -1) * (0.35 + (idx % 3) * 0.25)),
    size: 10 + (idx % 3) * 5,
    speed: 0.4 + (idx % 3) * 0.18,
  }));

  let mouseX = 0;
  let mouseY = 0;
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX / Math.max(1, width) - 0.5;
    mouseY = e.clientY / Math.max(1, height) - 0.5;
  });

  // Target layout states per section
  let curPosX = 0.5;
  let curPosY = 0.44;
  let curScale = 1.0;
  let curAlpha = 0.95;

  const getZoneTarget = () => {
    const scrollY = window.scrollY;
    const centerProbe = scrollY + height * 0.45;
    const zones = document.querySelectorAll("[data-crystal-zone]");
    let activeZone = "hero";

    zones.forEach((el) => {
      const top = el.offsetTop;
      const bottom = top + el.offsetHeight;
      if (centerProbe >= top && centerProbe <= bottom) {
        activeZone = el.getAttribute("data-crystal-zone") || "hero";
      }
    });

    if (width < 768) {
      if (activeZone === "hero") return { x: 0.5, y: 0.42, scale: 0.72, alpha: 0.85 };
      if (activeZone === "dream" || activeZone === "awards") return { x: 0.5, y: 0.45, scale: 0.75, alpha: 0.42 };
      return { x: 0.85, y: 0.25, scale: 0.42, alpha: 0.25 };
    }

    switch (activeZone) {
      case "hero":
        return { x: 0.5, y: 0.44, scale: 1.0, alpha: 0.96 };
      case "about":
        return { x: 0.82, y: 0.48, scale: 0.68, alpha: 0.75 };
      case "disciplines":
        return { x: 0.86, y: 0.52, scale: 0.52, alpha: 0.48 };
      case "works":
        return { x: 0.88, y: 0.8, scale: 0.48, alpha: 0.55 };
      case "dream":
        return { x: 0.78, y: 0.46, scale: 0.96, alpha: 0.92 };
      case "awards":
        return { x: 0.5, y: 0.36, scale: 1.06, alpha: 0.42 };
      case "contact":
        return { x: 0.84, y: 0.34, scale: 0.62, alpha: 0.68 };
      default:
        return { x: 0.5, y: 0.44, scale: 0.8, alpha: 0.7 };
    }
  };

  let rotX = 0.25;
  let rotY = 0;

  const rotatePt = (p, ax, ay) => {
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    const target = getZoneTarget();
    curPosX += (target.x - curPosX) * 0.06;
    curPosY += (target.y - curPosY) * 0.06;
    curScale += (target.scale - curScale) * 0.06;
    curAlpha += (target.alpha - curAlpha) * 0.06;

    smoothMouseX += (mouseX - smoothMouseX) * 0.07;
    smoothMouseY += (mouseY - smoothMouseY) * 0.07;

    rotY += cfg.rotSpeedY;
    rotX += cfg.rotSpeedX;

    const totalRotY = rotY + smoothMouseX * cfg.mouseSteer;
    const totalRotX = rotX - smoothMouseY * cfg.mouseSteer;

    const cx = width * curPosX;
    const cy = height * curPosY;
    const radius = cfg.baseSize * curScale;
    const isDark = document.body.classList.contains("is-dark-atmosphere") ||
      document.documentElement.getAttribute("data-mode") === "dream";

    // Transform vertices
    const tVerts = verts.map((v) => {
      const scaled = { x: v.x * radius, y: v.y * radius, z: v.z * radius };
      return rotatePt(scaled, totalRotX, totalRotY);
    });

    const pVerts = tVerts.map((v) => {
      const scale = cfg.fov / (cfg.fov + v.z);
      return { x: cx + v.x * scale, y: cy + v.y * scale, z: v.z, scale };
    });

    // Sort faces back-to-front by average Z
    const light = { x: 0.45, y: -0.65, z: -0.6 };
    const sortedFaces = faces
      .map((f) => {
        const a = tVerts[f[0]];
        const b = tVerts[f[1]];
        const c = tVerts[f[2]];
        const avgZ = (a.z + b.z + c.z) / 3;

        // Compute face normal for iridescent lighting
        const ux = b.x - a.x;
        const uy = b.y - a.y;
        const uz = b.z - a.z;
        const vx = c.x - a.x;
        const vy = c.y - a.y;
        const vz = c.z - a.z;
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const dot = (nx / nLen) * light.x + (ny / nLen) * light.y + (nz / nLen) * light.z;

        return { f, avgZ, dot };
      })
      .sort((m, n) => n.avgZ - m.avgZ);

    ctx.save();
    ctx.globalAlpha = curAlpha;

    // Draw crystal faces with iridescent glass / obsidian shading
    sortedFaces.forEach(({ f, dot }, idx) => {
      const p0 = pVerts[f[0]];
      const p1 = pVerts[f[1]];
      const p2 = pVerts[f[2]];

      const intensity = Math.max(0, Math.min(1, (dot + 1) * 0.5));

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();

      if (isDark) {
        // Dark obsidian & glowing violet/cyan crystal facets
        const r = Math.round(35 + intensity * 120);
        const g = Math.round(28 + intensity * 95);
        const b = Math.round(70 + intensity * 185);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.24 + intensity * 0.34).toFixed(2)})`;
        ctx.strokeStyle = `rgba(180, 165, 255, ${(0.28 + intensity * 0.45).toFixed(2)})`;
      } else {
        // Wake mode translucent ice/pearl crystal with cyan & lavender specular highlights
        const shift = (idx % 3) * 14;
        const r = Math.round(185 + intensity * 60 - shift * 0.5);
        const g = Math.round(210 + intensity * 40);
        const b = Math.round(235 + intensity * 20);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.18 + intensity * 0.28).toFixed(2)})`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.42 + intensity * 0.45).toFixed(2)})`;
      }

      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
    });

    // Orbiting 3D mini crystal shards
    shards.forEach((s, i) => {
      const a = s.angle + rotY * s.speed;
      const pos3D = rotatePt(
        {
          x: Math.cos(a) * radius * s.orbitR,
          y: s.yOff * radius,
          z: Math.sin(a) * radius * s.orbitR,
        },
        totalRotX * 0.4,
        0
      );
      const scale = cfg.fov / (cfg.fov + pos3D.z);
      const sx = cx + pos3D.x * scale;
      const sy = cy + pos3D.y * scale;
      const sz = s.size * curScale * scale;

      ctx.beginPath();
      ctx.moveTo(sx, sy - sz);
      ctx.lineTo(sx + sz * 0.6, sy);
      ctx.lineTo(sx, sy + sz);
      ctx.lineTo(sx - sz * 0.6, sy);
      ctx.closePath();

      ctx.fillStyle = isDark
        ? `rgba(155, 123, 255, ${i % 2 === 0 ? 0.5 : 0.3})`
        : `rgba(124, 232, 255, ${i % 2 === 0 ? 0.45 : 0.28})`;
      ctx.strokeStyle = isDark ? "rgba(243, 241, 236, 0.5)" : "rgba(20, 20, 22, 0.22)";
      ctx.lineWidth = 0.8;
      ctx.fill();
      ctx.stroke();
    });

    ctx.restore();
    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

/* ==========================================================================
   5. SCROLL ORCHESTRATION (Progress, Dark Atmosphere, Disciplines Focus, Horizontal Works)
   ========================================================================== */
function initScrollOrchestration() {
  const progressBar = document.getElementById("scroll-progress");
  const dreamSection = document.getElementById("dream-section");
  const awardsSection = document.getElementById("awards");
  const disciplineRows = Array.from(document.querySelectorAll(".discipline-row"));

  const worksSection = document.getElementById("works");
  const worksTrack = document.getElementById("works-track");
  const worksCounter = document.getElementById("works-counter");

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const winH = window.innerHeight;
    const docH = document.documentElement.scrollHeight - winH;

    // 1. Top Scroll Progress Bar
    if (progressBar && docH > 0) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / docH)).toFixed(4)})`;
    }

    // 2. Dark Atmosphere Zone (Sections 04 & 05)
    if (dreamSection && awardsSection) {
      const probe = scrollY + winH * 0.48;
      const darkStart = dreamSection.offsetTop;
      const darkEnd = awardsSection.offsetTop + awardsSection.offsetHeight;
      const inDark = probe >= darkStart && probe <= darkEnd;
      document.body.classList.toggle("is-dark-atmosphere", inDark);
    }

    // 3. (02) Disciplines Scroll-Linked Center Focus
    if (disciplineRows.length) {
      const center = winH * 0.5;
      let closestRow = null;
      let closestDist = Infinity;

      disciplineRows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        const rowCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(rowCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestRow = row;
        }
      });

      if (closestRow && closestDist < winH * 0.45) {
        disciplineRows.forEach((row) => row.classList.toggle("is-focused", row === closestRow));
      }
    }

    // 4. (03) Selected Works Sticky Horizontal Scroll Track (Desktop > 900px)
    if (worksSection && worksTrack) {
      const visibleCards = Array.from(worksTrack.querySelectorAll(".work-card:not(.is-hidden)"));
      const total = visibleCards.length;

      if (window.innerWidth > 900 && total > 0) {
        const sectionTop = worksSection.offsetTop;
        const scrollable = Math.max(1, worksSection.offsetHeight - winH);
        const progress = Math.min(1, Math.max(0, (scrollY - sectionTop) / scrollable));

        const viewport = worksTrack.parentElement;
        const maxShift = Math.max(0, worksTrack.scrollWidth - (viewport ? viewport.clientWidth - 60 : window.innerWidth));
        const shiftX = progress * maxShift;

        worksTrack.style.transform = `translate3d(-${shiftX.toFixed(1)}px, 0, 0)`;

        if (worksCounter) {
          const activeIdx = Math.min(total, Math.max(1, Math.round(progress * (total - 1)) + 1));
          worksCounter.textContent = `${String(activeIdx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        }
      } else if (worksCounter && total > 0) {
        worksTrack.style.transform = "";
        worksCounter.textContent = `01 / ${String(total).padStart(2, "0")}`;
      }
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.__refreshScrollOrchestration = update;
  update();
}

/* ==========================================================================
   6. DISCIPLINES CLICK / HOVER FOCUS
   ========================================================================== */
function initDisciplineInteractions() {
  const rows = document.querySelectorAll(".discipline-row");
  rows.forEach((row) => {
    row.addEventListener("mouseenter", () => {
      rows.forEach((r) => r.classList.toggle("is-focused", r === row));
    });
    row.addEventListener("click", () => {
      rows.forEach((r) => r.classList.toggle("is-focused", r === row));
    });
  });
}

/* ==========================================================================
   7. SELECTED WORKS FILTER PILLS & PREV/NEXT BUTTONS
   ========================================================================== */
function initWorksControls() {
  const pills = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".work-card");
  const worksSection = document.getElementById("works");
  const prevBtn = document.getElementById("work-prev");
  const nextBtn = document.getElementById("work-next");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => p.classList.toggle("active", p === pill));

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });

      if (window.__refreshScrollOrchestration) {
        window.__refreshScrollOrchestration();
      }
    });
  });

  const stepProject = (dir) => {
    if (!worksSection) return;
    const visible = Array.from(document.querySelectorAll(".work-card:not(.is-hidden)"));
    if (visible.length <= 1) return;

    const winH = window.innerHeight;
    const sectionTop = worksSection.offsetTop;
    const scrollable = Math.max(1, worksSection.offsetHeight - winH);
    const curProgress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollable));
    const curIndex = Math.round(curProgress * (visible.length - 1));
    const nextIndex = Math.min(visible.length - 1, Math.max(0, curIndex + dir));
    const targetY = sectionTop + (nextIndex / (visible.length - 1)) * scrollable;

    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  if (prevBtn) prevBtn.addEventListener("click", () => stepProject(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepProject(1));
}

/* ==========================================================================
   8. WAKE | DREAM MODE SWITCH & 3D DREAM ARCHIVE MODAL
   ========================================================================== */
function initWakeDreamSystem() {
  const switchBtn = document.getElementById("wake-dream-switch");
  const wakeLabel = switchBtn ? switchBtn.querySelector(".mode-wake") : null;
  const dreamLabel = switchBtn ? switchBtn.querySelector(".mode-dream") : null;

  const modal = document.getElementById("dream-modal");
  const closeBtn = document.getElementById("dream-close-btn");
  const triggers = [
    document.getElementById("hero-dream-trigger"),
    document.getElementById("open-dream-archive"),
    document.getElementById("contact-dream-btn"),
  ].filter(Boolean);

  const setMode = (mode) => {
    document.documentElement.setAttribute("data-mode", mode);
    if (switchBtn) switchBtn.setAttribute("aria-pressed", String(mode === "dream"));
    if (wakeLabel) wakeLabel.classList.toggle("is-active", mode === "wake");
    if (dreamLabel) dreamLabel.classList.toggle("is-active", mode === "dream");
  };

  let dreamCanvasCleanup = null;

  const openModal = () => {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setMode("dream");
    if (!PREFERS_REDUCED_MOTION) {
      dreamCanvasCleanup = startDreamStarfield();
    }
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (dreamCanvasCleanup) {
      dreamCanvasCleanup();
      dreamCanvasCleanup = null;
    }
  };

  if (switchBtn) {
    switchBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-mode") || "wake";
      const next = current === "wake" ? "dream" : "wake";
      setMode(next);
    });
  }

  triggers.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
}

function startDreamStarfield() {
  const canvas = document.getElementById("dream-bg-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let active = true;
  let rafId = null;
  let w = 0;
  let h = 0;

  const stars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.5 + 0.4,
    speed: Math.random() * 0.0005 + 0.0002,
  }));

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    if (!active) return;
    ctx.clearRect(0, 0, w, h);

    stars.forEach((s, idx) => {
      s.y -= s.speed;
      if (s.y < 0) s.y = 1;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fillStyle = idx % 4 === 0 ? "rgba(155, 123, 255, 0.7)" : "rgba(243, 241, 236, 0.55)";
      ctx.fill();
    });

    rafId = requestAnimationFrame(draw);
  };
  rafId = requestAnimationFrame(draw);

  return () => {
    active = false;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
  };
}

/* ==========================================================================
   9. SCROLL REVEALS, COUNTERS, COPY EMAIL & CONTACT FORM
   ========================================================================== */
function initScrollReveals() {
  const targets = document.querySelectorAll(".reveal, .reveal-blur");
  if (!targets.length) return;

  if (PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length || PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = MOTION_CONFIG.counterDurationMs;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${target.toFixed(decimals)}${suffix}`;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "COPIED";
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      copyBtn.textContent = "COPIED";
    }

    setTimeout(() => {
      copyBtn.textContent = "COPY";
    }, 2000);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "PLEASE FILL IN YOUR NAME, EMAIL, AND MESSAGE.";
      statusEl.classList.add("is-error");
      return;
    }

    statusEl.classList.remove("is-error");
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mohitmbhatt22@gmail.com?subject=${subject}&body=${body}`;

    statusEl.textContent = "OPENING YOUR EMAIL CLIENT...";
    form.reset();
  });
}
