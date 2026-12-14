"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type Variants,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   من الفكرة إلى الإطلاق. — Cinematic journey section.

   An open panoramic journey landscape (no cards, no numeric
   markers): a deep-navy environment with landscape silhouettes
   and a luminous blue horizon; one curved electric-blue path
   measured at runtime through the five glowing stage nodes —
   drawn progressively on scroll while a travelling light moves
   along it in semantic order (RTL: right→left). Each stage is
   an independent 3D illustration hovering above its text at
   its own elevation. Light-mode is a designed daytime
   interpretation (ivory atmosphere, pale-blue silhouettes),
   not an inversion. Approved copy preserved verbatim; the
   two new illustrations (planning / development) match the
   supplied JANUS 3D family. Reduced-motion safe.
   ============================================================ */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── approved illustration assets — index-aligned with MAD_PAGE.stages.
     0 idea bulb · 1 planning (new) · 2 interface design ·
     3 development & integration (new) · 4 testing & launch ── */
const ART = [
  {
    src: "/services/mad-journey-idea.png",
    w: 640,
    h: 427,
    alt: {
      ar: "مصباح فكرة متوهج بضوء دافئ وحلقات مدارية زرقاء",
      en: "Glowing idea bulb with orbital rings",
    },
  },
  {
    src: "/services/mad-journey-planning.png",
    w: 596,
    h: 480,
    alt: {
      ar: "مخطط رحلة المستخدم وشاشات نموذجية متصلة بمسار ضوئي",
      en: "User-journey map with wireframe screens on a glowing flow",
    },
  },
  {
    src: "/services/mad-journey-design.png",
    w: 640,
    h: 480,
    alt: {
      ar: "تصميم الواجهات ونظام الألوان على حاسوب محمول",
      en: "UI design screens and color system on a laptop",
    },
  },
  {
    src: "/services/mad-journey-development.png",
    w: 640,
    h: 460,
    alt: {
      ar: "تطوير التطبيق ووحداته وربطه بالخدمات والأنظمة",
      en: "App modules and API integration with services",
    },
  },
  {
    src: "/services/mad-journey-launch.png",
    w: 640,
    h: 480,
    alt: {
      ar: "اختبار التطبيق وإطلاقه في المتاجر بصاروخ وقائمة تحقق",
      en: "App testing and store launch with rocket and checklist",
    },
  },
];

/* ── motion choreography (Dynamic-Interactive family) ── */
const kickerVar: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.04, ease: EASE } },
};
const titleVar: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.14, ease: EASE } },
};
const subVar: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.24, ease: EASE } },
};
const artVar: Variants = {
  hidden: { opacity: 0, scale: 0.55, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 185, damping: 19, delay: 0.5 + i * 0.13 },
  }),
};
const txtVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.62 + i * 0.13, ease: EASE },
  }),
};
const closeVar: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 1.25, ease: EASE } },
};

type Pt = { x: number; y: number };

/* Catmull-Rom → cubic bezier: a smooth lit route through the nodes. */
function smoothPath(pts: Pt[]) {
  if (pts.length < 2) return "";
  const r = (v: number) => Math.round(v * 10) / 10;
  let d = `M ${r(pts[0].x)} ${r(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${r(c1x)} ${r(c1y)}, ${r(c2x)} ${r(c2y)}, ${r(p2.x)} ${r(p2.y)}`;
  }
  return d;
}

type Measured = {
  d: string;
  box: { w: number; h: number };
  pts: Pt[];
  L: number;
  ts: number[];
};

/* Measure a journey layout: node centers relative to the stage, the
   extended smooth route through them, and (after paint) the node
   thresholds along the route length. */
