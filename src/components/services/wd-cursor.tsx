"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLang } from "@/lib/i18n";

/**
 * WdCursor — minimal premium cursor for the web-development page.
 *
 * A small JANUS-BLUE dot that follows the pointer exactly + a thin ring
 * that trails it with a soft lag. Over interactive elements the ring
 * enlarges subtly; over the showcase stage it becomes a tiny "VIEW / عرض"
 * pill so the gallery reads as a live preview.
 *
 * Discipline (spec §17):
 * - mounts its visuals ONLY for (hover + fine pointer) without reduced motion
 * - never renders on touch devices (native cursor untouched)
 * - no trail, no huge shapes — one dot, one ring, transform-only movement
 * - the native cursor is hidden via an <html> class that is removed on unmount
 */
export function WdCursor() {
  const { tr } = useLang();
  const [mode, setMode] = useState<"default" | "link" | "view">("default");
  const [pressed, setPressed] = useState(false);
  const [active, setActive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  /* label is part of the DOM only while the cursor exists */
  const label = tr({ ar: "عرض", en: "VIEW" });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const on = fine.matches && !reduce.matches;
      setActive((prev) => (prev === on ? prev : on));
      document.documentElement.classList.toggle("wd-cursor-on", on);
    };
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
      document.documentElement.classList.remove("wd-cursor-on");
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (rx < -50) {
        /* first sighting — the ring starts under the dot, no fly-in */
        rx = tx;
        ry = ty;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      place(dot, tx, ty);
    };

    const tick = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      place(ring, rx, ry);
      raf = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || typeof t.closest !== "function") return;
      /* real interactive controls win over the VIEW zone — the restored
         showcase arrows sit inside [data-cursor-view] but must read as
         buttons (growing ring), not as artwork (VIEW pill) */
      const interactive = t.closest(
        'a, button, [role="tab"], [role="radio"], [role="switch"], summary, input, textarea, select, label, [tabindex]:not([tabindex="-1"])',
      );
      if (interactive) {
        setMode("link");
        return;
      }
      if (t.closest("[data-cursor-view]")) {
        setMode("view");
        return;
      }
      setMode("default");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeaveDoc = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onEnterDoc = () => {
      if (rx > -50) {
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);
    document.documentElement.addEventListener("mouseenter", onEnterDoc);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      document.documentElement.removeEventListener("mouseenter", onEnterDoc);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <style>{`
        html.wd-cursor-on,
        html.wd-cursor-on * {
          cursor: none !important;
        }
        .wd-cursor-layer {
          position: fixed;
          left: 0;
          top: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          will-change: transform;
        }
        .wd-cursor-dot {
          z-index: 9999;
        }
        .wd-cursor-dot::after {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 5px;
          height: 5px;
          border-radius: 999px;
          background: var(--motion-blue, #79a0d8);
          transform: translate(-50%, -50%);
        }
        .wd-cursor-ring {
          z-index: 9998;
        }
        .wd-cursor-shape {
          position: absolute;
          left: 0;
          top: 0;
          width: 30px;
          height: 30px;
          border-radius: 999px;
          border: 1px solid color-mix(in srgb, var(--motion-blue, #79a0d8) 75%, transparent);
          background: transparent;
          transform: translate(-50%, -50%) scale(var(--wd-press, 1));
          transition:
            width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
            height 0.34s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.34s ease,
            background-color 0.34s ease,
            transform 0.2s ease;
        }
        .wd-cursor-ring[data-mode="link"] .wd-cursor-shape {
          width: 44px;
          height: 44px;
          background: color-mix(in srgb, var(--motion-blue, #79a0d8) 12%, transparent);
        }
        .wd-cursor-ring[data-mode="view"] .wd-cursor-shape {
          width: 64px;
          height: 28px;
          background: color-mix(in srgb, var(--motion-blue, #79a0d8) 92%, transparent);
          border-color: transparent;
        }
        .wd-cursor-label {
          position: absolute;
          left: 0;
          top: 0;
          transform: translate(-50%, -50%);
          font-family: var(--font-inter), ui-sans-serif, sans-serif;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #f5f2ea;
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.25s ease 0.08s;
          pointer-events: none;
        }
        html[dir="rtl"] .wd-cursor-label {
          letter-spacing: 0.05em;
          font-size: 11px;
          text-transform: none;
        }
        .wd-cursor-ring[data-mode="view"] .wd-cursor-label {
          opacity: 1;
        }
      `}</style>

      {/* the dot — exact pointer position */}
      <div ref={dotRef} className="wd-cursor-layer wd-cursor-dot" aria-hidden />
      {/* the ring — soft lag; morphs over interactive elements */}
      <div
        ref={ringRef}
        className="wd-cursor-layer wd-cursor-ring"
        data-mode={mode}
        aria-hidden
        style={{ "--wd-press": pressed ? "0.82" : "1" } as CSSProperties}
      >
        <span className="wd-cursor-shape" />
        <span className="wd-cursor-label">{label}</span>
      </div>
    </>
  );
}
