/* Stack: four clusters, one per module. Each has its own core, circled by
   exactly one bead per skill. Writes [x, y, z, id]: id = cluster * 16 + bead.
   Bead 0 is the core; beads 1..n store their offset from the bead's centre,
   and the shader threads them onto the orbit. */
const rnd = Math.random;
const range = (a, b) => a + rnd() * (b - a);
const pick = (list) => list[(rnd() * list.length) | 0];
const TAU = Math.PI * 2;

const snap = (v, steps) => Math.round(v * steps) / steps;

/* Cores are drawn with lines rather than noise, so few dots still read. */
const database = () => {
  const a = rnd() * TAU;
  const disc = (rnd() * 3) | 0;
  const top = (disc - 1.5) * 0.35 + 0.04;
  const cap = rnd() < (disc === 0 ? 0.5 : 0.12);
  const r = 0.43 * (cap ? snap(Math.sqrt(rnd()), 5) : 1);
  return [Math.cos(a) * r, cap ? top : top + snap(rnd(), 4) * 0.25, Math.sin(a) * r];
};

const cube = () => {
  // an OLAP cube: a grid of cells on every face, with solid edges
  const s = 0.37;
  const line = rnd() < 0.34 ? pick([-s, s]) : snap(rnd(), 4) * 2 * s - s;
  const p = [range(-s, s), line, pick([-s, s])];
  const turn = (rnd() * 3) | 0;
  const q = [p[turn], p[(turn + 1) % 3], p[(turn + 2) % 3]];
  return rnd() < 0.5 ? q : [q[1], q[0], q[2]];
};

const cortex = () => {
  // a folded sphere, drawn as contour lines
  const u = snap(rnd(), 17) * 1.96 - 0.98;
  const a = rnd() * TAU;
  const s = Math.sqrt(1 - u * u);
  const fold = Math.sin(a * 5 + Math.sin(u * 7) * 2) * Math.sin(u * 9 + Math.cos(a * 3) * 1.6);
  const r = 0.45 + fold * 0.07;
  return [Math.cos(a) * s * r, u * r, Math.sin(a) * s * r];
};

const releaseRing = () => {
  // build, ship, repeat
  const a = snap(rnd(), 34) * TAU;
  const b = rnd() * TAU;
  const r = 0.36 + Math.cos(b) * 0.14;
  return [Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 0.14];
};

const CORES = [database, cube, cortex, releaseRing];

const CORE_SIZE = 1.38;

export function buildClusters(skillCounts, count) {
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const c = i % skillCounts.length;
    let id = c * 16;
    let p;
    if (rnd() < 0.7) p = CORES[c]().map((v) => v * CORE_SIZE);
    else {
      id += 1 + ((rnd() * skillCounts[c]) | 0);
      const u = range(-1, 1);
      const a = rnd() * TAU;
      const s = Math.sqrt(1 - u * u);
      const r = 0.058 * Math.cbrt(rnd());
      p = [Math.cos(a) * s * r, u * r, Math.sin(a) * s * r];
    }
    out.set(p, i * 4);
    out[i * 4 + 3] = id;
  }
  return out;
}
