// Yarım biten yollar (roads.json, furniture.json). Tüneller oyunda yok; onlara giden ana yollar şehrin ortasında, çimende bitiyordu.
// 1) Avrasya Tüneli, Avrupa: tünele giren yol silinir, gelenler yandaki koldan Kennedy Caddesi'ne katılır (kol iki şerit olur); tünelden çıkan yol Kennedy Caddesi'nden ayrılan bir kolla başlar.
// 2) Avrasya Tüneli, Asya: tünelden çıkan yol yanındaki kolun devamı olur; başı iki şeritten üçe genişler.
// 3) İmrahor Caddesi'nin tünele giden ucu yandaki sokağa, Sağmalcılar'da yarım kalan iki yol önündeki caddeye bağlanır.
//    Rüstem Paşa Camii'nin altından geçen yaya sokağı caminin çevresinden dolaşır.
// 4) Öbür tünel ağızları (Taksim, Dolmabahçe, Piyalepaşa, İmrahor): yalnız tünele giden ya da yalnız tünelden beslenen tek yönlü yollar ilk işe yarar kavşağa kadar silinir.
// 5) Hiçbir yere bağlanmayan küçük parçalar silinir. Silinen yolların lambası, durağı, levhası da gider.
// 6) Ucu başka bir yolun ucuna 2 m'den yakın kalıp birleşmeyen yollar birleştirilir (trafik orayı çıkmaz sanıyordu).
// 7) İki komşusundan da geniş ya da dar kalmış kısa parça onların genişliğini alır; tek şeritten birden üç şeride çıkan yol 55 m iki şerit gider.
// Veri araçlarının sırası README.md'de. Yeniden çalıştırmak zararsızdır: her iş haritadaki özgün uç noktayı arar, bulamazsa geçer.
import fs from 'node:fs';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname; // VERI: denemek için başka klasör
const R = JSON.parse(fs.readFileSync(D + 'roads.json')), W = R.ways, r1 = (v) => Math.round(v * 10) / 10, before = JSON.stringify([W, R.names, R.lamps]);
const head = (w) => [w[5][0], w[5][1]], tail = (w) => w[5].slice(-2), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** başı a'da, sonu b'de olan yolun sırası (biri verilmezse yalnız öbürü aranır) */
const find = (a, b) => W.findIndex((w) => (!a || dist(head(w), a) < 1) && (!b || dist(tail(w), b) < 1));
const xy = (p) => { const o = []; for (let k = 0; k < p.length; k += 2) o.push([p[k], p[k + 1]]); return o; }, flat = (P) => P.flatMap((q) => [r1(q[0]), r1(q[1])]);
const add = (w, name) => { if (name) R.names[W.length] = name; W.push(w); return W.length - 1; };
const gone = new Set(), stripped = [], log = [], kill = (i) => { gone.add(i); stripped.push([xy(W[i][5]), W[i][1] / 2]); }; // stripped: artık yol olmayan çizgiler [noktalar, yarı genişlik]
const segs = (P, f) => { for (let k = 0; k + 1 < P.length; k++) f(P[k], P[k + 1], k); }, len = (P) => { let s = 0; segs(P, (a, b) => { s += dist(a, b); }); return s; };
/** (x, z)'nin çoklu çizgiye uzaklığı ve en yakın nokta */
const foot = (P, q) => { let b = null, s = 0; segs(P, (a, c) => { const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz) || 1e-6, t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / (L * L))), p = [a[0] + dx * t, a[1] + dz * t], d = dist(p, q); if (!b || d < b.d) b = { d, p, s: s + L * t }; s += L; }); return b; };
/** çizgiyi d metresinden ikiye böler */
const cut = (P, d) => { let s = 0, q = null; const a = [], b = []; segs(P, (u, v) => { const L = dist(u, v); if (!q && s + L >= d) q = [r1(u[0] + ((v[0] - u[0]) * (d - s)) / L), r1(u[1] + ((v[1] - u[1]) * (d - s)) / L)]; s += L; }); s = 0; P.forEach((p, n) => { if (n) s += dist(p, P[n - 1]); if (s < d - 1) a.push(p); else if (s > d + 1) b.push(p); }); return [[...a, q], [q, ...b]]; };
/** A çizgisi boyunca giderken B'ye geçiş: B'nin j. noktasında tam B'ye oturur. ease(t): 0'da A, 1'de B */
function glide(A, B, j, ease) {
  const [a, c] = B, l = dist(a, c), X = [[a[0] - ((c[0] - a[0]) / l) * 200, a[1] - ((c[1] - a[1]) / l) * 200], ...B], end = foot(X, B[j]).s, pts = []; // X: B, başından geriye uzatılmış
  let done = false, u = 0; segs(A, (p, q) => { const n = Math.max(1, Math.round(dist(p, q) / 6)); for (let k = 0; k < n && !done; k++) { const m = [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n], f = foot(X, m); if (f.s >= end - 2) done = true; else pts.push([m, f.p]); } });
  const run = pts.map((e, k) => (k ? (u += dist(e[0], pts[k - 1][0])) : 0)); u += dist(pts[pts.length - 1][0], B[j]);
  return [...pts.map(([m, p], k) => { const s = ease(run[k] / u); return [m[0] + (p[0] - m[0]) * s, m[1] + (p[1] - m[1]) * s]; }), B[j]];
}
/** kolun soluna, yüzü yola dönük lambalar (h: yarı genişlik) */
function lamps(P, h) { let s = 0, next = 25; segs(P, (a, b) => { const L = dist(a, b), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L; for (; s + L >= next; next += 40) { const t = next - s; R.lamps.push([r1(a[0] + dx * t + dz * (h + 1.1)), r1(a[1] + dz * t - dx * (h + 1.1)), Math.round(Math.atan2(-dz, dx) * 100) / 100]); } s += L; }); }

