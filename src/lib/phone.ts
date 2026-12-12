/**
 * Bangladesh mobile number validation for checkout.
 *
 * Valid numbers are 11 digits starting with 013–019 (`01XXXXXXXXX`).
 * We also accept what people often type: spaces, dashes, and a +880 / 880 prefix,
 * and normalise everything to the 11-digit local form.
 */

const LOCAL_PATTERN = /^01[3-9]\d{8}$/;

/** Strip spaces/dashes/brackets and the country code. Returns digits only. */
export function normalizeBdPhone(input: string): string {
  let digits = input.replace(/[\s\-().]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  if (digits.startsWith('880')) digits = digits.slice(2); // "8801..." -> "01..."
  return digits;
}

/** True if the input is a valid Bangladesh mobile number. */
export function isValidBdPhone(input: string): boolean {
  return LOCAL_PATTERN.test(normalizeBdPhone(input));
}

/** A friendly error message, or `null` when the number is fine. */
export function bdPhoneError(input: string): string | null {
  const value = input.trim();
  if (!value) return 'Please enter your mobile number.';
  const digits = normalizeBdPhone(value);
  if (/\D/.test(digits)) return 'Use digits only, like 01712345678.';
  if (!digits.startsWith('01')) return 'Bangladesh mobile numbers start with 01.';
  if (digits.length !== 11) return 'The number should be 11 digits, like 01712345678.';
  if (!LOCAL_PATTERN.test(digits)) return 'That does not look like a valid mobile number.';
  return null;
}
