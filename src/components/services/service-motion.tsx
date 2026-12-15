"use client";

/* ============================================================
   services · per-service motion (2026-12-15)

   Owner request: «لا عايز اكشن قوي كده لكل خدمه ويكون مناسب جدا فهمني»
   — every service gets its own strong, deliberate motion that fits
   what that service actually is, instead of one repeated fade.

   How it works
   ------------
   · The row is armed when it comes near the viewport. Only then does
     the CSS (services-motion.css) run the entrance for that slug.
   · The mask/animation is a PROGRESSIVE ENHANCEMENT, never a gate on
     visibility. The same fail-open contract as ClipReveal in
     components/shared/cinematic.tsx: a row that is already in view is
     never hidden; a row that is armed but missed by the observer is
     opened by a scroll/resize rect check and, last resort, an 8s
     timeout. Reduced motion never arms at all, so everything is simply
     visible and the CSS media query kills every keyframe.
   · Only transform / opacity / clip-path / stroke-dashoffset animate.
   ============================================================ */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/reveal-observer";
import "./services-motion.css";

type Phase = "idle" | "pending" | "play";

export function ServiceMotion({
  slug,
  index = 0,
  children,
}: {
  slug: string;
  index?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  /* Render settled (visible) on the server and on first paint; the mask
     is only ever applied to a row that is clearly below the fold. */
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setPhase("idle");
      return;
    }
    const viewport = () => window.innerHeight || document.documentElement.clientHeight || 0;
    const inViewNow = () => el.getBoundingClientRect().top < viewport() + 120;

    if (inViewNow()) {
      setPhase("play");
      return;
    }
    setPhase("pending");

    let settled = false;
    let io: IntersectionObserver | null = null;
    let timer = 0;
    let hold = 0;
    const cleanup = () => {
      io?.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(timer);
      window.clearTimeout(hold);
    };
    /* Rows that enter together cascade instead of firing as one block:
       at most 180ms of extra wait, so nothing is ever held back for long. */
    const stagger = Math.min(index, 2) * 90;
    const finish = () => {
      if (settled) return;
      settled = true;
      cleanup();
      if (stagger > 0) {
        hold = window.setTimeout(() => setPhase("play"), stagger);
      } else {
        setPhase("play");
      }
    };
    const check = () => {
      if (settled || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      if (r.top < viewport() + 120 && r.bottom > -120) finish();
    };

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) finish();
        },
        { rootMargin: "120px 0px 120px 0px", threshold: 0 },
      );
      io.observe(el);
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    /* Nothing may ever stay hidden. */
    timer = window.setTimeout(finish, 8000);
    check();

    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className="svm"
      data-svc={slug}
      data-phase={phase}
      style={{ "--svm-i": index } as CSSProperties}
    >
      {children}
    </div>
  );
}
