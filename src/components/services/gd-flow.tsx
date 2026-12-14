"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, Compass, FolderOutput, RefreshCw, Languages, Printer, Handshake, Link2, Boxes, Globe2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang } from "@/lib/i18n";
import { GD_PAGE } from "@/data/services/gd-page";
import { Reveal } from "@/components/shared/reveal";
import styles from "./gd-page.module.css";

/* ==================================================================
   Section 6 — Use Cases: four editorial rows with alternating
   image/text sides (desktop). Mobile: image above text, compact.
   ================================================================== */
export function GdUseCases() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-uc-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.useCasesKicker)}</span>
          <h2 id="gd-uc-title" className={styles.gdH2}>{tr(GD_PAGE.useCasesTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.useCasesDesc)}</p>
        </div>
        <div className={styles.gdUc__list}>
          {GD_PAGE.useCases.map((uc, i) => (
            <motion.div
              key={uc.id}
              data-gd="uc-row"
              className={`${styles.gdUc__row} ${i % 2 === 1 ? styles.gdUc__rowFlip : ""}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.gdUc__media}>
                <Image
                  src={uc.image}
                  alt={tr(uc.imageAlt)}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 899px) 92vw, 44vw"
                />
              </div>
              <div className={styles.gdUc__body}>
                <span className={styles.gdUc__mark}>
                  {tr({ ar: "حالة استخدام", en: "USE CASE" })}
                </span>
                <h3 className={styles.gdUc__title}>{tr(uc.title)}</h3>
                <p className={styles.gdUc__desc}>{tr(uc.desc)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 7 — Workflow: five connected stages. Desktop: horizontal
   spine with a scroll-driven progress line + sequential node
   activation. Mobile: compact vertical timeline — the stages stay
   visually connected. No blinking loops.
   ================================================================== */
export function GdWorkflow() {
  const { tr } = useLang();
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.9", "end 0.55"],
  });
  const lineW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.max(0, Math.min(4, Math.floor(v * 5.05)));
    setActive(idx);
  });

  return (
    <section className="section-pad" aria-labelledby="gd-flow-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.flowKicker)}</span>
          <h2 id="gd-flow-title" className={styles.gdH2}>{tr(GD_PAGE.flowTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.flowDesc)}</p>
        </div>
        <div className={styles.gdFlow} ref={railRef}>
          {/* desktop spine (hidden <900) */}
          <span className={`${styles.gdFlow__track} ${styles.gdFlow__trackH}`} aria-hidden />
          <motion.span
            className={`${styles.gdFlow__line} ${styles.gdFlow__lineH}`}
            style={{ width: lineW }}
            aria-hidden
          />
          {/* mobile spine (hidden ≥900) */}
          <span className={`${styles.gdFlow__track} ${styles.gdFlow__trackV}`} aria-hidden />
          <motion.span
            className={`${styles.gdFlow__line} ${styles.gdFlow__lineV}`}
            style={{ height: lineH }}
            aria-hidden
          />
          <div className={styles.gdFlow__rail}>
            {GD_PAGE.stages.map((stage, i) => (
              <motion.article
                key={i}
                className={styles.gdFlow__node}
                data-gd="flow-node"
                data-active={i <= active}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.gdFlow__marker}>
                  <Compass className="size-5" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h3 className={styles.gdFlow__title}>{tr(stage.title)}</h3>
                  <p className={styles.gdFlow__desc}>{tr(stage.desc)}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 8 — Why JANUS: the approved connected network (Task GD-54).
   Center: the ORIGINAL approved logo on a white circular tile (210px
   desktop / 170px mobile) with a soft blue glow ring + a slow breathing
   outer ring. Desktop: two cards flanking each side (start column =
   benefits 0 & 2, end column = 1 & 3 — the approved reference
   arrangement), exactly FOUR measured SVG connectors in pixel space
   (getBoundingClientRect geometry — never viewBox="0 0 100 100" nor
   preserveAspectRatio="none"), blue→cyan gradient stroke 2.2px, node
   dots at both endpoints, draw-in reveal (0.7s, 0.12s stagger), then
   traveling pulses logo→card (1.6s, 0.35s stagger, looping only while
   the section is visible) with card-border brightening on arrival, and
   hover/keyboard highlighting. Mobile (≤760px): logo above a single
   card column, vertical inline-start spine beneath the logo with a
   short branch into each card (no desktop-connector scaling).
   prefers-reduced-motion: final fully-drawn paths, no pulses, no
   breathing. No-JS: cards + logo stay fully visible. Cards, icons and
   copy are unchanged.
   ================================================================== */

const WHY_ICONS = [Handshake, Link2, Boxes, Globe2];

/* measured network geometry (pixel space, relative to the wrap box) */
type WhyPath = {
  d: string;
  card: number | null; /* which card this path serves (null = mobile spine trunk) */
  gx1: number; gy1: number; /* gradient start (logo / spine side) */
  gx2: number; gy2: number; /* gradient end (card side) */
};
type WhyNet = {
  w: number;
  h: number;
  mobile: boolean;
  paths: WhyPath[]; /* exactly 4 card paths on desktop; spine trunk + 4 branches on mobile */
  nodes: { x: number; y: number; ring: boolean }[];
};

function GdWhyNetwork() {
  const { tr } = useLang();
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [net, setNet] = useState<WhyNet | null>(null);
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  /* ---- geometry: measure (transforms neutralized) → build pixel paths ---- */
  const draw = useCallback(() => {
    const wrap = wrapRef.current, ring = ringRef.current, tag = tagRef.current;
    if (!wrap || !ring) return;
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>('[data-gd="why-card"]'));
    if (cards.length !== 4) return;
    const wr = wrap.getBoundingClientRect();
    const W = Math.round(wr.width), H = Math.round(wr.height);
    if (W < 2 || H < 2) return;

    /* neutralize entrance transforms for TRUE geometry — the save/restore
       happens inside one synchronous task, so the browser never paints the
       intermediate state (no flicker, spec-required accuracy) */
    const savedRing = ring.style.transform;
    const savedCards = cards.map((c) => c.style.transform);
    ring.style.transform = "none";
    cards.forEach((c) => { c.style.transform = "none"; });
    const rr = ring.getBoundingClientRect();
    const rects = cards.map((c) => c.getBoundingClientRect());
    ring.style.transform = savedRing;
    cards.forEach((c, i) => { c.style.transform = savedCards[i]; });

    const cx = rr.left + rr.width / 2 - wr.left;
    const cy = rr.top + rr.height / 2 - wr.top;
    const R = rr.width / 2;
    const rtl = getComputedStyle(wrap).direction === "rtl";
    const mobile = window.matchMedia("(max-width: 760px)").matches;

    const paths: WhyPath[] = [];
    const nodes: WhyNet["nodes"] = [];

    if (mobile) {
      /* vertical spine on the inline-start side (34px reserved band) +
         one short horizontal branch into each card's inline-start edge */
      const spineX = rtl ? W - 17 : 17;
      const tr2 = tag ? tag.getBoundingClientRect() : null;
      const startY = tr2 ? Math.round(tr2.bottom - wr.top + 10) : Math.round(cy + R + 24);
      const dropX = tr2 ? Math.round(tr2.left + tr2.width / 2 - wr.left) : Math.round(cx);
      const last = rects[3];
      const endY = Math.round(last.top + last.height / 2 - wr.top);
      const elbow = startY + 22;
      paths.push({
        d: `M ${dropX} ${startY} C ${dropX} ${elbow}, ${spineX} ${elbow}, ${spineX} ${startY + 46} L ${spineX} ${endY}`,
        card: null,
        gx1: dropX, gy1: startY, gx2: spineX, gy2: endY,
      });
      nodes.push({ x: dropX, y: startY, ring: true });
      rects.forEach((r, i) => {
        const y = Math.round(r.top + r.height / 2 - wr.top);
        const edge = Math.round(rtl ? r.right - wr.left : r.left - wr.left);
        paths.push({ d: `M ${spineX} ${y} L ${edge} ${y}`, card: i, gx1: spineX, gy1: y, gx2: edge, gy2: y });
        /* node sits 4px off the card edge (toward the spine) so the card
           body never paints over it */
        nodes.push({ x: edge + (rtl ? 4 : -4), y, ring: false });
      });
    } else {
      /* exactly one S-curve per card: ring edge → card inner edge */
      rects.forEach((r, i) => {
        const cardCx = r.left + r.width / 2 - wr.left;
        const leftSide = cardCx < cx;
        const ex = Math.round(leftSide ? r.right - wr.left : r.left - wr.left);
        const ey = Math.round(r.top + r.height / 2 - wr.top);
        const dx = ex - cx, dy = ey - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const sx = Math.round(cx + (dx / dist) * R);
        const sy = Math.round(cy + (dy / dist) * R);
        const midX = Math.round((sx + ex) / 2);
        paths.push({
          d: `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ey}, ${ex} ${ey}`,
          card: i,
          gx1: sx, gy1: sy, gx2: ex, gy2: ey,
        });
        /* logo-side node rides 3px OUTSIDE the tile edge (fully visible);
           card-side node rides 4px off the card edge (toward the logo) */
        nodes.push({ x: Math.round(cx + (dx / dist) * (R + 3)), y: Math.round(cy + (dy / dist) * (R + 3)), ring: true });
        nodes.push({ x: ex + (leftSide ? 4 : -4), y: ey, ring: false });
      });
    }

    setNet({ w: W, h: H, mobile, paths, nodes });
  }, []);

  /* ---- arm (JS present), measure after fonts + observe resizes ---- */
  useEffect(() => {
    setArmed(true);
    draw();
    if (document.fonts?.ready) document.fonts.ready.then(() => draw()).catch(() => {});
    const ro = new ResizeObserver(() => draw());
    if (wrapRef.current) ro.observe(wrapRef.current);
    if (ringRef.current) ro.observe(ringRef.current);
    wrapRef.current?.querySelectorAll<HTMLElement>('[data-gd="why-card"]').forEach((c) => ro.observe(c));
    const mq = window.matchMedia("(max-width: 760px)");
    const onMq = () => draw();
    mq.addEventListener?.("change", onMq);
    return () => { ro.disconnect(); mq.removeEventListener?.("change", onMq); };
  }, [draw]);

  /* ---- stage 1 (reveal) — IntersectionObserver, plays once ---- */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setRevealed((r) => r || true);
        }
      },
      { threshold: 0.15 },
    );
    io.observe(wrap);
    if (reduced) setRevealed(true);
    return () => io.disconnect();
  }, []);

  /* ---- stage 2: traveling pulses (desktop only, while visible) ---- */
  useEffect(() => {
    if (!net || net.mobile || !revealed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cardEls = () => Array.from(wrapRef.current?.querySelectorAll<HTMLElement>('[data-gd="why-card"]') ?? []);
    const cardPaths = net.paths.map((p) => p.card);
    const DUR = 1600, STAG = 350, REST = 1050, DRAW_WAIT = 1100;
    let raf = 0;
    let running = true;
    let visible = true;
    const io = new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; }, { threshold: 0 });
    if (wrapRef.current) io.observe(wrapRef.current);
    const t0 = performance.now() + DRAW_WAIT;
    const tick = (now: number) => {
      if (!running) return;
      if (visible && !document.hidden) {
        const cards = cardEls();
        cardPaths.forEach((cardIdx, i) => {
          if (cardIdx === null) return;
          const dot = dotRefs.current[i];
          const path = pathRefs.current[i];
          if (!dot || !path) return;
          const cycle = DUR + REST;
          const local = (now - t0 - i * STAG) % cycle;
          const t = local / DUR;
          if (t >= 0 && t <= 1) {
            const len = path.getTotalLength();
            const pt = path.getPointAtLength(t * len);
            dot.setAttribute("cx", String(pt.x));
            dot.setAttribute("cy", String(pt.y));
            dot.setAttribute("opacity", t < 0.06 ? String(t / 0.06) : "1");
            const card = cards[cardIdx];
            if (card) {
              if (t >= 0.84) card.setAttribute("data-arrived", "1");
              else card.removeAttribute("data-arrived");
            }
          } else {
            dot.setAttribute("opacity", "0");
            const card = cards[cardIdx];
            if (card) card.removeAttribute("data-arrived");
          }
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [net, revealed]);

  const CARD_AREAS = [styles.gdWhy__cardA, styles.gdWhy__cardB, styles.gdWhy__cardC, styles.gdWhy__cardD];
  const cardProps = (i: number) => ({
    className: `${styles.gdWhy__card} ${CARD_AREAS[i]}`,
    "data-gd": "why-card",
    "data-card": i,
    tabIndex: 0,
    style: { transitionDelay: `${i * 0.12}s` },
    onMouseEnter: () => setActive(i),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(i),
    onBlur: () => setActive(null),
  });

  return (
    <div
      ref={wrapRef}
      className={styles.gdWhy__wrap}
      data-armed={armed ? "1" : undefined}
      data-revealed={revealed ? "1" : undefined}
      data-active={active ?? undefined}
    >
      <svg
        ref={svgRef}
        className={styles.gdWhy__svg}
        viewBox={net ? `0 0 ${net.w} ${net.h}` : undefined}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {net?.paths.map((p, i) => (
            <linearGradient
              key={`g${i}`}
              id={`gd-why-grad-${i}`}
              gradientUnits="userSpaceOnUse"
              x1={p.gx1}
              y1={p.gy1}
              x2={p.gx2}
              y2={p.gy2}
            >
              <stop offset="0" className={styles.gdWhy__gradA} />
              <stop offset="1" className={styles.gdWhy__gradB} />
            </linearGradient>
          ))}
        </defs>
        {net?.paths.map((p, i) => (
          <path
            key={`p${i}`}
            ref={(el) => { pathRefs.current[i] = el; }}
            d={p.d}
            className={styles.gdWhy__path}
            pathLength={100}
            stroke={`url(#gd-why-grad-${i})`}
            strokeWidth={2.2}
            fill="none"
            style={{ transitionDelay: `${i * 0.12}s` }}
            data-active={active !== null && p.card === active ? "1" : undefined}
            data-dim={active !== null && p.card !== null && p.card !== active ? "1" : undefined}
          />
        ))}
        {net?.nodes.map((n, i) => (
          <circle
            key={`n${i}`}
            cx={n.x}
            cy={n.y}
            r={n.ring ? 5.5 : 3.5}
            className={`${styles.gdWhy__node} ${n.ring ? styles.gdWhy__nodeRing : styles.gdWhy__nodeDot}`}
          />
        ))}
        {net && !net.mobile
          ? net.paths.map((p, i) =>
              p.card === null ? null : (
                <circle
                  key={`d${i}`}
                  ref={(el) => { dotRefs.current[i] = el; }}
                  r={4}
                  className={styles.gdWhy__pulse}
                  opacity={0}
                />
              ),
            )
          : null}
      </svg>

      <div className={styles.gdWhy__core}>
        <div className={styles.gdWhy__ring} ref={ringRef}>
          <Image
            src="/brand/logo-mark.png"
            alt="JANUS"
            width={585}
            height={640}
            className={styles.gdWhy__logo}
            priority={false}
          />
        </div>
        <span className={styles.gdWhy__tag} ref={tagRef}>{tr({ ar: "منظوران · اتجاه واحد", en: "TWO PERSPECTIVES · ONE DIRECTION" })}</span>
      </div>

      {GD_PAGE.benefits.map((b, i) => {
        const Icon = WHY_ICONS[i] ?? Handshake;
        return (
          <article key={i} {...cardProps(i)}>
            <h3 className={styles.gdWhy__cardTitle}>
              <Icon className="size-5" strokeWidth={1.6} aria-hidden />
              {tr(b.title)}
            </h3>
            <p className={styles.gdWhy__cardDesc}>{tr(b.desc)}</p>
          </article>
        );
      })}
    </div>
  );
}

