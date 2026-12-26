import * as THREE from 'three';

/** Canvas-drawn artwork for the scene: block letterforms and wall words. */

/** next/font hashes the family names; read them from the CSS variables it sets. */
const family = (variable: string, fallback: string) =>
  `${getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || fallback}, sans-serif`;
const display = () => family('--font-archivo', 'Archivo');

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, mipmaps = true) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  // The scene works in display space: textures are used exactly as drawn.
  tex.colorSpace = THREE.NoColorSpace;
  tex.generateMipmaps = mipmaps;
  tex.minFilter = mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  tex.anisotropy = 4;
  return tex;
}

type Poly = [number, number][];
const box = (x0: number, y0: number, x1: number, y1: number): Poly => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Square block letters on a unit cell, y down. Later polygons marked `cut` are punched out. */
const BLOCK: Record<string, { w: number; fill: Poly[]; cut?: Poly[] }> = {
  X: {
    w: 1.104,
    fill: [[[0, 0], [0.348, 0], [0.5, 0.15], [0.652, 0], [1, 0], [1, 0.34], [0.845, 0.5], [1, 0.66], [1, 1], [0.652, 1], [0.5, 0.85], [0.348, 1], [0, 1], [0, 0.66], [0.155, 0.5], [0, 0.34]]],
  },
  E: { w: 0.908, fill: [box(0, 0, 1, 1)], cut: [box(0.253, 0.225, 1, 0.384), box(0.253, 0.609, 1, 0.773), box(0.823, 0.3, 1, 0.7)] },
  R: { w: 0.965, fill: [box(0, 0, 1, 1)], cut: [box(0.246, 0.225, 0.759, 0.384), [[0.246, 0.609], [0.521, 0.609], [0.762, 1], [0.246, 1]], [[0.752, 0.609], [1, 0.609], [1, 1], [0.995, 1]]] },
  O: { w: 1.002, fill: [box(0, 0, 1, 1)], cut: [box(0.234, 0.225, 0.782, 0.775)] },
  W: { w: 1.3, fill: [[[0, 0], [0.14, 0], [0.21, 0.62], [0.33, 0.24], [0.47, 0.24], [0.55, 0.72], [0.83, 0], [1, 0], [0.66, 1], [0.46, 1], [0.39, 0.56], [0.24, 1], [0.09, 1]]] },
  K: { w: 1.02, fill: [box(0, 0, 0.24, 1), [[0.27, 0.5], [0.8, 0], [1, 0.02], [0.52, 0.5], [1, 0.98], [0.8, 1]]] },
  S: { w: 0.95, fill: [box(0, 0, 1, 1)], cut: [box(0.3, 0.243, 1, 0.38), box(0, 0.62, 0.7, 0.757)] },
  // The heavier cut of SERVICES on the wall; widths in degrees.
  s: { w: 18, fill: [box(0, 0, 1, 1)], cut: [box(0.2, 0.25, 1, 0.37), box(0, 0.635, 0.72, 0.762)] },
  e: { w: 22.4, fill: [box(0, 0, 1, 1)], cut: [box(0.28, 0.248, 1, 0.376), box(0.28, 0.61, 1, 0.755), box(0.84, 0.36, 1, 0.63)] },
  r: { w: 19.9, fill: [box(0, 0, 1, 1)], cut: [box(0.3, 0.213, 0.79, 0.358), [[0.3, 0.578], [0.515, 0.578], [0.7, 1], [0.3, 1]], [[0.82, 0.578], [1, 0.578], [1, 1]]] },
  v: { w: 20.9, fill: [[[0, 0], [0.28, 0], [0.55, 0.72], [0.74, 0], [1, 0], [0.65, 1], [0.46, 1]]] },
  i: { w: 5.3, fill: [box(0, 0, 1, 1)] },
  c: { w: 20, fill: [box(0, 0, 1, 1)], cut: [box(0.28, 0.25, 0.74, 0.755), box(0.7, 0.376, 1, 0.63)] },
};

function blockLetter(ctx: CanvasRenderingContext2D, ch: string, x: number, y: number, h: number, w = BLOCK[ch].w * h) {
  const trace = (polys: Poly[]) => {
    ctx.beginPath();
    for (const poly of polys) {
      poly.forEach(([px, py], i) => (i ? ctx.lineTo(x + px * w, y + py * h) : ctx.moveTo(x + px * w, y + py * h)));
      ctx.closePath();
    }
  };
  trace(BLOCK[ch].fill);
  ctx.fill();
  if (BLOCK[ch].cut) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    trace(BLOCK[ch].cut);
    ctx.fill();
    ctx.restore();
  }
}

