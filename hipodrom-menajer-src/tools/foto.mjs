// Mac'te çekim: node tools/foto.mjs liste.js  → ../ekran/foto/*.png (liste.js: async (FOTO) => [{ad, u}] döndüren sayfa kodu)
import { chromium } from 'playwright-core'; import path from 'node:path'; import fs from 'node:fs'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), CIK = path.resolve(KOK, '..', 'ekran', 'foto'); fs.mkdirSync(CIK, { recursive: true }); const PORT = 5392;
const sv = spawn(process.execPath, [path.join(KOK, 'tools/sunucu.mjs'), String(PORT), KOK], { stdio: 'ignore' }); await new Promise((r) => setTimeout(r, 400));
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
p.on('pageerror', (e) => console.log('[hata] ' + e.message)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && console.log('[konsol] ' + m.text().slice(0, 300)));
await p.goto(`http://127.0.0.1:${PORT}/dist/index.html?dene`); await p.waitForFunction('window.hazir', null, { timeout: 90000 }); await p.waitForTimeout(600); await p.evaluate(fs.readFileSync(path.join(KOK, 'tools/foto_sayfa.js'), 'utf8'));
for (const f of process.argv.slice(2)) { const L = await p.evaluate(`(${fs.readFileSync(f, 'utf8')})()`); for (const { ad, u } of L) { const j = u.startsWith('data:image/jpeg'); fs.writeFileSync(path.join(CIK, ad + (j ? '.jpg' : '.png')), Buffer.from(u.split(',')[1], 'base64')); } console.log(path.basename(f), L.length, 'çekim'); }
await b.close(); sv.kill(); process.exit(0);
