/**
 * Site-wide motion: Lenis smooth scrolling (synced with GSAP ScrollTrigger)
 * and "reveal on enter" for stock bars. Everything is skipped when motion is
 * not allowed (see src/lib/motion.ts), and the page still shows all content.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motionAllowed } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let observer: IntersectionObserver | null = null;

function startLenis() {
  if (lenis || !motionAllowed()) return;
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function observeReveals() {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!motionAllowed() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  targets.forEach((el) => observer?.observe(el));
}

if (!window.__sszMotionBound) {
  window.__sszMotionBound = true;
  startLenis();

  document.addEventListener('astro:page-load', () => {
    lenis?.resize();
    observeReveals();
    ScrollTrigger.refresh();
  });
  document.addEventListener('astro:before-swap', () => {
    // Page-specific scroll animations are rebuilt on the next page.
    ScrollTrigger.getAll().forEach((t) => t.kill());
  });
}

export { gsap, ScrollTrigger };

declare global {
  interface Window {
    __sszMotionBound?: boolean;
  }
}
