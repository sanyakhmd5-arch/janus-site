"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* ============================================================
   Digital Systems — Hero background: "JANUS Digital Environment"
   Layered technical backdrop = digital network + circuit
   architecture + cinematic 3D depth. Decorative ONLY — the hero
   headline, copy, CTAs, dashboard centerpiece and floating
   modules are untouched. Replaces the old blueprint-grid layer.

   Three dedicated responsive compositions (never a cropped
   desktop fragment):
     ≥1024  landscape — illumination behind the stage side
            (AR: stage left · EN: stage right, mirrored via CSS)
     640–1023 portrait tablet + <640 portrait mobile —
            preserveAspectRatio="none" + vector-effect
            non-scaling-stroke: the SVG maps EXACTLY onto the
            real hero box, so the composition always runs from
            the hero's top edge to its bottom edge at any content
            height; design aspect is kept close to real devices,
            so geometry stays natural and edge details never crop.

   Implementation: layered CSS gradients + responsive SVG strands
   with on-curve nodes — no images, no canvas, no new deps.
   Motion = CSS keyframes (node pulses, data-flow dashes, glow
   breathing) + a very restrained desktop scroll parallax via
   framer-motion; all of it frozen under prefers-reduced-motion.
   ============================================================ */

type Pt = [number, number];

/** point on cubic bezier (a → d) at t */
const cub = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
};

/** SVG path data for a cubic bezier */
const pd = (a: Pt, b: Pt, c: Pt, d: Pt) =>
  `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} C ${b[0].toFixed(1)} ${b[1].toFixed(1)}, ${c[0].toFixed(1)} ${c[1].toFixed(1)}, ${d[0].toFixed(1)} ${d[1].toFixed(1)}`;

/* one network strand: curve + on-curve node positions (t params).
   k — 2 strong · 1 mid · 0 faint. flow — seconds per loop of the
   travelling data pulse (undefined = static strand).
   jn — t values whose nodes also carry a small circuit junction
   stub (45° elbow + terminal), so circuitry visibly ROUTES
   between network nodes — a connected graph, not loose stubs. */
type Strand = {
  a: Pt;
  b: Pt;
  c: Pt;
  d: Pt;
  k: 0 | 1 | 2 | 3; /* 3 = extra-faint global thread */
  nodes?: number[];
  flow?: number;
  jn?: number[];
};

/* one circuit trace (orthogonal + 45° routing) with terminal pads.
   pad — 0 square terminal · 1 round terminal. */
type Trace = { d: string; pads?: [number, number, 0 | 1][] };

/* junction stub geometry: diagonal elbow + horizontal run */
const JN_DIRS: [number, number][] = [
  [14, 14],
  [-14, 14],
  [14, -14],
  [-14, -14],
];

/* ── desktop landscape (viewBox 1440×820) — hub behind the stage
   center; edge ornaments kept inside the y 112–712 safe band and
   the outer 90px margins so `slice` scaling on ultra-wide screens
   never cuts a meaningful detail ── */
