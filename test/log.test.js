const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../src/log.js');

const T0 = Date.UTC(2026, 11, 4, 10, 0, 0);
const pt = (dt, extra) => Object.assign({ t: T0 + dt * 1000, lat: 41, lon: 29 }, extra || {});

test('points without position or time are rejected', () => {
  assert.equal(L.normalize({ t: T0, lat: null, lon: 29 }), null);
  assert.equal(L.normalize({ lat: 41, lon: 29 }), null);
  assert.equal(L.normalize({ t: T0, lat: 95, lon: 29 }), null);
});

test('append keeps time order and drops duplicates', () => {
  let pts = [];
  pts = L.append(pts, pt(0));
  pts = L.append(pts, pt(1));
  pts = L.append(pts, pt(1)); // aynı zaman
  pts = L.append(pts, pt(0.5)); // geriye gitmez
  assert.equal(pts.length, 2);
});

test('CSV has header and one row per point with empty missing fields', () => {
  const csv = L.toCSV([L.normalize(pt(0, { gsKt: 95.44, gpsAltFt: 300 }))]);
  const lines = csv.trim().split('\n');
  assert.equal(lines[0], L.CSV_HEADER.join(','));
  assert.equal(lines.length, 2);
  assert.match(lines[1], /^2026-12-04T10:00:00\.000Z,41\.000000,29\.000000,300,,95\.4,,,$/);
});

test('JSON round-trips point count and fields', () => {
  const obj = JSON.parse(L.toJSON([L.normalize(pt(0, { ias: 80 })), L.normalize(pt(10))]));
  assert.equal(obj.format, 'flight-computer-log');
  assert.equal(obj.points.length, 2);
  assert.equal(obj.points[0].ias, 80);
  assert.equal(obj.points[1].ias, null);
});

test('GPX has trkpt per point, metres elevation and escaped name', () => {
  const gpx = L.toGPX([L.normalize(pt(0, { gpsAltFt: 1000 }))], 'A & B <test>');
  assert.match(gpx, /<trkpt lat="41\.000000" lon="29\.000000"><ele>304\.8<\/ele>/);
  assert.match(gpx, /<name>A &amp; B &lt;test&gt;<\/name>/);
  assert.equal((gpx.match(/<trkpt /g) || []).length, 1);
});

test('summary: distance of 1 degree of latitude is about 60 NM, duration in minutes', () => {
  const pts = [L.normalize(pt(0)), L.normalize({ t: T0 + 600000, lat: 42, lon: 29, gsKt: 120 })];
  const s = L.summary(pts);
  assert.ok(Math.abs(s.distanceNm - 60.04) < 0.1, `dist=${s.distanceNm}`);
  assert.equal(s.durationMin, 10);
  assert.equal(s.maxGsKt, 120);
  assert.equal(s.count, 2);
});

test('empty summary is zero', () => {
  const s = L.summary([]);
  assert.equal(s.count, 0);
  assert.equal(s.maxGsKt, null);
});
