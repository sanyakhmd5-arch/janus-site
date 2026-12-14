"use client";

import { TECH_LOGOS, type TechLogoData } from "@/data/services/tech-logos";
import { cn } from "@/lib/utils";

/**
 * TechLogo — renders the AUTHENTIC brand mark for a technology.
 * All artwork comes from official sources (see tech-logos.ts header):
 * simple-icons brand marks, the official VS Code logo, the official
 * React Three Fiber favicon and the official Lottie gradient logo.
 *
 * `light` marks (near-black brands like Next.js / GitHub / Express /
 * Three.js / R3F) render near-white — the standard dark-background
 * treatment, exactly as those brands present themselves on dark.
 */
export function TechLogo({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const logo: TechLogoData | undefined = TECH_LOGOS[name];
  if (!logo) return null;

  if (logo.kind === "simple") {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-hidden
        className={cn("shrink-0", className)}
        fill={logo.light ? "rgba(223,233,245,0.92)" : `#${logo.hex}`}
      >
        <path d={logo.path} />
      </svg>
    );
  }

  if (logo.kind === "multi") {
    return (
      <svg
        viewBox={logo.viewBox}
        role="img"
        aria-hidden
        className={cn("shrink-0", className)}
        style={logo.light ? { color: "rgba(223,233,245,0.92)" } : undefined}
      >
        {logo.paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill={p.fill === "currentColor" && !logo.light ? "currentColor" : p.fill}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap={p.linecap as "round" | "butt" | "square" | undefined}
            strokeLinejoin={p.linejoin as "round" | "miter" | "bevel" | undefined}
          />
        ))}
      </svg>
    );
  }

  /* gradient artwork (Lottie) — official brand gradients */
  return (
    <svg
      viewBox={logo.viewBox}
      role="img"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      {logo.paths.map((p, i) => (
        <defs key={i}>
          <linearGradient
            id={`lg-${name.replace(/[^a-zA-Z]/g, "")}-${i}`}
            x1={p.x1}
            y1={p.y1}
            x2={p.x2}
            y2={p.y2}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={p.from} />
            <stop offset="1" stopColor={p.to} />
          </linearGradient>
        </defs>
      ))}
      {logo.paths.map((p, i) => (
        <path
          key={`p-${i}`}
          d={p.d}
          fill={`url(#lg-${name.replace(/[^a-zA-Z]/g, "")}-${i})`}
        />
      ))}
    </svg>
  );
}
