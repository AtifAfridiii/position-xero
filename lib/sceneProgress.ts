export type ChapterId =
  | 'demand'
  | 'proof'
  | 'position-zero'
  | 'calculator'
  | 'method'
  | 'services';

export interface ChapterDefinition {
  id: ChapterId;
  label: string;
  start: number;
  end: number;
  anchorId: string;
}

// Chapter boundaries measured from the reference runway offsets
// (kv 0 · works-intro 1000 · mission-in 10270 · calc 13060 · vision 15400 · service-in 18370 of 25030px).
export const CHAPTERS: ChapterDefinition[] = [
  { id: 'demand', label: 'DEMAND', start: 0, end: 0.04, anchorId: 'act-demand' },
  { id: 'proof', label: 'PROOF', start: 0.04, end: 0.41, anchorId: 'act-proof' },
  { id: 'position-zero', label: 'POSITION ZERO', start: 0.41, end: 0.52, anchorId: 'act-position-zero' },
  { id: 'calculator', label: 'CALCULATOR', start: 0.52, end: 0.615, anchorId: 'act-calculator' },
  { id: 'method', label: 'METHOD', start: 0.615, end: 0.734, anchorId: 'act-method' },
  { id: 'services', label: 'SERVICES', start: 0.734, end: 1.0, anchorId: 'act-services' },
];

/** Light (white grid) phase spans Position Zero → Method, as in the reference. */
export const LIGHT_START = 0.41;
export const LIGHT_END = 0.734;
/** Project showcase span: the X mark turns once per project inside it. */
export const WORKS_START = 0.133;
export const WORKS_END = 0.36;

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface CameraKeyframe {
  t: number;
  pos: Vec3Tuple;
  target: Vec3Tuple;
}

// Camera sits inside the grid cylinder looking at the X mark at the origin.
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { t: 0.0, pos: { x: 0, y: 0, z: 11 }, target: { x: 0, y: 0, z: 0 } }, // XERO title
  { t: 0.035, pos: { x: -1.2, y: 0.2, z: 10 }, target: { x: -2.4, y: 0, z: 0 } }, // hero copy left, X right
  { t: 0.09, pos: { x: 1.5, y: 0.6, z: 12.5 }, target: { x: -1.4, y: 0, z: 0 } }, // WORKS words drift
  { t: 0.133, pos: { x: 0, y: 0, z: 10.5 }, target: { x: 0, y: 0, z: 0 } }, // showcase framing
  { t: 0.36, pos: { x: 0, y: 0, z: 10.5 }, target: { x: 0, y: 0, z: 0 } },
  { t: 0.41, pos: { x: 0, y: 1.2, z: 15 }, target: { x: 0, y: 0, z: 0 } }, // pull back into light grid
  { t: 0.734, pos: { x: 0, y: 1.2, z: 15 }, target: { x: 0, y: 0, z: 0 } },
  { t: 0.78, pos: { x: 2, y: 0, z: 9 }, target: { x: 0.5, y: 0, z: -2 } }, // services: close to the mark
  { t: 1.0, pos: { x: -2, y: 0.4, z: 8 }, target: { x: 0.5, y: 0, z: -2 } },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function getActiveChapter(progress: number): ChapterDefinition {
  const p = clamp01(progress);
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= CHAPTERS[i].start) {
      return CHAPTERS[i];
    }
  }
  return CHAPTERS[0];
}

export function sampleCameraState(
  rawProgress: number,
  viewportWidth: number,
): { pos: Vec3Tuple; target: Vec3Tuple; fov: number } {
  const p = clamp01(rawProgress);
  let a = CAMERA_KEYFRAMES[0];
  let b = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (p >= CAMERA_KEYFRAMES[i].t && p <= CAMERA_KEYFRAMES[i + 1].t) {
      a = CAMERA_KEYFRAMES[i];
      b = CAMERA_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, b.t - a.t);
  const localT = clamp01((p - a.t) / span);
  // Smooth cubic ease in/out per segment
  const ease = localT * localT * (3 - 2 * localT);

  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  // Phones: centre the mark and pull back so it fits a portrait frame.
  const xScale = isMobile ? 0.2 : isTablet ? 0.6 : 1.0;
  const zOffset = isMobile ? 2.5 : isTablet ? 1.5 : 0;
  const yOffset = 0;
  // Phones: aim slightly above the mark so it sits below the stacked caption.
  const targetY = isMobile ? 0.6 : 0;
  const fov = isMobile ? 55 : isTablet ? 50 : 44;

  return {
    pos: {
      x: (a.pos.x + (b.pos.x - a.pos.x) * ease) * xScale,
      y: a.pos.y + (b.pos.y - a.pos.y) * ease + yOffset,
      z: a.pos.z + (b.pos.z - a.pos.z) * ease + zOffset,
    },
    target: {
      x: (a.target.x + (b.target.x - a.target.x) * ease) * xScale,
      y: a.target.y + (b.target.y - a.target.y) * ease + targetY,
      z: a.target.z + (b.target.z - a.target.z) * ease,
    },
    fov,
  };
}
