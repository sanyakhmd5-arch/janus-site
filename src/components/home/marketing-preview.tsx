"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { MARKETING_PREVIEW } from "@/data/home";
import { MARKETING_SERVICES } from "@/data/marketing";
import { UI } from "@/data/ui";
import { Reveal } from "@/components/shared/reveal";
import { ServiceVisual } from "@/components/shared/service-visual";

/** Marketing preview — GROW WITH INTENTION. Offset editorial panels. */
export function MarketingPreview() {
  const { tr, lang } = useLang();

  return (
    <section className="section-pad relative overflow-hidden border-t bg-gradient-to-b from-transparent via-navy/[0.14] to-transparent" style={{ borderColor: "var(--border)" }}>
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Sticky intro */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <span className="kicker text-gold">{tr(MARKETING_PREVIEW.kicker)}</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
                {tr(MARKETING_PREVIEW.headline)}
              </h2>
              <p className="mt-6 max-w-md text-pretty text-base leading-8 text-muted-foreground">
                {tr(MARKETING_PREVIEW.copy)}
              </p>
              <Link href="/marketing" className="btn-janus-ghost mt-9">
                {tr(UI.exploreMarketing)}
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Panels */}
        <div className="space-y-6 lg:col-span-8">
          {MARKETING_SERVICES.map((m, i) => (
            <Reveal key={m.slug} delay={i * 0.08}>
              <Link
                href={`/marketing/${m.slug}`}
                className="card-janus group grid gap-6 p-8 sm:grid-cols-12 sm:p-10"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-5xl font-black leading-none text-foreground/10 transition-colors duration-500 group-hover:text-gold/30">
                    {m.num}
                  </span>
                </div>
                <div className="sm:col-span-7">
                  <span className="kicker text-gold">
                    {tr({ ar: "نُنمّي", en: "We Grow" })} — {m.num}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">
                    {m.name[lang]}
                  </h3>
                  <p className="mt-4 max-w-lg text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                    {m.tagline[lang]}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                    {tr(UI.readMore)}
                    <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                  </span>
                </div>
                <div className="hidden text-foreground/25 transition-colors duration-500 group-hover:text-gold sm:col-span-3 sm:block">
                  <ServiceVisual visual={m.visual} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
