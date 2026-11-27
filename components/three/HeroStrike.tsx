"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { registerGsap, gsap } from "@/lib/gsap";
import { hasSeenHeroStrike, markHeroStrikeSeen } from "@/lib/heroSync";
import { Block, CHIP_END, CHIP_START, COLORS, type BlockHandle } from "./Block";

/** Mark is 0.30 × 0.80 world units; scaled up so it reads in a ~500 px cell at z 3.2. */
const SCALE = 1.3;
const BLOCK_H = 0.8;
const ROT_START = THREE.MathUtils.degToRad(-12);
const ROT_END = THREE.MathUtils.degToRad(-37);
const PARALLAX = THREE.MathUtils.degToRad(4);
const SHADOW_OPACITY = 0.35;
const CUT = THREE.MathUtils.degToRad(25);
/** Unit normal of the 25° cuts, used for the strike nudge. */
const NORMAL = new THREE.Vector2(-Math.sin(CUT), Math.cos(CUT));

type Props = {
  /** 1 = LTR, -1 = RTL (mirrors the 3/4 turn only; the logo itself is never mirrored). */
  dir: 1 | -1;
  /** The cell wrapping the canvas: faded to 0 once the hero has scrolled out. */
  wrapperRef: RefObject<HTMLDivElement | null>;
  /** 1.3 s beat: H1 reveal. */
  onH1: () => void;
  /** 1.6 s beat: sub / CTAs / proof line. */
  onContent: () => void;
  onReady: () => void;
};

