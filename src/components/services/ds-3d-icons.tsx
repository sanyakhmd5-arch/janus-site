"use client";

import { useId } from "react";

/* ============================================================
   Digital Systems — custom 3D icon language (Task 30/32)
   Premium dimensional SVG icons for the problem/solution
   section ONLY (ds-page.tsx). One coherent system:
   · camera: 3/4 high-angle, light from top-left
   · materials: JANUS blue metal faces + cyan rim light + glass
   · every icon rests on a cyan ground glow
   · palette: #071A33 / #0B3A78 / #168CFF / #20CFFF / #F5F2EA
     (rendered large as standalone floating module objects)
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
    clip: `${prefix}c${raw}`,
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
        <stop offset="0" stopColor="#20CFFF" stopOpacity="0.38" />
        <stop offset="0.65" stopColor="#20CFFF" stopOpacity="0.10" />
        <stop offset="1" stopColor="#20CFFF" stopOpacity="0" />
      </radialGradient>
    </>
  );
}

/* ═══════════ 1 · Sales & POS — dimensional checkout cart ═══════════ */
export function Icon3DCart({ className }: IconProps) {
  const g = useG("c");
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
        <clipPath id={g.clip}>
          <path d="M22 30 H74 L64 62 H32 Z" />
        </clipPath>
      </defs>
      <ellipse cx="47" cy="87" rx="26" ry="5" fill={`url(#${g.glow})`} />
      {/* handle — joined firmly to the basket corner */}
      <path d="M74 32.5 L82 20.5 H90" fill="none" stroke="#168CFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="20.5" r="2.1" fill="#20CFFF" />
      {/* items riding in the basket */}
      <path d="M39 18.5 L53 18.5 L57 13.5 L43 13.5 Z" fill={`url(#${g.top})`} />
      <rect x="39" y="18.5" width="14" height="10.5" rx="1.5" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.5)" strokeWidth="0.7" />
      <circle cx="50" cy="26.5" r="3" fill="#168CFF" opacity="0.95" />
      <circle cx="58" cy="25.5" r="3.2" fill="#20CFFF" opacity="0.95" />
      {/* basket */}
      <path d="M22 30 H74 L64 62 H32 Z" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.45)" strokeWidth="0.8" />
      <path d="M22 30 H74" fill="none" stroke="#20CFFF" strokeWidth="1.5" opacity="0.9" strokeLinecap="round" />
      <g clipPath={`url(#${g.clip})`}>
        <path d="M40 30 V58" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path d="M25 40 H71 M27 51 H68" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="1" />
        <path d="M28 33 L34 33 L31.5 57 L27.5 57 Z" fill="rgba(255,255,255,0.10)" />
      </g>
      {/* legs + wheels */}
      <path d="M33 62 L31.5 70.5 M63 62 L60.5 70.5" fill="none" stroke="#0B3A78" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="31.5" cy="75.5" r="5.5" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.8)" strokeWidth="0.9" />
      <circle cx="31.5" cy="75.5" r="1.9" fill="#20CFFF" />
      <circle cx="60.5" cy="75.5" r="5.5" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.8)" strokeWidth="0.9" />
      <circle cx="60.5" cy="75.5" r="1.9" fill="#20CFFF" />
    </svg>
  );
}

