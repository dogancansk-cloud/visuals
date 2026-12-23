// Selâtin camileri: Sultanahmet, Süleymaniye, Yeni Cami. Yerleşim (kubbe merkezi, minareler, avlu) eski modelden ölçüldü; biçim ve renk fotoğraflardan.
// Yerel eksen: +v kıble (mihrap), −v avlu; orijin ana kubbenin merkezi; y0 zemin.
import { makeKit } from '../../istanbul3d-v2/src/kit.js';
import { usta, avlu } from '../../istanbul3d-v2/src/usta.js';
const PI = Math.PI;
// a: ana kubbe yarıçapı, H: kubbe tepesi, hol: [u0,u1,v0,v1], hh: harim duvarı, yan: yarım kubbeli yönler ('+v','-v','+u','-u'); ötekilerde kemerli alınlık
function selatin(U, o) {
  const { C, K, box, faces, wq, band, quad, tas, pencere, dikme, kubbe, yarim, kasnak, kulecik, torna, archPane, revak, alem, ton, FP } = U, { a, H, hol, hh, yan, sk = 7, kos = 4.6, nk = 28, k = C.TAS } = o, [u0, u1, v0, v1] = hol, b = a + 1.1, yk = H * 0.735, yd = yk + H * 0.1;
  // harim duvarları
  faces(...hol).forEach((f, i) => {
    wq(f, 0, f.L, -sk, 0.8, 0.3, C.TAS2); tas(f, 0, f.L, 0.8, hh, k); band(f, 0, f.L, hh - 0.7, hh, 0.45, C.SIL);
    if (i === 1) return;                                                                       // avlu yönü: son cemaat yeri önünde
    if (i === 0) { const n = Math.round(f.L / 5); dikme(f, 1, f.L - 1, n, 0.75, 1.8, 4.2, { k: C.GOLGE }); pencere(f, 1, f.L - 1, n, 0.7, 6, 8); pencere(f, 1, f.L - 1, n, 0.7, 10.6, 12.8); for (let j = 1; j < n; j += 2) { const s = 1 + ((f.L - 2) * j) / n; band(f, s - 0.7, s + 0.7, 0.8, hh - 1.8, 1.3, C.TAS); } return; }
    // iki yan: iki katlı dış galeri
    const m = o.gal ?? 9, s0 = f.L * 0.16, s1 = f.L * 0.84; dikme(f, 1, s0 - 0.5, 2, 0.7, 1.8, 4, { k: C.GOLGE }); dikme(f, s1 + 0.5, f.L - 1, 2, 0.7, 1.8, 4, { k: C.GOLGE }); pencere(f, 1, s0 - 0.5, 2, 0.65, 6.2, 8.4); pencere(f, s1 + 0.5, f.L - 1, 2, 0.65, 6.2, 8.4);
    const g = { o: [f.o[0] + f.n[0] * 3.2, f.o[1] + f.n[1] * 3.2], d: f.d, n: f.n }; revak(g, s0, s1, m, { ys: 3.2, yt: 5.8, r: 0.24, kn: 6 }); revak(g, s0, s1, m * 2, { y0: 5.8, ys: 8, yt: 10, r: 0.16, kn: 6, iki: false }); band(g, s0, s1, 5.6, 6, 0.15, C.SIL);
    const q = (s, t, y) => FP(f, s, y, t); quad(q(s0, 3.7, 10), q(s1, 3.7, 10), q(s1, 0, 11.4), q(s0, 0, 11.4), C.KURSUN, [f.n[0], 2, f.n[1]]); quad(q(s0, 3.7, 10), q(s1, 3.7, 10), q(s1, 0, 10), q(s0, 0, 10), C.TAS2, [0, -1, 0]); quad(q(s0, 3.2, 5.8), q(s1, 3.2, 5.8), q(s1, 0, 5.8), q(s0, 0, 5.8), C.TAS2, [0, -1, 0]);
    wq(f, s0, s1, 0.8, 5.6, 0.05, ton(C.TAS2, 0.72)); wq(f, s0, s1, 6, 10, 0.05, ton(C.TAS2, 0.72)); dikme(f, s0, s1, m, 0.6, 1.4, 3.4, { k: C.GOLGE, sv: 0, t: 0.1 }); dikme(f, s0, s1, m, 0.6, 7, 9, { k: C.GOLGE, sv: 0, t: 0.1 });
    for (const s of [s0, s1]) { const e = s === s0 ? -1 : 1; quad(q(s, 0, -sk), q(s, 3.2, -sk), q(s, 3.2, 10), q(s, 0, 11.4), C.TAS, [f.d[0] * e, 0, f.d[1] * e]); } wq(g, s0, s1, -sk, 0.05, 0.05, C.TAS2);
    pencere(f, s0, s1, m, 0.7, 12.4, 13.8);
  });
  box(u0, u1, hh - 0.05, hh, v0, v1, C.KURSUN2, 'bnswe');
  // köşe kubbeleri
  const ku = (u1 - b) / 2 + b - 0.4, kv0 = (v0 + -b) / 2 + 0.2, kv1 = (v1 + b) / 2 - 0.2;
  if (kos) for (const u of [-ku, ku]) for (const v of [kv0, kv1]) { kasnak(u, v, kos + 0.2, hh, hh + 1.9, 12, { hw: 0.45, yp: hh + 0.35, ys: hh + 1.05, sil: 0.2 }); kubbe(u, v, kos, hh + 1.9, { n: 20, m: 5, sy: 0.66, al: 4 }); }
  // orta kare ve büyük kubbe
  for (const f of faces(-b, b, -b, b)) { tas(f, 0, f.L, hh, yk, k); band(f, 0, f.L, yk - 0.5, yk, 0.3, C.SIL); }
  box(-b, b, yk - 0.05, yk + 0.02, -b, b, C.KURSUN2, 'bnswe');
  kasnak(0, 0, a + 0.35, yk, yd, nk, { hw: 0.72, yp: yk + 0.7, ys: yk + (yd - yk) * 0.62, k: o.kk || C.KULAH, kp: C.KAFES, pay: 0.8, kpay: o.kk || C.KULAH, sil: 0.3 }); kubbe(0, 0, a, yd, { n: 36, m: 7, sy: (H - yd) / a, al: o.al ?? 5.4, sac: 0.5 });
  // dört ana ayağın ağırlık kuleleri ve basamaklı payandalar
  const w = b + a * 0.1; for (const u of [-w, w]) for (const v of [-w, w]) { kulecik(u, v, a * 0.29, hh, yk + a * 0.18, { al: 2.4 }); }
  // yönler
  const Y = { '+u': 0, '+v': PI / 2, '-u': PI, '-v': -PI / 2 };
  for (const yon in Y) {
    const t = Y[yon], c = Math.cos(t), s = Math.sin(t), P = (d, e) => [c * d - s * e, s * d + c * e], son = Math.abs(c) > 0.5 ? (c > 0 ? u1 : -u0) : (s > 0 ? v1 : -v0);
    if (yan.includes(yon)) {
      const r = a * 0.985, yy = yk - r * 0.6 - 0.4, y1 = yy - H * 0.085, [cu, cv] = P(b - 0.2, 0); kasnak(cu, cv, r, y1, yy, o.ny || 13, { a0: t - PI / 2, a1: t + PI / 2, hw: 0.75, yp: y1 + 0.7, ys: y1 + (yy - y1) * 0.6, k, sil: 0.3 }); yarim(cu, cv, r - 0.1, yy, t, { n: 16, m: 5, sy: 0.6, sac: 0.4 });
      // eksedralar
      const re = a * 0.44, y2 = y1 - re * 0.12, y3 = Math.max(hh, y2 - H * 0.075); for (const e of o.eks || [-1, 0, 1]) { const ta = t + e * 0.98, [eu, ev] = [cu + Math.cos(ta) * (r - re * 0.42), cv + Math.sin(ta) * (r - re * 0.42)]; kasnak(eu, ev, re, hh, y2, 7, { a0: ta - PI / 2, a1: ta + PI / 2, hw: 0.6, yp: y3 + 0.5, ys: y3 + (y2 - y3) * 0.58, k, sil: 0.25 }); yarim(eu, ev, re - 0.1, y2, ta, { n: 10, m: 4, sy: 0.55, sac: 0.35 }); }
      torna(cu, cv, [[r, hh], [r, y1]], k, 13, { a0: t - PI / 2, a1: t + PI / 2 });
      // yarım kubbeyi iki yandan tutan yuvarlak kuleler
      for (const e of [-1, 1]) { const [tu, tv] = P(Math.min(son - 3, b + r * 0.86), e * (b + a * 0.12)); kulecik(tu, tv, a * 0.19, hh, yk - H * 0.1, { n: 12, al: 1.2 }); const f = { o: P(b, e * (b + a * 0.12) - 0.9), d: [-s, c], n: [c, s] }; for (let i = 0; i < 4; i++) { const d0 = (r * 0.8 * i) / 4, d1 = (r * 0.8 * (i + 1)) / 4, yt = yk - 2.2 - (i * H * 0.13) / 4; const A = P(b + d0, e * (b + a * 0.12) - 0.8), B = P(b + d1, e * (b + a * 0.12) + 0.8); box(Math.min(A[0], B[0]), Math.max(A[0], B[0]), hh, yt, Math.min(A[1], B[1]), Math.max(A[1], B[1]), i % 2 ? C.TAS : C.SIL, 'b'); } }
    } else {
      // büyük kemer ve pencereli alınlık; iki yanda büyüklü küçüklü kubbeler
      const f = { o: P(b, -b), d: [-s, c], n: [c, s] }, R = a * 0.98, ys = yk - R - 0.6; archPane(f, b, R + 0.9, hh, ys, C.SIL, 0.08, 18); archPane(f, b, R, hh, ys, C.TAS, 0.16, 18); U.kemerTasi(f, b, R - 0.2, ys, 0.24, { w: 1.3, n: 26, ka: C.SIL, kb: C.TAS2, p: 0 });
      pencere(f, b - R * 0.82, b + R * 0.82, 7, 0.75, hh + 1.2, hh + 3.4, { t: 0.2 }); pencere(f, b - R * 0.78, b + R * 0.78, 7, 0.75, hh + 5.4, hh + 7.6, { t: 0.2 }); pencere(f, b - R * 0.5, b + R * 0.5, 5, 0.75, ys + 2.6, ys + 4.6, { t: 0.2 }); pencere(f, b - R * 0.2, b + R * 0.2, 2, 0.7, ys + 7, ys + 8.4, { t: 0.2 });
      const D = o.yanK || [[-0.95, 0.38], [0, 0.42], [0.95, 0.38]]; for (const [e, rr] of D) { const q = P((b + son) / 2, e * a), r = a * rr; kasnak(q[0], q[1], r + 0.2, hh, hh + 1.8, 12, { hw: 0.42, yp: hh + 0.35, ys: hh + 1, sil: 0.2 }); kubbe(q[0], q[1], r, hh + 1.8, { n: 18, m: 5, sy: 0.66, al: 2.6 }); }
      for (const e of [-1, 1]) { const A = P(b, e * (b + 0.3) - 1.1), B = P(b + (son - b) * 0.62, e * (b + 0.3) + 1.1); for (let i = 0; i < 4; i++) { const m = (i + 1) / 4, X = [A[0] + (B[0] - A[0]) * m, A[1] + (B[1] - A[1]) * m], xu = Math.abs(c) > 0.5; const ua = xu ? A[0] : A[0], ub = xu ? X[0] : B[0], va = xu ? A[1] : A[1], vb = xu ? B[1] : X[1]; box(Math.min(ua, ub), Math.max(ua, ub), hh, yk - 2 - i * H * 0.075, Math.min(va, vb), Math.max(va, vb), i % 2 ? C.TAS : C.SIL, 'b'); } }
    }
  }
}
const kur = (F) => { const T = makeKit(F), U = usta(T, F.t || 7); return [T, U]; };