function measureStage(
  stage: HTMLElement | null,
  nodes: (HTMLSpanElement | null)[],
  vertical = false
): { d: string; box: { w: number; h: number }; pts: Pt[] } | null {
  if (!stage) return null;
  const sr = stage.getBoundingClientRect();
  if (sr.width < 40 || sr.height < 40) return null;
  const pts: Pt[] = [];
  for (const n of nodes) {
    if (!n) return null;
    const r = n.getBoundingClientRect();
    pts.push({ x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top });
  }
  if (pts.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return null;
  /* cinematic entry/exit: the route rises slightly toward the luminous
     horizon before the first node and after the last one (never dipping
     into the text zone below the nodes); vertical journeys extend toward
     the section top and stop right after the last node */
  const first = pts[0];
  const last = pts[pts.length - 1];
  let start: Pt;
  let end: Pt;
  if (vertical) {
    /* portrait journeys: the route begins a little above the first
       node (emerging from behind its artwork's base) and ends just
       past the last node — no long pre-run into the heading zone */
    start = { x: first.x, y: Math.max(24, first.y - 26) };
    end = { x: last.x, y: last.y + 14 };
  } else {
    const dir = first.x > last.x ? 1 : -1;
    const ext = Math.min(70, sr.width * 0.055);
    start = { x: first.x + dir * ext, y: first.y - 26 };
    end = { x: last.x - dir * ext, y: last.y - 26 };
  }
  return { d: smoothPath([start, ...pts, end]), box: { w: sr.width, h: sr.height }, pts };
}

/* Node fractions along the drawn route (sampled), for ordered
   illumination as the travelling light passes each node. */
function routeThresholds(
  pathEl: SVGPathElement | null,
  pts: Pt[]
): { L: number; ts: number[] } | null {
  if (!pathEl) return null;
  let L = 0;
  try {
    L = pathEl.getTotalLength();
  } catch {
    return null;
  }
  if (!L || !Number.isFinite(L)) return null;
  const S = 220;
  const samples: Pt[] = [];
  for (let s = 0; s <= S; s++) {
    const p = pathEl.getPointAtLength((L * s) / S);
    samples.push({ x: p.x, y: p.y });
  }
  const ts = pts.map((n) => {
    let bi = 0;
    let bd = Infinity;
    for (let s = 0; s <= S; s++) {
      const d = (samples[s].x - n.x) ** 2 + (samples[s].y - n.y) ** 2;
      if (d < bd) {
        bd = d;
        bi = s;
      }
    }
    return bi / S;
  });
  return { L, ts };
}

export function MadJourney() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mStageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mNodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement | null>(null);
  const mPathRef = useRef<SVGPathElement | null>(null);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const coreRef = useRef<SVGCircleElement | null>(null);
  const mHaloRef = useRef<SVGCircleElement | null>(null);
  const mCoreRef = useRef<SVGCircleElement | null>(null);

  const deskMeta = useRef<Measured | null>(null);
  const mobMeta = useRef<Measured | null>(null);
  const progressRef = useRef(0);

  const [desk, setDesk] = useState<{ d: string; box: { w: number; h: number }; pts: Pt[] } | null>(null);
  const [mob, setMob] = useState<{ d: string; box: { w: number; h: number }; pts: Pt[] } | null>(null);
  const [hot, setHot] = useState(-1);
  const hotT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.55"],
  });

  /* apply a draw progress [0..1] to one measured layout */
  function applyToLayout(
    m: Measured | null,
    pathEl: SVGPathElement | null,
    halo: SVGCircleElement | null,
    core: SVGCircleElement | null,
    nodeEls: (HTMLSpanElement | null)[],
    v: number
  ) {
    if (!m || !pathEl) return;
    const drawn = Math.max(0, Math.min(1, v));
    pathEl.style.strokeDasharray = `${m.L}`;
    pathEl.style.strokeDashoffset = `${m.L * (1 - drawn)}`;
    nodeEls.forEach((el, i) => {
      if (!el) return;
      const on = drawn >= (m.ts[i] ?? 1) - 0.02;
      if (on !== (el.dataset.on === "1")) el.dataset.on = on ? "1" : "0";
    });
    const showPulse = !reduced && drawn > 0.02 && drawn < 0.985;
    const pt = showPulse ? pathEl.getPointAtLength(drawn * m.L) : null;
    for (const c of [halo, core]) {
      if (!c) continue;
      if (pt) {
        c.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        c.style.opacity = "1";
      } else {
        c.style.opacity = "0";
      }
    }
  }

  function applyProgress(v: number) {
    progressRef.current = v;
    applyToLayout(deskMeta.current, pathRef.current, haloRef.current, coreRef.current, nodeRefs.current, v);
    applyToLayout(mobMeta.current, mPathRef.current, mHaloRef.current, mCoreRef.current, mNodeRefs.current, v);
  }

  /* 1) measure both layouts (re-measured on resize) */
  useEffect(() => {
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const d = measureStage(stageRef.current, nodeRefs.current);
        setDesk((prev) =>
          prev && d && prev.d === d.d && prev.box.w === d.box.w ? prev : d
        );
        const m = measureStage(mStageRef.current, mNodeRefs.current, true);
        setMob((prev) =>
          prev && m && prev.d === m.d && prev.box.w === m.box.w ? prev : m
        );
      });
    };
    run();
    const ro = new ResizeObserver(run);
    if (stageRef.current) ro.observe(stageRef.current);
    if (mStageRef.current) ro.observe(mStageRef.current);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  /* 2) once the route is painted, compute lengths + thresholds */
  useEffect(() => {
    if (desk) {
      const t = routeThresholds(pathRef.current, desk.pts);
      if (t) deskMeta.current = { ...desk, ...t };
    } else deskMeta.current = null;
    if (mob) {
      const t = routeThresholds(mPathRef.current, mob.pts);
      if (t) mobMeta.current = { ...mob, ...t };
    } else mobMeta.current = null;
    if (reduced) applyProgress(1);
    else applyProgress(progressRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desk, mob, reduced]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return;
    applyProgress(v);
  });

  /* touch: a brief highlight of the tapped stage (mouse hover keeps
     the desktop behaviour on the panoramic stage) */
  function flashHot(i: number) {
    setHot(i);
    if (hotT.current) clearTimeout(hotT.current);
    hotT.current = setTimeout(() => setHot(-1), 900);
  }

  const stages = MAD_PAGE.stages;

  return (
    <motion.section
      id="development-journey"
      ref={sectionRef}
      className="mad-journey section-pad relative isolate overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.16 }}
    >
      {/* ── cinematic scenery: navy atmosphere, silhouettes, horizon ── */}
      <div className="mad-journey__scenery" aria-hidden>
        <span className="mad-journey__sky" />
        <span className="mad-journey__horizon" />
        <svg
          className="mad-journey__hills"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            className="mad-journey__hill mad-journey__hill--far"
            d="M0 190 C 160 150 340 208 520 186 C 760 156 900 214 1120 190 C 1260 174 1360 196 1440 184 L 1440 300 L 0 300 Z"
          />
          <path
            className="mad-journey__hill mad-journey__hill--near"
            d="M0 244 C 180 216 360 252 560 238 C 800 220 980 256 1200 240 C 1320 232 1400 246 1440 240 L 1440 300 L 0 300 Z"
          />
          <path className="mad-journey__spire" d="M 176 300 L 176 208 L 184 202 L 192 208 L 192 300 Z" />
          <path className="mad-journey__spire" d="M 1258 300 L 1258 224 L 1266 219 L 1274 224 L 1274 300 Z" />
        </svg>
        <span className="mad-journey__dust" />
      </div>

      <div className="container-site relative">
        {/* ── heading: kicker / title / subtitle (approved copy) ── */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={kickerVar} className="mb-6 flex items-center justify-center gap-4">
            <span aria-hidden className="mad-cine-rule" />
            <span className="mad-cine-kicker">{tr(MAD_PAGE.journeyKicker)}</span>
            <span aria-hidden className="mad-cine-rule mad-cine-rule--end" />
          </motion.div>
          <motion.h2
            variants={titleVar}
            className="font-display text-3xl font-extrabold leading-[1.12] text-balance sm:text-4xl lg:text-[2.9rem]"
          >
            {tr(MAD_PAGE.journeyTitle)}
          </motion.h2>
          <motion.p
            variants={subVar}
            className="mt-5 text-pretty text-[15px] leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(MAD_PAGE.journeySub)}
          </motion.p>
        </div>

        {/* ── desktop: panoramic stage — the measured lit route + five
             stages at their own elevations (RTL: first stage at right) ── */}
        <div className="mad-journey__stage relative hidden lg:block" ref={stageRef}>
          <svg
            className="mad-journey__svg"
            viewBox={desk ? `0 0 ${desk.box.w} ${desk.box.h}` : "0 0 100 100"}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="mjGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#20CFFF" />
                <stop offset="0.5" stopColor="#168CFF" />
                <stop offset="1" stopColor="#20CFFF" />
              </linearGradient>
            </defs>
            {desk && <path className="mad-journey__ghost" d={desk.d} />}
            <path ref={pathRef} className="mad-journey__route" d={desk?.d ?? ""} />
            <circle ref={haloRef} className="mad-journey__pulse-halo" r="9" />
            <circle ref={coreRef} className="mad-journey__pulse-core" r="3.4" />
          </svg>
          <div className="mad-journey__cols">
            {stages.map((stage, i) => (
              <div
                key={i}
                className={`mad-journey__st mad-journey__st--${i} ${hot === i ? "is-hot" : ""}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHot(i);
                }}
                onPointerLeave={() => setHot(-1)}
              >
                <motion.div className="mad-journey__art" variants={artVar} custom={i}>
                  <motion.div
                    className="mad-journey__art-float"
                    animate={reduced ? { y: 0 } : { y: [0, -6, 0] }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 5.4 + i * 0.35, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1.4 + i * 0.2 }
                    }
                  >
                    <div
                      className="mad-journey__art-box"
                      style={{ aspectRatio: `${ART[i].w} / ${ART[i].h}` }}
                    >
                      <Image
                        src={ART[i].src}
                        alt={tr(ART[i].alt as (typeof ART)[number]["alt"])}
                        fill
                        sizes="(min-width: 1024px) 24vw, 90vw"
                        className="object-contain"
                        draggable={false}
                      />
                    </div>
                  </motion.div>
                </motion.div>
                <span
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  className={`mad-journey__node ${hot === i ? "is-hot" : ""}`}
                  data-on="0"
                  aria-hidden
                />
                <motion.div variants={txtVar} custom={i} className="mad-journey__txt">
                  <h3 className="mad-journey__st-title font-display">{tr(stage.title)}</h3>
                  <p className="mad-journey__st-desc text-pretty">{tr(stage.desc)}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* ── mobile / tablet: the approved panorama rotated into
             portrait — each artwork hovers above its glowing node and
             its title/description on alternating sides, and one
             continuous curved route is measured at runtime through
             the five nodes (a vertical S mirroring the desktop path) ── */}
        <div className="mad-journey__mstage relative lg:hidden" ref={mStageRef}>
          <svg
            className="mad-journey__svg"
            viewBox={mob ? `0 0 ${mob.box.w} ${mob.box.h}` : "0 0 100 100"}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="mjGradM" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#20CFFF" />
                <stop offset="1" stopColor="#168CFF" />
              </linearGradient>
            </defs>
            {mob && <path className="mad-journey__ghost" d={mob.d} />}
            <path ref={mPathRef} className="mad-journey__route" d={mob?.d ?? ""} />
            <circle ref={mHaloRef} className="mad-journey__pulse-halo" r="7" />
            <circle ref={mCoreRef} className="mad-journey__pulse-core" r="2.6" />
          </svg>
          {stages.map((stage, i) => (
            <div
              key={i}
              className={`mad-journey__mst ${i % 2 ? "mad-journey__mst--alt" : ""} ${hot === i ? "is-hot" : ""}`}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") flashHot(i);
              }}
            >
              <motion.div className="mad-journey__mart" variants={artVar} custom={i}>
                <motion.div
                  className="mad-journey__art-float"
                  animate={reduced ? { y: 0 } : { y: [0, -5, 0] }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 5.2 + i * 0.35, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1.3 + i * 0.15 }
                  }
                >
                  <div className="mad-journey__mart-box" style={{ aspectRatio: `${ART[i].w} / ${ART[i].h}` }}>
                    <Image
                      src={ART[i].src}
                      alt={tr(ART[i].alt as (typeof ART)[number]["alt"])}
                      fill
                      sizes="58vw"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>
                </motion.div>
              </motion.div>
              <span
                ref={(el) => {
                  mNodeRefs.current[i] = el;
                }}
                className={`mad-journey__node ${hot === i ? "is-hot" : ""}`}
                data-on="0"
                aria-hidden
              />
              <motion.div variants={txtVar} custom={i} className="mad-journey__mtxt">
                <h3 className="mad-journey__st-title font-display">{tr(stage.title)}</h3>
                <p className="mad-journey__st-desc text-pretty">{tr(stage.desc)}</p>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.p variants={closeVar} className="mad-journey__closing">
          {tr(MAD_PAGE.journeyClosing)}
        </motion.p>
      </div>
    </motion.section>
  );
}
