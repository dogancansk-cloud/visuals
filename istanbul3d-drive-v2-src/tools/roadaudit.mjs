// Yol denetimi: oyunun çıktı verisini (roads.json, ground.bin, buildings.bin, trees.bin, lm duvarları) tarar ve
// sürüşü bozan yol hatalarını sayar. Kullanım: node tools/roadaudit.mjs [veri klasörü] [--json çıktı.json] [--ovt segments.geojsonl]
//  - kopuk uç: başka bir yola 12 m'den yakın biten ama ona bağlanmayan yol ucu; yakın iki çıkmaz uç
//  - ada: ana ağa bağlı olmayan yol öbekleri
//  - kırık: kavşak dışında, sınıfına göre fazla dar dönüş (eğrilik yarıçapı) ya da zikzak
//  - eğim: 5 m'de yüzde eğim (>%12, >%20, >%30); tümsek/çukur: 10 m'de eğim değişimi; yan eğim
//  - köprü ucu: güverte ile bağlandığı yol/zemin arasındaki basamak
//  - yol üstü: yolun içine giren bina, ağaç, simge yapı duvarı
//  - eksik: OSM'de (Overture) olup oyunda olmayan araç yolları
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const DIR = args[0] && !args[0].startsWith('--') ? args[0] : path.join(HERE, '../../istanbul3d-drive-v2/data');
const OVT = opt('--ovt') || process.env.OVT || '/mnt/user-data/uploads/ist3d_osm/segments.geojsonl';
const J = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
const meta = J('meta.json'), roads = J('roads.json'), g = meta.grid;
const DRIVE = new Set([1, 2, 3, 4, 5, 6, 7, 9]);

// ---------- zemin ----------
const gb = fs.readFileSync(path.join(DIR, 'ground.bin')), N = g.nx * g.nz;
const Hc = new Int16Array(gb.buffer.slice(gb.byteOffset, gb.byteOffset + N * 2)), KIND = new Uint8Array(gb.buffer.slice(gb.byteOffset + N * 2, gb.byteOffset + N * 3));
const H = (x, z) => { let fx = (x - g.x0) / g.step, fz = (z - g.z0) / g.step; fx = Math.min(Math.max(fx, 0), g.nx - 1.001); fz = Math.min(Math.max(fz, 0), g.nz - 1.001);
  const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i, h = (q) => Hc[q] / 100;
  return u + v <= 1 ? h(k) + (h(k + 1) - h(k)) * u + (h(k + n) - h(k)) * v : h(k + n + 1) + (h(k + n) - h(k + n + 1)) * (1 - u) + (h(k + 1) - h(k + n + 1)) * (1 - v); };
const water = (x, z) => { const i = Math.round((x - g.x0) / g.step), j = Math.round((z - g.z0) / g.step); return i >= 0 && j >= 0 && i < g.nx && j < g.nz && KIND[j * g.nx + i] === 1; };
// kara öbekleri: 1 Avrupa, 2 Anadolu
const LAND = new Uint8Array(N); { const fill = (x, z, lab) => { const s = [Math.round((z - g.z0) / g.step) * g.nx + Math.round((x - g.x0) / g.step)];
  while (s.length) { const k = s.pop(); if (LAND[k] || KIND[k] === 1) continue; LAND[k] = lab; const i = k % g.nx, j = (k / g.nx) | 0; if (i > 0) s.push(k - 1); if (i < g.nx - 1) s.push(k + 1); if (j > 0) s.push(k - g.nx); if (j < g.nz - 1) s.push(k + g.nx); } };
  fill(-400, -240, 1); fill(3560, -60, 2); }
const side = (x, z) => { const i = Math.round((x - g.x0) / g.step), j = Math.round((z - g.z0) / g.step); for (let r = 0; r < 4; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < g.nx && jj < g.nz && LAND[jj * g.nx + ii]) return LAND[jj * g.nx + ii]; } return 0; };

