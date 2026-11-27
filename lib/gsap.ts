"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Observer } from "gsap/Observer";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    Flip,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    ScrambleTextPlugin,
    Draggable,
    InertiaPlugin,
    Observer,
    CustomEase,
  );
  // Round 3 strike ease: fast hit, soft settle
  CustomEase.create("strike", "0.16,1,0.3,1");
  registered = true;
  return gsap;
}

export {
  gsap,
  ScrollTrigger,
  SplitText,
  Flip,
  DrawSVGPlugin,
  MorphSVGPlugin,
  MotionPathPlugin,
  ScrambleTextPlugin,
  Draggable,
  InertiaPlugin,
  Observer,
};
