# Sistem mimarisi (Stage 2 taslağı)

Bu belge spec'in 2. aşamasını karşılar: sistemin nasıl parçalara ayrılacağını ve parçaların nasıl konuşacağını tanımlar. Henüz kodlama aşaması değil. Her karar, Stage 1 sonuçlarıyla birlikte okunmalıdır.

## 1. Kapsam

Uçuş bilgisayarı üç ana katmandan oluşur:

- **Sensör katmanı:** ham veriyi okur ve her değere durum ekler.
- **Hesaplama katmanı:** E6B, navigasyon ve basınç hesapları. Saf fonksiyonlardır, tarayıcıya bağlı değildir.
- **Arayüz katmanı:** PFD, HSI, NAV, E6B, BARO, CLOCK, LOG ve SETTINGS ekranları.

Simülasyon verisi ayrı bir kaynak olarak tutulur. Gerçek sensör verisiyle asla birleştirilmez (spec, bölüm 12).

## 2. Katmanlar ve veri akışı

```
[Sensörler] → [Sensör adaptörleri] → [Ölçüm deposu] → [Hesaplama] → [Ekranlar]
                                           ↓
                                       [Uçuş kaydı]
```

- **Sensör adaptörleri:** Her sensör için ayrı bir modül. Web'de DeviceOrientation, DeviceMotion ve Geolocation; barometre için native köprü (ileride).
- **Ölçüm deposu:** Her değer `{ değer, birim, zaman damgası, durum }` biçiminde tutulur. Ekranlar bu depoyu okur, sensörleri doğrudan okumaz.
- **Hesaplama:** Ölçüm deposundan girdi alır, sonuç döndürür. Birim dönüşümleri burada yapılır.
- **Ekranlar:** Yalnızca depo ve hesaplama sonuçlarını gösterir.
- **Uçuş kaydı:** Spec'teki alanları zaman damgasıyla yazar; CSV, JSON ve GPX dışa aktarımı bu katmanda yapılır.

## 3. Durum modeli

Her ölçümün durumu şu değerlerden biridir (mevcut `src/probe.js` ile uyumlu):

| Durum | Anlamı |
|-------|--------|
| kullanılabilir | Son olaylar taze, değer geçerli |
| izin gerekli | İzin istenmemiş |
| izin verilmedi | Kullanıcı reddetti |
| veri yok | İzin var ama hiç olay gelmedi |
| veri kesildi | Olaylar geliyordu, şimdi gelmiyor |
| desteklenmiyor | Bu tarayıcı API'yi sunmuyor |
| henüz denenmedi | Başlatılmadı |

Kural: "veri kesildi" durumundaki bir değer canlı veri gibi gösterilmez. Ekranda işaretlenir.

## 4. Kararlar

1. **PWA öncelikli.** Stage 1, Safari üzerinden erişilebilen sensörleri ölçtü. Pusula, ivmeölçer/jiroskop ve GPS çalışıyor.
2. **Barometre native köprüye bırakıldı.** Safari barometre API'si sunmuyor. Spec, barometre için CMAltimeter kullanılmasını istiyor. Bu, Apple geliştirici üyeliği ve Xcode gerektirir. Üyelik şu an kapsam dışı.
3. **GPS irtifası barometrik irtifanın yerine geçmez.** Spec bunu açıkça yasaklar. Ekranlarda iki değer ayrı gösterilir.
4. **Üçüncü taraf kaynakların değerleri doğrulanmış sayılmaz.** Actions gibi kestirmelerden gelen değerler, bağımsız karşılaştırma yapılana kadar "doğrulanmadı" olarak işaretlenir.
5. **Simülasyon modu ayrı bir veri kaynağıdır.** Gerçek sensör modunda hiçbir simülasyon değeri gösterilmez.

## 5. Açık sorular

- **Hedef cihaz (çözüldü):** Test telefonu iPhone 17, iOS 26.7.1. Spec ile uyumlu. Stage 1 tanılama dosyasındaki "iOS 18_7" yazısı Safari'nin sabit gösterdiği user-agent değeridir, gerçek sürüm değildir.
- **Barometre çözümü:** Native köprü için üyelik mi, başka bir yol mu?
- **Sensör füzyonu:** Yapay ufuk ve dikey hız filtresi için yöntem henüz seçilmedi. Bu, Stage 7 ve 10 öncesinde karara bağlanacak.
- **Sertifika uyarısı:** Spec, uygulamanın sertifikalı gösterge yerine geçmediğini belirtmeyi istiyor. Uygulamaya bu uyarı eklenmeli.

## 6. Planlanan dosya yapısı

Mevcut: `src/probe.js`, `src/app.js`, `sw.js`, `manifest.json`, `test/probe.test.js`.

Planlanan (kod yazılmadan):

- `src/sensors/` — sensör adaptörleri ve ölçüm deposu
- `src/calc/` — saf hesaplama fonksiyonları (E6B, basınç, navigasyon)
- `src/instruments/` — ekran bileşenleri
- `src/sim/` — simülasyon kaynağı (gerçek veriden ayrı)
- `src/log/` — kayıt ve dışa aktarım

## 7. Doğrulama

Bu belgedeki her karar bir test ile desteklenmeden "çalışıyor" olarak raporlanmaz. Stage 2 için beklenen çıktı yalnızca bu belgedir; hiçbir özellik doğrulanmış sayılmaz.
