# Stage 11 — Çevrim dışı çalışma raporu

## Yapılanlar
- `sw.js` önbellek sürümü `fc-v2`. Ön yükleme listesi tüm sayfaları (index, hsi, gps, baro, pfd, nav, e6b, log), `src/*.js` modüllerini ve manifesti içerir.
- Getirme stratejisi: önce önbellek, yoksa ağ ve sonucu önbelleğe yazma. Sayfa gezintisinde ağ de yoksa `index.html` döner.
- `src/sw-register.js` her sayfaya eklendi; service worker artık ana sayfa dışından da kaydediliyor.
- `manifest.json` adı "Uçuş Bilgisayarı" olarak sadeleştirildi.

## Test
- Chrome (headless): sayfalar çevrimiçiyken ziyaret edildi, sonra ağ kapatıldı. 8 sayfanın hepsi açıldı, sayfa hatası yok.

## Açık / sınırlar
- Çevrim dışı harita yok: harita karoları bu aşamada önbelleğe alınmadı. Harita karolarının çevrim dışı saklanması ayrı bir iş olarak ele alınmalı.
- iOS'ta ana ekrana eklenmiş uygulamada önbellek davranışı (ve depolama kotası) gerçek cihazda kontrol edilmeli.
- Önbellek sürümü değişirse eski önbellek `activate` aşamasında silinir.
