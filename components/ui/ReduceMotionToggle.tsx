"use client";

import { useEffect, useState } from "react";

const KEY = "izmeel-reduce-motion";

type Props = { label: string };

export function ReduceMotionToggle({ label }: Props) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(KEY) === "1";
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = stored || mq;
    setOn(active);
    document.documentElement.dataset.reducedMotion = active ? "true" : "false";
  }, []);

  function toggle() {
    const next = !on;
    setOn(next);
    localStorage.setItem(KEY, next ? "1" : "0");
    document.documentElement.dataset.reducedMotion = next ? "true" : "false";
    window.dispatchEvent(
      new CustomEvent("izmeel:reduced-motion", { detail: { on: next } }),
    );
  }

  return (
    <button
      type="button"
      className="label text-stone hover:text-edge-teal"
      aria-pressed={on}
      onClick={toggle}
    >
      {label}
    </button>
  );
}
