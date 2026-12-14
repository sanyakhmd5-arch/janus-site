"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import type { L } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { DS_PAGE } from "@/data/services/ds-page";
import { digitalSystems } from "@/data/services/digital-systems";
import {
  CinematicHeroBg,
  CinematicHeroArt,
  SvcHeroBreadcrumb,
  SvcHeroBadge,
} from "@/components/services/cinematic-hero";

/* ============================================================
   Digital Systems — Hero "Hybrid Control Center"
   The JANUS cinematic technology environment: a theme-split
   desktop background (premium data-center depth + connected
   data network) with the transparent 3D dashboard artwork
   floating above it, and the existing Arabic copy on the calm
   right side.
   ============================================================ */

const easeOut = [0.22, 1, 0.36, 1] as const;

const T = {
  eyebrow: { ar: "خدمة نبني", en: "Service · We Build" } as L<string>,
};

/* ============================================================
   Hero — copy column + stage
   ============================================================ */
export function DsHero() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  return (
    <section className="grain relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36" style={{ background: "var(--surface-hero)" }}>
      {/* JANUS cinematic technical environment — theme-split desktop
          background (supplied asset) + bottom blend into the page. */}
      <CinematicHeroBg service="ds" />

      <div className="container-site svc-cine-grid relative z-[2] grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* copy — unified service-hero hierarchy (audit §3.5):
            breadcrumb → service badge/number → heading → description
            → two CTAs. */}
        <div className="svc-cine-copy lg:col-span-5">
          <SvcHeroBreadcrumb
            crumbs={[
              { href: "/", label: UI.home },
              { href: "/services", label: UI.services },
              { href: "/services/digital-systems", label: digitalSystems.shortName },
            ]}
          />

          <SvcHeroBadge num={digitalSystems.num} kicker={T.eyebrow} />

          <h1 className="overflow-hidden font-display text-4xl font-black leading-[1.14] text-balance sm:text-5xl lg:text-[2.9rem]">
            {DS_PAGE.heroLines.map((line, i) => (
              <span key={line.en} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: easeOut }}
                >
                  {tr(line)}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: easeOut }}
          >
            {tr(DS_PAGE.heroDesc)}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: easeOut }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/contact" className="btn-janus active:scale-[0.98]">
              <span className="sweep" aria-hidden />
              {tr(DS_PAGE.heroCtaPrimary)}
            </Link>
            <Link href="#ds-systems" className="btn-janus-ghost active:scale-[0.98]">
              <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 17 17 7" strokeLinecap="round" />
                <path d="M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {tr(DS_PAGE.heroCtaSecondary)}
            </Link>
          </motion.div>
        </div>

        {/* stage — transparent foreground artwork (supplied asset) */}
        <div className="mt-4 sm:mt-8 lg:col-span-7 lg:mt-0">
          <CinematicHeroArt
            art="/images/services/digital-systems/hero-foreground.png"
            alt={{
              ar: "تركيبة فنية ثلاثية الأبعاد لوحة تحكم عمليات ومركز بيانات مترابط على منصة مضيئة",
              en: "3D artwork of an operations dashboard and connected data center on a luminous platform",
            }}
            widthShare="62%"
          />
        </div>
      </div>
    </section>
  );
}
