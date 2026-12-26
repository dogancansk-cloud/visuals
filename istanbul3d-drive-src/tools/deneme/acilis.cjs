// node acilis.cjs <adres> <ek> : her başlangıç yerinde oyuncunun gördüğü ilk kare (yükleme biter bitmez) ve 2,5 sn sonrası
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--hide-scrollbars'] });
  const tel = !!process.env.TEL, Y = (process.env.YER || 'eminonu,sultanahmet,taksim,besiktas,bebek,rumelihisari,levent,kadikoy').split(',');
  const p = await b.newPage({ viewport: tel ? { width: 844, height: 390 } : { width: 1200, height: 720 }, deviceScaleFactor: tel ? 2 : 1, hasTouch: tel, isMobile: tel }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  p.on('pageerror', (e) => console.log('SAYFA', String(e).slice(0, 300))); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) console.log(m.type(), m.text().slice(0, 300)); });
  for (const y of Y) { const t0 = Date.now(); await p.goto(process.argv[2] + '?spawn=' + y + '&hour=15&weather=acik&auto=0' + (process.env.Q ? '&q=' + process.env.Q : '')); await p.waitForFunction(() => window.__drv2 && document.getElementById('loading').classList.contains('done'), null, { timeout: 120000 }); const t = Date.now() - t0;
    await p.waitForTimeout(500); await p.screenshot({ path: `kare/s0_${y}_${process.argv[3]}.jpg`, type: 'jpeg', quality: 86 }); await p.waitForTimeout(2500); await p.screenshot({ path: `kare/s1_${y}_${process.argv[3]}.jpg`, type: 'jpeg', quality: 86 }); console.log(y, 'açılış', t, 'ms', JSON.stringify(await p.evaluate(() => { const D = window.__drv2; return [D.car.x.toFixed(0), D.car.z.toFixed(0), D.blds.busy, D.monuments.loading]; }))); }
  await b.close();
})();
