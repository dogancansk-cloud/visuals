// Bir açılışta birçok yıl/kamera için ekran görüntüsü. Kullanım: node shots.mjs <çıktı klasörü> '<json: [{ad, yil, cam:[6], w?, h?}]>' [genişlik] [yükseklik] [sorgu]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || '/opt/npm-tools/node_modules/playwright');
const [dir, json, w = '1280', h = '800', q = 'dil=tr'] = process.argv.slice(2), L = JSON.parse(json);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + String(e).slice(0, 400)));
await p.goto(`http://localhost:8765/istanbul-zaman/index.html?${q}`, { waitUntil: 'load' });
await p.waitForFunction(() => window.__izm && window.__izm.__ready, null, { timeout: 90000 });
await p.waitForFunction(() => window.__izm.__agac && window.__izm.__yol !== undefined && window.__izm.TAKIM.every((t) => t.hazir), null, { timeout: 120000 }).catch(() => errs.push('ev takımları inmedi'));
if (process.env.SADE_FOTO) await p.addStyleTag({ content: '#kart,#dock,#bar,#sahne{display:none!important}' });
for (const s of L) {
  const r = await p.evaluate(async (s) => { const M = window.__izm; if (s.js) { try { await eval(s.js); } catch (e) { return 'JS ' + e; } } if (s.yil != null) M.yilAyarla(s.yil, s.capa); if (s.cam) { M.__camera.position.set(s.cam[0], s.cam[1], s.cam[2]); M.__controls.target.set(s.cam[3], s.cam[4], s.cam[5]); M.__controls.update(); } M.__dirty = true; return null; }, s);
  if (r) errs.push(s.ad + ': ' + r);
  await p.waitForTimeout(s.bekle || 1500);
  const info = await p.evaluate(() => { const M = window.__izm; M.__dirty = true; const i = M.__renderer && M.__renderer.info; return i ? [i.render.triangles, i.render.calls] : null; });
  await p.waitForTimeout(250); await p.screenshot({ path: `${dir}/${s.ad}.png` }); console.log(s.ad, JSON.stringify(info));
}
if (errs.length) console.log('HATALAR:\n' + [...new Set(errs)].slice(0, 15).join('\n'));
await b.close();
