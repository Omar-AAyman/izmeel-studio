"use client";

import type { DeviceTier } from "./store";

export async function detectTier(): Promise<DeviceTier> {
  if (typeof window === "undefined") return "low";

  const reduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reducedMotion === "true";
  if (reduced) return "low";

  const conn = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (conn?.saveData) return "low";
  if (conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") {
    return "low";
  }

  const canvas = document.createElement("canvas");
  const gl =
    canvas.getContext("webgl2") ||
    canvas.getContext("webgl") ||
    canvas.getContext("experimental-webgl");
  if (!gl) return "low";

  // Phones: static path. Tablets+ get WebGL stand-in.
  if (window.innerWidth < 640) return "low";

  try {
    const { getGPUTier } = await import("detect-gpu");
    const gpu = await getGPUTier();
    if (gpu.tier >= 3 && (navigator.hardwareConcurrency ?? 4) >= 8) {
      return "high";
    }
    if (gpu.tier >= 1) return "medium";
    return "medium";
  } catch {
    return "medium";
  }
}
