"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll manager — guarantees the page always enters at the very top (the Hero).
 *
 * Behaviour:
 *  • Direct open / reload / route change → instant scroll to top (no animation).
 *  • A valid in-page hash in the URL is respected (anchor jump, instant).
 *  • Browser scroll restoration is switched to "manual" once, so a reload can
 *    never resurrect a mid-document scroll position.
 *  • Runs on mount and on pathname change only — never re-triggers per render.
 */
export function ScrollManager() {
  const pathname = usePathname();

  // Disable browser scroll restoration exactly once.
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  // On every route entry: top of page, unless a valid hash anchor exists.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
