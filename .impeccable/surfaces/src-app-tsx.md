---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/index.css","src/App.css"]
---

# Surface Brief — FontPreview Specimen Bench

- **Scope:** Main single-page web application (`src/App.tsx` and child components)
- **Visitor Mode:** Operate (interactive typography exploration bench for casual font explorers)
- **Audience & Job:** Casual font explorers playing with custom phrases, pangrams, colors, surfaces, and 18 MyFonts Best Sellers for creative inspiration, plus side-by-side comparison and keyboard shortcuts.
- **Constraints:** Must preserve all existing functionality and use the live MyFonts Render API (`render.myfonts.net/fonts/font_rend.php`) exclusively (no Google Fonts). Zero generic Tailwind/SaaS look.

## Direction contract

THESIS: A Swiss Type Index & Proofing Bench where the live MyFonts specimen sheet and an immediately visible Best Sellers index share the first viewport, refusing the category-default stacked white SaaS card form with blue pill buttons and gradient icon badges.

OWN-WORLD: Deep Prussian ink top bar (#121622) over cool architectural stone ground (#EFECE6), crisp proofing white plates (#FFFFFF) joined by 1px structural hairlines (#D6D2C9), tabular numeral readouts, and Signal Vermilion (#E03E2D) reserved strictly for active selection, primary action, and comparison pins. Zero drop-shadowed SaaS cards; zero generic rounded blue pills.

STORY: A visitor arrives, sees #1 Neue Helvetica rendered live at commanding scale beside the 18-family Best Sellers ledger, types their own phrase or hits Shuffle (R), experiments with ink swatches and canvas surfaces while checking live WCAG contrast, pins favorites to compare side by side, and copies the image URL or jumps to MyFonts.

FIRST VIEWPORT: 52px deep-ink top bar with typographic wordmark, Compare toggle, shortcut legend trigger, and MyFonts link. Below, a two-column architectural split (desktop 1440x900): left 66% holds the live specimen proofing plate with registration ticks and unified typesetting/ink deck directly beneath; right 34% holds the searchable, filterable 18-family Best Sellers index visible immediately without scrolling.

FORM: Candidate 3 (Swiss Type Index Drawer) raised with committed dark-ink shell rail (from midnight-transit-diagram), edge-to-edge ruled index cells with direct comparison pinning (from doujin-event-catalog), strict tabular rank indices (from saville-catalog-sleeve), fixed-width numeric cells (from split-flap-concourse), and action-only accent discipline (from warm-consumer-app-surface). seed:73395551f6e74d42

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
