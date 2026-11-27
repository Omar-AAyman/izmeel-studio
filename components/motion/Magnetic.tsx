"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  /** Pointer distance (px) from the element centre at which the pull starts. */
  radius?: number;
};

/**
 * Magnetic pull: quickTo x/y while the pointer is within `radius`, then an
 * elastic.out(1, 0.5) return. Off on touch / coarse pointers and reduced motion.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.3,
  radius = 80,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" });
    let pulled = false;

    const release = () => {
      if (!pulled) return;
      pulled = false;
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      // Measure from the un-translated centre so the pull doesn't feed back on itself.
      const cx = rect.left + rect.width / 2 - Number(gsap.getProperty(el, "x"));
      const cy = rect.top + rect.height / 2 - Number(gsap.getProperty(el, "y"));
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const reach = radius + Math.max(rect.width, rect.height) / 2;
      if (Math.hypot(dx, dy) > reach) {
        release();
        return;
      }
      pulled = true;
      xTo(dx * strength);
      yTo(dy * strength);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", release);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", release);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength, radius]);

  return (
    <div ref={ref} className={`inline-flex will-change-transform ${className}`}>
      {children}
    </div>
  );
}
