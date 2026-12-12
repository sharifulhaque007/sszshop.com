/**
 * Cart in the browser (localStorage). Buttons with `data-add-to-cart` add a
 * product; `[data-cart-count]` badges show the item count.
 * The cart drawer and checkout build on this in the next step.
 */
import { addLine, itemCount, parseCartLines, type CartLine } from '@/lib/cart';

export const CART_STORAGE_KEY = 'ssz-cart';
export const CART_CHANGE_EVENT = 'ssz-cart-change';

export function readCart(): CartLine[] {
  try {
    return parseCartLines(localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage blocked: the cart still works until the page is closed.
  }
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
    writeCart(
      addLine(readCart(), {
        productId,
        price: Number(price),
        maxQuantity: Number(max ?? 99),
        quantity,
      }),
    );
    toast(`Added ${name ?? 'item'} to your cart`);
    if (btn.dataset.then) window.location.assign(btn.dataset.then);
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
