/**
 * One scroll clock for the whole runway: v = (scrollY - 100px) / viewport height.
 * Measured on the live reference at 1440x900 and confirmed at 390x844: every copy change, chapter
 * change, 3D beat and resting point sits on this scale, whatever the screen size.
 */
export type ChapterId = 'demand' | 'proof' | 'position-zero' | 'calculator' | 'method' | 'services';

/** Constant gap after the key visual, in px. */
export const LEAD_PX = 100;
/** Runway length in viewport heights (plus LEAD_PX); the sticky stage releases one screen earlier. */
export const RUNWAY_VH = 27.7;
export const V_END = RUNWAY_VH - 1;

export const toV = (scrolled: number, vh: number) => (scrolled - LEAD_PX) / vh;
export const toScroll = (v: number, vh: number) => v * vh + LEAD_PX;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/** `at` is the resting position a link to the chapter scrolls to. */
export const CHAPTERS: { id: ChapterId; label: string; start: number; anchorId: string; at: number }[] = [
  { id: 'demand', label: 'DEMAND', start: -1, anchorId: 'act-demand', at: 0.55 },
  { id: 'proof', label: 'PROOF', start: 2.6, anchorId: 'act-proof', at: 3.6 },
  { id: 'position-zero', label: 'POSITION ZERO', start: 11.302, anchorId: 'act-position-zero', at: 11.3 },
  { id: 'calculator', label: 'CALCULATOR', start: 13.4, anchorId: 'act-calculator', at: 14.4 },
  { id: 'method', label: 'METHOD', start: 16, anchorId: 'act-method', at: 17 },
  { id: 'services', label: 'SERVICES', start: 17.85, anchorId: 'act-services', at: 21.3 },
];

export function getChapter(v: number) {
  let i = CHAPTERS.length - 1;
  while (i > 0 && v < CHAPTERS[i].start) i--;
  const end = CHAPTERS[i + 1]?.start ?? V_END;
  return { id: CHAPTERS[i].id, index: i, progress: clamp01((v - CHAPTERS[i].start) / (end - CHAPTERS[i].start)) };
}

/** Light act (Position Zero to Method): a white wipe follows the scroll from `on` to `full`; chrome flips at `on`. */
export const LIGHT = { on: 10.3, full: 11.3, off: 19.24 };

/** Services beats: the second panel, header and rail leaving, the Cognexa page flying in, that page gone dark. */
export const SERVICES = { second: 21.93, bare: 23.3, page: 23.5, dark: 25.38 };

/** Copy layers: [fade in from, full by, fade out from, gone by]. Equal pairs are switches, timed in CSS. */
export const LAYERS = {
  kv: [-1, -1, 0, 0.09],
  cues: [-1, -1, 0, 0],
  hero: [0, 0.208, 0.884, 1.144],
  statement: [1.352, 1.56, 2.236, 2.6],
  works: [2.6, 2.6, LIGHT.on, LIGHT.on],
  zero: [LIGHT.on, LIGHT.on, 13.4, 13.9],
  calculator: [13.42, 14.05, 16, 16.5],
  method: [16, 16, 17.8, 18.3],
  'service-1': [19.62, 19.62, SERVICES.second, SERVICES.second],
  'service-2': [SERVICES.second, SERVICES.second, SERVICES.page, SERVICES.page],
  // One progress value: globals.css turns it into copy, frame and ground.
  cognexa: [25.05, 26, 26.55, 26.72],
} as const satisfies Record<string, readonly [number, number, number, number]>;
export type LayerId = keyof typeof LAYERS;

const ramp = (a: number, b: number, v: number) => (b > a ? clamp01((v - a) / (b - a)) : v >= a ? 1 : 0);
export function layerOpacity(id: LayerId, v: number): number {
  const [a, b, c, d] = LAYERS[id];
  return ramp(a, b, v) * (1 - ramp(c, d, v));
}

/** The two titled light sections write themselves in with the scroll: [from, skip, done]. At `skip` the pen jumps ahead. */
const WRITING = { zero: [LIGHT.on, 10.85, LIGHT.full], method: [16, 16.5, 17] } as const;
export function written(id: keyof typeof WRITING, v: number): number {
  const [from, skip, done] = WRITING[id];
  return clamp01(v < skip ? 0.68 * (v - from) : 1 - 0.68 * (done - v));
}

/** Where a keyboard focus inside a layer should bring the page. */
export const LAYER_HOLD: Record<LayerId, number> = {
  kv: -1, cues: -1, hero: 0.55, statement: 1.9, works: 3.6, zero: 11.3,
  calculator: 14.4, method: 17, 'service-1': 21.3, 'service-2': 22.7, cognexa: 26.51,
};

/** Project ring: seven screens between `in` and `out`, each in front for one `beat`. */
export const WORKS = { in: 3.1, beat: 0.9, out: 9.4 };
export function projectIndex(v: number, count: number): number {
  return Math.min(count - 1, Math.max(0, Math.floor((v - WORKS.in) / WORKS.beat + 1e-6)));
}
/** Where the page rests on project i. */
export const projectHold = (i: number) => 3.6 + 0.88333 * i;

/** Resting points: shortly after scrolling stops, the page eases to the hold of the beat it is in. */
const SNAPS: [from: number, to: number, hold: number][] = [
  [9.9, 10.85, 10.4],
  [10.85, 11.8, 11.3],
  [11.8, 13.35, 12.3],
  [13.35, 15.7, 14.4],
  [15.7, 17.4, 17],
  [17.4, 19.55, 17.8],
  [19.55, 22, 21.3],
  [22, 24.8, 22.7],
  [24.8, 26.7, 26.51],
];
export function snapV(v: number): number {
  if (v >= 3.5 && v < 8.46) return projectHold(Math.min(5, Math.round((v - 3.6) / 0.88333)));
  return SNAPS.find(([a, b]) => v >= a && v < b)?.[2] ?? v;
}
