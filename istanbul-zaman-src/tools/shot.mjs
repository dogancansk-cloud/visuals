// Sayfayı başsız tarayıcıda açıp ekran görüntüsü alır. Kullanım: node shot.mjs <çıktı.png> "<sorgu>" [genişlik] [yükseklik] [bekleme ms]
// Örnek: node shot.mjs /tmp/a.png "yil=565&cam=..." 1280 800
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || '/opt/npm-tools/node_modules/playwright');
const [out, q = '', w = '1280', h = '800', wait = '2500', js = ''] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errs = []; p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text().slice(0, 300)); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + String(e).slice(0, 400)));
await p.goto(`http://localhost:8765/istanbul-zaman/index.html?${q}`, { waitUntil: 'load' });
try { await p.waitForFunction(() => window.__izm && window.__izm.__ready, null, { timeout: 60000 }); } catch (e) { errs.push('READY zaman aşımı'); }
await p.waitForTimeout(+wait);
if (js) { const r = await p.evaluate(js); if (r !== undefined) console.log('js →', JSON.stringify(r)); await p.waitForTimeout(1200); }
const info = await p.evaluate(() => { const M = window.__izm; if (!M || !M.__renderer) return null; M.__dirty = true; const i = M.__renderer.info; return { tris: i.render.triangles, calls: i.render.calls, geo: i.memory.geometries, takim: (M.TAKIM || []).map((t) => [t.ad, t.hazir, t.n]) }; });
await p.waitForTimeout(400);
await p.screenshot({ path: out });
console.log(JSON.stringify(info)); if (errs.length) console.log('HATALAR:\n' + [...new Set(errs)].slice(0, 12).join('\n'));
await b.close();
