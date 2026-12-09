import { useCallback, useEffect, useRef, useState } from 'react';
import { ColorSelector } from './components/ColorSelector/ColorSelector';
import { CompareTray } from './components/CompareTray/CompareTray';
import { FontSample } from './components/FontSample/FontSample';
import { FontSelector } from './components/FontSelector/FontSelector';
import { CompareIcon, ExternalArrowIcon, KeyboardIcon } from './components/Icons/Icons';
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

const MAX_COMPARE_FONTS = 4;

export interface AppProps {
  fonts?: readonly MyFontFamily[];
  initialPangram?: string;
  debounceMs?: number;
  apiUrl?: string;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  return tagName === 'INPUT' || tagName === 'TEXTAREA' || target.isContentEditable;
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
  const [pinnedFontIds, setPinnedFontIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState<boolean>(false);
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const selectedFontIndex = Math.max(
    0,
    fonts.findIndex((font) => font.id === selectedFontId),
  );
  const selectedFont = fonts[selectedFontIndex] ?? defaultFont;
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

  const pinnedFonts = pinnedFontIds
    .map((id) => fonts.find((font) => font.id === id))
    .filter((font): font is MyFontFamily => Boolean(font));

  const handleShufflePangram = useCallback(() => {
    setCustomText('');
    setPangram((current) => getRandomPangram(current));
  }, []);

  const handleStepFont = useCallback(
    (delta: number) => {
      if (fonts.length === 0) {
        return;
      }
      setSelectedFontId((currentId) => {
        const currentIdx = Math.max(
          0,
          fonts.findIndex((f) => f.id === currentId),
        );
        const nextIdx = (currentIdx + delta + fonts.length) % fonts.length;
        return fonts[nextIdx].id;
      });
    },
    [fonts],
  );

  const handleTogglePin = useCallback((fontId: string) => {
    setPinnedFontIds((current) => {
      if (current.includes(fontId)) {
        return current.filter((id) => id !== fontId);
      }
      if (current.length >= MAX_COMPARE_FONTS) {
        return current;
      }
      setShowCompare(true);
      return [...current, fontId];
    });
  }, []);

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

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === 'Escape' && showShortcuts) {
        setShowShortcuts(false);
        return;
      }

      if (isEditableTarget(event.target)) {
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        handleShufflePangram();
      } else if (event.key === '[') {
        event.preventDefault();
        handleStepFont(-1);
      } else if (event.key === ']') {
        event.preventDefault();
        handleStepFont(1);
      } else if (event.key === '/') {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === 'c' || event.key === 'C') {
        event.preventDefault();
        setShowCompare((open) => !open);
      } else if (event.key === '?') {
        event.preventDefault();
        setShowShortcuts((open) => !open);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleShufflePangram, handleStepFont, showShortcuts]);

  const isCurrentPinned = pinnedFontIds.includes(selectedFont.id);

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar__inner">
          <div className="topbar__brand">
            <h1 className="topbar__wordmark">FontPreview</h1>
            <span className="topbar__edition">MyFonts Specimen Bench</span>
          </div>

          <nav className="topbar__nav" aria-label="Workspace actions">
            <button
              type="button"
              className={`topbar__btn ${showCompare ? 'topbar__btn--active' : ''}`}
              aria-pressed={showCompare}
              onClick={() => setShowCompare((open) => !open)}
            >
              <CompareIcon width={14} height={14} />
              <span>Compare</span>
              <span className="topbar__badge tabular">{pinnedFontIds.length}</span>
            </button>

            <button
              type="button"
              className={`topbar__btn topbar__btn--quiet ${
                showShortcuts ? 'topbar__btn--active' : ''
              }`}
              aria-pressed={showShortcuts}
              aria-label="Toggle keyboard shortcuts"
              title="Keyboard shortcuts (?)"
              onClick={() => setShowShortcuts((open) => !open)}
            >
              <KeyboardIcon width={14} height={14} />
              <span className="topbar__btn-label">Shortcuts</span>
            </button>

            <a
              href={MYFONTS_BESTSELLERS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar__link"
            >
              <span>Best Sellers</span>
              <ExternalArrowIcon width={13} height={13} />
            </a>
          </nav>
        </div>

        {showShortcuts && (
          <div className="shortcut-bar" role="region" aria-label="Keyboard shortcuts">
            <div className="shortcut-bar__inner">
              <span className="shortcut-item">
                <kbd>R</kbd> Shuffle pangram
              </span>
              <span className="shortcut-item">
                <kbd>[</kbd> <kbd>]</kbd> Previous / next typeface
              </span>
              <span className="shortcut-item">
                <kbd>/</kbd> Focus catalog search
              </span>
              <span className="shortcut-item">
                <kbd>C</kbd> Toggle compare sheet
              </span>
              <span className="shortcut-item">
                <kbd>Esc</kbd> Hide bar
              </span>
            </div>
          </div>
        )}
      </header>

      <main className="workspace">
        <div className="workspace__stage-col">
          <FontSample
            font={selectedFont}
            text={debouncedText}
            color={color}
            canvasTheme={activeTheme}
            settings={effectiveSettings}
            apiUrl={apiUrl}
            isPinned={isCurrentPinned}
            canPinMore={pinnedFontIds.length < MAX_COMPARE_FONTS}
            onTogglePin={() => handleTogglePin(selectedFont.id)}
            onPrevFont={() => handleStepFont(-1)}
            onNextFont={() => handleStepFont(1)}
          />

          <section className="workbench-deck" aria-label="Preview customization controls">
            <RenderControls
              customText={customText}
              onCustomTextChange={setCustomText}
              onShufflePangram={handleShufflePangram}
              settings={settings}
              onSettingsChange={handleSettingsChange}
              onReset={handleReset}
            />

            <ColorSelector
              swatches={COLOR_SWATCHES}
              selectedColor={color}
              onColorChange={setColor}
              themes={CANVAS_THEMES}
              selectedThemeId={activeTheme.id}
              onThemeChange={handleThemeChange}
            />
          </section>

          {showCompare && (
            <CompareTray
              fonts={pinnedFonts}
              activeFontId={selectedFont.id}
              text={debouncedText}
              color={color}
              canvasTheme={activeTheme}
              settings={effectiveSettings}
              onFocusFont={setSelectedFontId}
              onRemoveFont={handleTogglePin}
              onClearAll={() => setPinnedFontIds([])}
              apiUrl={apiUrl}
            />
          )}
        </div>

        <div className="workspace__index-col">
          <FontSelector
            fonts={fonts}
            selectedFontId={selectedFont.id}
            onSelectFont={setSelectedFontId}
            pinnedFontIds={pinnedFontIds}
            maxPinned={MAX_COMPARE_FONTS}
            onTogglePin={handleTogglePin}
            searchInputRef={searchInputRef}
            apiUrl={apiUrl}
          />
        </div>
      </main>

      <footer className="shell-footer">
        <div className="shell-footer__inner">
          <span>
            Live specimen PNGs rendered via{' '}
            <a href={MYFONTS_BESTSELLERS_URL} target="_blank" rel="noopener noreferrer">
              MyFonts
            </a>
          </span>
          <span className="tabular">{fonts.length} Best Sellers indexed</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
