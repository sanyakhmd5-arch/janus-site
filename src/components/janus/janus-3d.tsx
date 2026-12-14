"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  FACE_RIGHT,
  J_PATH,
  RING_INNER,
  RING_OUTER,
  type PathCmd,
} from "./paths";

/* ---------- geometry: the emblem paths, in THREE space ----------
   Same single source of truth as the 2D SVG emblem (paths.ts). */

const S = 0.026; // 120-unit design space → ~3.1 world units
const toWorld = (x: number, y: number): [number, number] => [
  (x - 60) * S,
  (60 - y) * S,
];

function shapeFromCmds(cmds: PathCmd[], mirror = false): THREE.Shape {
  const shape = new THREE.Shape();
  const tx = (x: number) => (mirror ? 120 - x : x);
  for (const c of cmds) {
    if (c[0] === "M") {
      const [x, y] = toWorld(tx(c[1]), c[2]);
      shape.moveTo(x, y);
    } else if (c[0] === "L") {
      const [x, y] = toWorld(tx(c[1]), c[2]);
      shape.lineTo(x, y);
    } else {
      const [x1, y1] = toWorld(tx(c[1]), c[2]);
      const [x2, y2] = toWorld(tx(c[3]), c[4]);
      const [x3, y3] = toWorld(tx(c[5]), c[6]);
      shape.bezierCurveTo(x1, y1, x2, y2, x3, y3);
    }
  }
  return shape;
}

/** The J as a smooth in-plane curve (for the golden tube). */
function jCurve(): THREE.CurvePath<THREE.Vector3> {
  const path = new THREE.CurvePath<THREE.Vector3>();
  const V = (x: number, y: number) => {
    const [wx, wy] = toWorld(x, y);
    return new THREE.Vector3(wx, wy, 0);
  };
  let cur: [number, number] = [J_PATH[0][1] as number, J_PATH[0][2] as number];

  for (const c of J_PATH) {
    if (c[0] === "M") {
      cur = [c[1], c[2]];
    } else if (c[0] === "L") {
      path.add(new THREE.LineCurve3(V(cur[0], cur[1]), V(c[1], c[2])));
      cur = [c[1], c[2]];
    } else {
      const start = V(cur[0], cur[1]);
      const c1 = V(c[1], c[2]);
      const c2 = V(c[3], c[4]);
      const end = V(c[5], c[6]);
      path.add(
        new THREE.CubicBezierCurve3(
          start,
          start.clone().lerp(c1, 0.9),
          end.clone().lerp(c2, 0.9),
          end,
        ),
      );
      cur = [c[5], c[6]];
    }
  }
  return path;
}

/* ---------- materials --------------------------------------------
   Material story (approved reference): a fully cool blue-on-blue medallion —
   deep JANUS-navy structure, slate-blue faces (one deep, one pale — the two
   perspectives), electric-blue ring/rim and J. No warm/gold anywhere. */

const NAVY = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#235081"), // deep JANUS blue — clearly reads as BLUE
  metalness: 0.6,
  roughness: 0.34,
  clearcoat: 0.55,
  clearcoatRoughness: 0.32,
  envMapIntensity: 1.05,
});

const NAVY_DEEP = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#142D56"),
  metalness: 0.55,
  roughness: 0.42,
  clearcoat: 0.3,
  envMapIntensity: 0.8,
});

const SLATE = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#4E6979"), // right face — pale slate blue
  metalness: 0.07,
  roughness: 0.38,
  clearcoat: 0.28,
  clearcoatRoughness: 0.38,
  envMapIntensity: 0.8,
});

const NAVY_FACE = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color("#2B4A76"), // left face — deeper navy companion
  metalness: 0.07,
  roughness: 0.42,
  clearcoat: 0.28,
  clearcoatRoughness: 0.38,
  envMapIntensity: 0.7,
});

const ELECTRIC = new THREE.MeshStandardMaterial({
  color: new THREE.Color("#168CFF"),
  metalness: 1,
  roughness: 0.27,
  envMapIntensity: 1.35,
});

const CYAN = new THREE.MeshStandardMaterial({
  color: new THREE.Color("#20CFFF"),
  metalness: 1,
  roughness: 0.21,
  envMapIntensity: 1.5,
});

/* ---------- the sculpture ---------------------------------------- */

const smooth01 = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return 1 - Math.pow(1 - x, 3);
};

