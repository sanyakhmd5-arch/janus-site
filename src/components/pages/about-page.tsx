"use client";

/* =====================================================================
   JANUS — /about hub page redesign.
   Scope: the About hub ONLY. Story / Mission / Goals child pages, the
   homepage, service pages, and the shared header & footer are untouched.

   Page role (spec): the central introduction to the whole About section —
   hero → Story/Mission/Goals navigation cards → who is JANUS →
   two-perspective philosophy → three pillars → testimonials (honest
   empty state) → final CTA.
   ===================================================================== */

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass, MessageSquare } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/shared/reveal";
import { AmbientGate } from "@/components/shared/cinematic";
import { AboutTestimonials } from "@/components/pages/about-testimonials";
import styles from "@/components/pages/about-page.module.css";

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

const EASE = [0.22, 1, 0.36, 1] as const;

/* =====================================================================
   1 — HERO
   Desktop ≥768: cinematic full-bleed art (artwork LEFT, calm RIGHT) with
   the HTML text in the calm zone. Mobile <768: text first on the theme
   background, then the dedicated vertical artwork (faces fully visible).
   Theme-split <picture> pairs follow the site's Graphic-Design pattern;
   the hidden pair is lazy so only ONE hero asset loads in the default
   state (the visible pair is eager + high priority = LCP).
   ===================================================================== */

function Hero() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotionDeterministic();

  const discover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("who");
    if (!el) return;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", "#who");
  };

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      {/* LIGHT hero media — one <picture> per theme (eager, GD pattern); media sources select
          desktop cover vs the dedicated vertical mobile art. Desktop: it is
          the absolute full-bleed background (artwork LEFT / calm RIGHT).
          Mobile: it is an in-flow block BELOW the text (order 3) at its
          natural ratio — both sculpture faces stay fully visible. The hidden
          Both pairs are eager (approved GD pattern) — Chromium deadlocks on
          lazy imgs inside display:none pictures during warm reloads. Media
          sources still limit each pair to its device variant. */}
      <picture className={`${styles.heroMedia} dark:hidden`}>
        <source
          media="(min-width: 768px)"
          srcSet="/images/about/about-hero-light.webp"
          type="image/webp"
        />
        <source
          media="(max-width: 767px)"
          srcSet="/images/about/about-hero-mobile-light.webp"
          type="image/webp"
        />
        <img
          src="/images/about/about-hero-mobile-light.webp"
          alt=""
          width={1122}
          height={1402}
          decoding="async"
        />
      </picture>
      {/* DARK hero pair (site default theme) — eager + high priority (LCP) */}
      <picture className={`${styles.heroMedia} hidden dark:block`}>
        <source
          media="(min-width: 768px)"
          srcSet="/images/about/about-hero-dark.webp"
          type="image/webp"
        />
        <source
          media="(max-width: 767px)"
          srcSet="/images/about/about-hero-mobile-dark.webp"
          type="image/webp"
        />
        <img
          src="/images/about/about-hero-mobile-dark.webp"
          alt=""
          width={1122}
          height={1402}
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      {/* gentle readability veil (dark theme, desktop only, text side) */}
      <span className={styles.heroScrim} aria-hidden="true" />
      {/* subtle ambient light drift (desktop only) */}
      <span className={styles.heroAmbient} aria-hidden="true" />
      {/* janus-v3 — /about hero identity: a slow halo orbit ring,
          in-view gated, still under reduced motion */}
      <AmbientGate className="jv3-orbit pointer-events-none absolute inset-0 z-[2] max-md:hidden" />
      {/* bottom blend into the next section (desktop only) */}
      <span className={styles.heroBlend} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <motion.p className={styles.heroKicker} {...fade(0.05)}>
            {tr({ ar: "عن JANUS", en: "About JANUS" })}
          </motion.p>

          {/* janus-v3 — /about hero sequence: line 1 sharpens through the
              lens (blur + scale), line 2 rises out of a curtain mask */}
          <h1 id="about-hero-title" className={styles.heroTitle}>
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, scale: 1.03, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.14, ease: EASE }}
            >
              {tr({ ar: "منظوران..", en: "Two Perspectives." })}
            </motion.span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay: 0.26, ease: EASE }}
              >
                <span className={styles.hl}>
                  {tr({ ar: "اتجاه واحد", en: "One Direction." })}
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p className={styles.heroDesc} {...fade(0.34)}>
            {tr({
              ar: "وكالة رقمية متكاملة تجمع بين التقنية والتسويق والإبداع، لتحويل الأفكار إلى حلول رقمية تصنع قيمة حقيقية وتدعم نمو الأعمال في العالم الرقمي.",
              en: "A fully integrated digital agency bringing together technology, marketing, and creativity to transform ideas into digital solutions that create real value and support business growth in the digital world.",
            })}
          </motion.p>

          <motion.div className={styles.heroCta} {...fade(0.46)}>
            <a href="#who" onClick={discover} className="btn-janus">
              <Compass strokeWidth={1.75} aria-hidden />
              {tr({ ar: "اكتشف JANUS", en: "Discover JANUS" })}
            </a>
            <Link href="/contact" className="btn-janus-ghost">
              <MessageSquare strokeWidth={1.75} aria-hidden />
              {tr({ ar: "تواصل معنا", en: "Contact Us" })}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   2 — STORY / MISSION / GOALS navigation cards
   ===================================================================== */

