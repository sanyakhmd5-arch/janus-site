"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * Deterministic reduced-motion read. framer-motion's `useReducedMotion`
 * captures a stale value during hydration (its module state is not yet
 * initialized), which can render the animated variant for reduced-motion
 * users and leave `whileInView` entrances stuck at opacity 0. Reading the
 * media query after mount keeps the reduced branch deterministic while
 * preserving identical behavior under normal motion. (Render-integrity
 * hotfix — no visual change under default motion.)
 */
function useReducedMotionDeterministic() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)") : undefined;
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

/** Cinematic scroll-reveal: rise + soft blur. Respects reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  once = true,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const reduced = useReducedMotionDeterministic();
  const Comp = motion[as];

  /* The distinct keys force a remount when the mode flips: the animated
     element carries framer's inline initial styles (opacity 0 …), which
     are not cleared by a plain re-render. Under reduced motion we mount
     a fresh, unanimated node so entrances are instantly visible. */
  if (reduced) {
    return (
      <Comp key="settled" className={className}>
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      key="animated"
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: easeOut }}
    >
      {children}
    </Comp>
  );
}

/** Stagger container + item helpers. */
export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easeOut },
  },
};

/** Words reveal for headlines — each line rises with a mask. */
export function MaskedLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "span",
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}) {
  const reduced = useReducedMotionDeterministic();
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={reduced ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1.1,
              delay: delay + i * 0.12,
              ease: easeOut,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
