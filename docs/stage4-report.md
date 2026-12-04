# Stage 4 raporu: pusula ve HSI

Kapsam: spec bölüm 4 (HSI) ve bölüm 12 (veri kesilirse canlı gibi gösterme).

## Ne yapıldı

- `src/hsi.js`: heading okuma, derece normalizasyonu ve kadran dönüş açısı. Saf fonksiyonlar.
- `hsi.html`: HSI kadranı. Kadran, mavi kutu ve merkezdeki HDG değeri canlı pusula verisiyle güncellenir.
- `test/hsi.test.js`: 5 birim testi.

## Test sonuçları

- Birim testleri: 11/11 geçti (5 HSI, 6 probe).
- Tarayıcı testi (Chrome, headless, 390×844):
  - İzin istenmeden önce durum "izin gerekli", değer "—".
  - Başlat sonrası sahte pusula olayı (87,4°) geldiğinde durum "kullanılabilir", değer 087, kadran 272,6° döndü.
  - 3,6 saniye olay gelmeyince durum "veri kesildi" oldu ve değer gizlendi.
  - Sayfa hatası yok.

Not: Bu tarayıcı testinde pusula olayı sahte olarak üretildi, gerçek sensör değildi. Sahte veri yalnızca test sırasında kullanıldı, sayfada gösterilmez.

## Bilinen eksikler (doğrulanmadı)

- **Gerçek sensör testi yapılmadı.** iPhone 17'de Safari'de pusulanın gerçekten çalıştığı henüz ölçülmedi. Stage 1 tanılama dosyasında pusula olayları gelmişti (3177 olay), ama bu HSI sayfasının canlı pusulayı doğru gösterdiği anlamına gelmiyor.
- **Gerçek heading yok.** Manyetik heading ile gerçek heading arasındaki sapma (declination) verisi gerekiyor. Bu veri olmadan gerçek heading üretilmiyor.
- **GPS track yok.** Stage 5'te eklenecek.
- **Kalibrasyon yok.** Spec, telefonun montaj pozisyonuna göre kalibrasyon istiyor. Bu, Stage 12'de ele alınacak.
- **Heading kaynağı belirsiz olabilir.** iOS'ta `webkitCompassHeading` kullanılıyor. Bunun manyetik kuzeye göre olduğu geliştirici belgelerinde varsayıldı, ölçümle kanıtlanmadı.

## Açık kararlar için varsayımlar

- Gece modu varsayılan.
- İlk açılış dili Türkçe.
- HSI kadranı ekran genişliğine göre büyüyor.

Bu varsayımlar kullanıcı onayıyla değişebilir.

## Gerçek cihaz testi (iPhone 17, iOS 26.7.1)

- Kullanıcı gözlemi: telefon döndürüldüğünde kadran hareket ediyor. Pusula verisi gerçek cihazda geliyor.
- Karşılaştırma: kullanıcı, değerin telefondaki bir pusula uygulamasındaki değerle aynı olduğunu bildirdi. Bu bir gözlem, sayısal bir ölçüm kaydı yok.
- Kalibrasyon ve manyetik sapma (gerçek heading) hâlâ yok.

## Sonraki adım

Telefonda gösterilen heading değerini, bir pusula uygulamasındaki değerle karşılaştırmak. Sapma büyükse bunu raporda kaydetmek.
