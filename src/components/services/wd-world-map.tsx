"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { WD_WORLD_MAP } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import WORLD_DOTS from "@/data/world-dots.json";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** origin (مشروعك هنا) sits near Egypt — % of the map box */
const ORIGIN = { x: 58.3, y: 35 };

/** viewBox crops the polar caps so the continents read larger */
const MAP_VIEW = { x: 0, y: 36, w: 1000, h: 394 };

/** map-box % → viewBox coords (x spans 1000, y spans the cropped band) */
const vx = (pct: number) => (pct / 100) * MAP_VIEW.w + MAP_VIEW.x;
const vy = (pct: number) => (pct / 100) * MAP_VIEW.h + MAP_VIEW.y;

/** connection curve from origin to a node (inside the cropped viewBox) */
function curveTo(x: number, y: number) {
  const ox = vx(ORIGIN.x);
  const oy = vy(ORIGIN.y);
  const nx = vx(x);
  const ny = vy(y);
  const mx = (ox + nx) / 2;
  const my = (oy + ny) / 2 - Math.abs(nx - ox) * 0.16 - 12;
  return `M${ox} ${oy} Q${mx} ${my} ${nx} ${ny}`;
}

/**
 * World Map — Global Reach (مش عارف توصل لعملائك؟).
 * A conceptual digital network on a dark-blue dotted world map — a SCROLL
 * STORY of digital reach being activated:
 *
 *   phase 1  the map assembles (dots arrive in waves)
 *   phase 2  the origin (مشروعك هنا) activates
 *   phase 3  the first connection draws itself
 *   phase 4  a pulse travels along the line
 *   phase 5  the first destination node activates · second route draws
 *   phase 6  third route draws · second node activates
 *   phase 7  fourth route draws · third node activates
 *   phase 8  the network reaches its stable state — the last node lights,
 *             the field illuminates and the RESULT appears: وصول أوسع
 *   phase 9  “موقعك يفتح لك باب الوصول.” becomes emphasized
 *
 * وصول أوسع is NOT a geographic node — it is the network's final state:
 * a gold-marked result label tethered to the network, appearing only
 * once every connection is alive.
 *
 * Desktop mouse: subtle parallax on the dot field, a soft cursor glow,
 * nodes brighten as the cursor approaches, the hovered node expands and
 * its label + connection light up. It is a VISUAL METAPHOR — no data
 * claims (disclaimer below). Reduced motion: the full, static network.
 */
