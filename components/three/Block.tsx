"use client";

import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * First Strike mark, extruded from the official icon master:
 *   body: 35,23.99 65,10 65,71.51 35,85.5
 *   foot: 35,90 65,90 65,76.01
 * The raw block is the rectangle 35..65 x 10..90, pre-fractured (no live CSG)
 * into body + top chip + lower waste wedge. The chip is congruent to the foot
 * (point reflection through the block centre), so a 180° Z turn lands it on the
 * foot exactly, as in the logo.
 */
export const S = 0.01;
export const DEPTH = 0.12;
const BEVEL = 0.004;

export const COLORS = {
  slate: "#4A5361",
  marble: "#F6F4EF",
  teal: "#3CC8BC",
} as const;

type Pt = [number, number];

const sx = (x: number) => (x - 50) * S;
const sy = (y: number) => -(y - 50) * S;

export const BODY_COORDS: Pt[] = [
  [35, 23.99],
  [65, 10],
  [65, 71.51],
  [35, 85.5],
];
export const FOOT_COORDS: Pt[] = [
  [35, 90],
  [65, 90],
  [65, 76.01],
];
const CHIP_COORDS: Pt[] = [
  [35, 10],
  [65, 10],
  [35, 23.99],
];
/** Everything below the body's lower cut: the kerf strip plus the foot area. */
const WASTE_COORDS: Pt[] = [
  [35, 85.5],
  [65, 71.51],
  [65, 90],
  [35, 90],
];

function centroid(coords: Pt[]): Pt {
  const n = coords.length;
  return [
    coords.reduce((a, p) => a + p[0], 0) / n,
    coords.reduce((a, p) => a + p[1], 0) / n,
  ];
}

/** Extrude in world units, optionally re-centred on `origin` (SVG coords). */
function makeExtrude(coords: Pt[], origin: Pt = [50, 50]): THREE.ExtrudeGeometry {
  const ox = sx(origin[0]);
  const oy = sy(origin[1]);
  const shape = new THREE.Shape();
  coords.forEach(([x, y], i) => {
    const px = sx(x) - ox;
    const py = sy(y) - oy;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelSize: BEVEL,
    bevelThickness: BEVEL,
    bevelSegments: 3,
    // Keep the outline exact: the bevel eases inward from the lid instead of
    // bulging past the shared edges of neighbouring fragments.
    bevelOffset: -BEVEL,
    curveSegments: 1,
  });
  geo.translate(0, 0, -DEPTH / 2);
  return geo;
}

const CHIP_CENTER = centroid(CHIP_COORDS);
/** Chip pivot (start) and foot pivot (end) in block-local world units. */
export const CHIP_START = new THREE.Vector3(sx(CHIP_CENTER[0]), sy(CHIP_CENTER[1]), 0);
export const CHIP_END = new THREE.Vector3(-CHIP_START.x, -CHIP_START.y, 0);

/** 25° cut hairlines (front face): from left end of each cut. */
const CUT_ANGLE = Math.atan2(30 * Math.tan(THREE.MathUtils.degToRad(25)) * S, 30 * S);
const CUT_LENGTH = Math.hypot(30 * S, 30 * Math.tan(THREE.MathUtils.degToRad(25)) * S);
const HAIR_Z = DEPTH / 2 + BEVEL + 0.002;

export type BlockMaterials = {
  /** body lids (front/back faces) */
  bodyLid: THREE.MeshPhysicalMaterial;
  /** body sides: both 25° cut faces + edges + bevels (fresh-cut, rougher 0.3) */
  bodySide: THREE.MeshPhysicalMaterial;
  chip: THREE.MeshStandardMaterial;
  waste: THREE.MeshStandardMaterial;
  foot: THREE.MeshStandardMaterial;
  hair: THREE.MeshBasicMaterial;
};

export type BlockHandle = {
  /** rises / fades in */
  root: THREE.Group;
  /** receives the strike nudge */
  pieces: THREE.Group;
  body: THREE.Mesh;
  chip: THREE.Mesh;
  waste: THREE.Mesh;
  foot: THREE.Mesh;
  hairTop: THREE.Mesh;
  hairBottom: THREE.Mesh;
  mats: BlockMaterials;
};

/** ≤1k procedural Stone veining for the carved Marble lids (spec §3.1). */
function makeVeinMaps() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { roughness: null as THREE.CanvasTexture | null, normal: null as THREE.CanvasTexture | null };
  ctx.fillStyle = "#F6F4EF";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 10; i++) {
    ctx.strokeStyle = `rgba(217,212,202,${0.12 + (i % 3) * 0.08})`;
    ctx.lineWidth = 0.6 + (i % 2);
    ctx.beginPath();
    const x0 = (i * 17) % size;
    const y0 = (i * 29) % size;
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(
      (x0 + 20) % size,
      (y0 + 8) % size,
      (x0 + 36) % size,
      (y0 + 40) % size,
      (x0 + 50) % size,
      (y0 + 55) % size,
    );
    ctx.stroke();
  }
  const roughness = new THREE.CanvasTexture(canvas);
  roughness.wrapS = roughness.wrapT = THREE.RepeatWrapping;
  roughness.colorSpace = THREE.NoColorSpace;
  // Reuse the same faint pattern as a soft normal (bump-like via normalScale later)
  const normal = roughness.clone();
  return { roughness, normal };
}

