// node bellek.cjs <adres> : telefon ayarında gerçek bellek (çöp toplandıktan sonra)
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  const c = await p.context().newCDPSession(p); const H = async (ad) => { await c.send('HeapProfiler.enable'); await c.send('HeapProfiler.collectGarbage'); await c.send('HeapProfiler.collectGarbage'); const u = await c.send('Runtime.getHeapUsage'); console.log(ad.padEnd(14), 'JS', (u.usedSize / 1e6).toFixed(0), 'tampon', ((u.backingStorageSize || 0) / 1e6).toFixed(0), 'gömülü', ((u.embedderHeapUsedSize || 0) / 1e6).toFixed(0), 'ayrılan', (u.totalSize / 1e6).toFixed(0)); };
  await p.goto(process.argv[2] + '?hour=15&weather=acik&auto=0' + (process.argv[3] || '')); await p.waitForFunction(() => window.__drv2 && document.getElementById('loading').classList.contains('done'), null, { timeout: 120000 }); await p.waitForTimeout(6000); await H('açılış');
  for (const [ad, x, z, yaw] of [['taksim', 630, -1455, -1.778], ['kadikoy', 3791, 3510.2, -0.691], ['sultanahmet', -252.1, 1704.5, -1.713]]) { await p.evaluate(([x, z, yaw]) => window.__drv2.car.place(x, z, yaw), [x, z, yaw]); await p.waitForTimeout(9000); await H(ad); }
  console.log(JSON.stringify(await p.evaluate(() => { const D = window.__drv2, G = new Set(), T = new Set(), S = {}, ab = new Map(); let geo = 0;
    const gez = (o, ad) => { const g = o.geometry; if (g && !G.has(g)) { G.add(g); let n = 0; for (const a of [...Object.values(g.attributes), g.index]) if (a) { const d = a.data ? a.data.array : a.array; if (d && !G.has(d)) { G.add(d); n += d.byteLength; } } if (o.instanceMatrix) n += o.instanceMatrix.array.byteLength; geo += n; S[ad] = (S[ad] || 0) + n; } for (const m of [].concat(o.material || [])) for (const v of Object.values(m)) if (v && v.isTexture) T.add(v); for (const k of o.children) gez(k, ad); };
    for (const o of D.scene.children) { let ad = o.name || o.type; for (const k of ['monuments', 'blds', 'groundView', 'props', 'roads', 'traffic', 'furniture', 'shore', 'tramLine', 'trams', 'city', 'ferries', 'seaTraffic', 'crowd', 'spots']) { const g = D[k] && (D[k].group || D[k].mesh); if (g === o) ad = k; } gez(o, ad); }
    let tx = 0; for (const t of T) { const i = t.image; if (!i) continue; const w = i.width || 0, h = i.height || 0, d = i.depth || 1; tx += w * h * d * 4 * 1.33; }
    return { geoMB: Math.round(geo / 1e6), dokuMB_malzeme: Math.round(tx / 1e6), S: Object.fromEntries(Object.entries(S).filter(([, v]) => v > 1e6).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, +(v / 1e6).toFixed(1)])) }; })));
  await b.close();
})();
