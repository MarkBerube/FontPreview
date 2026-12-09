import type { RenderMode } from '../types/font';

export const MYFONTS_RENDER_API_URL = 'https://render.myfonts.net/fonts/font_rend.php';
export const MYFONTS_COLLECTION_BASE_URL = 'https://www.myfonts.com/collections';

export interface MyFontsRenderOptions {
  apiUrl?: string;
  id: string;
  text: string;
  fontSize?: number;
  width?: number;
  foreground?: string;
  background?: string;
  renderMode?: RenderMode;
  scale?: 1 | 2;
}

export function normalizeHexColor(color: string, fallback = '000000'): string {
  const cleaned = color.trim().replace(/^#/, '');

  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('')
      .toLowerCase();
  }

  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return cleaned.toLowerCase();
  }

  return fallback;
}

export function buildMyFontsSampleUrl(options: MyFontsRenderOptions): string {
  const {
    apiUrl = MYFONTS_RENDER_API_URL,
    id,
    text,
    fontSize = 56,
    width = 780,
    foreground = '#0f172a',
    background = '#ffffff',
    renderMode = 'pc',
    scale = 2,
  } = options;

  const params = new URLSearchParams({
    id,
    rt: text,
    rs: String(Math.round(fontSize)),
    w: String(Math.round(width)),
    fg: normalizeHexColor(foreground, '0f172a'),
    bg: normalizeHexColor(background, 'ffffff'),
    t: renderMode,
    sc: String(scale),
  });

  return `${apiUrl}?${params.toString()}`;
}

export function buildMyFontsCardUrl(
  id: string,
  label: string,
  foreground = '#0f172a',
  background = '#ffffff',
  apiUrl = MYFONTS_RENDER_API_URL,
): string {
  return buildMyFontsSampleUrl({
    apiUrl,
    id,
    text: label,
    fontSize: 30,
    width: 340,
    foreground,
    background,
    renderMode: 'pc',
    scale: 2,
  });
}

export function buildMyFontsCollectionUrl(handle: string): string {
  return `${MYFONTS_COLLECTION_BASE_URL}/${handle}`;
}
