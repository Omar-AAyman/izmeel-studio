"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";

declare global {
  interface Window {
    __izLenis?: Lenis;
  }
}

/**
 * Lenis smooth scroll synced to ScrollTrigger (round 3).
 * Do not stack ScrollSmoother on top.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    registerGsap();
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reducedMotion === "true";

    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    window.__izLenis = lenis;

    const onReduced = (e: Event) => {
      const detail = (e as CustomEvent<{ on: boolean }>).detail;
      if (detail?.on) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("izmeel:reduced-motion", onReduced);

    const onScrollTo = (e: Event) => {
      const detail = (e as CustomEvent<{ y: number; duration?: number }>).detail;
      if (typeof detail?.y !== "number") return;
      lenis.scrollTo(detail.y, {
        duration: detail.duration ?? 1.1,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
    };
    window.addEventListener("izmeel:scroll-to", onScrollTo);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready?.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("izmeel:reduced-motion", onReduced);
      window.removeEventListener("izmeel:scroll-to", onScrollTo);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(ticker);
      lenis.destroy();
      delete window.__izLenis;
    };
  }, []);

  return <>{children}</>;
}
