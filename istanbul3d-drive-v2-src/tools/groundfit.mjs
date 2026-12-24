// Zemindeki caddelerin tümsek ve çukurları. Veri araçlarının sırası README.md'de (yeniden çalıştırmak zararsızdır).
// Zemin 10 m'lik bir ağ olduğu için yan yana giden ya da yamaçta kıvrılan yollarda tekerlek izinde küçük, sert tümsekler kalıyordu.
// Yalnız böyle yerlerde, çevredeki ağ noktaları en az oynatılarak (en çok 0,9 m) yol yüzeyi düzleştirilir (en küçük kareler). Otoyolları roadsteps.mjs halleder.
// Aynı yolla, yamaçta yana yatan sokaklar da (araba yan duruyordu) doğrultulur.
// Yerinden oynamayanlar: raylar, simge yapıların dibi, kıyı, istasyon ve benzinlikler. Köprü ve dolgu yolların altında zemin yolun üstüne çıkmaz.
// Bir öbek ancak sonuç ölçülünce iyiyse kabul edilir; ground.bin yazılır. LISTE=1 her yeri tek tek yazar.
import fs from 'node:fs';
import { bend, refine } from '../src/world/bend.ts';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname;
const meta = JSON.parse(fs.readFileSync(D + 'meta.json')), R = JSON.parse(fs.readFileSync(D + 'roads.json')), g = meta.grid, gb = fs.readFileSync(D + 'ground.bin'), N = g.nx * g.nz, h = new Float64Array(N); for (let i = 0; i < N; i++) h[i] = gb.readInt16LE(i * 2) / 100; const start = h.slice(), h0 = h.slice(), kind = gb.subarray(N * 2, N * 3); // start: dosyadaki zemin, h0: turun başındaki zemin
/** zeminin (x, z)'deki üçgeni: üç ağ noktası ve ağırlıkları (src/world/ground.ts ile aynı) */
const tri = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * g.nx + i; return u + v <= 1 ? [[k, 1 - u - v], [k + 1, u], [k + g.nx, v]] : [[k + g.nx + 1, u + v - 1], [k + g.nx, 1 - u], [k + 1, 1 - v]]; };
const H = (x, z) => { let s = 0; for (const [k, w] of tri(x, z)) s += h[k] * w; return s; };
/** o sınıf yolda olağan hız (m/sn) */
const SPEED = { 1: 25, 2: 17, 3: 15, 4: 12, 5: 14, 6: 9, 9: 12 }, LIM = 0.5, HOLD = 1.6, MOVE = 0.9; // LIM: dayanılan en büyük sarsıntı (yer çekimi katı)

// 1) her zemin yolunun üç izi (orta ve iki kenar şeridi), 1,25 m aralıklı noktalar; sarsıntı = 10 m'lik eğrilik
const lines = []; R.ways.forEach((w, i) => { if (w[4] === 1 || !SPEED[w[0]]) return; const q = refine(w[5]).pts, p = w[9] ? bend(q, ...w[9]) : q, hw = Math.max(0.6, (w[7] ? Math.min(...w[7]) : w[1] / 2) - 0.7), T = [[], [], []]; let left = 0;
  for (let k = 0; k + 3 < p.length; k += 2) { const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], l = Math.hypot(dx, dz); if (l < 1e-6) continue; for (let s = left; s < l; s += 1.25) { const x = p[k] + (dx * s) / l, z = p[k + 1] + (dz * s) / l; [-hw, 0, hw].forEach((o, t) => T[t].push(tri(x - (dz / l) * o, z + (dx / l) * o))); if (s + 1.25 >= l) left = s + 1.25 - l; } }
  if (T[0].length > 9) lines.push({ i, T, f: SPEED[w[0]] ** 2 / 25 / 9.81, hw }); });
const val = (t) => h[t[0][0]] * t[0][1] + h[t[1][0]] * t[1][1] + h[t[2][0]] * t[2][1];
const jolt = (L, t, q) => Math.abs(val(L.T[t][q - 4]) - 2 * val(L.T[t][q]) + val(L.T[t][q + 4])) * L.f;
// ağ noktasından o noktayı kullanan izlere
const uses = new Map(); lines.forEach((L, li) => L.T.forEach((T, t) => T.forEach((c, q) => { for (const [k] of c) { let l = uses.get(k); if (!l) uses.set(k, (l = [])); l.push(li, t, q); } })));

