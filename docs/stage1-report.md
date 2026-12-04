# Stage 1 sonuç raporu

Cihaz: iPhone 17 (MG6J4TU/A) · iOS 26.7.1 · Safari 26.6.2 (tanılama dosyasındaki "iOS 18_7" user-agent'ın sabit değeridir, gerçek sürüm değildir)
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
- Kesintiler: İkinci tanılama dosyasında (fc-stage1-1796351091999.json) GPS "veri kesildi" durumunda. 15 olay kaydedilmiş ve son olay dışa aktarmadan yaklaşık 3 saniye önce gelmiş. Nedeni bu dosyadan anlaşılamıyor (arka plana geçme, konum izni veya GPS kilidi olabilir). Pusula ve ivmeölçer bu dosyada da kesintisiz çalışmış (3177 olay).

## Kestirme denemeleri

Kestirme denemeleri (üçüncü taraf uygulamalar, Kısayollar, Sağlık verileri vb.) buraya kayıt edilir. Her deneme için kaynak, ne alındığı ve doğrulanıp doğrulanmadığı yazılır. Doğrulanmamış veri çalışıyor olarak raporlanmaz.

| Deneme | Kaynak | Sonuç | Doğrulandı mı |
|--------|--------|-------|---------------|
| Kestirmeler: "Şu anki konumu al" → "Konum girişinden Rakım bilgisini al" (ilk kısayol boş döndü, yeni kısayolda değer geldi) | iPhone Kestirmeler (yerleşik eylemler), iOS 26.7.1 | 70,5877666161 (birim metre varsayıldı). Bu değer GPS konumundan geliyor, barometreden değil. | Hayır. Bilinen bir yükseklikle karşılaştırılmadı ve birim henüz doğrulanmadı. |
| Kestirmeler eylem araması: "göster" ve "sonucu göster" | iPhone Kestirmeler eylem listesi | "Sonucu Göster" çıkmadı. "basınç" ve "yükseklik" aramaları henüz yapılmadı. | Hayır. Barometre için eylem henüz bulunmadı. |
| Actions uygulaması (Sindre Sorhus, ücretsiz): "Get Barometric Pressure" ve "Get Elevation" | Actions uygulaması, geliştiricinin açıklamasına göre basıncı cihazın kendi barometresinden alıyor (iOS'a özel) | Basınç: 102,116 kPa. Yükseklik: 64,753 m. Yükseklik eyleminin hangi veriyi kullandığı açıklanmıyor. | Kısmen. Kaynak geliştiricinin açıklamasına dayanıyor, ama değer henüz bir istasyon verisiyle karşılaştırılmadı. Bu yüzden doğrulandı sayılmaz. |

## Sonuç

Stage 1 kapsamında kullanılabilir olduğu doğrulanan sensörler: Pusula ve eğim (DeviceOrientation), İvmeölçer ve jiroskop (DeviceMotion), GPS konumu (Geolocation).

Kullanılamayan veya eksik olanlar: Barometre (PressureSensor) web'den erişilemiyor. GPS irtifası bu tanılama dosyasında görünmüyor.

Kestirme yoluyla elde edilen değerler (kullanıcı kabul etti, bağımsız doğrulama yapılmadı):
- Basınç: 102,116 kPa (Actions uygulaması, "Get Barometric Pressure"). Kaynağın cihaz barometresi olduğu geliştiricinin açıklamasına dayanıyor. Bölgesel bir istasyon verisiyle karşılaştırılmadı, istasyon basıncı mı deniz seviyesi basıncı mı olduğu bilinmiyor.
- Yükseklik: 64,753 m (Actions uygulaması, "Get Elevation"). Kaynağı belirsiz, bilinen bir değerle karşılaştırılmadı.
- Konum rakımı: 70,59 m (Kestirmeler, "Konum girişinden Rakım bilgisini al"). GPS kaynaklı, birim varsayıldı.
