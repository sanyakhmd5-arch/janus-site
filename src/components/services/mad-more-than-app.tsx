"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   Duotone dimensional icon family — white glyph + cyan accent
   Redrawn at 64 grid with bolder strokes so the glyph stays
   crisp at 52px (desktop). Index-aligned with valueItems.
   ============================================================ */

function IconConnect() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* left figure — white */}
      <circle cx="18" cy="18.5" r="6.6" stroke="currentColor" strokeWidth="3" />
      <path
        d="M7 45c0-9 5.2-14.2 11-14.2S29 36 29 45"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* right figure — cyan accent */}
      <circle cx="46" cy="20.5" r="5" stroke="var(--mv-accent)" strokeWidth="2.7" />
      <path
        d="M39 45.5c0-7.4 3.4-11 7-11s7 3.6 7 11"
        stroke="var(--mv-accent)"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      {/* service link between them */}
      <path
        d="M25.5 27.5h13"
        stroke="var(--mv-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.1 5.8"
      />
      <circle cx="32" cy="27.5" r="3.4" fill="var(--mv-accent)" />
    </svg>
  );
}

function IconOps() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* layered workflow — stacked layers */}
      <path
        d="M32 9.5 50.5 18.75 32 28 13.5 18.75 32 9.5Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 29.5 32 38.75 50.5 29.5"
        stroke="var(--mv-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 39.5 32 48.75 50.5 39.5"
        stroke="var(--mv-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <circle cx="32" cy="18.75" r="3.1" fill="var(--mv-accent)" />
    </svg>
  );
}

function IconUx() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* refined experience — screen with heart + spark */}
      <rect x="11.5" y="11.5" width="41" height="41" rx="7" stroke="currentColor" strokeWidth="3" />
      <path d="M11.5 21.5h41" stroke="currentColor" strokeWidth="3" opacity="0.4" />
      <path
        d="M32 46c-7-5.6-11.5-9.7-11.5-14.5a6.4 6.4 0 0 1 11.5-3.8 6.4 6.4 0 0 1 11.5 3.8C43.5 36.3 39 40.4 32 46Z"
        fill="var(--mv-accent)"
        stroke="var(--mv-accent)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M45 26.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2 1.2-2.8Z"
        fill="currentColor"
        opacity="0.95"
      />
    </svg>
  );
}

function IconGrowth() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* rising analytics chart */}
      <path d="M11 52h42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <rect x="15" y="38" width="8" height="14" rx="2.2" fill="currentColor" opacity="0.5" />
      <rect x="27" y="29.5" width="8" height="22.5" rx="2.2" fill="var(--mv-accent)" opacity="0.8" />
      <rect x="39" y="20" width="8" height="32" rx="2.2" fill="var(--mv-accent)" />
      <path
        d="M17 25.5 32 17l7.5 4.2L47 8.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M40 8.5h7v7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const VALUE_ICONS = [IconConnect, IconOps, IconUx, IconGrowth];

/* ============================================================
   Dynamic Interactive choreography
   أكثر من مجرد تطبيق — photographic value section.
   Approved composition unchanged: photo layers, copy, card
   order and layout stay exactly as approved. This pass adds
   only motion — scroll-triggered entrance, hover / touch
   interaction, and refined blue illumination.
   ============================================================ */

const EASE = [0.22, 1, 0.36, 1] as const;
const SWEEP_EASE = [0.6, 0, 0.35, 1] as const;

/* — entrance variants — */
const bgVar: Variants = {
  hidden: { opacity: 0, scale: 1.03 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.95, ease: EASE } },
};

const sweepVar: Variants = {
  hidden: { x: "-120%" },
  show: { x: "280%", transition: { duration: 1.2, delay: 0.3, ease: SWEEP_EASE } },
};

const kickerVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.05, ease: EASE } },
};

const titleVar: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.16, ease: EASE } },
};

const introVar: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.27, ease: EASE } },
};

const cardVar: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.34 + i * 0.15, ease: EASE },
  }),
};

const iconVar: Variants = {
  hidden: { opacity: 0, scale: 0.35, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 17, delay: 0.62 + i * 0.15 },
  }),
};

type ValueItem = (typeof MAD_PAGE.valueItems)[number];