// ---------- yollar (oyunla aynı biçimde: köprü dışında 5 m'ye bölünür) ----------
const W = roads.ways.map((w, i) => {
  const raw = w[5]; let arr = raw;
  if (w[4] !== 1 && !w[7]) { arr = []; for (let k = 0; k + 2 < raw.length; k += 2) { const L = Math.hypot(raw[k + 2] - raw[k], raw[k + 3] - raw[k + 1]), m = Math.max(1, Math.ceil(L / 5)); for (let q = 0; q < m; q++) arr.push(raw[k] + (raw[k + 2] - raw[k]) * q / m, raw[k + 1] + (raw[k + 3] - raw[k + 1]) * q / m); } arr.push(raw[raw.length - 2], raw[raw.length - 1]); }
  const n = arr.length / 2, pts = []; for (let k = 0; k < n; k++) pts.push([arr[2 * k], arr[2 * k + 1]]);
  const ys = w[4] === 1 && Array.isArray(w[6]) ? w[6] : null, hw = Array.isArray(w[7]) ? w[7] : null;
  let len = 0; for (let k = 1; k < n; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
  return { i, code: w[0], width: w[1], oneway: w[3] === 1, bridge: w[4] === 1, pts, ys, hw, len, name: roads.names[i] || '' };
});
const yAt = (w, k) => (w.ys ? w.ys[k] : H(w.pts[k][0], w.pts[k][1]));
const halfAt = (w, k) => (w.hw ? w.hw[Math.min(k, w.hw.length - 1)] : w.width / 2);
// düğümler: oyunla aynı anahtar (0,5 m)
const NK = new Map(); const nodeOf = (x, z) => { const k = `${Math.round(x * 2)},${Math.round(z * 2)}`; let n = NK.get(k); if (!n) NK.set(k, (n = { x, z, ends: [] })); return n; };
for (const w of W) { w.a = nodeOf(...w.pts[0]); w.b = nodeOf(...w.pts[w.pts.length - 1]); w.a.ends.push([w, 0]); w.b.ends.push([w, 1]); }
// parça ızgarası (20 m)
const CELL = 20, SG = new Map(); const ck = (x, z) => Math.floor(x / CELL) * 100003 + Math.floor(z / CELL);
for (const w of W) for (let k = 0; k + 1 < w.pts.length; k++) { const [ax, az] = w.pts[k], [bx, bz] = w.pts[k + 1]; const x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), z0 = Math.min(az, bz), z1 = Math.max(az, bz);
  for (let cx = Math.floor(x0 / CELL); cx <= Math.floor(x1 / CELL); cx++) for (let cz = Math.floor(z0 / CELL); cz <= Math.floor(z1 / CELL); cz++) { const c = cx * 100003 + cz; let l = SG.get(c); if (!l) SG.set(c, (l = [])); l.push(w, k); } }
/** (x, z)'ye en yakın yol parçaları: [{w, k, t, d, px, pz}] (filter ile) */
function near(x, z, R, filter) {
  const out = [], seen = new Set(); const r = Math.ceil(R / CELL), ci = Math.floor(x / CELL), cj = Math.floor(z / CELL);
  for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const l = SG.get((ci + a) * 100003 + cj + b); if (!l) continue;
    for (let q = 0; q < l.length; q += 2) { const w = l[q], k = l[q + 1], key = w.i * 100000 + k; if (seen.has(key)) continue; seen.add(key); if (filter && !filter(w)) continue;
      const [ax, az] = w.pts[k], [bx, bz] = w.pts[k + 1], ux = bx - ax, uz = bz - az, L2 = ux * ux + uz * uz || 1e-9, t = Math.max(0, Math.min(1, ((x - ax) * ux + (z - az) * uz) / L2)), px = ax + ux * t, pz = az + uz * t, d = Math.hypot(x - px, z - pz);
      if (d <= R) out.push({ w, k, t, d, px, pz, ux, uz }); } }
  return out;
}
const rep = {}, spots = {}; const spot = (cat, x, z, info) => { (spots[cat] ||= []).push([Math.round(x), Math.round(z), info]); };

