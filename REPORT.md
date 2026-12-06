# arah.one — theme v2 handoff

Completed 3 December 2026. Local implementation and production build are ready in this workspace; no public deployment was performed.

## What changed

- Rebuilt the home page around the approved blue theme, stepped wordmark, compass bearings, organic contours, TARGET row and curved process trail. Added the red palette option, light default and persistent dark/light themes. Refined the hero and promise copy and removed the public email address.
- Applied shared components across eight services, 44 new canonical sub-service pages, Services, Process, About, Contact, Privacy, Terms and 404. Simplified customer-facing service names and first descriptions while preserving existing URLs. Added the desktop Services menu and mobile accordion.
- Added `/work` with a portfolio layout inspired by the supplied KJ Web Design reference. The page is linked in navigation and is noindex until approved project details are available. Draft case-study names and result placeholders are deliberately excluded from the page.
- Centralised the copy, added tailored sub-service introductions, audiences, deliverables, steps, FAQs and related pages. No results, testimonials or prices were invented. Work and Insights remain disabled.
- Added one shared contour animation scheduler, offscreen/background pausing, reduced-motion handling and correct pointer mapping through cropped SVGs.
- Added local fonts, needle favicon, 512px touch icon and 1200×630 Open Graph image.
- Prerendered complete page content and route-specific metadata/schema. Fixed production preview clean-path routing and hydration. Added a static route audit and real 404 responses.

## Validation

- TypeScript, ESLint, production build and route audit: passed.
- 60 content pages, 44 canonical sub-service pages, 57 sitemap URLs, two canonical redirects and 1,275 internal links validated. Work, Privacy and Terms remain noindex while their content is pending.
- 60 routes including 404 × three widths (375, 768, 1280) × two themes: 360 checks passed for horizontal overflow, heading count, route-specific prerendered content and client readiness. Representative layouts were also inspected visually.
- Keyboard checks passed for the skip link, visible focus, desktop menu, mobile menu/accordion and FAQ disclosures. This is not an exhaustive traversal of every control in all 360 combinations.
- Reduced-motion CSS and contour lifecycle were inspected. The sub-service Lighthouse run used Chrome's reduced-motion flag; a complete reduced-motion visual matrix remains a final manual QA step.
- Final Lighthouse mobile runs: **100/100/100/100 on both the homepage and Website Design page**, in performance/accessibility/best practices/SEO order. Reports are in `reports/lighthouse-home.report.html` and `reports/lighthouse-subservice.report.html`. Both console-error audits passed. Scores describe these local runs, not a guarantee for a different host.
- Contact and newsletter both inserted successfully into the configured Supabase project (HTTP 201). The test email is recorded in `reports/forms.json`. One QA lead and one QA subscriber remain for the owner to remove through the dashboard if desired.
- The original data layer and all four SQL migrations are byte-for-byte unchanged. Existing insert-only access and form honeypots were retained; newsletter also has a honeypot. `.env` remains excluded from Git and the source archive.

## Content decisions

The homepage FAQ and newsletter moved to Contact to preserve the reference layout. Discovery-call CTAs lead to Contact, with the secondary hero CTA leading to Process. The WhatsApp placeholder is visibly labelled and is not an active link.

Workflow Automation is canonical at `/services/ai-business-automation/workflow-automation`; `/services/custom-software-development/workflow-automation` redirects there. Dashboards is canonical at `/services/custom-software-development/dashboards`; `/services/ai-business-automation/business-systems` redirects there. Both pillars link to these canonical pages, and related links connect the overlapping topics.

## Launch checklist

- Replace the placeholder WhatsApp number and enable its link only after confirming the destination.
- Replace all Privacy and Terms placeholder sections and dates with approved business-specific text; then remove their noindex status and include them in the sitemap.
- Confirm the pricing FAQ wording, currently explicitly marked as a placeholder. Engagements use “on request”; no new price claims were added.
- Add approved project names, descriptions, images, links and outcomes to Work. Then remove its noindex status and include it in the sitemap. Insights remains disabled until its draft articles have approved content.
- Confirm the `hello@arah.one` inbox, discovery-call handling and stated one-business-day response time. Confirm the monthly newsletter process, including unsubscribe handling; this site currently records sign-ups only.
- Complete an exhaustive keyboard and reduced-motion walkthrough on the intended production host. Recheck forms, redirects, 404 status, canonicals, OG image and sitemap after deployment.

## New canonical URLs

- https://arah.one/services/website-development/design
- https://arah.one/services/website-development/development
- https://arah.one/services/website-development/ecommerce
- https://arah.one/services/website-development/cms
- https://arah.one/services/website-development/migration
- https://arah.one/services/website-development/maintenance
- https://arah.one/services/mobile-app-development/discovery
- https://arah.one/services/mobile-app-development/ux-design
- https://arah.one/services/mobile-app-development/cross-platform
- https://arah.one/services/mobile-app-development/mvp
- https://arah.one/services/mobile-app-development/api-integration
- https://arah.one/services/mobile-app-development/app-care
- https://arah.one/services/custom-software-development/requirements
- https://arah.one/services/custom-software-development/dashboards
- https://arah.one/services/custom-software-development/portals
- https://arah.one/services/custom-software-development/integrations
- https://arah.one/services/custom-software-development/software-care
- https://arah.one/services/seo/technical-seo
- https://arah.one/services/seo/on-page-seo
- https://arah.one/services/seo/local-seo
- https://arah.one/services/seo/content-seo
- https://arah.one/services/seo/link-building
- https://arah.one/services/seo/seo-audit
- https://arah.one/services/content-and-brand/brand-strategy
- https://arah.one/services/content-and-brand/visual-identity
- https://arah.one/services/content-and-brand/blog-content
- https://arah.one/services/content-and-brand/case-studies
- https://arah.one/services/content-and-brand/social-content
- https://arah.one/services/content-and-brand/email-newsletter
- https://arah.one/services/social-media-marketing/strategy
- https://arah.one/services/social-media-marketing/organic
- https://arah.one/services/social-media-marketing/paid-social
- https://arah.one/services/social-media-marketing/creative
- https://arah.one/services/social-media-marketing/influencer
- https://arah.one/services/social-media-marketing/reporting
- https://arah.one/services/ai-lead-generation/lead-data
- https://arah.one/services/ai-lead-generation/outbound
- https://arah.one/services/ai-lead-generation/qualification
- https://arah.one/services/ai-lead-generation/chat
- https://arah.one/services/ai-lead-generation/crm-automation
- https://arah.one/services/ai-lead-generation/nurture
- https://arah.one/services/ai-business-automation/workflow-automation
- https://arah.one/services/ai-business-automation/ai-assistants
- https://arah.one/services/ai-business-automation/whatsapp-crm-automation
