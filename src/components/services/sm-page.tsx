"use client";

/**
 * /services/social-media-management — approved full-page redesign (2026-11-26).
 * Ten sections: Hero · What Is SMM · What Does the Service Include · What We
 * Excel At · How Does the Service Work · When Do You Need It · Platforms &
 * Tools · What Your Brand Gains · FAQ · Final CTA.
 *
 * Creative direction — "Social Command Center": a premium, communication-
 * oriented composition system. Every section has its own layout (cinematic
 * hero · definition spread with benefit band · connected pipeline grid ·
 * command-deck capability tray · signal-flow timeline · staggered scenario
 * editorials · brand ecosystem rail · milestone checklist · accordion rail ·
 * cinematic close) — never a generic card grid, never a copy of the SEO /
 * Marketing Strategy / Digital Marketing compositions.
 *
 * Styling: namespaced `.sm*` classes in sm-page.css (base = LIGHT ivory
 * design, .dark = navy cinematic overrides — independently designed).
 *
 * FAQ GATE: the five questions are approved production content; the ANSWERS
 * are BLOCKED pending owner approval (brief §14). The accordion stays
 * interactive and its body renders only the site-standard approval-status
 * state (identical to the live /marketing/marketing-strategy treatment) —
 * no answer text is ever invented, and the FAQPage JSON-LD stays WITHHELD
 * until real answers ship. To publish answers: add them to the data file
 * and flip FAQ_ANSWERS_APPROVED.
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
import { SM_PAGE as D } from "@/data/services/sm-page-data";
import {
  Target,
  Users,
  Layers,
  Rocket,
  Compass,
  FileText,
  PenTool,
  CalendarDays,
  BarChart3,
  UserPlus,
  MessageCircle,
  Megaphone,
  Crosshair,
  Fingerprint,
  ClipboardCheck,
  TrendingUp,
  SlidersHorizontal,
  Database,
  Route,
  ChevronLeft,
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

/** Data-driven icon registry (keys live in sm-page-data.ts). */
const ICONS: Record<string, LucideIcon> = {
  target: Target,
  users: Users,
  layers: Layers,
  rocket: Rocket,
  compass: Compass,
  file: FileText,
  pen: PenTool,
  calendar: CalendarDays,
  chart: BarChart3,
  userplus: UserPlus,
  message: MessageCircle,
  megaphone: Megaphone,
  crosshair: Crosshair,
  fingerprint: Fingerprint,
  clipboard: ClipboardCheck,
  trend: TrendingUp,
  sliders: SlidersHorizontal,
  database: Database,
  route: Route,
};

/* ------------------------------------------------- platform brand glyphs */
/* Inline brand-glyph SVGs (simple-icons paths, CC0) — no trademarked image
 * files, no screenshots. Rendered on brand-colored tiles for recognizability
 * and identical contrast in both themes (brief §12). */

const BRAND_PATHS: Record<string, string> = {
  meta:
    "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z",
  tiktok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  snapchat:
    "M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z",
};

