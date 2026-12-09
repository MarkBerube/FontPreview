import { useState } from 'react';
import type { CanvasTheme, MyFontFamily, RenderSettings } from '../../types/font';
import { getContrastRatio, getWcagGrade } from '../../utils/contrast';
import { buildMyFontsCollectionUrl, buildMyFontsSampleUrl } from '../../utils/myfontsApi';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  ExternalArrowIcon,
  PinIcon,
} from '../Icons/Icons';
import './FontSample.css';

export interface FontSampleProps {
  font: MyFontFamily;
  text: string;
  color: string;
  canvasTheme: CanvasTheme;
  settings: RenderSettings;
  apiUrl?: string;
  isPinned?: boolean;
  canPinMore?: boolean;
  onTogglePin?: () => void;
  onPrevFont?: () => void;
  onNextFont?: () => void;
}

export function FontSample({
  font,
  text,
  color,
  canvasTheme,
  settings,
  apiUrl,
  isPinned = false,
  canPinMore = true,
  onTogglePin,
  onPrevFont,
  onNextFont,
}: FontSampleProps) {
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const baseUrl = buildMyFontsSampleUrl({
    apiUrl,
    id: font.id,
    text,
    fontSize: settings.fontSize,
    width: settings.width,
    foreground: color,
    background: canvasTheme.background,
    renderMode: settings.renderMode,
    scale: settings.scale,
  });

  const srcUrl = retryCount > 0 ? `${baseUrl}&retry=${retryCount}` : baseUrl;
  const isError = failedUrl === srcUrl;
  const isLoading = !isError && loadedUrl !== srcUrl;

  const contrastRatio = getContrastRatio(color, canvasTheme.background);
  const wcagGrade = getWcagGrade(contrastRatio);
  const collectionUrl = buildMyFontsCollectionUrl(font.handle);
  const paddedRank = String(font.bestsellerRank).padStart(2, '0');

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(baseUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleRetry = () => {
    setFailedUrl(null);
    setRetryCount((prev) => prev + 1);
  };

  return (
    <section className="specimen" aria-label="Font preview stage">
      <div className="specimen__bar">
        <div className="specimen__identity">
          <span
            className="specimen__rank tabular"
            aria-label={`Best seller rank ${font.bestsellerRank}`}
          >
            #{paddedRank}
          </span>
          <div className="specimen__heading-group">
            <h2 className="specimen__title">{font.name}</h2>
            <p className="specimen__meta">
              {font.foundry}
              <span className="specimen__sep" aria-hidden="true">
                /
              </span>
              <span className="tabular">
                {font.styleCount} {font.styleCount === 1 ? 'style' : 'styles'}
              </span>
            </p>
          </div>
        </div>

        <div className="specimen__actions">
          {onPrevFont && onNextFont && (
            <div className="specimen__stepper" role="group" aria-label="Cycle typefaces">
              <button
                type="button"
                className="specimen__icon-btn"
                aria-label="Previous typeface"
                title="Previous typeface ([)"
                onClick={onPrevFont}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className="specimen__icon-btn"
                aria-label="Next typeface"
                title="Next typeface (])"
                onClick={onNextFont}
              >
                <ChevronRightIcon />
              </button>
            </div>
          )}

          <span
            className={`specimen__contrast tabular specimen__contrast--${wcagGrade
              .toLowerCase()
              .replace(/\s+/g, '-')}`}
            title={`WCAG 2.1 contrast ratio between ${color} and ${canvasTheme.background}`}
          >
            {contrastRatio}:1 · {wcagGrade}
          </span>

          {onTogglePin && (
            <button
              type="button"
              className={`specimen__btn ${isPinned ? 'specimen__btn--pinned' : ''}`}
              aria-pressed={isPinned}
              disabled={!isPinned && !canPinMore}
              title={
                isPinned
                  ? 'Remove from side-by-side compare'
                  : canPinMore
                    ? 'Pin to side-by-side compare'
                    : 'Compare tray holds up to 4 typefaces'
              }
              onClick={onTogglePin}
            >
              <PinIcon width={14} height={14} />
              <span>{isPinned ? 'Pinned' : 'Pin'}</span>
            </button>
          )}

          <button
            type="button"
            className="specimen__btn"
            onClick={handleCopyUrl}
          >
            {copied ? <CheckIcon width={14} height={14} /> : <CopyIcon width={14} height={14} />}
            <span>{copied ? 'Copied URL!' : 'Copy Image URL'}</span>
          </button>

          <a
            href={collectionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="specimen__link"
          >
            <span>MyFonts</span>
            <ExternalArrowIcon width={13} height={13} />
          </a>
        </div>
      </div>

      <div
        className={`specimen__plate ${isLoading ? 'specimen__plate--loading' : ''}`}
        style={{
          backgroundColor: canvasTheme.background,
          borderColor: canvasTheme.border,
          color: canvasTheme.defaultText,
        }}
      >
        <span className="specimen__crop specimen__crop--tl" aria-hidden="true" />
        <span className="specimen__crop specimen__crop--tr" aria-hidden="true" />
        <span className="specimen__crop specimen__crop--bl" aria-hidden="true" />
        <span className="specimen__crop specimen__crop--br" aria-hidden="true" />

        {isLoading && (
          <div className="specimen__loading-strip" role="status" aria-live="polite">
            <span className="specimen__loading-bar" aria-hidden="true" />
            <span className="sr-only">Rendering preview…</span>
          </div>
        )}

        {isError ? (
          <div className="specimen__error" role="alert">
            <p className="specimen__error-title">MyFonts renderer did not respond.</p>
            <p className="specimen__error-detail">
              Check your connection or request the specimen image again.
            </p>
            <button type="button" className="specimen__retry-btn" onClick={handleRetry}>
              Retry render
            </button>
          </div>
        ) : (
          <img
            key={srcUrl}
            src={srcUrl}
            alt={`${font.name} preview: ${text}`}
            className={`specimen__image ${isLoading ? 'specimen__image--loading' : ''}`}
            onLoad={() => setLoadedUrl(srcUrl)}
            onError={() => setFailedUrl(srcUrl)}
          />
        )}

        <div className="specimen__plate-footer tabular" aria-hidden="true">
          <span>
            {settings.fontSize}px · {settings.width}w · {settings.scale}x
          </span>
          <span>
            {color.toUpperCase()} / {canvasTheme.background.toUpperCase()}
          </span>
        </div>
      </div>
    </section>
  );
}
