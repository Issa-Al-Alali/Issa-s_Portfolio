/* The fifteen shapes behind the Architecture pipelines: three projects, five
   nodes each. A form writes [x, y, z, accent] per particle, in a box of -1..1
   with y pointing down. Accent 1 prints the particle in the signal red. */
const rnd = Math.random;
const range = (a, b) => a + rnd() * (b - a);
const pick = (list) => list[(rnd() * list.length) | 0];
const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) / 1.15;
const TAU = Math.PI * 2;

const rotate = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

/* Picks an item with probability proportional to its weight. */
const weighted = (items) => {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  return () => {
    let r = rnd() * total;
    for (const item of items) if ((r -= item.weight) <= 0) return item;
    return items[items.length - 1];
  };
};

/* One axial brain slice: skull, folded cortex, midline and ventricles. */
const inTumor = (x, y) => Math.hypot((x - 0.3) / 1.1, y + 0.3) < 0.15;
const brainPoint = (tumor = false) => {
  for (;;) {
    const x = range(-0.8, 0.8);
    const y = range(-1, 1);
    const r = Math.hypot(x / 0.78, y / 0.98);
    if (r > 1) continue;
    if (r > 0.955) return [x, y, 0];
    if (r > 0.87) continue;
    if (tumor && inTumor(x, y)) return [x, y, 1];
    const mid = Math.abs(x + Math.sin(y * 9) * 0.012);
    if (mid < 0.02) continue;
    const ventricle = Math.hypot((mid - 0.1 - Math.abs(y) * 0.12) / 0.075, y / 0.3);
    if (ventricle < 1) continue;
    const a = Math.atan2(y, mid);
    const fold = Math.sin(a * 15 + Math.sin(r * 16) * 1.7 + Math.sin(mid * 21 + y * 8) * 1.3);
    const keep = r > 0.42 ? (fold > -0.15 ? 1 : 0.07) : 0.34 + 0.2 * fold;
    if (rnd() < keep) return [x, y, 0];
  }
};

const slab = (y, { rough, step, accent = 0 }) => {
  let x = range(-1, 1);
  let z = range(-0.72, 0.72);
  if (step) {
    x = Math.round(x / step) * step;
    z = Math.round(z / step) * step;
  }
  const thickness = gauss() * rough;
  const tilt = 0.42; // seen from above: the far edge sits higher
  return [x * 0.82, y + thickness - z * tilt, z * 0.8, accent];
};

/* ---- 1. Marketplace vendor agent ------------------------------------- */
const rawRecords = () => {
  const clumps = Array.from({ length: 16 }, () => [gauss() * 0.75, gauss() * 0.7, gauss() * 0.6, range(0.05, 0.24)]);
  return () => {
    if (rnd() < 0.45) return [gauss() * 0.95, gauss() * 0.85, gauss() * 0.8, rnd() < 0.02 ? 1 : 0];
    const [x, y, z, s] = pick(clumps);
    return [x + gauss() * s, y + gauss() * s, z + gauss() * s, 0];
  };
};

const sortedBins = () => {
  const bins = Array.from({ length: 13 }, (_, i) => {
    const h = 0.22 + 1.5 * Math.exp(-(((i - 5.4) / 3.3) ** 2));
    return { i, h, weight: h };
  });
  const next = weighted(bins);
  return () => {
    const { i, h } = next();
    const w = 0.052;
    const cx = (i - 6) * 0.152;
    const face = rnd();
    const x = cx + (face < 0.6 ? range(-w, w) : pick([-w, w]));
    const z = face < 0.6 ? pick([-w, w]) : range(-w, w);
    return [x, 0.85 - Math.ceil((rnd() * h) / 0.034) * 0.034, z * 1.6, 0];
  };
};

const agentCore = () => () => {
  const u = range(-1, 1);
  const a = rnd() * TAU;
  const s = Math.sqrt(1 - u * u);
  const dir = [s * Math.cos(a), u, s * Math.sin(a)];
  const k = rnd();
  if (k < 0.14) return [...dir.map((v) => v * 0.27 * Math.cbrt(rnd())), 1];
  if (k < 0.42) {
    // meridians: reasoning paths between the core and the shell
    const lane = Math.round((a / TAU) * 14) * (TAU / 14);
    return [0.58 * s * Math.cos(lane), 0.58 * u, 0.58 * s * Math.sin(lane), 0];
  }
  const ring = Math.round(u * 15) / 15;
  const rs = Math.sqrt(Math.max(0, 1 - ring * ring));
  return [0.92 * rs * Math.cos(a), 0.92 * ring, 0.92 * rs * Math.sin(a), 0];
};

