# Tarih boyunca İstanbul (İstanbul zaman haritası) — kaynak

Yayın klasörü: `../istanbul-zaman/` (elle düzenlenmez; veri dosyaları buradaki araçlarla üretilir, `src/` altındaki JS dosyaları elle yazılır).

## Ne yapar

Sitedeki üç İstanbul haritasının (1453, 1786, bugünkü 3D v2) verisini tek bir yıl çubuğunda birleştirir: MÖ 6500 → 2026, 20 dönem.
Efes zaman haritasının motoru uyarlandı (`efes/src/main.js` → `istanbul-zaman/src/main.js`).

| Katman | Nereden | Nasıl |
|---|---|---|
| Arazi | v2 arazisi + 1453 haritasının DEM'i (doğu şeridi) | `zgeo.py: terrain_base` |
| Kıyı (12 farklı kıyı, 17 anahtar yıl) | bugün: v2; 1786: Kauffer; 1453: 1453 haritası; öncesi: elle çizilen liman koyları; MÖ 6500: kıyı denize doğru kaydırıldı | `zkiyi.py` |
| Büyük anıtlar (169 kayıt, 109 kart) | bugün ayakta olanlar: v2 sahnesinden kesilen modeller (`kur: 'hazir'`); yok olanlar: `src/yapi.js` ve `src/yapi2.js` kalıpları (Eyüp, Piyale Paşa ve Atik Valide camileri de kalıptan) | `zmodel.py`, `src/yapilar.js` |
| Küçük yapılar | v2'deki elle modellenmiş medrese / han / hamam / saray / kışla ve 19.–21. yy yapıları (yk.bin: geometri + yapım yılı); otomatik üretilmiş mahalle camileri ve kiliseler (kucuk.json: yer + yıl, tarayıcıda kalıptan kurulur) | `zmodel.py` |
| Sıradan evler (yaklaşık 287 bin) | yerler: 1453 haritası, Kauffer 1786, v2 + Overture (doğu şeridi); **ömürler modellendi** | `zev.py` |
| Metinler | elle | `src/veri.js` |

## Neyin dayanağı var, ne tahmin

- **Yerleşik:** ayakta olan anıtların yeri / biçimi; büyük yapıların yapım-yıkım yılları (genel bilgi; bu çalışmada tek tek kaynakla karşılaştırılmadı — karşılaştırılanlar: Yenikapı [Algan vd. 2011], Theodosios Limanı, Valens Su Kemeri, Çemberlitaş, Kız Kulesi [Wikipedia]).
- **Yaklaşık / tahmini:** MÖ 6500 kıyısı (deniz ≈ 15 m alçak kabulüyle kaydırma: Marmara ≈ 420 m, Boğaz ≈ 110 m, Haliç ≈ 205 m); Byzantion, Severus ve Konstantinos sur çizgileri (`zev.py: BYZ_SUR, SEV_SUR, KON_SUR`); liman koylarının biçimi (`zkiyi.py: THEO, JUL, PROS, NEO`); yok olmuş yapıların görünüşü; Khalkedon, Khrysopolis, tiyatro, Kynegion, Zeuksippos, Nea, Mangana, Hodegon, San Francesco'nun yeri.
- **Modellendi (kaynak değil):** her evin var olduğu yıllar — semt merkezi tabloları (`OSM_C`, `MOD_C`), Bizans doluluk eğrisi (`OCC`), yangın çokgenleri (`YANGIN_BIZ`, `YANGIN_OSM`), sonraki yapının öncekinin yerini alması.
- **Küçük yapıların yılı:** `zmodel.py` içindeki tablolar (`YAD`, `NOKTA_AD`, `BILINEN`) + 1786 tablosu (`istanbul1786-src/tools/montab.py`); yılı bulunamayanlar semtin gelişimine göre tahmin edilir ve kartında "tahmini tarih" yazar (kesinlik 2).

## Görünüm ve zaman geçişi (2. sürüm)

