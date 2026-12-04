const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/e6b.js');

const close = (a, b, eps = 0.05) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test('no wind: heading = course, GS = TAS', () => {
  const r = E.windTriangle(90, 100, 0, 0);
  close(r.heading, 90); close(r.gs, 100); close(r.wca, 0);
});

test('pure headwind reduces GS by wind speed', () => {
  // rüzgâr kuzeyden (0) esiyor, rota kuzey (0)
  const r = E.windTriangle(0, 100, 0, 20);
  close(r.gs, 80); close(r.headwind, 20); close(r.crosswind, 0);
});

test('pure tailwind increases GS', () => {
  // rüzgâr güneyden (180), rota kuzey (0)
  const r = E.windTriangle(0, 100, 180, 20);
  close(r.gs, 120); close(r.headwind, -20);
});

test('crosswind from the west corrects heading to the west (negative WCA)', () => {
  // rota 0, rüzgâr 270'ten (batıdan), 20 kt, TAS 100
  const r = E.windTriangle(0, 100, 270, 20);
  close(r.wca, -11.54, 0.05);
  close(r.heading, 348.46, 0.05);
  close(r.crosswind, -20);
  close(r.gs, 100 * Math.cos(r.wca * Math.PI / 180), 0.01);
});

test('wind stronger than TAS on a crosswind is unsolvable', () => {
  assert.equal(E.windTriangle(0, 50, 90, 60), null);
});

test('missing or invalid inputs give null', () => {
  assert.equal(E.windTriangle(null, 100, 0, 10), null);
  assert.equal(E.windTriangle(0, 0, 0, 10), null);
  assert.equal(E.windTriangle(0, 100, 0, -5), null);
});

test('heading normalises to 0..360', () => {
  close(E.norm360(-10), 350);
  close(E.norm360(370), 10);
  assert.equal(E.norm360(0), 0);
});

test('ISA at sea level is 15 C; density altitude equals pressure altitude in ISA', () => {
  close(E.isaTempC(0), 15, 1e-9);
  close(E.densityAltitudeFt(5000, E.isaTempC(5000)), 5000, 1e-6);
});

test('hot day raises density altitude by 120 ft per degree above ISA', () => {
  // 0 ft basınç irtifası, ISA 15 C, OAT 25 C -> +1200 ft
  close(E.densityAltitudeFt(0, 25), 1200, 1e-6);
});

test('density ratio is 1 at ISA sea level', () => {
  close(E.densityRatio(0, 15), 1, 1e-6);
});

test('TAS exceeds IAS at altitude (lower density)', () => {
  const tas = E.trueAirspeed(100, 10000, E.isaTempC(10000));
  assert.ok(tas > 100 && tas < 140, `tas=${tas}`);
});

test('unit conversions round-trip', () => {
  close(E.conv.kmhToKt(E.conv.ktToKmh(100)), 100, 1e-9);
  close(E.conv.mphToKt(E.conv.ktToMph(100)), 100, 1e-9);
  close(E.conv.mToFt(E.conv.ftToM(1000)), 1000, 1e-9);
  close(E.conv.kmToNm(E.conv.nmToKm(10)), 10, 1e-9);
  close(E.conv.smToNm(E.conv.nmToSm(10)), 10, 1e-9);
  close(E.conv.ktToKmh(1), 1.852, 1e-9);
});
