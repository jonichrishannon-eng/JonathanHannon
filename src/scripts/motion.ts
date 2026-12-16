import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { bindInteractiveScramble, runTextScramble } from './textScramble';

gsap.registerPlugin(ScrollTrigger);

export type MotionMode = 'full' | 'reduced';

const STORAGE_KEY = 'jh-motion-pref';

let activeContext: gsap.Context | null = null;
let currentMode: MotionMode = 'full';
let interactiveCleanups: Array<() => void> = [];

function getInitialMotionMode(): MotionMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'full' || saved === 'reduced') return saved;
  } catch {
    // Ignore storage restrictions
  }
  const osPrefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return osPrefersReduced ? 'reduced' : 'full';
}

function syncMotionUI(mode: MotionMode): void {
  const osReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.dataset.motion = mode;

  document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((btn) => {
    const isFull = mode === 'full';
    btn.setAttribute('aria-pressed', String(isFull));

    const labelEl = btn.querySelector<HTMLElement>('[data-motion-label]');
    const dotEl = btn.querySelector<HTMLElement>('[data-motion-dot]');

    if (labelEl) {
      if (isFull) {
        labelEl.textContent = 'Motion: Full';
      } else {
        labelEl.textContent = osReduced ? 'Motion: Off (OS)' : 'Motion: Reduced';
      }
    }

    if (dotEl) {
      dotEl.classList.toggle('bg-gold-bright', isFull);
      dotEl.classList.toggle('bg-muted', !isFull);
    }
  });
}

function clearInteractiveCleanups(): void {
  interactiveCleanups.forEach((fn) => fn());
  interactiveCleanups = [];
}

function applyReducedMode(): void {
  gsap.set(
    '[data-hero-line], [data-hero-meta], [data-reveal], [data-clip-reveal], [data-stagger-item], [data-auto-token], [data-code-line]',
    {
      opacity: 1,
      y: 0,
      yPercent: 0,
      x: 0,
      xPercent: 0,
      scale: 1,
      rotation: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
      clearProps: 'transform,clipPath',
    }
  );
  gsap.set('[data-sig-path], [data-sig-ray]', {
    strokeDasharray: 'none',
    strokeDashoffset: 0,
    opacity: 1,
  });
  gsap.set('[data-marquee-track]', { xPercent: 0 });
  gsap.set('[data-rule-reveal]', { scaleX: 1 });
}

function applyFullShowpiece(isDesktop: boolean, replayImmediately = false): void {
  initScrollProgressBar();
  initHeroShowpiece(isDesktop, replayImmediately);
  initMarquee(isDesktop);
  initSectionReveals(isDesktop);
  initInventionChoreography();
  initPideaShowpiece(isDesktop);
  initFooterSignatureDraw();

  if (isDesktop) {
    initDesktopScrubbedChoreography();
    initMagneticButtons();
    initGoldSpotlight();
    initCodeTilt();
  }
}

export function setMotionMode(mode: MotionMode, persist = true): void {
  currentMode = mode;

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage restrictions
    }
  }

  // Tear down previous GSAP animations & listeners cleanly
  clearInteractiveCleanups();
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }

  syncMotionUI(mode);

  const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;

  activeContext = gsap.context(() => {
    if (mode === 'reduced') {
      applyReducedMode();
    } else {
      applyFullShowpiece(isDesktop, persist);
    }
  });

  ScrollTrigger.refresh();
}

/**
 * Master GSAP 3.15 Choreography Engine.
 * Supports automatic OS motion detection PLUS live one-click Full/Reduced toggle
 * so visitors on work desktops with OS animations disabled can still activate
 * the complete 60fps GPU-accelerated showpiece.
 */
export function initMotionSystem(): void {
  // Bind scramble/decode click & hover replay once
  bindInteractiveScramble(false);

  // Explicit "[ Decode ]" buttons next to invention headlines
  document.querySelectorAll<HTMLButtonElement>('[data-scramble-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.scrambleTrigger;
      const target = targetId
        ? document.querySelector<HTMLElement>(`[data-scramble-id="${targetId}"]`)
        : null;
      if (target) {
        runTextScramble(target, {
          duration: 0.9,
          reduceMotion: currentMode === 'reduced',
        });
      }
    });
  });

  // Wire all Motion Toggle buttons (Header, Hero, Mobile Drawer)
  document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: MotionMode = currentMode === 'full' ? 'reduced' : 'full';
      setMotionMode(next, true);
    });
  });

  // Initialize starting mode
  const initialMode = getInitialMotionMode();
  setMotionMode(initialMode, false);

  // Re-evaluate desktop vs mobile cleanly on viewport crossing
  let lastDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const nowDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
      if (nowDesktop !== lastDesktop) {
        lastDesktop = nowDesktop;
        setMotionMode(currentMode, false);
      } else {
        ScrollTrigger.refresh();
      }
    }, 220);
  });
}

function initScrollProgressBar(): void {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  gsap.fromTo(
    bar,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.12,
      },
    }
  );
}

