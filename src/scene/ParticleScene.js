import {
  BufferAttribute,
  BufferGeometry,
  Camera,
  Color,
  NoColorSpace,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  LinearSRGBColorSpace,
} from "three";
import { buildClusters } from "./clusters";
import { FORM_COUNT, buildForm } from "./forms";
import { LINE_STOPS } from "../motion/journey";
import { samplePortrait } from "./portrait";
import { MAX_QUIET, fragmentShader, vertexShader } from "./shaders";

const PALETTES = {
  dark: { ink: "#eceaec", accent: "#ff2b3a", dark: 1 },
  light: { ink: "#131214", accent: "#e3122a", dark: 0 },
};

const rawColor = (hex) => new Color().setStyle(hex, NoColorSpace);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* One persistent particle system. Scroll code writes to `state`; `render`
   reads the DOM for layout, so the scene always lines up with the page. */
export class ParticleScene {
  state = { intro: 0, morph: 0, calm: 0 };
  pointer = { x: -999, y: -999, tx: -999, ty: -999, strength: 0, inside: false };
  time = 0;

  constructor(canvas, { lite = false, maxDpr = 1.75 } = {}) {
    this.canvas = canvas;
    this.lite = lite;
    this.maxDpr = maxDpr;
    this.renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = LinearSRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new Scene();
    this.camera = new Camera();
    this.uniforms = {
      uRes: { value: new Vector2(1, 1) },
      uBox: { value: new Vector4() },
      uCell: { value: 4 },
      uDpr: { value: 1 },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uMorph: { value: 0 },
      uCalm: { value: 0 },
      uFade: { value: 1 },
      uDark: { value: 1 },
      uMouse: { value: new Vector3() },
      uTilt: { value: new Vector2() },
      uThread: { value: new Vector2(0, 60) },
      uFig: { value: 0 },
      uFigBox: { value: new Vector4(0, 0, 1, 1) },
      uStack: { value: 0 },
      uCluster: { value: Array.from({ length: 4 }, () => new Vector4(0, 0, 1, 1)) },
      uBeads: { value: [1, 1, 1, 1] },
      uLoop: { value: new Vector3(0, 0, 1) },
      uRule: { value: new Vector2() },
      uHot: { value: new Vector2(-1, 0) },
      uLine: { value: 0 },
      uStops: { value: Array.from({ length: LINE_STOPS }, () => new Vector2()) },
      uLineTip: { value: 0 },
      uLineWidth: { value: 20 },
      uScroll: { value: 0 },
      uGrid: { value: 0 },
      uHang: { value: 0 },
      uRope: { value: new Vector4(0, 0, 1, 0) },
      uSlide: { value: 0 },
      uPoint1: { value: 0 },
      uDot: { value: new Vector3(0, 0, 1) },
      uForm: { value: 0 },
      uStep: { value: 0 },
      uFormBox: { value: new Vector3(0, 0, 1) },
      uSpin: { value: new Vector2() },
      uRail: { value: new Vector4() },
      uTip: { value: 0 },
      uPoint: { value: new Vector3() },
      uQuiet: { value: Array.from({ length: MAX_QUIET }, () => new Vector4()) },
      uQuietAmt: { value: new Array(MAX_QUIET).fill(0) },
      uInk: { value: rawColor(PALETTES.dark.ink) },
      uAccent: { value: rawColor(PALETTES.dark.accent) },
    };
    this.onPointerMove = (e) => {
      if (e.pointerType !== "mouse") return;
      this.pointer.tx = e.clientX;
      this.pointer.ty = e.clientY;
    };
  }

