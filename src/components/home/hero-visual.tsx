"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { JanusEmblem } from "@/components/janus/emblem";

const easeOut = [0.22, 1, 0.36, 1] as const;

const Janus3D = dynamic(
  () => import("@/components/janus/janus-3d").then((m) => ({ default: m.Janus3D })),
  { ssr: false },
);

/** WebGL failure → fall back silently to the SVG medallion. */
class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Capable device + user allows motion → mount the WebGL sculpture. */
function use3dAllowed(reduced: boolean) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const id = requestAnimationFrame(() => {
      let ok = false;
      try {
        const conn = (
          navigator as Navigator & {
            connection?: { effectiveType?: string; saveData?: boolean };
            deviceMemory?: number;
          }
        ).connection;
        const slow = !!conn && /(^|\b)2g/.test(conn.effectiveType ?? "");
        const saveData = !!conn?.saveData;
        const lowMem =
          typeof (navigator as Navigator & { deviceMemory?: number })
            .deviceMemory === "number" &&
          (navigator as Navigator & { deviceMemory?: number }).deviceMemory! < 3;
        const canvas = document.createElement("canvas");
        const webgl = !!(
          canvas.getContext("webgl2") || canvas.getContext("webgl")
        );
        ok = !slow && !saveData && !lowMem && webgl;
      } catch {
        ok = false;
      }
      setAllowed(ok);
    });
    return () => cancelAnimationFrame(id);
  }, [reduced]);
  return allowed;
}

/**
 * The JANUS symbol stage — the hero's visual centerpiece.
 *
 * Layered composition (back → front):
 *   atmospheric bloom (blue + a whisper of gold)
 *   JANUS-inspired circular geometry (two opposing gold arcs)
 *   grounded shadow
 *   the sculpture itself — WebGL when the device allows it,
 *   otherwise a premium vector medallion
 */
export function HeroVisual({ ready }: { ready: boolean }) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const allow3d = use3dAllowed(!!reduced);
  const [glReady, setGlReady] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const emblemX = useTransform(sx, [-1, 1], [-12, 12]);
  const emblemY = useTransform(sy, [-1, 1], [-9, 9]);
  const ringX = useTransform(sx, [-1, 1], [18, -18]);
  const ringY = useTransform(sy, [-1, 1], [13, -13]);
  const bloomX = useTransform(sx, [-1, 1], [26, -26]);
  const bloomY = useTransform(sy, [-1, 1], [19, -19]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const scrollFade = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <motion.div
      ref={wrapRef}
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative mx-auto aspect-square w-full max-w-[min(100%,74vh)]"
      style={{ opacity: scrollFade }}
      aria-hidden
    >
      {/* ── soft volumetric dome — light gathering from above ── */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[-16%] h-[95%] w-[80%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(52% 100% at 50% 0%, rgba(128,170,228,0.16) 0%, rgba(128,170,228,0.05) 55%, transparent 78%)",
        }}
        initial={reduced ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 2.6, delay: 0.9 }}
      />

      {/* ── atmospheric bloom behind the symbol ── */}
      <motion.div
        className="absolute -inset-[32%]"
        style={{
          x: bloomX,
          y: bloomY,
          background: "var(--hero-symbol-glow)",
        }}
        initial={reduced ? false : { opacity: 0, scale: 1.06 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2.2, delay: 0.3, ease: easeOut }}
      />

      {/* tight cool halo hugging the medallion edge */}
      <motion.div
        className="absolute inset-[1%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, transparent 68%, rgba(110,152,210,0.14) 82%, transparent 96%)",
        }}
        initial={reduced ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 2.4, delay: 0.7 }}
      />

      {/* ── JANUS-inspired circular geometry ──
          two quiet arcs facing outward (the two perspectives),
          replacing the old radar crosshairs. */}
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute -inset-[7%] h-[114%] w-[114%] text-foreground"
        style={{ x: ringX, y: ringY }}
        initial={reduced ? false : { opacity: 0, scale: 1.08 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, delay: 0.55, ease: easeOut }}
      >
        <circle
          cx="50"
          cy="50"
          r="48.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.18"
          opacity="0.14"
        />
        <circle
          cx="50"
          cy="50"
          r="43"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.14"
          opacity="0.09"
        />
        {/* the two gold arcs — opposing perspectives */}
        <circle
          cx="50"
          cy="50"
          r="48.6"
          fill="none"
          stroke="#C9A45C"
          strokeWidth="0.4"
          strokeLinecap="round"
          strokeDasharray="9 296.4"
          strokeDashoffset="10"
          opacity="0.55"
          transform="rotate(-56 50 50)"
        />
        <circle
          cx="50"
          cy="50"
          r="48.6"
          fill="none"
          stroke="#C9A45C"
          strokeWidth="0.4"
          strokeLinecap="round"
          strokeDasharray="9 296.4"
          strokeDashoffset="10"
          opacity="0.55"
          transform="rotate(124 50 50)"
        />
      </motion.svg>

      {/* ── grounded shadow — soft, wide, beneath the medallion ── */}
      <div className="absolute bottom-[1%] left-1/2 h-[8%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[rgba(2,8,20,0.55)] blur-3xl" />
      <div className="absolute bottom-[3.5%] left-1/2 h-[3.5%] w-[34%] -translate-x-1/2 rounded-[50%] bg-[rgba(2,8,20,0.45)] blur-2xl" />

      {/* ── vector emblem (fallback / reduced motion) ──
          the official JANUS master logo, transparent, floating directly
          on the hero background — no medallion disc, frame or sweep
          (brand-identity rule) */}
      <motion.div
        className="absolute inset-[6%]"
        style={{
          x: emblemX,
          y: emblemY,
          opacity: glReady ? 0 : 1,
          visibility: glReady ? "hidden" : "visible",
        }}
        initial={reduced ? false : { opacity: 0, scale: 0.9, filter: "blur(12px)" }}
        animate={ready ? { scale: 1, filter: "blur(0px)" } : {}}
        transition={{ duration: 1.8, delay: 0.2, ease: easeOut }}
      >
        {/* the official emblem — same footprint the disc+inset zone had */}
        <div className="absolute inset-[11%] flex items-center justify-center">
          <JanusEmblem className="h-full w-full" />
        </div>
      </motion.div>

      {/* ── WebGL sculpture — capable devices, motion allowed ── */}
      {allow3d && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: glReady ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <GLBoundary>
            <Janus3D onReady={() => setGlReady(true)} />
          </GLBoundary>
        </motion.div>
      )}
    </motion.div>
  );
}
