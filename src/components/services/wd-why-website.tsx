"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Target, ShieldCheck, Users, SlidersHorizontal } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { WD_WHY_WEBSITE } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Phosphor icon per pillar — index-aligned with WD_WHY_WEBSITE.pillars order. */
const PILLAR_ICONS = [Target, ShieldCheck, Users, SlidersHorizontal];

/**
 * Why Website Matters — central statement + interactive feature pillars.
 * OPEN layout (no card framing): each pillar is a centered column —
 * mono number, LARGE duotone icon, title directly beneath, description
 * below — separated from its neighbours only by light visual boundaries
 * and a soft hover region.
 * Desktop: hovering / focusing a pillar highlights that concept in the
 * centre. Mobile: the centre leads, then pillars stack — the one in view
 * activates. Never :hover-only.
 */
export function WdWhyWebsite() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  /* scenes play only while the section is on screen (pause offscreen) */
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: "120px" },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  /* mobile: activate the pillar in view (scroll-based activation) */
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            if (!Number.isNaN(i)) setActive(i);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    sectionRef.current?.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  const pillars = WD_WHY_WEBSITE.pillars;

  /* scoped keyframe — the tracking reticle's slow rotation */
  const RETICLE_KF = "wd-reticle-kf";

  /** corner placement — TL, TR, BL, BR (RTL mirrors automatically via grid order) */
  const placement = [
    "lg:col-start-1 lg:row-start-1",
    "lg:col-start-3 lg:row-start-1",
    "lg:col-start-1 lg:row-start-3",
    "lg:col-start-3 lg:row-start-3",
  ];

  return (
    <section id="why-website" className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <style>{`
        @keyframes ${RETICLE_KF} { to { transform: rotate(360deg); } }
        .wd-reticle { animation: ${RETICLE_KF} 11s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .wd-reticle { animation: none; } }
      `}</style>
      <div className="container-site">
        <SectionHeader
          index="III"
          kicker={WD_WHY_WEBSITE.kicker}
          headline={WD_WHY_WEBSITE.headline}
          align="center"
        />

        <div ref={sectionRef} className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:grid-rows-3 lg:gap-8">
          {/* centre panel — mobile: first (spans 2 cols); desktop: middle cell */}
          <Reveal className="sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2">
            <div
              className="relative flex h-full min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-[4px] border px-8 py-10 text-center"
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
                boxShadow: "0 30px 70px -40px rgba(2,8,20,0.5)",
              }}
            >
              {/* soft blue illumination breathing inside the central panel */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 50% 32%, rgba(43,96,171,0.10) 0%, transparent 70%)",
                }}
              />
              {/* light sweep — re-crosses the panel whenever the focus changes */}
              {!reduced && (
                <motion.span
                  key={`sweep-${active}`}
                  aria-hidden
                  initial={{ x: "-130%" }}
                  animate={{ x: "230%" }}
                  transition={{ duration: 1.3, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/3"
                  style={{
                    background:
                      "linear-gradient(100deg, transparent 0%, rgba(121,160,216,0.13) 50%, transparent 100%)",
                  }}
                />
              )}
              {/* active pillar ghost number behind the statement */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[9rem] font-black leading-none text-gold/[0.07] sm:text-[11rem]"
                key={`ghost-${active}`}
              >
                {tr(WD_WHY_WEBSITE.pillars[0].title).slice(0, 0)}
              </span>
              <span
                aria-hidden
                className="absolute inset-x-8 top-8 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(22,140,255,0.4), transparent)" }}
              />
              <p className="relative font-display text-2xl font-black leading-snug text-balance sm:text-3xl">
                {tr(WD_WHY_WEBSITE.headline)}
              </p>
              <p className="relative mt-4 max-w-md text-pretty text-[15px] leading-8 text-muted-foreground">
                {tr(WD_WHY_WEBSITE.centralBottom)}
              </p>
              {/* active keyword chip */}
              <motion.span
                key={active}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative mt-7 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold/[0.08] px-4 py-1.5"
              >
                <span className="text-[13px] font-bold">{tr(pillars[active].title)}</span>
              </motion.span>
              <span
                aria-hidden
                className="absolute inset-x-8 bottom-8 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(22,140,255,0.4), transparent)" }}
              />
            </div>
          </Reveal>

          {/* the four interactive feature pillars — open centered columns */}
          {pillars.map((p, i) => {
            const on = active === i;
            const Icon = PILLAR_ICONS[i];
            return (
              <Reveal
                key={p.num}
                delay={0.08 + i * 0.06}
                className={cn(placement[i])}
              >
                <button
                  type="button"
                  data-i={i}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className="group relative flex h-full w-full flex-col items-center overflow-hidden rounded-[6px] px-6 py-8 text-center transition-colors duration-500 sm:px-7"
                  style={{
                    background: on
                      ? "radial-gradient(75% 65% at 50% 30%, rgba(43,96,171,0.075) 0%, transparent 72%)"
                      : "transparent",
                  }}
                >
                  {/* light visual boundary — a hairline that wakes with the pillar */}
                  <span
                    aria-hidden
                    className="absolute inset-x-6 top-0 h-px transition-all duration-700"
                    style={{
                      background: on
                        ? "linear-gradient(90deg, transparent, rgba(43,96,171,0.55), transparent)"
                        : "linear-gradient(90deg, transparent, var(--border), transparent)",
                    }}
                  />
                  {/* soft hover region (desktop) — light sweep included */}
                  <span aria-hidden className="sweep-on-hover" />

                  {/* mono number — small, gold, above the icon (§5.1.5:
                      clear numbering) + a vertical line connecting the
                      number to the icon below */}
                  <span
                    className={cn(
                      "relative font-mono text-[11px] font-bold tracking-[0.2em] transition-colors duration-500",
                      on ? "text-gold" : "text-muted-foreground/60",
                    )}
                    dir="ltr"
                  >
                    {p.num}
                  </span>
                  <span
                    aria-hidden
                    className="relative mt-1.5 block h-6 w-px transition-all duration-500"
                    style={{
                      background: on
                        ? "linear-gradient(180deg, rgba(43,96,171,0.6), transparent)"
                        : "linear-gradient(180deg, var(--border), transparent)",
                      transform: on ? "scaleY(1)" : "scaleY(0.55)",
                    }}
                  />

                  {/* the icon — LARGE, centered, dominant. Duotone at rest;
                      active = BLUE LIGHT + a meaning-driven micro-behavior
                      (each pillar moves for its own reason — never the same
                      animation twice):
                        target → tracking lock-on
                        shield → protective pulse rings
                        users  → outgoing connections
                        system → layer alignment */}
                  <span
                    aria-hidden
                    className={cn(
                      "relative mt-4 grid place-items-center transition-transform duration-500",
                      on && "-translate-y-1",
                    )}
                  >
                    {/* blue halo behind the active icon */}
                    <span
                      className="absolute -inset-5 rounded-full transition-opacity duration-700"
                      style={{
                        background:
                          "radial-gradient(closest-side, rgba(43,96,171,0.22) 0%, transparent 74%)",
                        opacity: on ? 1 : 0,
                      }}
                    />

                    {inView && !reduced && i === 0 && (
                      /* Target — a dashed reticle rotates while a ring converges (lock-on) */
                      <>
                        <span
                          className={cn(
                            "absolute size-[88px] rounded-full border border-dashed transition-opacity duration-700",
                            on ? "wd-reticle opacity-40" : "opacity-0",
                          )}
                          style={{ borderColor: "rgba(121,160,216,0.55)" }}
                        />
                        <motion.span
                          className="absolute size-[72px] rounded-full border"
                          initial={false}
                          animate={on ? { scale: [1.6, 1], opacity: [0, 0.7, 0] } : { opacity: 0 }}
                          transition={
                            on
                              ? { duration: 1, times: [0, 0.55, 1], ease: "easeOut" }
                              : { duration: 0.3 }
                          }
                          style={{ borderColor: "rgba(121,160,216,0.65)" }}
                        />
                      </>
                    )}

                    {inView && !reduced && i === 1 && (
                      /* Shield — protective rings pulse outward, staggered */
                      <>
                        {[0, 1].map((k) => (
                          <motion.span
                            key={k}
                            className="absolute size-[66px] rounded-full border"
                            initial={false}
                            animate={
                              on
                                ? { scale: [0.85, 1.42], opacity: [0.55, 0] }
                                : { scale: 0.85, opacity: 0 }
                            }
                            transition={
                              on
                                ? { duration: 1.9, repeat: Infinity, delay: k * 0.95, ease: "easeOut" }
                                : { duration: 0.3 }
                            }
                            style={{ borderColor: "rgba(121,160,216,0.55)" }}
                          />
                        ))}
                      </>
                    )}

                    {inView && !reduced && i === 2 && (
                      /* Users — visitor nodes connect outward via spokes */
                      <span className="absolute size-[96px]">
                        {[0, 120, 240].map((deg, k) => (
                          <span
                            key={k}
                            className="absolute inset-0"
                            style={{ transform: `rotate(${deg}deg)` }}
                          >
                            <motion.span
                              className="absolute left-1/2 top-0 h-[15px] w-px -translate-x-1/2"
                              style={{
                                background:
                                  "linear-gradient(to top, rgba(121,160,216,0), rgba(121,160,216,0.7))",
                              }}
                              initial={false}
                              animate={on ? { scaleY: [0, 1] } : { scaleY: 0 }}
                              transition={{ duration: 0.5, delay: on ? k * 0.12 : 0, ease: EASE }}
                            />
                            <motion.span
                              className="absolute left-1/2 top-[-6px] size-[5px] -translate-x-1/2 rounded-full"
                              style={{ background: k === 1 ? "#C9A45C" : "#79A0D8" }}
                              initial={false}
                              animate={
                                on
                                  ? { scale: [0, 1, 0.7], opacity: [0, 1, 0.85] }
                                  : { scale: 0, opacity: 0 }
                              }
                              transition={
                                on
                                  ? { duration: 0.6, delay: 0.15 + k * 0.12, times: [0, 0.6, 1], ease: "easeOut" }
                                  : { duration: 0.25 }
                              }
                            />
                          </span>
                        ))}
                      </span>
                    )}

                    {inView && !reduced && i === 3 && (
                      /* System — two layers slide into aligned stack */
                      <>
                        {[0, 1].map((k) => (
                          <motion.span
                            key={k}
                            className="absolute size-[58px] rounded-[12px] border"
                            initial={false}
                            animate={
                              on
                                ? { x: 0, y: 0, opacity: 0.42 - k * 0.18 }
                                : { x: k === 0 ? -15 : 15, y: k === 0 ? -11 : 11, opacity: 0 }
                            }
                            transition={{ duration: 0.7, delay: on ? k * 0.1 : 0, ease: EASE }}
                            style={{ borderColor: "rgba(121,160,216,0.5)" }}
                          />
                        ))}
                      </>
                    )}

                    <Icon
                      weight={on ? "fill" : "duotone"}
                      className={cn(
                        "relative size-[52px] transition-all duration-500 sm:size-[60px] lg:size-[64px]",
                        on
                          ? "text-[var(--motion-blue)] drop-shadow-[0_0_18px_rgba(121,160,216,0.45)]"
                          : "text-foreground/45 group-hover:text-foreground/70",
                      )}
                    />
                  </span>

                  {/* title directly below the icon */}
                  <h3
                    className={cn(
                      "relative mt-5 font-display text-lg font-bold leading-snug transition-all duration-500 sm:text-xl",
                      on ? "font-black text-foreground" : "text-foreground/80",
                    )}
                  >
                    {tr(p.title)}
                  </h3>

                  {/* description below the title — smooth emphasis on activation */}
                  <p
                    className={cn(
                      "relative mt-3 max-w-xs text-pretty text-sm leading-7 transition-all duration-500",
                      on
                        ? "-translate-y-0.5 text-muted-foreground"
                        : "translate-y-0 text-muted-foreground/70",
                    )}
                  >
                    {tr(p.desc)}
                  </p>

                  {/* controlled gold marker — the active underline */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute bottom-0 h-0.5 rounded-full bg-gold transition-all duration-500",
                      on ? "w-10 opacity-90" : "w-0 opacity-0",
                    )}
                    style={{ boxShadow: on ? "0 0 10px rgba(201,164,92,0.5)" : undefined }}
                  />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
