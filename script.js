/* ==========================================================================
   ANIMATION & 3D ENGINE CONFIGURATION (Edit values to tweak speed & depth)
   ========================================================================== */
const ANIMATION_CONFIG = {
  // Vault split-curtain preloader duration in milliseconds (0 to disable)
  preloaderMinMs: 700,

  // Typing / rotating role animation
  roles: ["MCA Student", "Web Developer", "Full-Stack & AI/ML Builder"],
  typeSpeedMs: 65,
  deleteSpeedMs: 38,
  rolePauseMs: 1700,

  // Custom cursor trailing ring smoothness (0.1 = floaty, 0.35 = snappy)
  cursorLerp: 0.18,

  // Magnetic button pull strength
  magneticStrength: 0.25,

  // 3D card tilt max angle in degrees (Metal Card, Projects, Skills, Stats)
  tiltMaxDeg: 10,

  // Hero 3D stage mouse parallax tilt (degrees)
  heroStageTiltDeg: 2.8,

  // Scroll reveal stagger delay between sibling cards (ms)
  staggerStepMs: 85,

  // Number counter animation duration (ms)
  counterDurationMs: 1300,

  // Pure-JS 3D Canvas Polyhedron + Starfield Engine (desktop only)
  canvas3D: {
    fov: 520,
    polyRadius: 185,
    ringRadius: 245,
    starCount: 55,
    baseSpeedY: 0.0045,
    baseSpeedX: 0.0022,
    mouseInfluence: 0.65,
  },
};

// Feature flags derived from device & accessibility preferences
const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Enable progressive CSS animation states only when JavaScript executes
document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initPreloader();
  initRoleRotator();
  initWordIllumination();
  initScrollEffects();
  initScrollReveal();
  initCounters();
  initSkillMeters();
  initActiveNavOnScroll();
  initProjectFilters();
  initCopyEmail();
  initContactForm();

  // Desktop-only 3D, pointer & spotlight effects (disabled on touch / reduced motion)
  if (!PREFERS_REDUCED_MOTION && IS_FINE_POINTER && window.innerWidth > 720) {
    initCustomCursorAndSpotlight();
    initMagneticButtons();
    initCardTilt();
    initHeroStageParallax();
    init3DHeroEngine();
  }
});

/* ==========================================================================
   1. VAULT SPLIT-CURTAIN PRELOADER & HERO ENTRY
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const revealHero = () => document.body.classList.add("hero-ready");

  if (!preloader || PREFERS_REDUCED_MOTION || ANIMATION_CONFIG.preloaderMinMs <= 0) {
    if (preloader) preloader.classList.add("is-done");
    revealHero();
    return;
  }

  setTimeout(() => {
    preloader.classList.add("is-done");
    requestAnimationFrame(revealHero);
  }, ANIMATION_CONFIG.preloaderMinMs);
}

/* ==========================================================================
   2. HERO TYPING / ROTATING ROLES
   ========================================================================== */
function initRoleRotator() {
  const el = document.getElementById("typed-role");
  const roles = ANIMATION_CONFIG.roles;
  if (!el || !roles.length || PREFERS_REDUCED_MOTION) return;

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, ANIMATION_CONFIG.deleteSpeedMs);
    } else {
      charIndex += 1;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex >= currentRole.length) {
        isDeleting = true;
        setTimeout(tick, ANIMATION_CONFIG.rolePauseMs);
        return;
      }
      setTimeout(tick, ANIMATION_CONFIG.typeSpeedMs);
    }
  };

  setTimeout(tick, ANIMATION_CONFIG.preloaderMinMs + ANIMATION_CONFIG.rolePauseMs);
}

/* ==========================================================================
   3. CRED-STYLE WORD-BY-WORD SCROLL ILLUMINATION
   ========================================================================== */
let wordSpans = [];

function initWordIllumination() {
  const container = document.getElementById("word-illuminate");
  if (!container || PREFERS_REDUCED_MOTION) return;

  const words = container.textContent.trim().split(/\s+/);
  container.textContent = "";

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    container.appendChild(span);
    if (index < words.length - 1) {
      container.appendChild(document.createTextNode(" "));
    }
    wordSpans.push(span);
  });
}

