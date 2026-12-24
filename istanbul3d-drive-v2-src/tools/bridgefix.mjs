// Köprü düzeltmeleri. tools/prep.mjs yeniden çalışırsa sırayla: tramnet.mjs, bridgefix.mjs, roadsteps.mjs, lastfix.mjs (yeniden çalıştırmak zararsızdır)
import fs from 'node:fs';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname; // VERI: denemek için başka klasör
const meta = JSON.parse(fs.readFileSync(D + 'meta.json')), R = JSON.parse(fs.readFileSync(D + 'roads.json'));

// 1) Güverte profilindeki uçurumlar (data/roads.json): köprünün zemine indiği yerde birkaç metrede 2-3 m düşen parçalar vardı (1. Çevre Yolu'nda araba uçuyordu).
//    Zemin yoluna bağlanan uçlar zemine sabitlenir; hiçbir yerde %18'den dik olmayacak biçimde, en az oynatılarak yeniden düzgünleştirilir.
//    roadsteps.mjs bir kez çalıştıysa (dolgu yol varsa) bu iş bitmiştir: ikinci geçiş kolları birbirine yeniden bağlayıp yükseklikleri kaydırır, o yüzden atlanır.
if (R.ways.some((w) => w[8])) { console.log('köprü profilleri zaten düzgün'); process.exit(0); }
const SMAX = 0.18, g = meta.grid, gb = fs.readFileSync(D + 'ground.bin'), raw = new Int16Array(gb.buffer.slice(gb.byteOffset, gb.byteOffset + g.nx * g.nz * 2));
const H = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i, h = (q) => raw[q] / 100; return u + v <= 1 ? h(k) + (h(k + 1) - h(k)) * u + (h(k + n) - h(k)) * v : h(k + n + 1) + (h(k + n) - h(k + n + 1)) * (1 - u) + (h(k + 1) - h(k + n + 1)) * (1 - v); }; // src/world/ground.ts ile aynı
const key = (x, z) => `${Math.round(x * 2)},${Math.round(z * 2)}`, land = new Set(), yard = new Set(); // zemin yollarının uçları; yard: servis yolları (yalnız servis köprüleri için)
for (const w of R.ways) if (w[4] !== 1) { const p = w[5], n = p.length, o = w[0] === 8 ? yard : land; o.add(key(p[0], p[1])); o.add(key(p[n - 2], p[n - 1])); }
const Y = [], fix = [], adj = [], ref = [], id = new Map();
const order = R.ways.map((w, i) => [w, i]).filter(([w]) => w[4] === 1 && w[6]).sort((a, b) => (a[0][0] === 8) - (b[0][0] === 8)); // servis köprüleri sonda: bağlandıkları yolun yüksekliğine uyarlar
for (const [w, i] of order) { const p = w[5], y = w[6], n = y.length; let prev = -1;
  for (let k = 0; k < n; k++) { const end = k === 0 || k === n - 1, q = end ? 'n' + key(p[2 * k], p[2 * k + 1]) : `${i}:${k}`; let a = id.get(q); if (a === undefined) { a = Y.length; id.set(q, a); Y.push(y[k]); fix.push(NaN); adj.push([]); } else if (w[0] !== 8) Y[a] = (Y[a] + y[k]) / 2; ref.push([i, k, a]);
    if (end && (land.has(key(p[2 * k], p[2 * k + 1])) || (w[0] === 8 && yard.has(key(p[2 * k], p[2 * k + 1]))))) fix[a] = H(p[2 * k], p[2 * k + 1]);
    if (prev >= 0) { const L = Math.hypot(p[2 * k] - p[2 * k - 2], p[2 * k + 1] - p[2 * k - 1]) * SMAX; adj[prev].push([a, L]); adj[a].push([prev, L]); } prev = a; } }