function initHeroShowpiece(isDesktop: boolean, replayImmediately: boolean): void {
  const hero = document.getElementById('top');
  if (!hero) return;

  const lines = hero.querySelectorAll<HTMLElement>('[data-hero-line]');
  const metaItems = hero.querySelectorAll<HTMLElement>('[data-hero-meta]');
  const sigPaths = hero.querySelectorAll<SVGPathElement>('[data-sig-path]');
  const sigRays = hero.querySelectorAll<SVGPathElement>('[data-sig-ray]');

  sigPaths.forEach((path) => {
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  });
  sigRays.forEach((ray) => {
    const len = ray.getTotalLength();
    gsap.set(ray, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
  });

  const tl = gsap.timeline({
    delay: replayImmediately ? 0.04 : 0.08,
    defaults: { ease: 'power4.out' },
  });

  tl.fromTo(
    metaItems,
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.09 }
  ).fromTo(
    lines,
    { yPercent: 118, opacity: 0, skewY: isDesktop ? 2.5 : 0 },
    { yPercent: 0, opacity: 1, skewY: 0, duration: 1.12, stagger: 0.12 },
    '-=0.52'
  );

  if (sigPaths.length > 0) {
    tl.to(
      sigPaths,
      {
        strokeDashoffset: 0,
        duration: 1.45,
        stagger: 0.14,
        ease: 'power2.inOut',
      },
      '-=0.72'
    );
  }

  if (sigRays.length > 0) {
    tl.to(
      sigRays,
      {
        strokeDashoffset: 0,
        duration: 0.5,
        stagger: 0.045,
        ease: 'power2.out',
      },
      '-=0.35'
    );

    // Subtle continuous golden lightbulb filament & ray breathe
    gsap.to(sigRays, {
      opacity: 0.45,
      duration: 1.65,
      delay: 1.8,
      stagger: { each: 0.08, from: 'center' },
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }
}

function initSectionReveals(isDesktop: boolean): void {
  // Editorial fade-up reveals
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // Architectural hairline rule horizontal draw
  document.querySelectorAll<HTMLElement>('[data-rule-reveal]').forEach((rule) => {
    gsap.fromTo(
      rule,
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 1.05,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: rule,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });

  // Dramatic clip-path curtain reveals (portrait, PIDEA medallion, syntax frame)
  document.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      {
        clipPath: isDesktop
          ? 'inset(24% 0% 24% 0% round 16px)'
          : 'inset(14% 0% 14% 0% round 14px)',
        scale: 1.08,
        opacity: 0,
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // Staggered groups (capabilities, project rows, specs, manifesto pillars)
  document.querySelectorAll<HTMLElement>('[data-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 36, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });
}

function initInventionChoreography(): void {
  const cards = document.querySelectorAll<HTMLElement>('[data-invention-card]');

  cards.forEach((card) => {
    const scrambleEl = card.querySelector<HTMLElement>('[data-scramble]');
    const tokens = card.querySelectorAll<HTMLElement>('[data-auto-token]');
    const codeLines = card.querySelectorAll<HTMLElement>('[data-code-line]');

    // Card dramatic lift-in
    gsap.fromTo(
      card,
      { y: 46, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
        },
      }
    );

    ScrollTrigger.create({
      trigger: card,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        if (scrambleEl) {
          runTextScramble(scrambleEl, { duration: 1.15 });
        }
        if (tokens.length > 0) {
          gsap.fromTo(
            tokens,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.065,
              ease: 'power2.out',
              clearProps: 'transform',
            }
          );
        }
        if (codeLines.length > 0) {
          gsap.fromTo(
            codeLines,
            { opacity: 0, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.48,
              stagger: 0.065,
              delay: 0.18,
              ease: 'power2.out',
              clearProps: 'transform',
            }
          );
        }
      },
    });
  });
}

function initPideaShowpiece(isDesktop: boolean): void {
  const outerRing = document.querySelector<HTMLElement>('[data-pidea-ring]');
  const innerRing = document.querySelector<HTMLElement>('[data-pidea-ring-inner]');
  const medallion = document.querySelector<HTMLElement>('[data-pidea-medallion]');
  const halo = document.querySelector<HTMLElement>('[data-pidea-halo]');

  if (halo) {
    gsap.to(halo, {
      scale: 1.12,
      opacity: 0.36,
      duration: 3.4,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }

  // Gentle ambient slow orbit on both mobile & desktop
  if (outerRing) {
    gsap.to(outerRing, {
      rotation: isDesktop ? 95 : 360,
      duration: isDesktop ? 1 : 48,
      ease: 'none',
      repeat: isDesktop ? 0 : -1,
      scrollTrigger: isDesktop
        ? {
            trigger: '#pidea',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          }
        : undefined,
    });
  }

  if (innerRing) {
    gsap.to(innerRing, {
      rotation: isDesktop ? -72 : -360,
      duration: isDesktop ? 1 : 36,
      ease: 'none',
      repeat: isDesktop ? 0 : -1,
      scrollTrigger: isDesktop
        ? {
            trigger: '#pidea',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          }
        : undefined,
    });
  }

  if (medallion && isDesktop) {
    gsap.fromTo(
      medallion,
      { scale: 0.9, y: 24 },
      {
        scale: 1.04,
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#pidea',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      }
    );
  }
}

function initFooterSignatureDraw(): void {
  const footerSig = document.querySelector<SVGSVGElement>('[data-footer-sig]');
  if (!footerSig) return;

  const paths = footerSig.querySelectorAll<SVGPathElement>('[data-sig-path]');
  const rays = footerSig.querySelectorAll<SVGPathElement>('[data-sig-ray]');

  paths.forEach((p) => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  rays.forEach((r) => {
    const len = r.getTotalLength();
    gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 78%',
      once: true,
    },
  });

  if (paths.length > 0) {
    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 1.25,
      stagger: 0.12,
      ease: 'power2.inOut',
    });
  }
  if (rays.length > 0) {
    tl.to(
      rays,
      {
        strokeDashoffset: 0,
        duration: 0.4,
        stagger: 0.04,
        ease: 'power2.out',
      },
      '-=0.3'
    );
  }
}

function initMarquee(isDesktop: boolean): void {
  const track = document.querySelector<HTMLElement>('[data-marquee-track]');
  if (!track) return;

  const loop = gsap.to(track, {
    xPercent: -50,
    duration: isDesktop ? 24 : 20,
    ease: 'none',
    repeat: -1,
  });

  if (isDesktop) {
    let resetTimeout: number | undefined;

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const velocity = Math.min(Math.abs(self.getVelocity()) / 650, 3.6);
        const targetScale = 1 + velocity;
        gsap.to(loop, {
          timeScale: self.direction === -1 ? -targetScale : targetScale,
          duration: 0.22,
          overwrite: true,
        });

        window.clearTimeout(resetTimeout);
        resetTimeout = window.setTimeout(() => {
          gsap.to(loop, { timeScale: 1, duration: 0.7, overwrite: true });
        }, 150);
      },
    });
  }
}

