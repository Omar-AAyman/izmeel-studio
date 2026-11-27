"use client";

import { Component, Suspense, useRef, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Lights } from "./Lights";
import { HeroStrike } from "./HeroStrike";

/**
 * The ONLY WebGL canvas on the site. Contained in the hero visual cell
 * (absolute inset-0 of a `relative aspect-square` wrapper), never fixed.
 * Loaded via dynamic import after LCP. `frameloop="demand"`: frames are drawn
 * only when the GSAP timeline / parallax / scroll scrub invalidates, and
 * HeroStrike sets it to "never" (opacity 0) once the hero is scrolled out.
 */
type Props = {
  dir: 1 | -1;
  onH1: () => void;
  onContent: () => void;
  onReady: () => void;
  /** WebGL init / context loss: parent falls back to the logo video. */
  onFail: () => void;
};

class Boundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroCanvas({ dir, onH1, onContent, onReady, onFail }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapperRef} className="absolute inset-0">
      <Boundary onFail={onFail}>
        <Canvas
          frameloop="demand"
          dpr={[1, 1.75]}
          shadows
          flat /* NoToneMapping: lit Marble must read bright, not ACES-grey */
          camera={{ position: [0, 0, 3.2], fov: 30, near: 0.1, far: 20 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor("#161B21");
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              onFail();
            });
          }}
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <color attach="background" args={["#161B21"]} />
          <Lights dir={dir} />
          <Suspense fallback={null}>
            <HeroStrike
              dir={dir}
              wrapperRef={wrapperRef}
              onH1={onH1}
              onContent={onContent}
              onReady={onReady}
            />
          </Suspense>
        </Canvas>
      </Boundary>
    </div>
  );
}
