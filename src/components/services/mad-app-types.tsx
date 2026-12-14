"use client";

import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion, useSpring, type Variants } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   Approved 3D illustration assets — index-aligned with
   MAD_PAGE.types (mapping verified against the approved table):
     0 E-commerce   ← الصورة الخامسة  (ImgBB yB5bTZXL)
     1 Service&Book ← الصورة الأولى  (ImgBB 3Z8qC5t)
     2 Enterprise   ← الصورة الرابعة (ImgBB gMRqkpdw)
     3 On-Demand    ← الصورة الثالثة (ImgBB BKFmKN3K)
     4 MVP/Startup  ← الصورة الثانية (ImgBB hFDssC45)
   Transparent RGBA PNGs — shown with object-fit: contain,
   as an independent layer above the card surface.
   ============================================================ */
const TYPE_ART = [
  "/services/mad-type-ecommerce.png",
  "/services/mad-type-booking.png",
  "/services/mad-type-enterprise.png",
  "/services/mad-type-ondemand.png",
  "/services/mad-type-mvp.png",
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* — heading sequence: label → title → blue highlight → sub — */
const kickerVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.05, ease: EASE } },
};

const titleVar: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.16, ease: EASE } },
};

const hlVar: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, delay: 0.5, ease: EASE } },
};

const subVar: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.27, ease: EASE } },
};

/* — cards: fade + rise + settle-scale, 140ms stagger — */
const cardVar: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.34 + i * 0.14, ease: EASE },
  }),
};

/* — illustration: soft scale-up arrival shortly after its card lands — */
const artVar: Variants = {
  hidden: { opacity: 0, scale: 0.55, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 19, delay: 0.62 + i * 0.14 },
  }),
};

type TypeItem = (typeof MAD_PAGE.types)[number];

function TypeCard({
  type,
  index,
  span,
}: {
  type: TypeItem;
  index: number;
  span: string;
}) {
  const { tr, lang } = useLang();
  const reduced = useReducedMotion();
  const wide = index === 4;

  /* gentle perspective tilt, spring-driven */
  const rX = useSpring(0, { stiffness: 240, damping: 20 });
  const rY = useSpring(0, { stiffness: 240, damping: 20 });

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
    <motion.article variants={cardVar} custom={index} className={span}>
      <motion.div
        className={`mad-types__card group ${wide ? "mad-types__card--wide" : ""}`}
        style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        {...(reduced
          ? {}
          : {
              /* lift + settle (transform owned by framer-motion) */
              whileHover: {
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 330, damping: 26 },
              },
              /* touch press feedback — plain target (no variant label,
                 so the entrance label keeps propagating to the art) */
              whileTap: {
                scale: 0.975,
                y: 3,
                transition: { type: "spring", stiffness: 480, damping: 26 },
              },
            })}
      >
        <span className="mad-types__spot" aria-hidden />

        {/* illustration — independent visual layer above the card surface */}
        <div className="mad-types__media">
          <span className="mad-types__media-bg" aria-hidden />
          <span className="mad-types__glowfloor" aria-hidden />
          <motion.div variants={artVar} custom={index} className="mad-types__art-anim">
            <motion.div
              className="mad-types__art-float"
              animate={reduced ? { y: 0 } : { y: [0, -6, 0] }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      duration: 5.2 + (index % 3) * 0.55,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                      delay: 1.6 + index * 0.18,
                    }
              }
            >
              <div className="mad-types__art">
                <Image
                  src={TYPE_ART[index]}
                  alt=""
                  fill
                  sizes={
                    wide
                      ? "(min-width: 1024px) 290px, (min-width: 640px) 90vw, 90vw"
                      : "(min-width: 1024px) 385px, (min-width: 640px) 45vw, 90vw"
                  }
                  className="object-contain"
                  draggable={false}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* body — approved labels & copy unchanged, always visible */}
        <div className="mad-types__body">
          <span className="kicker text-gold">{type.en}</span>
          <h3 className="mad-types__title mt-3 font-display text-xl font-bold leading-snug">
            {tr(type.title)}
          </h3>
          <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">
            {tr(type.desc)}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            {type.flow.map((step, k) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="rounded-full border border-border bg-accent px-2.5 py-1 text-[10.5px] font-bold text-foreground/75 transition-colors duration-300 group-hover:border-[#168CFF]/35">
                  {step[lang]}
                </span>
                {k < type.flow.length - 1 && (
                  <span aria-hidden className="text-[9px] font-bold text-gold/70 rtl:rotate-180">
                    ←
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* existing approved accents kept: corner tick + hover base bar */}
        <span
          aria-hidden
          className="absolute -top-px -end-px z-[2] size-5 border-t-2 border-e-2 border-[#168CFF]/0 transition-colors duration-500 group-hover:border-[#168CFF]/70"
        />
        <span
          aria-hidden
          className="absolute bottom-0 start-0 z-[2] h-0.5 w-0 transition-all duration-700 group-hover:w-full"
          style={{ background: "linear-gradient(90deg, #168CFF, #0B3A78)" }}
        />
      </motion.div>
    </motion.article>
  );
}

/* ============================================================
   أنواع التطبيقات التي نبنيها — bento cards with the approved
   3D illustrations. Composition, grid spans, copy and order are
   preserved exactly; this pass adds the Dynamic Interactive
   motion system (scroll entrance, hover / touch, illumination).
   ============================================================ */
export function MadAppTypes() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  return (
    <motion.section
      className="mad-types section-pad relative overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(48% 34% at 88% 8%, rgba(22,140,255,0.08) 0%, transparent 70%)" }}
      />
      <div className="container-site relative">
        <div className="max-w-3xl">
          <motion.div variants={kickerVar} className="mb-7 flex items-center gap-4">
            <span className="kicker text-gold">{tr(MAD_PAGE.typesKicker)}</span>
            <span aria-hidden className="h-px w-14 bg-gold/50" />
          </motion.div>
          <motion.h2
            variants={titleVar}
            className="font-display text-3xl font-extrabold leading-[1.15] text-balance sm:text-4xl lg:text-5xl"
          >
            {tr(MAD_PAGE.typesTitle)}
          </motion.h2>
          {/* subtle blue highlight — sweeps in once the title lands */}
          <motion.span variants={hlVar} aria-hidden className="mad-types__underline" />
          <motion.p
            variants={subVar}
            className="mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(MAD_PAGE.typesSub)}
          </motion.p>
        </div>

        {/* approved bento spans preserved verbatim */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {MAD_PAGE.types.map((type, i) => {
            const span =
              i === 0 || i === 3
                ? "sm:col-span-1 lg:col-span-2"
                : i === 4
                  ? "sm:col-span-2 lg:col-span-6"
                  : "sm:col-span-1 lg:col-span-2";
            return <TypeCard key={type.en} type={type} index={i} span={span} />;
          })}
        </div>
      </div>
    </motion.section>
  );
}
