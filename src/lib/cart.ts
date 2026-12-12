/**
 * Cart maths: pure functions with no browser APIs, so they are easy to unit-test.
 * The browser store (src/stores/cart.ts) uses these.
 */
import { delivery } from '@/config/store';

export interface CartLine {
  productId: string;
  quantity: number;
  /** Unit price in taka at the time it was added. */
  price: number;
  /** Upper limit: never let quantity exceed what is left in the batch. */
  maxQuantity: number;
}

export type DeliveryZone = 'inside-dhaka' | 'outside-dhaka';

export const MAX_PER_LINE = 99;

/** Keep a quantity between 1 and the allowed maximum. */
export function clampQuantity(quantity: number, maxQuantity: number = MAX_PER_LINE): number {
  const max = Math.max(1, Math.min(MAX_PER_LINE, Math.floor(maxQuantity)));
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(max, Math.max(1, Math.floor(quantity)));
}

/** Add a product, or increase its quantity if it is already in the cart. */
export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const existing = lines.find((l) => l.productId === line.productId);
  if (!existing) {
    return [...lines, { ...line, quantity: clampQuantity(line.quantity, line.maxQuantity) }];
  }
  return lines.map((l) =>
    l.productId === line.productId
      ? {
          ...l,
          price: line.price,
          maxQuantity: line.maxQuantity,
          quantity: clampQuantity(l.quantity + line.quantity, line.maxQuantity),
        }
      : l,
  );
}

/** Set an exact quantity. A quantity below 1 removes the line. */
export function setLineQuantity(
  lines: CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (quantity < 1) return removeLine(lines, productId);
  return lines.map((l) =>
    l.productId === productId ? { ...l, quantity: clampQuantity(quantity, l.maxQuantity) } : l,
  );
}

export function removeLine(lines: CartLine[], productId: string): CartLine[] {
  return lines.filter((l) => l.productId !== productId);
}

/** Total number of items (sum of quantities), for the cart badge. */
export function itemCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function subtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
}

export function deliveryFee(zone: DeliveryZone | null): number {
  if (zone === 'inside-dhaka') return delivery.insideDhakaFee;
  if (zone === 'outside-dhaka') return delivery.outsideDhakaFee;
  return 0;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function cartTotals(lines: CartLine[], zone: DeliveryZone | null): CartTotals {
  const sub = subtotal(lines);
  const fee = lines.length > 0 ? deliveryFee(zone) : 0;
  return { itemCount: itemCount(lines), subtotal: sub, deliveryFee: fee, total: sub + fee };
}

/**
 * Safely read cart lines from untrusted JSON (localStorage can contain anything).
 * Invalid entries are dropped instead of crashing the page.
 */
export function parseCartLines(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((item): CartLine[] => {
      if (typeof item !== 'object' || item === null) return [];
      const { productId, quantity, price, maxQuantity } = item as Record<string, unknown>;
      if (
        typeof productId !== 'string' ||
        typeof quantity !== 'number' ||
        typeof price !== 'number' ||
        typeof maxQuantity !== 'number' ||
        price < 0
      ) {
        return [];
      }
      return [{ productId, price, maxQuantity, quantity: clampQuantity(quantity, maxQuantity) }];
    });
  } catch {
    return [];
  }
}
