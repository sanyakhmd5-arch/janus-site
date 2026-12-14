"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROCESS } from "@/data/home";
import { Reveal } from "@/components/shared/reveal";
import { observeReveal } from "@/lib/reveal-observer";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Process — 7 steps. Desktop: cinematic horizontal scroll track.
 *  Mobile: vertical timeline.
 *
 *  Round-two §4.3 «كيف نعمل؟» — progress-based motion:
 *  · the connecting line draws as the user scrolls (desktop rail + mobile rail);
 *  · each step ACTIVATES when the progress line reaches it: a glowing
 *    circle + a checkmark badge (jh-process__check);
 *  · the remaining inactive steps sit at 60% opacity (CSS .jh-process__step);
 *  · reduced-motion / no-JS: every step fully visible, no scroll gating. */
export function Process() {
  const { tr, dir } = useLang();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const [active, setActive] = useState(0);
  const [mActive, setMActive] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      PROCESS.steps.length - 1,
      Math.floor(v * PROCESS.steps.length + 0.15),
    );
    setActive(idx);
  });

  /* mobile: the vertical line draws with scroll + steps activate when
     the line reaches them (scroll-progress → index) */
  const { scrollYProgress: mProgress } = useScroll({
    target: mobileRef,
    offset: ["start 80%", "end 60%"],
  });
  useMotionValueEvent(mProgress, "change", (v) => {
    const n = PROCESS.steps.length;
    const idx = Math.min(n - 1, Math.floor(v * n + 0.35));
    setMActive(idx);
  });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const outer = track.parentElement;
      if (!outer) return;
      setShift(Math.max(0, track.scrollWidth - outer.clientWidth + 40));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  /* shared reveal for the mobile list items */
  useEffect(() => {
    const el = mobileRef.current;
    if (!el) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"));
    const cleanups = stops.map(observeReveal);
    return () => cleanups.forEach((c) => c());
  }, []);

  // In RTL the flex track grows leftward → translate positively.
  const rtl = dir === "rtl";
  const x = useTransform(
    scrollYProgress,
    [0.02, 0.96],
    [0, rtl ? shift : -shift],
  );

  const steps = PROCESS.steps;

  return (
    <section className="relative border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site pt-24 md:pt-32">
        <Reveal className="max-w-3xl">
          <span className="kicker text-gold">{tr(PROCESS.kicker)}</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
            {tr(PROCESS.headline)}
          </h2>
        </Reveal>
      </div>

      {/* ===== Desktop: horizontal scroll cinema ===== */}
      <div
        ref={sectionRef}
        className="relative hidden lg:block"
        style={{ height: `${steps.length * 60 + 40}vh` }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {/* progress rail — the connecting line, drawn by scrolling */}
          <div className="container-site mb-10">
            <div className="relative h-px w-full bg-foreground/10">
              <motion.div
                className="absolute inset-y-0 start-0 bg-gold"
                style={{ scaleX: scrollYProgress, transformOrigin: rtl ? "right" : "left", width: "100%" }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              <span>{steps[0].title.en}</span>
              <span className="font-display text-sm normal-case tracking-normal text-gold">
                {tr(steps[active].title)}
              </span>
              <span>{steps[steps.length - 1].title.en}</span>
            </div>
          </div>

          {/* track */}
          <motion.div
            ref={trackRef}
            className={cn("flex w-max gap-6 px-6", reduced && "static")}
            style={reduced ? undefined : { x }}
          >
            {steps.map((step, i) => {
              const isActive = i === active;
              return (
                <div
                  key={step.num}
                  className={cn(
                    /* §4.3: inactive steps rest at 60% opacity, the active
                       one is fully lit (CSS jh-process__step) */
                    "jh-process__step relative w-[340px] shrink-0 border p-8 transition-all duration-700 xl:w-[380px]",
                    isActive && "is-active",
                    isActive
                      ? "border-gold/60 bg-card shadow-[0_30px_70px_-40px_rgba(2,8,20,0.9)]"
                      : "border-transparent",
                  )}
                  style={!isActive ? { borderColor: "var(--border)" } : undefined}
                >
                  {/* activation badge — glowing circle + checkmark (§4.3),
                      appears when the progress line reaches this step */}
                  <span
                    aria-hidden
                    className={cn(
                      "jh-process__check absolute top-5 end-5 z-[1]",
                      isActive && "is-on",
                    )}
                  >
                    <Check className="size-3" strokeWidth={3.2} aria-hidden="true" />
                  </span>

                  <div className="flex items-center justify-between">
                    <span
                      aria-hidden
                      className={cn(
                        "jh-process__dot size-2.5 rotate-45 transition-all duration-500",
                        isActive ? "bg-gold" : "bg-gold/40",
                      )}
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "size-2 rotate-45 transition-all duration-500",
                        isActive ? "bg-gold" : "bg-foreground/15",
                      )}
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold">
                    {tr(step.title)}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">
                    {tr(step.desc)}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ===== Mobile / tablet: vertical timeline (§4.3 progress-based) ===== */}
      <div className="container-site pb-24 pt-14 lg:hidden">
        <div ref={mobileRef} className="relative">
          {/* static rail + the drawn progress line */}
          <span
            aria-hidden
            className="absolute bottom-4 top-4 w-px bg-foreground/10 ltr:left-[7px] rtl:right-[7px]"
          />
          <motion.span
            aria-hidden
            className="absolute bottom-4 top-4 w-px ltr:left-[7px] rtl:right-[7px] bg-gold"
            style={{ scaleY: mProgress, transformOrigin: "top" }}
          />
          <ol className="space-y-10">
            {steps.map((step, i) => {
              const isActive = i <= mActive;
              return (
                <li key={step.num} data-rv className="jh-process__step">
                  <div className="relative flex gap-6 ps-8">
                    {/* node — glowing circle once the drawn line reaches it */}
                    <span
                      aria-hidden
                      className="jh-process__dot absolute top-1.5 size-[15px] rotate-45 border border-gold/50 bg-background ltr:left-0 rtl:right-0 transition-all duration-500"
                      style={
                        isActive
                          ? { borderColor: "#C9A45C", boxShadow: "0 0 16px -2px rgba(201,164,92,0.85)" }
                          : undefined
                      }
                    />
                    <div>
                      <h3 className="mt-1 flex flex-wrap items-center gap-2 font-display text-xl font-bold">
                        {tr(step.title)}
                        {isActive && (
                          <span
                            aria-hidden
                            className="jh-process__check"
                            style={{
                              position: "static",
                              width: "1.25rem",
                              height: "1.25rem",
                              background: "color-mix(in srgb, var(--cyan-blue) 16%, transparent)",
                              color: "var(--cyan-blue)",
                              border: "1px solid color-mix(in srgb, var(--cyan-blue) 45%, transparent)",
                            }}
                          >
                            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                        )}
                      </h3>
                      <p className="mt-2 text-pretty text-sm leading-7 text-muted-foreground">
                        {tr(step.desc)}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
