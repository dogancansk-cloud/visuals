# Karlı Yol 2 (kaykay, üç harita + yeniden yapılan Aurland)

**Aurland (`?h=fv`) 30 Aralık 2026'dan beri kapalı:** Doğancan görüntüsünü yetersiz buldu, harita yol fotoğraflarından yeniden yapılıyor. Kart sayfadan çıkarıldı, adresi harita seçmeye gider; `?h=fv&yapim` yine açar. Açmak için: `src/maps.js` `CLOSED`, `page.html`'deki `KAPALI` parçası, `build.mjs` (açıklama metni ve `dataset.h`).

Bilgisayarda klavyeyle, telefonda iki başparmakla oynanan 3B kaykay oyununun ikinci sürümü. Yayın klasörü: `../karli-yol-kaykay-v2/` (elle düzenlenmez).
İlk sürüm `../karli-yol-kaykay/` adresinde olduğu gibi duruyor.

- `?h=no` → Norveç, Rv52 Hemsedal (ilk sürümün haritası, yeni çizim hattında)
- `?h=iz` → İzlanda, 56 numaralı yol Vatnaleið (alçak güneş, yerden esen kar)
- `?h=h3` → İzlanda, Batı Fiyortları, 60 numaralı yol, Fossá (altın otlar, deniz; arazinin rengi doğrudan videodan)
- `?h=fv` → Norveç, Aurland, Fv50: dağdan Vassbygdevatnet'e inen eski yol (6,9 km, dört firkete, beş tünel). Filmden değil, yol kaydından ve lazer arazisinden kurulu tek parça dünya (aşağıda "Aurland haritası")
- parametresiz → harita seçme ekranı

## Derleme

```
npm install
npm run build        # ../karli-yol-kaykay-v2/ içindeki index.html, game.js ve giris.js yenilenir, assets/ yerinde kalır
ONLINE=0 npm run build   # süre tablosu ve canlı yarış kapalı sürüm
node build.mjs       # tek dosyalık sürüm: out/karli-yol-2.html
```

`game.js` ve bütün veriler adreste sürüm etiketiyle çağrılır (`?v=`). Yalnız seçilen haritanın dosyaları indirilir (`assets/no/…`, `assets/iz/…`, `assets/h3/…`, `assets/fv/…`; ortak dosyalar `assets/` altında). Telefonlar bazı dosyaların küçüğünü `assets/tel/` içinden alır.

## Dosyalar

