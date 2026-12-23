# Karlı Yol (kaykay)

Bilgisayarda klavyeyle oynanan 3B kaykay oyunu. Yayın klasörü: `../karli-yol-kaykay/` (elle düzenlenmez).

## Derleme

```
npm install
npm run build        # ../karli-yol-kaykay/ içindeki index.html ve game.js yenilenir, assets/ yerinde kalır
node build.mjs       # tek dosyalık sürüm: out/karli-yol-kaykay.html
```

`game.js` ve bütün veriler adreste sürüm etiketiyle çağrılır (`?v=`), önbellek sorunu çıkmaz.

## Dosyalar

| Dosya | Ne yapar |
| --- | --- |
| `page.html` | Ekranlar ve biçim (menü, süre, duraklatma, sonuç) |
| `src/main.js` | Yükleme, ışık ve hava, kamera, tuşlar, ana döngü |
| `src/game.js` | Kurallar ve hareket: tutuş, kayma, düşme, süre |
| `src/dil.js` | Türkçe ve İngilizce metinler |
| `src/world.js` | Yolun ve arazinin geometrisi, kar dilleri |
| `src/ground.js`, `src/matgen.js` | Yol ve kar yüzeyi; asfalt, kar, çalı dokuları açılışta ekran kartında üretilir |
| `src/plants.js`, `src/flora.js` | Bitkiler ve nerede bittikleri |
| `src/props.js` | Direkler, kar çubukları, reflektörler, evler, başlangıç ve bitiş pankartı |
| `src/skater.js`, `src/pose.js` | Kaykaycı: duruşlar, iskelet, önceden hesaplanmış kumaş |
| `src/effects.js` | Kar taneleri, tekerlekten kalkan kar, tekerlek izleri |
| `src/render.js` | Kare kurulumu: titretilmiş çizim, karelerin toplanması, hareket bulanıklığı |
| `src/quality.js` | Ekran hızına yetişecek en yüksek kaliteyi seçer |
| `src/sound.js` | Sesler (hepsi kodla üretilir) |

Sürüş ayarları `src/game.js` içinde: süre `LIMIT`, bitiş `FINISH`, hız `top`, fren `G.brake`.

Veri hazırlığı (videodan yol dokusu, arazi, kumaş benzetimi, bitki çizimi) bu depoda değil; arşivi `Developer/karli-yol-kaykay/` klasöründeki zip dosyalarında.
