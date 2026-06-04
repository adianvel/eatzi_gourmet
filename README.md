# Eatzi Gourmet

Eatzi Gourmet is a Next.js landing page for a steakhouse and bistro concept. The current implementation focuses on the hero section translated from the team's Figma direction.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- `next/font` with Cormorant Garamond, Manrope, and Noto Serif

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
src/app/page.tsx       Homepage hero section
src/app/layout.tsx     App metadata and font setup
src/app/globals.css    Tailwind import, theme tokens, global styles
public/images/         Logo and hero image assets
```

## Assets

The current hero uses:

- `public/images/eatzi-logo.png`
- `public/images/hero-section.png`

Generated and local-only files such as `.next/`, `node_modules/`, `.verification/`, and environment files are excluded through `.gitignore`.
