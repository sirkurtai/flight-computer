# Stage 5 raporu: GPS veri entegrasyonu

Kapsam: spec bölüm 3 (GPS ALT, GS, TRK), bölüm 12 (veri kesilirse canlı gibi gösterme, sensör verisi ile simülasyonu karıştırmama).

## Ne yapıldı

- `src/gps.js`: konum verisinden GS (m/s → kt), GPS irtifası (m → ft), track ve doğruluk değerlerini çıkarır. Eksik alan `null` döner, uydurulmaz.
- `gps.html`: GS, TRK, GPS ALT, doğruluk ve koordinatları gösterir. Veri kesilirse değerleri gizler.
- `test/gps.test.js`: 5 birim testi.

## Test sonuçları

- Birim testleri: 16/16 geçti (5 GPS, 5 HSI, 6 probe).
- Tarayıcı testi (Chrome, headless), sahte konum ile:
  - Konum geldiğinde durum "kullanılabilir", GS 23 kt (12 m/s'den), TRK 271°, GPS ALT 212 ft (64,75 m'den) ve koordinatlar gösterildi.
  - Konum kesildiğinde durum "veri kesildi" oldu ve değerler gizlendi.
  - Sayfa hatası yok.

Not: Tarayıcı testindeki konum sahte veriydi, gerçek GPS değildi.

## Bilinen eksikler (doğrulanmadı)

- **Gerçek GPS testi yapılmadı.** iPhone 17'de Safari'de konumun gerçekten geldiği ve hız/track değerlerinin dolduğu henüz ölçülmedi. Stage 1'de GPS 24 olay vermişti, ama hız ve track değerleri kaydedilmemişti.
- **Hız ve track yalnızca hareket halindeyken gelir.** Telefon duruyorken iOS bu değerleri boş bırakabilir. Bu durumda ekranda "—" görünür, bu beklenen davranıştır.
- **GPS irtifası doğrulanmadı.** Bilinen bir yükseklikle karşılaştırılmadı.
- **Barometrik irtifa ile karıştırılmaz.** GPS irtifası ayrı gösterilir, spec bunu zorunlu tutuyor.

## Sonraki adım

iPhone 17'de `gps.html` açılıp konum izni verilecek ve açık havada birkaç dakika kontrol edilecek. Hız ve track değerinin hareket sırasında gelip gelmediği, GPS irtifasının makul görünüp görünmediği not edilecek.
