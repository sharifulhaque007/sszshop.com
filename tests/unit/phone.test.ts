import { describe, expect, it } from 'vitest';
import { bdPhoneError, isValidBdPhone, normalizeBdPhone } from '@/lib/phone';

describe('Bangladesh phone validation', () => {
  it.each(['01712345678', '01312345678', '01912345678', '01512345678'])('accepts %s', (n) => {
    expect(isValidBdPhone(n)).toBe(true);
  });

  it('accepts common ways people type numbers', () => {
    expect(isValidBdPhone('+8801712345678')).toBe(true);
    expect(isValidBdPhone('8801712345678')).toBe(true);
    expect(isValidBdPhone('017-1234-5678')).toBe(true);
    expect(isValidBdPhone('017 1234 5678')).toBe(true);
  });

  it.each([
    ['', 'empty'],
    ['0171234567', '10 digits'],
    ['017123456789', '12 digits'],
    ['01212345678', 'operator 012 does not exist'],
    ['01112345678', 'operator 011 does not exist'],
    ['02712345678', 'landline style'],
    ['0171234567a', 'letters'],
  ])('rejects %s (%s)', (n) => {
    expect(isValidBdPhone(n)).toBe(false);
  });

  it('normalises to the 11-digit local form', () => {
    expect(normalizeBdPhone('+880 1712-345678')).toBe('01712345678');
  });

  it('gives a helpful message for each problem', () => {
    expect(bdPhoneError('')).toMatch(/enter your mobile/i);
    expect(bdPhoneError('0171234567')).toMatch(/11 digits/);
    expect(bdPhoneError('1712345678')).toMatch(/start with 01/);
    expect(bdPhoneError('01abc')).toMatch(/digits only/i);
    expect(bdPhoneError('01212345678')).toMatch(/valid mobile/i);
    expect(bdPhoneError('01712345678')).toBeNull();
  });
});
