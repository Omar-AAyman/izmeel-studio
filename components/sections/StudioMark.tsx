"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap } from "@/lib/gsap";
import { useForcedReduce } from "@/components/motion/useForcedReduce";

type Props = {
  caption: string;
};

/**
 * Hero-scale First Strike mark: bar rises, teal 25° cut slides in once.
 */
export function StudioMark({ caption }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<SVGPolygonElement>(null);
  const cutRef = useRef<SVGPolygonElement>(null);
  const forcedReduce = useForcedReduce();

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      const bar = barRef.current;
      const cut = cutRef.current;
      if (!root || !bar || !cut || forcedReduce) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([bar, cut], { clearProps: "transform,opacity" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(bar, { yPercent: 28, opacity: 0 });
        gsap.set(cut, { xPercent: -35, yPercent: 40, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });

        tl.to(
          bar,
          { yPercent: 0, opacity: 1, duration: 0.9, ease: "strike" },
          0,
        ).to(
          cut,
          { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.9, ease: "strike" },
          0.12,
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [forcedReduce] },
  );

  return (
    <div
      ref={rootRef}
      className="flex h-full min-h-[12rem] flex-col items-center justify-center lg:items-end"
    >
      <svg
        className="h-[min(40vh,280px)] w-auto text-marble"
        viewBox="4 4 92 92"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          ref={barRef}
          fill="currentColor"
          points="35,23.99 65,10 65,71.51 35,85.5"
        />
        <polygon
          ref={cutRef}
          fill="#3CC8BC"
          points="35,90 65,90 65,76.01"
        />
      </svg>
      <p className="mt-4 max-w-[28ch] text-center text-base text-secondary lg:text-end">
        {caption}
      </p>
    </div>
  );
}
