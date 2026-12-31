# AGENTS.md

## What this repo is
- Astro 6 static site (single-page landing page) with a React island (`src/components/LandingPage.tsx`) for interactive UI.
- Deploy target: Cloudflare Workers static assets (`wrangler.jsonc` present). Use Wrangler for deploy/dev in this project (not `cf deploy`).
- No automated test suite is configured.

## Structure
- `src/pages/index.astro`: page entry; loads/optimizes images via `astro:assets` and mounts `LandingPage` with `client:load`.
- `src/components/LandingPage.tsx`: all visible page content/sections and client interactions (service tabs, estimator, plan builder, FAQ, package selection). Content is in-file constants.
- `src/layouts/BaseLayout.astro`: HTML shell, SEO/AEO/GEO meta, canonical/OG/Twitter, JSON-LD schema, font loading, global CSS import.
- `src/styles/global.css`: Tailwind v4 import + site CSS variables (`--bg`, `--ink`, `--lime`, `--violet`, etc.) and shared styles.
- `src/assets/`: source images (optimized by Astro build). `public/`: `_headers`, `robots.txt`.
- `astro.config.mjs`: static output, `trailingSlash: 'never'`, `compressHTML: true`, sitemap integration, Tailwind Vite plugin.

## Commands
- Install: `npm install` (may need `npm rebuild esbuild sharp` if install scripts are blocked)
- Dev: `npm run dev`
- Build: `npm run build` (outputs `dist/`)
- Preview: `npm run preview`
- Type/content check: `npm run check`
- Deploy (after build): `npx wrangler deploy`

## Conventions / gotchas
- Keep visible copy, layout, and colors unchanged unless explicitly requested. SEO/AEO/GEO/CTR work should prefer metadata, structure, schema, performance, and accessibility over text rewrites.
- `site` is set to the deployed Workers domain in `astro.config.mjs` and `public/robots.txt` sitemap URL matches it; update both when the real production domain is known.
- URLs are configured slashless (`trailingSlash: 'never'` + Cloudflare `html_handling: "drop-trailing-slash"`). Preserve this when adding routes.
- Images are passed as optimized Astro asset URLs into the React component; keep width/height/loading attributes to avoid CLS/regressions.
- `.clippy/vfs-manifest.json` is artifact-export metadata, not app source.
