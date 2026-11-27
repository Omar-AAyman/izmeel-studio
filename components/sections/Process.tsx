"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger, Flip } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { useForcedReduce } from "@/components/motion/useForcedReduce";

const STEPS = ["understand", "measure", "carve", "test", "deliver"] as const;
const COUNT = STEPS.length;

/* ---------- Blueprint geometry (viewBox 0 0 720 440) ---------- */

// Step 3 morph targets: wireframe rectangles → real UI
const TABLE_RECT = "M220 130H640V210H220Z";
const TABLE_UI = "M220 130H640V152H220Z M220 160H640V182H220Z M220 190H640V210H220Z";
const CHART_RECT = "M220 230H420V370H220Z";
const CHART_UI =
  "M232 370V310H260V370Z M276 370V260H304V370Z M320 370V290H348V370Z M364 370V240H392V370Z";
// 25° cut corner (rise = run × tan25)
const BTN_RECT = "M440 230H560V280H440Z";
const BTN_UI = "M440 230H536L560 241.2V280H440Z";

// Step 4 → 5: the checklist panel becomes the First Strike body; the foot drops in
const PANEL_RECT = "M150 100H570V350H150Z";
const FOOT_START = "M540 350H570V330Z";
// First Strike icon (master SVG polygons, scaled ×4.4 around the cell centre)
const BODY_ICON = "M294 105.6L426 44V314.6L294 376.2Z";
const FOOT_ICON = "M294 396H426V334.4Z";

const CHECK_ROWS = [145, 195, 245, 295] as const;

function Blueprint({ labels }: { labels: Record<string, string> }) {
  const stroke = "fill-none stroke-edge-teal";
  const text = "fill-marble font-[family-name:var(--font-body)]";
  return (
    <svg
      viewBox="0 0 720 440"
      className="h-auto w-full"
      style={{ direction: "ltr" }}
      role="img"
      aria-label={labels.blueprintLabel}
      data-blueprint
    >
      <defs>
        <pattern
          id="proc-grid"
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <path d="M0 0H44M0 0V44" className="fill-none stroke-slate" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="720" height="440" fill="url(#proc-grid)" opacity="0.3" />

      {/* 1 Understand: boxes + lines */}
      <g data-bp="l1" opacity="0">
        <g className={stroke} strokeWidth="1.5">
          <rect data-draw x="30" y="60" width="150" height="48" />
          <rect data-draw x="285" y="60" width="150" height="48" />
          <rect data-draw x="540" y="60" width="150" height="48" />
          <rect data-draw x="157" y="220" width="150" height="48" />
          <rect data-draw x="412" y="220" width="150" height="48" />
          <path data-draw d="M180 84H285" />
          <path data-draw d="M435 84H540" />
          <path data-draw d="M105 108V164H232V220" />
          <path data-draw d="M360 108V164H232" />
          <path data-draw d="M615 108V164H487V220" />
          <path data-draw d="M307 244H412" />
        </g>
        <g className={text} fontSize="17" textAnchor="middle">
          <text data-text x="105" y="89">{labels.sales}</text>
          <text data-text x="360" y="89">{labels.stock}</text>
          <text data-text x="615" y="89">{labels.invoices}</text>
          <text data-text x="232" y="249">{labels.team}</text>
          <text data-text x="487" y="249">{labels.customers}</text>
        </g>
      </g>

      {/* 2 Measure: wireframe + dimension lines */}
      <g data-bp="l2" opacity="0">
        <g data-bp="l2wf" className={stroke} strokeWidth="1.5">
          <path data-draw d="M60 70H660V390H60Z" />
          <path data-draw d="M60 70H660V110H60Z" />
          <path data-draw d="M60 110H200V390H60Z" />
          <path data-draw d={TABLE_RECT} />
          <path data-draw d={CHART_RECT} />
          <path data-draw d={BTN_RECT} />
        </g>
        <g data-bp="l2dims">
          <path
            data-draw
            className={stroke}
            strokeWidth="1.5"
            d="M60 40H660M60 30V50M260 30V50M460 30V50M660 30V50"
          />
          <g className={text} fontSize="15" textAnchor="middle">
            <text data-scr data-label={labels.scope} x="160" y="24">{labels.scope}</text>
            <text data-scr data-label={labels.timeline} x="360" y="24">{labels.timeline}</text>
            <text data-scr data-label={labels.price} x="560" y="24">{labels.price}</text>
          </g>
        </g>
      </g>

      {/* 3 Carve: wireframe rectangles morph into real UI */}
      <g data-bp="l3" opacity="0" strokeWidth="1.5">
        <path className={stroke} d="M60 70H660V390H60Z" />
        <path data-fill className="fill-slate stroke-edge-teal" d="M60 70H660V110H60Z" />
        <path data-fill className="fill-slate stroke-edge-teal" d="M60 110H200V390H60Z" />
        <path data-fill data-morph="table" className="fill-slate stroke-edge-teal" d={TABLE_RECT} />
        <path data-fill data-morph="chart" className="fill-marble stroke-edge-teal" d={CHART_RECT} />
        <path data-fill data-morph="btn" className="fill-marble stroke-edge-teal" d={BTN_RECT} />
      </g>

      {/* 4 Test: checks beside the things we verify */}
      <g data-bp="l4" opacity="0">
        <path data-panel data-draw className={stroke} strokeWidth="1.5" d={PANEL_RECT} />
        {CHECK_ROWS.map((y, i) => (
          <g key={y}>
            <path
              data-check
              className="fill-none stroke-edge-teal"
              strokeWidth="3"
              strokeLinecap="square"
              d={`M190 ${y}l9 9 18-20`}
            />
            <text
              data-text
              className={text}
              fontSize="20"
              x="240"
              y={y + 8}
            >
              {labels[["arabic", "english", "mobile", "data"][i]]}
            </text>
          </g>
        ))}
      </g>

      {/* 5 Deliver: everything converges into the First Strike icon (end state in markup) */}
      <g data-bp="l5">
        <path
          data-body
          className="fill-marble stroke-edge-teal"
          strokeWidth="1.5"
          d={BODY_ICON}
        />
        <path data-foot className="fill-edge-teal stroke-edge-teal" strokeWidth="1.5" d={FOOT_ICON} />
      </g>
    </svg>
  );
}

