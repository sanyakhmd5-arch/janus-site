"use client";

/* ============================================================
   RouteScroll — every route change opens at the very top (hero).

   Why this exists (owner report 2026-12-15): «لما يتنقل بين الصفحات
   بيدخلني على اول قسم … عايزه يدخلني على اول الصفحه من الهيرو».

   Cause, measured on the live deploy: `html { scroll-behavior: smooth }`
   (globals.css, base layer) turns the router's route-change scroll reset
   into an ANIMATED scroll. The new page therefore paints at the PREVIOUS
   page's scroll offset (measured: /packages first rendered at y=1800,
   /about at y=900, /services at y=1500) and then glides up to 0 over
   ~700-900ms. Any interruption during that glide — a touch, a layout
   shift from a loading hero image, a slow chunk — leaves the visitor
   parked at the first section instead of the hero.

   Fix: on a pathname change, jump to the top INSTANTLY before the new
   route paints (layout effect), with smooth scrolling disabled for the
   duration of the transition so the router's own scroll reset is instant
   too. In-page anchor links keep their smooth behaviour.

   Back/forward is left to the router's own restoration, which is what a
   visitor expects from the browser's back button.
   ============================================================ */

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const JUMP_MS = 320;

export function RouteScroll() {
  const pathname = usePathname();
  const popped = useRef(false);
  const first = useRef(true);

  /* One-time: never let the browser resurrect a mid-document offset on
     reload or on a history restore. The router keeps its own positions. */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = () => {
      popped.current = true;
      window.setTimeout(() => {
        popped.current = false;
      }, 600);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (first.current) {
      /* the entry document is already at the top — leave it alone */
      first.current = false;
      return;
    }
    if (popped.current) return; /* back/forward: the router restores */

    const root = document.documentElement;
    const jump = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      root.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    /* kill smooth scrolling while the route settles so the router's own
       reset cannot animate from the old offset */
    root.classList.add("no-smooth");

    const hash = window.location.hash;
    if (hash.length > 1) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
        const t = window.setTimeout(() => root.classList.remove("no-smooth"), JUMP_MS);
        return () => window.clearTimeout(t);
      }
    }

    jump();

    let touched = false;
    const onUserScroll = () => {
      touched = true;
    };
    window.addEventListener("wheel", onUserScroll, { passive: true, once: true });
    window.addEventListener("touchstart", onUserScroll, { passive: true, once: true });
    window.addEventListener("keydown", onUserScroll, { once: true });

    const raf = requestAnimationFrame(() => {
      if (!touched) jump();
    });
    const settle = window.setTimeout(() => {
      root.classList.remove("no-smooth");
      if (!touched) jump();
    }, JUMP_MS);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchstart", onUserScroll);
      window.removeEventListener("keydown", onUserScroll);
      root.classList.remove("no-smooth");
    };
  }, [pathname]);

  return null;
}
