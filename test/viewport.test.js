import test from 'node:test';
import assert from 'node:assert/strict';
import { panelHeight, railCredit } from '../src/editor/viewport.js';

test('reserve only the part of a rail still inside the HA content area', () => {
  const padding = (margin, gap) => Math.max(0, 85 - railCredit(85, margin, gap));
  assert.equal(padding(0, 0), 85);
  assert.equal(padding(56, 0), 29);
  assert.equal(padding(85, 0), 0);
  assert.equal(padding(0, 84), 0);
  assert.equal(padding(0, 400), 85);
});

test('normal panel height follows rotation in CSS while keyboards can reduce the visible area', () => {
  assert.equal(panelHeight(0, 390, 390, true), 'calc(100dvh - 0px)');
  assert.equal(panelHeight(-8, 667, 667, true), 'calc(100dvh - 0px)');
  assert.equal(panelHeight(56, 667, 666.75, true), 'calc(100dvh - 56px)');
  assert.equal(panelHeight(56, 667, 410, true), '354px');
  assert.equal(panelHeight(56, 667, undefined, false), '611px');
});
