/* Scroll position -> pipeline state. Read from layout every frame, so it
   reverses exactly and never drifts from the page. */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

const NODES = 5;
const LAST = NODES - 1;

export class Pipeline {
  constructor(root, { pinned }) {
    this.pinned = pinned;
    this.projects = [...root.querySelectorAll(".arch-project")].map((el) => ({
      el,
      figure: el.querySelector(".arch-figure"),
      rail: el.querySelector(".arch-rail"),
      nodes: [...el.querySelectorAll(".arch-node")],
      lit: -1,
    }));
    this.view = {
      weight: 0, fade: 0, from: 0, to: 0, step: 0,
      cx: 0, cy: 0, scale: 1, rail: [0, 0, 0, 0], tip: 0,
    };
  }

  /* Scroll distance left until a project starts (a) and ends (b). */
  span(project, H) {
    if (this.pinned) {
      const r = project.el.getBoundingClientRect();
      return [r.top, r.bottom - H];
    }
    const top = project.figure.getBoundingClientRect().top;
    return [top - H * 0.6, top - H * 0.1];
  }

  light(project, node) {
    if (project.lit === node) return;
    project.lit = node;
    project.nodes.forEach((el, i) => {
      el.classList.toggle("lit", i <= node);
      el.classList.toggle("now", i === node);
    });
  }

  read(H, origin) {
    const v = this.view;
    const spans = this.projects.map((p) => this.span(p, H));
    const first = spans[0][0];
    const end = spans[spans.length - 1][1];
    const enter = clamp01(1 - first / (H * 0.85));
    const leave = clamp01(1 + end / (H * 0.6));
    v.fade = Math.min(smooth(0, 0.3, enter), smooth(0, 0.8, leave));
    v.weight = Math.min(enter, smooth(0, 1, leave));

    // Which project are we in, and how far along?
    let index = 0;
    spans.forEach(([start], i) => {
      if (start <= 0) index = i;
    });
    const [a, b] = spans[index];
    const q = clamp01(-a / (b - a));
    // The tip reaches the last node a little early, so the result can be read.
    const along = Math.min(LAST, q * LAST * 1.14);
    spans.forEach((_, i) => {
      const node = i < index ? LAST : i > index ? -1 : enter < 1 ? -1 : Math.floor(along + 0.03);
      this.light(this.projects[i], node);
    });
    if (v.fade <= 0) return v;

    let other = index;
    let travel = 0;
    if (b < 0 && index < spans.length - 1) {
      other = index + 1;
      travel = clamp01(-b / (spans[other][0] - b));
      v.from = index * NODES + LAST;
      v.to = other * NODES;
      v.step = smooth(0.1, 0.9, travel);
      v.tip = 1 - smooth(0, 0.42, travel);
    } else {
      const k = Math.min(LAST - 1, Math.floor(along));
      v.from = index * NODES + k;
      v.to = v.from + 1;
      v.step = smooth(0.42, 1, along - k);
      v.tip = along / LAST;
    }

    const A = this.projects[index];
    const B = this.projects[other];
    const fa = A.figure.getBoundingClientRect();
    const fb = other === index ? fa : B.figure.getBoundingClientRect();
    const ra = A.rail.getBoundingClientRect();
    const rb = other === index ? ra : B.rail.getBoundingClientRect();
    const mix = (key) => lerp(fa[key], fb[key], travel);
    v.cx = mix("left") + mix("width") / 2 - origin.left;
    v.cy = mix("top") + mix("height") / 2 - origin.top;
    v.scale = Math.min(mix("width"), mix("height")) / 2;
    // The thread reels in on the old rail, then restarts on the new one.
    const rail = travel < 0.45 ? ra : rb;
    const r = (key) => rail[key];
    const vertical = ra.height > ra.width;
    const x = r("left") - origin.left + (vertical ? r("width") / 2 : 0);
    const y = r("top") - origin.top + (vertical ? 0 : r("height") / 2);
    v.rail[0] = x;
    v.rail[1] = y;
    v.rail[2] = vertical ? x : x + r("width");
    v.rail[3] = vertical ? y + r("height") : y;
    return v;
  }

  reset() {
    this.projects.forEach((p) => p.nodes.forEach((n) => n.classList.remove("lit", "now")));
  }
}
