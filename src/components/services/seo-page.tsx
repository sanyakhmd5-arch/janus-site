"use client";

/**
 * /services/seo — Task-52 refinement over the Task-46-FINAL baseline.
 * Ten sections: Hero · Description · What We Offer · SEO Areas · Methodology ·
 * Performance · Why JANUS · Beyond Visibility · FAQ · Final CTA.
 * Styling: namespaced `.seo-*` suite in globals.css (light = ivory daytime
 * design, dark = navy cinematic — independently designed, never an inversion).
 * Hero: desktop side-by-side (visual left, text right); MOBILE = art-directed
 * 3-zone stack (full-width visual → content → CTA — Task-52 §05).
 * Networks: two distinct personalities — process (octagon technical hub,
 * elbow connectors, square nodes) & brand (luminous medallion, sweeping
 * arcs, glowing round nodes) — both keep the connected mobile composition.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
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
import { JanusEmblem } from "@/components/janus/emblem";
import { ClickVideo } from "@/components/shared/click-video";
import { SEO_PAGE as D, SEO_WHATSAPP } from "@/data/services/seo-page";
import {
  Search,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  TrendingUp,
  LineChart,
  FileText,
  Gauge,
  Target,
  MousePointerClick,
  Users,
  Award,
  Layers,
  RefreshCw,
  KeyRound,
  ClipboardList,
  Rocket,
  MessagesSquare,
  Compass,
  Eye,
  Handshake,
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

/** Section heading block (kicker-less, per brief: clear heading + sub). */
function SectionHead({
  title,
  sub,
  id,
}: {
  title: string;
  sub?: string;
  id?: string;
}) {
  return (
    <Reveal className="seo-head">
      <h2 id={id} className="seo-head__title">
        {title}
      </h2>
      {sub ? <p className="seo-head__sub">{sub}</p> : null}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- 1 HERO */

function HeroTitle() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const lines = tr2(D.hero.titleLines, isAr);
  const hl = tr2(D.hero.hl, isAr);
  const ease = [0.22, 1, 0.36, 1] as const;

  const renderLine = (line: string, i: number) => {
    const idx = line.indexOf(hl);
    if (idx >= 0) {
      return (
        <>
          {line.slice(0, idx)}
          <span className="seo-hero__hl">{hl}</span>
          {line.slice(idx + hl.length)}
        </>
      );
    }
    return line;
  };

  return (
    <h1 className="seo-hero__title">
      {lines.map((line, i) => (
        <span key={i} className="seo-hero__line">
          <motion.span
            className="seo-hero__linein"
            initial={reduced ? false : { y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, delay: 0.18 + i * 0.14, ease }}
          >
            {renderLine(line, i)}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function SeoHero() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, -44]);

  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="seo-hero" ref={heroRef}>
      {/* subtle technology background: grid + waves + thin net + particles */}
      <div className="seo-hero__bg" aria-hidden="true">
        <div className="seo-hero__gridlines" />
        <svg className="seo-hero__waves" viewBox="0 0 1440 560" preserveAspectRatio="none" fill="none">
          <path d="M-60 430 C 260 350 420 480 720 420 C 1010 364 1180 470 1500 392" />
          <path d="M-60 480 C 280 408 460 522 760 466 C 1040 414 1220 508 1500 446" opacity="0.55" />
          <path d="M-60 520 C 300 458 500 556 800 508 C 1070 466 1260 540 1500 496" opacity="0.3" />
        </svg>
        <svg className="seo-hero__net" viewBox="0 0 560 560" fill="none">
          <path d="M60 120 L200 210 L330 120 L470 230" />
          <path d="M110 400 L240 320 L390 420 L500 330" opacity="0.5" />
          <path d="M200 210 L240 320" opacity="0.4" />
          <path d="M330 120 L390 420" opacity="0.22" />
          <circle cx="60" cy="120" r="2.4" />
          <circle cx="470" cy="230" r="2.4" />
          <circle cx="110" cy="400" r="2" opacity="0.6" />
          <circle cx="500" cy="330" r="2" opacity="0.6" />
        </svg>
        <span className="seo-hero__p seo-hero__p--1" />
        <span className="seo-hero__p seo-hero__p--2" />
        <span className="seo-hero__p seo-hero__p--3" />
      </div>

      <div className="container-site seo-hero__grid">
        <motion.div className="seo-hero__text">
          <motion.nav
            className="seo-breadcrumb"
            aria-label="Breadcrumb"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Link href="/">{isAr ? "الرئيسية" : "Home"}</Link>
            <ChevronLeft className="seo-breadcrumb__sep" strokeWidth={2} aria-hidden="true" />
            <Link href="/services">{isAr ? "الخدمات" : "Services"}</Link>
            <ChevronLeft className="seo-breadcrumb__sep" strokeWidth={2} aria-hidden="true" />
            <span className="seo-breadcrumb__cur">{isAr ? "تحسين محركات البحث" : "SEO"}</span>
          </motion.nav>
          <motion.p
            className="seo-hero__kicker"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <span className="seo-hero__dash" aria-hidden="true" />
            {tr2(D.hero.kicker, isAr)}
          </motion.p>
          <HeroTitle />
          <motion.p
            className="seo-hero__desc"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            {tr2(D.hero.desc, isAr)}
          </motion.p>
          <motion.div
            className="seo-hero__cta"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72 }}
          >
            <Link href="/contact" className="btn-janus seo-hero__ctabtn">
              <Arrow className="seo-hero__ctaicon" strokeWidth={2.2} aria-hidden="true" />
              <span>{tr2(D.hero.ctaPrimary, isAr)}</span>
            </Link>
            <a
              href={SEO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-janus-ghost seo-hero__ctabtn seo-hero__ctabtn--ghost"
            >
              <MessageSquare className="seo-hero__ctaicon" strokeWidth={2} aria-hidden="true" />
              <span>{tr2(D.hero.ctaSecondary, isAr)}</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="seo-hero__visualwrap"
          style={reduced ? undefined : { y: yVisual }}
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.figure
            className="seo-stage"
            initial={reduced ? false : { clipPath: "inset(10% 7% 14% 7%)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="seo-stage__beam" aria-hidden="true" />
            <span className="seo-stage__mainpair">
              <Image
                src="/services/seo/hero/main.webp"
                alt={tr2(D.hero.imgAlt, isAr)}
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 620px"
                className="seo-stage__main seo-stage__main--dark"
              />
              <Image
                src="/services/seo/hero/main-light.webp"
                alt=""
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 620px"
                className="seo-stage__main seo-stage__main--light"
              />
            </span>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 2 DESCRIPTION */

function SeoDescription() {
  const { isAr } = useLang();
  const paragraphs = tr2(D.desc.paragraphs, isAr);
  return (
    <section className="seo-desc">
      <div className="container-site">
        <Reveal className="seo-desc__card">
          <div className="seo-desc__media">
            <Image
              src="/services/seo/service-description/specialist.webp"
              alt={tr2(D.desc.imgAlt, isAr)}
              width={1344}
              height={897}
              sizes="(max-width: 1023px) 92vw, 520px"
              className="seo-desc__img seo-desc__img--dark"
            />
            <Image
              src="/services/seo/service-description/specialist-light.webp"
              alt=""
              width={1344}
              height={897}
              sizes="(max-width: 1023px) 92vw, 520px"
              className="seo-desc__img seo-desc__img--light"
            />
          </div>
          <div className="seo-desc__body">
            <h2 className="seo-desc__title">{tr2(D.desc.heading, isAr)}</h2>
            <div className="seo-desc__rule" aria-hidden="true" />
            {paragraphs.map((p, i) => (
              <p key={i} className="seo-desc__p">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- 3 PROVIDES */

const PROVIDE_ICONS = [Search, Gauge, FileText, TrendingUp];

function SeoProvides() {
  const { isAr } = useLang();
  return (
    <section className="seo-prov">
      <div className="container-site">
        <SectionHead title={tr2(D.provides.heading, isAr)} sub={tr2(D.provides.desc, isAr)} />
        <div className="seo-prov__grid">
          {D.provides.cards.map((c, i) => {
            const Icon = PROVIDE_ICONS[i % PROVIDE_ICONS.length];
            return (
              <Reveal key={i} delay={i * 0.08}>
                <article className="seo-prov__card">
                  <div className="seo-prov__art">
                    <Image
                      src={c.img}
                      alt={tr2(c.alt, isAr)}
                      width={1344}
                      height={768}
                      sizes="(max-width: 639px) 92vw, (max-width: 1279px) 46vw, 300px"
                      className="seo-prov__img"
                    />
                    <span className="seo-prov__chip" aria-hidden="true">
                      <Icon strokeWidth={2} />
                    </span>
                  </div>
                  <h3 className="seo-prov__title">{tr2(c.title, isAr)}</h3>
                  <p className="seo-prov__sub">{tr2(c.desc, isAr)}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 4 FIELDS */

function SeoFields() {
  const { isAr } = useLang();
  const [open, setOpen] = useState<string>("item-0");
  const activeIdx = open ? Number(open.split("-")[1]) : -1;
  const activeImg = activeIdx >= 0 ? D.fields.areas[activeIdx].img : "/services/seo/seo-fields/intro.webp";

  return (
    <section className="seo-fields">
      <div className="container-site">
        <SectionHead title={tr2(D.fields.heading, isAr)} sub={tr2(D.fields.desc, isAr)} />
        <div className="seo-fields__layout">
          <Accordion
            type="single"
            collapsible
            value={open}
            onValueChange={(v) => setOpen(v)}
            className="seo-fields__acc"
          >
            {D.fields.areas.map((a, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="seo-fields__item">
                <AccordionTrigger className="seo-fields__trigger">
                  <span className="seo-fields__row">
                    <span className="seo-fields__term">{a.term}</span>
                    <span className="seo-fields__t">{tr2(a.title, isAr)}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="seo-fields__content">
                  <p className="seo-fields__p">{tr2(a.desc, isAr)}</p>
                  <div className="seo-fields__imgbox">
                    <Image
                      src={a.img}
                      alt={`${a.term} — ${tr2(a.title, isAr)}`}
                      width={1672}
                      height={941}
                      sizes="(max-width: 1023px) 92vw, 560px"
                      className="seo-fields__img"
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="seo-fields__photo" aria-hidden="false">
            <div className="seo-fields__photoframe">
              <Image
                key={activeImg}
                src={activeImg}
                alt={activeIdx >= 0 ? D.fields.areas[activeIdx].term : tr2(D.fields.introAlt, isAr)}
                width={1672}
                height={941}
                sizes="(max-width: 1023px) 0px, 520px"
                className="seo-fields__photoimg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- 5 NETWORK SECTION */

/** Connected-network layouts for the two centre-hub sections.
 *  Two DISTINCT personalities (never identical twins):
 *  - variant="process" (كيف نعمل على تطوير موقعك؟) — process-centered network:
 *    chamfered elbow connectors, square technical nodes, brisk stroke draw,
 *    official JANUS master logo hub + SEO wordbadge.
 *  - variant="brand" (لماذا تختار جانوس؟) — brand-centered network:
 *    wide sweeping bezier arcs, gradient luminous strokes, round glowing
 *    nodes, soft draw, official JANUS master logo hub.
 *  Desktop: 3+3 cards around the centre with SVG connectors behind the
 *  cards. Mobile: the centre stays BETWEEN two 3-card mini-columns (grid
 *  `1fr clamp(76px,18vw,130px) 1fr`) — never a flat list. Draw + node
 *  activation start only when the network scrolls into view. The hub logo
 *  floats directly on the section background — no tile or frame. */

const NET_DESK_NODES = [
  { x: 330, y: 108 },
  { x: 330, y: 310 },
  { x: 330, y: 512 },
  { x: 670, y: 108 },
  { x: 670, y: 310 },
  { x: 670, y: 512 },
];
const NET_DESK_SLOTS = [1, 0, 2, 1, 0, 2]; /* hub-out activation order */
const NET_MOB_NODES = [
  { x: 96, y: 128 },
  { x: 96, y: 326 },
  { x: 96, y: 524 },
  { x: 296, y: 128 },
  { x: 296, y: 326 },
  { x: 296, y: 524 },
];
const NET_MOB_SLOTS = [1, 0, 2, 1, 0, 2];
/* adaptive compact network (≤400px): hub on top, two card columns below —
 * anchors at the inner-top corners of the six cards (symmetric in RTL/LTR);
 * calibrated from rendered fractions at 320/375 (hub bottom ≈26%, card
 * rows ≈28%/54%/81%, channel edges ≈48%/52% of width) */
const NET_XS_NODES = [
  { x: 187, y: 196 },
  { x: 187, y: 378 },
  { x: 187, y: 567 },
  { x: 203, y: 196 },
  { x: 203, y: 378 },
  { x: 203, y: 567 },
];
const NET_XS_SLOTS = [1, 0, 2, 1, 0, 2];

function NetworkSection({
  id,
  title,
  sub,
  variant,
  centre,
  compactCentre,
  items,
  icons,
}: {
  id?: string;
  title: string;
  sub: string;
  variant: "process" | "brand";
  centre: ReactNode;
  compactCentre: ReactNode;
  items: { title: string; desc: string }[];
  icons: typeof Search[];
}) {
  const left = items.slice(0, 3);
  const right = items.slice(3, 6);
  const IconFor = (i: number) => icons[i % icons.length];
  const isProcess = variant === "process";

  /* start the draw/node sequence only when scrolled into view;
   * environments without IntersectionObserver render fully visible */
  const wrapRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(() =>
    typeof window !== "undefined" && !("IntersectionObserver" in window),
  );
  useEffect(() => {
    if (live) return;
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLive(true);
          io.disconnect();
        }
      },
      { rootMargin: "-10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  /* same card/hub anchors for both variants — different path character */
  const deskPaths = isProcess
    ? [
        "M438 150 L404 150 L392 138 L392 120 L380 108 L330 108",
        "M438 310 L330 310",
        "M438 470 L404 470 L392 482 L392 500 L380 512 L330 512",
        "M562 150 L596 150 L608 138 L608 120 L620 108 L670 108",
        "M562 310 L670 310",
        "M562 470 L596 470 L608 482 L608 500 L620 512 L670 512",
      ]
    : [
        "M438 150 C 366 150 360 78 330 108",
        "M438 310 C 366 252 362 368 330 310",
        "M438 470 C 366 470 360 542 330 512",
        "M562 150 C 634 150 640 78 670 108",
        "M562 310 C 634 252 638 368 670 310",
        "M562 470 C 634 470 640 542 670 512",
      ];
  const mobPaths = isProcess
    ? [
        /* starts pulled to x=167/223 so the connectors meet the transparent
         * logo's edge zone instead of running beneath it (the old opaque
         * disc used to mask the centre) */
        "M167 318 L160 318 L148 306 L148 140 L136 128 L96 128",
        "M167 320 L96 320",
        "M167 322 L160 322 L148 334 L148 512 L136 524 L96 524",
        "M223 318 L230 318 L242 306 L242 140 L254 128 L296 128",
        "M223 320 L296 320",
        "M223 322 L230 322 L242 334 L242 512 L254 524 L296 524",
      ]
    : [
        "M167 318 C 128 306 112 162 96 128",
        "M167 320 C 150 322 130 330 96 326",
        "M167 324 C 128 336 110 492 96 524",
        "M223 318 C 262 306 278 162 296 128",
        "M223 320 C 240 322 260 330 296 326",
        "M223 324 C 262 336 280 492 296 524",
      ];
  /* ≤400px fan: hub bottom (195,182) → card inner-top corners via the
   * central channel; process shares a vertical bus, brand sweeps in arcs */
  const xsPaths = isProcess
    ? [
        "M195 182 L191 186 L187 190 L187 196",
        "M195 182 L195 358 L191 366 L187 370 L187 378",
        "M195 182 L195 548 L191 556 L187 560 L187 567",
        "M195 182 L199 186 L203 190 L203 196",
        "M195 182 L195 358 L199 366 L203 370 L203 378",
        "M195 182 L195 548 L199 556 L203 560 L203 567",
      ]
    : [
        "M195 182 C 190 185 187 190 187 196",
        "M195 182 C 197 255 187 305 187 378",
        "M195 182 C 197 335 187 470 187 567",
        "M195 182 C 200 185 203 190 203 196",
        "M195 182 C 193 255 203 305 203 378",
        "M195 182 C 193 335 203 470 203 567",
      ];

  const Node = ({ p, i, slots }: { p: { x: number; y: number }; i: number; slots: number[] }) =>
    isProcess ? (
      <rect
        className="seo-net__node"
        x={p.x - 3.4}
        y={p.y - 3.4}
        width={6.8}
        height={6.8}
        style={{ "--slot": slots[i] } as React.CSSProperties}
      />
    ) : (
      <circle
        className="seo-net__node"
        cx={p.x}
        cy={p.y}
        r={4.6}
        style={{ "--slot": slots[i] } as React.CSSProperties}
      />
    );

  const Card = ({ t, d, i }: { t: string; d: string; i: number }) => {
    const Icon = IconFor(i);
    return (
      <article className={`seo-net__card seo-net__card--${variant}`}>
        <span className="seo-net__icon" aria-hidden="true">
          <Icon strokeWidth={2} />
        </span>
        <div>
          <h3 className="seo-net__t">{t}</h3>
          <p className="seo-net__d">{d}</p>
        </div>
      </article>
    );
  };

  return (
    <section className={`seo-net seo-net--${variant}`} id={id}>
      <div className="container-site">
        <SectionHead title={title} sub={sub} />
        <div className={`seo-net__wrap${live ? " seo-net__wrap--live" : ""}`} ref={wrapRef}>
          {/* desktop connectors — behind the cards */}
          <svg
            className="seo-net__svg seo-net__svg--desk"
            viewBox="0 0 1000 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {deskPaths.map((d, i) => (
              <path key={i} className="seo-net__line" style={{ "--i": i } as React.CSSProperties} d={d} />
            ))}
            <g className="seo-net__nodes">
              {NET_DESK_NODES.map((p, i) => (
                <Node key={i} p={p} i={i} slots={NET_DESK_SLOTS} />
              ))}
            </g>
          </svg>
          {/* mobile connectors — 3-column geometry (401–1023) */}
          <svg
            className="seo-net__svg seo-net__svg--sm"
            viewBox="0 0 390 640"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {mobPaths.map((d, i) => (
              <path key={i} className="seo-net__line" style={{ "--i": i } as React.CSSProperties} d={d} />
            ))}
            <g className="seo-net__nodes">
              {NET_MOB_NODES.map((p, i) => (
                <Node key={i} p={p} i={i} slots={NET_MOB_SLOTS} />
              ))}
            </g>
          </svg>
          {/* adaptive compact connectors — hub-top fan (≤400) */}
          <svg
            className="seo-net__svg seo-net__svg--xs"
            viewBox="0 0 390 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {xsPaths.map((d, i) => (
              <path key={i} className="seo-net__line" style={{ "--i": i } as React.CSSProperties} d={d} />
            ))}
            <g className="seo-net__nodes">
              {NET_XS_NODES.map((p, i) => (
                <Node key={i} p={p} i={i} slots={NET_XS_SLOTS} />
              ))}
            </g>
          </svg>

          <div className="seo-net__desk">
            <div className="seo-net__col">
              {left.map((c, i) => (
                <Reveal key={i} delay={i * 0.09}>
                  <Card t={c.title} d={c.desc} i={i} />
                </Reveal>
              ))}
            </div>
            <Reveal className="seo-net__centre">{centre}</Reveal>
            <div className="seo-net__col">
              {right.map((c, i) => (
                <Reveal key={i} delay={i * 0.09}>
                  <Card t={c.title} d={c.desc} i={i + 3} />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="seo-net__mob">
            <div className="seo-net__mcol">
              {left.map((c, i) => (
                <Card key={i} t={c.title} d={c.desc} i={i} />
              ))}
            </div>
            <div className="seo-net__mcentre">{compactCentre}</div>
            <div className="seo-net__mcol">
              {right.map((c, i) => (
                <Card key={i} t={c.title} d={c.desc} i={i + 3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SeoMethod() {
  const { isAr } = useLang();
  /* process hub — the official JANUS master logo floating directly on
   * the section background (no tile/frame — brand-identity rule) */
  const centre = (
    <div className="seo-pcore">
      <span className="seo-pcore__disc">
        <Image
          src="/brand/logo-mark-transparent.png"
          alt="JANUS"
          width={585}
          height={640}
          sizes="76px"
          className="seo-pcore__logo"
        />
      </span>
      <span className="seo-pcore__word">
        {D.method.centreWord}
        <Search className="seo-pcore__mag" strokeWidth={2.4} aria-hidden="true" />
      </span>
    </div>
  );
  const compact = (
    <div className="seo-pcore seo-pcore--sm">
      <span className="seo-pcore__disc">
        <Image
          src="/brand/logo-mark-transparent.png"
          alt="JANUS"
          width={585}
          height={640}
          sizes="44px"
          className="seo-pcore__logo"
        />
      </span>
      <span className="seo-pcore__word">
        {D.method.centreWord}
        <Search className="seo-pcore__mag" strokeWidth={2.4} aria-hidden="true" />
      </span>
    </div>
  );
  return (
    <NetworkSection
      id="methodology"
      variant="process"
      title={tr2(D.method.heading, isAr)}
      sub={tr2(D.method.desc, isAr)}
      centre={centre}
      compactCentre={compact}
      items={D.method.stages.map((s) => ({
        title: tr2(s.title, isAr),
        desc: tr2(s.desc, isAr),
      }))}
      icons={[ClipboardList, Users, Compass, Layers, LineChart, RefreshCw]}
    />
  );
}

/* ------------------------------------------------------- 6 PERFORMANCE */

function SeoPerf() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  const PERF_ICONS = [Eye, KeyRound, MousePointerClick, Gauge, Target];
  return (
    <section className="seo-perf">
      <div className="container-site">
        <SectionHead title={tr2(D.perf.heading, isAr)} sub={tr2(D.perf.desc, isAr)} />

        <div className="seo-perf__track">
          <svg
            className="seo-perf__path"
            viewBox="0 0 1280 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="seo-perf__pathline"
              d="M40 84 C 200 20 300 20 460 60 C 620 100 700 100 860 56 C 1010 16 1120 40 1240 70"
            />
          </svg>
          <div className="seo-perf__cards">
            {D.perf.cards.map((c, i) => {
              const Icon = PERF_ICONS[i];
              return (
                <Reveal key={i} delay={i * 0.09} className={`seo-perf__cell${i % 2 === 1 ? " seo-perf__cell--low" : ""}`}>
                  <article className="seo-perf__card">
                    <div className="seo-perf__photo">
                      <Image
                        src={c.img}
                        alt={tr2(c.title, isAr)}
                        width={1536}
                        height={1024}
                        sizes="(max-width: 1023px) 92vw, 224px"
                        className="seo-perf__img"
                      />
                      <span className="seo-perf__chip" aria-hidden="true">
                        <Icon strokeWidth={2} />
                      </span>
                      <span className="seo-perf__node" aria-hidden="true" />
                    </div>
                    <h3 className="seo-perf__t">{tr2(c.title, isAr)}</h3>
                    <p className="seo-perf__term">{c.title.en}</p>
                    <p className="seo-perf__d">{tr2(c.desc, isAr)}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* cinematic laptop scene on a photographic backdrop */}
        <Reveal className="seo-laptop">
          <div className="seo-laptop__bg">
            <Image
              src="/services/seo/performance/workspace.webp"
              alt=""
              width={1344}
              height={768}
              sizes="92vw"
              className="seo-laptop__bgimg"
              aria-hidden="true"
            />
            <span className="seo-laptop__veil" aria-hidden="true" />
          </div>
          <div className="seo-laptop__stage">
            <figure className="seo-laptop__frame" aria-label={tr2(D.perf.laptopLabel, isAr)}>
              <div className="seo-laptop__lid">
                <div className="seo-laptop__cam" aria-hidden="true" />
                <div className="seo-laptop__screen">
                  <div className="seo-dash">
                    <div className="seo-dash__bar">
                      <span className="seo-dash__brand">{tr2(D.perf.laptopBrand, isAr)}</span>
                      <span className="seo-dash__dots" aria-hidden="true" />
                    </div>
                    <div className="seo-dash__kpis">
                      <span className="seo-dash__kpi"><i /><b /></span>
                      <span className="seo-dash__kpi"><i /><b /></span>
                      <span className="seo-dash__kpi"><i /><b /></span>
                      <span className="seo-dash__kpi"><i /><b /></span>
                    </div>
                    <svg className="seo-dash__spark" viewBox="0 0 420 90" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 74 C 60 70 90 46 150 52 C 210 58 240 30 300 24 C 360 18 390 10 420 6" />
                    </svg>
                    <div className="seo-dash__bars" aria-hidden="true">
                      <i style={{ height: "34%" }} />
                      <i style={{ height: "52%" }} />
                      <i style={{ height: "44%" }} />
                      <i style={{ height: "68%" }} />
                      <i style={{ height: "58%" }} />
                      <i style={{ height: "82%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="seo-laptop__base" aria-hidden="true">
                <span className="seo-laptop__keys" />
                <span className="seo-laptop__pad" />
              </div>
            </figure>
          </div>
          <p className="seo-laptop__note">{tr2(D.perf.disclaimer, isAr)}</p>
        </Reveal>
      </div>
      {/* reduced-motion safe static text flag (no JS animation on the path) */}
      <span className="seo-perf__rmtoggle" style={{ display: "none" }} aria-hidden="true">
        {reduced ? "reduced" : "motion"}
      </span>
    </section>
  );
}

/* ------------------------------------------------------------ 7 WHY */

function SeoWhy() {
  const { isAr } = useLang();
  /* brand hub — the official JANUS master logo floating directly on
   * the section background (no medallion/ring — brand-identity rule) */
  const centre = (
    <div className="seo-bcore">
      <span className="seo-bcore__disc">
        <Image
          src="/brand/logo-mark-transparent.png"
          alt="JANUS"
          width={585}
          height={640}
          sizes="88px"
          className="seo-bcore__logo"
        />
      </span>
    </div>
  );
  const compact = (
    <div className="seo-bcore seo-bcore--sm">
      <span className="seo-bcore__disc">
        <Image
          src="/brand/logo-mark-transparent.png"
          alt="JANUS"
          width={585}
          height={640}
          sizes="47px"
          className="seo-bcore__logo"
        />
      </span>
    </div>
  );
  return (
    <NetworkSection
      variant="brand"
      title={tr2(D.why.heading, isAr)}
      sub={tr2(D.why.desc, isAr)}
      centre={centre}
      compactCentre={compact}
      items={D.why.values.map((v) => ({ title: tr2(v.title, isAr), desc: tr2(v.desc, isAr) }))}
      icons={[Compass, Users, Award, LineChart, Layers, RefreshCw]}
    />
  );
}

/* ---------------------------------------------------- 8 BEYOND VISIBILITY */

function SeoBeyond() {
  const { isAr } = useLang();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  return (
    <section className="seo-beyond">
      <div className="container-site">
        <SectionHead title={tr2(D.beyond.heading, isAr)} sub={tr2(D.beyond.desc, isAr)} />
        <div className="seo-beyond__layout">
          <Reveal className="seo-beyond__media">
            <div className="seo-serp">
              <div className="seo-serp__bar">
                <Search className="seo-serp__mag" strokeWidth={2.2} aria-hidden="true" />
                <span className="seo-serp__q">{tr2(D.beyond.serpQuery, isAr)}</span>
              </div>
              <div className="seo-serp__page">
                <div className="seo-serp__result">
                  <p className="seo-serp__brandrow">{tr2(D.beyond.serpBrand, isAr)}</p>
                  <p className="seo-serp__rtitle">{tr2(D.beyond.serpResultTitle, isAr)}</p>
                  <p className="seo-serp__rurl">{tr2(D.beyond.serpResultUrl, isAr)}</p>
                  <p className="seo-serp__rdesc">
                    {tr2(D.beyond.desc, isAr).slice(0, isAr ? 96 : 110)}…
                  </p>
                </div>
                <svg className="seo-serp__cup" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <path d="M14 26 h30 v8 c0 9-6 15-15 15 c-9 0-15-6-15-15 z" />
                  <path d="M44 28 h6 c3 0 5 2.5 5 5.5 c0 3.5-2.5 6-6 6" />
                  <path d="M22 20 c0-3 3-3 3-6 M30 20 c0-3 3-3 3-6 M38 20 c0-3 3-3 3-6" opacity="0.5" />
                </svg>
              </div>
            </div>
            <div className="seo-beyond__photo">
              <Image
                src="/services/seo/performance/office.webp"
                alt={tr2(D.beyond.imgAlt, isAr)}
                width={1344}
                height={768}
                sizes="(max-width: 1023px) 92vw, 560px"
                className="seo-beyond__img"
              />
            </div>
          </Reveal>

          <Reveal className="seo-beyond__journey" delay={0.15}>
            <ol className="seo-journey">
              {D.beyond.stages.map((s, i) => (
                <li key={i} className="seo-journey__item">
                  <span className="seo-journey__dot" aria-hidden="true">
                    {i < D.beyond.stages.length - 1 ? (
                      <Arrow className="seo-journey__arrow" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Handshake className="seo-journey__endicon" strokeWidth={2} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className="seo-journey__t">{tr2(s.title, isAr)}</p>
                    <p className="seo-journey__term">{s.title.en}</p>
                    <p className="seo-journey__d">{tr2(s.desc, isAr)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 9 FAQ */

function SeoFaq() {
  const { isAr } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <section className="seo-faq">
      <div className="container-site seo-faq__wrap">
        <div className="seo-faq__icon" aria-hidden="true">
          <span className="seo-faq__glow" />
          <MessagesSquare strokeWidth={1.8} />
        </div>
        <SectionHead title={tr2(D.faq.heading, isAr)} sub={tr2(D.faq.desc, isAr)} />
        <Reveal className="seo-faq__accwrap">
          <Accordion type="single" collapsible className="seo-faq__acc">
            {D.faq.items.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="seo-faq__item">
                <AccordionTrigger className="seo-faq__trigger">
                  {tr2(f.q, isAr)}
                </AccordionTrigger>
                <AccordionContent className="seo-faq__content">
                  <p>{tr2(f.a, isAr)}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- 10 CTA */

function SeoCta() {
  const { isAr } = useLang();
  return (
    <section className="seo-cta">
      <div className="container-site">
        <Reveal className="seo-cta__card">
          <span className="seo-cta__emblem" aria-hidden="true">
            <JanusEmblem variant="outline" className="seo-cta__emblemsvg" />
          </span>
          <h2 className="seo-cta__title">{tr2(D.cta.heading, isAr)}</h2>
          <p className="seo-cta__desc">{tr2(D.cta.desc, isAr)}</p>
          <div className="seo-cta__actions">
            <Link href="/contact" className="btn-janus seo-cta__btn">
              <Rocket className="seo-cta__icon" strokeWidth={2} aria-hidden="true" />
              <span>{tr2(D.cta.primary, isAr)}</span>
            </Link>
            <Link href="/packages" className="seo-cta__ghost">
              {tr2(D.cta.secondary, isAr)}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- EXPORT */

export function SeoPage({
  videoId = "4Pl_GxB89ac",
}: {
  /** YouTube ID — overridable from the admin Content module. */
  videoId?: string;
}) {
  return (
    <>
      <SeoHero />
      <SeoDescription />
      {/* service video — after “وصف الخدمة”, before “ماذا نقدم في خدمة SEO؟” */}
      <ClickVideo
        videoId={videoId}
        poster="/images/videos/seo-video-poster.jpg"
        heading={{ ar: "شاهد الفيديو", en: "Watch the Video" }}
        title={{
          ar: "فيديو تقديمي لخدمة تحسين محركات البحث من جانوس",
          en: "JANUS SEO service introduction video",
        }}
        playLabel={{ ar: "تشغيل الفيديو", en: "Play the video" }}
      />
      <SeoProvides />
      <SeoFields />
      <SeoMethod />
      <SeoPerf />
      <SeoWhy />
      <SeoBeyond />
      <SeoFaq />
      <SeoCta />
    </>
  );
}

