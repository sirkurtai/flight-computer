/*
 * Uçuş kaydı. Saf mantık, DOM yok.
 * Tarayıcıda window.FCLog, Node'da module.exports.
 *
 * Bir kayıt noktası (sample):
 *   { t: ms, lat, lon, gpsAltFt, baroAltFt, gsKt, trackDeg, hdgDeg, ias }
 * Eksik alanlar boş bırakılır (null).
 */
(function (root) {
  var CSV_HEADER = ['time_utc', 'lat', 'lon', 'gps_alt_ft', 'baro_alt_ft', 'gs_kt', 'track_deg', 'hdg_deg', 'ias_kt'];

  function num(v, d) {
    if (v == null || !isFinite(v)) return '';
    return d == null ? String(v) : v.toFixed(d);
  }

  // Noktayı doğrula ve normalleştir. Konum yoksa nokta kabul edilmez.
  function normalize(s) {
    if (!s || s.lat == null || s.lon == null || !isFinite(s.lat) || !isFinite(s.lon)) return null;
    if (Math.abs(s.lat) > 90 || Math.abs(s.lon) > 180) return null;
    if (s.t == null || !isFinite(s.t)) return null;
    return {
      t: s.t,
      lat: s.lat,
      lon: s.lon,
      gpsAltFt: isFinite(s.gpsAltFt) ? s.gpsAltFt : null,
      baroAltFt: isFinite(s.baroAltFt) ? s.baroAltFt : null,
      gsKt: isFinite(s.gsKt) ? s.gsKt : null,
      trackDeg: isFinite(s.trackDeg) ? s.trackDeg : null,
      hdgDeg: isFinite(s.hdgDeg) ? s.hdgDeg : null,
      ias: isFinite(s.ias) ? s.ias : null
    };
  }

  // Aynı zaman damgasını tekrar eklemez; sırayı korur.
  function append(points, sample) {
    var p = normalize(sample);
    if (!p) return points;
    var last = points[points.length - 1];
    if (last && p.t <= last.t) return points;
    return points.concat([p]);
  }

  function toCSV(points) {
    var lines = [CSV_HEADER.join(',')];
    points.forEach(function (p) {
      lines.push([
        new Date(p.t).toISOString(),
        num(p.lat, 6), num(p.lon, 6),
        num(p.gpsAltFt, 0), num(p.baroAltFt, 0),
        num(p.gsKt, 1), num(p.trackDeg, 1), num(p.hdgDeg, 1), num(p.ias, 0)
      ].join(','));
    });
    return lines.join('\n') + '\n';
  }

  function toJSON(points) {
    return JSON.stringify({
      format: 'flight-computer-log',
      version: 1,
      points: points.map(function (p) {
        return {
          time: new Date(p.t).toISOString(),
          lat: p.lat, lon: p.lon,
          gpsAltFt: p.gpsAltFt, baroAltFt: p.baroAltFt,
          gsKt: p.gsKt, trackDeg: p.trackDeg, hdgDeg: p.hdgDeg, ias: p.ias
        };
      })
    }, null, 2) + '\n';
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // GPX 1.1: track. Yükseklik (ele) metre cinsinden, GPS irtifası varsa.
  function toGPX(points, name) {
    var trkpts = points.map(function (p) {
      var ele = p.gpsAltFt != null ? '<ele>' + (p.gpsAltFt * 0.3048).toFixed(1) + '</ele>' : '';
      return '      <trkpt lat="' + p.lat.toFixed(6) + '" lon="' + p.lon.toFixed(6) + '">' + ele +
        '<time>' + new Date(p.t).toISOString() + '</time></trkpt>';
    });
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<gpx version="1.1" creator="flight-computer" xmlns="http://www.topografix.com/GPX/1/1">\n' +
      '  <trk>\n    <name>' + esc(name || 'Uçuş') + '</name>\n    <trkseg>\n' +
      trkpts.join('\n') + '\n    </trkseg>\n  </trk>\n</gpx>\n';
  }

  // Özet: süre (dk), toplam mesafe (NM, büyük daire toplamı), maksimum GS (kt).
  // Mesafe için haversine, R = 3440.065 NM.
  function summary(points) {
    if (points.length === 0) return { count: 0, durationMin: 0, distanceNm: 0, maxGsKt: null };
    var R = 3440.065, toRad = Math.PI / 180, dist = 0, maxGs = null;
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1], b = points[i];
      var dLat = (b.lat - a.lat) * toRad, dLon = (b.lon - a.lon) * toRad;
      var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(a.lat * toRad) * Math.cos(b.lat * toRad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      dist += 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
    }
    points.forEach(function (p) { if (p.gsKt != null && (maxGs == null || p.gsKt > maxGs)) maxGs = p.gsKt; });
    return {
      count: points.length,
      durationMin: (points[points.length - 1].t - points[0].t) / 60000,
      distanceNm: dist,
      maxGsKt: maxGs
    };
  }

  var api = {
    CSV_HEADER: CSV_HEADER,
    normalize: normalize,
    append: append,
    toCSV: toCSV,
    toJSON: toJSON,
    toGPX: toGPX,
    summary: summary
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FCLog = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
