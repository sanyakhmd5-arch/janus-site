"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ChartLineUp, UserFocus, Stack, Headset } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { WHY_JANUS_SERVICE } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import Image from "next/image";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Phosphor icon per principle — index-aligned with WHY_JANUS_SERVICE.principles. */
const PRINCIPLE_ICONS = [ChartLineUp, UserFocus, Stack, Headset];

/* ══ meaning-driven micro-scenes ══════════════════════════════════════
   Each principle animates ITS OWN meaning while it is the active step —
   never the same motion twice (spec: “Do not use the same animation for
   every principle”):
     01 استراتيجية قبل التصميم → analysis lines drawing + insight nodes
     02 تجربة مستخدم مدروسة   → a route drawing + a visitor traveling it
     03 تقنية قابلة للتطور    → components connecting into one system
     04 دعم بعد الإطلاق       → a continuous loop that never stops
   The scene lives BEHIND the large centered icon (wings to the sides),
   so the approved icon → title → description rhythm is untouched. */

const SCENE_BLUE = "rgba(43,96,171,0.78)";
const SCENE_BLUE_SOFT = "rgba(121,160,216,0.62)";
const SCENE_GOLD = "rgba(201,164,92,0.95)";

/** a scene line that draws itself when the principle activates */
function ScenePath({
  d, stroke, live, delay, dur = 0.9, width = 1.8,
}: { d: string; stroke: string; live: boolean; delay: number; dur?: number; width?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={live ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{
        pathLength: { duration: dur, delay: live ? delay : 0, ease: EASE },
        opacity: { duration: 0.35, delay: live ? delay : 0 },
      }}
    />
  );
}

/** a scene node that pops in when the principle activates */
function SceneNode({
  cx, cy, color, live, delay, r = 3,
}: { cx: number; cy: number; color: string; live: boolean; delay: number; r?: number }) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill={color}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={live ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ duration: 0.45, delay: live ? delay : 0, ease: EASE }}
    />
  );
}

/** an expanding ring that keeps pulsing while the principle is active */
function PulseRing({
  cx, cy, color, live, delay = 0, r = 7,
}: { cx: number; cy: number; color: string; live: boolean; delay?: number; r?: number }) {
  if (!live) return null;
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={color}
      strokeWidth={1}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: [0.6, 1.8], opacity: [0.6, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay }}
    />
  );
}

/* 01 — استراتيجية قبل التصميم: analysis lines + insight nodes */
function StrategyScene({ live }: { live: boolean }) {
  return (
    <>
      <ScenePath d="M16 78 H248" stroke={SCENE_BLUE_SOFT} live={live} delay={0.05} dur={0.6} width={1.4} />
      <ScenePath d="M16 66 L58 52 L100 58 L142 38" stroke={SCENE_BLUE} live={live} delay={0.18} />
      <ScenePath d="M142 38 L186 30 L232 16" stroke={SCENE_GOLD} live={live} delay={0.62} />
      <SceneNode cx={58} cy={52} color={SCENE_BLUE} live={live} delay={0.42} r={2.6} />
      <SceneNode cx={100} cy={58} color={SCENE_BLUE} live={live} delay={0.54} r={2.6} />
      <SceneNode cx={142} cy={38} color={SCENE_GOLD} live={live} delay={0.86} r={3.4} />
      <SceneNode cx={232} cy={16} color={SCENE_GOLD} live={live} delay={1.02} r={3.6} />
      <PulseRing cx={232} cy={16} color={SCENE_GOLD} live={live} delay={1.1} r={7} />
    </>
  );
}

