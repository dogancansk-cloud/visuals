// Ana yollardaki zemin basamakları. Veri araçlarının sırası README.md'de (yeniden çalıştırmak zararsızdır).
// Zemin 10 m'lik bir ağdır: yamaçta yan yana ama farklı yükseklikte giden iki şerit (15 Temmuz Köprüsü'nün iki ucu, kavşak kolları) aynı ağ noktalarını
// paylaşınca yol 5-10 m'de 2-3 m inip çıkıyor, araba havalanıyordu. Böyle yerlerde yol, zeminden bağımsız düz bir yükseklikle ("dolgu yol": yolun 9. alanı 1) döşenir;
// zemin yolun altında kalacak kadar indirilir. Çizimi ve sürüşü köprü güvertesi gibidir (src/world/roads.ts).
import fs from 'node:fs';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname; // VERI: denemek için başka klasör
const meta = JSON.parse(fs.readFileSync(D + 'meta.json')), R = JSON.parse(fs.readFileSync(D + 'roads.json')), g = meta.grid, gb = fs.readFileSync(D + 'ground.bin'), N = g.nx * g.nz, h = new Float32Array(N); for (let i = 0; i < N; i++) h[i] = gb.readInt16LE(i * 2) / 100; const h0 = h.slice(); // h0: ilk zemin
/** zeminin (x, z)'deki üçgeni: üç ağ noktası ve ağırlıkları (src/world/ground.ts ile aynı) */
const tri = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * g.nx + i; return u + v <= 1 ? [[k, 1 - u - v], [k + 1, u], [k + g.nx, v]] : [[k + g.nx + 1, u + v - 1], [k + g.nx, 1 - u], [k + 1, 1 - v]]; };
const H = (x, z, a = h) => { let s = 0; for (const [k, w] of tri(x, z)) s += a[k] * w; return s; };
const key = (x, z) => `${Math.round(x * 2)},${Math.round(z * 2)}`;
const line = (w) => { // 5 m'lik noktalar (roads.ts'in zemin yollarını böldüğü gibi)
  const p = w[5], o = [[p[0], p[1]]]; for (let k = 2; k < p.length; k += 2) { const dx = p[k] - p[k - 2], dz = p[k + 1] - p[k - 1], m = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 5)); for (let q = 1; q <= m; q++) o.push([p[k - 2] + (dx * q) / m, p[k - 1] + (dz * q) / m]); }
  const cum = [0]; for (let k = 1; k < o.length; k++) cum.push(cum[k - 1] + Math.hypot(o[k][0] - o[k - 1][0], o[k][1] - o[k - 1][1])); return { P: o, cum, len: cum[cum.length - 1] };
};
/** 90 km/sa ile geçerken dikey ivmenin yer çekimine oranı, 1 m aralıklarla; orta çizgide ve iki kenar şeridinde (en kötüsü) */
const bumps = (w) => { const L = line(w), Y = [[], [], []], hw = w[1] / 2 - 0.6; let k = 0; for (let s = 0; s <= L.len; s++) { while (k < L.cum.length - 2 && L.cum[k + 1] < s) k++; const t = (s - L.cum[k]) / (L.cum[k + 1] - L.cum[k] || 1), a = L.P[k], b = L.P[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; [0, -hw, hw].forEach((o, q) => Y[q].push(H(x - ((b[1] - a[1]) / l) * o, z + ((b[0] - a[0]) / l) * o))); }
  return Y[0].map((_, q) => (q < 5 || q > Y[0].length - 6 ? 0 : Math.max(...Y.map((y) => (Math.abs(y[q - 5] - 2 * y[q] + y[q + 5]) / 25) * (625 / 9.81))))); };
const rails = JSON.parse(fs.readFileSync(D + 'trams.json')).tracks, LIM = { 1: 1.8, 5: 3.2 }, fill = []; // tür → dayanılan en büyük sarsıntı; fill: dolgu yollar

/** iki güverte (köprü ya da dolgu) arasında kalan, toplamı 80 m'den kısa zemin parçaları: yol orada bir an yamaca oturup burkuluyordu (15 Temmuz Köprüsü'nün girişi). Döner: tümü dolgu olacak yolların numaraları */
function links() {
  const N = new Map(), out = new Set(), len = (w) => { const p = w[5]; let s = 0; for (let k = 2; k < p.length; k += 2) s += Math.hypot(p[k] - p[k - 2], p[k + 1] - p[k - 1]); return s; };
  R.ways.forEach((w, i) => { if (w[0] > 5) return; const p = w[5], n = p.length; for (const e of [0, 1]) { const a = e ? n - 2 : 0, x = p[a], z = p[a + 1]; let k = a, dx = 0, dz = 0; while (Math.hypot(dx, dz) < 8 && k + (e ? -2 : 2) >= 0 && k + (e ? -2 : 2) < n) { k += e ? -2 : 2; dx = p[k] - x; dz = p[k + 1] - z; } const l = Math.hypot(dx, dz) || 1, c = key(x, z); let L = N.get(c); if (!L) N.set(c, (L = [])); L.push({ w, i, e, d: [dx / l, dz / l] }); } });
  const on = (q) => { const L = N.get(key(...(q.e ? q.w[5].slice(0, 2) : q.w[5].slice(-2)))) || [], me = L.find((o) => o.i === q.i && o.e === 1 - q.e); let b = null, m = -0.85; for (const o of L) if (o !== me && o.i !== q.i) { const c = o.d[0] * me.d[0] + o.d[1] * me.d[1]; if (c < m) { m = c; b = o; } } return b; }; // yolun öbür ucundan düz devam eden yol
  for (const L of N.values()) for (const a of L) { if (a.w[4] !== 1) continue; let q = null, m = -0.85; for (const o of L) if (o !== a) { const c = o.d[0] * a.d[0] + o.d[1] * a.d[1]; if (c < m) { m = c; q = o; } } const chain = []; let s = 0; while (q && q.w[4] !== 1 && !q.w[7] && (s += len(q.w)) < 80 && chain.length < 8) { chain.push(q.i); q = on(q); } if (chain.length && q && q.w[4] === 1) for (const i of chain) out.add(i); }
  return out;
}

/** 1) sarsıntılı parçaları bulur, yolu orada böler: ilk parça yolun kendi numarasında kalır, öbürleri sona eklenir. grow: zeminle tutmayan dolgu uçları; dolgu oradan komşu yola doğru 60 m uzatılır. Döner: yeni dolgu yol sayısı */
function split(grow) {
  const parts = new Map(), link = links(); let count = 0;
  R.ways.forEach((w, i) => {
    if (link.has(i)) { parts.set(i, [{ a: 0, b: 1e9, worst: 0 }]); return; }
    if (w[4] === 1 || w[0] > 5 || w[7]) return; const B = bumps(w), lim = LIM[w[0]] || 1e9, len = B.length - 1, p = w[5], seg = [], out = [], put = (a, b, worst) => { if (a < 45) a = 0; if (len - b < 45) b = 1e9; const l = out[out.length - 1]; if (l && a - l.b < 45) { l.b = Math.max(l.b, b); l.worst = Math.max(l.worst, worst); } else out.push({ a, b, worst }); };
    if (Math.max(0, ...B) >= lim) B.forEach((b, s) => { if (b < 0.45) return; const l = seg[seg.length - 1]; if (l && s - l[1] < 70) l[1] = s; else seg.push([s, s]); });
    if (grow.has(key(p[0], p[1]))) put(0, 60, 0);
    for (const s of seg) { const worst = Math.max(...B.slice(s[0], s[1] + 1)); if (worst >= lim * 0.7) put(s[0] - 25, s[1] + 25, worst); }
    if (grow.has(key(p[p.length - 2], p[p.length - 1]))) put(len - 60, 1e9, 0);
    if (out.length) parts.set(i, out);
  });
  for (const [i, ps] of parts) {
    const w = R.ways[i], L = line(w), cuts = [0]; for (const p of ps) cuts.push(p.a, Math.min(p.b, L.len)); cuts.push(L.len); // 1e9: yolun sonuna kadar
    const at = (s) => { let k = 0; while (k < L.cum.length - 2 && L.cum[k + 1] <= s + 1e-6) k++; const t = Math.max(0, Math.min(1, (s - L.cum[k]) / (L.cum[k + 1] - L.cum[k] || 1))); return [L.P[k][0] + (L.P[k + 1][0] - L.P[k][0]) * t, L.P[k][1] + (L.P[k + 1][1] - L.P[k][1]) * t]; };
    let first = true;
    for (let q = 0; q + 1 < cuts.length; q++) {
      const a = cuts[q], b = cuts[q + 1], solid = q % 2 === 1; if (b - a < 1) continue;
      const pts = [at(a)]; L.P.forEach((p, k) => { if (L.cum[k] > a + 0.8 && L.cum[k] < b - 0.8) pts.push(p); }); pts.push(at(b)); if (a === 0) pts[0] = L.P[0]; if (b === L.len) pts[pts.length - 1] = L.P[L.P.length - 1];
      const n = [w[0], w[1], w[2], w[3], solid ? 1 : 0, pts.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]), 0], id = first ? i : R.ways.length; if (first) R.ways[i] = n; else { R.ways.push(n); if (R.names[i]) R.names[id] = R.names[i]; } first = false;
      if (solid) { n.push(0, 1); fill.push({ id, w: n, worst: ps[(q - 1) / 2].worst }); count++; }
    }
  }
  return count;
}