// 2) yerinden oynamayacak noktalar
const fix = new Uint8Array(N), near = (x, z, r, f) => { for (let i = Math.max(0, Math.ceil((x - r - g.x0) / g.step)); i <= Math.min(g.nx - 1, Math.floor((x + r - g.x0) / g.step)); i++) for (let j = Math.max(0, Math.ceil((z - r - g.z0) / g.step)); j <= Math.min(g.nz - 1, Math.floor((z + r - g.z0) / g.step)); j++) if (Math.hypot(g.x0 + i * g.step - x, g.z0 + j * g.step - z) <= r) f(j * g.nx + i); };
for (const t of JSON.parse(fs.readFileSync(D + 'trams.json')).tracks) for (let i = 0; i < t.y.length; i++) if (!(t.f[i] & 2)) for (const [k] of tri(t.p[2 * i] / 100, t.p[2 * i + 1] / 100)) fix[k] = 1;
for (const f of fs.readdirSync(D + 'lm')) if (f.startsWith('lmc_')) { const b = fs.readFileSync(D + 'lm/' + f); for (let o = 0; o + 15 < b.length; o += 16) { const [a, c, e, d] = [0, 4, 8, 12].map((q) => b.readFloatLE(o + q)), m = Math.max(1, Math.ceil(Math.hypot(e - a, d - c) / 6)); for (let s = 0; s <= m; s++) near(a + ((e - a) * s) / m, c + ((d - c) * s) / m, 11, (k) => (fix[k] = 1)); } }
for (let j = 1; j < g.nz - 1; j++) for (let i = 1; i < g.nx - 1; i++) { const k = j * g.nx + i; if ([k, k - 1, k + 1, k - g.nx, k + g.nx].some((q) => kind[q] === 1)) fix[k] = 1; }
{ const c = JSON.parse(fs.readFileSync(D + 'citylife.json')); for (const s of c.stations) near(s.x, s.z, 16, (k) => (fix[k] = 1)); for (const s of c.fuel) near(s.x, s.z, 30, (k) => (fix[k] = 1)); }
// köprü ve dolgu yollar: zemin asfaltın altında kalır; zemin yoluna bağlanan ucun ekseni zeminle aynı kalır
const decks = [], cell = new Map(), key = (x, z) => Math.floor(x / 40) * 100003 + Math.floor(z / 40);
R.ways.forEach((w) => { if (w[4] !== 1 || !w[6] || w[0] === 8) return; const p = w[5], y = w[6], hw = w[1] / 2 + 0.3, E = p.length; for (let k = 0; k + 3 < E; k += 2) { const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], l = Math.hypot(dx, dz) || 1, m = Math.max(1, Math.round(l / 2)); for (let s = 0; s <= m; s++) for (const o of [-1, -0.5, 0, 0.5, 1]) { const u = s / m, x = p[k] + dx * u - (dz / l) * o * hw, z = p[k + 1] + dz * u + (dx / l) * o * hw, Y = y[k / 2] + (y[k / 2 + 1] - y[k / 2]) * u, t = tri(x, z), v = val(t); if (v > Y - 2.5) { const c = key(x, z); let L = cell.get(c); if (!L) cell.set(c, (L = [])); L.push({ t, top: Math.max(Y - 0.05, v), end: Math.min(Math.hypot(x - p[0], z - p[1]), Math.hypot(x - p[E - 2], z - p[E - 1])) < 9 }); } } } }); // top: bugün ne kadar aşıyorsa ondan çoğuna izin yok

