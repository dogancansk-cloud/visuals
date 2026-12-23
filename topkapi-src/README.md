# Topkapı Sarayı 3D

Yayındaki sayfa: `topkapi/` (derleme adımı yok, düz ES modülleri; three.js `istanbul3d-v2/lib` klasöründen gelir).

**Kaynaklar**
- Biçim, renk ve dokular: Doğancan Işık'ın Topkapı Sarayı fotoğrafları (konum bilgisiyle seçildi). Kaynak fotoğraflar depoya konmaz; yalnız 20 küçük yüzey dokusu `topkapi/doku/atlas.jpg` içindedir.
- Taban çizgileri: OpenStreetMap (ODbL). Arazi: Copernicus DEM GLO-30, `tools/arazi.py` → `topkapi/data/arazi.json`.
- Tarihler: TDV İslâm Ansiklopedisi "Topkapı Sarayı", istanbultarihi.ist, Wikipedia. Yükseklikler çoğu yapıda yayımlanmış ölçüye değil fotoğraftaki oranlara dayanır.
- Sayfadaki "Kaynak" düğmesi her yapının dayanağını gösterir: mavi fotoğraf, sarı plan ve yayın, turuncu tahminî biçim.

**Dosyalar (`topkapi/src`)**
- `kit.js` geometri yardımcıları; koordinat "saray çerçevesi" (u doğu-güneydoğu, v güney-güneybatı, y deniz seviyesinden metre). Harita: x = 400 + u·cos 28,2° − v·sin 28,2°, z = 1230 + u·sin 28,2° + v·cos 28,2°.
- `avlu2.js`, `avlu3.js`, `avlu4.js`, `harem.js` yapılar · `zemin.js` avlu zeminleri · `ic.js` üç iç mekân · `cevre.js` arazi, 1. avlu, gökyüzü · `agac.js`, `agaclar_yer.js` ağaçlar · `malzeme.js` tek gölgelendirici · `gez.js` yürüyüş ve çarpışma ızgarası · `main.js` arayüz.
- `veri.js` yapı listesi: her yapı ayrı parçadır; `yil` yapım yılı, `ek` yenileme yılları, `k` kaynak türü, `bak` kamera. Yıl sürgülü tarihî diorama bu alanlardan başlar.

**Haritada**: `istanbul3d-v2/src/topkapi.js` aynı yapı kodunu az ayrıntıyla (q = 1) kurar. Yapı değişince iki sayfanın da `?v=` sürümü artırılır.