function blockWord(ctx: CanvasRenderingContext2D, word: string, x: number, y: number, h: number, gap: number) {
  let at = x;
  for (const ch of word) {
    blockLetter(ctx, ch, at, y, h);
    at += BLOCK[ch].w * h + gap;
  }
  return at - gap - x;
}

/** The XERO title with its glow. `width` is the share of the plane taken by the letters. */
export const TITLE_ART = { w: 2048, h: 525, letters: 1890 };
export function titleTexture() {
  const { w, h, letters } = TITLE_ART;
  // Letters are laid out once at unit height to find the size that fills `letters`.
  const units = ['X', 'E', 'R', 'O'].reduce((s, c) => s + BLOCK[c].w, 0) + 3 * 0.185;
  const size = letters / units;
  return canvasTexture(w, h, (ctx) => {
    const art = document.createElement('canvas');
    art.width = w;
    art.height = h;
    const a = art.getContext('2d');
    if (!a) return;
    a.fillStyle = '#fff';
    blockWord(a, 'XERO', (w - letters) / 2, (h - size) / 2, size, size * 0.185);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.shadowColor = 'rgba(255,255,255,0.3)';
    ctx.shadowBlur = 40;
    ctx.drawImage(art, 0, 0);
    ctx.shadowBlur = 0;
    ctx.drawImage(art, 0, 0);
  });
}

/** X, E, R, O side by side, one square cell each (wall tiles). */
export function lettersTexture() {
  return canvasTexture(1024, 256, (ctx) => {
    ctx.fillStyle = '#fff';
    [...'XERO'].forEach((ch, i) => blockLetter(ctx, ch, i * 256 + 8, 8, 240, 240));
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 1024, 256);
  });
}

