# Project memory

## Product intent & audience

- Agency/portfolio site for a web/app studio with five real projects: Pupuk Academy (Education), Hillberry Life Sciences (Botanicals), Pikcasa (Home rentals), MYN Deco (Renovation), EPICROOT (Haircare).
- Pages: Home, Work, Services (40+ per-service sub-guide pages), About, plus a Guides/Learn hub; 61 pre-rendered pages.
- Trust through teaching and content depth, not decorative proof.

## Brand personality & voice

- Grounded, educational, results-oriented; learning orientation ("learn" framed as informational, not buy-flavored).

## Visual design & UX direction

- "Compass" theme with leaf-corner cards; guides styled to match.
- Overall aesthetic direction: calm, low-chrome; avoid heavy eyebrow+headline+CTA stacking outside the hero; lighter single-line layouts over boxed cards for secondary sections.
- Hero: headline + CTAs retained; removed the "Built in Malaysia…" intro sentence.
- Promises (01/02/03 Direct team / Full ownership / Weekly previews) rendered as a light single-line strip — number, bold title, explanation inline — not card boxes.
- Learn section restyled as informational: small "LEARN" label, clean bullet link list of guides, single "Browse all guides" link; no card boxes or sales copy.
- Homepage order now: hero → promises → clients → services → process → learn → testimonials → CTA.
- Clients: static logo row (five wordmark-style logos) with a "Clients we have worked with" label; no marquee. If client count grows to ~8–10+, marquee can be restored.
- Project showcases live only on the Work page; "Learn" linked in header, mobile menu, footer.
- Proof elements (testimonials) appear once per site, just before the CTA.

## Decisions, constraints & rationale

- Real credibility = surfacing existing content depth (guides, process, FAQs), not placeholder proof.
- Stats band (5 projects, 8 services, <1 day, 100% ownership) removed everywhere including About — user found it removable filler; ownership message lives in promises.
- Marquee replaced with static row: with only five clients, static reads as more credible.
- Centralized content file holds proof data; guides reuse existing service-page content.
- Guides page registered in `page-meta` so the prerender script handles it automatically.
- `.bolt/prompt` governs stack conventions (JSX, Tailwind, lucide-react, `@/` alias) — not restated here.

## Open questions & assumptions

- Insights/blog section exists as three article placeholders, currently off — may be enabled later.
- Testimonial names/quotes remain flagged placeholders pending real client approval.
- Watch: a Services.tsx Guides draft once caused a build conflict with the LEARN route; error was transient (build passes).