// ---- 1: Avrasya Tüneli, Avrupa yakası ----
{ const i = find([-1185.3, 2290.9], [-757.9, 2357.9]), k = find([-1185.3, 2290.9], [-846.7, 2356.3]); if (i >= 0 && k >= 0) { kill(i); W[k][1] = 6.8; W[k][2] = 2; log.push('Avrasya girişi Kennedy Caddesi\'ne katıldı'); } }
{ const i = find([-815.2, 2324.3]), k = find([-726.6, 2338.3], [-907.2, 2285.3]); if (i >= 0 && k >= 0) {
  const P = xy(W[i][5]), M = xy(W[k][5]), v = M.findIndex((q) => dist(q, [-743.8, 2329.7]) < 1), j = P.findIndex((q) => dist(q, [-884.4, 2308.8]) < 1);
  if (v > 0 && j > 0) { const ramp = glide(M.slice(v), P, j, (t) => 1.5 * t - 0.5 * t ** 3); stripped.push([P.slice(0, j + 1), W[i][1] / 2]);
    W[k][5] = flat(M.slice(0, v + 1)); add([...W[k].slice(0, 5), flat(M.slice(v))], R.names[k]); W[i][5] = flat(P.slice(j)); add([5, 4.8, 1, 1, 0, flat(ramp)], R.names[k]); lamps(ramp, 2.4); log.push('Avrasya çıkışı Kennedy Caddesi\'nden ayrılıyor'); } } }

// ---- 2: Avrasya Tüneli, Asya yakası ----
{ const i = find([4148.8, 2051]), k = find([3990.6, 2002.5], [4196.7, 2043.9]); if (i >= 0 && k >= 0) {
  const [lost, rest] = cut(xy(W[i][5]), 44), [a0, a1] = cut(xy(W[k][5]), 90); stripped.push([lost, W[i][1] / 2]);
  W[k][5] = flat([...a0.slice(0, -1), ...glide(a1, rest, 0, (t) => t * t * (3 - 2 * t))]); W[k].length = 6; const [two, three] = cut(rest, 55); W[i][5] = flat(three); add([1, 6.8, 2, 1, 0, flat(two)], R.names[i]); log.push('Asya: yandaki kol tünel yoluna bağlandı'); } }
