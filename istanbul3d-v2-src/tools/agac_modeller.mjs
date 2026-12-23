// Haritada kodla kurulan modelleri (saraylar, surlar, köprüler, src/yapilar.js listesi…) dünya koordinatında üçgen olarak döker.
// trees_patch.py bu dökümden model yükseklik dosyasını (agac_model_yukseklik.png) üretir: ağaçlar modellerin içine düşmesin diye.
// Kullanım (depo kökünde yerel sunucu açıkken:  python3 -m http.server 8765):
//   node agac_modeller.mjs modeller.bin            → dosyayı yazar (yaklaşık 19 MB; depoya konmaz)
//   python3 trees_patch.py --modeller modeller.bin  → yükseklik dosyasını yeniler, ağaçları düzeltir
// Arazi, deniz, ağaçlar, yollar, sıradan binalar ve pişirilmiş modeller (lm) dökülmez; sonuncusunu trees_patch.py dosyadan okur.
// Gerekenler: Playwright ve Chrome (yolları aşağıda; başka makinede değiştirilir).
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'; import fs from 'fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--disable-background-networking', '--disable-sync'] });
const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
await page.goto('http://localhost:8765/istanbul3d-v2/?shadow=0'); await page.waitForFunction(() => window.__map2 && window.__map2.__first, null, { timeout: 240000 });
await page.evaluate(() => { const M = window.__map2; M.__camera.position.set(100, 260, -700); M.__controls.target.set(100, 40, -1000); M.__controls.update(); M.__dirty = true; });
await page.waitForFunction(() => window.__map2.__yapiLeft === 0, null, { timeout: 900000, polling: 1000 }); await page.waitForTimeout(8000);
const names = await page.evaluate(() => { const o = {}; window.__map2.__scene.traverse((m) => { if (m.isMesh) { const k = (m.name || '?') + (m.isInstancedMesh ? ':inst' : ''); o[k] = o[k] || [0, 0]; o[k][0]++; o[k][1] += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; } }); return o; });
console.log(JSON.stringify(names));
if (process.argv[2]) {
  const skip = new RegExp(process.argv[3] || '^(terrain|skirt|sky|sea|trees|roads|roads2|lm|b)$'); const list = Object.keys(names).filter((n) => !skip.test(n) && !n.endsWith(':inst')); const out = [];
  for (const n of list) { const b64 = await page.evaluate((n) => { const M = window.__map2, a = []; M.__scene.traverse((m) => { if (m.isMesh && (m.name || '?') === n) { m.updateMatrixWorld(); const p = m.geometry.attributes.position, ix = m.geometry.index, e = m.matrixWorld.elements, c = ix ? ix.count : p.count; for (let i = 0; i < c; i++) { const k = ix ? ix.getX(i) : i, x = p.getX(k), y = p.getY(k), z = p.getZ(k); a.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]); } } }); const u = new Uint8Array(new Float32Array(a).buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, n); out.push([n, Buffer.from(b64, 'base64')]); }
  const f = fs.openSync(process.argv[2], 'w'); const head = Buffer.from(JSON.stringify(out.map(([n, b]) => [n, b.length]))); const l = Buffer.alloc(4); l.writeUInt32LE(head.length); fs.writeSync(f, l); fs.writeSync(f, head); for (const [, b] of out) fs.writeSync(f, b); fs.closeSync(f); console.log('yazıldı', out.length);
}
await browser.close();
