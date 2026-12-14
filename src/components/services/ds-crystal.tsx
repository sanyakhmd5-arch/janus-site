"use client";

import { useId } from "react";

/* ============================================================
   DsCrystal — the central digital core of the connected
   capabilities network (/services/digital-systems, section 4).

   A large double-terminated faceted crystal built as layered SVG:
   12 hand-cut facets (crown / body / pavilion) over an internal
   cyan light core with a vertical energy beam, translucent glass
   fills, metallic facet edges, specular glints and star sparkles,
   a halo that casts light onto the surrounding connection paths,
   and a luminous ground pool. Theme adaptation happens through
   gradient <stop> classes (.dsc-* + .dark overrides in globals.css)
   — the crystal stays luminous on deep navy and stays rich against
   ivory. Floats gently; respects prefers-reduced-motion via CSS.
   ============================================================ */

function useG() {
  const raw = useId().replace(/:/g, "");
  const g = (n: string) => `dsc-${n}${raw}`;
  return {
    crownL: g("cl"), crownFL: g("cfl"), crownFR: g("cfr"), crownR: g("cr"),
    bodyL: g("bl"), bodyFL: g("bfl"), bodyFR: g("bfr"), bodyR: g("br"),
    pavL: g("pl"), pavFL: g("pfl"), pavFR: g("pfr"), pavR: g("pr"),
    core: g("core"), beam: g("beam"), halo: g("halo"), pool: g("pool"),
  };
}

/* Facet geometry (slight 3/4 view, light from top-left) */
const T = "150,26"; /* top apex */
const TLB = "92,118";
const TLF = "76,126";
const TRF = "224,126";
const TRB = "208,118";
const MT = "150,126"; /* top front-edge midpoint (crown split) */
const BLF = "76,292";
const BLB = "92,284";
const MB = "150,292"; /* body front split bottom */
const MBP = "150,288"; /* bottom front-edge midpoint (pavilion split) */
const BRF = "224,292";
const BRB = "208,284";
const B = "150,396"; /* culet */

