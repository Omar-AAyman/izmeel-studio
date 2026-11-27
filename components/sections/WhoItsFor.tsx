"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger, Flip, Draggable } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { useForcedReduce } from "@/components/motion/useForcedReduce";
import { ChatMock, LeadsMock, SheetMock } from "@/components/sections/WhoMocks";

const SECTORS = [
  {
    key: "trading",
    cover: "/media/work/concept-rawasi-materials/rawasi-cover.webp",
    Mock: SheetMock,
  },
  {
    key: "clinics",
    cover: "/media/work/concept-nakheel-dental/nakheel-cover.webp",
    Mock: ChatMock,
  },
  {
    key: "realEstate",
    cover: "/media/work/concept-alwaha-real-estate/alwaha-cover.webp",
    Mock: LeadsMock,
  },
] as const;

const TAN25 = Math.tan((25 * Math.PI) / 180);
const START_V = 0.85; // handle starts here (inline axis), then slides to 50% once
const MID_V = 0.5;

function prefersReduced(): boolean {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reducedMotion === "true"
  );
}

function closest(points: number[], v: number): number {
  return points.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
}

export function WhoItsFor() {
  const t = useTranslations("who");
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const forcedReduce = useForcedReduce();
  const [activeIdx, setActiveIdx] = useState(0);

  /* ---------- Tabs: Flip the underline, panels crossfade in CSS (0.25 s) ---------- */
  function select(i: number) {
    if (i === activeIdx) return;
    const root = rootRef.current;
    if (!root || prefersReduced()) {
      setActiveIdx(i);
      return;
    }
    registerGsap();
    const state = Flip.getState(gsap.utils.toArray<HTMLElement>("[data-who-ul]", root));
    flushSync(() => setActiveIdx(i));
    Flip.from(state, {
      targets: gsap.utils.toArray<HTMLElement>("[data-who-ul]", root),
      duration: 0.45,
      ease: "power2.inOut",
      scale: true,
    });
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const rtl = document.dir === "rtl";
    let next = -1;
    if (e.key === "ArrowRight") next = i + (rtl ? -1 : 1);
    else if (e.key === "ArrowLeft") next = i + (rtl ? 1 : -1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SECTORS.length - 1;
    else return;
    e.preventDefault();
    next = (next + SECTORS.length) % SECTORS.length;
    select(next);
    tabRefs.current[next]?.focus();
  }

  /* ---------- Compare: Draggable + InertiaPlugin, slanted 25° clip ---------- */
  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      const stage = stageRef.current;
      const handle = handleRef.current;
      const line = lineRef.current;
      if (!root || !stage || !handle || !line) return;

      // Footer "Reduce motion" forces the reduce context: side-by-side, no drag.
      if (forcedReduce) return;

      const rtl = document.dir === "rtl";
      const valueTpl = handle.dataset.valueText ?? "{pct}";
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
          if (!desktop && !mobile) return; // reduce: images side by side, no drag

          root.dataset.compare = "true";

          let W = stage.offsetWidth;
          let H = stage.offsetHeight;
          // Desktop snaps to 0 / 50% / 100%; mobile has two snap points.
          const snapPoints = () => (desktop ? [0, W / 2, W] : [0, W]);
          /** v = position along the inline axis (0 = inline-start). RTL inverts the physical x. */
          const xFromV = (v: number) => (rtl ? 1 - v : v) * W;
          const vFromX = (x: number) => {
            const f = W ? x / W : 0;
            return rtl ? 1 - f : f;
          };
          let v = START_V;

          const apply = () => {
            const x = Number(gsap.getProperty(handle, "x")) || 0;
            const half = (H * TAN25) / 2; // 25° slant from the vertical
            // LTR: top leans toward inline-end ("/"); RTL mirrors it.
            const top = rtl ? x - half : x + half;
            const bottom = rtl ? x + half : x - half;
            stage.style.setProperty(
              "--who-clip",
              rtl
                ? `polygon(0 0,${top}px 0,${bottom}px 100%,0 100%)`
                : `polygon(${top}px 0,100% 0,100% 100%,${bottom}px 100%)`,
            );
            line.setAttribute("x1", String(top));
            line.setAttribute("y1", "0");
            line.setAttribute("x2", String(bottom));
            line.setAttribute("y2", String(H));
            v = vFromX(x);
            const pct = Math.round(v * 100);
            handle.setAttribute("aria-valuenow", String(pct));
            handle.setAttribute(
              "aria-valuetext",
              valueTpl.includes("%PCT%")
                ? valueTpl.replace("%PCT%", String(pct))
                : `${pct}%`,
            );
          };

          gsap.set(handle, { x: xFromV(START_V) });
          apply();

          // First enter: teach the gesture once (85% → 50%, 1 s).
          const auto = gsap.to(handle, {
            x: xFromV(MID_V),
            duration: 1,
            ease: "power2.inOut",
            paused: true,
            onUpdate: apply,
          });
          const enter = ScrollTrigger.create({
            trigger: stage,
            start: "top 70%",
            once: true,
            onEnter: () => {
              auto.play();
            },
          });

          const [drag] = Draggable.create(handle, {
            type: "x",
            bounds: stage,
            inertia: true,
            snap: { x: (val: number) => closest(snapPoints(), val) },
            onPress: () => {
              auto.kill();
              enter.kill();
            },
            onDrag: apply,
            onThrowUpdate: apply,
            onThrowComplete: apply,
          });

          // Keyboard: role="slider", arrows 10 %, Home / End.
          const onKey = (e: globalThis.KeyboardEvent) => {
            const cur = Number(gsap.getProperty(handle, "x")) || 0;
            let target: number;
            if (e.key === "ArrowRight") target = cur + 0.1 * W;
            else if (e.key === "ArrowLeft") target = cur - 0.1 * W;
            else if (e.key === "Home") target = xFromV(0);
            else if (e.key === "End") target = xFromV(1);
            else return;
            e.preventDefault();
            auto.kill();
            enter.kill();
            gsap.to(handle, {
              x: gsap.utils.clamp(0, W, target),
              duration: 0.25,
              ease: "power2.out",
              overwrite: true,
              onUpdate: () => {
                apply();
                drag.update();
              },
            });
          };
          handle.addEventListener("keydown", onKey);

          const ro = new ResizeObserver(() => {
            const nw = stage.offsetWidth;
            const nh = stage.offsetHeight;
            if (nw === W && nh === H) return;
            W = nw;
            H = nh;
            gsap.set(handle, { x: xFromV(v) });
            drag.applyBounds(stage);
            drag.update();
            apply();
          });
          ro.observe(stage);

          return () => {
            ro.disconnect();
            handle.removeEventListener("keydown", onKey);
            auto.kill();
            enter.kill();
            drag.kill();
            gsap.set(handle, { clearProps: "transform" });
            stage.style.removeProperty("--who-clip");
            delete root.dataset.compare;
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [forcedReduce], revertOnUpdate: true },
  );

  return (
    <section
      ref={rootRef}
      data-scene="who"
      className="section relative z-10"
      id="who"
      aria-label={t("title")}
    >
      <div className="container">
        <SplitReveal as="h2" className="h2 mb-3">
          {t("title")}
        </SplitReveal>
        <p className="body-l mb-8 max-w-[60ch] text-secondary">{t("intro")}</p>

        <div role="tablist" aria-label={t("title")} className="mb-5 flex flex-wrap gap-x-8 gap-y-1">
          {SECTORS.map((s, i) => {
            const on = i === activeIdx;
            return (
              <button
                key={s.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`who-tab-${s.key}`}
                aria-selected={on}
                aria-controls={`who-panel-${s.key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`relative min-h-11 border-0 bg-transparent px-0 py-2 text-start font-[family-name:var(--font-display)] text-base font-semibold transition-colors duration-[180ms] ${
                  on ? "text-marble" : "text-stone hover:text-marble"
                }`}
              >
                {t(`tabs.${s.key}.tab`)}
                {on ? (
                  <span
                    aria-hidden="true"
                    data-flip-id="who-ul"
                    data-who-ul
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-edge-teal"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="who-bodies mb-8 max-w-[60ch]">
          {SECTORS.map((s, i) => (
            <div
              key={s.key}
              className="who-body m-0"
              data-active={i === activeIdx}
              aria-hidden={i === activeIdx ? undefined : true}
            >
              <p className="body-l m-0 text-secondary">{t(`tabs.${s.key}.problem`)}</p>
              <p className="body-l mt-2 m-0 text-marble">{t(`tabs.${s.key}.solution`)}</p>
            </div>
          ))}
        </div>

        <div className="who-compare">
          <div ref={stageRef} className="who-stage cut-frame">
            {SECTORS.map(({ key, cover, Mock }, i) => {
              const on = i === activeIdx;
              return (
                <div
                  key={key}
                  role="tabpanel"
                  id={`who-panel-${key}`}
                  aria-labelledby={`who-tab-${key}`}
                  data-active={on}
                  inert={!on}
                  className="who-panel"
                >
                  <div className="who-layer who-before">
                    <Mock />
                    <span className="who-tag who-tag-before">{t("before")}</span>
                  </div>
                  <div className="who-layer who-after">
                    <Image
                      src={cover}
                      alt={t(`tabs.${key}.solution`)}
                      fill
                      sizes="(min-width: 1280px) 1200px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="who-tag who-tag-after">{t("after")}</span>
                  </div>
                </div>
              );
            })}
            <svg className="who-line" aria-hidden="true">
              <line ref={lineRef} x1="0" y1="0" x2="0" y2="0" />
            </svg>
          </div>

          <div
            ref={handleRef}
            className="who-handle"
            role="slider"
            tabIndex={0}
            aria-label={t("sliderLabel")}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(START_V * 100)}
            aria-valuetext={`${Math.round(START_V * 100)}%`}
            data-value-text="%PCT%"
            data-cursor={t("dragHint")}
          >
            <span className="who-grip">
              <span className="who-grip-fill cut-btn">
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none">
                  <path d="M7 5 2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </span>
          </div>
        </div>

        <p className="body-l mt-10 max-w-[60ch] text-secondary">{t("bridge")}</p>
      </div>
    </section>
  );
}