const evaluatorLoop = () => () => {
  const t = rnd() * TAU;
  const d = 1 + Math.sin(t) ** 2;
  const x = (1.02 * Math.cos(t)) / d;
  const y = (1.5 * Math.sin(t) * Math.cos(t)) / d;
  const a = rnd() * TAU;
  const r = 0.105 * (rnd() < 0.75 ? 1 : Math.sqrt(rnd()));
  const over = Math.sin(t) * 0.26; // the strands pass over one another
  return [x + Math.cos(a) * r, y + Math.sin(a) * r, over + Math.sin(a * 2) * r, t > 0.35 && t < 1.15 ? 1 : 0];
};

const vendorReport = () => {
  const lengths = [1.86, 1.58, 1.4, 1.12, 0.94, 0.7, 0.46, 0.28];
  const next = weighted(lengths.map((length, i) => ({ length, i, weight: length })));
  return () => {
    const { length, i } = next();
    const x = -0.93 + Math.ceil((rnd() * length) / 0.022) * 0.022;
    return [x, -0.84 + i * 0.24 + Math.round(range(-3, 3)) * 0.022, gauss() * 0.03, i === 0 ? 1 : 0];
  };
};

/* ---- 2. News ETL: the medallion is built layer by layer ----------------- */
const newsPages = () => {
  const pages = Array.from({ length: 11 }, (_, i) => ({
    x: ((i * 0.618) % 1) * 1.6 - 0.8,
    y: (i / 10) * 1.5 - 0.75,
    z: range(-0.6, 0.6),
    a: range(-0.45, 0.45),
  }));
  return () => {
    const p = pick(pages);
    let u = range(-0.19, 0.19);
    let v;
    if (rnd() < 0.3) v = range(-0.25, -0.15); // headline
    else {
      const line = (rnd() * 8) | 0;
      v = -0.1 + line * 0.046;
      u = range(-0.19, line % 3 === 2 ? 0.06 : 0.19);
    }
    const [x, y] = rotate(u, v, p.a);
    return [p.x + x, p.y + y, p.z, 0];
  };
};

const BRONZE = { rough: 0.085 };
const SILVER = { rough: 0.018, step: 0.05 };
const GOLD = { rough: 0.004, step: 0.082, accent: 1 };
const bronze = () => () => slab(0.16, { rough: 0.17 });
const silver = () => () => (rnd() < 0.48 ? slab(0.42, BRONZE) : slab(-0.14, SILVER));
const gold = () => () => {
  const k = rnd();
  return k < 0.4 ? slab(0.55, BRONZE) : k < 0.74 ? slab(0.04, SILVER) : slab(-0.46, GOLD);
};

const searchIndex = () => () => {
  const [cx, cy, r] = [-0.16, -0.16, 0.66];
  const k = rnd();
  if (k < 0.3) {
    const a = rnd() * TAU;
    const rr = r + range(0, 0.085);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, gauss() * 0.05, 0];
  }
  if (k < 0.44) {
    const t = range(0.78, 1.5);
    const w = range(-0.07, 0.07);
    return [cx + (t + w) * 0.707, cy + (t - w) * 0.707, gauss() * 0.06, 0];
  }
  for (;;) {
    // documents under the lens, with the matching rows picked out
    const row = Math.round(range(-5, 5));
    const y = row * 0.105;
    const x = range(-r, r);
    if (Math.hypot(x, y) > r - 0.07) continue;
    const gap = Math.sin(x * 11 + row * 2.3) > 0.86;
    if (gap) continue;
    const hit = (row === -2 && x < 0.2) || (row === 2 && x > -0.25);
    return [cx + x, cy + y + Math.round(range(-1.4, 1.4)) * 0.016, 0, hit ? 1 : 0];
  }
};

/* ---- 3. Brain tumor detection --------------------------------------------- */
const mriStack = () => () => {
  const i = (rnd() * 5) | 0;
  const [x, y] = brainPoint();
  return [x * 0.62 + (i - 2) * 0.19, y * 0.62 + (2 - i) * 0.1, (i - 2) * -0.28, 0];
};

