/*
 * Capability probe: turns raw environment facts into a readable report.
 * Pure logic, no DOM. Works in the browser (window.FCProbe) and Node (module.exports).
 * Rule: a value that was never received is never shown as a live reading.
 */
(function (root) {
  'use strict';

  var STATUS = {
    OK: 'kullanılabilir',
    NEEDS_PERMISSION: 'izin gerekli',
    DENIED: 'izin verilmedi',
    NO_DATA: 'veri yok',
    STALE: 'veri kesildi',
    UNSUPPORTED: 'desteklenmiyor',
    IDLE: 'henüz denenmedi'
  };

  var STALE_MS = 3000;

  /** Status for one sensor from facts gathered by the browser. */
  function sensorStatus(f) {
    if (!f.supported) return STATUS.UNSUPPORTED;
    if (f.permission === 'denied') return STATUS.DENIED;
    if (f.permission === 'prompt') return STATUS.NEEDS_PERMISSION;
    if (!f.started) return STATUS.IDLE;
    if (f.lastEventAt == null) return STATUS.NO_DATA;
    if (f.now - f.lastEventAt > STALE_MS) return STATUS.STALE;
    return STATUS.OK;
  }

  /** Builds the report that is shown on screen and exported as JSON. */
  function buildReport(input) {
    var sensors = input.sensors || {};
    var items = Object.keys(sensors).map(function (id) {
      var s = sensors[id];
      return {
        id: id,
        label: s.label,
        status: sensorStatus(Object.assign({ now: input.now }, s)),
        eventCount: s.eventCount || 0,
        lastEventAt: s.lastEventAt == null ? null : s.lastEventAt,
        note: s.note || ''
      };
    });
    return {
      format: 'fc-stage1-report',
      version: 1,
      generatedAt: input.now,
      userAgent: input.userAgent || '',
      secureContext: !!input.secureContext,
      items: items,
      summary: {
        usable: items.filter(function (i) { return i.status === STATUS.OK; }).map(function (i) { return i.id; }),
        notUsable: items.filter(function (i) { return i.status !== STATUS.OK; }).map(function (i) { return i.id; })
      }
    };
  }

  var api = { STATUS: STATUS, STALE_MS: STALE_MS, sensorStatus: sensorStatus, buildReport: buildReport };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCProbe = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
