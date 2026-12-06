# Prompt: complete the arah.one site

Paste everything below the line into Claude (Claude Code works best, with the repo open). Attach or add to the repo: `THEME.md` and `arah-home.html`.

---

You are finishing **arah.one**, the marketing site for a business growth studio in Malaysia. "Arah" means "direction" in Malay; the tagline is **Aligned for Growth**. The goal of the site is to get visitors to book a free discovery call or send the contact form.

## What you have

- **The repo** (a Bolt export): Vite + React + TypeScript + Tailwind, path-based routing in `src/lib/router.tsx`, all copy in `src/lib/content.ts`, Supabase forms in `src/lib/data.ts`, per-route prerendering, sitemap and 404 in `scripts/prerender.mjs`, project rules in `.bolt/memory.md`. Read all of these first.
- **`THEME.md`**: the approved theme v2 (deep blue, wordmark, bearings, organic layer, motion rules). It replaces the green theme currently in `src/index.css`.
- **`arah-home.html`**: the approved home page as one working HTML file (plain CSS variables and vanilla JS). Open it in a browser to see exactly how it should look and behave, then port its layout, copy, styles and behaviour into React components. `?palette=red` shows the red option.

## Ground rules

1. Keep the stack. No new UI or animation packages: Tailwind, lucide-react and framer-motion are enough. Inline SVG for the compass, contours and wordmark.
2. `src/lib/content.ts` stays the single source of copy. Add to it; never hard-code copy in components.
3. Do not break the Supabase forms, the honeypot, the insert-only access rules, or the prerender build. Never hard-code keys; `.env` stays out of git.
4. No invented statistics, results, testimonials, client quotes, awards or prices. Keep `SHOW_WORK` and `SHOW_INSIGHTS` false. Leave existing placeholders (WhatsApp number, legal text, pricing answer) clearly marked.
5. British spelling as already used (optimise, colour).
6. Accessibility is part of done: WCAG AA contrast in both themes, full keyboard use, visible focus, real buttons and links, `prefers-reduced-motion` respected everywhere.
7. Work in the phases below. After each phase run `npm run typecheck`, `npm run lint` and `npm run build`, and fix everything before moving on.

## Phase 1: theme v2

- Replace the colour variables in `src/index.css` and `tailwind.config.js` with the tokens in THEME.md §1, including the new `accent-text` token. Dark is the default; `.light` on `<html>` switches. Keep the existing no-flash theme script in `index.html` and make sure the toggle persists the choice.
- Load JetBrains Mono and Plus Jakarta Sans 800 italic alongside the existing font.
- Search the codebase for every hard-coded colour and every `accent` used as text on the page ground; switch the latter to `accent-text`.

## Phase 2: brand

- Build `<Wordmark />` exactly as THEME.md §3 and the header in the reference: stepped italic `arah.one` with the compass-needle period. Use it in the header and footer.
- Replace the "A." logo and `public/favicon.svg` with the needle icon; add a 512px PNG touch icon. Update the rule in `.bolt/memory.md` to say the wordmark and needle icon are the brand marks.
- Change the site slogan everywhere (schema in `index.html`, footer, meta) from "Direction for your business." to "Aligned for Growth".

## Phase 3: home page

Rebuild `src/pages/Home.tsx` to match the reference, section by section: header, hero, promises strip, "01 · Services" pillar cards, "02 · Why direction" with the **TARGET** row, "03 · Process" with the curved trail, the call-to-action panel, footer. Keep Bolt's other existing home sections (FAQ, contact) below the process section only if they fit the new design; otherwise move them to their own pages and link to them.

Build these as reusable components, so service pages can use them too:

- **`<Contours>`**: SVG loops from this generator (it is the one in `arah-home.html`; keep the numbers):

