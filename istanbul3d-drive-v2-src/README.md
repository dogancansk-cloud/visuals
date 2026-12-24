# İstanbul 3D — Sürüş v2 (kaynak)

Temiz yeniden yazım. `npm run build` → `../istanbul3d-drive-v2/` (yayınlanan sayfa). Eski oyun (`../istanbul3d-drive/`) dokunulmadan yayında kalır.

- `npm run prep` — veriyi bir kez hazırlar: `../istanbul3d/data` (binalar, arazi) + `../istanbul3d-drive/data/drive_world.json` (yollar) → `../istanbul3d-drive-v2/data/`
- **Her `prep`'ten sonra sırayla bir kez** (2-11 zararsızca yeniden çalıştırılabilir ve `VERI=klasör/` ile başka bir klasörde denenebilir; en sonda 3, 5 ve 11 bir kez daha çalıştırılır, değişen bir şey kalmayınca veri oturmuştur):
  1. `node tools/tramnet.mjs` — tramvay hatları (OpenStreetMap ray verisi `tools/data/osm_trams.json` → `data/trams.json`; ray altındaki zemini ve üç köprü ucunu da düzeltir)
  2. `node tools/bridgefix.mjs` — köprü ve rampa yükseklikleri (uçurumlar, yan yana kollar, yumuşak kavis)
  3. `node tools/ends.mjs` — yarım biten yollar: tünele gittiği için çimende biten ana yollar (Avrasya Tüneli, İmrahor Caddesi) komşu yola bağlanır, hiçbir yere gitmeyen parçalar silinir, ucu ucuna değip birleşmeyen yollar birleştirilir; Rüstem Paşa Camii'nin altından geçen yaya sokağı camiyi dolaşır
  4. `node tools/roadsteps.mjs` — otoyol ve kavşak kollarındaki zemin basamakları ("dolgu yol")
  5. `node tools/forks.mjs` — çatallar: ayrılan ve birleşen yolların uçları yana kayar, şeritler yan yana gelir (değerler `roads.json`'da yolun 10. alanı, bükme `src/world/bend.ts`)
  6. `node tools/ponds.mjs` — parklardaki havuz ve göletler: haritadaki çukurları doldurur, gerçek kenar çizgilerini `ponds.json`'a yazar (çizim `src/world/ponds.ts`)
  7. `node tools/groundfit.mjs` — caddelerdeki sert tümsek ve çukurlar (yalnız o yerlerin zemini en az oynatılarak düzleştirilir)
  8. `node tools/lastfix.mjs` — yolun içinde duran lamba/ağaç/eşya, güverteyi delen ve altı açık kalan binalar, enine göre çok uzun kalmış küçük yapılar
  9. `node tools/lmextra.mjs` — simge yapılarda kalanlar: Beşiktaş'ın camileri, Süleymaniye türbeleri; Üsküdar'ın beş büyük camisi ve Selimiye Kışlası (`tools/uskudar.mjs`); Mısır Çarşısı, Kapalıçarşı ve III. Ahmed Çeşmesi'nin cepheleri; tabanı havada kalan duvarlar, havada duran ve eski haritadan artan parçalar, simge yapının içinde kalan sıradan binalar (`LISTE=1` ayrıntıları yazar)
  10. `node tools/lmfix.mjs` — simge yapılarda eski haritadan kalan kırıklar: Yeni Cami ve Rüstem Paşa hazır modelden bütün olarak konur; Haliç ve Atatürk köprülerinin eski modeli kalkar, 15 Temmuz'un tabliyesi yolun altına iner, Haliç Metro Köprüsü iki kıyıya uzanır; camisinden kopuk yer tutucu minareler kalkar; yolun içinden geçtiği hamam, medrese, okul ve türbeler yol kenarından kırpılıp yeniden kurulur; görünmez duvarlar silinir (`LISTE=1` ayrıntıları yazar)
  11. `node tools/wallfit.mjs` — yol ile duvar arası: yolu kapatan ya da köşede arabayı döndürmeyen bina köşesi kesilir, daralan sokağın kayıtlı genişliği duvarların gerçek yerine iner, binanın ya da surun içinden geçen servis yolu iki yanında biter (`meta.json`'u da yazar; `LISTE=1` kesilen binaları yazar)
  `lmextra` ve `lmfix` simge yapı karolarını ortak takımla düzenler: `tools/lmkit.mjs` (karo okuma/yazma, çarpışma kenarları, basit biçimler, hazır model çözme).
- `npm run dev` — yerel geliştirme sunucusu
- `npm run build` — yayın dosyaları

Klasörler: `src/world` (zemin, yollar, binalar, ağaç/lamba, deniz, önemli yapılar), `src/game` (araba, kontroller, ses, trafik ışıkları, trafik/yaya, tramvay, arabalı vapur, keşif, küçük harita, hata notları), `src/env.ts` (gün/gece, hava), `src/post.ts` (bilgisayarda gölge/parlama/ıslak yol), `src/net.ts` (dosya indirme, bağlantı koparsa yeniden deneme).

Bellek: bütün haritayı kaplayan parçalar (yollar, tramvay hattı, rıhtım, binalar) `src/world/pack.ts` ile kurulur (ortak köşe bir kez, normal ve renk bayt); düz `Float32` dizisiyle kurulunca telefonda bellek iki katına çıkıyor.

`data/` klasörünü başka projeler de okur (`bosphorus-drift-src`, `bosphorus-drift-yeni-src`, `istanbul3d-v2-src`): dosya biçimleri değiştirilmez.

Adres parametreleri (test için): `?spawn=eminonu|karakoy|sultanahmet|taksim|besiktas|uskudar|kadikoy|ortakoy`, `?at=x,z,yön,yükseklik`, `?hour=21`, `?weather=yagmur|sis|bulutlu|acik`, `?q=dusuk|orta|yuksek`, `?auto=0` (hava kendiliğinden değişmez), `?fx=0` (kamera efektleri kapalı).

İnsanlar: `src/game/crowd.ts` (iskeletli modeller, hareket), `src/game/spots.ts` (yerinde duranlar), `src/game/figures.ts` (araçların içindekiler), davranış `src/game/traffic.ts`. Veri `../istanbul3d-drive-v2/data/people/`; Microsoft Rocketbox (MIT) FBX'lerinden `tools/people/*.mjs` ile üretildi (avatars → textures → anims → figures).

Araçlar: ölçü ve renk listesi `src/game/fleet.ts` (35 model, görülme sıklığı, ayrıntı düzeyleri), otomobiller `cars.ts`, otobüs/minibüs/kamyon `heavy.ts`, motosikletler `moto.ts`, ortak parça takımı `carkit.ts`, malzeme (boya, cam, far, göçük, toz, yağmur) `carmat.ts`, oyuncu arabasının görünümü ve hasarı `herocar.ts`. Ayrıntılı modeller arka planda kurulur (`fleetworker.ts`). Araçlar trafikte `traffic.ts` ile sürülür. Garaj (yalnız geliştirme, yayına girmez): `npm run dev` açıkken `/tools/garage/?m=sedan,kurye&cam=34&hour=10&lod=2`.
