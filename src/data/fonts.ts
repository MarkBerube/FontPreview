import type { CanvasTheme, FontCategory, MyFontFamily, RenderSettings } from '../types/font';

export const MYFONTS_BESTSELLERS_URL = 'https://www.myfonts.com/collections/best-seller';

export const FONT_CATEGORIES: ReadonlyArray<{ id: 'all' | FontCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'grotesque', label: 'Grotesque' },
  { id: 'geometric', label: 'Geometric' },
  { id: 'humanist', label: 'Humanist' },
  { id: 'serif', label: 'Serif' },
  { id: 'display', label: 'Display' },
];

export const QUICK_PHRASES: ReadonlyArray<{ label: string; text: string }> = [
  { label: 'Alphabet', text: 'Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj' },
  { label: 'Numerals', text: '0123456789 · $48.90 · 100%' },
  { label: 'Hamburgefonts', text: 'Hamburgefontsiv 1968' },
  { label: 'Diacritics', text: 'Crème Brûlée · Façade · Über' },
];

/**
 * Curated from the MyFonts Best Sellers collection (https://www.myfonts.com/collections/best-seller).
 * Each `id` is the verified MyFonts MD5 font identifier accepted by render.myfonts.net.
 */
export const MYFONTS_BESTSELLERS: readonly MyFontFamily[] = [
  {
    id: 'f61f0f6c1a49b0a5de663832e93592cf',
    name: 'Neue Helvetica',
    foundry: 'Linotype',
    category: 'grotesque',
    bestsellerRank: 1,
    styleCount: 59,
    handle: 'neue-helvetica-font-linotype',
  },
  {
    id: 'f3c6a359493c478244e4d90048b81b3f',
    name: 'Avenir Next',
    foundry: 'Linotype',
    category: 'geometric',
    bestsellerRank: 2,
    styleCount: 40,
    handle: 'avenir-next-pro-font-linotype',
  },
  {
    id: 'c2cc9a1fdbc428850d563927c4495cb6',
    name: 'Gotham',
    foundry: 'Hoefler & Co.',
    category: 'geometric',
    bestsellerRank: 3,
    styleCount: 2,
    handle: 'gotham-font-hoefler-and-co',
  },
  {
    id: 'b559fc826614de1d87f7ec50d187c1b1',
    name: 'Neue Plak',
    foundry: 'Monotype',
    category: 'display',
    bestsellerRank: 4,
    styleCount: 60,
    handle: 'neue-plak-font-monotype-imaging',
  },
  {
    id: '1e09f38cc59a3ccc24cd2d7d745566ac',
    name: 'Gilroy',
    foundry: 'Radomir Tinkov',
    category: 'geometric',
    bestsellerRank: 5,
    styleCount: 20,
    handle: 'gilroy-font-radomir-tinkov',
  },
  {
    id: '8393074055f2ad99471ddb10ae347d3a',
    name: 'Neue Haas Grotesk Display',
    foundry: 'Linotype',
    category: 'grotesque',
    bestsellerRank: 6,
    styleCount: 16,
    handle: 'neue-haas-grotesk-font-linotype',
  },
  {
    id: '0b386cead8f0f8f1048c475a600183f2',
    name: 'Univers',
    foundry: 'Linotype',
    category: 'grotesque',
    bestsellerRank: 8,
    styleCount: 27,
    handle: 'univers-font-linotype',
  },
  {
    id: '94d1e67a905d31a67124efb226807b2d',
    name: 'Helvetica Now',
    foundry: 'Monotype',
    category: 'grotesque',
    bestsellerRank: 9,
    styleCount: 96,
    handle: 'helvetica-now-font-monotype-imaging',
  },
  {
    id: 'de2b24a2aafb511e523b18ecdb05ddee',
    name: 'DIN Next',
    foundry: 'Monotype',
    category: 'geometric',
    bestsellerRank: 10,
    styleCount: 35,
    handle: 'din-next-font-monotype-imaging',
  },
  {
    id: '8cfe7d51ace5f1a854df33ce0653ca00',
    name: 'Frutiger',
    foundry: 'Linotype',
    category: 'humanist',
    bestsellerRank: 14,
    styleCount: 19,
    handle: 'frutiger-tr-font-linotype',
  },
  {
    id: '80321209974de8dd804a3409a0e75bd2',
    name: 'Hanley Pro',
    foundry: 'District 62 Studio',
    category: 'display',
    bestsellerRank: 15,
    styleCount: 23,
    handle: 'hanley-pro-font-district-62-studio',
  },
  {
    id: '7d12c71bfcb798ad9660e885c2f07cb5',
    name: 'Optima',
    foundry: 'Zapf Alphabets',
    category: 'humanist',
    bestsellerRank: 19,
    styleCount: 12,
    handle: 'optima-font-zapf-alphabets',
  },
  {
    id: 'c26d92774abc2513098884258d7d89bc',
    name: 'Apercu',
    foundry: 'Colophon Foundry',
    category: 'grotesque',
    bestsellerRank: 25,
    styleCount: 16,
    handle: 'apercu-font-colophon-foundry',
  },
  {
    id: '3ad6eae82d1843a51c2d263cbba8ba54',
    name: 'Futura Now',
    foundry: 'Monotype',
    category: 'geometric',
    bestsellerRank: 27,
    styleCount: 102,
    handle: 'futura-now-font-monotype-imaging',
  },
  {
    id: '84c3d373d44cf40fe3ceff6c92f46c5f',
    name: 'Recoleta',
    foundry: 'Latinotype',
    category: 'serif',
    bestsellerRank: 28,
    styleCount: 15,
    handle: 'recoleta-font-latinotype',
  },
  {
    id: '49ed4421e4a596a4664c3b9ad0189191',
    name: 'Albertus Nova',
    foundry: 'Monotype',
    category: 'display',
    bestsellerRank: 36,
    styleCount: 5,
    handle: 'albertus-nova-font-monotype-imaging',
  },
  {
    id: '89c7c6a23d95f04c8edea4eb79d3dcbc',
    name: 'Minion',
    foundry: 'Adobe',
    category: 'serif',
    bestsellerRank: 37,
    styleCount: 65,
    handle: 'minion-font-adobe',
  },
  {
    id: 'd4e2bcc274763f364623822d87143f55',
    name: 'TT Norms Pro',
    foundry: 'TypeType',
    category: 'geometric',
    bestsellerRank: 39,
    styleCount: 104,
    handle: 'tt-norms-font-typetype',
  },
];

