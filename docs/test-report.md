# Genel test raporu (Stage 1–12)

Tarih: 2026-12-04. Ortam: Node 22, headless Chrome (sahte sensör/konum).

## Sonuç özeti
| Alan | Sonuç |
|---|---|
| Birim + doğruluk testleri (`npm test`) | 67/67 geçti |
| Test Merkezi otomatik testleri (tarayıcıda) | 15/15 geçti |
| 8 sayfa çevrim dışı açılış | 8/8 hatasız |
| NAV sayfası (sahte konum, WP) | Geçti: 30,0 NM, BRG 0° |
| E6B sayfası | Geçti: HDG 348°, GS 98 kt, DA 1200 ft |
| LOG sayfası (3 nokta, GPX indirme) | Geçti: 1,2 NM, GPX geçerli |

## Aşama durumu
| Aşama | Durum | Not |
|---|---|---|
| 1 Sensör erişimi | Tamam | Pusula, ivme, GPS çalışıyor; barometre Safari'de yok |
| 4 HSI | Tamam, telefonda doğrulandı | Pusula uygulamasıyla aynı |
| 5 GPS | Kod tamam | Açık hava hız/rota telefonda doğrulanmadı |
| 6 Barometre | Elle giriş | Sensör yok; METAR ile doğrulanmadı |
| 7 PFD | Tamam, telefonda doğrulandı | Pitch/roll yönü düzeltildi |
| 8 NAV | Kod + sahte konum testi | GS/ETE/ETA gerçek hareketle doğrulanmadı |
| 9 E6B | Tamam | Masa üstü hesapla uyumlu |
| 10 LOG | Tamam | Kilit ekranında kayıt devamı bilinmiyor |
| 11 Çevrim dışı | Tamam (masaüstü Chrome) | iOS ana ekran davranışı doğrulanmadı |
| 12 Doğruluk | Tamam | ISA, mesafe, başlık, tutum |

## Telefonda doğrulanması kalanlar
GPS hız/rota, barometre+METAR, NAV hareketli test, LOG kilit ekranı, uçak modunda açılış. Hepsi `tests.html` içinde "Elle kontroller" bölümünde.

## Bilinen sınırlar
- Safari barometre sensörüne erişemez; irtifa elle QNH ile hesaplanır.
- Basınçlı kabinde barometrik irtifa yanıltır; uyarı Stage 6'da var.
- Harita altlığı yok.
- Kayıt sayfa arka plana geçerse durabilir.
- Bu uygulama resmi uçuş aleti değildir; yalnızca yardımcı bilgi verir.