// ---------- 1) kopuk uçlar ve adalar ----------
{ let gap = 0, gapPair = 0, dead = 0, osmDead = 0; const seenPair = new Set();
  // OSM'de de çıkmaz olan uçlar (prep yazar): kopuk sayılmaz
  const DEF = path.join(HERE, '../.cache/deadends.json'), OSMDEAD = new Set(fs.existsSync(DEF) && !args.includes('--tum') ? JSON.parse(fs.readFileSync(DEF, 'utf8')).map(([x, z]) => `${Math.round(x)},${Math.round(z)}`) : []);
  const isOsmDead = (n) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (OSMDEAD.has(`${Math.round(n.x) + a},${Math.round(n.z) + b}`)) return true; return false; };
  for (const n of NK.values()) {
    const drv = n.ends.filter(([w]) => DRIVE.has(w.code) || w.code === 8); if (drv.length !== 1 || n.ends.length !== 1) continue;
    const [w] = drv[0]; if (!DRIVE.has(w.code)) continue; dead++; if (isOsmDead(n)) { osmDead++; continue; }
    const own = (o) => o.w === w;
    const yN = yAt(w, drv[0][1] === 0 ? 0 : w.pts.length - 1);
    const c = near(n.x, n.z, 12, (o) => o !== w && (DRIVE.has(o.code) || o.code === 8)).filter((o) => Math.abs(yAt(o.w, o.k) - yN) < 3).sort((a, b) => a.d - b.d)[0];
    if (c && c.d > 0.6 && !own(c)) { gap++; spot('kopukUc', n.x, n.z, `${w.name || '?'} → ${c.w.name || '?'} ${c.d.toFixed(1)} m`); continue; }
    // başka bir çıkmaz uca 25 m'den yakın
    for (const m of NK.values()) { if (m === n || m.ends.length !== 1) continue; const d = Math.hypot(m.x - n.x, m.z - n.z); if (d > 25 || d < 0.6) continue; const [w2] = m.ends[0]; if (w2 === w || !DRIVE.has(w2.code)) continue; const key = [n, m].map((q) => `${q.x},${q.z}`).sort().join('|'); if (seenPair.has(key)) continue; seenPair.add(key); gapPair++; spot('ucUca', (n.x + m.x) / 2, (n.z + m.z) / 2, `${w.name || '?'} / ${w2.name || '?'} ${d.toFixed(1)} m`); }
  }
  // adalar (yalnız araç yolları, kod 8 dahil bağlanır)
  const par = new Map(); const find = (a) => { while (par.get(a) !== a) { par.set(a, par.get(par.get(a))); a = par.get(a); } return a; }; const uni = (a, b) => { a = find(a); b = find(b); if (a !== b) par.set(a, b); };
  for (const w of W) if (DRIVE.has(w.code) || w.code === 8) { for (const n of [w.a, w.b]) if (!par.has(n)) par.set(n, n); uni(w.a, w.b); }
  const comp = new Map(); for (const w of W) if (DRIVE.has(w.code)) { const r = find(w.a); comp.set(r, (comp.get(r) || 0) + w.len); }
  const sizes = [...comp.values()].sort((a, b) => b - a);
  const islands = [...comp.entries()].filter(([, L]) => L < sizes[0] * 0.5);
  for (const [r, L] of islands.sort((a, b) => b[1] - a[1]).slice(0, 40)) spot('ada', r.x, r.z, `${L.toFixed(0)} m`);
  rep.ag = { yol: W.length, aracYolu: W.filter((w) => DRIVE.has(w.code)).length, km: +(W.filter((w) => DRIVE.has(w.code)).reduce((a, w) => a + w.len, 0) / 1000).toFixed(1), dugum: NK.size, cikmaz: dead, osmdeCikmaz: osmDead, kopukUc: gap, ucUca: gapPair, ada: islands.length, adaKm: +(islands.reduce((a, [, L]) => a + L, 0) / 1000).toFixed(2), anaAgKm: +(sizes[0] / 1000).toFixed(1) };
}

// ---------- 2) kırıklar (dar dönüş / zikzak) ----------
{ const RMIN = { 1: 45, 2: 18, 3: 14, 4: 10, 5: 14, 6: 6, 7: 5, 9: 10 }; let kink = 0, zig = 0, kinkKm = 0;
  const jn = (x, z) => { for (const n of [...near(x, z, 9)].map((o) => [o.w.a, o.w.b]).flat()) if (n.ends.length >= 2 && Math.hypot(n.x - x, n.z - z) < 9) return true; return false; };
  for (const w of W) { if (!DRIVE.has(w.code) || w.pts.length < 3) continue; const P = w.pts;
    // 5 m'lik ileri/geri yönler arasındaki açı → yarıçap
    const cum = [0]; for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
    const at = (s) => { let k = 0; while (k < P.length - 2 && cum[k + 1] < s) k++; const f = (s - cum[k]) / ((cum[k + 1] - cum[k]) || 1); return [P[k][0] + (P[k + 1][0] - P[k][0]) * f, P[k][1] + (P[k + 1][1] - P[k][1]) * f]; };
    let last = -99, prevA = 0;
    for (let s = 6; s < cum[cum.length - 1] - 6; s += 2) {
      const a = at(s - 5), b = at(s), c = at(s + 5), a1 = Math.atan2(b[0] - a[0], b[1] - a[1]), a2 = Math.atan2(c[0] - b[0], c[1] - b[1]); let da = a2 - a1; da = Math.atan2(Math.sin(da), Math.cos(da));
      const R = 5 / (2 * Math.sin(Math.max(1e-4, Math.abs(da)) / 2));
      if (R < RMIN[w.code] && s - last > 10 && !jn(b[0], b[1])) { kink++; last = s; spot('kirik', b[0], b[1], `${w.name || '?'} kod ${w.code} r=${R.toFixed(1)} m (${(da * 57.3).toFixed(0)}°)`); }
      if (Math.abs(da) > 0.35 && Math.abs(prevA) > 0.35 && Math.sign(da) !== Math.sign(prevA) && !jn(b[0], b[1])) zig++;
      prevA = da;
    }
  }
  rep.kirik = { darDonus: kink, zikzak: zig };
}

