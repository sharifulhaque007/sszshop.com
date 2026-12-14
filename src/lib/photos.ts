/**
 * Real photos, found by file name.
 *
 * Drop a photo into one of these folders, named after the product or category
 * slug, and the site uses it everywhere instead of the placeholder tile:
 *   src/assets/products/<product-slug>.jpg     e.g. cordless-hair-clipper.jpg
 *   src/assets/categories/<category-slug>.jpg  e.g. kitchen.jpg
 * JPG, PNG, WebP and AVIF all work. Astro resizes and compresses them at build
 * time (AVIF/WebP, several sizes), so upload the best quality you have.
 */
import type { ImageMetadata } from 'astro';

type PhotoModule = { default: ImageMetadata };

const productFiles = import.meta.glob<PhotoModule>(
  '/src/assets/products/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);
const categoryFiles = import.meta.glob<PhotoModule>(
  '/src/assets/categories/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Turns `/src/assets/products/name.jpg` into `name`. */
export function slugFromPath(path: string): string {
  const file = path.split('/').pop() ?? '';
  return file.replace(/\.[^.]+$/, '').toLowerCase();
}

function bySlug(files: Record<string, PhotoModule>): Map<string, ImageMetadata> {
  const map = new Map<string, ImageMetadata>();
  for (const [path, mod] of Object.entries(files)) map.set(slugFromPath(path), mod.default);
  return map;
}

const productPhotos = bySlug(productFiles);
const categoryPhotos = bySlug(categoryFiles);

export const productPhoto = (slug: string) => productPhotos.get(slug);
export const categoryPhoto = (slug: string) => categoryPhotos.get(slug);
