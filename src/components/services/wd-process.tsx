"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ChatCircleText, Blueprint, Code, Devices, RocketLaunch } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { WD_PROCESS, type ProcessStep } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { CountUp } from "@/components/shared/count-up";
import { observeReveal } from "@/lib/reveal-observer";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Phosphor icon per step — index-aligned with the step's `icon` key. */
const STEP_ICONS = {
  message: ChatCircleText,
  wireframe: Blueprint,
  code: Code,
  devices: Devices,
  launch: RocketLaunch,
} as const;

const STEPS = WD_PROCESS.steps.length;

/**
 * Journey pacing — a short hold at each end so stage 01 gets a beat to
 * introduce itself and stage 05 holds as the payoff before unpinning.
 */
const HOLD = 0.06;
const stageAt = (v: number) => {
  const t = Math.min(1, Math.max(0, (v - HOLD) / (1 - HOLD * 2)));
  return Math.min(STEPS - 1, Math.floor(t * STEPS));
};

/** the micro-visual vignette shared by both journeys (identical markup) */
function MicroVisual({ i, live }: { i: number; live: boolean }) {
  return (
    <div
      className={cn(
        "proc-vis relative mb-5 flex h-[74px] items-center justify-center overflow-hidden rounded-[6px] border transition-all duration-500",
        live
          ? "proc-on border-transparent shadow-[0_0_34px_-12px_rgba(43,96,171,0.55)]"
          : "inv-border-15",
      )}
      style={{
        background: live
          ? "color-mix(in srgb, var(--surface-inverse-fg) 4%, transparent)"
          : "color-mix(in srgb, var(--surface-inverse-fg) 2%, transparent)",
      }}
    >
      {i === 0 && (
        /* 01 — a brief arrives: chat bubble + typing dots */
        <span className="proc-bubble" aria-hidden>
          <span className="proc-dot" />
          <span className="proc-dot" />
          <span className="proc-dot" />
          <span className="proc-bubble-tail" />
        </span>
      )}
      {i === 1 && (
        /* 02 — wireframe blocks assemble */
        <span className="proc-wf" aria-hidden>
          <span className="proc-wf-nav" />
          <span className="proc-wf-hero" />
          <span className="proc-wf-row">
            <span className="proc-wf-cell" />
            <span className="proc-wf-cell" />
          </span>
        </span>
      )}
      {i === 2 && (
        /* 03 — code + components + BROWSER RENDER — the project's most
           visually active moment: code types in, UI components pop, the
           browser window arrives last and renders the interface inside */
        <span className="proc-dc" aria-hidden>
          <span className="proc-dc-code">
            <span />
            <span />
            <span />
          </span>
          <span className="proc-dc-ui">
            <span className="proc-dc-btn" />
            <span className="proc-dc-line" />
          </span>
          <span className="proc-dc-browser">
            <span className="proc-dc-browser-bar">
              <i /> <i /> <i />
              <span className="proc-dc-browser-url" />
            </span>
            <span className="proc-dc-browser-body">
              <span className="proc-brow-line l1" />
              <span className="proc-brow-line l2" />
              <span className="proc-brow-cta" />
              <span className="proc-render-sweep" />
            </span>
          </span>
        </span>
      )}
      {i === 3 && (
        /* 04 — device previews verify */
        <span className="proc-test" aria-hidden>
          <span className="proc-desk">
            <span className="proc-check">
              <svg viewBox="0 0 10 10" fill="none"><path d="M1.5 5.2 4 7.7 8.5 2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </span>
          <span className="proc-mob">
            <span className="proc-check">
              <svg viewBox="0 0 10 10" fill="none"><path d="M1.5 5.2 4 7.7 8.5 2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </span>
        </span>
      )}
      {i === 4 && (
        /* 05 — launch/status indicator activates */
        <span className="proc-launch" aria-hidden>
          <RocketLaunch
            weight="duotone"
            className={cn(
              "proc-launch-icon size-6 transition-all duration-700",
              live && "-translate-y-1 text-gold",
            )}
          />
          <span className="proc-launch-track">
            <span className="proc-launch-fill" />
          </span>
          <span className="proc-launch-dot" />
        </span>
      )}

      {/* corner brackets — architectural frame */}
      <span aria-hidden className="proc-vis-corner proc-tl" />
      <span aria-hidden className="proc-vis-corner proc-br" />
    </div>
  );
}