function createMaterials(): BlockMaterials {
  const veins =
    typeof document !== "undefined" ? makeVeinMaps() : { roughness: null, normal: null };
  const bodyLid = new THREE.MeshPhysicalMaterial({
    color: COLORS.slate,
    roughness: 0.85,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 0.4,
    transparent: true,
    opacity: 0,
    roughnessMap: veins.roughness ?? undefined,
    normalMap: veins.normal ?? undefined,
    normalScale: new THREE.Vector2(0.15, 0.15),
  });
  const bodySide = new THREE.MeshPhysicalMaterial({
    color: COLORS.slate,
    roughness: 0.85,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  const chip = new THREE.MeshStandardMaterial({
    color: COLORS.slate,
    roughness: 0.85,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  const waste = new THREE.MeshStandardMaterial({
    color: COLORS.slate,
    roughness: 0.85,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  const foot = new THREE.MeshStandardMaterial({
    color: COLORS.teal,
    roughness: 0.55,
    metalness: 0,
  });
  const hair = new THREE.MeshBasicMaterial({
    color: COLORS.teal,
    transparent: true,
    opacity: 1,
    toneMapped: false,
    depthWrite: false,
  });
  return { bodyLid, bodySide, chip, waste, foot, hair };
}

export const Block = forwardRef<BlockHandle>(function Block(_props, ref) {
  const root = useRef<THREE.Group>(null);
  const pieces = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const chip = useRef<THREE.Mesh>(null);
  const waste = useRef<THREE.Mesh>(null);
  const foot = useRef<THREE.Mesh>(null);
  const hairTop = useRef<THREE.Mesh>(null);
  const hairBottom = useRef<THREE.Mesh>(null);

  const geos = useMemo(() => {
    const hair = new THREE.PlaneGeometry(CUT_LENGTH, 0.004);
    hair.translate(CUT_LENGTH / 2, 0, 0); // origin at the left end so scale.x traces left→right
    return {
      body: makeExtrude(BODY_COORDS),
      chip: makeExtrude(CHIP_COORDS, CHIP_CENTER),
      waste: makeExtrude(WASTE_COORDS),
      foot: makeExtrude(FOOT_COORDS),
      hair,
    };
  }, []);

  const mats = useMemo(createMaterials, []);

  useEffect(
    () => () => {
      Object.values(geos).forEach((g) => g.dispose());
      const lid = mats.bodyLid;
      lid.roughnessMap?.dispose();
      lid.normalMap?.dispose();
      Object.values(mats).forEach((m) => m.dispose());
    },
    [geos, mats],
  );

  useImperativeHandle(
    ref,
    () => ({
      root: root.current!,
      pieces: pieces.current!,
      body: body.current!,
      chip: chip.current!,
      waste: waste.current!,
      foot: foot.current!,
      hairTop: hairTop.current!,
      hairBottom: hairBottom.current!,
      mats,
    }),
    [mats],
  );

  const bodyMats = useMemo(() => [mats.bodyLid, mats.bodySide], [mats]);
  const chipMats = useMemo(() => [mats.chip, mats.chip], [mats]);
  const wasteMats = useMemo(() => [mats.waste, mats.waste], [mats]);
  const footMats = useMemo(() => [mats.foot, mats.foot], [mats]);

  return (
    <group ref={root}>
      <group ref={pieces}>
        <mesh ref={body} geometry={geos.body} material={bodyMats} castShadow receiveShadow />
        <mesh
          ref={chip}
          geometry={geos.chip}
          material={chipMats}
          position={CHIP_START}
          castShadow
          receiveShadow
        />
        <mesh ref={waste} geometry={geos.waste} material={wasteMats} castShadow receiveShadow />
        <mesh
          ref={foot}
          geometry={geos.foot}
          material={footMats}
          castShadow
          receiveShadow
          visible={false}
        />
        {/* Edge Teal hairlines tracing the two 25° cuts */}
        <mesh
          ref={hairTop}
          geometry={geos.hair}
          material={mats.hair}
          position={[sx(35), sy(23.99), HAIR_Z]}
          rotation={[0, 0, CUT_ANGLE]}
          renderOrder={2}
        />
        <mesh
          ref={hairBottom}
          geometry={geos.hair}
          material={mats.hair}
          position={[sx(35), sy(85.5), HAIR_Z]}
          rotation={[0, 0, CUT_ANGLE]}
          renderOrder={2}
        />
      </group>
    </group>
  );
});
