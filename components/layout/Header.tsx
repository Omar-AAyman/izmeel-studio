"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { LangSwitch } from "@/components/ui/LangSwitch";
import { registerGsap, gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

const NAV = ["work", "services", "process", "studio", "contact"] as const;

/** Never hide the header inside the first 80px of a pinned section. */
const PIN_GRACE = 80;
/** tan 25°, the brand cut. */
const TAN_25 = 0.4663;

/** Collapsed (fully wiped-away) menu panel; five points so it tweens to the cut shape. */
function collapsedClip(rtl: boolean) {
  return rtl
    ? "polygon(0% 0%, 100% 0%, 100% 0%, 100% 0%, 8% 0%)"
    : "polygon(0% 0%, 100% 0%, 100% 0%, 92% 0%, 0% 0%)";
}

/** Open panel with an exact 25° cut across its bottom corner. */
function openClip(rtl: boolean, w: number, h: number) {
  const rise = Math.min(TAN_25 * w, 0.2 * h);
  const run = rise / TAN_25;
  const ry = (100 - (rise / h) * 100).toFixed(3);
  const rx = ((run / w) * 100).toFixed(3);
  return rtl
    ? `polygon(0% 0%, 100% 0%, 100% 100%, ${rx}% 100%, 0% ${ry}%)`
    : `polygon(0% 0%, 100% 0%, 100% ${ry}%, ${(100 - Number(rx)).toFixed(3)}% 100%, 0% 100%)`;
}

export function Header() {
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const lastY = useRef(0);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const setMenu = useCallback((next: boolean) => {
    if (next) setRendered(true);
    setOpen(next);
  }, []);

  useEffect(() => {
    const inPinStart = (y: number) =>
      ScrollTrigger.getAll().some(
        (st) => st.pin && y >= st.start - 1 && y <= st.start + PIN_GRACE,
      );
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setHidden(y > lastY.current && y > 120 && !inPinStart(y));
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 25° clip-path wipe in/out (0.5s strike) + link lines (SplitText, stagger 0.05).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    registerGsap();
    const rtl = locale === "ar";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = panel.offsetWidth || window.innerWidth;
    const h = panel.offsetHeight || window.innerHeight;
    const shown = openClip(rtl, w, h);

    if (open) {
      if (reduced) {
        gsap.set(panel, { clipPath: shown });
        return;
      }
      const lines: Element[] = [];
      const splits = Array.from(
        panel.querySelectorAll<HTMLElement>("[data-menu-line]"),
      ).map((el) => {
        const sp = SplitText.create(el, { type: "lines", mask: "lines" });
        lines.push(...sp.lines);
        return sp;
      });
      gsap.set(lines, { yPercent: 105 });
      const tl = gsap.timeline();
      tl.fromTo(
        panel,
        { clipPath: collapsedClip(rtl) },
        { clipPath: shown, duration: 0.5, ease: "strike" },
      ).to(
        lines,
        { yPercent: 0, duration: 0.5, stagger: 0.05, ease: "strike" },
        0.1,
      );
      return () => {
        tl.kill();
        splits.forEach((sp) => sp.revert());
      };
    }

    // Closing: wipe back up, then unmount.
    const tween = gsap.to(panel, {
      clipPath: collapsedClip(rtl),
      duration: reduced ? 0 : 0.4,
      ease: "strike",
      onComplete: () => setRendered(false),
    });
    return () => {
      tween.kill();
    };
  }, [open, rendered, locale]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = window.__izLenis;
    if (open) lenis?.stop();
    return () => {
      document.body.style.overflow = "";
      if (open && document.documentElement.dataset.reducedMotion !== "true") {
        lenis?.start();
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);

    const first = focusables()[0];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenu(false);
        openerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setMenu]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-200 ease-out",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled || open
            ? "bg-obsidian shadow-[0_1px_0_color-mix(in_srgb,var(--marble)_8%,transparent)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="container flex h-16 items-center justify-between md:h-20">
          <Logo locale={locale} />

          <nav className="hidden items-center gap-8 lg:flex" aria-label={tA11y("primaryNav")}>
            {NAV.map((key) => (
              <Link
                key={key}
                href={`/${locale}/${key}`}
                className="js-magnetic text-sm font-medium text-marble no-underline transition-colors hover:text-edge-teal"
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden items-center gap-4 sm:flex">
              <LangSwitch />
            </div>
            <span className="hidden md:inline-flex">
              <Button href={`/${locale}/contact`} magnetic>
                {t("startProject")}
              </Button>
            </span>
            <button
              ref={openerRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-marble lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? t("closeMenu") : t("openMenu")}
              onClick={() => setMenu(!open)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      {open || rendered ? (
        <div
          id={menuId}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("openMenu")}
          className="fixed inset-0 z-40 bg-obsidian pt-24"
          style={{ clipPath: collapsedClip(locale === "ar") }}
        >
          <nav className="container flex flex-col gap-2" aria-label={tA11y("mobileNav")}>
            {NAV.map((key) => (
              <Link
                key={key}
                href={`/${locale}/${key}`}
                className="flex min-h-11 items-center font-[family-name:var(--font-display)] text-[40px] font-bold leading-none text-marble no-underline"
                onClick={() => setMenu(false)}
              >
                <span data-menu-line>{t(key)}</span>
              </Link>
            ))}
            <div className="mt-4 flex min-h-11 items-center gap-6">
              <LangSwitch />
            </div>
            <Button
              href={`/${locale}/contact`}
              className="mt-4 self-start"
              onClick={() => setMenu(false)}
            >
              {t("startProject")}
            </Button>
          </nav>
        </div>
      ) : null}
    </>
  );
}

/** Two bars offset at 25° (brand angle); on open they rotate into an ×. */
function MenuIcon({ open }: { open: boolean }) {
  const bar = {
    transformBox: "fill-box",
    transformOrigin: "center",
  } as const;
  const cls = "transition-transform duration-200 ease-out motion-reduce:transition-none";
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="10"
        y1="16"
        x2="34"
        y2="16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        className={cls}
        style={{
          ...bar,
          transform: open
            ? "translateY(6px) rotate(45deg)"
            : "translateY(0) rotate(-25deg)",
        }}
      />
      <line
        x1="10"
        y1="28"
        x2="34"
        y2="28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        className={cls}
        style={{
          ...bar,
          transform: open
            ? "translateY(-6px) rotate(-45deg)"
            : "translateY(0) rotate(-25deg)",
        }}
      />
    </svg>
  );
}
