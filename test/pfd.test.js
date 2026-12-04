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

test('gravity attitude: upright phone reads zero pitch and roll', () => {
  const a = P.attitudeFromGravity({ x: 0, y: 9.80665, z: 0 });
  assert.ok(Math.abs(a.pitch) < 1e-9);
  assert.ok(Math.abs(a.roll) < 1e-9);
});

test('gravity attitude: a known tilt is recovered exactly', () => {
  const g = 9.80665;
  const rollTilt = P.attitudeFromGravity({ x: g * Math.sin(20 * Math.PI / 180), y: g * Math.cos(20 * Math.PI / 180), z: 0 });
  assert.ok(Math.abs(rollTilt.roll - 20) < 1e-6);
  assert.ok(Math.abs(rollTilt.pitch) < 1e-6);
  const pitchTilt = P.attitudeFromGravity({ x: 0, y: g * Math.cos(15 * Math.PI / 180), z: g * Math.sin(15 * Math.PI / 180) });
  assert.ok(Math.abs(pitchTilt.pitch + 15) < 1e-6); // device z-tilt of +15° reads as nose down −15°
  assert.ok(Math.abs(pitchTilt.roll) < 1e-6);
});

test('gravity roll is not inflated by pitch', () => {
  const g = 9.80665;
  const t = 40 * Math.PI / 180;
  // Pure pitch 40°: roll must stay 0 (the old formula gave a non-zero value here).
  const pure = P.attitudeFromGravity({ x: 0, y: g * Math.cos(t), z: g * Math.sin(t) });
  assert.ok(Math.abs(pure.pitch + 40) < 1e-6);
  assert.ok(Math.abs(pure.roll) < 1e-6);
  // Pure roll 20° while the phone is nose-down 40°: roll still reads 20.
  const r = 20 * Math.PI / 180;
  const mixed = P.attitudeFromGravity({
    x: g * Math.sin(r),
    y: g * Math.cos(r) * Math.cos(t),
    z: g * Math.cos(r) * Math.sin(t)
  });
  assert.ok(Math.abs(mixed.roll - 20) < 1e-6);
});

test('gravity attitude returns null when the vector is incomplete', () => {
  assert.equal(P.attitudeFromGravity({ x: 0, y: 9.8 }), null);
  assert.equal(P.attitudeFromGravity(null), null);
});

test('horizon transform moves down for nose up and rotates opposite to roll', () => {
  const t = P.horizonTransform(10, 20, 600);
  assert.equal(t.shiftPx, 100);
  assert.equal(t.rotateDeg, -20);
  assert.equal(P.horizonTransform(null, 0, 600), null);
});