  async init({ src, photo, threadAnchor, figure, pipeline, stack, journey }) {
    this.journey = journey;
    this.pipeline = pipeline;
    this.stack = stack;
    this.photo = photo;
    this.threadAnchor = threadAnchor;
    this.figure = figure;
    this.quietEls = [...document.querySelectorAll("[data-quiet]")];
    const data = await samplePortrait(src, {
      cell: this.lite ? 3.3 : 2.14,
      ambient: this.lite ? 2200 : 6500,
    });
    if (this.disposed) return;
    this.imageCell = (this.lite ? 3.3 : 2.14) / data.imageWidth;
    this.count = data.count;

    this.geometry = new BufferGeometry();
    this.geometry.setAttribute("position", new BufferAttribute(data.position, 3));
    this.geometry.setAttribute("aSeed", new BufferAttribute(data.seed, 4));
    this.geometry.setAttribute("aKind", new BufferAttribute(data.kind, 1));
    this.geometry.setAttribute("aShed", new BufferAttribute(data.shed, 1));
    const blank = new BufferAttribute(new Float32Array(data.count * 4), 4);
    this.geometry.setAttribute("aFrom", blank);
    this.geometry.setAttribute("aTo", blank);
    this.forms = new Array(FORM_COUNT);
    if (stack) {
      this.clusters = new BufferAttribute(buildClusters(stack.counts, data.count), 4);
      this.uniforms.uBeads.value = stack.counts;
    }
    this.material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const points = new Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.scene.add(points);
    this.resize();
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
  }

  form(index) {
    return (this.forms[index] ??= new BufferAttribute(buildForm(index, this.count), 4));
  }

