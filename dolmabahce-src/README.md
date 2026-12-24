# Dolmabahçe Sarayı 3D

Yayındaki sayfa: `dolmabahce/` (derleme adımı yok, düz ES modülleri; three.js `istanbul3d-v2/lib` klasöründen gelir). Topkapı sayfasının (`topkapi/`) kardeşi: aynı geometri yardımcısı ve arayüz düzeni.

**Kaynaklar**
- Biçim, renk ve dokular: Doğancan Işık'ın Dolmabahçe fotoğrafları (konum bilgisiyle seçildi) ve Wikimedia Commons. Kaynak fotoğraflar depoya konmaz; yalnız kırpılıp düzeltilmiş küçük yüzey dokuları `dolmabahce/doku/` içindedir (liste aşağıda).
- Taban çizgileri: OpenStreetMap (ODbL). Arazi: Copernicus DEM GLO-30. Çevredeki şehir: İstanbul 3D v2 verisi (Overture Maps, GlobalBuildingAtlas CC BY-NC 4.0). Hepsi `tools/arazi.py` → `dolmabahce/data/`.
- Tarihler ve metinler: TDV İslâm Ansiklopedisi ("Dolmabahçe Sarayı", "Dolmabahçe Camii", "Camlı Köşk"), istanbultarihi.ist makaleleri, Wikipedia (saat kulesi, stadyum). Yükseklikler çoğu yerde yayımlanmış ölçüye değil fotoğraftan çözülen kameraya dayanır.
- Muayede Salonu ölçüsü: kartta TDV'nin 25 × 37 m'si yazar. Fotoğraflardan çözülen modelde kubbeli orta kare 26 m, yan bölümlerle içeriden boy ≈ 44 m; yayımlanan ölçü bölümlerin hangisini saydığını belirtmiyor.
- Sayfadaki "Kaynak" düğmesi her yapının dayanağını gösterir: mavi fotoğraf, sarı plan ve yayın, turuncu tahminî biçim (Kuşluk grubu, Koltuk Kapısı, hizmet daireleri).

