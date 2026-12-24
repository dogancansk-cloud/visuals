# İstanbul 3D Sürüş (kaynak)

Oyunun **tek** sürümü budur. `npm run build` → `../istanbul3d-drive/` (yayınlanan sayfa: https://dogancansk.com/visuals/istanbul3d-drive/).

24 Aralık 2026'da üç ayrı sayfa (ilk sürüm, v2, görüntü denemesi) burada birleşti. Eski adresler `istanbul3d-drive-v2/` ve `istanbul3d-drive-aaa/` yalnız bu sayfaya yönlendirir; oraya dosya konmaz, yeni sürüm klasörü açılmaz. Eski hâller git geçmişinde: `c3984d2` (üç klasör de son hâliyle).

- `npm run dev` — yerel geliştirme sunucusu
- `npm run build` — yayın dosyaları
- `npm run prep` — harita verisini baştan üretir (aşağıya bak)

## Klasörler

- `src/world` — zemin, yollar, binalar, ağaç/lamba, deniz, önemli yapılar. Bütün haritayı kaplayan parçalar `pack.ts` ile kurulur (ortak köşe bir kez, normal ve renk bayt); düz `Float32` dizisiyle telefonda bellek iki katına çıkar.
- `src/game` — araba, kontroller, ses, trafik ışıkları, trafik ve yaya, tramvay, arabalı vapur, keşif, küçük harita, hata notları.
- `src/net.ts` — dosya indirme (bağlantı koparsa yeniden dener).
- `../istanbul3d-drive/data/` — harita verisi. Başka projelerin araçları da okur (`bosphorus-drift-src`, `bosphorus-drift-yeni-src`, `istanbul3d-v2-src`): dosya biçimleri değiştirilmez.
- `../istanbul3d-drive/doku/` — yüzey dokuları, gökyüzü, şehir ışık haritaları.

**İnsanlar:** `src/game/crowd.ts` (iskeletli modeller, hareket), `spots.ts` (yerinde duranlar), `figures.ts` (araçların içindekiler), davranış `traffic.ts`. Veri `data/people/`; Microsoft Rocketbox (MIT) FBX'lerinden `tools/people/*.mjs` ile üretildi (avatars → textures → anims → figures).

**Araçlar:** ölçü ve renk listesi `src/game/fleet.ts` (35 model, görülme sıklığı, ayrıntı düzeyleri), otomobiller `cars.ts`, otobüs/minibüs/kamyon `heavy.ts`, motosikletler `moto.ts`, ortak parça takımı `carkit.ts`, malzeme `carmat.ts`, oyuncu arabasının görünümü ve hasarı `herocar.ts`. Ayrıntılı modeller arka planda kurulur (`fleetworker.ts`). Garaj (yalnız geliştirme): `npm run dev` açıkken `/tools/garage/?m=sedan,kurye&cam=34&hour=10&lod=2`.

## Görüntü hattı

- `src/ortak.ts` — bütün malzemelerin paylaştığı parça: gökyüzünden gelen ışık ve ne kadarının kapandığı, pus, gölge, gece ışığı, hareket bilgisi. Yeni bir malzeme kendiliğinden bağlanır; kendi `ShaderMaterial`'ini yazan nesnede `userData.sahne = true` gerekir.
- `src/post.ts` — kamera hattı, sırayla: hareket bilgisi, köşe gölgesi, ekran içi yansıma, güneş huzmesi, birleştirme + temas gölgesi, zamansal kenar yumuşatma, hareket bulanıklığı, göz uyumu, ışıma, sinematik ton + keskinleştirme. Telefonda hafif sürüm (gölge ve yansıma adımları yok).
- `src/world/isik.ts` — gece ışık haritası: sokak lambası, far ve tepe lambaları arabanın çevresine kuşbakışı işlenir, her malzeme oradan aydınlanır.
- `src/env.ts` — gün, gece, hava; gökyüzü fotoğraflarından ortam ışığı ve yansıma. Doğrudan ışık yok denecek kadar azken (yağmurlu gece) gölge haritası çizilmez.
- `src/world/yuzey.ts` — yüzey dokuları (renk + kabartma + pürüz, 17 katman). Önce küçük kabartma dosyası, 2,5 sn sonra arka planda büyüğü iner; telefonda hep küçüğü.
- `src/main.ts` — kalite: `KAD` basamakları (ekran çözünürlüğü ve sahnenin iç çözünürlüğü birlikte iner çıkar), 💨 hareket bulanıklığı düğmesi.

Bu cihazda saklananlar (`drv2_` ön ekli, adı değiştirilmez: oyuncuların kaydı silinir): `drv2_explore`, `drv2_notes`, `drv2_q`, `drv2_mb`.

## Harita verisi

`npm run prep` veriyi bir kez hazırlar: `../istanbul3d/data` (binalar, arazi) + `tools/data/` (yollar) → `../istanbul3d-drive/data/`. **Her `prep`'ten sonra sırayla bir kez** (2-11 zararsızca yeniden çalıştırılabilir ve `VERI=klasör/` ile başka bir klasörde denenebilir; en sonda 3, 5 ve 11 bir kez daha çalıştırılır, değişen bir şey kalmayınca veri oturmuştur):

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
12. `python3 tools/sehir.py ../istanbul3d-drive/data ../istanbul3d-drive/doku` — şehir ışık haritaları (binaların gökyüzünü ne kadar kapattığı, zemin türü, bina boyu). **Bina, zemin ya da simge yapı verisi her değiştiğinde çalıştırılır**, yoksa uzak gölgeler ve sokak loşluğu eski binalara göre kalır.

`lmextra` ve `lmfix` simge yapı karolarını ortak takımla düzenler: `tools/lmkit.mjs` (karo okuma/yazma, çarpışma kenarları, basit biçimler, hazır model çözme).

## Dokular

- `tools/gok.py` — gökyüzü kubbeleri. Kaynak: Poly Haven HDRI (CC0): kloppenheim_05, wasteland_clouds_puresky, the_sky_is_on_fire, aristea_wreck_puresky, potsdamer_platz, dikhololo_night, st_peters_square_night.
- `tools/yuzey.py` → `tools/ktx.mjs` — yüzey katmanları. Kaynak: ambientCG (CC0).

## Adres parametreleri (test için)

`?spawn=eminonu|karakoy|sultanahmet|taksim|besiktas|uskudar|kadikoy|ortakoy`, `?at=x,z,yön,yükseklik`, `?hour=21`, `?weather=yagmur|sis|bulutlu|acik`, `?q=dusuk|orta|yuksek`, `?auto=0` (hava kendiliğinden değişmez), `?fx=0` (kamera efektleri kapalı), `?mb=0` hareket bulanıklığı kapalı, `?olcek=0.67` iç çözünürlük, `?ms=4` ek donanım kenar yumuşatması, `?hafif=0` telefonda kamera hattı kapalı.