export function HeroStrike({ dir, wrapperRef, onH1, onContent, onReady }: Props) {
  const invalidate = useThree((s) => s.invalidate);
  const setFrameloop = useThree((s) => s.setFrameloop);

  const blockRef = useRef<BlockHandle>(null);
  const parallaxRef = useRef<THREE.Group>(null);
  const scrollRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Group>(null);

  const cb = useRef({ onH1, onContent, onReady });
  useEffect(() => {
    cb.current = { onH1, onContent, onReady };
  });

  useEffect(() => {
    registerGsap();
    const h = blockRef.current;
    const scrollRig = scrollRef.current;
    const parallax = parallaxRef.current;
    if (!h || !scrollRig || !parallax) return;

    const seen = hasSeenHeroStrike();
    const slate = new THREE.Color(COLORS.slate);
    const marble = new THREE.Color(COLORS.marble);
    const teal = new THREE.Color(COLORS.teal);
    const tmp = new THREE.Color();

    // Animated proxies. Everything the timeline touches is plain numbers or Three props.
    const s = {
      fade: seen ? 1 : 0,
      wasteFade: seen ? 0 : 1,
      cross: seen ? 1 : 0, // Slate → Marble
      chipTeal: seen ? 1 : 0, // → Edge Teal
      nudge: 0,
    };
    const chipPath = { x: CHIP_START.x, y: CHIP_START.y };
    const chipRot = { z: 0 };
    const settle = { x: 0, y: 0.03, z: 0.03 };

    const m = h.mats;

    const applyOpacity = () => {
      m.bodyLid.opacity = s.fade;
      m.bodySide.opacity = s.fade;
      m.chip.opacity = s.fade;
      m.waste.opacity = s.fade * s.wasteFade;
      shadowRef.current?.traverse((o) => {
        const mat = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
        if (mat && !Array.isArray(mat)) mat.opacity = SHADOW_OPACITY * s.fade;
      });
    };
    const applyCross = () => {
      const c = s.cross;
      // Skip lid color when the scroll-out video texture owns it
      if (!m.bodyLid.map) m.bodyLid.color.lerpColors(slate, marble, c);
      m.bodyLid.roughness = THREE.MathUtils.lerp(0.85, 0.45, c);
      m.bodyLid.clearcoat = THREE.MathUtils.lerp(0, 0.15, c);
      m.bodySide.color.lerpColors(slate, marble, c);
      m.bodySide.roughness = THREE.MathUtils.lerp(0.85, 0.3, c); // fresh-cut faces
    };
    const applyChip = () => {
      tmp.lerpColors(slate, marble, s.cross);
      m.chip.color.copy(tmp.lerp(teal, s.chipTeal));
      const w = chipRot.z / Math.PI; // 0 → 1 over the flight, same ease as the path
      h.chip.position.set(
        chipPath.x + settle.x * w,
        chipPath.y + settle.y * w,
        0.45 * Math.sin(chipRot.z) + settle.z * w,
      );
      h.chip.rotation.z = chipRot.z;
    };
    const applyNudge = () => {
      h.pieces.position.set(NORMAL.x * 0.012 * s.nudge, NORMAL.y * 0.012 * s.nudge, 0);
    };
    const applyAll = () => {
      applyOpacity();
      applyCross();
      applyChip();
      applyNudge();
    };

    const setSolid = (solid: boolean) => {
      [m.bodyLid, m.bodySide, m.chip, m.waste].forEach((mat) => {
        mat.transparent = !solid;
      });
    };

    const endState = () => {
      s.fade = 1;
      s.wasteFade = 0;
      s.cross = 1;
      s.chipTeal = 1;
      s.nudge = 0;
      h.root.position.set(0, 0, 0);
      h.waste.visible = false;
      h.chip.visible = false;
      h.foot.visible = true;
      h.hairTop.visible = false;
      h.hairBottom.visible = false;
      setSolid(true);
      applyAll();
    };

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      let parallaxOn = false;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // ---------------------------------------------------------------- intro
      if (seen) {
        endState();
        cb.current.onH1();
        cb.current.onContent();
      } else {
        h.root.position.set(0, -0.04 * BLOCK_H, 0);
        h.foot.visible = false;
        h.hairTop.scale.set(0, 1, 1);
        h.hairBottom.scale.set(0, 1, 1);
        m.hair.opacity = 1;
        setSolid(false);
        applyAll();

        const tl = gsap.timeline({
          onUpdate: () => invalidate(),
          onComplete: () => {
            endState();
            markHeroStrikeSeen();
            parallaxOn = true;
            invalidate();
          },
        });

        // 0.00–0.60 raw Slate block rises 4 % and fades in
        tl.to(h.root.position, { y: 0, duration: 0.6, ease: "power2.out" }, 0);
        tl.to(s, { fade: 1, duration: 0.6, ease: "power2.out", onUpdate: applyOpacity }, 0);

        // 0.60–1.10 Edge Teal hairlines trace both 25° cuts
        tl.to([h.hairTop.scale, h.hairBottom.scale], { x: 1, duration: 0.5, ease: "none" }, 0.6);

        // 1.10–1.40 strike: flash, nudge along the cut normal, Slate → Marble
        tl.to([h.hairTop.scale, h.hairBottom.scale], { y: 5, duration: 0.06, ease: "power2.out" }, 1.1);
        tl.to([h.hairTop.scale, h.hairBottom.scale], { y: 1, duration: 0.2, ease: "power2.in" }, 1.16);
        tl.set(s, { nudge: 1 }, 1.1);
        tl.to(
          s,
          { nudge: 0, duration: 0.3, ease: "elastic.out(1,0.4)", onUpdate: applyNudge },
          1.1,
        );
        tl.to(s, { cross: 1, duration: 0.4, ease: "none", onUpdate: () => { applyCross(); applyChip(); } }, 1.1);
        tl.to(m.hair, { opacity: 0, duration: 0.25, ease: "none" }, 1.4);

        // 1.30 H1 reveals at impact
        tl.call(() => cb.current.onH1(), [], 1.3);
        // 1.6 sub, CTAs, proof line
        tl.call(() => cb.current.onContent(), [], 1.6);

        // 1.38–2.60 the chip flies a 3-point arc (MotionPathPlugin on an x/y proxy),
        // turns 180° on Z and goes Marble → Edge Teal; the waste wedge sinks and fades
        tl.to(
          chipPath,
          {
            motionPath: {
              path: [
                { x: CHIP_START.x, y: CHIP_START.y },
                { x: 0.36, y: 0.14 },
                { x: CHIP_END.x, y: CHIP_END.y },
              ],
              curviness: 1.4,
            },
            duration: 1.22,
            ease: "power2.inOut",
            onUpdate: applyChip,
          },
          1.38,
        );
        tl.to(chipRot, { z: Math.PI, duration: 1.22, ease: "power2.inOut" }, 1.38);
        tl.to(s, { chipTeal: 1, duration: 1.22, ease: "power2.inOut" }, 1.38);
        tl.to(h.waste.position, { y: -0.1 * BLOCK_H, duration: 1.22, ease: "power2.inOut" }, 1.38);
        tl.to(s, { wasteFade: 0, duration: 1.22, ease: "power2.inOut", onUpdate: applyOpacity }, 1.38);

        // 2.60–2.95 chip locks into the foot with one small overshoot
        tl.to(
          settle,
          { x: 0, y: 0, z: 0, duration: 0.35, ease: "back.out(1.6)", onUpdate: applyChip },
          2.6,
        );
        // pad to exactly 3.0 s
        tl.to({}, { duration: 0.05 }, 2.95);
      }

      // ------------------------------------------------- pointer parallax (±4°)
      if (finePointer) {
        const qy = gsap.quickTo(parallax.rotation, "y", {
          duration: 0.6,
          ease: "power3",
          onUpdate: invalidate,
        });
        const qx = gsap.quickTo(parallax.rotation, "x", {
          duration: 0.6,
          ease: "power3",
          onUpdate: invalidate,
        });
        const onMove = (e: PointerEvent) => {
          if (!parallaxOn) return;
          qy((e.clientX / window.innerWidth - 0.5) * 2 * PARALLAX);
          qx((e.clientY / window.innerHeight - 0.5) * 2 * PARALLAX);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        if (seen) parallaxOn = true;
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }

      // ---------------- scroll-out: rotY −12°→−37° + Marble→Rawasi video texture
      const white = new THREE.Color(0xffffff);
      const video = document.createElement("video");
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;
      video.preload = "none";
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      // Prefer webm, fall back to mp4
      const srcWebm = document.createElement("source");
      srcWebm.src = "/media/work-loops/concept-rawasi-materials.webm";
      srcWebm.type = "video/webm";
      const srcMp4 = document.createElement("source");
      srcMp4.src = "/media/work-loops/concept-rawasi-materials.mp4";
      srcMp4.type = "video/mp4";
      video.append(srcWebm, srcMp4);
      const vtex = new THREE.VideoTexture(video);
      vtex.colorSpace = THREE.SRGBColorSpace;
      vtex.minFilter = THREE.LinearFilter;
      vtex.magFilter = THREE.LinearFilter;
      cleanups.push(() => {
        video.pause();
        video.removeAttribute("src");
        video.load();
        vtex.dispose();
        m.bodyLid.map = null;
        m.bodyLid.color.copy(marble);
        m.bodyLid.needsUpdate = true;
      });

      const product = { mix: 0 };
      const applyProduct = () => {
        const mix = product.mix;
        if (mix < 0.04) {
          if (m.bodyLid.map) {
            m.bodyLid.map = null;
            m.bodyLid.needsUpdate = true;
          }
          m.bodyLid.color.copy(marble);
          if (!video.paused) video.pause();
        } else {
          if (m.bodyLid.map !== vtex) {
            m.bodyLid.map = vtex;
            m.bodyLid.needsUpdate = true;
          }
          // color multiplies the map — lerp marble → white so the UI reads through
          m.bodyLid.color.copy(marble).lerp(white, Math.min(1, mix * 1.15));
          if (video.paused) {
            video.play().catch(() => {
              /* autoplay refused */
            });
          }
          vtex.needsUpdate = true;
        }
      };

      const setVisible = (visible: boolean) => {
        setFrameloop(visible ? "demand" : "never");
        if (wrapperRef.current) gsap.set(wrapperRef.current, { opacity: visible ? 1 : 0 });
        if (visible) invalidate();
        else if (!video.paused) video.pause();
      };
      const scrub = gsap.fromTo(
        scrollRig.rotation,
        { y: ROT_START * dir },
        {
          y: ROT_END * dir,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
            onUpdate: (self) => {
              product.mix = self.progress;
              applyProduct();
              invalidate();
            },
            // onLeave / onEnterBack only: isActive is false at progress 0, which would hide the canvas at the top of the page
            onLeave: () => setVisible(false),
            onEnterBack: () => setVisible(true),
          },
        },
      );
      const st = scrub.scrollTrigger;
      requestAnimationFrame(() => {
        if (st && st.progress >= 1) setVisible(false);
      });
    });

    invalidate();
    // two frames so the first paint (raw block at opacity 0) is out before the poster is dropped
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => cb.current.onReady()));

    return () => {
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [dir, invalidate, setFrameloop, wrapperRef]);

  return (
    <>
      <group ref={parallaxRef}>
        <group ref={scrollRef} rotation={[0, ROT_START * dir, 0]} scale={SCALE}>
          <Block ref={blockRef} />
        </group>
      </group>
      <ContactShadows
        ref={shadowRef}
        position={[0, -(BLOCK_H / 2) * SCALE - 0.02, 0]}
        opacity={SHADOW_OPACITY}
        blur={2.4}
        scale={2}
        far={1.3}
        resolution={512}
        color="#000000"
      />
    </>
  );
}
