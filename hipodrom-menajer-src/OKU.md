# Hipodrom Menajeri: çalışma klasörü

At arabası ahırı yönetme oyunu. "Tarih boyunca Hipodrom" haritasının 500'ler sahnesinde geçer; haritanın kendisine dokunmaz, dosyalarının bir kopyasını kullanır.

## Açmak
- `Hipodrom Menajeri.command` dosyasına çift tıkla: oyun internetsiz, tarayıcıda açılır.

## Klasörler
- `oyun-src/`: oyunun tam kaynağı. `dist/` derlenmiş hâli (elle düzenlenmez).
  - `oyun/motor.js` yarış motoru (çizimsiz, saniyede 30 adım) · `sezon.js` menajerlik kuralları · `hesap.js` at, arabacı ve araba değerinden yarış gücü
  - `dunya.js` haritayı kurar · `zemin.js` izler ve bitiş çizgisi · `suru.js` at ve arabacı çizimi · `ekip.js` hareketler, dizginler, kaza · `yaris_sahne.js` canlı yarış · `kamera.js` yayın yönetmeni ve öteki kameralar
  - `ses.js` ses · `arayuz.js` ekranlar · `hud.js` yarış ekranı · `dil.js` bütün Türkçe ve İngilizce metinler · `ana.js` akış ve kayıt
  - `harita/` haritadan kopyalanan dosyalar (değiştirilmedi); `harita/ham/` haritanın bütün yıllarını içeren çevre verisi. Oyuna yalnız 500 yılının evleri girer (`tools/veri_ayikla.py`) · `sayfa.html` sayfa ve görünüm · `ses/kaynaklar.txt` her sesin kaynağı
- `model-atolyesi/`: at, arabacı ve araba modellerini oyunun biçimine çevirir (`model.mjs`, ham modeller `ham/`).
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
node tools/dene.mjs sayfa=dist/index.html q=dene js="fetch('../tools/kurgu.js').then(r=>r.text()).then(t=>{(0,eval)(t);return kurgu(3)})"   # yayın kamerası kör kalıyor mu (3 yarış)
cd ../model-atolyesi && npm install && node model.mjs ../oyun-src/model   # modeller değişirse
```

## Siteye koymak ve çekim
```
cd oyun-src && node tools/site.mjs <visuals deposunun kopyası>   # hipodrom-menajer/ ve hipodrom-menajer-src/ klasörlerini yeniler, sonra commit ve push
node tools/canli.mjs https://dogancansk.com/visuals/hipodrom-menajer/ [tel]   # canlı oyunu baştan bir yarış oynar, hata ve kare hızı yazar
node tools/foto.mjs <liste.js>                                   # oyundan temiz kesit ve sahne fotoğrafı (tools/foto_sayfa.js)
```
Adres: https://dogancansk.com/visuals/hipodrom-menajer/ (deneme, arama motorlarına kapalı).

`?dene` adres eki deneme kancalarını açar (`AKIS`, `R`, `K`, `HUD`, `SES`, `al()`, `ileri(sn)`); `&tel` telefon kipidir.