/* ═══════════ 2 · Inventory & Warehouses — stacked 3D boxes ═══════════ */
export function Icon3DBoxes({ className }: IconProps) {
  const g = useG("b");
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      <ellipse cx="46" cy="90" rx="30" ry="4.5" fill={`url(#${g.glow})`} />
      {/* large warehouse box */}
      <path d="M12 52 L32 38 L52 52 L32 66 Z" fill={`url(#${g.top})`} stroke="rgba(32,207,255,0.6)" strokeWidth="0.9" />
      <path d="M12 52 V74 L32 86 V66 Z" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.35)" strokeWidth="0.6" />
      <path d="M52 52 V74 L32 86 V66 Z" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.35)" strokeWidth="0.6" />
      <path d="M32 38 V66" stroke="#20CFFF" strokeWidth="2" opacity="0.85" />
      {/* barcode label */}
      <rect x="20" y="60" width="11" height="7" rx="1" fill="#F5F2EA" opacity="0.92" />
      <path d="M22.5 61.7 h3 M26.5 63.4 h4 M22.5 65.2 h5" fill="none" stroke="#071A33" strokeWidth="0.9" opacity="0.75" />
      {/* small box stacked on top */}
      <path d="M20 36 L32 27 L44 36 L32 45 Z" fill={`url(#${g.top})`} stroke="rgba(32,207,255,0.55)" strokeWidth="0.8" />
      <path d="M20 36 V48 L32 57 V45 Z" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.3)" strokeWidth="0.5" />
      <path d="M44 36 V48 L32 57 V45 Z" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.3)" strokeWidth="0.5" />
      <path d="M32 27 V45" stroke="#20CFFF" strokeWidth="1.4" opacity="0.85" />
      {/* second box beside */}
      <path d="M58 58 L72 49 L86 58 L72 67 Z" fill={`url(#${g.top})`} stroke="rgba(32,207,255,0.6)" strokeWidth="0.8" />
      <path d="M58 58 V74 L72 83 V67 Z" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.3)" strokeWidth="0.5" />
      <path d="M86 58 V74 L72 83 V67 Z" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.3)" strokeWidth="0.5" />
      <path d="M72 49 V67" stroke="#20CFFF" strokeWidth="1.8" opacity="0.85" />
    </svg>
  );
}

/* ═══════════ 3 · Customer Management — profile cards ═══════════ */
export function Icon3DClients({ className }: IconProps) {
  const g = useG("p");
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      <ellipse cx="48" cy="80" rx="21" ry="4" fill={`url(#${g.glow})`} />
      {/* back cards — the wider base of contacts */}
      <g transform="rotate(-9 24 46)">
        <rect x="12" y="26" width="24" height="36" rx="4" fill="rgba(22,140,255,0.08)" stroke="rgba(22,140,255,0.32)" strokeWidth="0.8" />
        <circle cx="24" cy="36" r="4.5" fill="rgba(22,140,255,0.16)" />
        <rect x="17" y="45" width="14" height="2" rx="1" fill="rgba(22,140,255,0.25)" />
        <rect x="17" y="50" width="9" height="2" rx="1" fill="rgba(22,140,255,0.20)" />
      </g>
      <g transform="rotate(8 68 44)">
        <rect x="56" y="24" width="24" height="36" rx="4" fill="rgba(22,140,255,0.11)" stroke="rgba(22,140,255,0.38)" strokeWidth="0.8" />
        <circle cx="68" cy="34" r="4.5" fill="rgba(22,140,255,0.22)" />
        <rect x="61" y="43" width="14" height="2" rx="1" fill="rgba(22,140,255,0.28)" />
        <rect x="61" y="48" width="9" height="2" rx="1" fill="rgba(22,140,255,0.22)" />
      </g>
      {/* front card — extruded depth */}
      <rect x="36" y="28.5" width="34" height="50" rx="5" fill="rgba(7,26,51,0.32)" />
      <rect x="33" y="25" width="34" height="50" rx="5" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.6)" strokeWidth="1" />
      <path d="M38 25 H62 A5 5 0 0 1 67 30 V37 H33 V30 A5 5 0 0 1 38 25 Z" fill={`url(#${g.top})`} />
      <rect x="45.5" y="28.5" width="8" height="3.5" rx="1.75" fill="rgba(7,26,51,0.55)" />
      {/* lanyard cords */}
      <path d="M49 28.5 C49 20 44 17 39.5 14.5 M51 28.5 C51 20 56 17 60.5 14.5" fill="none" stroke="#168CFF" strokeWidth="1.5" opacity="0.85" strokeLinecap="round" />
      {/* avatar */}
      <circle cx="50" cy="45" r="8" fill="#071A33" stroke="#20CFFF" strokeWidth="1.5" />
      <circle cx="50" cy="42.2" r="2.8" fill="#20CFFF" />
      <path d="M43.5 50.5 a6.5 6.5 0 0 1 13 0 Z" fill="#20CFFF" />
      {/* name / role lines */}
      <rect x="40" y="57.5" width="20" height="2.5" rx="1.25" fill="rgba(255,255,255,0.6)" />
      <rect x="40" y="62.5" width="12" height="2" rx="1" fill="rgba(255,255,255,0.32)" />
      <circle cx="60" cy="68" r="2.2" fill="#20CFFF" />
      <circle cx="60" cy="68" r="2.2" fill="none" stroke="rgba(32,207,255,0.35)" strokeWidth="2" />
    </svg>
  );
}

