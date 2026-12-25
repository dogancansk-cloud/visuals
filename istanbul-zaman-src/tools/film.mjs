// Geçişi kare kare çeker (yazılım çizici yavaş olduğundan zaman elle ilerletilir).
// Kullanım: node film.mjs <klasör> '<json: {yil0, capa0, git, cam:[6], dt, n, her}>' [genişlik] [yükseklik] [gizle=1]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || '/opt/npm-tools/node_modules/playwright');
const [dir, json, w = '960', h = '600', gizle = '1'] = process.argv.slice(2), o = JSON.parse(json);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 }); p.setDefaultTimeout(180000); const errs = []; p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 300)); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e));
await p.goto('http://localhost:8765/istanbul-zaman/index.html?dil=tr', { waitUntil: 'load' }); await p.waitForFunction(() => window.__izm && window.__izm.__ready, null, { timeout: 90000 });
await p.waitForFunction(() => window.__izm.__yol && window.__izm.TAKIM.every((t) => t.hazir), null, { timeout: 120000 }); await p.waitForTimeout(6000);
await p.evaluate(([o, g]) => { const M = window.__izm; M.__dondur = true; if (g === '1') for (const i of ['kart', 'dock', 'bar']) document.getElementById(i).style.display = 'none'; M.yilAyarla(o.yil0, o.capa0); M.__camera.position.set(...o.cam.slice(0, 3)); M.__controls.target.set(...o.cam.slice(3)); M.__controls.update(); M.__dirty = true; }, [o, gizle]);
await p.waitForTimeout(1500); await p.screenshot({ path: `${dir}/f00.png` }); await p.evaluate((o) => window.__izm.donemeGit(o.git), o);
let k = 1; for (let i = 1; i <= o.n; i++) { const r = await p.evaluate((dt) => { const M = window.__izm; const t0 = performance.now(); M.__adim = M.adimla(dt); return [M.S.yil, M.hareketli.size, M.__adim, performance.now() - t0]; }, o.dt); if (i % o.her === 0) { await p.waitForTimeout(500); await p.screenshot({ path: `${dir}/f${String(k++).padStart(2, '0')}.png` }); console.log(i, r.map((v) => (typeof v === 'number' ? +v.toFixed(2) : v)).join(' ')); } }
if (errs.length) console.log('HATALAR', [...new Set(errs)].slice(0, 8).join('\n')); await b.close();
