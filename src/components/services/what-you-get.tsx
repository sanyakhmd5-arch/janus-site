"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MagicWand, Gauge, Cpu, ArrowsClockwise } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { WHAT_YOU_GET } from "@/data/services/web-dev-sections";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { JanusEmblem } from "@/components/janus/emblem";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Phosphor icon per group — index-aligned with WHAT_YOU_GET.groups order. */
const GROUP_ICONS = [MagicWand, Gauge, Cpu, ArrowsClockwise];

/** Connector geometry — shared by the glow underlay and the hairline (TL/TR/BL/BR → core). */
const CONNECTORS = ["M17 18 Q40 26 50 50", "M83 18 Q60 26 50 50", "M17 82 Q40 74 50 50", "M83 82 Q60 74 50 50"];

/** Desktop grid placement — TL, TR, BL, BR around the centre core. */
const GROUP_PLACEMENT = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
];

/**
 * What You Get — إيه اللي هتاخده مع موقعك؟
 *
 * Desktop (lg+): hub-and-spoke composition on an equal 3×3 CSS grid —
 *   TOP:    التجربة                الأداء
 *   CENTER: موقعك الجديد / منظومة واحدة متكاملة
 *   BOTTOM: التقنية                الاستمرارية
 * The connector lines live in a stretched SVG layer BEHIND the module
 * grid and BRIGHTEN toward the core when a module is hovered / in view.
 * Each module is an OPEN centered composition — large icon, title
 * directly beneath, the three items below — no generic card framing.
 *
 * Mobile / tablet: the core leads, then the four modules stack (1-col
 * below sm, 2×2 from sm); each activates as it enters the viewport.
 */
