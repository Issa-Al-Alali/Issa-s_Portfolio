import React, { useEffect, useRef } from "react";
import "./Cursor.css";
import { gsap, prefersReducedMotion } from "../motion/system";

/* A ring that trails the real pointer and opens over anything clickable. */
const Cursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    const el = ref.current;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const move = (e) => {
      if (!el.classList.contains("on")) gsap.set(el, { x: e.clientX, y: e.clientY });
      x(e.clientX);
      y(e.clientY);
      el.classList.add("on");
      el.classList.toggle("open", Boolean(e.target.closest?.("a, button")));
    };
    const leave = () => el.classList.remove("on");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
};

export default Cursor;