// ---------- 3) eğim, tümsek/çukur, yan eğim ----------
{ const B = [0.12, 0.2, 0.3], over = [0, 0, 0]; let bump = 0, cross = 0, tot = 0; const steepSpots = [];
  for (const w of W) { if (!DRIVE.has(w.code)) continue; const P = w.pts;
    const ys = P.map((p, k) => yAt(w, k)), cum = [0]; for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
    const L = cum[cum.length - 1]; if (L < 6) continue;
    // 2,5 m adımda yükseklik (köprüde güverte, değilse zemin üçgenleri: araba bunu hisseder)
    const S = [], Y = []; let k = 0;
    for (let s = 0; s <= L; s += 2.5) { while (k < P.length - 2 && cum[k + 1] < s) k++; const f = (s - cum[k]) / ((cum[k + 1] - cum[k]) || 1), x = P[k][0] + (P[k + 1][0] - P[k][0]) * f, z = P[k][1] + (P[k + 1][1] - P[k][1]) * f;
      S.push([x, z]); Y.push(w.ys ? ys[k] + (ys[k + 1] - ys[k]) * f : H(x, z)); }
    for (let q = 2; q < Y.length; q++) { const gr = Math.abs(Y[q] - Y[q - 2]) / 5; tot += 2.5; for (let b = 0; b < 3; b++) if (gr > B[b]) over[b] += 2.5; if (gr > 0.3) steepSpots.push([gr, S[q], w]); }
    for (let q = 4; q + 4 < Y.length; q += 2) { const g1 = (Y[q] - Y[q - 4]) / 10, g2 = (Y[q + 4] - Y[q]) / 10; if (Math.abs(g2 - g1) > 0.12) { bump++; spot('tumsek', S[q][0], S[q][1], `${w.name || '?'} ${(g1 * 100).toFixed(0)}% → ${(g2 * 100).toFixed(0)}%`); q += 6; } }
    if (!w.bridge) for (let q = 0; q < S.length; q += 4) { const kk = Math.min(P.length - 2, Math.floor(q * 2.5 / 5)); const dx = P[kk + 1][0] - P[kk][0], dz = P[kk + 1][1] - P[kk][1], l = Math.hypot(dx, dz) || 1, hw = halfAt(w, kk) * 0.9, nx = -dz / l * hw, nz = dx / l * hw;
      const d = Math.abs(H(S[q][0] + nx, S[q][1] + nz) - H(S[q][0] - nx, S[q][1] - nz)) / (2 * hw); if (d > 0.1) { cross++; if (cross % 7 === 1) spot('yanEgim', S[q][0], S[q][1], `${w.name || '?'} %${(d * 100).toFixed(0)}`); } }
  }
  steepSpots.sort((a, b) => b[0] - a[0]); const seen = []; for (const [gr, [x, z], w] of steepSpots) { if (seen.some(([a, b]) => Math.hypot(a - x, b - z) < 60)) continue; seen.push([x, z]); spot('dik', x, z, `${w.name || '?'} %${(gr * 100).toFixed(0)}`); if (seen.length > 60) break; }
  rep.egim = { toplamKm: +(tot / 1000).toFixed(1), ust12m: Math.round(over[0]), ust20m: Math.round(over[1]), ust30m: Math.round(over[2]), tumsekCukur: bump, yanEgim10: cross };
}

