# abouthenrs

Personal profile site — https://abouthenrs.pages.dev

Astro, static output. No backend, CMS or tracking.

## Edit content

All copy lives in [`src/data/profile.ts`](src/data/profile.ts). Change it there; the layout in `src/pages/index.astro` doesn't need touching.
Photo: `src/assets/jackie.webp`. Project covers: `src/assets/projects/` (set per project in `profile.ts`; projects without a visual get a hand-built mock of their own UI in `src/components/covers/`). Share preview image: `public/og.png` (1200×630).

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npx astro check
```

## Design

Cool paper (#f2f5fa) and deep ink (#0d1b2e); the blog's sky / periwinkle / blush appear only as the portrait duotone, layer markers, project hover fill and the contact field. One typeface, Bricolage Grotesque (variable weight + width).

## Motion

- One orchestrated moment: the page-load intro (name letters rise and widen from condensed to full width, portrait wipes in). GSAP, in `src/scripts/motion.ts`.
- Scroll-linked, native CSS (`src/styles/global.css`): hero name drifts up, the About chapter opens to full bleed and lights up word by word, project covers unfold. The Work layers are sticky sheets that pile up (desktop, tall enough screens only).
  Write these with `animation-*` longhands — the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject.
- Everything respects `prefers-reduced-motion`.

## Deploy

Cloudflare Pages builds from this repo: build command `npm run build`, output directory `dist`. Node version comes from `.node-version`; cache headers from `public/_headers`.
