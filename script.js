// Interactive behaviors & MoncyDev-inspired GSAP choreography

const PILLARS = [
  {
    tag: "PILLAR 01 // DSA & COMPLEXITY",
    title: "Become a strong problem solver",
    desc: "Build genuine algorithmic thinking rather than relying on memorized patterns—focusing on time and space complexity, edge cases, and clean code optimization in Java.",
    points: [
      "Arrays, Strings, Trees, Graphs & Dynamic Programming",
      "Time & space complexity trade-offs under constraints",
      "Consistent daily reasoning on LeetCode & CodeChef"
    ]
  },
  {
    tag: "PILLAR 02 // COMPLETE ENGINEER",
    title: "Grow beyond frontend and backend",
    desc: "Build deep fluency in my core MERN + Java stack first, then expand steadily into Spring Boot, relational databases, DevOps, and cloud fundamentals.",
    points: [
      "Core stack: Java, JavaScript, React, Node.js, MongoDB",
      "Next frontier: Next.js, Spring Boot, SQL & PostgreSQL",
      "Infrastructure habits: Docker, CI/CD, AWS & testing"
    ]
  },
  {
    tag: "PILLAR 03 // REAL-WORLD PRODUCTS",
    title: "Build software that solves real problems",
    desc: "Move from classroom demos to applications with real workflows—authentication, security, REST APIs, database modeling, and post-deployment improvements.",
    points: [
      "Connecting JWT auth, Express APIs & cloud media storage",
      "Learning how real users interact with deployed features",
      "Preparing to contribute meaningfully to open-source codebases"
    ]
  },
  {
    tag: "PILLAR 04 // SYSTEM ARCHITECTURE",
    title: "Think in systems, not single files",
    desc: "Progress from writing isolated components and functions to understanding object-oriented design, design patterns, LLD, HLD, and scalable architectures.",
    points: [
      "Object-oriented design & clean modular boundaries",
      "Low-Level Design (LLD) & High-Level Design (HLD)",
      "Database architecture & distributed systems basics"
    ]
  },
  {
    tag: "PILLAR 05 // INDEPENDENT ENGINEER",
    title: "Take ownership from idea to debug",
    desc: "Reach the stage where I can navigate unfamiliar repositories, diagnose tricky bugs independently, make sound technical decisions, and review code thoughtfully.",
    points: [
      "Turning raw requirements into working, maintainable software",
      "Reading and debugging large, unfamiliar codebases",
      "Evaluating technical trade-offs clearly"
    ]
  },
  {
    tag: "PILLAR 06 // PROFESSIONAL GROWTH",
    title: "Learn, ship, and grow inside strong teams",
    desc: "Join an engineering team where I can learn from senior developers, communicate clearly, take ownership of deliverables, and eventually mentor peers.",
    points: [
      "Clear written & verbal engineering communication",
      "Ownership of features from design to verification",
      "Continuous feedback loop with experienced engineers"
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initMobileMenu();
  initProjectFilters();
  initVisionPillars();
  initIstClock();
  initScrollSpy();
  initCardSpotlight();
  initGsapChoreography();
});

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
  };

  toggle.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const visibleCards = [];
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visibleCards.push(card);
      });

      if (window.gsap && visibleCards.length) {
        window.gsap.fromTo(
          visibleCards,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out", clearProps: "all" }
        );
      }

      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });
  });
}

function initVisionPillars() {
  const tabs = document.querySelectorAll(".pillar-tab");
  const panel = document.getElementById("pillarPanel");
  const tagEl = document.getElementById("pillarTag");
  const titleEl = document.getElementById("pillarTitle");
  const descEl = document.getElementById("pillarDesc");
  const pointsEl = document.getElementById("pillarPoints");
  if (!tabs.length || !panel || !tagEl || !titleEl || !descEl || !pointsEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.pillar);
      const data = PILLARS[idx];
      if (!data) return;

      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;

      pointsEl.replaceChildren(
        ...data.points.map((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        })
      );

      if (window.gsap) {
        window.gsap.fromTo(
          panel.children,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out", clearProps: "all" }
        );
      }
    });
  });
}

function initIstClock() {
  const el = document.getElementById("istTime");
  if (!el) return;

  const render = () => {
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(now);
      el.textContent = `India · ${formatted} IST`;
    } catch {
      el.textContent = "India · IST";
    }
  };

  render();
  setInterval(render, 30000);
}

function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initCardSpotlight() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  });
}

/**
 * Wraps each word inside masked spans while preserving nested accent spans
 * so we get SplitText-style clipped kinetic reveals using free GSAP core.
 */
