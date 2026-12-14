"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   لماذا جانوس؟ — cinematic philosophy section.

   A monumental architectural environment (no cards): the
   approved two-faced Janus statue as the central hero on an
   illuminated pedestal over a reflective ground plane, a
   circular blue halo behind it, classical column silhouettes
   at the distant edges, and the four approved principle
   illustrations floating around it in an open editorial,
   asymmetrical composition — each connected to the statue by
   a thin curved light line drawn on scroll. Light mode is a
   designed daytime interpretation. Approved copy verbatim.
   Reduced-motion safe; no numeric markers.
   ============================================================ */

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── approved assets — statue + four principles (index-aligned
     with MAD_PAGE.whyItems: strategy / ux / tech / partnership) ── */
const STATUE = {
  src: "/services/mad-why-statue.png",
  w: 640,
  h: 585,
  alt: { ar: "تمثال جانوس الكلاسيكي ذو الوجهين ينظر إلى وجهتين", en: "Two-faced classical Janus statue" },
};
const ITEM_ART = [
  {
    src: "/services/mad-why-strategy.png",
    alt: { ar: "تفكير استراتيجي: هدف وسهم ورقعة تخطيط ومؤشرات نمو", en: "Strategic thinking: target, planning board and growth" },
  },
  {
    src: "/services/mad-why-ux.png",
    alt: { ar: "تجربة مستخدم مبنية حول المستخدم: نافذة ملف وحطام وموبايل", en: "User-centered experience: profile window and phone" },
  },
  {
    src: "/services/mad-why-tech.png",
    alt: { ar: "تقنية مناسبة للمشروع: طبقات كود وترس وقاعدة بيانات وسحابة", en: "Project-suited technology: code layers, database and cloud" },
  },
  {
    src: "/services/mad-why-partnership.png",
    alt: { ar: "شراكة مستمرة: مصافحة ونمو ودعم متواصل", en: "Ongoing partnership: handshake, growth and support" },
  },
];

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
const statueVar: Variants = {
  hidden: { opacity: 0, scale: 0.93, y: 26 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.85, delay: 0.18, ease: EASE } },
};
const itemVar: Variants = {
  hidden: (side: number) => ({ opacity: 0, x: side * 24, y: 12 }),
  show: (side: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.62, delay: 0.55, ease: EASE },
  }),
};
const artVar: Variants = {
  hidden: { opacity: 0, scale: 0.55, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 185, damping: 19, delay: 0.68 + i * 0.13 },
  }),
};
const txtVar: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.8 + i * 0.13, ease: EASE },
  }),
};
const closeVar: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 1.3, ease: EASE } },
};

type Pt = { x: number; y: number };

/* physical side of each principle around the statue:
     0 strategy upper-left · 1 ux upper-right · 2 tech lower-left · 3 partnership lower-right */
const SIDE = [-1, 1, -1, 1]; // -1 = left, +1 = right
const UPPER = [true, true, false, false];

function quadPath(a: Pt, b: Pt, bend: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 + bend;
  const r = (v: number) => Math.round(v * 10) / 10;
  return `M ${r(a.x)} ${r(a.y)} Q ${r(mx)} ${r(my)}, ${r(b.x)} ${r(b.y)}`;
}