export const COLOR_SWATCHES: ReadonlyArray<{ hex: string; name: string }> = [
  { hex: '#0f172a', name: 'Slate Ink' },
  { hex: '#f8fafc', name: 'Snow White' },
  { hex: '#e11d48', name: 'Crimson' },
  { hex: '#ea580c', name: 'Tangerine' },
  { hex: '#ca8a04', name: 'Amber Gold' },
  { hex: '#16a34a', name: 'Emerald' },
  { hex: '#0d9488', name: 'Teal' },
  { hex: '#2563eb', name: 'Royal Blue' },
  { hex: '#7c3aed', name: 'Violet' },
  { hex: '#db2777', name: 'Magenta' },
];

export const CANVAS_THEMES: readonly CanvasTheme[] = [
  {
    id: 'light',
    label: 'Light',
    background: '#ffffff',
    defaultText: '#0f172a',
    border: '#e2e8f0',
  },
  {
    id: 'paper',
    label: 'Paper',
    background: '#faf6ee',
    defaultText: '#292524',
    border: '#e7e0d2',
  },
  {
    id: 'dark',
    label: 'Dark',
    background: '#18181b',
    defaultText: '#f8fafc',
    border: '#27272a',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    background: '#0f172a',
    defaultText: '#e2e8f0',
    border: '#1e293b',
  },
];

export const DEFAULT_RENDER_SETTINGS: RenderSettings = {
  fontSize: 56,
  width: 780,
  scale: 2,
  renderMode: 'pc',
};
