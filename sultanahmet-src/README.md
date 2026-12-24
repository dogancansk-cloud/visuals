# Sultanahmet Camii: iki sayfa

- `sultanahmet/` içeride gezinti (harim, üst mahfil, hünkâr mahfili; 13 durak).
- `sultanahmet-insaat/` yapım aşamaları dioraması (1609–1620, 8 aşama; bütün külliye; kesit düğmesi).

Derleme adımı yok, düz ES modülleri; three.js `istanbul3d-v2/lib` klasöründen gelir. İkinci sayfa caminin içini, dışını ve dokularını birinciden alır.

**Kaynaklar**
- Renk, bezeme, yazı, vitray, çini, taş ve cephe düzeni: Doğancan Işık'ın Sultanahmet fotoğrafları (konum bilgisiyle seçildi). Kaynak fotoğraflar depoya konmaz; yalnız 27 küçük yüzey dokusu `sultanahmet/doku/atlas.jpg` ve tek fotoğraftan açılmış ana kubbe `kubbe.jpg`. Dokularda insan yoktur.
- Taban çizgileri: OpenStreetMap (ODbL). Ölçüler: TDV İslâm Ansiklopedisi (kubbe 22,40 m; yayınlarda 23,5 m de geçer), kubbe tepesi 43 m. Ara yüksekliklerin çoğu fotoğraftaki orandan.
- Yapım tarihleri: Ü. Rüstem (2021), Belleten 302 (2021, şantiye defterleri), istanbultarihi.ist, TDV. 1611–12 aşamasının tarihi tahminî.
- Yakın fotoğrafı olmayanlar (mihrap nişi, minber merdiveni, hünkâr mahfili) plan ve yayınlardan; hamam, imaret, dârüşşifa ve Hünkâr Kasrı'nın biçimi tahminî. İskele, vinç, insan, çadır ve evler temsilî. Atmeydanı anıtları bilerek konmadı.

**Koordinat**: metre; başlangıç ana kubbenin merkezi; u güneybatı (kıbleye bakınca sağ), v kuzeybatı (avlu yönü), y harim döşemesinden yükseklik; dış avlu −2. Harita (v2): merkez (−176,3; 2019,3), dönüklük 133,95°.

**Dosyalar**
- `sultanahmet/src`: `kit.js` geometri yardımcıları · `ortak.js` ölçü ve renkler · `malzeme.js` gölgelendirici (iç ve dış) · `ic.js` içi · `dis.js` dışı, avlu, minareler · `yerler.js` duraklar ve kart metinleri · `gez.js` yürüyüş ızgarası · `gezinti.js` sayfa.
- `sultanahmet-insaat/src`: `veri.js` aşamalar, metinler ve her parçanın o aşamadaki yüksekliği (`KES`) · `kulliye.js` taban ve külliye · `santiye.js` iskele, kalıp, vinç, insanlar, çadırlar · `gok.js` fon · `main.js` sayfa.
- `tools/isik.mjs`: içerinin ışığını önceden hesaplar. `kit.js`, `ortak.js` ya da `ic.js` geometrisi değişince çalıştırılır: `node sultanahmet-src/tools/isik.mjs 256` (yaklaşık 7 dakika). Çalıştırılmazsa sayfa konsola "ışık dosyası eski" yazar ve o parça düz ışıkla çizilir.
- `tools/kararlilik.mjs`: içerideki geometri bütün tarayıcılarda aynı köşe sırasını veriyor mu (ışık dosyası sıraya bağlı). `isik.mjs`'ten önce çalıştırılır; yarım dakikadan kısa sürer.
- `tools/carpisma.mjs`: dioramada insan, ağaç, ev ve şantiye parçalarının yapıların içine girip girmediğini, insanların yere basıp basmadığını sekiz aşama için denetler. `kulliye.js`, `santiye.js` ya da `dis.js` değişince çalıştırılır.
- Dokuları fotoğraftan çıkaran betikler Doğancan'ın Mac'inde: `~/Developer/sultanahmet_foto` (`atlas.py`, `kamera.py`).

**Kurallar**
- Dosya değişince iki sayfadaki `?v=` sürümü birlikte artırılır.
- Kesit yüzeyi, kesilen parçanın arka yüzü boyanarak çizilir; bu yüzden duvar, döşeme ve toprak kapalı kabuk olmalı, iki kabuk üst üste binmemeli.
- Dış kabuğun harimin boşluğuna taşan parçası `malzeme.js` içindeki `BOSLUK` ile gizlenir (`main.js`: `kabuk`).
- Sayfa yalnız görüntü değişince çizilir (`iste()`); sahneyi değiştiren yeni kod bunu çağırmalı.

**Deneme bağlantıları**: `?dil=tr|en`, `?tel=1` (telefon dokusu), `?a=0…7` (aşama), `?kesit=1`, `?cam=x,y,z,hx,hy,hz` (not bağlantısı), `?dur=1` (döngüsüz; konsolda `kam([...])`).
