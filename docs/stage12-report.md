# Stage 12 — Kalibrasyon ve doğruluk raporu

## Kapsam
Hesap modüllerinin bilinen referans değerlere göre doğruluğu test edildi (`test/accuracy.test.js`, 12 test).

| Alan | Referans | Tolerans |
|---|---|---|
| Basınç irtifası | ISA tablosu: 898,76 hPa = 1000 m (3 281 ft), 700 hPa ≈ 9 882 ft, 500 hPa ≈ 18 289 ft | ±30 ft |
| Alan yüksekliği (QNH) | 8 hPa fark ≈ 220 ft (~27,5 ft/hPa) | ±5 ft |
| Büyük daire mesafe | 1° enlem ≈ 60,0 NM; Londra–Paris ≈ 185,5 NM | ±0,1 / ±1 NM |
| Başlık | Londra → Paris ≈ 148° | ±1° |
| Tutum (PFD) | 20° eğim → referanstan 20° sapma; saf roll 30° | ±0,01° |

## Test sırasında düzeltilenler
- İlk çalıştırmada 3 test başarısız oldu. Üçü de **test beklentisinin** hatalıydı, uygulama kodu değil:
  - 900 hPa, 1000 m değil; 1000 m'ye karşılık gelen basınç 898,76 hPa.
  - 8 hPa QNH farkı için 265 ft yazılmıştı; doğru tipik değer ~220 ft.
  - Tutum testi mutlak sıfır bekliyordu. Tutum sıfırı kalibrasyon ofsetine bağlı (`pfd.html` kalibrasyonda referansı alır), bu yüzden test artık referanstan sapmayı ölçüyor.

## Kalibrasyon notları
- Barometre: QNH/QFE/STD ayarları elle girilir; sensör kalibrasyonu yok (Stage 6 kararı).
- PFD: pitch/roll sıfırı kullanıcı kalibrasyonuyla alınır (düz tutma), sonra farklar gösterilir.
- Pusula (HSI) ve GPS için bu aşamada sabit referans testi yok; gerçek cihazda karşılaştırma gerekli.

## Açık / sınırlar
- Gerçek telefonda referans karşılaştırması (ör. resmi METAR QNH ile barometre girişi, GPS irtifası ile bilinen rakım) yapılmadı.
- Basınç irtifası tablosu ISA standardına göre; gerçek hava koşulları sapma yaratır.
- Tutum ölçümü cep telefonu sensörlerinin gürültüsü ve gecikmesi nedeniyle birkaç derece sapabilir.
