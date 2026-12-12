/**
 * ============================================================================
 *  SAMPLE DATA: replace with your real products.
 * ============================================================================
 * These 30 products are made up so the site has something to show. Names,
 * prices, stock and descriptions are all placeholders. Edit or replace them
 * here; every page reads from this one file.
 *
 * Images: `image` is null until you have real photos. While it is null, the
 * site draws a tinted placeholder tile with a simple line icon (`art`).
 * When you add a photo, put it in `src/assets/products/` and set `image`.
 * ============================================================================
 */
import type { CategorySlug } from './categories';

/** Product categories (Flash Sale is a collection, not a category). */
export type ProductCategory = Exclude<CategorySlug, 'flash-sale'>;

/** Lucide icon used as the temporary placeholder illustration. */
export type ProductArt =
  | 'BatteryCharging'
  | 'Cctv'
  | 'ScanFace'
  | 'Speaker'
  | 'Router'
  | 'Wind'
  | 'Carrot'
  | 'Coffee'
  | 'CookingPot'
  | 'LayoutGrid'
  | 'Slice'
  | 'Soup'
  | 'Milk'
  | 'Palette'
  | 'PenLine'
  | 'Baby'
  | 'Scissors'
  | 'Zap'
  | 'Brush'
  | 'Ear'
  | 'Gift'
  | 'Flower2'
  | 'SprayCan'
  | 'Droplets'
  | 'Package'
  | 'PackageOpen'
  | 'Boxes'
  | 'Wallet'
  | 'Footprints';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** Selling price in taka. */
  price: number;
  /** Old price, shown crossed out. `null` if there is no discount. */
  compareAtPrice: number | null;
  /** Pieces left in the current batch. */
  stock: number;
  /** Pieces imported in this batch (50–100). */
  batchSize: number;
  /** Average rating out of 5. */
  rating: number;
  reviewCount: number;
  shortDescription: string;
  features: string[];
  /** Real photo path, or null to use the placeholder art. */
  image: string | null;
  art: ProductArt;
  trending?: boolean;
  flashSale?: boolean;
  /** Bulk deals for resellers. */
  wholesale?: { minQuantity: number; unitPrice: number };
}

