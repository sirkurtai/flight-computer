/*
 * HSI (compass) logic. Pure, no DOM. Works in the browser (window.FCHsi) and Node (module.exports).
 * Rule: no heading value is produced unless the sensor actually delivered one.
 */
(function (root) {
  'use strict';

  /** Wraps any angle into [0, 360). */
  function normalizeHeading(deg) {
    if (typeof deg !== 'number' || !isFinite(deg)) return null;
    var h = deg % 360;
    if (h < 0) h += 360;
    return h === 0 ? 0 : h; // avoids returning -0
  }

  /**
   * Heading from a DeviceOrientation event.
   * iOS Safari gives webkitCompassHeading (clockwise from magnetic north).
   * Other browsers give alpha only when the event is absolute; alpha runs counter-clockwise.
   * Returns { value, source } or null when no usable heading is present.
   */
  function headingFromOrientation(evt) {
    if (!evt) return null;
    if (typeof evt.webkitCompassHeading === 'number' && isFinite(evt.webkitCompassHeading) && evt.webkitCompassHeading >= 0) {
      return { value: normalizeHeading(evt.webkitCompassHeading), source: 'webkitCompassHeading' };
    }
    if (evt.absolute === true && typeof evt.alpha === 'number' && isFinite(evt.alpha)) {
      return { value: normalizeHeading(360 - evt.alpha), source: 'alpha' };
    }
    return null;
  }

  /**
   * Rotation for the dial so that the current heading sits at the top (under the blue box).
   * CSS rotation is clockwise, so the dial turns by -heading.
   */
  function dialRotation(heading) {
    var h = normalizeHeading(heading);
    if (h == null) return null;
    return normalizeHeading(-h);
  }

  var api = { normalizeHeading: normalizeHeading, headingFromOrientation: headingFromOrientation, dialRotation: dialRotation };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCHsi = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
