const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../src/baro.js');

test('standard pressure gives zero pressure altitude', () => {
  assert.ok(Math.abs(B.pressureAltitudeFt(1013.25)) < 0.01);
});

test('900 hPa at standard setting is about 3,237 ft (ISA)', () => {
  assert.ok(Math.abs(B.pressureAltitudeFt(900) - 3237) < 5);
});

test('QNH equal to station pressure gives field elevation 0', () => {
  assert.ok(Math.abs(B.indicatedAltitudeFt(1005, 1005)) < 0.01);
});

test('lower station pressure than QNH gives a positive altitude', () => {
  assert.ok(B.indicatedAltitudeFt(1000, 1020) > 0);
});

test('inHg and hPa convert both ways', () => {
  assert.ok(Math.abs(B.inHgToHpa(29.92) - 1013.2) < 0.1);
  assert.ok(Math.abs(B.hpaToInHg(1013.25) - 29.92) < 0.01);
});

test('invalid or missing pressure returns null, never a guessed value', () => {
  assert.equal(B.indicatedAltitudeFt(null, 1013), null);
  assert.equal(B.indicatedAltitudeFt(50, 1013), null);
  assert.equal(B.indicatedAltitudeFt(1000, NaN), null);
  assert.equal(B.settingFor('QNH', undefined, 1000), null);
  assert.equal(B.settingFor('STD', null, null), B.STD_HPA);
});
