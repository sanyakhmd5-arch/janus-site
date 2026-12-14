"use client";

/* ============================================================
   janus-contact-v2 · shared scroll-reveal foundation
   (owner prompt §4.2 — one IntersectionObserver for the whole site)

   · threshold: .15
   · rootMargin: "0px 0px -12% 0px"
   · adds .is-visible exactly once per element
   · Progressive enhancement: [data-rv] initial-hidden states apply
     ONLY under html.motion-ok (set here, after a reduced-motion
     check) — no JS / reduced-motion ⇒ everything simply visible,
     which is exactly what §4.5 requires.
   ============================================================ */

let sharedObserver: IntersectionObserver | null = null;
let booted = false;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return !!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Boot the system once: mark html.motion-ok (unless reduced motion),
 *  create the ONE shared observer. Idempotent. */
function boot() {
  if (booted || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  booted = true;
  if (!prefersReducedMotion()) {
    document.documentElement.classList.add("motion-ok");
  }
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sharedObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -12% 0px" },
  );
}

/** Observe an element with the shared observer (once-only .is-visible). */
export function observeReveal(el: Element): () => void {
  boot();
  if (!sharedObserver || !el) return () => {};
  if (prefersReducedMotion()) {
    el.classList.add("is-visible");
    return () => {};
  }
  sharedObserver.observe(el);
  return () => sharedObserver?.unobserve(el);
}

/** React hook: attach the shared reveal to a ref'd element.
 *  Returns [ref, inView] — inView flips true when revealed. */
import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = observeReveal(el);
    const onClass = () => {
      if (el.classList.contains("is-visible")) {
        setInView(true);
        mo.disconnect();
      }
    };
    const mo = new MutationObserver(onClass);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    onClass();
    return () => {
      stop();
      mo.disconnect();
    };
  }, []);
  return [ref, inView] as const;
}