/* ── single-copy responsive rendering ─────────────────────────────────────
   Exactly ONE journey exists in the DOM at any moment: the desktop sticky
   horizontal journey OR the mobile vertical journey — chosen by a real
   media query, never two trees with one hidden via CSS. SSR ships the
   mobile baseline; desktop swaps in before first paint, and the section
   sits far below the fold so the swap can never be seen. */
const LG_QUERY = "(min-width: 1024px)";
function subscribeLg(onChange: () => void) {
  const mq = window.matchMedia(LG_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeLg,
    () => window.matchMedia(LG_QUERY).matches,
    () => false,
  );
}

/* ══════════ MOBILE — VERTICAL JOURNEY (scroll-activated) ══════════ */
function ProcessMobile() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);

  /* activate the stage in view (no hover dependency) */
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.step);
            if (!Number.isNaN(i)) setActive(i);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    listRef.current?.querySelectorAll("[data-step]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  /* §4.3 services rows: each row enters from the right translateX(26px)
     via the shared reveal foundation (adds .is-visible once) */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>(".jh-svc-row"));
    const cleanups = stops.map(observeReveal);
    return () => cleanups.forEach((c) => c());
  }, []);

  const steps = WD_PROCESS.steps;
  const shownActive = reduced ? 0 : active;

  return (
    <>
      {/* ── mobile backdrop ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(color-mix(in srgb, var(--surface-inverse-fg) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--surface-inverse-fg) 4%, transparent) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(120% 90% at 50% 40%, black 30%, transparent 88%)",
            WebkitMaskImage: "radial-gradient(120% 90% at 50% 40%, black 30%, transparent 88%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--surface-inverse-fg) 3%, transparent) 50%, transparent 100%)",
          }}
        />
      </div>

      <div className="container-site section-pad relative z-[2]">
        <SectionHeader
          index="VI"
          kicker={WD_PROCESS.kicker}
          headline={WD_PROCESS.headline}
          copy={WD_PROCESS.intro}
          inverse
          align="center"
        />

        <ol ref={listRef} className="mt-10 grid gap-10">
          {steps.map((step: ProcessStep, i) => {
            const Icon = STEP_ICONS[step.icon];
            const on = shownActive === i;
            return (
              <li key={step.num} data-step={i} className="relative">
                <Reveal delay={0.05 + i * 0.06}>
                  {/* §4.3 services rows: enter from the right (RTL) with
                      translateX(26px); the number counts 00→N over 700ms */}
                  <div
                    style={{ ["--i" as string]: String(i) }}
                    className={cn(
                      "jh-svc-row jh-svc-row--proc relative border-s ps-7 transition-colors duration-500",
                      on || shownActive > i ? "border-gold/65" : "inv-border-18",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -start-[7px] top-1 size-3 rotate-45 border transition-colors duration-500",
                        on
                          ? "border-gold bg-gold"
                          : shownActive > i
                            ? "border-gold/60 bg-gold/60"
                            : "inv-border-20 inv-bg-30",
                      )}
                    />

                    <MicroVisual i={i} live={on} />

                    <div className="flex items-center gap-3.5">
                      <motion.span
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-[4px] border transition-all duration-500",
                          on
                            ? "border-gold/60 bg-gold/[0.10] text-gold"
                            : "inv-border-15 inv-bg-04 inv-fg-60",
                        )}
                        style={on ? { boxShadow: "0 0 26px -8px rgba(43,96,171,0.6)" } : undefined}
                        animate={on && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                        transition={{ duration: 0.65, ease: EASE }}
                      >
                        <Icon className="size-[19px]" weight={on ? "fill" : "duotone"} aria-hidden />
                      </motion.span>
                      <div className="flex items-baseline gap-3">
                        <span
                          className={cn(
                            "font-display text-2xl font-black transition-colors duration-500",
                            on ? "text-gold" : "inv-fg-25",
                          )}
                          dir="ltr"
                        >
                          <CountUp to={i + 1} pad={2} ms={700} />
                        </span>
                        <h3
                          className={cn(
                            "font-display text-lg font-bold leading-snug transition-all duration-500",
                            on ? "inv-fg-100" : "inv-fg-70",
                          )}
                        >
                          {tr(step.title)}
                        </h3>
                      </div>
                    </div>
                    <p
                      className={cn(
                        "mt-3.5 text-pretty text-sm leading-7 transition-colors duration-500",
                        on ? "inv-fg-80" : "inv-fg-55",
                      )}
                    >
                      {tr(step.desc)}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

/* ══════════ DESKTOP — STICKY HORIZONTAL INTERACTIVE JOURNEY ══════════ */
function ProcessDesktop() {
  const { tr, dir } = useLang();
  const reduced = useReducedMotion();

  const [active, setActive] = useState(-1);
  const [near, setNear] = useState(-1);

  /* refs — the desktop track is a motion.div wrapper (valid ol > li list
     semantics inside); the rail rides along inside it */
  const journeyRef = useRef<HTMLDivElement>(null); // desktop scroll runway
  const clipRef = useRef<HTMLDivElement>(null); // stationary clipping window
  const trackRef = useRef<HTMLDivElement>(null); // moving stage track
  const lightRef = useRef<HTMLSpanElement>(null); // cursor light on the rail
  const stepEls = useRef<(HTMLElement | null)[]>([]);
  const stepCenters = useRef<number[]>([]);
  const [range, setRange] = useState(0);

  /* ── DESKTOP: vertical scroll drives the horizontal journey ── */
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  /* RTL: the track overflows to the left → travel is positive */
  const x = useTransform(progress, (v) => (dir === "rtl" ? 1 : -1) * Math.max(0, Math.min(1, v)) * range);
  const railScale = useTransform(progress, (v) => Math.max(0.02, Math.min(1, v)));

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return;
    const i = stageAt(v);
    setActive((prev) => (prev === i ? prev : i));
  });

  /* light stage 01 as soon as the pinned screen comes into view */
  useEffect(() => {
    if (reduced || !journeyRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((prev) => (prev < 0 ? 0 : prev));
        });
      },
      { rootMargin: "-15% 0px -15% 0px" },
    );
    io.observe(journeyRef.current);
    return () => io.disconnect();
  }, [reduced]);

  /* measure how far the track must travel */
  useEffect(() => {
    if (reduced) return;
    const clip = clipRef.current;
    const track = trackRef.current;
    if (!clip || !track) return;
    const measure = () => {
      const r = Math.max(0, track.scrollWidth - clip.clientWidth);
      setRange((prev) => (Math.abs(prev - r) > 1 ? r : prev));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(clip);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  /* ── DESKTOP: cursor light on the rail + nearest stage lift ── */
  const cacheCenters = () => {
    const track = trackRef.current;
    if (!track) return;
    const tl = track.getBoundingClientRect().left;
    stepCenters.current = stepEls.current.map((el) => {
      if (!el) return -1e9;
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2 - tl; // constant — moves with the track
    });
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const clip = clipRef.current;
    const track = trackRef.current;
    if (!clip || !track) return;
    const cr = clip.getBoundingClientRect();
    const localX = e.clientX - cr.left;
    if (lightRef.current) {
      lightRef.current.style.opacity = "1";
      lightRef.current.style.transform = `translateX(${localX - 70}px)`;
    }
    if (!stepCenters.current.length) cacheCenters();
    const offset = track.getBoundingClientRect().left - cr.left; // current travel
    let best = -1;
    let bestD = Infinity;
    stepCenters.current.forEach((c, i) => {
      const d = Math.abs(c + offset - localX);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    if (best !== near && bestD < 320) setNear(best);
    else if (bestD >= 320 && near !== -1) setNear(-1);
  };

  const onMouseLeave = () => {
    if (lightRef.current) lightRef.current.style.opacity = "0";
    setNear(-1);
  };

  /* ticks → seek the journey to a stage */
  const seek = (i: number) => {
    const j = journeyRef.current;
    if (!j) return;
    const p = HOLD + ((i + 0.5) / STEPS) * (1 - HOLD * 2);
    const top = j.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, j.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + p * scrollable, behavior: "smooth" });
  };

  const steps = WD_PROCESS.steps;
  const shownActive = reduced ? 0 : active;

  return (
    <div className="relative">
      {/* ══════════ DESKTOP — STICKY HORIZONTAL INTERACTIVE JOURNEY ══════════ */}
        <div ref={journeyRef} className={cn("relative", !reduced && "h-[320vh]")}>
          <div
            className={cn(
              "flex flex-col",
              reduced ? "relative" : "sticky top-0 h-screen overflow-hidden",
            )}
          >
            {/* ── technical environment — faint grid + hairlines + drifting
                light (stays fixed while the journey progresses) ── */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(color-mix(in srgb, var(--surface-inverse-fg) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--surface-inverse-fg) 4%, transparent) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage: "radial-gradient(120% 90% at 50% 40%, black 30%, transparent 88%)",
                WebkitMaskImage: "radial-gradient(120% 90% at 50% 40%, black 30%, transparent 88%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--surface-inverse-fg) 3%, transparent) 50%, transparent 100%)",
              }}
            />
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-56",
                reduced ? undefined : "proc-light-drift",
              )}
              style={{
                background:
                  "radial-gradient(46% 100% at 50% 0%, rgba(43,96,171,0.10) 0%, transparent 72%)",
              }}
            />

            <div className="proc-journey container-site relative z-[2] flex min-h-0 flex-1 flex-col justify-center py-24">
              <SectionHeader
                kicker={WD_PROCESS.kicker}
                headline={WD_PROCESS.headline}
                copy={WD_PROCESS.intro}
                inverse
                align="center"
              />

              {/* the journey viewport — clips the travelling track */}
              <div className="mt-12 lg:mt-14">
                <div
                  ref={clipRef}
                  className="relative overflow-hidden"
                  onMouseMove={onMouseMove}
                  onMouseLeave={onMouseLeave}
                >
                  {/* cursor light riding the rail (stationary overlay) */}
                  <span
                    ref={lightRef}
                    aria-hidden
                    className="pointer-events-none absolute top-[26px] z-[3] h-[3px] w-[140px] -translate-y-1/2 opacity-0"
                    style={{
                      transition: "opacity 0.4s ease, transform 0.08s linear",
                      background:
                        "linear-gradient(90deg, transparent, rgba(121,160,216,0.75), transparent)",
                      borderRadius: 99,
                    }}
                  />

                  {/* the travelling track — rail + five stage columns */}
                  <motion.div
                    ref={trackRef}
                    className={cn(
                      "relative will-change-transform",
                      reduced ? "w-full" : "w-max",
                    )}
                    style={reduced ? undefined : { x }}
                  >
                    {/* the pipeline rail — grows as the journey advances */}
                    <div aria-hidden className="absolute inset-x-0 top-[26px] z-0">
                      <div className="inv-bg-15 h-px w-full" />
                      <motion.div
                        className="absolute start-0 top-0 h-px w-full bg-gold ltr:origin-left rtl:origin-right"
                        style={{ scaleX: railScale, boxShadow: "0 0 14px rgba(201,164,92,0.55)" }}
                      />
                    </div>

                    <ol
                      className={cn(
                        "relative",
                        reduced ? "grid grid-cols-5 gap-6" : "flex w-max gap-7",
                      )}
                    >

                    {steps.map((step: ProcessStep, i) => {
                      const Icon = STEP_ICONS[step.icon];
                      const on = shownActive === i;
                      const done = shownActive > i;
                      const assembled = !reduced && i <= shownActive; // journey memory
                      const proximity = !reduced && near === i;

                      const state =
                        reduced
                          ? "base"
                          : i === shownActive
                            ? "active"
                            : i < shownActive
                              ? "done"
                              : i === shownActive + 1
                                ? "next"
                                : "far";
                      const lift =
                        !reduced && state === "active"
                          ? "-translate-y-2"
                          : proximity && state !== "active"
                            ? "-translate-y-1"
                            : "translate-y-0";
                      /* the VISUAL STACK recedes (marker / micro-visual / icon /
                         number) while text keeps its baseline inverse colors —
                         dimming the whole column would multiply with the
                         inv-fg-* text colors and hurt readability */
                      const visDim =
                        state === "active"
                          ? "opacity-100"
                          : state === "done"
                            ? "opacity-50"
                            : state === "next"
                              ? "opacity-85"
                              : state === "far"
                                ? "opacity-65"
                                : "opacity-100";

                      return (
                        <li
                          key={step.num}
                          ref={(el) => { stepEls.current[i] = el; }}
                          className={cn(
                            "relative z-[1] shrink-0",
                            reduced ? "w-auto" : "w-[clamp(300px,30vw,430px)] transition-transform duration-500",
                            !reduced && lift,
                          )}
                        >
                          {/* node on the rail */}
                          <div
                            className={cn(
                              "relative flex size-[52px] items-center justify-center transition-opacity duration-500",
                              !reduced && visDim,
                            )}
                          >
                            <span
                              className={cn(
                                "absolute inset-0 rounded-full border transition-all duration-500",
                                on
                                  ? "border-gold bg-gold/[0.12] shadow-[0_0_30px_-4px_rgba(43,96,171,0.65)]"
                                  : done
                                    ? "border-gold/50 bg-gold/[0.05]"
                                    : proximity
                                      ? "inv-border-20 inv-bg-04"
                                      : "inv-border-20 bg-transparent",
                              )}
                            />
                            {/* rotating diamond core */}
                            <span
                              aria-hidden
                              className={cn(
                                "size-2.5 rotate-45 transition-colors duration-500",
                                on || done ? "bg-gold" : proximity ? "inv-bg-30" : "inv-bg-30",
                              )}
                            />
                            {/* pulse ring on active */}
                            {on && !reduced && (
                              <motion.span
                                aria-hidden
                                className="absolute inset-0 rounded-full border border-gold/40"
                                animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0, 0.7] }}
                                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                              />
                            )}
                          </div>

                          <div className="mt-6">
                            <div
                              className={cn(
                                !reduced && ["transition-opacity duration-500", visDim],
                              )}
                            >
                              <MicroVisual i={i} live={reduced ? on : assembled} />
                            </div>

                            <div className="flex items-center gap-3.5">
                              <motion.span
                                className={cn(
                                  "grid size-10 shrink-0 place-items-center rounded-[4px] border transition-all duration-500",
                                  on
                                    ? "border-gold/60 bg-gold/[0.10] text-gold"
                                    : "inv-border-15 inv-bg-04 inv-fg-60",
                                )}
                                style={on ? { boxShadow: "0 0 26px -8px rgba(43,96,171,0.6)" } : undefined}
                                animate={on && !reduced ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                                transition={{ duration: 0.65, ease: EASE }}
                              >
                                <Icon className="size-[19px]" weight={on ? "fill" : "duotone"} aria-hidden />
                              </motion.span>
                              <div className="flex items-baseline gap-3">
                                <span
                                  className={cn(
                                    "font-display text-2xl font-black transition-all duration-500",
                                    on ? "text-gold" : "inv-fg-25",
                                    !reduced && visDim,
                                  )}
                                  dir="ltr"
                                >
                                  {step.num}
                                </span>
                                <h3
                                  className={cn(
                                    "font-display text-lg font-bold leading-snug transition-all duration-500",
                                    on ? "inv-fg-100" : proximity ? "inv-fg-100" : "inv-fg-70",
                                  )}
                                >
                                  {tr(step.title)}
                                </h3>
                              </div>
                            </div>
                            <p
                              className={cn(
                                "mt-3.5 text-pretty text-sm leading-7 transition-colors duration-500",
                                on ? "inv-fg-80" : "inv-fg-55",
                              )}
                            >
                              {tr(step.desc)}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                    </ol>
                  </motion.div>
                </div>

                {/* ── journey ticks — 01–05, click to seek ── */}
                {!reduced && (
                  <div className="proc-ticks mt-10 flex items-center justify-center gap-2">
                    {steps.map((step: ProcessStep, i) => (
                      <Fragment key={step.num}>
                        <button
                          type="button"
                          onClick={() => seek(i)}
                          aria-label={tr(step.title)}
                          className="group relative flex h-10 min-w-10 items-center justify-center px-1"
                        >
                          <span
                            className={cn(
                              "font-display text-[13px] font-bold tabular-nums transition-colors duration-300",
                              i === shownActive
                                ? "text-gold"
                                : i < shownActive
                                  ? "inv-fg-60"
                                  : "inv-fg-25",
                            )}
                            dir="ltr"
                          >
                            {step.num}
                          </span>
                          {i === shownActive && (
                            <span
                              aria-hidden
                              className="absolute -bottom-0 h-[2px] w-7 rounded-full bg-gold/80"
                            />
                          )}
                        </button>
                        {i < steps.length - 1 && (
                          <span aria-hidden className="h-px w-6 inv-bg-15 xl:w-10" />
                        )}
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

/**
 * WdProcess — the ONE Process section (مراحل تنفيذ المشروع).
 *
 * Exactly one journey is mounted per breakpoint — desktop sticky horizontal
 * journey or mobile vertical journey — so the content exists ONCE in the
 * React tree and ONCE in the DOM. No duplicate copies hidden with CSS.
 */
export function WdProcess() {
  const isDesktop = useIsDesktop();
  return (
    <section id="process" className="section-inverse grain relative">
      {/* NOTE: no overflow-hidden on the section — it would break the sticky
          pin. Each variant clips its own backdrop internally instead. */}
      {isDesktop ? <ProcessDesktop /> : <ProcessMobile />}

      {/* ── scoped micro-visual system — activated by .proc-on ── */}
      <style>{`
        /* drifting light on the pinned backdrop */
        @keyframes proc-light-drift-kf {
          0%, 100% { transform: translateX(-6%); opacity: 0.7; }
          50% { transform: translateX(6%); opacity: 1; }
        }
        .proc-light-drift { animation: proc-light-drift-kf 14s ease-in-out infinite; }

        /* micro-visual base */
        .proc-vis { opacity: 0.55; }
        .proc-vis.proc-on { opacity: 1; }
        .proc-vis-corner {
          position: absolute; width: 10px; height: 10px;
          border-color: rgba(201,164,92,0.0); transition: border-color 0.6s ease;
        }
        .proc-tl { top: 4px; inset-inline-start: 4px; border-top: 1px solid; border-inline-start: 1px solid; }
        .proc-br { bottom: 4px; inset-inline-end: 4px; border-bottom: 1px solid; border-inline-end: 1px solid; }
        .proc-on .proc-vis-corner { border-color: rgba(201,164,92,0.55); }

        /* 01 — chat bubble + typing dots */
        .proc-bubble {
          position: relative; display: flex; gap: 5px; align-items: center;
          padding: 10px 14px; border-radius: 10px;
          background: color-mix(in srgb, var(--surface-inverse-fg) 7%, transparent);
          border: 1px solid color-mix(in srgb, var(--surface-inverse-fg) 14%, transparent);
          transform: scale(0.92); transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .proc-on .proc-bubble { transform: scale(1); }
        .proc-bubble-tail {
          position: absolute; bottom: -5px; inset-inline-start: 12px; width: 10px; height: 10px;
          background: inherit; border-inline-end: 1px solid color-mix(in srgb, var(--surface-inverse-fg) 14%, transparent);
          border-bottom: 1px solid color-mix(in srgb, var(--surface-inverse-fg) 14%, transparent);
          transform: rotate(45deg) skew(8deg, 8deg);
        }
        .proc-dot {
          width: 6px; height: 6px; border-radius: 99px;
          background: var(--surface-inverse-fg); opacity: 0.35;
          transition: background 0.4s ease;
        }
        .proc-on .proc-dot { background: #2B60AB; }
        .proc-on .proc-dot { animation: proc-typing 1.2s ease-in-out infinite; }
        .proc-on .proc-dot:nth-child(2) { animation-delay: 0.18s; }
        .proc-on .proc-dot:nth-child(3) { animation-delay: 0.36s; }
        @keyframes proc-typing {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }

        /* 02 — wireframe blocks */
        .proc-wf { display: grid; gap: 4px; width: 74px; }
        .proc-wf-nav { height: 6px; border-radius: 2px; width: 100%; background: color-mix(in srgb, var(--surface-inverse-fg) 22%, transparent); }
        .proc-wf-hero { height: 16px; border-radius: 3px; width: 100%; border: 1px dashed color-mix(in srgb, var(--surface-inverse-fg) 30%, transparent); }
        .proc-wf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
        .proc-wf-cell { height: 12px; border-radius: 2px; border: 1px dashed color-mix(in srgb, var(--surface-inverse-fg) 30%, transparent); }
        .proc-wf-nav, .proc-wf-hero, .proc-wf-cell {
          opacity: 0.3; transform: translateY(5px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .proc-on .proc-wf-nav { opacity: 1; transform: translateY(0); transition-delay: 0.05s; }
        .proc-on .proc-wf-hero { opacity: 1; transform: translateY(0); transition-delay: 0.18s; }
        .proc-on .proc-wf-cell:nth-child(1) { opacity: 1; transform: translateY(0); transition-delay: 0.32s; }
        .proc-on .proc-wf-cell:nth-child(2) { opacity: 1; transform: translateY(0); transition-delay: 0.44s; }
        .proc-on .proc-wf-nav, .proc-on .proc-wf-hero { background: rgba(43,96,171,0.35); }

        /* 03 — code + UI + browser (the most visually active stage) */
        .proc-dc { display: flex; align-items: center; gap: 9px; }
        .proc-dc-code { display: grid; gap: 4px; direction: ltr; }
        .proc-dc-code span {
          height: 5px; border-radius: 2px; width: 0;
          background: color-mix(in srgb, var(--surface-inverse-fg) 30%, transparent);
          transition: width 0.6s cubic-bezier(0.22,1,0.36,1), background 0.4s ease;
        }
        .proc-on .proc-dc-code span { background: #2B60AB; }
        .proc-on .proc-dc-code span:nth-child(1) { width: 34px; transition-delay: 0.05s; }
        .proc-on .proc-dc-code span:nth-child(2) { width: 24px; transition-delay: 0.2s; }
        .proc-on .proc-dc-code span:nth-child(3) { width: 29px; transition-delay: 0.35s; }
        .proc-dc-ui { display: grid; gap: 5px; }
        .proc-dc-btn {
          width: 40px; height: 13px; border-radius: 3px;
          background: linear-gradient(120deg, #E0BD76, #C9A45C);
          opacity: 0; transform: scale(0.8);
          transition: opacity 0.5s ease 0.45s, transform 0.5s cubic-bezier(0.22,1,0.36,1) 0.45s;
        }
        .proc-dc-line {
          width: 30px; height: 5px; border-radius: 2px;
          background: color-mix(in srgb, var(--surface-inverse-fg) 22%, transparent);
          opacity: 0; transform: translateX(-4px);
          transition: opacity 0.5s ease 0.6s, transform 0.5s ease 0.6s;
        }
        .proc-on .proc-dc-btn, .proc-on .proc-dc-line { opacity: 1; transform: scale(1) translateX(0); }
        /* the browser window — arrives after code + components and renders */
        .proc-dc-browser {
          direction: ltr; width: 48px; border-radius: 4px; overflow: hidden;
          border: 1.5px solid color-mix(in srgb, var(--surface-inverse-fg) 32%, transparent);
          background: color-mix(in srgb, var(--surface-inverse-fg) 3%, transparent);
          opacity: 0; transform: translateY(5px) scale(0.9);
          transition: opacity 0.5s ease 0.62s, transform 0.5s cubic-bezier(0.22,1,0.36,1) 0.62s,
                      border-color 0.4s ease 0.62s;
        }
        .proc-on .proc-dc-browser { opacity: 1; transform: none; border-color: rgba(121,160,216,0.7); }
        .proc-dc-browser-bar {
          display: flex; align-items: center; gap: 2px; padding: 3px 4px;
          border-bottom: 1px solid color-mix(in srgb, var(--surface-inverse-fg) 14%, transparent);
        }
        .proc-dc-browser-bar i {
          width: 2.5px; height: 2.5px; border-radius: 99px;
          background: color-mix(in srgb, var(--surface-inverse-fg) 32%, transparent);
        }
        .proc-dc-browser-url {
          flex: 1; height: 3px; margin-inline-start: 2px; border-radius: 99px;
          background: color-mix(in srgb, var(--surface-inverse-fg) 12%, transparent);
        }
        .proc-dc-browser-body { position: relative; display: block; padding: 5px 5px 6px; }
        .proc-brow-line {
          display: block; height: 3.5px; border-radius: 2px; width: 0;
          background: color-mix(in srgb, var(--surface-inverse-fg) 22%, transparent);
          transition: width 0.45s ease, background 0.4s ease;
        }
        .proc-brow-line + .proc-brow-line { margin-top: 3px; }
        .proc-on .proc-brow-line.l1 { width: 100%; background: rgba(121,160,216,0.6); transition-delay: 0.85s; }
        .proc-on .proc-brow-line.l2 { width: 66%; background: rgba(121,160,216,0.4); transition-delay: 1s; }
        .proc-brow-cta {
          display: block; height: 6px; width: 15px; margin-top: 4px; border-radius: 2px;
          background: linear-gradient(120deg, #E0BD76, #C9A45C);
          transform: scaleX(0); transform-origin: left center;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1) 1.15s;
        }
        .proc-on .proc-brow-cta { transform: scaleX(1); }
        /* the render sweep — the browser keeps re-rendering while live */
        .proc-render-sweep {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(100deg, transparent 30%, rgba(121,160,216,0.3) 50%, transparent 70%);
          transform: translateX(-130%);
        }
        .proc-on .proc-render-sweep { animation: proc-render-kf 2.4s ease-in-out 1.5s infinite; }
        @keyframes proc-render-kf { 0% { transform: translateX(-130%); } 45%, 100% { transform: translateX(130%); } }

        /* 04 — device previews */
        .proc-test { display: flex; align-items: flex-end; gap: 7px; }
        .proc-desk, .proc-mob {
          position: relative; border-radius: 4px;
          border: 1.5px solid color-mix(in srgb, var(--surface-inverse-fg) 32%, transparent);
          background: color-mix(in srgb, var(--surface-inverse-fg) 3%, transparent);
          opacity: 0.4; transition: opacity 0.5s ease, border-color 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .proc-desk { width: 52px; height: 32px; }
        .proc-mob { width: 20px; height: 30px; }
        .proc-on .proc-desk { opacity: 1; border-color: rgba(121,160,216,0.65); transform: translateY(-2px); transition-delay: 0.1s; }
        .proc-on .proc-mob { opacity: 1; border-color: rgba(121,160,216,0.65); transform: translateY(2px); transition-delay: 0.28s; }
        .proc-check {
          position: absolute; top: -6px; inset-inline-end: -6px;
          width: 13px; height: 13px; border-radius: 99px;
          display: grid; place-items: center; color: #071321;
          background: #E0BD76; opacity: 0; transform: scale(0);
          transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .proc-check svg { width: 8px; height: 8px; }
        .proc-on .proc-desk .proc-check { opacity: 1; transform: scale(1); transition-delay: 0.5s; }
        .proc-on .proc-mob .proc-check { opacity: 1; transform: scale(1); transition-delay: 0.68s; }

        /* 05 — launch/status */
        .proc-launch { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .proc-launch-icon { opacity: 0.4; color: var(--surface-inverse-fg); }
        .proc-launch-track {
          width: 56px; height: 4px; border-radius: 99px; overflow: hidden;
          background: color-mix(in srgb, var(--surface-inverse-fg) 12%, transparent);
        }
        .proc-launch-fill {
          display: block; height: 100%; width: 0; border-radius: 99px;
          background: linear-gradient(90deg, #2B60AB, #E0BD76);
          transition: width 0.9s cubic-bezier(0.22,1,0.36,1) 0.15s;
        }
        .proc-on .proc-launch-fill { width: 100%; }
        .proc-launch-dot {
          width: 5px; height: 5px; border-radius: 99px;
          background: color-mix(in srgb, var(--surface-inverse-fg) 30%, transparent);
          transition: background 0.4s ease 0.9s, box-shadow 0.4s ease 0.9s;
        }
        .proc-on .proc-launch-dot { background: #8FD0A8; box-shadow: 0 0 8px rgba(143,208,168,0.7); }

        /* shorter viewports — compress the pinned screen rhythm */
        @media (max-height: 840px) {
          .proc-journey { padding-top: 5.5rem; padding-bottom: 1.25rem; }
          .proc-journey .proc-ticks { margin-top: 1.5rem; }
        }
        @media (max-height: 760px) {
          .proc-journey .proc-vis { height: 60px; margin-bottom: 1rem; }
          .proc-journey .mt-12 { margin-top: 2rem; }
          .proc-journey .mt-14 { margin-top: 2rem; }
          .proc-journey .mt-6 { margin-top: 1rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .proc-light-drift { animation: none; }
          .proc-dot { animation: none !important; }
          .proc-render-sweep { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
