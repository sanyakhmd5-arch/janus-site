# /services/seo — Implementation Record

Page-specific implementation record required by the Task-52 brief (§02).
It documents the established baseline, every approved Task-52 modification,
assets, files, responsive decisions, known pitfalls and the features that
must remain untouched. Future agents: READ THIS BEFORE CHANGING THE PAGE.

## Baseline (Task 46–48, recovered 2026-11-23)

- Ten sections: Hero · Service Description · What We Offer · SEO Areas
  (accordion) · Methodology network · Performance · Why-JANUS network ·
  Beyond Visibility (SERP journey) · FAQ · Final CTA.
- Namespaced `.seo-*` CSS suite in `src/app/globals.css` (light = ivory
  daytime design, dark = navy cinematic — independently designed, never an
  inversion).
- Desktop hero direction (APPROVED): AR = visual LEFT / text RIGHT;
  EN = mirrored (visual RIGHT / text LEFT). DO NOT FLIP.
- All Arabic copy verbatim in `src/data/services/seo-page.ts` (do not rewrite).
- Data: hero image theme pair `hero/main.webp` + `hero/main-light.webp`
  (partial-alpha re-tint treatment, `scripts/seo48-hero-light-variant.py`).

## Task 52 — approved modifications (2026-11-24)

1. **Mobile Hero redesigned** to an art-directed 3-ZONE STACK (<640px):
   full-width full-bleed cinematic visual (ZONE-1, `grid-template-areas`
   "visual"/"text", stage `border-radius:0`, `margin-inline:-13px`) →
   content (ZONE-2) → full-width CTAs (ZONE-3). Desktop ≥640 keeps the
   approved two-column flow via DOM-order auto-placement
   (`grid-template-areas:none` + scoped `grid-area` only <640px —
   named areas at ≥640 BROKE the approved direction; fixed same day).
2. **Approved hero asset replaced** with i.ibb.co/BVfzyBRW (digital SEO
   globe scene) → upscaled 1536×1024, dual theme pair (main/main-light).
   Previous pair preserved on disk as `hero/main-task46.webp` /
   `main-light-task46.webp` (never deleted).
3. **Service Description image replaced** with i.ibb.co/bM5PbGmq (SEO
   specialist) → 1344×897 pair `specialist.webp` / `specialist-light.webp`
   on a new integrated cinematic pane (`.seo-desc__media` now carries the
   stage-family background; the pair swaps by theme). Legacy file preserved
   as `specialist-task46.webp`. Layout/content untouched.
4. **Two DISTINCT network personalities** (both keep 3+3 cards + centre +
   6 connectors on mobile):
   - `--process` (كيف نعمل على تطوير موقعك؟): chamfered elbow connectors,
     square technical nodes, brisk 0.85s draw, vertical-bus mobile fan;
     centre = ORIGINAL `/brand/logo-mark.png` in an octagon frame
     (`.seo-pcore`, 84px disc) + SEO wordbadge + magnifier.
   - `--brand` (لماذا تختار جانوس؟): sweeping bezier arcs (deeper S-curve
     on the middle pair), 1.9px stroke, round glowing nodes, soft 1.6s
     draw; centre = luminous circular medallion `.seo-bcore` with the
     ORIGINAL logo-mark (single accurate square asset for BOTH themes —
     the portrait `logo-mark-dark.png` (574×769) was a cropped zoom that
     distorted in the old 96×96 square; retired from this page only).
5. **Network draw + node activation** start on scroll-into-view
   (IntersectionObserver adds `.seo-net__wrap--live`, rootMargin -10%);
   hub-out slot order [1,0,2]; hover: process = lift+electric border,
   brand = soft halo (no lift).
6. **Adaptive compact network ≤400px**: hub centred ABOVE two card columns
   (`grid-template-areas:"hub hub"/"colA colB"`), XS fan SVG
   (`.seo-net__svg--xs`, viewBox 390×700, calibrated anchors 187/203 ×
   196/378/567). `overflow-wrap:anywhere` REMOVED (it fragmented Arabic
   words letter-by-letter at 320px).
7. **Navbar language-switcher flag logic** (the ONLY authorized shared
   change): flag now shows the language you can switch TO — AR active →
   UK flag; EN active → Egypt flag. `src/components/layout/navbar.tsx`
   (mobile menu inherits via the same component).
8. Light-mode refinements: hero light variant `filter:brightness(1.05)
   saturate(1.02)`; network light connectors Electric Blue `#168cff`.

## Files changed (Task 52)

- `src/components/services/seo-page.tsx` (hero stage reveal, desc pair,
  NetworkSection rewrite with variants + XS SVG, hubs)
- `src/app/globals.css` (hero mobile stack, desc media pane, `.seo-net--*`
  suite, `.seo-pcore`/`.seo-bcore` hubs, reduced-motion blocks)
- `src/components/layout/navbar.tsx` (flag mapping only)
- Assets: `public/services/seo/hero/main*.webp`,
  `public/services/seo/service-description/specialist*.webp` (+ `-task46`
  preserved originals)
- QA: `scripts/seo52/` (qa.cjs probe/flag/interact/shots, pixel-truth.py,
  calibration + VLM scripts), shots in `scripts/seo52/shots/`

## CRITICAL pitfalls discovered (do not reintroduce)

1. **CSS minifier strips `var()` from `@keyframes`** — keyframes must use
   literal values (`opacity:.8`), and there must be NO same-name duplicate
   `@keyframes` later in the file (a legacy `seo-draw` silently overrode
   the new one → invisible connectors).
2. **Hub transform/opacity keyframe entrances (`seo-core-in`/`seo-ring-in`)
   caused a Chromium stale-paint bug**: when the animation completed
   off-screen during fast scroll-throughs, the disc/medallion vanished
   from the paint while computed styles stayed opacity:1. Hubs are now
   STATIC (entrance carried by the shared Reveal). Do not re-add hub CSS
   keyframe animations.
3. **Playwright element screenshots (beyond-viewport capture) do not
   rasterize finished CSS stroke animations** — they showed drawn
   connectors as invisible while real viewport rendering paints them.
   QA screenshots must be VIEWPORT captures (scroll + page.screenshot).
4. Grid `grid-area` names defined while `grid-template-areas:none` make
   items span the whole grid — scope area assignments to the mobile media
   query only.

## Must remain untouched

Approved Arabic copy, color system, ten-section order, desktop hero
direction, provides/fields/performance/beyond/FAQ/CTA sections, JSON-LD,
metadata/OG, navbar layout (flag MAPPING only), footer, all other routes.

## QA state (production build, 2026-11-24)

`scripts/seo52/qa.cjs`: probe **237/237**, flag **12/12**, interact **9/9**
(+ settled-line opacity check); VLM: mobile hero ACCEPT, mobile 320 both
networks ACCEPT, desktop process+brand networks ACCEPT, light hero/network
ACCEPT, EN hero ACCEPT, hub zoom 9/10. Responsive matrix 320/360/375/390/
430/768/1024/1440/1920 × AR/EN × dark/light: no overflow, no broken images,
console clean, reduced-motion static.
