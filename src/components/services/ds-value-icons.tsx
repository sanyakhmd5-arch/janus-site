"use client";

import { useId } from "react";

/* ============================================================
   Digital Systems — value-card icon set (Task 37)
   Refined duotone / dimensional SVG marks for the four
   glassmorphism value cards ONLY (ds-page.tsx DsBenefits).
   Same material language as ds-3d-icons.tsx, scaled as card
   glyphs rather than floating module objects:
   · JANUS blue gradient faces + cyan rim light
   · every icon rests on a faint cyan ground glow
   · palette: #071A33 / #0B3A78 / #168CFF / #20CFFF / #F5F2EA
   Rendered inline (crisp at any DPI, no external assets);
   decorative by design — always aria-hidden.
   ============================================================ */

type IconProps = { className?: string };

/** per-instance gradient ids (useId is SSR-safe and unique per render) */
function useG(prefix: string) {
  const raw = useId().replace(/:/g, "");
  return {
    face: `${prefix}f${raw}`,
    top: `${prefix}t${raw}`,
    side: `${prefix}s${raw}`,
    glow: `${prefix}g${raw}`,
  };
}

/* shared material ramps — same lighting on every icon */
function Mats({ g }: { g: ReturnType<typeof useG> }) {
  return (
    <>
      <linearGradient id={g.face} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#168CFF" />
        <stop offset="1" stopColor="#0B3A78" />
      </linearGradient>
      <linearGradient id={g.top} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#20CFFF" />
        <stop offset="1" stopColor="#168CFF" />
      </linearGradient>
      <linearGradient id={g.side} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B3A78" />
        <stop offset="1" stopColor="#071A33" />
      </linearGradient>
      <radialGradient id={g.glow}>
        <stop offset="0" stopColor="#20CFFF" stopOpacity="0.30" />
        <stop offset="0.62" stopColor="#20CFFF" stopOpacity="0.08" />
        <stop offset="1" stopColor="#20CFFF" stopOpacity="0" />
      </radialGradient>
    </>
  );
}

/* ═══════════ 1 · كفاءة أعلى — refined speedometer ═══════════ */
export function ValueIconGauge({ className }: IconProps) {
  const g = useG("vg");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      {/* ground glow */}
      <ellipse cx="32" cy="55" rx="21" ry="4" fill={`url(#${g.glow})`} />
      {/* dial face — 240° arc, open at the bottom */}
      <path
        d="M13.5 42.5 A18.5 18.5 0 1 1 50.5 42.5"
        fill="none"
        stroke={`url(#${g.face})`}
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      {/* tick marks along the sweep */}
      <g stroke="#F5F2EA" strokeWidth="1.8" strokeLinecap="round" opacity="0.9">
        <path d="M32 13.5 V17.5" />
        <path d="M15.6 26.1 L19 28.1" />
        <path d="M48.4 26.1 L45 28.1" />
        <path d="M11.8 39.5 L15.8 39.5" />
        <path d="M52.2 39.5 L48.2 39.5" />
      </g>
      {/* performance zone — cyan highlight on the high end */}
      <path
        d="M43.6 19.2 A18.5 18.5 0 0 1 50.5 42.5"
        fill="none"
        stroke="#20CFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* needle — pointing into the high-performance zone */}
      <path
        d="M32 38.5 L43.4 24.6"
        fill="none"
        stroke="#F5F2EA"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="43.4" cy="24.6" r="2.6" fill="#20CFFF" />
      {/* hub */}
      <circle cx="32" cy="38.5" r="5" fill={`url(#${g.side})`} stroke="#20CFFF" strokeWidth="1.2" />
      <circle cx="32" cy="38.5" r="1.6" fill="#20CFFF" />
    </svg>
  );
}

