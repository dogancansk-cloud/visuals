# İstanbul 3D — Sürüş, görüntü denemesi (kaynak)

`../istanbul3d-drive-v2-src/` klasörünün 24 Aralık 2026 (d64a789) kopyası; yalnız **görüntü hattı** yenilendi. Oynanış aynıdır (`car.ts`, `input.ts`, `spots.ts`, `minimap.ts`, `audio.ts`, `crashfx.ts` v2 ile bire bir aynı; aynı tuşlarla araba aynı yolu izler). v2 ve kaynağı değiştirilmez. Deneme sayfası: `noindex`, istatistiklerin dışında, projeler sayfasında yok.

`npm run build` → `../istanbul3d-drive-aaa/`. Harita verisi `../istanbul3d-drive-aaa/data/` içindedir: v2 verisinin sabit kopyası (v2 commit d64a789, 24 Aralık akşamı). v2'de veri ya da kod değişince burası kendiliğinden değişmez.

**v2'deki yenilikleri almak:** son alınan v2 commit'i ile yenisi arasındaki farkı `git merge-file` ile bu klasöre birleştir (malzeme satırlarında denemenin hâli kalır, oynanış ve veri okuma satırlarında v2'nin hâli), sonra `rsync -a --delete ../istanbul3d-drive-v2/data/ ../istanbul3d-drive-aaa/data/`. Kod ve veri birlikte alınmalı.

## Ne nerede

- `src/ortak.ts` — bütün malzemelerin paylaştığı parça: gökyüzünden gelen ışık ve ne kadarının kapandığı, pus, gölge, gece ışığı, hareket bilgisi. Yeni bir malzeme eklenince kendiliğinden bağlanır; kendi `ShaderMaterial`'ini yazan nesnede `userData.sahne = true` gerekir.
- `src/post.ts` — kamera hattı, sırayla: hareket bilgisi, köşe gölgesi, ekran içi yansıma, güneş huzmesi, birleştirme + temas gölgesi, zamansal kenar yumuşatma (düşük çözünürlükte çizilen sahneyi tam çözünürlüğe tamamlar), hareket bulanıklığı, göz uyumu, ışıma, sinematik ton + keskinleştirme. Telefonda hafif sürüm (gölge ve yansıma adımları yok).
- `src/world/isik.ts` — gece ışık haritası: sokak lambası, far ve tepe lambaları arabanın çevresine kuşbakışı işlenir, her malzeme oradan aydınlanır.
- `src/env.ts` — gökyüzü fotoğraflarından ortam ışığı ve yansıma, hava ve saat. Doğrudan ışık yok denecek kadar azken (yağmurlu gece) gölge haritası çizilmez.
- `src/world/yuzey.ts` — yüzey dokuları (renk + kabartma + pürüz, 17 katman). Önce küçük kabartma dosyası, 2,5 sn sonra arka planda büyüğü iner; telefonda hep küçüğü.
- `src/main.ts` — kalite: `KAD` basamakları (ekran çözünürlüğü ve sahnenin iç çözünürlüğü birlikte iner çıkar), 💨 hareket bulanıklığı düğmesi (`localStorage: drva_mb`).

## Hazırlama araçları (`tools/`, sonuç `../istanbul3d-drive-aaa/doku/`)

- `gok.py` — gökyüzü kubbeleri. Kaynak: Poly Haven HDRI (CC0): kloppenheim_05, wasteland_clouds_puresky, the_sky_is_on_fire, aristea_wreck_puresky, potsdamer_platz, dikhololo_night, st_peters_square_night.
- `yuzey.py` → `ktx.mjs` — yüzey katmanları. Kaynak: ambientCG (CC0).
- `sehir.py` — binaların gökyüzünü ne kadar kapattığı, zemin türü ve bina boyu haritaları (uzak gölge ve sokak içi loşluk bunlardan).

## Adres parametreleri (test için)

v2'dekiler (`?spawn= ?at= ?hour= ?weather= ?q= ?auto=0 ?fx=0`) ile: `?mb=0` hareket bulanıklığı kapalı, `?olcek=0.67` iç çözünürlük, `?ms=4` ek donanım kenar yumuşatması, `?hafif=0` telefonda kamera hattı kapalı.

## Site dışındaki önizleme

`npm run build && python3 tools/onizleme.py <klasör>` tek başına çalışan paketi üretir (harita verisi içinde, 50 dosya, 101 MB). claude.ai sayfasına iki seferde yüklenir (sefer başına 64 MB sınırı): önce `doku/ harita/ assets/` ve `veri/` altındaki tekil dosyalar, sonra `yukle.js`, paketler ve `index.html`.
