"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { useForcedReduce } from "@/components/motion/useForcedReduce";

const TAN25 = Math.tan((25 * Math.PI) / 180);
/** Same cut as `.cut-frame`: 8% of the card width, rising at 25°. */
const CUT = 0.08;
const SCRAMBLE_CHARS = "0123456789/·";

/** Card outline with the 25° cut corner, inset 1px so the 2px stroke is not clipped by the cut. */
function outline(w: number, h: number, rtl: boolean): string {
  const i = 1;
  const cx = w * CUT;
  const cy = cx * TAN25 + i;
  return rtl
    ? `M${i + cx} ${i}H${w - i}V${h - i}H${i}V${cy}Z`
    : `M${i} ${i}H${w - i - cx}L${w - i} ${cy}V${h - i}H${i}Z`;
}

/**
 * 3.6 Why us: a spec sheet of facts. 3×2 grid of cut-corner cards.
 * Titles resolve once with ScrambleText (Latin only: Arabic stays plain and just fades),
 * the card outline traces itself on hover (DrawSVG). No countdown here (it lives in Services).
 */
export function WhyUs() {
  const t = useTranslations("why");
  const locale = useLocale();
  const rootRef = useRef<HTMLElement>(null);
  const forcedReduce = useForcedReduce();
  const items = t.raw("items") as { title: string; body: string }[];

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root || forcedReduce) return;

      const rtl = document.dir === "rtl";
      const latin = locale !== "ar";
      const cards = gsap.utils.toArray<HTMLElement>("[data-why-card]", root);
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, mobile } = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };
          if (!desktop && !mobile) return; // reduce: static

          const triggers: ScrollTrigger[] = [];

          const paths = cards.map((c) => c.querySelector<SVGPathElement>("[data-why-path]"));
          const svgs = cards.map((c) => c.querySelector<SVGSVGElement>("[data-why-svg]"));

          if (desktop && latin) {
            // Spec resolving into place: each title scrambles once, then stays static.
            cards.forEach((card, i) => {
              const title = card.querySelector<HTMLElement>("[data-scramble]");
              if (!title) return;
              const final = title.textContent ?? "";
              triggers.push(
                ScrollTrigger.create({
                  trigger: card,
                  start: "top 85%",
                  once: true,
                  onEnter: () => {
                    // Hold the height so the scrambled glyphs never reflow the card.
                    const h3 = title.parentElement as HTMLElement;
                    h3.style.minHeight = `${h3.offsetHeight}px`;
                    gsap.to(title, {
                      duration: 0.6,
                      delay: i * 0.08,
                      ease: "none",
                      scrambleText: {
                        text: final,
                        chars: SCRAMBLE_CHARS,
                        revealDelay: 0.1,
                        tweenLength: false,
                      },
                      onComplete: () => {
                        title.textContent = final;
                        h3.style.minHeight = "";
                      },
                    });
                  },
                }),
              );
            });
          } else {
            // Mobile and Arabic: a plain fade, no scramble (Arabic never gets chars).
            gsap.set(cards, { autoAlpha: 0 });
            cards.forEach((card, i) => {
              triggers.push(
                ScrollTrigger.create({
                  trigger: card,
                  start: "top 88%",
                  once: true,
                  onEnter: () => {
                    gsap.to(card, {
                      autoAlpha: 1,
                      duration: 0.5,
                      delay: (i % 3) * 0.06,
                      ease: "power1.out",
                    });
                  },
                }),
              );
            });
          }

          // Hover: the outline traces itself (0.4 s). Fine pointers only; no geometry otherwise.
          const cleanups: Array<() => void> = [];
          if (desktop && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            // Border geometry follows each card's size.
            const fit = () =>
              cards.forEach((c, i) => {
                const w = c.offsetWidth;
                const h = c.offsetHeight;
                svgs[i]?.setAttribute("viewBox", `0 0 ${w} ${h}`);
                paths[i]?.setAttribute("d", outline(w, h, rtl));
              });
            fit();
            gsap.set(paths.filter(Boolean), { drawSVG: "0% 0%" });
            const ro = new ResizeObserver(fit);
            cards.forEach((c) => ro.observe(c));
            cleanups.push(() => ro.disconnect());

            cards.forEach((card, i) => {
              const path = paths[i];
              if (!path) return;
              const enter = () =>
                gsap.fromTo(
                  path,
                  { drawSVG: "0% 0%" },
                  { drawSVG: "0% 100%", duration: 0.4, ease: "power1.inOut", overwrite: true },
                );
              const leave = () =>
                gsap.to(path, {
                  drawSVG: "100% 100%",
                  duration: 0.25,
                  ease: "power1.in",
                  overwrite: true,
                });
              card.addEventListener("pointerenter", enter);
              card.addEventListener("pointerleave", leave);
              cleanups.push(() => {
                card.removeEventListener("pointerenter", enter);
                card.removeEventListener("pointerleave", leave);
              });
            });
          }

          return () => {
            triggers.forEach((st) => st.kill());
            cleanups.forEach((fn) => fn());
            cards.forEach((c) => {
              c.style.opacity = "";
              c.style.visibility = "";
              c.querySelectorAll<HTMLElement>("h3").forEach((h) => (h.style.minHeight = ""));
            });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [forcedReduce, locale], revertOnUpdate: true },
  );

  return (
    <section ref={rootRef} data-scene="why" className="section relative z-10" id="why">
      <div className="container">
        <SplitReveal as="h2" className="h2 mb-3">
          {t("title")}
        </SplitReveal>
        <p className="body-l mb-10 max-w-[52ch] text-secondary">{t("intro")}</p>

        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.title}
              data-why-card
              className="cut-frame relative bg-[color-mix(in_srgb,var(--marble)_4%,transparent)] p-6 pb-8 transition-colors duration-[180ms] hover:bg-[color-mix(in_srgb,var(--marble)_8%,transparent)]"
            >
              <svg
                data-why-svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <path
                  data-why-path
                  className="stroke-edge-teal"
                  strokeWidth="2"
                  strokeLinejoin="miter"
                />
              </svg>
              <p className="label mb-3 text-edge-teal">0{i + 1}</p>
              <h3 className="h3 mb-2">
                <span aria-hidden="true" data-scramble>
                  {item.title}
                </span>
                <span className="sr-only">{item.title}</span>
              </h3>
              <p className="m-0 text-sm text-secondary">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
