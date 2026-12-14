/**
 * JANUS emblem geometry — single source of truth.
 * The same command data renders the 2D SVG emblem AND drives the
 * extruded 3D sculpture (three.js Shape), keeping both identities identical.
 *
 * Design: two opposing profiles facing outward (two perspectives),
 * joined by a central J stem (one direction), framed by a medallion ring.
 * Coordinate space: 120 × 120, center (60, 60).
 */

export type PathCmd =
  | ["M", number, number]
  | ["L", number, number]
  | [
      "C",
      number,
      number,
      number,
      number,
      number,
      number,
    ];

/** Right face — classical profile facing right (gold). */
export const FACE_RIGHT: PathCmd[] = [
  ["M", 63, 33],
  ["C", 67.5, 24.5, 77, 21.5, 84, 25],
  ["C", 90.5, 28.5, 94.2, 34.5, 95.6, 40.5],
  ["C", 96.3, 43.4, 96, 45.6, 95.1, 47.1],
  ["L", 96.9, 47.7],
  ["C", 100, 49.8, 102.8, 52.4, 104.5, 55.3],
  ["C", 105.2, 56.6, 104.9, 57.7, 103.7, 58],
  ["C", 102.1, 58.4, 100.5, 58.5, 99.4, 58.9],
  ["C", 101.7, 59.7, 102.9, 61.3, 102.4, 63],
  ["C", 102.2, 63.8, 101.5, 64.4, 100.5, 64.6],
  ["C", 102.1, 65.7, 102.6, 67.5, 101.6, 69.3],
  ["C", 100.7, 70.9, 99.1, 72, 97.3, 72.4],
  ["C", 96.1, 74.7, 94.7, 77.7, 93.7, 80.9],
  ["C", 92.7, 86.5, 92.5, 94.5, 92.9, 105.5],
  ["L", 63, 105.5],
  ["L", 63, 33],
];

/** The J — central stem descending between the two faces, curling at the base. */
export const J_PATH: PathCmd[] = [
  ["M", 54, 34],
  ["L", 60, 34],
  ["L", 60, 85],
  ["C", 60, 94.5, 53.5, 99.5, 47, 97],
  ["C", 42.8, 95.5, 40.8, 92, 40.6, 88.4],
];

/** Medallion ring radii. */
export const RING_OUTER = 56.5;
export const RING_INNER = 52.5;

/** Convert commands to an SVG `d` string. */
export function cmdsToD(cmds: PathCmd[], close = true): string {
  return (
    cmds
      .map((c) => c.join(" "))
      .join(" ")
      .replace(/([MCL]) /g, "$1") + (close ? " Z" : "")
  ).trim();
}

/** Mirror commands across a vertical axis (default: emblem center). */
export function mirrorX(cmds: PathCmd[], axis = 60): PathCmd[] {
  const m = (x: number) => 2 * axis - x;
  return cmds.map((c) => {
    if (c[0] === "M" || c[0] === "L") return [c[0], m(c[1]), c[2]] as PathCmd;
    return [
      "C",
      m(c[1]),
      c[2],
      m(c[3]),
      c[4],
      m(c[5]),
      c[6],
    ] as PathCmd;
  });
}

export const FACE_LEFT = mirrorX(FACE_RIGHT);
