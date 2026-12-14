# JANUS Homepage — Complete Redesign · Implementation Record

**Task**: «JANUS | إعادة تصميم الصفحة الرئيسية بالكامل» — Homepage Complete Redesign
**Date**: 2026-11-27 · **Route**: `/` only · **Status**: DELIVERED — production-verified

---

## 1. What changed

The homepage was fully rebuilt (content, structure, visual identity, UX, motion).
Every other route, the header, the footer, the routing system, the contact form,
WhatsApp links and social links are untouched.

| File | Change |
|---|---|
| `src/app/page.tsx` | Rewritten — renders the new page, imports the scoped CSS. Metadata preserved verbatim (brief §9). |
| `src/components/pages/home-page.tsx` | NEW — the full page (9 section components + gated testimonials carousel). |
| `src/app/home-page.css` | NEW — all styles, fully isolated under the `.janus-home` root (base = light ice-blue, `.dark` = navy; the brief §3 exact palette as scoped tokens). |
| `src/data/home-page.ts` | NEW — bilingual content (AR verbatim from the brief + EN mirror layer). |
| `public/images/home/` | NEW — 17 supplied assets (logo kept as the single `/brand/` master). |
| 5 PNG assets | **Losslessly re-encoded** (pixel-identical, verified by raw-byte hash) — see §5. |

Old homepage components (`src/components/home/*`) are now unreferenced and left in place (not deleted — least-invasive rollback path). `src/data/home.ts` stays: the shared `cta-section` (used by services/marketing/about/packages pages) imports `FINAL_CTA` from it.

## 2. Sections built (brief §4 order)

1. **Hero** — theme-split full-bleed art (4 supplied renders: desktop/mobile × dark/light, `<picture>` + `.dark` CSS pick, breakpoint 768px, eager + `fetchpriority="high"`). Desktop: artwork left / text right (calm half), min-height 660px, 42px headline with gradient second line, 48px CTAs. Mobile: artwork block in-flow on top, text BELOW on the solid page background (guaranteed contrast), ~800px+ natural height, 28px headline, 14px body. Delicate scrims (per-theme), verified by pixel measurement: text-zone contrast ≈ 17:1 typical, ≥ 5.9:1 worst-spot (AA pass).
2. **Three pillars** (التقنية/التسويق/الإبداع) — glass cards overlapping the hero bottom (-84px) on desktop; compact 3-card row on mobile. AR copy verbatim.
3. **Services** `#services` — 5 linked cards (bento 3+2 desktop, 2-col tablet, 1-col mobile) with the 5 supplied service artworks, ordinal indexes, hover lift + arrow slide. All 5 routes verified 200 before use.
4. **About JANUS** — text right / workspace artwork left (desktop), floating glass chips, «تعرّف علينا» → `/about`.
5. **Why JANUS** — 4 cards, alternating image sides, 4 distinct supplied artworks, 2×2 desktop / vertical mobile.
6. **Global reach** — deep-navy interlude band in both themes, glowing globe artwork, animated SVG connection arcs (dash-flow), endpoint nodes (pulse), travelling light dots (CSS `offset-path`), orbit ring, scroll parallax. **No city names, no flags, no numbers** — abstract reach, per the honesty rules.
7. **Testimonials** — **GATED & HIDDEN**: `HOME_TESTIMONIALS` ships empty, so the section renders NOTHING (no empty cards, no dummy reviewers). The full RTL carousel per the brief's spec (5s auto-advance, 3/2/1 responsive, swipe, prev/next + play/pause ≥44px, pause on hover/focus/drag/hidden-tab, reduced-motion = no autoplay, single-item = no controls, no DOM clones, timer cleanup) is implemented and activates only when approved entries are added to the data file. **Its interactive behavior is therefore currently untested against real data** — verify when testimonials are approved.
8. **Process** — 5 HTML steps (RTL right→left, 01–05 ordinals) + the supplied RTL journey artwork as a desktop-only band (lens right / rocket left as supplied; hidden <768px where a 99px-tall strip would be illegible). Desktop connector line + mobile vertical spine.
9. **Final CTA** — wide gradient card, workstation artwork, primary → `/contact`, secondary «تحدث مع فريقنا» → the site's verified WhatsApp (`wa.me/201127214631`, footer-verified, no invented numbers).
10. **Footer blend strip** — gentle gradient from the page palette into the untouched site footer background.

