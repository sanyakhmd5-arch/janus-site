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

/* chapter numerals — the same editorial numbering the marketing hub uses */
const ROMAN = ["I", "II", "III", "IV"] as const;

/** Inline line-illustration for a service row (ported from the approved reference). */
function ServiceVisual({ slug }: { slug: string }) {
  const markup = SERVICE_VISUALS[slug];
  if (!markup) return null;
  return (
    <div
      className="svm-art order-first h-[72px] w-24 shrink-0 text-foreground/30 transition-colors duration-500 group-hover:text-gold sm:order-none sm:col-span-5 sm:h-[180px] sm:w-[240px] sm:justify-self-center sm:text-foreground/35"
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

  const total = groups.reduce((n, g) => n + g.services.length, 0);
  const countLabel = (n: number) =>
    `${n} ${tr(n === 1 ? SERVICES_HUB_COPY.countOne : SERVICES_HUB_COPY.count)}`;

  return (
    <>
      {/* Hero — janus-v3 “scan” identity: light sweep crossing the stage,
          heading drifting in from the reading-start edge, and the category
          index sitting on the end side as the page's own table of contents. */}
      <section
        className="grain relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36"
        style={{ background: "var(--surface-hero)" }}
      >
        <AmbientGate className="jv3-scan pointer-events-none absolute inset-0 z-[1]" />
        {/* watermark: anchored to the end edge, fully inside the stage so it
            can never read as a stray dark band on narrow screens */}
        <div className="pointer-events-none absolute end-[-10%] top-1/2 hidden w-[440px] max-w-[38%] -translate-y-1/2 rotate-12 opacity-[0.05] lg:block">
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
            <Link href="/" className="jv3-link inline-flex min-h-10 items-center transition-colors hover:text-gold">
              {tr(UI.home)}
            </Link>
            <ChevronLeft className="size-3 text-foreground/30 rtl:rotate-180" strokeWidth={2} aria-hidden />
            <span aria-current="page" className="text-gold">{tr(UI.services)}</span>
          </motion.nav>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mb-6 flex items-center gap-4"
              >
                <span className="kicker text-gold">{tr(SERVICES_HUB_COPY.kicker)}</span>
                <span aria-hidden className="h-px w-14 bg-gold/50" />
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {countLabel(total)}
                </span>
              </motion.div>
              <motion.h1 className="overflow-hidden font-display text-4xl font-black leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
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
                className="mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-9"
              >
                {tr(SERVICES_HUB_COPY.sub)}
              </motion.p>
            </div>

            {/* category index — the page's table of contents, also the
                fastest way through a long page */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="kicker text-foreground/40">{tr(SERVICES_HUB_COPY.index)}</span>
                <span aria-hidden className="h-px flex-1 bg-[var(--border)]" />
              </div>
              <nav aria-label={tr(SERVICES_HUB_COPY.index)} className="card-janus overflow-hidden">
                {groups.map((group, i) => {
                  const Icon = GROUP_ICONS[group.icon];
                  return (
                    <Link
                      key={group.id}
                      href={`#${group.id}`}
                      className="group flex items-center gap-3 border-b px-4 py-2.5 transition-colors last:border-b-0 hover:bg-gold/[0.06] sm:px-5 sm:py-3"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Icon className="size-4 shrink-0 text-gold/70 transition-colors group-hover:text-gold" strokeWidth={1.75} aria-hidden />
                      <span className="flex-1 font-display text-[14px] font-bold leading-snug sm:text-[15px]">
                        {tr(group.title)}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-foreground">
                        {countLabel(group.services.length)}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category groups */}
      {groups.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className="scroll-mt-28 pb-14 pt-16 sm:pb-20 sm:pt-24"
        >
          <div className="container-site">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-display text-sm font-bold tabular-nums text-gold">
                  {ROMAN[gi] ?? gi + 1}
                </span>
                <span className="kicker text-gold">{tr(group.kicker)}</span>
                <span aria-hidden className="h-px w-14 bg-gold/50" />
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <h2
                  id={`${group.id}-title`}
                  className="font-display text-2xl font-extrabold leading-tight text-balance sm:text-3xl lg:text-4xl"
                >
                  {tr(group.title)}
                </h2>
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {countLabel(group.services.length)}
                </span>
              </div>
              <p className="mt-4 max-w-2xl text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                {tr(group.desc)}
              </p>
            </Reveal>

            <div className="mt-8 sm:mt-10">
              {group.services.map((service, i) => {
                const visualSlug =
                  service.href.replace(/^\/(services|marketing)\//, "") || "services";
                const num = String(
                  groups.slice(0, gi).reduce((n, g) => n + g.services.length, 0) + i + 1,
                ).padStart(2, "0");
                return (
                  <ServiceMotion key={service.href} slug={visualSlug} index={i}>
                    <Link
                      href={service.href}
                      className="group relative grid items-center gap-4 border-t py-7 sm:grid-cols-12 sm:gap-8 sm:py-8"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span aria-hidden className="svm-rule" />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-gold/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-gradient-to-l"
                      />
                      <div className="svm-copy sm:col-span-7">
                        <span className="inline-flex items-center gap-3">
                          <span className="font-display text-[11px] font-bold tabular-nums tracking-[0.18em] text-gold">
                            {num}
                          </span>
                          <span aria-hidden className="h-px w-6 bg-gold/40" />
                        </span>
                        <h3 className="mt-3 font-display text-xl font-extrabold leading-tight transition-colors duration-300 group-hover:text-gold sm:text-2xl lg:text-[28px]">
                          {tr(service.title)}
                        </h3>
                        <p className="mt-2.5 max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
                          {tr(service.desc)}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                          {tr(UI.readMore)}
                          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                        </span>
                      </div>
                      <ServiceVisual slug={visualSlug} />
                    </Link>
                  </ServiceMotion>
                );
              })}
              <div className="border-t" style={{ borderColor: "var(--border)" }} />
            </div>

            {group.overview && group.overviewHref && (
              <Reveal delay={0.06}>
                <Link href={group.overviewHref} className="btn-janus-ghost mt-8">
                  {tr(group.overview)}
                  <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={2.5} />
                </Link>
              </Reveal>
            )}
          </div>
        </section>
      ))}

      <CtaSection />
    </>
  );
}