function ValueCard({ item, index, Icon }: { item: ValueItem; index: number; Icon: () => React.JSX.Element }) {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  /* gentle perspective tilt, spring-driven */
  const rX = useSpring(0, { stiffness: 240, damping: 20 });
  const rY = useSpring(0, { stiffness: 240, damping: 20 });

  /* one-shot blue highlight shortly after the icon lands */
  const popDelay = 1.12 + index * 0.15;

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rY.set((px - 0.5) * 6);
    rX.set(-(py - 0.5) * 5);
  }

  function handleLeave() {
    rX.set(0);
    rY.set(0);
  }

  return (
    <motion.article variants={cardVar} custom={index} style={{ height: "100%" }}>
      <motion.div
        className="mad-value__card"
        style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        {...(reduced
          ? {}
          : {
              whileHover: {
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 330, damping: 26 },
              },
              /* touch press feedback — plain target (no variant label, so
                 the entrance label keeps propagating down to the icon) */
              whileTap: {
                scale: 0.975,
                y: 3,
                transition: { type: "spring", stiffness: 480, damping: 26 },
              },
            })}
      >
        <span className="mad-value__spot" aria-hidden />

        <motion.span variants={iconVar} custom={index} className="mad-value__icon-wrap">
          <span
            className="mad-value__icon"
            style={{ "--mv-pop-delay": `${popDelay}s` } as CSSProperties}
          >
            <Icon />
          </span>
        </motion.span>

        <h3 className="mad-value__card-title font-display">{tr(item.title)}</h3>
        <p className="mad-value__card-desc text-pretty">{tr(item.desc)}</p>
      </motion.div>
    </motion.article>
  );
}

/* portrait-screens gate for the restrained photo parallax (SSR-safe) */
function useIsCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compact;
}

export function MadMoreThanApp() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  /* the mobile composition shows the photo as a natural-proportion band
     — a smaller parallax travel keeps it framed inside its mask */
  const compact = useIsCompact();

  /* restrained parallax on the photo layer only */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : compact ? [-13, 13] : [-26, 26]);

  return (
    <motion.section
      ref={sectionRef}
      className="mad-value relative isolate overflow-hidden"
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* ── photographic background layer (separate from content) ── */}
      <motion.div aria-hidden className="mad-value__bg" variants={bgVar}>
        <motion.div className="mad-value__bg-parallax" style={{ y: bgY }}>
          <Image
            src="/services/mad-value-bg-light.jpg"
            alt=""
            fill
            sizes="100vw"
            className="mad-value__photo mad-value__photo--light"
            priority={false}
            unoptimized
          />
          <Image
            src="/services/mad-value-bg-dark.jpg"
            alt=""
            fill
            sizes="100vw"
            className="mad-value__photo mad-value__photo--dark"
            priority={false}
            unoptimized
          />
        </motion.div>

        {/* one-shot blue illumination sweep across the workspace */}
        {!reduced && <motion.span className="mad-value__sweep" variants={sweepVar} />}

        {/* readability overlays — static, never parallaxed */}
        <span className="mad-value__scrim mad-value__scrim--light" />
        <span className="mad-value__scrim mad-value__scrim--dark" />
      </motion.div>

      {/* ── content layer — real selectable HTML ── */}
      <div className="container-site mad-value__content">
        <motion.div variants={kickerVar} className="flex items-center justify-center gap-4">
          <span aria-hidden className="mad-value__rule" />
          <span className="kicker mad-value__kicker">{tr(MAD_PAGE.valueKicker)}</span>
          <span aria-hidden className="mad-value__rule" />
        </motion.div>

        <motion.h2 variants={titleVar} className="mad-value__title font-display text-balance">
          {tr(MAD_PAGE.valueTitlePre)} <span className="mad-value__hl">{tr(MAD_PAGE.valueTitleHl)}</span>.
        </motion.h2>

        <motion.p variants={introVar} className="mad-value__intro text-pretty">
          {tr(MAD_PAGE.valueIntro)}
        </motion.p>

        {/* four feature cards across the lower part */}
        <div className="mad-value__grid">
          {MAD_PAGE.valueItems.map((item, i) => (
            <ValueCard key={i} item={item} index={i} Icon={VALUE_ICONS[i]} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