for (const k of Object.keys(R.names)) if (R.names[k] === 'Avrasya Tüneli') R.names[k] = 'Avrasya Tüneli Yolu'; // tünelin kendisi oyunda yok

// ---- 3: İmrahor ve Sağmalcılar ----
{ const i = find(null, [-3187.8, -3080.5]), k = find([-3200, -3076.4], [-3171.3, -3071]); if (i >= 0 && k >= 0) {
  const T = [-3190, -3071.3], Q = xy(W[k][5]); W[i][5].push(...T); W[k][5] = flat([...Q.filter((q) => q[0] < T[0] - 0.3), T]); add([6, 5.5, 2, 0, 0, flat([T, ...Q.filter((q) => q[0] > T[0] + 0.3)])], R.names[k]); log.push('İmrahor Caddesi yandaki sokağa bağlandı'); } }
if (find(null, [-5713.7, -1678.7]) >= 0 && find([-5713.7, -1678.7]) < 0) { add([5, 6, 1, 1, 0, [-5713.7, -1678.7, -5724.6, -1679.2]]); log.push('Sağmalcılar\'da eksik 11 m eklendi'); }

// ---- 3b: Rüstem Paşa Camii: yaya sokağı caminin dükkân katının içinden geçiyordu, kuzey köşesinin çevresinden dolaşır ----
{ const i = find([-827.7, 608.6], [-873.1, 619.1]); if (i >= 0) { stripped.push([xy(W[i][5]).slice(3), 2.3]); W[i][5] = [-827.7, 608.6, -830.6, 612.2, -835.2, 614.6, -841.5, 615.1, -848, 613.6, -855, 611.2, -861.5, 609.5, -867.8, 608.7]; W[i].length = 6; log.push('Rüstem Paşa\'nın yanındaki sokak camiyi dolaşıyor'); } }

// ---- 4: öbür tünel ağızları ----
const key = (q) => `${Math.round(q[0] * 2)},${Math.round(q[1] * 2)}`; // oyundaki kavşak anahtarı
{ const N = new Map(), touched = new Set(); W.forEach((w, i) => { for (const [e, q] of [[0, head(w)], [1, tail(w)]]) { const k = key(q); (N.get(k) || N.set(k, []).get(k)).push([i, e]); } });
  for (const q of [[1337.6, -1942.6], [1170.2, -2035.1], [556.1, -1632.3], [621.5, -1881.4], [-3140.7, -2576.4], [-813.9, -3408.5], [-719.7, -3456.2], [-1093.5, 1643.8]]) touched.add(key(q));
  const rim = (q) => q[0] < -6190 || q[0] > 6330 || q[1] < -3790 || q[1] > 5630; let n = 0, m = 0;
  for (let any = true; any; ) { any = false; W.forEach((w, i) => { if (gone.has(i) || !w[3] || w[0] > 5) return; const a = key(head(w)), b = key(tail(w)); if (!touched.has(a) && !touched.has(b)) return;
    const on = (k, e) => N.get(k).some(([j, f]) => j !== i && !gone.has(j) && W[j][0] < 8 && (!W[j][3] || f === e)); if ((on(b, 0) || rim(tail(w))) && (on(a, 1) || rim(head(w)))) return; // sonunda çıkış, başında giriş var
    kill(i); touched.add(a); touched.add(b); any = true; n++; m += len(xy(w[5])); }); }
  if (n) log.push(`tünel ağızlarında ${n} parça (${Math.round(m)} m) silindi`); }

