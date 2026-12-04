# Görsel arayüz tasarımı (Stage 3)

Bu belge spec'in 3. aşamasıdır. Kaynak: spec bölüm 3, 4, 5 ve 10. Önizleme dosyası: `design/preview.html`.

## 1. Genel kurallar

- **Zemin:** siyah (`#000`). Gece modunda aynı, gündüz modunda koyu gri zemin denenebilir (karar bekliyor).
- **Renkler:** turuncu ana çerçeve ve göstergeler, beyaz rakamlar, mavi heading kutusu.
- **Kontrast:** yüksek. Rakamlar büyük ve okunabilir olmalı.
- **Yönler:** yatay ve dikey destek.
- **Tam ekran** ve **ekranın kapanmasını önleme** (Wake Lock, Stage 9 öncesi değerlendirilecek).
- **Dil:** Türkçe ve İngilizce. Havacılık kısaltmaları (HDG, TRK, GS, BARO ALT) iki dilde de aynı kalır.

## 2. Veri yokken görünüm (kural)

Hiçbir ölçüm yoksa sayı yerine "—" yazılır. Durum etiketi ölçümün yanında gösterilir (kullanılabilir, veri yok, veri kesildi, desteklenmiyor). Sahte veya örnek değer hiçbir ekranda gösterilmez (spec bölüm 12).

## 3. Ekranlar

### PFD (Primary Flight Display)
Spec sırası: yapay ufuk, pitch, roll, GS (kt), BARO ALT (ft), GPS ALT (ft), VSI (ft/min), G, HDG, TRK, Local, Zulu.

### HSI (Pusula)
- Dış kadran 360° döner. N, E, S, W işaretli.
- Her 30°'de sayısal derece, her 10°'de ara işaret.
- Derece rakamları merkezden çıkan 30°'lik ışınlara paralel.
- Mavi kutu anlık heading değerini gösterir.
- Merkezde büyük HDG değeri.
- Alt satır: L (Local) ve Z (Zulu) yan yana.
- En altta barometrik irtifa, birim rakamın yanında (örn. `10,560 ft`).
- Manyetik heading, gerçek heading ve GPS track ayrı gösterilir.

### Diğer ekranlar
NAV, E6B, BARO, CLOCK, LOG ve SETTINGS bu aşamada yalnızca menüde yer alır. Tasarımları ilgili aşamalarda yapılır.

## 4. Ana menü

`PFD | HSI | NAV | E6B | BARO | CLOCK | LOG | SETTINGS`

Mobilde alt sekme çubuğu olarak gösterilir. Geçişler hızlı olmalı (spec bölüm 10).

## 5. Açık kararlar

- Gündüz modunun renkleri (koyu gri mi, beyaz mı?).
- Dil seçimi nerede yapılacak (SETTINGS mi, ilk açılış mı?).
- HSI dış kadranının boyutu ve dokunma davranışı.