/** yolun sol (s = 0) ya da sağ (s = 1) yarısının yan eğimi (1 = 45°). İki yarı ayrı: yol bir sırtın ya da çukurun üstündeyse yarıları ters yöne yatar */
const half = (L, q, s) => (val(L.T[s + 1][q]) - val(L.T[s][q])) / L.hw, tilt = (L, q) => Math.max(Math.abs(half(L, q, 0)), Math.abs(half(L, q, 1)));
const LEAN = 0.09, SOFT = 0.045, SIDE = 1.3; // LEAN: bundan çok yana yatan yol düzeltilir, SOFT: inmesi istenen eğim, SIDE: bu iş için en büyük oynama (m)
let ok = 0, moved = 0, top = 0; const log = [], found = [];
/** bir tur: kötü yerleri bulur, öbek öbek düzeltir. side: sarsıntı yerine yan yatıklık */
function pass(side = false) {
  h0.set(h); const most = side ? SIDE : MOVE;
  // 3) kötü yerler öbeklenir
  const bad = [], mark = (c, a) => { const [k] = c.reduce((m, q) => (q[1] > m[1] ? q : m)); bad.push({ k, a, x: g.x0 + (k % g.nx) * g.step, z: g.z0 + Math.floor(k / g.nx) * g.step }); };
  if (side) lines.forEach((L) => { for (let q = 4; q + 4 < L.T[1].length; q++) { const a = tilt(L, q); if (a > LEAN) mark(L.T[1][q], a); } });
  else lines.forEach((L) => { for (let t = 0; t < 3; t++) for (let q = 4; q + 4 < L.T[t].length; q++) { const a = jolt(L, t, q); if (a > LIM) mark(L.T[t][q], a); } });
  const seen = new Map(), groups = []; { const at = new Map(); for (const b of bad) { const c = key(b.x, b.z); let l = at.get(c); if (!l) at.set(c, (l = [])); l.push(b); }
    for (const b of bad) { if (seen.has(b)) continue; const G = [b], st = [b]; seen.set(b, 1); while (st.length) { const c = st.pop(); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const o of at.get(key(c.x + i * 40, c.z + j * 40)) || []) if (!seen.has(o) && Math.hypot(o.x - c.x, o.z - c.z) < 26 && (!side || Math.hypot(o.x - b.x, o.z - b.z) < 45)) { seen.set(o, 1); G.push(o); st.push(o); } } groups.push(G); } }
  groups.sort((a, b) => Math.max(...b.map((q) => q.a)) - Math.max(...a.map((q) => q.a)));

  // 4) her öbek ayrı çözülür
  for (const G of groups) {
    const S = new Set(); for (const b of G) near(b.x, b.z, 21, (k) => { if (!fix[k]) S.add(k); }); if (!S.size) continue;
    const id = new Map([...S].map((k, i) => [k, i])), n = id.size, touched = new Map(); // öbeğin etkilediği izler
    for (const k of S) { const l = uses.get(k); if (l) for (let q = 0; q < l.length; q += 3) for (let d = -4; d <= 4; d++) { const L = lines[l[q]], c = l[q + 2] + d; if (c >= 4 && c + 4 < L.T[l[q + 1]].length) touched.set(l[q] * 3e6 + l[q + 1] * 1e6 + c, [L, l[q + 1], c]); } }
    const P = [...touched.values()], cost = () => { let m = 0, s = 0, e = 0; for (const [L, t, q] of P) { const a = jolt(L, t, q); m = Math.max(m, a); s += Math.max(0, a - 0.2) ** 2; if (t === 1) for (const i of [0, 1]) e += Math.max(0, Math.abs(half(L, q, i)) - SOFT) ** 2; } return [m, s, e]; };
    const caps = []; for (const c of new Set([...S].flatMap((k) => { const x = g.x0 + (k % g.nx) * g.step, z = g.z0 + Math.floor(k / g.nx) * g.step; return [-12, 12].flatMap((a) => [-12, 12].map((b) => key(x + a, z + b))); }))) for (const q of cell.get(c) || []) if (q.t.some(([k]) => id.has(k))) caps.push(q);
    const [m0, s0, e0] = cost(), before = [...S].map((k) => h[k]), rows = [];
    const row = (parts, y, w) => { const r = new Map(); let c = y; for (const [t, m] of parts) for (const [k, u] of t) { if (id.has(k)) r.set(id.get(k), (r.get(id.get(k)) || 0) + u * m); else c -= h[k] * u * m; } if (r.size) rows.push([[...r], c, w * w]); };
    for (const [L, t, q] of P) row([[L.T[t][q - 4], 1], [L.T[t][q], -2], [L.T[t][q + 4], 1]], 0, L.f * 1.15);
    if (side) for (const [L, t, q] of P) { if (t === 1) for (const i of [0, 1]) { const a = half(L, q, i); row([[L.T[i + 1][q], 1], [L.T[i][q], -1]], Math.max(-SOFT, Math.min(SOFT, a)) * L.hw, Math.abs(a) > SOFT ? 0.6 : 0.2); } }
    else for (const [L, t, q] of P) if (t === 0 && q % 2 === 0) row([[L.T[0][q], 1], [L.T[2][q], -1]], 0, 0.09); // yan eğim de biraz azalsın
    for (const q of caps) { const v = val(q.t); if (q.top - v < 0.9) row([[q.t, 1]], v, q.end ? HOLD * 3 : HOLD); } // güverteye yakın zemin yerinde kalsın: oradan güverteye çıkan yolda basamak doğmasın
    S.forEach((k) => row([[[[k, 1]], 1]], h0[k], side ? 0.35 : 0.55)); const base = rows.length, A = new Float64Array(n * n), b = new Float64Array(n), x = new Float64Array(n);
    for (let it = 0; it < 12; it++) {
      A.fill(0); b.fill(0); for (const [r, c, w] of rows) for (const [i, u] of r) { b[i] += u * c * w; for (const [j, v] of r) A[i * n + j] += u * v * w; }
      // Cholesky
      const L = A.slice(); let fine = true; for (let j = 0; j < n && fine; j++) { for (let k = 0; k < j; k++) { const v = L[j * n + k]; if (v) for (let i = j; i < n; i++) L[i * n + j] -= L[i * n + k] * v; } const d = L[j * n + j]; if (!(d > 1e-12)) { fine = false; break; } const s = Math.sqrt(d); for (let i = j; i < n; i++) L[i * n + j] /= s; } if (!fine) break;
      for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= L[i * n + k] * x[k]; x[i] = s / L[i * n + i]; } for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < n; k++) s -= L[k * n + i] * x[k]; x[i] = s / L[i * n + i]; }
      [...S].forEach((k, i) => (h[k] = Math.max(start[k] - most, Math.min(start[k] + most, x[i])))); rows.length = base; const over = caps.filter((q) => val(q.t) > q.top - 0.005 * it); if (!over.length || it === 11) break; for (const q of over) row([[q.t, 1]], q.top - 0.02, 6 + it * 3); // güverteyi delmeye kalkan noktalar aşağıda tutulur
    }
    [...S].forEach((k) => (h[k] = Math.round(h[k] * 100) / 100)); const [m1, s1, e1] = cost(), poke = Math.max(0, ...caps.map((q) => val(q.t) - q.top));
    if ((side ? e1 < e0 * 0.85 && m1 < Math.max(m0 * 1.05, LIM) && s1 < s0 + 2 : m1 < m0 * 0.88 && s1 < s0 * 0.8) && poke < 0.05) { ok++; let mx = 0; [...S].forEach((k, i) => (mx = Math.max(mx, Math.abs(h[k] - before[i])))); log.push(`${side ? 'yan ' : ''}${m0.toFixed(2)} → ${m1.toFixed(2)} g, ${e0.toFixed(2)} → ${e1.toFixed(2)} (${Math.round(G[0].x)}, ${Math.round(G[0].z)}) en çok ${mx.toFixed(2)} m`); }
    else { [...S].forEach((k, i) => (h[k] = before[i])); log.push(`${side ? 'yan ' : ''}${m0.toFixed(2)} g kaldı (${Math.round(G[0].x)}, ${Math.round(G[0].z)}) ${m1.toFixed(2)} g, ${e0.toFixed(2)} → ${e1.toFixed(2)}, ${poke.toFixed(2)}`); }
  }
  found.push([groups.length, bad.length]);
}
pass(); pass(); pass(true); pass(true); pass();
if (process.env.LISTE) console.log(log.join('\n'));
for (let i = 0; i < N; i++) if (h[i] !== start[i]) { gb.writeInt16LE(Math.round(h[i] * 100), i * 2); moved++; top = Math.max(top, Math.abs(h[i] - start[i])); }
if (moved) fs.writeFileSync(D + 'ground.bin', gb);
let rest = 0, lean = 0; lines.forEach((L) => { for (let t = 0; t < 3; t++) for (let q = 4; q + 4 < L.T[t].length; q++) { if (jolt(L, t, q) > LIM) rest++; if (t === 1 && tilt(L, q) > LEAN) lean++; } });
console.log(`caddelerde sert tümsek: ${found[0][0]} yer, yan yatık yol: ${found[2][0]} yer; ${ok} düzeltme, ${moved} zemin noktası oynadı (en çok ${top.toFixed(2)} m); ${LIM} g üstü iz noktası ${found[0][1]} → ${rest}, %${LEAN * 100} üstü yan eğim ${(found[2][1] * 1.25 / 1000).toFixed(1)} → ${(lean * 1.25 / 1000).toFixed(1)} km`);
