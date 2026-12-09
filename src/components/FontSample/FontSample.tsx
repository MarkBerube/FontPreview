import { useState } from 'react';
import type { CanvasTheme, MyFontFamily, RenderSettings } from '../../types/font';
import { getContrastRatio, getWcagGrade } from '../../utils/contrast';
import { buildMyFontsCollectionUrl, buildMyFontsSampleUrl } from '../../utils/myfontsApi';
import './FontSample.css';

export interface FontSampleProps {
  font: MyFontFamily;
  text: string;
  color: string;
  canvasTheme: CanvasTheme;
  settings: RenderSettings;
  apiUrl?: string;
}

export function FontSample({
  font,
  text,
  color,
  canvasTheme,
  settings,
  apiUrl,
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
    <section className="font-sample" aria-label="Font preview stage">
      <div className="font-sample__header">
        <div className="font-sample__identity">
          <span className="font-sample__rank" aria-label={`Best seller rank ${font.bestsellerRank}`}>
            #{font.bestsellerRank}
          </span>
          <div>
            <h2 className="font-sample__title">{font.name}</h2>
            <p className="font-sample__meta">
              {font.foundry} · {font.styleCount} {font.styleCount === 1 ? 'style' : 'styles'}
            </p>
          </div>
        </div>

        <div className="font-sample__actions">
          <span
            className={`font-sample__contrast font-sample__contrast--${wcagGrade
              .toLowerCase()
              .replace(/\s+/g, '-')}`}
            title={`WCAG contrast ratio between ${color} and ${canvasTheme.background}`}
          >
            {contrastRatio}:1 · {wcagGrade}
          </span>

          <button
            type="button"
            className="font-sample__action-btn"
            onClick={handleCopyUrl}
          >
            {copied ? 'Copied URL!' : 'Copy Image URL'}
          </button>

          <a
            href={collectionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sample__link"
          >
            MyFonts ↗
          </a>
        </div>
      </div>

      <div
        className="font-sample__stage"
        style={{
          backgroundColor: canvasTheme.background,
          borderColor: canvasTheme.border,
          color: canvasTheme.defaultText,
        }}
      >
        {isLoading && (
          <div className="font-sample__loading" role="status" aria-live="polite">
            <span className="font-sample__spinner" aria-hidden="true" />
            <span>Rendering preview…</span>
          </div>
        )}

        {isError ? (
          <div className="font-sample__error" role="alert">
            <p>Unable to load the MyFonts preview image right now.</p>
            <button type="button" className="font-sample__retry-btn" onClick={handleRetry}>
              Retry render
            </button>
          </div>
        ) : (
          <img
            key={srcUrl}
            src={srcUrl}
            alt={`${font.name} preview: ${text}`}
            className={`font-sample__image ${isLoading ? 'font-sample__image--loading' : ''}`}
            onLoad={() => setLoadedUrl(srcUrl)}
            onError={() => setFailedUrl(srcUrl)}
          />
        )}
      </div>
    </section>
  );
}
