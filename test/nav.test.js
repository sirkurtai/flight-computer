const test = require('node:test');
const assert = require('node:assert/strict');
const N = require('../src/nav.js');

test('one degree of longitude on the equator is 60 NM', () => {
  assert.ok(Math.abs(N.distanceNm({ lat: 0, lon: 0 }, { lat: 0, lon: 1 }) - 60.04) < 0.05);
});

test('one degree of latitude is about 60 NM', () => {
  assert.ok(Math.abs(N.distanceNm({ lat: 0, lon: 0 }, { lat: 1, lon: 0 }) - 60.04) < 0.05);
});

test('bearings: north is 0, east is 90', () => {
  assert.ok(Math.abs(N.bearingDeg({ lat: 0, lon: 0 }, { lat: 1, lon: 0 }) - 0) < 1e-6);
  assert.ok(Math.abs(N.bearingDeg({ lat: 0, lon: 0 }, { lat: 0, lon: 1 }) - 90) < 1e-6);
  assert.ok(Math.abs(N.bearingDeg({ lat: 0, lon: 0 }, { lat: -1, lon: 0 }) - 180) < 1e-6);
});

test('ETE = distance / ground speed; zero speed gives null', () => {
  assert.ok(Math.abs(N.eteHours(60, 120) - 0.5) < 1e-9);
  assert.equal(N.eteHours(60, 0), null);
  assert.equal(N.eteHours(60, null), null);
});

test('ETA adds ETE to the current time', () => {
  const now = Date.UTC(2026, 11, 4, 3, 0, 0);
  const eta = N.etaFrom(now, 0.5);
  assert.equal(eta.getTime() - now, 30 * 60 * 1000);
  assert.equal(N.etaFrom(now, null), null);
});

test('missing position gives null distance and bearing', () => {
  assert.equal(N.distanceNm(null, { lat: 1, lon: 1 }), null);
  assert.equal(N.bearingDeg({ lat: 0, lon: 0 }, { lat: null, lon: 1 }), null);
});
