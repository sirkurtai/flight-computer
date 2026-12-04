const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../src/hsi.js');

test('normalizeHeading wraps into [0, 360)', () => {
  assert.equal(H.normalizeHeading(370), 10);
  assert.equal(H.normalizeHeading(-10), 350);
  assert.equal(H.normalizeHeading(360), 0);
  assert.equal(H.normalizeHeading(NaN), null);
  assert.equal(H.normalizeHeading(null), null);
});

test('headingFromOrientation prefers iOS webkitCompassHeading', () => {
  const r = H.headingFromOrientation({ webkitCompassHeading: 87.5, alpha: 10, absolute: true });
  assert.equal(r.source, 'webkitCompassHeading');
  assert.equal(r.value, 87.5);
});

test('headingFromOrientation uses absolute alpha as clockwise heading', () => {
  const r = H.headingFromOrientation({ alpha: 270, absolute: true });
  assert.equal(r.source, 'alpha');
  assert.equal(r.value, 90);
});

test('headingFromOrientation returns null without a real heading', () => {
  assert.equal(H.headingFromOrientation({ alpha: 90, absolute: false }), null);
  assert.equal(H.headingFromOrientation({ webkitCompassHeading: -1 }), null);
  assert.equal(H.headingFromOrientation({}), null);
  assert.equal(H.headingFromOrientation(null), null);
});

test('dialRotation puts the current heading at the top', () => {
  assert.equal(H.dialRotation(90), 270);
  assert.equal(H.dialRotation(0), 0);
  assert.equal(H.dialRotation(null), null);
});
