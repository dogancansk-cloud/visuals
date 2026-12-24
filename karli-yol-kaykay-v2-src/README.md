# Karlı Yol 2 (kaykay, iki harita)

Bilgisayarda klavyeyle oynanan 3B kaykay oyununun ikinci sürümü. Yayın klasörü: `../karli-yol-kaykay-v2/` (elle düzenlenmez).
İlk sürüm `../karli-yol-kaykay/` adresinde olduğu gibi duruyor.

- `?h=no` → Norveç, Rv52 Hemsedal (ilk sürümün haritası, yeni çizim hattında)
- `?h=iz` → İzlanda, 56 numaralı yol Vatnaleið (alçak güneş, yerden esen kar)
- parametresiz → harita seçme ekranı

## Derleme

```
npm install
npm run build        # ../karli-yol-kaykay-v2/ içindeki index.html ve game.js yenilenir, assets/ yerinde kalır
node build.mjs       # tek dosyalık sürüm: out/karli-yol-2.html
```

`game.js` ve bütün veriler adreste sürüm etiketiyle çağrılır (`?v=`). Yalnız seçilen haritanın dosyaları indirilir (`assets/no/…`, `assets/iz/…`; ortak dosyalar `assets/` altında).

## Dosyalar

| Dosya | Ne yapar |
| --- | --- |
| `page.html` | Ekranlar ve biçim (harita seçimi, menü, süre, duraklatma, sonuç) |
| `src/maps.js` | İki haritanın ayarları: süre, başlangıç ve bitiş, ışık, rüzgâr, kar dilleri, evler |
| `src/main.js` | Yükleme, hava, kamera, tuşlar, ana döngü; İzlanda'da alçak güneş ve kaykaycının gölgesi |
| `src/game.js` | Kurallar ve hareket: tutuş, kayma, düşme, yan rüzgâr, süre |
| `src/dil.js` | Türkçe ve İngilizce metinler |
| `src/glsl.js` | Ortak çizim kodu. Norveç ekran renkleriyle, İzlanda baştan sona ışık değerleriyle hesaplanır |
| `src/render.js` | Kare kurulumu: HDR, yerden esen karın ışıklı katmanı, karelerin toplanması, parıltı, ton eşleme |
| `src/sky.js` | Gökyüzü: Norveç'te hesapla, İzlanda'da videodan (`gok.jpg` ayrıntı, `gok.bin` ışık) |
| `src/world.js` | Yolun ve arazinin geometrisi, kar dilleri |
| `src/ground.js`, `src/matgen.js` | Yol ve kar yüzeyi; İzlanda'da ıslak asfalt, güneş yolu, direk gölgeleri |
| `src/shaders.js` | Uzak arazi, esen kar katmanları, kaykaycı |
| `src/props.js` | Yol kenarı: direkler, kar çubukları, elektrik hattı, hava direği, tabelalar, pankartlar |
| `src/plants.js`, `src/flora.js` | Norveç'teki bitkiler |
| `src/skater.js`, `src/pose.js` | Kaykaycı: duruşlar, iskelet, önceden hesaplanmış kumaş |
| `src/effects.js` | Kar taneleri, tekerlekten kalkan kar, tekerlek izleri |
| `src/quality.js` | Ekran hızına yetişecek en yüksek kaliteyi seçer; tutan ayarı harita başına hatırlar (`karliyol.kalite.<harita>`) |
| `src/sound.js` | Sesler (hepsi kodla üretilir) |

Sürüş ayarları: harita başına `src/maps.js` (`LIMIT`, `FINISH`, `wind`, `windPush`), ortak fizik `src/game.js`.

Kapak resimleri (`kapak-iz.jpg`, `kapak-no.jpg`, 2592×1080) oyunun kendi menü görüntüsüdür; yükleme ekranından oyuna geçiş bu yüzden kesintisizdir. Menü kamerası ya da ışık değişirse yeniden çekilir (adres sonuna `#demo` eklenince oyun kendi kendine sürer; ekran görüntüsü arayüz gizlenerek alınır). `og.jpg` 1200×630 paylaşım resmidir. Üçü de yayın klasöründe durur.

En iyi süreler tarayıcıda harita başına saklanır (`karliyol.best.no`, `karliyol.best.iz`); Norveç ilk sürümdeki süreyi devralır.

Veri hazırlığı (videodan yol şeridi ve gökyüzü, arazi, güneş gölgesi) bu depoda değil; arşivi `Developer/karli-yol-kaykay/` klasöründeki zip dosyalarında.
