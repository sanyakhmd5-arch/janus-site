# /services/graphic-design — Implementation Record

Page-specific implementation record (Task-53 brief convention — mirrors the
SEO page's record). Future agents: READ BEFORE CHANGING THE PAGE.

## Baseline (Task 49/50, approved)

- Ten blocks in order: Hero · Philosophy of Design · What We Design (6
  services) · Creative Portfolio (concept samples + filters + lightbox) ·
  What We Master (10 capabilities) · Use Cases (4) · Workflow (5) ·
  Why JANUS (4) · FAQ (5) · Final CTA. **Sequence must not change.**
- Identity locked: deep navy + blue/cyan palette, JANUS logo, tagline
  "Two Perspectives. One Direction.", current Arabic font.
- Must remain untouched: both hero CTAs, Workflow section, FAQ section,
  the conceptual-design disclaimer, Final CTA.

## Task 53 — approved modifications (2026-11-24)

1. **Assets**: 11 approved concept images deployed as WebP
   (hero/brand-system.webp 1122×1402; portfolio/{identity,campaign,social,
   editorial,packaging,presentations}.webp 1448×1086; use-cases/{new-brand,
   consistency,campaign,daily-content}.webp 1536×1024). Old pf-*/uc-*/hero-*
   files remain on disk (never deleted). Sources: catbox/pomf2 links in the
   brief; originals in scripts/gd53-assets/.
2. **Hero**: single strong 4:5 image (NO slider — verified there never was
   one). Frame = aspect-ratio 4/5, object-fit cover, center focal point.
   The floating type chip now carries the concept tag «نظام هوية بصرية /
   BRAND IDENTITY SYSTEM» (was decorative "أب Aa"). Palette chip kept.
   Headline = concrete promise «هوية بصرية متكاملة لكل نقطة تواصل مع
   علامتك من الشعار إلى التطبيق.» — **candidate wording, owner to
   confirm** (flagged per brief §02).
3. **Portfolio**: fixed 4:3 grid ratio; six descriptive titles per
   category; concept label + disclaimer preserved verbatim; lightbox
   updated to 4:3 dims.
4. **Use cases**: unified 3:2 presentation; Arabic alts describe the use
   case concept + «صورة توضيحية».
5. **Content differentiation** (Philosophy vs Why, sequence preserved):
   Philosophy now carries the concrete delivery facts from the FAQ —
   directions count agreed by scope, defined revision rounds, deliverable
   formats (print-ready / web / editable sources). Why-JANUS keeps brand
   positioning. No invented proof/clients/figures.
6. **Footer** (verified fix): /packages moved from «تصميم وهوية» to the
   «الشركة» column in src/data/navigation.ts (top-level cross-service page
   per the navbar's own structure).

## Verified non-issues (do not "fix" without new evidence)

- Section spacing: uniform `section-pad` rhythm; measured inter-section
  gaps = 0 (boxes adjacent, padding-based rhythm, no min-height artifacts).
- Why-JANUS thin connector lines: do not overlap/distract (VLM verified).
- Hero was never a slider; the review's "slider?" hypothesis was disproven.

## Files changed (Task 53)

- src/data/services/gd-page.ts (hero title/alt, intro content, portfolio
  images/titles/alts, use-case images/alts)
- src/components/services/gd-page.tsx (hero image + chip tag)
- src/components/services/gd-sections.tsx (portfolio Image dims 4:3)
- src/components/services/gd-flow.tsx (use-case Image dims 3:2)
- src/components/services/gd-page.module.css (hero 4:5 cover; portfolio 4:3)
- src/data/navigation.ts (footer Packages column)
- public/services/graphic-design/{hero,portfolio,use-cases}/ (new webp)

## QA state (production build, 2026-11-24)

scripts/gd53/qa.cjs: probe **117/117** + interact **10/10** (incl. no-JS
resilience, EN mirror, filter/lightbox, footer). VLM ACCEPT: desktop hero
(dark+light), mobile 390 hero, why/spacing, disclaimer. Performance:
load ≈320ms, LCP ≈244ms, images 151KB desktop / 45KB mobile transferred.

## Task GD-54 — controlled revision: approved logo, favicons, light hero, Why network (2026-11-25)

Four authorized workstreams only (spec §00-§12). Everything else preserved.

1. **Approved original logo** (`scripts/gd54-assets/janus-logo-APPROVED-ORIGINAL.jpg`,
   MD5 `3e47965355291acca73041f80edd23d2` VERIFIED, 1199×1312 JPEG, byte-untouched).
   `public/brand/logo-mark.png` + `logo-mark-dark.png` = genuine PNG re-encodes of
   that exact image (identical content, both 1199×1312 RGB). Rendered with
   natural aspect ratio 0.914 everywhere (navbar 256×280, why tile 210×230) —
   never squared/cropped/stretched. Old assets backed up in scripts/gd54-backup/.
   Consumers: JanusLogo (navbar/mobile/footer) + gd-flow why hub — all pick the
   asset up via the same path. No loader component exists in this project (N/A).
   JSON-LD logo now `${SITE.url}/icon.png` (was a 404 path).
2. **Browser-tab icons**: app/icon.png ← favicon-512, app/apple-icon.png ←
   favicon-180, app/favicon.ico, public/favicon-{32,16,192}.png; layout.tsx
   metadata icons list (512/32/16 + apple) + public/manifest.webmanifest 192+512.
   Head set QA-verified complete.
3. **Light Mode Hero** (dedicated, no dark reuse): hero-bg-{desktop,mobile}-light
   .webp + .jpg fallbacks in public/services/graphic-design/hero/; dual
   `<picture>` (light `dark:hidden`, dark `hidden dark:block`) — theme swap is
   CSS-instant, both eager + fetchpriority high. Light: NO dark scrim (spec
   scrimLight only), title #0A1A33, desc #2B3F5E, crumb #3D5273, primary CTA
   #0B6FE8/white, ghost 1.5px #0B6FE8 + white/60. Dark pair + scrim unchanged.
   Navbar readability: page-scoped `gd-hero-scope` class (navbar.tsx — the ONLY
   navbar touch, a className addition) + frosted veil in light; dark + all
   sibling routes byte-identical (QA scope-absent probes on 5 routes).
4. **Why JANUS network** (gd-flow.tsx rewrite of the connector layer only):
   real pixel-space SVG via getBoundingClientRect + ResizeObserver (the old
   viewBox 0 0 100 100 / preserveAspectRatio=none / 5-paths system retired);
   EXACTLY 4 paths, each from logo-tile ring edge to its card inner edge, 2.2px
   blue→cyan gradient stroke, endpoint node dots, 2L/2R symmetry. Stage 1 draw
   0.7s stagger 0.12s (once, IntersectionObserver); stage 2 traveling pulses
   1.6s stagger 0.35s, in-view only, arrival border-brighten; stage 3 hover +
   keyboard focus highlight (1 path). Mobile ≤760: logo above, single column,
   vertical spine inline-start + 4 branches (5 paths), ring 170px, no pulses,
   no overflow at 320/390. Center: white circular tile + halo + breathing ring,
   single `<img>` logo-mark, 1199:1312 preserved. Cards/copy/icons untouched.
   Reduced-motion: paths fully drawn, pulses/breathing frozen, all visible.
5. **Preserved** (verified by QA): all AR/EN copy, 9 section headings, FAQ 5,
   CTA labels/destinations, section order, the 5 replaced service/campaign
   images, svc-campaign, svc-guidelines, og-gd.jpg, social previews, all A/J
   conceptual marks.

## QA state (production build, 2026-11-25)

scripts/gd54/qa.cjs (re-run to completion after a lost session left it 0/0):
**359 PASS / 0 FAIL** — matrix 1280/1440/768/390/320 × AR/EN × light/dark:
hero image identity + eager/priority + scrim rules + spec colors, navbar scope
(GD-only frosted light / transparent dark / absent on 5 sibling routes), logo
natural ratio 0.914 every context, head icon set complete, JSON-LD fixed, why
network geometry (4/4 endpoints touching, 8 nodes, 2L/2R), motion (reveal-once,
pulses travel + pause offscreen + arrival brighten, hover/keyboard), mobile
spine/branches/ring-170/no-overflow, reduced-motion static, no-JS render, theme
swap immediate, console clean, all images loaded, content preservation.
VLM 11/11 ACCEPT (dark/light desktop+mobile heroes EN/AR, why networks both
themes, navbar light, mob320 light hero on re-run — the single stochastic REJECT
objectively disproven by exhaustive DOM probe: ZERO text overlaps, gaps
breadcrumb→kicker 17px, kicker→title 14px, title→desc 12px, desc→CTA 18px,
CTA→CTA 12px, overflow 0). Evidence: scripts/gd54/shots/ (19 PNGs + qa-results).

## Task GD-55 — global brand master rule (2026-11-25)

- Official master logo (ibb.co/1tgsssQk → transparent 164×164 PNG, MD5
  14fc0201d0a3e892b00391ad516398b0) = the SAME artwork as this page's
  logo-mark (correlation 0.948; VLM-confirmed same design). Page-local effect:
  the final-CTA face pair now uses /brand/logo-mark-transparent.png (the
  byte-exact master) — restoring the floating-emblem design GD-54's white-bg
  swap had broken; the why-hub white tile ring stays as approved. Full detail:
  worklog Task GD-55 + JANUS_PROJECT_STATE.md §1 master-logo rule.
