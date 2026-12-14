# /marketing/digital-marketing — Implementation Record

**Task:** Complete approved redesign of the Digital Marketing service page.
**Date:** 2026-11-26
**Status:** Delivered — production build live on :3000, all QA green.

---

## 1. Final section order (as approved)

1. **Hero** — `تسويق رقمي يقود إلى نتائج حقيقية.` (second line in accent) + breadcrumb `خدماتنا > التسويق الرقمي`, primary CTA → `/contact`, secondary CTA → smooth-scroll to `#dm-offer`.
2. **What We Offer** — 6 approved services (01–06, exact copy) + transparent `funnel.png` with the three stage labels (`جذب الاهتمام` / `تفاعل فعّال` / `تحويل`) as real HTML chips vertically centered on their tiers (tier mid-lines measured from the asset: 16% / 44.5% / 64.5%).
3. **Campaign Showcase** — RTL embla carousel, 4 approved concept cards (4:3), arrows + dots + keyboard + drag/swipe, "استعرض المزيد من النماذج" expands to the full 4-card grid, **mandatory disclosure** caption always visible.
4. **Platforms & Tools** — 7 approved names as interactive chips (generic icons, no trademarked logos), Latin names isolated LTR (`dir="ltr"` + `unicode-bidi: isolate`).
5. **How We Work** — 5 approved stages; desktop = horizontal connected timeline with progressive line draw + sequential node activation; mobile/tablet = vertical connected timeline.
6. **When Is This Service Right for You?** — 4 approved statements only (no invented descriptions), each card with a distinct line-art motif (gauge / seasonal wave / leak funnel / launch arc).
7. **Why JANUS?** — approved transparent logo `/brand/logo-mark-transparent.png` floating directly on the section background (soft glow only — no tile/disc/box), 4 benefit cards connected by drawn SVG paths (desktop 2+2 network; mobile compact logo-hub + connector fan + 2×2 grid with node dots).
8. **What Your Brand Gains** — 4-item checklist with drawn check icons + transparent `growth.png`.
9. **FAQ** — 5 approved questions; **answers BLOCKED for production** (see §6).
10. **Final CTA** — approved heading/paragraph/button (→ `/contact`) + transparent `cta-head.png` artwork.

## 2. Files

**Created**
- `src/app/marketing/digital-marketing/dm-page.css` — page-scoped `.dm-*` stylesheet (light base + `:global-style` `.dark` overrides; no globals.css edits).
- `src/components/marketing/dm-page.tsx` — the page component (10 sections, motion, carousel, FAQ gate).
- `src/data/marketing/dm-page-data.ts` — approved bilingual content (AR verbatim).
- `src/data/marketing/dm-faq-staging.ts` — **staging-only** FAQ candidate answers (separate file).
- `public/marketing/digital-marketing/**` — all 15 approved assets (hero ×8, funnel, growth, campaigns ×4, cta-head).
- `scripts/qa-dm/qa.cjs`, `scripts/qa-dm/vlm.mjs`, `scripts/qa-dm/geo.cjs` — QA tooling (screenshots under `scripts/qa-dm/shots/`, not committed).
- `scripts/dm-assets-*.sh|py|mjs`, `scripts/dm-hero-analysis.mjs`, `scripts/dm-funnel-analysis.mjs` — asset download/verify/analysis tooling.

**Modified**
- `src/app/marketing/digital-marketing/page.tsx` — metadata (page-specific AR/EN title/description from approved copy, canonical, OG/Twitter) + JSON-LD **Service + BreadcrumbList only** + renders `<DmPage/>` (no longer the shared ServicePage template).

**Untouched (scope protection)** — homepage, SEO page, Graphic Design page, other marketing pages, About, Contact, Navbar, Footer, global tokens/typography, `globals.css`, all shared components, APIs, DB, env. The old `src/data/marketing/digital-marketing.ts` still serves the marketing hub/sitemap/navigation (unchanged).

## 3. Assets (all 15 verified)

