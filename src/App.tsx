import { useState } from 'react';
import { ColorSelector } from './components/ColorSelector/ColorSelector';
import { FontSample } from './components/FontSample/FontSample';
import { FontSelector } from './components/FontSelector/FontSelector';
import { RenderControls } from './components/RenderControls/RenderControls';
import {
  CANVAS_THEMES,
  COLOR_SWATCHES,
  DEFAULT_RENDER_SETTINGS,
  MYFONTS_BESTSELLERS,
  MYFONTS_BESTSELLERS_URL,
} from './data/fonts';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import type { CanvasThemeId, MyFontFamily, RenderSettings } from './types/font';
import { getContrastRatio } from './utils/contrast';
import { getRandomPangram } from './utils/pangrams';
import './App.css';

export interface AppProps {
  fonts?: readonly MyFontFamily[];
  initialPangram?: string;
  debounceMs?: number;
  apiUrl?: string;
}

export function App({
  fonts = MYFONTS_BESTSELLERS,
  initialPangram,
  debounceMs = 200,
  apiUrl,
}: AppProps) {
  const defaultFont = fonts[0];
  const defaultTheme = CANVAS_THEMES[0];

  const [selectedFontId, setSelectedFontId] = useState<string>(defaultFont.id);
  const [customText, setCustomText] = useState<string>('');
  const [pangram, setPangram] = useState<string>(() => initialPangram ?? getRandomPangram());
  const [color, setColor] = useState<string>(defaultTheme.defaultText);
  const [themeId, setThemeId] = useState<CanvasThemeId>(defaultTheme.id);
  const [settings, setSettings] = useState<RenderSettings>(DEFAULT_RENDER_SETTINGS);

  const selectedFont = fonts.find((font) => font.id === selectedFontId) ?? defaultFont;
  const activeTheme = CANVAS_THEMES.find((theme) => theme.id === themeId) ?? defaultTheme;

  const trimmedCustomText = customText.trim();
  const activeText = trimmedCustomText.length > 0 ? trimmedCustomText : pangram;

  const debouncedText = useDebouncedValue(activeText, debounceMs);
  const debouncedFontSize = useDebouncedValue(settings.fontSize, debounceMs);
  const debouncedWidth = useDebouncedValue(settings.width, debounceMs);

  const effectiveSettings: RenderSettings = {
    ...settings,
    fontSize: debouncedFontSize,
    width: debouncedWidth,
  };

  const handleShufflePangram = () => {
    setCustomText('');
    setPangram((current) => getRandomPangram(current));
  };

  const handleThemeChange = (nextThemeId: CanvasThemeId) => {
    const nextTheme = CANVAS_THEMES.find((theme) => theme.id === nextThemeId);
    if (!nextTheme) {
      return;
    }

    setThemeId(nextThemeId);
    if (getContrastRatio(color, nextTheme.background) < 3) {
      setColor(nextTheme.defaultText);
    }
  };

  const handleSettingsChange = (partial: Partial<RenderSettings>) => {
    setSettings((current) => ({ ...current, ...partial }));
  };

  const handleReset = () => {
    setSelectedFontId(defaultFont.id);
    setCustomText('');
    setPangram((current) => getRandomPangram(current));
    setColor(defaultTheme.defaultText);
    setThemeId(defaultTheme.id);
    setSettings(DEFAULT_RENDER_SETTINGS);
  };

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <div className="app__logo" aria-hidden="true">
            Aa
          </div>
          <div>
            <h1 className="app__title">FontPreview</h1>
            <p className="app__subtitle">
              Interactive specimen playground powered by the MyFonts Render API
            </p>
          </div>
        </div>

        <a
          href={MYFONTS_BESTSELLERS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="app__bestsellers-link"
        >
          MyFonts Best Sellers ↗
        </a>
      </header>

      <main className="app__main">
        <FontSample
          font={selectedFont}
          text={debouncedText}
          color={color}
          canvasTheme={activeTheme}
          settings={effectiveSettings}
          apiUrl={apiUrl}
        />

        <section className="app__controls-card" aria-label="Preview customization controls">
          <RenderControls
            customText={customText}
            onCustomTextChange={setCustomText}
            onShufflePangram={handleShufflePangram}
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onReset={handleReset}
          />

          <hr className="app__divider" />

          <ColorSelector
            swatches={COLOR_SWATCHES}
            selectedColor={color}
            onColorChange={setColor}
            themes={CANVAS_THEMES}
            selectedThemeId={activeTheme.id}
            onThemeChange={handleThemeChange}
          />
        </section>

        <FontSelector
          fonts={fonts}
          selectedFontId={selectedFont.id}
          onSelectFont={setSelectedFontId}
          apiUrl={apiUrl}
        />
      </main>

      <footer className="app__footer">
        <p>
          Font previews rendered live via{' '}
          <a href={MYFONTS_BESTSELLERS_URL} target="_blank" rel="noopener noreferrer">
            MyFonts
          </a>
          . Built with React, TypeScript &amp; Vite.
        </p>
      </footer>
    </div>
  );
}

export default App;
