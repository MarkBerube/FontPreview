---
name: FontPreview
description: Swiss Type Index and Proofing Bench for live MyFonts Best Sellers exploration.
colors:
  foundry-vermilion: "#c22d1e"
  foundry-vermilion-deep: "#a32215"
  foundry-vermilion-tint: "#fceceb"
  prussian-ink: "#121622"
  prussian-shell-surface: "#1b2133"
  prussian-shell-border: "#2b3550"
  shell-paper: "#f5f7fa"
  shell-muted: "#b0b8cc"
  stone-ground: "#e7e7e5"
  proofing-white: "#ffffff"
  stone-subtle: "#f4f4f2"
  stone-hover: "#ecece9"
  hairline-rule: "#d1d1cc"
  hairline-rule-strong: "#a8a8a1"
  ink-secondary: "#45464b"
  ink-muted: "#595b61"
  status-pass-bg: "#e3f2ea"
  status-pass-ink: "#135432"
  status-warn-bg: "#fbf0d5"
  status-warn-ink: "#7d4800"
  status-fail-bg: "#fce6e4"
  status-fail-ink: "#961b12"
typography:
  headline:
    fontFamily: "'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "'Helvetica Neue', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  mono:
    fontFamily: "'SFMono-Regular', ui-monospace, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.foundry-vermilion}"
    textColor: "{colors.proofing-white}"
    rounded: "{rounded.none}"
    padding: "0 17px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.foundry-vermilion-deep}"
  button-secondary:
    backgroundColor: "{colors.proofing-white}"
    textColor: "{colors.prussian-ink}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "33px"
  button-ink:
    backgroundColor: "{colors.prussian-ink}"
    textColor: "{colors.shell-paper}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "33px"
  input-phrase:
    backgroundColor: "{colors.proofing-white}"
    textColor: "{colors.prussian-ink}"
    rounded: "{rounded.none}"
    padding: "11px 40px 11px 18px"
    height: "48px"
  topbar-nav:
    backgroundColor: "{colors.prussian-ink}"
    textColor: "{colors.shell-paper}"
    height: "54px"
    padding: "0 20px"
---

# Design System: FontPreview

## Overview

**Creative North Star: "The Swiss Type Index & Proofing Bench"**

FontPreview borrows the visual restraint of a mid-century Swiss type foundry index drawer and proofing bench. Rather than wrapping typography controls in generic rounded SaaS cards on cool slate gray, the interface anchors itself with a deep Prussian ink command bar over a neutral architectural stone ground. Every working surface is a sharp-cornered white proofing sheet joined by crisp 1px hairline rules so the live MyFonts specimen PNGs lead from the first pixel.

Color and geometry stay strictly functional: Foundry Vermilion appears only on active selections, primary actions, comparison pins, and catalog rank markers. Every numerical measurement—rank indices, font size, render width, DPI scale, and WCAG 2.1 contrast ratios—is set in tabular monospace numerals so numbers never jitter while sliders move.

**Key Characteristics:**
- Architectural 1px hairline grids replacing drop-shadowed SaaS cards
- Deep Prussian ink sticky command bar anchoring workspace actions
- Neutral drafting-stone ground separating proofing sheets without warm-cream or blue-slate drift
- Action-only Foundry Vermilion reserved strictly for live interactive states and primary controls
- Corner proofing crop marks and tabular specimen metadata framing live MyFonts PNG renders

## Colors

A disciplined architectural neutral palette anchored by a dark Prussian ink shell and punctuated by one WCAG AA Foundry Vermilion action accent.

### Primary
- **Foundry Vermilion** (`#c22d1e`): Reserved strictly for primary actions (`Shuffle Pangram`), active catalog rank numbers (`#01`–`#39`), active selection rings, comparison pins, and the `"ON STAGE"` indicator. Deepened to `#a32215` on hover and tinted to `#fceceb` for active specimen rows and pinned buttons.

