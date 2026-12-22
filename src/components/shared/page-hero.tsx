"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { JanusEmblem } from "@/components/janus/emblem";
import { ServiceVisual } from "./service-visual";
import { AmbientGate, CineHeading, useCine } from "./cinematic";
import { cn } from "@/lib/utils";
import type { L } from "@/lib/i18n";

const easeOut = [0.22, 1, 0.36, 1] as const;

export interface Crumb {
  href: string;
  label: L<string>;
}

/* ============================================================
   janus-v3 — PageHero motion variants.
   ONE shared component, FOUR distinct cinematic sequences
   (owner prompt §6.1: "the same animation may share technical
   utilities, but its visual sequence, direction, timing and
   interaction must be tailored to the page"):
   · rise    — reserved default, legacy masked-line rise
   · orbit   — /about hub: slow halo arc + curtain lines + emblem
               rotating in from -8deg
   · scan    — /services hub: light scan sweep + lines drifting in
               from the reading-start edge + visual scale-settle
   · growth  — /marketing hub: breathing bars + lens-focus lines
               + visual rising with spring
   · calm    — legal pages: quiet, slower curtain, no ambient
   Every sequence degrades to instant visibility under reduced
   motion (useCine) and renders settled without JS.
   ============================================================ */

export type PageHeroMotion = "rise" | "orbit" | "scan" | "growth" | "calm";

/** Inner-page hero: kicker, big headline, copy, breadcrumb, optional visual. */
export function PageHero({
  kicker,
  title,
  copy,
  crumbs,
  visual,
  index,
  motion: motionVariant = "rise",
}: {
  kicker: L<string>;
  title: L<string>;
  copy?: L<string>;
  crumbs: Crumb[];
  visual?: string;
  index?: string;
  motion?: PageHeroMotion;
}) {
  const { tr } = useLang();
  const reduced = useCine();

  /* per-variant sequence configuration */
  const headingTech = motionVariant === "growth" ? "focus" : motionVariant === "scan" ? "drift" : "curtain";
  const headingDelay = motionVariant === "calm" ? 0.2 : 0.15;
  const headingStagger = motionVariant === "calm" ? 0.18 : 0.14;

  const visualMotion =
    motionVariant === "scan"
      ? { initial: { opacity: 0, scale: 1.1 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.05, delay: 0.3, ease: easeOut } }
      : motionVariant === "growth"
        ? { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: 0.35, ease: [0.34, 1.56, 0.64, 1] as const } }
        : motionVariant === "orbit"
          ? { initial: { opacity: 0, rotate: -8, scale: 0.94 }, animate: { opacity: 1, rotate: 0, scale: 1 }, transition: { duration: 1.2, delay: 0.32, ease: easeOut } }
          : { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, delay: 0.35, ease: easeOut } };

  return (
    <section
      className="grain relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40"
      style={{ background: "var(--surface-hero)" }}
    >
      {/* ghost emblem */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[24%] end-[-6%] w-[380px] max-w-[44%] rotate-12 opacity-[0.045]"
      >
        <JanusEmblem variant="mono" className="h-auto w-full" />
      </div>

      {/* janus-v3 ambient layers — decorative, in-view gated,
          self-disabled under reduced motion (globals janus-v3) */}
      {motionVariant === "scan" && (
        <AmbientGate className="jv3-scan pointer-events-none absolute inset-0 z-[1]" />
      )}
      {motionVariant === "orbit" && (
        <AmbientGate className="jv3-orbit pointer-events-none absolute inset-0 z-[1]" />
      )}
      {motionVariant === "growth" && (
        <AmbientGate className="jv3-growth pointer-events-none absolute inset-0 z-[1]">
          <span />
          <span />
          <span />
        </AmbientGate>
      )}

      <div className="container-site relative z-[2]">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mb-10 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-muted-foreground"
        >
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <span key={c.href} className="flex items-center gap-2">
                {i > 0 && (
                  <ChevronRight
                    aria-hidden
                    className="size-3 text-foreground/30 rtl:rotate-180"
                  />
                )}
                {last ? (
                  <span aria-current="page" className="text-gold">
                    {tr(c.label)}
                  </span>
                ) : (
                  <Link href={c.href} className="jv3-link transition-colors hover:text-gold">
                    {tr(c.label)}
                  </Link>
                )}
              </span>
            );
          })}
        </motion.nav>

        <div
          className={cn(
            "grid items-end gap-10",
            visual ? "lg:grid-cols-12" : "",
          )}
        >
          <div className={cn(visual && "lg:col-span-8")}>
            <motion.div
              className="mb-6 flex items-center gap-4"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: easeOut }}
            >
              {index &&
                (motionVariant === "scan" && !reduced ? (
                  <motion.span
                    className="font-display text-sm font-bold text-gold"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.18, ease: [0.34, 1.56, 0.64, 1] as const }}
                  >
                    {index}
                  </motion.span>
                ) : (
                  <span className="font-display text-sm font-bold text-gold">{index}</span>
                ))}
              <span className="kicker text-gold">{tr(kicker)}</span>
              <span aria-hidden className="h-px w-14 bg-gold/50" />
            </motion.div>

            {/* janus-v3 — technique varies per page (curtain / focus /
                drift); split on newlines when the title carries them. */}
            <CineHeading
              lines={tr(title).split("\n").filter(Boolean)}
              technique={headingTech}
              as="h1"
              className="font-display text-4xl font-black leading-[1.1] text-balance sm:text-5xl lg:text-6xl"
              delay={headingDelay}
              stagger={headingStagger}
            />

            {copy && (
              <motion.p
                className="mt-7 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
              >
                {tr(copy)}
              </motion.p>
            )}
          </div>

          {visual && (
            <motion.div
              className="hidden justify-end text-foreground/30 lg:col-span-4 lg:flex"
              initial={reduced ? false : visualMotion.initial}
              animate={visualMotion.animate}
              transition={visualMotion.transition}
            >
              <ServiceVisual visual={visual} className="w-full max-w-[300px]" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
