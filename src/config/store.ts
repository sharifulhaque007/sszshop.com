/**
 * Store information: the OWNER fills these in.
 *
 * Every value in square brackets is a placeholder. Replace it with the real value
 * (keep the quotes). Search the project for "[PHONE]" etc. to find any you missed.
 */
export const store = {
  name: 'SSZ Shop',
  domain: 'sszshop.com',
  tagline: 'Trending finds from China, delivered across Bangladesh.',

  phone: '[PHONE]', // e.g. '01XXXXXXXXX'
  whatsapp: '[WHATSAPP]', // e.g. '8801XXXXXXXXX' (country code, no +)
  email: '[EMAIL]',
  address: '[ADDRESS]',
  facebook: '[FACEBOOK]', // full page URL

  /** Office hours shown on the contact page. */
  hours: 'Saturday to Thursday, 10am to 8pm',
} as const;

/**
 * Delivery charges in taka. The cart total needs real numbers, so these are
 * SAMPLE values. Replace them with your courier's real prices.
 */
export const delivery = {
  /** [INSIDE_DHAKA_FEE] */
  insideDhakaFee: 70,
  /** [OUTSIDE_DHAKA_FEE] */
  outsideDhakaFee: 130,
  /** Cash on delivery is the only payment method in this phase. */
  paymentMethods: ['cod'] as const,
} as const;

/** Show the marigold "almost gone" badge when this many or fewer are left. */
export const LOW_STOCK_THRESHOLD = 15;
