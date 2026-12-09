# [FontPreview](https://markberube.github.io/FontPreview/)

Interactive typography playground for previewing **MyFonts Best Sellers** using the live MyFonts font rendering API (`render.myfonts.net/fonts/font_rend.php`), built with React 19, TypeScript, and Vite.

## Features

- **Live MyFonts Render API Integration**: Updated from the deprecated `apicdn.myfonts.net/v1/fontsample` endpoint to MyFonts' active `https://render.myfonts.net/fonts/font_rend.php` renderer with HiDPI (`1x` / `2x`) support and proper URL encoding.
- **Curated MyFonts Best Sellers**: 18 top-selling typefaces from the [MyFonts Best Sellers](https://www.myfonts.com/collections/best-seller) collection (including Neue Helvetica, Avenir Next, Gotham, Gilroy, Helvetica Now, DIN Next, Recoleta, Futura Now, Optima, Minion, and more) with live rendered specimen cards, foundry metadata, best-seller ranks, and direct links to MyFonts.
- **Custom Text & Pangram Shuffler**: Type any custom preview text (debounced for smooth rendering) or shuffle classic pangrams.
- **Typography & Layout Controls**: Adjust font size (`20px–112px`), render canvas width (`360px–960px`), layout mode (`Paragraph`, `Single Line`, `Specimen`), and DPI scale (`1x` / `2x`).
- **Color & Surface Contrast Tools**: Choose from curated ink swatches or a custom color picker, switch between 4 canvas themes (`Light`, `Paper`, `Dark`, `Midnight`) with automatic readability protection, and view live **WCAG 2.1 contrast ratio & grade** (`AAA`, `AA`, `AA Large`, `Fail`).
- **Search & Category Filtering**: Filter Best Sellers by typeface name, foundry, or classification (`Grotesque`, `Geometric`, `Humanist`, `Serif`, `Display & Script`).
- **Copy Sample Image URL**: One-click copy of the generated MyFonts render URL.

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [Git](https://git-scm.com/)

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` / `npm start` | Start the Vite development server |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run all Vitest unit and integration tests once |
| `npm run test:watch` | Run Vitest in interactive watch mode |
| `npm run test:coverage` | Run tests with V8 coverage reporting |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run lint:fix` | Automatically fix ESLint issues |
| `npm run deploy` | Build and deploy `dist/` to GitHub Pages (`gh-pages`) |

## Built With

- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [MyFonts Render API](https://www.myfonts.com/collections/best-seller)