const augmentation = () => {
  const tiles = Array.from({ length: 9 }, (_, i) => ({
    cx: ((i % 3) - 1) * 0.66,
    cy: (((i / 3) | 0) - 1) * 0.66,
    a: [0, 0.6, -0.35, 1.57, 0, -0.9, 0.3, 3.14, -0.2][i],
    s: [1, 1, 1.5, 1, 1.9, 1, 1, 1, 1.45][i],
    flip: i % 2 ? -1 : 1,
  }));
  return () => {
    const t = pick(tiles);
    if (rnd() < 0.13) {
      const e = range(-0.29, 0.29);
      const side = pick([-0.29, 0.29]);
      const [x, y] = rnd() < 0.5 ? [e, side] : [side, e];
      return [t.cx + x, t.cy + y, 0, 0];
    }
    for (;;) {
      const [bx, by] = brainPoint();
      const [x, y] = rotate(bx * t.flip * 0.26 * t.s, by * 0.26 * t.s, t.a);
      if (Math.max(Math.abs(x), Math.abs(y)) < 0.27) return [t.cx + x, t.cy + y, 0, 0];
    }
  };
};

const training = () => {
  // top: a small CNN. bottom: ResNet50, deeper, with skip connections in red.
  const layer = (x, y, s) => ({ x, y, s, weight: s * s + 0.02 });
  const layers = [
    ...[0.3, 0.22, 0.14].map((s, i) => layer(-0.55 + i * 0.5, -0.52, s)),
    ...[0.38, 0.35, 0.31, 0.27, 0.23, 0.19, 0.15, 0.1].map((s, i) => layer(-0.86 + i * 0.245, 0.42, s)),
  ];
  const next = weighted(layers);
  return () => {
    if (rnd() < 0.1) {
      const i = (rnd() * 6) | 0;
      const t = rnd();
      return [-0.86 + (i + t * 2) * 0.245, 0.42 - 0.4 - Math.sin(t * Math.PI) * 0.17, 0, 1];
    }
    const { x, y, s } = next();
    const snap = (v) => Math.round(v / 0.036) * 0.036;
    const z = snap(range(-s, s));
    return [x + z * 0.62, y + snap(range(-s, s)) - z * 0.3, z * 0.25, 0];
  };
};

const evaluation = () => () => {
  const k = rnd();
  if (k < 0.16) return [-0.92, range(-0.9, 0.85), 0, 0];
  if (k < 0.32) return [range(-0.92, 0.95), 0.85, 0, 0];
  const curve = (t, fast) => 0.66 - 1.4 * Math.exp(-t * fast) + Math.sin(t * 40) * 0.035 * (1 - t);
  if (k < 0.44) {
    const t = (Math.ceil(rnd() * 4) / 4) * 0.94;
    const a = rnd() * TAU;
    const r = 0.052 * Math.sqrt(rnd());
    return [-0.88 + t * 1.8 + Math.cos(a) * r, curve(t, 4.6) + Math.sin(a) * r, 0, 1];
  }
  const t = rnd();
  const resnet = k < 0.76;
  return [-0.88 + t * 1.8, curve(t, resnet ? 4.6 : 2) - (resnet ? 0 : 0.14) + gauss() * 0.02, gauss() * 0.03, 0];
};

const detection = () => () => {
  if (rnd() < 0.05) {
    // bounding box corners around the finding
    const [cx, cy, s] = [0.3, -0.3, 0.25];
    const along = range(0.1, s);
    const [sx, sy] = [pick([-1, 1]), pick([-1, 1])];
    return rnd() < 0.5 ? [cx + sx * along, cy + sy * s, 0.02, 1] : [cx + sx * s, cy + sy * along, 0.02, 1];
  }
  const [x, y, hit] = brainPoint(true);
  return [x, y, 0, hit];
};

const FORMS = [
  rawRecords, sortedBins, agentCore, evaluatorLoop, vendorReport,
  newsPages, bronze, silver, gold, searchIndex,
  mriStack, augmentation, training, evaluation, detection,
];

export const FORM_COUNT = FORMS.length;

export function buildForm(index, count) {
  const next = FORMS[index]();
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) out.set(next(), i * 4);
  return out;
}
