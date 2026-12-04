/*
 * GPS logic. Pure, no DOM. Works in the browser (window.FCGps) and Node (module.exports).
 * Rule: a field the device did not provide is null, never a guessed value.
 * GPS altitude is never used as barometric altitude (spec, bölüm 2).
 */
(function (root) {
  'use strict';

  var KT_PER_MS = 1 / 0.514444;   // 1 m/s in knots
  var FT_PER_M = 3.28084;

  function finiteOrNull(v) {
    return typeof v === 'number' && isFinite(v) ? v : null;
  }

  /** Ground speed in knots from a Geolocation speed (m/s). Negative or missing → null. */
  function groundSpeedKt(speedMs) {
    var s = finiteOrNull(speedMs);
    if (s == null || s < 0) return null;
    return s * KT_PER_MS;
  }

  /** Altitude in feet from metres. */
  function metresToFeet(m) {
    var v = finiteOrNull(m);
    return v == null ? null : v * FT_PER_M;
  }

  /** Track (course over ground) in degrees [0, 360). Missing or negative → null. */
  function trackDeg(headingDeg) {
    var h = finiteOrNull(headingDeg);
    if (h == null || h < 0) return null;
    return h % 360;
  }

  /**
   * Turns a Geolocation position into the values shown on screen.
   * Input: { coords: { latitude, longitude, altitude, altitudeAccuracy, accuracy, speed, heading }, timestamp }
   */
  function fromPosition(pos) {
    var c = (pos && pos.coords) || {};
    return {
      timestamp: finiteOrNull(pos && pos.timestamp),
      latitude: finiteOrNull(c.latitude),
      longitude: finiteOrNull(c.longitude),
      accuracyM: finiteOrNull(c.accuracy),
      gpsAltitudeFt: metresToFeet(c.altitude),
      gpsAltitudeAccuracyM: finiteOrNull(c.altitudeAccuracy),
      groundSpeedKt: groundSpeedKt(c.speed),
      trackDeg: trackDeg(c.heading)
    };
  }

  var api = {
    groundSpeedKt: groundSpeedKt,
    metresToFeet: metresToFeet,
    trackDeg: trackDeg,
    fromPosition: fromPosition
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCGps = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