export const products: Product[] = [
  // ── Gadgets & Electronics ────────────────────────────────────────────────
  {
    id: 'p01',
    slug: 'pocket-power-bank-20000',
    name: 'Pocket power bank 20,000 mAh',
    category: 'gadgets',
    price: 1690,
    compareAtPrice: 2200,
    stock: 23,
    batchSize: 80,
    rating: 4.7,
    reviewCount: 64,
    shortDescription:
      'Charges a phone four times over and still fits in a shirt pocket. Two USB-C ports for fast charging.',
    features: [
      '20,000 mAh capacity, 22.5W fast charge',
      'Charges two devices at once',
      'Digital battery level display',
      'Weighs 380 g, about the size of a phone',
    ],
    image: null,
    art: 'BatteryCharging',
    trending: true,
  },
  {
    id: 'p02',
    slug: 'wifi-mini-camera-1080p',
    name: 'WiFi mini camera, 1080p',
    category: 'gadgets',
    price: 1950,
    compareAtPrice: 2600,
    stock: 12,
    batchSize: 60,
    rating: 4.4,
    reviewCount: 38,
    shortDescription:
      'Watch your shop or home from your phone. Night vision, motion alerts and two-way talk.',
    features: [
      'Full HD 1080p video with night vision',
      'Motion alerts straight to your phone',
      'Two-way audio: listen and speak',
      'Records to a memory card (up to 128 GB)',
    ],
    image: null,
    art: 'Cctv',
    flashSale: true,
    trending: true,
  },
  {
    id: 'p03',
    slug: 'auto-tracking-phone-tripod',
    name: 'Auto-tracking phone tripod',
    category: 'gadgets',
    price: 2450,
    compareAtPrice: 3200,
    stock: 31,
    batchSize: 50,
    rating: 4.6,
    reviewCount: 41,
    shortDescription:
      'Turns to follow your face while you film. Made for live selling, reels and video calls.',
    features: [
      '360° face tracking, no app needed',
      'Extends from 25 cm to 1.1 m',
      'Works with every phone up to 7 inches',
      'Rechargeable, about 8 hours per charge',
    ],
    image: null,
    art: 'ScanFace',
    trending: true,
  },
  {
    id: 'p04',
    slug: 'bluetooth-speaker-phone-stand',
    name: 'Bluetooth speaker phone stand',
    category: 'gadgets',
    price: 1250,
    compareAtPrice: 1650,
    stock: 44,
    batchSize: 100,
    rating: 4.3,
    reviewCount: 27,
    shortDescription:
      'Holds your phone at the right angle and plays music louder than the phone ever could.',
    features: [
      'Bluetooth 5.3 speaker with clear bass',
      'Adjustable stand for phones and small tablets',
      'Hands-free calls with built-in mic',
      'About 10 hours of music per charge',
    ],
    image: null,
    art: 'Speaker',
  },
  {
    id: 'p05',
    slug: '4g-pocket-wifi-hotspot',
    name: '4G pocket WiFi hotspot',
    category: 'gadgets',
    price: 2890,
    compareAtPrice: 3500,
    stock: 9,
    batchSize: 50,
    rating: 4.5,
    reviewCount: 22,
    shortDescription:
      'Pop in any Bangladeshi SIM and share 4G internet with up to ten phones or laptops.',
    features: [
      'Works with all local operators',
      'Connects up to 10 devices',
      '3,000 mAh battery, about 8 hours of use',
      'Small enough for a wallet pocket',
    ],
    image: null,
    art: 'Router',
    flashSale: true,
  },
  {
    id: 'p06',
    slug: 'smart-air-freshener-dispenser',
    name: 'Smart air-freshener dispenser',
    category: 'gadgets',
    price: 1150,
    compareAtPrice: 1490,
    stock: 57,
    batchSize: 80,
    rating: 4.2,
    reviewCount: 19,
    shortDescription:
      'Sprays a little freshness on a timer, and only when the room is lit. One can lasts about two months.',
    features: [
      'Three timer settings: 9, 18 or 36 minutes',
      'Light sensor pauses it at night',
      'Wall mount or stands on a shelf',
      'Runs on two AA batteries',
    ],
    image: null,
    art: 'Wind',
  },

  // ── Kitchen ──────────────────────────────────────────────────────────────
  {
    id: 'p07',
    slug: 'pull-cord-vegetable-chopper',
    name: 'Pull-cord vegetable chopper',
    category: 'kitchen',
    price: 890,
    compareAtPrice: 1200,
    stock: 18,
    batchSize: 100,
    rating: 4.8,
    reviewCount: 112,
    shortDescription:
      'Onions, garlic and chillies chopped in seconds with a few pulls. No electricity, no tears.',
    features: [
      'Three stainless steel blades',
      '900 ml bowl, enough for a family meal',
      'Pull cord: no batteries or charging',
      'Comes apart for easy washing',
    ],
    image: null,
    art: 'Carrot',
    trending: true,
  },
  {
    id: 'p08',
    slug: 'electric-coffee-spice-grinder',
    name: 'Electric coffee and spice grinder',
    category: 'kitchen',
    price: 1550,
    compareAtPrice: 1990,
    stock: 27,
    batchSize: 60,
    rating: 4.5,
    reviewCount: 33,
    shortDescription:
      'Grinds coffee beans, cumin, coriander and dry chillies to a fine powder in under a minute.',
    features: [
      '200W motor with stainless steel blades',
      'Press-to-grind: you control how fine',
      'Removable cup for easy cleaning',
      'Safety lock: only runs with the lid on',
    ],
    image: null,
    art: 'Coffee',
  },
  {
    id: 'p09',
    slug: 'multi-function-electric-cooking-pot',
    name: 'Multi-function electric cooking pot',
    category: 'kitchen',
    price: 3250,
    compareAtPrice: 4200,
    stock: 14,
    batchSize: 50,
    rating: 4.6,
    reviewCount: 47,
    shortDescription:
      'Boils, steams, fries and makes noodles. A full kitchen for a hostel room or a small flat.',
    features: [
      '1.8 litre non-stick pot',
      'Two heat levels with overheat protection',
      'Steamer tray included',
      'Cool-touch handle and glass lid',
    ],
    image: null,
    art: 'CookingPot',
    flashSale: true,
    trending: true,
  },
  {
    id: 'p10',
    slug: 'rotating-spice-box-set',
    name: 'Rotating spice box set, 12 jars',
    category: 'kitchen',
    price: 1390,
    compareAtPrice: 1750,
    stock: 36,
    batchSize: 70,
    rating: 4.4,
    reviewCount: 29,
    shortDescription: 'Twelve sealed jars on a spinning stand, so every masala is one turn away.',
    features: [
      '12 glass jars with shaker lids',
      'Spins 360° on a non-slip base',
      'Label stickers in English and Bangla',
      'Airtight lids keep spices fresh',
    ],
    image: null,
    art: 'LayoutGrid',
  },
  {
    id: 'p11',
    slug: 'three-stage-knife-sharpener',
    name: 'Three-stage knife sharpener',
    category: 'kitchen',
    price: 490,
    compareAtPrice: 690,
    stock: 64,
    batchSize: 100,
    rating: 4.5,
    reviewCount: 58,
    shortDescription:
      'Brings a dull kitchen knife back to sharp in ten strokes. Safe grip, no skill needed.',
    features: [
      'Coarse, medium and fine slots',
      'Works on steel and ceramic knives',
      'Rubber base stays put on the counter',
      'Fits in a drawer',
    ],
    image: null,
    art: 'Slice',
  },
  {
    id: 'p12',
    slug: 'ceramic-noodle-bowl-set',
    name: 'Ceramic noodle bowl set for two',
    category: 'kitchen',
    price: 1190,
    compareAtPrice: null,
    stock: 22,
    batchSize: 50,
    rating: 4.7,
    reviewCount: 16,
    shortDescription:
      'Two deep bowls with lids, chopsticks and spoons. Microwave and dishwasher safe.',
    features: [
      'Two 900 ml bowls with lids',
      'Includes two pairs of chopsticks and spoons',
      'Microwave and dishwasher safe',
      'Heat-resistant handles',
    ],
    image: null,
    art: 'Soup',
  },

  // ── Baby & Kids ──────────────────────────────────────────────────────────
  {
    id: 'p13',
    slug: 'portable-baby-bottle-warmer',
    name: 'Portable baby bottle warmer',
    category: 'baby',
    price: 1450,
    compareAtPrice: 1850,
    stock: 11,
    batchSize: 60,
    rating: 4.6,
    reviewCount: 35,
    shortDescription:
      'Warms milk to body temperature anywhere: at home, in the car or on a night feed.',
    features: [
      'Keeps milk at 37–45°C',
      'Fits most bottle brands',
      'USB rechargeable, cordless',
      'Food-grade, BPA-free materials',
    ],
    image: null,
    art: 'Milk',
    flashSale: true,
  },
  {
    id: 'p14',
    slug: 'kids-art-set-150-pieces',
    name: "Kids' art set, 150 pieces",
    category: 'baby',
    price: 1290,
    compareAtPrice: 1690,
    stock: 39,
    batchSize: 80,
    rating: 4.8,
    reviewCount: 52,
    shortDescription:
      'Crayons, colour pencils, markers and paints in a carry case. Hours of quiet, happy colouring.',
    features: [
      '150 pieces in a wooden carry case',
      'Non-toxic, washable colours',
      'For ages 4 and up',
      'Makes a ready-to-give gift',
    ],
    image: null,
    art: 'Palette',
    trending: true,
  },
  {
    id: 'p15',
    slug: 'led-writing-board-12-inch',
    name: 'LED writing board, 12 inch',
    category: 'baby',
    price: 590,
    compareAtPrice: 790,
    stock: 71,
    batchSize: 100,
    rating: 4.4,
    reviewCount: 44,
    shortDescription:
      'Draw, practise letters and erase with one button. No paper, no mess, no screen glare.',
    features: [
      '12 inch colourful writing screen',
      'One-tap erase, plus a lock button',
      'Stylus included',
      'Battery lasts months',
    ],
    image: null,
    art: 'PenLine',
  },
  {
    id: 'p16',
    slug: 'silicone-baby-feeding-set',
    name: 'Silicone baby feeding set',
    category: 'baby',
    price: 990,
    compareAtPrice: 1290,
    stock: 28,
    batchSize: 60,
    rating: 4.5,
    reviewCount: 21,
    shortDescription:
      'Suction plate, bowl, cup and spoon that stay on the table, not on the floor.',
    features: [
      'Strong suction base',
      'Soft, food-grade silicone',
      'Microwave and freezer safe',
      'Five pieces in soft colours',
    ],
    image: null,
    art: 'Baby',
  },

  // ── Grooming ─────────────────────────────────────────────────────────────
  {
    id: 'p17',
    slug: 'cordless-hair-clipper',
    name: 'Cordless hair clipper',
    category: 'grooming',
    price: 1590,
    compareAtPrice: 2100,
    stock: 15,
    batchSize: 80,
    rating: 4.6,
    reviewCount: 73,
    shortDescription:
      'Barber-style cuts at home. Sharp steel blades, eight guide combs and a quiet motor.',
    features: [
      'Eight guide combs from 1.5 to 25 mm',
      'About 2 hours of use per charge',
      'LED battery display',
      'Washable blade head',
    ],
    image: null,
    art: 'Scissors',
    trending: true,
  },
  {
    id: 'p18',
    slug: 'precision-beard-trimmer',
    name: 'Precision beard trimmer',
    category: 'grooming',
    price: 1290,
    compareAtPrice: 1650,
    stock: 33,
    batchSize: 80,
    rating: 4.5,
    reviewCount: 48,
    shortDescription: 'Twenty length settings for a sharp beard line, stubble or a clean shave.',
    features: [
      '20 length settings, 0.5 mm steps',
      'Fast charge: 5 minutes for one trim',
      'Waterproof, rinse under the tap',
      'Travel lock and pouch included',
    ],
    image: null,
    art: 'Zap',
  },
  {
    id: 'p19',
    slug: 'scalp-applicator-comb',
    name: 'Scalp applicator comb',
    category: 'grooming',
    price: 390,
    compareAtPrice: 550,
    stock: 82,
    batchSize: 100,
    rating: 4.3,
    reviewCount: 37,
    shortDescription:
      'Puts oil or serum right on the scalp, not on your hands. Massages as you comb.',
    features: [
      '90 ml bottle with three nozzle teeth',
      'Gentle massage while applying',
      'Leak-proof cap',
      'Works with any hair oil',
    ],
    image: null,
    art: 'Brush',
  },
  {
    id: 'p20',
    slug: 'nose-and-ear-trimmer',
    name: 'Nose and ear trimmer',
    category: 'grooming',
    price: 690,
    compareAtPrice: 890,
    stock: 7,
    batchSize: 60,
    rating: 4.2,
    reviewCount: 18,
    shortDescription: 'Painless trimming with a rounded tip. Small enough for a toiletry bag.',
    features: [
      'Rotary blades that never pull',
      'Rounded safety tip',
      'Rinse clean under the tap',
      'Runs on one AA battery',
    ],
    image: null,
    art: 'Ear',
  },

  // ── Perfume ──────────────────────────────────────────────────────────────
  {
    id: 'p21',
    slug: 'oud-and-amber-gift-set',
    name: 'Oud and amber gift set',
    category: 'perfume',
    price: 2190,
    compareAtPrice: 2800,
    stock: 19,
    batchSize: 50,
    rating: 4.7,
    reviewCount: 31,
    shortDescription:
      'Three warm, long-lasting scents in a gift box. Ready to give for Eid or a wedding.',
    features: [
      'Three 30 ml bottles',
      'Warm oud, amber and musk notes',
      'Lasts 6–8 hours on skin',
      'Arrives in a gift box',
    ],
    image: null,
    art: 'Gift',
    trending: true,
  },
  {
    id: 'p22',
    slug: 'floral-perfume-gift-set',
    name: 'Floral perfume gift set',
    category: 'perfume',
    price: 1890,
    compareAtPrice: 2400,
    stock: 13,
    batchSize: 50,
    rating: 4.6,
    reviewCount: 24,
    shortDescription: 'Rose, jasmine and white musk: three soft scents for everyday wear.',
    features: [
      'Three 30 ml bottles',
      'Light floral notes',
      'Lasts 4–6 hours on skin',
      'Gift box with ribbon',
    ],
    image: null,
    art: 'Flower2',
    flashSale: true,
  },
  {
    id: 'p23',
    slug: 'refillable-travel-perfume-atomizer',
    name: 'Refillable travel perfume atomizer',
    category: 'perfume',
    price: 450,
    compareAtPrice: 650,
    stock: 58,
    batchSize: 100,
    rating: 4.4,
    reviewCount: 40,
    shortDescription: 'Fill it from your big bottle in seconds and carry your scent in a pocket.',
    features: [
      '8 ml, about 100 sprays',
      'Fills from the bottom, no funnel',
      'Leak-proof aluminium shell',
      'Window shows how much is left',
    ],
    image: null,
    art: 'SprayCan',
  },
  {
    id: 'p24',
    slug: 'body-mist-trio',
    name: 'Body mist trio',
    category: 'perfume',
    price: 990,
    compareAtPrice: 1290,
    stock: 42,
    batchSize: 80,
    rating: 4.3,
    reviewCount: 26,
    shortDescription: 'Three fresh, light mists for after a bath or a long day in the heat.',
    features: [
      'Three 100 ml bottles',
      'Citrus, aqua and vanilla',
      'Light enough for daily use',
      'Alcohol-free formula',
    ],
    image: null,
    art: 'Droplets',
  },

  // ── Trending lifestyle ───────────────────────────────────────────────────
  {
    id: 'p25',
    slug: 'leather-long-wallet',
    name: 'Leather long wallet',
    category: 'trending',
    price: 1350,
    compareAtPrice: 1800,
    stock: 26,
    batchSize: 70,
    rating: 4.5,
    reviewCount: 34,
    shortDescription:
      'Slim long wallet with room for notes, cards and a phone. Zip coin pocket inside.',
    features: [
      '12 card slots and two note sections',
      'Fits phones up to 6.7 inches',
      'Zip coin pocket',
      'RFID-blocking lining',
    ],
    image: null,
    art: 'Wallet',
    trending: true,
  },
  {
    id: 'p26',
    slug: 'mini-stepper-with-bands',
    name: 'Mini stepper with resistance bands',
    category: 'trending',
    price: 4490,
    compareAtPrice: 5800,
    stock: 8,
    batchSize: 50,
    rating: 4.4,
    reviewCount: 15,
    shortDescription:
      'A quiet workout in front of the TV. Steps for your legs, bands for your arms.',
    features: [
      'Adjustable step height',
      'Two resistance bands included',
      'Counter shows steps and calories',
      'Holds up to 120 kg',
    ],
    image: null,
    art: 'Footprints',
    flashSale: true,
  },

  // ── Wholesale ────────────────────────────────────────────────────────────
  {
    id: 'p27',
    slug: 'power-bank-carton-20-pieces',
    name: 'Power bank carton, 20 pieces',
    category: 'wholesale',
    price: 27800,
    compareAtPrice: 33800,
    stock: 6,
    batchSize: 10,
    rating: 4.7,
    reviewCount: 9,
    shortDescription: 'Twenty sealed 20,000 mAh power banks for your shop, at ৳1,390 each.',
    features: [
      '20 pieces in retail boxes',
      'Same model as our best-selling power bank',
      'Free delivery inside Dhaka',
      'Mixed colours on request',
    ],
    image: null,
    art: 'Package',
    wholesale: { minQuantity: 20, unitPrice: 1390 },
  },
  {
    id: 'p28',
    slug: 'vegetable-chopper-box-24-pieces',
    name: 'Vegetable chopper box, 24 pieces',
    category: 'wholesale',
    price: 15600,
    compareAtPrice: 19200,
    stock: 9,
    batchSize: 12,
    rating: 4.8,
    reviewCount: 12,
    shortDescription: 'Our fastest-selling kitchen item by the box, at ৳650 each.',
    features: [
      '24 pieces in retail packs',
      'Bangla and English instructions inside',
      'Free delivery inside Dhaka',
      'Display stand available',
    ],
    image: null,
    art: 'PackageOpen',
    wholesale: { minQuantity: 24, unitPrice: 650 },
  },
  {
    id: 'p29',
    slug: 'hair-clipper-reseller-pack-10',
    name: 'Hair clipper reseller pack, 10 pieces',
    category: 'wholesale',
    price: 12900,
    compareAtPrice: 15900,
    stock: 5,
    batchSize: 8,
    rating: 4.6,
    reviewCount: 7,
    shortDescription:
      'Ten cordless clippers, ready for a salon, barber shop or online store, at ৳1,290 each.',
    features: [
      '10 pieces with all accessories',
      'Same model as our cordless clipper',
      'Six-month replacement warranty',
      'Invoice for your business',
    ],
    image: null,
    art: 'Boxes',
    wholesale: { minQuantity: 10, unitPrice: 1290 },
  },
  {
    id: 'p30',
    slug: 'leather-wallet-dozen-pack',
    name: 'Leather wallet dozen pack',
    category: 'wholesale',
    price: 11400,
    compareAtPrice: 14400,
    stock: 11,
    batchSize: 15,
    rating: 4.5,
    reviewCount: 6,
    shortDescription: 'Twelve long wallets in mixed colours, at ৳950 each.',
    features: [
      '12 wallets in mixed colours',
      'Individually boxed',
      'Free delivery inside Dhaka',
      'Repeat orders at the same price for 30 days',
    ],
    image: null,
    art: 'Wallet',
    wholesale: { minQuantity: 12, unitPrice: 950 },
  },
];

/* ── Helpers ─────────────────────────────────────────────────────────────── */

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsInCategory(slug: CategorySlug): Product[] {
  if (slug === 'flash-sale') return products.filter((p) => p.flashSale);
  if (slug === 'trending') return products.filter((p) => p.trending || p.category === 'trending');
  return products.filter((p) => p.category === slug);
}

export const trendingProducts = (): Product[] => products.filter((p) => p.trending);
export const flashSaleProducts = (): Product[] => products.filter((p) => p.flashSale);
export const wholesaleProducts = (): Product[] => products.filter((p) => p.wholesale);

/** The category tint a product uses (its main category). */
export function productTint(p: Product): CategorySlug {
  return p.category;
}

export function productUrl(p: Product): string {
  return `/p/${p.slug}`;
}