| Check | Result |
|---|---|
| Downloaded to local paths | 15/15 (curl -L, no production hotlinks) |
| MIME verified (magic bytes) | webp ×4, jpg ×8, png ×3 |
| Hero dimensions | desktop 1920×1080, mobile 900×1600 (all 8 exact) |
| Transparent PNGs alpha | funnel 53.7% fully-transparent, growth 60.7%, cta-head 30.8% — real RGBA channels, corners transparent (cta-head's baked base/shield edges are part of the approved artwork) |
| Campaign ratio | 1448×1086 = 4:3 (all 4) |
| VLM asset review | OK (contact sheet, checkerboard = transparency preserved) |
| Theme art direction | dark/light × desktop/mobile hero pairs via `<picture>` + `.dark` CSS split (no wrong-theme flash — both nodes in DOM, theme class pre-paint) |
| cta-head presentation | anchors the CTA card's left edge full-height — its baked full-height shield wall aligns with the card boundary (intentional framing; never flattened, no image box) |

## 4. Motion & interactions (per section, distinct)

Hero entrance (masked line rise) + content parallax + smooth-scroll secondary CTA · services stagger + hover elevation + funnel chip reveal · carousel (embla, loop, RTL) arrows/dots/keyboard(ArrowLeft/Right direction-aware)/drag-swipe + expand-to-grid · chip hover/focus · timeline draw + node activation (sequential) · use-case stagger + motif micro-interactions (needle rotate, ring pulse, drop fall, rocket rise) · why: logo reveal + path drawing + node pulse + hover/focus path highlight · gains: check draw stagger · FAQ accordion (staging) · CTA cinematic reveal.

**Reduced motion:** the shared `Reveal` doctrine + key-remount (`settled`/`animated`) on every custom whileInView element — verified: all content instantly visible, zero animations (objective probe). No continuous flashing; event listeners cleaned up.

## 5. QA summary (all on the production standalone build)

| Suite | Result |
|---|---|
| Content matrix (server HTML, 70 checks) | 70/70 — all approved AR copy verbatim, no FAQPage schema, no invented stats |
| Objective probes (16 scenarios × 23 checks: 320/360/375/390/430/768/1024/1280/1440/1920 × dark/light × AR/EN) | **368/368** — no horizontal overflow, no broken images, no console errors, 10 sections, one H1, language applied, correct hero theme/viewport assets, funnel labels aligned, why logo/cards, 7 LTR chips, carousel controls, 5 timeline stages, CTA artwork, disclosure visible |
| Interactions | **7/7** — next arrow, dots, keyboard, drag/swipe, expand-to-grid + disclosure persists, hero CTA scroll, reduced-motion visibility |
| Geometry probe | **42/42** — why connector anchoring (≤4px from card edges), mobile stubs land on card-centre node dots (≤3px), disclosure settled, 4:3 cards, 320px margins |
| VLM (glm-4.6v) | All sections ACCEPT across desktop AR dark/light, EN, tablet, mobile (viewport captures), 320, 1920 — after falsifying random misfires with objective probes (per site doctrine) |
| Production console | **zero errors** (the dev-only navbar `clip-path` warning is invisible in production) |

**Fixed during QA:** hero headline 3-line wrap at ≥1280 (now exactly 2 lines at every width) · both why variants rendering stacked at ≥1024 (media-query override ordering) · CTA artwork floating hard edges (now edge-anchored) · embla RTL gutter offset (full-bleed viewport + gutter-matching slide padding; cards align to the page grid at every width) · mobile use-case card rhythm · duplicate React keys under the reduced-motion remount.

## 6. FAQ approval status — BLOCKED FOR PRODUCTION

- The five **questions** are approved and published (AR verbatim).
- The **answers are NOT approved**. Candidate answers (the previous live-page copy) live ONLY in `src/data/marketing/dm-faq-staging.ts`, consumed exclusively behind `FAQ_ANSWERS_APPROVED (false) || NODE_ENV !== 'production'`:
  - **Production build:** static numbered question list — no chevrons, no expand affordance, no answers in the DOM (verified in prod HTML), no FAQPage JSON-LD, and the staging file is dead-code-eliminated from the page's client chunk (verified by grep — the answer strings that DO exist in shared chunks come from the pre-existing `digital-marketing.ts` hub data, which this page does not render).
  - **Staging (`next dev`):** full accessible Radix accordion with the candidate answers for interaction review.
- **To publish:** obtain owner approval → flip `FAQ_ANSWERS_APPROVED = true` in `dm-page.tsx` → optionally re-add the FAQPage JSON-LD block in `page.tsx`.

## 7. Interpretations & notes

- **Funnel labels "beside" tiers:** tier 1 spans ~90% of the artwork width, leaving no side room at any viewport — the labels are rendered as glass chips centered on each tier (guaranteed alignment desktop + mobile, per the brief's alignment requirement).
- **"استعرض المزيد من النماذج":** no portfolio route exists and new routes are prohibited — the button performs its advertised action in-place by expanding the carousel to the full four-card grid (all approved examples at once); the carousel controls are then replaced by the grid.
- **Breadcrumb** `خدماتنا` links to the parent hub `/marketing` (EN: "Our Services").
- **EN layer:** faithful translations of the approved AR copy (AR remains the source of truth); existing language-switching behavior untouched.
- The embla `direction` quirk and the CSS ordering bugs are documented inline in the source for future tasks.
