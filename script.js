/* ==========================================================================
   ANIMATION CONFIGURATION (Edit values here to tweak speed & intensity)
   ========================================================================== */
const ANIMATION_CONFIG = {
  // Preloader duration in milliseconds (set to 0 to disable)
  preloaderMinMs: 700,

  // Typing / rotating role animation
  roles: ["MCA Student", "Web Developer", "Full-Stack & AI/ML Builder"],
  typeSpeedMs: 65,
  deleteSpeedMs: 38,
  rolePauseMs: 1700,

  // Custom cursor trailing ring smoothness (0.1 = floaty, 0.35 = snappy)
  cursorLerp: 0.18,

  // Magnetic button pull strength (px offset multiplier)
  magneticStrength: 0.28,

  // Project card 3D tilt max angle in degrees
  tiltMaxDeg: 8,

  // Scroll reveal stagger delay between sibling cards (ms)
  staggerStepMs: 85,

  // Number counter animation duration (ms)
  counterDurationMs: 1300,

  // Hero background particles (desktop only)
  particleCount: 38,
  particleMaxDistance: 130,
  particleSpeed: 0.35,
};

// Feature flags derived from user device & accessibility preferences
const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Enable progressive CSS animation states only when JavaScript executes
document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initPreloader();
  initRoleRotator();
  initScrollEffects();
  initScrollReveal();
  initCounters();
  initSkillMeters();
  initActiveNavOnScroll();
  initProjectFilters();
  initCopyEmail();
  initContactForm();

  // Desktop-only pointer & background effects (skipped on touch / reduced motion)
  if (!PREFERS_REDUCED_MOTION && IS_FINE_POINTER && window.innerWidth > 720) {
    initCustomCursor();
    initMagneticButtons();
    initProjectTilt();
    initHeroParticles();
  }
});

/* ==========================================================================
   1. PRELOADER & HERO ENTRY
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const revealHero = () => document.body.classList.add("hero-ready");

  if (!preloader || PREFERS_REDUCED_MOTION || ANIMATION_CONFIG.preloaderMinMs <= 0) {
    if (preloader) preloader.classList.add("is-done");
    revealHero();
    return;
  }

  // Wait briefly for initial paint + progress bar, then smoothly transition to hero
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

  // Start cycling after the initial hero entry reveal finishes
  setTimeout(tick, ANIMATION_CONFIG.preloaderMinMs + ANIMATION_CONFIG.rolePauseMs);
}

/* ==========================================================================
   3. CUSTOM CURSOR (Dot + Trailing Ring)
   ========================================================================== */
function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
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

    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    }

    const hovered = e.target.closest(interactiveSelector);
    ring.classList.toggle("is-hovering", Boolean(hovered));
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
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
   4. MAGNETIC BUTTONS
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
   5. PROJECT CARDS: 3D TILT + GLARE
   ========================================================================== */
function initProjectTilt() {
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

      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });
}

/* ==========================================================================
   6. HERO PARTICLE CANVAS (Lightweight & pauses when off-screen)
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("hero");
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let isHeroVisible = true;
  let rafId = null;

  const resize = () => {
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;
    canvas.width = width;
    canvas.height = height;
  };

  const createParticles = () => {
    particles = Array.from({ length: ANIMATION_CONFIG.particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * ANIMATION_CONFIG.particleSpeed * 2,
      vy: (Math.random() - 0.5) * ANIMATION_CONFIG.particleSpeed * 2,
      r: Math.random() * 1.8 + 1,
    }));
  };

  const getAccentRgb = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return isDark ? "96, 165, 250" : "37, 99, 235";
  };

  const draw = () => {
    if (!isHeroVisible) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    const rgb = getAccentRgb();
    const maxDist = ANIMATION_CONFIG.particleMaxDistance;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, 0.45)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) {
          draw();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }
}

/* ==========================================================================
   7. SCROLL EFFECTS (Progress Bar, Parallax, Self-Drawing Timeline)
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const timeline = document.getElementById("experience-timeline");
  const timelineProgress = document.getElementById("timeline-progress");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // 1. Top Scroll Progress Bar
    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (PREFERS_REDUCED_MOTION) return;

    // 2. Hero Parallax (desktop only)
    if (window.innerWidth > 720) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (scrollY < window.innerHeight * 1.2) {
          el.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
        }
      });
    }

    // 3. Experience Timeline Self-Drawing Line
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const drawn = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
      timelineProgress.style.transform = `scaleY(${drawn.toFixed(4)})`;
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
  update();
}

/* ==========================================================================
   8. SCROLL REVEAL WITH STAGGERED CHILDREN
   ========================================================================== */
function initScrollReveal() {
  // Assign staggered transition delays to children inside [data-stagger-group]
  document.querySelectorAll("[data-stagger-group]").forEach((group) => {
    const children = group.querySelectorAll(".reveal-child");
    children.forEach((child, index) => {
      child.style.setProperty("--stagger-delay", `${index * ANIMATION_CONFIG.staggerStepMs}ms`);
    });
  });

  const targets = document.querySelectorAll(".reveal, .reveal-child");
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
   9. ANIMATED NUMBER COUNTERS (Real Resume Stats Only)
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
      // Ease out cubic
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
   10. ANIMATED SKILL RINGS & METER BARS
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
   11. THEME TOGGLE (Smooth Transition, No Flash)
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
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    saveTheme(next);

    setTimeout(() => {
      document.documentElement.classList.remove("theme-transition");
    }, 450);
  });
}

/* ==========================================================================
   12. MOBILE HAMBURGER NAVIGATION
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
   13. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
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
   14. PROJECT CATEGORY FILTERS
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
   15. COPY EMAIL & CONTACT FORM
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