function updateWordIllumination() {
  const container = document.getElementById("word-illuminate");
  if (!container || !wordSpans.length || PREFERS_REDUCED_MOTION) return;

  const rect = container.getBoundingClientRect();
  const startY = window.innerHeight * 0.88;
  const endY = window.innerHeight * 0.25;
  const progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
  const litCount = Math.round(progress * wordSpans.length);

  wordSpans.forEach((span, idx) => {
    span.classList.toggle("is-lit", idx < litCount);
  });
}

/* ==========================================================================
   4. CUSTOM CURSOR + GLOBAL AMBIENT SPOTLIGHT
   ========================================================================== */
function initCustomCursorAndSpotlight() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const spotlight = document.getElementById("page-spotlight");
  if (!dot || !ring) return;

  document.body.classList.add("has-custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;

  const interactiveSelector = "a, button, input, textarea, [data-tilt], .tag";

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

    if (spotlight) {
      spotlight.style.setProperty("--spot-x", `${mouseX}px`);
      spotlight.style.setProperty("--spot-y", `${mouseY}px`);
    }

    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      if (spotlight) spotlight.classList.add("is-active");
    }

    const hovered = e.target.closest(interactiveSelector);
    ring.classList.toggle("is-hovering", Boolean(hovered));
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
    if (spotlight) spotlight.classList.remove("is-active");
  });

  const renderRing = () => {
    ringX += (mouseX - ringX) * ANIMATION_CONFIG.cursorLerp;
    ringY += (mouseY - ringY) * ANIMATION_CONFIG.cursorLerp;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(renderRing);
  };

  requestAnimationFrame(renderRing);
}

/* ==========================================================================
   5. MAGNETIC BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  const buttons = document.querySelectorAll("[data-magnetic]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = (e.clientX - rect.left - rect.width / 2) * ANIMATION_CONFIG.magneticStrength;
      const offsetY = (e.clientY - rect.top - rect.height / 2) * ANIMATION_CONFIG.magneticStrength;
      btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   6. HERO 3D STAGE PARALLAX (Multi-Layer Depth Separation)
   ========================================================================== */
function initHeroStageParallax() {
  const hero = document.getElementById("hero");
  const grid = document.querySelector("#hero-stage .hero-grid");
  if (!hero || !grid) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const rotY = nx * ANIMATION_CONFIG.heroStageTiltDeg * 2;
    const rotX = -ny * ANIMATION_CONFIG.heroStageTiltDeg * 2;
    grid.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  });

  hero.addEventListener("mouseleave", () => {
    grid.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

/* ==========================================================================
   7. 3D CARD TILT + HOLOGRAPHIC FOIL ANGLE + GLARE
   ========================================================================== */
function initCardTilt() {
  const cards = document.querySelectorAll("[data-tilt]");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("is-tilting");
    });

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * (ANIMATION_CONFIG.tiltMaxDeg * 2);
      const rotateX = (0.5 - py) * (ANIMATION_CONFIG.tiltMaxDeg * 2);
      const angleDeg = Math.atan2(py - 0.5, px - 0.5) * (180 / Math.PI) + 90;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
      card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--pointer-angle", `${angleDeg.toFixed(1)}deg`);
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });
}

/* ==========================================================================
   8. PURE-VANILLA 3D CANVAS ENGINE (Icosahedron + Gyro Rings + 3D Starfield)
   ========================================================================== */
