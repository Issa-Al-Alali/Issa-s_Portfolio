/* Turns the portrait into particle attributes: one particle per halftone cell. */
const TIE_TOP = 0.36;

const loadImage = (src) => {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
};

export async function samplePortrait(src, { cell, ambient }) {
  const img = await loadImage(src);
  const { naturalWidth: w, naturalHeight: h } = img;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const px = ctx.getImageData(0, 0, w, h).data;

  const position = [];
  const kind = [];
  const shed = [];
  const rowHeight = cell * 0.866;

  for (let row = 0, y = cell / 2; y < h; row++, y += rowHeight) {
    for (let x = (row % 2) * cell * 0.5; x < w; x += cell) {
      const i = ((y | 0) * w + (x | 0)) * 4;
      if (px[i + 3] < 200) continue;
      const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
      const u = x / w;
      const v = y / h;
      const isTie =
        v > TIE_TOP && u > 0.3 && u < 0.62 && r > 62 && r > g * 1.8 && r > b * 1.4;
      position.push(u, v, (r * 0.3 + g * 0.59 + b * 0.11) / 255);
      kind.push(isTie ? 1 : 0);

      // The figure's left side and lower body crumble; the face never does.
      const ragged = Math.sin(v * 31) * 0.05 + Math.sin(v * 13 + 2) * 0.06;
      const side = Math.max(0, 0.36 + ragged - u) * 3.4 * Math.min(1, Math.max(0, (v - 0.3) * 6));
      const base = Math.max(0, v - 0.8) * 2.4;
      shed.push(Math.min(0.92, side + base));
    }
  }

  for (let i = 0; i < ambient; i++) {
    position.push(Math.random(), Math.random(), 0.5);
    kind.push(2);
    shed.push(0);
  }

  const count = kind.length;
  const seed = new Float32Array(count * 4).map(() => Math.random());
  return {
    count,
    imageWidth: w,
    position: new Float32Array(position),
    kind: new Float32Array(kind),
    shed: new Float32Array(shed),
    seed,
  };
}
