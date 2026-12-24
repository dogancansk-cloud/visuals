// Boğaz Köprüsü (15 Temmuz Şehitler, 1973) ve Fatih Sultan Mehmet Köprüsü'nün haritaya giren batı ucu (1988; tabliye, denizin haritadan taşan çıkıntısının kenarında biter: meta.ek).
// Eksen, kule yerleri ve tabliye uçları OSM taban çizgisinden: ana açıklık 1077 m, yan açıklıklar 215 ve 256 m, genişlik 33 m, kuleler 165 m.
// Yan açıklıklar halata asılı değildir, ayaklar üstünde durur. Bağlanan viyadüğün ve yolun kotu tools/ust_ayar.json'daki değerlerle aynıdır.
import { makeKit } from './kit.js?v=20261224e';
export const BOGAZ = { A: [4174, -3038], B: [5135, -1823], kule: [215.5, 1293] }, FSM = { ox: 6382, oz: -7463.6, ux: 0.998, uz: -0.0641 };
const cubuk = (T, p, q, r, k) => {            // iki nokta arasında kare kesitli çubuk (halat, askı, dikme)
  const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d) || 1, a = d.map((x) => x / L), y = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  let s = [a[1] * y[2] - a[2] * y[1], a[2] * y[0] - a[0] * y[2], a[0] * y[1] - a[1] * y[0]]; const m = Math.hypot(...s); s = s.map((x) => (x / m) * r); const t = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]];
  const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [s[0] * i + t[0] * j, s[1] * i + t[1] * j, s[2] * i + t[2] * j]), ek = (P, o) => [P[0] + o[0], P[1] + o[1], P[2] + o[2]];
  for (let i = 0; i < 4; i++) { const o = c[i], n = c[(i + 1) % 4]; T.quad(ek(p, o), ek(q, o), ek(q, n), ek(p, n), k, [o[0] + n[0], o[1] + n[1], o[2] + n[2]]); }
};
function asma(T, zemin, o) {
  const { K, quad, box } = T, S = K(196, 200, 206), S2 = K(170, 175, 182), ASF = K(94, 96, 102), YUR = K(168, 166, 160), KOR = K(150, 156, 164), BET = K(168, 164, 156), CIZ = K(222, 220, 210);
  const { s0, s1, yd, W, R, adim, kule, bacak, tepe, kiris, halat, ana, ucW, ucE } = o, n = Math.round((s1 - s0) / adim), D = 3;
  for (let i = 0; i < n; i++) {                // tabliye: kapalı kutu kesit (altı dar), yol, orta refüj, iki yanda yürüme yolu ve korkuluk
    const a = s0 + ((s1 - s0) * i) / n, b = s0 + ((s1 - s0) * (i + 1)) / n, ya = yd(a), yb = yd(b), P = (s, y, dy, v) => [s, y + dy, v], B = W * 0.7;
    quad(P(a, ya, 0, -R), P(b, yb, 0, -R), P(b, yb, 0, R), P(a, ya, 0, R), ASF, [0, 1, 0]); quad(P(a, ya, 0.06, -0.35), P(b, yb, 0.06, -0.35), P(b, yb, 0.06, 0.35), P(a, ya, 0.06, 0.35), CIZ, [0, 1, 0]);
    quad(P(a, ya, -D, -B), P(b, yb, -D, -B), P(b, yb, -D, B), P(a, ya, -D, B), S2, [0, -1, 0]);
    for (const g of [-1, 1]) {
      quad(P(a, ya, 0.12, g * R), P(b, yb, 0.12, g * R), P(b, yb, 0.12, g * W), P(a, ya, 0.12, g * W), YUR, [0, 1, 0]); quad(P(a, ya, 0.12, g * W), P(b, yb, 0.12, g * W), P(b, yb, -0.9, g * W), P(a, ya, -0.9, g * W), S, [0, 0, g]);
      quad(P(a, ya, -0.9, g * W), P(b, yb, -0.9, g * W), P(b, yb, -D, g * B), P(a, ya, -D, g * B), S2, [0, -1, g]); for (const n1 of [1, -1]) { quad(P(a, ya, 0.12, g * (W - 0.15)), P(b, yb, 0.12, g * (W - 0.15)), P(b, yb, 1.3, g * (W - 0.15)), P(a, ya, 1.3, g * (W - 0.15)), KOR, [0, 0, g * n1]); quad(P(a, ya, 0.1, g * R), P(b, yb, 0.1, g * R), P(b, yb, 0.85, g * R), P(a, ya, 0.85, g * R), YUR, [0, 0, g * n1]); }
    }
  }
  for (const s of [s0, s1]) quad([s, yd(s) - D, -W * 0.7], [s, yd(s) - D, W * 0.7], [s, yd(s), W], [s, yd(s), -W], S2, [s === s0 ? -1 : 1, 0, 0]);
  const [bu, bv] = bacak, ayr = (y, y0) => o.ayrik + (o.ayrikT - o.ayrik) * Math.max(0, Math.min(1, (y - y0) / (tepe - y0)));        // bacaklar yukarı doğru hafifçe birbirine yaklaşır ve incelir
  for (const s of kule) {
    const g = zemin(s, 0), y0 = Math.max(g, 0) - 1;
    for (const q of [-1, 1]) {
      box(s - bu - 2, s + bu + 2, Math.min(zemin(s, q * o.ayrik), 0) - 4, Math.max(zemin(s, q * o.ayrik), 0) + 3.5, q * o.ayrik - bv - 2, q * o.ayrik + bv + 2, BET, 'b');
      const N = 6; for (let i = 0; i < N; i++) { const a = y0 + ((tepe - y0) * i) / N, b = y0 + ((tepe - y0) * (i + 1)) / N, ka = 1 - (0.22 * i) / N, kb = 1 - (0.22 * (i + 1)) / N, va = q * ayr(a, y0), vb = q * ayr(b, y0), A = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let j = 0; j < 4; j++) { const p = A[j], r = A[(j + 1) % 4]; quad([s + p[0] * bu * ka, a, va + p[1] * bv * ka], [s + r[0] * bu * ka, a, va + r[1] * bv * ka], [s + r[0] * bu * kb, b, vb + r[1] * bv * kb], [s + p[0] * bu * kb, b, vb + p[1] * bv * kb], S, [p[0] + r[0], 0, p[1] + r[1]]); } }
      box(s - bu, s + bu, tepe - 0.2, tepe + 1.6, q * o.ayrikT - bv, q * o.ayrikT + bv, S2, 'b');
    }
    for (const y of kiris) { const Y = y < 0 ? yd(s) + y : y, w = ayr(Y, y0); box(s - bu * 0.72, s + bu * 0.72, Y - 2.4, Y + 2.4, -w, w, S, ''); }
  }
  for (const q of [-1, 1]) {
    const v = q * halat, C = (s) => { const [a, b, lo] = ana, t = (2 * (s - a)) / (b - a) - 1; return lo + (tepe - lo) * t * t; }, bas = kule[0], son = o.kesik ?? kule[1], N = Math.max(4, Math.round((son - bas) / 27));
    for (let i = 0; i < N; i++) { const a = bas + ((son - bas) * i) / N, b = bas + ((son - bas) * (i + 1)) / N; cubuk(T, [a, C(a), v], [b, C(b), v], 0.5, S); }
    const m = Math.round((son - bas) / 18); for (let i = 1; i < m; i++) { const s = bas + ((son - bas) * i) / m, y = C(s), d = yd(s); if (y - d > 2.5) cubuk(T, [s, d, v], [s, y, v], 0.12, S); }
    if (ucW !== undefined) cubuk(T, [kule[0], tepe, v], [ucW, zemin(ucW, v) + 2, v], 0.5, S); if (ucE !== undefined) cubuk(T, [kule[1], tepe, v], [ucE, zemin(ucE, v) + 2, v], 0.5, S);
  }
  for (const s of o.ayak || []) { const g = zemin(s, 0) - 1.5, y = yd(s) - D; for (const q of [-1, 1]) box(s - 1.3, s + 1.3, g, y - 1.6, q * W * 0.5 - 1.6, q * W * 0.5 + 1.6, BET, 'bt'); box(s - 1.6, s + 1.6, y - 1.8, y, -W * 0.62, W * 0.62, BET, ''); }
}
export function buildBogaz(THREE, ground) {
  const { A, B, kule } = BOGAZ, L = Math.hypot(B[0] - A[0], B[1] - A[1]), F = { ox: A[0], oz: A[1], ux: (B[0] - A[0]) / L, uz: (B[1] - A[1]) / L, y0: 0 }, T = makeKit(F), z = (s, v) => ground(F.ox + F.ux * s - F.uz * v, F.oz + F.uz * s + F.ux * v), [a, b] = kule;
  const yd = (s) => { if (s < a) return 54 + (60 * s) / (10 * a); if (s > b) return 59 - (12 * (s - b)) / (L - b); const t = (s - a) / (b - a); return 60 - t + 28 * t * (1 - t); };      // tabliye üstü: uçlarda 54 / 47 m, kulelerde 60 / 59, ortada ≈ 66,5
  asma(T, z, { s0: 0, s1: L, yd, W: 16.7, R: 14, adim: 16, kule, bacak: [3.5, 2.6], ayrik: 19.4, ayrikT: 17, tepe: 165, kiris: [-7, 112, 161], halat: 16.9, ana: [a, b, 70.5], ucW: -28, ucE: L + 32, ayak: [38, 82, 126, 170, 1340, 1385, 1430, 1475, 1515] });
  const T2 = makeKit({ ...FSM, y0: 0 }), z2 = (s, v) => ground(Math.min(6499, FSM.ox + FSM.ux * s - FSM.uz * v), FSM.oz + FSM.uz * s + FSM.ux * v), y2 = (s) => 64 + s * 0.013;
  asma(T2, z2, { s0: -40, s1: 317, yd: y2, W: 19.6, R: 17.6, adim: 16, kule: [0], bacak: [2.7, 2.5], ayrik: 22.6, ayrikT: 21, tepe: 158, kiris: [-6, 154], halat: 20, ana: [0, 1090, 69], kesik: 317, ucW: -190 });
  const g1 = T.geometry(THREE), g2 = T2.geometry(THREE), g = new THREE.BufferGeometry();
  for (const k of ['position', 'color']) { const p = g1.attributes[k].array, q = g2.attributes[k].array, r = new Float32Array(p.length + q.length); r.set(p); r.set(q, p.length); g.setAttribute(k, new THREE.BufferAttribute(r, 3)); }
  return g;
}