function splitElementWords(element) {
  if (!element || element.dataset.splitDone === "true") return [];
  element.dataset.splitDone = "true";

  const wordNodes = [];
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        const mask = document.createElement("span");
        mask.className = "word-mask";
        const inner = document.createElement("span");
        inner.className = "word-inner";
        inner.textContent = part;
        mask.appendChild(inner);
        frag.appendChild(mask);
        wordNodes.push(inner);
      });
      node.replaceWith(frag);
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  };

  Array.from(element.childNodes).forEach(walk);
  return wordNodes;
}

function initGsapChoreography() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof window.gsap === "undefined") return;

  const { gsap } = window;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  initCustomCursor(gsap);
  initMagneticButtons(gsap);
  initImageHoverTilt(gsap);
  initKineticMarquee(gsap);

  // 1. Opening Hero Timeline (clipped word reveal + staggered elements)
  const heroTitle = document.querySelector(".hero-title");
  const heroWords = splitElementWords(heroTitle);
  const heroOthers = gsap.utils
    .toArray(".hero-reveal")
    .filter((el) => !el.classList.contains("hero-title"));

  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (heroWords.length) {
    heroTl.from(heroWords, {
      yPercent: 115,
      opacity: 0,
      duration: 0.78,
      stagger: 0.032,
      clearProps: "transform,opacity"
    });
  }
  if (heroOthers.length) {
    heroTl.from(
      heroOthers,
      {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        clearProps: "all"
      },
      heroWords.length ? "-=0.45" : 0
    );
  }

  if (!window.ScrollTrigger) return;

  // 2. Section Heading Split-Word Reveals on Scroll
  gsap.utils.toArray(".section-title").forEach((heading) => {
    const words = splitElementWords(heading);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 115,
      opacity: 0,
      duration: 0.7,
      stagger: 0.03,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: heading,
        start: "top 86%",
        once: true
      }
    });
  });

  // 3. Narrative Blocks & Staggered Cards
  gsap.utils.toArray(".reveal-block").forEach((block) => {
    gsap.from(block, {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "all",
      scrollTrigger: {
        trigger: block,
        start: "top 86%",
        once: true
      }
    });
  });

  gsap.utils.toArray(".reveal-card").forEach((card, index) => {
    gsap.from(card, {
      y: 28,
      opacity: 0,
      duration: 0.68,
      delay: (index % 3) * 0.06,
      ease: "power2.out",
      clearProps: "all",
      scrollTrigger: {
        trigger: card,
        start: "top 89%",
        once: true
      }
    });
  });

  // 4. Scrubbed Portrait Parallax
  gsap.utils.toArray(".portrait-img, .vision-photo").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: img.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });

  // 5. Metric Count-Up (314, 1620, 215, 1286, 28)
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const state = { val: 0 };

    gsap.to(state, {
      val: target,
      duration: 1.25,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = String(Math.round(state.val));
      },
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      }
    });
  });
}

function initCustomCursor(gsap) {
  const cursor = document.getElementById("customCursor");
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!cursor || !isFinePointer) return;

  const moveX = gsap.quickTo(cursor, "left", { duration: 0.24, ease: "power3.out" });
  const moveY = gsap.quickTo(cursor, "top", { duration: 0.24, ease: "power3.out" });

  window.addEventListener(
    "pointermove",
    (e) => {
      cursor.classList.add("is-visible");
      moveX(e.clientX);
      moveY(e.clientY);
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-visible");
  });

  document.querySelectorAll("a, button, .card, .portrait-frame, .heritage-frame").forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("is-active"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
  });
}

function initImageHoverTilt(gsap) {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) return;

  document.querySelectorAll(".portrait-frame, .heritage-frame").forEach((frame) => {
    gsap.set(frame, { transformPerspective: 900 });
    const rxTo = gsap.quickTo(frame, "rotationX", { duration: 0.4, ease: "power3.out" });
    const ryTo = gsap.quickTo(frame, "rotationY", { duration: 0.4, ease: "power3.out" });

    frame.addEventListener("pointermove", (e) => {
      const rect = frame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rxTo(-ny * 8);
      ryTo(nx * 8);
    });

    frame.addEventListener("pointerleave", () => {
      rxTo(0);
      ryTo(0);
    });
  });
}

function initMagneticButtons(gsap) {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) return;

  document.querySelectorAll("[data-magnetic], .nav-socials a").forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.28;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.28;
      xTo(relX);
      yTo(relY);
    });

    btn.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initKineticMarquee(gsap) {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;

  const tween = gsap.to(track, {
    xPercent: -50,
    duration: 24,
    ease: "none",
    repeat: -1
  });

  track.addEventListener("pointerenter", () => {
    gsap.to(tween, { timeScale: 0.25, duration: 0.35 });
  });

  track.addEventListener("pointerleave", () => {
    gsap.to(tween, { timeScale: 1, duration: 0.35 });
  });
}
