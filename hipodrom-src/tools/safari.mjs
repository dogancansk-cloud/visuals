// Safari'nin motorunda (WebKit) dener: iPhone ya da Mac Safari'si gibi açar, hata ve uyarıları yazar, ekran görüntüsü alır.
// Önce bir kez: npx playwright-core install webkit   (≈310 MB, ~/Library/Caches/ms-playwright; iş bitince silinebilir)
// Kullanım:  node tools/safari.mjs <adres> <ad> [telefon|masa]     → hipodrom-src/ekran/<ad>.png
// Örnek:     node tools/safari.mjs "https://dogancansk.com/visuals/hipodrom/?sessiz" telefon telefon
// Ziyaret sayacı (GoatCounter) bu denemede engellenir; gerçek iPhone'un belleğini ve ekran kartını sınamaz.
import { webkit, devices } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const EKRAN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ekran'); fs.mkdirSync(EKRAN, { recursive: true });
const [url, ad = 'safari', tur = 'telefon'] = process.argv.slice(2);
if (!url) { console.log('kullanım: node tools/safari.mjs <adres> <ad> [telefon|masa]'); process.exit(1); }
const b = await webkit.launch();
const ctx = await b.newContext(tur === 'telefon' ? { ...devices['iPhone 15'] } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await ctx.route(/gc\.zgo\.at|goatcounter\.com/, r => r.abort());
const p = await ctx.newPage();
const hata = [];
p.on('pageerror', e => hata.push('sayfa: ' + String(e).slice(0, 500)));
p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') hata.push(m.type() + ': ' + m.text().slice(0, 500)); });
p.on('requestfailed', r => { if (!/gc\.zgo\.at|goatcounter/.test(r.url())) hata.push('istek: ' + r.url()); });
await p.goto(url, { waitUntil: 'load', timeout: 60000 });
console.log('tarayici:', await p.evaluate(() => navigator.userAgent.slice(0, 120)));
console.log('gl:', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return 'webgl2 YOK'; const e = g.getExtension('WEBGL_debug_renderer_info'); return [g.getParameter(g.VERSION), e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?', 'float:' + !!g.getExtension('EXT_color_buffer_float'), 'doku:' + g.getParameter(g.MAX_TEXTURE_SIZE)].join(' | '); }));
let hazir = false;
for (let i = 0; i < 60 && !hazir; i++) { await p.waitForTimeout(1000); hazir = await p.evaluate(() => !!(window.__H && window.__H.yaris)).catch(() => false); }
console.log('sahne kuruldu:', hazir);
await p.waitForTimeout(9000);
await p.screenshot({ path: path.join(EKRAN, ad + '.png') }); console.log('cekildi', ad);
if (hazir) console.log('durum:', await p.evaluate(() => JSON.stringify({ oto: __H.yaris.oto, durum: __H.yaris.durum, sure: +__H.yaris.sure.toFixed(1), hiz: +__H.yaris.B[0].v.toFixed(1), ic: [__H.tuval.rtA.width, __H.tuval.rtA.height], yuk: __H.yuk(20) })));
console.log(hata.length ? 'HATA/UYARI (' + hata.length + '): ' + [...new Set(hata)].slice(0, 12).join(' || ') : 'hata yok');
await b.close();
