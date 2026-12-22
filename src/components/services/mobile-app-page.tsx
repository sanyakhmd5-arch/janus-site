"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";
import { Reveal } from "@/components/shared/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CinematicHeroBg,
  CinematicHeroArt,
  SvcHeroBreadcrumb,
  SvcHeroBadge,
} from "@/components/services/cinematic-hero";
import { UI } from "@/data/ui";
import { mobileAppDevelopment } from "@/data/services/mobile-app-development";
import { MadMoreThanApp } from "@/components/services/mad-more-than-app";
import { MadAppTypes } from "@/components/services/mad-app-types";
import { MadCapabilities } from "@/components/services/mad-capabilities";
import { MadTechPillars } from "@/components/services/mad-tech-pillars";
import { MadJourney } from "@/components/services/mad-journey";
import { MadWhyJanus } from "@/components/services/mad-why-janus";

/* ============================================================
   The page
   ============================================================ */


export function MobileAppPage() {
  const { tr, lang } = useLang();

  return (
    <div className="mad-page">
      {/* ─────────────── Hero ─────────────── */}
      <section className="relative overflow-hidden" style={{ background: "var(--surface-hero)" }}>
        {/* JANUS cinematic technical environment — theme-split desktop
            background (supplied asset) + bottom blend into the page. */}
        <CinematicHeroBg service="mad" />

        <div className="container-site svc-cine-grid relative z-[2] grid min-h-svh items-center gap-10 pb-16 pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-28">
          {/* copy — unified service-hero hierarchy (audit §3.5):
              breadcrumb → service badge/number → heading → description
              → two CTAs (platform chips stay below, page-specific). */}
          <div className="svc-cine-copy lg:col-span-6">
            <SvcHeroBreadcrumb
              crumbs={[
                { href: "/", label: UI.home },
                { href: "/services", label: UI.services },
                { href: "/services/mobile-app-development", label: mobileAppDevelopment.shortName },
              ]}
            />
            <SvcHeroBadge num={mobileAppDevelopment.num} kicker={MAD_PAGE.heroKicker} />
            <motion.h1
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold leading-[1.16] text-balance sm:text-5xl lg:text-[3.35rem]"
            >
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span className="block">{tr(MAD_PAGE.heroTitle)}</span>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="mt-7 max-w-xl text-pretty text-base leading-9 text-muted-foreground sm:text-lg sm:leading-10"
            >
              {tr(MAD_PAGE.heroDesc)}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28 }} className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-janus active:scale-[0.98]">
                <span className="sweep" aria-hidden />
                {tr(MAD_PAGE.heroCta)}
              </Link>
              <Link href="#development-journey" className="btn-janus-ghost active:scale-[0.98]">
                <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M7 17 17 7" strokeLinecap="round" />
                  <path d="M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {tr(MAD_PAGE.heroCta2)}
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.36 }} className="mt-10 flex flex-wrap items-center gap-3">
              <span className="kicker me-1 text-muted-foreground">{tr(MAD_PAGE.platforms)}</span>
              <span aria-hidden className="hidden h-4 w-px bg-border sm:block" />
              <span className="flex flex-wrap gap-2.5">
                {MAD_PAGE.platformChips.map((chip, i) => (
                  <span key={i} className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[12px] font-bold text-foreground/85 transition-colors duration-300 hover:border-[#168CFF]/45 hover:text-foreground">
                    {i === 0 && (
                      <svg viewBox="0 0 24 24" className="size-3.5 text-gold" fill="currentColor" aria-hidden>
                        <path d="M16.7 12.9c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.3-.1-2.5.7-3.1.7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2.1-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.5 2.1s1.4-.7 2.6-.7c1.2 0 1.5.6 2.6.6s1.8-1 2.4-2c.8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-2.3zM14.9 6.6c.5-.7.9-1.6.8-2.5-.8 0-1.8.6-2.3 1.3-.5.6-1 1.6-.8 2.5.9.1 1.8-.5 2.3-1.3z" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg viewBox="0 0 24 24" className="size-3.5 text-gold" fill="currentColor" aria-hidden>
                        <path d="M7 9.7a1 1 0 0 0-1 1v5a1 1 0 0 0 2 0v-5a1 1 0 0 0-1-1zm10 0a1 1 0 0 0-1 1v5a1 1 0 0 0 2 0v-5a1 1 0 0 0-1-1zM4.3 10a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1zm15.4 0a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0-1-1zM12 3.5c-3.5 0-6 2.2-6.2 5h12.4c-.2-2.8-2.7-5-6.2-5zM12 2c.4 0 .8.3.8.8s-.4.7-.8.7-.8-.2-.8-.7.4-.8.8-.8zM8.2 8.5 6.6 6.9a.5.5 0 0 1 .7-.7l1.6 1.6a.5.5 0 0 1-.7.7zm7.6 0 1.6-1.6a.5.5 0 0 1 .7.7l-1.6 1.6a.5.5 0 0 1-.7-.7z" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg viewBox="0 0 24 24" className="size-3.5 text-gold" fill="currentColor" aria-hidden>
                        <circle cx="12" cy="5" r="2" />
                        <circle cx="5" cy="12" r="2" />
                        <circle cx="19" cy="12" r="2" />
                        <circle cx="12" cy="19" r="2" />
                        <path d="M12 7v3m0 4v3M7 12h3m4 0h3" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    )}
                    {chip[lang]}
                  </span>
                ))}
              </span>
            </motion.div>
          </div>

          {/* stage — transparent foreground artwork (supplied asset) */}
          <div className="lg:col-span-6">
            <CinematicHeroArt
              art="/images/services/mobile-app-development/hero-foreground.png"
              alt={{
                ar: "تركيبة فنية ثلاثية الأبعاد لهواتف زجاجية تعرض تطبيقات جانوس على منصة مضيئة داخل بيئة تقنية",
                en: "3D artwork of glass phones running JANUS apps on a luminous platform",
              }}
              widthShare="55%"
            />
          </div>
        </div>
      </section>

      {/* ─────────────── القيمة الحقيقية — photographic value section ─────────────── */}
      <MadMoreThanApp />

      {/* ─────────────── أنواع التطبيقات — bento cards ─────────────── */}
      <MadAppTypes />


      {/* ─────────────── القدرات — interactive app showcase ─────────────── */}
      <MadCapabilities />

      {/* ─────────────── التقنية والتجربة — premium pillar cards ─────────────── */}
      <MadTechPillars />

      {/* ─────────────── رحلة التطوير — cinematic journey ─────────────── */}
      <MadJourney />

      {/* ─────────────── لماذا جانوس ─────────────── */}
      <MadWhyJanus />

      {/* ─────────────── أسئلة شائعة ─────────────── */}
      <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site mx-auto max-w-3xl">
          <Reveal>
            <div className="relative">
              <div className="mb-7 flex items-center gap-4">
                <span className="kicker text-gold">{tr(MAD_PAGE.faqKicker)}</span>
                <span aria-hidden className="h-px w-14 bg-gold/50" />
              </div>
              <h2 className="font-display font-extrabold text-balance text-3xl sm:text-4xl">{tr(MAD_PAGE.faqTitle)}</h2>
              <p className="mt-5 text-pretty text-base leading-8 text-muted-foreground">{tr(MAD_PAGE.faqSub)}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion type="single" collapsible className="mt-10">
              {MAD_PAGE.faq.map((item, i) => (
                <AccordionItem key={i} value={`mad-item-${i}`}>
                  <AccordionTrigger className="py-6 text-start font-display text-lg font-bold leading-snug hover:text-gold sm:text-xl [&[data-state=open]]:text-gold">
                    {tr(item.q)}
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-[14.5px] leading-8 text-muted-foreground">
                    {tr(item.a)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 text-center text-pretty text-[13px] leading-6 text-muted-foreground">
              {tr(MAD_PAGE.faqNote)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─────────────── الخطوة التالية ─────────────── */}
      <section className="section-inverse cta-final grain relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(80% 120% at 50% 0%, rgba(22,140,255,0.16) 0%, transparent 60%)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hairline" />
        <div className="container-site relative z-[2] flex flex-col items-center gap-8 py-24 text-center md:py-32">
          <Reveal>
            <span className="kicker text-gold">{tr(MAD_PAGE.ctaKicker)}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
              {tr(MAD_PAGE.ctaTitle)}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="max-w-xl text-pretty text-base leading-8 opacity-75 sm:text-lg">{tr(MAD_PAGE.ctaSub)}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-janus">
                <span className="sweep" aria-hidden />
                {tr(MAD_PAGE.ctaBtn)}
              </Link>
              <a href="https://wa.me/201284539192" target="_blank" rel="noopener noreferrer" className="btn-janus-ghost">
                {tr(MAD_PAGE.ctaBtn2)}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
