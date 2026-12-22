"use client";

/**
 * /marketing/media-production — approved full-page redesign (2026-11-26).
 * Eleven sections: Hero · What Is Media Production · Our Production Services
 * · Samples of Our Work · Production Capabilities · Workflow Stages · When
 * Do You Need It · Why JANUS · What Does Your Brand Gain · FAQ · Final CTA.
 *
 * Creative direction — Cinematic Production Studio: every section has its
 * own composition (projector-lit editorial spread · sprocket-edge service
 * showcase · viewfinder collage showcase · monitor-bezel capability system
 * · editing-ruler timeline · staggered scenario stages · chamfered benefit
 * cards · film-reel checklist) — never a generic card grid.
 *
 * Styling: namespaced `.mp*` classes in mp-page.css (base = LIGHT ivory
 * design, .dark = navy cinematic overrides — independently designed).
 *
 * FAQ GATE: the five questions are approved; the answers are BLOCKED
 * pending owner approval (brief §15). The accordion stays interactive and
 * its body renders a visibly-marked "pending approval" state.
 *
 * WORKS FILTERS: the five chips ship as VISUAL-ONLY design chips (brief
 * §09) — no real gallery data exists, so they are not interactive buttons
 * and never pretend to filter anything.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang, type L } from "@/lib/i18n";
import { Reveal } from "@/components/shared/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MP_PAGE as D } from "@/data/marketing/mp-page-data";
import {
  Sparkles,
  BadgeCheck,
  Film,
  TrendingUp,
  SlidersHorizontal,
  Layers,
  Aperture,
  Camera,
  Users,
  Lightbulb,
  FileText,
  Video,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Play,
  type LucideIcon,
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

/** Data-driven icon registry (keys live in mp-page-data.ts). */
const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  badge: BadgeCheck,
  film: Film,
  trend: TrendingUp,
  sliders: SlidersHorizontal,
  layers: Layers,
  aperture: Aperture,
  camera: Camera,
  users: Users,
  bulb: Lightbulb,
  file: FileText,
  video: Video,
  calendar: CalendarDays,
  badgecheck: BadgeCheck,
};

