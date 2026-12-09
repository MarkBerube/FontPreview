import { describe, expect, it } from 'vitest';
import { getRandomPangram, PANGRAMS } from './pangrams';

describe('pangrams', () => {
  it('provides a non-empty list of unique pangrams', () => {
    expect(PANGRAMS.length).toBeGreaterThanOrEqual(10);
    expect(new Set(PANGRAMS).size).toBe(PANGRAMS.length);
  });

  it('includes true pangrams covering letters a-z', () => {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    for (const pangram of PANGRAMS) {
      const lower = pangram.toLowerCase();
      for (const letter of alphabet) {
        expect(lower).toContain(letter);
      }
    }
  });

  it('selects deterministically when a custom RNG is passed', () => {
    expect(getRandomPangram(undefined, () => 0)).toBe(PANGRAMS[0]);
    expect(getRandomPangram(undefined, () => 0.9999)).toBe(PANGRAMS[PANGRAMS.length - 1]);
  });

  it('never returns the excluded pangram when alternatives exist', () => {
    const excluded = PANGRAMS[0];
    for (let i = 0; i < 20; i += 1) {
      const picked = getRandomPangram(excluded, () => (i % 10) / 10);
      expect(picked).not.toBe(excluded);
    }
  });
});