/* 02 — تجربة مستخدم مدروسة: a route + a visitor traveling it */
const UX_ROUTE = "M14 72 C 66 76, 88 24, 148 28 C 202 31, 214 62, 250 26";
function UxScene({ live }: { live: boolean }) {
  return (
    <>
      <ScenePath d={UX_ROUTE} stroke={SCENE_BLUE} live={live} delay={0.12} dur={1.1} />
      <SceneNode cx={14} cy={72} color={SCENE_BLUE} live={live} delay={0.05} r={3.4} />
      <SceneNode cx={148} cy={28} color={SCENE_BLUE} live={live} delay={0.78} r={2.8} />
      <SceneNode cx={250} cy={26} color={SCENE_GOLD} live={live} delay={1.05} r={3.6} />
      <PulseRing cx={14} cy={72} color={SCENE_BLUE} live={live} delay={0.2} r={7} />
      <PulseRing cx={250} cy={26} color={SCENE_GOLD} live={live} delay={1.15} r={7} />
      {live && (
        /* the visitor — keeps walking the experience path */
        <circle r={3.2} fill={SCENE_GOLD}>
          <animateMotion dur="2.8s" repeatCount="indefinite" path={UX_ROUTE} />
        </circle>
      )}
    </>
  );
}

/* 03 — تقنية قابلة للتطور: components connecting into one system */
const TECH_LINK_A = "M50 48 C 100 48, 160 34, 214 34";
const TECH_LINK_B = "M50 48 C 100 48, 160 66, 214 66";
function TechScene({ live }: { live: boolean }) {
  const block = (x: number, y: number, delay: number) => (
    <motion.rect
      x={x}
      y={y}
      width={34}
      height={24}
      rx={4}
      fill="rgba(43,96,171,0.10)"
      stroke={SCENE_BLUE}
      strokeWidth={1.3}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={live ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
      transition={{ duration: 0.5, delay: live ? delay : 0, ease: EASE }}
    />
  );
  return (
    <>
      {block(16, 36, 0.1)}
      {block(214, 22, 0.32)}
      {block(214, 58, 0.46)}
      <ScenePath d={TECH_LINK_A} stroke={SCENE_BLUE_SOFT} live={live} delay={0.62} dur={0.8} width={1.5} />
      <ScenePath d={TECH_LINK_B} stroke={SCENE_BLUE_SOFT} live={live} delay={0.76} dur={0.8} width={1.5} />
      <SceneNode cx={50} cy={48} color={SCENE_GOLD} live={live} delay={0.56} r={2.8} />
      <SceneNode cx={214} cy={34} color={SCENE_BLUE} live={live} delay={1.16} r={2.6} />
      <SceneNode cx={214} cy={66} color={SCENE_BLUE} live={live} delay={1.26} r={2.6} />
      {live && (
        <>
          {/* sync pulses — the connected system keeps exchanging */}
          <circle r={2.4} fill={SCENE_GOLD}>
            <animateMotion dur="2.4s" repeatCount="indefinite" path={TECH_LINK_A} />
          </circle>
          <circle r={2.2} fill={SCENE_BLUE}>
            <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path={TECH_LINK_B} />
          </circle>
        </>
      )}
    </>
  );
}

/* 04 — دعم بعد الإطلاق: a continuous connection that never stops */
const SUPPORT_LOOP =
  "M132 14 C 194 14, 240 28, 240 48 C 240 68, 194 82, 132 82 C 70 82, 24 68, 24 48 C 24 28, 70 14, 132 14 Z";
function SupportScene({ live }: { live: boolean }) {
  return (
    <>
      <ScenePath d={SUPPORT_LOOP} stroke={SCENE_BLUE_SOFT} live={live} delay={0.1} dur={1.3} width={1.5} />
      <SceneNode cx={132} cy={14} color={SCENE_BLUE} live={live} delay={0.5} r={2.8} />
      <SceneNode cx={240} cy={48} color={SCENE_BLUE} live={live} delay={0.62} r={2.8} />
      <SceneNode cx={24} cy={48} color={SCENE_GOLD} live={live} delay={0.74} r={2.8} />
      <PulseRing cx={132} cy={14} color={SCENE_BLUE} live={live} delay={0} r={6} />
      <PulseRing cx={240} cy={48} color={SCENE_BLUE} live={live} delay={0.5} r={6} />
      <PulseRing cx={24} cy={48} color={SCENE_GOLD} live={live} delay={1} r={6} />
      {live && (
        /* the support pulse — travels the loop forever */
        <circle r={3} fill={SCENE_GOLD}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path={SUPPORT_LOOP} />
        </circle>
      )}
    </>
  );
}

const PRINCIPLE_SCENES = [StrategyScene, UxScene, TechScene, SupportScene];

/** the scene wrapper — absolutely centered behind the principle icon */
function PrincipleScene({ i, on, reduced }: { i: number; on: boolean; reduced: boolean }) {
  const Scene = PRINCIPLE_SCENES[i];
  if (!Scene) return null;
  const live = on && !reduced;
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center"
    >
      <svg
        viewBox="0 0 264 96"
        fill="none"
        className="h-auto w-[min(82%,264px)] overflow-visible sm:w-[min(64%,264px)]"
      >
        <Scene live={live} />
      </svg>
    </span>
  );
}

