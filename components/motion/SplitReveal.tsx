"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  immediate?: boolean;
};

/**
 * Text reveals once on y / line-mask only — never x (B1: no sideways overflow).
 * Arabic: lines only (never chars/words).
 * Waits for `document.fonts.ready` so line boxes match the final face.
 * Do not use on the homepage hero H1 — that stays plain SSR text.
 */
export function SplitReveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  immediate = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { clearProps: "opacity,transform" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let cancelled = false;
        const cleanups: Array<() => void> = [];

        const run = () => {
          if (cancelled) return;
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              self.lines.forEach((line) => {
                const mask = line.parentElement;
                if (mask) mask.style.paddingBlock = "0.06em";
              });
              return gsap.from(self.lines, {
                yPercent: 105,
                duration: 0.7,
                stagger: 0.08,
                delay,
                ease: "strike",
                onComplete: () => {
                  self.revert();
                },
              });
            },
          });
          cleanups.push(() => split.revert());
        };

        const afterFonts = (fn: () => void) => {
          if (document.fonts?.ready) {
            void document.fonts.ready.then(() => {
              if (!cancelled) fn();
            });
          } else {
            fn();
          }
        };

        if (immediate) {
          afterFonts(run);
        } else {
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => afterFonts(run),
          });
          cleanups.push(() => st.kill());
        }

        return () => {
          cancelled = true;
          cleanups.forEach((fn) => fn());
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay, immediate] },
  );

  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
