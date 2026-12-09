import { useMemo, useState, type RefObject } from 'react';
import { FONT_CATEGORIES } from '../../data/fonts';
import type { FontCategory, MyFontFamily } from '../../types/font';
import { buildMyFontsCardUrl } from '../../utils/myfontsApi';
import { PinIcon, SearchIcon } from '../Icons/Icons';
import './FontSelector.css';

export interface FontSelectorProps {
  fonts: readonly MyFontFamily[];
  selectedFontId: string;
  onSelectFont: (fontId: string) => void;
  pinnedFontIds?: readonly string[];
  maxPinned?: number;
  onTogglePin?: (fontId: string) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  apiUrl?: string;
}

export function FontSelector({
  fonts,
  selectedFontId,
  onSelectFont,
  pinnedFontIds = [],
  maxPinned = 4,
  onTogglePin,
  searchInputRef,
  apiUrl,
}: FontSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | FontCategory>('all');

  const filteredFonts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return fonts.filter((font) => {
      const matchesCategory = activeCategory === 'all' || font.category === activeCategory;
      const matchesQuery =
        !query ||
        font.name.toLowerCase().includes(query) ||
        font.foundry.toLowerCase().includes(query) ||
        font.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [fonts, searchQuery, activeCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <aside className="catalog" aria-label="MyFonts Best Sellers catalog">
      <div className="catalog__header">
        <div className="catalog__title-row">
          <h2 className="catalog__title">Best Sellers Index</h2>
          <span className="catalog__count tabular">
            {filteredFonts.length} of {fonts.length} families
          </span>
        </div>

        <div className="catalog__search-wrap">
          <SearchIcon width={14} height={14} className="catalog__search-icon" />
          <label htmlFor="font-search-input" className="sr-only">
            Filter fonts by name or foundry
          </label>
          <input
            ref={searchInputRef}
            id="font-search-input"
            type="search"
            className="catalog__search-input"
            value={searchQuery}
            placeholder="Search typeface or foundry…"
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          {searchQuery.length === 0 && (
            <kbd className="catalog__search-kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </div>

        <div className="catalog__tabs" role="group" aria-label="Filter by font category">
          {FONT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`catalog__tab ${isActive ? 'catalog__tab--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredFonts.length === 0 ? (
        <div className="catalog__empty" role="status">
          <p className="catalog__empty-title">No best-selling fonts match &ldquo;{searchQuery}&rdquo;.</p>
          <p className="catalog__empty-hint">
            Try a foundry like Linotype or Monotype, or reset the active classification filter.
          </p>
          <button type="button" className="catalog__reset-btn" onClick={handleClearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="catalog__ledger">
          {filteredFonts.map((font) => {
            const isSelected = font.id === selectedFontId;
            const isPinned = pinnedFontIds.includes(font.id);
            const canPin = isPinned || pinnedFontIds.length < maxPinned;
            const paddedRank = String(font.bestsellerRank).padStart(2, '0');
            const previewUrl = buildMyFontsCardUrl(
              font.id,
              font.name,
              '#121622',
              '#ffffff',
              apiUrl,
            );

            return (
              <div
                key={font.id}
                className={`ledger-row ${isSelected ? 'ledger-row--active' : ''}`}
              >
                <button
                  type="button"
                  className="ledger-row__select"
                  aria-pressed={isSelected}
                  aria-label={`Select ${font.name} by ${font.foundry}`}
                  onClick={() => onSelectFont(font.id)}
                >
                  <div className="ledger-row__meta-top">
                    <span className="ledger-row__rank tabular">#{paddedRank}</span>
                    <span className="ledger-row__foundry">{font.foundry}</span>
                    <span className="ledger-row__category">{font.category}</span>
                  </div>

                  <div className="ledger-row__specimen">
                    <img
                      src={previewUrl}
                      alt={font.name}
                      loading="lazy"
                      className="ledger-row__image"
                    />
                  </div>

                  <div className="ledger-row__meta-bottom tabular">
                    <span>
                      {font.styleCount} {font.styleCount === 1 ? 'style' : 'styles'}
                    </span>
                    {isSelected && <span className="ledger-row__active-tag">On Stage</span>}
                  </div>
                </button>

                {onTogglePin && (
                  <button
                    type="button"
                    className={`ledger-row__pin ${isPinned ? 'ledger-row__pin--active' : ''}`}
                    aria-pressed={isPinned}
                    aria-label={
                      isPinned
                        ? `Unpin ${font.name} from comparison`
                        : `Pin ${font.name} to comparison`
                    }
                    disabled={!canPin}
                    title={
                      isPinned
                        ? 'Remove from compare'
                        : canPin
                          ? 'Pin to compare side by side'
                          : `Maximum ${maxPinned} fonts pinned`
                    }
                    onClick={() => onTogglePin(font.id)}
                  >
                    <PinIcon width={13} height={13} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
