/**
 * Checks every text/background colour pair in tokens.css meets WCAG AA
 * (4.5:1 for normal text) in BOTH themes. CLAUDE.md section 5.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CATEGORY_SLUGS } from '@/data/categories';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

function block(selectorStart: string): Record<string, string> {
  const start = css.indexOf(selectorStart);
  if (start === -1) throw new Error(`Missing block ${selectorStart}`);
  const open = css.indexOf('{', start);
  const close = css.indexOf('}', open);
  const vars: Record<string, string> = {};
  for (const m of css.slice(open + 1, close).matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    vars[m[1]!] = m[2]!.toLowerCase();
  }
  return vars;
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const light = block("[data-theme='light']");
const dark = { ...light, ...block("[data-theme='dark']") };

const pairs: [text: string, background: string][] = [
  ['ink', 'paper'],
  ['ink', 'surface'],
  ['ink', 'surface-2'],
  ['muted', 'paper'],
  ['muted', 'surface'],
  ['muted', 'surface-2'],
  ['link', 'paper'],
  ['link', 'surface'],
  ['on-primary', 'primary'],
  ['on-primary', 'primary-hover'],
  ['on-marigold', 'marigold'],
  ['danger', 'paper'],
  ['danger', 'surface'],
  ['success', 'paper'],
  ['success', 'surface'],
  ['on-band', 'band'],
  ['muted-band', 'band'],
  ...CATEGORY_SLUGS.map((s): [string, string] => [`cat-${s}-ink`, `cat-${s}-bg`]),
];

describe.each([
  ['light', light],
  ['dark', dark],
])('%s theme colour contrast', (_name, vars) => {
  it.each(pairs)('%s on %s is at least 4.5:1', (text, bg) => {
    const fg = vars[text];
    const back = vars[bg];
    expect(fg, `--${text} missing`).toBeDefined();
    expect(back, `--${bg} missing`).toBeDefined();
    expect(contrast(fg!, back!)).toBeGreaterThanOrEqual(4.5);
  });
});
