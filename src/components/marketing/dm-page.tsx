"use client";

/**
 * /marketing/digital-marketing — approved full-page redesign.
 * Ten sections: Hero · What We Offer (services + funnel) · Campaign Showcase ·
 * Platforms & Tools · How We Work · Use Cases · Why JANUS · What Your Brand
 * Gains · FAQ · Final CTA.
 *
 * Styling: namespaced `.dm*` classes in dm-page.module.css (base = LIGHT ivory
 * design, :global(.dark) = navy cinematic overrides — independently designed,
 * never a naive inversion).
 *
 * FAQ GATE: the five questions are approved production content; the answers
 * are NOT (owner approval pending). Candidate answers render ONLY in staging
 * (`next dev`) behind FAQ_STAGING — a production build renders the questions
 * as a static list. See dm-faq-staging.ts.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useLang, type L } from "@/lib/i18n";
import { Reveal } from "@/components/shared/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DM_PAGE as D } from "@/data/marketing/dm-page-data";
import { DM_FAQ_STAGING_ANSWERS } from "@/data/marketing/dm-faq-staging";
import {
  Search,
  Share2,
  LayoutTemplate,
  RefreshCw,
  LineChart,
  Target,
  Users,
  Briefcase,
  Music2,
  BarChart3,
  Tag,
  Split,
  Crosshair,
  PenTool,
  Rocket,
  TrendingUp,
  ClipboardCheck,
  Database,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ utils */

/** Deterministic reduced-motion read (the site's reveal.tsx doctrine). */
function useReducedMotionFixed() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

const tr2 = <T,>(v: L<T>, isAr: boolean) => (isAr ? v.ar : v.en);
const EASE = [0.22, 1, 0.36, 1] as const;

/* ============================================================ FAQ GATE ===
 * FAQ_ANSWERS_APPROVED — flip to true ONLY when the page owner explicitly
 * approves the FAQ answers. Until then the production build shows the five
 * approved questions without answers (no placeholders, no invented text).
 * Staging (next dev) renders the full accordion with the candidate answers
 * so the interaction can be reviewed — per the brief's production rule. */
const FAQ_ANSWERS_APPROVED = false;
const FAQ_STAGING = process.env.NODE_ENV !== "production";
const FAQ_ANSWERS_READY = FAQ_ANSWERS_APPROVED || FAQ_STAGING;

