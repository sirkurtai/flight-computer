/*
 * PFD attitude logic. Pure, no DOM. Works in the browser (window.FCPfd) and Node (module.exports).
 * Pitch and roll come from DeviceOrientation, G from DeviceMotion. Both are null when not provided.
 * Calibration: the phone's mounting offset is stored as a zero reference (spec, bölüm 3).
 */
(function (root) {
  'use strict';

  var G_MS2 = 9.80665;

  function finiteOrNull(v) {
    return typeof v === 'number' && isFinite(v) ? v : null;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /**
   * Pitch in degrees from beta (front-back tilt), after subtracting the calibration offset.
   * Result is clamped to [-90, 90]. Null when beta is missing.
   */
  function pitchDeg(beta, offset) {
    var b = finiteOrNull(beta);
    if (b == null) return null;
    var o = finiteOrNull(offset) || 0;
    return clamp(b - o, -90, 90);
  }

  /**
   * Roll in degrees from gamma (left-right tilt), after subtracting the calibration offset.
   * Result is clamped to [-90, 90]. Null when gamma is missing.
   */
  function rollDeg(gamma, offset) {
    var g = finiteOrNull(gamma);
    if (g == null) return null;
    var o = finiteOrNull(offset) || 0;
    return clamp(g - o, -90, 90);
  }

  /** Load factor in G from an accelerationIncludingGravity vector (m/s²). Null when incomplete. */
  function gForce(acc) {
    if (!acc) return null;
    var x = finiteOrNull(acc.x), y = finiteOrNull(acc.y), z = finiteOrNull(acc.z);
    if (x == null || y == null || z == null) return null;
    return Math.sqrt(x * x + y * y + z * z) / G_MS2;
  }

  /**
   * Horizon geometry for an SVG: the horizon line's vertical offset (px) and the rotation (deg).
   * pitch > 0 (nose up) moves the horizon down. Pixels per degree depend on the viewport.
   */
  function horizonTransform(pitch, roll, heightPx) {
    var p = finiteOrNull(pitch), r = finiteOrNull(roll), h = finiteOrNull(heightPx);
    if (p == null || r == null || h == null) return null;
    var pxPerDeg = h / 60;      // ±30° visible range across the instrument
    return { shiftPx: p * pxPerDeg, rotateDeg: -r };
  }

  var RAD2DEG = 180 / Math.PI;

  /**
   * Pitch and roll from the gravity vector (accelerationIncludingGravity, m/s²).
   * Phone held upright (portrait) at rest reads y ≈ +g, x ≈ 0, z ≈ 0 → pitch 0, roll 0.
   * Unlike Euler angles (beta/gamma), this has no singularity when the phone is upright.
   * Returns { pitch, roll } in degrees, or null when the vector is incomplete.
   */
  function attitudeFromGravity(acc) {
    if (!acc) return null;
    var x = finiteOrNull(acc.x), y = finiteOrNull(acc.y), z = finiteOrNull(acc.z);
    if (x == null || y == null || z == null) return null;
    return {
      // Sign: nose up is positive (aviation convention). Pushing the top away gives nose down (negative).
      pitch: -Math.atan2(z, y) * RAD2DEG,
      // Roll uses the magnitude of the non-x part, so pitch does not inflate it.
      roll: Math.atan2(x, Math.sqrt(y * y + z * z)) * RAD2DEG
    };
  }

  var api = {
    G_MS2: G_MS2,
    attitudeFromGravity: attitudeFromGravity,
    pitchDeg: pitchDeg,
    rollDeg: rollDeg,
    gForce: gForce,
    horizonTransform: horizonTransform
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCPfd = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
