/*
 * Altimeter logic (ISA). Pure, no DOM. Works in the browser (window.FCBaro) and Node (module.exports).
 * The pressure value is an input from the caller. This module never reads a sensor.
 */
(function (root) {
  'use strict';

  var STD_HPA = 1013.25;
  var HPA_PER_INHG = 33.8639;
  var FT_CONST = 145366.45;   // ISA altitude constant (ft)
  var EXP = 0.190284;         // ISA exponent

  function valid(p) {
    return typeof p === 'number' && isFinite(p) && p >= 300 && p <= 1100;
  }

  function inHgToHpa(inhg) { return inhg * HPA_PER_INHG; }
  function hpaToInHg(hpa) { return hpa / HPA_PER_INHG; }

  /**
   * Indicated altitude (ft) for a station pressure and an altimeter setting.
   * Setting = QNH → altitude above mean sea level.
   * Setting = 1013.25 (STD) → pressure altitude.
   * Setting = field pressure (QFE) → height above the field.
   */
  function indicatedAltitudeFt(stationHpa, settingHpa) {
    if (!valid(stationHpa) || !valid(settingHpa)) return null;
    return FT_CONST * (1 - Math.pow(stationHpa / settingHpa, EXP));
  }

  /** Pressure altitude (ft): altitude with the standard setting. */
  function pressureAltitudeFt(stationHpa) {
    return indicatedAltitudeFt(stationHpa, STD_HPA);
  }

  /** Setting that a mode needs. QFE needs the station pressure at the reference point. */
  function settingFor(mode, qnhHpa, qfeHpa) {
    if (mode === 'QNH') return valid(qnhHpa) ? qnhHpa : null;
    if (mode === 'QFE') return valid(qfeHpa) ? qfeHpa : null;
    if (mode === 'STD') return STD_HPA;
    return null;
  }

  var api = {
    STD_HPA: STD_HPA,
    valid: valid,
    inHgToHpa: inHgToHpa,
    hpaToInHg: hpaToInHg,
    indicatedAltitudeFt: indicatedAltitudeFt,
    pressureAltitudeFt: pressureAltitudeFt,
    settingFor: settingFor
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCBaro = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