| Dosya | Ne yapar |
| --- | --- |
| `page.html` | Ekranlar ve biçim (harita seçimi, menü, süre, duraklatma, sonuç) |
| `src/maps.js` | Haritaların ayarları: en uzun sürüş süresi, başlangıç ve bitiş, yolun eğimi (`LIFT`), ışık, rüzgârın gücü ve yönü, kar dilleri (Norveç ve Batı Fiyortları), evler |
| `src/main.js` | Yükleme, hava, tuşlar, ana döngü; İzlanda'da alçak güneş ve kaykaycının gölgesi; yükleme hataları ve ekran kartının görüntüyü bırakması için ayrı mesajlar |
| `src/game.js` | Kurallar ve hareket: tutuş, kayma, düşme, yan rüzgâr ve birazdan gelecek esintinin haberi, yokuşa bağlı hız (%7,5 eğimde ayakta en çok 77, çömelince 104 km/sa; dik yerde daha çok, yatık yerde daha az), ileri sayan süre. Yalnız Aurland haritasında viraj tutuş sınırı (`maps.js` `hold`): tekerlekler kuru asfaltta 8,4, buzda 3 m/sn² yana tutar; fazlası tahtayı dışa kaydırıp hız kestirir, iki katını aşınca düşürür; öteki haritaların kuralı ve süreleri aynı kalır |
| `src/ride.js` | Kaykaycının, tahtanın ve arkadaki kameranın yeri. Kamera dönüşü gecikmeyle izler: virajda içe doğru savrulur ve virajla birlikte yatar; frende, kaymada ve düşüşte yaklaşır, alçalır ve yana geçer; hızlandıkça görüş açısı 40°'den 60°'ye (Norveç'te 55°) açılır; menüde sabit durur (kapak resimleriyle aynı görüntü), geri sayımda kaykaycının arkasına iner. Ne kadar savrulacağı haritaya göre `maps.js` içindeki `cam` ile ayarlanır |
| `src/motion.js` | Gövdenin yön tuşuna, yola ve kendi ağırlığına cevabı: önce baş, sonra omuz, kalça, tahta; dönüşün gerçek kuvvetine göre yatma, doğrulurken karşı yana yatma. Hiçbir hareket hepsi birden başlayıp bitmez (çömelirken önce dizler, sonra gövde ve eller; kalkarken önce kollar; kaymaya girerken önce el yere iner, sonra tahta döner); tuşa kısa dokunuş ağırlık kaydırmadır, tam dönüş değil; kollar omuzdan sarkar, arkadan gelir ve dış kol dönüş sürdükçe kalkar; hız artıp azaldıkça gövde sallanır, yol dizlere vurur, denge ara ara kaçıp toparlanır (karda daha sık); hızlıyken çömelmeyi bırakınca dik durup kollarını açar (rüzgârla fren); baş yolun gideceği yere bakar. Kurallara hiçbir şey geri vermez: süreler ve hayaletler etkilenmez |
| `src/fall.js` | Düşme: ağırlık, eklem ve yer temasıyla önceden hesaplanmış sekiz düşüşten uygun olanı seçer ve okur |
| `src/device.js` | Telefon mu bilgisayar mı (bir kez, indirme başlamadan karar verilir); telefonda resmin maliyeti (`COST`), yan çevirme, tam ekran, akıcılık ölçümü |
| `src/touch.js` | Dokunmatik kontrol: bir başparmak kaydırarak yön verir, öbürü it/çömel ve fren düğmelerini tutar |
| `src/dil.js` | Türkçe ve İngilizce metinler |
| `src/glsl.js` | Ortak çizim kodu. Norveç ekran renkleriyle, İzlanda baştan sona ışık değerleriyle hesaplanır. `WISP`: esen karın biçimi, ışığı ve kaykaycının önünden geçen kısmı; miktarı `maps.js` `snow` |
| `src/render.js` | Kare kurulumu: HDR, yerden esen kar (üç haritada aynı hesap: yola paralel ince bir katmanda rüzgârla akan tüyler, yarı boyda çizilip derinliğe göre yerine oturtulur), karelerin toplanması, parıltı, ton eşleme. İzlanda haritalarında ışıktan ekrana geçiş telefonun kendi HDR→SDR çevirisinin aynısıdır (`ootf`, altı film karesinde %1 içinde) |
| `src/sky.js` | Gökyüzü: Norveç'te hesapla, İzlanda'da videodan (`gok.jpg` ayrıntı, `gok.bin` ışık); videonun görmediği kısımlar aynı gökten kaydırılmış bulut dokusuyla tamamlanır. Aynı göğün iki bulanık küçük resmi kaykaycıyı aydınlatır (`uIrr`: hangi yöne bakan kumaş ne kadar ışık alır, `uGls`: parlak yüzeylerdeki yansıma) |
| `src/world.js` | Yolun ve arazinin geometrisi, yola verilen eğim (aşağıda "Eğim"), tutuş haritası; Norveç'te kar dilleri (İzlanda'da kar, videoda durduğu yerde durur) |
| `src/fv.js` | Aurland haritasının bütün dünyası: araziyi kameranın çevresinde iç içe kare ızgaralarla çizer (yükseklikler üç dokudan: yol yanında 2 m, çevrede 8 m, uzakta 40 m), yolun kendi şeridi ve şevleri, tüneller (patlatılmış kaya, ağızlarda beton halka ve kaya yüzü, kayıttaki yerlerinde lambalar), korkuluklar, huş ağaçları; tünelde pozlamanın açılması |
| `src/ground.js`, `src/matgen.js` | Yol ve kar yüzeyi; İzlanda'da videodan çıkarılan kar haritası (`yolNN.webp`, 24 px/m), güneş yolu, direk ve taş gölgeleri. İki karlı haritada yolun parlaklığı filmden gelir: koyu asfalttan beyaz ize kadar her ton, yol kenarındaki karın ışığına oranla (`seen`) |
| `src/coast.js` | Batı Fiyortları: yol ve arazi doğrudan videonun kareleridir. Parlaklık (`yolNN`, `yanNN`) ve renk (`yrnNN`, `rnkNN`) ayrı dosyalarda; asfaltın ve karın ince dokusu da filmden (`inceNN`). Karşı kıyı (`uzak`), yolun sonundaki kayalık (`ucurum`), deniz (fiyort boyunca yürüyen dalgalar, filmdeki göğün yansıması, durgun su lekeleri, kıyıda sığlık ve köpük; kıyıya uzaklık haritası açılışta arazi modelinden hesaplanır) |
| `src/coastside.js` | Batı Fiyortları'nın yol kenarı: videodaki yerlerinde sarı dikmeler, elektrik hattı, Fossá çiftliği (kulübe, çit, evler), sırttaki kayalar |
| `src/shaders.js` | Uzak arazi (Vatnaleið'de karın içinden çıkan yatay bazalt katmanları) ve kaykaycı: göğün yönüne göre ışık, kendi gölgesi, rüzgârda dalgalanan kumaş, düşünce üstüne yapışan kar |
| `src/props.js` | Yol kenarı: direkler (İzlanda'da videodaki yerlerinde), kar çubukları, elektrik hattı, hava direği, yol durumu panosu, tabelalar, taşlar, pankartlar |
| `src/rocks.js` | İzlanda'da kardan çıkan taşların yeri: taşın kendisi (`props.js`) ve yerdeki gölgesi (`ground.js`) aynı hesaptan çıkar |
| `src/plants.js`, `src/flora.js` | Bitkiler: Norveç'te çalı ve kuru ot; Batı Fiyortları'nda rengini altındaki film karesinden alan ot, çiftliğin ağaçları ve çalıları (`assets/h3/esya.json`) |
| `src/skater.js`, `src/pose.js`, `src/denge.js` | Kaykaycı: duruşlar, iskelet, önceden hesaplanmış kumaş (35 duruş ve ara biçim, düşmeler için 12 biçim). `denge.js` gerçek yokuş kaykaycılarının hareketinden ölçülen küçük denge düzeltmeleri (gövde, omuz, kalça, eller; 31 saniyelik döngü). Eller iki duruş arasında omuz çevresinde yay çizer (düz çizgide gitse dirsek yolda katlanırdı); dönüşün iki yanı dik duruşa yakınken iç içe geçer, bir yandan öbürüne köşesiz geçilir; iten ayak dört anahtar duruşun her birinde durmaz. Duruşlar ve kumaş aynı: yalnız aralarındaki yol ve zamanlama değişti |
| `src/effects.js` | Kar taneleri, tekerlekten ve düşen gövdeden kalkan kar, düşmenin sonunu örten savrulan kar, tekerlek izleri |
| `src/quality.js` | Ekran hızına yetişecek en yüksek kaliteyi seçer; telefonun ayrı basamakları var (en küçüğü de yetmezse saniyede 30 kare); tutan ayarı harita başına hatırlar (`karliyol.kalite.<harita>`) |
| `src/ghost.js`, `src/rival.js`, `src/board.js`, `src/net.js`, `src/signin.js`, `src/names.js` | Hayalet yarışı ve süre tablosu (Firebase Realtime Database, `ky/<kural>/<harita>/`). Okumak girişsiz, yazmak adsız girişle; Firebase'in kendi kodu (`giris.js`) yalnız süre yazılırken ya da oda açılırken iner |
| `src/live.js`, `src/wire.js`, `src/stream.js` | Canlı yarış odaları (`ky/oda/<kod>/`, en çok dört kişi): dört harfli kod ya da `?oda=KOD` bağlantısı, sunucu saatiyle ortak kalkış, saniyede 10 konum. `?net=local` aynı tarayıcının sekmeleri arasında sunucusuz deneme |
| `src/sound.js` | Sesler: hazır ses dosyalarını sürüşe göre karıştırır (`assets/ses/`, Batı Fiyortları'nda ayrıca `assets/h3/deniz.mp3`). Rüzgâr, asfalttaki teker sesi, adımlar ve düşüş sesleri kamu malı (CC0) gerçek kayıtlar, ötekiler hesaplanmış seslerdir; kaynakları `lisanslar.txt` içinde. Üç ses düzeyi (açık, az, kapalı; `M` tuşu), sekme gizlenince susar. Aurland'da tünele girince açık rüzgâr kısılır, teker ve düşüş sesleri kayanın yankısıyla duyulur (hesaplanmış yankı) |

## Telefon

- `src/device.js` dokunmatik cihazı tanır: daha küçük resim (nokta başına en çok 2,2), daha hafif geçişler, seyrek zemin ağı, `assets/tel/` içindeki küçük dosyalar (aynı kaykaycı, %45 nokta; küçük dokular). Bilgisayardaki görüntü bundan etkilenmez.
- Adrese `?tel=1` eklenince bilgisayarda da telefon sürümü çalışır, `?tel=0` tersini yapar. `?olc` sonuç kartına kare hızını yazar (sekme kapanana kadar açık kalır).
- Yalnız yatay oynanır; dik tutulunca "Telefonu yan çevir" ekranı çıkar ve sürüş durur.
- iPhone'da tarayıcı tam ekrana izin vermez: "Tam ekran" düğmesi ana ekrana eklemeyi anlatır (`manifest.webmanifest`, `simge-*.png`). Android ve iPad'de düğme doğrudan tam ekran yapar.
- `kapak-*-tel.jpg` (1980×660) telefonun yükleme resmi: geniş ekranda da oyunun ilk karesiyle çakışır.
- `assets/tel/sk.*` karakter değişince yeniden üretilir (`hafif.mjs`, Mac arşivindeki karakter araçlarında).

Sürüş ayarları: harita başına `src/maps.js` (`LIMIT`, `FINISH`, `LIFT`, `wind`, `windPush`; kamera `cam`; Aurland'da `hold`, yer adları `place`, hayalet sıklığı `ghostRate`), ortak fizik `src/game.js`.

**Eğim.** Filmdeki yollar düz ya da hafif yokuş yukarı; oyunda her yol baştan sona aşağı iner (haritaya göre %5,5–9). `maps.js`'teki `LIFT` her sahne için istenen eğimi verir (`net`: tek sayı ya da yol boyunca `[metre, eğim]` noktaları). `world.js` yolun her sırası için gereken yükseltmeyi hesaplar ve z'ye bağlı bir polinoma oturtur; yolun yakınındaki arazi bu kadar yükselir, yana doğru (`r0`–`r1` metre) söner, uzak dağlar ve deniz yerinde kalır. Batı Fiyortları'nda kıyı çizgisi oynamaz (`sea`): yol ile deniz arasındaki yamaç yüksekliği paylaşır. Aynı toplam ekran kartında `glsl.js` içindeki `liftAt`'tir; ikisi birlikte değişir. Adresin sonuna `&egim=0.05` yazınca başka bir eğim denenir, `&egim=0` filmdeki haliyle gösterir. Hız eğime bağlıdır (`game.js`, `GRADE`): eğim değişirse deneme sürücüleriyle süreler yeniden ölçülür ve `RULES` artar.

**Aurland haritası (`fv`).** Öteki haritalar filme alınmış bir yol şeridinin çevresine kurulu; bu harita gerçek dünyanın tek parçası (x doğu, z güney, y deniz seviyesinden metre): yol kendi üstüne döndüğü (firketeler, dağın içinde dönen tüneller) için şerit mantığı işlemez. Yolun çizgisi, genişliği, tünelleri, tünel lambaları ve korkulukları Norveç yol kaydından (NVDB), arazi ve ağaçların yeri Kartverket'in lazer yükseklik modelinden, yüzeyler ve renkler yol idaresinin 26 Mart 2025 fotoğraflarından (kış sonu: kar yalnız tepelerde, yolda buz ve kar artıkları). Veriler `assets/fv/world.json` + `arazi.bin` (gzip); dokular `asfalt/kaya/ot/yosun.jpg`, `agac.webp`. `fv.js` arazinin yol yatağını kendisi açar (yarma en çok 2,4:1, dolgu 1,3:1), tünel ağzında yarmadan dağa geçişi ayrı bir kaya yüzüyle kapatır. Sürüş 5–6 dakika sürer: hayalet saniyede 5 kez yazılır (`ghostRate`). Süre tablosu ve canlı yarış bu haritada da açık: Firebase kuralında `fv` var (en kısa geçerli süre 270 sn; sürüş uzun olduğu için hayalet en çok 30.000 karakter). **Keskin viraj uyarısı:** sayaç altındaki turuncu etiket, o hızla alınamayacak virajdan önce yönünü ve alınabileceği hızı gösterir; tahta dışa kaymaya başlayınca kırmızıya döner (`game.js` `G.bend`, `G.over`; `ui.js`). Kendi kendine sürüş (`#demo`) virajlardan önce fren yapar: 346 sn, düşüşsüz.

**Rüzgâr uyarısı.** Sayaç altındaki küçük etiket sert esintiden 1,6 sn önce yanıp sönerek çıkar, eserken mavi kalır; ok rüzgârın estiği yönü gösterir (yukarısı ileri). Hangi yerde gösterileceği `maps.js` `gustHud`.

Kapak resimleri (`kapak-iz.jpg`, `kapak-no.jpg`, `kapak-h3.jpg`, `kapak-fv.jpg`, 2592×1080) oyunun kendi menü görüntüsüdür; yükleme ekranından oyuna geçiş bu yüzden kesintisizdir. Menü kamerası ya da ışık değişirse yeniden çekilir (adres sonuna `#demo` eklenince oyun kendi kendine sürer; ekran görüntüsü arayüz gizlenerek alınır). Hepsi yayın klasöründe durur. Bağlantı paylaşılınca görünen resim `../og/k/karli-yol-2-2.jpg` (`og-src/kart.py` ile üretilir, resim değişince yeni dosya adı verilir), ana sayfadaki kartın resmi `../og/kart/karli-yol-2.jpg`; ikisi de aynı oyun karesinden (`og.jpg` o karenin yazısız hâli).

En iyi süreler tarayıcıda harita ve kural sürümü başına saklanır (`karliyol.best.3.no`, `karliyol.best.3.iz`, `karliyol.best.3.h3`, `karliyol.best.3.fv`; `src/game.js` `bestKey`): daha hızlı bir kuralla yapılmış süre yeni kuralda geçilemeyeceği için eski kuralın süresi sayılmaz (kaydı silinmez). Norveç ilk sürümdeki süreyi devralır.

Düşmenin süre cezası `src/game.js` içindeki `FALL` (1,75 sn); kayıtlı düşüşler bu süreye göre hesaplandı.

Sayaç sıfırdan ileri sayar, skor bitiş süresidir (kısa olan iyi). `LIMIT` yalnız en uzun sürüş süresidir (Norveç Hemsedal 150, İzlanda haritaları 240, Aurland 600 sn); dolarsa sürüş bitmemiş sayılır. Sürüşü hızlandıran ya da yavaşlatan her değişiklikte `src/game.js` içindeki `RULES` bir artar (şimdi 3): farklı kuralların süreleri ve hayaletleri karşılaştırılmaz, süre tablosunda ayrı tutulur. `kural-ky.json` her kural ve harita için inanılır en kısa süreyi de içerir.

**Veritabanı kuralları.** `kural-ky.json`, ortak Firebase projesinin (`bogaz-taksi-bda1d`) Realtime Database kurallarındaki `ky` bölümünün aynısıdır (son hali 30 Aralık 2026'da yayınlandı: Aurland haritası `fv`, 30.000 karakterlik hayalet ve kaos modunun ayrı tabloları `<harita>k`, en kısa süreleri sakin modla aynı). Dosyayı değiştirmek yetmez: Firebase konsolu → Realtime Database → Rules'ta yalnız `ky` bölümü yenilenir, öbür oyunların bölümlerine dokunulmaz. `RULES` artınca yeni sürümün en kısa süreleri buraya eklenir; eklenmezse tablo yine çalışır ama 20 saniyeye kadar her süreyi kabul eder.

Ses dosyalarının hazırlanışı (kayıtların kesilmesi, hesaplanan sesler, ölçümler) bu depoda değil; arşivi `Developer/karli-yol-kaykay/ses-atolyesi.zip`.

Batı Fiyortları'nın telefon dosyaları (`assets/tel/h3/`) büyüklerin yarı boyudur.

Aurland haritasının veri hazırlığı (yol kaydından rota, lazer arazisinin pişirilmesi, fotoğraflardan dokular) da bu depoda değil; arşivi `Developer/karli-yol-kaykay/fv50-atolyesi.zip`.

Veri hazırlığı (videodan yol şeridi ve gökyüzü, arazi, güneş gölgesi) bu depoda değil; arşivi `Developer/karli-yol-kaykay/` klasöründeki zip dosyalarında.
