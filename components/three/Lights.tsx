"use client";

import * as THREE from "three";

/**
 * Hero lighting. Key from inline-start at 25° elevation, quiet Marble/Obsidian
 * hemisphere fill, one Edge Teal rim from behind. No bloom, no shadow plane.
 * Key intensity is ~2.2 in the spec; 3.3 here because with NoToneMapping the lit
 * Marble face must still sample >= #EDEAE3 (2.2 measured #CCCBC7).
 * `dir` is 1 (LTR) or -1 (RTL) so the key always comes from inline-start.
 */
const ELEVATION = THREE.MathUtils.degToRad(25);
const DIST = 5;

export function Lights({ dir = 1, keyIntensity = 3.3 }: { dir?: 1 | -1; keyIntensity?: number }) {
  const horizontal = Math.cos(ELEVATION) * DIST;
  return (
    <>
      <hemisphereLight args={["#F6F4EF", "#161B21", 0.35]} />
      <directionalLight
        castShadow
        position={[-horizontal * 0.62 * dir, Math.sin(ELEVATION) * DIST, horizontal * 0.78]}
        intensity={keyIntensity}
        color="#FFFFFF"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={12}
        shadow-camera-left={-1}
        shadow-camera-right={1}
        shadow-camera-top={1}
        shadow-camera-bottom={-1}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
      />
      <spotLight
        position={[1.6 * dir, 0.9, -2.6]}
        angle={0.6}
        penumbra={1}
        decay={0}
        intensity={0.6}
        color="#3CC8BC"
      />
    </>
  );
}
