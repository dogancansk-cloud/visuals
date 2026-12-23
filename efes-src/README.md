# Efes · zaman haritası

Efes ovasının MÖ 3000'den bugüne 16 dönemlik 3B haritası. Yayın klasörü: `../efes/` (derleme yok; düz ES modülleri, Three.js r170).
Adres: dogancansk.com/visuals/efes/

## Dosyalar
- `../efes/index.html`: sayfa iskeleti ve bütün görünüm (CSS).
- `../efes/src/main.js`: motor. Arazi + deniz, yıl çubuğu, dönem düğmeleri, yapıların o yıldaki hâli, sıradan evler, bugünkü Selçuk,
  etiketler, bilgi kartı, kaynak sayfası, yürüyüş.
- `../efes/src/veri.js`: **metinlerin hepsi burada.** `DONEM` (16 dönem: başlık, anlatı, olaylar), `GRUP` (yapı kartları: ad, tür, özet,
  olay satırları, tarih güvenilirliği `kes`: k = kaynakla doğrulandı, y = yaklaşık, t = tartışmalı; `kay` = kaynaklar), `ALAN` (alan etiketleri),
  `KAYNAK` (kaynak listesi).
- `../efes/src/yapilar.js`: **yapıların listesi** (97 yapı). Her satır: yer (`x`, `z`, metre), yön (`a`, derece), kurucu (`kur`),
  ölçüler (`p`) ve ömür (`yas`). Ayrıca `BOLGE` (sıradan evlerin dönem dönem yayıldığı 13 mahalle), `MEYDAN` (ev konmayan alanlar), `TEKNE`.
- `../efes/src/yapi.js`: kurucular (`KUR`): tapınak, avlu/agora, tiyatro, stadyum, hamam, Celsus, kapı, çeşme, bazilika, St. Jean,
  İsa Bey Camii, sur, su kemeri, cadde, rıhtım… ve renkler (`RENK`).
- `../efes/src/kit.js`, `notes.js`, `notes.css`: İstanbul 3D v2'den kopya (geometri yardımcıları, "Hata bildir").
- `../efes/data/`: `arazi.bin` (yükseklik ızgarası), `kiyi.bin` (11 yılın kıyı çizgisi), `harita.json` (surlar, bugünkü binalar, yollar,
  dereler, kalıntıların taban dikdörtgenleri).

## Ömür satırı (`yas`)
`[yıl, durum]` çiftleri; yıl eksi ise MÖ. Durumlar: `i` yapım hâlinde, `t` ayakta, `h` hasarlı, `r` harabe, `z` yalnız temel izi,
`g` toprak altında, `y` yok. Örnek: `[[-323,'i'],[-250,'t'],[262,'h'],[401,'r']]`.
Bir yapının tarihi yanlışsa yalnız bu satır değişir. Karttaki durum yazısı, grubun listede ilk sırada duran ve o yıl var olan yapısından alınır.