export function sultanahmet(g) {
  const F = { ox: -178.2, oz: 2017.7, ux: 0.687, uz: -0.7267, y0: 37.4 }, [T, U] = kur(F), C = U.C;
  selatin(U, { a: 11.75, H: 43, hol: [-30, 30, -25, 29], hh: 17, yan: ['+u', '-u', '+v', '-v'], kos: 5 });
  avlu(U, { u0: -30.5, u1: 30.5, v0: -81, v1: -25, h: 10.5, d: 7, nu: 7, nv: 7, son: 1.6, kapi: 9, sad: 4.4 });
  for (const [u, v] of [[29.2, -24.4], [-31, -25.3], [29.9, 28.7], [-31.4, 29.3]]) U.minare(u, v, 0, 62.4, { r: 1.95, kur: 17.5, ser: [30, 38.6, 47.2], k: C.TAS });
  for (const [u, v] of [[31.2, -81.2], [-31.4, -81.7]]) U.minare(u, v, 0, 51.6, { r: 1.8, kur: 11, ser: [27, 36.4] });
  return { T, F, sil: [[-36, 36, -88, 36]] };
}
export function suleymaniye(g) {
  const F = { ox: -1256, oz: 823, ux: 0.738, uz: -0.6748, y0: 54.2, t: 11 }, [T, U] = kur(F), C = U.C;
  selatin(U, { a: 13.2, H: 52.5, hol: [-30, 30, -28, 30], hh: 18.5, yan: ['+v', '-v'], kos: 5.2, nk: 32, eks: [-1, 1], yanK: [[-1.05, 0.36], [0, 0.4], [1.05, 0.36]], kk: C.TAS, gal: 9 });
  avlu(U, { u0: -29, u1: 29, v0: -78, v1: -28, h: 10.8, d: 6.8, nu: 7, nv: 7, son: 2.6, kapi: 11, sad: 0 });
  U.box(-4.4, 4.4, 0, 3.6, -57, -49, C.MERMER, 'b'); for (const f of U.faces(-4.4, 4.4, -57, -49)) U.dikme(f, 0.4, f.L - 0.4, 4, 0.7, 0.8, 2.8, { k: C.KAFES }); U.hip(-4.9, 4.9, -57.5, -48.5, 3.6, 0.9, C.KURSUN);
  for (const u of [-28.4, 28.4]) U.minare(u, -31, 0, 60.6, { r: 2.1, kur: 19, ser: [33, 41.5, 50] });
  for (const u of [-27.6, 27.6]) U.minare(u, -79.4, 0, 46, { r: 1.85, kur: 11.5, ser: [25.5, 34] });
  return { T, F, sil: [[-39, 39, -90, 37]] };
}
export function yeniCami(g) {
  const F = { ox: -569.6, oz: 737.9, ux: 0.745, uz: -0.667, y0: 3.3, t: 5 }, [T, U] = kur(F), C = U.C;
  selatin(U, { a: 9.2, H: 38, hol: [-21, 21, -20.5, 21.5], hh: 15.2, yan: ['+u', '-u', '+v', '-v'], kos: 3.6, nk: 24, eks: [0], gal: 7, k: C.TAS, ny: 11 });
  avlu(U, { u0: -20.5, u1: 20.5, v0: -58, v1: -20.5, h: 10.2, d: 5.6, nu: 5, nv: 5, son: 1.8, kapi: 7, sad: 3.6 });
  for (const u of [-21.9, 21.9]) U.minare(u, -23.4, 0, 52, { r: 1.7, kur: 15.6, ser: [27.5, 34.6, 41.7] });
  return { T, F, sil: [[-27, 27, -64, 25]] };
}
