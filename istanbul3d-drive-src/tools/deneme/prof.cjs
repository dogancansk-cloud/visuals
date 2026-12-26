// node prof.cjs <adres> <yer> : yerinde 5 sn işlemci profili, en çok süren işlevler
const { chromium } = require('playwright-core');
(async () => {
  const Y = { sultanahmet: [-252.1, 1704.5, -1.713], taksim: [630, -1455, -1.778], eminonu: [-559.6, 669.8, 1.379] }, [x, z, yaw] = Y[process.argv[3] || 'sultanahmet'];
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 720 } }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  await p.goto(process.argv[2] + '?hour=15&weather=acik&auto=0&q=yuksek'); await p.waitForFunction(() => window.__drv2 && document.getElementById('loading').classList.contains('done'), null, { timeout: 120000 });
  await p.evaluate(([x, z, yaw]) => window.__drv2.car.place(x, z, yaw), [x, z, yaw]); await p.waitForTimeout(9000);
  const kareler = await p.evaluate(() => new Promise((r) => { const t = []; let l = performance.now(); const f = (n) => { t.push(n - l); l = n; if (t.length < 240) requestAnimationFrame(f); else r(t.slice(1).map((v) => Math.round(v))); }; requestAnimationFrame(f); }));
  console.log('kare aralıkları', kareler.slice(0, 80).join(' '));
  const c = await p.context().newCDPSession(p); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 200 }); await c.send('Profiler.start'); await p.waitForTimeout(5000); const { profile } = await c.send('Profiler.stop');
  const self = new Map(), par = new Map(), N = new Map(profile.nodes.map((n) => [n.id, n])); for (const n of profile.nodes) for (const k of n.children || []) par.set(k, n.id);
  const dt = profile.timeDeltas, T = new Map(); profile.samples.forEach((s, i) => T.set(s, (T.get(s) || 0) + dt[i])); const top = new Map();
  for (const [id, t] of T) { const n = N.get(id), ad = n.callFrame.functionName + ' ' + n.callFrame.lineNumber; self.set(ad, (self.get(ad) || 0) + t); let q = id; const g = new Set(); while (q) { const m = N.get(q), a = m.callFrame.functionName + ' ' + m.callFrame.lineNumber; if (!g.has(a)) { g.add(a); top.set(a, (top.get(a) || 0) + t); } q = par.get(q); } }
  const yaz = (M, k) => [...M].sort((a, b) => b[1] - a[1]).slice(0, k).map(([a, t]) => (t / 5000 / 1000 * 100).toFixed(1).padStart(5) + '% ' + a).join('\n');
  console.log('--- kendi\n' + yaz(self, 26)); console.log('--- toplam\n' + yaz(top, 45)); await b.close();
})();
