/* Scroll position -> the four Stack clusters. On desktop they turn on a
   carousel in a sticky stage; on small screens each sits in its own module. */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

export class Stack {
  constructor(root, { sticky }) {
    this.sticky = sticky;
    this.body = root.querySelector(".stack-body");
    this.stage = root.querySelector(".stack-stage");
    this.modules = [...root.querySelectorAll(".stack-module")].map((el) => ({
      el,
      slot: el.querySelector(".stack-slot"),
      rule: el.querySelector(".stack-rule"),
    }));
    this.counts = this.modules.map(({ el }) => el.querySelectorAll("[data-skill]").length);
    this.hot = -1;
    this.view = {
      weight: 0,
      clusters: this.modules.map(() => [0, 0, 1, 1]),
      loop: [0, 0, 1],
      rule: [0, 0],
    };
    this.onOver = (e) => {
      const skill = e.target.closest?.("[data-skill]");
      this.hot = skill ? Number(skill.dataset.skill) : -1;
    };
    this.onLeave = () => (this.hot = -1);
    this.body.addEventListener("pointerover", this.onOver);
    this.body.addEventListener("pointerleave", this.onLeave);
  }

  read(H, origin) {
    const v = this.view;
    const body = this.body.getBoundingClientRect();
    v.weight = body.bottom < 0 ? 0 : clamp01(1.35 - body.top / (H * 0.95));
    if (v.weight <= 0) return v;

    // Which module is being read, as a continuous number with a pause on each.
    const centres = this.modules.map(({ el }) => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 - H / 2;
    });
    let active = 0;
    centres.forEach((c, i) => {
      if (i === 0 || c > H) return;
      const prev = centres[i - 1];
      active = Math.max(active, i - 1 + smooth(0.22, 0.78, clamp01(-prev / (c - prev))));
    });
    const from = Math.floor(active);
    const to = Math.min(from + 1, this.modules.length - 1);
    const t = active - from;

    if (this.sticky) {
      const s = this.stage.getBoundingClientRect();
      const size = Math.min(s.width, s.height * 0.8); // leaves room above and below
      const cx = s.left - origin.left + s.width * 0.5;
      const cy = s.top - origin.top + s.height * 0.52;
      v.clusters.forEach((out, i) => {
        const angle = (i - active) * (Math.PI / 2);
        const front = (Math.cos(angle) + 1) / 2;
        const near = front ** 2.2;
        out[0] = cx - (1 - front) * s.width * 0.34 + near * s.width * 0.05;
        out[1] = cy + Math.sin(angle) * s.height * 0.35;
        out[2] = size * lerp(0.06, 0.37, near);
        out[3] = smooth(0, 0.22, near) * lerp(0.55, 1, near); // the one behind is hidden
      });
    } else {
      this.modules.forEach(({ slot }, i) => {
        const r = slot.getBoundingClientRect();
        const out = v.clusters[i];
        out[0] = r.left - origin.left + r.width / 2;
        out[1] = r.top - origin.top + r.height / 2;
        out[2] = Math.min(r.width, r.height) * 0.46;
        out[3] = 1;
      });
    }

    // The thread loops once around the active cluster, then underlines its title.
    const [a, b] = [v.clusters[from], v.clusters[to]];
    for (let k = 0; k < 3; k++) v.loop[k] = lerp(a[k], b[k], t);
    const [ra, rb] = [from, to].map((i) => this.modules[i].rule.getBoundingClientRect());
    v.rule[0] = lerp(ra.left, rb.left, t) - origin.left;
    v.rule[1] = lerp(ra.top, rb.top, t) - origin.top;
    return v;
  }

  dispose() {
    this.body.removeEventListener("pointerover", this.onOver);
    this.body.removeEventListener("pointerleave", this.onLeave);
  }
}
