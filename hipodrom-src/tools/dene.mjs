// Mac'in gerçek ekran kartında deneme: node tools/dene.mjs [url=...] [en=1600] [boy=900] [dpr=1] q="..." bekle=800 js="..." cek=ad olc=3
// Adımlar verildiği sırayla işlenir. cek: hipodrom-src/ekran/<ad>.png · olc: N saniye kare süresi ölçer · ses=N:ad oyunun çaldığı sesi N saniye kaydeder (ekran/<ad>.wav).
import { chromium } from 'playwright-core';
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const TEST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ekran'); fs.mkdirSync(TEST, { recursive: true });
const A = process.argv.slice(2).map(a => { const i = a.indexOf('='); return i < 0 ? [a, '1'] : [a.slice(0, i), a.slice(i + 1)]; });
const al = (k, v) => (A.find(a => a[0] === k) || [0, v])[1];
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const p = await b.newPage({ viewport: { width: +al('en', 1600), height: +al('boy', 900) }, deviceScaleFactor: +al('dpr', 1) });
const hata = []; p.on('console', m => { const t = m.text(); if (m.type() === 'error' || m.type() === 'warning' || t.startsWith('#')) console.log('[' + m.type() + '] ' + t.slice(0, 1500)); if (m.type() === 'error') hata.push(t); });
p.on('pageerror', e => { console.log('[sayfa hatasi] ' + e.message + '\n' + (e.stack || '').split('\n').slice(0, 5).join('\n')); hata.push(e.message); });
await p.goto((al('url', 'http://127.0.0.1:5199/')) + (al('q', '') ? '?' + al('q', '') : ''));
try { await p.waitForFunction('window.__H && window.__H.hazir', null, { timeout: +al('sure', 90000) }); } catch (e) { console.log('HAZIR OLMADI'); await p.screenshot({ path: path.join(TEST, 'hata.png') }); await b.close(); process.exit(1); }
console.log('ekran karti:', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; }));
for (const [k, v] of A) {
  if (k === 'bekle') await p.waitForTimeout(+v);
  else if (k === 'js') { const r = await p.evaluate(v); if (r !== undefined) console.log('js>', typeof r === 'string' ? r : JSON.stringify(r)); }
  else if (k === 'cek') { await p.screenshot({ path: path.join(TEST, v + '.png') }); console.log('cekildi', v); }
  else if (k === 'ses') { const [sn, ad] = v.split(':'), r = await p.evaluate(s => window.__H.ses.kaydet(s), +sn), d = Int16Array.from(r.veri), bh = Buffer.alloc(44); bh.write('RIFF', 0); bh.writeUInt32LE(36 + d.length * 2, 4); bh.write('WAVEfmt ', 8); bh.writeUInt32LE(16, 16); bh.writeUInt16LE(1, 20); bh.writeUInt16LE(1, 22); bh.writeUInt32LE(r.hiz, 24); bh.writeUInt32LE(r.hiz * 2, 28); bh.writeUInt16LE(2, 32); bh.writeUInt16LE(16, 34); bh.write('data', 36); bh.writeUInt32LE(d.length * 2, 40); fs.writeFileSync(path.join(TEST, ad + '.wav'), Buffer.concat([bh, Buffer.from(d.buffer)])); console.log('ses kaydedildi', ad, sn + ' sn', r.hiz + ' Hz'); }
  else if (k === 'olc') { await p.evaluate(() => window.__H.olcSifirla && window.__H.olcSifirla()); await p.waitForTimeout(+v * 1000); console.log('olcum', JSON.stringify(await p.evaluate(() => window.__H.olc()))); }
}
console.log(hata.length ? 'HATA SAYISI ' + hata.length : 'hata yok');
await b.close();