const NET_DESK: Strand[] = [
  { a: [-30, 148], b: [150, 116], c: [262, 206], d: [424, 368], k: 1, nodes: [0.34, 0.72], jn: [0.34] },
  { a: [-18, 662], b: [160, 718], c: [300, 678], d: [424, 452], k: 1, nodes: [0.38, 0.8] },
  { a: [52, 432], b: [168, 402], c: [298, 396], d: [424, 408], k: 2, nodes: [0.52], flow: 11, jn: [0.5] },
  { a: [96, 286], b: [258, 222], c: [478, 248], d: [642, 334], k: 1, nodes: [0.46], flow: 8.5 },
  { a: [126, 572], b: [298, 614], c: [518, 628], d: [662, 562], k: 1, nodes: [0.5], flow: 10 },
  { a: [402, 84], b: [372, 222], c: [396, 268], d: [424, 384], k: 0, nodes: [0.5] },
  { a: [424, 432], b: [448, 560], c: [452, 640], d: [492, 700], k: 1, nodes: [0.55], flow: 7.5 },
  { a: [424, 402], b: [520, 344], c: [582, 328], d: [662, 298], k: 2, nodes: [0.6] },
  { a: [424, 414], b: [520, 464], c: [572, 482], d: [657, 502], k: 2, nodes: [0.55] },
  { a: [424, 404], b: [338, 330], c: [298, 296], d: [253, 253], k: 1, nodes: [0.6], jn: [0.6] },
  { a: [424, 418], b: [330, 498], c: [298, 520], d: [256, 556], k: 1, nodes: [0.6] },
  { a: [642, 334], b: [762, 298], c: [872, 296], d: [982, 326], k: 0, nodes: [0.5] },
  { a: [662, 562], b: [792, 588], c: [882, 588], d: [992, 568], k: 0, nodes: [0.5] },
  /* extra-faint global threads — the network reads as one continuous
     environment across the full canvas, never only corner ornament;
     the lower thread extends toward the right outer edge so the
     zone above the CTAs never reads as a dead margin */
  { a: [982, 326], b: [1070, 368], c: [1140, 410], d: [1230, 448], k: 3 },
  { a: [992, 568], b: [1080, 540], c: [1150, 520], d: [1356, 530], k: 3, nodes: [0.92] },
  /* outer-edge whispers — terminate on a small node, never dead-end */
  { a: [1452, 150], b: [1400, 178], c: [1372, 204], d: [1352, 232], k: 0, nodes: [0.99] },
  { a: [1452, 660], b: [1400, 634], c: [1372, 612], d: [1352, 588], k: 0, nodes: [0.99] },
];
const TRC_DESK: Trace[] = [
  { d: "M 14 96 H 78 L 108 126 H 160", pads: [[14, 96, 0], [160, 126, 1]] },
  { d: "M 46 96 V 138", pads: [[46, 138, 1]] },
  { d: "M 14 540 H 44 L 62 558", pads: [[62, 558, 1]] },
  { d: "M 18 700 H 96 L 132 664 H 200", pads: [[18, 700, 0], [200, 664, 1]] },
  { d: "M 60 700 V 644 L 92 612", pads: [[92, 612, 1]] },
  { d: "M 1422 154 H 1372 L 1346 180", pads: [[1346, 180, 1]] },
  { d: "M 1424 306 H 1380 L 1360 330", pads: [[1360, 330, 0]] },
  { d: "M 1428 480 H 1386 L 1364 506 V 550", pads: [[1364, 506, 0]] },
  { d: "M 1418 700 H 1360 L 1330 664 H 1296", pads: [[1418, 700, 0], [1296, 664, 1]] },
  { d: "M 1010 690 H 1120", pads: [[1120, 690, 0]] },
  { d: "M 620 696 H 740", pads: [[620, 696, 0]] },
];
const GRID_DESK: [number, number, number, number][] = [
  [6, 40, 152, 84],
  [1282, 602, 152, 88],
];

/* ── tablet portrait (viewBox 768×1300, stretch) — copy band on
   top, stage below center; network runs the full height ── */
