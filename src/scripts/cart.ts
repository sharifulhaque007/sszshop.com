/**
 * Cart in the browser (localStorage). Buttons with `data-add-to-cart` add a
 * product; `[data-cart-count]` badges show the item count.
 * The cart drawer and checkout build on this in the next step.
 */
import { gsap } from 'gsap';
import { addLine, itemCount, parseCartLines, type CartLine } from '@/lib/cart';
import { motionAllowed } from '@/lib/motion';

export const CART_STORAGE_KEY = 'ssz-cart';
export const CART_CHANGE_EVENT = 'ssz-cart-change';

export function readCart(): CartLine[] {
  try {
    return parseCartLines(localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return memoryCart ?? [];
  }
}

let memoryCart: CartLine[] | null = null;

function saveCart(lines: CartLine[]) {
  memoryCart = lines;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage blocked: the cart still works until the page is closed.
  }
}

export function writeCart(lines: CartLine[]) {
  saveCart(lines);
  renderCount(lines);
  document.dispatchEvent(new CustomEvent(CART_CHANGE_EVENT, { detail: lines }));
}

function renderCount(lines: CartLine[] = readCart()) {
  const n = itemCount(lines);
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => {
    el.textContent = String(n);
    el.hidden = n === 0;
    el.classList.toggle('hidden', n === 0);
  });
  document.querySelectorAll<HTMLElement>('[data-cart-button]').forEach((el) => {
    el.setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}`);
  });
}

/** The cart button that is on screen (desktop and mobile headers differ). */
function visibleCartButton(): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>('[data-cart-button]');
  return [...all].find((el) => el.getBoundingClientRect().width > 0) ?? null;
}

/**
 * Fly-to-cart: a copy of the product picture arcs into the cart button,
 * then the button bounces and the count pops. Skipped without motion.
 */
function flyToCart(source: HTMLElement | null, onLand: () => void) {
  const target = visibleCartButton();
  if (!source || !target || !motionAllowed()) {
    onLand();
    return;
  }
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.setAttribute('aria-hidden', 'true');
  ghost.removeAttribute('role');
  ghost.removeAttribute('aria-label');
  Object.assign(ghost.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: '0',
    zIndex: '60',
    pointerEvents: 'none',
    borderRadius: '1rem',
    viewTransitionName: 'none',
  });
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const tl = gsap.timeline({
    onComplete: () => {
      ghost.remove();
      onLand();
      gsap.fromTo(
        target,
        { scale: 1 },
        { scale: 1.28, duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 },
      );
      const badge = target.querySelector<HTMLElement>('[data-cart-count]');
      if (badge)
        gsap.fromTo(badge, { scale: 0.4 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
    },
  });
  // Separate x and y eases make the path curve like a thrown parcel.
  tl.to(ghost, { x: dx, duration: 0.7, ease: 'power1.inOut' }, 0)
    .to(ghost, { y: dy, duration: 0.7, ease: 'back.in(1.4)' }, 0)
    .to(
      ghost,
      { scale: 0.12, rotation: 25, borderRadius: '50%', duration: 0.7, ease: 'power2.in' },
      0,
    )
    .to(ghost, { opacity: 0.4, duration: 0.15 }, 0.55);
}

let toastTimer: number | undefined;
function toast(message: string) {
  const el = document.querySelector<HTMLElement>('[data-toast]');
  if (!el) return;
  el.textContent = message;
  el.dataset.show = 'true';
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => delete el.dataset.show, 2600);
}

if (!window.__sszCartBound) {
  window.__sszCartBound = true;

  document.addEventListener('click', (event) => {
    const btn = (event.target as Element | null)?.closest<HTMLElement>('[data-add-to-cart]');
    if (!btn) return;
    const { productId, price, max, name } = btn.dataset;
    if (!productId || !price) return;
    const qtyInput = btn.dataset.qtyFrom
      ? document.querySelector<HTMLInputElement>(btn.dataset.qtyFrom)
      : null;
    const quantity = Math.max(1, Number(qtyInput?.value ?? 1) || 1);
    const lines = addLine(readCart(), {
      productId,
      price: Number(price),
      maxQuantity: Number(max ?? 99),
      quantity,
    });
    const source =
      btn.closest('.product-card')?.querySelector<HTMLElement>('.product-art') ??
      document.querySelector<HTMLElement>('[data-main-art] .product-art');
    saveCart(lines); // Save now, so a quick second tap builds on it.
    flyToCart(source ?? null, () => {
      writeCart(readCart());
      toast(`Added ${name ?? 'item'} to your cart`);
      if (btn.dataset.then) window.location.assign(btn.dataset.then);
    });
  });

  window.addEventListener('storage', (e) => {
    if (e.key === CART_STORAGE_KEY) renderCount();
  });

  document.addEventListener('astro:page-load', () => renderCount());
}

declare global {
  interface Window {
    __sszCartBound?: boolean;
  }
}
