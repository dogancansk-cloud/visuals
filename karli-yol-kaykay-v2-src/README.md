# Karlı Yol 2 (kaykay, üç harita)

Bilgisayarda klavyeyle, telefonda iki başparmakla oynanan 3B kaykay oyununun ikinci sürümü. Yayın klasörü: `../karli-yol-kaykay-v2/` (elle düzenlenmez).
İlk sürüm `../karli-yol-kaykay/` adresinde olduğu gibi duruyor.

- `?h=no` → Norveç, Rv52 Hemsedal (ilk sürümün haritası, yeni çizim hattında)
- `?h=iz` → İzlanda, 56 numaralı yol Vatnaleið (alçak güneş, yerden esen kar)
- `?h=h3` → İzlanda, Batı Fiyortları, 60 numaralı yol, Fossá (altın otlar, deniz; arazinin rengi doğrudan videodan)
- parametresiz → harita seçme ekranı

## Derleme

```
npm install
npm run build        # ../karli-yol-kaykay-v2/ içindeki index.html ve game.js yenilenir, assets/ yerinde kalır
ONLINE=1 npm run build   # süre tablosu ve canlı yarış da açık (veritabanında kuralları yayınlanmış olmalı)
node build.mjs       # tek dosyalık sürüm: out/karli-yol-2.html
```

`game.js` ve bütün veriler adreste sürüm etiketiyle çağrılır (`?v=`). Yalnız seçilen haritanın dosyaları indirilir (`assets/no/…`, `assets/iz/…`, `assets/h3/…`; ortak dosyalar `assets/` altında). Telefonlar bazı dosyaların küçüğünü `assets/tel/` içinden alır.

## Dosyalar

