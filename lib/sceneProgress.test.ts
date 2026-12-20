import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS, getActiveChapter, sampleCameraState } from './sceneProgress';

test('getActiveChapter resolves all six chapters accurately', () => {
  assert.equal(getActiveChapter(0).id, 'demand');
  assert.equal(getActiveChapter(0.1).id, 'demand');
  assert.equal(getActiveChapter(0.25).id, 'proof');
  assert.equal(getActiveChapter(0.72).id, 'position-zero');
  assert.equal(getActiveChapter(0.82).id, 'calculator');
  assert.equal(getActiveChapter(0.9).id, 'method');
  assert.equal(getActiveChapter(0.96).id, 'services');
  assert.equal(getActiveChapter(1.5).id, CHAPTERS[CHAPTERS.length - 1].id);
});

test('sampleCameraState progresses monotonically along negative Z without NaN', () => {
  const start = sampleCameraState(0, 1440);
  const mid = sampleCameraState(0.5, 1440);
  const end = sampleCameraState(1, 1440);

  assert.equal(Number.isFinite(start.pos.z), true);
  assert.equal(Number.isFinite(mid.pos.z), true);
  assert.equal(Number.isFinite(end.pos.z), true);
  assert.ok(start.pos.z > mid.pos.z && mid.pos.z > end.pos.z);
});

test('responsive camera adjusts FOV and X framing for mobile vs desktop', () => {
  const desktop = sampleCameraState(0.22, 1440);
  const tablet = sampleCameraState(0.22, 820);
  const mobile = sampleCameraState(0.22, 390);

  assert.ok(mobile.fov > tablet.fov && tablet.fov > desktop.fov);
  assert.ok(Math.abs(mobile.pos.x) < Math.abs(desktop.pos.x));
  assert.ok(mobile.pos.z > desktop.pos.z);
});
