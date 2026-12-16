import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { bindInteractiveScramble, runTextScramble } from './textScramble';

gsap.registerPlugin(ScrollTrigger);

/**
 * Master GSAP 3.15 Choreography Engine.
 * Strictly GPU-composited (`transform`, `opacity`, `clip-path`, `strokeDashoffset`)
 * with adaptive `gsap.matchMedia()` for Desktop Maximum Showpiece vs Mobile 60fps
 * vs `prefers-reduced-motion: reduce`.
 */
export function initMotionSystem(): void {
  const mm = gsap.matchMedia();

  // 1. Reduced Motion — immediate, crystal-clear visibility, zero jarring transitions
  mm.add('(prefers-reduced-motion: reduce)', () => {
    bindInteractiveScramble(true);
    gsap.set('[data-hero-reveal], [data-reveal], [data-clip-reveal], [data-stagger-item]', {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      clearProps: 'transform,clipPath',
    });
    gsap.set('[data-sig-path]', { strokeDashoffset: 0, opacity: 1 });
  });

  // 2. Full Motion (shared choreographed reveals + adaptive desktop/mobile branches)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    bindInteractiveScramble(false);
    initScrollProgressBar();
    initHeroEntrance();
    initSectionReveals();
    initInventionChoreography();
    initMarquee();
  });

  // 3. Desktop Maximum Showpiece (fine pointer, >= 1024px)
  mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    initDesktopScrubbedParallax();
    initMagneticButtons();
  });
}

function initScrollProgressBar(): void {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.15,
    },
  });
}

function initHeroEntrance(): void {
  const hero = document.getElementById('top');
  if (!hero) return;

  const lines = hero.querySelectorAll<HTMLElement>('[data-hero-line]');
  const metaItems = hero.querySelectorAll<HTMLElement>('[data-hero-meta]');
  const sigPaths = hero.querySelectorAll<SVGPathElement>('[data-sig-path]');
  const sigRays = hero.querySelectorAll<SVGPathElement>('[data-sig-ray]');

  // Measure vector paths for crisp stroke-draw
  sigPaths.forEach((path) => {
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  });
  sigRays.forEach((ray) => {
    const len = ray.getTotalLength();
    gsap.set(ray, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.9 });
  });

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  tl.fromTo(
    metaItems,
    { y: 18, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 }
  )
    .fromTo(
      lines,
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.11 },
      '-=0.45'
    );

  if (sigPaths.length > 0) {
    tl.to(
      sigPaths,
      {
        strokeDashoffset: 0,
        duration: 1.35,
        stagger: 0.14,
        ease: 'power2.inOut',
      },
      '-=0.65'
    );
  }

  if (sigRays.length > 0) {
    tl.to(
      sigRays,
      {
        strokeDashoffset: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power2.out',
      },
      '-=0.35'
    );
  }
}

function initSectionReveals(): void {
  // Editorial fade-up reveals
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // Dramatic clip-path curtain reveals (portrait, PIDEA emblem, feature frames)
  document.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      {
        clipPath: 'inset(16% 0% 16% 0% round 12px)',
        scale: 1.04,
        opacity: 0,
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
        scale: 1,
        opacity: 1,
        duration: 1.15,
        ease: 'power3.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      }
    );
  });

  // Staggered groups (capabilities, project rows, manifesto pillars)
  document.querySelectorAll<HTMLElement>('[data-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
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

    ScrollTrigger.create({
      trigger: card,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        if (scrambleEl) {
          runTextScramble(scrambleEl, { duration: 1.05 });
        }
        if (tokens.length > 0) {
          gsap.fromTo(
            tokens,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform',
            }
          );
        }
        if (codeLines.length > 0) {
          gsap.fromTo(
            codeLines,
            { opacity: 0, x: -10 },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              stagger: 0.055,
              delay: 0.15,
              ease: 'power2.out',
              clearProps: 'transform',
            }
          );
        }
      },
    });
  });
}

function initMarquee(): void {
  const track = document.querySelector<HTMLElement>('[data-marquee-track]');
  if (!track) return;

  const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;

  const loop = gsap.to(track, {
    xPercent: -50,
    duration: isDesktop ? 26 : 22,
    ease: 'none',
    repeat: -1,
  });

  // On desktop, modulate marquee speed smoothly with scroll velocity
  if (isDesktop) {
    let resetTimeout: number | undefined;

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const velocity = Math.min(Math.abs(self.getVelocity()) / 900, 2.8);
        const targetScale = 1 + velocity;
        gsap.to(loop, {
          timeScale: self.direction === -1 ? -targetScale : targetScale,
          duration: 0.25,
          overwrite: true,
        });

        window.clearTimeout(resetTimeout);
        resetTimeout = window.setTimeout(() => {
          gsap.to(loop, { timeScale: 1, duration: 0.65, overwrite: true });
        }, 160);
      },
    });
  }
}

function initDesktopScrubbedParallax(): void {
  // Subtle Hero depth drift as user scrolls past
  const heroInner = document.querySelector<HTMLElement>('[data-hero-parallax]');
  if (heroInner) {
    gsap.to(heroInner, {
      y: 64,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Library Portrait subtle editorial scrub
  const portraitImg = document.querySelector<HTMLElement>('[data-portrait-parallax]');
  if (portraitImg) {
    gsap.fromTo(
      portraitImg,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  // PIDEA Golden Ring architectural rotation scrub
  const pideaRing = document.querySelector<HTMLElement>('[data-pidea-ring]');
  if (pideaRing) {
    gsap.to(pideaRing, {
      rotation: 42,
      ease: 'none',
      scrollTrigger: {
        trigger: '#pidea',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

function initMagneticButtons(): void {
  const buttons = document.querySelectorAll<HTMLElement>('[data-magnetic]');

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
      xTo(relX);
      yTo(relY);
    });

    btn.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}
