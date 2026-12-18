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
`../istanbul3d-v2/src/dolmabahce.js`: saray, deniz çiti ve kapıları, ön bahçe, rıhtım ve saat kulesi tarayıcıda kurulur (≈34 bin üçgen).
Taban alanları eski haritadaki `istanbul3d/data/dolmabahce_fix.json` (OSM) verisinden; saray eksenine çevrilip dikdörtgen bloklara ayrıldı
(`dolmaPlan()`), her bloğun saçak yüksekliği, cephe düzeni ve çatısı orada yazılı. Yeni bir blok ya da kat eklemek için o liste değişir.
`tools/dolmabahce_patch.py` veriyi modele göre düzeltir: saray alanında araziyi 1,6 m'ye düzler, zemini değişen binaların tabanını günceller,
yapıların/yolların içindeki ağaçları çıkarır, eski pişirilmiş sarayı ve saat kulesini `data/lm` karolarından siler. `build_data.py` ya da
`bake_landmarks` yeniden çalıştırılırsa bu araç da yeniden çalıştırılmalı. Veri değişince `main.js` içindeki `DV` sürümü artırılır.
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
- `src/worker.js` → `HANDBR` listesine eksen eklendi: bu eksendeki su üstü yol şeritleri artık çizilmez (yoksa modelle üst üste biner).
- `tools/ataturk_patch.py`: eski pişirilmiş köprü parçalarını (`lm_4_3`, `lm_5_3`) çıkarır; yinelenebilir.
- Galata Köprüsü'nün alt kat tenteleri zaten modelde var (`AWN`), bekleyen listeden düştü.

## Kız Kulesi (elle model) ve küçük temizlikler

- `istanbul3d-v2/src/kit.js`: elle modeller için ortak geometri yardımcıları (kutu, kırma çatı, kesik piramit, prizma, pencereli duvar). Yeni modeller bunu kullanır; `dolmabahce.js` ve `selimiye.js` kendi yardımcılarını taşır.
- `istanbul3d-v2/src/kizkulesi.js`: Kız Kulesi (≈570 üçgen): adacık ve rıhtım, iki katlı gövde, kule, ahşap balkon, kurşun külah, bayrak.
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