// yan yana değen iki kol (merkezleri arasındaki uzaklık, yarı genişliklerinin toplamından az) aynı yükseklikte olmalı: ayrılırken biri öbüründen 1-2 m yukarıda kalınca korkuluğu şeridin ortasına düşüyordu
const br = []; R.ways.forEach((w, i) => { if (w[4] === 1 && w[6] && w[0] !== 8) { const p = w[5]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < p.length; k += 2) { x0 = Math.min(x0, p[k]); x1 = Math.max(x1, p[k]); z0 = Math.min(z0, p[k + 1]); z1 = Math.max(z1, p[k + 1]); } br.push({ i, w, x0, x1, z0, z1, id: [] }); } });
{ const by = new Map(br.map((b) => [b.i, b])); for (const [i, k, a] of ref) { const b = by.get(i); if (b) b.id[k] = a; } }
const ties = [], stick = new Set(); for (const A of br) for (const B of br) {
  const D = (A.w[1] + B.w[1]) / 2 - 0.2; if (A === B || A.x0 > B.x1 + D || B.x0 > A.x1 + D || A.z0 > B.z1 + D || B.z0 > A.z1 + D) continue; const p = A.w[5], q = B.w[5];
  for (let k = 0; k < A.id.length; k++) for (let m = 0; m < B.id.length; m++) { const d = Math.hypot(p[2 * k] - q[2 * m], p[2 * k + 1] - q[2 * m + 1]), a = A.id[k], b = B.id[m]; if (d > D + 1.5 || a === b || Math.abs(Y[a] - Y[b]) > 2.7) continue;
    const n = Math.min(m + 1, B.id.length - 1), o = Math.max(m - 1, 0), tx = q[2 * n] - q[2 * o], tz = q[2 * n + 1] - q[2 * o + 1], l = Math.hypot(tx, tz) || 1, al = Math.abs(((p[2 * k] - q[2 * m]) * tx + (p[2 * k + 1] - q[2 * m + 1]) * tz) / l); if (al > 2.6 || Math.sqrt(Math.max(0, d * d - al * al)) > D) continue; // yalnız yandaki en yakın nokta
    const L = 0.02 + al * SMAX * 0.5; adj[a].push([b, L]); adj[b].push([a, L]); ties.push([a, b]); } }
// yandaki zemin yoluna değen rampa, ondan ayrılana kadar zeminle bir gider (yoksa zemin yolundaki araba rampanın kenarına tırmanıp düşüyordu)
{ const C = 20, cell = new Map(); for (const A of br) A.id.forEach((a, k) => { if (!isNaN(fix[a])) return; const x = A.w[5][2 * k], z = A.w[5][2 * k + 1], c = Math.floor(x / C) + ',' + Math.floor(z / C); let l = cell.get(c); if (!l) cell.set(c, (l = [])); l.push([x, z, a, A.w[1] / 2]); });
  const best = new Map(); for (const w of R.ways) { if (w[4] === 1 || w[0] === 8 || w[0] === 7) continue; const p = w[5]; for (let k = 0; k + 3 < p.length; k += 2) { const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], l2 = dx * dx + dz * dz || 1e-6, m = Math.ceil(Math.sqrt(l2) / C); const seen = new Set(); for (let q = 0; q <= m; q++) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) seen.add((Math.floor((p[k] + (dx * q) / (m || 1)) / C) + i) + ',' + (Math.floor((p[k + 1] + (dz * q) / (m || 1)) / C) + j));
    for (const c of seen) for (const [x, z, a, r] of cell.get(c) || []) { const t = ((x - p[k]) * dx + (z - p[k + 1]) * dz) / l2; if (t < 0 || t > 1) continue; const X = p[k] + dx * t, Z = p[k + 1] + dz * t, d = Math.hypot(x - X, z - Z); if (d > r + w[1] / 2 - 0.3) continue; const y = H(X, Z); if (Math.abs(Y[a] - y) > 2.7) continue; const b = best.get(a); if (!b || d < b[0]) best.set(a, [d, y]); } } }
  for (const [a, [, y]] of best) { const g = Y.length; Y.push(y); fix.push(y); adj.push([[a, 0.1]]); adj[a].push([g, 0.1]); stick.add(a); } }
