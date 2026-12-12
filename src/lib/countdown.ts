/**
 * Flash Sale timing. SAMPLE RULE: the sale resets every night at midnight,
 * Dhaka time (UTC+6, no daylight saving). Change `flashSaleEndsAt` when you
 * run real sales with fixed end times.
 */
const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** The next midnight in Dhaka after `now`, as a UTC timestamp (ms). */
export function flashSaleEndsAt(now: number = Date.now()): number {
  const dhakaNow = now + DHAKA_OFFSET_MS;
  const nextDhakaMidnight = Math.floor(dhakaNow / DAY_MS) * DAY_MS + DAY_MS;
  return nextDhakaMidnight - DHAKA_OFFSET_MS;
}

export interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

/** Split the time between `now` and `end` into hours, minutes and seconds. */
export function timeLeft(end: number, now: number = Date.now()): TimeLeft {
  const ms = Math.max(0, end - now);
  const total = Math.floor(ms / 1000);
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: ms === 0,
  };
}

export const pad2 = (n: number): string => String(n).padStart(2, '0');
