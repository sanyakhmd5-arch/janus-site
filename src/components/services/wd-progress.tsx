"use client";

import { useEffect, useState } from "react";

/* ============================================================
   WdProgress — reading progress bar (round-two §5.1.2).

   A thin (3px) horizontal line fixed at the very top of the page
   that fills with --cyan-blue as the user scrolls. Visibility-driven:
   it only listens while the page is visible; reduced-motion keeps
   the bar functional (progress indication, not decoration) but
   updates without transitions.
   ============================================================ */
export function WdProgress() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="wd-progress" aria-hidden="true">
      <span
        className="wd-progress__fill"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}
