"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap } from "@/lib/gsap";

type Props = {
  rtl?: boolean;
  children: React.ReactNode;
};

/** 25° rise as a fraction of width (tan 25°), capped to 12vh — matches .cut-section-top. */
const TAN_25 = 0.4663;

function polygon(rtl: boolean, rise: number) {
  const r = `${rise.toFixed(3)}%`;
  return rtl
    ? `polygon(0% ${r}, 100% 0%, 100% 100%, 0% 100%)`
    : `polygon(0% 0%, 100% ${r}, 100% 100%, 0% 100%)`;
}

/**
 * Marble band whose top edge animates from flat to the 25° cut as it scrolls
 * into view (clip-path scrub 0.5, top bottom → top 40%). Without motion the
 * static CSS cut (.cut-section-top) stays.
 */
export function CtaBandFrame({ rtl = false, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targetRise = () => {
          const h = el.offsetHeight || 1;
          const px = Math.min(window.innerHeight * 0.12, el.offsetWidth * TAN_25);
          return (px / h) * 100;
        };

        gsap.fromTo(
          el,
          { clipPath: polygon(rtl, 0) },
          {
            clipPath: () => polygon(rtl, targetRise()),
            ease: "none",
            immediateRender: true,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 40%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [rtl] },
  );

  return (
    <div ref={ref} className="surface-marble cut-section-top">
      {children}
    </div>
  );
}