/** Small per-step drawing for the mobile timeline. Steps 3 and 5 show their end state. */
function Glyph({ step }: { step: (typeof STEPS)[number] }) {
  const s = "fill-none stroke-edge-teal";
  switch (step) {
    case "understand":
      return (
        <svg viewBox="0 0 240 100" className="h-auto w-full max-w-[16rem]" aria-hidden="true">
          <g className={s} strokeWidth="1.5">
            <rect data-mdraw x="8" y="14" width="64" height="34" />
            <rect data-mdraw x="88" y="14" width="64" height="34" />
            <rect data-mdraw x="168" y="14" width="64" height="34" />
            <rect data-mdraw x="48" y="62" width="64" height="30" />
            <rect data-mdraw x="128" y="62" width="64" height="30" />
            <path data-mdraw d="M72 31H88M152 31H168M40 48V55H80V62M120 48V55H80M200 48V55H160V62M112 77H128" />
          </g>
        </svg>
      );
    case "measure":
      return (
        <svg viewBox="0 0 240 100" className="h-auto w-full max-w-[16rem]" aria-hidden="true">
          <g className={s} strokeWidth="1.5">
            <path data-mdraw d="M10 18H230M10 10V26M90 10V26M170 10V26M230 10V26" />
            <path data-mdraw d="M10 40H230V92H10Z M10 54H230" />
            <path data-mdraw d="M24 66H90V82H24Z" />
          </g>
        </svg>
      );
    case "carve":
      return (
        <svg viewBox="0 0 240 100" className="h-auto w-full max-w-[16rem]" aria-hidden="true">
          <g strokeWidth="1.5" className="stroke-edge-teal">
            <path className="fill-slate" d="M10 8H230V28H10Z" />
            <path className="fill-slate" d="M10 36H110V92H10Z" />
            <path
              className="fill-marble"
              d="M124 92V66H140V92Z M148 92V50H164V92Z M172 92V60H188V92Z M196 92V42H212V92Z"
            />
            <path className="fill-marble" d="M124 36H202L214 41.6V54H124Z" />
          </g>
        </svg>
      );
    case "test":
      return (
        <svg viewBox="0 0 240 100" className="h-auto w-full max-w-[16rem]" aria-hidden="true">
          <g className={s} strokeWidth="2.5" strokeLinecap="square">
            <path data-mdraw d="M12 22l8 8 16-18" />
            <path data-mdraw d="M12 52l8 8 16-18" />
            <path data-mdraw d="M12 82l8 8 16-18" />
          </g>
          <g className={s} strokeWidth="1.5">
            <path data-mdraw d="M56 24H224M56 54H200M56 84H212" />
          </g>
        </svg>
      );
    case "deliver":
      return (
        <svg viewBox="4 4 92 92" className="h-24 w-auto" aria-hidden="true">
          <polygon className="fill-marble" points="35,23.99 65,10 65,71.51 35,85.5" />
          <polygon className="fill-edge-teal" points="35,90 65,90 65,76.01" />
        </svg>
      );
  }
}

