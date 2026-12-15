"use client";

/* ============================================================
   janus-v3 · cinematic motion toolkit (2026-12-15)

   ONE shared foundation for the website-wide cinematic layer,
   built exclusively on framer-motion (an existing dependency —
   no new packages). It EXTENDS the two approved motion layers
   (framer `Reveal` + the CSS `data-rv` observer) and never
   competes with them:

   · useCine()            deterministic reduced-motion read
   · CineHeading          per-line masked heading reveals with
                          three distinct techniques
   · CineImage            directional clip-path mask + scale-settle
                          image reveal (transform/opacity only)
   · Stagger/StaggerItem  coordinated section/card entrances
   · ambient layers       ScanAmbient · OrbitAmbient · GrowthAmbient
                          (CSS-driven, gated by html.motion-ok AND
                          in-view, paused off-screen)

   Rules honoured (owner prompt §5/§8/§11/§12):
   · transform + opacity only — no layout properties animated
   · every entrance degrades to instant visibility under
     prefers-reduced-motion and when JS/SSR renders static markup
   · ambient movement stops under reduced motion and off-screen
   ============================================================ */

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export const CINE_EASE = [0.22, 1, 0.36, 1] as const;
export const CINE_SPRING = [0.34, 1.56, 0.64, 1] as const;

/** Deterministic reduced-motion read — mounts settled (visible),
 *  then flips if the OS preference says so. Mirrors the proven
 *  pattern in shared/reveal.tsx. */
