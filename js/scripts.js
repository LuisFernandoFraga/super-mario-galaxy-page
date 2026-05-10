function initFloatingNav() {
  const nav = document.querySelector(".floating-nav");
  const hero = document.getElementById("hero");

  let threshold = 0;
  let ticking = false;

  function computeThreshold() {
    if (hero) {
      threshold = hero.offsetHeight * 0.6;
    } else {
      threshold = window.innerHeight * 0.45;
    }
  }

  function updateVisibility() {
    if (!nav) return;
    if (window.scrollY >= threshold) {
      nav.classList.add("visible");
    } else {
      nav.classList.remove("visible");
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateVisibility();
        ticking = false;
      });
    }
  }

  function onResize() {
    computeThreshold();
    updateVisibility();
  }

  computeThreshold();
  updateVisibility();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
}

function initMarioScrollAnimation() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const timeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=100%",
      scrub: true,
    },
  });

  timeLine
    .to("#hero-mario", { y: "100vh", ease: "none", duration: 1 }, 0)
    .to("#hero-mario", { opacity: 0, ease: "none", duration: "0.3" }, 0);
}

function initYoshiScrollAnimation() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const timeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=100%",
      scrub: true,
    },
  });

  timeLine
    .to("#hero-yoshi", { y: "100vh", ease: "none", duration: 1 }, 0)
    .to("#hero-yoshi", { opacity: 0, ease: "none", duration: "0.3" }, 0);
}

function initPlanetZoomAnimation() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const timeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=100%",
      scrub: true,
    },
  });

  timeLine.fromTo(
    "#hero-planet",
    {
      xPercent: 0,
      yPercent: 30,
      scale: 1,
      force3D: true,
      transformOrigin: "50% 100%",
    },
    { xPercent: -50, yPercent: 50, scale: 2, ease: "none", duration: 0.5 },
    0,
  );
}

function initHeroContentScrollAnimation() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const timeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=100%",
      scrub: true,
      pin: ".hero",
      pinSpacing: false,
    },
  });

  timeLine
    .to("#hero", { y: "100vh", ease: "none", duration: 1 }, 0)
    .to("#hero", { opacity: 0, ease: "none", duration: "0.3" }, 0);
}