## 3. Honesty gates (brief «قواعد الصدق والبيانات»)

- Partners section: **deleted** (never built). Stats/numbers section: **deleted**.
- No invented metrics, growth claims, client names, avatars, or star ratings anywhere.
- Testimonials hidden entirely (see §2.7). Service images are described in alt text as *illustrative artwork*, never as executed client work.
- Ordinals only (pillar none, service indexes 01–05, process steps 01–05).

## 4. Motion & interaction

Framer Motion entrances (staggered hero, whileInView reveals via the site's `Reveal`), hero + globe parallax (desktop-only, disabled under `prefers-reduced-motion`), hover states on all cards/buttons, smooth-scroll to `#services` with 96px fixed-header clearance. Global reduced-motion freeze in the scoped CSS (travelling dots hidden, all animations/transitions neutralized). No scroll hijacking, no layout shift, no new libraries.

## 5. Engineering findings (important for future tasks)

1. **sharp/libavif AVIF deadlock**: the original encodings of 5 supplied PNGs (about-workspace, why-team, why-strategy, why-speed, global-globe) deterministically HUNG the Next image optimizer at specific widths (256/640) when the client negotiated AVIF — requests never resolved (broken images). WebP was unaffected. **Fix**: lossless PNG re-encode (pixels verified identical by raw-byte hash) → all 102 (image × width) combos now return 200 in ~0.1–0.5s on production.
2. **Dev-server poison state**: a URL whose optimization hangs stays hung until the dev server restarts (memoized pending promise) — cache clears do NOT fix it. Restart required after fixing asset bytes.
3. **Screenshot methodology** (re-confirmed): full-page captures catch `whileInView` mid-flight and orphan lazy-loads; per-section settled element shots (scroll → wait images complete → settle → capture) are the reliable review input. The fixed navbar appears at section-tile tops — a capture artifact, not an overlap.
4. Hero screenshot clip quirk: pass an explicit `clip=` (viewport box) — and never reuse the `h` loop variable for `scrollHeight` inside a nested theme loop.

## 6. QA summary (all on PRODUCTION :3000)

- **Responsive sweep** — 12 configs (320/390/768/1440 × dark/light × AR + EN spot): zero horizontal overflow, zero broken images, single H1, correct hero variant per breakpoint+theme. FAST-CHECKS PASS.
- **Interactions** — 24/24 PASS: hero CTAs (navigate + smooth-scroll), 5 service links (correct order/hrefs), about button, CTA buttons + WhatsApp (verified number, new tab, noopener), theme toggle (art swaps), language switch (lang/dir/EN content), mobile menu, alt coverage, console clean (only the pre-existing sitewide navbar clip-path warning), reduced-motion (nothing stuck invisible, dots hidden).
- **AVIF matrix** — 102/102 combos 200 on production.
- **Routes** — 20/20 sibling routes 200 direct + via Caddy :81 gateway (header/footer/shared components untouched).
- **VLM visual review** — multi-round (dev iterations + final production): heroes CONFIRMED ×4 (dark/light × desktop/mobile), full desktop dark page CONFIRMED (all sections render, artwork visible, no debug badges). Earlier round rejects were either fixed (mobile hero structure, dark-theme artwork stages, glass-card contrast, ghost button, scrim strength) or objectively disproven as capture artifacts (element-shot clipping, "missing" sections, pillar cropping — DOM-verified zero overflow).
- **Deliverable screenshots** — `download/home-redesign/` (24 production captures: the 8 required by brief §11.5 + tablet + EN + 320px).

## 7. Outstanding / notes for the owner

- **Testimonials**: add approved entries to `HOME_TESTIMONIALS` (`src/data/home-page.ts`) to publish the section; then QA the carousel with real data.
- **Preview files**: `preview-dark.html` / `preview-light.html` were not attached to the sandbox — the implementation follows the written master brief (which fully specifies the design). The preview alert bar, temp footer and empty-testimonials placeholder were never copied.
- **Process artwork on mobile**: hidden by design (see §2.8); can be re-enabled with a vertical variant if a mobile-specific asset is supplied.
- The asset-table `logo-mark-transparent.png` was downloaded and verified **byte-identical (MD5 c6c1edc3…)** to the project master; the page references only `/brand/logo-mark-transparent.png` (single source of truth), and the duplicate copy was removed.