  /* Builds the pipeline shapes one at a time while the page is idle. */
  prepareForms() {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 60));
    const next = (index) => {
      if (this.disposed || index === FORM_COUNT) return;
      this.form(index);
      idle(() => next(index + 1));
    };
    idle(() => next(0));
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.uniforms.uRes.value.set(w, h);
    this.uniforms.uDpr.value = dpr;
  }

  palette(theme) {
    const p = PALETTES[theme] ?? PALETTES.dark;
    return { ink: rawColor(p.ink), accent: rawColor(p.accent), dark: p.dark };
  }

  layoutPipeline(origin, H) {
    const u = this.uniforms;
    const v = this.pipeline?.read(H, origin);
    u.uForm.value = v?.weight ?? 0;
    if (!v || v.weight <= 0) return;
    this.geometry.setAttribute("aFrom", this.form(v.from));
    this.geometry.setAttribute("aTo", this.form(v.to));
    u.uStep.value = v.step;
    u.uTip.value = v.tip;
    u.uFormBox.value.set(v.cx, v.cy, v.scale);
    u.uRail.value.fromArray(v.rail);
    u.uSpin.value.set(
      Math.sin(this.time * 0.32) * 0.3 - u.uTilt.value.x * 0.22,
      Math.sin(this.time * 0.23) * 0.08 + u.uTilt.value.y * 0.12
    );
  }

  layoutStack(origin, H, dt) {
    const u = this.uniforms;
    const v = this.stack?.read(H, origin);
    u.uStack.value = v?.weight ?? 0;
    if (!v || v.weight <= 0) return;
    this.geometry.setAttribute("aFrom", this.clusters);
    v.clusters.forEach((c, i) => u.uCluster.value[i].fromArray(c));
    u.uLoop.value.fromArray(v.loop);
    u.uRule.value.fromArray(v.rule);
    const hot = u.uHot.value;
    const k = 1 - Math.exp(-dt * 9);
    if (this.stack.hot >= 0 && this.stack.hot !== hot.x) {
      hot.x = this.stack.hot;
      hot.y *= 0.3;
    }
    hot.y += ((this.stack.hot >= 0 ? 1 : 0) - hot.y) * k;
  }

  layoutFigure(origin, H) {
    const u = this.uniforms;
    u.uFig.value = 0;
    if (!this.figure || u.uStack.value >= 1 || u.uLine.value > 0) return;
    const r = this.figure.getBoundingClientRect();
    u.uFig.value = clamp01((H * 0.92 - (r.top - origin.top)) / (H * 0.5));
    u.uFigBox.value.set(
      r.left - origin.left + r.width / 2,
      r.top - origin.top + r.height / 2,
      r.width / 2,
      r.height / 2
    );
  }

  layoutJourney(origin, H) {
    const s = this.journey?.read(H, origin);
    if (!s) return;
    const u = this.uniforms;
    u.uLine.value = s.line;
    u.uGrid.value = s.grid;
    u.uHang.value = s.hang;
    u.uPoint1.value = s.point;
    u.uScroll.value = s.scroll;
    s.stops.forEach((p, i) => u.uStops.value[i].fromArray(p));
    u.uLineTip.value = s.tip;
    u.uLineWidth.value = s.width;
    u.uRope.value.fromArray(s.rope);
    u.uSlide.value = s.slide;
    u.uDot.value.fromArray(s.dot);
  }

  layout(dt, origin) {
    const u = this.uniforms;
    const { x: W, y: H } = u.uRes.value;
    const box = this.photo.getBoundingClientRect();
    u.uBox.value.set(box.left - origin.left, box.top - origin.top, box.width, box.height);
    u.uCell.value = this.imageCell * box.width;

    let slot = 0;
    for (const el of this.quietEls) {
      if (slot === MAX_QUIET) break;
      const r = el.getBoundingClientRect();
      if (r.bottom < origin.top || r.top > origin.top + H) continue;
      u.uQuiet.value[slot].set(
        r.left - origin.left,
        r.top - origin.top,
        r.right - origin.left,
        r.bottom - origin.top
      );
      // Copy that has faded out no longer needs a calm area.
      const shown = el.style.opacity === "" ? 1 : Number(el.style.opacity);
      u.uQuietAmt.value[slot++] = (Number(el.dataset.quiet) || 0.9) * shown;
    }
    while (slot < MAX_QUIET) u.uQuietAmt.value[slot++] = 0;

    // The thread waits mid-screen until its anchor scrolls up and collects it.
    const mid = H * 0.5;
    const anchor = this.threadAnchor
      ? this.threadAnchor.getBoundingClientRect().top - origin.top
      : mid;
    const near = clamp01(1 - (anchor - mid) / (H * 0.55));
    u.uThread.value.set(Math.min(mid, anchor), (1 - near * near * (3 - 2 * near)) * H * 0.13 + 1.5);

    // Cursor: eased follow, active only over the assembled portrait.
    const p = this.pointer;
    const k = 1 - Math.exp(-dt * 11);
    p.inside =
      this.state.morph < 0.04 &&
      this.state.intro > 0.95 &&
      p.tx > box.left + box.width * 0.08 &&
      p.tx < box.right - box.width * 0.08 &&
      p.ty > box.top - 20 &&
      p.ty < box.bottom;
    if (p.strength < 0.02) {
      p.x = p.tx;
      p.y = p.ty;
    }
    p.x += (p.tx - p.x) * k;
    p.y += (p.ty - p.y) * k;
    p.strength += ((p.inside ? 1 : 0) - p.strength) * (1 - Math.exp(-dt * 7));
    u.uMouse.value.set(p.x - origin.left, p.y - origin.top, p.strength);
    u.uPoint.value.set(p.x - origin.left, p.y - origin.top, p.tx > -900 ? 1 : 0);
    if (p.tx > -900) {
      const tilt = u.uTilt.value;
      tilt.x += ((p.tx / W - 0.5) * -2 - tilt.x) * k * 0.3;
      tilt.y += ((p.ty / H - 0.5) * -2 - tilt.y) * k * 0.3;
    }
    const style = this.photo.style;
    style.setProperty("--mx", `${(p.x - box.left).toFixed(1)}px`);
    style.setProperty("--my", `${(p.y - box.top).toFixed(1)}px`);
    style.setProperty("--reveal", p.strength < 0.01 ? "0" : p.strength.toFixed(3));
  }

  render(dt = 0) {
    if (!this.material) return;
    const { intro, morph, calm } = this.state;
    const u = this.uniforms;
    const origin = this.canvas.getBoundingClientRect();
    const H = u.uRes.value.y;
    this.layoutJourney(origin, H);
    // A finished scene is skipped once the next one has fully taken over.
    if (u.uLine.value < 1) this.layoutStack(origin, H, dt);
    else u.uStack.value = 0;
    this.layoutFigure(origin, H);
    if (u.uGrid.value < 1) this.layoutPipeline(origin, H);
    this.time += Math.min(dt, 0.05);
    this.layout(dt, origin);
    u.uTime.value = this.time;
    u.uIntro.value = intro;
    u.uMorph.value = morph;
    u.uCalm.value = calm;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    window.removeEventListener("pointermove", this.onPointerMove);
    this.geometry?.dispose();
    this.material?.dispose();
    this.renderer.dispose();
  }
}
