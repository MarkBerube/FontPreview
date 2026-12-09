import { useMemo, useState } from 'react';
import { FONT_CATEGORIES } from '../../data/fonts';
import type { FontCategory, MyFontFamily } from '../../types/font';
import { buildMyFontsCardUrl } from '../../utils/myfontsApi';
import './FontSelector.css';

export interface FontSelectorProps {
  fonts: readonly MyFontFamily[];
  selectedFontId: string;
  onSelectFont: (fontId: string) => void;
  apiUrl?: string;
}

export function FontSelector({
  fonts,
  selectedFontId,
  onSelectFont,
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
    <section className="font-selector" aria-label="MyFonts Best Sellers catalog">
      <div className="font-selector__toolbar">
        <div className="font-selector__heading">
          <h2>MyFonts Best Sellers</h2>
          <span className="font-selector__count">
            {filteredFonts.length} of {fonts.length} families
          </span>
        </div>

        <div className="font-selector__search">
          <label htmlFor="font-search-input" className="sr-only">
            Filter fonts by name or foundry
          </label>
          <input
            id="font-search-input"
            type="search"
            value={searchQuery}
            placeholder="Search by typeface or foundry…"
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="font-selector__categories" role="group" aria-label="Filter by font category">
        {FONT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              className={`category-pill ${isActive ? 'category-pill--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {filteredFonts.length === 0 ? (
        <div className="font-selector__empty" role="status">
          <p>No best-selling fonts match &ldquo;{searchQuery}&rdquo;.</p>
          <button type="button" className="font-selector__reset-btn" onClick={handleClearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="font-selector__grid">
          {filteredFonts.map((font) => {
            const isSelected = font.id === selectedFontId;
            const previewUrl = buildMyFontsCardUrl(
              font.id,
              font.name,
              '#0f172a',
              '#ffffff',
              apiUrl,
            );

            return (
              <button
                key={font.id}
                type="button"
                className={`font-card ${isSelected ? 'font-card--active' : ''}`}
                aria-pressed={isSelected}
                aria-label={`Select ${font.name} by ${font.foundry}`}
                onClick={() => onSelectFont(font.id)}
              >
                <div className="font-card__top">
                  <span className="font-card__rank">#{font.bestsellerRank}</span>
                  <span className="font-card__category">{font.category}</span>
                </div>

                <div className="font-card__specimen">
                  <img
                    src={previewUrl}
                    alt={font.name}
                    loading="lazy"
                    className="font-card__image"
                  />
                </div>

                <div className="font-card__footer">
                  <span className="font-card__foundry">{font.foundry}</span>
                  <span className="font-card__styles">
                    {font.styleCount} {font.styleCount === 1 ? 'style' : 'styles'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
