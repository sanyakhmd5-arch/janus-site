"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   CountUp — number counter that runs ONCE when the element enters
   the viewport (round-two §4.3: services numbers 00→N over 700ms,
   packages prices count upward).

   · Duration configurable (default 700ms), ease-out cubic.
   · prefers-reduced-motion: the final value renders immediately
     (§4.5 — stop counters).
   · Server + first client render both start from 0 (hydration-safe);
     the final value only appears after the intersection fires.
   ============================================================ */
export function CountUp({
  to,
  pad = 0,
  ms = 700,
  className,
  format = false,
}: {
  to: number;
  /** zero-pad width (2 → "05") */
  pad?: number;
  /** animation duration in ms */
  ms?: number;
  className?: string;
  /** group thousands with locale separators (prices) */
  format?: boolean;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVal(to);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const t0 = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / ms);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(eased * to));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, ms]);

  const text = format ? val.toLocaleString("en-US") : String(val).padStart(pad, "0");

  return (
    <span ref={ref} className={`jh-count ${className ?? ""}`} dir="ltr">
      {text}
    </span>
  );
}
