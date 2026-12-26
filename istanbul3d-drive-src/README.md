# İstanbul 3D Sürüş (kaynak)

Oyunun **tek** sürümü budur. `npm run build` → `../istanbul3d-drive/` (yayınlanan sayfa: https://dogancansk.com/visuals/istanbul3d-drive/).

24 Aralık 2026'da üç ayrı sayfa (ilk sürüm, v2, görüntü denemesi) burada birleşti. Eski adresler `istanbul3d-drive-v2/` ve `istanbul3d-drive-aaa/` yalnız bu sayfaya yönlendirir; oraya dosya konmaz, yeni sürüm klasörü açılmaz. Eski hâller git geçmişinde: `c3984d2` (üç klasör de son hâliyle).

- `npm run dev` — yerel geliştirme sunucusu
- `npm run build` — yayın dosyaları
- `npm run prep` — harita verisini baştan üretir (aşağıya bak)

## Klasörler

- `src/net.ts` — indirme; harita verisi `?v=VERI` ile istenir: **veri dosyaları (ya da `doku/sehir_*`, `kiyi.webp`) değişince `VERI` artırılır**. `buildings.bin` ve `ground.bin`'in sıkışık kopyası (`.gz`) iner; kopyayı `npm run build` yeniler (`tools/gz.mjs`).
- `src/world` — zemin, yollar, binalar, ağaç/lamba, deniz, önemli yapılar; `uzaksehir.ts` yakın binaların ötesindeki bütün şehir (bina başına tek sade kütle, yalnız ayrıntılısı yüklenmemiş 250 m'lik parçada görünür), kaba arazi ve haritanın doğu kenarının ötesindeki Anadolu kıyısı. Bütün haritayı kaplayan parçalar `pack.ts` ile kurulur (ortak köşe bir kez, normal ve renk bayt); düz `Float32` dizisiyle telefonda bellek iki katına çıkar. Köşeler ekran kartına gidince sayfadaki kopyası bırakılır (`packed.ts`, `birak`): bu geometriler sonradan okunamaz.
- `src/game` — araba, kontroller, ses, trafik ışıkları, trafik ve yaya, tramvay, arabalı vapur, keşif, küçük harita, hata notları.
- `src/net.ts` — dosya indirme (bağlantı koparsa yeniden dener).
- `../istanbul3d-drive/data/` — harita verisi. Başka projelerin araçları da okur (`bosphorus-drift-src`, `bosphorus-drift-yeni-src`, `istanbul3d-v2-src`): dosya biçimleri değiştirilmez.
- `../istanbul3d-drive/doku/` — yüzey dokuları, gökyüzü, şehir ışık haritaları.

**İnsanlar:** `src/game/crowd.ts` (iskeletli modeller, hareket), `spots.ts` (yerinde duranlar), `figures.ts` (araçların içindekiler), davranış `traffic.ts`. Veri `data/people/`; Microsoft Rocketbox (MIT) FBX'lerinden `tools/people/*.mjs` ile üretildi (avatars → textures → anims → figures).

**Araçlar:** ölçü ve renk listesi `src/game/fleet.ts` (35 model, görülme sıklığı, ayrıntı düzeyleri), otomobiller `cars.ts`, otobüs/minibüs/kamyon `heavy.ts`, motosikletler `moto.ts`, ortak parça takımı `carkit.ts`, malzeme `carmat.ts`, oyuncu arabasının görünümü ve hasarı `herocar.ts`. Ayrıntılı modeller arka planda kurulur (`fleetworker.ts`). Garaj (yalnız geliştirme): `npm run dev` açıkken `/tools/garage/?m=sedan,kurye&cam=34&hour=10&lod=2`.

## Haritadan gelen görünüm (26 Aralık 2026)

Tek kaynak İstanbul 3D v2 haritasıdır (`../istanbul3d-v2/data`, yalnız okunur). Doğancan'ın seçimi:

- **Haritadan:** sıradan binaların biçimi, boyu, rengi, çatısı ve pencere düzeni (yüzey dokusu oyunun); Galata, Atatürk, Haliç Metro, 15 Temmuz ve Fatih Sultan Mehmet köprüleri; Haydarpaşa, Sirkeci, Selimiye, Hürrem Hamamı, Çırağan; deniz, gökyüzü, gece ışıkları; park yolları; kuzey (Mecidiyeköy, Levent, Bebek, Rumeli Hisarı).
- **Oyunun kendisi:** kara surları, Bozdoğan Kemeri ve medrese, ağaçlar, yollar ve şerit çizgileri, tramvay, trafik, Akaretler, Galataport.

`src/gok.ts` gökyüzü (haritanın göğü; bulut, yağmur ve gecede oyunun göğüyle karışır), `src/ton.ts` ton eğrisi, `src/world/sea.ts` deniz (`doku/kiyi.webp`: kıyıya uzaklık), `src/world/facade.glsl.ts` cephe.

## Görüntü hattı

- `src/ortak.ts` — bütün malzemelerin paylaştığı parça: gökyüzünden gelen ışık ve ne kadarının kapandığı, pus, gölge, gece ışığı, hareket bilgisi. Yeni bir malzeme kendiliğinden bağlanır; kendi `ShaderMaterial`'ini yazan nesnede `userData.sahne = true` gerekir.
- `src/post.ts` — kamera hattı, sırayla: hareket bilgisi, köşe gölgesi, ekran içi yansıma, güneş huzmesi, birleştirme + temas gölgesi, zamansal kenar yumuşatma, hareket bulanıklığı, göz uyumu, ışıma, sinematik ton + keskinleştirme. Telefonda hafif sürüm (gölge ve yansıma adımları yok).
- `src/world/isik.ts` — gece ışık haritası: sokak lambası, far ve tepe lambaları arabanın çevresine kuşbakışı işlenir, her malzeme oradan aydınlanır.
- `src/env.ts` — gün, gece, hava; gökyüzü fotoğraflarından ortam ışığı ve yansıma. Doğrudan ışık yok denecek kadar azken (yağmurlu gece) gölge haritası çizilmez.
- `src/world/yuzey.ts` — yüzey dokuları (renk + kabartma + pürüz, 17 katman). Önce küçük kabartma dosyası, 2,5 sn sonra arka planda büyüğü iner; telefonda hep küçüğü.
- `src/main.ts` — kalite: `KAD` basamakları (ekran çözünürlüğü ve sahnenin iç çözünürlüğü birlikte iner çıkar), 💨 hareket bulanıklığı düğmesi.

Bu cihazda saklananlar (`drv2_` ön ekli, adı değiştirilmez: oyuncuların kaydı silinir): `drv2_explore`, `drv2_notes`, `drv2_q`, `drv2_mb`.

## Harita verisi

`npm run prep` veriyi bir kez hazırlar → `../istanbul3d-drive/data/`. Kaynaklar: `../istanbul3d-v2/data` (arazi, sıradan binalar, deniz, park, ağaç; kuzey şeridi dahil: z −8300 … 6050), `tools/data/osm_roads.json.gz` (yollar; `osm_extract.mjs`), `tools/data/osm_kuzey.json.gz` (kuzeyin camileri ve bina kullanımları; `kuzey.py`), eski simge yapı modelleri için haritanın sabit bir eski sürümü (`V2DATA` ya da git'ten `.cache/`). Oyunun çerçevesi doğu-batı yönünde %0,0568 dardır: haritadan gelen her x `× 0,999432`.

**Her `prep`'ten sonra `tools/hat.sh`** (23 adım, ~12 dk; `tools/hat.sh 16` yalnız sonrasını çalıştırır). Aşağıdaki numaralar açıklama içindir; hattaki sıra: 1–11, sonra 3, 5, 11 bir kez daha, 12–15, 16 (köprüler), 17 (duvarlar), 11, 18 (ışık haritaları), 19 (park yolları). 2–11 zararsızca yeniden çalıştırılabilir ve `VERI=klasör/` ile başka bir klasörde denenebilir.

1. `node tools/tramnet.mjs` — tramvay hatları (OpenStreetMap ray verisi `tools/data/osm_trams.json` → `data/trams.json`; ray altındaki zemini ve üç köprü ucunu da düzeltir)
2. `node tools/bridgefix.mjs` — köprü ve rampa yükseklikleri (uçurumlar, yan yana kollar, yumuşak kavis)
3. `node tools/ends.mjs` — yarım biten yollar: tünele gittiği için çimende biten ana yollar (Avrasya Tüneli, İmrahor Caddesi) komşu yola bağlanır, hiçbir yere gitmeyen parçalar silinir, ucu ucuna değip birleşmeyen yollar birleştirilir; Rüstem Paşa Camii'nin altından geçen yaya sokağı camiyi dolaşır
4. `node tools/roadsteps.mjs` — otoyol ve kavşak kollarındaki zemin basamakları ("dolgu yol")
5. `node tools/forks.mjs` — çatallar: ayrılan ve birleşen yolların uçları yana kayar, şeritler yan yana gelir (değerler `roads.json`'da yolun 10. alanı, bükme `src/world/bend.ts`)
6. `node tools/ponds.mjs` — parklardaki havuz ve göletler: haritadaki çukurları doldurur, gerçek kenar çizgilerini `ponds.json`'a yazar (çizim `src/world/ponds.ts`)
7. `node tools/groundfit.mjs` — caddelerdeki sert tümsek ve çukurlar (yalnız o yerlerin zemini en az oynatılarak düzleştirilir)
8. `node tools/lastfix.mjs` — yolun içinde duran lamba/ağaç/eşya, güverteyi delen ve altı açık kalan binalar, enine göre çok uzun kalmış küçük yapılar
9. `node tools/lmextra.mjs` — simge yapılarda kalanlar: Beşiktaş'ın camileri, Süleymaniye türbeleri; Üsküdar'ın beş büyük camisi ve Selimiye Kışlası (`tools/uskudar.mjs`); Mısır Çarşısı, Kapalıçarşı ve III. Ahmed Çeşmesi'nin cepheleri; tabanı havada kalan duvarlar, havada duran ve eski haritadan artan parçalar, simge yapının içinde kalan sıradan binalar (`LISTE=1` ayrıntıları yazar)
10. `node tools/lmfix.mjs` — simge yapılarda eski haritadan kalan kırıklar: Yeni Cami ve Rüstem Paşa hazır modelden bütün olarak konur; köprülerin eski modelleri kalkar; camisinden kopuk yer tutucu minareler kalkar; yolun içinden geçtiği hamam, medrese, okul ve türbeler yol kenarından kırpılıp yeniden kurulur; görünmez duvarlar silinir (`LISTE=1` ayrıntıları yazar)
11. `node tools/wallfit.mjs` — yol ile duvar arası: yolu kapatan ya da köşede arabayı döndürmeyen bina köşesi kesilir, daralan sokağın kayıtlı genişliği duvarların gerçek yerine iner, binanın ya da surun içinden geçen servis yolu iki yanında biter (`meta.json`'u da yazar; `LISTE=1` kesilen binaları yazar)
12. `python3 tools/yolduz.py` — yolların boyuna kesiti: arazi verisi (Copernicus DSM) binaların tepesini de gördüğü için sokaklarda arka arkaya gelen sahte tümsek ve çukurlar. Bütün yol ağının kesiti birlikte yumuşatılır (80 m'den kısa dalgalar gider, yokuşlar kalır), fark zemine yayılır, binaların tabanı yeni zemine oturur; bir yer öncekinden sertleşirse orada zemin eski hâline döner. Kıyı, ray, köprü ucu, simge yapı dibi ve havuz kenarı oynamaz. **Bir kez çalışır** (`meta.json`'a `yolduz` yazar; `--olc` yalnız ölçer, `--yine` yeniden yumuşatır, `LISTE=1` kalan sert yerleri yazar). 25.12.2026 ölçüsü: kısa dalganın ortalaması 12,5 → 7,3 cm, en kötü %1'de 76 → 47 cm.
13. `python3 tools/harita.py` — İstanbul haritasının (`../istanbul3d-v2`) güncel yapıları: fotoğraftan modellenen 16 anıt (haritanın `lm_960_*` karoları: Sultanahmet, Süleymaniye, Yeni Cami, Ayasofya, Galata Kulesi, Ortaköy, Dolmabahçe Camii, Nusretiye, Aya Triada, Sent Antuan, Sveti Stefan, İstiklal cepheleri, Kız Kulesi, Dolmabahçe Saat Kulesi) oyundaki eski modelin yerine geçer; haritada olup oyunda hiç olmayan yapılar eklenir; Dolmabahçe, Topkapı, Haydarpaşa, Sirkeci Garı, Selimiye Kışlası, Haseki Hürrem Hamamı ve Çırağan haritadaki modelle değişir. Rumeli Hisarı, haritadaki kıyı şeridi (toprak, yol, rıhtım) ayıklanarak alınır (`ATILAN`). Yeni modelin oturduğu yerdeki sıradan bina gizlenir, ağaç ve sokak eşyası kalkar; model, haritanın arazisi ile oyunun zemini arasındaki fark kadar kaydırılır. Yeni karolar `960_N` (anıtlar) ve `970_N` (yapılar), 5 cm adımlı. Haritanın çalışırken kurduğu yapılar `tools/data/harita/yapilar.bin.gz` paketinden okunur; paketi yenilemek için harita açıkken örgüler dökülür ve `--dok <klasör>` ile verilir (`tools/haritadok.cjs`). Yeniden çalıştırılabilir.
14. `python3 tools/semt.py` — semt düzeltmeleri (`tools/data/harita/semt.json`): Akaretler'in eski haritadan kalan taş dokulu, siyah lekeli modeli kalkar; Galataport'ta sıradan bina kayıtlarının boyu düzelir (bu binaları 15. adım gizleyip yerine model koyar); taban alanının yarısından çoğu taşıt yolunda kalan binalar gizlenir. `buildings.bin`'i kayıt kayıt yeniden yazar (yeni bina eklemenin yolu budur).
15. `python3 tools/cephe3d.py` — gerçek taban alanlarından **kabartmalı cepheli modeller** (karo `980_N`; oyunda `lm.ts` `matYapi`: köşe renginden sıva, beyaz taş, derzli taş, taş kaplama, bronz, çinko, cam; gece pencerelerin bir kısmı ışıklı). Akaretler Sıraevleri (52 ev: derzli ve kemerli zemin kat, söveli pencereler, birinci katta korkuluklu balkon, kat silmeleri, dişli korniş, çinko mansart; yokuşta ev ev basamaklı) ve Galataport (17 modern blok: camlı zemin kat, bronz dikme ve güneş kırıcılar, saçak; Paket Postanesi arduvaz mansartlı). Biçim ve renkler Doğancan'ın fotoğraflarından (yalnız bakılarak; fotoğraf repoda yok). Aynı yerdeki sıradan binalar gizlenir; Galataport'un zemini taş döşeli meydan olur (zemin türü 3). Yeni yer eklemek: taban alanları `tools/data/harita/*.json`'a, üslup `STIL`'e.
16. `node tools/kopru.mjs` — beş köprü haritanın modelleriyle kurulur (karo `985_0…4`): güverte yolun ve rayın yüksekliğini belirler (Galata ortada 6,3 m; Atatürk 4,3 m + orta kambur), korkuluk, bariyer, kule, halat, duba, lamba direği. `roads.json`: yolun 11. alanı `[baş m, son m]` = modelin kapladığı kesim (oyun orada güverte ve korkuluk çizmez), `duvar` = köprü bariyerlerinin çarpma çizgileri. `meta.json`: `kopru` (lokantalar, oltacılar, lambalar). FSM'nin doğu yarısı ve Anadolu kulesi haritanın dışında, yalnız görünür; araba yolu barikatta biter. Yeniden çalıştırmak zararsızdır.
17. `node tools/haritaduvar.mjs` — 13–16'nın eklediği ve sildiği yapıların çarpışma kenarları (`lm/harita.json`'daki kutularda modelden yeniden çıkarılır). Ardından `node tools/wallfit.mjs` bir kez daha çalışır.
18. `python3 tools/sehir.py ../istanbul3d-drive/data ../istanbul3d-drive/doku` — şehir ışık haritaları (binaların gökyüzünü ne kadar kapattığı, zemin türü, bina boyu). **Bina, zemin ya da simge yapı verisi her değiştiğinde çalıştırılır**, yoksa uzak gölgeler ve sokak loşluğu eski binalara göre kalır.
19. `python3 tools/patika.py` — haritanın park ve bahçe yolları → `data/patika.bin`; yalnız zemine boyanır (`roadpaint.ts`), çarpma ve trafik yok.

`lmextra` ve `lmfix` simge yapı karolarını ortak takımla düzenler: `tools/lmkit.mjs` (karo okuma/yazma, çarpışma kenarları, basit biçimler, hazır model çözme).

## Dokular

- `tools/gok.py` — gökyüzü kubbeleri. Kaynak: Poly Haven HDRI (CC0): kloppenheim_05, wasteland_clouds_puresky, the_sky_is_on_fire, aristea_wreck_puresky, potsdamer_platz, dikhololo_night, st_peters_square_night.
- `tools/yuzey.py` → `tools/ktx.mjs` — yüzey katmanları. Kaynak: ambientCG (CC0).
- Sıkışık doku (ETC2) bazı sürücülerde kabul edilip siyah okunuyor (Apple'ın iPhone benzetimi): `yuzey.ts` `okunuyor` ilk dokuyu küçük bir çizimle sınar, okunmuyorsa bütün dokular sıkıştırmasız açılır (`dokuFx.etcYok`).

## Adres parametreleri (test için)

`?spawn=eminonu|karakoy|sultanahmet|taksim|besiktas|uskudar|kadikoy|ortakoy|mecidiyekoy|levent|bebek|rumelihisari`, `?at=x,z,yön,yükseklik`, `?hour=21`, `?weather=yagmur|sis|bulutlu|acik`, `?q=dusuk|orta|yuksek`, `?auto=0` (hava kendiliğinden değişmez), `?fx=0` (kamera efektleri kapalı), `?mb=0` hareket bulanıklığı kapalı, `?olcek=0.67` iç çözünürlük, `?ms=4` ek donanım kenar yumuşatması, `?hafif=0` telefonda kamera hattı kapalı.

## Gerçek ekran kartında deneme (Mac)

Sanal tarayıcıda hız ölçülemez; `tools/deneme/` betikleri Mac'te görünmeyen Chrome'la çalışır (`playwright-core` ister). Site klasörü `site/istanbul3d-drive/` altına kopyalanır, `python3 -m http.server 8766` ile sunulur; canlı sayfa için `OYUN=https://…`.

- `kare.cjs` verilen kameralardan kare · `acilis.cjs` oyuncunun ilk gördüğü kareler (`TEL=1` telefon boyutu) · `tram.cjs` köprüde tramvay
- `kos.cjs <betik>` betiği oyunun içinde çalıştırır: `yuk.js` akıcılık (saniye saniye), `hiz.js` kare süresi ve üçgen, `ucgen.js` üçgen dökümü, `robot2.js` köprülerden geçiş, `robot3.js` rastgele ana yollar (`"&tohum=5"`)
- `bellek.cjs` telefon ayarında bellek · `prof.cjs` işlemci profili (küçültülmemiş derleme ister)
- `ios.cjs` iPhone benzetiminde gerçek Safari motoru: siteyi 8767'de sunar, hataları ve kare hızını yazar, `komut.js`'teki kodu sayfada çalıştırır. `xcrun simctl boot … && xcrun simctl openurl … http://localhost:8767/istanbul3d-drive/`. Aynı anda tek sekme: iki sekme görüntüyü kestirir.

İki deneme aynı anda koşturulmaz: hız yarıya düşük ölçülür.