// ---------- 4) köprü uçları ----------
{ let step = 0, maxStep = 0, steepDeck = 0;
  for (const w of W) { if (!w.bridge || !w.ys || !DRIVE.has(w.code)) continue;
    for (const [e, n] of [[0, w.a], [w.pts.length - 1, w.b]]) {
      const y = w.ys[e]; const others = n.ends.filter(([o]) => o !== w);
      let ref = null; if (others.length) { const vals = others.map(([o, oe]) => yAt(o, oe === 0 ? 0 : o.pts.length - 1)); ref = vals.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a)); }
      else if (!water(n.x, n.z)) ref = H(n.x, n.z);
      if (ref === null) continue; const d = Math.abs(ref - y); maxStep = Math.max(maxStep, d); if (d > 0.25) { step++; spot('kopruUcu', n.x, n.z, `${w.name || '?'} basamak ${d.toFixed(2)} m`); }
    }
    for (let k = 2; k < w.ys.length; k++) { const L = Math.hypot(w.pts[k][0] - w.pts[k - 2][0], w.pts[k][1] - w.pts[k - 2][1]) || 1; if (Math.abs(w.ys[k] - w.ys[k - 2]) / L > 0.1) { steepDeck++; break; } }
  }
  // köprünün altından geçen yol: güverte ile alttaki yol arasında yer var mı
  let lowClear = 0; for (const w of W) { if (!w.bridge || !w.ys || !DRIVE.has(w.code)) continue; for (let k = 0; k < w.pts.length; k += 2) { const [x, z] = w.pts[k]; for (const o of near(x, z, 3, (o) => !o.bridge && DRIVE.has(o.code))) { const gy = H(o.px, o.pz), c = w.ys[k] - gy; if (c > -1 && c < 4.2 && Math.hypot(o.px - w.pts[0][0], o.pz - w.pts[0][1]) > 15 && Math.hypot(o.px - w.pts[w.pts.length - 1][0], o.pz - w.pts[w.pts.length - 1][1]) > 15) { lowClear++; spot('alcakKopru', x, z, `${w.name || '?'} üstte, ${o.w.name || '?'} altta, ara ${c.toFixed(1)} m`); k += 6; break; } } } }
  rep.kopru = { kopru: W.filter((w) => w.bridge && DRIVE.has(w.code)).length, ucBasamak: step, enBuyukBasamak: +maxStep.toFixed(2), dikGuverte: steepDeck, alcakGecit: lowClear };
}

// ---------- 5) yol üstündeki bina, ağaç, duvar ----------
{ const ix = meta.chunks || [], CH = meta.chunk, bb = fs.readFileSync(path.join(DIR, 'buildings.bin')); let bHit = 0, bArea = 0, nB = 0;
  const pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const xi = r[i], zi = r[i + 1], xj = r[j], zj = r[j + 1]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
  for (const [ci, cj, off, len, cnt] of ix) { const dv = new DataView(bb.buffer, bb.byteOffset + off, len); let p = 0; const ox = (ci + 0.5) * CH, oz = (cj + 0.5) * CH;
    const polys = () => { const P = []; const np = dv.getUint8(p++); for (let a = 0; a < np; a++) { const nr = dv.getUint8(p++); const poly = []; for (let b = 0; b < nr; b++) { const n = dv.getUint16(p, true); p += 2; const r = []; for (let c = 0; c < n; c++) { r.push(dv.getInt16(p, true) / 10 + ox, dv.getInt16(p + 2, true) / 10 + oz); p += 4; } poly.push(r); } P.push(poly); } return P; };
    for (let b = 0; b < cnt; b++) { p += 3; const fl = dv.getUint8(p++); p += 8; if (fl & 1) p += 24; const P = polys(); if (fl & 2) polys(); nB++;
      // halkanın içine giren yol ekseni noktası (yarı genişliğin %60'ından fazla içeride)
      const r = P[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let q = 0; q < r.length; q += 2) { x0 = Math.min(x0, r[q]); x1 = Math.max(x1, r[q]); z0 = Math.min(z0, r[q + 1]); z1 = Math.max(z1, r[q + 1]); }
      let hit = 0; for (let x = x0; x <= x1; x += 1.5) for (let z = z0; z <= z1; z += 1.5) { if (!pip(r, x, z)) continue; const o = near(x, z, 8, (w) => DRIVE.has(w.code) && !w.bridge).find((o) => o.d < halfAt(o.w, o.k) - 0.5); if (o) hit++; }
      if (hit) { bHit++; bArea += hit * 2.25; if (hit >= 3) spot('binaYolda', (x0 + x1) / 2, (z0 + z1) / 2, `${(hit * 2.25).toFixed(0)} m²`); } } }
  const tb = fs.readFileSync(path.join(DIR, 'trees.bin')); let tHit = 0; for (let q = 0; q + 10 <= tb.length; q += 10) { const x = tb.readFloatLE(q), z = tb.readFloatLE(q + 4); const o = near(x, z, 8, (w) => DRIVE.has(w.code) && !w.bridge).find((o) => o.d < halfAt(o.w, o.k) + 0.3); if (o) { tHit++; if (tHit % 3 === 1) spot('agacYolda', x, z, o.w.name || '?'); } }
  let wHit = 0; try { const li = JSON.parse(fs.readFileSync(path.join(DIR, 'lm/index.json'), 'utf8')); for (const k of li.walls) { const f = fs.readFileSync(path.join(DIR, `lm/lmc_${k}.bin`)); const a = new Float32Array(f.buffer.slice(f.byteOffset, f.byteOffset + f.length)); for (let q = 0; q + 3 < a.length; q += 4) { const x = (a[q] + a[q + 2]) / 2, z = (a[q + 1] + a[q + 3]) / 2; const o = near(x, z, 8, (w) => DRIVE.has(w.code) && !w.bridge).find((o) => o.d < halfAt(o.w, o.k) - 0.6); if (o) { wHit++; if (wHit % 4 === 1) spot('duvarYolda', x, z, o.w.name || '?'); } } } } catch (e) { void e; }
  rep.yolUstu = { bina: bHit, binaAlanM2: Math.round(bArea), binaToplam: nB, agac: tHit, ağaçToplam: tb.length / 10, duvarKenari: wHit };
}

