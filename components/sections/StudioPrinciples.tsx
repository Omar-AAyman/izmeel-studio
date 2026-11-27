"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { useForcedReduce } from "@/components/motion/useForcedReduce";

type Principle = { title: string; body: string };

type Props = {
  title: string;
  principles: Principle[];
};

export function StudioPrinciples({ title, principles }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const forcedReduce = useForcedReduce();

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root || forcedReduce) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-principle]", root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(cards, { clearProps: "opacity,transform" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(cards, { opacity: 0, y: 16 });
        ScrollTrigger.create({
          trigger: root,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "strike",
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [forcedReduce, principles.length] },
  );

  return (
    <div ref={rootRef} className="container mt-16 md:mt-24">
      <h2 className="h3 mb-6">{title}</h2>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
        {principles.map((p) => (
          <li
            key={p.title}
            data-principle
            className="cut-frame bg-[color-mix(in_srgb,var(--marble)_4%,transparent)] p-6"
          >
            <p className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-marble">
              {p.title}
            </p>
            <p className="m-0 text-base text-[color-mix(in_srgb,var(--stone)_70%,transparent)]">
              {p.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
