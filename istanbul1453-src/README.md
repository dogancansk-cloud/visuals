# İstanbul 1453

Fetihten hemen önceki şehir (Mart 1453) + "Kuşatma" düğmesiyle Nisan–Mayıs 1453 düzeni. Yayın klasörü: `../istanbul1453/` (derleme yok; düz ES modülleri).
Görünüm ve kumanda İstanbul 3D v2 ile aynı; three.js ve OrbitControls `../istanbul3d-v2/lib/` içinden yüklenir (kopyası yok).
Koordinat kökeni v2 ile aynı (28.979 D, 41.0235 K; x doğu, z güney, metre). Alan: x −6300…8300, z −7900…5800 (Rumeli ve Anadolu Hisarı dahil).

## Veri hattı

`tools/build_1453.py` → `../istanbul1453/data/` (≈20 sn; `--notex` zemin dokularını atlar)

- `tools/geo1453.py`: ölçüler, sur hatları, arazi. Ham yükseklik `raw/dem1453.npz` (Copernicus GLO-30, Mac'teki dört karodan kesildi:
  `~/Developer/ist3d_osm/out1453/prep1453.py`). Bugünkü su maskesi v2 arazisinden alınır, sonra 1453 kıyısına çevrilir:
  Marmara surunun önü deniz (Yenikapı dolgusu, sahil yolu yok), Haliç surunun önünde ~40 m şerit, Galata kıyısı, alçak dolgu alanları
  (Dolmabahçe koyu, Kasımpaşa, Haydarpaşa, Üsküdar, Tophane–Kabataş, Kadıköy) kutu listesiyle denize çevrilir.
- Sur hatları (`LAND`, `BLACH`, `MARMARA`, `GH`, `GAL_LAND`, `GAL_SEA`, `MOLES`): kara surları ve Blakhernai OSM + v2 `walls.json`;
  Marmara suru OSM parçaları + kıyı demiryolunun ~30 m denize doğrusu; Haliç suru T5 tramvay hattının ~50 m içerisi; Galata elle (yaklaşık).
  Ham OSM / demiryolu çıkarımı: `raw/osm_sur.json`.
- `tools/places1453.py`: bütün yerler, adlar (1453 adı + bugünkü ad), bilgi kartı metinleri, model ölçüleri. `q=1` → kartta "doğrulanmadı".
  `s`: 0 her iki görünüm, 1 yalnız kuşatma. Yeni yer / metin düzeltmesi buradan yapılır, sonra `build_1453.py` çalıştırılır.
- Evler: ızgara yok. Yoğunluk lekeleri (`B` listesi: x, z, yarıçap, yoğunluk, tür) içinde eğrilen sokaklar araziye uyarak büyür (`grow`), birbirine bağlanır
  ya da çıkmaz olarak biter (≈1.900 sokak, ≈118 km); evler sokak boyunca düzensiz aralık, çekme ve açıyla dizilir, bir bölümünün arkasında avlu ek yapısı var.
  Ana yollar da sokak ağının parçası. ≈10,6 bin ev. Dayanak: geç Bizans kentlerinde düzensiz, çıkmazlı sokaklar ve avluya dönük evler (Pergamon, Mystras;
  A. Berger, "Streets and Public Spaces in Constantinople", DOP 54). Tek tek yerler temsilî.
- Zemin: 60 m aralıklı parseller (tarla, nadas, bağ, meyvelik, bostan, mera, orman, çalılık, yıkıntı, çayır); `ground.jpg` (bütün alan, 7 m/px),
  `ground_c.jpg` (şehir çekirdeği, 1,66 m/px). Lykos deresi ve gemilerin kızak yolu arazi üstünde en ucuz yol (Dijkstra) ile bulunur.
- Çıktılar: `terrain.bin` (585×549, dm), `houses.bin` (7×int16), `trees.bin`, `tents.bin` (4×int16), `city.json` (surlar, yerler, kızak, siper hattı).

## İstemci (`../istanbul1453/src/`)

- `main.js`: sahne, arazi (çekirdek 25 m, dışı 50 m; `CORE`), deniz, evler, ağaçlar, etiketler, bilgi kartı, kuşatma düğmesi.
  `?cam=px,py,pz,tx,ty,tz`, `?mod=kusatma`, `?shadow=0`, `?sat=1`.
- `sur.js`: surlar (iç sur + dış sur + hendek duvarları, burçlar, kapı kuleleri, dendanlar yalnız yakından).
- `yapi.js`: anıtlar (`places` → tür: ayasofya, kilise [cross / bazilika / hac5 / uclu / sekiz], manastir, hipodrom, sutun, kemer, saray, sarnic, kule, altinkapi, hisar).
- `kusatma.js`: çadırlar, otağ, toplar, siper hattı, kızak yolu + gemiler, Haliç köprüsü, zincir, donanmalar; kuşatma öncesinde ticaret gemileri.
- `notes.js`: v2'deki "Hata bildir" sisteminin aynısı (IndexedDB adı `ist1453_notes`; dosya adı `istanbul1453-notlari-…html`). Kuşatma durumu notta `hour` alanında saklanır.
- `kit.js`: v2'deki geometri yardımcılarının kopyası.
- `agaclar.js`: v2'deki ağaç biçimlerinin kopyası (gövdeli; yakından ayrıntılı, uzaktan sekiz yüzlü). `main.js` paleti bahara çevirir ve beşinci tür ekler
  (meyve / zeytin). `trees.bin` türleri: 0 yapraklı (bir bölümü fıstık çamı), 1 servi / çam, 2 meyvelik.
- Zemin ayrıntısı: arazi malzemesine iki ölçekte tekrarlayan ince doku çarpılır (`detail`, dosya yok; tarayıcıda üretilir).
- "Yerler" listesi (bölgelere göre; dokununca oraya gider, kartını açar, kuşatma yeriyse kuşatmayı açar) ve ⌂ başlangıç görünümü düğmesi.

Önbellek: `.js` ya da `data/` değişince `index.html` ve `main.js` içindeki `?v=…` / `DV` artırılır.

## Bilinen sınırlar / açık işler

- Bilgi kartı metinleri taslak; Doğancan'ın onayı ve kaynak denetimi bekliyor ("Kaynaklar" sayfasında yazılı).
- Deniz surlarının ve Galata surlarının hattı yaklaşık; deniz surlarında kapılar tek tek modellenmedi.
- Kıyı çizgisi yaklaşık (dolgu alanları kural + kutu listesiyle kaldırıldı). Kontoskalion havuzunun biçimi temsilî; Kadırga (Sophia) limanı ayrıca gösterilmedi.
- Evler, sokaklar, tarlalar, ağaçlar, çadırlar, gemiler temsilî (1453 sokak dokusunun planı bilinmiyor). Anıt modelleri sade kütleler; Ayasofya, Havariyyun, Blakhernai elden geçirilebilir.
- Dış bölgenin zemin dokusu kaba (7 m/px): hisarlara yakından bakınca bulanık.
- Telefon ölçümü yapılmadı (başsız tarayıcıda kare başına ≈450–650 bin üçgen; toplam ≈850 bin).
- İngilizce metin yok.
