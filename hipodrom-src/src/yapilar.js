import * as THREE from 'three';
import { O } from './olcu.js';
import { R, ton, yeniOr, orBas, kemerEkle, bayrakEkle, sutunGeo } from './dunya.js';
import { yerM } from './spina.js';

// Kathisma (imparator locası, doğu tribünün ortasında) ve carceres (kuzey uçtaki çıkış kapıları, üstünde yaldızlı dört at).
const kt = f => ton(R.tas, f), km = f => ton(R.mermer, f);

/** Dört yöne eğimli kiremit çatı. */
function cati(o, x, y, z, wx, wz, h, s = 0.4) {
  const ax = wx / 2 + s, az = wz / 2 + s, k0 = ton(R.kiremit, 0.92), k1 = ton(R.kiremit, 1.06), uzunX = wx >= wz, r = Math.abs(ax - az), eg = Math.hypot(h, uzunX ? az : ax);
  const A = [x - ax, y, z - az], B = [x + ax, y, z - az], C = [x + ax, y, z + az], D = [x - ax, y, z + az];
  const M0 = uzunX ? [x - r, y + h, z] : [x, y + h, z - r], M1 = uzunX ? [x + r, y + h, z] : [x, y + h, z + r];
  const yuz = (p, q, m1, m0, n) => { const L = Math.hypot(q[0] - p[0], q[2] - p[2]); o.kir.dort(p, q, m1, m0, [k0, k0, k1, k1], n, [[0, 0], [L, 0], [L, eg], [0, eg]]); };
  if (uzunX) { yuz(A, B, M1, M0, [0, 1, -1]); yuz(C, D, M0, M1, [0, 1, 1]); yuz(B, C, M1, M1, [1, 1, 0]); yuz(D, A, M0, M0, [-1, 1, 0]); }
  else { yuz(B, C, M1, M0, [1, 1, 0]); yuz(D, A, M0, M1, [-1, 1, 0]); yuz(A, B, M0, M0, [0, 1, -1]); yuz(C, D, M1, M1, [0, 1, 1]); }
  o.ah.dort(A, B, C, D, ton(R.ahsap, 0.6), [0, -1, 0]);
}