/* ═══════════ 4 · Bookings & Appointments — dimensional calendar ═══════════ */
export function Icon3DCalendar({ className }: IconProps) {
  const g = useG("k");
  const cols = [26, 38, 50, 62];
  const rows = [38, 50.25, 62.5];
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      <ellipse cx="48" cy="82" rx="27" ry="4.5" fill={`url(#${g.glow})`} />
      {/* dimensional lift — extruded depth behind the front slab */}
      <rect x="23" y="25" width="58" height="54" rx="7" fill="rgba(7,26,51,0.5)" />
      {/* front slab (straight-on — the universal calendar silhouette) */}
      <rect x="20" y="22" width="58" height="54" rx="7" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.55)" strokeWidth="1" />
      {/* header band — a distinct deep-blue step */}
      <path d="M27 22 H71 A7 7 0 0 1 78 29 V34 H20 V29 A7 7 0 0 1 27 22 Z" fill={`url(#${g.side})`} />
      <rect x="30" y="26" width="14" height="3" rx="1.5" fill="rgba(255,255,255,0.85)" />
      {/* binding rings — passing through the header, clearly calendar loops */}
      <rect x="31" y="16.5" width="7" height="11.5" rx="3.5" fill="#20CFFF" stroke="rgba(7,26,51,0.45)" strokeWidth="0.7" />
      <rect x="60" y="16.5" width="7" height="11.5" rx="3.5" fill="#20CFFF" stroke="rgba(7,26,51,0.45)" strokeWidth="0.7" />
      {/* date grid — every cell visible; booked + today markers */}
      {rows.map((y) =>
        cols.map((x) => {
          const booked = (x === 26 && y === 38) || (x === 50 && y === 50.25) || (x === 38 && y === 62.5) || (x === 62 && y === 50.25);
          const today = x === 62 && y === 38;
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="10"
              height="9.5"
              rx="1.8"
              fill={today ? "#20CFFF" : booked ? "#168CFF" : "rgba(255,255,255,0.13)"}
              fillOpacity={booked ? 0.95 : 1}
              stroke={today ? "#FFFFFF" : "rgba(255,255,255,0.22)"}
              strokeWidth={today ? 1 : 0.5}
            />
          );
        })
      )}
      {/* today glow */}
      <rect x="61.2" y="37.2" width="11.6" height="11.1" rx="2.2" fill="none" stroke="rgba(32,207,255,0.4)" strokeWidth="2.5" />
      {/* clock badge — tucked into the corner behind a thick slab ring */}
      <circle cx="71" cy="67" r="11" fill="none" stroke="#071A33" strokeWidth="5" />
      <circle cx="71" cy="67" r="8.5" fill="#071A33" stroke="#20CFFF" strokeWidth="1.5" />
      <path d="M71 67 V61.8 M71 69.8 L74.6 71.6" fill="none" stroke="#F5F2EA" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="71" cy="67" r="1" fill="#20CFFF" />
    </svg>
  );
}

