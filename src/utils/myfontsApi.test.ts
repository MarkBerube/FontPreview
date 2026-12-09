import { describe, expect, it } from 'vitest';
import {
  buildMyFontsCardUrl,
  buildMyFontsCollectionUrl,
  buildMyFontsSampleUrl,
  MYFONTS_RENDER_API_URL,
  normalizeHexColor,
} from './myfontsApi';

describe('myfontsApi', () => {
  describe('normalizeHexColor', () => {
    it('strips leading hash and lowercases 6-character hex colors', () => {
      expect(normalizeHexColor('#FF5400')).toBe('ff5400');
      expect(normalizeHexColor('0F172A')).toBe('0f172a');
    });

    it('expands 3-character hex shorthands to 6 characters', () => {
      expect(normalizeHexColor('#f0a')).toBe('ff00aa');
      expect(normalizeHexColor('000')).toBe('000000');
    });

    it('returns fallback for invalid hex strings', () => {
      expect(normalizeHexColor('not-a-color')).toBe('000000');
      expect(normalizeHexColor('#12345', 'ffffff')).toBe('ffffff');
    });
  });

  describe('buildMyFontsSampleUrl', () => {
    it('builds a valid render.myfonts.net URL with defaults', () => {
      const url = buildMyFontsSampleUrl({
        id: 'f61f0f6c1a49b0a5de663832e93592cf',
        text: 'Hello World',
      });

      const parsed = new URL(url);
      expect(`${parsed.origin}${parsed.pathname}`).toBe(MYFONTS_RENDER_API_URL);
      expect(parsed.searchParams.get('id')).toBe('f61f0f6c1a49b0a5de663832e93592cf');
      expect(parsed.searchParams.get('rt')).toBe('Hello World');
      expect(parsed.searchParams.get('rs')).toBe('56');
      expect(parsed.searchParams.get('w')).toBe('780');
      expect(parsed.searchParams.get('fg')).toBe('0f172a');
      expect(parsed.searchParams.get('bg')).toBe('ffffff');
      expect(parsed.searchParams.get('t')).toBe('pc');
      expect(parsed.searchParams.get('sc')).toBe('2');
    });

    it('properly encodes special characters in preview text', () => {
      const url = buildMyFontsSampleUrl({
        id: 'abc123',
        text: 'R&D #1 — 100% Pure?',
        foreground: '#e11d48',
        background: '#18181b',
        fontSize: 42.6,
        width: 600.2,
        renderMode: 's',
        scale: 1,
      });

      const parsed = new URL(url);
      expect(parsed.searchParams.get('rt')).toBe('R&D #1 — 100% Pure?');
      expect(parsed.searchParams.get('rs')).toBe('43');
      expect(parsed.searchParams.get('w')).toBe('600');
      expect(parsed.searchParams.get('fg')).toBe('e11d48');
      expect(parsed.searchParams.get('bg')).toBe('18181b');
      expect(parsed.searchParams.get('t')).toBe('s');
      expect(parsed.searchParams.get('sc')).toBe('1');
    });

    it('supports a custom API endpoint override', () => {
      const url = buildMyFontsSampleUrl({
        apiUrl: 'https://example.test/font_rend.php',
        id: 'deadbeef',
        text: 'Test',
      });

      expect(url.startsWith('https://example.test/font_rend.php?')).toBe(true);
    });
  });

  describe('buildMyFontsCardUrl', () => {
    it('builds a single-line compact card specimen URL', () => {
      const url = buildMyFontsCardUrl('f61f0f6c1a49b0a5de663832e93592cf', 'Neue Helvetica');
      const parsed = new URL(url);

      expect(parsed.searchParams.get('id')).toBe('f61f0f6c1a49b0a5de663832e93592cf');
      expect(parsed.searchParams.get('rt')).toBe('Neue Helvetica');
      expect(parsed.searchParams.get('rs')).toBe('28');
      expect(parsed.searchParams.get('w')).toBe('440');
      expect(parsed.searchParams.get('t')).toBe('s');
      expect(parsed.searchParams.get('sc')).toBe('2');
    });
  });

  describe('buildMyFontsCollectionUrl', () => {
    it('builds the MyFonts collection link for a handle', () => {
      expect(buildMyFontsCollectionUrl('neue-helvetica-font-linotype')).toBe(
        'https://www.myfonts.com/collections/neue-helvetica-font-linotype',
      );
    });
  });
});