export function MadWhyJanus() {
  const { tr } = useLang();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const statueRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const linkRefs = useRef<(SVGPathElement | null)[]>([]);
  const linkMeta = useRef<{ L: number; from: number; to: number }[] | null>(null);
  const progressRef = useRef(0);

  /* mobile compact scene refs (parallel to the desktop arena) */
  const mArenaRef = useRef<HTMLDivElement | null>(null);
  const mStatueRef = useRef<HTMLDivElement | null>(null);
  const mNodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mLinkRefs = useRef<(SVGPathElement | null)[]>([]);
  const mLinkMeta = useRef<{ L: number; from: number; to: number }[] | null>(null);

  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [links, setLinks] = useState<string[]>([]);
  const [mBox, setMBox] = useState<{ w: number; h: number } | null>(null);
  const [mLinks, setMLinks] = useState<string[]>([]);
  const [hot, setHot] = useState(-1);
  const hotT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.55"],
  });
  const haloOp = useTransform(scrollYProgress, [0.05, 0.34], [0, 1]);
  const haloStyle = reduced ? { opacity: 1 } : { opacity: haloOp };

  /* statue — very subtle parallax depth (translate only, no rotation) */
  const parallaxY = useSpring(0, { stiffness: 130, damping: 19 });

  /* measure the four connectors: node edges → statue halo.
     Each layout (desktop arena / mobile compact scene) is measured
     independently — one being hidden must not block the other. */
  useEffect(() => {
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        /* desktop arena (hidden below lg — width 0 then) */
        const arena = arenaRef.current;
        const statue = statueRef.current;
        if (arena && statue) {
          const ar = arena.getBoundingClientRect();
          if (ar.width >= 60) {
            const sr = statue.getBoundingClientRect();
            const scx = sr.left + sr.width / 2 - ar.left;
            const scy = sr.top + sr.height / 2 - ar.top;
            const ds: string[] = [];
            nodeRefs.current.forEach((n, i) => {
              if (!n) return;
              const r = n.getBoundingClientRect();
              const nx = r.left + r.width / 2 - ar.left;
              const ny = r.top + r.height / 2 - ar.top;
              const sx = scx + SIDE[i] * sr.width * 0.34;
              const sy = scy + (UPPER[i] ? -sr.height * 0.16 : sr.height * 0.12);
              const bend = UPPER[i] ? -44 : 46;
              ds[i] = quadPath({ x: sx, y: sy }, { x: nx, y: ny }, bend);
            });
            setBox({ w: ar.width, h: ar.height });
            setLinks((prev) => (prev.join("|") === ds.join("|") ? prev : ds));
          }
        }

        /* mobile compact scene: connectors radiate from behind the statue
           (measured from just off its centre, so each thin curve emerges
           from the bust toward its principle illustration's inner-corner
           node) — the same visual relationship as the desktop arena */
        const mArena = mArenaRef.current;
        const mStatue = mStatueRef.current;
        if (mArena && mStatue) {
          const mr = mArena.getBoundingClientRect();
          if (mr.width >= 60) {
            const tr2 = mStatue.getBoundingClientRect();
            const tcx = tr2.left + tr2.width / 2 - mr.left;
            const tcy = tr2.top + tr2.height / 2 - mr.top;
            const mds: string[] = [];
            mNodeRefs.current.forEach((n, i) => {
              if (!n) return;
              const r = n.getBoundingClientRect();
              const nx = r.left + r.width / 2 - mr.left;
              const ny = r.top + r.height / 2 - mr.top;
              const sx = tcx + SIDE[i] * tr2.width * 0.06;
              const sy = tcy + (UPPER[i] ? -tr2.height * 0.08 : tr2.height * 0.06);
              const bend = UPPER[i] ? -26 : 28;
              mds[i] = quadPath({ x: sx, y: sy }, { x: nx, y: ny }, bend);
            });
            setMBox({ w: mr.width, h: mr.height });
            setMLinks((prev) => (prev.join("|") === mds.join("|") ? prev : mds));
          }
        }
      });
    };
    run();
    const ro = new ResizeObserver(run);
    if (arenaRef.current) ro.observe(arenaRef.current);
    if (mArenaRef.current) ro.observe(mArenaRef.current);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  /* link lengths + draw ranges once painted */
  useEffect(() => {
    if (links.length && box) {
      linkMeta.current = links.map((_, i) => {
        const el = linkRefs.current[i];
        let L = 0;
        try {
          L = el?.getTotalLength() ?? 0;
        } catch {
          L = 0;
        }
        return { L: L || 1, from: 0.16 + i * 0.11, to: 0.16 + i * 0.11 + 0.22 };
      });
    } else linkMeta.current = null;
    if (mLinks.length && mBox) {
      mLinkMeta.current = mLinks.map((_, i) => {
        const el = mLinkRefs.current[i];
        let L = 0;
        try {
          L = el?.getTotalLength() ?? 0;
        } catch {
          L = 0;
        }
        return { L: L || 1, from: 0.07 + i * 0.08, to: 0.07 + i * 0.08 + 0.17 };
      });
    } else mLinkMeta.current = null;
    if (reduced) applyProgress(1);
    else applyProgress(progressRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [links, box, mLinks, mBox, reduced]);

  function applyProgress(v: number) {
    progressRef.current = v;
    const metas = linkMeta.current;
    if (metas) {
      metas.forEach((m, i) => {
        const el = linkRefs.current[i];
        if (!el) return;
        const p = Math.max(0, Math.min(1, (v - m.from) / (m.to - m.from)));
        el.style.strokeDasharray = `${m.L}`;
        el.style.strokeDashoffset = `${m.L * (1 - p)}`;
        const node = nodeRefs.current[i];
        if (node) {
          const on = p >= 0.96;
          if (on !== (node.dataset.on === "1")) node.dataset.on = on ? "1" : "0";
        }
      });
    }
    const mmetas = mLinkMeta.current;
    if (mmetas) {
      mmetas.forEach((m, i) => {
        const el = mLinkRefs.current[i];
        if (!el) return;
        const p = Math.max(0, Math.min(1, (v - m.from) / (m.to - m.from)));
        el.style.strokeDasharray = `${m.L}`;
        el.style.strokeDashoffset = `${m.L * (1 - p)}`;
        const node = mNodeRefs.current[i];
        if (node) {
          const on = p >= 0.96;
          if (on !== (node.dataset.on === "1")) node.dataset.on = on ? "1" : "0";
        }
      });
    }
  }

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return;
    applyProgress(v);
  });

  /* touch: a brief highlight of the tapped principle — its scene
     illustration, connector and title respond (mouse hover keeps the
     desktop behaviour on the arena) */
  function flashHot(i: number) {
    setHot(i);
    if (hotT.current) clearTimeout(hotT.current);
    hotT.current = setTimeout(() => setHot(-1), 900);
  }

  const items = MAD_PAGE.whyItems;

  return (
    <motion.section
      ref={sectionRef}
      className="mad-why section-pad relative isolate overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.16 }}
    >
      {/* ── architectural scenery: atmosphere, distant columns, ground ── */}
      <div className="mad-why__scenery" aria-hidden>
        <span className="mad-why__sky" />
        <span className="mad-why__ground" />
        <svg className="mad-why__columns mad-why__columns--l" viewBox="0 0 150 620" fill="none" aria-hidden>
          <path className="mad-why__col mad-why__col--back" d="M 12 96 L 12 560 L 4 560 L 4 574 L 46 574 L 46 560 L 38 560 L 38 96 L 46 96 L 46 82 L 52 76 L 52 62 L 0 62 L 0 76 Z" />
          <path className="mad-why__col" d="M 104 60 L 104 560 L 94 560 L 94 574 L 142 574 L 142 560 L 132 560 L 132 60 L 142 60 L 142 46 L 148 40 L 148 26 L 88 26 L 88 40 Z" />
        </svg>
        <svg className="mad-why__columns mad-why__columns--r" viewBox="0 0 150 620" fill="none" aria-hidden>
          <path className="mad-why__col mad-why__col--back" d="M 104 128 L 104 560 L 96 560 L 96 574 L 138 574 L 138 560 L 130 560 L 130 128 L 138 128 L 138 114 L 144 108 L 144 94 L 92 94 L 92 108 Z" />
          <path className="mad-why__col" d="M 46 60 L 46 560 L 36 560 L 36 574 L 84 574 L 84 560 L 74 560 L 74 60 L 84 60 L 84 46 L 90 40 L 90 26 L 30 26 L 30 40 Z" />
        </svg>
        <span className="mad-why__dust" />
      </div>

      <div className="container-site relative">
        {/* ── heading (approved copy) ── */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={kickerVar} className="mb-6 flex items-center justify-center gap-4">
            <span aria-hidden className="mad-cine-rule" />
            <span className="mad-cine-kicker">{tr(MAD_PAGE.whyKicker)}</span>
            <span aria-hidden className="mad-cine-rule mad-cine-rule--end" />
          </motion.div>
          <motion.h2
            variants={titleVar}
            className="font-display text-3xl font-extrabold leading-[1.12] text-balance sm:text-4xl lg:text-[2.9rem]"
          >
            {tr(MAD_PAGE.whyTitle)}
          </motion.h2>
          <motion.p
            variants={subVar}
            className="mt-5 text-pretty text-[15px] leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(MAD_PAGE.whyIntro)}
          </motion.p>
        </div>

        {/* ── desktop arena: statue hero + four floating principles ── */}
        <div
          className="mad-why__arena relative hidden lg:block"
          ref={arenaRef}
          onPointerMove={(e) => {
            if (reduced || e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            parallaxY.set(((e.clientY - r.top) / r.height - 0.5) * 8);
          }}
          onPointerLeave={() => parallaxY.set(0)}
        >
          {/* measured light connectors (statue → each principle) */}
          <svg
            className="mad-why__links"
            viewBox={box ? `0 0 ${box.w} ${box.h}` : "0 0 100 100"}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="mwLink" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#168CFF" />
                <stop offset="1" stopColor="#20CFFF" />
              </linearGradient>
            </defs>
            {links.map((d, i) => (
              <path
                key={i}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                className={`mad-why__link ${hot === i ? "is-hot" : ""}`}
                d={d}
              />
            ))}
          </svg>

          {/* center: the statue hero with halo, pedestal & reflection */}
          <div className="mad-why__center" ref={statueRef}>
            <motion.div className="mad-why__halo" style={haloStyle} aria-hidden>
              <span className="mad-why__halo-glow" />
              <span className="mad-why__halo-ring" />
              <span className="mad-why__halo-ring mad-why__halo-ring--dash" />
            </motion.div>
            <motion.div variants={statueVar} className="mad-why__statue">
              <motion.div style={reduced ? undefined : { y: parallaxY }} className="mad-why__statue-par">
                <div className="mad-why__statue-box">
                  <Image
                    src={STATUE.src}
                    alt={tr(STATUE.alt as typeof STATUE.alt)}
                    fill
                    sizes="(min-width: 1024px) 400px, 80vw"
                    className="object-contain"
                    draggable={false}
                    priority={false}
                  />
                </div>
              </motion.div>
            </motion.div>
            <span className="mad-why__pedestal" aria-hidden />
            <div className="mad-why__reflect" aria-hidden>
              <div className="mad-why__reflect-box">
                <Image
                  src={STATUE.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 340px, 70vw"
                  className="object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* four principles — open editorial clusters, asymmetrical */}
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVar}
              custom={SIDE[i]}
              className={`mad-why__item mad-why__item--${i} ${hot === i ? "is-hot" : ""}`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHot(i);
              }}
              onPointerLeave={() => setHot(-1)}
            >
              <span
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className={`mad-why__node ${hot === i ? "is-hot" : ""}`}
                data-on="0"
                aria-hidden
              />
              <motion.div variants={artVar} custom={i} className="mad-why__art">
                <motion.div
                  className="mad-why__art-float"
                  animate={reduced ? { y: 0 } : { y: [0, -5, 0] }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 5.3 + i * 0.4, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1.5 + i * 0.25 }
                  }
                >
                  <div className="mad-why__art-box mad-why__art-box--i0">
                    <Image
                      src={ITEM_ART[i].src}
                      alt={tr(ITEM_ART[i].alt as (typeof ITEM_ART)[number]["alt"])}
                      fill
                      sizes="(min-width: 1024px) 200px, 62vw"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>
                </motion.div>
              </motion.div>
              <motion.div variants={txtVar} custom={i} className="mad-why__txt">
                <h3 className="mad-why__item-title font-display">{tr(item.title)}</h3>
                <p className="mad-why__item-desc text-pretty">{tr(item.desc)}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ── mobile / tablet: the desktop arena translated to portrait —
             the statue + halo centred as the monument, the four
             principle illustrations on the halo ring at the corners
             with thin curved light connectors drawn on scroll, then
             the four open editorial text groups below (fine light
             separators, no cards) ── */}
        <div className="mad-why__mmount lg:hidden">
          <div className="mad-why__mscene" ref={mArenaRef}>
            <motion.div className="mad-why__halo" style={haloStyle} aria-hidden>
              <span className="mad-why__halo-glow" />
              <span className="mad-why__halo-ring" />
              <span className="mad-why__halo-ring mad-why__halo-ring--dash" />
            </motion.div>
            <svg
              className="mad-why__links mad-why__mlinks"
              viewBox={mBox ? `0 0 ${mBox.w} ${mBox.h}` : "0 0 100 100"}
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="mwLinkM" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#168CFF" />
                  <stop offset="1" stopColor="#20CFFF" />
                </linearGradient>
              </defs>
              {mLinks.map((d, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    mLinkRefs.current[i] = el;
                  }}
                  className={`mad-why__link ${hot === i ? "is-hot" : ""}`}
                  d={d}
                />
              ))}
            </svg>
            <div className="mad-why__msc-center" ref={mStatueRef}>
              <motion.div variants={statueVar} className="mad-why__msc-statue">
                <div className="mad-why__statue-box">
                  <Image
                    src={STATUE.src}
                    alt={tr(STATUE.alt as typeof STATUE.alt)}
                    fill
                    sizes="(max-width: 1023px) 46vw, 400px"
                    className="object-contain"
                    draggable={false}
                    priority={false}
                  />
                </div>
                <span className="mad-why__pedestal" aria-hidden />
                <div className="mad-why__reflect" aria-hidden>
                  <div className="mad-why__reflect-box">
                    <Image
                      src={STATUE.src}
                      alt=""
                      fill
                      sizes="(max-width: 1023px) 36vw, 340px"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
            {items.map((item, i) => (
              <div
                key={i}
                className={`mad-why__msart mad-why__msart--${i} ${hot === i ? "is-hot" : ""}`}
                onPointerDown={(e) => {
                  if (e.pointerType !== "mouse") flashHot(i);
                }}
              >
                <span
                  ref={(el) => {
                    mNodeRefs.current[i] = el;
                  }}
                  className={`mad-why__node ${hot === i ? "is-hot" : ""}`}
                  data-on="0"
                  aria-hidden
                />
                <motion.div variants={artVar} custom={i} className="mad-why__msart-anim">
                  <motion.div
                    className="mad-why__art-float"
                    animate={reduced ? { y: 0 } : { y: [0, -4, 0] }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 5.1 + i * 0.4, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1.4 + i * 0.22 }
                    }
                  >
                    <div className="mad-why__msart-box">
                      <Image
                        src={ITEM_ART[i].src}
                        alt={tr(ITEM_ART[i].alt as (typeof ITEM_ART)[number]["alt"])}
                        fill
                        sizes="(max-width: 1023px) 31vw, 200px"
                        className="object-contain"
                        draggable={false}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
          {items.map((item, i) => (
            <div key={i} className={`mad-why__mgroup ${i % 2 ? "mad-why__mgroup--alt" : ""}`}>
              <div className="mad-why__sep" aria-hidden>
                <span className="mad-why__sepnode" data-on="1" />
              </div>
              <motion.div
                variants={itemVar}
                custom={SIDE[i]}
                className={`mad-why__mtext ${i % 2 ? "mad-why__mtext--alt" : ""} ${hot === i ? "is-hot" : ""}`}
                onPointerDown={(e) => {
                  if (e.pointerType !== "mouse") flashHot(i);
                }}
              >
                <h3 className="mad-why__item-title font-display">{tr(item.title)}</h3>
                <p className="mad-why__item-desc text-pretty">{tr(item.desc)}</p>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.p variants={closeVar} className="mad-why__closing">
          {tr(MAD_PAGE.whyClosing)}
        </motion.p>
      </div>
    </motion.section>
  );
}