/* ═══════════ 5 · Reports & Analytics — extruded bar chart ═══════════ */
export function Icon3DChart({ className }: IconProps) {
  const g = useG("a");
  const bars = [
    { x: 22, h: 16 },
    { x: 38, h: 27 },
    { x: 54, h: 38 },
    { x: 70, h: 49 },
  ];
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      <ellipse cx="48" cy="83" rx="27" ry="4.5" fill={`url(#${g.glow})`} />
      {/* base slab */}
      <path d="M12 70 L20 63.5 L88 63.5 L80 70 Z" fill={`url(#${g.top})`} opacity="0.95" stroke="rgba(32,207,255,0.4)" strokeWidth="0.6" />
      <rect x="12" y="70" width="68" height="7" rx="1.5" fill={`url(#${g.side})`} stroke="rgba(32,207,255,0.35)" strokeWidth="0.6" />
      {bars.map((b) => {
        const top = 63.5 - b.h;
        return (
          <g key={b.x}>
            <rect x={b.x} y={top} width="12" height={b.h} fill={`url(#${g.face})`} />
            <path d={`M${b.x} ${top} h12 l4.5 -5 h-12 Z`} fill={`url(#${g.top})`} stroke="rgba(32,207,255,0.5)" strokeWidth="0.7" />
            <path d={`M${b.x + 12} ${top} l4.5 -5 v20.5 l-4.5 5 Z`} fill={`url(#${g.side})`} />
          </g>
        );
      })}
      {/* trend line + nodes */}
      <polyline points="28,40 44,29 60,18 76,7" fill="none" stroke="#20CFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [28, 40],
        [44, 29],
        [60, 18],
        [76, 7],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.2" fill="#F5F2EA" stroke="#20CFFF" strokeWidth="1.4" />
      ))}
    </svg>
  );
}

/* ═══════════ 6 · Operations & Teams — connected workflow ═══════════ */
export function Icon3DFlow({ className }: IconProps) {
  const g = useG("w");
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true" focusable="false">
      <defs>
        <Mats g={g} />
      </defs>
      <ellipse cx="48" cy="82" rx="24" ry="4" fill={`url(#${g.glow})`} />
      {/* pipes: dark tube + cyan light core */}
      <path d="M43 36 C37 45 31 49 27 55 M53 36 C59 45 65 49 69 55" fill="none" stroke="#0B3A78" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M43 36 C37 45 31 49 27 55 M53 36 C59 45 65 49 69 55" fill="none" stroke="#20CFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <circle cx="35" cy="45.5" r="1.7" fill="#20CFFF" />
      <circle cx="61" cy="45.5" r="1.7" fill="#20CFFF" />
      {/* hub node */}
      <rect x="35.5" y="17" width="32" height="24" rx="7" fill="rgba(7,26,51,0.35)" />
      <rect x="33" y="14.5" width="32" height="24" rx="7" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.65)" strokeWidth="1.1" />
      <circle cx="49" cy="14.5" r="2.4" fill="#20CFFF" />
      <circle cx="49" cy="14.5" r="2.4" fill="none" stroke="rgba(32,207,255,0.35)" strokeWidth="2" />
      <circle cx="49" cy="22.5" r="3.1" fill="#20CFFF" />
      <path d="M43.6 31.5 a5.4 5.4 0 0 1 10.8 0 Z" fill="#20CFFF" />
      {/* leaf nodes */}
      <rect x="10" y="57.5" width="28" height="22" rx="6" fill="rgba(7,26,51,0.3)" />
      <rect x="9" y="56" width="28" height="22" rx="6" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.55)" strokeWidth="1" />
      <circle cx="23" cy="61.5" r="2.6" fill="#20CFFF" />
      <path d="M18.8 68.5 a4.2 4.2 0 0 1 8.4 0 Z" fill="#20CFFF" opacity="0.92" />
      <rect x="60" y="57.5" width="28" height="22" rx="6" fill="rgba(7,26,51,0.3)" />
      <rect x="59" y="56" width="28" height="22" rx="6" fill={`url(#${g.face})`} stroke="rgba(32,207,255,0.55)" strokeWidth="1" />
      <circle cx="73" cy="61.5" r="2.6" fill="#20CFFF" />
      <path d="M67.8 68.5 a4.2 4.2 0 0 1 8.4 0 Z" fill="#20CFFF" opacity="0.92" />
    </svg>
  );
}
