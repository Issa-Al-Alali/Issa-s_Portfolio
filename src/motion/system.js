import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

/* One timing system for the whole site. */
export const EASE = { out: "expo.out", inOut: "power3.inOut", soft: "power2.out" };
export const DUR = { quick: 0.35, base: 0.8, slow: 1.3 };

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isLite = () =>
  window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;

export { gsap, ScrollTrigger, SplitText };
