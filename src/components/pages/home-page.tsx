"use client";

/**
 * JANUS homepage — approved complete redesign (2026-11-27).
 *
 * Section order (master brief §4):
 *   Hero → Three Pillars → Services (#services) → About → Why JANUS
 *   → Global Reach → Testimonials (GATED — hidden while no approved data)
 *   → Our Process → Final CTA → [existing site footer, untouched]
 *
 * Creative direction — "electric blue + 3D glass on navy / ice blue":
 * every section has its own composition (cinematic split hero · glass pillar
 * row overlapping the hero · bento service showcase · editorial about
 * spread · alternating why-cards · glowing globe interlude band · path
 * journey process · wide gradient CTA card) — never a repeated grid.
 *
 * Styling: namespaced `.jh*` classes under the `.janus-home` root in
 * src/app/home-page.css (base = LIGHT ice-blue design, `.dark` = navy
 * overrides — independently designed per brief §3 palette).
 *
 * HONESTY GATES (brief «قواعد الصدق والبيانات»):
 *  - No partners, no stats, no invented numbers anywhere.
 *  - Testimonials (janus-contact-v2, 2026-12-14): the 18 owner-supplied
 *    records render in the new bottom carousel — flagged UNVERIFIED in
 *    src/data/testimonials.ts until the owner confirms each one is a
 *    genuine, authorized customer review (prompt §3.4 data-integrity rule).
 *
 * Theme switching uses the site's existing `.dark` class mechanism.
 * Language: AR (default, RTL) / EN mirror via useLang().
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  MessageCircle,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { Reveal } from "@/components/shared/reveal";
import { TestimonialsV2 } from "@/components/home/testimonials-v2";
import { observeReveal } from "@/lib/reveal-observer";
import { cn } from "@/lib/utils";
import {
  JH_ABOUT,
  JH_CTA,
  JH_HERO,
  JH_PILLARS,
  JH_PROCESS,
  JH_REACH,
  JH_SERVICES,
  JH_WHY,
} from "@/data/home-page";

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

/** Reactive media query (used to gate parallax to large screens). */
function useMediaQ(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const apply = () => setMatch(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, [query]);
  return match;
}

const tr2 = <T,>(v: L<T>, isAr: boolean) => (isAr ? v.ar : v.en);
const EASE = [0.22, 1, 0.36, 1] as const;

const PILLAR_ICONS: Record<string, LucideIcon> = {
  cpu: Cpu,
  trend: TrendingUp,
  sparkles: Sparkles,
};

/** Standard section heading block (kicker + h2 + optional description). */
function SectionHead({
  kicker,
  title,
  desc,
  id,
  center,
  light,
}: {
  kicker: string;
  title: string;
  desc?: string;
  id: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`jh-head${center ? " jh-head--center" : ""}${light ? " jh-head--light" : ""}`}>
      <p className="jh-head__kicker">
        <span className="jh-head__kicker-line" aria-hidden="true" />
        {kicker}
      </p>
      <h2 id={id} className="jh-head__title">
        {title}
      </h2>
      {desc ? <p className="jh-head__desc">{desc}</p> : null}
    </Reveal>
  );
}

/* --------------------------------------------------------------- 1 · HERO */

function JhHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const isDesktop = useMediaQ("(min-width: 1024px)");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // Light parallax — art drifts down, text rises. Desktop only, never for
  // reduced-motion users (brief §6: motion must never delay content).
  const yArt = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const scrollToServices = useCallback(() => {
    const el = document.getElementById("services");
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  return (
    <section className="jh-hero" ref={heroRef} aria-labelledby="jh-hero-title">
      {/* Full-bleed theme-split art. Four supplied renders: desktop/mobile ×
          dark/light. Both <picture> nodes stay in the DOM and CSS picks by
          .dark — wrong-theme flash is impossible (theme class pre-paint).
          Breakpoint split at 768px per brief: mobile gets its own portrait
          art, never a crop of the desktop scene. Eager + high priority: the
          hero is the LCP (brief §8.1). */}
      <span className="jh-hero__scrim" aria-hidden="true" />
      <div className="jh-hero__art" aria-hidden="true">
        <motion.div
          className="jh-hero__artin"
          style={reduced || !isDesktop ? undefined : { y: yArt }}
        >
          <picture className="jh-hero__bg jh-hero__bg--light">
            <source
              media="(min-width: 768px)"
              srcSet="/images/home/home-hero-light.webp"
              type="image/webp"
            />
            <source
              media="(max-width: 767.98px)"
              srcSet="/images/home/home-hero-mobile-light.webp"
              type="image/webp"
            />
            <img
              src="/images/home/home-hero-mobile-light.webp"
              alt=""
              width={941}
              height={1672}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <picture className="jh-hero__bg jh-hero__bg--dark">
            <source
              media="(min-width: 768px)"
              srcSet="/images/home/home-hero-dark.webp"
              type="image/webp"
            />
            <source
              media="(max-width: 767.98px)"
              srcSet="/images/home/home-hero-mobile-dark.webp"
              type="image/webp"
            />
            <img
              src="/images/home/home-hero-mobile-dark.webp"
              alt=""
              width={941}
              height={1672}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </motion.div>
      </div>

      <div className="jh-container jh-hero__inner">
        <motion.div
          className="jh-hero__content"
          style={reduced || !isDesktop ? undefined : { y: yText }}
        >
          <motion.p
            className="jh-hero__kicker"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <span className="jh-hero__kicker-dot" aria-hidden="true" />
            {tr2(JH_HERO.kicker, isAr)}
          </motion.p>

          <h1 id="jh-hero-title" className="jh-hero__title">
            {/* §4.3 hero reveal: line-by-line clip-path, --stagger delay,
                runs on LOAD (CSS animation — visible by default when
                animations are disabled, e.g. reduced motion). */}
            <span
              className="jh-hero__line jh-line-reveal"
              style={{ ["--line-i" as string]: "0" }}
            >
              {tr2(JH_HERO.titleLine1, isAr)}
            </span>
            <span
              className="jh-hero__line jh-hero__line--hl jh-line-reveal"
              style={{ ["--line-i" as string]: "1" }}
            >
              {tr2(JH_HERO.titleLine2, isAr)}
            </span>
          </h1>

          <p className="jh-hero__desc jh-fade-reveal" style={{ ["--fade-delay" as string]: "430ms" }}>
            {tr2(JH_HERO.desc, isAr)}
          </p>

          <div className="jh-hero__cta jh-fade-reveal" style={{ ["--fade-delay" as string]: "550ms" }}>
            <Link href="/contact" className="jh-btn jh-btn--primary">
              <span className="jh-btn__shine" aria-hidden="true" />
              <span>{tr2(JH_HERO.ctaPrimary, isAr)}</span>
              <Arrow className="jh-btn__arrow rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={scrollToServices}
              className="jh-btn jh-btn--ghost"
            >
              {tr2(JH_HERO.ctaSecondary, isAr)}
              <Arrow className="jh-btn__arrow jh-btn__arrow--down" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ 2 · PILLARS */

function JhPillars() {
  const { isAr } = useLang();
  return (
    <section className="jh-pillars" aria-label={isAr ? "ركائز JANUS الثلاث" : "The three JANUS pillars"}>
      <div className="jh-container">
        <div className="jh-pillars__row">
          {JH_PILLARS.map((p, i) => {
            const Icon = PILLAR_ICONS[p.icon] ?? Sparkles;
            return (
              /* §4.3 columns: enter from below by 16px, staggered */
              <Reveal key={p.icon} delay={i * 0.08} y={16} className="jh-pillar">
                <span className="jh-pillar__icon" aria-hidden="true">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <span className="jh-pillar__body">
                  <span className="jh-pillar__title">{tr2(p.title, isAr)}</span>
                  <span className="jh-pillar__desc">{tr2(p.desc, isAr)}</span>
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ 3 · SERVICES */

function JhServices() {
  const { isAr } = useLang();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  return (
    <section id="services" className="jh-services" aria-labelledby="jh-services-title">
      <div className="jh-container">
        <SectionHead
          kicker={tr2(JH_SERVICES.kicker, isAr)}
          title={tr2(JH_SERVICES.title, isAr)}
          desc={tr2(JH_SERVICES.desc, isAr)}
          id="jh-services-title"
          center
        />
        <div className="jh-services__grid">
          {JH_SERVICES.items.map((s, i) => (
            <Reveal
              key={s.href}
              delay={(i % 3) * 0.09}
              className={`jh-svc${i >= 3 ? " jh-svc--wide" : ""}`}
            >
              <Link href={s.href} className="jh-svc__link">
                <span className="jh-svc__art">
                  <Image
                    src={s.image}
                    alt={tr2(s.imgAlt, isAr)}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 36px), (max-width: 1023px) calc((100vw - 96px) / 2), (max-width: 1379px) calc((1180px - 96px) / 3), 356px"
                    className="jh-svc__img"
                  />
                </span>
                <span className="jh-svc__body">
                  <span className="jh-svc__top">
                    <span className="jh-svc__idx" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="jh-svc__go">
                      {tr2(JH_SERVICES.cta, isAr)}
                      <Arrow className="size-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </span>
                  <h3 className="jh-svc__title">{tr2(s.title, isAr)}</h3>
                  <p className="jh-svc__desc">{tr2(s.desc, isAr)}</p>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 4 · ABOUT */

function JhAbout() {
  const { isAr } = useLang();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const aboutRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = aboutRef.current;
    if (!el) return;
    const cleanups: Array<() => void> = [];
    /* §4.3 «عن JANUS»: calm motion — text lines fade in and rise 12px
       (staggered); the artwork reveals via a circular clip-path from
       the right (never scaled). */
    el.querySelectorAll<HTMLElement>(".jh-about__line").forEach((line) => cleanups.push(observeReveal(line)));
    el.querySelectorAll<HTMLElement>(".jh-about__imgwrap").forEach((w) => cleanups.push(observeReveal(w)));
    return () => cleanups.forEach((c) => c());
  }, []);
  return (
    <section className="jh-about" aria-labelledby="jh-about-title">
      <div ref={aboutRef} className="jh-container jh-about__grid">
        <div className="jh-about__text">
          <p className="jh-head__kicker jh-about__line" style={{ ["--i" as string]: "0" }}>
            <span className="jh-head__kicker-line" aria-hidden="true" />
            {tr2(JH_ABOUT.kicker, isAr)}
          </p>
          <h2 id="jh-about-title" className="jh-about__title jh-about__line" style={{ ["--i" as string]: "1" }}>
            {tr2(JH_ABOUT.title, isAr)}
          </h2>
          <p className="jh-about__desc jh-about__line" style={{ ["--i" as string]: "2" }}>{tr2(JH_ABOUT.desc, isAr)}</p>
          <div className="jh-about__cta jh-about__line" style={{ ["--i" as string]: "3" }}>
            <Link href="/about" className="jh-btn jh-btn--primary">
              <span className="jh-btn__shine" aria-hidden="true" />
              <span>{tr2(JH_ABOUT.cta, isAr)}</span>
              <Arrow className="jh-btn__arrow rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="jh-about__artwrap jh-about__imgwrap">
          <span className="jh-about__halo" aria-hidden="true" />
          <div className="jh-about__art">
            <Image
              src="/images/home/home-about-workspace-alpha.png"
              alt={tr2(JH_ABOUT.imgAlt, isAr)}
              fill
              sizes="(max-width: 1023px) calc(100vw - 36px), 560px"
              className="jh-about__img"
            />
          </div>
          {/* Thematic floating chips — agency disciplines, no metrics. */}
          <span className="jh-about__chip jh-about__chip--a">
            {tr2(JH_ABOUT.chips[0], isAr)}
          </span>
          <span className="jh-about__chip jh-about__chip--b">
            {tr2(JH_ABOUT.chips[1], isAr)}
          </span>
          <span className="jh-about__chip jh-about__chip--c">
            {tr2(JH_ABOUT.chips[2], isAr)}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- 5 · WHY JANUS */

function JhWhy() {
  const { isAr } = useLang();
  return (
    <section className="jh-why" aria-labelledby="jh-why-title">
      <div className="jh-container">
        <SectionHead
          kicker={tr2(JH_WHY.kicker, isAr)}
          title={tr2(JH_WHY.title, isAr)}
          desc={tr2(JH_WHY.desc, isAr)}
          id="jh-why-title"
          center
        />
        <div className="jh-why__grid">
          {JH_WHY.items.map((item, i) => (
            /* §4.3 «لماذا JANUS؟»: 80ms stagger; hover lift 4px +
               border-draw ::after + art icon scale 1.08 (CSS) */
            <Reveal
              key={item.image}
              delay={i * 0.08}
              className={`jh-why__card${i % 2 === 1 ? " jh-why__card--flip" : ""}`}
            >
              <span className="jh-why__art jh-why__icon">
                <Image
                  src={item.image}
                  alt={tr2(item.imgAlt, isAr)}
                  fill
                  sizes="(max-width: 767px) 30vw, 200px"
                  className="jh-why__img"
                />
              </span>
              <span className="jh-why__body">
                <h3 className="jh-why__title">{tr2(item.title, isAr)}</h3>
                <p className="jh-why__desc">{tr2(item.desc, isAr)}</p>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- 6 · GLOBAL REACH */

function JhReach() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const isDesktop = useMediaQ("(min-width: 1024px)");
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const yGlobe = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const yNet = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  /* §4.3 «الوصول الرقمي»: route lines DRAW (stroke-dashoffset 1→0,
     1.4s) and nodes spring in when the stage scrolls into view —
     driven by the shared reveal observer (.is-visible). */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    return observeReveal(el);
  }, []);

  return (
    <section className="jh-reach" aria-labelledby="jh-reach-title">
      <div className="jh-container">
        {/* §4.3: text itself is NOT animated in this section — static head */}
        <div className="jh-head jh-head--center jh-head--light">
          <p className="jh-head__kicker">
            <span className="jh-head__kicker-line" aria-hidden="true" />
            {tr2(JH_REACH.kicker, isAr)}
          </p>
          <h2 id="jh-reach-title" className="jh-head__title">
            {tr2(JH_REACH.title, isAr)}
          </h2>
          <p className="jh-head__desc">{tr2(JH_REACH.desc, isAr)}</p>
        </div>
        <div className="jh-reach__stage" ref={stageRef}>
          {/* extremely slow light-sliding overlay — 18s (§4.3) */}
          <span className="jh-reach__drift" aria-hidden="true" />
          {/* Connection network — abstract arcs + nodes. Deliberately NO city
              names, flags, or coordinates: the visual expresses digital
              reach potential, not physical offices (brief §4.5 rules). */}
          <motion.svg
            className="jh-reach__net"
            viewBox="0 0 1200 560"
            fill="none"
            aria-hidden="true"
            focusable="false"
            style={reduced || !isDesktop ? undefined : { y: yNet }}
          >
            <path pathLength={1} className="jh-reach__arc" d="M600 285 C430 120, 250 130, 120 205" />
            <path pathLength={1} className="jh-reach__arc" d="M600 285 C420 430, 245 445, 128 385" />
            <path pathLength={1} className="jh-reach__arc" d="M600 285 C770 120, 950 130, 1080 205" />
            <path pathLength={1} className="jh-reach__arc" d="M600 285 C780 430, 955 445, 1072 385" />
            <path pathLength={1} className="jh-reach__arc jh-reach__arc--soft" d="M600 285 C470 40, 330 45, 235 85" />
            <path pathLength={1} className="jh-reach__arc jh-reach__arc--soft" d="M600 285 C730 40, 870 45, 965 85" />
            {/* endpoint nodes */}
            <circle className="jh-reach__node" cx="120" cy="205" r="5" />
            <circle className="jh-reach__node" cx="128" cy="385" r="5" />
            <circle className="jh-reach__node" cx="1080" cy="205" r="5" />
            <circle className="jh-reach__node" cx="1072" cy="385" r="5" />
            <circle className="jh-reach__node jh-reach__node--soft" cx="235" cy="85" r="4" />
            <circle className="jh-reach__node jh-reach__node--soft" cx="965" cy="85" r="4" />
            {/* travelling light dots (CSS offset-path; frozen by
                prefers-reduced-motion via CSS, hidden entirely) */}
            <circle className="jh-reach__dot jh-reach__dot--a" r="3.5" />
            <circle className="jh-reach__dot jh-reach__dot--b" r="3" />
            <circle className="jh-reach__dot jh-reach__dot--c" r="3" />
            <circle className="jh-reach__dot jh-reach__dot--d" r="3" />
          </motion.svg>

          <motion.div
            className="jh-reach__globe"
            style={reduced || !isDesktop ? undefined : { y: yGlobe }}
          >
            <span className="jh-reach__glow" aria-hidden="true" />
            <span className="jh-reach__ring jh-reach__ring--orbit" aria-hidden="true" />
            <Image
              src="/images/home/home-global-globe-alpha.png"
              alt={tr2(JH_REACH.imgAlt, isAr)}
              fill
              sizes="(max-width: 767px) 78vw, 520px"
              className="jh-reach__img"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 8 · PROCESS */

function JhProcess() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const stepsRef = useRef<HTMLOListElement | null>(null);
  const [reached, setReached] = useState(-1);

  /* §4.3 «كيف نعمل؟» — progress-based motion: the connecting line
     draws as the user scrolls and each step ACTIVATES when the line
     reaches it (glowing circle + checkmark; the rest stay at 60%
     opacity). Reduced motion / no-JS: all steps fully visible. */
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 75%", "end 55%"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return;
    const n = JH_PROCESS.steps.length;
    setReached(Math.min(n - 1, Math.floor(v * n + 0.45)));
  });

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    const cleanups = Array.from(el.querySelectorAll<HTMLElement>(".jh-process__step")).map(observeReveal);
    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <section className="jh-process" aria-labelledby="jh-process-title">
      <div className="jh-container">
        <SectionHead
          kicker={tr2(JH_PROCESS.kicker, isAr)}
          title={tr2(JH_PROCESS.title, isAr)}
          desc={tr2(JH_PROCESS.desc, isAr)}
          id="jh-process-title"
          center
        />

        {/* Complementary journey artwork (lens right / rocket left —
            supplied RTL-ready). Desktop band only: on phones a 1536×430
            strip squeezed to ~99px tall is illegible, so the vertical
            timeline carries the section alone (brief: steps are always
            HTML text; the drawing is complementary only). */}
        <Reveal className="jh-process__path" aria-hidden="true">
          <Image
            src="/images/home/home-process-path-alpha.png"
            alt=""
            width={1536}
            height={430}
            sizes="(max-width: 1215px) calc(100vw - 64px), 1116px"
            className="jh-process__pathimg"
          />
        </Reveal>

        <ol ref={stepsRef} className="jh-process__steps jh-process__steps--rail">
          {/* the connecting line — static rail + the drawn progress fill */}
          <span aria-hidden className="jh-process__rail" />
          <motion.span
            aria-hidden
            className="jh-process__railfill"
            style={{ scaleY: reduced ? 1 : scrollYProgress, transformOrigin: "top" }}
          />
          {JH_PROCESS.steps.map((s, i) => {
            const on = i <= reached || reduced;
            return (
              <li
                key={s.title.en}
                className={cn("jh-process__step jh-step", on && "is-active")}
                style={{ ["--i" as string]: String(i) }}
              >
                <span className="jh-step__row">
                  <span
                    className={cn("jh-step__num jh-process__dot", on && "is-on")}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {on && (
                    <span className="jh-process__check" aria-hidden="true">
                      <Check className="size-3" strokeWidth={3.2} aria-hidden="true" />
                    </span>
                  )}
                </span>
                <h3 className="jh-step__title">{tr2(s.title, isAr)}</h3>
                <p className="jh-step__desc">{tr2(s.desc, isAr)}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 9 · FINAL CTA */

function JhCta() {
  const { isAr } = useLang();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  return (
    <section className="jh-cta" aria-labelledby="jh-cta-title">
      <div className="jh-container">
        <Reveal className="jh-cta__card">
          <div className="jh-cta__body">
            <p className="jh-head__kicker jh-head__kicker--light">
              <span className="jh-head__kicker-line" aria-hidden="true" />
              {tr2(JH_CTA.kicker, isAr)}
            </p>
            <h2 id="jh-cta-title" className="jh-cta__title">
              {tr2(JH_CTA.title, isAr)}
            </h2>
            <p className="jh-cta__desc">{tr2(JH_CTA.desc, isAr)}</p>
            <div className="jh-cta__actions">
              <Link href="/contact" className="jh-btn jh-btn--primary">
                <span className="jh-btn__shine" aria-hidden="true" />
                <span>{tr2(JH_CTA.ctaPrimary, isAr)}</span>
                <Arrow className="jh-btn__arrow rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
              </Link>
              {/* Existing verified WhatsApp channel from the site footer —
                  no invented numbers (brief: use the project's real
                  contact action after verifying its destination). */}
              <a
                href="https://wa.me/201127214631"
                target="_blank"
                rel="noopener noreferrer"
                className="jh-btn jh-btn--ghost jh-btn--wa"
              >
                <MessageCircle className="size-5" strokeWidth={2} aria-hidden="true" />
                <span>{tr2(JH_CTA.ctaSecondary, isAr)}</span>
              </a>
            </div>
          </div>
          <div className="jh-cta__art">
            <span className="jh-cta__halo" aria-hidden="true" />
            <Image
              src="/images/home/home-cta-workstation-alpha.png"
              alt={tr2(JH_CTA.imgAlt, isAr)}
              fill
              sizes="(max-width: 1023px) 84vw, 460px"
              className="jh-cta__img"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- root */

export function HomePageContent({
  avatarsReady = false,
}: {
  /** server-side existence check for public/images/janus/avatar-*.jpg —
      initials fallback circles render until the owner supplies photos */
  avatarsReady?: boolean;
}) {
  return (
    <div className="janus-home">
      <JhHero />
      <JhPillars />
      <JhServices />
      <JhAbout />
      <JhWhy />
      <JhReach />
      <JhProcess />
      <JhCta />
      {/* §3: final homepage section — immediately before the footer,
          after «كيف نعمل؟» (Our Process) */}
      <TestimonialsV2 avatarsReady={avatarsReady} />
      {/* gentle blend from the page palette into the global footer bg */}
      <div className="jh-blend" aria-hidden="true" />
    </div>
  );
}
