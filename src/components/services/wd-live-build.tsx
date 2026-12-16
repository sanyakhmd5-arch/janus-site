"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Play, ArrowCounterClockwise, Check } from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { WD_LIVE_BUILD } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { JanusEmblem } from "@/components/janus/emblem";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "idle" | "running" | "ready";

/** progress thresholds — when each pipeline state lights up */
const STEP_THRESHOLD = [0, 0.5, 0.83];
/** progress thresholds — when each capability indicator activates */
const IND_THRESHOLD = [0.3, 0.45, 0.6, 0.72, 0.84];

/**
 * Live Build Demo — Technical Power Experience (janus — build.log).
 * Press ابدأ العرض: the pipeline states الكود → البناء → التجربة light up
 * while the log streams and the preview pane assembles
 * code → components → browser → responsive mobile preview.
 * Capability indicators activate one by one DURING the build —
 * they describe capabilities, never fake performance claims.
 */
export function WdLiveBuild() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [lineCount, setLineCount] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = useCallback(() => {
    clearTimers();
    if (reduced) {
      setPhase("ready");
      setLineCount(WD_LIVE_BUILD.logLines.length);
      return;
    }
    setPhase("running");
    setLineCount(0);
    const perLine = 620;
    WD_LIVE_BUILD.logLines.forEach((_, i) => {
      timers.current.push(setTimeout(() => setLineCount(i + 1), 350 + i * perLine));
    });
    timers.current.push(
      setTimeout(() => setPhase("ready"), 350 + WD_LIVE_BUILD.logLines.length * perLine + 250),
    );
  }, [reduced]);

  const pct = phase === "ready" ? 1 : phase === "running" ? lineCount / WD_LIVE_BUILD.logLines.length : 0;

  /* the code pane types itself in during the first stretch of the build
     (idle → just the header comment; running → lines appear one by one;
     ready → the full source, exactly as a developer would watch it) */
  const CODE_LINES = 6;
  const visibleCode =
    phase === "ready" ? CODE_LINES : phase === "running" ? Math.max(1, Math.min(CODE_LINES, Math.floor((pct / 0.42) * CODE_LINES))) : 1;

  const stepOn = (i: number) => phase !== "idle" && pct >= STEP_THRESHOLD[i];
  const indOn = (i: number) => phase === "ready" || (phase === "running" && pct >= IND_THRESHOLD[i]);
  /** segment fill between step i and i+1 (0..1) — tracks the build progress */
  const seg = (i: number) =>
    Math.max(0, Math.min(1, (pct - STEP_THRESHOLD[i]) / (STEP_THRESHOLD[i + 1] - STEP_THRESHOLD[i])));

  return (
    <section id="live-build" className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <SectionHeader
          index="VII"
          kicker={WD_LIVE_BUILD.kicker}
          headline={WD_LIVE_BUILD.headline}
          copy={WD_LIVE_BUILD.copy}
          align="center"
          size="xl"
        />

        <Reveal delay={0.12} className="mt-14">
          <div
            className="relative mx-auto max-w-5xl overflow-hidden rounded-[8px] border"
            style={{
              borderColor: "rgba(121,160,216,0.25)",
              background: "linear-gradient(180deg, #0A1830 0%, #071321 100%)",
              boxShadow: "0 60px 120px -50px rgba(2,8,20,0.8), inset 0 0 90px -40px rgba(43,96,171,0.25)",
            }}
          >
            {/* console chrome */}
            <div
              className="relative flex flex-wrap items-center gap-3 border-b px-4 py-3 sm:px-5"
              style={{ borderColor: "rgba(121,160,216,0.18)", background: "rgba(7,19,33,0.7)" }}
            >
              <div className="flex items-center gap-2" aria-hidden>
                <span className="size-2.5 rounded-full bg-[#E0655F]" />
                <span className="size-2.5 rounded-full bg-[#E0BD76]" />
                <span className="size-2.5 rounded-full bg-[#8FD0A8]" />
              </div>
              <span dir="ltr" className="font-mono text-[12px] font-bold text-[#C5D6EC]">
                {WD_LIVE_BUILD.consoleTitle}
              </span>
              <span className="hidden h-4 w-px bg-[#79A0D8]/25 sm:block" aria-hidden />
              <div className="hidden gap-2 sm:flex" aria-label="files">
                {WD_LIVE_BUILD.files.map((f) => (
                  <span
                    key={f}
                    dir="ltr"
                    className={cn(
                      "rounded-[3px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors",
                      phase === "ready" ? "border-[#8FD0A8]/30 text-[#8FD0A8]/80" : "border-[#79A0D8]/25 text-[#79A0D8]/70",
                    )}
                  >
                    {f}
                  </span>
                ))}
              </div>
              {/* status pill */}
              <span
                className={cn(
                  "ms-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10.5px]",
                  phase === "ready"
                    ? "border-[#8FD0A8]/40 text-[#8FD0A8]"
                    : phase === "running"
                      ? "border-[#E0BD76]/40 text-[#E0BD76]"
                      : "border-[#79A0D8]/25 text-[#79A0D8]/60",
                )}
                dir="ltr"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full",
                    phase === "ready" ? "bg-[#8FD0A8]" : phase === "running" ? "bg-[#E0BD76] animate-pulse-soft" : "bg-[#79A0D8]/50",
                  )}
                />
                {phase === "ready" ? "ready ✓" : phase === "running" ? "building…" : "standby"}
              </span>

              {/* build progress — advances with the log */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
              >
                <span
                  className="block h-full transition-[width] duration-500 ease-out"
                  style={{
                    width: `${Math.round(pct * 100)}%`,
                    background: "linear-gradient(90deg, #2B60AB 0%, #79A0D8 60%, #E0BD76 100%)",
                    boxShadow: "0 0 10px rgba(121,160,216,0.6)",
                    opacity: pct > 0 ? 1 : 0,
                  }}
                />
              </span>
            </div>

            {/* ── pipeline step rail: الكود → البناء → التجربة ── */}
            <div
              className="relative border-b px-4 py-3 sm:px-5"
              style={{ borderColor: "rgba(121,160,216,0.14)", background: "rgba(7,19,33,0.45)" }}
            >
              <div className="mx-auto flex max-w-md items-start justify-between">
                {WD_LIVE_BUILD.steps.map((s, i) => {
                  const on = stepOn(i);
                  return (
                    <Fragment key={s.id}>
                      {i > 0 && (
                        <span aria-hidden className="relative mx-3 mt-[4px] h-px min-w-6 flex-1 bg-[#79A0D8]/15">
                          <span
                            className="absolute inset-0 ltr:origin-left rtl:origin-right transition-transform duration-500 ease-out"
                            style={{
                              transform: `scaleX(${seg(i - 1)})`,
                              background: "linear-gradient(90deg, #2B60AB, #79A0D8)",
                              boxShadow: "0 0 8px rgba(121,160,216,0.55)",
                            }}
                          />
                        </span>
                      )}
                      <span className="relative z-[1] flex flex-col items-center gap-1.5">
                        <motion.span
                          aria-hidden
                          animate={on && !reduced ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                          transition={{ duration: 0.6, ease: EASE }}
                          className={cn(
                            "size-[9px] rotate-45 border transition-all duration-500",
                            on
                              ? "border-[#79A0D8] bg-[#79A0D8] shadow-[0_0_14px_-2px_rgba(121,160,216,0.8)]"
                              : "border-[#79A0D8]/35 bg-transparent",
                          )}
                        />
                        <span
                          className={cn(
                            "text-[11.5px] font-bold transition-colors duration-500",
                            on ? "text-[#DFE9F5]" : "text-[#9AA8BB]/70",
                          )}
                        >
                          {tr(s.label)}
                        </span>
                      </span>
                    </Fragment>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* final reveal — one light sweep across the console when ready */}
              {phase === "ready" && !reduced && (
                <motion.span
                  key="final-sweep"
                  aria-hidden
                  initial={{ x: lang === "ar" ? "140%" : "-140%" }}
                  animate={{ x: lang === "ar" ? "-340%" : "340%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 z-[3] w-1/4"
                  style={{
                    background:
                      "linear-gradient(100deg, transparent 0%, rgba(121,160,216,0.10) 45%, rgba(245,242,234,0.09) 55%, transparent 100%)",
                  }}
                />
              )}
              {/* ── editor + log pane ── */}
              <div className="relative border-b p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-e" style={{ borderColor: "rgba(121,160,216,0.18)" }}>
                {/* code — types itself in as the build begins (STEP 1) */}
                <div dir="ltr" className="font-mono text-[11.5px] leading-[1.9] sm:text-[12.5px]">
                  <CodeLine visible={visibleCode >= 1} className="text-[#79A0D8]/50">{"// janus/experience/app.tsx"}</CodeLine>
                  <CodeLine visible={visibleCode >= 2} className="text-[#C5D6EC]/85" typing={phase === "running" && visibleCode === 2}>
                    <span className="text-[#E0BD76]">const</span> experience <span className="text-[#79A0D8]">=</span> <span className="text-[#E0BD76]">await</span> <span className="text-[#79A0D8]">build</span>({"{"}
                  </CodeLine>
                  <CodeLine visible={visibleCode >= 3} className="ps-4 text-[#C5D6EC]/75" typing={phase === "running" && visibleCode === 3}>
                    design<span className="text-[#79A0D8]">:</span> <span className="text-[#8FD0A8]">"your-brand"</span>,
                  </CodeLine>
                  <CodeLine visible={visibleCode >= 4} className="ps-4 text-[#C5D6EC]/75" typing={phase === "running" && visibleCode === 4}>
                    responsive<span className="text-[#79A0D8]">:</span> <span className="text-[#E0BD76]">true</span>,
                  </CodeLine>
                  <CodeLine visible={visibleCode >= 5} className="ps-4 text-[#C5D6EC]/75" typing={phase === "running" && visibleCode === 5}>
                    performance<span className="text-[#79A0D8]">:</span> <span className="text-[#E0BD76]">"optimized"</span>,
                  </CodeLine>
                  <CodeLine visible={visibleCode >= 6} className="text-[#C5D6EC]/85" typing={phase === "running" && visibleCode === 6}>
                    {"});"}
                  </CodeLine>
                </div>

                {/* log output */}
                <div
                  dir="ltr"
                  aria-live="polite"
                  className="mt-6 min-h-[168px] rounded-[4px] border p-4 font-mono text-[11px] leading-[2] sm:text-[12px]"
                  style={{ borderColor: "rgba(121,160,216,0.16)", background: "rgba(7,19,33,0.65)" }}
                >
                  {phase === "idle" && lineCount === 0 && (
                    <span className="text-[#79A0D8]/45">$ waiting to start…</span>
                  )}
                  {WD_LIVE_BUILD.logLines.slice(0, lineCount).map((l, i) => (
                    <motion.div
                      key={l}
                      initial={reduced ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={cn(
                        "flex items-center gap-2",
                        i === WD_LIVE_BUILD.logLines.length - 1 ? "text-[#8FD0A8]" : "text-[#C5D6EC]/80",
                      )}
                    >
                      {i === WD_LIVE_BUILD.logLines.length - 1 ? (
                        <Check weight="bold" className="size-3.5" aria-hidden />
                      ) : (
                        <span className="text-[#79A0D8]/60" aria-hidden>›</span>
                      )}
                      {l}
                      {/* typing indicator — MOVES with the last line while
                          running (round-two §5.1.6) */}
                      {phase === "running" && i === lineCount - 1 && (
                        <span className="wd-caret" aria-hidden />
                      )}
                    </motion.div>
                  ))}
                  {/* the final status — waiting → build complete */}
                  {phase === "ready" && (
                    <motion.div
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="mt-1 flex items-center gap-2 border-t pt-2 text-[#8FD0A8]"
                      style={{ borderColor: "rgba(143,208,168,0.22)" }}
                    >
                      <Check weight="bold" className="size-3.5 text-[#E0BD76]" aria-hidden />
                      <span>$ build complete ✓</span>
                    </motion.div>
                  )}
                  {phase === "running" && lineCount === 0 && (
                    <span className="ml-1 inline-flex items-center gap-1 text-[#E0BD76]" aria-hidden>
                      <span className="wd-caret" />
                    </span>
                  )}
                </div>
              </div>

              {/* ── preview pane: browser + mobile assembling ── */}
              <div className="relative flex flex-col items-center justify-center p-6 sm:p-8 lg:col-span-7">
                {/* browser mock */}
                <div
                  className="w-full max-w-[380px] rounded-[6px] border"
                  style={{
                    borderColor: phase === "ready" ? "rgba(121,160,216,0.4)" : "rgba(121,160,216,0.22)",
                    background: "rgba(12,33,56,0.8)",
                    /* the browser ends DOMINANT — it grows as the build feeds
                       it and holds slightly larger once the experience is ready */
                    transform: `scale(${0.94 + pct * 0.08})`,
                    opacity: 0.35 + pct * 0.65,
                    transition: reduced ? undefined : "transform 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.6s, border-color 0.8s ease, box-shadow 0.8s ease",
                    boxShadow:
                      phase === "ready"
                        ? "0 34px 70px -28px rgba(2,8,20,0.85), 0 0 52px -20px rgba(121,160,216,0.45)"
                        : "0 30px 60px -30px rgba(2,8,20,0.8)",
                  }}
                >
                  <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: "rgba(121,160,216,0.16)" }}>
                    <span className="size-2 rounded-full bg-[#E0655F]" />
                    <span className="size-2 rounded-full bg-[#E0BD76]" />
                    <span className="size-2 rounded-full bg-[#8FD0A8]" />
                    <span className="mx-2 h-3.5 flex-1 rounded-full" style={{ background: "rgba(121,160,216,0.12)" }} />
                  </div>
                  <div className="space-y-2.5 p-4">
                    <div className="flex items-center justify-between border-b pb-2.5" style={{ borderColor: "rgba(121,160,216,0.14)" }}>
                      <JanusEmblem className="size-4" />
                      <div className="flex gap-2">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="h-1.5 rounded-full transition-all duration-500"
                            style={{
                              width: 20,
                              background: pct > 0.45 ? "rgba(121,160,216,0.55)" : "rgba(121,160,216,0.18)",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="h-3.5 rounded-full transition-all duration-700" style={{ width: `${55 + pct * 30}%`, background: pct > 0.3 ? "rgba(245,242,234,0.75)" : "rgba(121,160,216,0.18)" }} />
                    <div className="h-3.5 rounded-full transition-all duration-700" style={{ width: `${35 + pct * 20}%`, background: pct > 0.4 ? "rgba(245,242,234,0.45)" : "rgba(121,160,216,0.14)" }} />
                    <div className="h-7 w-24 rounded-[3px] transition-all duration-700" style={{ background: pct > 0.6 ? "linear-gradient(120deg, #E0BD76, #C9A45C)" : "rgba(121,160,216,0.15)" }} />
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="h-11 rounded-[3px] border transition-all duration-700"
                          style={{
                            borderColor: pct > 0.75 ? "rgba(121,160,216,0.28)" : "rgba(121,160,216,0.12)",
                            background: pct > 0.75 ? "rgba(43,96,171,0.18)" : "rgba(121,160,216,0.07)",
                            transitionDelay: `${i * 120}ms`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* mobile mock — appears at the responsive step */}
                <AnimatePresence>
                  {pct > 0.84 && (
                    <motion.div
                      initial={reduced ? false : { opacity: 0, y: 18, rotate: -3 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="mt-4 w-[86px] rounded-[10px] border-[2.5px] sm:w-[96px]"
                      style={{
                        borderColor: "rgba(245,242,234,0.65)",
                        background: "rgba(12,33,56,0.9)",
                        boxShadow: "0 20px 40px -18px rgba(2,8,20,0.8), 0 0 40px -14px rgba(201,164,92,0.35)",
                      }}
                    >
                      <div className="mx-auto mt-1 h-0.5 w-6 rounded-full bg-[#C5D6EC]/30" />
                      <div className="space-y-1.5 p-2">
                        <JanusEmblem className="size-3" />
                        <div className="h-2 rounded-full bg-[#C5D6EC]/60" style={{ width: "85%" }} />
                        <div className="h-2 rounded-full bg-[#C5D6EC]/30" style={{ width: "60%" }} />
                        <div className="h-4 rounded-[2px]" style={{ background: "linear-gradient(120deg, #E0BD76, #C9A45C)" }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* run button — floating over the pane corner */}
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={run}
                    disabled={phase === "running"}
                    className={cn(
                      "btn-janus h-11 active:scale-[0.97]",
                      phase === "running" && "cursor-wait opacity-60",
                    )}
                  >
                    <span className="sweep" aria-hidden />
                    {phase === "running" ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="size-3 animate-pulse-soft rounded-full bg-current" aria-hidden />
                        {tr(WD_LIVE_BUILD.running)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        {phase === "ready" ? (
                          <ArrowCounterClockwise weight="bold" className="size-4" aria-hidden />
                        ) : (
                          <Play weight="fill" className="size-4 rtl:-scale-x-100" aria-hidden />
                        )}
                        {phase === "ready" ? tr(WD_LIVE_BUILD.restart) : tr(WD_LIVE_BUILD.start)}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* ── capability status bar — indicators activate DURING the build ── */}
            <div
              className="border-t px-4 py-4 sm:px-5"
              style={{ borderColor: "rgba(121,160,216,0.18)", background: "rgba(7,19,33,0.55)" }}
            >
              <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5" aria-live="polite">
                {WD_LIVE_BUILD.indicators.map((ind, i) => {
                  const on = indOn(i);
                  return (
                    <li
                      key={tr(ind)}
                      className={cn(
                        "relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-all duration-500",
                        on ? "text-[#DFE9F5]" : "text-[#9AA8BB]/60",
                      )}
                      style={{
                        borderColor: on ? "rgba(121,160,216,0.55)" : "rgba(121,160,216,0.18)",
                        background: on ? "rgba(43,96,171,0.16)" : "transparent",
                        boxShadow: on ? "0 0 24px -10px rgba(121,160,216,0.65)" : undefined,
                      }}
                    >
                      {/* activation line — fills when the capability goes live */}
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-[2px] ltr:origin-left rtl:origin-right transition-transform duration-700 ease-out"
                        style={{
                          transform: on ? "scaleX(1)" : "scaleX(0)",
                          background: "linear-gradient(90deg, #2B60AB, #79A0D8, #E0BD76)",
                        }}
                      />
                      <motion.span
                        aria-hidden
                        animate={on && !reduced ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="grid shrink-0 place-items-center"
                      >
                        {on ? (
                          <Check weight="bold" className="size-3.5 text-[#E0BD76]" />
                        ) : (
                          <span className="size-3.5 rounded-full border border-[#79A0D8]/30" />
                        )}
                      </motion.span>
                      {tr(ind)}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

/** A single source line in the code pane — appears as the build types it in. */
function CodeLine({
  visible,
  typing,
  className,
  children,
}: {
  visible: boolean;
  typing?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "transition-all duration-500 ease-out",
        visible ? "opacity-100 translate-y-0" : "h-0 overflow-hidden opacity-0 translate-y-1",
        className,
      )}
    >
      {children}
      {/* typing caret — rides the line currently being typed */}
      {typing && (
        <span
          className="ms-1 inline-block h-[13px] w-[7px] translate-y-[2px] animate-pulse-soft bg-[#E0BD76]"
          aria-hidden
        />
      )}
    </div>
  );
}
