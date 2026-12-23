// yapilar.js'teki her parametrik yapıyı kurar (hata var mı), ayak izini ve ömrünü çıkarır → gen/engel_t1.json  [[cx, cz, yarı u, yarı v, açı°, ilk yıl, son yıl, kimlik]…]
// Hazır modellerin yalnız ömrü yazılır (ayak izi zmodel.py'de). Kullanım: node zkur.mjs
import fs from 'fs';
const KOK = new URL('../../istanbul-zaman/', import.meta.url).pathname, GEN = process.env.ZGEN || '/home/claude/work/gen';
const { KUR } = await import(KOK + 'src/yapi2.js'); const { yapilar } = await import(KOK + 'src/yapilar.js'); const { makeKit } = await import(KOK + 'src/kit.js');
const D = JSON.parse(fs.readFileSync(KOK + 'data/meta.json')), DEFS = yapilar(D), rad = (a) => (a * Math.PI) / 180, out = [], omur = {}; let hata = 0, ucgen = 0;
const ctx = { Y: () => 10 }, bahce = [], cizgi = [];                                                          // bahçe ağaçları ve uzun yapılar (ağaçlar için)
for (const d of DEFS) {
  if (d.p && d.p.hat) cizgi.push({ id: d.id, kur: d.kur, w: d.p.w || 3, hat: d.p.hat, y0: d.yas[0][0], y1: d.yas.at(-1)[1] === 'y' ? d.yas.at(-1)[0] : 32000 });
  const y0 = d.yas[0][0], son = d.yas[d.yas.length - 1], y1 = son[1] === 'y' ? son[0] : 32000; omur[d.id] = [y0, y1];
  if (d.kur === 'hazir') { if (!D.model[d.p.m]) { console.log('!! model yok', d.id, d.p.m); hata++; } continue; }
  if (!KUR[d.kur]) { console.log('!! kalıp yok', d.id, d.kur); hata++; continue; }
  const F = d.dunya ? { ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 } : { ox: d.x, oz: d.z, ux: Math.cos(rad(d.a || 0)), uz: Math.sin(rad(d.a || 0)), y0: 10 }, kits = [], a0 = d.dunya ? 0 : rad(d.a || 0), etiket = new Set(), etiketL = [];
  const P = (tag, u = 0, v = 0, aci = 0) => { const a = a0 + rad(aci), k = makeKit({ ox: F.ox + F.ux * u - F.uz * v, oz: F.oz + F.uz * u + F.ux * v, ux: Math.cos(a), uz: Math.sin(a), y0: F.y0 }); kits.push(k); etiket.add(tag); etiketL.push(tag); return k; };
  try { KUR[d.kur](P, d.p || {}, { ...ctx, d: { ...d, ux: F.ux, uz: F.uz, y0: 10 }, F }); } catch (e) { console.log('!! kurulamadı', d.id, String(e).slice(0, 200)); hata++; continue; }
  let n = 0, u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, nan = 0; const ca = Math.cos(a0), sa = Math.sin(a0);
  for (const k of kits) { const p = k.pos; n += p.length / 9; for (let i = 0; i < p.length; i += 3) { if (!isFinite(p[i]) || !isFinite(p[i + 1]) || !isFinite(p[i + 2])) { nan++; continue; } const dx = p[i] - (d.x || 0), dz = p[i + 2] - (d.z || 0), u = dx * ca + dz * sa, v = -dx * sa + dz * ca; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; } }
  for (const [i, k] of kits.entries()) for (const [u, v, tur, b, g] of k.bahce || []) { const x = k.F.ox + k.F.ux * u - k.F.uz * v, z = k.F.oz + k.F.uz * u + k.F.ux * v, tag = etiketL[i], ilk = d.yas.find((r) => (r[1] === 't' || r[1] === 'h') && !(r[2] && r[2].p && r[2].p[tag] === 0)); if (!ilk) continue;
    bahce.push([+x.toFixed(1), +z.toFixed(1), tur, +b.toFixed(1), ilk[0], d.id]); const dx = x - (d.x || 0), dz = z - (d.z || 0), a = dx * ca + dz * sa, c = -dx * sa + dz * ca; u0 = Math.min(u0, a); u1 = Math.max(u1, a); v0 = Math.min(v0, c); v1 = Math.max(v1, c); }
  ucgen += n; if (nan) { console.log('!! NaN köşe', d.id, nan); hata++; } if (!n) { console.log('!! boş', d.id); hata++; continue; }
  for (const r of d.yas) if (r[2] && r[2].p) for (const t of Object.keys(r[2].p)) if (!etiket.has(t)) { console.log('!! etiket yok', d.id, t, [...etiket].join(',')); hata++; }
  if (d.dunya || ['koy', 'sutun', 'zincir', 'kopru', 'cadde', 'rihtim', 'mendirek', 'sur'].includes(d.kur)) continue;                          // çizgisel / çok küçük yapılar evleri engellemez
  const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; out.push([Math.round(d.x + cu * ca - cv * sa), Math.round(d.z + cu * sa + cv * ca), Math.round((u1 - u0) / 2 + 2), Math.round((v1 - v0) / 2 + 2), d.a || 0, y0, y1, d.id]);
}
for (const d of DEFS) if (d.kur === 'hazir') for (const r of d.yas) if (r[2] && r[2].p) for (const t of Object.keys(r[2].p)) if (!D.model[d.p.m].parca.some((q) => q[0] === t)) { console.log('!! model etiketi yok', d.id, t); hata++; }
const { AKARSU } = await import(KOK + 'src/yapilar.js'); fs.writeFileSync(GEN + '/bahce.json', JSON.stringify({ bahce, cizgi, akarsu: AKARSU })); console.log('bahçe ağacı', bahce.length, 'uzun yapı', cizgi.length);
fs.writeFileSync(GEN + '/engel_t1.json', JSON.stringify({ kutu: out, omur })); console.log('yapı', DEFS.length, 'parametrik üçgen', ucgen, 'engel kutusu', out.length, 'hata', hata);
const ids = DEFS.map((d) => d.id), cift = ids.filter((x, i) => ids.indexOf(x) !== i); if (cift.length) console.log('!! yinelenen kimlik', cift);
