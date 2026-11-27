"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { TransitionProvider } from "./TransitionProvider";
import { SceneDirector } from "@/components/three/SceneDirector";
import { Loader } from "@/components/brand/Loader/Loader";

export function MotionProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <TransitionProvider>
        <Loader />
        <SceneDirector />
        {children}
      </TransitionProvider>
    </SmoothScroll>
  );
}
