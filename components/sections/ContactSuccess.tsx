"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap } from "@/lib/gsap";

/**
 * Success state: the First Strike icon draws itself (stroke 0→100% in 0.8s),
 * then the foot fills Edge Teal, with the success message beside it.
 */
export function ContactSuccess({ message }: { message: string }) {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<SVGPolygonElement>(null);
  const foot = useRef<SVGPolygonElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(foot.current, { fillOpacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([body.current, foot.current], { drawSVG: "0%" });
        gsap
          .timeline()
          .to([body.current, foot.current], {
            drawSVG: "100%",
            duration: 0.8,
            ease: "strike",
          })
          .to(foot.current, { fillOpacity: 1, duration: 0.3, ease: "power2.out" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex items-center gap-5" role="status" aria-live="polite">
      <svg
        className="h-16 w-16 shrink-0"
        viewBox="4 4 92 92"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <polygon
          ref={body}
          points="35,23.99 65,10 65,71.51 35,85.5"
          stroke="#F6F4EF"
          strokeWidth="2"
          strokeLinejoin="miter"
          fill="none"
        />
        <polygon
          ref={foot}
          points="35,90 65,90 65,76.01"
          stroke="#3CC8BC"
          strokeWidth="2"
          strokeLinejoin="miter"
          fill="#3CC8BC"
          fillOpacity={0}
        />
      </svg>
      <p className="h3 m-0 text-edge-teal">{message}</p>
    </div>
  );
}
