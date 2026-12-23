// İstanbul 3D v2 sayfasını başsız tarayıcıda açar, bütün simge yapı ağlarını (pişirilmiş karolar + elle modeller) dünya koordinatında döker.
// Kullanım: node v2_dump.mjs <çıktı klasörü>   (önce: python3 -m http.server 8765, visuals klasöründe)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');   // ESM genel modülleri bulamazsa: PLAYWRIGHT_PATH=/opt/npm-tools/node_modules/playwright
import fs from 'fs';
const OUT = process.argv[2] || './dump';
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.text().slice(0, 200)); });
await p.goto('http://localhost:8765/istanbul3d-v2/index.html?shadow=0', { waitUntil: 'load' });
await p.waitForFunction(() => window.__map2 && window.__map2.__first, null, { timeout: 180000 });
console.log('first view ready');
// kamerayı bütün haritada gezdir: karolar ve elle modeller yaklaşınca yüklenir
const pts = []; for (let x = -5500; x <= 6500; x += 3000) for (let z = -7500; z <= 5500; z += 3000) pts.push([x, z]);
for (const [x, z] of pts) {
  await p.evaluate(([x, z]) => { const M = window.__map2; M.__controls.target.set(x, 0, z); M.__camera.position.set(x, 1500, z + 800); M.__controls.update(); M.__dirty = true; }, [x, z]);
  let last = -1, same = 0;
  for (let i = 0; i < 80; i++) { await p.waitForTimeout(400); const s = await p.evaluate(() => { const M = window.__map2; return [M.__lm.length, M.__lmReady ? 1 : 0, M.__yapiLeft ?? -1, M.__yapiIdle ? 1 : 0]; }); const k = s.join(','); if (k === last && s[1] && (s[3] || s[2] === 0)) { if (++same >= 3) break; } else same = 0; last = k; }
  console.log('cam', x, z, last);
}
const names = await p.evaluate(() => { const M = window.__map2, out = []; M.__scene.traverse((o) => { if (o.isMesh) out.push(o.name || '?'); }); const c = {}; for (const n of out) c[n] = (c[n] || 0) + 1; return c; });
console.log(JSON.stringify(names));
// ağları dök
const n = await p.evaluate(() => { const M = window.__map2, skip = new Set(['terrain', 'skirt', 'sea', 'b', 'roads', 'roads2', '?', '']); window.__dump = []; M.__scene.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && !skip.has(o.name || '?')) window.__dump.push(o); }); return window.__dump.length; });
console.log('meshes', n);
const idx = [];
for (let i = 0; i < n; i++) {
  const r = await p.evaluate((i) => {
    const o = window.__dump[i], g = o.geometry, P = g.attributes.position, C = g.attributes.color, I = g.index; o.updateMatrixWorld();
    const e = o.matrixWorld.elements, nv = P.count, pos = new Float32Array(nv * 3), col = new Uint8Array(nv * 3);
    for (let k = 0; k < nv; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k); pos[3 * k] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[3 * k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[3 * k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      if (C) { const f = (v) => Math.min(255, Math.round(Math.pow(Math.max(0, v), 1 / 2.2) * 255)); col[3 * k] = f(C.getX(k)); col[3 * k + 1] = f(C.getY(k)); col[3 * k + 2] = f(C.getZ(k)); } else { col[3 * k] = col[3 * k + 1] = col[3 * k + 2] = 200; } }
    const ind = I ? Uint32Array.from(I.array) : Uint32Array.from({ length: nv }, (_, k) => k);
    const b64 = (u8) => { let s = ''; const CH = 0x8000; for (let q = 0; q < u8.length; q += CH) s += String.fromCharCode.apply(null, u8.subarray(q, q + CH)); return btoa(s); };
    return { name: o.name, nv, ni: ind.length, colLin: !!(C && (!C.normalized)), pos: b64(new Uint8Array(pos.buffer)), col: b64(col), ind: b64(new Uint8Array(ind.buffer)) };
  }, i);
  const f = `m${String(i).padStart(4, '0')}`;
  fs.writeFileSync(`${OUT}/${f}.pos`, Buffer.from(r.pos, 'base64')); fs.writeFileSync(`${OUT}/${f}.col`, Buffer.from(r.col, 'base64')); fs.writeFileSync(`${OUT}/${f}.ind`, Buffer.from(r.ind, 'base64'));
  idx.push({ f, name: r.name, nv: r.nv, ni: r.ni });
}
fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(idx));
console.log('yazıldı', idx.length, 'ağ;', idx.reduce((s, m) => s + m.ni / 3, 0), 'üçgen');
await b.close();
