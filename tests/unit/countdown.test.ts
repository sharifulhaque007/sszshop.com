import { describe, expect, it } from 'vitest';
import { flashSaleEndsAt, pad2, timeLeft } from '@/lib/countdown';

describe('flashSaleEndsAt', () => {
  it('ends at the next midnight in Dhaka (18:00 UTC)', () => {
    // 10:00 UTC = 16:00 in Dhaka, so the sale ends at 18:00 UTC the same day.
    const now = Date.UTC(2026, 11, 13, 10, 0, 0);
    expect(flashSaleEndsAt(now)).toBe(Date.UTC(2026, 11, 13, 18, 0, 0));
  });

  it('rolls over to the next day after Dhaka midnight', () => {
    // 19:00 UTC = 01:00 the next day in Dhaka.
    const now = Date.UTC(2026, 11, 13, 19, 0, 0);
    expect(flashSaleEndsAt(now)).toBe(Date.UTC(2026, 11, 14, 18, 0, 0));
  });
});

describe('timeLeft', () => {
  it('splits the remaining time', () => {
    const left = timeLeft(10_000_000, 10_000_000 - (2 * 3600 + 5 * 60 + 9) * 1000);
    expect(left).toEqual({ hours: 2, minutes: 5, seconds: 9, done: false });
  });

  it('never goes below zero', () => {
    expect(timeLeft(1000, 5000)).toEqual({ hours: 0, minutes: 0, seconds: 0, done: true });
  });

  it('pads to two digits', () => {
    expect(pad2(7)).toBe('07');
    expect(pad2(42)).toBe('42');
  });
});
