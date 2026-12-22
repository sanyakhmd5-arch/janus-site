"use client";

/**
 * /marketing/marketing-strategy — approved full-page redesign (2026-11-26).
 * Ten sections: Hero · What Is Marketing Strategy · What Does the Service
 * Include · What We Excel At · How Does the Service Work · When Do You Need
 * It · Why Choose JANUS · What Your Brand Gains · FAQ · Final CTA.
 *
 * Creative direction — Premium Strategic Intelligence: every section has its
 * own composition (editorial concept spread · staggered pillar matrix ·
 * anchored capability system · destination timeline · scenario motifs ·
 * ring-orb brand network · growth checklist) — never a generic card grid.
 *
 * Styling: namespaced `.ms*` classes in ms-page.css (base = LIGHT ivory
 * design, .dark = navy cinematic overrides — independently designed).
 *
 * FAQ GATE: the five questions are approved; the answers are BLOCKED pending
 * owner approval (brief §10). The accordion stays interactive and its body
 * renders a visibly-marked "pending approval" state — never invented text.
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
import { MS_PAGE as D } from "@/data/marketing/ms-page-data";
import {
  Target,
  BarChart3,
  Layers,
  Rocket,
  Compass,
  Crosshair,
  Users,
  Flag,
  Route,
  ClipboardCheck,
  Search,
  PenTool,
  Database,
  TrendingUp,
  Lightbulb,
  FileText,
  LineChart,
  Split,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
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

/** Data-driven icon registry (keys live in ms-page-data.ts). */
const ICONS: Record<string, LucideIcon> = {
  target: Target,
  chart: BarChart3,
  layers: Layers,
  rocket: Rocket,
  compass: Compass,
  crosshair: Crosshair,
  users: Users,
  flag: Flag,
  route: Route,
  clipboard: ClipboardCheck,
  search: Search,
  pen: PenTool,
  database: Database,
  trend: TrendingUp,
  bulb: Lightbulb,
  file: FileText,
  gauge: LineChart,
  split: Split,
  briefcase: Briefcase,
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
    <Reveal className={`ms-head${center ? " ms-head--center" : ""}`}>
      <h2 id={id} className="ms-head__title">
        {title}
      </h2>
      {sub ? <p className="ms-head__sub">{sub}</p> : null}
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
          <span className="ms-hero__hl">{hl}</span>
          {line.slice(idx + hl.length)}
        </>
      );
    }
    return line;
  };

  return (
    <h1 id="ms-hero-title" className="ms-hero__title">
      {lines.map((line, i) => (
        <span key={i} className="ms-hero__line">
          <motion.span
            className="ms-hero__linein"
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

function MsHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const scrollToHow = useCallback(() => {
    const el = document.getElementById("ms-how");
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  return (
    <section className="ms-hero" ref={heroRef} aria-labelledby="ms-hero-title">
      {/* Full-bleed background — theme-split art direction.
          LIGHT: dedicated daylight renders (webp + jpg fallback).
          DARK: the approved dark pair. Both eager (LCP).
          Desktop ≥768: artwork cluster left / calm area right.
          Mobile: artwork top ~55% / calm lower area. Wrong-theme flash
          impossible: both <picture> nodes are in the DOM and CSS picks by
          .dark (theme class applied pre-paint). */}
      <picture className="ms-hero__bg dark:hidden" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-desktop-light.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-desktop-light.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-mobile-light.webp" type="image/webp" />
        <img
          src="/marketing/marketing-strategy/hero/hero-bg-mobile-light.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <picture className="ms-hero__bg hidden dark:block" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-desktop.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-desktop.jpg" />
        <source media="(max-width: 767px)" srcSet="/marketing/marketing-strategy/hero/hero-bg-mobile.webp" type="image/webp" />
        <img
          src="/marketing/marketing-strategy/hero/hero-bg-mobile.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {/* readability scrims — light: pale wash over the calm (text) side;
          dark: navy gradient from the text side. Never a solid veil. */}
      <span className="ms-hero__scrim dark:hidden" aria-hidden="true" />
      <span className="ms-hero__scrim hidden dark:block" aria-hidden="true" />

      <div className="container-site ms-hero__inner">
        <motion.div
          className="ms-hero__content"
          style={reduced ? undefined : { y: yText }}
        >
          <motion.nav
            className="ms-crumb"
            aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Link href="/marketing">{tr2(D.hero.crumbHub, isAr)}</Link>
            <ChevronRight className="ms-crumb__sep rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span className="ms-crumb__cur">{tr2(D.hero.crumbHere, isAr)}</span>
          </motion.nav>

          <HeroTitle />

          <motion.p
            className="ms-hero__desc"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            {tr2(D.hero.desc, isAr)}
          </motion.p>

          <motion.div
            className="ms-hero__cta"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: EASE }}
          >
            <Link href="/contact" className="btn-janus ms-hero__btn">
              <span className="sweep" aria-hidden="true" />
              <span>{tr2(D.hero.ctaPrimary, isAr)}</span>
              <Arrow className="rtl:rotate-180" strokeWidth={1.9} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={scrollToHow}
              className="btn-janus-ghost ms-hero__btn ms-hero__btn--ghost"
            >
              <Compass strokeWidth={1.9} aria-hidden="true" />
              <span>{tr2(D.hero.ctaSecondary, isAr)}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------ 2 WHAT IS MARKETING STRATEGY */

function MsConcept() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="ms-concept" aria-labelledby="ms-concept-title">
      <div className="container-site">
        <div className="ms-concept__layout">
          {/* artwork anchor — transparent mountain journey, major visual */}
          <Reveal className="ms-concept__art" delay={0.08}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="ms-concept__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 22 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <span className="ms-concept__glow" aria-hidden="true" />
              <Image
                src="/marketing/marketing-strategy/sections/mountain-journey.png"
                alt={tr2(D.concept.imgAlt, isAr)}
                width={1254}
                height={1254}
                sizes="(max-width: 1023px) 78vw, 500px"
                className="ms-concept__img"
              />
            </motion.div>
          </Reveal>

          {/* definition + supporting benefits — editorial, no glass shell */}
          <div className="ms-concept__text">
            <Reveal>
              <h2 id="ms-concept-title" className="ms-concept__title">
                {tr2(D.concept.heading, isAr)}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="ms-concept__para">{tr2(D.concept.para, isAr)}</p>
            </Reveal>
            <ul className="ms-concept__pills">
              {D.concept.benefits.map((b, i) => {
                const Icon = ICONS[b.icon] ?? Target;
                return (
                  <Reveal as="li" key={i} delay={0.14 + i * 0.09} className="ms-concept__pill">
                    <span className="ms-concept__pillicon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="ms-concept__pillt">{tr2(b.title, isAr)}</span>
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

/* --------------------------------- 3 WHAT DOES THE SERVICE INCLUDE */

function MsInclude() {
  const { isAr } = useLang();
  return (
    <section className="ms-include" aria-labelledby="ms-include-title">
      <div className="container-site">
        <SectionHead
          id="ms-include-title"
          center
          title={tr2(D.include.heading, isAr)}
          sub={tr2(D.include.sub, isAr)}
        />
        {/* staggered editorial matrix — second row offset, corner anchors,
            illuminated icon chips. Not six identical cards. */}
        <ul className="ms-inc">
          {D.include.services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Compass;
            return (
              <Reveal as="li" key={i} delay={0.07 + i * 0.07} className="ms-inc__cell">
                <article className="ms-inc__card">
                  <span className="ms-inc__anchor ms-inc__anchor--a" aria-hidden="true" />
                  <span className="ms-inc__anchor ms-inc__anchor--b" aria-hidden="true" />
                  <span className="ms-inc__icon" aria-hidden="true">
                    <Icon strokeWidth={1.8} />
                  </span>
                  <h3 className="ms-inc__title">{tr2(s.title, isAr)}</h3>
                  <p className="ms-inc__desc">{tr2(s.desc, isAr)}</p>
                  <span className="ms-inc__line" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------- 4 WHAT WE EXCEL AT */

function MsExcel() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="ms-excel" aria-labelledby="ms-excel-title">
      <div className="container-site">
        <SectionHead
          id="ms-excel-title"
          title={tr2(D.excel.heading, isAr)}
          sub={tr2(D.excel.sub, isAr)}
        />
        <div className="ms-excel__layout">
          {/* anchor artwork — transparent target + bars */}
          <Reveal className="ms-excel__art" delay={0.1}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="ms-excel__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.05, ease: EASE }}
            >
              <span className="ms-excel__glow" aria-hidden="true" />
              <Image
                src="/marketing/marketing-strategy/sections/target-bars.png"
                alt={tr2(D.excel.imgAlt, isAr)}
                width={1254}
                height={1254}
                sizes="(max-width: 1023px) 72vw, 420px"
                className="ms-excel__img"
              />
            </motion.div>
          </Reveal>

          {/* capability system — compact interactive chips, 5 x 2 */}
          <ul className="ms-skills">
            {D.excel.skills.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Target;
              return (
                <Reveal as="li" key={i} delay={0.06 + i * 0.05} className="ms-skills__cell">
                  <motion.button
                    type="button"
                    key={`skill-${i}-${reduced ? "s" : "a"}`}
                    className={`ms-skills__chip${active === i ? " ms-skills__chip--on" : ""}`}
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: 0.1 + i * 0.05, ease: EASE }}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    aria-pressed={active === i}
                  >
                    <span className="ms-skills__icon" aria-hidden="true">
                      <Icon strokeWidth={1.9} />
                    </span>
                    <span className="ms-skills__t">{tr2(s.title, isAr)}</span>
                  </motion.button>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- 5 HOW DOES THE SERVICE WORK */

function MsHow() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const stages = D.how.stages;

  return (
    <section id="ms-how" className="ms-how" aria-labelledby="ms-how-title">
      <div className="container-site">
        <SectionHead
          id="ms-how-title"
          center
          title={tr2(D.how.heading, isAr)}
          sub={tr2(D.how.sub, isAr)}
        />

        {/* DESKTOP — horizontal connected timeline with a destination */}
        <div className="ms-timeline">
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="ms-timeline__line"
            style={{ transformOrigin: isAr ? "right center" : "left center" }}
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ duration: 1.5, ease: EASE }}
            aria-hidden="true"
          />
          {/* destination marker — the journey's clear end point */}
          <motion.span
            key={reduced ? "dest-s" : "dest-a"}
            className="ms-timeline__dest"
            initial={reduced ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ duration: 0.7, delay: 1.35, ease: EASE }}
            aria-hidden="true"
          >
            <span className="ms-timeline__destring" />
            <span className="ms-timeline__destdot" />
          </motion.span>
          <ol className="ms-timeline__row">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Compass;
              return (
                <motion.li
                  key={`tl-${i}-${reduced ? "s" : "a"}`}
                  className="ms-timeline__stage"
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-140px" }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.16, ease: EASE }}
                >
                  <span
                    className="ms-timeline__node"
                    style={{ "--ms-node-delay": `${1.0 + i * 0.28}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="ms-timeline__num" aria-hidden="true">{s.num}</span>
                  <h3 className="ms-timeline__title">{tr2(s.title, isAr)}</h3>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* MOBILE / TABLET — vertical connected spine */}
        <div className="ms-tl">
          <motion.span
            key={reduced ? "settled" : "animated"}
            className="ms-tl__line"
            style={{ transformOrigin: "center top" }}
            initial={reduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="ms-tl__list">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Compass;
              return (
                <motion.li
                  key={`tlv-${i}-${reduced ? "s" : "a"}`}
                  className="ms-tl__stage"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, delay: 0.15 + i * 0.13, ease: EASE }}
                >
                  <span
                    className="ms-tl__node"
                    style={{ "--ms-node-delay": `${0.7 + i * 0.26}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="ms-tl__body">
                    <span className="ms-tl__num" aria-hidden="true">{s.num}</span>
                    <h3 className="ms-tl__title">{tr2(s.title, isAr)}</h3>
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

/* --------------------------------------- 6 WHEN DO YOU NEED IT */

/** Four distinct concept motifs — honest, claim-free line-art visuals. */
function CaseMotif({ kind }: { kind: string }) {
  switch (kind) {
    case "expand":
      return (
        <svg className="ms-ucm" data-motif="expand" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <circle className="ms-ucm__a" cx="52" cy="52" r="22" strokeWidth="2.6" />
          <path className="ms-ucm__b" d="M52 24 V16 M52 88 V80 M24 52 H16 M88 52 H80" strokeWidth="2" strokeLinecap="round" />
          <path className="ms-ucm__a" d="M30 82 C 48 74 78 58 100 24" strokeWidth="2.6" strokeLinecap="round" />
          <path className="ms-ucm__rocket" d="M92 34 C 98 28 100 22 100 18 C 96 20 90 22 86 28 C 83 33 84 38 84 38 C 84 38 88 38 92 34 Z" strokeWidth="2.2" strokeLinejoin="round" />
          <circle className="ms-ucm__ring" cx="100" cy="18" r="7" strokeWidth="2.2" />
          <circle className="ms-ucm__fill" cx="52" cy="52" r="2.6" />
        </svg>
      );
    case "refine":
      return (
        <svg className="ms-ucm" data-motif="refine" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="ms-ucm__a" d="M16 80 H44 V62 H72 V44 H100 V26 H118" strokeWidth="2.6" strokeLinejoin="round" />
          <path className="ms-ucm__b" d="M16 88 H118" strokeWidth="1.6" opacity="0.4" strokeDasharray="4 6" />
          <circle className="ms-ucm__ring" cx="118" cy="26" r="7" strokeWidth="2.2" />
          <circle className="ms-ucm__fill" cx="44" cy="62" r="2.4" />
          <circle className="ms-ucm__fill" cx="72" cy="44" r="2.4" />
          <circle className="ms-ucm__fill" cx="100" cy="26" r="2.4" />
        </svg>
      );
    case "season":
      return (
        <svg className="ms-ucm" data-motif="season" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="ms-ucm__a" d="M10 74 C 28 72 36 58 50 54 C 64 50 70 32 84 28 C 96 24.5 106 30 114 26" strokeWidth="3" strokeLinecap="round" />
          <path className="ms-ucm__b" d="M10 84 H122" strokeWidth="1.6" opacity="0.4" strokeDasharray="4 6" />
          <path className="ms-ucm__peak" d="M84 28 L84 12" strokeWidth="2" strokeLinecap="round" />
          <circle className="ms-ucm__ring" cx="84" cy="28" r="8" strokeWidth="2.2" />
          <rect className="ms-ucm__b" x="16" y="10" width="18" height="16" rx="3" strokeWidth="1.8" />
          <line className="ms-ucm__b" x1="16" y1="15" x2="34" y2="15" strokeWidth="1.4" />
        </svg>
      );
    default: /* launch */
      return (
        <svg className="ms-ucm" data-motif="launch" viewBox="0 0 132 96" fill="none" aria-hidden="true">
          <path className="ms-ucm__a" d="M14 82 C 40 80 62 66 84 44 C 96 32 104 22 110 12" strokeWidth="3" strokeLinecap="round" />
          <path className="ms-ucm__rocket" d="M104 26 C 110 20 112 14 112 10 C 108 12 102 14 98 20 C 95 25 96 30 96 30 C 96 30 100 30 104 26 Z" strokeWidth="2.4" strokeLinejoin="round" />
          <path className="ms-ucm__b" d="M96 34 L90 40 M90 30 L84 34" strokeWidth="2" strokeLinecap="round" />
          <circle className="ms-ucm__ring" cx="14" cy="82" r="7" strokeWidth="2.2" />
        </svg>
      );
  }
}

function MsWhen() {
  const { isAr } = useLang();
  return (
    <section className="ms-when" aria-labelledby="ms-when-title">
      <div className="container-site">
        <SectionHead id="ms-when-title" title={tr2(D.when.heading, isAr)} />
        <div className="ms-when__grid">
          {D.when.cases.map((c, i) => (
            <Reveal key={i} delay={0.08 + i * 0.09} className={`ms-when__cell ms-when__cell--${c.motif}`}>
              <article className="ms-when__card">
                <div className="ms-when__top">
                  <CaseMotif kind={c.motif} />
                </div>
                <h3 className="ms-when__title">{tr2(c.title, isAr)}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------- 7 WHY CHOOSE JANUS */

type Corner = "rt" | "rb" | "lt" | "lb";
const CORNER_ORDER_AR: Corner[] = ["rt", "rb", "lt", "lb"];
const CORNER_ORDER_EN: Corner[] = ["lt", "lb", "rt", "rb"];

/* connector paths on a 1000x640 viewBox — card inner edge → ring edge.
   The canvas keeps a locked 1000:640 aspect so the SVG ring below stays a
   perfect circle and every path physically meets it. Ring r=124 keeps the
   logo's bounding-box corners (diagonal 1.482 × half-width) fully inside
   with ~9px clearance. */
const RING_R = 124;
const RING_C = { x: 500, y: 320 };
const WHY_PATHS: Record<Corner, string> = {
  rt: "M 656 168 C 622 178 604 204 588 234",
  rb: "M 656 472 C 622 462 604 436 588 406",
  lt: "M 344 168 C 378 178 396 204 412 234",
  lb: "M 344 472 C 378 462 396 436 412 406",
};
/* nodes ON the ring where each connection lands */
const RING_NODES: Record<Corner, { cx: number; cy: number }> = {
  rt: { cx: 588, cy: 234 },
  rb: { cx: 588, cy: 406 },
  lt: { cx: 412, cy: 234 },
  lb: { cx: 412, cy: 406 },
};

function MsWhy() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const [active, setActive] = useState<Corner | null>(null);
  const order = isAr ? CORNER_ORDER_AR : CORNER_ORDER_EN;

  return (
    <section className="ms-why" aria-labelledby="ms-why-title">
      <div className="container-site">
        <SectionHead id="ms-why-title" center title={tr2(D.why.heading, isAr)} />

        {/* DESKTOP — ring-orb brand network */}
        <div className="ms-why__canvas">
          <svg className="ms-why__net" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="msRingGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#168cff" />
                <stop offset="100%" stopColor="#20cfff" />
              </linearGradient>
            </defs>
            {/* luminous ring orb around the logo — illumination only, never
                a filled tile; the logo itself floats on the section bg */}
            <circle cx={RING_C.x} cy={RING_C.y} r={RING_R + 16} className="ms-why__ring2" vectorEffect="non-scaling-stroke" />
            <circle cx={RING_C.x} cy={RING_C.y} r={RING_R} className="ms-why__ring" stroke="url(#msRingGrad)" vectorEffect="non-scaling-stroke" />
            <circle
              cx={RING_C.x}
              cy={RING_C.y}
              r={RING_R}
              className="ms-why__ringarc"
              stroke="url(#msRingGrad)"
              vectorEffect="non-scaling-stroke"
              style={reduced ? undefined : { animationDelay: "0s" }}
            />
            {(Object.keys(WHY_PATHS) as Corner[]).map((c, i) => (
              <motion.path
                key={`p-${c}-${reduced ? "s" : "a"}`}
                d={WHY_PATHS[c]}
                className={`ms-why__path${active === c ? " ms-why__path--on" : ""}`}
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-160px" }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.15, ease: EASE }}
              />
            ))}
            {(Object.keys(WHY_PATHS) as Corner[]).map((c, i) => (
              <g key={`n-${c}`}>
                <circle
                  cx={c.startsWith("r") ? 656 : 344}
                  cy={c.endsWith("t") ? 168 : 472}
                  r="4.5"
                  className={`ms-why__node${active === c ? " ms-why__node--on" : ""}`}
                  style={{ animationDelay: `${0.9 + i * 0.18}s` }}
                />
                <circle
                  cx={RING_NODES[c].cx}
                  cy={RING_NODES[c].cy}
                  r="5"
                  className={`ms-why__node ms-why__node--ring${active === c ? " ms-why__node--on" : ""}`}
                  style={{ animationDelay: `${1.0 + i * 0.18}s` }}
                />
              </g>
            ))}
          </svg>

          {/* centre — approved transparent logo inside the ring orb */}
          <span className="ms-why__core" aria-hidden={false}>
            <motion.span
              key={reduced ? "settled" : "animated"}
              className="ms-why__corein"
              initial={reduced ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-160px" }}
              transition={{ duration: 1.0, ease: EASE }}
            >
              <span className="ms-why__glow" aria-hidden="true" />
              <Image
                src="/brand/logo-mark-transparent.png"
                alt="JANUS"
                width={585}
                height={640}
                sizes="(max-width: 1023px) 0px, 160px"
                className="ms-why__logo"
              />
            </motion.span>
          </span>

          {/* four benefit cards — two per side */}
          {D.why.benefits.map((b, i) => {
            const corner = order[i];
            const Icon = ICONS[b.icon] ?? Users;
            return (
              <motion.article
                key={`why-${i}-${reduced ? "s" : "a"}`}
                className={`ms-why__card ms-why__card--${corner}${active === corner ? " ms-why__card--on" : ""}`}
                initial={reduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-160px" }}
                transition={{ duration: 0.75, delay: 0.55 + i * 0.14, ease: EASE }}
                onMouseEnter={() => setActive(corner)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="ms-why__icon" aria-hidden="true">
                  <Icon strokeWidth={1.8} />
                </span>
                <h3 className="ms-why__t">{tr2(b.title, isAr)}</h3>
              </motion.article>
            );
          })}
        </div>

        {/* MOBILE — compact network: ring-orb hub + connector fan + 2x2 grid */}
        <div className="ms-whym">
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="ms-whym__core"
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="ms-whym__ring" aria-hidden="true" />
            <span className="ms-whym__ringarc" aria-hidden="true" />
            <span className="ms-why__glow" aria-hidden="true" />
            <Image
              src="/brand/logo-mark-transparent.png"
              alt="JANUS"
              width={585}
              height={640}
              sizes="110px"
              className="ms-whym__logo"
            />
          </motion.div>
          <svg className="ms-whym__net" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              key={reduced ? "s-stem" : "a-stem"}
              d="M50 0 V14"
              className="ms-why__path"
              vectorEffect="non-scaling-stroke"
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            />
            <motion.path
              key={reduced ? "s-rail" : "a-rail"}
              d="M25 14 H75"
              className="ms-why__path"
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
                className="ms-why__path"
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.7 + i * 0.15, ease: EASE }}
              />
            ))}
            {[25, 75].map((x) => (
              <circle key={`c-${x}`} cx={x} cy={14} r={3.4} className="ms-why__node" />
            ))}
          </svg>
          <div className="ms-whym__grid">
            {D.why.benefits.map((b, i) => {
              const Icon = ICONS[b.icon] ?? Users;
              return (
                <motion.div
                  key={`whym-${i}-${reduced ? "s" : "a"}`}
                  className="ms-whym__card"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: EASE }}
                >
                  <span className="ms-why__icon" aria-hidden="true">
                    <Icon strokeWidth={1.8} />
                  </span>
                  <h3 className="ms-whym__t">{tr2(b.title, isAr)}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- 8 WHAT DOES YOUR BRAND GAIN */

function CheckMark({ delay }: { delay: number }) {
  const reduced = useReducedMotionFixed();
  return (
    <svg className="ms-gains__check" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <motion.circle
        key={reduced ? "c-settled" : "c-animated"}
        cx="20"
        cy="20"
        r="17"
        className="ms-gains__ring"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      />
      <motion.path
        key={reduced ? "t-settled" : "t-animated"}
        d="M12.5 20.5 L17.5 25.5 L28 14.5"
        className="ms-gains__tick"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: delay + 0.35, ease: EASE }}
      />
    </svg>
  );
}

function MsGains() {
  const { isAr } = useLang();
  return (
    <section className="ms-gains" aria-labelledby="ms-gains-title">
      <div className="container-site">
        <SectionHead id="ms-gains-title" title={tr2(D.gains.heading, isAr)} />
        <div className="ms-gains__layout">
          <Reveal className="ms-gains__art" delay={0.12}>
            <Image
              src="/marketing/marketing-strategy/sections/growth.png"
              alt={tr2(D.gains.imgAlt, isAr)}
              width={1000}
              height={926}
              sizes="(max-width: 1023px) 76vw, 440px"
              className="ms-gains__img"
            />
          </Reveal>
          <ul className="ms-gains__list">
            {D.gains.items.map((g, i) => (
              <Reveal as="li" key={i} delay={0.1 + i * 0.1} className="ms-gains__item">
                <span className="ms-gains__node" aria-hidden="true">
                  <CheckMark delay={0.15 + i * 0.12} />
                </span>
                <p className="ms-gains__text">{tr2(g.text, isAr)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ 9 FAQ */

function MsFaq() {
  const { isAr } = useLang();
  return (
    <section className="ms-faq" aria-labelledby="ms-faq-title">
      <div className="container-site ms-faq__wrap">
        <SectionHead id="ms-faq-title" center title={tr2(D.faq.heading, isAr)} />

        {/* Accordion stays interactive; every answer body renders the
            visibly-marked pending state (brief §10 — answers BLOCKED
            pending owner approval; never invented, never published). */}
        <Reveal className="ms-faq__accwrap">
          <Accordion type="single" collapsible className="ms-faq__acc">
            {D.faq.questions.map((q, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="ms-faq__aitem">
                <AccordionTrigger className="ms-faq__atrigger">
                  <span className="ms-faq__anum" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ms-faq__aq">{tr2(q.q, isAr)}</span>
                </AccordionTrigger>
                <AccordionContent className="ms-faq__acontent">
                  <p className="ms-faq__pending">
                    <span className="ms-faq__pendingchip">
                      {tr2(D.faq.pendingLabel, isAr)}
                    </span>
                    <span className="ms-faq__pendingnote">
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

/* ------------------------------------------------- 10 FINAL CTA */

function MsCta() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="ms-cta" aria-labelledby="ms-cta-title">
      <div className="container-site">
        <Reveal className="ms-cta__card">
          <span className="ms-cta__glow ms-cta__glow--1" aria-hidden="true" />
          <span className="ms-cta__glow ms-cta__glow--2" aria-hidden="true" />

          {/* artwork first in DOM → mobile stacks it above the text
              (approved mobile composition); desktop re-orders it to the
              opposite side of the text via grid order */}
          <motion.div
            key={reduced ? "settled" : "animated"}
            className="ms-cta__art"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <span className="ms-cta__artglow" aria-hidden="true" />
            <Image
              src="/marketing/marketing-strategy/cta/cta-head.png"
              alt={tr2(D.cta.imgAlt, isAr)}
              width={618}
              height={1448}
              sizes="(max-width: 1023px) 240px, 340px"
              className="ms-cta__img"
            />
          </motion.div>

          <div className="ms-cta__text">
            <h2 id="ms-cta-title" className="ms-cta__title">
              {tr2(D.cta.heading, isAr)}
            </h2>
            <p className="ms-cta__desc">{tr2(D.cta.desc, isAr)}</p>
            <div className="ms-cta__actions">
              <Link href="/contact" className="btn-janus ms-cta__btn">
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

/* ------------------------------------------------------- EXPORT */

export function MsPage() {
  return (
    <>
      <MsHero />
      <MsConcept />
      <MsInclude />
      <MsExcel />
      <MsHow />
      <MsWhen />
      <MsWhy />
      <MsGains />
      <MsFaq />
      <MsCta />
    </>
  );
}
