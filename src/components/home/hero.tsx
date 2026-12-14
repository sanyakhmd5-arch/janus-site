"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { HERO } from "@/data/home";
import { HeroVisual } from "./hero-visual";

const easeOut = [0.22, 1, 0.36, 1] as const;

/* Deterministic dust — extremely subtle atmosphere, upper ⅔ of the
   stage. Fixed array keeps SSR/client markup identical. */
const DUST: Array<{
  x: number;
  y: number;
  s: number;
  op: number;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
  gold?: boolean;
}> = [
  { x: 6, y: 18, s: 2, op: 0.2, dur: 14, delay: 0, dx: 5, dy: -12, gold: true },
  { x: 11, y: 42, s: 1.5, op: 0.14, dur: 17, delay: 2, dx: -4, dy: -9 },
  { x: 15, y: 9, s: 1, op: 0.12, dur: 12, delay: 5, dx: 3, dy: -7 },
  { x: 19, y: 64, s: 2.5, op: 0.1, dur: 19, delay: 1, dx: -6, dy: -14 },
  { x: 24, y: 28, s: 1.5, op: 0.16, dur: 15, delay: 7, dx: 4, dy: -10, gold: true },
  { x: 29, y: 12, s: 1, op: 0.1, dur: 11, delay: 3, dx: -3, dy: -6 },
  { x: 33, y: 52, s: 2, op: 0.12, dur: 18, delay: 6, dx: 6, dy: -11 },
  { x: 38, y: 22, s: 1, op: 0.13, dur: 13, delay: 9, dx: -5, dy: -8, gold: true },
  { x: 42, y: 70, s: 1.5, op: 0.09, dur: 20, delay: 2, dx: 4, dy: -13 },
  { x: 47, y: 8, s: 2, op: 0.15, dur: 16, delay: 4, dx: -4, dy: -9 },
  { x: 52, y: 38, s: 1, op: 0.11, dur: 12, delay: 8, dx: 3, dy: -7, gold: true },
  { x: 57, y: 16, s: 1.5, op: 0.14, dur: 15, delay: 1, dx: -6, dy: -10 },
  { x: 61, y: 58, s: 1, op: 0.1, dur: 17, delay: 5, dx: 5, dy: -8 },
  { x: 66, y: 30, s: 2, op: 0.13, dur: 14, delay: 10, dx: -4, dy: -12, gold: true },
  { x: 70, y: 11, s: 1, op: 0.12, dur: 13, delay: 6, dx: 4, dy: -6 },
  { x: 74, y: 47, s: 1.5, op: 0.1, dur: 19, delay: 3, dx: -5, dy: -14 },
  { x: 79, y: 24, s: 1, op: 0.13, dur: 12, delay: 7, dx: 3, dy: -8 },
  { x: 83, y: 62, s: 2, op: 0.11, dur: 18, delay: 9, dx: -6, dy: -10, gold: true },
  { x: 87, y: 15, s: 1.5, op: 0.15, dur: 15, delay: 2, dx: 4, dy: -9 },
  { x: 91, y: 40, s: 1, op: 0.12, dur: 16, delay: 11, dx: -3, dy: -11 },
  { x: 95, y: 26, s: 2, op: 0.14, dur: 14, delay: 4, dx: 5, dy: -8, gold: true },
  { x: 9, y: 78, s: 1, op: 0.08, dur: 18, delay: 8, dx: -4, dy: -10 },
  { x: 63, y: 84, s: 1.5, op: 0.07, dur: 20, delay: 5, dx: 5, dy: -12 },
  { x: 89, y: 74, s: 1, op: 0.08, dur: 17, delay: 12, dx: -4, dy: -9 },
];

