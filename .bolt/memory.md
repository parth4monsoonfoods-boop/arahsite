# Project memory

## Product intent & audience

- Agency/portfolio site for a web/app studio with five real projects: Pupuk Academy (Education), Hillberry Life Sciences (Botanicals), Pikcasa (Home rentals), MYN Deco (Renovation), EPICROOT (Haircare).
- Pages: Home, Work, Services (40+ per-service sub-guide pages), About, plus a Guides/Learn hub; 61 pre-rendered pages.
- Trust through teaching and content depth, not decorative proof.
- User is actively redesigning: homepage rebuilt first as a direction check, site-wide theme redesign to follow if approved.

## Brand personality & voice

- Grounded, educational, results-oriented; "learn" framed as informational, not buy-flavored.
- Preference for calm, typographic compositions over boxed card stacks.

## Visual design & UX direction

- Typography: body/UI/headings now use **Inter** (self-hosted); previous main font retained only for the italic "arah.one" wordmark (Inter has no true italic, and the climbing-letters logo depends on it). Mono labels (section markers, step numbers) unchanged.
- "Compass" theme with leaf-corner cards; guides styled to match.
- Calm, low-chrome aesthetic; avoid heavy eyebrow+headline+CTA stacking outside the hero; prefer light single-line layouts and typographic lists with dividers over boxed cards for secondary sections.
- Current homepage composition (new): hero (label, headline, two CTAs + credibility line naming clients) → client logo row → services as an open three-column directory (Build / Grow / Automate, each service a plain link, no pop-up cards) → "One team from launch to growth" split section with "Half solved" vs "Target" status pills → interactive Plan → Optimise process panel → Learn guide list → testimonials → CTA panel.
- Hero headline + CTAs retained; promises now appear as "Half solved"/"Target" pills inside the why-section rather than a standalone gray strip.
- Client names as a static row directly under the hero; avoid two adjacent gray bands.
- Learn section: single clean heading (no doubled label), informational bullet link list, one "Browse all guides" link.
- Section headings must be real headings matching "How we can serve you" style; eyebrows may exist but a heading must follow.
- Testimonials ("What clients say") appear once per site, just before the CTA.
- Project showcases live only on the Work page; "Learn" linked in header, mobile menu, footer.

## Decisions, constraints & rationale

- Real credibility = surfacing existing content depth (guides, process, FAQs), not placeholder proof.
- Stats band removed everywhere including About — user considered it removable filler.
- Static client row over marquee: with only five clients, static reads as more credible (marquee viable at ~8–10+).
- Centralized content file holds proof data; guides reuse existing service-page content.
- Guides page registered in `page-meta` so the prerender script handles it automatically.
- Fonts are self-hosted; no external font services.
- `.bolt/prompt` governs stack conventions (JSX, Tailwind, lucide-react, `@/` alias) — not restated here.
- User may report visual issues without specifics; assistant can't see pixels — inspect rendered structure, fix concrete problems found, then ask the user to pinpoint anything still off.
- Redesign workflow: propose structure in chat, get approval per section, then apply theme-wide changes on top.

## Open questions & assumptions

- Font swap to Inter pending user verdict; alternatives offered if not the right feel: geometric "Satoshi-style" sans or a warmer serif mix for headings.
- Awaiting user verdict on new homepage: which sections to keep vs change; may want different hero, work showcase on homepage, or reordered sections.
- Site-wide theme redesign (colors, spacing) is next step, contingent on homepage approval.
- Insights/blog section exists as three article placeholders, currently off — may be enabled later.
- Testimonial names/quotes remain flagged placeholders pending real client approval.
- Watch: a Services.tsx Guides draft once caused a build conflict with the LEARN route; error was transient (build passes).