export function GdWhy() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-why-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.whyKicker)}</span>
          <h2 id="gd-why-title" className={styles.gdH2}>{tr(GD_PAGE.whyTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.whyDesc)}</p>
        </div>
        <GdWhyNetwork />
      </div>
    </section>
  );
}

/* ==================================================================
   Section 9 — FAQ: premium accordion (radix), smooth expand,
   chevron rotation, outline icons, RTL/LTR aware.
   ================================================================== */

const FAQ_ICONS = [Compass, FolderOutput, RefreshCw, Languages, Printer];

export function GdFaq() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-faq-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr({ ar: "أسئلة وأجوبة", en: "QUESTIONS & ANSWERS" })}</span>
          <h2 id="gd-faq-title" className={styles.gdH2}>{tr(GD_PAGE.faqTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.faqDesc)}</p>
        </div>
        <Accordion type="single" collapsible className={styles.gdFaq__list}>
          {GD_PAGE.faq.map((f, i) => {
            const Icon = FAQ_ICONS[i] ?? Compass;
            return (
              <AccordionItem key={i} value={`gd-faq-${i}`} className={styles.gdFaq__item} data-gd="faq-item">
                <AccordionTrigger className={styles.gdFaq__trigger}>
                  <span className={styles.gdFaq__triggerIcon}>
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span>{tr(f.q)}</span>
                </AccordionTrigger>
                <AccordionContent className={styles.gdFaq__answer}>
                  {tr(f.a)}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 10 — Final CTA: cinematic closing scene with the JANUS
   dual-perspective motif (two overlapping frames, one direction),
   controlled lighting, prominent CTA to the existing contact page.
   ================================================================== */
export function GdCta() {
  const { tr } = useLang();
  return (
    <section data-gd="cta" className={`grain relative overflow-hidden ${styles.gdCta}`} aria-labelledby="gd-cta-title">
      <div className={`container-site ${styles.gdCta__inner}`}>
        <Reveal>
          {/* the official JANUS master logo — transparent, directly on the
              section background (no panes/frames — brand-identity rule) */}
          <div className={styles.gdCta__motif} aria-hidden>
            <span className={styles.gdCta__face}>
              <Image
                src="/brand/logo-mark-transparent.png"
                alt=""
                width={585}
                height={640}
                className={styles.gdCta__faceLogo}
              />
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="gd-cta-title" className={styles.gdCta__title}>{tr(GD_PAGE.ctaTitle)}</h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className={styles.gdCta__desc}>{tr(GD_PAGE.ctaDesc)}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-2">
          <Link href="/contact" className="btn-janus">
            <span className="sweep" aria-hidden />
            {tr(GD_PAGE.ctaButton)}
            <ArrowRight className="rtl:rotate-180" strokeWidth={1.75} aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.26}>
          <p className={styles.gdCta__secondary}>{tr(GD_PAGE.ctaSecondary)}</p>
        </Reveal>
      </div>
    </section>
  );
}
