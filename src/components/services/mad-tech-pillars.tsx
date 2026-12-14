"use client";

import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion, useSpring, type Variants } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   أين تلتقي التقنية بتجربة المستخدم. — three-pillar feature
   section with the approved 3D illustrations.

   Approved content (kicker / title / sub / the three pillar
   titles + descriptions / platforms line) is preserved
   verbatim; this pass makes each supplied illustration the
   primary visual anchor of its card — same architecture and
   Dynamic-Interactive motion language as the approved
   types-of-applications section: transparent PNGs shown with
   object-fit: contain as an independent layer above the card
   surface, transforms owned by framer-motion, CSS paints only.
   ============================================================ */

/* ────────────────────────────────────────────────────────────
   Approved 3D illustration assets — index-aligned with
   MAD_PAGE.techPillars (exact mapping from the brief):
     0 iOS & Android        ← i-OS-Android.png (ImgBB 67ZRMtwF)
     1 User-Centered Design ← image.png         (ImgBB WNkFsNVy)
     2 Scalability          ← image.png         (ImgBB m5QH9Bb4)
   Transparent RGBA PNGs (640x427, alpha verified) — shown
   uncropped with object-fit: contain, never inside opaque
   image containers.
   ──────────────────────────────────────────────────────────── */
const TECH_ART = [
  "/services/mad-tech-ios-android.png",
  "/services/mad-tech-ux.png",
  "/services/mad-tech-scale.png",
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ────────────────────────────────────────────────────────────
   Motion choreography — same approved Dynamic-Interactive
   system as the page's showcase sections.
   ──────────────────────────────────────────────────────────── */

const kickerVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.05, ease: EASE } },
};

const titleVar: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.16, ease: EASE } },
};

const subVar: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.27, ease: EASE } },
};

/* cards — staggered entrance, then each illustration arrives
   independently (soft scale + fade + rise, spring-settled) */
const cardVar: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.34 + i * 0.15, ease: EASE },
  }),
};

const artVar: Variants = {
  hidden: { opacity: 0, scale: 0.55, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 19, delay: 0.62 + i * 0.15 },
  }),
};

/* platforms strip settles last, after the cards */
const platformsVar: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.92, ease: EASE } },
};

type TechPillar = (typeof MAD_PAGE.techPillars)[number];

function TechCard({ pillar, index }: { pillar: TechPillar; index: number }) {
  const { tr } = useLang();
  const reduced = useReducedMotion();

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
    <motion.article variants={cardVar} custom={index} style={{ height: "100%" }}>
      <motion.div
        className="mad-tech__card"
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
                 the entrance label keeps propagating down to the art) */
              whileTap: {
                scale: 0.975,
                y: 3,
                transition: { type: "spring", stiffness: 480, damping: 26 },
              },
            })}
      >
        <span className="mad-tech__spot" aria-hidden />

        {/* illustration — the primary visual anchor, an independent
            transparent layer above the card surface (never inside an
            opaque container) */}
        <div className="mad-tech__media">
          <span className="mad-tech__media-bg" aria-hidden />
          <span className="mad-tech__glowfloor" aria-hidden />
          <motion.div variants={artVar} custom={index} className="mad-tech__art-anim">
            <motion.div
              className="mad-tech__art-float"
              animate={reduced ? { y: 0 } : { y: [0, -6, 0] }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      duration: 5.2 + (index % 3) * 0.55,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "easeInOut",
                      delay: 1.7 + index * 0.2,
                    }
              }
            >
              <div className="mad-tech__art">
                <Image
                  src={TECH_ART[index]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 640px) 90vw, 92vw"
                  className="object-contain"
                  draggable={false}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* body — approved pillar title + description, verbatim */}
        <h3 className="mad-tech__card-title font-display">{tr(pillar.title)}</h3>
        <p className="mad-tech__card-desc text-pretty">{tr(pillar.desc)}</p>
      </motion.div>
    </motion.article>
  );
}

export function MadTechPillars() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  return (
    <motion.section
      className="mad-tech section-pad relative isolate overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(46% 40% at 84% 88%, rgba(22,140,255,0.07) 0%, transparent 70%)" }}
      />
      <div className="container-site relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={kickerVar} className="mb-7 flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="kicker text-gold">{tr(MAD_PAGE.techKicker)}</span>
            <span aria-hidden className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </motion.div>
          <motion.h2
            variants={titleVar}
            className="font-display text-3xl font-extrabold leading-[1.15] text-balance sm:text-4xl lg:text-5xl"
          >
            {tr(MAD_PAGE.techTitle)}
          </motion.h2>
          <motion.p
            variants={subVar}
            className="mt-6 text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(MAD_PAGE.techSub)}
          </motion.p>
        </div>

        {/* ── three refined pillars ── */}
        <div className="mad-tech__grid">
          {MAD_PAGE.techPillars.map((pillar, i) => (
            <TechCard key={i} pillar={pillar} index={i} />
          ))}
        </div>

        <motion.p
          variants={platformsVar}
          className="mt-10 text-center text-[12.5px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
        >
          {tr(MAD_PAGE.platforms)}
        </motion.p>
      </div>
    </motion.section>
  );
}
