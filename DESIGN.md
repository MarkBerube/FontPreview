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

<!-- impeccable:design-map -->
Name: FontPreview
Colors: primary: foundry-vermilion #c22d1e; neutral: prussian-ink #121622; neutral: stone-ground #e7e7e5
Fonts: Helvetica Neue (headline, title, body, label); SFMono-Regular (mono)
Spacing: xs 4px, sm 8px, md 16px, lg 20px, xl 32px
Radius: none 0px, xs 2px, sm 4px, full 999px
North Star: "The Swiss Type Index & Proofing Bench"
Rules:
- The Action-Only Accent Rule. Foundry Vermilion appears only on interactive focus, active selection, or the single primary shuffle action—never as decorative chrome or background fills.
- The 12px Legibility Floor Rule. No visible UI label, metadata readout, badge, or footer string drops below `0.75rem` (`12px`).
- The Zero-Shadow Bench Rule. Containers carry no ambient drop shadows at rest.
Don't:
- Don't introduce rounded drop-shadowed SaaS cards, blue pill buttons, or gradient icon tiles.
- Don't drift the page ground toward warm beige/cream or cool Tailwind blue-slate; keep the neutral `#e7e7e5` stone ramp.
- Don't add Google Fonts or substitute local system fonts for MyFonts specimen previews.
- Don't hide horizontal filter rows on mobile without visible wrap or scroll affordance.
Do:
- Do render every typeface preview and catalog thumbnail exclusively via the live MyFonts Render API (`https://render.myfonts.net/fonts/font_rend.php`).
- Do keep tabular numerals (`font-variant-numeric: tabular-nums`) on all ranks, dimensions, contrast ratios, and counts.
- Do use drawn 1.6px-stroke SVG icons from `src/components/Icons/Icons.tsx` for every UI affordance.
- Do maintain ≥ 4.5:1 WCAG AA contrast and a `12px` (`0.75rem`) minimum font size across all interactive and content-bearing text.
Map: src/components/Icons/Icons.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)