export function WdWorldMap() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const dots = WORLD_DOTS.dots as [number, number][];

  const mapRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(reduced ? 9 : 0);

  /* the scroll story — progress through the map drives the phase (1..9) */
  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ["start 0.88", "end 0.62"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(9, Math.max(1, Math.ceil(v * 9)));
    setPhase((prev) => (prev === p ? prev : p));
  });
  /* sync once on mount (reload mid-page) so the story never starts late */
  useEffect(() => {
    if (reduced) return;
    const id = requestAnimationFrame(() => {
      const v = scrollYProgress.get();
      const p = Math.min(9, Math.max(0, Math.ceil(v * 9)));
      setPhase((prev) => (prev === p ? prev : p));
    });
    return () => cancelAnimationFrame(id);
  }, [reduced, scrollYProgress]);

  /* ── mouse interaction refs (direct DOM writes — no re-renders) ── */
  const dotsRef = useRef<SVGGElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const nodeInnerRefs = useRef<(SVGGElement | null)[]>([]);
  const lineRefs = useRef<(SVGGElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const resetMouse = () => {
    if (dotsRef.current) dotsRef.current.style.transform = "";
    if (labelsRef.current) labelsRef.current.style.transform = "";
    if (cursorGlowRef.current) cursorGlowRef.current.style.opacity = "0";
    nodeInnerRefs.current.forEach((n) => {
      if (n) {
        n.style.transform = "";
        n.style.filter = "";
      }
    });
    lineRefs.current.forEach((l) => {
      if (l) l.style.filter = "";
    });
    labelRefs.current.forEach((l) => {
      if (l) l.style.borderColor = l.dataset.baseBorder || "";
      if (l) l.style.boxShadow = "none";
    });
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;

      /* parallax — the dot field drifts with, labels counter-drift against */
      const nx = x / w - 0.5;
      const ny = y / h - 0.5;
      if (dotsRef.current) {
        dotsRef.current.style.transform = `translate(${nx * 7}px, ${ny * 5}px)`;
      }
      if (labelsRef.current) {
        labelsRef.current.style.transform = `translate(${nx * -4}px, ${ny * -3}px)`;
      }
      /* soft cursor glow follows */
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.opacity = "1";
        cursorGlowRef.current.style.transform = `translate(${x - 190}px, ${y - 130}px)`;
      }

      /* nodes brighten as the cursor approaches; the hovered node expands */
      const conns = WD_WORLD_MAP.connections;
      let nearest = -1;
      let nearestD = Infinity;
      conns.forEach((n, i) => {
        const px = (n.x / 100) * w;
        const py = (n.y / 100) * h;
        const d = Math.hypot(px - x, py - y);
        if (d < nearestD) {
          nearestD = d;
          nearest = i;
        }
        const b = Math.max(0, Math.min(1, 1 - d / 230));
        const el = nodeInnerRefs.current[i];
        if (el) {
          if (b > 0.02) {
            el.style.transform = `scale(${1 + b * 0.16})`;
            el.style.filter = `drop-shadow(0 0 ${3 + b * 9}px rgba(121,160,216,${(0.4 * b).toFixed(2)}))`;
          } else {
            el.style.transform = "";
            el.style.filter = "";
          }
        }
      });

      /* hovered node: its label + connection light up */
      conns.forEach((_, i) => {
        const hovered = i === nearest && nearestD < 90;
        const line = lineRefs.current[i];
        if (line) {
          line.style.filter = hovered
            ? "drop-shadow(0 0 5px rgba(121,160,216,0.55))"
            : "";
        }
        const label = labelRefs.current[i];
        if (label) {
          if (hovered) {
            label.style.borderColor = "rgba(121,160,216,0.75)";
            label.style.boxShadow = "0 0 26px -8px rgba(121,160,216,0.6)";
          } else {
            label.style.borderColor = label.dataset.baseBorder || "";
            label.style.boxShadow = "none";
          }
        }
      });
    });
  };

  /* phase gates — one route per scroll wave (repeated but controlled):
     route 1 draws at 3 → pulse 4 → node 1 at 5, then each following wave
     draws the next route and lights the previous wave's destination */
  const linePhase = (i: number) => [3, 5, 6, 7][i] ?? 7;
  const nodePhase = (i: number) => [5, 6, 7, 8][i] ?? 8;
  const dotWave = (i: number) => i % 3;
  /* the network is alive — nodes breathe once every connection exists */
  const NETWORK_LIVE = 8;

  return (
    <section id="global-reach" className="section-pad relative border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              index="II"
              kicker={WD_WORLD_MAP.kicker}
              headline={WD_WORLD_MAP.headline}
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="text-pretty text-base leading-8 text-muted-foreground lg:text-end lg:text-lg">
              {tr(WD_WORLD_MAP.copy)}
            </p>
          </Reveal>
        </div>

        {/* the statement — emphasized as the finale of the scroll story */}
        <Reveal delay={0.2}>
          <p
            className={cn(
              "mt-8 font-display text-3xl font-black leading-snug text-gold-grad transition-all duration-1000 sm:text-4xl lg:text-5xl",
              phase >= 9 ? "map-statement-lit" : undefined,
            )}
          >
            {tr(WD_WORLD_MAP.statement)}
          </p>
        </Reveal>

        {/* ── the map ── */}
        <Reveal delay={0.1} className="mt-10">
          <div
            ref={mapRef}
            onMouseMove={onMouseMove}
            onMouseLeave={resetMouse}
            className="relative w-full overflow-hidden rounded-[6px] border"
            style={{
              borderColor: "rgba(121,160,216,0.22)",
              background:
                "radial-gradient(90% 120% at 50% 0%, rgba(19,44,80,0.9) 0%, rgba(11,31,58,0.95) 45%, #071321 100%)",
              boxShadow: "inset 0 0 120px -30px rgba(7,19,33,0.9), 0 40px 90px -50px rgba(2,8,20,0.7)",
            }}
          >
            <div className="relative w-full" style={{ aspectRatio: "1000 / 394" }}>
              <svg
                viewBox="0 36 1000 394"
                className="absolute inset-0 h-full w-full"
                aria-hidden
                preserveAspectRatio="none"
              >
                {/* fine grid — assembles first */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.9 }}
                >
                  {Array.from({ length: 19 }, (_, i) => (
                    <line key={`v${i}`} x1={(i + 1) * 50} y1={MAP_VIEW.y} x2={(i + 1) * 50} y2={MAP_VIEW.y + MAP_VIEW.h} stroke="rgba(121,160,216,0.07)" strokeWidth="1" />
                  ))}
                  {Array.from({ length: 7 }, (_, i) => (
                    <line key={`h${i}`} x1="0" y1={MAP_VIEW.y + (i + 1) * 49} x2="1000" y2={MAP_VIEW.y + (i + 1) * 49} stroke="rgba(121,160,216,0.07)" strokeWidth="1" />
                  ))}
                </motion.g>

                {/* land dots — arrive in three waves (the map assembling) */}
                <g ref={dotsRef} className="wd-map-dots" fill="#79A0D8" style={{ transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)" }}>
                  {[0, 1, 2].map((wave) => (
                    <motion.g
                      key={`wave-${wave}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: phase >= 1 ? 1 : 0 }}
                      transition={{ duration: 0.9, delay: wave * 0.28, ease: "easeOut" }}
                    >
                      {dots.map(([c, r], i) =>
                        dotWave(i) === wave ? (
                          <circle key={`${c}-${r}`} cx={c * 10 + 5} cy={r * 10 + 5} r={1.7} opacity={0.34} />
                        ) : null,
                      )}
                    </motion.g>
                  ))}
                </g>

                {/* animated connections — draw with the story, then flow */}
                {WD_WORLD_MAP.connections.map((n, i) => {
                  const lp = linePhase(i);
                  return (
                    <g key={n.id} ref={(el) => { lineRefs.current[i] = el; }}>
                      <motion.path
                        d={curveTo(n.x, n.y)}
                        fill="none"
                        stroke="#2B60AB"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0.5 : 0 }}
                        animate={{
                          pathLength: phase >= lp ? 1 : 0,
                          opacity: phase >= lp ? 0.5 : 0,
                        }}
                        transition={{ duration: reduced ? 0 : 1.1, ease: "easeInOut" }}
                      />
                      {phase >= lp + 1 && !reduced && (
                        <motion.path
                          d={curveTo(n.x, n.y)}
                          fill="none"
                          stroke="#79A0D8"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeDasharray="4 10"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.9 }}
                          transition={{ duration: 0.8 }}
                          style={{ animation: "map-flow 2.8s linear infinite", animationDelay: `${i * 0.5}s` }}
                        />
                      )}
                      {/* travelling pulse — journeys origin → destination
                          once the line exists (SMIL; reduced-motion safe) */}
                      {phase >= lp + 1 && !reduced && (
                        <g>
                          <circle r="5" fill="rgba(121,160,216,0.22)">
                            <animateMotion
                              dur="3.6s"
                              begin={`${i * 0.55}s`}
                              repeatCount="indefinite"
                              path={curveTo(n.x, n.y)}
                            />
                          </circle>
                          <circle r="1.9" fill="#E0BD76">
                            <animateMotion
                              dur="3.6s"
                              begin={`${i * 0.55}s`}
                              repeatCount="indefinite"
                              path={curveTo(n.x, n.y)}
                            />
                          </circle>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* connection nodes — activate with their route, pulse in sequence */}
                {WD_WORLD_MAP.connections.map((n, i) => {
                  const np = nodePhase(i);
                  return (
                    <motion.g
                      key={`node-${n.id}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={phase >= np ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      style={{ transformOrigin: `${vx(n.x)}px ${vy(n.y)}px` }}
                    >
                      <g
                        ref={(el) => { nodeInnerRefs.current[i] = el; }}
                        style={{ transformBox: "fill-box", transformOrigin: "center", transition: "transform 0.35s ease, filter 0.35s ease" }}
                      >
                        <circle
                          cx={vx(n.x)}
                          cy={vy(n.y)}
                          r="9"
                          fill="none"
                          stroke="#79A0D8"
                          strokeWidth="1"
                          opacity="0.30"
                          className={cn(!reduced && phase >= NETWORK_LIVE && "map-node-pulse")}
                          style={!reduced && phase >= NETWORK_LIVE ? { animationDelay: `${i * 0.45}s` } : undefined}
                        />
                        <circle cx={vx(n.x)} cy={vy(n.y)} r="3.4" fill="#79A0D8" />
                      </g>
                    </motion.g>
                  );
                })}

                {/* origin — مشروعك هنا (phase 2) */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={phase >= 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  style={{ transformOrigin: `${vx(ORIGIN.x)}px ${vy(ORIGIN.y)}px` }}
                >
                  <circle cx={vx(ORIGIN.x)} cy={vy(ORIGIN.y)} r="16" fill="none" stroke="#C9A45C" strokeWidth="1" opacity="0.35" className={reduced ? undefined : "map-node-pulse"} />
                  <circle cx={vx(ORIGIN.x)} cy={vy(ORIGIN.y)} r="14" fill="rgba(201,164,92,0.14)" />
                  <circle cx={vx(ORIGIN.x)} cy={vy(ORIGIN.y)} r="5.5" fill="#C9A45C" />
                  <circle cx={vx(ORIGIN.x)} cy={vy(ORIGIN.y)} r="2.2" fill="#F5F2EA" />
                </motion.g>

                {/* the RESULT — وصول أوسع: not a place on the map but the
                    network's final state. A dashed tether rises from the
                    result label into the living network field (phase 8). */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase >= NETWORK_LIVE ? 1 : 0 }}
                  transition={{ duration: 0.8, delay: 0.35 }}
                >
                  <motion.path
                    d={`M${vx(WD_WORLD_MAP.finalState.x)} ${vy(WD_WORLD_MAP.finalState.y - 4.5)} L${vx(WD_WORLD_MAP.finalState.x)} ${vy(WD_WORLD_MAP.finalState.y - 11)}`}
                    stroke="#79A0D8"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="2 5"
                    initial={{ pathLength: reduced ? 1 : 0 }}
                    animate={{ pathLength: phase >= NETWORK_LIVE ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.7, delay: 0.5, ease: "easeOut" }}
                    opacity="0.55"
                  />
                  <circle
                    cx={vx(WD_WORLD_MAP.finalState.x)}
                    cy={vy(WD_WORLD_MAP.finalState.y - 11)}
                    r="2.6"
                    fill="#79A0D8"
                    className={reduced ? undefined : "map-node-pulse"}
                  />
                </motion.g>
              </svg>

              {/* soft cursor glow — follows the pointer across the network */}
              <div
                ref={cursorGlowRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-[260px] w-[380px] opacity-0"
                style={{
                  transition: "opacity 0.6s ease, transform 0.12s linear",
                  background:
                    "radial-gradient(50% 50% at 50% 50%, rgba(43,96,171,0.12) 0%, transparent 70%)",
                  mixBlendMode: "screen",
                }}
              />

              {/* drifting map illumination — the network lit from within (phase 8) */}
              {!reduced && (
                <div
                  aria-hidden
                  className={cn(
                    "map-illum pointer-events-none absolute -inset-[12%] transition-opacity duration-1000",
                    phase >= 8 ? "opacity-100" : "opacity-0",
                  )}
                  style={{
                    mixBlendMode: "screen",
                    background:
                      "radial-gradient(42% 58% at 32% 38%, rgba(43,96,171,0.16) 0%, transparent 66%), radial-gradient(36% 52% at 70% 62%, rgba(121,160,216,0.11) 0%, transparent 60%)",
                  }}
                />
              )}

              {/* HTML label overlays (readable at every size, arrive with their node) */}
              <div ref={labelsRef} className="absolute inset-0" style={{ transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)" }}>
                {/* origin label — sits over the Mediterranean (fewer dots) */}
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="absolute -translate-x-1/2 -translate-y-[185%] whitespace-nowrap rounded-full border px-3 py-1 text-[10px] font-black sm:text-xs"
                  style={{
                    left: `${ORIGIN.x}%`,
                    top: `${ORIGIN.y}%`,
                    borderColor: "rgba(201,164,92,0.55)",
                    background: "rgba(7,19,33,0.88)",
                    color: "#E0BD76",
                    boxShadow: "0 0 24px -6px rgba(201,164,92,0.45)",
                  }}
                >
                  {tr(WD_WORLD_MAP.center)}
                </motion.span>

                {/* the RESULT — وصول أوسع (phase 8): the network's outcome,
                    not a geographic node. Gold-marked, tethered, breathing. */}
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={phase >= NETWORK_LIVE ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
                  className="absolute z-[1] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5"
                  style={{
                    left: `${WD_WORLD_MAP.finalState.x}%`,
                    top: `${WD_WORLD_MAP.finalState.y}%`,
                    borderColor: "rgba(201,164,92,0.55)",
                    background: "rgba(7,19,33,0.92)",
                    boxShadow: "0 0 30px -8px rgba(201,164,92,0.5)",
                  }}
                >
                  <span
                    aria-hidden
                    className={cn("size-1.5 rotate-45 bg-gold", !reduced && "map-result-breath")}
                  />
                  <span className="text-[10.5px] font-black text-gold sm:text-xs">
                    {tr(WD_WORLD_MAP.finalState.label)}
                  </span>
                </motion.span>
                {WD_WORLD_MAP.connections.map((n, i) => (
                  <motion.span
                    key={`lbl-${n.id}`}
                    ref={(el) => { labelRefs.current[i] = el as HTMLSpanElement; }}
                    data-base-border="rgba(121,160,216,0.35)"
                    initial={{ opacity: 0, y: 5 }}
                    animate={phase >= nodePhase(i) ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    /* the Gulf node sits beside the Egypt origin — its label
                       drops BELOW the node to keep the cluster readable */
                    className={cn(
                      "absolute -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[9.5px] font-bold sm:px-3 sm:text-[11.5px]",
                      ["riyadh", "abudhabi", "doha", "kuwait", "muscat"].includes(n.id) ? "translate-y-3.5" : "-translate-y-[135%]",
                    )}
                    style={{
                      left: `${n.x}%`,
                      top: `${n.y}%`,
                      borderColor: "rgba(121,160,216,0.35)",
                      background: "rgba(7,19,33,0.82)",
                      color: "#C5D6EC",
                      transition: "border-color 0.35s ease, box-shadow 0.35s ease",
                    }}
                  >
                    <span className="font-bold">{tr(n.label)}</span>
                    <span className="mx-1 opacity-40">·</span>
                    <span className="opacity-75">{tr(n.country ?? { ar: "", en: "" })}</span>
                  </motion.span>
                ))}
              </div>

              {/* scoped keyframes + statement emphasis */}
              <style>{`
                @keyframes map-flow { to { stroke-dashoffset: -24; } }
                @keyframes map-pulse { 0%,100% { opacity: .3; transform: scale(1); } 50% { opacity: .7; transform: scale(1.18); } }
                .map-node-pulse { transform-box: fill-box; transform-origin: center; animation: map-pulse 3.2s ease-in-out infinite; }
                @keyframes map-result-breath-kf {
                  0%, 100% { box-shadow: 0 0 0 0 rgba(201,164,92,0.55); }
                  50% { box-shadow: 0 0 8px 2px rgba(201,164,92,0.35); }
                }
                .map-result-breath { animation: map-result-breath-kf 2.6s ease-in-out infinite; }
                .map-statement-lit {
                  text-shadow: 0 0 34px rgba(201,164,92,0.38), 0 0 90px rgba(201,164,92,0.18);
                }
                /* small screens render the map ~0.34× — keep the land dots
                   legible so nodes never read as floating in empty space
                   (progressive: browsers without CSS geometry keep r=1.7) */
                @media (max-width: 767px) {
                  .wd-map-dots circle { r: 2.6px; opacity: 0.42; }
                }
                @media (prefers-reduced-motion: reduce) { .map-node-pulse { animation: none; } .map-result-breath { animation: none; } }
              `}</style>
            </div>
          </div>
        </Reveal>

        {/* ── closing — centred, focused ── */}
        <div className="mt-10 flex flex-col items-center gap-6 text-center">
          <Reveal className="max-w-2xl">
            <p className="text-pretty text-base leading-8 text-muted-foreground">
              {tr(WD_WORLD_MAP.closing)}
            </p>
            <p className="mt-4 text-pretty font-display text-xl font-black leading-snug sm:text-2xl">
              {tr(WD_WORLD_MAP.invite)}{" "}
              <span className="text-gold">{tr(WD_WORLD_MAP.inviteAction)}</span>
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link href="/contact" className="btn-janus">
              <span className="sweep" aria-hidden />
              {tr(WD_WORLD_MAP.cta)}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
