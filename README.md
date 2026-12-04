# Uçuş Bilgisayarı

iPhone sensörlerini kullanan, havacılık gösterimli bir yardımcı uçuş bilgisayarı. Proje şartnamesi ve aşamaları aşağıda.

## Durum: Stage 1 (fizibilite)

Stage 1'in amacı, Safari'nin hangi sensörlere erişebildiğini ölçmek. Bu aşamada uçuş göstergesi (PFD, HSI, NAV) yoktur.

Bu aşamada yapılanlar:
- Sensörleri izinle başlatma (iOS'ta `requestPermission` akışı)
- Her sensör için durum: kullanılabilir, izin gerekli, izin verilmedi, veri yok, veri kesildi, desteklenmiyor
- Son değer ve son olay zamanı
- Tanılama dosyası (JSON) dışa aktarma

Bilinçli kurallar:
- Hiç alınmamış bir değer canlı gibi gösterilmez.
- 3 saniyeden eski veri "veri kesildi" olarak işaretlenir.
- Sahte veya simülasyon verisi yoktur.

## iPhone'da deneme

1. Repo ayarlarında **Settings → Pages** bölümünden `main` dalı, `/ (root)` klasörü seçilerek GitHub Pages açılır.
2. Sayfayı iPhone'daki Safari'de açın (HTTPS gerekir, Pages bunu sağlar).
3. **Sensörleri başlat** düğmesine dokunun ve izinleri verin.
4. Sonuçları **Tanılama dosyasını indir** ile kaydedin ve raporu `docs/stage1-report.md` için paylaşın.

Ana ekrana eklemek için Safari'de Paylaş → Ana Ekrana Ekle kullanabilirsiniz.

## Testler

```bash
npm test
```

## Dosyalar

```
index.html          Arayüz
src/probe.js        Sensör durumu ve rapor mantığı (test edilebilir)
src/app.js          Sensör okumaları, izinler, dışa aktarma
sw.js               Çevrim dışı önbellek (kabuk dosyaları)
manifest.json       PWA tanımı
test/probe.test.js  probe.js için birim testleri
docs/stage1-report.md  Stage 1 sonuç şablonu
```

## Sınırlar

- Barometre web tarayıcısında erişilebilir değilse, uygulama bunu "desteklenmiyor" olarak gösterir.
- Native (CMAltimeter) yolu bu projede kapsam dışıdır. Apple Developer üyeliği yoktur.
- Bu uygulama sertifikalı bir uçuş göstergesi değildir. Yardımcı araç olarak bile gerçek uçuşta birincil referans olarak kullanılmamalıdır.