const foot = (x, z, w) => { const p = w[5], y = w[6]; let b = null; for (let k = 0; k + 3 < p.length; k += 2) { const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], t = Math.max(0, Math.min(1, ((x - p[k]) * dx + (z - p[k + 1]) * dz) / (dx * dx + dz * dz || 1e-6))), d = Math.hypot(x - p[k] - dx * t, z - p[k + 1] - dz * t); if (!b || d < b[0]) b = [d, y[k / 2] + (y[k / 2 + 1] - y[k / 2]) * t]; } return b; };
/** zemin yollarının uçları (yard: servis yollarının) */
const landEnds = (yard = false) => { const o = new Set(); for (const w of R.ways) if (w[4] !== 1 && (w[0] === 8) === yard) { const p = w[5]; o.add(key(p[0], p[1])); o.add(key(p[p.length - 2], p[p.length - 1])); } return o; };
/** 2) dolgu yolların yüksekliği: geniş yol önce; ona katılan kol, üst üste bindikleri yerde onun yüksekliğini alır */
function heights() {
  const ends = new Map(), decks = [], mine = new Set(fill.map((f) => f.w)), land = landEnds(), joint = new Map(); // joint: yalnız dolgu yolların buluştuğu uçlar; komşu noktalara bakarak düzleşir
  for (const w of R.ways) if (w[4] === 1 && w[6] && !mine.has(w)) { const p = w[5], y = w[6]; ends.set(key(p[0], p[1]), y[0]); ends.set(key(p[p.length - 2], p[p.length - 1]), y[y.length - 1]); if (w[0] !== 8) decks.push(w); }
  fill.sort((a, b) => b.w[1] - a.w[1] || a.id - b.id);
  for (const f of fill) { const p = f.w[5], n = p.length / 2; f.cum = [0]; for (let k = 1; k < n; k++) f.cum.push(f.cum[k - 1] + Math.hypot(p[2 * k] - p[2 * k - 2], p[2 * k + 1] - p[2 * k - 1])); f.len = f.cum[n - 1]; for (const k of [0, n - 1]) { const e = key(p[2 * k], p[2 * k + 1]); if (ends.has(e) || land.has(e)) continue; let l = joint.get(e); if (!l) joint.set(e, (l = [])); l.push([f, k, k ? n - 2 : 1]); } }
  for (let round = 0; round < 6; round++) {
    const done = decks.slice(); for (const f of fill) { solve(f, ends, done); done.push(f.w); }
    for (const [e, l] of joint) { let a = 0, b = 0; for (const [f, k, m] of l) { const c = 1 / Math.max(1, Math.abs(f.cum[k] - f.cum[m])); a += f.w[6][m] * c; b += c; } ends.set(e, a / b); }
  }
}
function solve(f, ends, done) {
  const p = f.w[5], cum = f.cum, len = f.len, n = cum.length, pin = new Array(n).fill(false), T = cum.map((_, k) => H(p[2 * k], p[2 * k + 1], h0));
  for (const k of [0, n - 1]) { const q = ends.get(key(p[2 * k], p[2 * k + 1])); if (q !== undefined) T[k] = q; pin[k] = true; }
  for (const o of done) { const a = o[5]; let far = true; for (let k = 0; k < a.length && far; k += 2) if (Math.abs(a[k] - p[0]) < len + 40 && Math.abs(a[k + 1] - p[1]) < len + 40) far = false; if (far) continue;
    for (let k = 1; k < n - 1; k++) { if (cum[k] < 11 || len - cum[k] < 11) continue; const q = foot(p[2 * k], p[2 * k + 1], o); if (q[0] < (o[1] + f.w[1]) / 2 - 0.4 && Math.abs(q[1] - T[k]) < 1.8) { T[k] = q[1]; pin[k] = true; } } }
  // yumuşatma: iki sabit nokta arasında eğriliği en az, zemine yakın bir çizgi (gevşetme)
  const Y = T.slice(), sm = T.map((_, k) => { let a = 0, b = 0; for (let q = 0; q < n; q++) { const e = Math.exp(-(((cum[q] - cum[k]) / (f.w[0] === 1 ? 22 : 14)) ** 2) / 2); a += T[q] * e; b += e; } return a / b; });
  for (let it = 0; it < 4000; it++) for (let k = 1; k < n - 1; k++) { if (pin[k]) continue; const a = k > 1 ? Y[k - 2] : 2 * Y[0] - Y[1], b = Y[k - 1], c = Y[k + 1], d = k < n - 2 ? Y[k + 2] : 2 * Y[n - 1] - Y[n - 2]; Y[k] += ((-a + 4 * b + 4 * c - d) / 6 - Y[k]) * 0.7 + (sm[k] - Y[k]) * 0.012; }
  for (let it = 0; it < 6; it++) { const c = (k, q) => { const m = 0.16 * Math.abs(cum[k] - cum[q]); Y[k] = Math.max(Y[q] - m, Math.min(Y[q] + m, Y[k])); }; for (let k = 1; k < n - 1; k++) c(k, k - 1); for (let k = n - 2; k > 0; k--) c(k, k + 1); } // hiçbir yerde %16'dan dik değil
  f.w[6] = Y.map((y) => Math.round(y * 100) / 100); f.note = `en çok ${Math.max(...Y.map((y, k) => Math.abs(y - T[k]))).toFixed(2)} m düzeldi, eğim %${(Math.max(...Y.map((y, k) => (k ? Math.abs(y - Y[k - 1]) / (cum[k] - cum[k - 1]) : 0))) * 100).toFixed(0)}`;
}