/** Section heading block (kicker-less: clear heading + optional sub). */
function SectionHead({
  title,
  sub,
  id,
  center,
}: {
  title: string;
  sub?: string;
  id?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`dm-head${center ? " dm-head--center" : ""}`}>
      <h2 id={id} className="dm-head__title">
        {title}
      </h2>
      {sub ? <p className="dm-head__sub">{sub}</p> : null}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- 1 HERO */

function HeroTitle() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const lines = tr2(D.hero.titleLines, isAr);
  const hl = tr2(D.hero.hl, isAr);

  const renderLine = (line: string) => {
    const idx = line.indexOf(hl);
    if (idx >= 0) {
      return (
        <>
          {line.slice(0, idx)}
          <span className="dm-hero__hl">{hl}</span>
          {line.slice(idx + hl.length)}
        </>
      );
    }
    return line;
  };

  return (
    <h1 id="dm-hero-title" className="dm-hero__title">
      {lines.map((line, i) => (
        <span key={i} className="dm-hero__line">
          <motion.span
            className="dm-hero__linein"
            initial={reduced ? false : { y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, delay: 0.18 + i * 0.14, ease: EASE }}
          >
            {renderLine(line)}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function DmHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const scrollToOffer = useCallback(() => {
    const el = document.getElementById("dm-offer");
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  return (
    <section className="dm-hero" ref={heroRef} aria-labelledby="dm-hero-title">
      {/* Full-bleed background — theme-split art direction.
          LIGHT: dedicated daylight renders (webp + jpg fallback).
          DARK: the approved dark pair. Both eager (LCP).
          Desktop ≥768: artwork left / calm right. Mobile: artwork top ~55% /
          calm lower area. Wrong-theme flash impossible: both <picture> nodes
          are in the DOM and CSS picks by .dark (theme class pre-paint). */}
      <picture className="dm-hero__bg dark:hidden" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/digital-marketing/hero/hero-bg-desktop-light.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/digital-marketing/hero/hero-bg-desktop-light.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/digital-marketing/hero/hero-bg-mobile-light.webp" type="image/webp" />
        <img
          src="/marketing/digital-marketing/hero/hero-bg-mobile-light.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <picture className="dm-hero__bg hidden dark:block" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/digital-marketing/hero/hero-bg-desktop.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/digital-marketing/hero/hero-bg-desktop.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/digital-marketing/hero/hero-bg-mobile.webp" type="image/webp" />
        <img
          src="/marketing/digital-marketing/hero/hero-bg-mobile.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {/* readability scrims — dark: navy gradient from the text side;
          light: a pale wash only where the cover-crop demands it */}
      <span className="dm-hero__scrim dark:hidden" aria-hidden="true" />
      <span className="dm-hero__scrim hidden dark:block" aria-hidden="true" />

      <div className="container-site dm-hero__inner">
        <motion.div
          className="dm-hero__content"
          style={reduced ? undefined : { y: yText }}
        >
          <motion.nav
            className="dm-crumb"
            aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Link href="/">{tr2(D.hero.crumbHome, isAr)}</Link>
            <ChevronRight className="dm-crumb__sep rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <Link href="/marketing">{tr2(D.hero.crumbHub, isAr)}</Link>
            <ChevronLeft className="dm-crumb__sep rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span className="dm-crumb__cur">{tr2(D.hero.crumbHere, isAr)}</span>
          </motion.nav>

          <HeroTitle />

          <motion.p
            className="dm-hero__desc"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            {tr2(D.hero.desc, isAr)}
          </motion.p>

          <motion.div
            className="dm-hero__cta"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: EASE }}
          >
            <Link href="/contact" className="btn-janus dm-hero__btn">
              <span className="sweep" aria-hidden="true" />
              <span>{tr2(D.hero.ctaPrimary, isAr)}</span>
              <Arrow className="rtl:rotate-180" strokeWidth={1.9} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={scrollToOffer}
              className="btn-janus-ghost dm-hero__btn dm-hero__btn--ghost"
            >
              <Target strokeWidth={1.9} aria-hidden="true" />
              <span>{tr2(D.hero.ctaSecondary, isAr)}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------- 2 WHAT WE OFFER + FUNNEL */

const SERVICE_ICONS = [Search, Share2, LayoutTemplate, RefreshCw, LineChart, Target];

/** Funnel stage chips — real HTML text, vertically centered on each tier. */
function FunnelFigure() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const tierCenters = ["16%", "44.5%", "64.5%"]; /* measured tier mid-lines */
  return (
    <figure className="dm-funnel">
      <Image
        src="/marketing/digital-marketing/sections/funnel.png"
        alt={tr2(D.offer.funnelImgAlt, isAr)}
        width={862}
        height={1032}
        sizes="(max-width: 1023px) 88vw, 440px"
        className="dm-funnel__img"
      />
      {D.offer.funnelStages.map((s, i) => (
        <span
          key={i}
          className="dm-funnel__chippos"
          style={{ "--dm-tier": tierCenters[i] } as React.CSSProperties}
        >
          <motion.span
            key={reduced ? "settled" : "animated"}
            className={`dm-funnel__chip dm-funnel__chip--${i + 1}`}
            initial={reduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.25 + i * 0.22, ease: EASE }}
          >
            <span className="dm-funnel__dot" aria-hidden="true" />
            {tr2(s.label, isAr)}
          </motion.span>
        </span>
      ))}
      <span className="dm-funnel__glow" aria-hidden="true" />
    </figure>
  );
}

function DmOffer() {
  const { isAr } = useLang();
  return (
    <section id="dm-offer" className="dm-offer" aria-labelledby="dm-offer-title">
      <div className="container-site">
        <SectionHead
          id="dm-offer-title"
          title={tr2(D.offer.heading, isAr)}
          sub={tr2(D.offer.sub, isAr)}
        />
        <div className="dm-offer__layout">
          <Reveal className="dm-offer__funnel" delay={0.1}>
            <FunnelFigure />
          </Reveal>
          <ul className="dm-svc">
            {D.offer.services.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <Reveal as="li" key={i} delay={0.08 + i * 0.07} className="dm-svc__item">
                  <article className="dm-svc__card">
                    <span className="dm-svc__num" aria-hidden="true">{s.num}</span>
                    <span className="dm-svc__icon" aria-hidden="true">
                      <Icon strokeWidth={1.8} />
                    </span>
                    <h3 className="dm-svc__title">{tr2(s.title, isAr)}</h3>
                    <p className="dm-svc__desc">{tr2(s.desc, isAr)}</p>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ 3 CAMPAIGN SHOWCASE */

function CampaignCard({
  index,
  expanded,
}: {
  index: number;
  expanded: boolean;
}) {
  const { isAr } = useLang();
  const c = D.showcase.campaigns[index];
  return (
    <article className="dm-card">
      <div className="dm-card__media">
        <Image
          src={c.img}
          alt={tr2(c.alt, isAr)}
          width={1448}
          height={1086}
          sizes={
            expanded
              ? "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 29vw"
              : "(max-width: 639px) 86vw, (max-width: 1023px) 46vw, 42vw"
          }
          className="dm-card__img"
        />
        <span className="dm-card__tag">{tr2(D.showcase.conceptTag, isAr)}</span>
      </div>
      <p className="dm-card__cap">{tr2(c.caption, isAr)}</p>
    </article>
  );
}

function DmShowcase() {
  const { isAr, lang } = useLang();
  const [expanded, setExpanded] = useState(false);
  /* direction drives embla's RTL transform math (it does not auto-detect) */
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    direction: isAr ? "rtl" : "ltr",
  });
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(1);

  useEffect(() => {
    if (!emblaApi) return;
    const onSync = () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      setSelected(emblaApi.selectedScrollSnap());
    };
    onSync();
    emblaApi.on("select", onSync);
    emblaApi.on("reInit", onSync);
    return () => {
      emblaApi.off("select", onSync);
      emblaApi.off("reInit", onSync);
    };
  }, [emblaApi]);

  /* keep direction in sync when the language flips */
  useEffect(() => {
    emblaApi?.reInit({ direction: isAr ? "rtl" : "ltr" });
  }, [emblaApi, isAr, lang]);

  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      isAr ? next() : prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      isAr ? prev() : next();
    }
  };

  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;

  return (
    <section className="dm-show" aria-labelledby="dm-show-title">
      <div className="container-site">
        <div className="dm-show__head">
          <SectionHead
            id="dm-show-title"
            title={tr2(D.showcase.heading, isAr)}
            sub={tr2(D.showcase.sub, isAr)}
          />
          {!expanded ? (
            <Reveal delay={0.15} className="dm-show__cta">
              <button
                type="button"
                className="dm-show__more"
                onClick={() => setExpanded(true)}
              >
                <span>{tr2(D.showcase.cta, isAr)}</span>
                <ChevronLeft className="rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
              </button>
            </Reveal>
          ) : null}
        </div>

        {!expanded ? (
          <Reveal className="dm-carousel" delay={0.12}>
            <div
              className="dm-carousel__region"
              role="region"
              aria-roledescription="carousel"
              aria-label={tr2(D.showcase.regionLabel, isAr)}
              tabIndex={0}
              onKeyDown={onKeyDown}
            >
              <div className="dm-carousel__viewport" ref={emblaRef}>
                <div className="dm-carousel__track">
                  {D.showcase.campaigns.map((_, i) => (
                    <div className="dm-carousel__slide" key={i}>
                      <CampaignCard index={i} expanded={expanded} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="dm-carousel__nav">
                <button
                  type="button"
                  className="dm-carousel__arrow"
                  onClick={prev}
                  aria-label={tr2(D.showcase.prevLabel, isAr)}
                >
                  <PrevIcon strokeWidth={2} aria-hidden="true" />
                </button>
                <div className="dm-carousel__dots" role="tablist" aria-label={tr2(D.showcase.regionLabel, isAr)}>
                  {Array.from({ length: snapCount }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={selected === i}
                      aria-label={`${tr2(D.showcase.gotoLabel, isAr)} ${i + 1}`}
                      className={`dm-carousel__dot${selected === i ? " dm-carousel__dot--on" : ""}`}
                      onClick={() => emblaApi?.scrollTo(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="dm-carousel__arrow"
                  onClick={next}
                  aria-label={tr2(D.showcase.nextLabel, isAr)}
                >
                  <NextIcon strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="dm-show__grid">
            {D.showcase.campaigns.map((_, i) => (
              <Reveal key={i} delay={0.05 + i * 0.07}>
                <CampaignCard index={i} expanded={expanded} />
              </Reveal>
            ))}
          </div>
        )}

        {/* MANDATORY transparency disclosure — always visible */}
        <Reveal className="dm-show__note" delay={0.1}>
          <span className="dm-show__noteicon" aria-hidden="true">
            <ClipboardCheck strokeWidth={1.8} />
          </span>
          <p>{tr2(D.showcase.disclosure, isAr)}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------- 4 PLATFORMS & TOOLS */

const PLATFORM_ICONS: Record<string, typeof Search> = {
  search: Search,
  users: Users,
  briefcase: Briefcase,
  music: Music2,
  chart: BarChart3,
  tag: Tag,
  split: Split,
};

function DmPlatforms() {
  const { isAr } = useLang();
  return (
    <section className="dm-plat" aria-labelledby="dm-plat-title">
      <div className="container-site">
        <SectionHead
          id="dm-plat-title"
          center
          title={tr2(D.platforms.heading, isAr)}
          sub={tr2(D.platforms.sub, isAr)}
        />
        <ul className="dm-plat__chips">
          {D.platforms.chips.map((c, i) => {
            const Icon = PLATFORM_ICONS[c.icon] ?? Search;
            return (
              <Reveal as="li" key={c.name} delay={0.05 + i * 0.06}>
                <span className="dm-chip" tabIndex={0}>
                  <span className="dm-chip__icon" aria-hidden="true">
                    <Icon strokeWidth={1.9} />
                  </span>
                  {/* Latin platform name — isolated LTR inside the RTL layout */}
                  <span className="dm-chip__name" dir="ltr">{c.name}</span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- 5 HOW WE WORK */

const STAGE_ICONS = [Crosshair, PenTool, Rocket, LineChart, TrendingUp];

function DmProcess() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const stages = D.process.stages;

  return (
    <section className="dm-proc" aria-labelledby="dm-proc-title">
      <div className="container-site">
        <SectionHead
          id="dm-proc-title"
          center
          title={tr2(D.process.heading, isAr)}
          sub={tr2(D.process.sub, isAr)}
        />

        {/* DESKTOP — horizontal connected timeline */}
        <div className="dm-timeline">
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="dm-timeline__line"
            style={{ transformOrigin: isAr ? "right center" : "left center" }}
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ duration: 1.5, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="dm-timeline__row">
            {stages.map((s, i) => {
              const Icon = STAGE_ICONS[i];
              return (
                <motion.li
                  key={`tl-${i}-${reduced ? "s" : "a"}`}
                  className="dm-timeline__stage"
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-140px" }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.16, ease: EASE }}
                >
                  <span
                    className="dm-timeline__node"
                    style={{ "--dm-node-delay": `${1.0 + i * 0.28}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="dm-timeline__num" aria-hidden="true">{s.num}</span>
                  <h3 className="dm-timeline__title">{tr2(s.title, isAr)}</h3>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* MOBILE / TABLET — vertical connected timeline */}
        <div className="dm-tl">
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="dm-tl__line"
            style={{ transformOrigin: "center top" }}
            initial={reduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="dm-tl__list">
            {stages.map((s, i) => {
              const Icon = STAGE_ICONS[i];
              return (
                <motion.li
                  key={`tlv-${i}-${reduced ? "s" : "a"}`}
                  className="dm-tl__stage"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, delay: 0.15 + i * 0.13, ease: EASE }}
                >
                  <span
                    className="dm-tl__node"
                    style={{ "--dm-node-delay": `${0.7 + i * 0.26}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="dm-tl__body">
                    <span className="dm-tl__num" aria-hidden="true">{s.num}</span>
                    <h3 className="dm-tl__title">{tr2(s.title, isAr)}</h3>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- 6 USE CASES */

/** Four distinct concept motifs — honest, claim-free line-art visuals. */
function CaseMotif({ kind }: { kind: string }) {
  switch (kind) {
    case "gauge":
      return (
        <svg className="dm-ucm" data-motif="gauge" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="dm-ucm__a" d="M18 78 A48 48 0 0 1 114 78" strokeWidth="3" strokeLinecap="round" />
          <path className="dm-ucm__b" d="M32 78 A34 34 0 0 1 66 44" strokeWidth="2" opacity="0.5" strokeLinecap="round" strokeDasharray="3 6" />
          <circle className="dm-ucm__dot" cx="66" cy="78" r="5" strokeWidth="2.4" />
          <line className="dm-ucm__needle" x1="66" y1="78" x2="97" y2="50" strokeWidth="3" strokeLinecap="round" />
          <circle className="dm-ucm__ring" cx="97" cy="50" r="7" strokeWidth="2.2" />
        </svg>
      );
    case "season":
      return (
        <svg className="dm-ucm" data-motif="season" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="dm-ucm__wave" d="M10 78 C 30 76 38 60 52 56 C 68 51 74 30 90 26 C 104 22 116 30 124 22" strokeWidth="3" strokeLinecap="round" />
          <path className="dm-ucm__b" d="M10 86 H124" strokeWidth="1.6" opacity="0.4" strokeDasharray="4 6" />
          <circle className="dm-ucm__ring" cx="90" cy="26" r="8" strokeWidth="2.2" />
          <circle className="dm-ucm__fill" cx="90" cy="26" r="2.6" />
          <rect className="dm-ucm__b" x="18" y="12" width="17" height="15" rx="3" strokeWidth="1.8" />
          <line className="dm-ucm__b" x1="18" y1="17" x2="35" y2="17" strokeWidth="1.4" />
        </svg>
      );
    case "leak":
      return (
        <svg className="dm-ucm" data-motif="leak" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="dm-ucm__a" d="M30 18 H102 L76 52 H56 Z" strokeWidth="2.6" strokeLinejoin="round" />
          <circle className="dm-ucm__fill dm-ucm__fill--d1" cx="44" cy="10" r="3" />
          <circle className="dm-ucm__fill dm-ucm__fill--d2" cx="66" cy="10" r="3" />
          <circle className="dm-ucm__fill dm-ucm__fill--d3" cx="88" cy="10" r="3" />
          <circle className="dm-ucm__fill dm-ucm__drop" cx="66" cy="66" r="3.4" />
          <circle className="dm-ucm__ring" cx="66" cy="82" r="8" strokeWidth="2.2" />
        </svg>
      );
    default: /* launch */
      return (
        <svg className="dm-ucm" data-motif="launch" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="dm-ucm__a" d="M14 82 C 40 80 62 66 84 44 C 96 32 104 22 110 12" strokeWidth="3" strokeLinecap="round" />
          <path className="dm-ucm__rocket" d="M104 26 C 110 20 112 14 112 10 C 108 12 102 14 98 20 C 95 25 96 30 96 30 C 96 30 100 30 104 26 Z" strokeWidth="2.4" strokeLinejoin="round" />
          <path className="dm-ucm__b" d="M96 34 L90 40 M90 30 L84 34" strokeWidth="2" strokeLinecap="round" />
          <circle className="dm-ucm__ring" cx="14" cy="82" r="7" strokeWidth="2.2" />
        </svg>
      );
  }
}

function DmUseCases() {
  const { isAr } = useLang();
  return (
    <section className="dm-uc" aria-labelledby="dm-uc-title">
      <div className="container-site">
        <SectionHead id="dm-uc-title" title={tr2(D.useCases.heading, isAr)} />
        <div className="dm-uc__grid">
          {D.useCases.cases.map((c, i) => (
            <Reveal key={i} delay={0.08 + i * 0.09} className={`dm-uc__cell dm-uc__cell--${c.motif}`}>
              <article className="dm-uc__card">
                <div className="dm-uc__top">
                  <CaseMotif kind={c.motif} />
                  <span className="dm-uc__num" aria-hidden="true">{c.num}</span>
                </div>
                <h3 className="dm-uc__title">{tr2(c.title, isAr)}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- 7 WHY JANUS */

const WHY_ICONS = [Users, TrendingUp, ClipboardCheck, Database];
type Corner = "rt" | "rb" | "lt" | "lb";
const CORNER_ORDER_AR: Corner[] = ["rt", "rb", "lt", "lb"];
const CORNER_ORDER_EN: Corner[] = ["lt", "lb", "rt", "rb"];

/* connector paths on a 1000x640 viewBox — card edge → logo centre */
const WHY_PATHS: Record<Corner, string> = {
  rt: "M 656 168 C 596 172 566 232 516 296",
  rb: "M 656 472 C 596 468 566 408 516 344",
  lt: "M 344 168 C 404 172 434 232 484 296",
  lb: "M 344 472 C 404 468 434 408 484 344",
};

function DmWhy() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const [active, setActive] = useState<Corner | null>(null);
  const order = isAr ? CORNER_ORDER_AR : CORNER_ORDER_EN;

  return (
    <section className="dm-why" aria-labelledby="dm-why-title">
      <div className="container-site">
        <SectionHead id="dm-why-title" center title={tr2(D.why.heading, isAr)} />

        {/* DESKTOP — central network composition */}
        <div className="dm-why__canvas">
          <svg className="dm-why__net" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
            {(Object.keys(WHY_PATHS) as Corner[]).map((c, i) => (
              <motion.path
                key={`p-${c}-${reduced ? "s" : "a"}`}
                d={WHY_PATHS[c]}
                className={`dm-why__path${active === c ? " dm-why__path--on" : ""}`}
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-160px" }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.15, ease: EASE }}
              />
            ))}
            {(Object.keys(WHY_PATHS) as Corner[]).map((c, i) => (
              <circle
                key={`n-${c}`}
                cx={c.startsWith("r") ? 656 : 344}
                cy={c.endsWith("t") ? 168 : 472}
                r="5"
                className={`dm-why__node${active === c ? " dm-why__node--on" : ""}`}
                style={{ animationDelay: `${0.9 + i * 0.18}s` }}
              />
            ))}
          </svg>

          {/* centre — approved transparent logo directly on the background,
              soft glow only (no tile, no disc, no border). The outer span does
              the CSS centering; the inner motion.span animates freely. */}
          <span className="dm-why__core" aria-hidden={false}>
            <motion.span
              key={reduced ? "settled" : "animated"}
              className="dm-why__corein"
              initial={reduced ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-160px" }}
              transition={{ duration: 1.0, ease: EASE }}
            >
              <span className="dm-why__glow" aria-hidden="true" />
              <Image
                src="/brand/logo-mark-transparent.png"
                alt="JANUS"
                width={585}
                height={640}
                sizes="(max-width: 1023px) 0px, 200px"
                className="dm-why__logo"
              />
            </motion.span>
          </span>

          {/* four benefit cards — two per side */}
          {D.why.benefits.map((b, i) => {
            const corner = order[i];
            const Icon = WHY_ICONS[i];
            return (
              <motion.article
                key={`why-${i}-${reduced ? "s" : "a"}`}
                className={`dm-why__card dm-why__card--${corner}${active === corner ? " dm-why__card--on" : ""}`}
                initial={reduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-160px" }}
                transition={{ duration: 0.75, delay: 0.55 + i * 0.14, ease: EASE }}
                onMouseEnter={() => setActive(corner)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="dm-why__icon" aria-hidden="true">
                  <Icon strokeWidth={1.8} />
                </span>
                <h3 className="dm-why__t">{tr2(b.title, isAr)}</h3>
              </motion.article>
            );
          })}
        </div>

        {/* MOBILE — compact network: logo hub + connector fan + 2x2 grid */}
        <div className="dm-whym">
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="dm-whym__core"
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="dm-why__glow" aria-hidden="true" />
            <Image
              src="/brand/logo-mark-transparent.png"
              alt="JANUS"
              width={585}
              height={640}
              sizes="132px"
              className="dm-whym__logo"
            />
          </motion.div>
          <svg className="dm-whym__net" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              key={reduced ? "s-stem" : "a-stem"}
              d="M50 0 V14"
              className="dm-why__path"
              vectorEffect="non-scaling-stroke"
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            />
            <motion.path
              key={reduced ? "s-rail" : "a-rail"}
              d="M25 14 H75"
              className="dm-why__path"
              vectorEffect="non-scaling-stroke"
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            />
            {[25, 75].map((x, i) => (
              <motion.path
                key={`${x}-${reduced ? "s" : "a"}`}
                d={`M${x} 14 V74`}
                className="dm-why__path"
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.7 + i * 0.15, ease: EASE }}
              />
            ))}
            {[25, 75].map((x) => (
              <circle key={`c-${x}`} cx={x} cy={14} r={3.4} className="dm-why__node" />
            ))}
          </svg>
          <div className="dm-whym__grid">
            {D.why.benefits.map((b, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <motion.div
                  key={`whym-${i}-${reduced ? "s" : "a"}`}
                  className="dm-whym__card"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: EASE }}
                >
                  <span className="dm-why__icon" aria-hidden="true">
                    <Icon strokeWidth={1.8} />
                  </span>
                  <h3 className="dm-whym__t">{tr2(b.title, isAr)}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- 8 WHAT YOUR BRAND GAINS */

function CheckMark({ delay }: { delay: number }) {
  const reduced = useReducedMotionFixed();
  return (
    <svg className="dm-gains__check" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <motion.circle
        key={reduced ? "c-settled" : "c-animated"}
        cx="20"
        cy="20"
        r="17"
        className="dm-gains__ring"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      />
      <motion.path
        key={reduced ? "t-settled" : "t-animated"}
        d="M12.5 20.5 L17.5 25.5 L28 14.5"
        className="dm-gains__tick"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: delay + 0.35, ease: EASE }}
      />
    </svg>
  );
}

function DmGains() {
  const { isAr } = useLang();
  return (
    <section className="dm-gains" aria-labelledby="dm-gains-title">
      <div className="container-site">
        <SectionHead id="dm-gains-title" title={tr2(D.gains.heading, isAr)} />
        <div className="dm-gains__layout">
          <Reveal className="dm-gains__art" delay={0.12}>
            <Image
              src="/marketing/digital-marketing/sections/growth.png"
              alt={tr2(D.gains.imgAlt, isAr)}
              width={1000}
              height={926}
              sizes="(max-width: 1023px) 76vw, 440px"
              className="dm-gains__img"
            />
          </Reveal>
          <ul className="dm-gains__list">
            {D.gains.items.map((g, i) => (
              <Reveal as="li" key={i} delay={0.1 + i * 0.1} className="dm-gains__item">
                <CheckMark delay={0.15 + i * 0.12} />
                <p className="dm-gains__text">{tr2(g.text, isAr)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- 9 FAQ */

function DmFaq() {
  const { isAr, lang } = useLang();
  const answers = FAQ_ANSWERS_READY ? DM_FAQ_STAGING_ANSWERS[lang] : null;

  return (
    <section className="dm-faq" aria-labelledby="dm-faq-title">
      <div className="container-site dm-faq__wrap">
        <SectionHead id="dm-faq-title" center title={tr2(D.faq.heading, isAr)} />

        {answers ? (
          /* STAGING ONLY — functional accordion for reviewing the interaction.
             A production build never renders this branch (see FAQ gate). */
          <Reveal className="dm-faq__accwrap">
            <Accordion type="single" collapsible className="dm-faq__acc">
              {D.faq.questions.map((q, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="dm-faq__aitem">
                  <AccordionTrigger className="dm-faq__atrigger">
                    <span className="dm-faq__anum" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="dm-faq__aq">{tr2(q.q, isAr)}</span>
                  </AccordionTrigger>
                  <AccordionContent className="dm-faq__acontent">
                    <p className="dm-faq__aans">{answers[i]}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        ) : (
          /* PRODUCTION — the five approved questions, answers blocked
             pending owner approval (no placeholders, no invented text). */
          <Reveal className="dm-faq__listwrap">
            <ol className="dm-faq__list">
              {D.faq.questions.map((q, i) => (
                <Reveal as="li" key={i} delay={0.05 + i * 0.06} className="dm-faq__item">
                  <span className="dm-faq__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="dm-faq__q">{tr2(q.q, isAr)}</h3>
                  <span className="dm-faq__mark" aria-hidden="true">
                    <ClipboardCheck strokeWidth={1.8} />
                  </span>
                </Reveal>
              ))}
            </ol>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 10 FINAL CTA */

function DmCta() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="dm-cta" aria-labelledby="dm-cta-title">
      <div className="container-site">
        <Reveal className="dm-cta__card">
          <span className="dm-cta__glow dm-cta__glow--1" aria-hidden="true" />
          <span className="dm-cta__glow dm-cta__glow--2" aria-hidden="true" />

          {/* artwork first in DOM → mobile stacks it above the text
              (per the approved mobile composition); desktop re-orders it
              to the opposite side of the text via grid order */}
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="dm-cta__art"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <span className="dm-cta__artglow" aria-hidden="true" />
            <Image
              src="/marketing/digital-marketing/cta/cta-head.png"
              alt={tr2(D.cta.imgAlt, isAr)}
              width={618}
              height={1448}
              sizes="(max-width: 1023px) 240px, 340px"
              className="dm-cta__img"
            />
          </motion.div>

          <div className="dm-cta__text">
            <h2 id="dm-cta-title" className="dm-cta__title">
              {tr2(D.cta.heading, isAr)}
            </h2>
            <p className="dm-cta__desc">{tr2(D.cta.desc, isAr)}</p>
            <div className="dm-cta__actions">
              <Link href="/contact" className="btn-janus dm-cta__btn">
                <span className="sweep" aria-hidden="true" />
                <Rocket strokeWidth={1.9} aria-hidden="true" />
                <span>{tr2(D.cta.primary, isAr)}</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- EXPORT */

export function DmPage() {
  return (
    <>
      <DmHero />
      <DmOffer />
      <DmShowcase />
      <DmPlatforms />
      <DmProcess />
      <DmUseCases />
      <DmWhy />
      <DmGains />
      <DmFaq />
      <DmCta />
    </>
  );
}
