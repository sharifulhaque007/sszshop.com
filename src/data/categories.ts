/**
 * Store categories, in navigation order. Each has its own tint
 * (`--cat-<slug>-bg` / `--cat-<slug>-ink` in src/styles/tokens.css).
 */
export const CATEGORY_SLUGS = [
  'trending',
  'gadgets',
  'kitchen',
  'baby',
  'grooming',
  'perfume',
  'wholesale',
  'flash-sale',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short label for tight spaces like the mobile header rail. */
  shortName: string;
  description: string;
  href: string;
}

export const categories: Category[] = [
  {
    slug: 'trending',
    name: 'Trending',
    shortName: 'Trending',
    description: 'What everyone is ordering this week, fresh from the latest batch.',
    href: '/c/trending',
  },
  {
    slug: 'gadgets',
    name: 'Gadgets & Electronics',
    shortName: 'Gadgets',
    description: 'Power banks, mini cameras, speakers and clever little helpers.',
    href: '/c/gadgets',
  },
  {
    slug: 'kitchen',
    name: 'Kitchen',
    shortName: 'Kitchen',
    description: 'Choppers, grinders and cookware that save time every day.',
    href: '/c/kitchen',
  },
  {
    slug: 'baby',
    name: 'Baby & Kids',
    shortName: 'Baby & kids',
    description: 'Gentle, practical things for little ones and busy parents.',
    href: '/c/baby',
  },
  {
    slug: 'grooming',
    name: 'Grooming',
    shortName: 'Grooming',
    description: 'Trimmers, shavers and hair clippers for a sharp look at home.',
    href: '/c/grooming',
  },
  {
    slug: 'perfume',
    name: 'Perfume',
    shortName: 'Perfume',
    description: 'Gift sets and everyday scents that last.',
    href: '/c/perfume',
  },
  {
    slug: 'wholesale',
    name: 'Wholesale',
    shortName: 'Wholesale',
    description: 'Bulk deals for resellers and small shops.',
    href: '/wholesale',
  },
  {
    slug: 'flash-sale',
    name: 'Flash Sale',
    shortName: 'Flash sale',
    description: 'Time-limited prices while this batch lasts.',
    href: '/flash-sale',
  },
];

/** Inline style that gives an element its category tint. */
export function tintStyle(slug: CategorySlug): string {
  return `--tint-bg: var(--cat-${slug}-bg); --tint-ink: var(--cat-${slug}-ink);`;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
