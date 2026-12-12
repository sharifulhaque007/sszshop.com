/**
 * Price helpers. Prices are whole taka (integers). Display uses Indian digit
 * grouping, e.g. 149999 -> "৳1,49,999".
 */

const formatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** Format a taka amount for display: `formatTaka(1499)` -> `"৳1,499"`. */
export function formatTaka(amount: number): string {
  if (!Number.isFinite(amount)) return '৳0';
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}৳${formatter.format(Math.abs(rounded))}`;
}

/**
 * Whole-number discount percentage between the regular and the sale price.
 * Returns 0 when there is no real discount.
 */
export function discountPercent(price: number, compareAtPrice?: number | null): number {
  if (!compareAtPrice || compareAtPrice <= price || price < 0) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
