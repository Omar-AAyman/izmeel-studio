"use client";

import { useSyncExternalStore } from "react";

const KEY = "izmeel-reduce-motion";

function read(): boolean {
  return (
    document.documentElement.dataset.reducedMotion === "true" ||
    localStorage.getItem(KEY) === "1"
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener("izmeel:reduced-motion", onChange);
  return () => window.removeEventListener("izmeel:reduced-motion", onChange);
}

/**
 * True when the footer "Reduce motion" toggle forces the `reduce` context
 * (the OS media query is handled separately by gsap.matchMedia).
 */
export function useForcedReduce(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}
