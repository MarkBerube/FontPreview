import { QUICK_PHRASES } from '../../data/fonts';
import type { RenderMode, RenderSettings } from '../../types/font';
import { CloseIcon, ResetIcon, ShuffleIcon } from '../Icons/Icons';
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
    <div className="deck">
      <div className="deck__phrase-row">
        <div className="deck__input-wrap">
          <label htmlFor="custom-preview-text" className="sr-only">
            Custom preview text
          </label>
          <input
            id="custom-preview-text"
            name="customText"
            type="text"
            className="deck__input"
            value={customText}
            maxLength={120}
            placeholder="Type custom text or shuffle a pangram…"
            onChange={(event) => onCustomTextChange(event.target.value)}
          />
          {customText.length > 0 && (
            <button
              type="button"
              className="deck__clear-btn"
              aria-label="Clear custom text"
              onClick={() => onCustomTextChange('')}
            >
              <CloseIcon width={13} height={13} />
            </button>
          )}
        </div>

        <div className="deck__phrase-actions">
          <button
            type="button"
            className="deck__btn deck__btn--primary"
            title="Shuffle to a new pangram (R)"
            onClick={onShufflePangram}
          >
            <ShuffleIcon width={14} height={14} />
            <span>Shuffle Pangram</span>
            <kbd className="deck__kbd" aria-hidden="true">
              R
            </kbd>
          </button>

          <button
            type="button"
            className="deck__btn"
            title="Reset phrase, color, surface, and size"
            onClick={onReset}
          >
            <ResetIcon width={14} height={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="deck__presets" role="group" aria-label="Quick specimen phrases">
        <span className="deck__presets-label">Quick tests</span>
        {QUICK_PHRASES.map((preset) => {
          const isActive = customText === preset.text;
          return (
            <button
              key={preset.label}
              type="button"
              className={`deck__preset-btn ${isActive ? 'deck__preset-btn--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onCustomTextChange(preset.text)}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="deck__params">
        <div className="deck__cell deck__cell--slider">
          <div className="deck__cell-head">
            <label htmlFor="font-size-range" className="deck__label">
              Font Size
            </label>
            <span className="deck__readout tabular">{settings.fontSize}px</span>
          </div>
          <input
            id="font-size-range"
            type="range"
            className="deck__range"
            min={20}
            max={112}
            step={2}
            value={settings.fontSize}
            onChange={(event) => onSettingsChange({ fontSize: Number(event.target.value) })}
          />
        </div>

        <div className="deck__cell deck__cell--slider">
          <div className="deck__cell-head">
            <label htmlFor="canvas-width-range" className="deck__label">
              Render Width
            </label>
            <span className="deck__readout tabular">{settings.width}px</span>
          </div>
          <input
            id="canvas-width-range"
            type="range"
            className="deck__range"
            min={360}
            max={960}
            step={20}
            value={settings.width}
            onChange={(event) => onSettingsChange({ width: Number(event.target.value) })}
          />
        </div>

        <div className="deck__cell deck__cell--mode">
          <span className="deck__label">Layout Mode</span>
          <div className="deck__segmented" role="group" aria-label="Render layout mode">
            {RENDER_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`deck__seg-btn ${
                  settings.renderMode === mode.id ? 'deck__seg-btn--active' : ''
                }`}
                aria-pressed={settings.renderMode === mode.id}
                onClick={() => onSettingsChange({ renderMode: mode.id })}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="deck__cell deck__cell--scale">
          <span className="deck__label">DPI</span>
          <div className="deck__segmented" role="group" aria-label="Render resolution scale">
            {([1, 2] as const).map((scale) => (
              <button
                key={scale}
                type="button"
                className={`deck__seg-btn tabular ${
                  settings.scale === scale ? 'deck__seg-btn--active' : ''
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
