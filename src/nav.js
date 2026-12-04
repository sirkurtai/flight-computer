/*
 * Navigation math. Pure, no DOM. Works in the browser (window.FCNav) and Node (module.exports).
 * Distances in nautical miles (NM), angles in degrees, speeds in knots.
 * Returns null when inputs are missing: nothing is guessed.
 */
(function (root) {
  'use strict';

  var R_NM = 3440.065;   // mean Earth radius in NM
  var RAD = Math.PI / 180;

  function ok(v) { return typeof v === 'number' && isFinite(v); }

  function norm360(d) {
    var h = d % 360;
    if (h < 0) h += 360;
    return h === 0 ? 0 : h;
  }

  /** Great-circle distance in NM between two lat/lon points (degrees). */
  function distanceNm(a, b) {
    if (!a || !b || !ok(a.lat) || !ok(a.lon) || !ok(b.lat) || !ok(b.lon)) return null;
    var p1 = a.lat * RAD, p2 = b.lat * RAD;
    var dp = (b.lat - a.lat) * RAD, dl = (b.lon - a.lon) * RAD;
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) +
            Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R_NM * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  /** True bearing (degrees, 0–360) from a to b. */
  function bearingDeg(a, b) {
    if (!a || !b || !ok(a.lat) || !ok(a.lon) || !ok(b.lat) || !ok(b.lon)) return null;
    var p1 = a.lat * RAD, p2 = b.lat * RAD, dl = (b.lon - a.lon) * RAD;
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return norm360(Math.atan2(y, x) / RAD);
  }

  /** Estimated time en route in hours. Null when speed is zero, missing or negative. */
  function eteHours(distNmValue, gsKt) {
    if (!ok(distNmValue) || !ok(gsKt) || gsKt <= 0) return null;
    return distNmValue / gsKt;
  }

  /** Estimated time of arrival as a Date. Null when ETE is unknown. */
  function etaFrom(nowMs, eteH) {
    if (!ok(nowMs) || !ok(eteH)) return null;
    return new Date(nowMs + eteH * 3600 * 1000);
  }

  /** Desired track: bearing of the leg from the previous waypoint to the target. */
  function desiredTrackDeg(prev, target) {
    return bearingDeg(prev, target);
  }

  var api = {
    R_NM: R_NM,
    distanceNm: distanceNm,
    bearingDeg: bearingDeg,
    eteHours: eteHours,
    etaFrom: etaFrom,
    desiredTrackDeg: desiredTrackDeg
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCNav = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
