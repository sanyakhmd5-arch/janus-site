# /marketing/marketing-strategy — Implementation Record

**Task**: Complete redesign & implementation of the Strategic Marketing page per the approved master brief (2026-11-26). Supersedes the generic `ServicePage` template render that previously occupied this route.

**Status**: DELIVERED — production build verified (QA 171/171 + interact 11/11, VLM 18/22 with 4 documented false positives, all objectively disproven).

---

## 1. Scope discipline (brief §21)

Modified files — this page ONLY:

| File | Change |
|---|---|
| `src/app/marketing/marketing-strategy/page.tsx` | Rewritten: page-specific metadata + JSON-LD + `MsPage` |
| `src/app/marketing/marketing-strategy/ms-page.css` | NEW: namespaced `.ms*` suite (~1500 lines, light base + `.dark` cinematic overrides) |
| `src/components/marketing/ms-page.tsx` | NEW: ten-section client component |
| `src/data/marketing/ms-page-data.ts` | NEW: approved bilingual content (AR verbatim) |
| `public/marketing/marketing-strategy/{hero,sections,cta}/` | NEW: 12 downloaded assets (page-local copies) |

Untouched: navbar, footer, layout, globals.css, other routes, `/brand/` logo files, shared components (`Reveal`, `Accordion`, `btn-janus` — consumed read-only), the `marketingStrategy` data file (still feeds the `/marketing` hub card listing).

## 2. Assets (brief §1 + §16)

All 12 supplied URLs downloaded from pomf2.lain.la into the project (no hotlinks), verified before integration:

- Heroes 1920×1080 (desktop) + 900×1600 (mobile), webp + jpg fallback, dark + light — byte-verified dimensions/types.
- `sections/mountain-journey.png` 1254×1254 RGBA — 64.5% fully-transparent, corner alphas 0.
- `sections/target-bars.png` 1254×1254 RGBA — 56.2% transparent, corner alphas 0.
- `sections/growth.png` 1000×926 RGBA — byte-identical (MD5 `28f437629b…`) to the approved DM asset (brief: "reused from digital-marketing page"); page-local copy keeps the pages decoupled.
- `cta/cta-head.png` 618×1448 RGBA — byte-identical (MD5 `9da7682cc2…`) to the approved DM CTA asset; same decoupling.
- Alpha channels preserved end-to-end: no flatten, no jpg conversion of illustrations, `object-fit: contain`, natural aspect ratios verified in QA (logo 585:640, all artwork rendered-aspect checks).

## 3. Sections (approved copy verbatim — brief §0)

1. **Hero** — full-bleed theme-split `<picture>` (4 webp + 2 jpg sources + 2 jpg img fallbacks; both picture nodes in DOM, CSS picks by `.dark` → zero theme flash). Text block physical-right, max 520px (calm zone); mobile: artwork top / text in lower calm area (pixel-analysis-verified: artwork busy zone ends ≈52%, extended scrim keeps text readable at 320px). Breadcrumb `خدماتنا > التسويق الاستراتيجي`. H1 with `اتجاها` in accent (`#0284c7` light / `#38bdf8` dark, per brief §2). Primary → `/contact`; secondary smooth-scrolls to `#ms-how`. Parallax + line-mask entrance, reduced-motion frozen.
2. **ما هي الاستراتيجية التسويقية؟** — editorial spread: mountain-journey as major visual anchor + definition + four benefit pills 2×2 (`رؤية أوضح`/`قرارات أدق`/`موارد أكثر كفاءة`/`نمو مستدام`); mobile artwork-above-text (per brief).
3. **ماذا تشمل الخدمة؟** — six pillars as a staggered editorial matrix (3-col desktop, second row offset 26px; blueprint corner anchors; icon chips; hover lift + accent hairline). NO ghost numbers (brief §12: no readable numbers outside approved copy).
4. **ما نتقنه في JANUS** — target-bars anchor + ten capability chips (5×2 desktop, 2-col mobile) with hover/active states.
5. **كيف تسير الخدمة؟** — horizontal 5-step timeline (numbered 01-05 per brief §6) with illuminated drawing line + destination ring marker; mobile: vertical connected spine. Line physically tucks behind the destination marker (gap fixed during QA).
6. **متى تحتاج هذه الخدمة؟** — four scenario cards with four distinct SVG line motifs (expand / refine / season / launch), JANUS palette only.
7. **لماذا تختار JANUS؟** — central brand network: approved `/brand/logo-mark-transparent.png` inside a luminous SVG ring orb (r=124 on a locked-aspect 1000×640 canvas → perfect circle at any width; rotating cyan glint; gradient ring). Four connectors physically meet the ring (endpoint distance ≈124 verified by probe) and the four cards' inner edges; logo bounding-box corners clear the ring by 10px (containment probe). Mobile: compact ring-orb hub + connector fan + 2×2 grid. The ring is illumination only — no filled tile, no background behind the logo artwork.
8. **ماذا تكسب علامتك؟** — growth artwork + four animated-check rows (ring+tick path drawing); semi-transparent card row style; no invented metrics.
9. **الأسئلة الشائعة** — five approved questions in a functional accordion (expand/collapse + keyboard). **Answers BLOCKED** (brief §10): every expanded body renders the visibly-marked pending state (chip `الإجابة قيد الاعتماد` + muted note) — no invented text, ever. FAQPage JSON-LD deliberately WITHHELD (same doctrine as the DM page).
10. **الختام (CTA)** — cinematic navy card, cta-head artwork (DOM-first → mobile stacks above text), heading + exact-transcription paragraph + primary button.

