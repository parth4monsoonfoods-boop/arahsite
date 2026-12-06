# arah.one

Theme v2 website built with Vite, React, TypeScript and Tailwind. All marketing copy lives in `src/lib/content.ts`.

## Open the site

Double-click `preview.cmd` on Windows, then open http://127.0.0.1:4173. The included `dist` directory is the production build. Keep the preview terminal open while using the site.

For development:

```sh
npm ci
npm run dev
```

For production checks:

```sh
npm run typecheck
npm run lint
npm run build
npm run audit:routes
npm run preview
```

The production preview serves each prerendered page at its clean URL, applies canonical redirects and returns an HTTP 404 for unknown paths. Light is the default theme; the toggle persists dark/light preferences. Use `?palette=red` to preview the alternate palette.

## Configuration and deployment

Keep `.env` local. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` before building. Only the public anonymous key belongs in the frontend; never use a service-role key. The current local configuration was retained from the original export.

Deploy the contents of `dist` to a static host that serves directory `index.html` files for clean paths. Apply the two rules in `dist/_redirects`, and serve `dist/404.html` with status 404 for unknown URLs. Do not replace all routes with the homepage. Canonicals currently use `https://arah.one`.

The complete archive excludes `.env`, dependencies and Git metadata. Its `dist` folder contains the built public frontend, including the intended public Supabase configuration. No site has been published by this work.

## Handoff

See `REPORT.md` for validation evidence, all 44 new canonical service URLs, the new `/work` page, overlap decisions and the remaining launch checklist. Lighthouse HTML reports are in `reports`.

Local fonts and their licences are included in `public/fonts`; no Google Fonts request is needed at runtime. `scripts/prepare-fonts.mjs` refreshes the files from the installed font packages. Brand artwork is in `public/favicon.svg`, `public/apple-touch-icon.png` and `public/og-image.png`.
