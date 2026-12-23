// Ayasofya ve Galata Kulesi. Konumlar eski modellerden; biçim ve renk fotoğraflardan.
import { makeKit } from '../../istanbul3d-v2/src/kit.js';
import { usta } from '../../istanbul3d-v2/src/usta.js';
const PI = Math.PI, kur = (F) => { const T = makeKit(F), U = usta(T, F.t || 7); return [T, U, F]; };

// ---------- Ayasofya: +u apsis (doğu), +v güney; orijin kubbe merkezi ----------
export function ayasofya() {
  const [T, U, F0] = kur({ ox: 88.1, oz: 1655.7, ux: 0.835, uz: 0.55, y0: 38.8, t: 3 }), { C, K, box, faces, wq, band, quad, tas, pencere, dikme, kubbe, yarim, kasnak, torna, archPane, kulecik, ton, hip, alem } = U;
  const G = K(226, 186, 166), G2 = K(234, 199, 180), GK = K(196, 150, 130), T1 = K(198, 184, 166), T2 = K(184, 170, 152), SIL = K(226, 210, 194), AL = K(196, 150, 118), CAM = K(76, 74, 80), KK = K(150, 154, 158), KR = K(176, 180, 185), KR2 = K(160, 165, 171);
  const pn = (f, a, b, n, hw, y0, ys, t = 0.06) => pencere(f, a, b, n, hw, y0, ys, { k: CAM, ks: GK, p: 0, t });
  // yan nefler ve galeriler: iki sıra kemerli pencere, kurşun kaplı alçak çatı
  const N = [-38, 38, -35, 35], h1 = 20.5; faces(...N).forEach((f, i) => { wq(f, 0, f.L, -14, 0.8, 0.2, T2); tas(f, 0, f.L, 0.8, 9, G, { en: 8, boy: 2.7 }); tas(f, 0, f.L, 9, h1, G2, { en: 8, boy: 2.9 }); band(f, 0, f.L, h1 - 0.6, h1, 0.5, SIL); band(f, 0, f.L, 9.6, 10, 0.2, SIL); const n = Math.round(f.L / 5.4); pn(f, 1.5, f.L - 1.5, n, 0.95, 2.2, 5.6); pn(f, 1.5, f.L - 1.5, n, 0.95, 12, 15.6); });
  hip(N[0] - 0.5, N[1] + 0.5, N[2] - 0.5, N[3] + 0.5, h1, 3.4, KR);
  // iç ve dış narteks (batı), uçan payandalar
  const nar = (u0, u1, v0, v1, h, k, n) => { for (const f of faces(u0, u1, v0, v1)) { wq(f, 0, f.L, -14, 0.6, 0.1, T2); tas(f, 0, f.L, 0.6, h, k, { en: 8, boy: 2.8 }); band(f, 0, f.L, h - 0.5, h, 0.4, SIL); if (f.L > 20) for (const y of n) pn(f, 1.5, f.L - 1.5, 9, 0.85, y, y + 2.8); } quad([u0 - 0.4, h, v0 - 0.4], [u0 - 0.4, h, v1 + 0.4], [u1, h + 1.8, v1 + 0.4], [u1, h + 1.8, v0 - 0.4], KR, [-0.4, 1, 0]); };
  nar(-49, -38, -31, 31, 17, G2, [2, 11]); nar(-56, -49, -30, 30, 9.6, G, [3]);
  for (const v of [-21, -7, 7, 21]) { box(-60, -57, -14, 12.5, v - 1.3, v + 1.3, T1, 'b'); hip(-60.2, -56.8, v - 1.5, v + 1.5, 12.5, 1, KR); for (let i = 0; i < 4; i++) box(-57 + i * 2, -55 + i * 2, 9.6 + i * 1.2, 12.2 + i * 1.6, v - 0.9, v + 0.9, T1, ''); }
  // apsis ve doğu yüzünün iri eğik payandaları
  torna(38, 0, [[8.6, -14], [8.6, 24]], G2, 8, { a0: -PI / 2, a1: PI / 2, oyn: 0.05 }); for (const [y0, y1, hw] of [[7, 11.5, 0.9], [15.5, 20, 0.9]]) kasnak(38, 0, 8.7, y0 - 1, y1 + 1.6, 7, { a0: -PI / 2, a1: PI / 2, hw, yp: y0, ys: y1 - 0.9, k: G2, kp: CAM, kc: GK, sil: 0.2 }); yarim(38, 0, 8.6, 24, 0, { n: 12, m: 4, k: KR, k2: KR2, sy: 0.6 });
  for (const [v, w, uz, y] of [[-27, 2.4, 11, 18], [-15, 2, 9, 16], [15, 2, 9, 16], [27, 2.6, 13, 19]]) { const u0 = 38, u1 = 38 + uz; quad([u0, y, v - w], [u0, y, v + w], [u1, 1, v + w], [u1, 1, v - w], T1, [1, 1, 0]); for (const s of [-1, 1]) { T.tri([u0, y, v + s * w], [u1, 1, v + s * w], [u0, 1, v + s * w], T2, [0, 0, s]); quad([u0, 1, v + s * w], [u1, 1, v + s * w], [u1, -14, v + s * w], [u0, -14, v + s * w], T2, [0, 0, s]); } quad([u1, 1, v - w], [u1, 1, v + w], [u1, -14, v + w], [u1, -14, v - w], T2, [1, 0, 0]); }
  // dört büyük payanda kulesi (kuzey ve güney), tepelerinde küçük kubbecik
  for (const s of [-1, 1]) for (const e of [-1, 1]) { const u = e * 18.6, P = [[15, 26, 39.5, 3.7], [26, 37.4, 33.5, 3.5]]; for (const [a, b, y, w] of P) { const v0 = s > 0 ? a : -b, v1 = s > 0 ? b : -a; for (const f of faces(u - w, u + w, v0, v1)) { tas(f, 0, f.L, 0, 12, T1, { en: 6, boy: 3 }); tas(f, 0, f.L, 12, y, G, { en: 6, boy: 3 }); band(f, 0, f.L, y - 0.7, y, 0.35, SIL); pn(f, f.L / 2 - 1.5, f.L / 2 + 1.5, 1, 0.6, y - 5.5, y - 3.4); pn(f, f.L / 2 - 1.5, f.L / 2 + 1.5, 1, 0.6, y - 11, y - 9); } hip(u - w - 0.4, u + w + 0.4, v0 - 0.4, v1 + 0.4, y, 1.3, KR); } kasnak(u, s * 19, 2, 40.2, 42, 8, { hw: 0.4, k: G2, kp: CAM, sil: 0.2 }); kubbe(u, s * 19, 2, 42, { n: 12, m: 3, k: KR, k2: KR2, sy: 0.7 }); }
  // orta gövde: kuzey ve güneyde derin büyük kemer, içinde pencereli alınlık
  const a = 16.8, yk = 41.2; for (const s of [-1, 1]) {
    const f = s > 0 ? { o: [-19, 17.4], d: [1, 0], n: [0, 1] } : { o: [19, -17.4], d: [-1, 0], n: [0, -1] }, R = 14.6, ys = 25.6, L = 38; U.archFill(f, 19, R, ys, yk, G2, 0, 20); for (const e of [[0, 19 - R], [19 + R, L]]) tas(f, e[0], e[1], h1, yk, G2, { en: 4, boy: 4 });
    // kemer karnı ve alınlık
    const p = (i, t) => { const q = (PI * i) / 20; return U.FP(f, 19 - Math.cos(q) * R, ys + Math.sin(q) * R, t); }; for (let i = 0; i < 20; i++) { const q = (PI * (i + 0.5)) / 20; quad(p(i, 0), p(i + 1, 0), p(i + 1, -3.4), p(i, -3.4), G, [Math.cos(q) * f.d[0], -Math.sin(q), Math.cos(q) * f.d[1]]); } U.kemerTasi(f, 19, R, ys, 0.07, { w: 1.5, n: 30, ka: G2, kb: GK, p: 0 });
    archPane(f, 19, R + 0.2, h1, ys, AL, -3.4, 20); for (const x of [19 - R, 19 + R]) quad(U.FP(f, x, h1, 0), U.FP(f, x, h1, -3.4), U.FP(f, x, ys, -3.4), U.FP(f, x, ys, 0), G, [f.d[0] * (x < 19 ? 1 : -1), 0, f.d[1] * (x < 19 ? 1 : -1)]);
    pencere(f, 19 - R * 0.8, 19 + R * 0.8, 7, 0.95, 24.4, 27.4, { k: CAM, ks: G2, p: 0, t: -3.3 }); pencere(f, 19 - R * 0.5, 19 + R * 0.5, 5, 0.95, 30.6, 34, { k: CAM, ks: G2, p: 0, t: -3.3 });
  }
  for (const e of [-1, 1]) { const f = e > 0 ? { o: [19, 17.4], d: [0, -1], n: [1, 0] } : { o: [-19, -17.4], d: [0, 1], n: [-1, 0] }; tas(f, 0, 34.8, h1, yk, G2, { en: 6, boy: 4 }); }
  box(-19.4, 19.4, yk, yk + 0.6, -17.8, 17.8, SIL, 'b'); quad([-19.4, yk + 0.62, -17.8], [19.4, yk + 0.62, -17.8], [19.4, yk + 0.62, 17.8], [-19.4, yk + 0.62, 17.8], KR2, [0, 1, 0]);
  // doğu ve batı yarım kubbeleri, eksedralar
  for (const [t, e] of [[0, 1], [PI, -1]]) { const cu = e * 17.6; torna(cu, 0, [[15.9, h1], [15.9, 26.6]], G, 14, { a0: t - PI / 2, a1: t + PI / 2, oyn: 0.05 }); kasnak(cu, 0, 15.9, 26.6, 31, 11, { a0: t - PI / 2, a1: t + PI / 2, hw: 1, yp: 27.6, ys: 29.2, k: G2, kp: CAM, kc: GK }); yarim(cu, 0, 15.8, 31, t, { n: 18, m: 5, sy: 0.62, k: KR, k2: KR2, sac: 0.4 });
    for (const q of [-0.95, 0.95]) { const x = cu + Math.cos(t + q) * 11, y = Math.sin(t + q) * 11; kasnak(x, y, 7.4, h1, 25.6, 7, { a0: t + q - PI / 2, a1: t + q + PI / 2, hw: 0.8, yp: 22, ys: 23.8, k: G, kp: CAM, kc: GK }); yarim(x, y, 7.3, 25.6, t + q, { n: 12, m: 4, sy: 0.62, k: KR, k2: KR2 }); } }
  // ana kubbe: kırk kaburgalı, kırk pencereli kasnak
  torna(0, 0, [[18.4, yk + 0.6], [17.6, yk + 1.8]], KR2, 40); kasnak(0, 0, 16.9, yk + 1.6, yk + 6.6, 40, { hw: 0.72, yp: yk + 2.5, ys: yk + 4.8, k: G2, kp: CAM, pay: 1.15, kpay: SIL, sil: 0.5 }); torna(0, 0, [[17.6, yk + 6.4], [17.8, yk + 6.9], [16.7, yk + 7.5]], KR, 40); kubbe(0, 0, 16.6, yk + 7.1, { n: 40, m: 7, sy: 0.54, k: K(186, 189, 193), k2: K(170, 174, 179), al: 5.4, sac: 0 });
  // köşelerdeki kubbecikli merdiven kuleleri
  for (const [u, v] of [[-34, -31], [-34, 31], [34, 31], [34, -31]]) { box(u - 3, u + 3, h1, h1 + 4, v - 3, v + 3, G2, 'b'); kubbe(u, v, 2.8, h1 + 4, { n: 14, m: 4, k: KR, k2: KR2, sy: 0.6 }); }
  // minareler: güneydoğudaki kırmızı tuğla, ötekiler açık taş; batıdaki ikisi (Mimar Sinan) kalın
  const TS = K(214, 206, 192), TG = K(176, 118, 98); U.minare(42.1, 41.1, 4, 58, { r: 1.75, kur: 15, sk: 18, ser: [38.5], k: TG, k2: K(214, 196, 178), kul: 12 }); U.minare(42.8, -39.9, 0, 64, { r: 1.75, kur: 15, sk: 14, ser: [44], k: TS, kul: 12 });
  U.minare(-51.5, 41.5, -4, 62.5, { r: 2.7, kur: 20, sk: 10, ser: [44], k: TS, kul: 14 }); U.minare(-50.5, -42.5, 0, 64.6, { r: 2.7, kur: 19, sk: 14, ser: [45.5], k: TS, kul: 14 });
  return { T, F: F0, sil: [[-63, 63, -47, 46.5], [2, 46, 46, 56]] };
}