const NAV_CARDS = [
  {
    href: "/about/story",
    img: "/images/about/about-story-alpha.png",
    title: { ar: "قصتنا", en: "Our Story" },
    desc: {
      ar: "حكاية الاسم وفلسفة يانوس",
      en: "The story behind the JANUS name and philosophy.",
    },
    alt: {
      ar: "رمز بصري توضيحي لقسم قصتنا",
      en: "Illustrative artwork for the Our Story section",
    },
  },
  {
    href: "/about/mission",
    img: "/images/about/about-mission-alpha.png",
    title: { ar: "رسالتنا", en: "Our Mission" },
    desc: {
      ar: "الهدف الذي نعمل من أجله",
      en: "The purpose that guides everything we do.",
    },
    alt: {
      ar: "رمز بصري توضيحي لقسم رسالتنا",
      en: "Illustrative artwork for the Our Mission section",
    },
  },
  {
    href: "/about/goals",
    img: "/images/about/about-goals-alpha.png",
    title: { ar: "أهدافنا", en: "Our Goals" },
    desc: {
      ar: "رؤيتنا لتطوير أعمالك مستقبلًا",
      en: "Our vision for developing your business in the future.",
    },
    alt: {
      ar: "رمز بصري توضيحي لقسم أهدافنا",
      en: "Illustrative artwork for the Our Goals section",
    },
  },
] as const;