const spread = (src, sg) => { const v = src.slice(), q = []; v.forEach((t, i) => { if (isFinite(t)) q.push(i); }); for (let h = 0; h < q.length; h++) { const a = q[h]; for (const [c, L] of adj[a]) { const t = v[a] + sg * L; if (sg > 0 ? t < v[c] - 1e-6 : t > v[c] + 1e-6) { v[c] = t; q.push(c); } } } return v; };
const hiF = spread(fix.map((f) => (isNaN(f) ? Infinity : f)), 1), loF = spread(fix.map((f) => (isNaN(f) ? -Infinity : f)), -1), y1 = Y.map((y, i) => (isNaN(fix[i]) ? Math.max(loF[i], Math.min(hiF[i], y)) : fix[i])), hi = spread(y1, 1), lo = spread(y1, -1);
const F = Y.map((_, a) => (isNaN(fix[a]) ? (hi[a] + lo[a]) / 2 : fix[a])); for (const [i, k, a] of ref) R.ways[i][6][k] = F[a];

// 2) Kavis: rampanın başı ve tepesi köşeliydi (%18 eğim birden düzleşince araba zıplıyordu); altından hiçbir şey geçmeyen köprülerin yarısında da boş yere tümsek vardı.
//    Güverte, altındaki yola/raya yeterli yüksekliği koruyarak eğriliği en az olan çizgiye oturtulur; eğim olabildiğince %9'un altında tutulur.
//    Su üstündeki ve 10 m'den yüksek güverteler (köprü modelleri onlara göre) ile zemine bağlanan uçlar yerinden oynamaz.
{ const N = F.length, CELL = 20, seg = new Map(), kind = gb.subarray(g.nx * g.nz * 2, g.nx * g.nz * 3), rails = JSON.parse(fs.readFileSync(D + 'trams.json')).tracks, P = new Array(N), deck = new Set(order.map(([, i]) => i));
  for (const [i, k, a] of ref) P[a] = [R.ways[i][5][2 * k], R.ways[i][5][2 * k + 1]];
  const put = (x0, z0, x1, z1, o) => { const q = { x0, z0, dx: x1 - x0, dz: z1 - z0, ...o }; for (let a = Math.floor(Math.min(x0, x1) / CELL); a <= Math.floor(Math.max(x0, x1) / CELL); a++) for (let b = Math.floor(Math.min(z0, z1) / CELL); b <= Math.floor(Math.max(z0, z1) / CELL); b++) { const c = a + ',' + b; let l = seg.get(c); if (!l) seg.set(c, (l = [])); l.push(q); } };
  R.ways.forEach((w, i) => { const p = w[5], y = deck.has(i) ? w[6] : null; for (let k = 0; k + 3 < p.length; k += 2) put(p[k], p[k + 1], p[k + 2], p[k + 3], { i, hw: w[1] / 2, ya: y && y[k / 2], yb: y && y[k / 2 + 1], need: 4.4 }); });
  for (const t of rails) for (let k = 0; k + 1 < t.y.length; k++) { const e = t.f[k] & 2; put(t.p[2 * k] / 100, t.p[2 * k + 1] / 100, t.p[2 * k + 2] / 100, t.p[2 * k + 3] / 100, { i: -1, hw: 1.4, ya: e ? t.y[k] / 100 : null, yb: e ? t.y[k + 1] / 100 : null, need: 6 }); }
  const lb = new Float64Array(N).fill(-1e9), ub = new Float64Array(N).fill(1e9), hold = new Uint8Array(N);
  for (const [i, k, a] of ref) { const [x, z] = P[a], hw = R.ways[i][1] / 2, gy = H(x, z), ix = Math.round((x - g.x0) / g.step), iz = Math.round((z - g.z0) / g.step);
    lb[a] = Math.max(lb[a], Math.min(F[a], gy + 0.1)); ub[a] = Math.min(ub[a], F[a] + 2); if (!isNaN(fix[a]) || kind[iz * g.nx + ix] === 1 || F[a] - gy > 10) hold[a] = 1; if (stick.has(a)) { lb[a] = Math.max(lb[a], F[a] - 0.1); ub[a] = Math.min(ub[a], F[a] + 0.1); }
    const R0 = 12, seen = new Set(); for (let u = Math.floor((x - R0) / CELL); u <= Math.floor((x + R0) / CELL); u++) for (let v = Math.floor((z - R0) / CELL); v <= Math.floor((z + R0) / CELL); v++) for (const o of seg.get(u + ',' + v) || []) { if (o.i === i || seen.has(o)) continue; seen.add(o);
      const t = Math.max(0, Math.min(1, ((x - o.x0) * o.dx + (z - o.z0) * o.dz) / (o.dx * o.dx + o.dz * o.dz || 1e-6))), X = o.x0 + o.dx * t, Z = o.z0 + o.dz * t; if (Math.hypot(x - X, z - Z) > hw + o.hw * 0.7) continue;
      const yo = o.ya === null ? H(X, Z) : o.ya + (o.yb - o.ya) * t, d = F[a] - yo; if (d > 2.6) lb[a] = Math.max(lb[a], yo + Math.min(o.need, d)); else if (d < -2.6) ub[a] = Math.min(ub[a], yo - Math.min(4.4, -d)); } }
  for (let a = 0; a < N; a++) if (P[a]) { if (hold[a]) lb[a] = ub[a] = F[a]; else { lb[a] = Math.min(lb[a], F[a]); ub[a] = Math.max(ub[a], F[a]); } }
  // çözülecek noktalar: en az 2 m aralıklı; aradakiler sonda doldurulur
  const act = new Map(), T = [], E = []; for (const [w, i] of order) { const n = w[6].length, p = w[5], id = []; for (const [q, k, a] of ref) if (q === i) id[k] = a; act.set(i, { id, ks: null, p, n }); }
  const cumOf = (p) => { const c = [0]; for (let k = 2; k < p.length; k += 2) c.push(c[c.length - 1] + Math.hypot(p[k] - p[k - 2], p[k + 1] - p[k - 1])); return c; };
  const tips = new Map(); const tip = (a, b, d) => { const l = Math.hypot(P[b][0] - P[a][0], P[b][1] - P[a][1]) || 1; let o = tips.get(a); if (!o) tips.set(a, (o = [])); o.push({ b, d, x: (P[b][0] - P[a][0]) / l, z: (P[b][1] - P[a][1]) / l }); };
  for (const q of act.values()) { const c = (q.c = cumOf(q.p)), ks = (q.ks = [0]); for (let k = 1; k < q.n - 1; k++) if (c[k] - c[ks[ks.length - 1]] >= 2 && c[q.n - 1] - c[k] >= 2) ks.push(k); ks.push(q.n - 1); for (let m = 1; m < ks.length; m++) E.push([q.id[ks[m - 1]], q.id[ks[m]], Math.max(0.5, c[ks[m]] - c[ks[m - 1]])]);
    for (let m = 1; m + 1 < ks.length; m++) T.push([q.id[ks[m - 1]], q.id[ks[m]], q.id[ks[m + 1]], c[ks[m]] - c[ks[m - 1]], c[ks[m + 1]] - c[ks[m]]]); const L = ks.length - 1; tip(q.id[0], q.id[ks[1]], Math.max(0.5, c[ks[1]])); tip(q.id[q.n - 1], q.id[ks[L - 1]], Math.max(0.5, c[q.n - 1] - c[ks[L - 1]])); }
  const y = Float64Array.from(F), ghost = (x, z) => { const a = P.length; P.push([x, z]); return a; }, gh = new Map(); // zemin yolu ucunda, yolun 6 m içerisindeki nokta: rampa zeminin eğimiyle başlar
  for (const w of R.ways) if (w[4] !== 1 && w[0] <= 6) { const p = w[5], n = p.length; for (const [e, d] of [[0, 2], [n - 2, -2]]) { const k = key(p[e], p[e + 1]), a = id.get('n' + k); if (a === undefined || !tips.has(a)) continue; let q = e, s = 0, x = p[e], z = p[e + 1]; while (s < 6 && q + d >= 0 && q + d < n) { const l = Math.hypot(p[q + d] - x, p[q + d + 1] - z), m = Math.min(l, 6 - s) / (l || 1); x += (p[q + d] - x) * m; z += (p[q + d + 1] - z) * m; s += l * m; if (m < 1) break; q += d; } if (s < 2) continue; const b = ghost(x, z); gh.set(b, H(x, z)); tip(a, b, s); } }
  const yy = (a) => (a < N ? y[a] : gh.get(a)); for (const [a, l] of tips) for (let m = 0; m < l.length; m++) { let best = -0.82, o = null; for (let q = 0; q < l.length; q++) { const c = l[m].x * l[q].x + l[m].z * l[q].z; if (q !== m && c < best) { best = c; o = l[q]; } } if (o && (o.b > l[m].b || !l.some((r) => r === o && l.indexOf(r) < m))) T.push([l[m].b, a, o.b, l[m].d, o.d]); }
  const at = Array.from({ length: N }, () => []); for (const [a, b, c, d1, d2] of T) { const m = (d1 + d2) / 2, k0 = 1 / (d1 * m), k2 = 1 / (d2 * m), t = [a, b, c, k0, -k0 - k2, k2, m]; for (let q = 0; q < 3; q++) if (t[q] < N) at[t[q]].push([t, q]); }
  const nb = Array.from({ length: N }, () => []); for (const [a, b, d] of E) { nb[a].push([b, d]); nb[b].push([a, d]); } const side = Array.from({ length: N }, () => []); for (const [a, b] of ties) { side[a].push([b, F[a] - F[b]]); side[b].push([a, F[b] - F[a]]); }
  const free = []; for (let a = 0; a < N; a++) if (at[a].length && ub[a] - lb[a] > 1e-6) free.push(a); const S0 = 0.09, EPS = 2e-5;
  for (let it = 0; it < 6000; it++) { let most = 0; for (const a of free) { let A = EPS, B = -EPS * F[a];
    for (const [t, q] of at[a]) { const c = t[3 + q], w = t[6]; let k = 0; for (let r = 0; r < 3; r++) if (r !== q) k += t[3 + r] * yy(t[r]); A += w * c * c; B += w * c * k; }
    for (const [b, d] of nb[a]) { const s = (y[a] - y[b]) / d; if (Math.abs(s) > S0) { A += 0.3 / d; B -= (0.3 / d) * (y[b] + Math.sign(s) * S0 * d); } } for (const [b, d] of side[a]) { A += 0.2; B -= 0.2 * (y[b] + d); }
    const v = Math.max(lb[a], Math.min(ub[a], y[a] + 1.5 * (-B / A - y[a]))), d = Math.abs(v - y[a]); y[a] = v; if (d > most) most = d; } if (most < 0.0004) break; }
  for (const q of act.values()) for (let m = 1; m < q.ks.length; m++) { const k0 = q.ks[m - 1], k1 = q.ks[m]; for (let k = k0 + 1; k < k1; k++) { const u = (q.c[k] - q.c[k0]) / (q.c[k1] - q.c[k0] || 1); y[q.id[k]] = y[q.id[k0]] * (1 - u) + y[q.id[k1]] * u; } }
  for (const [i, k, a] of ref) R.ways[i][6][k] = Math.round(y[a] * 100) / 100;
}
fs.writeFileSync(D + 'roads.json', JSON.stringify(R)); console.log(`köprü profili: ${Y.length} nokta, ${ties.length} bitişik kol bağı, ${stick.size} zemin bağı`);
