# Project memory

## Product intent & audience

- Agency/portfolio site for a web/app studio with five real projects: Pupuk Academy (Education), Hillberry Life Sciences (Botanicals), Pikcasa (Home rentals), MYN Deco (Renovation), EPICROOT (Haircare).
- Pages: Home, Work, Services (with 40+ per-service sub-guide pages), About, plus a **Guides/Learn** hub.
- Site aims to feel "real" through content and value, not decorative proof — learning-oriented ("Learn before you buy").
- 61 pre-rendered pages.

## Brand personality & voice

- Grounded, educational, results-oriented; trust through teaching rather than sales-only copy.

## Visual design & UX direction

- "Compass" theme with leaf-corner cards; guides styled to match.
- Clients section is now an **auto-scrolling logo marquee** (wordmark-style logos only, no project cards): continuous glide, pauses on hover, respects reduced-motion.
- Homepage order fixed as: hero → promises → stats → client marquee → services → process → learn → **testimonials (near end)** → CTA.
- Project showcases live only on the Work page, not the homepage; "Learn" linked in header, mobile menu, footer.
- Proof elements (stats band, testimonials) appear **once per site**; testimonials sit just before the CTA.

## Decisions, constraints & rationale

- Real credibility = surfacing existing content depth (guides with deliverables, fit, process, FAQs), not adding placeholder proof.
- Client band switched from static grid/cards to marquee per user request; Selected Work removed from homepage in favor of dedicated Work page.
- Guides page registered in `page-meta` so the prerender script (iterates PAGES) handles it automatically.
- Centralized content file holds proof data; guides reuse existing service-page content.

## Open questions & assumptions

- Insights/blog section exists as three article placeholders, currently off — may be enabled for original content later.
- Testimonial names/quotes/stats remain flagged placeholders pending real client approval.
- Watch: a Services.tsx Guides draft once caused a build conflict with the LEARN route; a later dev-server error about Guides was transient and resolved (build passes).