function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) {
    return function noopCleanup() {};
  }

  const previousCleanup = canvas._starfieldCleanup;
  if (typeof previousCleanup === "function") {
    previousCleanup();
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return function noopCleanup() {};
  }

  const DPR_CAP = 2;
  const root = document.documentElement;
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  /** @type {Array<{ x: number, y: number, layer: number, r: number, phase: number, twOmega: number }>} */
  let stars = [];
  /** @type {Array<{ x: number, y: number, r: number, hue: number, a: number }>} */
  let nebulae = [];
  /** @type {Array<{ x: number, y: number, vx: number, vy: number, color: string, life: number, totalLife: number }>} */
  let meteors = [];
  /** próximo momento (ms) para tentar um lote de meteoros — intervalos variados */
  let meteorNextBurstAt = 0;

  let cssW = 0;
  let cssH = 0;
  let rafId = 0;
  let resizeTimer = 0;
  let running = false;
  let lastFrameTime = performance.now();
  let reducedMotion = motionMq.matches;

  /** @returns {Record<string, string>} */
  function readPalette() {
    const computed = getComputedStyle(root);
    return {
      textPrimary: computed.getPropertyValue("--text-primary").trim(),
      textMuted: computed.getPropertyValue("--text-muted").trim(),
      accentStar: computed.getPropertyValue("--accent-star").trim(),
      accentStarDim: computed.getPropertyValue("--accent-star-dim").trim(),
      cosmicCyan: computed.getPropertyValue("--cosmic-cyan").trim(),
      cosmicPurple: computed.getPropertyValue("--cosmic-purple").trim(),
      cosmicRose: computed.getPropertyValue("--cosmic-rose").trim(),
      bgDeep: computed.getPropertyValue("--bg-deep").trim(),
      bgMid: computed.getPropertyValue("--bg-mid").trim(),
    };
  }

  let palette = readPalette();

  function mulberry32(seed) {
    return function rnd() {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function layoutSeed(w, h) {
    return Math.max(1, (Math.floor(w) * 73856093) ^ (Math.floor(h) * 19349663));
  }

  /** @returns {{ x: number, y: number }} */
  function starPosition(rnd, w, h) {
    for (let i = 0; i < 10; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const ny = y / Math.max(h, 1);
      if (ny < 0.3 || ny > 0.7 || rnd() > 0.42) {
        return { x, y };
      }
    }
    return { x: rnd() * w, y: rnd() * h };
  }

  function buildStars(w, h, rnd) {
    const area = w * h;
    let count = Math.round(area * 0.000118);
    count = Math.max(72, Math.min(count, 500));
    if (w < 480) count = Math.round(count * 0.62);
    else if (w < 900) count = Math.round(count * 0.86);

    const list = [];

    const farEnd = Math.floor(count * 0.58);
    const midEnd = Math.floor(count * 0.93);

    const SIZE = 1.5;

    for (let i = 0; i < count; i++) {
      let layer = 0;
      if (i >= farEnd && i < midEnd) layer = 1;
      else if (i >= midEnd) layer = 2;

      const { x, y } = starPosition(rnd, w, h);

      const tau = Math.PI * 2;
      /** Fases espalhadas (aleatório + passo tipo ângulo áureo por índice) para ficarem bem revezadas */
      const phase =
        (((rnd() * tau + i * 2.39996322972865332 + rnd()) % tau) + tau) % tau;

      /** Período de brilho lento (~8–26 s): cada estrela “respira” fora do compasso das outras */
      const twPeriodSec = 8 + rnd() * 18;

      /** Omega em rad/s: sin suave sobre muitos segundos */
      const twOmega = (Math.PI * 2) / twPeriodSec;

      let r = (0.4 + rnd() * 0.5) * SIZE;
      if (layer === 1) r = (0.52 + rnd() * 0.78) * SIZE;
      if (layer === 2) r = (0.85 + rnd() * 1.15) * SIZE;

      list.push({ x, y, layer, r, phase, twOmega });
    }
    return list;
  }

  function buildNebulae(w, h, rnd) {
    const n = w < 480 ? 2 : 3;
    const list = [];
    for (let i = 0; i < n; i++) {
      list.push({
        x: (0.22 + rnd() * 0.56) * w,
        y: (0.12 + rnd() * 0.52) * h,
        r: (0.42 + rnd() * 0.32) * Math.max(w, h),
        hue: i % 3,
        a: 0.038 + rnd() * 0.048,
      });
    }
    return list;
  }

  function applySize(forceRegenerate) {
    palette = readPalette();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);

    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dw = cssW === 0 ? 1 : Math.abs(w - cssW) / cssW;
    const dh = cssH === 0 ? 1 : Math.abs(h - cssH) / cssH;
    const regen =
      forceRegenerate ||
      stars.length === 0 ||
      cssW === 0 ||
      dw > 0.14 ||
      dh > 0.14;

    cssW = w;
    cssH = h;

    if (regen) {
      const rnd = mulberry32(layoutSeed(w, h));
      stars = buildStars(w, h, rnd);
      nebulae = buildNebulae(w, h, rnd);
    }
  }

  function drawNebulae() {
    for (const n of nebulae) {
      let innerColor;
      if (n.hue === 0) innerColor = palette.cosmicPurple;
      else if (n.hue === 1) innerColor = palette.cosmicCyan;
      else innerColor = palette.cosmicRose;

      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      g.addColorStop(0, innerColor);
      g.addColorStop(0.45, palette.bgMid);
      g.addColorStop(1, palette.bgDeep);

      ctx.save();
      ctx.globalAlpha = n.a;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.restore();
    }
  }

  function drawStars(nowMs) {
    const time = reducedMotion ? 0 : nowMs * 0.001;
    const driftScale = reducedMotion ? 0 : 1;

    for (const s of stars) {
      /** 0..1, transição suave (metade do período ascendente/descendente como “respiração”) */
      const blink = (Math.sin(time * s.twOmega + s.phase) + 1) * 0.5;
      /** Amplitude de opacidade: perceptível mas ainda discreta por camada */
      let tw;
      if (s.layer === 0) {
        tw = 0.58 + blink * 0.42;
      } else if (s.layer === 1) {
        tw = 0.52 + blink * 0.48;
      } else {
        tw = 0.48 + blink * 0.52;
      }
      let dx = s.x;
      let dy = s.y;

      if (driftScale) {
        const amp = (s.layer + 1) * 2.2;
        dx += Math.sin(time * 0.11 + s.phase) * amp;
        dy += Math.cos(time * 0.086 + s.phase * 0.73) * amp * 0.85;
      }

      ctx.beginPath();

      if (s.layer === 0) {
        ctx.fillStyle = palette.textMuted;
        ctx.globalAlpha = 0.12 * tw;
      } else if (s.layer === 1) {
        ctx.fillStyle = palette.textPrimary;
        ctx.globalAlpha = reducedMotion ? 0.26 : 0.16 + tw * 0.22;
      } else {
        ctx.fillStyle = palette.accentStar;
        ctx.globalAlpha = reducedMotion ? 0.42 : (0.26 + tw * 0.28) * 0.72;
      }

      ctx.arc(dx, dy, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  const MAX_METEORS = 2;

  function spawnShootingStar() {
    const rnd = Math.random;
    const w = cssW;
    const h = cssH;

    const leftToRight = rnd() < 0.5;
    const speed = 400 + rnd() * 420;
    const angleDown = ((6 + rnd() * 20) * Math.PI) / 180;

    let x;
    let y;
    let vx;
    let vy;

    if (leftToRight) {
      x = -(60 + rnd() * Math.max(120, w * 0.22));
      y = (0.05 + rnd() * 0.68) * h;
      vx = Math.cos(angleDown) * speed;
      vy = Math.sin(angleDown) * speed;
    } else {
      x = w + 60 + rnd() * Math.max(120, w * 0.22);
      y = (0.05 + rnd() * 0.68) * h;
      vx = -Math.cos(angleDown) * speed;
      vy = Math.sin(angleDown) * speed;
    }

    const color = rnd() > 0.45 ? palette.accentStar : palette.cosmicCyan;
    const crossing = Math.hypot(w + 280, h * 0.45);
    const totalLife = Math.max(
      3600,
      (crossing / Math.max(Math.hypot(vx, vy), 120)) *
        1000 *
        (0.88 + rnd() * 0.35),
    );

    meteors.push({
      x,
      y,
      vx,
      vy,
      color,
      life: totalLife,
      totalLife,
    });
  }

  function tickMeteors(dtSec, nowMs) {
    if (reducedMotion) {
      meteors.length = 0;
      return;
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * dtSec;
      m.y += m.vy * dtSec;
      m.life -= dtSec * 1000;
      if (m.life <= 0) meteors.splice(i, 1);
    }

    while (nowMs >= meteorNextBurstAt) {
      meteorNextBurstAt = nowMs + (1600 + Math.random() * 9600);

      const room = MAX_METEORS - meteors.length;
      if (room <= 0) continue;

      const batch = Math.min(room, Math.random() < 0.52 ? 1 : 2);
      for (let b = 0; b < batch; b++) {
        if (meteors.length >= MAX_METEORS) break;
        spawnShootingStar();
      }
    }
  }

  function drawMeteors() {
    if (reducedMotion) return;

    for (const m of meteors) {
      const fade = Math.max(0, m.life / m.totalLife);
      const tail = 72;
      const speed = Math.hypot(m.vx, m.vy);
      const ux = speed > 0 ? m.vx / speed : 1;
      const uy = speed > 0 ? m.vy / speed : 0;
      const tx = m.x - ux * tail;
      const ty = m.y - uy * tail;

      const gradient = ctx.createLinearGradient(tx, ty, m.x, m.y);
      gradient.addColorStop(0, palette.accentStarDim);
      gradient.addColorStop(0.45, m.color);
      gradient.addColorStop(1, m.color);

      ctx.save();
      ctx.globalAlpha = 0.18 + fade * 0.26;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(m.x, m.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawFrame(nowMs) {
    ctx.clearRect(0, 0, cssW, cssH);
    drawNebulae();
    drawStars(nowMs);
    drawMeteors();
  }

  function frame(nowMs) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);

    if (document.visibilityState === "hidden") {
      lastFrameTime = nowMs;
      return;
    }

    const dt = Math.min(48, Math.max(0, nowMs - lastFrameTime));
    lastFrameTime = nowMs;
    const dtSec = dt / 1000;
    tickMeteors(dtSec, nowMs);
    drawFrame(nowMs);
  }

  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      applySize(false);
      if (reducedMotion) drawFrame(0);
    }, 100);
  }

  function refreshMotionBehavior() {
    reducedMotion = motionMq.matches;

    window.cancelAnimationFrame(rafId);
    rafId = 0;

    meteors.length = 0;
    meteorNextBurstAt = performance.now() + 700 + Math.random() * 2200;

    applySize(false);

    if (reducedMotion) {
      running = false;
      drawFrame(0);
    } else {
      running = true;
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    }
  }

  function cleanup() {
    running = false;
    window.cancelAnimationFrame(rafId);
    window.clearTimeout(resizeTimer);

    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    motionMq.removeEventListener("change", onMotionPreferenceChange);

    meteors.length = 0;
    stars.length = 0;
    nebulae.length = 0;
    canvas._starfieldCleanup = undefined;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function onVisibilityChange() {
    lastFrameTime = performance.now();
  }

  function onMotionPreferenceChange() {
    refreshMotionBehavior();
  }

  canvas._starfieldCleanup = cleanup;

  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibilityChange);

  motionMq.addEventListener("change", onMotionPreferenceChange);

  refreshMotionBehavior();

  return cleanup;
}

function initPersonagensBg() {
  const section = document.getElementById("personagens");
  if (
    !section ||
    (typeof particlesJS === "undefined" && typeof Particles === "undefined")
  ) {
    return;
  }

  let particlesTarget = document.getElementById("personagens-particles");
  if (!particlesTarget) {
    particlesTarget = document.createElement("div");
    particlesTarget.id = "personagens-particles";
    particlesTarget.className = "personagens-section__particles";
    particlesTarget.setAttribute("aria-hidden", "true");
    section.insertBefore(particlesTarget, section.firstElementChild);
  }

  let particlesCanvas = document.getElementById("personagens-particles-canvas");
  if (!particlesCanvas) {
    particlesCanvas = document.createElement("canvas");
    particlesCanvas.id = "personagens-particles-canvas";
    particlesCanvas.className = "personagens-section__particles-canvas";
    particlesCanvas.setAttribute("aria-hidden", "true");
    particlesTarget.appendChild(particlesCanvas);
  }

  const computed = getComputedStyle(document.documentElement);
  const token = (name) => computed.getPropertyValue(name).trim();
  const width = window.innerWidth;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const particleCount = isMobile ? 45 : isTablet ? 72 : 100;
  const densityArea = isMobile ? 1050 : 900;
  const linkDistance = isMobile ? 92 : isTablet ? 120 : 142;
  const moveSpeed = reducedMotion ? 0 : isMobile ? 0.85 : isTablet ? 1.15 : 1.4;

  if (typeof particlesJS !== "undefined") {
    particlesJS("personagens-particles", {
      particles: {
        number: {
          value: particleCount,
          density: {
            enable: true,
            value_area: densityArea,
          },
        },
        color: {
          value: token("--cosmic-cyan"),
        },
        shape: {
          type: "circle",
          stroke: {
            width: 1,
            color: token("--cosmic-purple"),
          },
        },
        opacity: {
          value: 0.45,
          random: true,
          anim: {
            enable: !reducedMotion,
            speed: 0.55,
            opacity_min: 0.2,
            sync: false,
          },
        },
        size: {
          value: 2.4,
          random: true,
          anim: {
            enable: !reducedMotion,
            speed: 1.5,
            size_min: 0.9,
            sync: false,
          },
        },
        line_linked: {
          enable: true,
          distance: linkDistance,
          color: token("--cosmic-cyan"),
          opacity: isMobile ? 0.22 : 0.28,
          width: 0.9,
        },
        move: {
          enable: !reducedMotion,
          speed: moveSpeed,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "bounce",
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200,
          },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: !isMobile && !reducedMotion,
            mode: "grab",
          },
          onclick: {
            enable: false,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: isTablet ? 170 : 185,
            line_linked: {
              opacity: 0.55,
            },
          },
          push: {
            particles_nb: 0,
          },
        },
      },
      retina_detect: true,
    });
    return;
  }

  Particles.init({
    selector: "#personagens-particles-canvas",
    color: token("--cosmic-cyan"),
    connectParticles: true,
    maxParticles: particleCount,
    minDistance: linkDistance,
    opacity: 0.45,
    sizeVariations: 3,
    speed: moveSpeed,
    responsive: [
      {
        breakpoint: 1024,
        options: {
          maxParticles: 72,
          minDistance: 120,
          speed: reducedMotion ? 0 : 1.15,
        },
      },
      {
        breakpoint: 768,
        options: {
          maxParticles: 45,
          minDistance: 92,
          speed: reducedMotion ? 0 : 0.85,
        },
      },
    ],
  });
}

