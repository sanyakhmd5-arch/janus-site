"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** First-party pageview beacon (unified audit §9.6).
 *
 * Fires once per rendered route, after paint, via keepalive so it
 * never blocks navigation. Respects prefers-reduced-motion? No —
 * analytics is not motion. Respects Do-Not-Track (DNT=1 sends nothing)
 * per the privacy-first requirement. */
export function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname?.startsWith("/admin")) return;

    const dnt =
      (navigator as Navigator & { doNotTrack?: string }).doNotTrack === "1" ||
      (window as Window & { doNotTrack?: string }).doNotTrack === "1";
    if (dnt) return;

    const device = (() => {
      const ua = navigator.userAgent;
      if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return "tablet";
      if (/Mobi|Android|iPhone/i.test(ua)) return "mobile";
      return "desktop";
    })();

    const payload = JSON.stringify({
      path: pathname,
      referrer: document.referrer || null,
      device,
    });

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      /* analytics must never break the page */
    });
  }, [pathname]);

  return null;
}
