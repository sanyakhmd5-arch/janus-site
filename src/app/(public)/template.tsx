"use client";

/* janus-v3 §10 — gentle page transition for every public route.
   A route template remounts on each client-side navigation; this
   wrapper adds ONE short CSS fade (`jv3-page`, janus-v3 block in
   globals.css) that plays on navigations only:
   · the boot flag lives in module state but is ONLY mutated from
     an effect (client) — the server render never flips it, so a
     direct load / refresh / no-JS / reduced-motion visitor always
     gets settled, fully-visible markup
   · no loading screens, no delay, no history interference */
import { useEffect, useState, type ReactNode } from "react";

let booted = false;

export default function PublicTemplate({ children }: { children: ReactNode }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (booted) setAnimate(true);
    else booted = true;
  }, []);
  return <div className={animate ? "jv3-page" : undefined}>{children}</div>;
}