## Sıradan evler (`main.js`, "yerleşim dokusu" bölümü)
Mahalleler `yapilar.js` içindeki `BOLGE` listesinde; iki ayrı doku var:
- **Planlı kent** (`tip: 'roma'`, Helenistik ve Roma Efes'i): Groh 2006'nın kazı ve jeofizikle saptadığı sokak ızgarası. Yapı adası
  43,8 × 104,7 m (liman ovasında 136 m; `izg: { bv: 136, v0: 8 }`), kuzey-güney sokaklar 3 m, doğu-batı sokaklar 5 m, ızgara kuzeyden
  14-15° doğuya dönük. Her ada 2 sıra × 5-6 parsel (≈ 21 m); parsellerde bitişik avlulu evler (dört kanatlı, U, L, küçük evler).
  Izgaranın yeri `IZG` sabitinde; Yamaç Ev 1 ile 2 arasındaki merdivenli sokağa oturtuldu. Tek tek evlerin planı temsilî.
- **Plansız yerleşimler** (öteki bütün `tip`ler: İon köyleri, Bizans ve Aydınoğulları Ayasuluk'u, Osmanlı köyü): merkezden dışa
  kıvrılan sokaklar üretilir; evler bu sokaklara yakın kümelenir, her biri sokağın ya da yamacın yönüne göre ayrı açıda durur,
  yer yer ek kanatlı (L) ya da bitişiktir.
- 22 Aralık sürümünde bütün evler aynı açıda, eşit aralıklı bir kareli düzende duruyordu; Doğancan'ın uyarısıyla 23 Aralık'ta değişti.

### Roma kentinin büyüklüğü (23 Aralık)
Ölçü Groh 2006: ızgarada ≈ 300 yapı adası, 200-250'si konut ve iş yeri, ada başına 10 parsel → ≈ 2000-2500 parsel; ızgaralı alan ≈ 185 ha (konut 108, liman ticaret 34, kamu 43);
kent çekirdeğinde ≈ 25.000, dış mahallelerle 30.000-70.000 kişi. Haritada MS 150'de sur içinde / ızgarada 2020 parsel, surların dışında ≈ 1130 ev var.
- Ada numarası → koordinat: `SF RSS` (R sıra, SS sütun) için `u = 1604 + (23 - SS + 0.5) * 46.8`, `v = 293.5 + (7 - R + 0.5) * 109.7`, sonra 15° döndür. Sınama: 723/724 = Yamaç Ev 1/2;
  820 (75 m) ve 528 (96 m) kotları araziyle tutuyor. Liman ovasındaki 1800-2400 sıraları bu formüle uymaz.
- `BOLGE` alanları: `dus` merkezden uzaklaştıkça seyrelme, `ymax` bu kotun üstüne ev konmaz (Panayırdağ 86-90 m, Bülbüldağ'ın kuzey eteği 54 m), `dok: 1` düzensiz sokaklı mahalle.
- `karaYil`: aşağı kent denizden kazanıldığı için ev, yeri karaya dönmeden kurulmaz. `sacakta`: kentin dış kenarı düz çizgi olmasın diye evler düzensiz biter. `evHat`: yol, sur ve mezarlık şeridine ev konmaz.
- Surların dışındaki mahalleler (`ban_*`) ÖAW'nin kent çevresi araştırmasından; varlıkları belgeli, sınırları yaklaşık.

## Sokaklar ve zemin (`../efes/src/sokak.js`, 23 Aralık)
Bütün yollar ve avlular tek yerden çizilir. Her parça arazi ağının üçgenleriyle kesilir (`parcala`), bu yüzden eğimli yerde toprağın altında kalmaz. Desen `gorunum.js` `G.zemin` içinde, `aYol` özniteliğindeki türe göre.
- **Izgara sokakları**: ada kenarından üretilir (`parsel`); K-G 3 m, D-B 5 m (Groh). Eğim 0,15'i geçince basamaklı. MÖ 30'dan önce toprak, sonra taş döşeli.
- **Avlular**: parselin tamamına serilir, evin kanatları üstünü örter. ≈ %46 döşemeli (kiminde havuz), ≈ %32 bahçe, kalanı toprak; dağılım temsilî.
- **Plansız mahalleler**: `organik` içindeki yol çizgileri. Aydınoğulları ve Bizans'ta arnavut kaldırımı, ötekilerde toprak (temsilî).
- **Ana caddeler** (`KUR.cadde` yapıları): döşeme ve kaldırım burada, sütunlar `yapi.js`'te. Oradaki yüzey toprağın altındadır, yalnız dokununca seçilsin diye durur.
- Kent dışı yollar (`YOL`), bugünkü asfalt yollar ve gezi patikaları da burada (`kirYolu`, `yeniYol`). Meydanlar `MEYDAN`.
- Bugünkü kazı alanının kuru toprağı `main.js` `KAZI`.

## Çevre (`../efes/src/cevre.js`, 23 Aralık)
Yıla göre görünen / gizlenen dört şey; `main.js` her yıl değişiminde `cevre.guncelle(yil, kiyiDegisti)` çağırır.
- **Ağaçlar:** üç kalıp (çam, selvi, yuvarlak taç), yedi tür (çam, selvi, meşe, zeytin, kavak, çınar, meyve). Tepelerde orman ve maki
  (`main.js` içindeki `OrV` örtüsü: kuzeye bakan yamaçlarda daha sık), alçak yamaçlarda zeytinlik (MÖ 7. yy'dan sonra), dere boyunda kavak,
  ovada tek tük ağaç (yer denizden kurtulduktan sonra), bugünün ormanı / meyve bahçeleri / mezarlık selvileri (OSM alanları),
  ören yerindeki çamlar (1960'lardan beri). Yoğunluk döneme göre `ORMAN_YOG` ile değişir (kent yaşarken çevre yamaçlar seyrelir).
  Ağaçların yeri ve sayısı **temsilîdir**. Telefonda sayı yarıya iner ve ağaçlar gölge atmaz.
- **Kent dışı yollar:** `yapilar.js` içindeki `YOL` listesi (Kutsal Yol'un iki kolu, Magnesia yolu, kuzey yolu, Ayasuluk bağlantıları).
  Güzergâhlar yaklaşık: güney kol Damianus Stoası'nın hattı, Magnesia ve kuzey yolları bugünkü karayolunun izinde.
- **Mezarlar:** `NEKROPOL` listesi (Kutsal Yol boyu, liman kanalının iki yakası, Yedi Uyurlar, Magnesia yolu). Nekropollerin varlığı belgeli;
  tek tek mezarların yeri temsilî.
- **Otoparklar:** bugünkü otoparklar (OSM), 1975'ten sonra.
- Veri: `../efes/data/cevre.json`, `tools/build_cevre.py` ile `ham/osm_efes.json` dosyasından üretilir (orman, bahçe, mezarlık, otopark, göl).

## Görünüm (`../efes/src/gorunum.js`, 23 Aralık)
Doku dosyası yok; hepsi parça gölgelendiricide işlemsel çizilir ve uzaklaştıkça kendiliğinden söner.
`const G = gorunumKur({ THREE, SAT, CON, SUN, PHONE })` → `G.arazi`, `G.su`, `G.tas`, `G.bina`, `G.ev`, `G.agac`, `G.gokKur`.
- **Arazi**: iki ölçekte benek, yakında ince doku, kıyıda ıslak kum, hafif kabartma (telefonda kabartma yok).
- **Su**: dalga kabartması, bakış açısına göre gök yansıması, güneş pırıltısı. Masaüstünde hareketli (`?su=0` kapatır), telefonda durağan.
- **Anıtlar** (`G.tas`): duvarda örgü sıraları (0,62 m) ve derz, yatay yüzeyde döşeme derzi (1,1 m), kırmızımsı yüzeyde kiremit.
  Bugünkü Selçuk binaları (`G.bina`) pencere ızgarası alır.
- **Sıradan evler** (`G.ev`, InstancedMesh): kiremit (yakında tek tek, ortada oluk bantları, uzakta yama yama eskime), evden eve çatı ve sıva tonu,
  sıva lekesi, dipte kirlenme, saçak gölgesi, kapı ve pencere. Pencere ölçüleri ev tipine göre `main.js` içindeki `EVG`.
  Ev geometrisinde normal yoktur; yüz yönü gölgelendiricide yerel konumun türevinden bulunur.
- **Gök**: ufukta pus, tepede mavi, güneş çevresinde aydınlık, ince bulut; sis rengi ufuk rengiyle aynı.
- **Harita dışı** (`main.js`, `disGuncelle`): harita kenarında kesilmesin diye kara ve deniz ufka kadar sürer. Açık deniz batı kenarı ile güneybatı
  köşesinden dışarı uzar; kuzey ve doğu kenarına dayanan koy ve göller yarım elipsle kapanır. Kenara 14 hücre kala arazi rengi dış düzlemin rengine yaklaşır.
  Harita dışı yalnız görüntüdür; coğrafi doğruluk harita sınırları içindedir.
- Renk ayarı (23 Aralık, canlı palet): `SAT 1.12`, `CON 1.06`; güneş `#ffeccb` 3.1, gök ışığı `#d6e6ff / #c79a66` 1.0, dolgu `#ffeedd` 0.36. Arazi renkleri `main.js` `PAL`, çatı `yapi.js` `RENK.kiremit`, deniz `#2ba6cc`, gök `gokKur`.
  Canlılık asıl olarak renklerin kendisinden gelir; `SAT` 1.2'yi geçince yeşiller neona, çatılar turuncuya döner (denendi).

## Kalıntılar (`../efes/src/harabe.js`, 23 Aralık akşam)
Harabe hâli ayrı model değildir: `yapi.js` kalıbı bu kez **harabe kitiyle** çalıştırılır (`Yapi.yikik`). Kit aynı `box / cyl / quad …` çağrılarını alır, yıkıntı olarak yazar:
- duvar → ≈ 2 m'lik parçalar, her biri ayrı yükseklikte ve içi dolu; büyük kütle → yalnız çevre ve bölme duvarları; döşeme → yer yer eksik levhalar; sütun → ayakta / kırık / yalnız kaide; çatı ve üst kat düşer; dibe taş blok ve sütun tamburu saçılır.
- Ömür satırında `l`: ayakta kalan oran, `p`: parça parça oran, `s`: **ayağa kaldırılmış (tam boy) sütun oranı**. `l ≥ 0,5` "hasarlı" gibi davranır (gövde sağlam, çatı yer yer çökük).
- Hangi taşın nerede durduğu temsilîdir (gürültü fonksiyonu); her açılışta aynı çıkar.
- Özel harabeler: stadyum (otlu toprak set), St. Jean (ayağa kaldırılmış sütunlar, mezar platformu), Artemision (`golet`: su dolu kazı çukuru, temel taşları, tek sütun).

## Surlar (`KUR.sur`, 23 Aralık akşam)
Üst çizgi yamaçta basamak basamak iner çıkar (0,6 m'lik kademeler, düz yerde ≈ 7 m, dik yamaçta ≈ 3,6 m'de bir); taban her parçada araziye oturur. Mazgallar dış yüzde (`ic`: içeride kalan nokta). Yolların surdan geçtiği yerlere kendiliğinden kapı açılır (`gecit`, main.js); biçimleri temsilî. `ek`: planda çizilmemiş kısa aralıklar, yalnız sur ayaktayken kapalı gösterilir.
Düzeltilen hatlar: Magnesia Kapısı çevresi (sur Doğu Gymnasionu'nun içinden geçiyordu), Bizans suru (Arkadiane'nin ve tiyatronun üstünden geçiyordu).
Panayırdağ'ın kuzeyinde, stadyum ve Vedius yanında sur çizilmedi: elimizdeki planda o bölümün hattı yok.

## Zaman geçişi (`main.js`: `zamanaGit`, `cubukla`, `zamanAdim`, `yapiTik`; `gorunum.js`: `anit`, `buyu`, `yukselen`)
Düğme ya da çubuk yılı birden değiştirmez, yıllar akar (dönem başına ≈ 1–3 sn). Yapı alttan yukarı örülür, yıkılırken üstten dökülür (0,75 sn); ev topraktan yükselir; ağaç büyür / küçülür; sokak döşenir; kıyı kayar; vurgu renkleri dönemde durunca yumuşak gelir. `M.donemeGit(i, true)` ve `M.yilAyarla(yil)` geçişsizdir (denemeler için). Cihazda "hareketi azalt" açıksa geçiş yapılmaz.
Akış takılmasın diye: arazi renk döngüsü hızlandırıldı (18 → 8 ms), kent zemini tek ağda durur ve yalnız çizim listesi değişir, harabe geometrileri boş zamanda önceden kurulur (telefonda yalnız komşu dönemler).

## Çakışma denetimi (23 Aralık akşam)
Bütün dönemler sayısal olarak tarandı (ev–ev, ev–yapı, ev–yol, yapı–yapı, havada / gömülü ev). MS 150'de: sokağa taşan ev alanı ≈ 8200 → ≈ 330 m² (kalanı meydan kenarı), birbirine giren ev 39 → 13 (en çok 2,5 m), havada kalan 77 → 0, gömülü 37 → 0. Yükseklik artık arazi ağının üçgenlerinden okunur (`gridU`); yapıların taşması bundan kaynaklanıyordu.

## Bugünkü Selçuk ve müzeler
`KUR.muze`: Efes Müzesi, OSM'deki gerçek taban çizgisiyle (eskiden yanlış yerde, genel bir avluydu). `KUR.deneyim`: Efes Deneyim Müzesi. OSM'de evleri çizilmemiş sokaklara ≈ 1800 temsilî ev konur (`bosSokak`). Dört köşeli evlere kırma kiremit çatı (`kirmaCati`).

## Yürüyüşte çarpışma (`main.js`, `carp`)
Sıradan evler taban dikdörtgeniyle (24 m'lik ızgarada aranır), anıtlar bel hizasından (zeminden 1 m) atılan ışınla durdurur; duvara çarpınca duvar boyunca kayılır.
Kapıdan ve sütun arasından geçilir. Yürüyüş bir evin içinde başlarsa dışarı çıkana kadar engellenmez.

## Yer listesi ve olay işaretleri (`main.js`)
- "☰ Yerler": bütün kartlı yapıların aranabilir listesi; o yıl haritada olmayan yapıya dokununca harita yapının ayakta olduğu yıla gider.
- Yıl çubuğundaki çizgiler `veri.js` içindeki `OLAYLAR` listesinden; çubuk bir olaya yaklaşınca balon açılır.

## Koordinatlar
x doğu, z güney, metre. Başlangıç noktası 37.9450° K, 27.3250° D (`KX` = 87787.106, `KZ` = 110950 m/derece).
Harita x −7000…6600, z −5200…5008; arazi ızgarası 426 × 320, 32 m adım.

## Veri nasıl üretildi (`tools/build_data.py`)
Girdi `ham/`, çıktı `../efes/data/`. Çalıştırma: `python3 tools/build_data.py` (numpy, scipy, opencv gerekir).
- `ham/dem.bin`: Copernicus DEM GLO-30, N37E027 karosundan kesildi.
- `ham/osm_efes.json`: OpenStreetMap (Overpass), Selçuk – Efes – Pamucak çevresi; binalar, yollar, demiryolu, dereler, kalıntılar.
- `ham/obb.json`: OSM'deki kalıntıların taban dikdörtgenleri (yapıların yeri ve yönü buradan).
- `ham/surlar_ham.json`, `arkaik_su.npy`, `arkaik_ok.npy`, `sch5_T.npy`: Scherrer'in "Historische Topographie von Ephesos" haritasından
  sayısallaştırıldı (Helenistik sur, Bizans suru, Arkaik kıyı). Harita 9 anıt üzerinden yerine oturtuldu, sapma 6–32 m.
- `ham/kiyi_mask.npz`: 11 yılın deniz maskesi (−1400, −650, −300, −100, 1, 200, 600, 1000, 1350, 1800, 2026). Kraft vd. 2007 / 2011 ve
  Stock vd. 2013 haritalarına bakılarak elle çizildi; aradaki yıllar tarayıcıda iki maske arasında yumuşak geçişle hesaplanır.
- Ham verinin indirildiği yer: Mac'te `~/Developer/efes_veri/` (DEM, OSM dökümü, makale PDF'leri). Depoda yalnız işlenmiş hâli var.

## Yakın plan ayrıntısı (24 Aralık 2026)
Her yapının iki ağı var. Uzakta `yapi.js` içindeki sade `KUR` kalıbı, kameraya yaklaşınca aynı kalıbın ayrıntılı hâli çizilir.
- `detay.js`: ortak süsleme parçaları (Korinth, İon, Dor, Toskana sütunu, saçaklık, alınlık, heykel, kapı ve pencere çerçevesi, niş). `DT` = 0 uzak, 1 telefon yakın, 2 bilgisayar yakın.
- `anitlar.js`: `sar(ad, f)` ile `KUR` kalıplarını sarar; `f` `false` dönerse sade hâl kullanılır. Celsus, kapılar, çeşmeler, Hadrianus Tapınağı, Memmius, tiyatro, odeon, tapınaklar, hamamlar, St. Jean, İsa Bey, Neron Salonu, yamaç evler, latrina, Meter.
- `main.js` `LOD`: açılma ve kapanma uzaklığı, aynı anda en çok kaç yapı, kaç yapı bellekte tutulur. Kare başına bir yapı kurulur; zaman akarken kurulmaz. `?detay=0` hepsini kapatır.
- Yüzey işareti (`k.mod(n)`, `aIs`): 0 örgü, 1 düz mermer, 2 tuğla, 3 moloz, 4 ahşap/maden, 5 karanlık/kaya. Deseni `gorunum.js` `TAS` çizer.
- `bitki.js`: yakın ağaçlar (7 tür), ot, gelincik, çalı, taş. Uzaktaki sade ağaç `U.yakin` yarıçapı içinde gizlenir.
- `pazar.js`: pazar tezgâhları; yer ve yıl listesi `yapilar.js` `PAZAR`. Yerleşim `yer.js` dizinine sorularak yapılır.
Ölçü kaynakları `veri.js` `KAYNAK` içinde `_yay` ile biten satırlar.

## Çakışma denetimi (24 Aralık 2026)
- `yer.js` (`YER`): haritada yer kaplayan her şey (yapı, cadde, sur, yol, sokak, ev, dere, bina, tezgâh) yönlü kutu + yıl aralığı olarak tutulur. Ev, tezgâh, ağaç, mezar ve ot yerleşirken `YER.ara(kutu, pay, süzgeç)` ile sorar. Yeni bir şey eklerken önce buraya yaz, sonra yerleştir.
- `arazi_yama.js`: `node efes-src/tools/arazi_yama.cjs` üretir (yerel sunucu 8765'te açık olmalı). 32 m'lik arazi ağının köşelerini yapı döşemelerinin altına indirir ve her yapının ölçülen ayak izini (`AYAK`) verir. **Yapı yeri, boyu ya da kotu değişince yeniden çalıştırılır**, `?v=` artırılır.
- `destek.js`: yıkıntı ağında yere ya da yere bağlı bir parçaya değmeyen taş, mazgal, çatı parçası atılır.
- `sokak.js`: sokaklar yapıda ve revakta kesilir, bağı olmayan parça o yıl çizilmez, kaldırım başka caddeyi kesmez.
- Temel izleri (`z`): `harabe.js` `temelIzi` yalnız en alt sırayı, araziye oturan dolu taş olarak çizer. Toprak dolgulu teras (`dolgu`): çevrede istinat duvarı, içi toprak (Domitianus terası).
- Bugünün otoparkına, hediyelikçi yoluna ve (alçak kalıntılarda) gezi patikasına taş konmaz: `yikik()` içindeki `yolda`.
- Yol ve dere çizgileri `sade()` ile sadeleşir (35–45 cm); 1934 öncesi ve sonrası aynı ırmak yatağı iki kez çizilmez (`y1`).
- Rıhtım yaşarken (10–600) kıyı çizgisi rıhtımın dış yüzünden geçer (`rhH`, `rhK`); havuz 565'e kadar açık.
- Akarsular araziye oturan şerit: uçları incelir, bugünün binalarının altında kapalı akar, eski yol geçişinde korkuluk var.
- Pazar tezgâhları: `orta` sokağın iki kenarında, yüzü sokağa dönük; `yol` + `w` verilen çizginin iki kenarında; `alan` düzgün sıralar.
- Yürüyüşte göz yüksekliği toprağa değil basılan döşemeye göre (`zeminBul`).

## Bilinen sınırlar
- Yükseklikler, cepheler ve sıradan evler şematik; taban ölçüleri ve yerler kalıntılardan.
- Kıyı: 11 yıl dışındaki yıllar ara değer; delta önünün tam biçimi tahmin.
- `kes: 'y'` ve kaynağı `genel` olan tarihler oturumda tek tek doğrulanmadı.
- Yürüyüşte 1 m'den yüksek her yüzey durdurur; daha alçak basamak ve döşemeye çıkılır.
- Panayırdağ'daki Meter kaya kutsal alanının yeri yaklaşık (Scherrer haritasındaki yazıdan). Koressos Kapısı'nın yeri ÖAW sayfasından; ölçüsü ve tarihi yayımlanmadı (temsilî).

## Önbellek
Site `.js` dosyalarını tarayıcıda 4 saat tutar. `main.js` değişince `index.html` içindeki `main.js?v=...` artırılır.
`yapi.js`, `anitlar.js`, `detay.js`, `harabe.js`, `kit.js`, `yapilar.js`, `veri.js`, `cevre.js`, `bitki.js`, `pazar.js`, `gorunum.js`, `notes.js`, `sokak.js`, `yer.js`, `destek.js`, `arazi_yama.js` değişince `main.js` başındaki `import … ?v=…` sayısı, veri dosyaları değişince `DV` artırılır. `yapi.js` sayısı `yapilar.js` içindeki import satırında da aynı olmalıdır (yoksa modül iki kez yüklenir). Aynı kural `detay.js` ve `harabe.js` için de geçerli: `grep -n "js?v=" src/*.js` ile hepsini birlikte artır.
