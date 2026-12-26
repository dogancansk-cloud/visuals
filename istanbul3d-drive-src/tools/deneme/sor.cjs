// oyunda kod calistir: node sor.cjs "<js ifadesi, D = __drv2>" [adres eki]
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 1200), height: +(process.env.H || 720) } }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  p.on('pageerror', (e) => console.log('SAYFA', String(e).slice(0, 400))); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type(), m.text().slice(0, 1500)); });
  await p.goto((process.env.OYUN || 'http://localhost:8766/istanbul3d-drive/') + '?hour=15&weather=acik&auto=0&q=' + (process.env.Q || 'yuksek') + (process.argv[3] || ''));
  await p.waitForFunction(() => window.__drv2 && document.getElementById('loading').classList.contains('done'), null, { timeout: 120000 }).catch(() => console.log('acilmadi'));
  await p.waitForTimeout(+(process.env.BEKLE || 3000));
  console.log(JSON.stringify(await p.evaluate((s) => { const D = window.__drv2; return Promise.resolve(eval(s)); }, process.argv[2]), null, 1));
  await b.close();
})();
