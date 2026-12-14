"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { GD_PAGE, GD_CONSULT_URL } from "@/data/services/gd-page";
import { UI } from "@/data/ui";
import { Reveal, MaskedLines } from "@/components/shared/reveal";
import { GdServices, GdPortfolio, GdCapabilities } from "./gd-sections";
import { GdUseCases, GdWorkflow, GdWhy, GdFaq, GdCta } from "./gd-flow";
import styles from "./gd-page.module.css";

/* Deterministic reduced-motion read (project convention — see reveal.tsx). */
function useReducedMotionDeterministic() {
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

/* ==================================================================
   Section 1 — Hero: full-screen cinematic background (Task GD-53).
   Desktop ≥768: artwork LEFT + calm dark RIGHT — the text block
   (≈480px) sits on the dark side (RTL start side; same right side in
   LTR). Mobile <768: artwork TOP + empty dark lower half — the text
   is bottom-anchored over it. Copy, kicker, title, desc and both CTAs
   are unchanged.
   ================================================================== */

/** Masked cinematic line reveal with gradient ink on the keyword line. */
function GdHeroTitle() {
  const { tr } = useLang();
  const reduced = useReducedMotionDeterministic();
  const lines = tr(GD_PAGE.heroTitleLines);
  return (
    <h1 id="gd-hero-title" data-gd="hero-title" className={styles.gdHero__title}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.09em] -mb-[0.09em]">
          <motion.span
            className={`block ${line.hl ? styles.hl : ""}`}
            initial={reduced ? false : { y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, delay: 0.1 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  const { tr, lang } = useLang();

  return (
    <section data-gd="hero" className={`grain relative overflow-hidden ${styles.gdHero}`} aria-labelledby="gd-hero-title">
      {/* Full-screen background — theme-split art direction (Task GD-54).
          LIGHT: dedicated daylight renders (webp + jpg fallback), no dark
          scrim — navy ink sits on the baked-in pale zone. DARK: the approved
          dark pair, byte-identical behavior. Both eager (LCP). Desktop ≥768:
          artwork left / calm right. Mobile: artwork top / calm lower half. */}
      <picture className={`${styles.gdHero__bg} dark:hidden`} aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/services/graphic-design/hero/hero-bg-desktop-light.webp" type="image/webp" />
        <source media="(min-width: 768px)" srcSet="/services/graphic-design/hero/hero-bg-desktop-light.jpg" />
        <source media="(max-width: 767px)" srcSet="/services/graphic-design/hero/hero-bg-mobile-light.webp" type="image/webp" />
        <img
          src="/services/graphic-design/hero/hero-bg-mobile-light.jpg"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          data-gd="hero-bg-light"
        />
      </picture>
      <picture className={`${styles.gdHero__bg} hidden dark:block`} aria-hidden="true">
        <source media="(min-width: 768px)" srcSet="/services/graphic-design/hero/hero-bg-desktop.webp" />
        <img
          src="/services/graphic-design/hero/hero-bg-mobile.webp"
          alt=""
          width={900}
          height={1600}
          fetchPriority="high"
          data-gd="hero-bg"
        />
      </picture>
      {/* readability scrim — DARK theme keeps the approved gradients (the
          light theme removes the dark overlay entirely; a pale wash only
          guarantees the 4.5:1 calm zone where cover-crop geometry demands) */}
      <span className={`${styles.gdHero__scrim} hidden dark:block`} aria-hidden="true" />
      <span className={`${styles.gdHero__scrimLight} dark:hidden`} aria-hidden="true" />

      <div className={`container-site ${styles.gdHero__inner}`}>
        <div className={styles.gdHero__content} data-gd="hero-content">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.gdHero__crumb}
            aria-label="Breadcrumb"
          >
            <span className="flex items-center gap-2"><Link href="/" className="transition-colors hover:text-gold">{tr(UI.home)}</Link></span>
            <ChevronLeft className="size-3 rtl:rotate-180" strokeWidth={2} />
            <span className="flex items-center gap-2"><Link href="/services" className="transition-colors hover:text-gold">{tr(UI.services)}</Link></span>
            <ChevronLeft className="size-3 rtl:rotate-180" strokeWidth={2} />
            <span className={styles.gdHero__crumbHere}>{lang === "ar" ? "التصميم الجرافيكي" : "Graphic Design"}</span>
          </motion.nav>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.06 }}>
            <span className={`kicker ${styles.gdKicker} ${styles.gdHero__kicker}`}>{tr(GD_PAGE.heroKicker)}</span>
          </motion.div>
          <div style={{ marginTop: 14 }}>
            <GdHeroTitle />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className={styles.gdHero__desc}
            data-gd="hero-desc"
          >
            {tr(GD_PAGE.heroDesc)}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.54 }}
            className={styles.gdHero__cta}
            data-gd="hero-cta"
          >
            <Link href="/contact" className="btn-janus">
              <span className="sweep" aria-hidden />
              {tr(GD_PAGE.heroCta)}
              <ArrowRight className="rtl:rotate-180" strokeWidth={1.75} aria-hidden />
            </Link>
            <a href={GD_CONSULT_URL} target="_blank" rel="noopener noreferrer" className="btn-janus-ghost">
              <MessageSquare strokeWidth={1.75} aria-hidden />
              {tr(GD_PAGE.heroCta2)}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 2 — Philosophy of Design: one integrated editorial card.
   Desktop: image (46%) + text (54%). Mobile: image first, then the
   content, inside one cohesive composition.
   ================================================================== */
function Intro() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-intro-title">
      <div className="container-site">
        <Reveal className={styles.gdIntro__card}>
          <div className={styles.gdIntro__media}>
            <Image
              src="/services/graphic-design/introduction/intro-studio.webp"
              alt={tr(GD_PAGE.introImageAlt)}
              width={1344}
              height={768}
              sizes="(max-width: 899px) 92vw, 46vw"
            />
          </div>
          <div className={styles.gdIntro__text}>
            <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.introKicker)}</span>
            <h2 id="gd-intro-title" className={styles.gdH2}>{tr(GD_PAGE.introTitle)}</h2>
            <span className={styles.gdIntro__rule} aria-hidden />
            <div>
              {GD_PAGE.introParagraphs.ar.map((_, i) => (
                <Reveal key={i} delay={0.1 + i * 0.06}>
                  <p className={styles.gdIntro__p}>{tr(GD_PAGE.introParagraphs)[i]}</p>
                </Reveal>
              ))}
            </div>
            <div className={styles.gdIntro__marks}>
              <span className={styles.gdIntro__mark}>{tr({ ar: "لغة بصرية موحدة", en: "One visual language" })}</span>
              <span className={styles.gdIntro__mark}>{tr({ ar: "جمال + وظيفة + اتساق", en: "Beauty + function + consistency" })}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Page assembly — ten blocks in the approved order.
------------------------------------------------------------------ */
export function GdPage() {
  return (
    <div className="gd-page">
      <Hero />
      <Intro />
      <GdServices />
      <GdPortfolio />
      <GdCapabilities />
      <GdUseCases />
      <GdWorkflow />
      <GdWhy />
      <GdFaq />
      <GdCta />
    </div>
  );
}
