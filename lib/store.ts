"use client";

import { create } from "zustand";

export type SceneSection =
  | "hero"
  | "services"
  | "process"
  | "work"
  | "why"
  | "packages"
  | "contact"
  | null;

export type DeviceTier = "high" | "medium" | "low";

type SceneState = {
  section: SceneSection;
  progress: number;
  velocity: number;
  /** 0–3 for services faces / process stages */
  stage: number;
  /** Desktop services card hover → block face screen (null = none) */
  hoverService: number | null;
  tier: DeviceTier;
  reducedMotion: boolean;
  locale: "en" | "ar";
  setSection: (section: SceneSection, progress?: number) => void;
  setProgress: (progress: number) => void;
  setStage: (stage: number) => void;
  setHoverService: (index: number | null) => void;
  setTier: (tier: DeviceTier) => void;
  setReducedMotion: (v: boolean) => void;
  setLocale: (locale: "en" | "ar") => void;
};

function stageFromProgress(progress: number) {
  return Math.min(3, Math.floor(progress * 4));
}

export const useSceneStore = create<SceneState>((set) => ({
  section: "hero",
  progress: 0,
  velocity: 0,
  stage: 0,
  hoverService: null,
  tier: "medium",
  reducedMotion: false,
  locale: "en",
  setSection: (section, progress = 0) =>
    set({ section, progress, stage: stageFromProgress(progress) }),
  setProgress: (progress) =>
    set({ progress, stage: stageFromProgress(progress) }),
  setStage: (stage) => set({ stage }),
  setHoverService: (hoverService) => set({ hoverService }),
  setTier: (tier) => set({ tier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setLocale: (locale) => set({ locale }),
}));