// ---------- 6) eksik yollar: OSM (Overture) araç yolları, oyunda karşılığı olmayan ----------
if (fs.existsSync(OVT)) {
  const { loadSegments } = await import('./overture.mjs');
  const bbox = [g.x0 + 60, g.z0 + 60, g.x0 + g.nx * g.step - 60, g.z0 + g.nz * g.step - 60];
  const S = loadSegments(OVT, bbox); const miss = {}, tot = {}; let missKm = 0; const named = new Map();
  for (const s of S) { if (s.closed || s.cls === 'unknown') continue; const cls = s.link ? s.cls + '_link' : s.cls; const P = s.pts;
    for (let k = 0; k + 1 < P.length; k++) { const L = Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]), n = Math.max(1, Math.round(L / 5)), ux = (P[k + 1][0] - P[k][0]) / (L || 1), uz = (P[k + 1][1] - P[k][1]) / (L || 1);
      for (let q = 0; q < n; q++) { const x = P[k][0] + (P[k + 1][0] - P[k][0]) * (q + 0.5) / n, z = P[k][1] + (P[k + 1][1] - P[k][1]) * (q + 0.5) / n;
        if (x < bbox[0] || z < bbox[1] || x > bbox[2] || z > bbox[3] || water(x, z) && !s.bridge.length) continue;
        const sd = side(x, z); const key = `${sd === 2 ? 'A' : 'E'} ${cls}`; tot[key] = (tot[key] || 0) + L / n;
        const ok = near(x, z, 9).some((o) => { const l = Math.hypot(o.ux, o.uz) || 1; return Math.abs(o.ux / l * ux + o.uz / l * uz) > 0.7 || o.d < 3; });
        if (!ok) { miss[key] = (miss[key] || 0) + L / n; missKm += L / n / 1000; if (s.name) named.set(s.name, (named.get(s.name) || 0) + L / n); (spots.eksikNokta ||= []).push([Math.round(x), Math.round(z), cls, s.tunnel.length ? 1 : 0]); } } } }
  const r1 = (o) => Object.fromEntries(Object.entries(o).sort().map(([k, v]) => [k, Math.round(v)]));
  rep.eksik = { km: +missKm.toFixed(1), sinifM: r1(miss), osmToplamM: r1(tot), enUzunAdli: [...named.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([n, L]) => `${n} ${Math.round(L)} m`) };
}

