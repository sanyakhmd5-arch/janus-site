"use client";

import { cn } from "@/lib/utils";

/**
 * Original line-art visual motifs — one per service.
 * Stroke-based, brand-consistent, gently animated on hover.
 */
export function ServiceVisual({
  visual,
  className,
}: {
  visual: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 150"
      className={cn("h-full w-full", className)}
      fill="none"
      aria-hidden
    >
      <g
        className="sv-group"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {visual === "web" && (
          <>
            <rect x="35" y="30" width="130" height="90" rx="3" opacity="0.9" />
            <line x1="35" y1="46" x2="165" y2="46" opacity="0.5" />
            <circle cx="44" cy="38" r="1.6" className="text-gold" stroke="none" fill="currentColor" />
            <circle cx="52" cy="38" r="1.6" opacity="0.4" stroke="none" fill="currentColor" />
            <rect x="46" y="56" width="44" height="6" rx="1" className="sv-gold" stroke="var(--color-gold)" />
            <rect x="46" y="70" width="66" height="3.5" rx="1" opacity="0.35" />
            <rect x="46" y="79" width="56" height="3.5" rx="1" opacity="0.35" />
            <rect x="46" y="88" width="62" height="3.5" rx="1" opacity="0.35" />
            <rect x="124" y="56" width="32" height="35" rx="2" opacity="0.45" className="sv-float" />
            <line x1="130" y1="66" x2="150" y2="66" className="sv-gold" stroke="var(--color-gold)" />
            <line x1="130" y1="74" x2="146" y2="74" opacity="0.4" />
            <line x1="130" y1="82" x2="149" y2="82" opacity="0.4" />
            <line x1="35" y1="120" x2="165" y2="120" opacity="0.25" />
          </>
        )}

        {visual === "seo" && (
          <>
            <circle cx="88" cy="66" r="30" opacity="0.9" />
            <line x1="110" y1="88" x2="132" y2="110" strokeWidth="2" />
            <path d="M74 66 a14 14 0 0 1 28 0" className="sv-gold" stroke="var(--color-gold)" />
            <line x1="72" y1="70" x2="104" y2="70" opacity="0.4" />
            <line x1="46" y1="120" x2="80" y2="120" opacity="0.5" />
            <line x1="90" y1="112" x2="112" y2="112" opacity="0.5" />
            <line x1="122" y1="104" x2="152" y2="104" className="sv-gold" stroke="var(--color-gold)" />
            <circle cx="160" cy="98" r="2" className="sv-pulse" stroke="none" fill="var(--color-gold)" />
            <line x1="40" y1="132" x2="60" y2="132" opacity="0.3" />
            <line x1="70" y1="132" x2="96" y2="132" opacity="0.3" />
            <line x1="106" y1="132" x2="126" y2="132" opacity="0.3" />
          </>
        )}

        {visual === "mobile" && (
          <>
            <rect x="76" y="22" width="48" height="106" rx="8" opacity="0.9" />
            <line x1="92" y1="30" x2="108" y2="30" opacity="0.5" />
            <rect x="84" y="40" width="32" height="26" rx="2" className="sv-gold" stroke="var(--color-gold)" opacity="0.8" />
            <line x1="84" y1="76" x2="112" y2="76" opacity="0.35" />
            <line x1="84" y1="85" x2="106" y2="85" opacity="0.35" />
            <rect x="84" y="94" width="14" height="10" rx="2" opacity="0.45" />
            <rect x="102" y="94" width="14" height="10" rx="2" opacity="0.45" />
            <circle cx="100" cy="118" r="4" opacity="0.5" />
            <path d="M40 60 l14 -12 M40 92 l14 12" className="sv-float" opacity="0.4" />
            <path d="M160 60 l-14 -12 M160 92 l-14 12" className="sv-float" opacity="0.4" />
          </>
        )}

        {visual === "systems" && (
          <>
            <rect x="42" y="34" width="42" height="30" rx="2.5" opacity="0.85" />
            <rect x="118" y="34" width="42" height="30" rx="2.5" opacity="0.85" />
            <rect x="80" y="92" width="42" height="30" rx="2.5" className="sv-gold" stroke="var(--color-gold)" />
            <path d="M63 64 L63 78 M63 78 L100 78 M100 78 L100 92" opacity="0.5" />
            <path d="M139 64 L139 78 M139 78 L100 78" opacity="0.5" />
            <circle cx="63" cy="78" r="1.8" opacity="0.6" />
            <circle cx="139" cy="78" r="1.8" opacity="0.6" />
            <line x1="50" y1="44" x2="76" y2="44" opacity="0.4" />
            <line x1="50" y1="52" x2="70" y2="52" opacity="0.4" />
            <line x1="126" y1="44" x2="152" y2="44" opacity="0.4" />
            <line x1="126" y1="52" x2="146" y2="52" opacity="0.4" />
            <line x1="88" y1="102" x2="114" y2="102" className="sv-gold" stroke="var(--color-gold)" opacity="0.8" />
            <line x1="88" y1="110" x2="108" y2="110" opacity="0.5" />
          </>
        )}

        {visual === "design" && (
          <>
            <path d="M60 108 C 60 70, 88 44, 128 40" className="sv-gold" stroke="var(--color-gold)" strokeWidth="1.8" />
            <rect x="118" y="32" width="16" height="16" rx="2" transform="rotate(45 126 40)" opacity="0.9" />
            <path d="M126 48 L126 60 M120 60 L132 60" opacity="0.6" />
            <rect x="42" y="96" width="12" height="12" rx="1" opacity="0.5" />
            <rect x="42" y="96" width="12" height="12" rx="1" className="sv-pulse" stroke="var(--color-gold)" opacity="0.6" />
            <circle cx="150" cy="88" r="9" opacity="0.45" />
            <rect x="86" y="70" width="20" height="20" rx="1" transform="rotate(12 96 80)" opacity="0.3" />
            <path d="M42 124 C 70 116, 120 130, 158 118" opacity="0.25" />
          </>
        )}

        {visual === "social" && (
          <>
            <circle cx="100" cy="75" r="26" className="sv-gold" stroke="var(--color-gold)" opacity="0.85" />
            <path d="M92 75 a8 8 0 0 1 16 0 M88 79 L112 79" opacity="0.7" />
            <circle cx="100" cy="30" r="7" opacity="0.8" className="sv-orbit" />
            <circle cx="146" cy="66" r="7" opacity="0.8" className="sv-orbit2" />
            <circle cx="60" cy="112" r="7" opacity="0.8" className="sv-orbit3" />
            <path d="M100 37 L100 49 M138 71 L126 73 M67 107 L80 92" opacity="0.35" />
            <path d="M139 73 L160 60 M61 110 L44 122" opacity="0.2" />
          </>
        )}

        {visual === "digital-marketing" && (
          <>
            <path d="M46 108 L74 84 L98 94 L126 62 L154 70" strokeWidth="1.8" className="sv-gold" stroke="var(--color-gold)" />
            <path d="M46 108 L74 96 L98 102 L126 86 L154 92" opacity="0.3" />
            <circle cx="154" cy="70" r="3" fill="currentColor" stroke="none" className="sv-pulse" />
            <line x1="46" y1="120" x2="160" y2="120" opacity="0.3" />
            <line x1="46" y1="46" x2="46" y2="120" opacity="0.3" />
            <rect x="86" y="30" width="28" height="16" rx="2" opacity="0.45" className="sv-float" />
            <path d="M114 38 L128 38 M122 34 L128 38 L122 42" opacity="0.6" />
          </>
        )}

        {visual === "strategy" && (
          <>
            <circle cx="100" cy="75" r="38" opacity="0.55" />
            <circle cx="100" cy="75" r="26" opacity="0.8" />
            <circle cx="100" cy="75" r="14" className="sv-gold" stroke="var(--color-gold)" />
            <circle cx="100" cy="75" r="3" fill="currentColor" stroke="none" />
            <line x1="100" y1="20" x2="100" y2="34" opacity="0.5" />
            <line x1="100" y1="116" x2="100" y2="130" opacity="0.5" />
            <line x1="45" y1="75" x2="59" y2="75" opacity="0.5" />
            <line x1="141" y1="75" x2="155" y2="75" opacity="0.5" />
            <path d="M140 40 L152 28 M152 28 L152 38 M152 28 L142 28" className="sv-pulse" opacity="0.7" />
          </>
        )}

        {visual === "media" && (
          <>
            <circle cx="100" cy="72" r="30" opacity="0.9" />
            <path d="M93 62 L114 72 L93 82 Z" fill="currentColor" stroke="none" className="sv-gold-fill" />
            <rect x="40" y="48" width="14" height="10" rx="1.5" opacity="0.5" />
            <rect x="40" y="66" width="14" height="10" rx="1.5" opacity="0.35" />
            <rect x="40" y="84" width="14" height="10" rx="1.5" opacity="0.5" />
            <rect x="146" y="48" width="14" height="10" rx="1.5" opacity="0.5" />
            <rect x="146" y="66" width="14" height="10" rx="1.5" opacity="0.35" />
            <rect x="146" y="84" width="14" height="10" rx="1.5" opacity="0.5" />
            <line x1="72" y1="116" x2="128" y2="116" opacity="0.3" />
            <circle cx="100" cy="116" r="2" className="sv-pulse" stroke="none" fill="var(--color-gold)" />
          </>
        )}
      </g>

      <style>{`
        .sv-group .sv-float { transition: transform .6s cubic-bezier(.22,1,.36,1); }
        .sv-group .sv-orbit { animation: sv-bob 3.4s ease-in-out infinite; }
        .sv-group .sv-orbit2 { animation: sv-bob 3.4s ease-in-out .5s infinite; }
        .sv-group .sv-orbit3 { animation: sv-bob 3.4s ease-in-out 1s infinite; }
        .sv-group .sv-pulse { animation: sv-pulse 2.6s ease-in-out infinite; }
        .sv-group .sv-gold, .sv-group .sv-gold-fill { transition: opacity .5s ease; }
        .group:hover .sv-float, .card-janus:hover .sv-float { transform: translateY(-4px); }
        @keyframes sv-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes sv-pulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
          .sv-group * { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