export function DsCrystal() {
  const G = useG();

  return (
    <svg
      className="ds-crystal"
      viewBox="0 0 300 420"
      aria-hidden
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* ambient halo behind the crystal — casts light onto nearby paths */}
        <radialGradient id={G.halo} cx="50%" cy="52%" r="52%">
          <stop offset="0%" className="dsc-halo-a" />
          <stop offset="55%" className="dsc-halo-b" />
          <stop offset="100%" className="dsc-halo-c" />
        </radialGradient>
        {/* internal light source */}
        <radialGradient id={G.core} cx="50%" cy="46%" r="46%">
          <stop offset="0%" className="dsc-core-a" />
          <stop offset="55%" className="dsc-core-b" />
          <stop offset="100%" className="dsc-core-c" />
        </radialGradient>
        <linearGradient id={G.beam} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="dsc-beam-a" />
          <stop offset="45%" className="dsc-beam-b" />
          <stop offset="100%" className="dsc-beam-c" />
        </linearGradient>
        {/* facet gradients */}
        <linearGradient id={G.crownL} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" className="dsc-cl-a" />
          <stop offset="100%" className="dsc-cl-b" />
        </linearGradient>
        <linearGradient id={G.crownFL} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" className="dsc-cfl-a" />
          <stop offset="52%" className="dsc-cfl-b" />
          <stop offset="100%" className="dsc-cfl-c" />
        </linearGradient>
        <linearGradient id={G.crownFR} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="dsc-cfr-a" />
          <stop offset="100%" className="dsc-cfr-b" />
        </linearGradient>
        <linearGradient id={G.crownR} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" className="dsc-cr-a" />
          <stop offset="100%" className="dsc-cr-b" />
        </linearGradient>
        <linearGradient id={G.bodyL} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" className="dsc-bl-a" />
          <stop offset="100%" className="dsc-bl-b" />
        </linearGradient>
        <linearGradient id={G.bodyFL} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" className="dsc-bfl-a" />
          <stop offset="46%" className="dsc-bfl-b" />
          <stop offset="100%" className="dsc-bfl-c" />
        </linearGradient>
        <linearGradient id={G.bodyFR} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="dsc-bfr-a" />
          <stop offset="55%" className="dsc-bfr-b" />
          <stop offset="100%" className="dsc-bfr-c" />
        </linearGradient>
        <linearGradient id={G.bodyR} x1="0.4" y1="0" x2="0.1" y2="1">
          <stop offset="0%" className="dsc-br-a" />
          <stop offset="100%" className="dsc-br-b" />
        </linearGradient>
        <linearGradient id={G.pavL} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" className="dsc-pl-a" />
          <stop offset="100%" className="dsc-pl-b" />
        </linearGradient>
        <linearGradient id={G.pavFL} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" className="dsc-pfl-a" />
          <stop offset="100%" className="dsc-pfl-b" />
        </linearGradient>
        <linearGradient id={G.pavFR} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" className="dsc-pfr-a" />
          <stop offset="100%" className="dsc-pfr-b" />
        </linearGradient>
        <linearGradient id={G.pavR} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" className="dsc-pr-a" />
          <stop offset="100%" className="dsc-pr-b" />
        </linearGradient>
        {/* luminous ground pool */}
        <radialGradient id={G.pool} cx="50%" cy="50%" r="50%">
          <stop offset="0%" className="dsc-pool-a" />
          <stop offset="62%" className="dsc-pool-b" />
          <stop offset="100%" className="dsc-pool-c" />
        </radialGradient>
      </defs>

      {/* ground: light pool the crystal casts onto the stage floor */}
      <ellipse className="ds-crystal__pool" cx="150" cy="392" rx="104" ry="17" fill={`url(#${G.pool})`} />
      <ellipse className="ds-crystal__shadow" cx="150" cy="390" rx="58" ry="9" />

      <g className="ds-crystal__float">
        {/* ambient halo (behind the gem body) */}
        <ellipse className="ds-crystal__halo" cx="150" cy="216" rx="132" ry="172" fill={`url(#${G.halo})`} />

        {/* pavilion facets */}
        <polygon className="ds-crystal__facet" points={`${BLB} ${BLF} ${B}`} fill={`url(#${G.pavL})`} />
        <polygon className="ds-crystal__facet" points={`${BLF} ${MBP} ${B}`} fill={`url(#${G.pavFL})`} />
        <polygon className="ds-crystal__facet" points={`${MBP} ${BRF} ${B}`} fill={`url(#${G.pavFR})`} />
        <polygon className="ds-crystal__facet" points={`${BRF} ${BRB} ${B}`} fill={`url(#${G.pavR})`} />

        {/* body facets */}
        <polygon className="ds-crystal__facet" points={`${TLB} ${TLF} ${BLF} ${BLB}`} fill={`url(#${G.bodyL})`} />
        <polygon className="ds-crystal__facet ds-crystal__facet--main" points={`${TLF} ${MT} ${MB} ${BLF}`} fill={`url(#${G.bodyFL})`} />
        <polygon className="ds-crystal__facet" points={`${MT} ${TRF} ${BRF} ${MB}`} fill={`url(#${G.bodyFR})`} />
        <polygon className="ds-crystal__facet" points={`${TRF} ${TRB} ${BRB} ${BRF}`} fill={`url(#${G.bodyR})`} />

        {/* crown facets */}
        <polygon className="ds-crystal__facet" points={`${T} ${TLB} ${TLF}`} fill={`url(#${G.crownL})`} />
        <polygon className="ds-crystal__facet ds-crystal__facet--lit" points={`${T} ${TLF} ${MT}`} fill={`url(#${G.crownFL})`} />
        <polygon className="ds-crystal__facet" points={`${T} ${MT} ${TRF}`} fill={`url(#${G.crownFR})`} />
        <polygon className="ds-crystal__facet" points={`${T} ${TRF} ${TRB}`} fill={`url(#${G.crownR})`} />

        {/* internal light source: core glow + vertical energy beam */}
        <g className="ds-crystal__inner">
          <ellipse cx="150" cy="212" rx="66" ry="88" fill={`url(#${G.core})`} />
          <polygon points="143,66 157,66 157,336 143,336" fill={`url(#${G.beam})`} />
        </g>

        {/* glass sheen on the main facet */}
        <polygon className="ds-crystal__sheen" points="86,152 122,140 104,268 80,246" />
        <polygon className="ds-crystal__sheen ds-crystal__sheen--soft" points="160,140 214,152 196,244 172,262" />

        {/* facet edge network — thin metallic seams */}
        <g className="ds-crystal__edges">
          <path d="M150,26 L76,126 M150,26 L150,126 M150,26 L224,126 M92,118 L76,126 M208,118 L224,126" />
          <path d="M92,118 L92,284 M150,126 L150,292 M208,118 L208,284 M76,126 L224,126 M76,292 L224,292" />
          <path d="M150,288 L150,396 M76,292 L150,288 M224,292 L150,288 M92,284 L150,396 M208,284 L150,396" />
        </g>

        {/* specular glints + star sparkles */}
        <polygon className="ds-crystal__glint" points="140,38 112,110 128,116" />
        <path className="ds-crystal__star ds-crystal__star--a" d="M188,92 l2.6,7 7,2.6 -7,2.6 -2.6,7 -2.6,-7 -7,-2.6 7,-2.6 z" />
        <path className="ds-crystal__star ds-crystal__star--b" d="M98,206 l1.8,5 5,1.8 -5,1.8 -1.8,5 -1.8,-5 -5,-1.8 5,-1.8 z" />

        {/* silhouette rim — polished outer edge */}
        <path
          className="ds-crystal__rim"
          d="M150,26 L92,118 L76,126 L76,292 L150,396 L224,292 L224,126 L208,118 Z"
        />
      </g>
    </svg>
  );
}
