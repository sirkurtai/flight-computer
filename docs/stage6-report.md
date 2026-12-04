# Stage 6 raporu: barometre ve altimetre

Kapsam: spec bölüm 5 (altimetre ve barometre) ve bölüm 12 (basınçlı kabinde barometrenin kabin basıncını ölçtüğü uyarısı).

## Önemli sınır

Spec, barometrenin CoreMotion ve CMAltimeter üzerinden okunmasını istiyor. Safari bu sensöre erişemiyor ve CMAltimeter native uygulama gerektiriyor. Apple geliştirici üyeliği olmadan bu yol kapalı. Bu yüzden bu aşamada **barometre sensörü okunmuyor**. Basınç elle giriliyor.

Bu nedenle spec'in 5. bölümündeki "anlık atmosfer basıncı" maddesi bu aşamada karşılanmadı.

## Ne yapıldı

- `src/baro.js`: ISA tabanlı altimetre hesapları. Girdi olarak basınç alır, sensör okumaz.
  - Gösterge irtifası (ayar değerine göre): QNH, QFE, STD.
  - Basınç irtifası (STD ayarında).
  - hPa ↔ inHg dönüşümü.
  - Geçersiz girdi (boş, aralık dışı) için `null` döner.
- `baro.html`: elle basınç girişi, QNH/QFE/STD mod seçimi, hPa/inHg birim seçimi.
- `test/baro.test.js`: 6 birim testi.

## Test sonuçları

- Birim testleri: 22/22 geçti (6 altimetre, 5 GPS, 5 HSI, 6 probe).
- Tarayıcı testi (Chrome, headless):
  - 1021,16 hPa, QNH 1013,25 → irtifa −215 ft. Basınç QNH'den yüksek olduğu için negatif çıkar, bu ISA'ya uygun.
  - QFE modunda, saha basıncı girilen basınca eşitken irtifa 0 ft.
  - Sayfa hatası yok.

## Doğrulanmadı

- **Basınç kaynağı:** 1021,16 hPa değeri Actions uygulamasının "Get Barometric Pressure" eyleminden geldi. Geliştiricinin açıklamasına göre cihaz barometresinden okunuyor, ama bağımsız bir istasyon verisiyle karşılaştırılmadı. Sayfada bu değer "elle girildi, doğrulanmadı" olarak işaretli.
- **Hesap yöntemi:** ISA formülü kullanıldı. Gerçek atmosfer koşullarıyla (sıcaklık sapması) fark olabilir. Bu fark küçük, ama ölçülmedi.
- **Basınçlı kabin:** Spec'in istediği uyarı `baro.html` sayfasına eklendi. Telefonun basıncı kabin basıncıdır, bu değer irtifa göstergesi olarak kullanılmamalıdır.

## Açık kararlar

- Native barometre için Apple geliştirici üyeliği alınıp alınmayacağı. Bu karar olmadan spec'in bu maddesi tamamlanamaz.
- Basınç değerinin nereden alınacağı: elle giriş mi, yoksa Kestirmeler üzerinden otomatik mi? Otomatik yol Kestirmeler uygulamasını gerektirir ve doğrulanmamış kaynak olarak kalır.

## Sonraki adım

**Karar:** Elle giriş ile devam edilecek. Apple geliştirici üyeliği şu an alınmıyor, native barometre ertelendi. Stage 6 bu kapsamla kapatıldı. Spec'in "anlık atmosfer basıncı" maddesi, native barometre eklenene kadar açık kalır.
