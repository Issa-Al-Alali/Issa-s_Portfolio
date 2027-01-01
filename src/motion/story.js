import { DUR, EASE, ScrollTrigger, SplitText, gsap } from "./system";

/* Opening: about 1.6s, and every link is usable from the first frame. */
export function playIntro(state) {
  const late = performance.now() > 2500; // text was already shown by the CSS failsafe
  document.documentElement.classList.remove("pre");
  const tl = gsap.timeline();
  if (window.scrollY > window.innerHeight * 0.5) {
    state.intro = 1;
    return tl;
  }
  tl.to(state, { intro: 1, duration: 1.6, ease: "power2.inOut" }, 0);
  if (late) return tl;

  const split = SplitText.create(".hero-name-line", {
    type: "chars",
    mask: "chars",
    aria: "none",
  });
  tl.from(
    split.chars,
    { yPercent: 105, duration: 1, stagger: 0.035, ease: EASE.out, onComplete: () => split.revert() },
    0.1
  ).from(
    "[data-intro]",
    { autoAlpha: 0, y: 18, duration: DUR.base, stagger: 0.07, ease: EASE.out },
    0.65
  );
  return tl;
}

/* Hero -> About. Everything is scrubbed, so it reverses exactly. */
export function buildHeroStory(state, hasScene) {
  const mm = gsap.matchMedia();

  // Without particles there is nothing to morph, so the hero just scrolls.
  if (hasScene) mm.add("(min-width: 900px) and (pointer: fine)", () => {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero-track",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      })
      .to(state, { morph: 1, duration: 1 }, 0)
      .fromTo(".hero-copy, .hero-caption", { opacity: 1, y: 0 }, { opacity: 0, y: -50, duration: 0.2, immediateRender: false }, 0.02)
      .set(".hero-copy, .hero-caption", { visibility: "hidden" }, 0.23)
      .to(".hero-name-line:first-child", { x: () => -window.innerWidth, duration: 0.55, ease: "power2.in" }, 0.14)
      .to(".hero-name-line:last-child", { x: () => window.innerWidth, duration: 0.55, ease: "power2.in" }, 0.2);
  });

  mm.add("(max-width: 899px), (pointer: coarse)", () => {
    gsap.to(state, {
      morph: 1,
      ease: "none",
      scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "bottom 25%", scrub: true },
    });
  });

  gsap.to(state, {
    calm: 1,
    ease: "none",
    scrollTrigger: { trigger: ".about", start: "top bottom", end: "top 25%", scrub: true },
  });
  // Interim: Experience is not built yet, so the scene bows out after Stack.
  gsap.to(state, {
    fade: 0,
    ease: "none",
    scrollTrigger: { trigger: ".stack-body", start: "bottom 70%", end: "bottom 15%", scrub: true },
  });

  gsap.utils.toArray("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 125,
          duration: DUR.slow,
          stagger: 0.09,
          ease: EASE.out,
          scrollTrigger: { trigger: el, start: "top 86%", toggleActions: "play none none reverse" },
        }),
    });
  });

  return () => mm.revert();
}

/* Buttons lean towards the cursor. */
export function magnetize(root = document) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const offs = [...root.querySelectorAll("[data-magnetic]")].map((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: EASE.out });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: EASE.out });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.28);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const leave = () => (x(0), y(0));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });
  return () => offs.forEach((off) => off());
}

export const refresh = () => ScrollTrigger.refresh();
