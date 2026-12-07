# Project memory

## Product intent & audience

- Agency/portfolio site for a web/app studio with five real projects: Pupuk Academy (Education), Hillberry Life Sciences (Botanicals), Pikcasa (Home rentals), MYN Deco (Renovation), EPICROOT (Haircare).
- Pages: Home, Work, Services (40+ per-service sub-guide pages), About, plus a Guides/Learn hub; 61 pre-rendered pages.
- Trust through teaching and content depth, not decorative proof.

## Brand personality & voice

- Grounded, educational, results-oriented; "learn" framed as informational, not buy-flavored.

## Visual design & UX direction

- "Compass" theme with leaf-corner cards; guides styled to match.
- Calm, low-chrome aesthetic; avoid heavy eyebrow+headline+CTA stacking outside the hero; prefer light single-line layouts over boxed cards for secondary sections.
- Hero: headline + CTAs retained; "Built in Malaysia…" intro sentence removed.
- Promises (Direct team / Full ownership / Weekly previews) rendered as a light single-line strip — number, bold title, explanation inline.
- Homepage order: hero → promises → clients → services → process → learn → testimonials → CTA.
- Clients: static logo row (five wordmark-style logos); sits on the plain page background under a thin divider — avoid two adjacent gray bands (promises strip is the only gray band there).
- Learn section: single clean heading (no doubled label like "Learn" + "Learn before you buy"), informational bullet link list, one "Browse all guides" link.
- Section headings must be real headings matching "How we can serve you" style — tiny 12px eyebrow-only headings for major sections break visual rhythm; eyebrows may exist but a heading must follow.
- Testimonials ("What clients say") appear once per site, just before the CTA.
- Project showcases live only on the Work page; "Learn" linked in header, mobile menu, footer.

## Decisions, constraints & rationale

- Real credibility = surfacing existing content depth (guides, process, FAQs), not placeholder proof.
- Stats band removed everywhere including About — user considered it removable filler; ownership message lives in promises.
- Static client row over marquee: with only five clients, static reads as more credible (marquee viable at ~8–10+).
- Centralized content file holds proof data; guides reuse existing service-page content.
- Guides page registered in `page-meta` so the prerender script handles it automatically.
- `.bolt/prompt` governs stack conventions (JSX, Tailwind, lucide-react, `@/` alias) — not restated here.
- User may report visual issues without specifics; assistant can't see pixels — respond by inspecting rendered structure, fix concrete problems found, then ask the user to pinpoint anything still off.

## Open questions & assumptions

- Insights/blog section exists as three article placeholders, currently off — may be enabled later.
- Testimonial names/quotes remain flagged placeholders pending real client approval.
- User's latest "it does not look good" complaint may not be fully resolved — further visual feedback expected; await specific description of what looks wrong.
- Watch: a Services.tsx Guides draft once caused a build conflict with the LEARN route; error was transient (build passes).