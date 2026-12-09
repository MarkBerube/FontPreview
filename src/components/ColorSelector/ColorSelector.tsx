import type { CanvasTheme, CanvasThemeId } from '../../types/font';
import { PlusIcon } from '../Icons/Icons';
import './ColorSelector.css';

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface ColorSelectorProps {
  swatches: readonly ColorSwatch[];
  selectedColor: string;
  onColorChange: (hex: string) => void;
  themes: readonly CanvasTheme[];
  selectedThemeId: CanvasThemeId;
  onThemeChange: (themeId: CanvasThemeId) => void;
}

export function ColorSelector({
  swatches,
  selectedColor,
  onColorChange,
  themes,
  selectedThemeId,
  onThemeChange,
}: ColorSelectorProps) {
  const normalizedSelected = selectedColor.toLowerCase();

  return (
    <div className="ink-bar">
      <div className="ink-bar__section">
        <div className="ink-bar__head">
          <span className="ink-bar__label">Ink Color</span>
          <span className="ink-bar__hex tabular" data-testid="selected-color-hex">
            {selectedColor.toUpperCase()}
          </span>
        </div>

        <div className="ink-bar__swatches" role="group" aria-label="Ink color presets">
          {swatches.map((swatch) => {
            const isSelected = swatch.hex.toLowerCase() === normalizedSelected;
            return (
              <button
                key={swatch.hex}
                type="button"
                className={`ink-well ${isSelected ? 'ink-well--active' : ''}`}
                style={{ backgroundColor: swatch.hex }}
                aria-label={`${swatch.name} (${swatch.hex})`}
                aria-pressed={isSelected}
                title={`${swatch.name} (${swatch.hex})`}
                onClick={() => onColorChange(swatch.hex)}
              />
            );
          })}

          <label className="ink-custom" title="Pick a custom ink color">
            <span className="sr-only">Custom ink color</span>
            <input
              type="color"
              aria-label="Custom ink color"
              value={selectedColor}
              onChange={(event) => onColorChange(event.target.value)}
            />
            <PlusIcon width={13} height={13} className="ink-custom__icon" />
          </label>
        </div>
      </div>

      <div className="ink-bar__section ink-bar__section--surfaces">
        <span className="ink-bar__label">Proofing Surface</span>
        <div className="surface-grid" role="group" aria-label="Canvas background theme">
          {themes.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            return (
              <button
                key={theme.id}
                type="button"
                className={`surface-btn ${isSelected ? 'surface-btn--active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onThemeChange(theme.id)}
              >
                <span
                  className="surface-btn__swatch"
                  style={{
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                    color: theme.defaultText,
                  }}
                  aria-hidden="true"
                >
                  A
                </span>
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