/* ═══════════ 2 · قرارات أسرع — rising analytics ═══════════ */
export function ValueIconChart({ className }: IconProps) {
  const g = useG("vc");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      {/* ground glow */}
      <ellipse cx="32" cy="55" rx="21" ry="4" fill={`url(#${g.glow})`} />
      {/* baseline */}
      <path d="M10 53.5 H54" stroke="#F5F2EA" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      {/* rising bars — duotone: navy depths, electric/cyan highs */}
      <rect x="13.5" y="42" width="8" height="11.5" rx="1.6" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.45)" strokeWidth="0.7" />
      <rect x="24.5" y="35" width="8" height="18.5" rx="1.6" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.45)" strokeWidth="0.7" />
      <rect x="35.5" y="27" width="8" height="26.5" rx="1.6" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.5)" strokeWidth="0.7" />
      <rect x="46.5" y="18.5" width="8" height="35" rx="1.6" fill={`url(#${g.top})`} stroke="rgba(245,242,234,0.55)" strokeWidth="0.7" />
      {/* bar-top light line */}
      <path d="M46.5 18.5 H54.5" stroke="#F5F2EA" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
      {/* trend line over the bars */}
      <path
        d="M17.5 38 L28.5 30.5 L39.5 22.5 L50.5 13.5"
        fill="none"
        stroke="#20CFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* trend nodes */}
      <circle cx="28.5" cy="30.5" r="2.2" fill="#20CFFF" stroke="#071A33" strokeWidth="0.7" />
      <circle cx="39.5" cy="22.5" r="2.2" fill="#20CFFF" stroke="#071A33" strokeWidth="0.7" />
      {/* rising arrowhead */}
      <path
        d="M50.5 13.5 L44.8 14.4 M50.5 13.5 L49.6 19.2"
        fill="none"
        stroke="#20CFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ═══════════ 3 · تحكم أفضل — control-centre eye ═══════════ */
export function ValueIconEye({ className }: IconProps) {
  const g = useG("ve");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      {/* ground glow */}
      <ellipse cx="32" cy="52" rx="21" ry="4" fill={`url(#${g.glow})`} />
      {/* orbital control arcs */}
      <path
        d="M6.5 24 A30 30 0 0 1 20 8.5"
        fill="none"
        stroke="#168CFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M57.5 40 A30 30 0 0 1 44 55.5"
        fill="none"
        stroke="#168CFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="6.5" cy="24" r="1.8" fill="#20CFFF" />
      <circle cx="57.5" cy="40" r="1.8" fill="#20CFFF" />
      {/* almond eye */}
      <path
        d="M8.5 32 Q32 12.5 55.5 32 Q32 51.5 8.5 32 Z"
        fill={`url(#${g.side})`}
        fillOpacity="0.55"
        stroke={`url(#${g.face})`}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* iris */}
      <circle cx="32" cy="32" r="10.5" fill={`url(#${g.face})`} stroke="#20CFFF" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="7" fill="none" stroke="rgba(245,242,234,0.65)" strokeWidth="0.9" opacity="0.85" />
      {/* pupil + glint */}
      <circle cx="32" cy="32" r="4" fill="#071A33" />
      <circle cx="29.2" cy="29.2" r="1.6" fill="#20CFFF" />
    </svg>
  );
}

/* ═══════════ 4 · مرونة في التطوير — expandable nodes ═══════════ */
export function ValueIconNodes({ className }: IconProps) {
  const g = useG("vn");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      {/* ground glow */}
      <ellipse cx="32" cy="52" rx="21" ry="4" fill={`url(#${g.glow})`} />
      {/* circuit traces linking the hub to its satellites */}
      <g stroke={`url(#${g.face})`} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M26.5 27 L18.5 19" />
        <path d="M37.5 27 L46 18.5" />
        <path d="M26.5 36.5 L19 44" />
        <path d="M37.5 36.5 L46.5 45" />
      </g>
      {/* fine cyan echoes on the traces */}
      <g stroke="#20CFFF" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.65">
        <path d="M26.5 28.6 L19.6 21.7" />
        <path d="M37.5 28.6 L44.4 21.7" />
      </g>
      {/* central hub — the system core */}
      <circle cx="32" cy="32" r="8" fill={`url(#${g.face})`} stroke="#20CFFF" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="2.6" fill="#F5F2EA" />
      {/* satellite nodes */}
      <circle cx="15.5" cy="16" r="4.6" fill={`url(#${g.side})`} stroke="#20CFFF" strokeWidth="1" />
      <circle cx="17" cy="46.5" r="4" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.8)" strokeWidth="1" />
      <circle cx="49" cy="47" r="4" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.8)" strokeWidth="1" />
      {/* the expansion node — a plus, signalling growth */}
      <circle cx="48.5" cy="15.5" r="6" fill={`url(#${g.top})`} stroke="#F5F2EA" strokeWidth="0.8" />
      <path d="M48.5 12.5 V18.5 M45.5 15.5 H51.5" stroke="#071A33" strokeWidth="1.7" strokeLinecap="round" />
      {/* micro signal dots */}
      <circle cx="9" cy="31" r="1.5" fill="#20CFFF" opacity="0.9" />
      <circle cx="55" cy="31.5" r="1.5" fill="#20CFFF" opacity="0.9" />
    </svg>
  );
}
