"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { WD_HERO } from "@/data/services/web-dev-sections";
import { webDevelopment } from "@/data/services/web-development";
import { UI } from "@/data/ui";
import { Magnetic } from "@/components/shared/magnetic";
import {
  CinematicHeroBg,
  CinematicHeroArt,
  SvcHeroBreadcrumb,
  SvcHeroBadge,
} from "@/components/services/cinematic-hero";

/**
 * WD Hero — premium cinematic technology environment.
 *
 * The hero keeps its existing section, grid, copy column, CTAs and
 * height. The visual composition is the supplied JANUS cinematic
 * asset set: a theme-split desktop background (luminous globe +
 * data-center depth) with the transparent 3D web-development
 * artwork floating above it on the left, and the existing Arabic
 * copy on the calm right side.
 *
 * Reduced motion: everything renders fully assembled, no animation.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function WdHero() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const d = (s: number) => (reduced ? 0 : s);

  return (
    <section
      aria-label={tr({ ar: "المقدمة", en: "Introduction" })}
      className="relative overflow-hidden"
      style={{ background: "var(--hero-bg)" }}
    >
      {/* JANUS cinematic technical environment — theme-split desktop
          background (supplied asset) + bottom blend into the page.
          The old CSS-grid/vignette backdrop is retired with it. */}
      <CinematicHeroBg service="wd" />

      <div className="container-site svc-cine-grid relative z-[2] grid min-h-svh items-center gap-14 pb-28 pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-28">
        {/* ══ Content column — unified service-hero hierarchy (audit §3.5):
            breadcrumb → service badge/number → heading → description
            → two CTAs. The gold sub-line stays directly under the H1 as
            part of the heading group (page-specific approved copy). ══ */}
        <div className="svc-cine-copy lg:col-span-5">
            <SvcHeroBreadcrumb
              crumbs={[
                { href: "/", label: UI.home },
                { href: "/services", label: UI.services },
                { href: "/services/web-development", label: webDevelopment.shortName },
              ]}
            />
            <SvcHeroBadge num={webDevelopment.num} kicker={WD_HERO.kicker} />

          <motion.h1
            initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: d(0.22), ease: EASE }}
            className="mt-6 font-display text-[2.6rem] font-black leading-[1.08] sm:text-6xl lg:text-[3.6rem] xl:text-6xl"
          >
            {tr(WD_HERO.h1)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d(0.34), ease: EASE }}
            className="mt-4 font-display text-xl font-bold leading-snug text-gold-grad sm:text-2xl"
          >
            {tr(WD_HERO.sub)}
          </motion.p>

          {/* thin tag strip below the heading (round-two §5.1.1):
              مواقع · متاجر · منصات · أنظمة */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: d(0.42), ease: EASE }}
            className="wd-tags"
            aria-label={tr({ ar: "أنواع ما نبنيه", en: "What we build" })}
          >
            {WD_HERO.tags.map((t, i) => (
              <Fragment key={t.ar}>
                <li className="wd-tags__item" style={{ ["--i" as string]: String(i) }}>
                  {tr(t)}
                </li>
                {i < WD_HERO.tags.length - 1 && (
                  <li className="wd-tags__sep" aria-hidden="true" />
                )}
              </Fragment>
            ))}
          </motion.ul>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d(0.44), ease: EASE }}
            className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(WD_HERO.copy)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: d(0.56), ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            {/* primary CTA — magnetic pull + breathing halo + slow border light */}
            <Magnetic>
              <span className="relative inline-flex">
                <span aria-hidden className="cta-halo" />
                <Link href="/contact" className="btn-janus active:scale-[0.98]">
                  <span className="sweep" aria-hidden />
                  {tr(WD_HERO.ctaPrimary)}
                </Link>
                {!reduced && <span aria-hidden className="btn-light-ring" />}
              </span>
            </Magnetic>
            <Link href="#showcase" className="btn-janus-ghost active:scale-[0.98]">
              {tr(WD_HERO.ctaSecondary)}
            </Link>
          </motion.div>
        </div>

        {/* ══ Visual column — transparent foreground artwork (supplied
            asset) floating over the cinematic background ══ */}
        <div className="lg:col-span-7">
          <CinematicHeroArt
            art="/images/services/web-development/hero-foreground.png"
            alt={{
              ar: "تركيبة فنية ثلاثية الأبعاد لنافذة متصفح وهاتف ولوحة برمجة على منصة زجاجية مضيئة داخل بيئة بنية رقمية",
              en: "3D artwork of a browser window, phone and code panel on a luminous glass platform",
            }}
            widthShare="62%"
          />
        </div>
      </div>
    </section>
  );
}
