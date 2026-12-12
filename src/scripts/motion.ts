/**
 * Site-wide motion: Lenis smooth scrolling (synced with GSAP ScrollTrigger)
 * and "reveal on enter" for stock bars. Everything is skipped when motion is
 * not allowed (see src/lib/motion.ts), and the page still shows all content.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { motionAllowed } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger, SplitText);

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

/**
 * Scroll entrances, opted into with data attributes (each plays once):
 * - [data-split-reveal]   heading words rise out of a mask
 * - [data-drop-in]        children drop in like parcels landing
 * - [data-slide-in]       children slide in from the right
 * - [data-rise-in]        children rise in
 */
function initScrollReveals() {
  if (!motionAllowed()) return;
  const once = (trigger: Element, start = 'top 82%') => ({ trigger, start, once: true });

  document.querySelectorAll<HTMLElement>('[data-split-reveal]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', mask: 'words' });
    gsap.from(split.words, {
      yPercent: 110,
      duration: 0.8,
      ease: 'expo.out',
      stagger: 0.05,
      scrollTrigger: once(el, 'top 88%'),
      onComplete: () => split.revert(),
    });
  });

  document.querySelectorAll<HTMLElement>('[data-drop-in]').forEach((el) => {
    gsap.from(el.children, {
      y: -70,
      rotation: (i) => (i % 2 ? 5 : -5),
      opacity: 0,
      duration: 0.9,
      ease: 'bounce.out',
      stagger: { each: 0.07, from: 'start' },
      clearProps: 'transform,opacity',
      scrollTrigger: once(el),
    });
  });

  document.querySelectorAll<HTMLElement>('[data-slide-in]').forEach((el) => {
    gsap.from(el.children, {
      x: 90,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.06,
      clearProps: 'transform,opacity',
      scrollTrigger: once(el),
    });
  });

  document.querySelectorAll<HTMLElement>('[data-rise-in]').forEach((el) => {
    gsap.from(el.children, {
      y: 36,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.07,
      clearProps: 'transform,opacity',
      scrollTrigger: once(el),
    });
  });
}

/**
 * Product cards lean toward the mouse (desktop with a real mouse only).
 * One delegated listener; each card gets its own quickTo setters.
 */
function bindCardTilt() {
  if (!motionAllowed() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  type Setters = Record<'rx' | 'ry' | 'sc' | 'ix' | 'iy', gsap.QuickToFunc>;
  const setters = new WeakMap<HTMLElement, Setters>();
  let active: HTMLElement | null = null;

  // Only the picture tilts: the wishlist and quick-add buttons beside it stay
  // flat, so they keep sitting above the card's link and stay clickable.
  const get = (card: HTMLElement): Setters => {
    let s = setters.get(card);
    if (!s) {
      const art = card.querySelector<HTMLElement>('.product-art') ?? card;
      gsap.set(art, { transformPerspective: 700 });
      const icon = art.querySelector<SVGElement>('svg');
      const opts = { duration: 0.5, ease: 'power3.out' };
      const noop = (() => {}) as unknown as gsap.QuickToFunc;
      s = {
        rx: gsap.quickTo(art, 'rotationX', opts),
        ry: gsap.quickTo(art, 'rotationY', opts),
        sc: gsap.quickTo(art, 'scale', opts),
        ix: icon ? gsap.quickTo(icon, 'x', opts) : noop,
        iy: icon ? gsap.quickTo(icon, 'y', opts) : noop,
      };
      setters.set(card, s);
    }
    return s;
  };

  const reset = (card: HTMLElement) => {
    const s = get(card);
    s.rx(0);
    s.ry(0);
    s.sc(1);
    s.ix(0);
    s.iy(0);
  };

  document.addEventListener('pointermove', (e) => {
    // The card's link covers the picture, so find the card, then its picture box.
    const card =
      (e.target as Element | null)
        ?.closest('.product-card')
        ?.querySelector<HTMLElement>('[data-tilt-card]') ?? null;
    if (active && active !== card) reset(active);
    active = card;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = gsap.utils.clamp(-0.5, 0.5, (e.clientX - r.left) / r.width - 0.5);
    const py = gsap.utils.clamp(-0.5, 0.5, (e.clientY - r.top) / r.height - 0.5);
    const s = get(card);
    s.ry(px * 12);
    s.rx(py * -12);
    s.sc(1.04);
    s.ix(px * 14);
    s.iy(py * 14);
  });
  document.addEventListener('pointerleave', () => active && reset(active));
}

/**
 * Page-to-page morph: the product picture you tap grows into the big picture
 * on the product page (and shrinks back when you go back). Only one element
 * per page may carry the name, so it is given at the moment of navigation.
 */
const MORPH = 'product-art';

function bindArtMorph() {
  document.addEventListener('astro:before-preparation', (e) => {
    const card = (e.sourceElement as Element | undefined)?.closest('.product-card');
    const art = card?.querySelector<HTMLElement>('.product-art');
    if (!art) return;
    document.querySelectorAll<HTMLElement>('.main-art').forEach((el) => {
      el.style.viewTransitionName = 'none';
    });
    art.style.viewTransitionName = MORPH;
  });

  document.addEventListener('astro:before-swap', (e) => {
    const leavingId = document.querySelector<HTMLElement>('[data-main-art]')?.dataset.mainArt;
    if (!leavingId || e.newDocument.querySelector('[data-main-art]')) return;
    const target = e.newDocument.querySelector<HTMLElement>(
      `.product-card[data-product-id="${CSS.escape(leavingId)}"] .product-art`,
    );
    if (target) target.style.viewTransitionName = MORPH;
  });
}

if (!window.__sszMotionBound) {
  window.__sszMotionBound = true;
  startLenis();
  bindCardTilt();
  bindArtMorph();

  document.addEventListener('astro:page-load', () => {
    lenis?.resize();
    observeReveals();
    initScrollReveals();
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