function init3DHeroEngine() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("hero");
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cfg = ANIMATION_CONFIG.canvas3D;
  let width = 0;
  let height = 0;
  let isHeroVisible = true;
  let rafId = null;

  // Build unit icosahedron vertices & 30 edges
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];

  const icosaVerts = rawVerts.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const icosaEdges = [];
  for (let i = 0; i < icosaVerts.length; i += 1) {
    for (let j = i + 1; j < icosaVerts.length; j += 1) {
      const d = Math.hypot(
        icosaVerts[i].x - icosaVerts[j].x,
        icosaVerts[i].y - icosaVerts[j].y,
        icosaVerts[i].z - icosaVerts[j].z
      );
      if (d < 1.15) {
        icosaEdges.push([i, j]);
      }
    }
  }

  // Orbiting gyroscope ring points
  const ringSegments = 36;
  const ringA = Array.from({ length: ringSegments }, (_, i) => {
    const a = (i / ringSegments) * Math.PI * 2;
    return { x: Math.cos(a), y: Math.sin(a) * 0.35, z: Math.sin(a) };
  });
  const ringB = Array.from({ length: ringSegments }, (_, i) => {
    const a = (i / ringSegments) * Math.PI * 2;
    return { x: Math.cos(a) * 0.85, y: Math.sin(a), z: Math.sin(a) * 0.45 };
  });

  // 3D Starfield nodes
  let stars = [];
  const createStars = () => {
    stars = Array.from({ length: cfg.starCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.1,
      y: (Math.random() - 0.5) * height * 1.1,
      z: (Math.random() - 0.5) * 420,
      r: Math.random() * 1.6 + 0.7,
    }));
  };

  const resize = () => {
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;
    canvas.width = width;
    canvas.height = height;
    createStars();
  };

  let angleX = 0.25;
  let angleY = 0;
  let mouseNormX = 0;
  let mouseNormY = 0;
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    mouseNormX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseNormY = (e.clientY - rect.top) / rect.height - 0.5;
  });

  const rotate3D = (pt, ax, ay) => {
    // Rotate Y
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x1 = pt.x * cosY - pt.z * sinY;
    const z1 = pt.x * sinY + pt.z * cosY;

    // Rotate X
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y2 = pt.y * cosX - z1 * sinX;
    const z2 = pt.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  };

  const project = (pt, centerX, centerY) => {
    const scale = cfg.fov / (cfg.fov + pt.z);
    return {
      x: centerX + pt.x * scale,
      y: centerY + pt.y * scale,
      z: pt.z,
      scale,
    };
  };

  const getColors = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? { primary: "91, 70, 246", secondary: "13, 13, 13" }
      : { primary: "243, 210, 138", secondary: "6, 194, 112" };
  };

  const render = () => {
    if (!isHeroVisible) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    smoothMouseX += (mouseNormX - smoothMouseX) * 0.06;
    smoothMouseY += (mouseNormY - smoothMouseY) * 0.06;

    angleY += cfg.baseSpeedY;
    angleX += cfg.baseSpeedX;

    const totalRotY = angleY + smoothMouseX * cfg.mouseInfluence;
    const totalRotX = angleX - smoothMouseY * cfg.mouseInfluence;

    const centerX = width * 0.72;
    const centerY = height * 0.5;
    const palette = getColors();

    // 1. Draw 3D Starfield
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const rotated = rotate3D(s, smoothMouseY * 0.25, angleY * 0.35 + smoothMouseX * 0.25);
      const p = project(rotated, width * 0.5, height * 0.5);
      if (p.scale > 0.2) {
        const alpha = Math.min(0.55, Math.max(0.08, p.scale * 0.36));
        ctx.beginPath();
        ctx.arc(p.x, p.y, s.r * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.primary}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    // 2. Draw Orbiting 3D Gyroscope Rings
    const drawRing = (ringPoints, radius, rotOffset, rgb) => {
      const projectedRing = ringPoints.map((pt) => {
        const scaled = { x: pt.x * radius, y: pt.y * radius, z: pt.z * radius };
        const rotated = rotate3D(scaled, totalRotX + rotOffset, totalRotY - rotOffset);
        return project(rotated, centerX, centerY);
      });

      for (let i = 0; i < projectedRing.length; i += 1) {
        const a = projectedRing[i];
        const b = projectedRing[(i + 1) % projectedRing.length];
        const depthAlpha = Math.min(0.42, Math.max(0.06, (1 - (a.z + radius) / (radius * 2.4)) * 0.42));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${rgb}, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };

    drawRing(ringA, cfg.ringRadius, 0.35, palette.secondary);
    drawRing(ringB, cfg.ringRadius * 0.88, -0.5, palette.primary);

    // 3. Draw 3D Polyhedron (Icosahedron Wireframe + Depth-Sorted Glowing Nodes)
    const projVerts = icosaVerts.map((v) => {
      const scaled = { x: v.x * cfg.polyRadius, y: v.y * cfg.polyRadius, z: v.z * cfg.polyRadius };
      const rotated = rotate3D(scaled, totalRotX, totalRotY);
      return project(rotated, centerX, centerY);
    });

    for (let i = 0; i < icosaEdges.length; i += 1) {
      const [idxA, idxB] = icosaEdges[i];
      const a = projVerts[idxA];
      const b = projVerts[idxB];
      const avgZ = (a.z + b.z) * 0.5;
      const depthAlpha = Math.min(0.58, Math.max(0.1, (1 - (avgZ + cfg.polyRadius) / (cfg.polyRadius * 2.3)) * 0.58));

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(${palette.primary}, ${depthAlpha.toFixed(3)})`;
      ctx.lineWidth = avgZ < 0 ? 1.5 : 0.9;
      ctx.stroke();
    }

    for (let i = 0; i < projVerts.length; i += 1) {
      const v = projVerts[i];
      const nodeAlpha = Math.min(0.9, Math.max(0.18, v.scale * 0.7));
      ctx.beginPath();
      ctx.arc(v.x, v.y, 2.8 * v.scale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${i % 2 === 0 ? palette.primary : palette.secondary}, ${nodeAlpha.toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  };

  resize();
  render();

  window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) {
          render();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }
}

/* ==========================================================================
   9. SCROLL EFFECTS (Progress Bar, Parallax, Timeline, Word Illumination)
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const timeline = document.getElementById("experience-timeline");
  const timelineProgress = document.getElementById("timeline-progress");
  const parallaxEls = document.querySelectorAll("[data-parallax]:not([data-tilt])");

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (PREFERS_REDUCED_MOTION) return;

    if (window.innerWidth > 720) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (scrollY < window.innerHeight * 1.2) {
          el.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
        }
      });
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const drawn = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
      timelineProgress.style.transform = `scaleY(${drawn.toFixed(4)})`;
    }

    updateWordIllumination();
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ==========================================================================
   10. 3D SCROLL REVEAL WITH STAGGERED CHILDREN
   ========================================================================== */
function initScrollReveal() {
  document.querySelectorAll("[data-stagger-group]").forEach((group) => {
    const children = group.querySelectorAll(".reveal-child");
    children.forEach((child, index) => {
      child.style.setProperty("--stagger-delay", `${index * ANIMATION_CONFIG.staggerStepMs}ms`);
    });
  });

  const targets = document.querySelectorAll(".reveal, .reveal-child, .reveal-3d, .reveal-3d-swing");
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
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   11. ANIMATED NUMBER COUNTERS (Real Resume Stats Only)
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length || PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = ANIMATION_CONFIG.counterDurationMs;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = (target * eased).toFixed(decimals);
      el.textContent = `${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   12. ANIMATED SKILL RINGS & METER BARS
   ========================================================================== */
function initSkillMeters() {
  const cards = document.querySelectorAll(".skill-card[data-skill-ratio]");
  if (!cards.length) return;

  const fillCard = (card) => {
    const ratio = card.dataset.skillRatio || "0";
    card.style.setProperty("--ring-ratio", ratio);
    card.style.setProperty("--meter-ratio", ratio);
  };

  if (PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) {
    cards.forEach(fillCard);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fillCard(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ==========================================================================
   13. THEME TOGGLE (Smooth Transition, No Flash)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const saveTheme = (theme) => {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  toggleBtn.addEventListener("click", () => {
    document.documentElement.classList.add("theme-transition");
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    saveTheme(next);

    setTimeout(() => {
      document.documentElement.classList.remove("theme-transition");
    }, 450);
  });
}

/* ==========================================================================
   14. MOBILE HAMBURGER NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!hamburger || !navMenu) return;

  const closeMenu = () => {
    hamburger.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

/* ==========================================================================
   15. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
   ========================================================================== */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   16. PROJECT CATEGORY FILTERS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* ==========================================================================
   17. COPY EMAIL & CONTACT FORM
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      copyBtn.textContent = "Copied!";
    }

    setTimeout(() => {
      copyBtn.textContent = "Copy";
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
      statusEl.textContent = "Please fill in your name, email, and message.";
      statusEl.classList.add("is-error");
      return;
    }

    statusEl.classList.remove("is-error");
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mohitmbhatt22@gmail.com?subject=${subject}&body=${body}`;

    statusEl.textContent = "Opening your email client with the message pre-filled.";
    form.reset();
  });
}
