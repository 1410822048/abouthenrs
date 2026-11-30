# abouthenrs

Personal profile site — https://abouthenrs.netlify.app

Astro, static output. No backend, CMS or tracking.

## Edit content

All copy lives in [`src/data/profile.ts`](src/data/profile.ts). Change it there; the layout in `src/pages/index.astro` doesn't need touching.
Photo: `src/assets/jackie.webp`. Share preview image: `public/og.png` (1200×630).

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npx astro check
```

## Motion

- Hero intro (split-text, photo reveal) and pointer effects (magnetic buttons, card tilt): GSAP, in `src/scripts/motion.ts`.
- Scroll reveals, header backdrop, progress bar, timeline line: native CSS scroll-driven animations in `src/styles/global.css`.
  Write these with `animation-*` longhands — the CSS minifier folds `animation-timeline` into the `animation` shorthand, which browsers reject.
- Everything respects `prefers-reduced-motion`.

## Deploy

Netlify builds from this repo using `netlify.toml` (`npm run build` → `dist`).
