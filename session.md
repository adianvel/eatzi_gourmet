# Session Notes

## Project

Eatzi Gourmet is a Next.js landing page for a steakhouse and bistro concept.

Repository:

```text
https://github.com/adianvel/eatzi_gourmet
```

Local path:

```text
C:\eatzi-gourmet
```

## Current State

The homepage hero section has been implemented from the team's Figma direction.

Main files:

```text
src/app/page.tsx       Homepage header and hero
src/app/layout.tsx     Metadata and Google font setup
src/app/globals.css    Tailwind import, theme tokens, global styles
public/images/         Logo and hero image assets
```

Current hero details:

- Header has a full white background.
- Navbar labels are `Services`, `Membership`, `Reservation`, and `Contact`.
- Navbar uses Noto Serif.
- The `Order Now` CTA was removed.
- Hero uses `public/images/hero-section.png`.
- Center hero text is:
  - `Eatzi Gourmet`
  - `Steakhouse & Bistro`
- Three small accent rectangles sit below the hero text.
- Hero height is set to fit the first viewport under the 64px header.

## Fonts

Configured in `src/app/layout.tsx`:

- Cormorant Garamond for display typography
- Manrope for body typography
- Noto Serif for navbar typography

Tailwind font tokens are exposed in `src/app/globals.css`.

## Development

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Validate:

```bash
npm run lint
npm run build
```

## Git

Branch:

```text
main
```

Remote:

```text
origin https://github.com/adianvel/eatzi_gourmet.git
```

Important ignored files/folders:

```text
node_modules/
.next/
.verification/
next-env.d.ts
.env*
```

## Notes For Future Sessions

- Do not use Playwright/browser verification unless explicitly requested; the user prefers to verify visually.
- Keep edits focused and match the Figma direction.
- The next likely task is continuing sections below the hero.
- If Figma access is needed, use the provided Figma link from the conversation or ask for a screenshot/export if connector access is unavailable.