export function WhatYouGet() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  /* scenes play only while the grid is on screen (pause offscreen) */
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: "120px" },
    );
    if (gridRef.current) io.observe(gridRef.current);
    return () => io.disconnect();
  }, []);

  /* mobile: the module in view lights up (never :hover-only) */
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.gi);
            if (!Number.isNaN(i)) setHot(i);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    gridRef.current?.querySelectorAll("[data-gi]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      id="what-you-get"
      className="section-pad border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-site">
        <SectionHeader
          index="V"
          kicker={WHAT_YOU_GET.kicker}
          headline={WHAT_YOU_GET.headline}
          copy={WHAT_YOU_GET.copy}
        />

        <div className="relative mx-auto mt-12 max-w-5xl">
          {/* ── Connector lines — behind every module, desktop only.
               Staggered light-up on entry; the hovered / in-view module's
               line brightens toward the core (opacity-based: pathLength
               draw-in is incompatible with non-scaling strokes) ── */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 hidden h-full w-full lg:block"
          >
            {CONNECTORS.map((d, i) => {
              const on = hot === i;
              return (
                <g key={`c-${i}`} fill="none" strokeLinecap="round">
                  {/* soft glow underlay (blue — interaction colour) */}
                  <motion.path
                    vectorEffect="non-scaling-stroke"
                    d={d}
                    stroke="#79A0D8"
                    strokeWidth="7"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: on ? 0.18 : 0.07 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  {/* hairline — brightens toward the core on activation */}
                  <motion.path
                    vectorEffect="non-scaling-stroke"
                    d={d}
                    stroke={on ? "#A9C6E8" : "#79A0D8"}
                    strokeWidth={on ? 1.7 : 1.2}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: on ? 0.8 : 0.35 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    style={{ filter: on ? "drop-shadow(0 0 3px rgba(121,160,216,0.6))" : undefined }}
                  />
                </g>
              );
            })}
          </svg>

          {/* ── The 3×3 stage ── */}
          <div ref={gridRef} className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 lg:gap-7">
            {/* Central core — leads on mobile, centre cell on desktop */}
            <Reveal className="flex h-full items-center justify-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2">
              {/* the official JANUS master logo — transparent, directly on the
                  section background (no circular container — brand rule) */}
              <div className="relative flex w-full max-w-[300px] flex-col items-center px-8 py-9 text-center">
                <JanusEmblem className="size-10" />
                <span className="kicker mt-5 text-gold">
                  {tr(WHAT_YOU_GET.core.kicker)}
                </span>
                <h3 className="mt-3 font-display text-2xl font-black leading-snug">
                  {tr(WHAT_YOU_GET.core.headline)}
                </h3>
              </div>
            </Reveal>

            {/* The four capability groups — centered icon → title → items */}
            {WHAT_YOU_GET.groups.map((group, i) => {
              const Icon = GROUP_ICONS[i];
              const on = hot === i;
              return (
                <Reveal
                  key={group.id}
                  delay={0.08 + i * 0.06}
                  className={cn("h-full", GROUP_PLACEMENT[i])}
                >
                  <article
                    data-gi={i}
                    onMouseEnter={() => setHot(i)}
                    onMouseLeave={() => setHot(null)}
                    onFocus={() => setHot(i)}
                    onBlur={() => setHot(null)}
                    className={cn(
                      "group relative flex h-full flex-col items-center overflow-hidden rounded-[6px] px-6 py-8 text-center transition-all duration-500 sm:px-7",
                      on ? "-translate-y-1" : "translate-y-0",
                    )}
                    style={{
                      background: on
                        ? "radial-gradient(80% 62% at 50% 18%, rgba(43,96,171,0.09) 0%, transparent 76%)"
                        : "radial-gradient(80% 62% at 50% 18%, rgba(43,96,171,0.035) 0%, transparent 76%)",
                    }}
                  >
                    {/* light visual boundary — hairline that wakes with the module */}
                    <span
                      aria-hidden
                      className="absolute inset-x-8 top-0 h-px transition-all duration-700"
                      style={{
                        background: on
                          ? "linear-gradient(90deg, transparent, rgba(43,96,171,0.55), transparent)"
                          : "linear-gradient(90deg, transparent, var(--border), transparent)",
                      }}
                    />
                    {/* hover light sweep */}
                    <span aria-hidden className="sweep-on-hover" />

                    {/* the large centered icon — active = BLUE LIGHT + a
                        meaning-driven micro-behavior per module:
                          wand → sparkles burst (creation)
                          gauge → needle sweep (rising performance)
                          cpu   → trace activity (processing)
                          cycle → continuous rotation (continuity) */}
                    <span aria-hidden className="relative grid place-items-center">
                      <span
                        className="absolute -inset-4 rounded-full transition-opacity duration-700"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(43,96,171,0.22) 0%, transparent 74%)",
                          opacity: on ? 1 : 0,
                        }}
                      />

                      {inView && !reduced && i === 0 && (
                        /* MagicWand — sparkles pop around the wand tip */
                        <>
                          {[[-28, -22], [26, -27], [21, 19], [-20, 17]].map(([sx, sy], k) => (
                            <motion.span
                              key={k}
                              className="absolute size-[5px] rotate-45"
                              style={{
                                left: "50%",
                                top: "50%",
                                marginLeft: sx,
                                marginTop: sy,
                                background: k === 1 ? "#C9A45C" : "#A9C6E8",
                              }}
                              initial={false}
                              animate={
                                on
                                  ? { scale: [0, 1, 0.35], opacity: [0, 1, 0.45] }
                                  : { scale: 0, opacity: 0 }
                              }
                              transition={
                                on
                                  ? { duration: 1.5, repeat: Infinity, delay: k * 0.38, times: [0, 0.35, 1], ease: "easeOut" }
                                  : { duration: 0.25 }
                              }
                            />
                          ))}
                        </>
                      )}

                      {inView && !reduced && i === 1 && (
                        /* Gauge — a speedometer arc sweeps its range around the icon */
                        <svg
                          aria-hidden
                          className="absolute -inset-[26px] overflow-visible"
                          viewBox="0 0 100 100"
                          fill="none"
                        >
                          <path
                            d="M8 60 A42 42 0 1 1 92 60"
                            stroke="rgba(121,160,216,0.22)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          <motion.path
                            d="M8 60 A42 42 0 1 1 92 60"
                            stroke="#A9C6E8"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            initial={false}
                            animate={on ? { pathLength: 1 } : { pathLength: 0 }}
                            transition={on ? { duration: 0.9, ease: EASE } : { duration: 0.3 }}
                            style={{ filter: "drop-shadow(0 0 4px rgba(121,160,216,0.55))" }}
                          />
                          {/* the reading settles as a small gold tick at the end of the sweep */}
                          <motion.circle
                            cx="92"
                            cy="60"
                            r="3"
                            fill="#C9A45C"
                            initial={false}
                            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                            transition={on ? { duration: 0.35, delay: 0.75, ease: EASE } : { duration: 0.2 }}
                            style={{ transformOrigin: "92px 60px" }}
                          />
                        </svg>
                      )}

                      {inView && !reduced && i === 2 && (
                        /* Cpu — a processing pulse walks the trace dots (below the icon) */
                        <span className="absolute left-1/2 top-[calc(50%+36px)] flex -translate-x-1/2 gap-[7px]">
                          {[0, 1, 2].map((k) => (
                            <motion.span
                              key={k}
                              className="size-[4px] rounded-full"
                              style={{ background: k === 2 ? "#C9A45C" : "#79A0D8" }}
                              initial={false}
                              animate={on ? { opacity: [0.2, 1, 0.2] } : { opacity: 0.12 }}
                              transition={
                                on
                                  ? { duration: 1.2, repeat: Infinity, delay: k * 0.3, ease: "easeInOut" }
                                  : { duration: 0.3 }
                              }
                            />
                          ))}
                        </span>
                      )}

                      <motion.span
                        aria-hidden
                        className="relative grid place-items-center"
                        initial={false}
                        animate={
                          on && i === 3 && !reduced
                            ? { rotate: 360 }
                            : { rotate: 0 }
                        }
                        transition={
                          on && i === 3 && !reduced
                            ? { duration: 9, repeat: Infinity, ease: "linear" }
                            : { duration: 0.4, ease: "easeOut" }
                        }
                      >
                        <Icon
                          weight={on ? "fill" : "duotone"}
                          className={cn(
                            "relative size-[50px] transition-colors duration-500 sm:size-[56px] lg:size-[60px]",
                            on
                              ? "text-[var(--motion-blue)] drop-shadow-[0_0_16px_rgba(121,160,216,0.45)]"
                              : "text-foreground/45 group-hover:text-foreground/70",
                          )}
                        />
                      </motion.span>
                    </span>

                    {/* title directly beneath the icon */}
                    <h3 className="relative mt-5 font-display text-xl font-black leading-snug">
                      {tr(group.title)}
                    </h3>

                    {/* the three items below */}
                    <ul className="relative mt-5 space-y-2.5">
                      {tr(group.items).map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-center gap-2.5 text-sm font-semibold text-muted-foreground"
                        >
                          <span
                            aria-hidden
                            className="size-1.5 shrink-0 rotate-45 bg-gold/70"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* controlled marker under the active module */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute bottom-0 h-0.5 rounded-full bg-gold transition-all duration-500",
                        on ? "w-10 opacity-90" : "w-0 opacity-0",
                      )}
                      style={{ boxShadow: on ? "0 0 10px rgba(201,164,92,0.5)" : undefined }}
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
