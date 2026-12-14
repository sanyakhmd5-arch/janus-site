"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { WD_FINAL_CTA } from "@/data/services/web-dev-sections";
import { Reveal } from "@/components/shared/reveal";
import { JanusEmblem } from "@/components/janus/emblem";
import { Magnetic } from "@/components/shared/magnetic";

/** Deterministic dust motes — same drift language as the hero. */
const MOTES = [
  { left: "12%", top: "22%", size: 3, dur: 9, delay: 0, op: 0.35, dx: 6, dy: -14, gold: true },
  { left: "30%", top: "68%", size: 2, dur: 11, delay: 1.6, op: 0.28, dx: -8, dy: -10, gold: false },
  { left: "52%", top: "18%", size: 2, dur: 10, delay: 3.1, op: 0.30, dx: 5, dy: -12, gold: false },
  { left: "71%", top: "62%", size: 3, dur: 12, delay: 0.8, op: 0.32, dx: -6, dy: -16, gold: true },
  { left: "88%", top: "30%", size: 2, dur: 9.5, delay: 2.3, op: 0.26, dx: 7, dy: -11, gold: false },
] as const;

/**
 * Final CTA — مشروعك القادم يستحق أن يُبنى بشكل مختلف.
 * Focused conversion: two clear paths — start the project (contact form)
 * or talk to us directly (WhatsApp). Bilingual, no random English.
 * Visual: architectural grid + a restrained constellation of network
 * lines drifting very slowly + blue ambient light rising from below +
 * a whisper of gold from above; the primary CTA is magnetic with a
 * breathing halo and a slow border light.
 */
export function WdFinalCta() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  return (
    <section className="section-inverse cta-final grain relative overflow-hidden">
      {/* controlled technical grid — masked to the centre (theme-aware) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--hero-grid) 1px, transparent 1px), linear-gradient(90deg, var(--hero-grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(75% 70% at 50% 45%, black 30%, transparent 82%)",
          WebkitMaskImage: "radial-gradient(75% 70% at 50% 45%, black 30%, transparent 82%)",
        }}
      />

      {/* subtle network lines — a restrained constellation, drifting very slowly */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-[-4%] ${reduced ? "" : "cta-network-drift"}`}
        style={{
          maskImage: "radial-gradient(72% 68% at 50% 48%, black 25%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(72% 68% at 50% 48%, black 25%, transparent 80%)",
        }}
      >
        <svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <g fill="none" stroke="#79A0D8" strokeWidth="0.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.16">
            <path d="M12 14 L30 38 L48 10 L66 42 L84 18" />
            <path d="M30 38 L20 54" />
            <path d="M66 42 L92 50" />
            <path d="M48 10 L78 6" />
          </g>
          <g>
            {[
              { x: 12, y: 14, gold: false },
              { x: 30, y: 38, gold: true },
              { x: 48, y: 10, gold: false },
              { x: 66, y: 42, gold: true },
              { x: 84, y: 18, gold: false },
              { x: 92, y: 50, gold: false },
              { x: 20, y: 54, gold: false },
              { x: 78, y: 6, gold: false },
            ].map((n, i) => (
              <circle
                key={i}
                cx={n.x}
                cy={n.y}
                r="1.1"
                fill={n.gold ? "#C9A45C" : "#79A0D8"}
                opacity={n.gold ? 0.5 : 0.4}
                className={n.gold ? "cta-node-breathe" : undefined}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* controlled blue glow — rises from below the fold of the section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(70% 55% at 50% 105%, rgba(43,96,171,0.20) 0%, transparent 65%)",
        }}
      />
      {/* drifting gold bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 120% at 50% 0%, rgba(201,164,92,0.14) 0%, transparent 60%)",
        }}
      />
      {/* dust motes — a whisper of life (fg-derived so both themes read) */}
      {!reduced &&
        MOTES.map((m, i) => (
          <span
            key={i}
            aria-hidden
            className="pointer-events-none absolute rounded-full"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              background: m.gold
                ? "rgba(201,164,92,0.85)"
                : "color-mix(in srgb, var(--surface-inverse-fg) 70%, transparent)",
              opacity: m.op,
              ["--p-dx" as string]: `${m.dx}px`,
              ["--p-dy" as string]: `${m.dy}px`,
              ["--p-op" as string]: m.op,
              animation: `hero-drift ${m.dur}s ease-in-out ${m.delay}s infinite`,
            }}
          />
        ))}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hairline" />

      {/* scoped network motion — extremely slow, reduced-motion aware */}
      <style>{`
        @keyframes cta-network-drift-kf {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-10px, -7px, 0); }
        }
        .cta-network-drift { animation: cta-network-drift-kf 18s ease-in-out infinite; }
        @keyframes cta-node-breathe-kf {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
        .cta-node-breathe { animation: cta-node-breathe-kf 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cta-network-drift, .cta-node-breathe { animation: none; }
        }
      `}</style>

      <div className="container-site relative z-[2] flex flex-col items-center gap-8 py-20 text-center md:py-26">
        <Reveal>
          {/* the official JANUS master logo — transparent, directly on the
              section background (no halo — brand-identity rule) */}
          <span className="relative inline-block">
            <JanusEmblem className="relative mx-auto size-14" />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="kicker text-gold-soft">{tr(WD_FINAL_CTA.kicker)}</span>
            <span aria-hidden className="h-px w-14 bg-gold-soft/50" />
          </div>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
            {tr(WD_FINAL_CTA.headline)}
          </h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="max-w-xl text-pretty text-base leading-8 opacity-75 sm:text-lg">
            {tr(WD_FINAL_CTA.copy)}
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {/* primary CTA — magnetic pull + breathing halo + slow border light */}
            <Magnetic>
              <span className="relative inline-flex">
                <span aria-hidden className="cta-halo" />
                <Link href="/contact" className="btn-janus active:scale-[0.98]">
                  <span className="sweep" aria-hidden />
                  {tr(WD_FINAL_CTA.ctaPrimary)}
                </Link>
                {!reduced && <span aria-hidden className="btn-light-ring" />}
              </span>
            </Magnetic>
            <a
              href="https://wa.me/201127214631"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-janus-ghost active:scale-[0.98]"
            >
              {tr(WD_FINAL_CTA.ctaSecondary)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
