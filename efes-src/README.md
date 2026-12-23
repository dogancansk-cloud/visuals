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

## Bilinen sınırlar
- Yükseklikler, cepheler ve sıradan evler şematik; taban ölçüleri ve yerler kalıntılardan.
- Kıyı: 11 yıl dışındaki yıllar ara değer; delta önünün tam biçimi tahmin.
- `kes: 'y'` ve kaynağı `genel` olan tarihler oturumda tek tek doğrulanmadı.
- Yürüyüşte bina çarpışması yok.

## Önbellek
Site `.js` dosyalarını tarayıcıda 4 saat tutar. `main.js` değişince `index.html` içindeki `main.js?v=...` artırılır.
`yapi.js`, `yapilar.js`, `veri.js`, `cevre.js`, `notes.js` değişince `main.js` başındaki `import … ?v=…` sayısı, veri dosyaları değişince `DV` artırılır.
