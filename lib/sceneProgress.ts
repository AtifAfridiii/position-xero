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

export const CHAPTERS: ChapterDefinition[] = [
  { id: 'demand', label: 'DEMAND', start: 0, end: 0.2, anchorId: 'act-demand' },
  { id: 'proof', label: 'PROOF', start: 0.2, end: 0.69, anchorId: 'act-proof' },
  {
    id: 'position-zero',
    label: 'POSITION ZERO',
    start: 0.69,
    end: 0.78,
    anchorId: 'act-position-zero',
  },
  {
    id: 'calculator',
    label: 'CALCULATOR',
    start: 0.78,
    end: 0.87,
    anchorId: 'act-calculator',
  },
  { id: 'method', label: 'METHOD', start: 0.87, end: 0.94, anchorId: 'act-method' },
  { id: 'services', label: 'SERVICES', start: 0.94, end: 1.0, anchorId: 'act-services' },
];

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

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { t: 0.0, pos: { x: 0.0, y: 3.6, z: 14.2 }, target: { x: -1.1, y: 1.25, z: -2.2 } },
  { t: 0.1, pos: { x: 2.3, y: 2.9, z: 8.6 }, target: { x: 0.2, y: 1.15, z: -4 } },
  { t: 0.2, pos: { x: -1.8, y: 2.2, z: -4.0 }, target: { x: 1.6, y: 1.9, z: -15 } },
  // 7 project frames along the Z corridor (z = -17.5 .. -58.3)
  { t: 0.27, pos: { x: -2.6, y: 2.1, z: -10.5 }, target: { x: 1.8, y: 2.1, z: -18 } },
  { t: 0.34, pos: { x: 2.5, y: 2.1, z: -17.5 }, target: { x: -1.8, y: 2.1, z: -25 } },
  { t: 0.41, pos: { x: -2.4, y: 2.15, z: -24.5 }, target: { x: 1.8, y: 2.1, z: -32 } },
  { t: 0.48, pos: { x: 2.4, y: 2.05, z: -31.5 }, target: { x: -1.8, y: 2.1, z: -39 } },
  { t: 0.55, pos: { x: -2.4, y: 2.1, z: -38.5 }, target: { x: 1.8, y: 2.1, z: -46 } },
  { t: 0.62, pos: { x: 2.2, y: 2.05, z: -45.5 }, target: { x: -1.6, y: 2.1, z: -53 } },
  { t: 0.69, pos: { x: -1.2, y: 2.4, z: -55.0 }, target: { x: 0, y: 2.1, z: -65 } },
  // Position Zero monolith
  { t: 0.74, pos: { x: 0.6, y: 3.4, z: -61.5 }, target: { x: 0, y: 2.4, z: -72 } },
  { t: 0.78, pos: { x: -2.6, y: 2.5, z: -75.0 }, target: { x: 1.4, y: 1.7, z: -87 } },
  // Calculator revenue bars (Project 07 at z=-58.3 is far behind camera)
  { t: 0.83, pos: { x: -3.2, y: 2.5, z: -79.5 }, target: { x: 1.6, y: 1.6, z: -90 } },
  { t: 0.87, pos: { x: 1.2, y: 2.2, z: -84.0 }, target: { x: 0, y: 1.5, z: -96 } },
  // Method 3-gate corridor
  { t: 0.91, pos: { x: -1.4, y: 2.4, z: -96.0 }, target: { x: 0.4, y: 1.5, z: -109 } },
  { t: 0.94, pos: { x: 1.6, y: 2.2, z: -112.0 }, target: { x: 0, y: 1.4, z: -124 } },
  // Services + Cognexa pedestals
  { t: 0.97, pos: { x: -2.2, y: 2.1, z: -125.5 }, target: { x: 0.8, y: 1.35, z: -135 } },
  { t: 1.0, pos: { x: 0.0, y: 2.2, z: -136.0 }, target: { x: 0, y: 1.5, z: -148 } },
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
  const xScale = isMobile ? 0.24 : isTablet ? 0.65 : 1.0;
  const zOffset = isMobile ? 3.4 : isTablet ? 1.5 : 0;
  const yOffset = isMobile ? 0.6 : 0;
  const fov = isMobile ? 58 : isTablet ? 50 : 44;

  return {
    pos: {
      x: (a.pos.x + (b.pos.x - a.pos.x) * ease) * xScale,
      y: a.pos.y + (b.pos.y - a.pos.y) * ease + yOffset,
      z: a.pos.z + (b.pos.z - a.pos.z) * ease + zOffset,
    },
    target: {
      x: (a.target.x + (b.target.x - a.target.x) * ease) * xScale,
      y: a.target.y + (b.target.y - a.target.y) * ease,
      z: a.target.z + (b.target.z - a.target.z) * ease,
    },
    fov,
  };
}