export function Process() {
  const t = useTranslations("process");
  const rootRef = useRef<HTMLElement>(null);
  const forcedReduce = useForcedReduce();

  const bp = t.raw("blueprint") as {
    boxes: string[];
    dimensions: string[];
    checks: string[];
  };
  const [sales, stock, invoices, team, customers] = bp.boxes;
  const [scope, timeline, price] = bp.dimensions;
  const [arabic, english, mobile, data] = bp.checks;
  const labels = {
    sales,
    stock,
    invoices,
    team,
    customers,
    scope,
    timeline,
    price,
    arabic,
    english,
    mobile,
    data,
    blueprintLabel: t("title"),
  };

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root) return;
      // Footer "Reduce motion" forces the reduce context: end states only.
      if (forcedReduce) return;

      const pin = root.querySelector<HTMLElement>("[data-pin]");
      const items = gsap.utils.toArray<HTMLElement>("[data-step]", root);
      if (!pin || items.length !== COUNT) return;
      const rtl = document.dir === "rtl";
      const q = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, root);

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

          if (desktop) {
            root.dataset.pinned = "true";
            const buttons = q<HTMLButtonElement>("[data-step-btn]");
            buttons.forEach((b) => {
              b.tabIndex = 0;
              b.removeAttribute("aria-disabled");
            });

            const layer = (name: string) => root.querySelector<SVGGElement>(`[data-bp="${name}"]`)!;
            const l1 = layer("l1");
            const l2 = layer("l2");
            const l2wf = layer("l2wf");
            const l2dims = layer("l2dims");
            const l3 = layer("l3");
            const l4 = layer("l4");
            const l5 = layer("l5");
            const body = root.querySelector<SVGPathElement>("[data-body]")!;
            const foot = root.querySelector<SVGPathElement>("[data-foot]")!;
            const table = root.querySelector<SVGPathElement>('[data-morph="table"]')!;
            const chart = root.querySelector<SVGPathElement>('[data-morph="chart"]')!;
            const btn = root.querySelector<SVGPathElement>('[data-morph="btn"]')!;
            const panel = root.querySelector<SVGPathElement>("[data-panel]")!;
            const scrEls = q<SVGTextElement>("[data-scr]");

            // Markup holds the END state (reduced motion). Rewind the morph targets for the scrub.
            body.setAttribute("d", PANEL_RECT);
            foot.setAttribute("d", FOOT_START);
            gsap.set([l1, l2], { opacity: 1 });

            const scrambles = scrEls.map((el) =>
              gsap.to(el, {
                duration: 0.6,
                paused: true,
                scrambleText: {
                  text: el.dataset.label ?? "",
                  chars: "01/·",
                  revealDelay: 0.1,
                },
              }),
            );
            let scrambled = false;

            // Active step: expand/collapse via Flip at label boundaries, never scrubbed
            let current = 0;
            const setStep = (idx: number) => {
              if (idx === current) return;
              current = idx;
              const state = Flip.getState(items);
              items.forEach((li, j) => li.classList.toggle("is-active", j === idx));
              Flip.from(state, {
                duration: 0.45,
                ease: "power2.inOut",
                scale: false,
              });
              const detail = items[idx].querySelector("[data-detail]");
              if (detail) {
                gsap.fromTo(detail, { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.15 });
              }
            };
            items.forEach((li, j) => li.classList.toggle("is-active", j === 0));

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: pin,
                pin,
                start: "top top+=80",
                end: "+=250%",
                scrub: 0.6,
                snap: {
                  snapTo: "labels",
                  duration: { min: 0.2, max: 0.5 },
                  ease: "power1.inOut",
                },
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const tt = self.progress * COUNT;
                  setStep(Math.min(COUNT - 1, Math.max(0, Math.ceil(tt - 1e-3) - 1)));
                },
              },
            });
            const st = tl.scrollTrigger!;

            // 1 Understand (0–1): map how you work
            tl.fromTo(
              "[data-bp='l1'] [data-draw]",
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.5, stagger: 0.05 },
              0,
            );
            tl.fromTo(
              "[data-bp='l1'] [data-text]",
              { opacity: 0 },
              { opacity: 1, duration: 0.3, stagger: 0.04 },
              0.4,
            );
            tl.addLabel("p1", 1);

            // 2 Measure (1–2): dimension lines across a wireframe, labels resolve once
            tl.to(l1, { opacity: 0, duration: 0.25 }, 1);
            tl.fromTo(
              "[data-bp='l2wf'] [data-draw]",
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.5, stagger: 0.08 },
              1.05,
            );
            tl.fromTo(
              "[data-bp='l2dims'] [data-draw]",
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.4 },
              1.5,
            );
            tl.fromTo(
              scrEls,
              { opacity: 0 },
              { opacity: 1, duration: 0.3, stagger: 0.08 },
              1.5,
            );
            tl.call(
              () => {
                if (scrambled) return;
                scrambled = true;
                // Arabic: never scramble letters (breaks joining); the fade-in is enough
                if (!rtl) scrambles.forEach((s) => s.play());
              },
              undefined,
              1.55,
            );
            tl.addLabel("p2", 2);

            // 3 Carve (2–3): wireframe rectangles morph into a table, chart bars and a button
            tl.to(l2wf, { opacity: 0, duration: 0.01 }, 2);
            tl.to(l2dims, { opacity: 0, duration: 0.3 }, 2);
            tl.fromTo(l3, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 2);
            tl.to(table, { morphSVG: TABLE_UI, duration: 0.7 }, 2.1);
            tl.to(chart, { morphSVG: CHART_UI, duration: 0.7 }, 2.15);
            tl.to(btn, { morphSVG: BTN_UI, duration: 0.7 }, 2.2);
            tl.fromTo(
              "[data-bp='l3'] [data-fill]",
              { fillOpacity: 0 },
              { fillOpacity: 1, duration: 0.3, stagger: 0.05 },
              2.4,
            );
            tl.addLabel("p3", 3);

            // 4 Test (3–4): checks draw beside what we verify
            tl.to(l3, { opacity: 0, duration: 0.3 }, 3);
            tl.fromTo(l4, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 3);
            tl.fromTo(panel, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.4 }, 3.1);
            tl.fromTo(
              "[data-bp='l4'] [data-check]",
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.22, stagger: 0.11 },
              3.4,
            );
            tl.fromTo(
              "[data-bp='l4'] [data-text]",
              { opacity: 0 },
              { opacity: 1, duration: 0.2, stagger: 0.11 },
              3.35,
            );
            tl.addLabel("p4", 4);

            // 5 Deliver (4–5): the panel converges into the First Strike icon, foot fills teal
            tl.to(l4, { opacity: 0, duration: 0.25 }, 4);
            tl.fromTo(l5, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 4);
            tl.to(body, { morphSVG: BODY_ICON, duration: 0.7 }, 4.1);
            tl.fromTo(foot, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 4.2);
            tl.to(foot, { morphSVG: FOOT_ICON, duration: 0.6 }, 4.2);
            tl.fromTo(body, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2 }, 4.7);
            tl.fromTo(foot, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2 }, 4.8);
            tl.addLabel("p5", 5);
            tl.set({}, {}, 5); // pad the timeline to exactly 5 units

            // Click a step: scroll to the end of that step's drawing
            const handlers = buttons.map((b, i) => {
              const fn = () => {
                const y = st.start + ((i + 1) / COUNT) * (st.end - st.start);
                const lenis = window.__izLenis;
                if (lenis) lenis.scrollTo(y, { duration: 1.1 });
                else window.scrollTo({ top: y, behavior: "smooth" });
              };
              b.addEventListener("click", fn);
              return fn;
            });

            return () => {
              buttons.forEach((b, i) => {
                b.removeEventListener("click", handlers[i]);
                b.tabIndex = -1;
                b.setAttribute("aria-disabled", "true");
              });
              delete root.dataset.pinned;
              items.forEach((li, j) => li.classList.toggle("is-active", j === 0));
              scrambles.forEach((s) => s.kill());
            };
          }

          if (mobile) {
            // Vertical timeline: each step's small drawing draws once on enter
            const triggers: ScrollTrigger[] = [];
            items.forEach((li) => {
              const els = li.querySelectorAll("[data-mdraw]");
              if (!els.length) return; // morph steps show their end state
              const tween = gsap.from(els, {
                drawSVG: 0,
                duration: 0.9,
                ease: "power1.inOut",
                stagger: 0.06,
                paused: true,
              });
              triggers.push(
                ScrollTrigger.create({
                  trigger: li,
                  start: "top 75%",
                  once: true,
                  onEnter: () => {
                    tween.play();
                  },
                }),
              );
            });
            return () => triggers.forEach((st) => st.kill());
          }

          // reduce: end states only (markup default)
        },
      );

      return () => {
        mm.revert();
        // Restore the end-state markup (reduced motion / mobile) after the scrubbed rewind
        root.querySelector("[data-body]")?.setAttribute("d", BODY_ICON);
        root.querySelector("[data-foot]")?.setAttribute("d", FOOT_ICON);
        root.querySelectorAll<SVGTextElement>("[data-scr]").forEach((el) => {
          el.textContent = el.dataset.label ?? el.textContent;
        });
        gsap.set(items, { clearProps: "all" });
      };
    },
    { scope: rootRef, dependencies: [forcedReduce], revertOnUpdate: true },
  );

  return (
    <section ref={rootRef} data-scene="process" className="section relative z-10" id="process">
      <div className="container">
        <div data-pin className="proc-pin">
          <header className="pin-heading">
            <SplitReveal as="h2" className="h2 pin-heading-title">
              {t("title")}
            </SplitReveal>
            <p className="body-l pin-heading-intro text-secondary">{t("intro")}</p>
          </header>

          <div className="proc-pin-body grid gap-10 lg:h-full lg:grid-cols-12 lg:items-center lg:gap-12">
            <ol className="m-0 flex list-none flex-col p-0 lg:col-span-5 lg:min-h-0 lg:self-center">
              {STEPS.map((step, i) => (
                <li
                  key={step}
                  data-step
                  data-stage={i}
                  className={`proc-step relative border-s border-[color-mix(in_srgb,var(--edge-teal)_35%,transparent)] pb-10 ps-6 before:absolute before:-start-[5px] before:top-3 before:size-2 before:bg-edge-teal last:pb-0 lg:py-3 lg:before:hidden${
                    i === 0 ? " is-active" : ""
                  }`}
                >
                  <h3 className="h3 text-marble">
                    <button
                      type="button"
                      data-step-btn
                      className="proc-btn"
                      tabIndex={-1}
                      aria-disabled="true"
                    >
                      <span
                        className="proc-num font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums"
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                      <span>{t(`steps.${step}.title`)}</span>
                    </button>
                  </h3>
                  <div data-detail className="proc-detail mt-2 max-w-[28rem]">
                    <p className="text-secondary">{t(`steps.${step}.body`)}</p>
                    <p className="mt-2 text-sm text-stone">
                      <span className="text-edge-teal">{t("youGet")}</span>{" "}
                      {t(`steps.${step}.deliverable`)}
                    </p>
                  </div>
                  <div className="mt-4 lg:hidden">
                    <Glyph step={step} />
                  </div>
                </li>
              ))}
            </ol>

            <div className="hidden lg:col-span-7 lg:block">
              <Blueprint labels={labels} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
