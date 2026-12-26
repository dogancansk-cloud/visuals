// node kos.cjs <betik.js> [adres eki] : betiği oyunun içinde çalıştır, her satır bir sonuç
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 1200), height: +(process.env.H || 720) }, deviceScaleFactor: +(process.env.DP || 1), hasTouch: !!process.env.TEL, isMobile: !!process.env.TEL }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  p.on('pageerror', (e) => console.log('SAYFA', String(e).slice(0, 400))); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) console.log(m.type(), m.text().slice(0, 700)); });
  await p.goto((process.env.OYUN || 'http://localhost:8766/istanbul3d-drive/') + '?hour=' + (process.env.SAAT || 15) + '&weather=' + (process.env.HAVA || 'acik') + '&auto=0&q=' + (process.env.Q || 'yuksek') + (process.argv[3] || ''));
  await p.waitForFunction(() => window.__drv2 && document.getElementById('loading').classList.contains('done'), null, { timeout: 120000 }).catch(() => console.log('acilmadi'));
  await p.waitForTimeout(+(process.env.BEKLE || 3000));
  const r = await p.evaluate((s) => { const D = window.__drv2; return Promise.resolve(eval(s)); }, fs.readFileSync(process.argv[2], 'utf8')); if (Array.isArray(r)) for (const q of r) console.log(JSON.stringify(q)); else console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