// ---- 5: bir yere bağlanmayan parçalar ----
for (const [a, b, ad] of [[[4250, 2678.5], [4160.2, 2806.2], 'Dr. Eyüp Aksoy Caddesi (karşı yönün yarım parçası)'], [[-3591.6, 2104], [-3583.6, 2103.5], '8 m'], [[6002.2, 1342.7], [5998.2, 1339.4], '5 m'], [[973.9, -2272.6], [976.1, -2278.5], '6 m']]) { const i = find(a, b); if (i >= 0) { kill(i); log.push(`silindi: ${ad}`); } }
{ const P = W.map((_, i) => i), f = (i) => { while (P[i] !== i) i = P[i] = P[P[i]]; return i; }, N = new Map(), S = new Map(); W.forEach((w, i) => { if (gone.has(i)) return; for (const q of [head(w), tail(w)]) { const k = key(q); if (N.has(k)) P[f(i)] = f(N.get(k)); else N.set(k, i); } });
  W.forEach((w, i) => { if (gone.has(i)) return; const r = f(i), s = S.get(r) || S.set(r, { L: 0, ids: [], sv: true }).get(r); s.L += len(xy(w[5])); s.ids.push(i); if (w[0] !== 8) s.sv = false; }); let n = 0;
  for (const s of S.values()) if (s.sv && s.L < 130 && !s.ids.some((i) => W.some((v, j) => v[0] < 8 && !gone.has(j) && Math.abs(v[5][0] - W[i][5][0]) < 900 && [head(W[i]), tail(W[i])].some((q) => foot(xy(v[5]), q).d < v[1] / 2 + 1)))) { s.ids.forEach(kill); n++; } if (n) log.push(`hiçbir yola bağlı olmayan ${n} servis yolu parçası silindi`); }

// ---- silinen yolların lambası ve sokak eşyası ----
if (stripped.length) { const box = (P) => { let b = [1e9, 1e9, -1e9, -1e9]; for (const [x, z] of P) b = [Math.min(b[0], x), Math.min(b[1], z), Math.max(b[2], x), Math.max(b[3], z)]; return b; }, prep = (L) => L.map(([P, h]) => [P, h, box(P)]), S = prep(stripped), left = prep(W.filter((w, i) => !gone.has(i) && w[0] <= 7).map((w) => [xy(w[5]), w[1] / 2]));
  const edge = (L, q, m) => { let d = 1e9; for (const [P, h, b] of L) if (q[0] > b[0] - m - h && q[0] < b[2] + m + h && q[1] > b[1] - m - h && q[1] < b[3] + m + h) d = Math.min(d, foot(P, q).d - h); return d; }, orphan = (q, m) => { const a = edge(S, q, m); return a < m && edge(left, q, m) > Math.min(m, a + 1.5); }; // silinen yolun kenarında ve başka bir yola ait değil
  const n0 = R.lamps.length; R.lamps = R.lamps.filter((l) => !orphan(l, 3)); const F = JSON.parse(fs.readFileSync(D + 'furniture.json')), o = []; for (let i = 0; i < F.items.length; i += 5) if (!orphan([F.items[i + 1] / 10, F.items[i + 2] / 10], 4)) o.push(...F.items.slice(i, i + 5));
  const nf = (F.items.length - o.length) / 5; if (nf) { F.items = o; fs.writeFileSync(D + 'furniture.json', JSON.stringify(F)); } log.push(`${n0 - R.lamps.length} lamba, ${nf} eşya kalktı`); }
{ const names = {}; let n = 0; W.forEach((_, i) => { if (gone.has(i)) return; if (R.names[i] !== undefined) names[n] = R.names[i]; n++; }); R.ways = W.filter((_, i) => !gone.has(i)); R.names = names; } // adlar yol sırasına bağlı

