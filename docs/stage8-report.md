# Stage 8 — NAV (navigasyon) raporu

## Kapsam
- Konum GPS'ten alınır (`watchPosition`, yüksek doğruluk).
- Waypoint (WP) mevcut konumdan veya elle girilen enlem/boylamdan eklenir; liste tarayıcıda (`localStorage`) saklanır.
- Seçili WP için: mesafe (NM, büyük daire), BRG (gerçek başlık), DTK (hedef yolu), GS (GPS hızı), ETE (dk), ETA (yerel ve UTC).
- Basit çizim: kuzey yukarı, konum ve WP'ler. Harita altlığı yok (Stage 11'de çevrim dışı harita).

## Dosyalar
- `src/nav.js` — saf matematik: `distanceNm` (haversine, R = 3440.065 NM), `bearingDeg`, `eteHours`, `etaFrom`, `desiredTrackDeg`. Eksik girdide `null`.
- `test/nav.test.js` — 6 birim testi.
- `nav.html` — arayüz.

## Testler
- `node --test test/nav.test.js`: 6/6 geçti.
- Chrome (headless, sahte konum 41,0 / 29,0; WP 41,5 / 29,0):
  - Hedef WP1 eklendi, liste 1 öğe.
  - Mesafe 30,0 NM (0,5° enlem = 30 NM ile tutarlı).
  - BRG 0° (kuzey) doğru.
  - Konsol hatası yok.
  - GS/ETE/ETA sahte konumda hız bilgisi olmadığı için `—`; beklenen davranış.

## Açık (gerçek cihazda doğrulanacak)
- Yürüyüş/araç hareketinde GS, ETE ve ETA değerlerinin gelmesi.
- DTK'nın ardışık waypoint'ler arasında doğru hesaplanması (ilk WP'de önceki nokta olarak mevcut konum kullanılır).
- GPS hız değeri düşük hızda gürültülü olabilir; ETE bu yüzden kabaca bir tahmindir.

## Tasarım kararları
- Waypoint verisi tarayıcıda; sunucu yok, hesap yok.
- ETA hem yerel saat hem UTC olarak gösterilir (havacılık kullanımı için).
- DTK, ilk WP için mevcut konumdan, sonrakiler için önceki WP'den hesaplanır.
