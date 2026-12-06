# arah.one theme v2

**Tagline: Aligned for Growth.** Write it exactly this way.

"Arah" is Malay for "direction". The design follows from that: compass bearings instead of illustrations, a wordmark that climbs, and a light organic layer of map contour lines so the site feels grown rather than manufactured. Deep blue is the brand colour.

Put this file at the root of the repo. Every page and component must follow it. `arah-home.html` is the approved home page; where this file and the reference disagree, the reference wins.

## 1. Colour tokens

Define these as CSS variables holding space-separated RGB triples (so Tailwind's `/opacity` works), switched by the `.light` class on `<html>`. Components use the Tailwind names only; no hex values in components.

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `bg` | `5 7 13` (#05070D) | `255 255 255` (#FFFFFF) | Page ground |
| `surface` | `11 15 26` (#0B0F1A) | `245 246 248` (#F5F6F8) | Bands, cards |
| `raised` | `18 24 41` (#121829) | `236 238 242` (#ECEEF2) | Hover, form fields |
| `fg` | `238 241 248` (#EEF1F8) | `11 13 18` (#0B0D12) | Text |
| `muted` | `154 163 184` (#9AA3B8) | `89 96 112` (#596070) | Secondary text |
| `line` | `255 255 255` (use at 8–12%) | `11 13 18` (use at 9–14%) | Borders, dividers |
| `accent` | `47 91 255` (#2F5BFF) | `29 63 214` (#1D3FD6) | Fills: buttons, call-to-action panel |
| `accent-text` | `127 156 255` (#7F9CFF) | `29 63 214` (#1D3FD6) | Accent on the ground: links, eyebrows, icons, bearings, contour lines |
| `on-accent` | `255 255 255` | `255 255 255` | Text on accent fills |

- Two accent tokens are needed because deep blue is too dark to read as text on black. Fills use `accent`; anything drawn on the page ground uses `accent-text`.
- Tints: `accent-text` at 8% (light) or 14% (dark) for icon chips and the highlighted "Target" row; at 50% for route lines; 9–26% for contour lines.
- Alternative palette, approved as an option but not the default: red. Dark `accent 224 36 59`, `accent-text 255 107 122`; light `accent 200 16 46`, `accent-text 200 16 46`. Switching must only mean changing these variables.
- Every text and button pair passes WCAG AA in both themes. White on `#2F5BFF` is about 5.2:1, on `#1D3FD6` about 7.6:1.

## 2. Type

- **Plus Jakarta Sans** 400–800, plus 800 italic for the wordmark.
- **JetBrains Mono** 500–600 for labels only: eyebrows, bearings, step numbers, short status words. Never for sentences.

| Role | Size / line height | Weight | Tracking |
| --- | --- | --- | --- |
| Hero heading (H1) | `clamp(34px, 4.4vw, 54px)` / 1.12 | 800 | -0.025em |
| Section heading (H2) | `clamp(32px, 4vw, 44px)` / 1.12 | 800 | -0.02em |
| Card heading (H3) | 24 / 1.25 | 800 | -0.01em |
| Intro | 18–19 / 1.6 | 400 | 0 |
| Body | 16 / 1.65 | 400 | 0 |
| Small | 14 / 1.55 | 500 | 0 |
| Label (mono, uppercase) | 12–13 / 1.4 | 500 | 0.14–0.16em |

## 3. Wordmark and icon

- **Wordmark:** `arah.one` in Plus Jakarta Sans 800 italic, letter-spacing -0.03em. Each character sits slightly higher than the one before (translateY 0, -0.03em, -0.06em, -0.09em … -0.21em), so the word climbs. The period is a **compass needle**: a diamond rotated 45° (north-east), front half `accent-text`, back half the same at 40% opacity, about 0.32em tall, sitting at the same step as a period would.
- Build it as one component `<Wordmark size={26} />` using spans and an inline SVG, with `aria-label="arah.one"` on the link and the visual spans hidden from screen readers.
- **Icon / favicon:** the compass needle alone on a rounded square (30% radius), `accent` background, needle in `on-accent`. Provide `favicon.svg` and a 512px PNG for touch icons.
- This replaces the old "A." mark everywhere. Remove that rule from `.bolt/memory.md`.

## 4. Bearings (pillar system)

| Pillar | Label | Arrow rotation | Services |
| --- | --- | --- | --- |
| Build | `N 000°` | 0° | Website Development, Mobile App Development, Custom Software Development |
| Grow | `NE 045°` | 45° | SEO, Content Creation & Brand Building, Social Media Marketing |
| Automate | `E 090°` | 90° | AI-based Lead Generation, AI & Business Automation |

Small dial (pillar cards, menus, service heroes): ring at fg 16–22%, accent-text arrowhead rotated to the bearing. Labels as `N 000° · BUILD` in mono, `accent-text`.

## 5. Organic layer

Use all of these together; a page without them looks plain. `organic` features can be switched off with one flag if ever needed.

- **Contour lines:** topographic-map loops (algorithm in the build prompt) in `accent-text`. Placements: behind the hero compass (inner 4 loops at 26%, outer loops at 13%), top-right corner of each pillar card (16%), behind the "Why" band (8–9%), on the call-to-action panel in white (18%).
- **Leaf corners:** two opposite corners large, two small. Pillar cards `44px 12px 44px 12px`; icon chips `14px 4px 14px 4px`; call-to-action panel `56px 16px 56px 16px`. Other cards keep a plain 16–24px radius.
- **Trail:** the process route joins steps with a gently curving line, not a straight one (`M0 7C14 2 30 2 46 7S80 12 100 7`, stretched to fit).
- **Copy tone:** growth that "takes root"; growth that "compounds instead of scattering". Use lightly, at most once per section.

## 6. Motion and interaction

- **Contours drift:** phases shift slowly (about 0.2 rad/s) and each loop "breathes" ±1.2%. Cards and the Why band drift at half speed.
- **Contours part around the pointer:** in the hero map and the call-to-action panel, points near the cursor are pushed away (Gaussian falloff, radius about 72 view-box units in the hero, 95 in the panel), easing in and out. No effect on touch scrolling.
- **Compass arrows never move.** Pointing at (or focusing) an arrow sends a blurred glow along it from the centre to the tip in about 0.65s, then the arrowhead glows; its label turns `accent-text`. Moving away reverses it.
- Run animation at most 30fps, pause when the hero or panel is off screen and when the tab is hidden.
- `prefers-reduced-motion: reduce`: no drift, no parting, no glow travel. Show the final still state.

## 7. Layout and components

- Content width 1200px, 24px side padding. Sections 96px apart on desktop, 64px on phones.
- **Header:** wordmark left; Services (dropdown: three columns by pillar, each headed by its dial and bearing label, listing services and their sub-pages), Process, About; a round light/dark toggle (sun in dark mode, moon in light); "Start a project →" pill in `accent`.
- **Hero:** eyebrow `ARAH · ALIGNED FOR GROWTH` with a small needle in front, H1 "We help businesses plan, build and grow.", intro, primary and secondary buttons; the compass map on the right on desktop, below on phones.
- **Primary button:** `accent` pill, `on-accent` text 700, padding 16×28, trailing `→`. **Secondary:** pill with a `line` border, `fg` text.
- **Eyebrows / waypoints:** 10px ring in `accent-text` plus a mono label `01 · SERVICES`, numbered in page order.
- **Call-to-action panel:** `accent` fill, white text, mono label `NEXT WAYPOINT`, white pill button with near-black text.
- Borders instead of shadows. No stock photos, glow blobs, gradient washes, emoji, fake logos, testimonials, invented numbers or pricing tiers. Icons from lucide-react.
