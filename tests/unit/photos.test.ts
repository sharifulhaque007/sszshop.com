import { describe, expect, it } from 'vitest';
import { slugFromPath } from '@/lib/photos';

describe('slugFromPath', () => {
  it('uses the file name without its extension', () => {
    expect(slugFromPath('/src/assets/products/cordless-hair-clipper.jpg')).toBe(
      'cordless-hair-clipper',
    );
  });

  it('ignores upper case in the file name', () => {
    expect(slugFromPath('/src/assets/categories/Kitchen.WEBP')).toBe('kitchen');
  });
});
