# JANUS — جانوس

> **منظورانِ. اتجاهٌ واحد.** — Two perspectives. One direction.

JANUS is a bilingual (Arabic-first RTL / English LTR) digital-agency website built with **Next.js 15 (App Router)**, **Prisma** (SQLite by default), **Tailwind CSS** and **framer-motion**. This archive contains the complete, tested source of the site including the *cinematic motion experience* (janus-v3): per-page hero sequences, section motion, micro-interactions, gentle page transitions — and the restored artwork on `/about/story` and `/about/mission`.

---

## 1 · Requirements

| Tool | Version used |
| --- | --- |
| Node.js | ≥ 20 (24 recommended) |
| **Bun** (preferred runner) | ≥ 1.1 — `npm` works too |
| A C compiler / prebuilt binaries | for `sharp` (image optimization) |

## 2 · Installation

```bash
# 1) install dependencies
bun install            # or: npm install

# 2) environment
cp .env.example .env   # then edit DATABASE_URL / NEXT_PUBLIC_SITE_URL

# 3) database (SQLite file at db/custom.db)
bunx prisma generate
bunx prisma migrate deploy     # applies prisma/migrations/*
#   (a fresh DB is created automatically on first run)

# 4) run
bun run dev           # development  → http://localhost:3000
bun run build && bun run start   # production build
```

> `db/custom.db` is intentionally **not** shipped. On first `migrate deploy`
> a clean database is created; visiting `/admin` then shows the
> “create the first admin account” setup screen (required first step —
> the first login will also enforce a password change).

## 3 · Project structure

```
src/
  app/               # Next.js App Router
    (public)/        # every public route (home, about/*, services/*,
                     #   marketing/*, packages, contact, privacy, terms)
    admin/           # dashboard (login-protected, noindex)
    api/             # /api/contact (honeypot + rate limit), /api/admin/*
  components/        # shared + per-page components
    shared/          # PageHero, Reveal, cinematic.tsx (janus-v3 toolkit),
                     #   CountUp, Faq, CtaSection …
  data/              # all copy/labels (bilingual { ar, en } objects)
  lib/               # i18n, seo, auth, reveal-observer, site config
prisma/              # schema + migrations (users, sessions, audit, leads…)
public/              # brand logos, page artwork, service visuals, images/
  images/janus/      # contact hero + 18 client avatars (AI placeholders —
                     #   replaceable with real photos, same filenames)
docs/                # project documentation
```

## 4 · The motion system (janus-v3)

Built **without new dependencies** on top of the two existing layers
(framer-motion + the shared IntersectionObserver in `src/lib/reveal-observer.ts`):

- `src/components/shared/cinematic.tsx` — reusable primitives:
  `CineHeading` (3 heading techniques), `CineImage` (masked image reveal),
  `Stagger`/`StaggerItem`, `AmbientGate` (in-view-gated ambient layers)
- `janus-v3` block in `src/app/globals.css` — ambient hero layers
  (`jv3-scan` / `jv3-orbit` / `jv3-growth`), micro-interaction utilities
  (`jv3-card`, `jv3-link`, `jv3-icon`), global focus-visible polish,
  the page-transition fade, and the full reduced-motion kill-switch
- `src/app/(public)/template.tsx` — one short fade on client-side
  navigation only (direct loads render settled)
- Every hero has its own sequence (orbit/scan/growth/calm on hub pages;
  narrative/purpose/target on the about pages; bespoke heroes elsewhere)

Everything degrades safely: **no JS, SSR and `prefers-reduced-motion`
visitors always see fully-visible content.**

## 5 · Image optimization note

`next.config.ts` intentionally serves **WebP only** (`formats: ["image/webp"]`)
and caps `deviceSizes` at 1920. AVIF was removed because its encoder takes
24–33 s on this artwork at large widths, which exceeded the production
gateway timeout and broke the story/mission images on cold cache.

## 6 · Deployment

The site is a standard Next.js standalone build:

```bash
bun run build        # output: .next/standalone (output: "standalone")
node .next/standalone/server.js   # PORT / HOSTNAME env vars honored
```

Set `NEXT_PUBLIC_SITE_URL` to the final domain **before building**
(canonical/OG/JSON-LD/sitemap all derive from it).

## 7 · Credits & data notes

- All 18 testimonials are rendered verbatim as supplied by the site owner
  (authenticity/authorization is the owner’s responsibility to confirm).
- The contact hero + avatars under `public/images/janus/` are AI-generated
  placeholders (documented) — replace with real client photos using the
  same filenames and rebuild.
- WhatsApp display number and link are rendered exactly as supplied by the
  owner (a mismatch between the two is documented, not silently changed).
