# İstanbul 3D v2
Sıfırdan yazılan harita. Yayın klasörü: `../istanbul3d-v2/` (derleme yok; düz ES modülleri).
- `tools/build_data.py <ham_veri> <çıktı>`: Overture (binalar, yollar, arazi kullanımı) + Copernicus DEM GLO-30 -> `data/`
- `../istanbul3d-v2/src/main.js`: sahne, arazi, deniz, ağaçlar, parça yöneticisi (yakın: tam ayrıntı, uzak: sade)
- `../istanbul3d-v2/src/worker.js`: bina ve yol geometrisi (işçi)
- Ham veri Mac'te: `~/Developer/ist3d_osm` ve `~/istanbul3d_osm`
Sıradaki: simge yapılar (v1'den aktarım), etiketler + bilgi sayfaları, gölge, vapurlar.

## Bina yükseklikleri (GlobalBuildingAtlas)
`gba_heights.json`: GBA.LoD1 (Zhu ve ark. 2025, CC BY-NC 4.0 — ticari kullanılamaz) yüksekliklerinin OSM yol kimliğiyle
Overture binalarına eşlenmiş hâli. Mac'te `~/Developer/ist3d_osm/gba_match.py` üretir. Öncelik: Overture ölçümü/kat sayısı →
GBA → eski harita → çevre ortancası.

## Simge yapılar (tools/bake_landmarks)
Eski haritadaki (istanbul3d/) simge yapı modelleri tarayıcıda sahneden okunup `istanbul3d-v2/data/lm/` altına pişirilir:
`s1.py` (bütün alınan modeller + eski arazi) → `s2.py` (bölge maskesi, `tools/lm_skip.json`: yerine model gelen sıradan binalar)
→ `s3.py` (maskenin içindeki eski gövdeler) → `s4.py` (yeni araziye oturt, kaynak yap, 1 km'lik karolara yaz).
Sonra `build_data.py` yeniden çalıştırılır ki atlanacak binalar düşsün.

## Dolmabahçe Sarayı (elle modellenir)
`../istanbul3d-v2/src/dolmabahce.js`, `../dolmabahce/` sayfasının yapı kodunu az ayrıntıyla (q = 1, ≈107 bin üçgen) çalıştırır; dokuların yerine ortalama renkler konur.
Saray, kapılar, köşkler, bahçeler, rıhtım ve parmaklık oradan gelir; `yapilar.js` listesinde `dolmabahce` adıyla durur. Saat kulesi ve cami haritanın kendi modelleridir.
Yapıyı değiştirmek için `dolmabahce/src` değişir; ardından hem sayfanın hem `istanbul3d-v2/src/dolmabahce.js` içindeki `?v=` sürümleri artırılır.
Eski blok listesi (`dolmaPlan()`), `tarihi2.js` içindeki kapılar (`buildDolmaKapilar`) ve `taksim2.js` içindeki Resim Müzesi kütlesi kalktı.
Veri iki adımda düzelir, sıra önemlidir: `tools/dolmabahce_patch.py` (eski araç; artık saklı `dolmabahce_plan.json` ile çalışır, eski pişirilmiş sarayı ve kuleyi `data/lm`'den siler),
sonra `tools/dolmabahce2_patch.py` (saray içini 1,6 m'ye, caddeyi gerçek kotuna indirir; saray sınırındaki kutuları, yaya yollarını ve yapı içinde kalan ağaçları çıkarır;
bahçe çizgilerini `data/yapi.json` → `dolma` içine yazar). Yinelenebilir; özgün arazi `tools/dolmabahce2_terrain0.json` içinde saklıdır, silinmemeli.
`build_data.py` ya da `bake_landmarks` yeniden çalıştırılırsa ikisi de yeniden çalıştırılmalı. Veri değişince `main.js` içindeki `DV` sürümü artırılır.
`istanbul-zaman-src` araçları sarayı eski ağ adlarıyla (`dolmabahce`, `y-dolmakapi`) arar; döküm yenilenirse yeni ad `y-dolmabahce` olur.
Sürüş v2 oyunu kendi veri kopyasını kullanır; oradaki saray ayrı (eski kütle model).
Önbellek: site `.js` dosyalarını tarayıcıda 4 saat tutar. `main.js` değişince `index.html` içindeki `main.js?v=...` artırılır;
`dolmabahce.js` (ya da `worker.js`, `notes.js`) değişince onu çağıran satıra da `?v=...` eklenip artırılır.

## Sürüş v2 oyunundan aktarılan yapılar (tools/merge_drive_lm.py)
Oyunda yeniden kurulan modeller (421 cami, 70 kilise, 9 büyük cami, Bizans kiliseleri, Bozdoğan Kemeri, Taksim Anıtı, gerçek yerindeki
Ortaköy Camii, Dolmabahçe / Kadırga / Azapkapı camileri) `istanbul3d-drive-v2/data/lm` karolarından haritaya kopyalanır (karo no >= 400, ≈555 bin üçgen).
- `data/lm/index.json`: `tiles` = eski pişirilmiş karolar (yerine yenisi gelen parçalar silinmiş), `extra` = aktarılan karolar.
  Oyunun `prep.mjs`'i yalnız `tiles` listesini kaynak alır; `extra`'yı okumaz.
- Aktarılan modellerde yüz yönleri karışık olduğu için iki yüzlü malzemeyle çizilir (`lmMat2`).
- Karolar artık gerektikçe yüklenir (kameraya en yakın önce; `lmPump`).
- Oyunda bir cami değişirse: oyun tarafında `prep.mjs`, sonra burada `merge_drive_lm.py` ve `dolmabahce_patch.py`, sonra `DV` sürümü.
- Dikkat (oyun tarafı): Dolmabahçe Sarayı ve saat kulesi artık `tiles` karolarında yok (haritada `src/dolmabahce.js` kuruyor).
  Oyun `prep.mjs`'i yeniden çalıştırılırsa saray oyunda kaybolur; oyunun kendi sarayını kurması ya da `dolmabahce.js` çıktısını alması gerekir.

## Selimiye Kışlası (elle model)

- Model: `istanbul3d-v2/src/selimiye.js` (≈10 bin üçgen, tarayıcıda kurulur). Yeri ve yönü OSM yol ağından çıkarıldı: merkez (3092, 1687), uzun kenar doğu-güneydoğuya 29,5° dönük, 267 × 188 m. Eski pişirilmiş model eksenlere paralel duruyordu (yanlış yön).
- Veri düzeltmesi: `tools/selimiye_patch.py` (yinelenebilir). Araziyi avlu kotuna (36 m) düzler, çevre binaların tabanını ve ağaçları yeni zemine oturtur, eski modeli `lm_9_5.bin` içinden çıkarır, etiketi taşır. Bölgenin özgün arazisi `tools/selimiye_terrain0.json` içinde saklıdır; silinmemeli.
- Ölçüler iki dosyada (`selimiye.js` içindeki `SELIM` ve `selimiye_patch.py` başı) aynı tutulmalı.
- Sürüş oyunu notu: kışla artık `lm/index.json` → `tiles` içinde değil; sürüş oyununun `prep.mjs` aracı yeniden çalıştırılırsa oyunda kışla da (saray gibi) kaybolur.

## Atatürk (Unkapanı) Köprüsü (elle model)

- Model `istanbul3d-v2/src/main.js` içinde (Galata Köprüsü bloğunun altında, ≈2,5 bin üçgen): dubalar üstünde yüzen çelik köprü, ortada tekne geçidi için hafif kambur, korkuluk, aydınlatma direkleri. Eksen OSM yol verisinden: (-948,5; -210) → (-1381,5; 55,5), genişlik 25 m.
- Bu eksendeki yol şeritleri veriden çıkarılır (`tools/kopru_el.json`, `yol_patch.py`; eski `HANDBR` listesi kalktı). Tabliyenin uç kotları (3,43 ve 1,78) bağlantı yollarının `data/ust.bin` içindeki kotlarıdır; `yol_patch.py` onları değiştirirse burada da değişmeli.
- `tools/ataturk_patch.py`: eski pişirilmiş köprü parçalarını (`lm_4_3`, `lm_5_3`) çıkarır; yinelenebilir.
- Galata Köprüsü'nün alt kat tenteleri zaten modelde var (`AWN`), bekleyen listeden düştü.

## Kız Kulesi (elle model) ve küçük temizlikler

- `istanbul3d-v2/src/kit.js`: elle modeller için ortak geometri yardımcıları (kutu, kırma çatı, kesik piramit, prizma, pencereli duvar). Yeni modeller bunu kullanır; `dolmabahce.js` ve `selimiye.js` kendi yardımcılarını taşır.
- (23 Aralık'ta kaldırıldı, yerine `models/bogaz.mjs`) `istanbul3d-v2/src/kizkulesi.js`: Kız Kulesi (≈570 üçgen): adacık ve rıhtım, iki katlı gövde, kule, ahşap balkon, kurşun külah, bayrak.
- `tools/landmark_cleanup.py` (yinelenebilir): eski Kız Kulesi modelini (`lm_8_4`) ve Şemsi Paşa Camii'ni içine alan düz kutuyu (`lm_8_3`, `lm_9_3`) çıkarır.
- Elle modellerin hepsi `main.js` içinde `lmTiles` listesine eklenir (uzaktayken gizlenir). `.js` dosyaları `?v=` ile çağrılır; biri değişince `main.js` içindeki `?v=` ve `index.html` içindeki `main.js?v=` birlikte artırılmalı.

## 18 Aralık: Topkapı, ışık, stadyum

- **Topkapı Sarayı** (`tools/topkapi_patch.py`, yinelenebilir): model yerinde ve ayrıntılı (Orta Kapı kuleleri, Adalet Kulesi, mutfak bacaları, Harem kubbeleri; avlu yolları OSM ile örtüşüyor). Sorun renkti: kurşun çatı ile gölgedeki duvar aynı griydi. Saray alanında (x 230–600, z 990–1420) çatı rengi (86,100,117) → (104,128,164), duvar rengi (246,237,214) → (252,232,190). Ayrıca Orta Kapı'nın 60 m önündeki 5 sıradan bina 4,6 m'ye indirildi (yükseklik verisi kapı kulelerinden etkilenmiş, 3 katlı ev gibi duruyorlardı).
- **Işık** (`src/main.js`): güneşin karşısından gölgesiz bir dolgu ışığı eklendi (`fill`, 0,55) ve gök ışığı 0,5 → 0,66 yapıldı. Amaç: kuzeye ve doğuya bakan cepheler koyu gri kalmasın. Bütün haritayı etkiler; geri almak için `fill` satırını silip HemisphereLight değerini ('#a58a6c', 0.5) yapmak yeter.
- **Beşiktaş Stadyumu**: `src/stadyum.js` (≈2,9 bin üçgen; sütunlu cephe, siyah-beyaz tribün, ortası açık çatı, çizgili saha). `tools/stadyum_patch.py`: dolu silindir binayı çıkarır, stadyumun içinde araziyi saha kotunun altına indirir.
- **Boğaz Köprüsü**: Anadolu kulesinin yerinde duran 60 m'lik pencereli sıradan bina çıkarıldı (`tools/landmark_cleanup.py` → `DROP` listesi).
- **Haydarpaşa ve Çırağan** (`tools/recolor_patch.py`, yinelenebilir): Haydarpaşa'nın simsiyah dik çatısı arduvaz mavisine çevrildi; Çırağan'ın krem düz çatıları mavimsi kurşun oldu (çatı üçgenlerinin köşeleri çoğaltılır, duvar rengi bozulmaz).
- **Çırağan Sarayı** elle modellendi: `src/ciragan.js` (≈3,1 bin üçgen; yer ve yön eski modelden: merkez (3050; -2206,3), kıyıya paralel 122 m). Eski model `lm_9_1` içinden `tools/landmark_cleanup.py` ile çıkarılır.
- **Sirkeci Garı** elle modellendi: `src/sirkeci.js` (≈2,2 bin üçgen; taban alanı veriden: merkez (-183; 915), doğu-batı 96 × 21 m; anıtsal cephe kuzeye bakar). Düz kutu bina `landmark_cleanup.py` → `DROP` ile çıkarılır; "Sirkeci Garı" etiketi eklendi.
- **Süzer Plaza** (stadyumun batısı): tek dev blok, kaide + ince kule olarak ikiye ayrıldı (`landmark_cleanup.py`).
- **Telefon yükü ölçümü** (18 Aralık, telefon ölçüsünde pencere 390 × 844; kare başına çizilen üçgen, gölge geçişi dahil): açılış 1,59 → 1,74 milyon (+%9), Sultanahmet 1,25 → 1,27 (+%2), Beşiktaş 0,91 → 0,89 (−%3), genel bakış 1,49 → 1,55 (+%4). Sahnedeki toplam üçgen 1,80 → 2,19 milyon (+%22); simge yapılar yaklaştıkça yüklendiği ve uzaktayken gizlendiği için kare başına yük az arttı. Ölçüm için `M.__renderer` açıldı (`renderer.info`). Gerçek kare hızı bu ortamda ölçülemiyor (ekran kartı yok).

## 18 Aralık (devam): site kartı, Kariye, Patrikhane

- **Site kartı:** `index.html` içindeki "İstanbul 3D Şehir Haritası" kartı eski haritayı (`istanbul3d/`) açıyordu; yeni haritanın kartı yoktu. Artık ilk kart `istanbul3d-v2/` ("v2 · yeni"), eski harita "(ilk sürüm)" kartı olarak duruyor. Doğancan'ın 18 Aralık notları eski haritadan alınmıştı.
- **Kariye:** sitedeki "Kariye · Yapı evreleri" sayfasının (`test/kariye_3d.html`) dış görünüm modeli haritaya aktarıldı. `tools/kariye_dump.mjs` sayfayı başsız tarayıcıda açıp son evreyi (1945–2024) döker; `tools/kariye_bake.py` sadeleştirip (≈18 bin üçgen) `lm_950_0.bin` olarak yazar, eski kubbeli genel modeli `lm_496_499` içinden çıkarır. Döküm dosyası (`kariye_dump.json`, 3,5 MB) depoda tutulmaz.
- **Fener Rum Patrikhanesi (Aya Yorgi):** `src/patrikhane.js` (≈440 üçgen): kubbesiz bazilika, beşik kiremit çatı, alınlıklı taş ön cephe, üç apsis, çan kulesi. Eski kubbeli genel model `landmark_cleanup.py` ile `lm_497_499` içinden çıkarılır (araç artık `extra` listesini de işler).
- Etiketler eklendi: Kariye, Fener Rum Patrikhanesi.

## 18 Aralık (gece): yeni haritadan gelen 14 not

Notlar yeni haritanın "Hata bildir" düğmesiyle alındı (`harita2-notlari-20261218-2109`). Yapılanlar:

- **Kariye'de çizgilenme (not 7):** pişirme sırasında üst üste binen düz çatı yüzeyleri (tuğla / taş) aynı kota düşüyordu.
  `tools/kariye_bake.py` küçük parçalarda köşe birleştirmeyi kapatır ve yukarı bakan düz yüzleri renge göre 5–10 cm kaldırır.
- **Üsküdar Mihrimah Sultan ve Şemsi Paşa (not 12, 13):** eski pişirilmiş karolarda yüz yönleri karışık olduğundan gövde ve kubbe
  görünmüyordu; bütün simge karoları artık iki yüzlü çizilir (`main.js`, `lmMat2`). Anadolu yakasındaki siyaha yakın kubbeler kurşun
  rengine çekildi (`tools/recolor_patch.py`).
- **Büyük düz çatılı binalar (not 2, 4, 5, 6, 14):** taban alanı 1100 m²'den büyük ya da 34 m'den yüksek düz çatılı binalar artık
  bej kutu değil: açık gri/beyaz cephe, 0,9 m parapet, içeri çekilmiş gri çatı ve 1–2 çatı kutusu (`worker.js`). Uzak pencere deseni
  tek renge ortalanır (kırıntılanma olmasın).
- **Yollar (not 1, 2):** Atatürk Bulvarı'nın Bozdoğan Kemeri altındaki iki kopuk parçası ve Yenikapı kıyı yolu bağlantıları eklendi
  (`tools/roads_patch.py`).
- **Surlar (not 9, 10):** eski düz bej kutular karolardan çıkarıldı (24.347 üçgen); sur verisi ilk haritadan `data/walls.json` olarak
  alındı ve `src/surlar.js` ile çalışma anında yeniden kuruluyor: taş + tuğla hatıllı gövde, araziyi izleyen üst kot, dendanlar,
  kare burçlar, ön sur, hendek duvarı (ana sur 13,2 km, ön sur 8,2 km, 257 burç). Dendanlar ayrı geometridedir ve yalnız yakından
  çizilir (`lmTiles` kaydında `far`). Sur çizgisinin üstünde duran 56 küçük sıradan bina çıkarıldı.
- **Edirnekapı Mihrimah Sultan (not 8):** camiyi ve avluyu içine alan 108 x 116 m'lik sıradan bina çıkarıldı; cami modeli ortaya çıktı.
- **Ihlamur (not 3):** bina sanılan pazar alanı / otopark (175 x 96 m, 29 m) çıkarıldı; yerine yamaca oturan teraslı açık otopark +
  pazar tezgâhları. Ihlamur Kasrı elle modellendi: Merasim Köşkü (çift kollu merdiven, sütunlu giriş, havuz) ve Maiyet Köşkü
  (`src/ihlamur.js`). Maiyet Köşkü'nün yeri ve boyu verideki taban alanından, yaklaşık.
- **Fenerbahçe Stadı (not 11):** 212 x 229 m'lik düz kutu çıkarıldı; stat elle modellendi (`src/fenerbahce.js`). Batısındaki ek blok
  25 m'den 9 m'ye indirildi.
- **Taksim (not 6):** Atatürk Kültür Merkezi elle modellendi (`src/taksim.js`: cam ön yüz + kırmızı küre); The Marmara tek bloktan
  14 m kaide + 80 m kuleye ayrıldı.
- **Beşiktaş İskelesi (not 14):** iskeleyi içine alan 27 m'lik kutu ve yanındaki 21 m'lik uzun kutu karodan çıkarıldı; tarihî iskele
  binası elle modellendi (`src/besiktas.js`).

Veri düzeltmelerinin tamamı `tools/notes2_patch.py` içinde (yinelenebilir). Telefon ölçümü (390 x 844, kare başına üçgen):
açılış 1,737 → 1,743 milyon, sur görünümü 1,059 → 1,093 milyon, genel bakış 1,495 → 1,519 milyon.

Açık kalanlar: Taksim–Maçka–Beşiktaş'taki öteki büyük yapılar (Hilton, Taşkışla, Harbiye, Deniz Müzesi, çarşı blokları) hâlâ genel
"büyük bina" görünümünde; kara surlarındaki kapılar (Edirnekapı, Topkapı, Mevlanakapı…) ayrı modellenmedi; Yedikule ve Topkapı
Sarayı deniz surları eski modelde duruyor.

## 18 Aralık (gece, devam): hızlı açılış

- Harita artık her zaman Sultanahmet – Ayasofya görünümüyle açılır (`?cam=` verilmezse). Dar ekranlı telefonlarda kamera biraz geri çekilir, iki yapı da sığsın diye.
- Açılışta önce yalnız bu görünümün 1400 m çevresi yüklenir (binalar + simge yapılar). "Şehir yükleniyor" yazısı bu bölge bitince kalkar (`M.__first`); öteki simge yapılar arkadan, kameraya yakın olan önce gelir. `M.__ready` yine bütün binalar bitince doğrulanır.
- Ölçüm (20 Mbit/sn telefon hattı benzetimi): açılış görünümü 7,4 sn / 8,7 MB (5,7 MB'ı Topkapı + Ayasofya çevresindeki modeller); haritanın tamamı ≈ 22 MB ve 40–55 sn arkadan iner.

## 19 Aralık: Topkapı'da arazi (not: "saray havada duruyor, binaların altında ağaç ve boşluk var")

Saray modeli kendi teraslarında (36–48 m) dururken 25 m'lik DEM sur içinde 29–51 m arasında tepe gibi kabarıyordu: 10 m'lik ızgarada
yapı tabanlarının 249 hücresi zeminden 1 m'den fazla yüksekte (havada), 324 hücresi 3 m'den fazla gömülüydü; sur dışında duvar doğu ve
kuzeyde 15–24 m çıplak kalıyordu. `tools/topkapi_terrain_patch.py` (yinelenebilir; özgün arazi `topkapi_terrain0.json`, eklenen etekler `topkapi_skirt.json`):
- sur içi arazi düğümleri çevredeki yapıların taban kotuna oturtuldu (36,5–44,5 m); gömülü hücre 324 → 3
- sur dışında duvar dibi, duvar üstünün 7 m altına kadar dolduruldu, 1:2,5 eğimle doğala iner (duvarın görünen yüksekliği ortanca 12,9 → 8,4 m, en çok 23,6 → 13,4 m)
- hâlâ havada kalan duvar altlarına zemine kadar etek eklendi (164 dörtgen); yapıların altında kalan 26 ağaç çıkarıldı, 239 ağaç yeni zemine oturtuldu; 14 sıradan bina yeniden oturtuldu

## 19 Aralık (devam): 8 yeni not — Sultanahmet kapıları ve müzeler, Beyoğlu

- **Sultanahmet – Topkapı (`src/sultanahmet.js`, veri: `tools/notes3_patch.py`):** Bab-ı Hümayun eski modelde açıklığı olmayan 44 x 18 m'lik dolu bir kütleydi;
  kemerli geçidi, kitabe kuşağı ve nişleriyle yeniden kuruldu. Surda üstü açık kalan boşluğa Soğukçeşme Kapısı, Ayasofya'nın kuzeydoğusuna Hünkâr Kasrı
  ve sokak kapısı eklendi. Aya İrini (eski: iki kubbeli düz kutu) bazilika olarak kuruldu (yan nefler, kasnaklı ana kubbe, apsis, atrium).
  İstanbul Arkeoloji Müzeleri: ana bina (iki alınlıklı sütunlu giriş), Çinili Köşk (14 sütunlu revak), Eski Şark Eserleri Müzesi.
  Hünkâr Kasrı'nın yeri ve cephe yönleri tahmine dayanır; taban ölçüleri veriden.
- **Beyoğlu dokusu (`tools/beyoglu_patch.py` + `worker.js`):** Karaköy–Galata–İstiklal–Taksim–Cihangir çokgenindeki 4522 binada yükseklik x1,2 + 1,5 m
  (ortanca 13 → 17 m; İstiklal boyunca en az 18,5 m), çatılar %62 düz / %38 çekme, kiremit turuncusu yerine gri ve koyu kiremit, cephelere Pera tonları
  (palete duvar 9–17, çatı 11–18 eklendi). İstiklal Caddesi 4,5 m'lik yaya yolundan 13 m'lik caddeye çevrildi. `worker.js`: bütün düz çatılar yakında
  korkuluk + içeri çekilmiş çatı alır, yaklaşık yarısında merdiven kulesi olur. İşlenen binanın `flags` 7. biti işaretlidir.
- **Beyoğlu simge yapıları (`src/beyoglu.js`, veri: `tools/beyoglu_lm_patch.py`):** Galatasaray Lisesi (U planlı ana bina, alınlıklı giriş, İstiklal kapısı,
  ağaçlı ön bahçe), Odakule, Pera Palas, Osmanlı Bankası / SALT Galata, İngiliz Konsolosluğu (Pera House), Alman Konsolosluğu, Galata Mevlevihanesi
  (semahane + bahçe ağaçları), Taksim Maksemi ve su haznesi (veride 21 m'lik binaydı).
- `src/kit.js`: `archFill`, `archPane`, `cyl`, `dome`, `pediment`, `block` yardımcıları ve `mergeKits` eklendi.
- Telefon ölçümü (kare başına üçgen): açılış +%0,6, İstiklal +%3, Galata +%3,7, Taksim +%2,3.
- **Yapılamayan — haritayı Levent'e kadar büyütme:** yeni bölgenin ham verisi (Overture binalar / yollar, Copernicus DEM) bu ortamdan indirilemiyor
  (ağ izinleri). Ya izinli alan adlarına `overturemaps.org` ve `amazonaws.com` eklenmeli ya da veri Mac'ten sağlanmalı.

## 20 Aralık: harita kuzeye büyütüldü — Mecidiyeköy, Levent, Kağıthane, Bebek

Harita 12,8 × 9,7 km'den **12,8 × 13,7 km**'ye çıktı: kuzey kenarı z = −3900'den **z = −7900**'e (41,0588° → 41,0949° K) taşındı.
Yeni şerit: Gaziosmanpaşa – Alibeyköy – Kağıthane – Şişli – Mecidiyeköy – Gayrettepe – Zincirlikuyu – Levent – Etiler – Bebek – Arnavutköy – Kuruçeşme,
Haliç'in kuzey ucu, Asya yakasında Kuleli – Vaniköy. Bina sayısı 101 933 → 162 537.

**Eski alanın dosyaları yeniden üretilmedi** (üzerlerinde çok yama var). Yeni şerit ayrı bir blok olarak eklendi:

- `meta.north = {z0: -7900, d: 4000, nz: 160, tex, trees, buildings, sea0}`; `terrain_n.bin` 160 satır (dikiş satırı eski arazinin 0. satırıdır, fark 0 dm),
  `ground_n.jpg` / `ground_n_s.jpg` (4096 × 1280), `trees_n.bin` (15 507 ağaç).
- Bölge kökeni hâlâ `meta.z0 = -3900`: kuzey bölgelerinin **satır numarası eksidir** (`b_3_-1.bin`, `r_3_-2.bin`). Eski araçların hiçbiri değişmedi;
  hepsi yeniden çalıştırıldı, hiçbir dosya değişmedi.
- Eski kuzey kenarındaki 85 m'lik boş bant (eski indirme 41,058°'de bitiyordu) dolduruldu: 1059 bina `b_X_0.bin` dosyalarının sonuna eklendi.

**Veri hattı (iki adım):**

1. `tools/north_prepare.py` — ham verinin durduğu bilgisayarda (Mac, `~/Developer/ist3d_osm/north/`) çalışır. Overture 2026-11-18.0
   (`overturemaps download --bbox=28.9035,41.0570,29.0570,41.0965`, türler: building, building_part, segment, land, land_use, division),
   Copernicus DEM (eski `dem30.npz` ile aynı ızgara, piksel piksel aynı) ve GlobalBuildingAtlas yüksekliklerini (OSM kimliğiyle, 39 230 bina)
   yerel koordinatlı iki küçük dosyaya çevirir. Çıktıları depoda: `raw-north/north_raw.json.xz`, `raw-north/dem_north.npz`.
2. `tools/north_build.py raw-north` — şeridi üretir. Yeniden çalıştırılabilir (ikinci çalıştırmada hiçbir dosya değişmez);
   kuzey bölge dosyalarını baştan yazar, bu yüzden kuzeye sonradan yapılacak elle yamalar ayrı araçla ve bu araçtan sonra uygulanmalı.

**Kurallar (`north_build.py`):**

- Yükseklik sırası: OSM yüksekliği → kat sayısı (alçakta 3,1 m/kat, 20+ katta 3,6 m/kat) → GBA × 1,3 + 1 m (OSM yüksekliği olan 805 binayla
  karşılaştırıldı: ortanca oran 1,3) → çevredeki 900 m'nin ortancası. 6000 m²'den geniş yapılarda GBA en çok 32 m (AVM'lerde kule ortalamaya karışıyor).
- Çok parçalı yapılar (`building_part`, 64 yapı / 234 parça: İş Kuleleri, Zorlu Center, Sabancı Center, Trump Towers, TAT Towers, ÖzdilekPark,
  Torun Tower, Astoria…): taban + kuleler ayrı ayrı, parçanın `min_floor` değeri kadar yukarıdan başlar; altında taşıyan parça yoksa yere indirilir.
- Bilinen yükseklikler elle: Sapphire 238 m (çatı), Çiftçi Towers 194 m, Trump 155 / 145 m, TAT 146 m, River Plaza 156 m, Sabancı 136 / 118 m,
  Ferko Signature 120 m. **Düzeltme (22 Aralık):** Sapphire önce yanlış binaya (2260; −6856, Şekerbank) verilmişti; artık elle modelle (2265; −6797) yerinde.
  Levent 199'un yanındaki kule Tower 205'tir (225 m).
- Yükseklik modeli yüzey modeli olduğu için kulelerin ve geniş yapıların altında tepe oluşuyordu: 575 yapının altı çevreden dolduruldu (en çok 14 m indi).
- Çatılar: Şişli – Mecidiyeköy – Levent iş aksında %85 düz; başka yerde 19 m'den yüksek apartmanlarda %60, 13–19 m arasında %25 düz, gerisi kiremit.
- Yollar: tünel diye işaretli kesimler çizilmez; eski haritada çizili olanlar (776) atlanır.
- Rumeli Hisarı veride sur çevresi tek "bina" (16 400 m²) olarak geçiyor; blok gibi durmasın diye alınmadı. Hisar 22 Aralık'ta elle modellendi (`src/kuzey.js`); doğu ucu (yaklaşık 40 m)
  harita kenarının dışında kalıyor.

**Harita kodu (`main.js`, `worker.js`):**

- Arazi ızgarası birleşik (513 × 549), kökeni `TZ0`; işçiye `tz0`, `tnz` gider. Arazi ağı 1,6 km'lik **karolara** bölündü (80 karo), ağaçlar 2 km'lik
  **gruplara**: ekranda olmayan çizilmez. Önceden arazi (397 000 üçgen) ve bütün ağaçlar her karede çiziliyordu.
- Yollar iki ağ: ana yollar (sınıf 0 ya da yarı genişlik ≥ 3,7 m) hep çizilir; sokaklar kameraya 7 km'den (bilgisayarda 11 km) uzaksa çizilmez.
- Aynı 500 m'lik parçaya iki bölge dosyasından bina gelirse parça silinmeden yeniden kurulur (eski veride bir parçada vardı: `7_10`).
- En uzak görünüm 17 → 22 km (uzayan harita ekrana sığsın).

**Telefon ölçümü (390 × 844, kare başına üçgen; eski → yeni):** açılış 1 248 000 → 641 000 (−%49), Sultanahmet'ten kuzeye yatık bakış 1 483 000 → 1 320 000,
Taksim'den kuzeye 963 000 → 717 000, haritanın tamamı 16 km'den 2 159 000 → 2 159 000 (aynı). İlk görünüm (20 Mbit, yerel): 5,9 sn / 9,3 MB
(önce 7,4 sn / 8,7 MB); tamamı 24,9 MB (önce ≈ 22 MB).

## 22 Aralık: eksik simge yapılar tamamlandı

Sıradan kutu gibi duran yaklaşık 170 tarihî / simge yapı elle ya da kurallı olarak modellendi (toplam ≈ 321 000 üçgen, 54 parça).

**Çalışma biçimi:** `src/yapilar.js` listesi açılıştan sonra yüklenir; modeller kameraya en yakından başlayarak 250 ms'de bir kurulur (`main.js: yapiStart / yapiPump`),
ilk açılışa yük binmez. Taban çizgileri ve çatı ağları `data/yapi.json`'da. Yeni yapı eklemek: `tools/yapi_liste.json`'a taban noktası (`pick`), gerekiyorsa çatı (`roof`),
kubbeli Osmanlı yapısıysa `kubbe` satırı eklenir, `python3 tools/yapi_patch.py` çalıştırılır (yinelenebilir: ikinci çalıştırmada dosyalar değişmez),
sonra `yapilar.js`'e satır eklenir. `north_build.py` yeniden çalıştırılırsa ardından `yapi_patch.py` de çalıştırılmalı.

| Dosya | Yapılar |
|---|---|
| `kuzey.js` | Rumeli Hisarı + kıyı evleri + Perili Köşk, Kuleli, Cevahir, Akmerkez, Çağlayan Adliyesi, Sapphire, Kristal Kule, Tower 205, Levent 199 |
| `pera2.js` | Çiçek / Suriye Pasajı, Mısır Apartmanı, Narmanlı, Metro Han, konsolosluk sarayları, Tophane-i Amire, çeşme, saat kulesi, Kamondo Merdivenleri |
| `taksim2.js` | Taşkışla, Gümüşsuyu, Askerî Müze, Maçka Silahhanesi, Hilton, Hyatt, Orduevi, Lütfi Kırdar, CRR, Atatürk Kitaplığı, Feriye, Galatasaray Ü., Ortaköy sultan sarayları |
| `tarihi2.js` | Haydarpaşa Garı, İstanbul Ü. kapısı, 20'yi aşkın türbe, Mevlanakapı, Silivrikapı, Belgradkapı, Deniz Müzesi salonu |
| `tarihi3.js` | Beylerbeyi Sarayı, Fener Rum Lisesi, Büyük Postane, Divanhane, İbrahim Paşa Sarayı, Çemberlitaş, Alman Çeşmesi (yeri düzeltildi), Tekfur Sarayı (bozuk eski model atıldı), Mekteb-i Tıbbiye |
| `osmanli.js` | 47 medrese / imaret / han, 25 hamam (Haseki Hürrem ayrıca), Kanuni ve Hürrem türbeleri, küçük türbe ve mescitler: avlu ve kubbe yerleri taban çizgisinden hesaplanır |
| `kosk.js` | Şale Kasrı, Büyük Mabeyn, Mısır ve Almanya başkonsoloslukları, Süreyya Operası, Sepetçiler, Cumhuriyet Müzesi, Sanasaryan Han, Adile Sultan Kasrı, Çırağan oteli |

**Etiketler:** üçüncü tür eklendi (`2` = ayrıntı): yalnız 1,3 km'den yakında ve öbür adlardan sonra yazılır.

**Yaklaşık olanlar:** cepheler ve kat yükseklikleri sadeleştirilmiş; medrese / hamam kubbeleri tabana göre dağıtıldı (gerçek plandaki yerleri değil); avlu boyutları yaklaşık;
Sapphire'in tabanı, Saltanat Kapısı'nın yeri, Orduevi kulesi yaklaşık; Eyüp'teki iki küçük sekizgen türbenin adı bilinmiyor.
**Hâlâ sıradan:** Edirnekapı (yeri kesinleşmedi), Eğrikapı, Beşiktaş çarşı blokları, Conrad, Swissôtel, Galataport blokları, Feshane, Koç Müzesi, Yıldız'ın küçük köşkleri, Rami Kışlası.

**Telefon ölçümü (390 × 844, kare başına üçgen; eski → yeni, yerel):** açılış 603 000 → 655 000, Sultanahmet'ten kuzeye 1 336 000 → 1 406 000, Süleymaniye 1 025 000 → 1 099 000,
Taksim'den kuzeye 719 000 → 757 000, bütün harita 1 365 000 → 1 458 000. İlk görünüm (20 Mbit) 6,4 → 6,8 sn, 9,2 MB (aynı).

## 22 Aralık (2): ağaçlar düzenlendi

**Sorun:** eski alanda ağaçlar park / orman / mezarlık çokgenlerine rastgele serpilmişti; bina ve yol denetimi yoktu. Ağaçların gövdesi de yoktu (yere oturmuş top).
45 216 ağaçta bulunanlar: gövdesi binanın içinde 546, tacının yarısından çoğu binada 453, gövdesi yolun üstünde 1262, suda 164, başka ağaçla iç içe (2 m'den yakın) 2119.

**Yerler (`tools/trees_patch.py`, yinelenebilir):** sorunlu 6828 ağaçtan 6769'u 18 m içinde en yakın uygun yere taşındı, 62'si çıkarıldı (kalan 45 154).
Engeller: sıradan binalar, yollar (+1 m), pişirilmiş modeller (`lm`), kodla kurulan modeller, deniz, spor sahaları. Kodla kurulan modellerin yeri
`tools/agac_model_yukseklik.png` dosyasında durur (1 m/piksel, modelin üst yüzeyinin yüksekliği); `tools/agac_modeller.mjs` haritayı başsız tarayıcıda açıp üretir.
**Yeni elle model eklenince** iki adım: `node agac_modeller.mjs modeller.bin` → `python3 trees_patch.py --modeller modeller.bin`.
Rıhtım / teras gibi model zeminine bilerek oturtulmuş ağaçlar (Dolmabahçe ön bahçesi, 16 ağaç) yerinde kalır. Sıra: `north_build` → `yapi_patch` → `trees_patch`.
Bağımsız denetim (gerçek çokgenlerle): gövdesi binada 0, yolda 0, suda 0; en yakın iki ağaç arası en az 3 m.

**Türler:** dosya biçimi aynı (x, y, z, ölçek); tür ölçeğe eklenir: `değer = ölçek + 8 × (tür + 1)`. 0 yapraklı (19 397), 1 servi (12 513), 2 fıstık çamı (6 833), 3 çam (6 411).
Zemine göre atanır (mezarlıkta %68 servi, ormanda karışık, parkta %60 yapraklı), 55 m'lik kümeler hâlinde. 8'den küçük değer = türü atanmamış ağaç (yapraklı çizilir).

**Çizim (`src/agaclar.js`):** gövde + taç tek geometri; üç biçim (yuvarlak 28, konik 21, şemsiye 28 üçgen). Taç rengi örnekten, gövde rengi köşe renginden gelir
(`leaf` özniteliği, gölgelendiricide küçük ek). Taçların altı koyu, üstü açık. Yapraklıların renk paleti eskisiyle aynı.
Ağaçlar 1 km'lik öbeklerde; kameraya `TREE_NEAR`'dan (telefon 650 m, bilgisayar 1200 m) uzak öbekler gövdesiz 8 üçgenlik sade biçimle çizilir.

**Telefon ölçümü (390 × 844, kare başına üçgen; eski → yeni):** Sultanahmet parkı 1 089 000 → 980 000 (ağaçlar 122 600 → 14 000), Sultanahmet'ten kuzeye 1 401 000 → 1 318 000,
Karacaahmet 536 000 → 431 000, Yıldız 516 000 → 463 000. Çizim çağrısı +1 ile +18 arası.

## 23 Aralık: gerçekçi görünüm

Doğancan'ın seçimi: doğal renkler (canlı paletten vazgeçildi); öncelik ışık – gökyüzü, deniz, zemin ve yollar; bilgisayarda tam, telefonda hafif.

**Işık, gökyüzü, pus (`src/atmosfer.js`, `src/main.js`)**
- Gökyüzü: kamerayla gezen kubbe; ufukta pus rengi, yukarıda mavi, ince bulutlar, güneş kursu. En son çizilir (yalnız boş piksellerde hesaplanır).
- Pus: yüksekliğe göre incelen hava pusu (zemin yoğunluğu 0,00009; ölçek yüksekliği 700 m). Uzaktaki yapılar ufuk rengine karışır, yukarıdan bakınca harita net kalır.
  three'nin sis parçaları (`ShaderChunk.fog_*`) açılışta bir kez değiştirilir, bütün malzemeler kendiliğinden kullanır. Köşe başına hesaplanır;
  üçgenleri kilometrelerce uzanan ağlarda (deniz, harita eteği) malzemeye `FOG_FRAG` tanımı verilir, piksel başına hesaplanır.
- Işık: sıcak beyaz güneş 2,75; mavimsi gök ışığı 1,05; karşı dolgu 0,22 (eskiden 0,55). Ton eşleme: Khronos Neutral (parlak yüzeyler patlamaz, renkler kaymaz).
- Doygunluk çarpanı 1,35 → 1 (kapalı). Deneme için adres parametreleri: `?sat= ?con= ?tm=neutral|aces|agx|none ?exp= ?sun= ?hemi= ?fill= ?fog= ?cloud=0`.

**Deniz (`denizMat`)**: açıkta koyu mavi, kıyıya 110 m kala turkuaz (`data/sea_d.png`: kıyıya uzaklık, 6,25 m/piksel), kıyı çizgisinde hafif köpük;
üç ölçekte dalga (17 m, 61 m, 233 m), bakış yattıkça gökyüzü yansıması, güneş parıltısı, köprü ve yapı gölgeleri. Telefonda iki ölçek; köpük ve iri lekeler yok.
Dalga yalnız kare çizilirken ilerler (harita durunca deniz de durur; sürekli çizim yok, pil harcamaz).

**Zemin ve yollar**
- `tools/gercek_patch.py` (yinelenebilir) zemin dokularını doğal renklerle yeniden üretir: şehir içi kara gri (kaldırım, avlu), boş kara toprak / kuru ot,
  yeşiller koyu ve lekeli, bina diplerinde hafif koyuluk (yalnız büyük dokuda). Zemin sınıfları artık `tools/zemin_sinif*.png` dosyalarında saklanır
  (eski dokunun renklerinden bir kez çıkarıldı); `trees_patch.py` de sınıfı buradan okur. `north_build.py` yeniden çalıştırılırsa: `gercek_patch.py --sinif-kuzey`.
- Yakından bulanıklık: zemin malzemesine kendini yineleyen ince doku eklendi (43 m ve 7 m ölçek; telefonda yalnız 43 m).
- Yollar asfalt grisi (ana yol koyu, sokak açık), yaya yolları açık taş (`worker.js: RC`).

**Renkler**: kiremit çatılar daha az doygun (`meta.json` paleti, `gercek_patch.py` yazar); ağaçlar doğal yeşil (sonbahar renkleri kalktı).

**Dosya boyutu**: `ground.jpg` 0,44 → 1,24 MB, `ground_n.jpg` 0,23 → 0,68 MB (bilgisayar); telefon dokuları 0,23 → 0,43 MB; `sea_d.png` 0,12 MB.
İlk görünüm (telefon ölçüsü, 20 Mbit): 6,4 sn / 9,2 MB → 6,6 sn / 9,6 MB.

**Telefon yükü**: üçgen sayısı aynı (yalnız gökyüzü kubbesi, +1216). Piksel başına iş arttı; yazılım çizicisiyle kaba kıyas (390 × 844, 2×; ±%5 oynar):
açılış 236 → 263 ms, Boğaz'a bakış 412 → 475 ms, park 139 → 133 ms, bütün harita 786 → 869 ms (yaklaşık +%10). Gerçek telefonda ölçülmedi.

**Yapılmayanlar**: uydu fotoğrafı zemin (açık lisanslı olanı 10 m/piksel, yakından bulanık), ekran uzayı ortam gölgesi, yansımada binalar, sürekli dalga hareketi,
binalarda gerçek cephe dokusu (Doğancan'ın öncelik listesinde yoktu).


## 23 Aralık (2): günün saati ve gece, bina cepheleri, yer listesi

Doğancan'ın seçimi: yer listesi, günün saati (gece de dahil), bina cepheleri. Bilgi kartlarını bu turda seçmedi; hazır 38 metin `istanbul3d/data/yapilar.json` içinde bekliyor (yalnız bu 38 yapıya kart istiyor).

**Günün saati (`src/isik.js`)**
- Tek saatten güneşin yeri, ışık, gök, pus, deniz ve gece aydınlatması hesaplanır: `M.__setSaat(20.5)`; adres satırında `?hour=20.5` (hata notlarının bağlantısı) ya da `?saat=20.5`. Açılış 15:30 (önceki ışıkla aynı).
- Güneşin yolu 41° enlemde eylül sonu (sapma +2,4°): doğuş ≈ 06:50, batış ≈ 19:05. Renkler güneş yüksekliğine bağlı yedi duraktan (`DURAK`) ara değerle bulunur.
- Ortak değerler `atmosfer.js: ISIK` içinde Float32Array olarak durur; bütün malzemeler aynı diziyi paylaşır, saat değişince gölgelendirici yeniden derlenmez.
- Güneş ufkun altındayken ışık aydan gelir (sabit yön, güneydoğu). Harita eteği ışıktan etkilenmediği için elle karartılır (`LIGHTS.etek`).
- Gece ışıkları ayrı ışık kaynağı değildir, malzemeye eklenen parlaklıktır (`geceli`): `anit` projektörlü yapı (yeşil yüzeyler hariç), `yol` sokak lambası öbekleri, `uzak` uzaktaki binalarda pencere noktaları.
  Yakın binalarda pencereler tek tek yanar (oran saate bağlı: 20:30'da %52, gece yarısı %20). Boğaz Köprüsü kırmızı. Denizde karşı kıyının ışıkları şerit hâlinde yansır (`sea_d.png`'den).
- Ton eşleme (Khronos Neutral) koyu tonları aşırı doygun yapıyordu (lacivert gölge, bordo gece çatısı); etkisi 0,35'e indirildi (`pusKur` içinde). Gündüz gölgeleri de daha doğal.

**Bina cepheleri (`src/cephe.js`)**: geometri eklenmez; duvar ölçülerinden gölgelendiricide çizilir. Üç tip (dar dikey pencereli eski ev, balkonlu apartman, geniş pencereli yeni bina) + cam kule.
Çerçeve, denizlik, orta kayıt, perde, gök yansıması; zemin katta dükkân (camı ve tabelası) ya da kapı; kat silmesi, saçak altı gölgesi, sıva lekesi; eğimli çatıda kiremit sıraları.
Telefonda orta kayıt, denizlik, balkon korkuluğu, ince sıva dokusu ve kiremit sıraları çizilmez. Hangi binada dükkân ya da balkon olduğu temsilîdir.
Çatı kutularının yan yüzleri ters sarılıydı (içi görünüyordu), düzeltildi. Kiremit paleti biraz daha soldu (`gercek_patch.py: ROOFS`).

**Yer listesi (`src/yerler.js`, `src/arayuz.js`, `src/arayuz.css`)**: 138 ad, dokuz bölge + semtler, arama (Türkçe harf farkı gözetmez, İngilizce adlar da bulunur). Her yerin kamera yönü, uzaklığı ve yükselişi satırında yazar.
Konumlar `labels.json`'dan ada göre eşlenir; yeni etiket listeye kendiliğinden "Diğer" başlığıyla girer, `yerler.js`'e satır eklenince doğru bölgeye geçer.
Yapım tarihi yalnız Doğancan'ın doğruladığı tablodaki yapılarda yazar. Yeni etiketler: Yeni Valide, Atik Valide (`yapi_liste.json: lab`).
Hata notlarının ekran görüntüsünde etiketler çıkmıyordu, düzeltildi; not artık harita saatini de saklar.

**Eski kutular ve kopuk parçalar (`tools/kutu_patch.py`, yinelenebilir; `yapi_patch.py`'den sonra çalışır)**: Beşiktaş çarşı ve Barbaros Bulvarı'ndaki yedi penceresiz beyaz kutu
aynı tabanda sıradan binaya çevrildi; haritaya dağılmış 26 kopuk duvar üçgeni (silinmiş eski kutulardan kalma, ör. Sinan Paşa Camii'nin arkasındaki havada duran üçgen) kaldırıldı.
Aynı biçimde kalmış 28 duvar / çatı levhası (`PARCA` listesi) da çıkarıldı; hepsi önce–sonra görüntüsüyle denetlendi.
Yedikule karosu (1_7) dışarıda bırakıldı: oradaki sur parçaları zaten ayrı ayrı durur. Araç sırası: `north_build` → `yapi_patch` → `kutu_patch` → `trees_patch`.
Rumeli Hisarı – Perili Köşk kıyı şeridi kum renginden doğal zemin rengine çevrildi (`kuzey.js`).

**Telefon yükü** (yazılım çizicisi, 390 × 844, 2×; ölçümler ±%15 oynuyor): gündüz eskisiyle aynı aralıkta (açılış 397–402 → 385–451 ms, yakın 348–392 → 325–440 ms, Boğaz 520–702 → 531–648 ms);
gece Boğaz görünümü gündüzden ≈ %20–30 ağır. Üçgen sayısı aynı. Gerçek telefonda ölçülmedi.
**Açılış**: yükleme sırasında her gelen parça için yeniden çizim yapılmıyor (450 ms'de bir; dokununca hemen). Bu ortamda (telefon ölçüsü, 20 Mbit) ilk görünüm ortalama 9,3 → 7,0 sn; indirme 9,3 → 9,6 MB.

## 23 Aralık (3): anıtlar ve İstiklal Caddesi fotoğraflara göre

Doğancan'ın isteği: "Tarihi yapılar için mac üzerinden fotoğraflara eriş, konum bazlı bak, bulabildiğin yerleri fotoğraflardaki görüntüye benzeyecek şekilde düzenle … istiklal caddesini de buna ekle". Fotoğraflar Mac'teki Fotoğraflar arşivinden konuma göre bulundu (`~/Developer/ist3d_foto`, salt okunur; kopyalar yalnız Mac'te). **Fotoğraflar depoya ve siteye konmaz**; yalnız biçim ve renk için bakıldı.

**Yeni model yolu (`istanbul3d-v2-src/models/`)**: anıtlar artık açılıştan sonra kodla değil, önceden pişirilip karo olarak yüklenir.
- `src/usta.js`: kit.js üstüne ortak parçalar (kurşun kubbe, yarım kubbe, pencereli kasnak, minare, ağırlık kulesi, revak, revaklı avlu, kemer taşı, taş duvar) ve ortak taş / kurşun renkleri.
- `camiler.mjs` Sultanahmet, Süleymaniye, Yeni Cami · `anitlar.mjs` Ayasofya, Galata Kulesi · `kiyi.mjs` Ortaköy, Dolmabahçe Camii, Nusretiye, Aya Triada, Sent Antuan, Sveti Stefan · `bogaz.mjs` Kız Kulesi, Dolmabahçe Saat Kulesi, Perili Köşk · `istiklal.mjs` cadde.
- `node models/pisir.mjs` hepsini `data/lm/lm_960_N.bin` yazar (0,02 m adım; öteki karolar 0,05), `index.json` `extra` listesine ekler. Satırın 6. alanı varsa (İstiklal: 2200 m) karo yalnız o uzaklıkta yüklenir ve çizilir; telefonda %60'ı.
- Sıra (hepsi yinelenebilir): `tools/istiklal_plan.py` → `node models/pisir.mjs` → `tools/foto_patch.py` → `tools/trees_patch.py`. Kod modelleri değiştiyse öncesinde `agac_modeller.mjs`.
- `tools/foto_patch.py`: yeni anıtların yerindeki eski üçgenleri (`models/sil.json` alanları) ve altta kalan 8 sıradan binayı siler; eski modellerdeki mavi kurşunu griye çevirir.
- `agac_modeller.mjs` gökyüzü kubbesini de döküyordu ve bütün ağaçlar siliniyordu; `sky` atlananlara eklendi.

**Taş dokusu (`src/tas.js`)**: bütün anıt malzemelerinde (anıt karoları, kod modelleri, surlar) dik taş / tuğla yüzlere taş sırası, derz, yağmur izi; mavimsi kurşun çatılar griye. Geometri yok, uzakta hesaplanmaz; telefonda leke dokusu okunmaz.

**İstiklal**: Taksim – Tünel 1360 m, 161 binanın caddeye ve yanına bakan 327 kenarı. Tramvay hattı OSM'den. Cephe tipleri (yalın taş, cumbalı, yeni cephe), renkler, granit kaplama, ray ve asma ışıklar Doğancan'ın tramvaydan çektiği videolardan; **tek tek binaların kopyası değildir**, dükkânlara marka yazılmaz. Caddenin altındaki asfalt şerit yol verisinden çıkarıldı.

**Kod modellerinde renk / biçim**: Rumeli Hisarı (gri taş, geniş ikinci kat, tuğla başlıklı dendan), Kuleli (krem duvar, uzun açık külah), Haydarpaşa (sarı taş, koyu külah, fener), Çemberlitaş (koyu gövde), Fener Rum Lisesi (koyu tuğla), Boğaz Köprüsü gece mor-kırmızı.

**Ölçüm (yazılım çizici, telefon ölçüsü; önceki yayına göre)**: kare başına üçgen açılışta 756 → 697 bin, Sultanahmet'te 434 → 370 bin, İstiklal üstünde 1012 → 924 bin. Kare süresi açılışta aynı; anıta yakınken ≈ +%25, İstiklal'de ≈ +%18 (taş dokusu). İlk açılış aynı (≈ 5,5–6 sn), indirme 9,3 → 8,1 MB. Gerçek telefonda ölçülmedi.

**Yaklaşık**: Sveti Stefan ve Perili Köşk'ün iç ölçüleri, Kız Kulesi avlusunun yönü (güneye), İstiklal cepheleri. Topkapı Sarayı bu turda ele alınmadı: aynı gün `../topkapi/` sayfasının modeliyle değişmişti.

## 24 Aralık: hata temizliği — kıyı, köprüler, yollar, iskeleler, binalar

Doğancan'ın isteği: "Şimdi bir hata bulma, ayıklama, düzeltme, temizleme oturumu yap. Yolları, binaları, iskeleleri, köprüleri araştır, bak, bul düzelt."
Kaynak veri: Overture Maps (OSM), Mac'teki arşivden bir kez süzüldü ve `raw-altyapi/` altında saklanıyor: `altyapi.json.xz` (köprü / tünel işaretli yollar, raylar, iskele ve mendirek çizgileri),
`zemin.json.xz` (arazi kullanımı), `eksik_yol.json.xz`, `deniz0.json.xz` (özgün deniz çokgenleri). Silinmemeli.

**Araç sırası: `tools/hepsi.sh`** (`--agacsiz`: ağaç adımı atlanır). `kiyi_patch` → `models/pisir.mjs` → `foto_patch` → `yol_patch` → `bina_patch` → `yol_patch` → `gercek_patch` → (`agac_modeller` → `trees_patch`).
Hepsi yinelenebilir; değişen kayıtların aslı `yol_eski.json.xz` ve `bina_eski.json.xz` içinde durur, araç önce onları geri koyar. Yayındaki veriden baştan çalıştırınca aynı sonuç çıkar (denendi; yalnız yol dosyalarında kayıt sırası değişebilir).
Ağaç adımı için depo kökünde yerel sunucu gerekir (`python3 -m http.server 8765`). `north_build.py` ya da saray / bina araçları yeniden çalıştırılırsa ardından `hepsi.sh`.

**Kıyı (`tools/kiyi_patch.py`, `src/kiyi.js`, `data/kiyi.bin`)**
- Kıyı eskiden 25 m'lik arazi ağına göre basamaklıydı; rıhtımlar suya batıyor, yollar ve binalar denizin üstünde kalıyordu. Artık kıyı hücreleri gerçek kıyı çizgisinden kesilir: 82 km kıyı kenarı; 63 km'si rıhtım duvarı, 19 km'si kaya dolgu.
- "Burası su mu?" sorusu her yerde deniz çokgenlerine sorulur (`denizSor`). Arazide −29 değeri: karaya komşu deniz düğümü (istemci 1,1 m okur).
- Eksik kara parçaları eklendi: 11 iskele alanı, Haydarpaşa ve Kadıköy mendirekleri, 26 iskele / duba çizgisi (Kalamış marinası, Galatasaray Adası, Kasımpaşa, Fener…). Kaya kenarlar `kiyi_kaya.json`.

**Köprüler** (`src/kopru.js`, `models/kopruler.mjs`, `src/main.js`)
- Boğaz Köprüsü yeniden: kuleler, ana kablo, askılar, kıyıda ayaklar üstündeki yaklaşım viyadükleri. FSM harita kenarına kadar uzatıldı. Haliç Metro Köprüsü istasyonuyla pişirilmiş model.
- Haliç Köprüsü (O-1) ve bütün viyadükler artık kotlu yol olarak çizilir (`data/ust.bin`).
- Galata ve Atatürk köprülerinin uçları karadaki yollara birleşti (önce 5–25 m boşluk, 2 m basamak vardı); Galata'nın tabliyesi eğimi izler; gece yol yüzeyi öteki yollar gibi aydınlanır.

**Yollar (`tools/yol_eksik.py`, `tools/yol_patch.py`; `src/worker.js: buildUst`)**
- İlk günden beri eksik 160 ana yol parçası (Kennedy Caddesi, Çırağan Caddesi, Eminönü sahil yolu…) geri geldi: 69 km, 29 km'si tünel, haritada görünen ≈ 40 km. Neden: ilk araç, içinde kısa tünel olan yolu bütünüyle atlıyordu.
- Üst geçitler ve viyadükler yerden kalkar: 826 parça (75 km, 36 km'si köprü), 764 ayak, 353 yaya üst geçidi parçası. Altından geçen yolun 6 m üstünden geçer, rampalar %5–7. **Kotlar hesaptır, ölçü değildir.** Elle düzeltme: `ust_ayar.json`.
- 124 tünel / alt geçit ağzı; tünel içindeki yollar zeminden kalktı (yolun altından dar açıyla geçen tünel yolu kesmez). Bina içinden geçen 6 km servis yolu / patika kesildi; yollar harita kenarına 6 m kala biter.
- `ust_ayar.json`: `kot` elle modellenen köprülerin uçları (yalnız ana yol düğümleri; altından geçen sokaklar etkilenmez), `kaldir` elle yükseltme, `uzat` haritada boşta biten viyadüğü kenara uzatır. Boşta biten ara sokak uca doğru zemine iner.
- `roads_patch.py`'nin elle çizdiği vekil yollar (Yenikapı, Bozdoğan Kemeri altı; 1,5 km) kalktı: gerçekleri geri geldi.
- Denetim fikri: yayındaki veriyle karşılaştırıp kaybolan kısa kesimleri (çentik), %12'den dik ve zeminden bağımsız rampaları, ucu havada kalan parçaları saymak; bu turda üçü de böyle bulundu.

**İskeleler (`src/iskeleler.js`)**: 15 yerde vapur iskelesi binası (Eminönü, Karaköy, Kabataş, Beşiktaş, Ortaköy, Bebek, Beylerbeyi, Çengelköy, Kasımpaşa, Fener, Sütlüce, Eyüp, Kadıköy, Haydarpaşa, Moda). Karaköy yüzer iskelesi 81 × 27,6 m (Bianet'teki proje ölçüleri); ötekilerin biçimi sadeleştirilmiş. Vapurlar sonraya bırakıldı (Doğancan).

**Binalar (`tools/bina_patch.py`, `bina_liste.json`: sil / kot / koru)**: 102 bina yolun ortasındaydı, kaldırıldı; 433'ü yoldan geri çekildi; yüksek yolların altında kalan 44'ü kırpıldı ya da kaldırıldı; 6343 büfe / kulübe tek kata indi (önce 6–9 m'ydi); 18 hayalet bina silindi, 25 yanlış yükseklik elle düzeltildi.

**Zemin (`tools/gercek_patch.py`)**: otopark, sanayi, demiryolu, liman alanları gri kaplama; kıyıda 28–62 m şerit kaplama. Elle çizilen alanlar `ELLE` ve `DOGAL`.

**Dolmabahçe**: aynı gece başka bir sohbette `../dolmabahce/` sayfasının modeliyle değişti (`dolmabahce2_patch.py`). Bu turun araçları o verinin üstünde baştan çalıştırıldı; saray bahçesindeki 203 ağaç yerinde. `dolmabahce2_patch.py` yeniden çalıştırılırsa ardından `hepsi.sh`.

**Ölçüm (yazılım çizici, telefon ölçüsü; önceki yayına göre)**: kare başına üçgen açılışta 527 → 506 bin, Eminönü 650 → 600 bin, Sultanahmet ve genel görünüm aynı; çizim çağrısı +4 ile +29. Kare süresi aynı aralıkta. İlk açılış ≈ 0,3 MB fazla (7,9 → 8,2 MB), süresi uzamadı. Gerçek telefonda ölçülmedi.

**Yaklaşık**: köprü ve rampa kotları, iskele binalarının ayrıntısı, Beşiktaş batı iskelesinin biçimi; Galatasaray Adası boş platform; FSM harita kenarında kesik. Kağıthane'deki metro viyadükleri modellenmedi.
