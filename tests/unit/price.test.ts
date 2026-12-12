import { describe, expect, it } from 'vitest';
import { discountPercent, formatTaka } from '@/lib/price';

describe('formatTaka', () => {
  it('formats with the taka sign and Indian digit grouping', () => {
    expect(formatTaka(1499)).toBe('৳1,499');
    expect(formatTaka(149999)).toBe('৳1,49,999');
    expect(formatTaka(12345678)).toBe('৳1,23,45,678');
  });

  it('handles small numbers and zero', () => {
    expect(formatTaka(0)).toBe('৳0');
    expect(formatTaka(70)).toBe('৳70');
  });

  it('rounds to whole taka', () => {
    expect(formatTaka(1499.6)).toBe('৳1,500');
  });

  it('handles negative and invalid values safely', () => {
    expect(formatTaka(-250)).toBe('-৳250');
    expect(formatTaka(Number.NaN)).toBe('৳0');
  });
});

describe('discountPercent', () => {
  it('returns the rounded percentage off', () => {
    expect(discountPercent(1499, 1999)).toBe(25);
    expect(discountPercent(750, 1000)).toBe(25);
  });

  it('returns 0 when there is no real discount', () => {
    expect(discountPercent(1000, 1000)).toBe(0);
    expect(discountPercent(1200, 1000)).toBe(0);
    expect(discountPercent(1000, null)).toBe(0);
    expect(discountPercent(1000)).toBe(0);
  });
});
