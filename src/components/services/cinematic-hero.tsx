"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLang, type L } from "@/lib/i18n";
import "./cinematic-hero.css";

/* ============================================================
   JANUS cinematic service hero — shared pieces for the three
   enhanced service pages (mobile-app-development, web-development,
   digital-systems).

   The hero keeps its existing section, grid, copy column, buttons
   and height — these pieces only swap the VISUAL composition:
   · <CinematicHeroBg/>  theme-split desktop background layers +
                        bottom blend (placed right after the
                        section opening, replacing the old
                        decorative CSS/SVG background)
   · <CinematicHeroArt/> the transparent foreground PNG (placed
                        inside the existing stage column, replacing
                        the old React-built artwork).

   Audit §3.3: the authorship credit no longer lives beside the
   artwork — it moved to the shared footer as discreet HTML text.
   Audit §3.5: <SvcHeroBreadcrumb/> + <SvcHeroBadge/> standardize
   the information hierarchy of the three heroes —
   breadcrumb → service badge/number → heading → description → CTAs
   — while every page keeps its own approved number and label.
   ============================================================ */

const EASE = [0.22, 1, 0.36, 1] as const;

export type SvcCrumb = { href: string; label: L<string> };

/** Shared hero breadcrumb — same markup/spacing on the three service
     heroes (audit §3.5, structure step 1). */
export function SvcHeroBreadcrumb({ crumbs }: { crumbs: SvcCrumb[] }) {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  return (
    <motion.nav
      aria-label="Breadcrumb"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mb-9 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-muted-foreground"
    >
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <span key={c.href} className="flex items-center gap-2">
            {i > 0 && <ChevronLeft aria-hidden className="size-3 text-foreground/30 rtl:rotate-180" />}
            {last ? (
              <span aria-current="page" className="text-gold">
                {tr(c.label)}
              </span>
            ) : (
              <Link href={c.href} className="transition-colors hover:text-gold">
                {tr(c.label)}
              </Link>
            )}
          </span>
        );
      })}
    </motion.nav>
  );
}

/** Shared numbered service badge — structure step 2 (audit §3.5).
     Every page passes its OWN approved number and label. */
export function SvcHeroBadge({
  num,
  kicker,
}: {
  num: string;
  kicker: L<string>;
}) {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="mb-6 flex items-center gap-4"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
    >
      <span className="font-display text-sm font-bold text-gold">{num}</span>
      <span aria-hidden className="h-3.5 w-px bg-gold/40" />
      <span className="kicker text-gold">{tr(kicker)}</span>
      <span aria-hidden className="h-px w-14 bg-gold/50" />
    </motion.div>
  );
}

export function CinematicHeroBg({ service }: { service: "mad" | "wd" | "ds" }) {
  return (
    <>
      <div aria-hidden className={`svc-cine__bg svc-cine__bg--dark svc-cine__bg--${service}-dark`} />
      <div aria-hidden className={`svc-cine__bg svc-cine__bg--light svc-cine__bg--${service}-light`} />
      <div aria-hidden className="svc-cine__blend" />
    </>
  );
}

export function CinematicHeroArt({
  art,
  alt,
  /** share of the hero width the artwork layer occupies on desktop */
  widthShare = "55%",
}: {
  art: string;
  alt: L<string>;
  widthShare?: string;
}) {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  return (
    <figure
      className="svc-cine__art"
      style={{ "--svc-art-w": widthShare } as React.CSSProperties}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        className="flex w-full flex-col items-center"
      >
        {/* Top-of-page hero art: eager, high priority, dimensions
            reserved to prevent layout shift (spec §6). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="svc-cine__img"
          src={art}
          alt={tr(alt)}
          width={1536}
          height={1024}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>
    </figure>
  );
}
