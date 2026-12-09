import type { RenderMode, RenderSettings } from '../../types/font';
import './RenderControls.css';

export interface RenderControlsProps {
  customText: string;
  onCustomTextChange: (value: string) => void;
  onShufflePangram: () => void;
  settings: RenderSettings;
  onSettingsChange: (next: Partial<RenderSettings>) => void;
  onReset: () => void;
}

const RENDER_MODES: ReadonlyArray<{ id: RenderMode; label: string }> = [
  { id: 'pc', label: 'Paragraph' },
  { id: 's', label: 'Single Line' },
  { id: 'p', label: 'Specimen' },
];

export function RenderControls({
  customText,
  onCustomTextChange,
  onShufflePangram,
  settings,
  onSettingsChange,
  onReset,
}: RenderControlsProps) {
  return (
    <div className="render-controls">
      <div className="render-controls__text-row">
        <div className="render-controls__input-wrap">
          <label htmlFor="custom-preview-text" className="sr-only">
            Custom preview text
          </label>
          <input
            id="custom-preview-text"
            name="customText"
            type="text"
            className="render-controls__input"
            value={customText}
            maxLength={120}
            placeholder="Type custom text to preview (or leave blank for pangrams)…"
            onChange={(event) => onCustomTextChange(event.target.value)}
          />
          {customText.length > 0 && (
            <button
              type="button"
              className="render-controls__clear-btn"
              aria-label="Clear custom text"
              onClick={() => onCustomTextChange('')}
            >
              ×
            </button>
          )}
        </div>

        <button
          type="button"
          className="render-controls__btn render-controls__btn--primary"
          onClick={onShufflePangram}
        >
          Shuffle Pangram
        </button>

        <button
          type="button"
          className="render-controls__btn"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      <div className="render-controls__grid">
        <div className="render-controls__slider">
          <div className="render-controls__slider-header">
            <label htmlFor="font-size-range">Font Size</label>
            <span className="render-controls__value">{settings.fontSize}px</span>
          </div>
          <input
            id="font-size-range"
            type="range"
            min={20}
            max={112}
            step={2}
            value={settings.fontSize}
            onChange={(event) => onSettingsChange({ fontSize: Number(event.target.value) })}
          />
        </div>

        <div className="render-controls__slider">
          <div className="render-controls__slider-header">
            <label htmlFor="canvas-width-range">Render Width</label>
            <span className="render-controls__value">{settings.width}px</span>
          </div>
          <input
            id="canvas-width-range"
            type="range"
            min={360}
            max={960}
            step={20}
            value={settings.width}
            onChange={(event) => onSettingsChange({ width: Number(event.target.value) })}
          />
        </div>

        <div className="render-controls__segmented-group">
          <span className="render-controls__group-label">Layout</span>
          <div className="render-controls__segmented" role="group" aria-label="Render layout mode">
            {RENDER_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`segmented-btn ${
                  settings.renderMode === mode.id ? 'segmented-btn--active' : ''
                }`}
                aria-pressed={settings.renderMode === mode.id}
                onClick={() => onSettingsChange({ renderMode: mode.id })}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="render-controls__segmented-group">
          <span className="render-controls__group-label">DPI Scale</span>
          <div className="render-controls__segmented" role="group" aria-label="Render resolution scale">
            {([1, 2] as const).map((scale) => (
              <button
                key={scale}
                type="button"
                className={`segmented-btn ${
                  settings.scale === scale ? 'segmented-btn--active' : ''
                }`}
                aria-pressed={settings.scale === scale}
                onClick={() => onSettingsChange({ scale })}
              >
                {scale}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
