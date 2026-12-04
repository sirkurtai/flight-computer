# Stage 9 — E6B raporu

## Kapsam
- Rüzgâr üçgeni: rota, TAS, rüzgâr yönü ve hızından baş (HDG), rüzgâr düzeltme açısı (WCA), yer hızı (GS), baş/yan rüzgâr bileşenleri.
- Yoğunluk irtifası: basınç irtifası ve dış sıcaklıktan (ISA sapması × 120 ft/°C).
- IAS'tan yaklaşık TAS (yoğunluk oranı ile; sıkıştırılabilirlik düzeltmesi yok).
- Birim dönüşümleri: kt ↔ km/sa ↔ mph, ft ↔ m.

## Dosyalar
- `src/e6b.js`: saf hesap modülü (`windTriangle`, `densityAltitudeFt`, `densityRatio`, `trueAirspeed`, `conv`).
- `test/e6b.test.js`: 12 birim testi.
- `e6b.html`: arayüz.

## Testler
- `node --test test/e6b.test.js`: 12/12 geçti.
- Chrome (headless), rota 0°, TAS 100 kt, rüzgâr 270°/20 kt, PA 0 ft, OAT 25 °C, IAS 100 kt:
  - HDG 348°, WCA −11,5°, GS 98 kt, yan rüzgâr 20 kt soldan.
  - Yoğunluk irtifası 1200 ft, TAS 102 kt.
  - Konsol hatası yok.

## Düzeltmeler
- Baş rüzgârı sıfırda `-0` gösteriyordu; gösterim katmanında düzeltildi.

## Açık
- Hesaplar tahmini; uçuş öncesi resmi kaynaklarla doğrulanmalı.
- TAS, yüksek hızda (yaklaşık 250 kt üstü) sıkıştırılabilirlik nedeniyle hafif sapabilir.