function NavCards() {
  const { tr } = useLang();
  return (
    <section className={styles.navSection} aria-label={tr({ ar: "أقسام عن JANUS", en: "About JANUS sections" })}>
      <div className="container-site">
        <div className={styles.navGrid}>
          {NAV_CARDS.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.08} className="h-full">
              <Link href={c.href} className={styles.navCard}>
                <span className={styles.navCard__fig}>
                  <Image
                    src={c.img}
                    alt={tr(c.alt)}
                    width={1254}
                    height={1254}
                    sizes="(max-width: 1023px) 110px, 220px"
                  />
                </span>
                <span className={styles.navCard__body}>
                  <h3 className={styles.navCard__title}>{tr(c.title)}</h3>
                  <p className={styles.navCard__desc}>{tr(c.desc)}</p>
                </span>
                <span className={styles.navCard__arrow}>
                  {tr({ ar: "استكشف", en: "Explore" })}
                  <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={2} aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   3 — WHO IS JANUS (id="who")
   ===================================================================== */

function WhoIsJanus() {
  const { tr } = useLang();
  return (
    <section id="who" className={styles.who} aria-labelledby="about-who-title">
      <div className="container-site">
        <div className={styles.whoGrid}>
          <div className={styles.whoText}>
            <Reveal>
              <span className={`kicker ${styles.kicker}`}>
                {tr({ ar: "من نحن", en: "Who We Are" })}
              </span>
              <h2 id="about-who-title" className={styles.whoTitle}>
                {tr({ ar: "من هي JANUS؟", en: "Who Is JANUS?" })}
              </h2>
              <p className={styles.whoDesc}>
                {tr({
                  ar: "وكالة رقمية متكاملة، نساعد العلامات التجارية والمشروعات على بناء حضور رقمي قوي، وتطوير هويتها، والوصول إلى جمهورها بطريقة أوضح وأكثر فاعلية.",
                  en: "JANUS is a fully integrated digital agency that helps brands and businesses build a strong digital presence, develop their identity, and connect with their audiences in a clearer and more effective way.",
                })}
              </p>
              <span className={styles.whoRule} aria-hidden />
            </Reveal>
          </div>
          <Reveal delay={0.12} className={styles.whoFig}>
            {/* Illustrative digital workspace — not a JANUS office photo. */}
            <Image
              src="/images/about/about-who-alpha.png"
              alt={tr({
                ar: "مشهد توضيحي لمساحة عمل رقمية بأسلوب ثلاثي الأبعاد",
                en: "Illustrative 3D-style digital workspace scene",
              })}
              width={1536}
              height={1024}
              sizes="(max-width: 1023px) 92vw, 46vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   4 — THE JANUS PHILOSOPHY — two perspectives around the sculpture
   ===================================================================== */

function Philosophy() {
  const { tr } = useLang();
  return (
    <section className={styles.philosophy} aria-labelledby="about-philosophy-title">
      <div className="container-site">
        <div className={styles.sectionHead}>
          <Reveal>
            <span className={`kicker ${styles.kicker}`}>
              {tr({ ar: "فلسفتنا", en: "Our Philosophy" })}
            </span>
            <h2 id="about-philosophy-title" className={styles.h2}>
              {tr({ ar: "فلسفة JANUS", en: "The JANUS Philosophy" })}
            </h2>
            <p className={styles.sectionIntro}>
              {tr({
                ar: "نؤمن بأن لنجاح أي مشروع يبدأ من النظر إليه من أكثر من زاوية، ثم جمع هذه الرؤى في اتجاه واحد واضح.",
                en: "We believe that the success of any project begins with seeing it from more than one perspective, then bringing those insights together into one clear direction.",
              })}
            </p>
          </Reveal>
        </div>

        <div className={styles.philoGrid}>
          {/* Your Perspective — start side (right in RTL) */}
          <Reveal className={styles.philoSide}>
            <div>
              <span className={styles.philoSideTag}>
                {tr({ ar: "المنظور الأول", en: "First perspective" })}
              </span>
              <h3 className={styles.philoSideTitle}>
                {tr({ ar: "منظورك أنت", en: "Your Perspective" })}
              </h3>
              <p className={styles.philoSideDesc}>
                {tr({
                  ar: "فكرة مشروعك، أهدافك، وقيمتك ما تقدمه.",
                  en: "Your project idea, your goals, and the value you offer.",
                })}
              </p>
            </div>
          </Reveal>

          {/* Two-faced sculpture — visual focal point (first on mobile) */}
          <Reveal delay={0.08} className={styles.philoCol}>
            <figure className={styles.philoFigure}>
              <Image
                src="/images/about/about-philosophy-alpha.png"
                alt={tr({
                  ar: "تمثال يانوس ذو الوجهين بين منظورين متكاملين",
                  en: "Two-faced Janus sculpture between two complementary perspectives",
                })}
                width={1536}
                height={1024}
                sizes="(max-width: 1023px) 86vw, 380px"
              />
              {/* small circular HTML plus — never part of the image */}
              <span className={styles.philoPlus} aria-hidden>
                +
              </span>
            </figure>
          </Reveal>

          {/* Audience Perspective — end side (left in RTL) */}
          <Reveal delay={0.16} className={styles.philoSide}>
            <div>
              <span className={styles.philoSideTag}>
                {tr({ ar: "المنظور الثاني", en: "Second perspective" })}
              </span>
              <h3 className={styles.philoSideTitle}>
                {tr({ ar: "منظور الجمهور", en: "Audience Perspective" })}
              </h3>
              <p className={styles.philoSideDesc}>
                {tr({
                  ar: "كيف يرى جمهورك علامتك وما الذي يجذبه؟",
                  en: "How does your audience see your brand, and what attracts them?",
                })}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   5 — OUR THREE PILLARS — Technology / Marketing / Creativity
   ===================================================================== */

const PILLARS = [
  {
    img: "/images/about/about-tech-alpha.png",
    title: { ar: "التقنية", en: "Technology" },
    desc: {
      ar: "تصميم وتطوير المواقع والأنظمة",
      en: "Website and system design & development",
    },
    alt: {
      ar: "رمز بصري توضيحي لركن التقنية",
      en: "Illustrative artwork for the Technology pillar",
    },
  },
  {
    img: "/images/about/about-marketing-alpha.png",
    title: { ar: "التسويق", en: "Marketing" },
    desc: {
      ar: "التسويق الرقمي ونمو الأعمال",
      en: "Digital marketing and business growth",
    },
    alt: {
      ar: "رمز بصري توضيحي لركن التسويق",
      en: "Illustrative artwork for the Marketing pillar",
    },
  },
  {
    img: "/images/about/about-creative-alpha.png",
    title: { ar: "الإبداع", en: "Creativity" },
    desc: {
      ar: "صناعة المحتوى والإنتاج الإعلامي",
      en: "Content creation and media production",
    },
    alt: {
      ar: "رمز بصري توضيحي لركن الإبداع",
      en: "Illustrative artwork for the Creativity pillar",
    },
  },
] as const;

function Pillars() {
  const { tr } = useLang();
  return (
    <section className={styles.pillars} aria-labelledby="about-pillars-title">
      <div className="container-site">
        <div className={styles.sectionHead}>
          <Reveal>
            <span className={`kicker ${styles.kicker}`}>
              {tr({ ar: "ركائزنا", en: "Our Pillars" })}
            </span>
            <h2 id="about-pillars-title" className={styles.h2}>
              {tr({ ar: "ركائز عملنا", en: "Our Three Pillars" })}
            </h2>
            <p className={styles.sectionIntro}>
              {tr({
                ar: "نقدم حلولًا متكاملة تجمع بين ثلاث ركائز رئيسية لتحقيق نمو متوازن ومستدام.",
                en: "We provide integrated solutions built around three essential pillars to support balanced and sustainable growth.",
              })}
            </p>
          </Reveal>
        </div>

        <div className={styles.pillarsGrid}>
          {PILLARS.map((p, i) => (
            <Reveal key={p.title.ar} delay={0.08 + i * 0.08} className="h-full">
              <div className={styles.pillarCard}>
                <span className={styles.pillarCard__fig}>
                  <Image
                    src={p.img}
                    alt={tr(p.alt)}
                    width={1536}
                    height={1024}
                    sizes="(max-width: 639px) 84vw, 280px"
                  />
                </span>
                <h3 className={styles.pillarCard__title}>{tr(p.title)}</h3>
                <p className={styles.pillarCard__desc}>{tr(p.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   7 — FINAL CTA — calm spacious closer
   ===================================================================== */

function FinalCta() {
  const { tr } = useLang();
  return (
    <section className={styles.cta} aria-labelledby="about-cta-title">
      <div className="container-site">
        <div className={styles.ctaBox}>
          <div className={styles.ctaText}>
            <Reveal>
              <span className={`kicker ${styles.kicker}`}>
                {tr({ ar: "الخطوة التالية", en: "Next Step" })}
              </span>
              <h2 id="about-cta-title" className={styles.ctaTitle}>
                {tr({
                  ar: "لنبدأ رحلتك الرقمية معًا",
                  en: "Let's Begin Your Digital Journey Together",
                })}
              </h2>
              <p className={styles.ctaDesc}>
                {tr({
                  ar: "اكتشف قصتنا، رسالتنا وأهدافنا، وتعرف على فلسفة العمل داخل JANUS.",
                  en: "Explore our story, mission, and goals, and discover the philosophy behind the way JANUS works.",
                })}
              </p>
              <div className={styles.ctaBtns}>
                <Link href="/contact" className="btn-janus">
                  <span className="sweep" aria-hidden />
                  {tr({ ar: "ابدأ مشروعك الآن", en: "Start Your Project Now" })}
                  <ArrowRight className="rtl:rotate-180" strokeWidth={1.75} aria-hidden />
                </Link>
                <Link href="/services" className="btn-janus-ghost">
                  {tr({ ar: "جميع خدماتنا", en: "Explore All Services" })}
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} className={styles.ctaFig}>
            <Image
              src="/images/about/about-cta-alpha.png"
              alt={tr({
                ar: "بوابة معمارية مضيئة ترمز إلى بداية الشراكة",
                en: "Glowing architectural portal symbolizing the start of a partnership",
              })}
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 88vw, 42vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   Page assembly
   ===================================================================== */

export function AboutPage() {
  return (
    <div className={`janus-about ${styles.root}`}>
      <Hero />
      <NavCards />
      <WhoIsJanus />
      <Philosophy />
      <Pillars />
      <AboutTestimonials />
      <FinalCta />
    </div>
  );
}