### Neutral
- **Prussian Ink** (`#121622`): Sticky top command bar, primary body ink, active segmented switches, and external MyFonts CTA fill. Paired with `#1b2133` surface controls, `#2b3550` borders, `#f5f7fa` primary shell ink, and `#b0b8cc` muted shell labels.
- **Architectural Stone Ground** (`#e7e7e5`): Neutral page canvas separating the proofing bench and Best Sellers ledger.
- **Proofing White** (`#ffffff`): Specimen plate default surface, workbench cells, and ledger rows.
- **Stone Subtle & Hover** (`#f4f4f2` / `#ecece9`): Section headers, quick-test bar, and row hover surfaces.
- **Hairline Rules** (`#d1d1cc` / `#a8a8a1`): Structural 1px grid dividers and control borders.
- **Secondary & Muted Ink** (`#45464b` / `#595b61`): Foundry names, metadata, and uppercase micro-labels (all ≥ 5.5:1 on white and stone subtle).

### Semantic Status
- **WCAG Pass** (`#135432` on `#e3f2ea`): `AAA` and `AA` contrast readouts.
- **WCAG Large Only** (`#7d4800` on `#fbf0d5`): `AA Large` readouts.
- **WCAG Fail** (`#961b12` on `#fce6e4`): Contrast ratios below `3:1`.

**The Action-Only Accent Rule.** Foundry Vermilion appears only on interactive focus, active selection, or the single primary shuffle action—never as decorative chrome or background fills.

## Typography

