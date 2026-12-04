# Stage 13 — Gerçek cihaz testleri (kontrol listesi)

Bu testler iPhone 17 (iOS 26.7.1) üzerinde, Safari'de, dış ortamda yapılır.
Adresler: `https://sirkurtai.github.io/flight-computer/` altında.

Her madde için sonucu "Geçti / Kaldı / Atlandı" olarak işaretle ve gerekirse not düş.

## 1. Pusula (HSI) — `hsi.html`
- [ ] İzin ver; kadran hareket ediyor.
- [ ] Telefonu döndür: kadran, Apple Pusula uygulamasıyla aynı yönü gösteriyor (±5°).
- [ ] Stale durumu: uygulamayı arka plana al, geri dön; değerler yeniden geliyor.

## 2. GPS — `gps.html`
- [ ] Açık havada konum geliyor, doğruluk (m) makul (<20 m).
- [ ] Yürürken hız (kt) ve rota (°) değişiyor.
- [ ] GPS irtifası, bilinen bir rakımla karşılaştırıldı mı? (not: ____ ft, gerçek: ____ ft)

## 3. Barometre / altimetre — `baro.html`
- [ ] QNH girişi (resmi METAR ile) → indikatör beklenen alan yüksekliğini veriyor.
- [ ] QFE ve STD modları çalışıyor.
- [ ] Basınçlı kabin uyarısı görünüyor (sadece uyarı metni, test için değer 1500 ft üstü).

## 4. PFD — `pfd.html`
- [ ] İzinler ayrı ayrı istenip başlatılıyor (biri reddedilse de diğeri çalışıyor).
- [ ] Kalibrasyon sonrası telefon düz tutulunca yapay ufuk ortada.
- [ ] Öne eğince yapay ufuk aşağı ya da yukarı; geri çekince ters yön (nose-up işareti doğru).
- [ ] Yan yatırınca roll doğru yönde ve ağırlıklı.
- [ ] GS, TRK ve GPS ALT değerleri geliyor.

## 5. NAV — `nav.html`
- [ ] Konum alındıktan sonra "Buraya WP ekle" ile waypoint ekleniyor.
- [ ] Waypoint'ten uzaklaşınca mesafe (NM) artıyor.
- [ ] Yürüyüşte GS, ETE ve ETA değerleri geliyor.
- [ ] Waypoint listesi sayfa kapatılıp açıldığında duruyor.

## 6. E6B — `e6b.html`
- [ ] Rota, TAS, rüzgâr girilince HDG, WCA, GS doğru görünüyor (masa üstü hesapla karşılaştır).
- [ ] Basınç irtifası ve OAT ile yoğunluk irtifası makul.

## 7. LOG — `log.html`
- [ ] Kayıt başlatılıyor, yürüyüşte nokta sayısı artıyor.
- [ ] Durdurulup GPX indiriliyor; dosya Dosyalar uygulamasında açılabiliyor.
- [ ] Kilit ekranında kayıt ne oluyor? (not: ____)

## 8. Çevrim dışı — Stage 11
- [ ] Sayfaları bir kez çevrimiçi aç; uçak modunu aç; tüm sayfalar açılıyor.
- [ ] Ana ekrana ekle; uygulama tam ekran açılıyor.

## Kayıt
Tarih: ________  Konum: ________  Hava: ________
Kaldığın maddeler ve hata notları:
- ________________________________________________
