import { describe, expect, it } from 'vitest';
import { parseWishlist, toggleWishlist } from '@/lib/wishlist';

describe('parseWishlist', () => {
  it('returns an empty list for missing or broken data', () => {
    expect(parseWishlist(null)).toEqual([]);
    expect(parseWishlist('not json')).toEqual([]);
    expect(parseWishlist('{"a":1}')).toEqual([]);
  });

  it('keeps only string ids, without duplicates', () => {
    expect(parseWishlist('["p01", 5, "p02", "p01", null]')).toEqual(['p01', 'p02']);
  });
});

describe('toggleWishlist', () => {
  it('adds a new id to the front', () => {
    expect(toggleWishlist(['p01'], 'p02')).toEqual(['p02', 'p01']);
  });

  it('removes an id that is already saved', () => {
    expect(toggleWishlist(['p02', 'p01'], 'p02')).toEqual(['p01']);
  });
});
