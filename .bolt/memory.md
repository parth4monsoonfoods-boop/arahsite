# Project memory

## Product
- Marketing site for **arah.one** (Arah = "direction" in Malay): business growth studio, Malaysia. Goal: book a free discovery call / submit the contact form.
- Services in three pillars (Build, Grow, Automate); see `src/lib/content.ts`, the single source of copy.

## Architecture
- Vite + React + TS + Tailwind. Path-based routing (`src/lib/router.tsx`, History API), no hash routes.
- `npm run build` runs `scripts/prerender.mjs`: per-route HTML with its own title/description/canonical, plus sitemap.xml and 404.html. New routes must be added there.
- Supabase: `leads` and `subscribers` (insert-only RLS, no public select). Form code in `src/lib/data.ts`. Contact form has a honeypot field.
- Dark/light theme via `.light` class; set by inline script in index.html (no flash).

## Content flags (`content.ts`)
- `SHOW_WORK` / `SHOW_INSIGHTS` are false: case studies and articles are placeholders. Turn on only with real content and client permission.
- Placeholders still to replace: WhatsApp number, privacy/terms text, pricing FAQ answer.

## Rules
- The stepped arah.one wordmark and compass needle icon are the brand marks. Follow THEME.md and reference/arah-home.html. Deep blue is default; use accent-text for text on the page ground. Do not add pricing tiers, fake testimonials or a logo wall.
