// Stage 12: doğruluk testleri. Referans değerler ISA tablolarından ve büyük daire
// hesaplarından alındı; toleranslar her testte açıkça yazılı.
const test = require('node:test');
const assert = require('node:assert/strict');
const baro = require('../src/baro.js');
const nav = require('../src/nav.js');
const pfd = require('../src/pfd.js');

const near = (actual, expected, tol, label) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${label}: ${actual} beklenen ${expected} ±${tol}`);

// --- Basınç irtifası (ISA tablosu, ±30 ft) ---
test('ISA basınç irtifası: 1013,25 hPa = 0 ft', () => {
  near(baro.pressureAltitudeFt(1013.25), 0, 1, '1013,25');
});

test('ISA basınç irtifası: 898,76 hPa ≈ 3 281 ft (1000 m)', () => {
  near(baro.pressureAltitudeFt(898.76), 3281, 30, '898,76 hPa');
});

test('ISA basınç irtifası: 700 hPa ≈ 9 882 ft (3012 m)', () => {
  near(baro.pressureAltitudeFt(700), 9882, 30, '700 hPa');
});

test('ISA basınç irtifası: 500 hPa ≈ 18 289 ft (5574 m)', () => {
  near(baro.pressureAltitudeFt(500), 18289, 30, '500 hPa');
});

// --- QNH düzeltmesi: istasyon basıncı = ayar ise indikatör 0 ---
test('QNH ile ayarlanınca alan yükseklikte indikatör 0 ft verir', () => {
  near(baro.indicatedAltitudeFt(1008, 1008), 0, 0.01, 'eşit basınç');
});

test('QNH düşükse (alçak basınç) indikatör alan üstünde pozitif olur', () => {
  // QNH 1008 iken istasyon 1000 hPa: 8 hPa × ~27,5 ft/hPa ≈ 220 ft
  const v = baro.indicatedAltitudeFt(1000, 1008);
  near(v, 220, 5, 'QNH farkı');
});

// --- Büyük daire mesafesi (±0,1 NM) ---
test('1° enlem ≈ 60,0 NM', () => {
  near(nav.distanceNm({ lat: 0, lon: 0 }, { lat: 1, lon: 0 }), 60.0, 0.1, '1° lat');
});

test('Londra – Paris büyük daire ≈ 185,5 NM (343,5 km)', () => {
  near(nav.distanceNm({ lat: 51.5074, lon: -0.1278 }, { lat: 48.8566, lon: 2.3522 }), 185.5, 1.0, 'LON-PAR');
});

test('Londra → Paris ilk başlık ≈ 148° (±1)', () => {
  near(nav.bearingDeg({ lat: 51.5074, lon: -0.1278 }, { lat: 48.8566, lon: 2.3522 }), 148.2, 1.0, 'brg');
});

// --- Tutarlılık: mesafe simetrik, başlık 0..360 ---
test('mesafe simetrik ve başlık aralığı 0..360', () => {
  const a = { lat: 36.8, lon: 10.2 }, b = { lat: 32.9, lon: 13.2 };
  near(nav.distanceNm(a, b), nav.distanceNm(b, a), 1e-9, 'simetri');
  const br = nav.bearingDeg(a, b);
  assert.ok(br >= 0 && br < 360, `brg=${br}`);
});

// --- Tutum (PFD): yerçekimi vektöründen ---
test('20° eğim referanstan 20° sapma üretir (kalibrasyon ofsetinden bağımsız)', () => {
  const g = 9.80665, t = 20 * Math.PI / 180;
  const ref = pfd.attitudeFromGravity({ x: 0, y: 0, z: g });
  const tilt = pfd.attitudeFromGravity({ x: 0, y: g * Math.sin(t), z: g * Math.cos(t) });
  near(Math.abs(tilt.pitch - ref.pitch), 20, 0.01, 'pitch sapması');
});

test('saf roll: x = g·sin(30°) → roll ≈ 30°', () => {
  const g = 9.80665;
  const a = pfd.attitudeFromGravity({ x: g * Math.sin(Math.PI / 6), y: 0, z: g * Math.cos(Math.PI / 6) });
  near(a.roll, 30, 0.01, 'roll');
});