**Display Voice:** Live MyFonts rendered specimen PNGs (the typefaces themselves own the display scale).
**UI Sans Font:** `'Helvetica Neue'` with platform neo-grotesque fallbacks (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`).
**Data / Mono Font:** `'SFMono-Regular'` with system monospace fallbacks (`ui-monospace, Menlo, Monaco, Consolas, monospace`).

**Character:** Quiet, Swiss workhorse UI typography paired with tabular monospace figures so interface chrome recedes behind the rendered specimens.

### Hierarchy
- **Headline** (700, `1.2rem`, line-height `1.2`, tracking `-0.025em`): Active specimen family name in the proofing stage header.
- **Wordmark** (800, `1.08rem`, tracking `-0.03em`): `FontPreview` top bar title.
- **Title** (700, `0.95rem`, tracking `-0.015em`): `Best Sellers Index` and `Side-by-Side Proof Sheet` section headings.
- **Body** (400–500, `1rem` base / `0.98rem` phrase input, line-height `1.45`): Custom phrase input, empty-state guidance, and error recovery copy.
- **Label** (700, `0.75rem`, uppercase, tracking `0.05em`): Parameter and control headers (`FONT SIZE`, `RENDER WIDTH`, `LAYOUT MODE`, `INK COLOR`, `PROOFING SURFACE`).
- **Tabular Mono** (600–700, `0.75rem`–`0.8rem`, `font-variant-numeric: tabular-nums`): Rank numbers (`#01`), contrast ratios (`17.85:1 · AAA`), slider readouts (`56px`, `780px`), hex codes, and plate footer measurements.

**The 12px Legibility Floor Rule.** No visible UI label, metadata readout, badge, or footer string drops below `0.75rem` (`12px`).

## Layout

Desktop (`> 1080px`) uses a centered `1420px` max-width two-column architectural split (`minmax(0, 1.9fr) minmax(320px, 1fr)`) with `20px` (`1.25rem`) outer padding and column gap:
- **Left stage column**: Proofing plate (`min-height: 328px`) above a flush unified workbench deck (phrase input + quick tests + 4-column parameter strip + 2-column ink/surface bar) and the toggleable 2-column Side-by-Side Proof Sheet.
- **Right index rail**: Sticky (`top: 70px`) Best Sellers Index with search, 6 classification filters, and a scrollable ledger (`max-height: min(620px, calc(100vh - 230px))`) visible in the first viewport without scrolling.

**Responsive Breakpoints:**
- **`<= 1080px` (Tablet)**: Collapses to a single column; the Best Sellers ledger switches to a `1px` rule-gapped multi-column grid (`repeat(auto-fill, minmax(260px, 1fr))`).
- **`<= 960px`**: Parameter strip refolds to `2×2` with full-width segmented controls; ink and surface bar stacks vertically.
- **`<= 640px` (Mobile)**: Top bar compresses to a single `50px` row (hiding secondary edition subtitle and desktop shortcuts toggle); category tabs wrap cleanly so all 6 filters stay visible; all 10 ink wells plus the custom picker fit on a single row (`24px` swatches).

## Elevation & Depth

**Flat architectural layering.** Surfaces rely on `1px` structural hairline borders (`#d1d1cc` / `#a8a8a1`) and tonal surface steps (`#e7e7e5` ground → `#f4f4f2` chrome → `#ffffff` active proofing sheet) rather than drop shadows.

**The Zero-Shadow Bench Rule.** Containers carry no ambient drop shadows at rest. Separation comes strictly from 1px rules and surface contrast; interactive depth is communicated via crisp border intensification and tonal shifts (`150ms–220ms` exponential ease-out `cubic-bezier(0.19, 1, 0.22, 1)`).

## Shapes

Sharp architectural `0px` corners across plates, workbench cells, buttons, inputs, segmented controls, and ledger rows. Circular geometry (`50%` radius) is reserved exclusively for physical **ink wells** and the custom color swatch so color selection reads unmistakably as paint/ink rather than a rectangular button.

## Components

### Buttons
- **Shape:** Sharp rectangular (`0px` radius).
- **Primary (`Shuffle Pangram`)**: Foundry Vermilion (`#c22d1e`) fill with white text, `48px` height, inline monospace shortcut keycap (`R`), deepening to `#a32215` on hover.
- **Secondary (`Pin`, `Copy Image URL`, `Reset`)**: Proofing white (`#ffffff`) with `1px solid #a8a8a1` border, deepening border to Prussian Ink on hover; pinned state shifts to `#fceceb` fill with `#c22d1e` border and ink.
- **Ink CTA (`MyFonts`)**: Solid Prussian Ink (`#121622`) with `#f5f7fa` text.

### Segmented Switches & Filter Tabs
- **Layout Mode & DPI**: Joined `1px` bordered groups (`#f4f4f2` inactive, `#121622` active fill with `#f5f7fa` text).
- **Classification Filters**: Flat bordered tabs (`All`, `Grotesque`, `Geometric`, `Humanist`, `Serif`, `Display`) inverting to solid Prussian Ink when active.

### Inputs & Sliders
- **Phrase Input**: Full-bleed borderless cell inside the workbench deck (`48px` height) with `2px` inset bottom vermilion bar on focus and inline clear control.
- **Catalog Search**: `1px` bordered white input with leading SVG search icon, trailing `/` keycap hint, and `1px` inset vermilion focus ring.
- **Range Sliders**: `4px` stone track with sharp square `14×14px` Prussian Ink thumb that shifts to Foundry Vermilion on hover.

### Ink Wells & Proofing Surfaces
- **Ink Wells**: `26px` circular color swatches (`24px` on mobile) with a double-ring active registration indicator (`2px` white gap + `2px` vermilion ring). Custom color picker exposes a visible `2px` vermilion focus ring via `:focus-within` / `:has(input:focus-visible)`.
- **Surface Buttons**: 4 architectural surface selectors (`Light`, `Paper`, `Dark`, `Midnight`), each containing a miniature `18×18px` `A` contrast chip rendered in that theme's exact background and ink colors.

### Specimen Proofing Plate (Signature Component)
- Framing container with `11×11px` corner registration crop ticks, top `3px` vermilion loading progress bar (no centered spinner), bottom tabular specimen metadata (`56px · 780w · 2x` and hex pair), and inline error recovery banner.

## Do's and Don'ts

### Do:
- **Do** render every typeface preview and catalog thumbnail exclusively via the live MyFonts Render API (`https://render.myfonts.net/fonts/font_rend.php`).
- **Do** keep tabular numerals (`font-variant-numeric: tabular-nums`) on all ranks, dimensions, contrast ratios, and counts.
- **Do** use drawn 1.6px-stroke SVG icons from `src/components/Icons/Icons.tsx` for every UI affordance.
- **Do** maintain ≥ 4.5:1 WCAG AA contrast and a `12px` (`0.75rem`) minimum font size across all interactive and content-bearing text.

### Don't:
- **Don't** introduce rounded drop-shadowed SaaS cards, blue pill buttons, or gradient icon tiles.
- **Don't** drift the page ground toward warm beige/cream or cool Tailwind blue-slate; keep the neutral `#e7e7e5` stone ramp.
- **Don't** add Google Fonts or substitute local system fonts for MyFonts specimen previews.
- **Don't** hide horizontal filter rows on mobile without visible wrap or scroll affordance.