function JanusSculpture() {
  const group = useRef<THREE.Group>(null);
  const blueLight = useRef<THREE.DirectionalLight>(null);
  const warmLight = useRef<THREE.DirectionalLight>(null);
  const rimLight = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);

  const jGeo = useMemo(
    () => new THREE.TubeGeometry(jCurve(), 72, 0.056, 14, false),
    [],
  );

  const faceRGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(shapeFromCmds(FACE_RIGHT, false), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.038,
      bevelSize: 0.038,
      bevelSegments: 5,
    });
    geo.translate(0, 0, -0.08);
    return geo;
  }, []);

  const faceLGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(shapeFromCmds(FACE_RIGHT, true), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.038,
      bevelSize: 0.038,
      bevelSegments: 5,
    });
    geo.translate(0, 0, -0.08);
    return geo;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    /* ── Cinematic intro: the symbol emerges from darkness ──
       0.0–0.2s  near-total dark, medallion turned away, deeper in Z
       0.35–1.95s refined BLUE light rises from the left
       0.9–2.4s  rim light separates the silhouette
       1.1–2.8s  warm GOLD light reveals the opposite face  */
    const emerge = smooth01((t - 0.2) / 2.2);
    const blueP = smooth01((t - 0.35) / 1.6);
    const rimP = smooth01((t - 0.9) / 1.5);
    const warmP = smooth01((t - 1.1) / 1.7);

    if (blueLight.current) blueLight.current.intensity = blueP * 3.3;
    if (warmLight.current) warmLight.current.intensity = warmP * 2.7;
    if (rimLight.current) rimLight.current.intensity = rimP * 1.5;
    if (hemi.current) hemi.current.intensity = 0.08 + emerge * 0.24;

    /* reveal transform: turned away → frontal, receded → present */
    const introY = (1 - emerge) * -0.55;

    /* idle: slow elegant sway + float */
    const swayY = Math.sin(t * 0.16) * 0.2;
    const swayX = Math.sin(t * 0.11) * 0.06;
    const floatY = Math.sin(t * 0.45) * 0.03;

    /* mouse parallax (pointer within canvas, -1..1) */
    const px = state.pointer.x;
    const py = state.pointer.y;

    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      introY + swayY + px * 0.16,
      2.4,
      delta,
    );
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      swayX - py * 0.09,
      2.4,
      delta,
    );
    g.position.y = THREE.MathUtils.damp(g.position.y, floatY, 2, delta);
    g.position.z = THREE.MathUtils.damp(
      g.position.z,
      (1 - emerge) * -1.5,
      2.2,
      delta,
    );

    /* scroll-linked exit (hero leaves the viewport) */
    if (typeof window !== "undefined") {
      const p = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 1.4)),
      );
      g.rotation.z = p * 0.2;
      g.scale.setScalar((0.92 + emerge * 0.08) * (1 - p * 0.08));
    }
  });

  const discR = RING_OUTER * S * 0.985;

  return (
    <>
      {/* ── two-perspective light rig ── */}
      <hemisphereLight
        ref={hemi}
        args={["#33507A", "#0A1626", 0.08]}
      />
      <directionalLight
        ref={blueLight}
        position={[-4.5, 1.2, 3.8]}
        intensity={0}
        color="#7FA8E0"
      />
      <directionalLight
        ref={warmLight}
        position={[4.4, 1.1, 3.0]}
        intensity={0}
        color="#B8D4F2"
      />
      <directionalLight
        ref={rimLight}
        position={[0, 4.5, -4.5]}
        intensity={0}
        color="#9FB8DC"
      />

      <group ref={group}>
        {/* structure — the medallion coin (JANUS blue) */}
        <mesh position={[0, 0, -0.12]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[discR, discR * 0.995, 0.07, 96]} />
          <primitive object={NAVY} attach="material" />
        </mesh>

        {/* recessed inner plate — layered depth */}
        <mesh position={[0, 0, -0.075]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[RING_INNER * S * 0.99, RING_INNER * S * 0.985, 0.02, 96]} />
          <primitive object={NAVY_DEEP} attach="material" />
        </mesh>

        {/* electric-blue — outer ring + inner hairline */}
        <mesh>
          <torusGeometry args={[RING_OUTER * S, 0.026, 20, 160]} />
          <primitive object={ELECTRIC} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[RING_INNER * S, 0.009, 12, 160]} />
          <primitive object={CYAN} attach="material" />
        </mesh>

        {/* the two faces — slate blues, differentiated by light */}
        <mesh geometry={faceRGeo}>
          <primitive object={SLATE} attach="material" />
        </mesh>
        <mesh geometry={faceLGeo}>
          <primitive object={NAVY_FACE} attach="material" />
        </mesh>

        {/* the J — one direction, in electric blue */}
        <mesh geometry={jGeo} position={[0, 0, 0.085]}>
          <primitive object={CYAN} attach="material" />
        </mesh>
      </group>

      {/* ── studio environment — baked locally, no external HDR ──
          cool blue sources on both sides + ivory from above: the
          reflections echo the two-perspectives lighting (no warm tints). */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          intensity={2.6}
          color="#5E86C2"
          position={[-5, 0.5, 2]}
          rotation-y={Math.PI / 2}
          scale={[7, 2.4, 1]}
        />
        <Lightformer
          intensity={1.8}
          color="#8FB4E8"
          position={[5, 0, 2]}
          rotation-y={-Math.PI / 2}
          scale={[6, 2, 1]}
        />
        <Lightformer
          intensity={1.6}
          color="#F5F2EA"
          position={[0, 5, 1]}
          rotation-x={Math.PI / 2}
          scale={[8, 2, 1]}
        />
        <Lightformer
          intensity={0.8}
          color="#168CFF"
          position={[0, -4, -2]}
          scale={[7, 1.6, 1]}
        />
      </Environment>
    </>
  );
}

/** Public component — mounts the WebGL sculpture.
 *  Rendering pauses automatically when the hero scrolls out of view. */
export function Janus3D({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [frameloop, setFrameloop] = useState<"always" | "never">("always");

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setFrameloop(entry.isIntersecting ? "always" : "never"),
      { threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={frameloop}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.0], fov: 33 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => onReady?.()}
        className="!absolute inset-0"
      >
        <JanusSculpture />
      </Canvas>
    </div>
  );
}
