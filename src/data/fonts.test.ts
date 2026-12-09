import { describe, expect, it } from 'vitest';
import {
  CANVAS_THEMES,
  COLOR_SWATCHES,
  FONT_CATEGORIES,
  MYFONTS_BESTSELLERS,
} from './fonts';

describe('MyFonts catalog data integrity', () => {
  it('contains valid, unique 32-character hex MD5 IDs for every best-selling font', () => {
    expect(MYFONTS_BESTSELLERS.length).toBeGreaterThanOrEqual(12);

    const ids = new Set<string>();
    const validCategories = new Set(FONT_CATEGORIES.map((c) => c.id));

    for (const font of MYFONTS_BESTSELLERS) {
      expect(font.id).toMatch(/^[a-f0-9]{32}$/);
      expect(ids.has(font.id)).toBe(false);
      ids.add(font.id);

      expect(font.name.trim().length).toBeGreaterThan(0);
      expect(font.foundry.trim().length).toBeGreaterThan(0);
      expect(font.handle.trim().length).toBeGreaterThan(0);
      expect(font.bestsellerRank).toBeGreaterThan(0);
      expect(font.styleCount).toBeGreaterThan(0);
      expect(validCategories.has(font.category)).toBe(true);
    }
  });

  it('has valid hex values for all color swatches and canvas themes', () => {
    for (const swatch of COLOR_SWATCHES) {
      expect(swatch.hex).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(swatch.name.length).toBeGreaterThan(0);
    }

    for (const theme of CANVAS_THEMES) {
      expect(theme.background).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.defaultText).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.border).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });
});