export function Hero() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const lines = tr(HERO.headline);

  const stage = (delay: number, distance = 26) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: distance, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1, delay, ease: easeOut },
        };

  return (
    <section
      className="grain relative flex min-h-svh flex-col justify-center overflow-hidden"
      style={{ background: "var(--hero-bg)" }}
      aria-label="JANUS — Two perspectives, one direction"
    >
      {/* ── architectural backdrop ─────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* structural hairlines — the quiet architecture */}
        <motion.div
          className="container-site absolute inset-0"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.4 }}
        >
          <span className="absolute inset-y-0 left-12 w-px bg-foreground/[0.09] lg:block" />
          <span className="absolute inset-y-0 right-12 w-px bg-foreground/[0.09] lg:block" />
          <span className="absolute inset-x-0 top-[79%] h-px bg-foreground/[0.07]" />
        </motion.div>

        {/* atmosphere — extremely subtle drifting dust */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.8 }}
        >
          {DUST.map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={
                {
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.s,
                  height: p.s,
                  background: p.gold
                    ? "rgba(201,164,92,1)"
                    : "rgba(245,242,234,1)",
                  "--p-op": p.op * 1.35,
                  "--p-dx": `${p.dx}px`,
                  "--p-dy": `${p.dy}px`,
                  animation: `hero-drift ${p.dur}s ease-in-out ${p.delay}s infinite`,
                  opacity: p.op * 1.35,
                } as React.CSSProperties
              }
            />
          ))}
        </motion.div>

        {/* vignette + bottom blend into the next section */}
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-vignette)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-edge-fade)" }}
        />
      </div>

      {/* ── the composition ────────────────────────────────────── */}
      <div className="container-site relative z-[2] grid flex-1 grid-cols-1 items-center gap-10 pb-16 pt-24 sm:gap-12 lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-20 xl:gap-10">
        {/* content side */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          {/* brand label */}
          <motion.div
            className="mb-6 flex items-center gap-4"
            {...stage(0.5, 18)}
          >
            <span aria-hidden className="h-px w-10 shrink-0 bg-gold/60" />
            <span
              dir="ltr"
              className="flex items-center gap-3 font-sans text-[10.5px] font-bold uppercase leading-none tracking-[0.24em] text-foreground/55"
            >
              {HERO.descriptors.map((d, i) => (
                <span key={d} className="flex items-center gap-3">
                  {d}
                  {i < HERO.descriptors.length - 1 && (
                    <span
                      aria-hidden
                      className="size-[3px] rounded-full bg-gold/80"
                    />
                  )}
                </span>
              ))}
            </span>
          </motion.div>

          {/* headline — Cairo Bold; the second line carries the gold */}
          <h1 className="font-display text-[2.65rem] font-bold leading-[1.2] sm:text-6xl sm:leading-[1.16] lg:text-[3.5rem] lg:leading-[1.18] xl:text-[4rem] xl:leading-[1.16]">
            {lines.map((line, i) => (
              <span
                key={i}
                className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
              >
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.15,
                    delay: 0.65 + i * 0.16,
                    ease: easeOut,
                  }}
                >
                  {i === lines.length - 1 ? (
                    <span className="text-gold-grad">{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* supporting copy */}
          <motion.p
            className="mt-7 max-w-[33rem] text-pretty text-base leading-8 text-foreground/75 sm:text-lg sm:leading-9"
            {...stage(1.05)}
          >
            {tr(HERO.copy)}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            {...stage(1.2)}
          >
            <Link href="/contact" className="btn-hero-gold">
              <span className="sweep" aria-hidden />
              {tr(HERO.ctaPrimary)}
            </Link>
            <Link href="/services" className="btn-hero-ghost">
              {tr(HERO.ctaSecondary)}
            </Link>
          </motion.div>

          {/* secondary brand statement — mobile position */}
          <motion.div
            className="mt-10 flex items-center justify-center gap-4 lg:hidden"
            {...stage(1.35, 14)}
          >
            <span aria-hidden className="h-px w-8 bg-foreground/20" />
            <span
              dir="ltr"
              className="font-sans text-[10px] font-bold uppercase leading-none tracking-[0.3em] text-foreground/45"
            >
              {HERO.tagline}
            </span>
            <span aria-hidden className="h-px w-8 bg-foreground/20" />
          </motion.div>
        </div>

        {/* visual side — the JANUS symbol is the hero (bleeds outward) */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:-me-4 xl:-me-12">
          <HeroVisual ready />
        </div>
      </div>

      {/* ── bottom anchor — the brand statement ──
          balances the navbar, grounds the composition */}
      <motion.div
        className="absolute inset-x-0 bottom-7 z-[2] hidden justify-center lg:flex"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 1.2, ease: easeOut }}
      >
        <div className="flex items-center gap-5">
          <span aria-hidden className="h-px w-14 bg-foreground/20" />
          <span
            dir="ltr"
            className="font-sans text-[10.5px] font-bold uppercase leading-none tracking-[0.32em] text-foreground/50"
          >
            {HERO.tagline}
          </span>
          <span aria-hidden className="h-px w-14 bg-foreground/20" />
        </div>
      </motion.div>
    </section>
  );
}
