// İlk açılışta inen iki büyük ikili dosyanın sıkışık kopyası: sunucu .bin dosyasını olduğu gibi gönderiyor (15,2 MB), kopyalar 8,4 MB. Oyun önce .gz'yi ister, açamayan tarayıcı ham dosyayı indirir (src/net.ts).
// `npm run build` her seferinde çalıştırır: .bin değişmişse kopyası da yenilenir, ikisi ayrı düşmez. Ham dosyalar kalır (başka projelerin araçları okuyor).
import fs from 'node:fs';
import zlib from 'node:zlib';
const D = new URL('../../istanbul3d-drive/data/', import.meta.url);
for (const f of ['buildings.bin', 'ground.bin']) { const ham = fs.readFileSync(new URL(f, D)), y = new URL(f + '.gz', D); if (fs.existsSync(y) && zlib.gunzipSync(fs.readFileSync(y)).equals(ham)) continue; const s = zlib.gzipSync(ham, { level: 9 }); fs.writeFileSync(y, s); console.log(`${f}: ${(ham.length / 1e6).toFixed(1)} → ${(s.length / 1e6).toFixed(1)} MB`); }