/**
 * Why JANUS — EDITORIAL INTERACTIVE SYSTEM.
 * Start column (sticky on desktop): kicker + headline + the main statement
 * with the JANUS emblem. End column: an interactive vertical sequence of
 * the four principles — each an open centered composition (LARGE icon →
 * title directly below → description below) with a gold active marker and
 * a JANUS-blue primary glow. A progress rail fills as you scroll.
 * Mobile: header first, then the vertical sequence with scroll reveal.
 */
export function WhyJanusService() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const seqRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  /* progress indicator — fills with scroll through the sequence */
  const { scrollYProgress } = useScroll({
    target: seqRef,
    offset: ["start 0.7", "end 0.55"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  /* the principle in view becomes active */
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
      { rootMargin: "-45% 0px -45% 0px" },
    );
    seqRef.current?.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  const principles = WHY_JANUS_SERVICE.principles;

  return (
    <section id="why-janus" className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* ── editorial start column (sticky) ── */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index="IV"
              kicker={WHY_JANUS_SERVICE.kicker}
              headline={WHY_JANUS_SERVICE.headline}
            />
            <Reveal delay={0.15}>
              <p className="mt-8 font-display text-2xl font-black leading-snug sm:text-3xl">
                {tr(WHY_JANUS_SERVICE.mainTop)}
              </p>
              <p className="mt-3 max-w-md text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
                {tr(WHY_JANUS_SERVICE.mainRest)}
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <figure className="group relative mx-auto mt-10 hidden w-full max-w-[400px] lg:block">
                <span
                  aria-hidden
                  className="absolute -inset-x-4 -inset-y-10 rounded-full opacity-80 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: "var(--hero-symbol-glow)" }}
                />
                <Image
                  src="/services/why-janus-illustration.png"
                  alt={tr({
                    ar: "رسم توضيحي يجمع بين التخطيط الاستراتيجي وتطوير المواقع والتقنية وتجربة المستخدم في منظومة واحدة",
                    en: "An illustration bringing strategic planning, web development, technology and user experience together in one system",
                  })}
                  width={640}
                  height={480}
                  className="relative h-auto w-full select-none drop-shadow-[0_26px_50px_rgba(2,8,20,0.32)] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  sizes="(max-width: 1024px) 78vw, 38vw"
                />
              </figure>
            </Reveal>
          </div>
        </div>

        {/* ── interactive vertical sequence + progress indicator ── */}
        <div ref={seqRef} className="relative lg:col-span-7">
          {/* progress rail */}
          <div aria-hidden className="absolute bottom-4 start-0 top-4 w-px" style={{ background: "var(--border)" }}>
            <motion.div
              className="w-px origin-top bg-gold"
              style={{ height: "100%", scaleY: progress, boxShadow: "0 0 10px rgba(201,164,92,0.5)" }}
            />
          </div>

          <ol className="space-y-4 sm:space-y-6">
            {principles.map((p, i) => {
              const on = active === i;
              const Icon = PRINCIPLE_ICONS[i];
              return (
                <li key={p.num} data-i={i}>
                  <Reveal delay={0.05 + i * 0.05}>
                    <div
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "group relative border-s-2 ps-9 transition-colors duration-500 sm:ps-12",
                        on ? "border-gold/70" : "border-transparent",
                      )}
                    >
                      {/* gold marker on the progress rail */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -start-[9px] top-3 grid size-[18px] place-items-center rounded-full border transition-all duration-500",
                          on
                            ? "border-gold bg-gold/15 shadow-[0_0_18px_-2px_rgba(201,164,92,0.6)]"
                            : "border-border bg-card",
                        )}
                        style={on ? undefined : { borderColor: "var(--border)" }}
                      >
                        <span className={cn("size-1.5 rounded-full transition-colors duration-500", on ? "bg-gold" : "bg-foreground/25")} />
                      </span>

                      {/* open editorial composition — centered: icon → title → copy.
                          Soft light region replaces the old card. */}
                      <div
                        className={cn(
                          "group relative overflow-hidden rounded-[6px] px-6 py-8 text-center transition-all duration-500 sm:px-10 sm:py-9",
                          on ? "-translate-y-0.5" : "translate-y-0",
                        )}
                        style={{
                          background: on
                            ? "radial-gradient(80% 70% at 50% 24%, rgba(43,96,171,0.085) 0%, transparent 74%)"
                            : "transparent",
                        }}
                      >
                        {/* hairline boundary — wakes with the active state */}
                        <span
                          aria-hidden
                          className="absolute inset-x-10 top-0 h-px transition-all duration-700"
                          style={{
                            background: on
                              ? "linear-gradient(90deg, transparent, rgba(43,96,171,0.5), transparent)"
                              : "linear-gradient(90deg, transparent, var(--border), transparent)",
                          }}
                        />
                        {/* hover light sweep (desktop) */}
                        <span aria-hidden className="sweep-on-hover" />

                        {/* mono number — small, above the icon */}
                        <span
                          className={cn(
                            "relative font-mono text-[11px] font-bold tracking-[0.2em] transition-colors duration-500",
                            on ? "text-gold" : "text-muted-foreground/55",
                          )}
                          dir="ltr"
                        >
                          {p.num}
                        </span>

                        {/* LARGE centered icon — JANUS-blue glow when active.
                            Behind it, the principle's OWN meaning plays:
                            analysis lines / a traveled route / connecting
                            components / a continuous support loop. */}
                        <motion.span
                          aria-hidden
                          animate={on && !reduced ? { scale: [1, 1.08, 1.03] } : { scale: 1 }}
                          transition={{ duration: 0.7, ease: EASE }}
                          className="relative mt-3 grid place-items-center"
                        >
                          <PrincipleScene i={i} on={on} reduced={!!reduced} />
                          <span
                            aria-hidden
                            className="absolute -inset-5 rounded-full transition-opacity duration-700"
                            style={{
                              background:
                                "radial-gradient(closest-side, rgba(43,96,171,0.22) 0%, transparent 74%)",
                              opacity: on ? 1 : 0,
                            }}
                          />
                          <Icon
                            weight={on ? "fill" : "duotone"}
                            className={cn(
                              "relative size-[52px] transition-colors duration-500 sm:size-[60px]",
                              on
                                ? "text-[var(--motion-blue)] drop-shadow-[0_0_16px_rgba(121,160,216,0.45)]"
                                : "text-foreground/45 group-hover:text-foreground/70",
                            )}
                          />
                        </motion.span>

                        {/* title directly below the icon */}
                        <h3
                          className={cn(
                            "relative mt-5 font-display text-xl font-bold leading-snug transition-all duration-500 sm:text-2xl",
                            on ? "font-black" : "text-foreground/80",
                          )}
                        >
                          {tr(p.title)}
                        </h3>

                        {/* description directly below the title */}
                        <p
                          className={cn(
                            "relative mx-auto mt-3.5 max-w-lg text-pretty text-[15px] leading-8 transition-colors duration-500 sm:text-base",
                            on ? "text-muted-foreground" : "text-muted-foreground/70",
                          )}
                        >
                          {tr(p.desc)}
                        </p>

                        {/* principle label — quiet editorial tag */}
                        <span className="kicker relative mt-5 inline-block text-muted-foreground/45">
                          {`${tr(WHY_JANUS_SERVICE.principleLabel)} ${p.num}`}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
