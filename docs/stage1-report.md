# Stage 1 sonuç raporu

Cihaz: iPhone (model bilgisi tanılama dosyasında yok) · iOS 18.7 · Safari 26.6.2
Tarih: 2026-12-04 (yerel saat 03:43)
Tanılama dosyası: fc-stage1-1796348591676.json

## Sensör durumları

| Sensör | Durum | Not |
|--------|-------|-----|
| Pusula ve eğim (DeviceOrientation) | kullanılabilir | 2211 olay kaydedildi. Pusula başlığının (heading) değerleri ayrıca doğrulanmalı. |
| İvmeölçer ve jiroskop (DeviceMotion) | kullanılabilir | 2211 olay kaydedildi. |
| GPS (Geolocation) | kullanılabilir | 24 olay kaydedildi. Dosyada irtifa değeri yer almıyor, bu yüzden GPS irtifasının gelip gelmediği bu veriyle doğrulanamadı. |
| Barometre (PressureSensor) | desteklenmiyor | Safari bu sensör için web API sunmuyor. Native uygulama gerekir. |

## Gözlemler

- İzin akışı: Sensörler "Sensörleri başlat" düğmesine basıldıktan sonra açıldı. Pusula, ivmeölçer ve GPS kullanılabilir olarak raporlandı.
- Sensör olayları ne sıklıkla geldi: Pusula ve ivmeölçer için 2211 olay kaydedildi. Dosyada süre bilgisi olmadığı için saniyedeki olay sayısı hesaplanamadı.
- Kesintiler: Dosyada "veri kesildi" durumu görünmüyor. Ancak sensörlerin ne kadar süre canlı kaldığı bu dosyadan anlaşılamıyor.

## Kestirme denemeleri

Kestirme denemeleri (üçüncü taraf uygulamalar, Kısayollar, Sağlık verileri vb.) buraya kayıt edilir. Her deneme için kaynak, ne alındığı ve doğrulanıp doğrulanmadığı yazılır. Doğrulanmamış veri çalışıyor olarak raporlanmaz.

| Deneme | Kaynak | Sonuç | Doğrulandı mı |
|--------|--------|-------|---------------|
| Henüz deneme yapılmadı | — | — | — |

## Sonuç

Stage 1 kapsamında kullanılabilir olduğu doğrulanan sensörler: Pusula ve eğim (DeviceOrientation), İvmeölçer ve jiroskop (DeviceMotion), GPS konumu (Geolocation).

Kullanılamayan veya eksik olanlar: Barometre (PressureSensor) web'den erişilemiyor. GPS irtifası bu tanılama dosyasında görünmüyor. Barometrik irtifa için kestirme denemeleri henüz yapılmadı.
