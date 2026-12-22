"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Headset,
  Layers,
  Mail,
  MapPin,
  Phone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  siFacebook,
  siInstagram,
  siWhatsapp,
  siX,
  siYoutube,
} from "simple-icons";
import { useLang } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { CONTACT_V2, SOCIALS } from "@/data/contact";
import { ContactForm } from "@/components/contact-form";
import { observeReveal } from "@/lib/reveal-observer";

/* ============================================================
   /contact — complete rebuild (janus-contact-v2, owner prompt §2).

   Hero (--surface-hero + grain + full-bleed masked image) →
   three-column grid (RTL: steps 24% · form 44% · info 32%) →
   shared card styling with dark inner glow. Mobile stacks:
   form → info → steps. Existing route/API/metadata unchanged.
   ============================================================ */

const FEATURE_ICONS: Record<string, LucideIcon> = {
  zap: Zap,
  headset: Headset,
  layers: Layers,
};

const STEP_ICONS: Record<string, LucideIcon> = {
  envelope: Mail,
  headset: Headset,
  layers: Layers,
};

const SOCIAL_PATHS: Record<string, { title: string; path: string }> = {
  /* simple-icons removed LinkedIn (trademark request) — the standard
     glyph path is inlined so the social marks stay filled brand marks. */
  linkedin: {
    title: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.276V1.729C24 .774 23.2 0 22.225 0z",
  },
  youtube: siYoutube,
  instagram: siInstagram,
  x: siX,
  facebook: siFacebook,
};

function SocialGlyph({ d, title }: { d: string; title: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <title>{title}</title>
      <path d={d} />
    </svg>
  );
}

/** Deterministic reduced-motion read (site doctrine, reveal.tsx). */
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

const WhatsAppGlyph = () => <SocialGlyph d={siWhatsapp.path} title="WhatsApp" />;