**Dosyalar (`dolmabahce/src`)**
- `kit.js` geometri yardımcıları; koordinat "saray çerçevesi" (u rıhtım boyunca doğu-kuzeydoğu, v denize doğru, y deniz seviyesinden metre). Harita: x = 1809,6 + u·cos 20,613° + v·sin 20,613°, z = −1726,5 − u·sin 20,613° + v·cos 20,613°. Kat döşemeleri: 4,8 ve 12,0 m; bahçe 1,62 m.
- `saray.js` Selamlık, Harem, Veliaht, bağlantı kanatları · `muayede.js` Muayede Salonu'nun dışı · `cephe.js` cephe düzeni · `kapi.js` Saltanat ve Hazine kapıları · `rihtim.js` rıhtım, parmaklık, deniz kapıları, duvarlar · `bahce.js` bahçeler ve havuzlar · `cevreyapi.js` daireler, köşkler, saat kulesi, cami, Eski Açık · `kesik.js` oymalı taç ve parmaklıkların çizgileri · `nesneler.js` çok tekrar eden parçalar (vazo, baba, panel).
- `ic.js` iç mekân listesi (kamera, ışık, sınır) · `icort.js` ortak iç parçalar · `ic_muayede.js`, `ic_kristal.js`, `ic_sufera.js`, `ic_ataturk.js`. İç mekân kodu ve `doku/ic.jpg` ilk girişte yüklenir.
- `cevre.js` arazi, cadde, şehir, gökyüzü, deniz ve saray yansıması · `agac.js`, `agaclar_yer.js` ağaçlar · `malzeme.js` tek gölgelendirici (gündüz, gece ışıldakları, iç mekân) · `hucre.js` doku hücreleri (araç yazar) · `gez.js` yürüyüş ızgarası; `dolgu` kapalı yapıların, `kapali` havuzların içini yürüyüşe kapatır, çitler geometriden engel sayılır, fener, bank, budanmış çalı ve ağaç gövdesi `main.js` → `ENGEL` ile eklenir · `main.js` arayüz.
- `veri.js` yapı listesi: `yil` yapım yılı, `k` kaynak türü, `bak` kamera, `yur` "Buradan yürü" başlangıcı (yoksa düğme çıkmaz), `is`/`iz` gece ışığı, `m` kart metni. Metin ya da tarih yalnız burada değişir.
- Bir dosya değişince `?v=` sürümü bütün sayfada (ve haritadaki `istanbul3d-v2/src/dolmabahce.js` içinde) birlikte artırılır. `doku/` ya da `data/` değişince `main.js` başındaki `SV` de artar.
- Etiketler: kamerayla etiket arasında bir yapı varsa etiket gizlenir (`main.js` → `ortuk`; yapının taban çizgisi `k.dolgu`'dan, yüksekliği model kutusundan). Yakın bakışta uzaktaki etiketler de gizlenir.
- Döşemeler `malzeme.js` içinde çizilir: meydan ve Hazine Kapısı önü granit küp taş (Doğancan'ın saat kulesi fotoğrafları), rıhtım büyük levha taş. İki döşemenin taş boyu yaklaşıktır.
- Saat kulesinin panolu mermer kaidesi, köşelerindeki dört küçük çeşme, yanındaki çim ve çalılar Doğancan'ın 31 Aralık 2024 fotoğrafından (ED8F6893). Çim çizgisi yaklaşıktır.
- Cadde ağaçlarının OpenStreetMap noktalarından asfalta düşenler `agaclar_yer.js` içinde kaldırıma alınır. Çimde durmayan ağaca `agacDipleri` taş çerçeveli toprak açar (çimler `ortak.js` → `YESIL`).
- `yer.jpg` 1400 m'ye kadar yakın araziyi örter; daha uzaktaki kaba arazide evlerin durduğu yer düz toprak, ötesi kent dokusudur (`malzeme.js`, m = 42).

**Araçlar (`tools`)**
- `arazi.py` arazi, yakın şehir ve bahçe çizgileri.
- `atlas.py <hücre klasörü>` düzeltilmiş yüzey parçalarını iki atlasa (`dis.jpg`, `ic.jpg` ve telefon için `_s`) yerleştirir, `hucre.js`'i yazar. Hücre görselleri depoda değildir.

**Haritada**: `istanbul3d-v2/src/dolmabahce.js` aynı yapı kodunu az ayrıntıyla (q = 1, ≈107 bin üçgen) kurar; veri tarafı `istanbul3d-v2-src/tools/dolmabahce2_patch.py`.

**Doku kaynakları** (kırpıldı, perspektifi düzeltildi, ışığı eşitlendi)

| Kaynak | Lisans | Kullanılan yer |
|---|---|---|
| Doğancan Işık | sahibinin izniyle | cephe kemerleri, girlant, serit, sütun başlıkları, akantus, alınlık, kule; mermer ve taş yüzeyleri (bir kısmı Topkapı atlasından) |
| Julian Lupyan: "Treasury Gate", "Gate to the Bosporus", "Atrium of the Crystal Staircase, Dolmabahçe Palace, Istanbul" | CC0 | Hazine Kapısı tepeliği ve kitabesi, deniz kapısı tacı, Kristal Merdiven frizi ve sütunu |
| Ninara (Flickr 52146794253, 52146796813) | CC BY 2.0 | Hazine ve Saltanat kapılarının niş, kemer, oval ve frizleri |
| Allie Caulfield: "2007-03-11 03-17 Istanbul 097 Dolmabahce Palast" (Flickr 2718370501) | CC BY 2.0 | Kristal Merdiven parkesi ve bordürü |
| Sergey A.: "20260208 Dolmabahçe Palace (96451)", "20260208 Interior of Dolmabahçe Palace 03, 04, 07, 08, 10" dizisi | CC BY 4.0 | Muayede ve Süfera salonları ile Atatürk'ün odasının yüzeyleri |

CC BY-SA fotoğraflar yalnız bakmak için kullanıldı, dokuya girmedi. Dokularda insan yoktur; tabloların ve portrelerin yerinde boş çerçeve durur.
