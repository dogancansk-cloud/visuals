// İstanbul haritası (istanbul3d-v2) açıkken çalışırken kurulan yapıları döker: node tools/haritadok.cjs <çıktı klasörü>  (site kökü 8765 kapısında sunulurken). Çıktı: tools/harita.py --dok ile paketlenir.
// v2 haritasının elle modellerini döker: node dok.cjs <çıktı klasörü>
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const out = process.argv[2]; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 900, height: 600 } }); p.on('pageerror', (e) => console.log('HATA', String(e).slice(0, 300))); p.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') console.log(m.type(), m.text().slice(0, 200)); });
  await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  await p.goto('http://localhost:8765/istanbul3d-v2/?cam=130,20000,-1100,130,0,-1101');
  for (let i = 0; i < 400; i++) { await p.waitForTimeout(3000); const s = await p.evaluate(() => { const M = window.__map2; return { first: !!M.__first, ready: !!M.__ready, lm: M.__lmReady, left: M.__yapiLeft, yapi: M.__yapi, idle: M.__yapiIdle, n: M.__lm.length, sur: M.__sur }; }); if (i % 5 === 0) console.log(JSON.stringify(s)); if (s.first && s.left === 0 && s.lm && s.sur) break; }
  await p.waitForTimeout(4000);
  const list = await p.evaluate(() => window.__map2.__lm.map((L, i) => ({ i, name: L.mesh.name, x: L.x, z: L.z, far: L.far || 0, nv: L.mesh.geometry.attributes.position.count, ix: L.mesh.geometry.index ? L.mesh.geometry.index.count : 0, mat: L.mesh.material.side, col: !!L.mesh.geometry.attributes.color })));
  // sahnede listede olmayan adlı ağlar (köprüler)
  const others = await p.evaluate(() => { const S = new Set(window.__map2.__lm.map((L) => L.mesh)); let sc = window.__map2.__lm[0].mesh.parent; const o = []; sc.traverse((m) => { if (m.isMesh && !S.has(m) && !['terrain', 'b', 'roads', 'roads2', 'ust', 'sea', 'skirt', ''].includes(m.name)) o.push({ name: m.name, nv: m.geometry.attributes.position.count, inst: !!m.isInstancedMesh }); }); window.__sc = sc; return o; });
  console.log('listede', list.length, 'diğer', JSON.stringify(others));
  const meta = [];
  const dump = async (expr, name, extra) => {
    const r = await p.evaluate(async (expr) => { const m = eval(expr); m.updateMatrixWorld(true); const g = m.geometry, P = g.attributes.position, C = g.attributes.color, n = P.count, pos = new Float32Array(n * 3), col = new Uint8Array(n * 3), e = m.matrixWorld.elements;
      for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); pos[3 * i] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[3 * i + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[3 * i + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; if (C) { col[3 * i] = Math.max(0, Math.min(255, Math.round(C.getX(i) * 255))); col[3 * i + 1] = Math.max(0, Math.min(255, Math.round(C.getY(i) * 255))); col[3 * i + 2] = Math.max(0, Math.min(255, Math.round(C.getZ(i) * 255))); } else col.fill(200, 3 * i, 3 * i + 3); }
      const idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, k) => k);
      const b64 = (u8) => { let s = ''; const B = new Uint8Array(u8.buffer, u8.byteOffset, u8.byteLength); for (let i = 0; i < B.length; i += 32768) s += String.fromCharCode.apply(null, B.subarray(i, i + 32768)); return btoa(s); };
      return { n, ni: idx.length, pos: b64(pos), col: b64(col), idx: b64(idx), visible: m.visible }; }, expr);
    const f = `${name}.bin`, hd = Buffer.alloc(8); hd.writeUInt32LE(r.n, 0); hd.writeUInt32LE(r.ni, 4); fs.writeFileSync(`${out}/${f}`, Buffer.concat([hd, Buffer.from(r.pos, 'base64'), Buffer.from(r.col, 'base64'), Buffer.from(r.idx, 'base64')])); meta.push({ f, n: r.n, ni: r.ni, ...extra });
  };
  const seen = {};
  for (const L of list) { if (L.name === 'lm') continue; seen[L.name] = (seen[L.name] || 0) + 1; const nm = seen[L.name] > 1 ? `${L.name}__${seen[L.name]}` : L.name; await dump(`window.__map2.__lm[${L.i}].mesh`, nm, { name: L.name, x: L.x, z: L.z, far: L.far, side: L.mat }); }
  let k = 0; for (const o of others) { if (o.inst) continue; await dump(`(()=>{let r=null,k=0;window.__sc.traverse((m)=>{if(m.isMesh&&m.name===${JSON.stringify(o.name)}&&!r)r=m;});return r;})()`, `d_${o.name}_${k++}`, { name: o.name }); }
  fs.writeFileSync(`${out}/liste.json`, JSON.stringify(meta)); console.log('yazıldı', meta.length, meta.reduce((s, m) => s + m.ni / 3, 0), 'üçgen'); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