/** Section heading block (clear heading + optional sub, optional center). */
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
    <Reveal className={`mp-head${center ? " mp-head--center" : ""}`}>
      <h2 id={id} className="mp-head__title">
        {title}
      </h2>
      {sub ? <p className="mp-head__sub">{sub}</p> : null}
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
          <span className="mp-hero__hl">{hl}</span>
          {line.slice(idx + hl.length)}
        </>
      );
    }
    return line;
  };

  return (
    <h1 id="mp-hero-title" className="mp-hero__title">
      {lines.map((line, i) => (
        <span key={i} className="mp-hero__line">
          <motion.span
            className="mp-hero__linein"
            initial={reduced ? false : { y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, delay: 0.18 + i * 0.14, ease: EASE }}
          >
            {renderLine(line)}
          </motion.span>
          {/* real space so the headline reads verbatim in DOM text/screen
              readers across the visual line break */}
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );
}

function MpHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const scrollToWorks = useCallback(() => {
    const el = document.getElementById("mp-works");
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  return (
    <section className="mp-hero" ref={heroRef} aria-labelledby="mp-hero-title">
      {/* Full-bleed background — theme-split art direction.
          LIGHT: dedicated daylight renders (webp + jpg fallback).
          DARK: the approved dark pair. Both eager (LCP).
          Desktop ≥768: cinema equipment left / calm area right.
          Mobile: objects top ~50% / calm lower area. Wrong-theme flash
          impossible: both <picture> nodes are in the DOM and CSS picks by
          .dark (theme class applied pre-paint). */}
      <picture className="mp-hero__bg dark:hidden" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/media-production/hero/mp-hero-desktop-light.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/media-production/hero/mp-hero-desktop-light.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/media-production/hero/mp-hero-mobile-light.webp" type="image/webp" />
        <img
          src="/marketing/media-production/hero/mp-hero-mobile-light.jpg"
          alt=""
          width={941}
          height={1672}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <picture className="mp-hero__bg hidden dark:block" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/media-production/hero/mp-hero-desktop-dark.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/media-production/hero/mp-hero-desktop-dark.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/media-production/hero/mp-hero-mobile-dark.webp" type="image/webp" />
        <img
          src="/marketing/media-production/hero/mp-hero-mobile-dark.jpg"
          alt=""
          width={941}
          height={1672}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {/* readability scrims — light: pale wash over the calm (text) side;
          dark: navy gradient from the text side. Never a solid veil. */}
      <span className="mp-hero__scrim dark:hidden" aria-hidden="true" />
      <span className="mp-hero__scrim hidden dark:block" aria-hidden="true" />

      <div className="container-site mp-hero__inner">
        <motion.div
          className="mp-hero__content"
          style={reduced ? undefined : { y: yText }}
        >
          <motion.nav
            className="mp-crumb"
            aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Link href="/marketing">{tr2(D.hero.crumbHub, isAr)}</Link>
            <ChevronRight className="mp-crumb__sep rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span className="mp-crumb__cur">{tr2(D.hero.crumbHere, isAr)}</span>
          </motion.nav>

          <HeroTitle />

          <motion.p
            className="mp-hero__desc"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            {tr2(D.hero.desc, isAr)}
          </motion.p>

          <motion.div
            className="mp-hero__cta"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: EASE }}
          >
            <Link href="/contact" className="btn-janus mp-hero__btn">
              <span className="sweep" aria-hidden="true" />
              <span>{tr2(D.hero.ctaPrimary, isAr)}</span>
              <Arrow className="rtl:rotate-180" strokeWidth={1.9} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={scrollToWorks}
              className="btn-janus-ghost mp-hero__btn mp-hero__btn--ghost"
            >
              <Play strokeWidth={1.9} aria-hidden="true" />
              <span>{tr2(D.hero.ctaSecondary, isAr)}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------ 2 WHAT IS MEDIA PRODUCTION */

function MpConcept() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="mp-concept" aria-labelledby="mp-concept-title">
      <div className="container-site">
        <div className="mp-concept__layout">
          {/* artwork anchor — transparent glass player on a projector-lit
              stage (light cone + elliptical pad). Major visual, not a
              thumbnail */}
          <Reveal className="mp-concept__art" delay={0.08}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="mp-concept__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 22 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <span className="mp-concept__beam" aria-hidden="true" />
              <span className="mp-concept__glow" aria-hidden="true" />
              <Image
                src="/marketing/media-production/sections/whatis-player.png"
                alt={tr2(D.concept.imgAlt, isAr)}
                width={1493}
                height={975}
                sizes="(max-width: 1023px) 82vw, 560px"
                className="mp-concept__img"
              />
            </motion.div>
          </Reveal>

          {/* definition + supporting benefits — editorial, no glass shell */}
          <div className="mp-concept__text">
            <Reveal>
              <h2 id="mp-concept-title" className="mp-concept__title">
                {tr2(D.concept.heading, isAr)}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mp-concept__para">{tr2(D.concept.para, isAr)}</p>
            </Reveal>
            <ul className="mp-concept__pills">
              {D.concept.benefits.map((b, i) => {
                const Icon = ICONS[b.icon] ?? Sparkles;
                return (
                  <Reveal as="li" key={i} delay={0.14 + i * 0.09} className="mp-concept__pill">
                    <span className="mp-concept__pillicon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="mp-concept__pillt">{tr2(b.title, isAr)}</span>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- 3 OUR PRODUCTION SERVICES */

function MpServices() {
  const { isAr } = useLang();
  return (
    <section className="mp-services" aria-labelledby="mp-services-title">
      <div className="container-site">
        <SectionHead
          id="mp-services-title"
          center
          title={tr2(D.services.heading, isAr)}
          sub={tr2(D.services.sub, isAr)}
        />
        {/* sprocket-edge showcase — staggered rows (odd cells pushed down),
            film perforation rail, spotlight sweep on hover. Not six
            identical cards. */}
        <ul className="mp-svc">
          {D.services.items.map((s, i) => (
            <Reveal as="li" key={i} delay={0.07 + i * 0.07} className="mp-svc__cell">
              <article className="mp-svc__card">
                <span className="mp-svc__sprocket" aria-hidden="true" />
                <span className="mp-svc__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mp-svc__stage">
                  <span className="mp-svc__spot" aria-hidden="true" />
                  <Image
                    src={s.img}
                    alt={tr2(s.imgAlt, isAr)}
                    width={s.w}
                    height={s.h}
                    sizes="(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 250px"
                    className="mp-svc__img"
                  />
                </div>
                <h3 className="mp-svc__title">{tr2(s.title, isAr)}</h3>
                <span className="mp-svc__line" aria-hidden="true" />
                <p className="mp-svc__desc">{tr2(s.desc, isAr)}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------- 4 SAMPLES OF OUR WORK */

function MpWorks() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section id="mp-works" className="mp-works" aria-labelledby="mp-works-title">
      <div className="container-site">
        <SectionHead
          id="mp-works-title"
          center
          title={tr2(D.works.heading, isAr)}
          sub={tr2(D.works.sub, isAr)}
        />

        {/* visual-only concept chips — the brief ships no real gallery
            data, so these are design labels, never fake filter buttons */}
        <Reveal className="mp-works__filters" delay={0.1}>
          <ul className="mp-works__filterrow">
            {D.works.filters.map((f, i) => (
              <li key={i} className={`mp-works__filter${i === 0 ? " mp-works__filter--on" : ""}`}>
                <span>{tr2(f, isAr)}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* collage showcase — viewfinder corner brackets + light cone,
            full artwork visible (object-contain, never cropped) */}
        <Reveal className="mp-works__stage" delay={0.14}>
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="mp-works__frame"
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.15, ease: EASE }}
          >
            <span className="mp-works__cone" aria-hidden="true" />
            <span className="mp-works__corner mp-works__corner--tl" aria-hidden="true" />
            <span className="mp-works__corner mp-works__corner--tr" aria-hidden="true" />
            <span className="mp-works__corner mp-works__corner--bl" aria-hidden="true" />
            <span className="mp-works__corner mp-works__corner--br" aria-hidden="true" />
            <Image
              src="/marketing/media-production/sections/works-collage.png"
              alt={tr2(D.works.imgAlt, isAr)}
              width={1536}
              height={883}
              sizes="(max-width: 1023px) 92vw, 1040px"
              className="mp-works__img"
              priority={false}
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------ 5 PRODUCTION CAPABILITIES */

function MpCap() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="mp-cap" aria-labelledby="mp-cap-title">
      <div className="container-site">
        <SectionHead
          id="mp-cap-title"
          center
          title={tr2(D.cap.heading, isAr)}
          sub={tr2(D.cap.sub, isAr)}
        />
        <div className="mp-cap__layout">
          {/* studio artwork inside a monitor-bezel glass panel (toolbar
              dots + base bar) — anchored visual */}
          <Reveal className="mp-cap__art" delay={0.1}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="mp-cap__panel"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.05, ease: EASE }}
            >
              <span className="mp-cap__toolbar" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span className="mp-cap__glow" aria-hidden="true" />
              <Image
                src="/marketing/media-production/sections/capabilities-suite.png"
                alt={tr2(D.cap.imgAlt, isAr)}
                width={1535}
                height={1024}
                sizes="(max-width: 1023px) 84vw, 540px"
                className="mp-cap__img"
              />
              <span className="mp-cap__base" aria-hidden="true" />
            </motion.div>
          </Reveal>

          {/* capability system — editing-clip chips, 3 x 2 */}
          <ul className="mp-cap__chips">
            {D.cap.chips.map((c, i) => {
              const Icon = ICONS[c.icon] ?? Layers;
              return (
                <Reveal as="li" key={i} delay={0.08 + i * 0.07} className="mp-cap__chipcell">
                  <div className="mp-cap__chip">
                    <span className="mp-cap__chiptop" aria-hidden="true" />
                    <span className="mp-cap__chipicon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="mp-cap__chipt">{tr2(c.title, isAr)}</span>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------- 6 WORKFLOW STAGES */

function MpHow() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const stages = D.how.stages;

  return (
    <section className="mp-how" aria-labelledby="mp-how-title">
      <div className="container-site">
        <SectionHead
          id="mp-how-title"
          center
          title={tr2(D.how.heading, isAr)}
          sub={tr2(D.how.sub, isAr)}
        />

        {/* DESKTOP — editing-ruler timeline: ticked base rail + drawn
            illumination + chapter nodes */}
        <div className="mp-timeline">
          <span className="mp-timeline__ruler" aria-hidden="true" />
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="mp-timeline__line"
            style={{ transformOrigin: isAr ? "right center" : "left center" }}
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ duration: 1.5, ease: EASE }}
            aria-hidden="true"
          />
          <motion.span
            key={reduced ? "playhead-s" : "playhead-a"}
            className="mp-timeline__playhead"
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ duration: 0.5, delay: 1.15, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="mp-timeline__row">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Lightbulb;
              return (
                <motion.li
                  key={`tl-${i}-${reduced ? "s" : "a"}`}
                  className="mp-timeline__stage"
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-140px" }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.16, ease: EASE }}
                >
                  <span
                    className="mp-timeline__node"
                    style={{ "--mp-node-delay": `${1.0 + i * 0.28}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="mp-timeline__num" aria-hidden="true">{s.num}</span>
                  <h3 className="mp-timeline__title">{tr2(s.title, isAr)}</h3>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* MOBILE / TABLET — vertical connected spine */}
        <div className="mp-tl">
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="mp-tl__line"
            style={{ transformOrigin: "center top" }}
            initial={reduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="mp-tl__list">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Lightbulb;
              return (
                <motion.li
                  key={`tlv-${i}-${reduced ? "s" : "a"}`}
                  className="mp-tl__stage"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, delay: 0.15 + i * 0.13, ease: EASE }}
                >
                  <span
                    className="mp-tl__node"
                    style={{ "--mp-node-delay": `${0.7 + i * 0.26}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="mp-tl__body">
                    <span className="mp-tl__num" aria-hidden="true">{s.num}</span>
                    <h3 className="mp-tl__title">{tr2(s.title, isAr)}</h3>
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

/* ------------------------------------ 7 WHEN DO YOU NEED IT */

function MpWhen() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="mp-when" aria-labelledby="mp-when-title">
      <div className="container-site">
        <SectionHead id="mp-when-title" title={tr2(D.when.heading, isAr)} />
        {/* staggered scenario stages — alternating offsets, elliptical
            under-glow platforms. 3D art is the primary visual. */}
        <div className="mp-when__grid">
          {D.when.cases.map((c, i) => (
            <Reveal key={i} delay={0.08 + i * 0.09} className={`mp-when__cell mp-when__cell--${i % 2}`}>
              <article className="mp-when__card">
                <div className="mp-when__top">
                  <span className="mp-when__pad" aria-hidden="true" />
                  <motion.span
                    key={`w-${i}-${reduced ? "s" : "a"}`}
                    className="mp-when__artin"
                    initial={reduced ? false : { y: 14 }}
                    whileInView={{ y: [14, -6, 8, 0] }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 2.4, delay: 0.2 + i * 0.12, ease: "easeOut" }}
                  >
                    <Image
                      src={c.img}
                      alt={tr2(c.imgAlt, isAr)}
                      width={c.w}
                      height={c.h}
                      sizes="(max-width: 767px) 52vw, (max-width: 1023px) 40vw, 280px"
                      className="mp-when__img"
                    />
                  </motion.span>
                  <span className="mp-when__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mp-when__title">{tr2(c.title, isAr)}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- 8 WHY JANUS HERE */

function MpWhy() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="mp-why" aria-labelledby="mp-why-title">
      <div className="container-site">
        <SectionHead id="mp-why-title" center title={tr2(D.why.heading, isAr)} />
        {/* four INDEPENDENT benefit cards (brief §13 — explicitly NOT the
            ring-orb logo network). Chamfered "aperture blade" corners,
            circular light-pads behind each 3D icon. */}
        <div className="mp-why__grid">
          {D.why.benefits.map((b, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1} className="mp-why__cell">
              <article className="mp-why__card">
                <span className="mp-why__chamfer" aria-hidden="true" />
                <span className="mp-why__kick" aria-hidden="true" />
                <div className="mp-why__art">
                  <span className="mp-why__pad" aria-hidden="true" />
                  <motion.span
                    key={`why-${i}-${reduced ? "s" : "a"}`}
                    className="mp-why__artin"
                    initial={reduced ? false : { opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE }}
                  >
                    <Image
                      src={b.img}
                      alt={tr2(b.imgAlt, isAr)}
                      width={b.w}
                      height={b.h}
                      sizes="(max-width: 767px) 40vw, (max-width: 1023px) 32vw, 220px"
                      className="mp-why__img"
                    />
                  </motion.span>
                </div>
                <h3 className="mp-why__t">{tr2(b.title, isAr)}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- 9 WHAT DOES YOUR BRAND GAIN */

function GainCheck({ delay }: { delay: number }) {
  const reduced = useReducedMotionFixed();
  return (
    <svg className="mp-gains__check" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <motion.circle
        key={reduced ? "gc-settled" : "gc-animated"}
        cx="20"
        cy="20"
        r="17"
        className="mp-gains__ring"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      />
      <motion.path
        key={reduced ? "gt-settled" : "gt-animated"}
        d="M12.5 20.5 L17.5 25.5 L28 14.5"
        className="mp-gains__tick"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: delay + 0.35, ease: EASE }}
      />
    </svg>
  );
}

function MpGains() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="mp-gains" aria-labelledby="mp-gains-title">
      <div className="container-site">
        <SectionHead id="mp-gains-title" title={tr2(D.gains.heading, isAr)} />
        <div className="mp-gains__layout">
          {/* film reel artwork — light-sweep + gentle float (reduced-motion
              settles instantly), never flattened */}
          <Reveal className="mp-gains__art" delay={0.12}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="mp-gains__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.94, y: 22 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <span className="mp-gains__sweep" aria-hidden="true" />
              <span className="mp-gains__glow" aria-hidden="true" />
              <Image
                src="/marketing/media-production/sections/gain-reel.png"
                alt={tr2(D.gains.imgAlt, isAr)}
                width={1183}
                height={1084}
                sizes="(max-width: 1023px) 74vw, 460px"
                className="mp-gains__img"
              />
            </motion.div>
          </Reveal>
          {/* checklist — film-frame counters + drawn checks */}
          <ul className="mp-gains__list">
            {D.gains.items.map((g, i) => (
              <Reveal as="li" key={i} delay={0.1 + i * 0.1} className="mp-gains__item">
                <span className="mp-gains__node" aria-hidden="true">
                  <GainCheck delay={0.15 + i * 0.12} />
                </span>
                <div className="mp-gains__body">
                  <span className="mp-gains__num" aria-hidden="true">{g.num}</span>
                  <p className="mp-gains__text">{tr2(g.text, isAr)}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ 10 FAQ */

function MpFaq() {
  const { isAr } = useLang();
  return (
    <section className="mp-faq" aria-labelledby="mp-faq-title">
      <div className="container-site mp-faq__wrap">
        <SectionHead id="mp-faq-title" center title={tr2(D.faq.heading, isAr)} />

        {/* Accordion stays interactive; every answer body renders the
            visibly-marked pending state (brief §15 — answers BLOCKED
            pending owner approval; never invented, never published). */}
        <Reveal className="mp-faq__accwrap">
          <Accordion type="single" collapsible className="mp-faq__acc">
            {D.faq.questions.map((q, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="mp-faq__aitem">
                <AccordionTrigger className="mp-faq__atrigger">
                  <span className="mp-faq__anum" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mp-faq__aq">{tr2(q.q, isAr)}</span>
                </AccordionTrigger>
                <AccordionContent className="mp-faq__acontent">
                  <p className="mp-faq__pending">
                    <span className="mp-faq__pendingchip">
                      {tr2(D.faq.pendingLabel, isAr)}
                    </span>
                    <span className="mp-faq__pendingnote">
                      {tr2(D.faq.pendingNote, isAr)}
                    </span>
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------- 11 FINAL CTA */

function MpCta() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  return (
    <section className="mp-cta" aria-labelledby="mp-cta-title">
      <div className="container-site">
        <div className="mp-cta__band">
          <span className="mp-cta__beam mp-cta__beam--1" aria-hidden="true" />
          <span className="mp-cta__beam mp-cta__beam--2" aria-hidden="true" />
          <span className="mp-cta__glow" aria-hidden="true" />

          {/* artwork first in DOM → mobile stacks it above the text
              (approved mobile composition); desktop places it beside the
              text (inline-start side) via grid */}
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="mp-cta__art"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <span className="mp-cta__artglow" aria-hidden="true" />
            <Image
              src="/marketing/media-production/cta/cta-head.png"
              alt={tr2(D.cta.imgAlt, isAr)}
              width={618}
              height={1448}
              sizes="(max-width: 1023px) 240px, 340px"
              className="mp-cta__img"
            />
          </motion.div>

          <div className="mp-cta__text">
            <h2 id="mp-cta-title" className="mp-cta__title">
              {tr2(D.cta.heading, isAr)}
            </h2>
            <p className="mp-cta__desc">{tr2(D.cta.desc, isAr)}</p>
            <div className="mp-cta__actions">
              <Link href="/contact" className="btn-janus mp-cta__btn">
                <span className="sweep" aria-hidden="true" />
                <Video strokeWidth={1.9} aria-hidden="true" />
                <span>{tr2(D.cta.primary, isAr)}</span>
                <Arrow className="rtl:rotate-180" strokeWidth={1.9} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- EXPORT */

export function MpPage() {
  return (
    <>
      <MpHero />
      <MpConcept />
      <MpServices />
      <MpWorks />
      <MpCap />
      <MpHow />
      <MpWhen />
      <MpWhy />
      <MpGains />
      <MpFaq />
      <MpCta />
    </>
  );
}
