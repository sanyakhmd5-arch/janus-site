# /services/social-media-management — Implementation Record

**Task:** Full-page redesign & complete implementation (brief 2026-11-26).
**Status:** Delivered & verified (QA ALL PASS — see `scripts/smm_qa.py`).
**Scope isolation:** only this route, its local component/data/styles and its
page-local asset directory were touched. No shared component, global style,
logo file, route, API or dependency was modified.

## Approved page structure (section order)

1. **Hero** — `sm-hero` · cinematic full-bleed, artwork LEFT / text RIGHT
   (desktop), artwork top ~55% / text below (mobile). Theme-split art
   direction (4 webp + 4 jpg fallbacks). Breadcrumb, H1 (2-line reveal,
   accent `حضورًا مؤثرًا` in JANUS accent blue #168cff / #20cfff), primary
   CTA → `/contact`, secondary CTA → smooth-scroll to §3. NO extra platform
   overlays (artwork already contains the 7 approved platform tiles).
2. **ما هي إدارة صفحات التواصل الاجتماعي؟** — `sm-concept` · definition
   spread: calendar+megaphone artwork, editorial text, then a full-width
   4-benefit band (2×2 mobile).
3. **ماذا تشمل الخدمة؟** — `sm-include` (id=`sm-include`) · connected
   pipeline grid: 6 services, row rails behind the cards, ghost numbers
   01–06, illuminated top conduit per card.
4. **ما نتقنه في JANUS** — `sm-excel` · command deck: glass capability tray
   (10 chips, status LEDs) + dashboard-platforms artwork (2×2 → 2×5 grid).
5. **كيف تسير الخدمة؟** — `sm-how` · desktop: horizontal 5-stage timeline
   with draw-in line + animated signal dashes (paused offscreen); mobile:
   vertical connected spine.
6. **متى تحتاج هذه الخدمة؟** — `sm-when` · 4 scenario editorials with the
   supplied 3D illustrations, staggered offsets on desktop, 2-col ≥560px /
   1-col below.
7. **المنصات والأدوات التي نعتمدها** — `sm-plat` · exactly 7 brand chips
   (Meta, TikTok, Instagram, X, LinkedIn, YouTube, **Snapchat** —
   client-requested, never remove). Inline simple-icons brand glyphs (CC0)
   on brand-colored tiles; Latin names isolated `dir="ltr"`.
8. **ماذا تكسب علامتك؟** — `sm-gains` · target-bars artwork + 4-item
   checklist with drawn checkmarks.
9. **الأسئلة الشائعة** — `sm-faq` · 5 approved questions, accessible
   accordion (chevron transition, keyboard support).
10. **Final CTA** — `sm-cta` · navy cinematic card, marble+shield artwork
    (desktop: beside text at the physical left in AR, bookending the hero;
    mobile: above centered text), primary button → `/contact`.

## Approved content

- All Arabic copy is verbatim from the brief — single source of truth:
  `src/data/services/sm-page-data.ts` (AR = approved copy, EN = translation
  layer preserving the route's bilingual behavior).
- **FAQ Q4 keeps the EXACT transcription** «كم مرة يتم الصفحات على الحساب؟».
  The brief's optional smoothing «كم مرة يتم النشر على الصفحات؟» is pending
  the team's pick — flagged, not independently decided.
- No invented statistics, follower counts, engagement figures, testimonials,
  clients, partnerships or guarantees anywhere.

## FAQ answers — BLOCKED (brief §14)

- The five questions are production content; the answers are NOT approved.
- The accordion stays interactive; each answer body renders the
  site-standard approval-status state (identical treatment to the live
  `/marketing/marketing-strategy` page): «الإجابة قيد الاعتماد» +
  «سيتم نشر الإجابة فور اعتمادها من فريق المحتوى.». No answer text is
  invented; no generic marketing copy is used.
- **FAQPage JSON-LD is WITHHELD** until real answers ship (Service +
  BreadcrumbList only).
- **To publish answers:** add them to the data file and flip
  `FAQ_ANSWERS_APPROVED` in `src/components/services/sm-page.tsx`.

## Assets (all local, no production hotlinks)

`/public/services/social-media-management/`

| Path | Verified |
|---|---|
| `hero/hero-bg-desktop{,-light}.webp/.jpg` | 1920×1080, webp+jpeg |
| `hero/hero-bg-mobile{,-light}.webp/.jpg` | 900×1600, webp+jpeg |
| `sections/calendar-megaphone.png` | 1147×1010, alpha 45.5% |
| `sections/dashboard-platforms.png` | 1236×1158, alpha 49.2% |
| `sections/target-bars.png` | 1254×1254, alpha 58.0% — independent page-local copy (byte-identical MD5 to the Marketing Strategy original; the original was NOT modified) |
| `fit/fit-binoculars.png` | 1133×926, alpha 46.0% |
| `fit/fit-target.png` | 1107×1105, alpha 46.5% |
| `fit/fit-cart.png` | 1124×1137, alpha 50.5% |
| `fit/fit-rocket.png` | 712×1204, alpha 65.0% |
| `cta/cta-head.png` | 618×1448, alpha 30.8% — independent page-local copy (byte-identical MD5 to the Marketing Strategy original; NOT the JANUS logo) |

All PNGs keep genuine alpha channels; `object-fit: contain`; no white/navy
tiles behind them — integration via section backgrounds + soft glows only.

## Files

- `src/app/services/social-media-management/page.tsx` — rewritten:
  page-specific metadata (brief's suggested title/description, canonical,
  OG/Twitter) + JSON-LD (Service + BreadcrumbList; FAQPage withheld).
- `src/app/services/social-media-management/sm-page.css` — NEW: namespaced
  `.sm*` suite (base = light ivory design; `.dark` = navy overrides,
  independently designed).
- `src/components/services/sm-page.tsx` — NEW: the ten section components.
- `src/data/services/sm-page-data.ts` — NEW: approved content.
- `src/app/services/social-media-management/IMPLEMENTATION_RECORD.md` — this
  record.

Previously this route rendered the generic shared `ServicePage` template;
that template and `src/data/services/social-media-management.ts` (shared
service registry entry) remain untouched for other consumers.

## Animation & interaction decisions

- Site doctrine preserved: `Reveal` shared component, framer-motion
  entrances with `once: true`, deterministic reduced-motion reads,
  `prefers-reduced-motion` kill-switch in CSS.
- **Timeline line draws do NOT use framer `whileInView`**: an initial
  `scale(0)` makes the element a zero-area IntersectionObserver target and
  the draw never fires (verified; the same latent issue exists on the
  reference pages). The horizontal and vertical lines draw via a local
  IntersectionObserver + CSS transition (`.sm-timeline--live` /
  `.sm-tl--live`), which also pauses the signal-dash animation offscreen
  and degrades to the settled state under reduced motion / no-IO.
- Hover states: card lift + border illumination + icon chip fill
  (include), chip LED + tray system (excel), node pulse ring (how),
  artwork micro-lift (when), chip elevation (platforms).
- FAQ accordion: shadcn/Radix — accessible, animated expand/collapse.

## Responsive decisions

- Tested 320 / 360 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 (+1920 via
  clamp fluidity): zero horizontal overflow at every width.
- Skills tray: 2 columns on mobile, **1 column below 400px** (keeps every
  label readable with zero overflow — the brief's readability rule wins at
  tiny widths).
- Use-case grid: 4 → 2 (≥560px) → 1 column; fixed-height contain boxes keep
  the four illustrations uniformly visible without cropping.

## Outstanding issues (reported, not silently changed)

1. **FAQ answers** — blocked pending owner approval (see above).
2. **FAQ Q4 wording** — exact transcription shipped; optional smoothing
   awaiting the team's pick.
3. **"Why JANUS" section** — the brief's §18 animation list and §25
   checklist mention it, but §06–§15 and §16 define exactly ten sections
   with no approved content for a "Why JANUS" section. Per §21 (never
   invent content) it was NOT implemented. The §03 logo rules remain
   satisfied by the untouched global Navbar/Footer logo assets.
4. **Pre-existing site-wide console warning** — the global Navbar renders
   `clip-path` as a DOM property on every page (incl. the reference
   pages). Outside this task's authorized scope; reported, not modified.
