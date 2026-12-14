"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { CONSULT } from "@/data/services/web-dev-sections";
import { Reveal } from "@/components/shared/reveal";
import { WhatsappLogo } from "@phosphor-icons/react";

/**
 * Consultation — الاستشارة.
 * The approved JANUS visual (person + speech bubble) kept EXACTLY as
 * supplied — presented as a FREE-FORM composition: the transparent
 * cutout floats naturally with a subtle JANUS-blue radial glow behind
 * it, a minimal technical hairline beneath, and a soft ground shadow.
 * No rectangular card framing around the artwork.
 * THE ENTIRE IMAGE IS THE CTA: clicking opens WhatsApp (wa.me/201127214631).
 * No button sits on top of the image — cursor pointer, subtle hover
 * scale + glow and touch feedback only.
 */
export function Consultation() {
  const { tr } = useLang();

  return (
    <section id="consultation" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 80% 50%, rgba(43,96,171,0.08) 0%, transparent 60%), radial-gradient(40% 60% at 10% 70%, rgba(201,164,92,0.06) 0%, transparent 55%)",
        }}
      />
      <div className="container-site relative z-[2] grid items-center gap-12 lg:grid-cols-12">
        {/* ── the visual — the image itself is the CTA ── */}
        <Reveal className="lg:col-span-5">
          <a
            href={CONSULT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr(CONSULT.imageAlt)}
            className="group relative block outline-none"
          >
            {/* JANUS-blue radial glow behind the cutout — breathes on hover */}
            <span
              aria-hidden
              className="absolute -inset-10 opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{
                background:
                  "radial-gradient(46% 52% at 50% 46%, rgba(43,96,171,0.20) 0%, rgba(43,96,171,0.07) 48%, transparent 72%)",
              }}
            />

            {/* the artwork — floating freely, no frame, no card */}
            <Image
              src={CONSULT.image}
              alt={tr(CONSULT.imageAlt)}
              width={1200}
              height={1000}
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="relative h-auto w-full select-none drop-shadow-[0_34px_60px_rgba(2,8,20,0.45)] transition-transform duration-500 group-hover:scale-[1.02] group-active:scale-[0.99] group-focus-visible:scale-[1.02]"
              draggable={false}
            />

            {/* minimal technical line — a hairline + gold diamond beneath
                the artwork (below the cutout, never hidden behind it) */}
            <span aria-hidden className="relative mt-1 flex items-center gap-3">
              <span
                className="h-px flex-1 transition-colors duration-700"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, color-mix(in srgb, var(--foreground) 24%, transparent), transparent)",
                }}
              />
              <span className="size-1.5 rotate-45 bg-gold/70 transition-transform duration-500 group-hover:scale-125" />
              <span
                className="h-px flex-1 transition-colors duration-700"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, color-mix(in srgb, var(--foreground) 24%, transparent), transparent)",
                }}
              />
            </span>

            {/* affordance caption — OUTSIDE the artwork, not a button */}
            <span className="mt-5 flex items-center justify-center gap-2.5 text-[13px] font-semibold text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              <WhatsappLogo weight="fill" className="size-4 text-[#25D367]" aria-hidden />
              {tr(CONSULT.caption)}
            </span>
          </a>
        </Reveal>

        {/* ── the pitch ── */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="kicker text-gold">{tr(CONSULT.kicker)}</span>
              <span aria-hidden className="h-px w-14 bg-gold/50" />
            </div>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
              {tr(CONSULT.headline)}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              {tr(CONSULT.copy)}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
                <span className="text-sm font-semibold text-muted-foreground">
                  {tr({ ar: "رد سريع في أوقات العمل", en: "Quick reply during working hours" })}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
                <span className="text-sm font-semibold text-muted-foreground">
                  {tr({ ar: "بدون أي التزام", en: "No commitment whatsoever" })}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
