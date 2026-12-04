# Stage 10 — Uçuş kaydı raporu

## Kapsam
- GPS'ten kayıt: zaman, enlem, boylam, GPS irtifası, yer hızı, rota.
- Kayıt sırası zamana göre tutulur; aynı zamanlı veya geriye giden nokta eklenmez.
- Dışa aktarım: CSV, JSON, GPX (1.1, track; irtifa metre cinsinden).
- Özet: nokta sayısı, süre (dk), toplam mesafe (NM, haversine), maksimum GS.

## Dosyalar
- `src/log.js`: saf mantık (`normalize`, `append`, `toCSV`, `toJSON`, `toGPX`, `summary`).
- `test/log.test.js`: 7 birim testi.
- `log.html`: kayıt arayüzü ve indirme düğmeleri.

## Testler
- `npm test`: 48/48 geçti (tüm test dosyaları).
- Chrome (headless), sahte konumla 3 nokta (enlem 41,00 → 41,01 → 41,02):
  - 3 nokta kaydedildi, mesafe 1,2 NM (0,02° enlem ≈ 1,2 NM, beklenen değerle uyumlu).
  - GPX dosyası indirildi; trkpt ve zaman damgaları doğru.
  - Konsol hatası yok.

## Test altyapısı düzeltmesi
- `package.json` içindeki `test` betiği yalnızca `probe.test.js` çalıştırıyordu ve Stage 9 commit'inde `node --test test/` klasör komutu başarısız olmuştu. Betik artık `node --test test/*.test.js` ile tüm test dosyalarını çalıştırıyor.

## Açık / sınırlar
- Kayıt sayfa açıkken çalışır. Telefon kilitlenirse veya sayfa arka plana geçerse kayıt durabilir; gerçek uçuşta test edilmeli.
- Kayıt yalnızca tarayıcı belleğinde tutulur; sayfa kapanırsa kaybolur. Kalıcı saklama (`localStorage`/IndexedDB) sonraki iterasyonda değerlendirilecek.
- Barometrik irtifa ve IAS bu aşamada boş (`null`) bırakılır; elle giriş değerleri kayda henüz bağlı değil.
- iOS Safari'de indirme davranışı (dosyanın nereye kaydedildiği) gerçek cihazda kontrol edilmeli.
- Service worker önbelleği henüz yeni sayfaları kapsamıyor (Stage 11).
