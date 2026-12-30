# Hipodrom Menajeri: çalışma klasörü

At arabası ahırı yönetme oyunu. "Tarih boyunca Hipodrom" haritasının 500'ler sahnesinde geçer; haritanın kendisine dokunmaz, dosyalarının bir kopyasını kullanır.

## Açmak
- `Hipodrom Menajeri.command` dosyasına çift tıkla: oyun internetsiz, tarayıcıda açılır.

## Klasörler
- `oyun-src/`: oyunun tam kaynağı. `dist/` derlenmiş hâli (elle düzenlenmez).
  - `oyun/motor.js` yarış motoru (çizimsiz, saniyede 30 adım) · `sezon.js` menajerlik kuralları · `hesap.js` at, arabacı ve araba değerinden yarış gücü
  - `dunya.js` haritayı kurar · `hava.js` sekiz yarışın ışığı · `zemin.js` kum, izler ve bitiş çizgisi · `toz.js` toz ve kum topakları · `suru.js` at ve arabacı çizimi · `ekip.js` yürüyüşler (adeta, tırıs, eşkin, dörtnala), dizginler, kaza · `yaris_sahne.js` canlı yarış
  - `kamera.js` dört kamera: yayın, aksiyon (yakın çekim yönetmeni), araba (arkadan, sarsıntılı), kuş bakışı · `film.js` hareket bulanıklığı, alan derinliği, ışık taşması, pus ve renk derecesi. Zayıf cihazda kendiliğinden kapanır
  - `ses.js` ses ve menü müziği (`ses/muzik.mp3`) · `arayuz.js` ve `ekran/` ekranlar · `vitrin.js` menüdeki canlı at ve arabalar, kart resimleri · `hud.js` yarış ekranı · `bicem.css` görünüm · `dil.js` dil seçimi · `ana.js` akış ve kayıt
  - `giris.js` oyunu açar, hata olursa sayfadaki `durdu()` ne yapılacağını söyler · `isinma.js` ekran kartı programlarını parça parça hazırlar (telefonda ilk açılış donmasın, ekran kartı kopmasın); bağlantı koparsa `ana.js` toparlar
  - `harita/` haritadan kopyalanan dosyalar. Tek fark: çatıların, pencerelerin, ağaç tepelerinin ve uzaktaki seyircinin ışık hataları 30 Aralık'ta burada düzeltildi (`cevre.js`, `malzeme.js`, `tribun.js`); `harita/ham/` haritanın bütün yıllarını içeren çevre verisi. Oyuna yalnız 500 yılının evleri girer (`tools/veri_ayikla.py`) · `sayfa.html` sayfa ve görünüm · `ses/kaynaklar.txt` her sesin kaynağı
- `model-atolyesi/`: at, arabacı ve araba modellerini oyunun biçimine çevirir (`model.mjs`, ham modeller `ham/`). `at/`: atın iskeleti, derisi, yelesi ve koşumu (`at_yap.py`, `kosum.py`), koşuları `at_hareket.mjs`. `muzik/muzik.py`: menü müziği (Seikilos ezgisinden uyarlama, bilgisayarda çalındı).
- `menu-tasarimlari/`: hazırlanan üç menü tasarımı. Seçilen: 2, Kart koleksiyonu (oyundaki menü bu).
- `ekran/yeni/`: son hâlden seçme görüntüler ve 30 saniyelik video. `ekran/secme/`: ilk hâlinden kalanlar.
- `blender/`, `kaynak/`, `cikti/`: at modelinin Blender betiği ve girdisi.
- `ses-kaynak/`: indirilen ham kayıtlar (hepsi CC0) · `kurulum/`: arama ve indirme betikleri.

## Derlemek ve denemek
```
cd oyun-src && npm install          # bir kez (esbuild, playwright-core)
npm run derle                       # dist/ yeniden kurulur
npm run ac                          # http://127.0.0.1:5397
node tools/dene.mjs sayfa=dist/index.html q=dene bekle=800 js="AKIS.takim('mavi')" cek=ad   # Mac'in Chrome'unda açar, ../ekran/ad.jpg
node tools/sezon_sim.mjs 40 kirmizi temiz 0 atla    # denge: 40 sezon (temiz | hile | sike)
node tools/uc_sezon_sim.mjs beyaz 20                # üç sezon üst üste
node tools/divers_sim.mjs 14 mavi                   # ek yarışın kazanılma oranı
node tools/serit.mjs ad=x mod=aksiyon sn=30 fps=1.5 git=20     # aksiyon kamerasından kare kare görüntü
bash tools/hava.sh ; bash tools/hud_denet.sh          # sekiz yarışın ışığı ; yarış ekranının yazı denetimi
node tools/film.mjs ad=x plan=yan:9,aksiyon:21        # sesli video: ../ekran/x.mp4 (yalnız sahne)
node tools/ios.mjs <benzetici kimliği>                # iPhone benzeticisinin Safari'sinde baştan sona oynar (önce xcrun simctl boot)
node tools/dene.mjs sayfa=dist/index.html q=dene js="fetch('../tools/kurgu.js').then(r=>r.text()).then(t=>{(0,eval)(t);return kurgu(3)})"   # yayın kamerası kör kalıyor mu (3 yarış)
cd ../model-atolyesi && npm install && node model.mjs ../oyun-src/model   # modeller değişirse
cd at && python3 agirlik.py && python3 at_yap.py && cd ..                 # atın biçimi, yelesi, koşumu değişirse (numpy, scipy ister; sonra model.mjs)
```

## Siteye koymak ve çekim
```
cd oyun-src && node tools/site.mjs <visuals deposunun kopyası>   # hipodrom-menajer/ ve hipodrom-menajer-src/ klasörlerini yeniler, sonra commit ve push
node tools/canli.mjs https://dogancansk.com/visuals/hipodrom-menajer/ [tel]   # canlı oyunu baştan bir yarış oynar, hata ve kare hızı yazar
node tools/foto.mjs <liste.js>                                   # oyundan temiz kesit ve sahne fotoğrafı (tools/foto_sayfa.js)
```
Adres: https://dogancansk.com/visuals/hipodrom-menajer/ (deneme, arama motorlarına kapalı, GoatCounter var). Model dosyasının adında içerik damgası var; `site.mjs` bir önceki sürümün modelini de bırakır ki yayın geçişinde açık kalan eski sayfa bozulmasın.

`?dene` adres eki deneme kancalarını açar (`AKIS`, `R`, `K`, `HUD`, `SES`, `al()`, `ileri(sn)`); `&tel` telefon kipidir.
