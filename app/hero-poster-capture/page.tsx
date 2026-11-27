"use client";

/**
 * Dev-only helper: settled First Strike pose for poster capture.
 * Not linked from the site.
 */
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { markHeroStrikeSeen } from "@/lib/heroSync";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

export default function HeroPosterCapturePage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    markHeroStrikeSeen();
    document.documentElement.style.background = "#161B21";
    document.body.style.background = "#161B21";
    document.body.style.margin = "0";
  }, []);

  return (
    <main
      style={{
        margin: 0,
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#161B21",
      }}
    >
      <div
        id="hero-poster-target"
        data-ready={ready ? "1" : "0"}
        style={{
          position: "relative",
          width: 540,
          height: 540,
          background: "#161B21",
        }}
      >
        <HeroCanvas
          dir={1}
          onH1={() => {}}
          onContent={() => {}}
          onReady={() => {
            setReady(true);
            (window as Window & { __heroPosterReady?: boolean }).__heroPosterReady = true;
          }}
          onFail={() => {
            (window as Window & { __heroPosterFail?: boolean }).__heroPosterFail = true;
          }}
        />
      </div>
    </main>
  );
}
