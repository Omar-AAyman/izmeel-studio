"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "./izmeel-loader.css";

const SHOW_AFTER_MS = 200;
const HARD_CAP_MS = 900;

/** Official First Strike loader from brand Motion/Loader pack */
export function Loader() {
  const t = useTranslations("a11y");
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let exitTimer: number | undefined;
    let cancelled = false;

    const showTimer = window.setTimeout(() => {
      if (!cancelled) setVisible(true);
    }, SHOW_AFTER_MS);

    const finish = () => {
      if (cancelled) return;
      setExiting(true);
      exitTimer = window.setTimeout(() => {
        setVisible(false);
      }, 200);
    };

    const ready = () => {
      if (document.fonts?.ready) {
        document.fonts.ready.then(finish).catch(finish);
      } else {
        finish();
      }
    };

    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });

    const hardTimer = window.setTimeout(finish, HARD_CAP_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hardTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] grid place-items-center bg-obsidian transition-opacity duration-200"
      style={{ opacity: exiting ? 0 : 1 }}
      aria-hidden="true"
    >
      <div className="izmeel-loader" role="status" aria-label={t("loading")}>
        <div className="izmeel-loader__icon">
          <svg
            viewBox="4 4 92 92"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <polygon
              className="izmeel-loader__whole"
              points="35,10 65,10 65,71.51 35,85.5"
            />
            <polygon
              className="izmeel-loader__slab"
              points="35,23.99 65,10 65,71.51 35,85.5"
            />
            <polygon
              className="izmeel-loader__chip"
              points="35,10 65,10 35,23.99"
            />
            <line
              className="izmeel-loader__strike"
              x1="77"
              y1="4.4"
              x2="23"
              y2="29.59"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