export function kathismaKur(mal, H) {
  const grup = new THREE.Group(); grup.name = 'kathisma'; const o = yeniOr();
  const x0 = O.YAR, zc = O.KATZ, g = O.KATG, X = d => x0 + d, bati = [-1, 0, 0];
  const D1 = 7.2, YS = 7.0, YL = O.TEPE + 0.2, DA = O.DER + O.GAL + 0.3, st = (z, d = 0) => ({ x: X(d), z, nx: 1, nz: 0 });
  // stama: öndeki alçak blok (sancakların ve muhafızların yeri)
  o.tas.kutu(X((D1 - 0.25) / 2), YS / 2, zc, D1 + 0.25, YS, 2 * g, kt(0.95), { alt: 0.8 });
  o.mer.kutu(X(-0.33), YS - 0.18, zc, 0.36, 0.36, 2 * g + 0.2, km(1.04), { alt: 0.85 });
  o.mer.kutu(X(-0.12), YS + 0.48, zc, 0.24, 0.96, 2 * g, km(1.0), { alt: 0.85 });
  const adim = (2 * g - 1.0) / 5;
  for (let i = 0; i < 6; i++) o.mer.kutu(X(-0.36), YS / 2 - 0.2, zc - g + 0.5 + i * adim, 0.26, YS - 0.4, 0.62, km(1.0), { alt: 0.8 });
  const N = (s, h, d) => [X(-0.25) - d, h, zc + s];
  kemerEkle(o, N, bati, 1.25, 2.5, { d: 0.02 });
  o.bro.dort(N(-1.15, 0, 0.05), N(1.15, 0, 0.05), N(1.15, 2.7, 0.05), N(-1.15, 2.7, 0.05), ton(R.bronz, 0.8), bati);
  for (const i of [0, 1, 3, 4]) bayrakEkle(o.bay, st(zc - g + 0.5 + (i + 0.5) * adim, -0.25), -0.07, YS - 0.7, 2.3, 3.7, R.mor, { amblemUst: 0.55 });
  for (const s of [-1, 1]) {
    o.ah.torna(X(1.2), YS, zc + s * 4.2, [[0.05, 0], [0.04, 4.4]], ton(R.ahsap, 1.0), 6); o.alt.kure(X(1.2), YS + 4.5, zc + s * 4.2, 0.12, R.altin, 8);
    bayrakEkle(o.bay, st(zc + s * 4.2, 1.2), -0.08, YS + 4.2, 1.2, 1.6, R.kizil, { amblemUst: 0.1 });
  }
  // ana blok ve loca
  o.tas.kutu(X((D1 + DA) / 2), (YS + YL) / 2, zc, DA - D1, YL - YS, 2 * g, kt(0.98), { alt: 0.86 });
  for (const s of [-5.6, 0, 5.6]) kemerEkle(o, (q, h, d) => [X(D1) - d, YS + 1.2 + h, zc + s + q], bati, 0.95, 2.6, { d: 0.02 });
  o.mer.kutu(X(D1 - 0.1), YL - 0.2, zc, 0.5, 0.4, 2 * g + 0.2, km(1.04), { alt: 0.85 });
  o.mer.kutu(X(D1 + 0.05), YL + 0.5, zc, 0.22, 1.0, 2 * g - 6.6, km(1.0));
  bayrakEkle(o.bay, st(zc, D1), -0.2, YL + 1.02, 7.5, 2.6, R.mor, { amblemUst: -99, esnek: 0.35 });
  for (const s of [-1, 1]) {
    const z = zc + s * (g - 1.7);
    o.tas.kutu(X(D1 + 1.7), 12.6, z, 3.4, 25.2, 3.4, kt(0.97), { alt: 0.8 });
    o.mer.kutu(X(D1 + 1.7), 25.3, z, 3.8, 0.3, 3.8, km(1.03), { alt: 0.85 });
    cati(o, X(D1 + 1.7), 25.45, z, 3.4, 3.4, 2.0, 0.3);
    kemerEkle(o, (q, h, d) => [X(D1) - d, 19.5 + h, z + q], bati, 0.55, 1.6, { d: 0.02 });
  }
  const sg = sutunGeo(5.0, 0.30), MOR = [0.62, 0.17, 0.30], w = g - 3.4, ya = YL + 5.8, xa = X(D1 + 0.1), xb = X(DA);
  for (let i = 0; i < 6; i++) o.mer.ekle(sg, yerM(X(D1 + 0.6), YL, zc - (g - 4.0) + i * 2 * (g - 4.0) / 5), MOR);            // somaki sütunlar
  o.mer.kutu(X(D1 + 0.6), YL + 5.4, zc, 1.0, 0.8, 2 * g - 6.8, km(1.03), { alt: 0.85 });
  o.mer.dort([xa, ya, zc - w], [xa, ya, zc + w], [xa, ya + 2.6, zc], [xa, ya + 2.6, zc], [km(0.9), km(0.9), km(1.04), km(1.04)], bati);
  o.alt.kure(xa - 0.05, ya + 1.0, zc, 0.55, R.altin, 12, { sy: 1 });
  const kr = [ton(R.kiremit, 0.92), ton(R.kiremit, 0.92), ton(R.kiremit, 1.06), ton(R.kiremit, 1.06)], Lx = xb - xa + 0.3, eg = Math.hypot(2.7, w + 0.3), uv = [[0, 0], [Lx, 0], [Lx, eg], [0, eg]];
  o.kir.dort([xa - 0.3, ya, zc - w - 0.3], [xb, ya, zc - w - 0.3], [xb, ya + 2.7, zc], [xa - 0.3, ya + 2.7, zc], kr, [0, 1, -1], uv);
  o.kir.dort([xa - 0.3, ya, zc + w + 0.3], [xb, ya, zc + w + 0.3], [xb, ya + 2.7, zc], [xa - 0.3, ya + 2.7, zc], kr, [0, 1, 1], uv);
  o.tas.kutu(X((D1 + 6 + DA) / 2), YL + 2.9, zc, DA - D1 - 6, 5.8, 2 * g - 6.8, kt(0.9), { alt: 0.8 });
  bayrakEkle(o.bay, st(zc, D1 + 6), -0.06, YL + 5.3, 4.4, 4.6, ton(R.mor, 0.9), { amblemUst: 0.1, esnek: 0.2 });
  for (const s of [-1, 1]) bayrakEkle(o.bay, st(zc + s * 5.0, D1 + 6), -0.06, YL + 5.3, 3.6, 4.6, ton(R.kizil, 0.8), { amblemUst: -99, esnek: 0.2 });
  const kisi = (z, renk, s = 1.05, dx = 1.3) => o.mer.ekle(H.Toga, yerM(X(D1 + dx), YL, z, -Math.PI / 2, s), renk);
  kisi(zc, [0.46, 0.10, 0.38], 1.12, 1.0); kisi(zc - 1.6, [0.92, 0.86, 0.72]); kisi(zc + 1.7, [0.86, 0.74, 0.46]); kisi(zc - 3.6, [0.60, 0.13, 0.10], 1.0, 1.6); kisi(zc + 3.9, [0.92, 0.88, 0.78], 1.0, 1.6);
  orBas(grup, o, mal, 'kathisma');
  return grup;
}