// ---------- Galata Kulesi: gri-bej moloz taş, kemerli galeri, açık balkon, koyu kurşun külah ----------
export function galataKulesi() {
  const [T, U, F0] = kur({ ox: -402, oz: -236, ux: 1, uz: 0, y0: 47.1, t: 9 }), { C, K, torna, archPane, archFill, wq, band, FP, quad, ton, alem } = U, n = 24, M = K(192, 184, 166), M2 = K(212, 205, 188), SL = K(204, 196, 178), CAM = K(64, 66, 72), KU = K(104, 100, 108), KU2 = K(92, 88, 97);
  const r = 8.3, P = []; torna(0, 0, [[9.6, -6], [9.6, 0.6], [8.9, 0.9]], SL, n); for (let i = 0; i <= 22; i++) P.push([8.75 - 0.45 * (i / 22), 0.6 + i * 1.72]); torna(0, 0, P, M, 32, { oyn: 0.2 });
  const yuz = (a, R) => ({ o: [Math.cos(a) * R + Math.sin(a) * 2, Math.sin(a) * R - Math.cos(a) * 2], d: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)] });
  // kat silmeleri (tuğla hatıl), küçük mazgal pencereler, üst sıra büyükçe kemerli pencereler
  for (const y of [19.5, 27.5]) torna(0, 0, [[8.62, y], [8.62, y + 0.35]], K(176, 140, 118), 32);
  [[5, 4, 0.3], [12, 6, 0.3], [17, 5, 0.3], [23.5, 6, 0.32], [30, 6, 0.6]].forEach(([y, m, hw], j) => { for (let i = 0; i < m; i++) { const f = yuz((2 * PI * (i + j * 0.37)) / m, 8.62 - y * 0.011); archPane(f, 2, hw + 0.18, y - 0.15, y + hw * 2.2, SL, 0.04, 6); archPane(f, 2, hw, y, y + hw * 2.2, CAM, 0.1, 6); } });
  for (let i = 0; i < 12; i++) { const f = yuz((2 * PI * i) / 12, 8.35); archPane(f, 2, 0.5, 34.6, 35.6, SL, 0.05, 6); archPane(f, 2, 0.32, 34.7, 35.6, CAM, 0.1, 6); }
  { const f = yuz(-0.9, 9.6); archPane(f, 2, 1.5, 0.6, 3.6, SL, 0.05, 10); archPane(f, 2, 1.1, 0.6, 3.4, K(60, 46, 38), 0.12, 10); for (let i = 0; i < 7; i++) { const p = yuz(-0.9, 9.6 + i * 0.45); wq(p, 0.2, 3.8, -6, 0.6 - i * 0.25, 0, SL); } }
  // kemerli galeri katı: önde kemer dizisi, içeride geri çekik duvar
  const y1 = 38.4; torna(0, 0, [[8.3, y1 - 1.2], [9.2, y1 - 0.4], [9.35, y1 - 0.4], [9.35, y1 + 0.2], [8, y1 + 0.2]], SL, 32); torna(0, 0, [[7.1, y1], [7.1, y1 + 5.6]], M, 28, { oyn: 0.12 });
  const R = 8.75, g = 14; for (let i = 0; i < g; i++) { const a = (2 * PI * i) / g, L = 2 * R * Math.sin(PI / g), f = { o: [R * Math.cos(a - PI / g), R * Math.sin(a - PI / g)], d: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)] }, hw = L / 2 - 0.42; archFill(f, L / 2, hw, y1 + 3, y1 + 5.6, M2, 0, 10); U.kemerTasi(f, L / 2, hw, y1 + 3, 0.06, { w: 0.4, n: 9, ka: SL, kb: M, p: 0 }); for (const s of [0, L]) { const p = FP(f, s, 0, -0.42); torna(p[0], p[2], [[0.52, y1 + 0.2], [0.52, y1 + 0.6], [0.42, y1 + 0.7], [0.42, y1 + 2.6], [0.6, y1 + 3], [0.6, y1 + 3.6]], M2, 8); } wq(f, 0, L, y1 + 0.2, y1 + 1, -0.35, SL); const q = { ...f, o: [f.o[0] * 0.81, f.o[1] * 0.81] }, l2 = L * 0.81; archPane(q, l2 / 2, 0.85, y1 + 0.9, y1 + 3.2, CAM, 0.12, 8); }
  // balkon, korkuluk, üst kat
  const y2 = y1 + 5.6; torna(0, 0, [[8.75, y2 - 0.2], [9.5, y2 + 0.5], [9.5, y2 + 0.9], [7, y2 + 0.9]], SL, 32); for (let i = 0; i < 48; i++) { const a = (2 * PI * i) / 48; T.cyl(9.2 * Math.cos(a), 9.2 * Math.sin(a), 0.05, y2 + 0.9, y2 + 2, K(40, 42, 46), 3); } torna(0, 0, [[9.27, y2 + 1.95], [9.27, y2 + 2.05], [9.1, y2 + 2.05]], K(40, 42, 46), 32);
  torna(0, 0, [[7.3, y2 + 0.9], [7.3, y2 + 3.9]], M2, 28, { oyn: 0.1 }); for (let i = 0; i < 14; i++) { const f = yuz((2 * PI * i) / 14, 7.27); archPane(f, 2, 0.62, y2 + 0.95, y2 + 2.5, SL, 0.05, 6); archPane(f, 2, 0.48, y2 + 0.95, y2 + 2.45, CAM, 0.11, 6); } torna(0, 0, [[7.3, y2 + 3.5], [7.85, y2 + 3.9], [7.85, y2 + 4.2], [7.4, y2 + 4.25]], SL, 28);
  // külah: dikişli kurşun, dört çatı penceresi, altın alem
  const y3 = y2 + 4.2; torna(0, 0, [[7.75, y3], [7.6, y3 + 0.3], [3.9, y3 + 8.6], [0.12, y3 + 17]], KU, 36, { k2: KU2 }); for (let i = 0; i < 4; i++) { const a = PI / 4 + (PI * i) / 2, f = yuz(a, 5.7); T.pediment(f, 1.45, 2.55, y3 + 5, 0.6, 1.8, KU2, KU, 0.3); wq(f, 1.45, 2.55, y3 + 3.4, y3 + 5, 0.3, KU2); wq(f, 1.7, 2.3, y3 + 3.7, y3 + 4.8, 0.36, CAM); for (const s of [1.45, 2.55]) quad(FP(f, s, y3 + 3.4, 0.3), FP(f, s, y3 + 5, 0.3), FP(f, s, y3 + 5, -1.4), FP(f, s, y3 + 3.4, -1.4), KU2, [f.d[0] * (s < 2 ? -1 : 1), 0, f.d[1] * (s < 2 ? -1 : 1)]); }
  alem(0, 0, y3 + 16.7, 5.2, K(206, 170, 84));
  return { T, F: F0, sil: [[-10.6, 10.6, -10.6, 10.6]] };
}
