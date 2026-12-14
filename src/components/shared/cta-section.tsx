"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { FINAL_CTA } from "@/data/home";
import { Reveal } from "./reveal";

/** Full-bleed closing CTA — used at the end of every page. */
export function CtaSection() {
  const { tr } = useLang();
  return (
    <section className="section-inverse cta-final grain relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 120% at 50% 0%, rgba(22,140,255,0.16) 0%, transparent 60%)",
        }}
      />
      {/* hairline frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 hairline"
      />
      <div className="container-site relative z-[2] flex flex-col items-center gap-8 py-24 text-center md:py-32">
        <Reveal>
          <Image
            src="/brand/logo-mark-transparent.png"
            alt="JANUS emblem"
            width={585}
            height={640}
            className="janus-emblem object-contain mx-auto size-14"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-6xl">
            {tr(FINAL_CTA.headline)}
          </h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="max-w-xl text-pretty text-base leading-8 opacity-75 sm:text-lg">
            {tr(FINAL_CTA.copy)}
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <Link href="/contact" className="btn-janus mt-2">
            <span className="sweep" aria-hidden />
            {tr(UI.startProject)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