export function carceresKur(mal, H) {
  const grup = new THREE.Group(); grup.name = 'carceres'; const o = yeniOr();
  const z0 = O.ZK, D = 10, h = 9.2, guney = [0, 0, 1], zm = z0 - D / 2;
  o.tas.kutu(0, h / 2, zm, 2 * O.YAR, h, D, kt(0.96), { alt: 0.8 });
  o.mer.kutu(0, h + 0.2, zm, 2 * O.YAR + 0.4, 0.4, D + 0.7, km(1.04), { alt: 0.85 });
  o.mer.kutu(0, h + 0.85, z0 + 0.1, 2 * O.YAR, 0.9, 0.24, km(1.0), { alt: 0.85 });
  o.mer.kutu(0, 7.95, z0 + 0.22, 2 * O.YAR, 0.5, 0.5, km(1.02), { alt: 0.85 });
  for (let i = 0; i < 12; i++) {                                                   // on iki çıkış gözü
    const cx = (i < 6 ? -1 : 1) * (7 + 6 * (i % 6)), Nf = (s, hh, d) => [cx + s, hh, z0 + d];
    kemerEkle(o, Nf, guney, 1.9, 3.3, { d: 0.02 });
    for (let j = 0; j < 6; j++) { const s0 = -1.8 + j * 0.6; o.ah.dort(Nf(s0, 0, 0.06), Nf(s0 + 0.56, 0, 0.06), Nf(s0 + 0.56, 3.1, 0.06), Nf(s0, 3.1, 0.06), ton(R.ahsap, j % 2 ? 0.95 : 1.15), guney); }
    o.ah.dort(Nf(-1.85, 1.9, 0.09), Nf(1.85, 1.9, 0.09), Nf(1.85, 2.15, 0.09), Nf(-1.85, 2.15, 0.09), ton(R.ahsap, 0.6), guney);
  }
  for (let j = 0; j < 14; j++) {                                                   // gözler arasında yarım sütunlar
    const x = (j < 7 ? -1 : 1) * (4 + 6 * (j % 7));
    o.mer.torna(x, 0, z0 + 0.1, [[0.40, 0], [0.42, 0.15], [0.34, 0.30], [0.33, 3.5], [0.29, 7.0], [0.42, 7.3], [0.44, 7.45]], km(1.0), 10, { duz: false });
    o.mer.kutu(x, 7.57, z0 + 0.1, 1.0, 0.24, 1.0, km(1.03), { alt: 0.85 });
  }
  // orta kule ve üstünde yaldızlı dört at
  o.tas.kutu(0, 8.0, zm, 9.4, 16.0, D + 1.4, kt(0.98), { alt: 0.8 });
  const Nk = (s, hh, d) => [s, hh, z0 + 0.7 + d];
  kemerEkle(o, Nk, guney, 2.5, 5.2, { d: 0.02 });
  for (let j = 0; j < 8; j++) { const s0 = -2.4 + j * 0.6; o.ah.dort(Nk(s0, 0, 0.06), Nk(s0 + 0.56, 0, 0.06), Nk(s0 + 0.56, 4.8, 0.06), Nk(s0, 4.8, 0.06), ton(R.ahsap, j % 2 ? 0.95 : 1.15), guney); }
  o.mer.kutu(0, 16.2, zm, 9.9, 0.4, D + 1.9, km(1.04), { alt: 0.85 });
  o.mer.kutu(0, 16.6, zm + 0.4, 7.4, 0.4, 5.6, km(1.0), { alt: 0.85 });
  for (let i = 0; i < 4; i++) o.alt.ekle(H.At, yerM(-2.1 + i * 1.4, 16.8, zm + 0.2, 0, 1.3), ton(R.altin, 1.2));
  // uç kuleler: tribünlerin kuzey ucunu kapatır
  const DT = O.DER + O.GAL + 0.6;
  for (const s of [-1, 1]) {
    const cx = s * (O.YAR - 0.2 + DT / 2 + 0.1);
    o.tas.kutu(cx, 11.6, z0 - 5.6, DT + 0.2, 23.2, 12.4, kt(0.97), { alt: 0.8 });
    o.mer.kutu(cx, 23.4, z0 - 5.6, DT + 0.8, 0.4, 13.0, km(1.04), { alt: 0.85 });
    cati(o, cx, 23.6, z0 - 5.6, DT + 0.2, 12.4, 3.2, 0.5);
    for (const q of [-5.5, 0, 5.5]) kemerEkle(o, (a, hh, d) => [cx + q + a, 13.5 + hh, z0 + 0.6 + d], guney, 0.9, 2.6, { d: 0.02 });
    bayrakEkle(o.bay, { x: cx, z: z0 + 0.6, nx: 0, nz: -1 }, -0.08, 11.5, 3.0, 6.0, R.kizil, { amblemUst: 0.6 });
  }
  orBas(grup, o, mal, 'carceres');
  return grup;
}