function initPersonagensScrollAnimation() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const timeLine = gsap.timeline({
    scrollTrigger: {
      trigger: "#personagens",
      start: "top top",
      end: "+=100%",
      scrub: true,
      pin: ".personagens",
      pinSpacing: false,
    },
  });

  timeLine.fromTo(
    "#personagens-pannel",
    {
      xPercent: 0,
      yPercent: 0,
      scale: 1,
      force3D: true,
      transformOrigin: "50% 100%",
    },
    { xPercent: 0, yPercent: 60, ease: "none", duration: 0.5 },
    0,
  );
}

function initCountdown() {
  const countdown = document.querySelector("[data-target-date]");
  if (!countdown) return;

  const targetDateValue = countdown.getAttribute("data-target-date");
  const targetTime = new Date(targetDateValue).getTime();

  if (!targetDateValue || Number.isNaN(targetTime)) {
    console.warn("Countdown target date is invalid.");
    return;
  }

  const fields = {
    days: countdown.querySelector('[data-countdown="days"]'),
    hours: countdown.querySelector('[data-countdown="hours"]'),
    minutes: countdown.querySelector('[data-countdown="minutes"]'),
    seconds: countdown.querySelector('[data-countdown="seconds"]'),
  };

  if (Object.values(fields).some((field) => !field)) {
    console.warn("Countdown fields are missing.");
    return;
  }

  let intervalId = 0;

  function pad(value, minLength = 2) {
    return String(value).padStart(minLength, "0");
  }

  function getRemainingParts() {
    const remainingMs = Math.max(0, targetTime - Date.now());
    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      days: pad(days),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds),
      isExpired: remainingMs <= 0,
    };
  }

  function render(values) {
    for (const key of ["days", "hours", "minutes", "seconds"]) {
      const field = fields[key];
      field.textContent = values[key];
    }

    countdown.classList.add("is-ready");
  }

  function tick() {
    const values = getRemainingParts();
    render(values);

    if (values.isExpired && intervalId) {
      window.clearInterval(intervalId);
      intervalId = 0;
    }
  }

  tick();

  if (targetTime > Date.now()) {
    intervalId = window.setInterval(tick, 1000);
  }
}

