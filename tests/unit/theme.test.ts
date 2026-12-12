import { describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  parseThemePref,
  readThemePref,
  resolveTheme,
  themeInitScript,
  writeThemePref,
} from '@/lib/theme';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    data,
  };
}

const blockedStorage = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
  removeItem: () => {
    throw new Error('blocked');
  },
};

describe('theme preference', () => {
  it('defaults to system for missing or unknown values', () => {
    expect(parseThemePref(null)).toBe('system');
    expect(parseThemePref('purple')).toBe('system');
    expect(parseThemePref('dark')).toBe('dark');
  });

  it('resolves system mode from the OS setting', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });

  it('stores and reads the choice under ssz-theme', () => {
    const storage = memoryStorage();
    writeThemePref(storage, 'dark');
    expect(storage.data.get(THEME_STORAGE_KEY)).toBe('dark');
    expect(readThemePref(storage)).toBe('dark');
    writeThemePref(storage, 'system');
    expect(readThemePref(storage)).toBe('system');
  });

  it('survives blocked storage (private browsing)', () => {
    expect(readThemePref(blockedStorage)).toBe('system');
    expect(() => writeThemePref(blockedStorage, 'dark')).not.toThrow();
    expect(readThemePref(undefined)).toBe('system');
  });

  it('inline script uses the same storage key and is valid JavaScript', () => {
    expect(themeInitScript).toContain(JSON.stringify(THEME_STORAGE_KEY));
    expect(() => new Function(themeInitScript)).not.toThrow();
  });
});