```ts
// One closed, gently irregular loop. p = pointer state or null.
function loop(cx, cy, r, p1, p2, p3, p, n = 96) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const rr = r * (1 + 0.09 * Math.sin(3 * t + p1) + 0.05 * Math.sin(5 * t + p2) + 0.025 * Math.sin(7 * t + p3));
    let x = cx + rr * Math.cos(t), y = cy + rr * Math.sin(t);
    if (p && p.s > 0.01) {                       // part around the pointer
      const dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy, dist = Math.sqrt(d2) || 1;
      const g = Math.exp(-d2 / p.sig2) * p.amp * p.s;
      x += (dx / dist) * g; y += (dy / dist) * g;
    }
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'Z';
}
// A set of loops k = from..to-1, drifting with time (seconds) * speed.
function contours(cx, cy, r0, step, from, to, p1, p2, p3, time, p = null, n = 96, speed = 1) {
  const s = time * speed; let d = '';
  for (let k = from; k < to; k++) {
    const breathe = 1 + 0.012 * Math.sin(s * 0.7 + k * 0.9);
    d += loop(cx + k * 3, cy - k * 2, (r0 + k * step) * breathe,
      p1 + k * 0.35 + s * 0.22, p2 - k * 0.28 - s * 0.16, p3 + k * 0.17 + s * 0.1, p, n);
  }
  return d;
}
```

  Pointer state eases toward the cursor each frame (`x += (tx - x) * 0.14`, strength `s += (ts - s) * 0.07`), with `amp 26, sig2 2·72²` in the hero and `amp 36, sig2 2·95²` on the call-to-action panel. Map pointer coordinates into the SVG view box (the panel uses `preserveAspectRatio="xMidYMid slice"`, so account for the crop).
- **`<CompassMap>`**: the hero visual. 520×480 view box, dial centre (230, 240), ring r=200 with 24 ticks, the three bearing arrows and labels, contours behind. Arrows never move. On pointer enter or keyboard focus of an arrow, a blurred copy of its shaft (`pathLength="100"`, `stroke-dasharray="100 100"`) transitions `stroke-dashoffset` 100 → 0 over 0.65s from the centre outward, then the blurred arrowhead fades in after 0.45s; its label turns `accent-text`. Make each arrow focusable and give it an accessible name ("Build: website, app and software development").
- **One animation loop** (requestAnimationFrame capped at 30fps) shared by all contour instances, paused by IntersectionObserver when off screen and on `visibilitychange`. With reduced motion, render the still state and skip all of it.

## Phase 4: the rest of the site

Apply the theme and components to every page so the whole site feels like the home page:

- **Services overview** and the **8 service pages**: hero with the pillar's dial and bearing label plus a small contour patch; focus-area cards that link to their sub-pages; fix "What you get" so it shows one deliverable from each sub-service (it currently shows only the first sub-service's).
- **Sub-service pages**: every sub-service becomes a page at `/services/[service]/[sub]`. Extend the `SubService` type with `hero`, `intro`, `forWho` (3), `steps` (4), `faqs` (3–4), `related` (2–3 slugs), `seoTitle` (under 60 characters) and `seoDescription` (under 155), and write that content for all of them in `content.ts`. "Workflow Automation" and "Dashboards" appear under two services: keep one canonical page for each and cross-link the other through `related`. Page order: breadcrumb, hero, promises, six numbered deliverables, who it suits, four-step trail, engagement options, FAQ, related sub-pages, call-to-action panel.
- **Header Services menu**: three columns by pillar (dial and bearing label on top), each service linking to its page with its sub-pages listed underneath. Keyboard accessible, closes on Escape and outside click; an accordion inside the mobile menu.
- **Process, About, Contact, Privacy, Terms, 404**: same eyebrows, leaf corners where THEME.md allows, contours used sparingly (one patch per page at most).
- Hero secondary button links to `/process`. No link may point to `/work` or `/insights` while their flags are false.

## Phase 5: SEO and build

- Add every new route to `scripts/prerender.mjs` with its own title, description and canonical, and include it in `sitemap.xml`.
- Schema: Organization (slogan "Aligned for Growth", areaServed Malaysia), Service per service page, Service plus BreadcrumbList per sub-page, FAQPage where FAQs appear.
- An Open Graph image (1200×630) in the new theme: dark ground, contour lines, the wordmark and the tagline.

## Phase 6: check and report

- Typecheck, lint and build pass with no errors.
- Every URL in `dist/sitemap.xml` exists with a unique title and canonical; no broken internal links.
- Check every page at 375, 768 and 1280px wide, in dark and light, with keyboard only, and with reduced motion on.
- Lighthouse 90+ on performance, accessibility, best practices and SEO for the home page and one sub-service page.
- Contact form and newsletter still insert into Supabase.

Finish with a short report: what changed, the list of new URLs, any content decisions you made (including the two overlap pages), and a launch checklist of every remaining placeholder.