/** One turn of the services wall: the word stretched letter by letter, with a dashed rule above it. Repeats both ways. */
export function servicesTexture() {
  const W = 4096, R = 256, deg = W / 165.3;
  const tex = canvasTexture(W, R, (ctx) => {
    ctx.fillStyle = '#fff';
    let x = 0;
    for (const ch of 'services') {
      blockLetter(ctx, ch, x, 0.2405 * R, 0.7595 * R, BLOCK[ch].w * deg);
      x += (BLOCK[ch].w + 2.3) * deg;
    }
    for (let i = 0; i < 30; i++) ctx.fillRect((i * W) / 30, 30, (0.65 * W) / 30, 1);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, R);
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Soft lights on the services wall, one set per panel: angle and height of the middle, half width and half height,
 * slope per degree, softness (0 hard, 1 round), then the colour at four times its level on screen.
 */
type Lamp = [number, number, number, number, number, number, number, number, number];
const LAMPS: Lamp[][] = [
  [
    [5, 0.77, 11.5, 0.16, -0.0045, 0.45, 206, 224, 248], [-10, 0.82, 6, 0.16, 0, 0.9, 70, 84, 92], [14.5, 1.02, 8, 0.06, -0.007, 0.5, 150, 150, 158],
    [19, 0.625, 2.7, 0.09, 0, 0.8, 0, 15, 150], [35.75, 0.885, 2.5, 0.09, 0, 0.9, 46, 48, 60], [-6.75, 0.43, 7.5, 0.1, 0, 0.6, 60, 68, 84],
    [18.6, 0.36, 3, 0.1, 0, 0.8, 52, 56, 70], [28, 0.315, 2.5, 0.08, 0, 0.9, 26, 28, 36], [35.75, 0.3, 2.5, 0.08, 0, 0.9, 26, 28, 36],
    [1, 0.095, 16.5, 0.1, 0, 0.25, 0, 32, 208], [4, -0.545, 5, 0.1, 0, 0.9, 18, 21, 30], [53.6, -0.43, 3, 0.08, 0, 0.9, 8, 26, 36],
    [71, 0.555, 4, 0.08, 0, 0.9, 14, 28, 34], [76, 0.4, 4, 0.15, 0, 0.9, 17, 14, 11], [72, -0.02, 2.5, 0.15, 0, 0.9, 5, 8, 17], [-26, 0.15, 9, 0.75, 0, 0.4, 3, 6, 12],
  ],
  [[44.7, 0.9, 4.5, 0.055, -0.013, 0.8, 18, 78, 96], [52, 0.86, 4, 0.04, -0.006, 0.8, 6, 26, 34], [77, -0.23, 10, 0.07, 0, 0.5, 0, 22, 32], [69.5, -0.25, 3.5, 0.08, 0, 0.8, 0, 16, 30]],
  [
    [-66, 0.42, 9, 0.08, 0.002, 0.7, 152, 152, 164], [-53, 0.645, 5.5, 0.1, 0, 0.8, 216, 216, 224], [-36, 0.88, 6, 0.1, 0, 0.7, 200, 192, 204],
    [-43, 0.87, 3, 0.08, 0, 0.8, 32, 12, 56], [-19, 0.92, 5.5, 0.17, 0, 0.5, 192, 192, 204], [2.5, 0.8, 4, 0.1, 0, 0.8, 112, 112, 120],
    [9, 0.58, 4.5, 0.09, 0, 0.8, 140, 156, 140], [17.5, 0.7, 6.5, 0.08, -0.006, 0.6, 172, 172, 180], [8, 0.42, 9, 0.09, 0, 0.7, 48, 48, 48],
    [27, 0.37, 5.5, 0.09, 0, 0.6, 14, 28, 132], [14.5, 0.08, 4.5, 0.12, 0, 0.6, 60, 44, 168], [9, -0.42, 4.5, 0.11, 0, 0.8, 44, 50, 50],
    [29.5, -0.33, 2.5, 0.1, 0, 0.8, 16, 16, 16], [38, 0.47, 3, 0.06, 0, 0.7, 20, 24, 132], [-61.75, 0.28, 5.5, 0.1, 0, 0.8, 12, 12, 72],
    [-27.4, 0.095, 6, 0.13, 0, 0.8, 16, 16, 72], [-45, 0.46, 8, 0.09, 0, 0.8, 48, 48, 52], [-61, -0.445, 7, 0.12, 0, 0.8, 60, 60, 72],
    [-32, -0.48, 9, 0.1, 0, 0.8, 24, 24, 36], [38, -0.57, 3, 0.08, 0, 0.8, 12, 16, 32], [-13, -1.02, 8, 0.12, 0, 0.4, 16, 36, 200], [-28, -1, 13, 0.07, -0.002, 0.5, 12, 24, 120],
  ],
];

/** One of those sets as a picture of the wall, `top` radii up and down. */
export function lampsTexture(set: number, top: number) {
  const W = 360, H = 180, px = new Uint8Array(W * H * 4);
  const fall = (u: number, soft: number) => { const x = Math.min(1, Math.max(0, (1 + soft - Math.abs(u)) / (2 * soft))); return x * x * (3 - 2 * x); };
  for (let i = 0; i < W * H; i++) {
    const ang = (((i % W) + 0.5) / W - 0.5) * 180, h = ((Math.floor(i / W) + 0.5) / H - 0.5) * 2 * top;
    for (const [x, y, w, tall, slope, soft, ...rgb] of LAMPS[set]) {
      const k = fall((ang - x) / w, soft) * fall((h - y - slope * (ang - x)) / tall, soft);
      if (k) rgb.forEach((c, j) => { px[i * 4 + j] = Math.min(255, px[i * 4 + j] + c * k); });
    }
  }
  const tex = new THREE.DataTexture(px, W, H);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Four rows, bottom to top: four cuts of WORKS. */
export function wordsTexture() {
  const W = 1024, R = 256;
  return canvasTexture(W, R * 4, (ctx) => {
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'miter';
    const fit = (text: string, row: number, weight: number, stroke: number, stretch = 1) => {
      ctx.save();
      ctx.font = `${weight} 300px ${display()}`;
      const m = ctx.measureText(text);
      const sx = ((W - 24) / m.width) * stretch, sy = (R - 28) / m.actualBoundingBoxAscent;
      ctx.translate((W - m.width * sx) / 2, (4 - row) * R - 14);
      ctx.scale(sx, sy);
      if (stroke) {
        ctx.lineWidth = stroke;
        ctx.strokeText(text, 0, 0);
      } else ctx.fillText(text, 0, 0);
      ctx.restore();
    };
    fit('WORKS', 0, 700, 0);
    fit('WORKS', 1, 700, 9);
    ctx.save();
    ctx.translate(12, R + 14);
    ctx.scale((W - 24) / (5.45 * (R - 28)), 1);
    blockWord(ctx, 'WORKS', 0, 0, R - 28, 24);
    ctx.restore();
    fit('WORKS', 3, 500, 7, 0.82);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, R * 4);
  });
}