export function useCine(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

/* ── 1 · Heading reveals — three techniques, one API ──────────────
   Each page picks a DIFFERENT technique so no two heroes share
   the same visual sequence (§6.1 / §7). All are line-masked so
   Arabic shaping is never broken mid-animation (the mask wraps
   the whole line). */

type HeadingTechnique = "curtain" | "focus" | "drift";

const LINE_TECHNIQUE: Record<HeadingTechnique, (reduced: boolean) => Record<string, unknown>> = {
  /** curtain — the line rises out of an overflow mask (classic) */
  curtain: (reduced) => (reduced ? {} : {
    initial: { y: "112%" },
    animate: { y: "0%" },
    transition: { duration: 1.05, ease: CINE_EASE },
  }),
  /** focus — the line sharpens from blur + slight scale (cinema lens) */
  focus: (reduced) => (reduced ? {} : {
    initial: { opacity: 0, scale: 1.04, filter: "blur(10px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.15, ease: CINE_EASE },
  }),
  /** drift — the line slides in from the reading-start edge */
  drift: (reduced) => (reduced ? {} : {
    initial: { opacity: 0, x: "var(--cine-drift, 34px)" },
    animate: { opacity: 1, x: "0px" },
    transition: { duration: 0.95, ease: CINE_EASE },
  }),
};

export function CineHeading({
  lines,
  technique = "curtain",
  as: Tag = "h1",
  className,
  lineClassName,
  delay = 0.12,
  stagger = 0.14,
}: {
  lines: string[];
  technique?: HeadingTechnique;
  as?: "h1" | "h2" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduced = useCine();
  const props = LINE_TECHNIQUE[technique](reduced);
  return (
    <Tag className={className}>
      {lines.map((line, i) =>
        technique === "curtain" ? (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={`block ${lineClassName ?? ""}`}
              {...props}
              transition={{ ...(props as { transition?: object }).transition, delay: delay + i * stagger }}
            >
              {line}
            </motion.span>
          </span>
        ) : (
          <motion.span
            key={i}
            className={`block ${lineClassName ?? ""}`}
            {...props}
            transition={{ ...(props as { transition?: object }).transition, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        ),
      )}
    </Tag>
  );
}

/* ── 2 · CineImage — cinematic masked image reveal ────────────────
   Directional clip-path curtain + gentle scale settle (1.06 → 1).
   The image ITSELF always renders in the DOM (never gated on an
   animation trigger — prompt §3: "The image must remain visible
   and must not depend on an animation trigger to load"); only
   the wrapper carries the entrance. Under reduced motion or no
   JS the clip is simply absent. */

type MaskDirection = "up" | "start" | "curtain";

const MASK_FROM: Record<MaskDirection, string> = {
  up: "inset(100% 0% 0% 0%)",
  start: "inset(0% 100% 0% 0%)",
  curtain: "inset(0% 0% 100% 0%)",
};

export function CineImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  imgClassName = "object-cover",
  priority = false,
  direction = "up",
  delay = 0.1,
  duration = 1.15,
  scaleFrom = 1.06,
  ambient = false,
  ambientClassName,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  direction?: MaskDirection;
  delay?: number;
  duration?: number;
  scaleFrom?: number;
  /** slow settling float AFTER the reveal (§6.1 ambient movement) */
  ambient?: boolean;
  ambientClassName?: string;
}) {
  const reduced = useCine();
  return (
    <div className={`cine-img ${className ?? ""}`}>
      <motion.div
        className="cine-img__clip h-full w-full"
        initial={false}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
        transition={{ duration, delay, ease: CINE_EASE }}
      >
        {ambient && !reduced ? (
          <motion.div
            className={`cine-img__ambient ${ambientClassName ?? ""}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
              priority={priority}
              className={imgClassName}
            />
          </motion.div>
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            priority={priority}
            className={imgClassName}
          />
        )}
      </motion.div>
      {/* hairline underline that draws in with the mask */}
      <motion.span
        aria-hidden
        className="cine-img__line"
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, delay: delay + 0.25, ease: CINE_EASE }}
      />
    </div>
  );
}

/* ── 2b · ClipReveal — fail-open masked reveal ─────────────────────
   The mask is a PROGRESSIVE ENHANCEMENT, never a gate on visibility.

   Why this exists (2026-12-15, live-deploy defect): the previous
   implementation armed the mask with framer-motion `whileInView`
   (`initial={{ clipPath: "inset(…)" }}`, `viewport.margin: "-80px"`).
   An IntersectionObserver does not reliably report an intersection
   for a wrapper whose only child is clipped to zero height: on the
   deployed site the observer answered `isIntersecting: false` with a
   zero intersection ratio while the wrapper sat in the middle of the
   viewport, so `whileInView` never fired. The wrapper kept
   `clip-path: inset(0% 0% 100% 0%)`, the box stayed empty, and
   because Chrome defers `loading="lazy"` images inside a zero-area
   clip the image never even started downloading (naturalWidth 0).
   Four images on /about/story and one on /about/mission were lost.

   The fix: the mask is only ever armed when the element starts
   clearly below the fold, and it ALWAYS opens — on intersect, on a
   rect check during scroll/resize, or on a timeout — so a missed
   observer can cost the animation but never the image. Already-visible
   elements (cold load, restored scroll position, deep link) are never
   masked at all, and reduced motion / no JS renders it open. */

export function ClipReveal({
  children,
  from = "inset(0% 0% 100% 0%)",
  duration = 1.1,
  delay = 0.1,
  scaleFrom,
  className,
  style,
}: {
  children: ReactNode;
  /** masked state to open from (a clip-path value) */
  from?: string;
  duration?: number;
  delay?: number;
  /** optional scale settle, e.g. 1.06 → 1 */
  scaleFrom?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  /* Fail-open: render open, and only close once we know the element is
     off-screen (where a closed mask cannot be seen). */
  const [open, setOpen] = useState(true);
  const reduced = useCine();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      setOpen(true);
      return;
    }
    const viewport = () => window.innerHeight || document.documentElement.clientHeight || 0;
    /* In view already (cold load, restored scroll, deep link) → no mask. */
    if (el.getBoundingClientRect().top < viewport() + 200) {
      setOpen(true);
      return;
    }
    setOpen(false);

    let settled = false;
    let io: IntersectionObserver | null = null;
    let timer = 0;
    const cleanup = () => {
      io?.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(timer);
    };
    const finish = () => {
      if (settled) return;
      settled = true;
      cleanup();
      setOpen(true);
    };
    const check = () => {
      if (settled || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      if (r.top < viewport() + 200 && r.bottom > -200) finish();
    };

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) finish();
        },
        { rootMargin: "200px 0px 200px 0px", threshold: 0 },
      );
      io.observe(el);
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    /* Last resort: nothing may stay hidden, ever. */
    timer = window.setTimeout(finish, 8000);
    check();

    return cleanup;
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        clipPath: open ? "inset(0% 0% 0% 0%)" : from,
        transform: !open && scaleFrom ? `scale(${scaleFrom})` : undefined,
        transition: open
          ? `clip-path ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s`
          : "none",
      }}
    >
      {children}
    </div>
  );
}

/* ── 3 · Stagger — coordinated section entrances ────────────────── */

export const cineStaggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

export const cineStaggerChild: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: CINE_EASE },
  },
};

export function Stagger({
  children,
  className,
  once = true,
  margin = "-8% 0px",
}: {
  children: ReactNode;
  className?: string;
  once?: boolean;
  margin?: string;
}) {
  const reduced = useCine();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={cineStaggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduced = useCine();
  const Comp = motion[as];
  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Comp variants={cineStaggerChild} className={className}>
      {children}
    </Comp>
  );
}

/* ── 4 · Ambient hero layers — pure CSS (see globals.css `janus-v3`)
   JS here only gates them on in-view so they never burn cycles
   off-screen (§11). They self-disable under reduced motion. */

export function AmbientGate({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useCine();
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) setOn(e.isIntersecting);
      },
      { rootMargin: "10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);
  return (
    <div ref={ref} aria-hidden className={`${className ?? ""} ${on ? "is-live" : ""}`}>
      {children}
    </div>
  );
}
