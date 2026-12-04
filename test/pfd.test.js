const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../src/pfd.js');

test('pitch subtracts the calibration offset and clamps to ±90', () => {
  assert.equal(P.pitchDeg(10, 4), 6);
  assert.equal(P.pitchDeg(120, 0), 90);
  assert.equal(P.pitchDeg(-120, 0), -90);
  assert.equal(P.pitchDeg(null, 0), null);
});

test('roll subtracts the calibration offset and clamps to ±90', () => {
  assert.equal(P.rollDeg(-5, -5), 0);
  assert.equal(P.rollDeg(100, 0), 90);
  assert.equal(P.rollDeg(undefined, 0), null);
});

test('G force is 1.0 at rest and grows with acceleration', () => {
  assert.ok(Math.abs(P.gForce({ x: 0, y: 0, z: 9.80665 }) - 1) < 1e-9);
  assert.ok(Math.abs(P.gForce({ x: 0, y: 0, z: 19.6133 }) - 2) < 1e-4);
  assert.equal(P.gForce({ x: 1, y: null, z: 2 }), null);
  assert.equal(P.gForce(null), null);
});

test('horizon transform moves down for nose up and rotates opposite to roll', () => {
  const t = P.horizonTransform(10, 20, 600);
  assert.equal(t.shiftPx, 100);
  assert.equal(t.rotateDeg, -20);
  assert.equal(P.horizonTransform(null, 0, 600), null);
});