function initTrailersCarousel() {
  const carousel = document.querySelector(".trailers-section__carousel");
  if (!carousel) return;

  const track = carousel.querySelector(".trailers-section__track");
  const slides = Array.from(
    carousel.querySelectorAll(".trailers-section__slide"),
  );
  const dots = Array.from(carousel.querySelectorAll(".trailers-section__dot"));
  const prevButton = carousel.querySelector(".trailers-section__prev");
  const nextButton = carousel.querySelector(".trailers-section__next");

  if (!track || slides.length === 0) return;

  let activeIndex = Math.max(
    0,
    slides.findIndex((slide) =>
      slide.classList.contains("trailers-section__slide--active"),
    ),
  );

  track.style.width = `${slides.length * 100}%`;

  slides.forEach((slide) => {
    slide.style.flexBasis = `calc(100% / ${slides.length})`;
  });

  function setActiveSlide(nextIndex) {
    activeIndex = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * (100 / slides.length)}%)`;

    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      const iframe = slide.querySelector("iframe");

      slide.classList.toggle("trailers-section__slide--active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));

      if (iframe) {
        if (isActive) {
          iframe.removeAttribute("tabindex");
        } else {
          iframe.setAttribute("tabindex", "-1");
        }
      }
    });

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("trailers-section__dot--active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => setActiveSlide(index));
  });

  prevButton?.addEventListener("click", () => {
    setActiveSlide(activeIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    setActiveSlide(activeIndex + 1);
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveSlide(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveSlide(activeIndex + 1);
    }
  });

  setActiveSlide(activeIndex);
}

document.addEventListener("DOMContentLoaded", () => {
  initFloatingNav();
  initStarfield();
  initPersonagensBg();
  initCountdown();
  initTrailersCarousel();
  // initMarioScrollAnimation();
  // initYoshiScrollAnimation();
  initHeroContentScrollAnimation();
  initPersonagensScrollAnimation();
  initPlanetZoomAnimation();
});