const NET_TAB: Strand[] = [
  /* top diagonals END above the eyebrow/headline band (kept faint)
     — never cross the copy zone */
  { a: [-16, 150], b: [64, 186], c: [110, 204], d: [150, 212], k: 0, nodes: [0.5], jn: [0.5] },
  { a: [784, 190], b: [716, 202], c: [672, 208], d: [620, 212], k: 0, nodes: [0.5] },
  /* subliminal global thread behind the copy (8% alpha — below
     legibility threshold, same pattern approved on desktop) */
  { a: [384, 390], b: [372, 540], c: [376, 660], d: [384, 800], k: 3 },
  { a: [384, 870], b: [300, 940], c: [250, 1030], d: [210, 1140], k: 1, nodes: [0.55] },
  { a: [384, 870], b: [470, 940], c: [520, 1030], d: [560, 1140], k: 1, nodes: [0.55] },
  { a: [60, 1240], b: [240, 1160], c: [520, 1156], d: [708, 1236], k: 1, nodes: [0.35, 0.65], flow: 11, jn: [0.35] },
  { a: [40, 300], b: [32, 640], c: [32, 980], d: [40, 1240], k: 0, nodes: [0.5], jn: [0.5] },
  { a: [728, 340], b: [736, 680], c: [736, 1000], d: [728, 1240], k: 0, nodes: [0.5] },
  { a: [90, 1080], b: [170, 1000], c: [240, 920], d: [300, 860], k: 0, nodes: [0.55] },
  { a: [680, 1100], b: [600, 1020], c: [530, 940], d: [470, 870], k: 0, nodes: [0.55] },
  /* hub links START below the CTA row — clean of all copy */
  { a: [240, 700], b: [300, 760], c: [340, 820], d: [384, 870], k: 2, nodes: [0.5] },
  { a: [470, 740], b: [430, 780], c: [410, 820], d: [384, 870], k: 2, nodes: [0.5] },
];
const TRC_TAB: Trace[] = [
  { d: "M 10 80 H 64 L 92 108 H 140", pads: [[10, 80, 0], [140, 108, 1]] },
  { d: "M 758 92 H 700 L 672 120", pads: [[672, 120, 1]] },
  { d: "M 10 1240 H 70 L 102 1208", pads: [[10, 1240, 0], [102, 1208, 1]] },
  { d: "M 758 1244 H 698 L 666 1212", pads: [[666, 1212, 1]] },
  { d: "M 8 680 H 40", pads: [[40, 680, 0]] },
  { d: "M 760 720 H 728", pads: [[728, 720, 0]] },
];
const GRID_TAB: [number, number, number, number][] = [
  [4, 8, 120, 86],
  [644, 1206, 120, 86],
];

/* ── mobile portrait (viewBox 430×1300, stretch) — calm top band
   (copy), connected constellation around the dashboard zone,
   full-height vertical + diagonal strands, circuit details at
   the corners and mid edges ── */
const NET_MOB: Strand[] = [
  /* left-edge diagonal — kept faint + close to the margin so it
     never grazes the headline letterforms */
  { a: [8, 64], b: [20, 190], c: [24, 300], d: [64, 430], k: 0, nodes: [0.3, 0.62] },
  /* top-right diagonal ENDS above the headline box in BOTH languages
     (AR line box tops ≈ vb 213, EN ≈ vb 196 at the tallest wrap) —
     no strand crosses the copy band */
  { a: [386, 80], b: [356, 120], c: [326, 152], d: [276, 185], k: 1, nodes: [0.5] },
  /* top sweep — presence inside the top band; its x-range keeps to
     the side of the eyebrow the label does not occupy */
  { a: [16, 190], b: [92, 166], c: [150, 156], d: [215, 172], k: 0, nodes: [0.5] },
  /* subliminal global thread behind the copy (8% alpha — below
     legibility threshold, same pattern approved on desktop) */
  { a: [215, 330], b: [204, 480], c: [208, 610], d: [215, 720], k: 3 },
  { a: [215, 830], b: [222, 960], c: [218, 1100], d: [212, 1260], k: 1, nodes: [0.45, 0.8], flow: 8.5 },
  { a: [52, 1240], b: [92, 1120], c: [140, 1030], d: [186, 930], k: 1, nodes: [0.5] },
  { a: [380, 1230], b: [340, 1110], c: [296, 1020], d: [246, 930], k: 1, nodes: [0.5] },
  /* bottom closing arc — joins the two lower diagonals so the
     composition terminates with structure instead of stopping */
  { a: [52, 1240], b: [130, 1204], c: [300, 1204], d: [378, 1240], k: 1, nodes: [0.3, 0.7], flow: 12 },
  { a: [42, 220], b: [38, 520], c: [38, 830], d: [44, 1140], k: 0, nodes: [0.35, 0.75], jn: [0.5] },
  { a: [388, 260], b: [392, 560], c: [390, 870], d: [384, 1170], k: 0, nodes: [0.4, 0.8] },
  /* hub approached LATERALLY at hub level — always below every CTA
     row in both languages and both wrap heights, converging behind
     the dashboard's upper edge */
  { a: [92, 760], b: [150, 772], c: [182, 768], d: [214, 775], k: 2, nodes: [0.5] },
  { a: [338, 760], b: [280, 772], c: [248, 768], d: [216, 775], k: 2, nodes: [0.5] },
  { a: [215, 775], b: [170, 825], c: [152, 852], d: [134, 880], k: 1, nodes: [0.5] },
  { a: [215, 775], b: [260, 825], c: [278, 852], d: [296, 880], k: 1, nodes: [0.5] },
];
const TRC_MOB: Trace[] = [
  { d: "M 12 46 H 56 L 78 68", pads: [[12, 46, 0], [78, 68, 1]] },
  { d: "M 418 54 H 368 L 346 76", pads: [[346, 76, 1]] },
  { d: "M 12 1256 H 60 L 84 1232", pads: [[12, 1256, 0], [84, 1232, 1]] },
  { d: "M 418 1252 H 362 L 338 1228", pads: [[338, 1228, 1]] },
  { d: "M 10 610 H 38", pads: [[38, 610, 0]] },
  { d: "M 418 690 H 392", pads: [[392, 690, 0]] },
];
const GRID_MOB: [number, number, number, number][] = [
  [4, 4, 96, 68],
  [330, 1224, 96, 66],
];

