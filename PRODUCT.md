# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Casual font explorers, makers, and curious typophiles playing with custom phrases, pangrams, colors, and typefaces for creative inspiration. They visit in a browser to experiment effortlessly—typing a title, lyric, or brand idea, flipping through iconic commercial typefaces, trying bold ink/surface combinations, and comparing favorites side by side without installing fonts or navigating a dense e-commerce storefront.

## Product Purpose

FontPreview turns MyFonts' live font rendering API into an immediate, playful, zero-friction specimen bench. Success means a visitor can type a phrase or shuffle a pangram, flip through MyFonts Best Sellers, test ink and surface contrast, compare shortlisted typefaces side by side, and copy a sample image URL or jump directly to MyFonts in seconds—feeling delighted rather than stuck in a generic form.

## Positioning

Unlike Google Fonts previews (limited to open-source webfonts) or MyFonts' own commerce catalog (heavy checkout, pricing tiers, and promotional clutter), FontPreview puts 18 verified MyFonts Best Sellers directly onto a single interactive specimen table powered by MyFonts' live `render.myfonts.net/fonts/font_rend.php` renderer—no account, no webfont install, no storefront noise.

## Operating Context

Browser-based single-page web app hosted on GitHub Pages (`https://markberube.github.io/FontPreview/`). Visitors use it on desktop monitors for wide specimen exploration and on phones for quick inspiration. Every font specimen and gallery thumbnail is rendered dynamically as a PNG via `https://render.myfonts.net/fonts/font_rend.php` with HiDPI (`1x` / `2x`) scaling.

## Capabilities and Constraints

- **Must use the MyFonts Render API (`render.myfonts.net/fonts/font_rend.php`)**—do not use Google Fonts for specimen rendering.
- **Catalog**: 18 verified MyFonts Best Sellers from `https://www.myfonts.com/collections/best-seller`, each with rank, foundry, style count, category (`grotesque`, `geometric`, `humanist`, `serif`, `display`), MyFonts collection link, and verified MD5 render ID.
- **Core features to preserve**:
  - Live rendered font preview stage with loading indicator, error/retry recovery, WCAG 2.1 contrast ratio & grade, Copy Image URL button, and direct MyFonts link.
  - Custom preview text input (debounced) with clear button + non-repeating Shuffle Pangram + Reset.
  - Render controls: Font Size (`20px–112px`), Render Width (`360px–960px`), Layout Mode (`Paragraph`, `Single Line`, `Specimen`), and DPI Scale (`1x` / `2x`).
  - Ink color swatches + custom color picker + 4 canvas surfaces (`Light`, `Paper`, `Dark`, `Midnight`) with automatic readability protection on theme switch.
  - Searchable, category-filterable Best Sellers gallery with live rendered thumbnails.
- **Welcome light enhancements**: Side-by-side comparison tray/view for comparing shortlisted fonts on the same phrase, and unobtrusive keyboard shortcuts (e.g., shuffle pangram, step previous/next font, focus search).
- **Technical constraints**: React 19, TypeScript, Vite, Vitest + React Testing Library, zero npm audit vulnerabilities, deploys cleanly to GitHub Pages under `/FontPreview/`.

## Brand Commitments

- Name: **FontPreview**
- Explicit anti-reference: Must NOT look like a generic AI-generated Tailwind/SaaS app (no rounded blue gradient icon badges, no uniform white SaaS cards on cool slate gray, no generic blue pill buttons).

## Evidence on Hand

- `src/data/fonts.ts`: 18 verified MyFonts Best Sellers with live MD5 hashes, foundry names, style counts, bestseller ranks, and collection handles.
- `src/utils/myfontsApi.ts`: Verified `render.myfonts.net/fonts/font_rend.php` URL builder.
- `src/utils/pangrams.ts` & `src/utils/contrast.ts`: Verified pangram catalog and WCAG 2.1 contrast utilities.

## Product Principles

1. **The typeface is the hero**: The rendered specimen owns the viewport immediately; chrome serves the letters, never competes with them.
2. **Playful speed over storefront weight**: Changing phrase, ink, surface, or typeface should feel as immediate as flipping physical type specimen sheets.
3. **Honest craft in every state**: Loading, error, empty search, narrow mobile screens, and low-contrast combinations are designed with the same care as the happy path.
4. **Zero-friction discovery**: Search, classification filters, keyboard navigation, and side-by-side comparison make exploring 18 families effortless without visual clutter.

## Accessibility & Inclusion

- Semantic HTML controls (`<button>`, `<label>`, `<input>`, landmarks), visible keyboard focus states, `aria-pressed` toggles, live status/alert regions, and real-time WCAG 2.1 contrast feedback (`AAA`, `AA`, `AA Large`, `Fail`).
