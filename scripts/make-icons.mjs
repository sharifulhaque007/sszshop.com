// Generates placeholder PNG icons and the Open Graph image from SVG.
// Run: node scripts/make-icons.mjs   (re-run after changing the logo)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const mark = await readFile('public/favicon.svg');

for (const [file, size] of [
  ['public/apple-touch-icon.png', 180],
  ['public/icon-192.png', 192],
  ['public/icon-512.png', 512],
]) {
  await sharp(mark, { density: 600 }).resize(size, size).png().toFile(file);
}

// Maskable icon: mark centred on a cobalt square with safe padding.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#2340F5"/>
<g transform="translate(128 128) scale(8)">
<path d="M8 12.5 16 8.5l8 4v9l-8 4-8-4z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path d="M8 12.5 16 16.5l8-4M16 16.5v9" fill="none" stroke="#fff" stroke-width="2"/>
<path d="M12 10.5l8 4" stroke="#FFB800" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
await sharp(Buffer.from(maskable)).png().toFile('public/icon-maskable-512.png');

// Open Graph share image (1200x630). Placeholder until real photos exist.
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0D1230"/>
<circle cx="980" cy="120" r="260" fill="#2340F5" opacity="0.35"/>
<g transform="translate(760 170) scale(10)">
<path d="M8 12.5 16 8.5l8 4v9l-8 4-8-4z" fill="#2340F5" stroke="#EEF0FF" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M8 12.5 16 16.5l8-4M16 16.5v9" fill="none" stroke="#EEF0FF" stroke-width="1.2"/>
<path d="M12 10.5l8 4" stroke="#FFB800" stroke-width="1.8" stroke-linecap="round"/></g>
<text x="80" y="300" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="104" fill="#EEF0FF" letter-spacing="-3">SSZ Shop</text>
<text x="84" y="380" font-family="Arial, Helvetica, sans-serif" font-size="40" fill="#A9AEDA">Trending finds, delivered across Bangladesh</text>
<rect x="84" y="440" width="300" height="64" rx="32" fill="#FFB800"/>
<text x="234" y="482" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="28" fill="#141833">Cash on delivery</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
