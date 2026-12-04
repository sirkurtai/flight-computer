const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../src/gps.js');

test('ground speed converts m/s to knots and rejects invalid values', () => {
  assert.ok(Math.abs(G.groundSpeedKt(10) - 19.4384) < 0.001);
  assert.equal(G.groundSpeedKt(-1), null);
  assert.equal(G.groundSpeedKt(null), null);
  assert.equal(G.groundSpeedKt(NaN), null);
});

test('metres convert to feet and null stays null', () => {
  assert.ok(Math.abs(G.metresToFeet(100) - 328.084) < 0.001);
  assert.equal(G.metresToFeet(null), null);
});

test('track is the course in [0, 360) and null when missing', () => {
  assert.equal(G.trackDeg(361), 1);
  assert.equal(G.trackDeg(-1), null);
  assert.equal(G.trackDeg(null), null);
});

test('fromPosition keeps missing fields null instead of inventing values', () => {
  const v = G.fromPosition({
    timestamp: 1000,
    coords: { latitude: 32.8, longitude: 13.1, accuracy: 8, altitude: null, speed: null, heading: NaN }
  });
  assert.equal(v.latitude, 32.8);
  assert.equal(v.gpsAltitudeFt, null);
  assert.equal(v.groundSpeedKt, null);
  assert.equal(v.trackDeg, null);
});

test('fromPosition converts a full fix', () => {
  const v = G.fromPosition({
    timestamp: 2000,
    coords: { latitude: 1, longitude: 2, accuracy: 5, altitude: 50, altitudeAccuracy: 10, speed: 5, heading: 90 }
  });
  assert.ok(Math.abs(v.gpsAltitudeFt - 164.042) < 0.01);
  assert.equal(v.trackDeg, 90);
  assert.equal(v.gpsAltitudeAccuracyM, 10);
});
