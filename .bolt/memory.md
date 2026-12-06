# Project memory

## Product intent & audience

- Agency/portfolio site for a web/app studio with five real projects: Pupuk Academy, Hillberry Life Sciences, Pikcasa, MYN Deco, EPICROOT.
- Pages: Home, Work, Services (with many per-service sub-guide pages), About, plus new **Guides/Learn** hub.
- User's evolving goal: site should feel "real" via **content and value**, not just proof decorations — it should be learning-oriented and surface its hidden depth (40+ detailed guide pages under Services were undiscoverable).
- 61 pre-rendered pages after adding Guides.

## Brand personality & voice

- Grounded, educational, results-oriented; trust through teaching ("Learn before you buy") rather than sales-only copy.

## Visual design & UX direction

- "Compass" theme with leaf-corner cards; new learning layer styled to match.
- Proof elements (stats band, client roll call, testimonials) appear **once per site**, not duplicated across pages — removed from Work after user flagged duplication.
- Guides hub groups guides by service category (Websites & Online Stores, Mobile Apps, Get Found on Google, etc.); homepage has a "Learn before you buy" section between process and CTA featuring four starter guides; guide pages end with related-guide links for continued reading.
- "Learn" linked in header, mobile menu, and footer.

## Decisions, constraints & rationale

- Real credibility = surfacing existing content depth (guides with deliverables, fit, process, FAQs), not adding more placeholder proof.
- Duplicated testimonials/client band removed from Work since Home already shows them.
- Guides page added to `page-meta` so the prerender script (iterates PAGES) pre-renders it automatically.
- Centralized content file holds proof data; guides use existing service-page content.

## Open questions & assumptions

- Insights/blog section exists as three article placeholders, currently switched off — user may want it enabled for original content beyond service pages.
- Testimonial names/quotes/stats remain flagged placeholders pending real client approval (per earlier turns).
- Watch: a Services.tsx Guides-page draft once caused a build conflict with the new LEARN route.