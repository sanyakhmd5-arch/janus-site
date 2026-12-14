"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/** Subscribe to the pointer-capability media query (SSR-safe, no mismatch). */
function subscribePointerFine(onChange: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Magnetic — subtle cursor attraction for primary CTAs (desktop only).
 *
 * The wrapped element drifts a few pixels toward the cursor while hovered,
 * on a soft spring, and settles back on leave. Touch devices and
 * prefers-reduced-motion render the children completely untouched.
 *
 * Purely visual: no size, layout or content change — a transform on a
 * wrapper only, so it can never reflow the page. The element type never
 * changes between server and client (no hydration mismatch); the effect
 * arms via an external-store subscription.
 */
export function Magnetic({
  children,
  strength = 0.3,
  max = 8,
  className,
}: {
  children: ReactNode;
  /** fraction of the cursor offset applied as translation */
  strength?: number;
  /** px cap so the pull stays subtle */
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribePointerFine,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false,
  );
  const enabled = !reduced && finePointer;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.28 });
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.28 });

  return (
    <motion.div
      ref={ref}
      className={className ? `inline-block ${className}` : "inline-block"}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseMove={
        enabled
          ? (e) => {
              const r = ref.current?.getBoundingClientRect();
              if (!r) return;
              const dx = e.clientX - (r.left + r.width / 2);
              const dy = e.clientY - (r.top + r.height / 2);
              x.set(Math.max(-max, Math.min(max, dx * strength)));
              y.set(Math.max(-max, Math.min(max, dy * strength * 0.7)));
            }
          : undefined
      }
      onMouseLeave={
        enabled
          ? () => {
              x.set(0);
              y.set(0);
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
