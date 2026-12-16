import { gsap } from 'gsap';

const SCRAMBLE_GLYPHS = '._/\\[]{}<>#π01*+=~';

export interface ScrambleOptions {
  duration?: number;
  delay?: number;
  reduceMotion?: boolean;
}

/**
 * Interactive GSAP Text Scramble / Decode Engine.
 * Smoothly decodes characters left-to-right into the exact original string
 * with zero layout shift (preserves spaces & length).
 */
export function runTextScramble(
  el: HTMLElement,
  options: ScrambleOptions = {}
): gsap.core.Tween | null {
  const targetText = el.dataset.scrambleText ?? el.textContent?.trim() ?? '';
  if (!targetText) return null;

  // Store canonical text once so repeated hover/tap triggers never drift
  if (!el.dataset.scrambleText) {
    el.dataset.scrambleText = targetText;
  }

  if (options.reduceMotion) {
    el.textContent = targetText;
    return null;
  }

  // Cancel any in-flight scramble on this element
  gsap.killTweensOf(el);

  const length = targetText.length;
  const duration = options.duration ?? 0.95;
  const delay = options.delay ?? 0;
  const state = { progress: 0 };

  return gsap.to(state, {
    progress: 1,
    duration,
    delay,
    ease: 'power2.out',
    onUpdate: () => {
      const revealedCount = Math.floor(state.progress * length);
      let output = '';

      for (let i = 0; i < length; i++) {
        const char = targetText[i];
        if (char === ' ') {
          output += ' ';
        } else if (i < revealedCount) {
          output += char;
        } else if (i < revealedCount + 4) {
          const glyphIndex =
            (Math.floor(state.progress * 38) + i * 7) % SCRAMBLE_GLYPHS.length;
          output += SCRAMBLE_GLYPHS[glyphIndex];
        } else {
          output += char === '.' || char === '/' ? char : '·';
        }
      }

      el.textContent = output;
    },
    onComplete: () => {
      el.textContent = targetText;
    },
  });
}

/**
 * Binds hover (fine pointer) and tap/click replay to all `[data-scramble]` elements.
 */
export function bindInteractiveScramble(reduceMotion: boolean): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-scramble]');

  elements.forEach((el) => {
    if (!el.dataset.scrambleText) {
      el.dataset.scrambleText = el.textContent?.trim() ?? '';
    }
    if (reduceMotion) return;

    const trigger = () => runTextScramble(el, { duration: 0.72, reduceMotion });

    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') trigger();
    });
    el.addEventListener('click', () => {
      trigger();
    });
  });
}
