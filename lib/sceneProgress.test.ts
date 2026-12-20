import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS, getActiveChapter, sampleCameraState } from './sceneProgress';

test('getActiveChapter resolves all six chapters accurately', () => {
  assert.equal(getActiveChapter(0).id, 'demand');
  assert.equal(getActiveChapter(0.02).id, 'demand');
  assert.equal(getActiveChapter(0.25).id, 'proof');
  assert.equal(getActiveChapter(0.45).id, 'position-zero');
  assert.equal(getActiveChapter(0.55).id, 'calculator');
  assert.equal(getActiveChapter(0.65).id, 'method');
  assert.equal(getActiveChapter(0.9).id, 'services');
  assert.equal(getActiveChapter(1.5).id, CHAPTERS[CHAPTERS.length - 1].id);
});

test('camera pulls back for the light act and moves in for services', () => {
  const showcase = sampleCameraState(0.25, 1440);
  const light = sampleCameraState(0.5, 1440);
  const services = sampleCameraState(0.9, 1440);
  for (const s of [showcase, light, services]) assert.ok(Number.isFinite(s.pos.z));
  assert.ok(light.pos.z > showcase.pos.z && services.pos.z < showcase.pos.z);
});

test('responsive camera adjusts FOV and X framing for mobile vs desktop', () => {
  const desktop = sampleCameraState(0.035, 1440);
  const tablet = sampleCameraState(0.035, 820);
  const mobile = sampleCameraState(0.035, 390);

  assert.ok(mobile.fov > tablet.fov && tablet.fov > desktop.fov);
  assert.ok(Math.abs(mobile.pos.x) < Math.abs(desktop.pos.x));
  assert.ok(mobile.pos.z > desktop.pos.z);
});
