"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, CodeXml, Clapperboard, PenTool, TrendingUp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_HUB_COPY, SERVICE_GROUPS } from "@/data/services-hub";
import { SERVICE_VISUALS } from "@/components/services/sv-visuals";
import { UI } from "@/data/ui";
import { Reveal } from "@/components/shared/reveal";
import { CtaSection } from "@/components/shared/cta-section";
import { AmbientGate, CineHeading, useCine } from "@/components/shared/cinematic";
import { ServiceMotion } from "@/components/services/service-motion";

const GROUP_ICONS = {
  code: CodeXml,
  trend: TrendingUp,
  pen: PenTool,
  clapper: Clapperboard,
} as const;

/** Inline line-illustration for a service row (ported from the approved reference). */
function ServiceVisual({ slug }: { slug: string }) {
  const markup = SERVICE_VISUALS[slug];
  if (!markup) return null;
  return (
    <div
      className="svm-art order-first mb-1 h-24 w-32 text-foreground/25 transition-colors duration-500 group-hover:text-gold sm:order-none sm:mb-0 sm:h-auto sm:w-auto sm:col-span-4 sm:block"
      aria-hidden
      // markup is static, ported verbatim from the approved reference build
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

/* DB override shape — provided by the server page from the admin
   Services module (unified audit §9.3). */
export interface ServiceOverride {
  slug: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  visible: boolean;
  sortOrder: number;
}

export function ServicesHub({
  overrides,
}: {
  overrides?: ServiceOverride[];
}) {
  const { tr } = useLang();
  const cineReduced = useCine();

  /* Apply admin overrides to the approved static registry: hidden
     services drop out; edited titles/descs replace the static text.
     Absent overrides (= DB unreachable) leave the page untouched. */
  const bySlug = new Map((overrides ?? []).map((o) => [o.slug, o]));
  const groups = SERVICE_GROUPS.map((g) => ({
    ...g,
    services: g.services
      .map((svc) => {
        const parts = svc.href.split("/").filter((p) => p.length > 0);
        const slug = parts[parts.length - 1] ?? "";
        const o = bySlug.get(slug);
        if (o && !o.visible) return null;
        if (!o) return svc;
        return {
          ...svc,
          title: { ar: o.nameAr, en: o.nameEn },
          desc: { ar: o.taglineAr, en: o.taglineEn },
        };
      })
      .filter((svc): svc is (typeof g.services)[number] => svc !== null),
  }));

  return (
    <>
      {/* Hero — janus-v3 “scan” identity: light sweep crossing the
          stage + heading drifting in from the reading-start edge */}
      <section
        className="grain relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40"
        style={{ background: "var(--surface-hero)" }}
      >
        <AmbientGate className="jv3-scan pointer-events-none absolute inset-0 z-[1]" />
        <div className="pointer-events-none absolute -bottom-[24%] end-[-6%] w-[380px] max-w-[44%] rotate-12 opacity-[0.045]">
          <Image
            src="/brand/logo-mark-transparent.png"
            alt=""
            width={585}
            height={640}
            className="janus-emblem object-contain h-auto w-full"
            aria-hidden
          />
        </div>
        <div className="container-site relative z-[2]">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <span className="flex items-center gap-2">
              <Link href="/" className="jv3-link inline-flex min-h-10 items-center transition-colors hover:text-gold">
                {tr(UI.home)}
              </Link>
            </span>
            <span className="flex items-center gap-2">
              <ChevronLeft className="size-3 rtl:rotate-180" strokeWidth={2} />
              <span className="text-gold">{tr(UI.services)}</span>
            </span>
          </motion.nav>
          <div className="grid items-end gap-10">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mb-6 flex items-center gap-4"
              >
                <span className="kicker text-gold">{tr(SERVICES_HUB_COPY.kicker)}</span>
                <span aria-hidden className="h-px w-14 bg-gold/50" />
              </motion.div>
              <motion.h1
                className="overflow-hidden font-display text-4xl font-black leading-[1.1] text-balance sm:text-5xl lg:text-6xl"
              >
                {cineReduced ? (
                  <span className="block">{tr(SERVICES_HUB_COPY.title)}</span>
                ) : (
                  <CineHeading
                    lines={tr(SERVICES_HUB_COPY.title).split("\n").filter(Boolean)}
                    technique="drift"
                    as="span"
                    className="block"
                    lineClassName="font-display text-4xl font-black leading-[1.1] text-balance sm:text-5xl lg:text-6xl"
                    delay={0.12}
                  />
                )}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="mt-7 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
              >
                {tr(SERVICES_HUB_COPY.sub)}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Category groups */}
      {groups.map((group) => {
        const Icon = GROUP_ICONS[group.icon];
        return (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={group.id}
            className="section-pad pt-14 sm:pt-20"
          >
            <div className="container-site">
              <Reveal>
                <div className="flex items-start gap-5">
                  <span
                    className="grid size-14 shrink-0 place-items-center rounded-sm border"
                    style={{ borderColor: "rgba(22,140,255,0.35)", background: "rgba(22,140,255,0.08)" }}
                  >
                    <Icon className="size-6 text-gold" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
                      <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                        {tr(group.title)}
                      </h2>
                    </div>
                    <p className="mt-2 max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                      {tr(group.desc)}
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="mt-10">
                {group.services.map((service, i) => {
                  const visualSlug =
                    service.href.replace(/^\/(services|marketing)\//, "") || "services";
                  return (
                    <ServiceMotion key={service.href} slug={visualSlug} index={i}>
                      <Link
                        href={service.href}
                        className="group relative grid items-center gap-5 border-t py-9 sm:grid-cols-12 sm:gap-6 sm:py-11"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span aria-hidden className="svm-rule" />
                        <span
                          aria-hidden
                          className="absolute inset-0 -z-[1] bg-gradient-to-r from-transparent via-gold/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-gradient-to-l"
                        />
                        <div className="svm-copy sm:col-span-7">
                          <h3 className="font-display text-2xl font-extrabold leading-tight transition-colors duration-300 group-hover:text-gold sm:text-3xl">
                            {tr(service.title)}
                          </h3>
                          <p className="mt-3 max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                            {tr(service.desc)}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                            {tr(UI.readMore)}
                            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                          </span>
                        </div>
                        <ServiceVisual slug={visualSlug} />
                        <span className="hidden justify-end sm:col-span-1 sm:flex">
                          <span
                            className="grid size-12 place-items-center rounded-full border transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian"
                            style={{ borderColor: "var(--border)" }}
                          >
                            <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={2} />
                          </span>
                        </span>
                      </Link>
                    </ServiceMotion>
                  );
                })}
                <div className="border-t" style={{ borderColor: "var(--border)" }} />
              </div>

              {group.overview && group.overviewHref && (
                <Reveal delay={0.06}>
                  <Link
                    href={group.overviewHref}
                    className="group mt-8 inline-flex items-center gap-3 rounded-sm border px-6 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="font-display text-base font-bold">{tr(group.overview)}</span>
                    <ArrowLeft className="size-4 text-gold transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                  </Link>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      <CtaSection />
    </>
  );
}
