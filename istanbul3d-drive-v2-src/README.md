# İstanbul 3D — Sürüş v2 (kaynak)

Temiz yeniden yazım. `npm run build` → `../istanbul3d-drive-v2/` (yayınlanan sayfa). Eski oyun (`../istanbul3d-drive/`) dokunulmadan yayında kalır.

- `npm run prep` — veriyi bir kez hazırlar: `../istanbul3d/data` (binalar, arazi) + `../istanbul3d-drive/data/drive_world.json` (yollar) → `../istanbul3d-drive-v2/data/`
- `node tools/tramnet.mjs` — tramvay hatları; **her `prep`'ten sonra bir kez** çalıştırılır (OpenStreetMap ray verisi `tools/data/osm_trams.json` → `data/trams.json`; ray altındaki zemini ve üç köprü ucunu düzelttiği için `ground.bin` ve `roads.json`'u da yazar)
- `npm run dev` — yerel geliştirme sunucusu
- `npm run build` — yayın dosyaları

Klasörler: `src/world` (zemin, yollar, binalar, ağaç/lamba, deniz, önemli yapılar), `src/game` (araba, kontroller, ses, trafik ışıkları, trafik/yaya, görevler, küçük harita), `src/env.ts` (gün/gece, hava).

Adres parametreleri (test için): `?spawn=eminonu|karakoy|sultanahmet|taksim|besiktas`, `?hour=21`, `?weather=yagmur|sis|bulutlu|acik`, `?q=dusuk|orta|yuksek`.

İnsanlar: `src/game/crowd.ts` (iskeletli modeller, hareket), `src/game/spots.ts` (yerinde duranlar), `src/game/figures.ts` (araçların içindekiler), davranış `src/game/traffic.ts`. Veri `../istanbul3d-drive-v2/data/people/`; Microsoft Rocketbox (MIT) FBX'lerinden `tools/people/*.mjs` ile üretildi (avatars → textures → anims → figures).

Araçlar: ölçü ve renk listesi `src/game/fleet.ts` (35 model, görülme sıklığı, ayrıntı düzeyleri), otomobiller `cars.ts`, otobüs/minibüs/kamyon `heavy.ts`, motosikletler `moto.ts`, ortak parça takımı `carkit.ts`, malzeme (boya, cam, far, göçük, toz, yağmur) `carmat.ts`, oyuncu arabasının görünümü ve hasarı `herocar.ts`. Ayrıntılı modeller arka planda kurulur (`fleetworker.ts`). Araçlar trafikte `traffic.ts` ile sürülür. Garaj (yalnız geliştirme, yayına girmez): `npm run dev` açıkken `/tools/garage/?m=sedan,kurye&cam=34&hour=10&lod=2`.