/** 3) zemin yolun altında kalsın; bunu sağlayan zeminler içinde ilk zemine en yakın olanı bulunur (Hildreth yöntemi: her koşulun biriken bir itme kuvveti var). Başka yolların geçtiği ağ noktaları daha az oynar.
 *  Zemin yoluna bağlanan uçta zemin yerinde kalır; oraya yaklaşırken yolun kenarlarında zeminin biraz yüksekte kalmasına izin verilir (yan yatık yerde iki yol başka türlü birleşemez) */
function lower() {
  const land = landEnds(), yard = landEnds(true), spots = fill.map((f) => [f.w[5][0], f.w[5][1], f.len + 40]), give = new Float32Array(N).fill(1), Q = []; h.set(h0);
  for (const w of R.ways) if (w[4] !== 1 && w[0] !== 8) { const p = w[5]; for (let k = 0; k < p.length; k += 2) for (const [q] of tri(p[k], p[k + 1])) give[q] = 0.35; }
  // soft: 0 = zemin en çok y olabilir; değilse zemin tam y olmalı (sayı küçüldükçe daha katı)
  const add = (x, z, y, soft = 0, end = null) => { const t = tri(x, z); let m = soft; for (const [k, w] of t) m += w * w * give[k]; Q.push({ t, y, m, l: 0, soft, end, at: end && key(x, z) }); };
  /** güverte ucunda zemin güverteyle aynı yükseklikte ve yol enine de düz olur (yamaçta yan yatık zeminle düz güverte arasında basamak kalıyordu) */
  const joint = (w, k, f) => { const p = w[5], q = k ? k - 2 : 2, dx = p[k] - p[q], dz = p[k + 1] - p[q + 1], l = Math.hypot(dx, dz) || 1; add(p[k], p[k + 1], w[6][k / 2], 0.01, f); for (const o of [-0.38, -0.2, 0.2, 0.38]) add(p[k] - (dz / l) * o * w[1], p[k + 1] + (dx / l) * o * w[1], w[6][k / 2] - 0.02, 0.05); };
  /** zemin, w yolunun (genişliğinin iki yanından m fazlasıyla) altında kalır. all değilse yalnız zemine yakın kesiminde */
  const cover = (w, m, f, all) => {
    const p = w[5], y = w[6], n = p.length, hw = w[1] / 2 + m, g0 = land.has(key(p[0], p[1])), g1 = land.has(key(p[n - 2], p[n - 1])); let s = 0, len = 0; for (let k = 2; k < n; k += 2) len += Math.hypot(p[k] - p[k - 2], p[k + 1] - p[k - 1]);
    for (const [on, k] of [[g0, 0], [g1, n - 2]]) if (on) joint(w, k, f); else if (yard.has(key(p[k], p[k + 1]))) add(p[k], p[k + 1], y[k / 2], 0.02);
    for (let k = 0; k + 3 < n; k += 2) { const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], l = Math.hypot(dx, dz) || 1, m = Math.max(1, Math.round(l / 1.7));
      for (let q = 0; q < m; q++) { const u = q / m, d = Math.min(g0 ? s + l * u : 99, g1 ? len - s - l * u : 99);
        for (let o = -hw; o <= hw + 0.01; o += hw / 4) { const x = p[k] + dx * u - (dz / l) * o, z = p[k + 1] + dz * u + (dx / l) * o, Y = y[k / 2] + (y[k / 2 + 1] - y[k / 2]) * u - 0.12 + (d < 9 ? (1 - d / 9) * (0.15 + 0.1 * Math.abs(o)) : 0); if (all || H(x, z, h0) > Y - 0.6) add(x, z, Y); } } s += l; }
  };
  for (const f of fill) cover(f.w, 1, f, true);
  for (const w of R.ways) if (w[8] && w[6] && !fill.some((f) => f.w === w)) { cover(w, 1, null, true); const p = w[5]; for (let k = 0; k < p.length; k += 2) spots.push([p[k], p[k + 1], 40]); } // önceki çalıştırmada yapılmış dolgu yollar
  // dolgudan yana ayrılan (ya da ona katılan) zemin yolu: ayrıldığı yerde zemin dolguyla aynı yükseklikte kalır
  for (const w of R.ways) if (w[4] !== 1 && w[0] <= 6) { const p = w[5]; for (const f of fill) { const a = f.w[5]; let near = false; for (let k = 0; k < p.length && !near; k += 2) if (Math.abs(p[k] - a[0]) < f.len + 60 && Math.abs(p[k + 1] - a[1]) < f.len + 60) near = true; if (!near) continue;
    for (const [x, z] of line(w).P) { const q = foot(x, z, f.w), e = q[0] - f.w[1] / 2; if (e > 0.2 && e < 4.5 && Math.abs(H(x, z, h0) - q[1]) < 1.4) add(x, z, q[1] - 0.14, 0.06); } } }
  // köprülerin yere yaklaşan kesiminde zemin güvertenin üstüne çıkmaz
  for (const w of R.ways) if (w[4] === 1 && w[6] && !w[8] && w[0] !== 8) { cover(w, 0.4, null, false); const p = w[5]; for (const k of [0, p.length - 2]) spots.push([p[k], p[k + 1], 40]); }
  // zemindeki tramvay rayı yerinden oynamaz
  for (const t of rails) for (let i = 0; i < t.y.length; i++) if (!(t.f[i] & 2)) { const x = t.p[2 * i] / 100, z = t.p[2 * i + 1] / 100; if (spots.some((q) => Math.abs(x - q[0]) < q[2] && Math.abs(z - q[1]) < q[2])) add(x, z, H(x, z, h0), 0.02); }
  const err = (q) => { let v = q.y; for (const [k, w] of q.t) v -= h[k] * w; return v; };
  for (let it = 0; it < 3000; it++) { let most = 0; for (const q of Q) { const e = err(q); let l = q.l + (e - q.soft * q.l) / q.m; if (!q.soft) l = Math.min(0, l); const d = l - q.l; if (Math.abs(d) < 1e-5) continue; q.l = l; most = Math.max(most, Math.abs(d)); for (const [k, w] of q.t) h[k] += d * w * give[k]; } if (most < 0.0005) break; }
  const bad = Q.filter((q) => q.end && Math.abs(err(q)) > 0.15), over = Q.reduce((m, q) => (q.soft ? m : Math.max(m, -err(q))), 0); note = `yolu aşan zemin en çok ${(over - 0.12).toFixed(2)} m, tutmayan uç: ${bad.map((q) => `${q.end.id} ${err(q).toFixed(2)} m`).join(' · ') || 'yok'}`;
  return new Set(bad.map((q) => q.at));
}

// indirilen zemin komşu bir yolu sarsıntılı yaparsa o da dolguya katılır; hepsi ilk zeminden yeniden çözülür
let note = ''; for (let round = 0, grow = new Set(); round < 9 && split(grow); round++) { heights(); grow = lower(); }
if (fill.length) {
  let ch = 0, dn = 0; for (let i = 0; i < N; i++) { const d = h[i] - h0[i]; if (Math.abs(d) < 0.02) continue; ch++; dn = Math.min(dn, d); gb.writeInt16LE(Math.round(h[i] * 100), i * 2); }
  for (const f of fill) console.log(`dolgu yol ${f.id} tür ${f.w[0]} ${f.len.toFixed(0)} m · sarsıntı ${f.worst.toFixed(1)} · ${f.note} · ${R.names[f.id] || ''} (${f.w[5][0]}, ${f.w[5][1]})`);
  fs.writeFileSync(D + 'roads.json', JSON.stringify(R)); fs.writeFileSync(D + 'ground.bin', gb); console.log(`${fill.length} dolgu yol; zeminde ${ch} nokta değişti (en çok ${(-dn).toFixed(1)} m indi), ${note}`);
} else console.log('sarsıntılı ana yol yok');
