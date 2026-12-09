import type { CanvasTheme, MyFontFamily, RenderSettings } from '../../types/font';
import { buildMyFontsSampleUrl } from '../../utils/myfontsApi';
import { CloseIcon } from '../Icons/Icons';
import './CompareTray.css';

export interface CompareTrayProps {
  fonts: readonly MyFontFamily[];
  activeFontId: string;
  text: string;
  color: string;
  canvasTheme: CanvasTheme;
  settings: RenderSettings;
  onFocusFont: (fontId: string) => void;
  onRemoveFont: (fontId: string) => void;
  onClearAll: () => void;
  apiUrl?: string;
}

export function CompareTray({
  fonts,
  activeFontId,
  text,
  color,
  canvasTheme,
  settings,
  onFocusFont,
  onRemoveFont,
  onClearAll,
  apiUrl,
}: CompareTrayProps) {
  return (
    <section className="compare" aria-label="Side-by-side typeface comparison">
      <div className="compare__header">
        <div className="compare__title-group">
          <h2 className="compare__title">Side-by-Side Proof Sheet</h2>
          <span className="compare__count tabular">{fonts.length} / 4 pinned</span>
        </div>

        {fonts.length > 0 && (
          <button type="button" className="compare__clear" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </div>

      {fonts.length === 0 ? (
        <div className="compare__empty" role="status">
          <p>
            Pin up to 4 Best Sellers from the index or stage to compare them on the exact same
            phrase, ink, and surface.
          </p>
        </div>
      ) : (
        <div className="compare__grid">
          {fonts.map((font) => {
            const isFocused = font.id === activeFontId;
            const paddedRank = String(font.bestsellerRank).padStart(2, '0');
            const srcUrl = buildMyFontsSampleUrl({
              apiUrl,
              id: font.id,
              text,
              fontSize: Math.min(settings.fontSize, 52),
              width: Math.min(settings.width, 520),
              foreground: color,
              background: canvasTheme.background,
              renderMode: settings.renderMode,
              scale: settings.scale,
            });

            return (
              <article
                key={font.id}
                className={`compare-cell ${isFocused ? 'compare-cell--active' : ''}`}
              >
                <div className="compare-cell__head">
                  <button
                    type="button"
                    className="compare-cell__focus"
                    onClick={() => onFocusFont(font.id)}
                  >
                    <span className="compare-cell__rank tabular">#{paddedRank}</span>
                    <span className="compare-cell__name">{font.name}</span>
                    <span className="compare-cell__foundry">{font.foundry}</span>
                  </button>

                  <button
                    type="button"
                    className="compare-cell__remove"
                    aria-label={`Remove ${font.name} from comparison`}
                    onClick={() => onRemoveFont(font.id)}
                  >
                    <CloseIcon width={13} height={13} />
                  </button>
                </div>

                <div
                  className="compare-cell__stage"
                  style={{
                    backgroundColor: canvasTheme.background,
                  }}
                >
                  <img
                    src={srcUrl}
                    alt={`${font.name} comparison preview: ${text}`}
                    loading="lazy"
                    className="compare-cell__image"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