/* ── one responsive SVG composition ── */
function HbgNet({
  vb, net, hub, trc, grids, gid, cls, stretch,
}: {
  vb: [number, number];
  net: Strand[];
  hub: Pt;
  trc: Trace[];
  grids: [number, number, number, number][];
  gid: string;
  cls: string;
  stretch?: boolean;
}) {
  const par = stretch ? "none" : "xMidYMid slice";
  const ve = stretch ? { vectorEffect: "non-scaling-stroke" as const } : {};
  let pulseIdx = 0;
  let jnIdx = 0;
  return (
    <svg className={`ds-hbg__svg ${cls}`} viewBox={`0 0 ${vb[0]} ${vb[1]}`} preserveAspectRatio={par} focusable="false">
      <defs>
        <pattern id={gid} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 H 0 V 24" className="ds-hbg__gridline" fill="none" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        </pattern>
      </defs>

      {/* delicate corner grid fragments (never a full-screen grid) */}
      {grids.map((g, i) => (
        <rect key={`g${i}`} className="ds-hbg__gridrect" x={g[0]} y={g[1]} width={g[2]} height={g[3]} fill={`url(#${gid})`} />
      ))}

      {/* circuit architecture — orthogonal + 45° traces with terminals */}
      {trc.map((t, i) => (
        <g key={`t${i}`}>
          <path d={t.d} className="ds-hbg__trace" fill="none" strokeWidth="1" {...ve} />
          {t.pads?.map((p, j) =>
            p[2] === 0 ? (
              <rect key={`p${j}`} className="ds-hbg__pad ds-hbg__pad--sq" x={p[0] - 2.1} y={p[1] - 2.1} width="4.2" height="4.2" />
            ) : (
              <circle key={`p${j}`} className="ds-hbg__pad ds-hbg__pad--ci" cx={p[0]} cy={p[1]} r="2.1" />
            )
          )}
        </g>
      ))}

      {/* digital network — curved strands + on-curve nodes,
          junction nodes carry a small circuit elbow so the
          traces visibly route between network nodes */}
      {net.map((s, i) => {
        const d = pd(s.a, s.b, s.c, s.d);
        return (
          <g key={`n${i}`}>
            <path
              d={d}
              className={`ds-hbg__p ds-hbg__p--${s.k === 2 ? "s" : s.k === 1 ? "m" : s.k === 3 ? "x" : "f"}`}
              fill="none"
              strokeWidth={s.k === 2 ? 1.3 : s.k === 1 ? 1.1 : s.k === 3 ? 0.85 : 0.9}
              {...ve}
            />
            {s.flow !== undefined && (
              <path d={d} className="ds-hbg__flow" fill="none" {...ve} />
            )}
            {s.nodes?.map((t, j) => {
              const [x, y] = cub(s.a, s.b, s.c, s.d, t);
              const r = s.k === 2 ? 3.4 : 2.8;
              const delay = `${((pulseIdx++) * 0.7).toFixed(1)}s`;
              const jn = s.jn?.includes(t);
              let jnEl = null;
              if (jn) {
                const dir = JN_DIRS[jnIdx++ % JN_DIRS.length];
                const ex = x + dir[0];
                const ey = y + dir[1];
                const hx = ex + (dir[0] >= 0 ? 16 : -16);
                jnEl = (
                  <g>
                    <path
                      d={`M ${x.toFixed(1)} ${y.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)} L ${hx.toFixed(1)} ${ey.toFixed(1)}`}
                      className="ds-hbg__trace"
                      fill="none"
                      strokeWidth="1"
                      {...ve}
                    />
                    <circle className="ds-hbg__pad ds-hbg__pad--ci" cx={hx} cy={ey} r="2.1" />
                  </g>
                );
              }
              return (
                <g key={`v${j}`}>
                  {(i + j) % 2 === 0 && <circle className="ds-hbg__halo" cx={x} cy={y} r={r * 2.6} style={{ animationDelay: delay }} />}
                  <circle className={`ds-hbg__nd${s.k === 0 ? " ds-hbg__nd--e" : ""}`} cx={x} cy={y} r={r} />
                  {jnEl}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* central hub — the interconnected core behind the dashboard */}
      <g>
        <circle className="ds-hbg__halo" cx={hub[0]} cy={hub[1]} r="13" style={{ animationDelay: "0.4s" }} />
        <circle className="ds-hbg__nd" cx={hub[0]} cy={hub[1]} r="5.2" />
      </g>
    </svg>
  );
}

/* ============================================================
   The layered background — atmos (CSS gradients) → 3D depth
   planes → network/circuit SVGs → controlled radial glow.
   ============================================================ */
export function DsHeroBg() {
  const reduced = useReducedMotion();
  const [parallax, setParallax] = useState(false);

  /* restrained scroll parallax: desktop pointers only, never under
     prefers-reduced-motion (CSS keyframes are frozen separately) */
  useEffect(() => {
    if (reduced) {
      setParallax(false);
      return;
    }
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setParallax(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [reduced]);

  const { scrollY } = useScroll();
  const netY = useTransform(scrollY, [0, 760], [0, -18]);
  const depthY = useTransform(scrollY, [0, 760], [0, 11]);

  return (
    <div className="ds-hbg" aria-hidden>
      {/* L1 — atmospheric gradients + lighting distribution */}
      <div className="ds-hbg__atmos" />

      {/* L2 — cinematic 3D depth: translucent architectural planes */}
      <motion.div className="ds-hbg__depth" style={parallax ? { y: depthY } : undefined}>
        <span className="ds-hbg__plane ds-hbg__plane--wall" />
        <span className="ds-hbg__plane ds-hbg__plane--floor" />
        <span className="ds-hbg__plane ds-hbg__plane--horizon" />
      </motion.div>

      {/* L3 — digital network + circuit architecture (responsive SVGs) */}
      <motion.div className="ds-hbg__net" style={parallax ? { y: netY } : undefined}>
        <HbgNet cls="ds-hbg__svg--desk" vb={[1440, 820]} net={NET_DESK} hub={[424, 408]} trc={TRC_DESK} grids={GRID_DESK} gid="dsHbgGridD" />
        <HbgNet cls="ds-hbg__svg--tab" vb={[768, 1300]} net={NET_TAB} hub={[384, 870]} trc={TRC_TAB} grids={GRID_TAB} gid="dsHbgGridT" stretch />
        <HbgNet cls="ds-hbg__svg--mob" vb={[430, 1300]} net={NET_MOB} hub={[215, 775]} trc={TRC_MOB} grids={GRID_MOB} gid="dsHbgGridM" stretch />
      </motion.div>

      {/* L4 — controlled radial illumination behind the dashboard */}
      <div className="ds-hbg__glow" />
    </div>
  );
}
