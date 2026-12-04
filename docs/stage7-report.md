# Stage 7 raporu: PFD ve yapay ufuk

Kapsam: spec bölüm 3 (PFD), bölüm 3'teki yapay ufuk ve montaj kalibrasyonu maddeleri.

## Ne yapıldı

- `src/pfd.js`: pitch ve roll (kalibrasyon ofseti ile), G kuvveti ve yapay ufuk dönüşümü. Saf fonksiyonlar.
- `pfd.html`: yapay ufuk, pitch, roll, G, HDG, GS, TRK ve GPS irtifası. Kalibre düğmesi, geçerli telefon konumunu sıfır olarak kaydeder.
- `test/pfd.test.js`: 4 birim testi.

## Test sonuçları

- Birim testleri: 26/26 geçti (4 PFD, 6 altimetre, 5 GPS, 5 HSI, 6 probe).
- Tarayıcı testi (Chrome, headless), sahte sensör olaylarıyla:
  - Pitch 15°, roll −10°, HDG 45°, G 1,00 gösterildi. Durum "kullanılabilir".
  - Kalibre düğmesi sonrası pitch ve roll 0'a döndü.
  - Yapay ufuk dönüşümü güncellendi.
  - Sayfa hatası yok.

Not: Bu test sahte olaylarla yapıldı, gerçek sensör değildi.

## Düzeltme: gimbal lock

İlk sürüm pitch ve roll'u Euler açılarından (beta, gamma) alıyordu. Telefon dik tutulduğunda beta ≈ 90° olur ve Euler açıları birbirine karışır. Sonuç: öne-arkaya eğmek roll gibi görünüyor, kalibrasyon da tutmuyordu.

Düzeltme: pitch ve roll artık yerçekimi vektöründen (`accelerationIncludingGravity`) hesaplanıyor (`FCPfd.attitudeFromGravity`). Kalibrasyon bu açıları sıfır kabul ediyor.

İkinci düzeltme: roll `atan2(x, y)` yerine `atan2(x, √(y²+z²))` ile hesaplanıyor. Eski formül öne eğimden roll'u şişiriyordu. Yeni testte 40° öne eğimde roll 0 kalıyor.

Doğrulama: 30/30 birim testi geçti. Tarayıcıda sahte yerçekimi ile: dik duruşta 0/0, 15° öne eğme 15 olarak, −20° yana eğme −20 olarak okundu. Kalibrasyon sonrası doğru sıfırlandı.

## Bilinen eksikler (doğrulanmadı)

- **Gerçek cihaz testi yapılmadı.** iPhone 17'de yapay ufkun telefonu eğdiğinizde doğru yönde hareket edip etmediği ölçülmedi. Pitch ve roll işaretlerinin yönü (yukarı/aşağı, sağ/sol) gerçek cihazda kontrol edilmeli.
- **Montaj kalibrasyonu basit.** Yalnızca mevcut konumu sıfır kabul ediyor. Spec'in istediği tam kalibrasyon (farklı montaj açıları) henüz yok.
- **Yapay ufuk tasarımı basit.** Gökyüzü ve yer renkleri spec'te belirtilmediği için varsayım. Ayrıca yapay ufuk, sensör füzyonu (jiroskop ve ivmeölçer birleşimi) olmadan doğrudan ham değerle çiziliyor. Gürültü ve gecikme görülebilir. Filtreleme Stage 9 öncesinde ele alınacak.
- **VSI ve BARO ALT yok.** Barometre gerektiriyor, Stage 6 kapsamında elle girişle de bağlanmadı.
- **Yalnızca yardımcı gösterge.** Spec gereği sertifikalı bir gösterge yerine geçmez, bu uyarı sayfada yer alıyor.

## Sonraki adım

iPhone 17'de `pfd.html` açılıp telefon öne-arkaya ve sağa-sola eğilerek yapay ufkun yönü kontrol edilecek. Kalibre düğmesinin çalışıp çalışmadığı da test edilecek.