function initDesktopScrubbedChoreography(): void {
  // Scrubbed Hero kinetic typographic split-drift
  const lineLeft = document.querySelector<HTMLElement>('[data-hero-drift="left"]');
  const lineRight = document.querySelector<HTMLElement>('[data-hero-drift="right"]');
  const lineCenter = document.querySelector<HTMLElement>('[data-hero-drift="up"]');

  if (lineLeft) {
    gsap.to(lineLeft, {
      x: -44,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
  }
  if (lineRight) {
    gsap.to(lineRight, {
      x: 44,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
  }
  if (lineCenter) {
    gsap.to(lineCenter, {
      y: -18,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
  }

  // Subtle Hero depth fade on scroll past
  const heroInner = document.querySelector<HTMLElement>('[data-hero-parallax]');
  if (heroInner) {
    gsap.to(heroInner, {
      y: 72,
      opacity: 0.28,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.35,
      },
    });
  }

  // Scrubbed editorial section headline subtle horizontal glide
  document.querySelectorAll<HTMLElement>('[data-scrub-heading]').forEach((heading, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1;
    gsap.fromTo(
      heading,
      { x: dir * -22 },
      {
        x: dir * 22,
        ease: 'none',
        scrollTrigger: {
          trigger: heading,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      }
    );
  });

  // Library Portrait pronounced vertical parallax + subtle zoom settle
  const portraitImg = document.querySelector<HTMLElement>('[data-portrait-parallax]');
  if (portraitImg) {
    gsap.fromTo(
      portraitImg,
      { yPercent: -8, scale: 1.09 },
      {
        yPercent: 8,
        scale: 1.0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.4,
        },
      }
    );
  }
}

function initMagneticButtons(): void {
  const buttons = document.querySelectorAll<HTMLElement>('[data-magnetic]');

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.26;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.26;
      xTo(relX);
      yTo(relY);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);
    interactiveCleanups.push(() => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
      gsap.set(btn, { x: 0, y: 0 });
    });
  });
}

function initGoldSpotlight(): void {
  const panels = document.querySelectorAll<HTMLElement>('[data-spotlight]');

  panels.forEach((panel) => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      panel.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      panel.style.setProperty('--spot-opacity', '1');
    };

    const onLeave = () => {
      panel.style.setProperty('--spot-opacity', '0');
    };

    panel.addEventListener('pointermove', onMove);
    panel.addEventListener('pointerleave', onLeave);
    interactiveCleanups.push(() => {
      panel.removeEventListener('pointermove', onMove);
      panel.removeEventListener('pointerleave', onLeave);
      panel.style.setProperty('--spot-opacity', '0');
    });
  });
}

function initCodeTilt(): void {
  const boxes = document.querySelectorAll<HTMLElement>('[data-tilt-card]');

  boxes.forEach((box) => {
    gsap.set(box, { transformPerspective: 900 });
    const rotX = gsap.quickTo(box, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    const rotY = gsap.quickTo(box, 'rotationY', { duration: 0.4, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = box.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotX(-ny * 6);
      rotY(nx * 6);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    interactiveCleanups.push(() => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      gsap.set(box, { rotationX: 0, rotationY: 0 });
    });
  });
}