/** Brand tile — glyph on the platform's brand color, identical in both themes. */
function BrandGlyph({ icon, name }: { icon: string; name: string }) {
  const d = BRAND_PATHS[icon];
  if (!d) return null;
  // TikTok/X sit on #010101 tiles: they need the white .sm-chip__glyph style
  // (the other five keep the default black glyph on their brand-colored tiles).
  const base = icon === "tiktok" || icon === "x" ? "sm-chip__glyph" : "sm-plat__glyph";
  return (
    <svg
      className={`${base} sm-plat__glyph--${icon}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

/* ----------------------------------------------------------- section head */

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
    <Reveal className={`sm-head${center ? " sm-head--center" : ""}`}>
      <h2 id={id} className="sm-head__title">
        {title}
      </h2>
      {sub ? <p className="sm-head__sub">{sub}</p> : null}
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
          <span className="sm-hero__hl">{hl}</span>
          {line.slice(idx + hl.length)}
        </>
      );
    }
    return line;
  };

  return (
    <h1 id="sm-hero-title" className="sm-hero__title">
      {lines.map((line, i) => (
        <span key={i} className="sm-hero__line">
          <motion.span
            className="sm-hero__linein"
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

function SmHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  /* Secondary CTA — smooth scroll to "ماذا تشمل الخدمة؟" (brief §06). */
  const scrollToInclude = useCallback(() => {
    const el = document.getElementById("sm-include");
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  return (
    <section className="sm-hero" ref={heroRef} aria-labelledby="sm-hero-title">
      {/* Full-bleed background — theme-split art direction.
          LIGHT: dedicated daylight renders (webp + jpg fallback).
          DARK: the approved dark pair. Both eager (LCP).
          Desktop ≥768: artwork cluster left / calm area right.
          Mobile: artwork top ~55% / calm lower area. Wrong-theme flash
          impossible: both <picture> nodes are in the DOM and CSS picks by
          .dark (theme class applied pre-paint). NO extra platform-icon
          overlays — the artwork already contains the seven approved
          platform tiles (brief §06 artwork-integrity rule). */}
      <picture className="sm-hero__bg dark:hidden" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/services/social-media-management/hero/hero-bg-desktop-light.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/services/social-media-management/hero/hero-bg-desktop-light.jpg" />
        <source media="(max-width: 767px)" srcSet="/services/social-media-management/hero/hero-bg-mobile-light.webp" type="image/webp" />
        <img
          src="/services/social-media-management/hero/hero-bg-mobile-light.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <picture className="sm-hero__bg hidden dark:block" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/services/social-media-management/hero/hero-bg-desktop.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/services/social-media-management/hero/hero-bg-desktop.jpg" />
        <source media="(max-width: 767px)" srcSet="/services/social-media-management/hero/hero-bg-mobile.webp" type="image/webp" />
        <img
          src="/services/social-media-management/hero/hero-bg-mobile.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {/* readability scrims — light: pale wash over the calm (text) side;
          dark: navy gradient from the text side. Never a solid veil. */}
      <span className="sm-hero__scrim dark:hidden" aria-hidden="true" />
      <span className="sm-hero__scrim hidden dark:block" aria-hidden="true" />

      <div className="container-site sm-hero__inner">
        <motion.div
          className="sm-hero__content"
          style={reduced ? undefined : { y: yText }}
        >
          <motion.nav
            className="sm-crumb"
            aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Link href="/services">{tr2(D.hero.crumbHub, isAr)}</Link>
            <ChevronLeft className="sm-crumb__sep rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span className="sm-crumb__cur">{tr2(D.hero.crumbHere, isAr)}</span>
          </motion.nav>

          <HeroTitle />

          <motion.p
            className="sm-hero__desc"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
          >
            {tr2(D.hero.desc, isAr)}
          </motion.p>

          <motion.div
            className="sm-hero__cta"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78, ease: EASE }}
          >
            <Link href="/contact" className="btn-janus sm-hero__btn">
              <span className="sweep" aria-hidden="true" />
              <span>{tr2(D.hero.ctaPrimary, isAr)}</span>
              <Arrow className="rtl:rotate-180" strokeWidth={1.9} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={scrollToInclude}
              className="btn-janus-ghost sm-hero__btn sm-hero__btn--ghost"
            >
              <Megaphone strokeWidth={1.9} aria-hidden="true" />
              <span>{tr2(D.hero.ctaSecondary, isAr)}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------- 2 WHAT IS SOCIAL MEDIA MANAGEMENT */

function SmConcept() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="sm-concept" aria-labelledby="sm-concept-title">
      <div className="container-site">
        <div className="sm-concept__layout">
          {/* artwork anchor — transparent glass calendar + megaphone */}
          <Reveal className="sm-concept__art" delay={0.08}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="sm-concept__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 22 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <span className="sm-concept__glow" aria-hidden="true" />
              <Image
                src="/services/social-media-management/sections/calendar-megaphone.png"
                alt={tr2(D.concept.imgAlt, isAr)}
                width={1147}
                height={1010}
                sizes="(max-width: 1023px) 82vw, 500px"
                className="sm-concept__img"
              />
            </motion.div>
          </Reveal>

          {/* definition — editorial text, no glass shell */}
          <div className="sm-concept__text">
            <Reveal>
              <h2 id="sm-concept-title" className="sm-concept__title">
                {tr2(D.concept.heading, isAr)}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="sm-concept__para">{tr2(D.concept.para, isAr)}</p>
            </Reveal>
          </div>
        </div>

        {/* four supporting benefits — a full-width band below the spread
            (2×2 on mobile), sequenced entrance */}
        <ul className="sm-concept__band">
          {D.concept.benefits.map((b, i) => {
            const Icon = ICONS[b.icon] ?? Target;
            return (
              <Reveal as="li" key={i} delay={0.12 + i * 0.09} className="sm-concept__pill">
                <span className="sm-concept__pillicon" aria-hidden="true">
                  <Icon strokeWidth={1.9} />
                </span>
                <span className="sm-concept__pillt">{tr2(b.title, isAr)}</span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------- 3 WHAT DOES THE SERVICE INCLUDE */

function SmInclude() {
  const { isAr } = useLang();
  return (
    <section id="sm-include" className="sm-include" aria-labelledby="sm-include-title">
      <div className="container-site">
        <SectionHead
          id="sm-include-title"
          center
          title={tr2(D.include.heading, isAr)}
          sub={tr2(D.include.sub, isAr)}
        />
        {/* connected pipeline grid — row rails behind the cards, ghost stage
            numbers and an illuminated top conduit per card communicate the
            01→06 flow. Not six identical disconnected cards. */}
        <ul className="sm-inc">
          {D.include.services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Compass;
            return (
              <Reveal as="li" key={i} delay={0.07 + i * 0.07} className="sm-inc__cell">
                <article className="sm-inc__card">
                  <span className="sm-inc__conduit" aria-hidden="true" />
                  <span className="sm-inc__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="sm-inc__icon" aria-hidden="true">
                    <Icon strokeWidth={1.8} />
                  </span>
                  <h3 className="sm-inc__title">{tr2(s.title, isAr)}</h3>
                  <p className="sm-inc__desc">{tr2(s.desc, isAr)}</p>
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

function SmExcel() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="sm-excel" aria-labelledby="sm-excel-title">
      <div className="container-site">
        <SectionHead
          id="sm-excel-title"
          title={tr2(D.excel.heading, isAr)}
          sub={tr2(D.excel.sub, isAr)}
        />
        <div className="sm-excel__layout">
          {/* capability system — the ten chips live in one glass command
              tray so they read as a unified system, 5 × 2 on desktop */}
          <Reveal className="sm-excel__traywrap" delay={0.06}>
            <ul className="sm-skills">
              {D.excel.skills.map((s, i) => {
                const Icon = ICONS[s.icon] ?? Target;
                return (
                  <Reveal as="li" key={i} delay={0.05 + i * 0.045} className="sm-skills__cell">
                    <motion.button
                      type="button"
                      key={`skill-${i}-${reduced ? "s" : "a"}`}
                      className={`sm-skills__chip${active === i ? " sm-skills__chip--on" : ""}`}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, delay: 0.08 + i * 0.045, ease: EASE }}
                      onMouseEnter={() => setActive(i)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      aria-pressed={active === i}
                    >
                      <span className="sm-skills__icon" aria-hidden="true">
                        <Icon strokeWidth={1.9} />
                      </span>
                      <span className="sm-skills__t">{tr2(s.title, isAr)}</span>
                      <span className="sm-skills__led" aria-hidden="true" />
                    </motion.button>
                  </Reveal>
                );
              })}
            </ul>
          </Reveal>

          {/* anchor artwork — transparent 3D dashboard + smartphones + the
              seven platform tiles (Snapchat included) */}
          <Reveal className="sm-excel__art" delay={0.12}>
            <motion.div
              key={reduced ? "settled" : "animated"}
              className="sm-excel__artin"
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.05, ease: EASE }}
            >
              <span className="sm-excel__glow" aria-hidden="true" />
              <Image
                src="/services/social-media-management/sections/dashboard-platforms.png"
                alt={tr2(D.excel.imgAlt, isAr)}
                width={1236}
                height={1158}
                sizes="(max-width: 1023px) 88vw, 560px"
                className="sm-excel__img"
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- 5 HOW DOES THE SERVICE WORK */

function SmHow() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const stages = D.how.stages;
  /* Deterministic in-view gates for the timeline line draws + the signal
   * flow. framer's whileInView never fires for these lines: their initial
   * scale(0) makes them zero-area IntersectionObserver targets (verified
   * — the same latent issue exists on the reference pages). A plain
   * observer + CSS transition is reliable and reduced-motion safe. */
  const railRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<HTMLDivElement>(null);
  const [railIn, setRailIn] = useState(false);
  const [tlIn, setTlIn] = useState(false);
  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) {
      /* reduced motion (or no IO support): show the settled state at once */
      setRailIn(true);
      setTlIn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.target === railRef.current) setRailIn(en.isIntersecting);
          if (en.target === tlRef.current) setTlIn(en.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );
    if (railRef.current) io.observe(railRef.current);
    if (tlRef.current) io.observe(tlRef.current);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section className="sm-how" aria-labelledby="sm-how-title">
      <div className="container-site">
        <SectionHead
          id="sm-how-title"
          center
          title={tr2(D.how.heading, isAr)}
          sub={tr2(D.how.sub, isAr)}
        />

        {/* DESKTOP — connected signal-flow timeline */}
        <div className={`sm-timeline${railIn ? " sm-timeline--live" : ""}`} ref={railRef}>
          <span
            className="sm-timeline__line"
            style={{ transformOrigin: isAr ? "right center" : "left center" }}
            aria-hidden="true"
          />
          <span className="sm-timeline__flow" aria-hidden="true" />
          <ol className="sm-timeline__row">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Compass;
              return (
                <motion.li
                  key={`tl-${i}-${reduced ? "s" : "a"}`}
                  className="sm-timeline__stage"
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-140px" }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.16, ease: EASE }}
                >
                  <span
                    className="sm-timeline__node"
                    style={{ "--sm-node-delay": `${1.0 + i * 0.28}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="sm-timeline__num" aria-hidden="true">{s.num}</span>
                  <h3 className="sm-timeline__title">{tr2(s.title, isAr)}</h3>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* MOBILE / TABLET — vertical connected spine */}
        <div className={`sm-tl${tlIn ? " sm-tl--live" : ""}`} ref={tlRef}>
          <span className="sm-tl__line" aria-hidden="true" />
          <ol className="sm-tl__list">
            {stages.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Compass;
              return (
                <motion.li
                  key={`tlv-${i}-${reduced ? "s" : "a"}`}
                  className="sm-tl__stage"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, delay: 0.15 + i * 0.13, ease: EASE }}
                >
                  <span
                    className="sm-tl__node"
                    style={{ "--sm-node-delay": `${0.7 + i * 0.26}s` } as React.CSSProperties}
                  >
                    <Icon strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="sm-tl__body">
                    <span className="sm-tl__num" aria-hidden="true">{s.num}</span>
                    <h3 className="sm-tl__title">{tr2(s.title, isAr)}</h3>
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

/* intrinsic dimensions of the four supplied 3D illustrations (verified) */
const WHEN_DIMS: [number, number][] = [
  [1133, 926], // fit-binoculars
  [1107, 1105], // fit-target
  [1124, 1137], // fit-cart
  [712, 1204], // fit-rocket
];

function SmWhen() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="sm-when" aria-labelledby="sm-when-title">
      <div className="container-site">
        <SectionHead id="sm-when-title" title={tr2(D.when.heading, isAr)} />
        {/* scenario editorials — the four supplied 3D illustrations are the
            primary visual element; staggered offsets on desktop */}
        <div className="sm-when__grid">
          {D.when.cases.map((c, i) => (
            <Reveal key={i} delay={0.08 + i * 0.09} className={`sm-when__cell sm-when__cell--${i % 2 === 0 ? "a" : "b"}`}>
              <motion.article
                key={`when-${i}-${reduced ? "s" : "a"}`}
                className="sm-when__card"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: 0.1 + i * 0.08, ease: EASE }}
              >
                <div className="sm-when__top">
                  <span className="sm-when__glow" aria-hidden="true" />
                  <Image
                    src={c.img}
                    alt={tr2(c.imgAlt, isAr)}
                    width={WHEN_DIMS[i][0]}
                    height={WHEN_DIMS[i][1]}
                    sizes="(max-width: 559px) 82vw, (max-width: 1023px) 42vw, 300px"
                    className="sm-when__img"
                  />
                </div>
                <span className="sm-when__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="sm-when__title">{tr2(c.title, isAr)}</h3>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- 7 PLATFORMS AND TOOLS */

function SmPlatforms() {
  const { isAr } = useLang();
  return (
    <section className="sm-plat" aria-labelledby="sm-plat-title">
      <div className="container-site">
        <SectionHead id="sm-plat-title" center title={tr2(D.platforms.heading, isAr)} />
        {/* brand ecosystem rail — exactly seven platforms, recognizable
            brand-glyph tiles, Latin names isolated LTR inside the RTL page */}
        <ul className="sm-plat__chips">
          {D.platforms.chips.map((c, i) => (
            <Reveal as="li" key={c.name} delay={0.05 + i * 0.06}>
              <span className="sm-chip" tabIndex={0}>
                <span className={`sm-chip__tile sm-chip__tile--${c.icon}`} aria-hidden="true">
                  <BrandGlyph icon={c.icon} name={c.name} />
                </span>
                <span className="sm-chip__name" dir="ltr">{c.name}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------- 8 WHAT DOES YOUR BRAND GAIN */

function CheckMark({ delay }: { delay: number }) {
  const reduced = useReducedMotionFixed();
  return (
    <svg className="sm-gains__check" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <motion.circle
        key={reduced ? "c-settled" : "c-animated"}
        cx="20"
        cy="20"
        r="17"
        className="sm-gains__ring"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      />
      <motion.path
        key={reduced ? "t-settled" : "t-animated"}
        d="M12.5 20.5 L17.5 25.5 L28 14.5"
        className="sm-gains__tick"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: delay + 0.35, ease: EASE }}
      />
    </svg>
  );
}

function SmGains() {
  const { isAr } = useLang();
  return (
    <section className="sm-gains" aria-labelledby="sm-gains-title">
      <div className="container-site">
        <SectionHead id="sm-gains-title" title={tr2(D.gains.heading, isAr)} />
        <div className="sm-gains__layout">
          {/* anchor artwork — page-local copy of the approved glass
              target + dart + ascending bars (Marketing Strategy asset) */}
          <Reveal className="sm-gains__art" delay={0.12}>
            <Image
              src="/services/social-media-management/sections/target-bars.png"
              alt={tr2(D.gains.imgAlt, isAr)}
              width={1254}
              height={1254}
              sizes="(max-width: 1023px) 74vw, 440px"
              className="sm-gains__img"
            />
          </Reveal>
          <ul className="sm-gains__list">
            {D.gains.items.map((g, i) => (
              <Reveal as="li" key={i} delay={0.1 + i * 0.1} className="sm-gains__item">
                <span className="sm-gains__node" aria-hidden="true">
                  <CheckMark delay={0.15 + i * 0.12} />
                </span>
                <p className="sm-gains__text">{tr2(g.text, isAr)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ 9 FAQ */

/* FAQ GATE — flip to true ONLY when the page owner explicitly approves the
 * FAQ answers. Until then the accordion stays interactive and every answer
 * body renders the site-standard approval-status state (the same treatment
 * live on /marketing/marketing-strategy): the ANSWER TEXT stays empty —
 * nothing invented, no generic marketing copy, no staging placeholders. */
const FAQ_ANSWERS_APPROVED = false;
const FAQ_PENDING_LABEL: L<string> = {
  ar: "الإجابة قيد الاعتماد",
  en: "Answer pending approval",
};
const FAQ_PENDING_NOTE: L<string> = {
  ar: "سيتم نشر الإجابة فور اعتمادها من فريق المحتوى.",
  en: "The answer will be published as soon as the content team approves it.",
};

function SmFaq() {
  const { isAr } = useLang();
  const answersReady = FAQ_ANSWERS_APPROVED; /* approved answers land here */
  return (
    <section className="sm-faq" aria-labelledby="sm-faq-title">
      <div className="container-site sm-faq__wrap">
        <SectionHead id="sm-faq-title" center title={tr2(D.faq.heading, isAr)} />

        {/* Interactive accordion — the five approved questions; each answer
            body renders the approval-status state until real answers ship. */}
        <Reveal className="sm-faq__accwrap">
          <Accordion type="single" collapsible className="sm-faq__acc">
            {D.faq.questions.map((q, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="sm-faq__aitem">
                <AccordionTrigger className="sm-faq__atrigger">
                  <span className="sm-faq__anum" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="sm-faq__aq">{tr2(q.q, isAr)}</span>
                </AccordionTrigger>
                <AccordionContent className="sm-faq__acontent">
                  {answersReady ? (
                    <p className="sm-faq__aans">{/* approved answer */}</p>
                  ) : (
                    <p className="sm-faq__pending">
                      <span className="sm-faq__pendingchip">
                        {tr2(FAQ_PENDING_LABEL, isAr)}
                      </span>
                      <span className="sm-faq__pendingnote">
                        {tr2(FAQ_PENDING_NOTE, isAr)}
                      </span>
                    </p>
                  )}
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

function SmCta() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="sm-cta" aria-labelledby="sm-cta-title">
      <div className="container-site">
        <Reveal className="sm-cta__card">
          <span className="sm-cta__glow sm-cta__glow--1" aria-hidden="true" />
          <span className="sm-cta__glow sm-cta__glow--2" aria-hidden="true" />

          {/* text first in DOM → desktop grid places the artwork at the
              physical left in AR (bookending the hero); mobile re-orders
              the artwork above the text via CSS order (approved mobile
              composition) */}
          <div className="sm-cta__text">
            <h2 id="sm-cta-title" className="sm-cta__title">
              {tr2(D.cta.heading, isAr)}
            </h2>
            <p className="sm-cta__desc">{tr2(D.cta.desc, isAr)}</p>
            <div className="sm-cta__actions">
              <Link href="/contact" className="btn-janus sm-cta__btn">
                <span className="sweep" aria-hidden="true" />
                <Rocket strokeWidth={1.9} aria-hidden="true" />
                <span>{tr2(D.cta.primary, isAr)}</span>
              </Link>
            </div>
          </div>

          <motion.div
            key={reduced ? "settled" : "animated"}
            className="sm-cta__art"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <span className="sm-cta__artglow" aria-hidden="true" />
            {/* page-local copy of the approved CTA artwork (marble profile +
                blue glass shield) — NOT the JANUS logo (brief §03) */}
            <Image
              src="/services/social-media-management/cta/cta-head.png"
              alt={tr2(D.cta.imgAlt, isAr)}
              width={618}
              height={1448}
              sizes="(max-width: 1023px) 240px, 320px"
              className="sm-cta__img"
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- EXPORT */

export function SmPage() {
  return (
    <>
      <SmHero />
      <SmConcept />
      <SmInclude />
      <SmExcel />
      <SmHow />
      <SmWhen />
      <SmPlatforms />
      <SmGains />
      <SmFaq />
      <SmCta />
    </>
  );
}
