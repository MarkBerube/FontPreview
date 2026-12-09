export type FontCategory =
  | 'grotesque'
  | 'geometric'
  | 'humanist'
  | 'serif'
  | 'display';

export interface MyFontFamily {
  /** MyFonts MD5 font style hash used by render.myfonts.net/fonts/font_rend.php */
  id: string;
  name: string;
  foundry: string;
  category: FontCategory;
  bestsellerRank: number;
  styleCount: number;
  handle: string;
}

export type CanvasThemeId = 'light' | 'paper' | 'dark' | 'midnight';

export interface CanvasTheme {
  id: CanvasThemeId;
  label: string;
  background: string;
  defaultText: string;
  border: string;
}

export type RenderMode = 'pc' | 's' | 'p';

export interface RenderSettings {
  fontSize: number;
  width: number;
  scale: 1 | 2;
  renderMode: RenderMode;
}