- `src/gorunum.js` — ışık, gökyüzü, su, taş ve kurşun yüzeyler; üç dönem için ev cephesi (Bizans: tuğla / sıva, kemerli pencere; Osmanlı: ahşap kaplama, kafes, cumba; modern: kâgir ve apartman) gölgelendiricide çizilir.
- `src/gecis.js` — yıl değişirken evler ve anıtlar yerden yükselir, yıkılanlar tozla çöker, yangın yıllarında (`main.js: YANGIN_YIL`) alev ve duman çıkar. **Kamera kendiliğinden hiç oynamaz** (Doğancan'ın kararı). `?anim=0` ya da işletim sistemindeki "hareketi azalt" ayarı geçişleri kapatır.
- `src/yapi2.js` — kilise, saray, cami, sur, kışla, köy, sütun, kapı ve kule kalıplarının ayrıntılı sürümü; `yapi.js`'teki aynı adlı kalıbın yerini alır.
- Kıyıdaki tepelerin yüksekliği: `main.js: hOf` ve arazi gölgelendiricisindeki `0.18 + d * (0.2 + d * 0.0024)` birlikte değiştirilir.
- Haliç suru 439–1261 arasında eski limanların gerisinden (`zmeta.py: halic0`), sonra bugünkü bilinen hattan geçer; ilk hat tahminidir.
- Yeri o yılın haritasında denize ya da surun üstüne düşen küçük camiler en yakın karaya alınır (`zev.py`, en çok 130 m; Eyüp'te bir kıyı türbesi `zmodel.py: KAYDIR` ile 115 m).
- `zmodel.py: SIL`, `kiymik` — hazır modellerin içinde kalmış komşu bina parçaları atılır; `renkDuzelt` kurşun ve kiremit renklerini yaklaştırır.

## Üretim

```
sh istanbul-zaman-src/tools/yap.sh
```

Sıra ve her adımın çıktısı `tools/yap.sh` içinde yazılı. Ara dosyalar (`ZGEN`, varsayılan `/home/claude/work/gen`) ve v2 dökümü (`ZDUMP`, ≈ 60 MB) depoya girmez.

- `tools/v2_dump.mjs` — v2 haritasını başsız tarayıcıda açar, kamerayı gezdirip bütün elle / otomatik modelleri dünya koordinatında döker. v2 değişince yeniden çalıştırılır.
- `ham/dogu.bin` — haritanın doğu şeridi (x > 6400 m: Kandilli, Anadolu Hisarı, Çamlıca, Fikirtepe) için Overture binaları (sürüm 2026-11-18.0). `tools/dogu_indir.sh` + `tools/dogu_hazirla.py` ile Mac'te üretildi (`~/Developer/ist3d_osm/east/`).
- `tools/zkur.mjs` — `yapilar.js`'teki her yapıyı kurar; hata, eksik model ya da etiket varsa yazar. `yapilar.js` değişince çalıştırılır.
- `tools/film.mjs` — bir dönem geçişini kare kare çeker.
- `tools/shot.mjs`, `tools/shots.mjs` (`SADE_FOTO=1`: arayüzsüz) — ekran görüntüsüyle doğrulama (yerel sunucu: `python3 -m http.server 8765`, depo kökünde).

## Veri dosyaları (`istanbul-zaman/data/`)

`.binz` = gzip'li ikili (sunucu `.bin` dosyalarını sıkıştırmadan yolladığı için; tarayıcıda `src/ac.js` açar — `DecompressionStream`, yoksa içindeki küçük inflate).

| Dosya | İçerik |
|---|---|
| `meta.json` | ızgara, kıyı anahtar yılları, paletler, dönem yılları, hazır model dizini, sur çizgileri |
| `arazi.binz` | 585 × 549 düğüm, int16 dm |
| `kiyi.binz` | 12 kıyı için kıyıya işaretli uzaklık (int8, karekök sıkıştırmalı, bir öncekinden fark) |
| `kent.binz` | 20 dönem × 50 m ızgara yerleşim yoğunluğu (arazi rengini soldurur) |
| `ev_biz / ev_osm / ev_mod.binz` | ev kayıtları, 26 bayt: x, z (0,25 m), en, boy, yükseklik (dm), açı, duvar, çatı, 3 × [doğum, ölüm] yılı |
| `model_a…d.binz` | hazır modeller: int16 köşe (0,05 m), u8 renk, i8 normal, dizin; bölüm etiketleri (ör. minareler `m0…`) meta.json'da |
| `yk.binz`, `yk.json` | küçük yapılar: karolara bölünmüş geometri + köşe başına yapım yılı; seçim listesi |
| `kucuk.json` | kalıptan kurulan mahalle camileri / kiliseler: `[tür, x, z, açı, genişlik, yıl, son, ad, kesinlik]` |

## Sürüm notu

- Değişen JS için `index.html` ve `src/*.js` içindeki `?v=` sayısı, veri için `main.js` içindeki `DV` artırılır.
- Yeni yapı eklemek: `src/yapilar.js`'e satır + `src/veri.js`'te `GRUP` kartı; sonra `node tools/zkur.mjs` (hata denetimi) ve gerekiyorsa `zengel.py` + `zev.py` + `zpaket.py` (evler yapının yerinden çekilsin).
