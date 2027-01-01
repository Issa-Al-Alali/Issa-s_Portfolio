import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./Scene.css";
import portrait from "../assets/Images/issa-portrait.webp";
import { DUR, ScrollTrigger, gsap, isLite, prefersReducedMotion } from "../motion/system";
import { Journey } from "../motion/journey";
import { Pipeline } from "../motion/pipeline";
import { Stack } from "../motion/stack";
import { buildHeroStory, magnetize, playIntro } from "../motion/story";

/* Mounts the particle canvas and runs it outside React's render cycle. */
const Scene = ({ theme }) => {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();
    const cleanups = [];
    let cancelled = false;
    const fallbackState = { intro: 1, morph: 0, calm: 0 };

    const startScene = async () => {
      try {
        const { ParticleScene } = await import("../scene/ParticleScene");
        if (cancelled) return null;
        const scene = new ParticleScene(canvasRef.current, { lite: isLite() });
        cleanups.push(() => scene.dispose());
        const pipeline = reduced
          ? null
          : new Pipeline(document.querySelector("#featured"), { pinned: !isLite() });
        if (pipeline) cleanups.push(() => pipeline.reset());
        const stack = reduced
          ? null
          : new Stack(document.querySelector("#skills"), { sticky: !isLite() });
        if (stack) cleanups.push(() => stack.dispose());
        const journey = reduced ? null : new Journey({ pinned: !isLite() });
        if (journey) cleanups.push(() => journey.dispose());
        await scene.init({
          stack,
          journey,
          pipeline,
          src: portrait,
          photo: document.querySelector(".hero-photo"),
          figure: reduced ? null : document.querySelector(".about-figure"),
          threadAnchor: document.querySelector("[data-thread]"),
        });
        if (cancelled) return null;
        const p = scene.palette(document.body.dataset.theme);
        scene.uniforms.uInk.value.copy(p.ink);
        scene.uniforms.uAccent.value.copy(p.accent);
        scene.uniforms.uDark.value = p.dark;
        sceneRef.current = scene;
        root.classList.add("gl");
        const lost = (e) => {
          e.preventDefault();
          root.classList.remove("gl");
        };
        const restored = () => root.classList.add("gl");
        const canvas = canvasRef.current;
        canvas.addEventListener("webglcontextlost", lost);
        canvas.addEventListener("webglcontextrestored", restored);
        cleanups.push(() => {
          canvas.removeEventListener("webglcontextlost", lost);
          canvas.removeEventListener("webglcontextrestored", restored);
          root.classList.remove("gl");
        });
        return scene;
      } catch (error) {
        console.warn("Particle scene unavailable, using the photo instead.", error);
        return null;
      }
    };

    const run = async () => {
      const scene = await startScene();
      if (cancelled) return;
      await document.fonts.ready;
      if (cancelled) return;

      if (reduced) {
        root.classList.remove("pre");
        if (!scene) return;
        scene.state.intro = 1;
        const draw = () => {
          scene.resize();
          scene.render(0);
        };
        scene.redraw = () => scene.render(0);
        draw();
        window.addEventListener("resize", draw);
        cleanups.push(() => window.removeEventListener("resize", draw));
        return;
      }

      if (scene) root.classList.add("motion");
      cleanups.push(() => root.classList.remove("motion"));
      const lenis = new Lenis({ lerp: 0.11, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time, delta) => {
        lenis.raf(time * 1000);
        if (!document.hidden) scene?.render(delta / 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      });

      const state = scene?.state ?? fallbackState;
      const ctx = gsap.context(() => {
        playIntro(state);
        cleanups.push(buildHeroStory(state, Boolean(scene)));
      });
      cleanups.push(() => ctx.revert(), magnetize());
      // Repositories and "Show more" change the page height after load.
      let settle;
      const observer = new ResizeObserver(() => {
        clearTimeout(settle);
        settle = setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      observer.observe(document.querySelector("main"));
      cleanups.push(() => {
        clearTimeout(settle);
        observer.disconnect();
      });
      ScrollTrigger.refresh();

      if (scene) {
        scene.prepareForms();
        const onResize = () => scene.resize();
        window.addEventListener("resize", onResize);
        cleanups.push(() => window.removeEventListener("resize", onResize));
      }
    };
    run();

    return () => {
      cancelled = true;
      sceneRef.current = null;
      cleanups.reverse().forEach((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (themeRef.current === theme) return;
    themeRef.current = theme;
    const scene = sceneRef.current;
    if (!scene) return;
    const p = scene.palette(theme);
    const u = scene.uniforms;
    const duration = scene.redraw ? 0 : DUR.base;
    const tl = gsap.timeline({ onComplete: () => scene.redraw?.() });
    tl.to(u.uInk.value, { r: p.ink.r, g: p.ink.g, b: p.ink.b, duration }, 0)
      .to(u.uAccent.value, { r: p.accent.r, g: p.accent.g, b: p.accent.b, duration }, 0)
      .to(u.uDark, { value: p.dark, duration }, 0);
  }, [theme]);

  return <canvas ref={canvasRef} className="scene" aria-hidden="true" />;
};

export default Scene;
