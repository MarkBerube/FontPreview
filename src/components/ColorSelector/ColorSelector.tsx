import type { CanvasTheme, CanvasThemeId } from '../../types/font';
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
    <div className="color-selector">
      <div className="color-selector__group">
        <div className="color-selector__label-row">
          <span className="color-selector__label">Ink Color</span>
          <span className="color-selector__hex" data-testid="selected-color-hex">
            {selectedColor.toUpperCase()}
          </span>
        </div>

        <div className="color-selector__swatches" role="group" aria-label="Ink color presets">
          {swatches.map((swatch) => {
            const isSelected = swatch.hex.toLowerCase() === normalizedSelected;
            return (
              <button
                key={swatch.hex}
                type="button"
                className={`color-swatch ${isSelected ? 'color-swatch--active' : ''}`}
                style={{ backgroundColor: swatch.hex }}
                aria-label={`${swatch.name} (${swatch.hex})`}
                aria-pressed={isSelected}
                title={`${swatch.name} (${swatch.hex})`}
                onClick={() => onColorChange(swatch.hex)}
              />
            );
          })}

          <label className="color-picker-btn" title="Pick a custom ink color">
            <span className="sr-only">Custom ink color</span>
            <input
              type="color"
              aria-label="Custom ink color"
              value={selectedColor}
              onChange={(event) => onColorChange(event.target.value)}
            />
            <span aria-hidden="true" className="color-picker-btn__icon">
              +
            </span>
          </label>
        </div>
      </div>

      <div className="color-selector__group">
        <span className="color-selector__label">Canvas Surface</span>
        <div className="theme-selector" role="group" aria-label="Canvas background theme">
          {themes.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            return (
              <button
                key={theme.id}
                type="button"
                className={`theme-chip ${isSelected ? 'theme-chip--active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onThemeChange(theme.id)}
              >
                <span
                  className="theme-chip__dot"
                  style={{
                    backgroundColor: theme.background,
                    borderColor: theme.border,
                  }}
                  aria-hidden="true"
                />
                {theme.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
