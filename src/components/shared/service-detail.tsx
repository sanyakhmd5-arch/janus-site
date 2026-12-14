"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { ServiceContent } from "@/data/services/types";
import { SERVICES } from "@/data/services";
import { MARKETING_SERVICES } from "@/data/marketing";
import { UI } from "@/data/ui";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { ServiceVisual } from "@/components/shared/service-visual";
import { Faq } from "@/components/shared/faq";
import { Reveal } from "@/components/shared/reveal";
import { CtaSection } from "@/components/shared/cta-section";

/** Shared detail template for every service & marketing page.
 *  `hero` optionally replaces the standard PageHero (e.g. a bespoke
 *  service-page hero); `providesId` optionally anchors the "what we
 *  provide" section for in-page navigation. Both default to the exact
 *  legacy rendering — every other page is unaffected. */
export function ServiceDetail({
  service,
  hero,
  providesId,
}: {
  service: ServiceContent;
  hero?: ReactNode;
  providesId?: string;
}) {
  const { tr, lang } = useLang();
  const isGrow = service.kind === "grow";
  const family = isGrow ? MARKETING_SERVICES : SERVICES;
  const idx = family.findIndex((s) => s.slug === service.slug);
  const next = family[(idx + 1) % family.length];
  const base = isGrow ? "/marketing" : "/services";

  return (
    <>
      {hero ?? (
        <PageHero
          kicker={{
            ar: isGrow ? "تسويق — نمُنّي" : "خدمة — نبني",
            en: isGrow ? "Marketing — We Grow" : "Service — We Build",
          }}
          index={service.num}
          title={service.heroTitle}
          copy={service.tagline}
          visual={service.visual}
          crumbs={[
            { href: "/", label: UI.home },
            { href: base, label: isGrow ? UI.marketing : UI.services },
            { href: `${base}/${service.slug}`, label: service.shortName },
          ]}
        />
      )}

      {/* Intro — editorial split */}
      <section className="section-pad pt-14 sm:pt-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                {service.name[lang]}
              </h2>
            </Reveal>
            {service.intro[lang].map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.06}>
                <p className="mt-6 text-pretty text-base leading-9 text-muted-foreground sm:text-lg sm:leading-10">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <div
              className="relative border p-8 sm:p-10"
              style={{ borderColor: "var(--border)" }}
            >
              <span aria-hidden className="absolute -top-px -start-px size-6 border-t-2 border-s-2 border-gold" />
              <span aria-hidden className="absolute -bottom-px -end-px size-6 border-b-2 border-e-2 border-gold" />
              <div className="flex items-center justify-between">
                <span className="kicker text-gold">
                  {isGrow ? tr(UI.growLabel) : tr(UI.buildLabel)}
                </span>
                <span className="font-display text-5xl font-black text-foreground/10">
                  {service.num}
                </span>
              </div>
              <div className="mt-8 text-foreground/35">
                <ServiceVisual visual={service.visual} className="w-full" />
              </div>
              <p className="mt-8 border-t pt-6 text-pretty text-sm leading-7 text-muted-foreground" style={{ borderColor: "var(--border)" }}>
                {service.tagline[lang]}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we provide */}
      <section id={providesId} className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site">
          <SectionHeader kicker={UI.whatWeProvide} headline={{ ar: "ماذا تشمل هذه الخدمة.", en: "What this service covers." }} />
          <div className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-3" style={{ background: "var(--border)" }}>
            {service.provides[lang].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="group relative h-full bg-background p-8 transition-colors duration-500 hover:bg-accent sm:p-10">
                  <span className="font-display text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">
                    {item.desc}
                  </p>
                  <span
                    aria-hidden
                    className="absolute bottom-0 start-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-full"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Use cases */}
      <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker={UI.capabilities} headline={{ ar: "ما نُتقنه.", en: "What we master." }} size="lg" />
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {service.capabilities[lang].map((c) => (
                <li
                  key={c}
                  className="rounded-full border px-4 py-2 text-[13px] font-semibold text-muted-foreground transition-colors duration-300 hover:border-gold/50 hover:text-gold"
                  style={{ borderColor: "var(--border)" }}
                >
                  {c}
                </li>
              ))}
            </ul>

            {service.tech && (
              <div className="mt-14">
                <h3 className="kicker mb-6 text-gold">{tr(UI.technologies)}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {service.tech[lang].map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm font-semibold">
                      <span aria-hidden className="size-1.5 rotate-45 bg-gold/70" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <SectionHeader kicker={UI.useCases} headline={{ ar: "متى تحتاج هذه الخدمة؟", en: "When do you need this?" }} size="lg" />
            <div className="mt-10">
              {service.useCases[lang].map((u, i) => (
                <Reveal key={u.title} delay={i * 0.05}>
                  <div
                    className="group grid gap-3 border-t py-7 sm:grid-cols-12 sm:gap-6"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="font-display text-sm font-bold text-gold sm:col-span-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-bold leading-snug transition-colors duration-300 group-hover:text-gold sm:col-span-10">
                      {u.title}
                    </h3>
                    <p className="text-pretty text-sm leading-7 text-muted-foreground sm:col-span-10 sm:col-start-3">
                      {u.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
              <div className="border-t" style={{ borderColor: "var(--border)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-inverse grain relative overflow-hidden">
        <div className="container-site section-pad">
          <SectionHeader
            kicker={UI.ourProcess}
            headline={{ ar: "كيف تسير الخدمة.", en: "How the work flows." }}
            light
          />
          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.process[lang].map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.06}>
                <div className="relative border-s-2 border-gold/40 ps-7">
                  <span
                    aria-hidden
                    className="absolute -start-[7px] top-1 size-3 rotate-45 border border-gold bg-[var(--surface-inverse)]"
                  />
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-3xl font-black text-gold/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-bold">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-pretty text-sm leading-7 opacity-70">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeader kicker={UI.benefits} headline={{ ar: "ماذا تكسب علامتك.", en: "What your brand gains." }} />
          <div className="mt-14 grid gap-12 sm:grid-cols-2">
            {service.benefits[lang].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <div className="flex gap-6">
                  <span className="font-display text-4xl font-black leading-none text-gold-grad sm:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug">
                      {b.title}
                    </h3>
                    <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq items={service.faq[lang]} />

      {/* Next service */}
      <section className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site">
          <Link
            href={`${base}/${next.slug}`}
            className="group grid items-center gap-4 py-14 sm:grid-cols-12"
          >
            <span className="kicker text-muted-foreground sm:col-span-3">
              {tr(UI.nextStep)} — {isGrow ? tr(UI.marketingLabel) : tr(UI.serviceLabel)}
            </span>
            <span className="font-display text-3xl font-extrabold leading-tight transition-colors duration-300 group-hover:text-gold sm:col-span-7 sm:text-4xl">
              {next.name[lang]}
            </span>
            <span className="flex items-center gap-3 text-gold sm:col-span-2 sm:justify-end">
              <span className="grid size-12 place-items-center rounded-full border transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian" style={{ borderColor: "var(--border)" }}>
                <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={2} />
              </span>
            </span>
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
