# Bosphorus Drift: yeni görünüm (deneme)

Yayındaki oyunun (`bosphorus-drift-src`) görüntüsü yenilenmiş kopyası. Oyun kuralları aynıdır: `kart.ts, ai.ts, trackpath.ts, input.ts, net.ts, online.ts, shop.ts` birebir aynı dosyalardır.

- `npm install && npm run build` çıktıyı `../bosphorus-drift-yeni` klasörüne yazar.
- Harita verisi ve modeller yayındaki oyunun klasöründen okunur (`.env` içindeki `VITE_DATA`).
- Yeni dünya görünümü şimdilik yalnız Galata'da (`src/look.ts` içindeki `NEW`). Karakterler, menüler ve yarış ekranı bütün pistlerde yeni.
- Dokular `tools/paint` altındaki Python betikleriyle çizilir; çıktıları `assets/tex` içindedir. Yazı tipleri: Titan One (İ harfi eklenip "BD Display" diye adlandırıldı) ve Nunito, ikisi de OFL.

## Yayına alırken
1. `.env` içindeki `VITE_DATA` satırını `./` yap, `vite.config.ts` ve `package.json` içindeki `bosphorus-drift-yeni` yolunu `bosphorus-drift` yap.
2. `index.html` içindeki `noindex` satırını sil.
