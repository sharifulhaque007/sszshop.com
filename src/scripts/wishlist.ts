/**
 * Wishlist DOM wiring. Any element with `data-wishlist-toggle="<productId>"`
 * becomes a toggle; `[data-wishlist-count]` shows the count; elements with
 * `data-wishlist-item="<productId>"` are shown only when saved (wishlist page).
 */
import {
  WISHLIST_CHANGE_EVENT,
  WISHLIST_STORAGE_KEY,
  parseWishlist,
  toggleWishlist,
} from '@/lib/wishlist';

function read(): string[] {
  try {
    return parseWishlist(localStorage.getItem(WISHLIST_STORAGE_KEY));
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage blocked: the change still shows for this visit.
  }
}

function render(ids: string[] = read()) {
  const saved = new Set(ids);
  document.querySelectorAll<HTMLElement>('[data-wishlist-toggle]').forEach((btn) => {
    const on = saved.has(btn.dataset.wishlistToggle ?? '');
    btn.setAttribute('aria-pressed', String(on));
    const name = btn
      .getAttribute('aria-label')
      ?.replace(/^(Save|Remove) | (to|from) wishlist$/g, '');
    if (name)
      btn.setAttribute(
        'aria-label',
        on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`,
      );
  });
  document.querySelectorAll<HTMLElement>('[data-wishlist-count]').forEach((el) => {
    el.textContent = String(ids.length);
    el.hidden = ids.length === 0;
  });
  document.querySelectorAll<HTMLElement>('[data-wishlist-link]').forEach((el) => {
    el.setAttribute('aria-label', `Wishlist, ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`);
  });
  document.querySelectorAll<HTMLElement>('[data-wishlist-item]').forEach((el) => {
    el.hidden = !saved.has(el.dataset.wishlistItem ?? '');
  });
  document.querySelectorAll<HTMLElement>('[data-wishlist-empty]').forEach((el) => {
    el.hidden = ids.length > 0;
  });
}

if (!window.__sszWishlistBound) {
  window.__sszWishlistBound = true;

  document.addEventListener('click', (event) => {
    const btn = (event.target as Element | null)?.closest<HTMLElement>('[data-wishlist-toggle]');
    if (!btn) return;
    event.preventDefault();
    const ids = toggleWishlist(read(), btn.dataset.wishlistToggle ?? '');
    write(ids);
    render(ids);
    document.dispatchEvent(new CustomEvent(WISHLIST_CHANGE_EVENT, { detail: ids }));
  });

  // Keep several open tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key === WISHLIST_STORAGE_KEY) render();
  });

  document.addEventListener('astro:page-load', () => render());
}

declare global {
  interface Window {
    __sszWishlistBound?: boolean;
  }
}