| Dosya | Ne yapar |
| --- | --- |
| `page.html` | Ekranlar ve biçim (harita seçimi, menü, süre, duraklatma, sonuç) |
| `src/maps.js` | Haritaların ayarları: en uzun sürüş süresi, başlangıç ve bitiş, ışık, rüzgârın gücü ve yönü, kar dilleri (Norveç ve Batı Fiyortları), evler |
| `src/main.js` | Yükleme, hava, tuşlar, ana döngü; İzlanda'da alçak güneş ve kaykaycının gölgesi; yükleme hataları ve ekran kartının görüntüyü bırakması için ayrı mesajlar |
| `src/game.js` | Kurallar ve hareket: tutuş, kayma, düşme, yan rüzgâr, hız (ayakta en çok 77, çömelince 104 km/sa), ileri sayan süre |
| `src/ride.js` | Kaykaycının, tahtanın ve arkadaki kameranın yeri; düşerken kamera savrulan gövdeyi izler |
| `src/motion.js` | Gövdenin yön tuşuna cevabı: önce baş, sonra omuz, kalça, tahta; dönüşün gerçek kuvvetine göre yatma, doğrulurken karşı yana yatma |
| `src/fall.js` | Düşme: ağırlık, eklem ve yer temasıyla önceden hesaplanmış sekiz düşüşten uygun olanı seçer ve okur |
| `src/device.js` | Telefon mu bilgisayar mı (bir kez, indirme başlamadan karar verilir); telefonda resmin maliyeti (`COST`), yan çevirme, tam ekran, akıcılık ölçümü |
| `src/touch.js` | Dokunmatik kontrol: bir başparmak kaydırarak yön verir, öbürü it/çömel ve fren düğmelerini tutar |
| `src/dil.js` | Türkçe ve İngilizce metinler |
| `src/glsl.js` | Ortak çizim kodu. Norveç ekran renkleriyle, İzlanda baştan sona ışık değerleriyle hesaplanır |
| `src/render.js` | Kare kurulumu: HDR, yerden esen karın ışıklı katmanı, karelerin toplanması, parıltı, ton eşleme |
| `src/sky.js` | Gökyüzü: Norveç'te hesapla, İzlanda'da videodan (`gok.jpg` ayrıntı, `gok.bin` ışık); videonun görmediği kısımlar aynı gökten kaydırılmış bulut dokusuyla tamamlanır |
| `src/world.js` | Yolun ve arazinin geometrisi, tutuş haritası; Norveç'te kar dilleri (İzlanda'da kar, videoda durduğu yerde durur) |
| `src/ground.js`, `src/matgen.js` | Yol ve kar yüzeyi; İzlanda'da videodan çıkarılan kar haritası (`yolNN.webp`, 24 px/m), ıslak asfalt, güneş yolu, direk ve taş gölgeleri |
| `src/coast.js` | Batı Fiyortları: yol ve arazi doğrudan videonun kareleridir. Parlaklık (`yolNN`, `yanNN`) ve renk (`yrnNN`, `rnkNN`) ayrı dosyalarda; asfaltın ve karın ince dokusu da filmden (`inceNN`). Karşı kıyı (`uzak`), yolun sonundaki kayalık (`ucurum`), deniz |
| `src/coastside.js` | Batı Fiyortları'nın yol kenarı: videodaki yerlerinde sarı dikmeler, elektrik hattı, Fossá çiftliği (kulübe, çit, evler), sırttaki kayalar |
| `src/shaders.js` | Uzak arazi, esen kar katmanları, kaykaycı |
| `src/props.js` | Yol kenarı: direkler (İzlanda'da videodaki yerlerinde), kar çubukları, elektrik hattı, hava direği, yol durumu panosu, tabelalar, taşlar, pankartlar |
| `src/rocks.js` | İzlanda'da kardan çıkan taşların yeri: taşın kendisi (`props.js`) ve yerdeki gölgesi (`ground.js`) aynı hesaptan çıkar |
| `src/plants.js`, `src/flora.js` | Bitkiler: Norveç'te çalı ve kuru ot; Batı Fiyortları'nda rengini altındaki film karesinden alan ot, çiftliğin ağaçları ve çalıları (`assets/h3/esya.json`) |
| `src/skater.js`, `src/pose.js` | Kaykaycı: duruşlar, iskelet, önceden hesaplanmış kumaş (35 duruş ve ara biçim, düşmeler için 12 biçim) |
| `src/effects.js` | Kar taneleri, tekerlekten ve düşen gövdeden kalkan kar, düşmenin sonunu örten savrulan kar, tekerlek izleri |
| `src/quality.js` | Ekran hızına yetişecek en yüksek kaliteyi seçer; telefonun ayrı basamakları var (en küçüğü de yetmezse saniyede 30 kare); tutan ayarı harita başına hatırlar (`karliyol.kalite.<harita>`) |
| `src/ghost.js`, `src/rival.js`, `src/board.js`, `src/net.js`, `src/signin.js`, `src/names.js` | Hayalet yarışı ve süre tablosu (Firebase Realtime Database, `ky/`). Şimdilik yalnız kendi en iyi sürüşünün hayaleti açık |
| `src/live.js`, `src/wire.js`, `src/stream.js` | Canlı yarış odaları (en çok dört kişi). Şimdilik kapalı |
| `src/sound.js` | Sesler: hazır ses dosyalarını sürüşe göre karıştırır (`assets/ses/`, Batı Fiyortları'nda ayrıca `assets/h3/deniz.mp3`). Rüzgâr, asfalttaki teker sesi, adımlar ve düşüş sesleri kamu malı (CC0) gerçek kayıtlar, ötekiler hesaplanmış seslerdir; kaynakları `lisanslar.txt` içinde. Üç ses düzeyi (açık, az, kapalı; `M` tuşu), sekme gizlenince susar |

## Telefon

- `src/device.js` dokunmatik cihazı tanır: daha küçük resim (nokta başına en çok 2,2), daha hafif geçişler, seyrek zemin ağı, `assets/tel/` içindeki küçük dosyalar (aynı kaykaycı, %45 nokta; küçük dokular). Bilgisayardaki görüntü bundan etkilenmez.
- Adrese `?tel=1` eklenince bilgisayarda da telefon sürümü çalışır, `?tel=0` tersini yapar. `?olc` sonuç kartına kare hızını yazar (sekme kapanana kadar açık kalır).
- Yalnız yatay oynanır; dik tutulunca "Telefonu yan çevir" ekranı çıkar ve sürüş durur.
- iPhone'da tarayıcı tam ekrana izin vermez: "Tam ekran" düğmesi ana ekrana eklemeyi anlatır (`manifest.webmanifest`, `simge-*.png`). Android ve iPad'de düğme doğrudan tam ekran yapar.
- `kapak-*-tel.jpg` (1980×660) telefonun yükleme resmi: geniş ekranda da oyunun ilk karesiyle çakışır.
- `assets/tel/sk.*` karakter değişince yeniden üretilir (`hafif.mjs`, Mac arşivindeki karakter araçlarında).

Sürüş ayarları: harita başına `src/maps.js` (`LIMIT`, `FINISH`, `wind`, `windPush`), ortak fizik `src/game.js`.

Kapak resimleri (`kapak-iz.jpg`, `kapak-no.jpg`, `kapak-h3.jpg`, 2592×1080) oyunun kendi menü görüntüsüdür; yükleme ekranından oyuna geçiş bu yüzden kesintisizdir. Menü kamerası ya da ışık değişirse yeniden çekilir (adres sonuna `#demo` eklenince oyun kendi kendine sürer; ekran görüntüsü arayüz gizlenerek alınır). `og.jpg` 1200×630 paylaşım resmidir. Üçü de yayın klasöründe durur.

En iyi süreler tarayıcıda harita başına saklanır (`karliyol.best.no`, `karliyol.best.iz`, `karliyol.best.h3`); Norveç ilk sürümdeki süreyi devralır.

Düşmenin süre cezası `src/game.js` içindeki `FALL` (1,75 sn); kayıtlı düşüşler bu süreye göre hesaplandı.

Sayaç sıfırdan ileri sayar, skor bitiş süresidir (kısa olan iyi). `LIMIT` yalnız en uzun sürüş süresidir (Norveç 150, İzlanda haritaları 240 sn); dolarsa sürüş bitmemiş sayılır. Sürüşü hızlandıran ya da yavaşlatan her değişiklikte `src/game.js` içindeki `RULES` bir artar (şimdi 2): farklı kuralların süreleri ve hayaletleri karşılaştırılmaz, süre tablosunda ayrı tutulur. `kural-ky.json` her kural ve harita için inanılır en kısa süreyi de içerir.

Ses dosyalarının hazırlanışı (kayıtların kesilmesi, hesaplanan sesler, ölçümler) bu depoda değil; arşivi `Developer/karli-yol-kaykay/ses-atolyesi.zip`.

Batı Fiyortları'nın telefon dosyaları (`assets/tel/h3/`) büyüklerin yarı boyudur.

Veri hazırlığı (videodan yol şeridi ve gökyüzü, arazi, güneş gölgesi) bu depoda değil; arşivi `Developer/karli-yol-kaykay/` klasöründeki zip dosyalarında.
