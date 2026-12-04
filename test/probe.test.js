'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../src/probe.js');
const S = P.STATUS;

test('unsupported sensor is reported as unsupported, not as data', () => {
  assert.equal(P.sensorStatus({ supported: false }), S.UNSUPPORTED);
});

test('permission states map to clear statuses', () => {
  assert.equal(P.sensorStatus({ supported: true, permission: 'denied' }), S.DENIED);
  assert.equal(P.sensorStatus({ supported: true, permission: 'prompt' }), S.NEEDS_PERMISSION);
});

test('started sensor without any event reports no data', () => {
  assert.equal(P.sensorStatus({ supported: true, permission: 'granted', started: true, lastEventAt: null }), S.NO_DATA);
});

test('old event is shown as cut off, not as live', () => {
  const now = 100000;
  const status = P.sensorStatus({ supported: true, permission: 'granted', started: true, lastEventAt: now - P.STALE_MS - 1, now });
  assert.equal(status, S.STALE);
});

test('fresh event is usable', () => {
  const now = 100000;
  const status = P.sensorStatus({ supported: true, permission: 'granted', started: true, lastEventAt: now - 100, now });
  assert.equal(status, S.OK);
});

test('report separates usable and unusable sensors', () => {
  const report = P.buildReport({
    now: 1,
    sensors: {
      compass: { label: 'Pusula', supported: true, permission: 'granted', started: true, lastEventAt: 1, now: 1 },
      barometer: { label: 'Barometre', supported: false }
    }
  });
  assert.deepEqual(report.summary.usable, ['compass']);
  assert.deepEqual(report.summary.notUsable, ['barometer']);
  assert.equal(report.format, 'fc-stage1-report');
});