## 4. Orthography flags (team decision pending — brief §0/§10 notes)

- `cta.desc` uses the EXACT transcription «احصل على الستراتيجية تسويقية متكاملة…» (brief's smoothed فصحى variant exists in the brief; not applied — team's pick).
- `faq` q2 uses the EXACT transcription «كم بيستغرق إعداد الاستراتيجية؟» (same rule).
Both are flagged here and in the final report; no silent smoothing.

## 5. SEO / a11y / performance (brief §20)

- One H1; nine H2s (verified, no duplicates); semantic lists; AR/EN metadata + canonical + OG/Twitter; JSON-LD Service + BreadcrumbList.
- Descriptive Arabic alt text for meaningful artwork; empty alt + aria-hidden for hero backgrounds.
- Hero eager (`fetchPriority="high"`), everything below the fold lazy (proven by capture behavior); explicit width/height on every Image (CLS-safe).
- Focus-visible outlines on chips + accordion triggers; keyboard-operable accordion (Enter verified); full `prefers-reduced-motion` freeze (stuck-hidden probe: 0; ring arcs frozen).
- `html[dir]`-aware timeline/destination geometry (RTL mirrors).

## 6. QA evidence

- `scripts/qa-ms/qa.cjs probe` — **171/171 PASS**: verbatim copy checks (all headings/subs/services/skills/stages/cases/why/gains/faq/CTA incl. the two exact transcriptions), one-H1, 9×H2 no-dup, breadcrumb, hero picture structure + per-theme/per-breakpoint correct image loads, all rendered images loaded after scroll-through, assets referenced from page-local folder, logo aspect + ring geometry (r=124, endpoints ≈124), zero horizontal overflow at 320/360/375/390/430/768/1024/1280/1440/1920 × dark/light, console clean (known navbar clip-path warning filtered — pre-existing, out of scope), no real failed requests (`_rsc=` prefetch aborts filtered as normal router behavior), JSON-LD present/withheld correctly, RTL/LTR direction.
- `scripts/qa-ms/qa.cjs interact` — **11/11 PASS**: accordion open/close/keyboard/pending-verbatim/no-invented-answers, secondary-button scroll to `#ms-how`, reduced-motion zero stuck-hidden.
- **VLM ×22** — 18 ACCEPT. 4 REJECTs all objectively disproven:
  1. EN full page "should be Arabic RTL" — bilingual route by design (language switching preserved, brief §21).
  2-3. sec-concept/sec-excel "navbar logo cropped/overlap" — the global approved navbar caught by the element-screenshot boundary (out-of-scope component; unchanged).
  4. sec-cta "artwork hard-cropped" — geometry probe: aspect preserved (0.4256 vs 0.4271 natural), fully inside card/art box; the visible edges are the asset's own opaque-corner composition (same approved presentation as the DM page).
- Fix rounds through the loop: H1 verbatim space (screen-reader text), gains spine removal (showed through semi-transparent rows), mobile connector gap (stem now starts at the ring point), timeline line↔destination 37px gap (line now tucks behind the marker), mobile hero scrim extension + text-zone pixel analysis, ring radius 118→124 + logo 172→160 (corner containment +10px), mobile glow inset (2px overflow at 320 eliminated).

## 7. Deployment

Production rebuilt + standalone served on :3000 (all sibling routes 200; DM page intact). Platform bundle: `/tmp/build_fullstack_ms-strategy-deploy.tar.gz`.
