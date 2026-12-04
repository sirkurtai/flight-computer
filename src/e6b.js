/*
 * E6B hesapları. Saf mantık, DOM yok.
 * Tarayıcıda window.FCE6B, Node'da module.exports.
 *
 * Konvansiyon: açılar derece, yön "rüzgâr nereden esiyor" (WD).
 * theta = WD - CRS. Pozitif theta: rüzgâr rotanın sağından gelir.
 */
(function (root) {
  var DEG2RAD = Math.PI / 180;
  var RAD2DEG = 180 / Math.PI;
  var KT_PER_KMH = 1 / 1.852;
  var KT_PER_MPH = 1 / 1.15078;
  var FT_PER_M = 1 / 0.3048;

  function norm360(d) {
    var h = d % 360;
    if (h < 0) h += 360;
    return h === 0 ? 0 : h;
  }

  // Rüzgâr düzeltmesi (WCA), baş (HDG) ve yer hızı (GS).
  // Döner: { wca, heading, gs, headwind, crosswind } veya null.
  function windTriangle(crs, tas, wd, ws) {
    if ([crs, tas, wd, ws].some(function (v) { return v == null || !isFinite(v); })) return null;
    if (tas <= 0 || ws < 0) return null;
    var theta = (wd - crs) * DEG2RAD;
    var s = ws * Math.sin(theta) / tas;
    if (Math.abs(s) > 1) return null; // rüzgâr TAS'tan büyük, rota tutulamaz
    var wca = Math.asin(s) * RAD2DEG;
    var gs = tas * Math.cos(wca * DEG2RAD) - ws * Math.cos(theta);
    return {
      wca: wca,
      heading: norm360(crs + wca),
      gs: gs,
      headwind: ws * Math.cos(theta),   // + baş rüzgârı, - arka rüzgâr
      crosswind: ws * Math.sin(theta)   // + sağdan, - soldan
    };
  }

  // ISA sıcaklığı (°C) ve basınç irtifasından yoğunluk irtifası (ft).
  function isaTempC(pressureAltFt) {
    return 15 - 2 * (pressureAltFt / 1000);
  }

  function densityAltitudeFt(pressureAltFt, oatC) {
    if (pressureAltFt == null || oatC == null || !isFinite(pressureAltFt) || !isFinite(oatC)) return null;
    return pressureAltFt + 120 * (oatC - isaTempC(pressureAltFt));
  }

  // Yoğunluk oranı rho/rho0 (ISA deniz seviyesi). Basınç oranı ve sıcaklık oranından.
  function densityRatio(pressureAltFt, oatC) {
    if (pressureAltFt == null || oatC == null || !isFinite(pressureAltFt) || !isFinite(oatC)) return null;
    var pRatio = Math.pow(1 - pressureAltFt / 145366.45, 4.25588);
    var tK = oatC + 273.15;
    return pRatio / (tK / 288.15);
  }

  // IAS'tan TAS (basit, sıkıştırılabilirlik düzeltmesi yok; ~ 250 kt altı için yeterli).
  function trueAirspeed(iasKt, pressureAltFt, oatC) {
    var r = densityRatio(pressureAltFt, oatC);
    if (r == null || r <= 0 || iasKt == null || !isFinite(iasKt)) return null;
    return iasKt / Math.sqrt(r);
  }

  // Birim dönüşümleri
  var conv = {
    ktToKmh: function (kt) { return kt * 1.852; },
    kmhToKt: function (k) { return k * KT_PER_KMH; },
    ktToMph: function (kt) { return kt * 1.15078; },
    mphToKt: function (m) { return m * KT_PER_MPH; },
    ftToM: function (ft) { return ft * 0.3048; },
    mToFt: function (m) { return m * FT_PER_M; },
    nmToKm: function (nm) { return nm * 1.852; },
    kmToNm: function (km) { return km / 1.852; },
    nmToSm: function (nm) { return nm * 1.15078; },
    smToNm: function (sm) { return sm / 1.15078; }
  };

  var api = {
    norm360: norm360,
    windTriangle: windTriangle,
    isaTempC: isaTempC,
    densityAltitudeFt: densityAltitudeFt,
    densityRatio: densityRatio,
    trueAirspeed: trueAirspeed,
    conv: conv
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCE6B = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