// ---- 6: birleşmeyen uçlar ----
let snap = 0; { const N = new Map(), G = new Map(), reg = (E) => { const k = key(E.q), c = `${Math.floor(E.q[0] / 4)},${Math.floor(E.q[1] / 4)}`; (N.get(k) || N.set(k, []).get(k)).push(E); (G.get(c) || G.set(c, []).get(c)).push(E); }, ends = R.ways.flatMap((w, i) => [0, 1].map((e) => ({ w, i, e, q: e ? tail(w) : head(w) }))); ends.forEach(reg);
  for (const E of ends) { if (E.w[4] === 1 || N.get(key(E.q)).some((o) => o.i !== E.i)) continue; let b = null; const cx = Math.floor(E.q[0] / 4), cz = Math.floor(E.q[1] / 4);
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) for (const o of G.get(`${cx + a},${cz + c}`) || []) { const d = dist(o.q, E.q); if (o.i !== E.i && o.w[4] !== 1 && d < 2.1 && (!b || d < b[0])) b = [d, o]; }
    const p = E.w[5], n = p.length; if (!b || (n <= 4 && len(xy(p)) < 4)) continue; [p[E.e ? n - 2 : 0], p[E.e ? n - 1 : 1]] = b[1].q; const l = N.get(key(E.q)); l.splice(l.indexOf(E), 1); E.q = b[1].q.slice(); reg(E); snap++; } }

// ---- 7: birden değişen genişlik ----
let even = 0, funnel = 0; { const N = new Map(), L = R.ways, on = (w) => w[0] <= 5; L.forEach((w, i) => { if (on(w)) for (const [e, q] of [[0, head(w)], [1, tail(w)]]) { const k = key(q); (N.get(k) || N.set(k, []).get(k)).push([i, e]); } });
  const out = (w, e) => { const P = xy(w[5]), [a, b] = e ? [P[P.length - 1], P[P.length - 2]] : P, l = dist(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const ahead = (i, e) => { const w = L[i], d = out(w, e); return N.get(key(e ? tail(w) : head(w))).filter(([j, f]) => { const v = out(L[j], f); return j !== i && v[0] * d[0] + v[1] * d[1] < -0.8; }).map(([j]) => L[j]); }; // yolun o ucundan düz devam edenler
  L.forEach((w, i) => { if (!on(w) || !w[3] || w[7] || len(xy(w[5])) > 120) return; const A = ahead(i, 0), B = ahead(i, 1); if (A.length !== 1 || B.length !== 1 || !A[0][3] || !B[0][3]) return; const n = A[0][1] > B[0][1] ? A[0] : B[0], lo = Math.min(A[0][1], B[0][1]); // iki komşusundan da geniş ya da dar kalmış kısa parça
    if (w[1] - n[1] >= 2.6 || (w[0] < 5 && lo - w[1] >= 2.6 && n[1] - lo < 0.2)) { w[1] = n[1]; w[2] = n[2]; even++; } });
  for (const [k, l] of [...N]) { if (l.length !== 2) continue; const [a, b] = L[l[0][0]][1] < L[l[1][0]][1] ? l : [l[1], l[0]], n = L[a[0]], w = L[b[0]]; if (a[0] === b[0] || w[1] < n[1] * 1.9 || w[4] === 1 || w[7] || !w[3] || !n[3]) continue; // tek şeritten üçe: arada 55 m iki şerit (yol kısaysa bütünü)
    const P = xy(w[5]), i = b[0], mid = n[1] < 5 ? [6.8, 2] : [9.6, 3]; funnel++; if (len(P) < 90) { [w[1], w[2]] = mid; continue; }
    const [x, y] = b[1] ? cut(P, len(P) - 55) : cut(P, 55); w[5] = flat(b[1] ? x : y); w.length = 6; if (R.names[i]) R.names[L.length] = R.names[i]; L.push([w[0], ...mid, 1, 0, flat(b[1] ? y : x)]); } }

if (JSON.stringify([R.ways, R.names, R.lamps]) !== before) fs.writeFileSync(D + 'roads.json', JSON.stringify(R));
console.log(`yarım biten yollar: ${log.join('; ') || 'yok'}; birleştirilen uç ${snap}; genişliği komşularına uydurulan kısa parça ${even}, kademeli genişleyen yol ${funnel}`);
