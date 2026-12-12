import { describe, expect, it } from 'vitest';
import {
  addLine,
  cartTotals,
  clampQuantity,
  itemCount,
  parseCartLines,
  removeLine,
  setLineQuantity,
  subtotal,
  type CartLine,
} from '@/lib/cart';
import { delivery } from '@/config/store';

const powerBank: CartLine = { productId: 'pb', quantity: 1, price: 1499, maxQuantity: 23 };
const chopper: CartLine = { productId: 'ch', quantity: 2, price: 650, maxQuantity: 5 };

describe('cart maths', () => {
  it('adds a new line', () => {
    expect(addLine([], powerBank)).toEqual([powerBank]);
  });

  it('merges quantities when the same product is added again', () => {
    const lines = addLine(addLine([], powerBank), { ...powerBank, quantity: 2 });
    expect(lines).toHaveLength(1);
    expect(lines[0]?.quantity).toBe(3);
  });

  it('never exceeds the stock left in the batch', () => {
    const lines = addLine([chopper], { ...chopper, quantity: 10 });
    expect(lines[0]?.quantity).toBe(5);
  });

  it('changes quantity and removes at zero', () => {
    const lines = [powerBank, chopper];
    expect(setLineQuantity(lines, 'pb', 4)[0]?.quantity).toBe(4);
    expect(setLineQuantity(lines, 'pb', 0)).toEqual([chopper]);
    expect(removeLine(lines, 'ch')).toEqual([powerBank]);
  });

  it('clamps strange quantities', () => {
    expect(clampQuantity(-3, 10)).toBe(1);
    expect(clampQuantity(2.7, 10)).toBe(2);
    expect(clampQuantity(Number.NaN, 10)).toBe(1);
    expect(clampQuantity(500, 1000)).toBe(99);
  });

  it('counts items and adds up the subtotal', () => {
    const lines = [powerBank, chopper];
    expect(itemCount(lines)).toBe(3);
    expect(subtotal(lines)).toBe(1499 + 2 * 650);
  });

  it('adds the right delivery fee for the zone', () => {
    const lines = [powerBank];
    expect(cartTotals(lines, 'inside-dhaka').total).toBe(1499 + delivery.insideDhakaFee);
    expect(cartTotals(lines, 'outside-dhaka').total).toBe(1499 + delivery.outsideDhakaFee);
    expect(cartTotals(lines, null).deliveryFee).toBe(0);
  });

  it('charges no delivery on an empty cart', () => {
    expect(cartTotals([], 'outside-dhaka')).toEqual({
      itemCount: 0,
      subtotal: 0,
      deliveryFee: 0,
      total: 0,
    });
  });
});

describe('parseCartLines (reading localStorage safely)', () => {
  it('reads valid data', () => {
    expect(parseCartLines(JSON.stringify([powerBank]))).toEqual([powerBank]);
  });

  it('ignores broken or tampered data instead of crashing', () => {
    expect(parseCartLines(null)).toEqual([]);
    expect(parseCartLines('not json')).toEqual([]);
    expect(parseCartLines('{"a":1}')).toEqual([]);
    expect(
      parseCartLines(
        JSON.stringify([powerBank, { productId: 5 }, null, { ...chopper, price: -1 }]),
      ),
    ).toEqual([powerBank]);
  });
});
