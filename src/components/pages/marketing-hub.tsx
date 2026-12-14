"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { MARKETING_SERVICES } from "@/data/marketing";
import { UI } from "@/data/ui";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { ServiceVisual } from "@/components/shared/service-visual";
import { Reveal } from "@/components/shared/reveal";
import { CtaSection } from "@/components/shared/cta-section";

/** /marketing — the GROW side. */
export function MarketingHub() {
  const { tr, lang } = useLang();

  return (
    <>
      <PageHero
        motion="growth"
        kicker={{ ar: "نحن نُنمّي", en: "We Grow" }}
        index="I—III"
        title={{
          ar: "نمُوٌّ بنيةٍ واضحة، لا بحملات عشوائية.",
          en: "Growth with intention — not random campaigns.",
        }}
        copy={{
          ar: "ثلاثة مسارات تُحوّل ما بنيته إلى زخم: تسويق رقمي يُقاس بصدق، واستراتيجية تُتّخذ قبل الإنفاق، وإنتاج إعلامي أصيل.",
          en: "Three paths that turn what you built into momentum: honestly measured digital marketing, strategy decided before spending, and original media production.",
        }}
        crumbs={[
          { href: "/", label: UI.home },
          { href: "/marketing", label: UI.marketing },
        ]}
      />

      <section className="section-pad pt-14 sm:pt-20">
        <div className="container-site grid gap-8 lg:grid-cols-3">
          {MARKETING_SERVICES.map((m, i) => (
            <Reveal key={m.slug} delay={i * 0.08}>
              <Link
                href={`/marketing/${m.slug}`}
                className="card-janus group flex h-full flex-col p-8 sm:p-10"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-sm font-bold text-gold">{m.num}</span>
                  <span className="kicker text-foreground/30">GROW</span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                  {m.name[lang]}
                </h2>
                <p className="mt-4 flex-1 text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                  {m.tagline[lang]}
                </p>
                <div className="mt-8 text-foreground/25 transition-colors duration-500 group-hover:text-gold">
                  <ServiceVisual visual={m.visual} className="w-full max-w-[220px]" />
                </div>
                <span className="mt-6 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                  {tr(UI.readMore)}
                  <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-inverse grain relative overflow-hidden">
        <div className="container-site section-pad grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeader
              kicker={{ ar: "والجهة الأخرى", en: "The other side" }}
              headline={{ ar: "ماذا قبل النموّ؟ بناءٌ يستحق.", en: "Before growth? Building worth growing." }}
              copy={{
                ar: "لا نُنمّي ما لا يستحق — نُصلحه أو نعيد بناءه أولًا. تعرّف على جهة البناء في JANUS.",
                en: "We do not grow what is not worth growing — we fix or rebuild it first. Discover the build side of JANUS.",
              }}
              light
            />
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link href="/services" className="btn-janus">
              <span className="sweep" aria-hidden />
              {tr(UI.exploreServices)}
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
