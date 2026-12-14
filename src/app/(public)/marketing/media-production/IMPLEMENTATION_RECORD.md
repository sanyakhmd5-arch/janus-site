# /marketing/media-production — Implementation Record

**Task:** Complete page redesign per the approved master brief (2026-11-26).
**Status:** Implemented, QA-verified on production. VLM final re-review pending API quota (see §Outstanding).

## Approved page structure (eleven sections, in order)

1. **Hero** — full-bleed cinematic production scene. Theme-split art direction
   (4 dedicated renders: desktop/mobile × dark/light, webp+jpg+png fallbacks),
   breadcrumb «خدماتنا > الإنتاج الإعلامي», H1 with accent highlight
   «يُعزز علامتك.», primary CTA → `/contact`, secondary «شاهد أعمالنا» scrolls
   to `#mp-works` (scroll-margin-top 96px clears the 81px fixed header).
2. **ما هو الإنتاج الإعلامي؟** — editorial spread with the glass video player
   (whatis-player.png) + 4 benefit pills (قصة مؤثرة / محتوى احترافي /
   جودة سينمائية / تأثير أكبر).
3. **خدماتنا في الإنتاج الإعلامي** — six services with their dedicated 3D
   icons; sprocket-edge cards, 26px middle-column editorial stagger
   (≥1024px only).
4. **نماذج من أعمالنا** — works-collage.png showcase with viewfinder brackets
   + five visual-only filter chips (no fake filtering — no real gallery data).
5. **قدراتنا الإنتاجية** — editing-studio artwork in a near-transparent
   monitor-bezel panel + six capability chips (3×2 desktop / 2-col mobile).
6. **مراحل العمل** — five-stage connected timeline (horizontal desktop /
   vertical mobile spine) with progressive line draw + node activation.
7. **متى تحتاج إلى الإنتاج الإعلامي؟** — four 3D scenario illustrations
   (independent page-local copies of the SMM fit assets).
8. **لماذا JANUS في الإنتاج الإعلامي؟** — four INDEPENDENT benefit cards
   (NOT the ring/orb logo network, per brief §13).
9. **ماذا تضيف لعلامتك؟** — glass film-reel artwork + four drawn-check rows.
10. **الأسئلة الشائعة** — five approved questions, accessible accordion;
    answers BLOCKED pending owner approval → visibly-marked pending state
    («قيد الاعتماد»), FAQPage JSON-LD withheld.
11. **الختام (CTA)** — cta-head.png (page-local copy of the DM artwork)
    beside the closing copy; button → `/contact`.

## Content

All Arabic copy is verbatim in `src/data/marketing/mp-page-data.ts`
(EN translation layer preserved for the existing bilingual route behavior).
No invented clients, projects, statistics, testimonials or claims anywhere.

**Flagged transcription notes (preserved verbatim, team decision pending):**
- works.filters[4] «فيديومات تعريفية» — likely intended «فيديوهات تعريفية».
- cap.chips[0] «تسليم بجودة عالية عالية» — optional correction
  «تسليم بجودة عالية».

## Assets (all local, verified)

`/public/marketing/media-production/` — 31 files:
- `hero/` — 4 PNG originals (1672×941 / 941×1672 — supplied at a higher
  resolution than the brief's stated 1429×804 / 804×1429; identical 16:9
  compositions) + webp + jpg optimized variants. Eager (LCP).
- `sections/` — whatis-player (1493×975), works-collage (1536×883),
  capabilities-suite (1535×1024), gain-reel (1183×1084). True RGBA alpha
  (25.9–44.1% transparent) — never flattened.
- `icons/` — 6 svc-* (883–1149px) + 4 why-* (794–1103px). RGBA alpha verified.
- `fit/` — 4 use-case illustrations, independent page-local copies
  (SMM originals untouched).
- `cta/cta-head.png` — page-local copy (DM original untouched).

## Files

- Created: `src/data/marketing/mp-page-data.ts`,
  `src/components/marketing/mp-page.tsx`,
  `src/app/marketing/media-production/mp-page.css` (rewritten),
  `src/app/marketing/media-production/page.tsx` (rewritten: AR/EN metadata,
  canonical, OG/Twitter, Service + BreadcrumbList JSON-LD; FAQPage withheld),
  this record, `scripts/mp_qa.py`, `scripts/mp_section_shots.py`,
  `scripts/mp_verify_assets.py`, `scripts/mp_analyze.py`,
  `scripts/qa-mp/*` (VLM review tooling + shots).
- No shared component, global style, brand asset or other route was modified.

## Animation & interaction decisions

- framer-motion entrances throughout; every section has its own motion
  behavior (hero mask reveal + parallax, artwork scale-in reveals, chip
  stagger, timeline line draw + sequential node activation, drawn checklist
  ticks, accordion chevron).
- Reduced-motion: dedicated `useReducedMotionFixed` gate — animations
  disabled, content instantly visible (QA-verified).
- Works filters are VISUAL-ONLY chips (brief §09: never fake functionality).
- FAQ accordion interactive with the site-standard pending treatment.

## Responsive & theme decisions

- Tested 320/360/375/390/430/768/1024/1280/1440/1920 × dark/light × AR/EN.
- Light mode is an independently designed ivory system (not an inversion).
- Mobile hero: portrait renders, objects upper area, content in the calm
  lower zone — scrim geometry pixel-verified per theme (dark render's busy
  zone extends to ≈70% from top; content block ≈440px tall, crumb starts
  ≈42% from top → flattened 0.74–0.78 veil across the text-top zone in both
  themes, artwork's upper half stays clear).

## Fix log (this delivery round)

1. Mobile hero scrims (both themes) strengthened to measured geometry —
   breadcrumb/headline readability over the film-reel cluster.
2. `#mp-works` scroll-margin-top: 96px — hero secondary CTA target clears
   the fixed header.
3. Cap panel softened (light 0.72 → 0.38 white glass; dark 0.03 → 0.016,
   glow 0.16 → 0.10) — no opaque container behind transparent 3D art.
4. Service card accent line moved under the title as an editorial underline
   (was reading as an unfinished placeholder bar) + accent gradient.
5. Services stagger re-implemented with relative `top` (the shared
   `<Reveal>` leaves inline transforms that silently killed the CSS
   transform-based stagger — verified fixed via DOM geometry).
6. QA suite hardening: image-cache pre-warm + realistic scroll pace
   (600px/90ms programmatic scrolls triggered a Chromium lazy-load race
   that orphaned in-flight fetches — server always 200s; 3× ALL PASS after).

## Outstanding

- **VLM final re-review**: round 2 reviewed 15/34 shots (3 actionable rejects
  — all fixed above); rounds 3+ blocked by vision-API rate limits (429).
  Deterministic pixel/DOM verification stands in. Re-run
  `node scripts/qa-mp/vlm-review.cjs <1-4>` when quota recovers.
- FAQ answers + FAQPage JSON-LD: awaiting owner approval (brief §15).
- Orthography decisions on the two flagged transcriptions (team pick).
