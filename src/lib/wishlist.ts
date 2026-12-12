/**
 * Wishlist: a list of product ids saved in the browser (localStorage).
 * No account needed. Pure helpers here; DOM wiring lives in src/scripts/wishlist.ts.
 */
export const WISHLIST_STORAGE_KEY = 'ssz-wishlist';
export const WISHLIST_CHANGE_EVENT = 'ssz-wishlist-change';
const MAX_ITEMS = 100;

/** Read ids from untrusted storage text. Anything invalid becomes an empty list. */
export function parseWishlist(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const ids = data.filter((x): x is string => typeof x === 'string' && x.length <= 64);
    return [...new Set(ids)].slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

/** Add the id if missing, remove it if present. Newest first. */
export function toggleWishlist(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids].slice(0, MAX_ITEMS);
}