export function ContactPage({
  prefillService = "",
  prefillPkg = "",
  heroReady = false,
}: {
  prefillService?: string;
  prefillPkg?: string;
  /** server-side existence check for public/assets/contact-hero-*.jpg */
  heroReady?: boolean;
}) {
  const { tr, lang } = useLang();
  const isAr = lang === "ar";
  const reduced = useReducedMotionFixed();
  const isDesktop = useMediaQ("(min-width: 1024px)");

  /* Hero parallax, factor 0.06 (§4.3) — desktop only, never reduced. */
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, (v) => v * 0.06);

  /* Shared reveal for the grid cards (§4.2). */
  const gridRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"));
    const cleanups = [observeReveal(el), ...stops.map(observeReveal)];
    return () => cleanups.forEach((c) => c());
  }, []);

  const H = CONTACT_V2.hero;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* ---------------------------------------------- 2.1 HERO */}
      <section
        ref={heroRef}
        className="cv-hero grain"
        aria-labelledby="cv-hero-title"
      >
        {/* full-bleed theme-split hero art (left 55%) — served from
            public/images/janus/ (internal path, CSP img-src 'self') */}
        {heroReady && (
          <motion.div
            className="cv-hero__media"
            style={reduced || !isDesktop ? undefined : { y: yHero }}
          >
            <picture className="cv-hero__art cv-hero__art--light">
              <img
                src="/images/janus/contact-hero-light.jpg"
                alt={tr(H.imgAlt)}
                width={1672}
                height={941}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="cv-hero__img cv-hero__img--in"
              />
            </picture>
            <picture className="cv-hero__art cv-hero__art--dark">
              <img
                src="/images/janus/contact-hero-dark.jpg"
                alt={tr(H.imgAlt)}
                width={1672}
                height={941}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="cv-hero__img cv-hero__img--in"
              />
            </picture>
          </motion.div>
        )}
        {/* mobile darkening overlay over the 420px hero image (§2.4) */}
        {heroReady && <span className="cv-hero__overlay" aria-hidden="true" />}
        <span className="cv-hero__fade" aria-hidden="true" />

        <div className="container-site cv-hero__inner">
          {/* breadcrumb trail (§2.2): home ← current page — the small
              «تواصل معنا» crumb is NAVIGATION; the h1 below stays the
              page's single heading (round-two §2.3 duplicate fix). */}
          <nav aria-label={tr({ ar: "مسار التنقل", en: "Breadcrumb" })} className="cv-hero__crumb">
            <Link href="/" className="cv-hero__crumb-home">
              {tr(UI.home)}
            </Link>
            <Arrow className="cv-hero__crumb-arrow rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span aria-current="page">{tr(H.breadcrumb)}</span>
          </nav>
          <span className="cv-hero__rule" aria-hidden="true" />

          <h1 id="cv-hero-title" className="cv-hero__title">
            <span className="cv-line-reveal" style={{ ["--line-i" as string]: "0" }}>
              {tr(H.title)}
            </span>
          </h1>

          <p className="cv-hero__desc cv-fade-reveal" style={{ ["--fade-delay" as string]: "360ms" }}>
            {tr(H.desc)}
          </p>

          <ul className="cv-hero__features cv-fade-reveal" style={{ ["--fade-delay" as string]: "480ms" }}>
            {H.features.map((f, i) => {
              const Icon = FEATURE_ICONS[f.icon] ?? Zap;
              return (
                <li key={f.ar} className="cv-hero__feature">
                  <span className="cv-hero__feature-icon" aria-hidden="true">
                    <Icon className="size-4" strokeWidth={2} />
                  </span>
                  <span>{isAr ? f.ar : f.en}</span>
                  {i < H.features.length - 1 && (
                    <span className="cv-hero__feature-sep" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------- 2.2 THREE-COLUMN GRID */}
      <section className="cv-grid-section section-pad" aria-labelledby="cv-grid-title">
        <h2 id="cv-grid-title" className="sr-only">
          {tr(CONTACT_V2.grid.formTitle)}
        </h2>
        <div ref={gridRef} className="container-site cv-grid">
          {/* 2.5 steps — right column (RTL); enter in order 1→2→3 with
              the connecting line drawing between them (§4 contact) */}
          <div className="cv-col cv-col--steps" data-rv>
            <div className="cv-card cv-steps">
              <h3 className="cv-card__title">{tr(CONTACT_V2.grid.stepsTitle)}</h3>
              <ol className="cv-steps__list">
                <span className="cv-steps__line" aria-hidden="true" />
                {CONTACT_V2.steps.map((s, i) => {
                  const Icon = STEP_ICONS[s.icon] ?? Mail;
                  return (
                    <li
                      key={s.title.ar}
                      className="cv-step"
                      style={{ ["--step-i" as string]: String(i) }}
                    >
                      <span className="cv-step__icon" aria-hidden="true">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="cv-step__body">
                        <span className="cv-step__titlerow">
                          <span className="cv-step__num" aria-hidden="true">
                            {i + 1}
                          </span>
                          <span className="cv-step__title">{tr(s.title)}</span>
                        </span>
                        <span className="cv-step__desc">{tr(s.desc)}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* 2.4 form — center column (60ms card stagger, §4 contact) */}
          <div className="cv-col cv-col--form" data-rv style={{ ["--rv-delay" as string]: "60ms" }}>
            <div className="cv-card cv-form-card">
              <h3 className="cv-card__title">{tr(CONTACT_V2.grid.formTitle)}</h3>
              <ContactForm prefillService={prefillService} prefillPkg={prefillPkg} />
            </div>
          </div>

          {/* 2.3 info — left column */}
          <div className="cv-col cv-col--info" data-rv style={{ ["--rv-delay" as string]: "120ms" }}>
            <div className="cv-card cv-info">
              <h3 className="cv-card__title cv-card__title--center">
                {tr(CONTACT_V2.grid.infoTitle)}
              </h3>
              <p className="cv-info__subtitle">{tr(CONTACT_V2.grid.infoSubtitle)}</p>

              <div className="cv-info__rows">
                {/* phone */}
                <a href={CONTACT_V2.rows.phone.href} className="cv-row">
                  <span className="cv-row__icon" aria-hidden="true">
                    <Phone className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="cv-row__body">
                    <span className="cv-row__number" dir="ltr">
                      {CONTACT_V2.rows.phone.number}
                    </span>
                    <span className="cv-row__label">{tr(CONTACT_V2.rows.phone.label)}</span>
                  </span>
                </a>

                {/* whatsapp — highlighted (§2.3) */}
                <a
                  href={CONTACT_V2.rows.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-row cv-row--wa"
                >
                  <span className="cv-row__icon cv-row__icon--wa" aria-hidden="true">
                    <WhatsAppGlyph />
                  </span>
                  <span className="cv-row__body">
                    <span className="cv-row__number" dir="ltr">
                      {CONTACT_V2.rows.whatsapp.number}
                    </span>
                    <span className="cv-row__label cv-row__label--wa">
                      {tr(CONTACT_V2.rows.whatsapp.sub)}
                    </span>
                  </span>
                  <span className="cv-row__ext" aria-hidden="true">
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </span>
                </a>

                {/* location */}
                <div className="cv-row cv-row--static">
                  <span className="cv-row__icon" aria-hidden="true">
                    <MapPin className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="cv-row__body">
                    <span className="cv-row__number cv-row__number--text">
                      {tr(CONTACT_V2.rows.location.text)}
                    </span>
                    <span className="cv-row__label">{tr(CONTACT_V2.rows.location.label)}</span>
                  </span>
                </div>
              </div>

              <hr className="cv-info__divider" />

              <h4 className="cv-info__socials-title">{tr(CONTACT_V2.socials.heading)}</h4>
              {/* dir="ltr" per spec: exact order LinkedIn → YouTube →
                  Instagram → X → Facebook. url:null → visible but
                  NON-CLICKABLE (never href="#", round-two §2.4). */}
              <ul className="cv-socials" dir="ltr">
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cv-social"
                        aria-label={tr(s.label)}
                        title={tr(s.label)}
                      >
                        <SocialGlyph d={SOCIAL_PATHS[s.key].path} title={tr(s.label)} />
                      </a>
                    ) : (
                      /* TODO: official profile URL — enable the link when provided */
                      <span
                        className="cv-social cv-social--disabled"
                        aria-disabled="true"
                        title={tr(s.label)}
                      >
                        <SocialGlyph d={SOCIAL_PATHS[s.key].path} title={tr(s.label)} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
