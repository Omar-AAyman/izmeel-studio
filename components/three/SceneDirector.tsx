"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSceneStore, type SceneSection } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS: SceneSection[] = [
  "hero",
  "services",
  "process",
  "work",
  "why",
  "packages",
  "contact",
];

/**
 * Tracks the current section / process stage in the scene store from scroll
 * position. It no longer feeds any canvas: the only WebGL lives inside the hero
 * visual cell (HeroCanvas), which owns its own scroll-out trigger on #top.
 * All triggers live in one gsap.context that is reverted whenever the route
 * changes and on unmount, so nothing outlives the React nodes it points at.
 */
export function SceneDirector() {
  const pathname = usePathname();
  const setSection = useSceneStore((s) => s.setSection);
  const setProgress = useSceneStore((s) => s.setProgress);
  const setLocale = useSceneStore((s) => s.setLocale);

  useEffect(() => {
    const locale = document.documentElement.lang === "ar" ? "ar" : "en";
    setLocale(locale);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // One lightweight trigger per section to track which one is current.
      SECTIONS.forEach((name) => {
        if (name === "hero") return;
        const el = document.querySelector(`[data-scene="${name}"]`);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setSection(name, 0),
          onEnterBack: () => setSection(name, 1),
          onUpdate: (self) => {
            // Process stage is driven by its step triggers below.
            if (name === "process") return;
            setSection(name, self.progress);
            setProgress(self.progress);
            useSceneStore.setState({ velocity: self.getVelocity() });
          },
        });
      });

      // Process: sync the active step from the step columns/rows as they scroll by.
      document
        .querySelectorAll('[data-scene="process"] [data-stage]')
        .forEach((card) => {
          const stage = Number((card as HTMLElement).dataset.stage ?? 0);
          const activate = () =>
            useSceneStore.setState({
              section: "process",
              stage,
              progress: (stage + 0.5) / 4,
            });
          ScrollTrigger.create({
            trigger: card,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: activate,
            onEnterBack: activate,
          });
        });
    });

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [pathname, setSection, setProgress, setLocale]);

  return null;
}
