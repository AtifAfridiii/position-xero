import test from 'node:test';
import assert from 'node:assert/strict';
import { getChapter, LAYER_HOLD, LAYERS, layerOpacity, projectHold, projectIndex, snapV, toScroll, toV, written, type LayerId } from './sceneProgress';

// Scroll positions read off the live reference at 1440x900.
const at = (y: number) => toV(y, 900);

test('chapters change where the reference changes them', () => {
  const seen = [0, 2400, 2500, 10200, 10300, 12200, 14600, 16200, 24000].map((y) => getChapter(at(y)).id);
  assert.deepEqual(seen, ['demand', 'demand', 'proof', 'proof', 'position-zero', 'calculator', 'method', 'services', 'services']);
});

test('project index flips at the measured scroll positions', () => {
  for (const [i, y] of [3700, 4510, 5320, 6130, 6940, 7750].entries()) {
    assert.equal(projectIndex(at(y - 6), 7), i);
    assert.equal(projectIndex(at(y + 6), 7), i + 1);
  }
  for (let i = 0; i < 7; i++) assert.equal(projectIndex(projectHold(i), 7), i, 'each project rests on its own beat');
});

test('resting points match the reference on desktop and phone', () => {
  for (const [y, rest] of [[3400, 3340], [4300, 4135], [9400, 9460], [10500, 10270], [13900, 13060], [15500, 15400], [16000, 16120], [18500, 19270], [23000, 23959]])
    assert.equal(Math.round(toScroll(snapV(at(y)), 900)), rest);
  assert.equal(Math.round(toScroll(snapV(toV(12500, 844)), 844)), 12254);
  assert.equal(snapV(at(1500)), at(1500), 'no snapping through the hero');
  assert.equal(snapV(at(8000)), at(8000), 'the last project does not snap');
});

test('light sections are written with the scroll and complete at their hold', () => {
  for (const [id, from] of [['zero', 10.3], ['method', 16]] as const) {
    assert.equal(written(id, from), 0);
    assert.equal(written(id, LAYER_HOLD[id]), 1);
    let last = 0;
    for (let v = from; v < from + 1.2; v += 0.01) {
      assert.ok(written(id, v) >= last, `${id} goes backwards at ${v}`);
      last = written(id, v);
    }
  }
});

test('every layer is fully shown at its hold and never shares the screen with a later act', () => {
  for (const id of Object.keys(LAYERS) as LayerId[]) assert.equal(layerOpacity(id, LAYER_HOLD[id]), 1, id);
  assert.equal(layerOpacity('hero', 1.9), 0);
  assert.equal(layerOpacity('zero', 14.4), 0);
  assert.equal(layerOpacity('cognexa', 22.7), 0);
});