// ---------- 7) kavşaksız kesişme (iki yol düğümsüz çaprazlanıyor) ve yüzeye çizilmiş tünel ----------
{ let cross = 0, crossBad = 0; const segsAt = new Map();
  const inter = (a, b, c, d) => { const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, u = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den; return t > 0.02 && t < 0.98 && u > 0.02 && u < 0.98 ? [a[0] + r1 * t, a[1] + r2 * t, t, u] : null; };
  const seen = new Set();
  for (const w of W) { if (!DRIVE.has(w.code) && w.code !== 8) continue; for (let k = 0; k + 1 < w.pts.length; k++) { const a = w.pts[k], b = w.pts[k + 1];
    for (const o of near((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + 6)) { if (o.w.i <= w.i || (!DRIVE.has(o.w.code) && o.w.code !== 8)) continue; const key = `${w.i},${k},${o.w.i},${o.k}`; if (seen.has(key)) continue; seen.add(key);
      const X = inter(a, b, o.w.pts[o.k], o.w.pts[o.k + 1]); if (!X) continue; cross++;
      const y1 = w.ys ? w.ys[k] + (w.ys[k + 1] - w.ys[k]) * X[2] : H(X[0], X[1]), y2 = o.w.ys ? o.w.ys[o.k] + (o.w.ys[o.k + 1] - o.w.ys[o.k]) * X[3] : H(X[0], X[1]);
      if (Math.abs(y1 - y2) < 4.5) { crossBad++; spot('kesisme', X[0], X[1], `[${w.code}×${o.w.code}] ${w.name || '?'}${w.bridge ? '(köprü)' : ''} × ${o.w.name || '?'}${o.w.bridge ? '(köprü)' : ''} fark ${Math.abs(y1 - y2).toFixed(1)} m`); } } } }
  rep.kesisme = { dugumsuz: cross, ayniKotta: crossBad };
}
if (fs.existsSync(OVT)) { const { loadSegments } = await import('./overture.mjs'); const S = loadSegments(OVT, [g.x0, g.z0, g.x0 + g.nx * g.step, g.z0 + g.nz * g.step]);
  // Overture parçalarından tünel kesimleri (x,z) ızgarası
  const TG = new Map(), NG = new Map(); const put = (M, x0, z0, x1, z1) => { const k = Math.floor((x0 + x1) / 2 / 20) * 100003 + Math.floor((z0 + z1) / 2 / 20); let l = M.get(k); if (!l) M.set(k, (l = [])); l.push(x0, z0, x1, z1); };
  for (const s of S) { if (s.cls === 'unknown') continue; const P = s.pts; for (let k = 0; k + 1 < P.length; k++) { const tm = (s.t[k] + s.t[k + 1]) / 2, tun = s.tunnel.some((b) => tm >= b[0] && tm <= b[1]); put(tun ? TG : NG, P[k][0], P[k][1], P[k + 1][0], P[k + 1][1]); } }
  const dSeg = (M, x, z, ux, uz) => { let best = 1e9; const ci = Math.floor(x / 20), cj = Math.floor(z / 20); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const l = M.get((ci + a) * 100003 + cj + b); if (!l) continue; for (let q = 0; q < l.length; q += 4) { const dx = l[q + 2] - l[q], dz = l[q + 3] - l[q + 1], L = Math.hypot(dx, dz) || 1e-9; if (Math.abs(dx / L * ux + dz / L * uz) < 0.8) continue; const t = Math.max(0, Math.min(1, ((x - l[q]) * dx + (z - l[q + 1]) * dz) / (L * L))); best = Math.min(best, Math.hypot(x - l[q] - dx * t, z - l[q + 1] - dz * t)); } } return best; };
  let tunM = 0; for (const w of W) { if (!DRIVE.has(w.code) && w.code !== 8) continue; for (let k = 0; k + 1 < w.pts.length; k++) { const [ax, az] = w.pts[k], [bx, bz] = w.pts[k + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.5) continue; const x = (ax + bx) / 2, z = (az + bz) / 2, ux = (bx - ax) / L, uz = (bz - az) / L;
    if (dSeg(TG, x, z, ux, uz) < 3 && dSeg(NG, x, z, ux, uz) > 5) { tunM += L; if (Math.random() < 0.1) spot('tunelYuzeyde', x, z, w.name || '?'); } } }
  rep.tunel = { yuzeydeM: Math.round(tunM) };
}
console.log(JSON.stringify(rep, null, 1));
const out = opt('--json'); if (out) fs.writeFileSync(out, JSON.stringify({ rep, spots }, null, 0));
for (const [k, v] of Object.entries(spots)) console.log(k, v.length, JSON.stringify(v.slice(0, 6)));
