// Dördüncü Avlu (Sofa-i Hümâyun): havuzlu mermer teras, Bağdat, Revan, Sünnet Odası, İftariye, Sofa Köşkü, Hekimbaşı Kulesi, Mecidiye, Sofa Camii.
import { MZ, dizi } from './kit.js?v=20261223b';
import { R, L3, LT, L4, LB } from './ortak.js?v=20261223b';
const PI = Math.PI;

// mermer teras: istinat duvarı, havuz, fıskiyeler, korkuluklar
export const TERAS = [[-49.5, -153], [-50.6, -183], [-51.5, -198], [-52.5, -218], [-46, -224], [-30.5, -221.5], [-22.5, -216.5], [-24.2, -196.5], [-23.6, -192], [-2.2, -192], [-2.4, -160.6], [-29.4, -160.6], [-29.4, -153]], HAVUZ = [[-37, -182.4], [-25.2, -182.6], [-25, -172.6], [-37, -172.4]];
export function teras(k) {
  const T = TERAS, y = LT; k.alan(T, y, R.MZEMIN, [HAVUZ]); const alt = { w: 3.4, a: L4 - 0.2, b: L4 + 1.6, k: 'b', p: R.KARA, d: 0.9, f: R.KESME2, fw: 0.3 };
  for (let i = 0; i < T.length; i++) { const a = T[i], b = T[(i + 1) % T.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (i > 8 && i < 13) continue; k.duvar(a, b, i < 5 ? LB - 3 : L4 - 2, y - 0.02, R.KESME, i >= 5 && L > 6 ? dizi(L, Math.max(1, Math.round(L / 6.5)), alt) : []); k.kusak(a, b, 0, L, y - 0.35, y, 0.18, R.MERMER); }
  k.korkuluk([-50.7, -186], [-51.5, -198], y); k.korkuluk([-50.0, -170.6], [-50.55, -180.6], y); k.korkuluk([-24.0, -192.2], [-2.4, -192.2], y); k.korkuluk([-2.4, -192], [-2.4, -181.6], y);
  // havuz
  const H = HAVUZ, w = y - 0.42; for (let i = 0; i < 4; i++) { const a = H[(i + 1) % 4], b = H[i]; k.duvar(a, b, y - 2, y, R.MERMERG); const c = [b[0], b[1]], L = Math.hypot(a[0] - c[0], a[1] - c[1]); k.kusak(b, a, 0, L, y, y + 0.18, 0.42, R.MERMER); k.kusak(a, b, 0, L, y - 0.05, y + 0.18, 0.14, R.MERMER); }
  k.alan(H, w, R.SU); k.at(-31.1, -177.5, 0.5, 0, (q) => { q.kutle(-1.5, 1.5, -1.5, 1.5, w - 0.6, w + 0.75, R.MERMERG, Object.fromEntries('nesw'.split('').map((c) => [c, dizi(3, 5, { w: 0.42, a: w + 0.1, b: w + 0.42, k: 's', p: [MZ.MERMER, 128, 126, 104], d: 0.06 })]))); q.box(-1.6, 1.6, w + 0.75, w + 0.85, -1.6, 1.6, R.MERMERG, ''); q.box(-0.95, 0.95, w + 0.85, w + 1.25, -0.95, 0.95, R.MERMERG); q.box(-0.5, 0.5, w + 1.25, w + 1.6, -0.5, 0.5, R.MERMERG); q.torna(0, 0, [[0.12, w + 1.6], [0.32, w + 1.85], [0.05, w + 1.8]], R.MERMERG, 8); });
  // İbrahim Paşa'dan gelen üç kademeli fıskiye bahçede (cicekBahcesi); terasta küçük çeşme yok
}

export function iftariye(k) {
  k.at(-49.2, -183.4, 8.7, 0, (q) => { const y = LT, a = 1.55, b = 1.25; q.box(-a - 0.5, a + 0.9, y, y + 0.32, -b - 0.6, b + 0.6, R.MERMER); for (const u of [-a, a]) for (const v of [-b, b]) q.torna(u, v, [[0.1, y + 0.3], [0.1, y + 0.45], [0.06, y + 0.55], [0.06, y + 2.9], [0.13, y + 3.1]], [MZ.ALTIN, 176, 138, 74], 8); q.box(-a - 0.15, a + 0.15, y + 3.08, y + 3.3, -b - 0.15, b + 0.15, R.ALTIN, '');
    const S = (r) => [a + r, b + r], P = [[0.45, 3.28], [0.42, 3.42], [0.05, 3.85], [-0.3, 4.25], [-0.75, 4.5], [-1.18, 4.62]]; for (let i = 0; i + 1 < P.length; i++) { const [r0, h0] = P[i], [r1, h1] = P[i + 1], [u0, v0] = S(r0), [u1, v1] = [Math.max(0.02, a + r1), Math.max(0.02, b + r1)]; for (const [p0, p1, q1, q0, n] of [[[-u0, -v0], [u0, -v0], [u1, -v1], [-u1, -v1], [0, 1, -1]], [[u0, -v0], [u0, v0], [u1, v1], [u1, -v1], [1, 1, 0]], [[u0, v0], [-u0, v0], [-u1, v1], [u1, v1], [0, 1, 1]], [[-u0, v0], [-u0, -v0], [-u1, -v1], [-u1, v1], [-1, 1, 0]]]) q.quad([p0[0], y + h0, p0[1]], [p1[0], y + h0, p1[1]], [q1[0], y + h1, q1[1]], [q0[0], y + h1, q0[1]], R.ALTIN, n); } q.alan([[-a - 0.4, -b - 0.4], [a + 0.4, -b - 0.4], [a + 0.4, b + 0.4], [-a - 0.4, b + 0.4]], y + 3.29, R.ALTINB, [], -1); q.alem(0, 0, y + 4.55, 0.85);
    q.korkuluk([-a - 0.4, b], [-a - 0.4, -b], y + 0.3, { h: 0.85, baba: 0 }); });
}

// sekizgen gövdeli, dört eyvanlı köşk (Bağdat / Revan ortak kurulum). o: eyvan yönleri, revak
function kosk(k, o) {
  const { y, r, ey, ed, H, cini, us } = o, d = { w: 1.05, a: y + 0.55, b: y + 2.0, k: 'd', p: R.KAFES, n: [5, 7], f: R.MERMER, fw: 0.16, ft: 0.05 }, t = { w: 1.05, a: y + 3.1, b: y + 4.9, k: 'y', p: R.CAM, n: [3, 6], f: R.MERMER, fw: 0.14 };
  // gövde: sekizgen köşeler
  const c = Math.tan(PI / 8) * r, W = [[-c, -r], [c, -r], [r, -c], [r, c], [c, r], [-c, r], [-r, c], [-r, -c]];
  for (let i = 0; i < 8; i++) {
    const a = W[i], b = W[(i + 1) % 8], L = 2 * c, ky = 'n1e1s1w1'[i]; if (ky !== '1' && ey.includes(ky)) continue;
    k.duvar(a, b, y - 0.1, H, cini, [{ ...d, s: L * 0.27 }, { ...d, s: L * 0.73 }, { ...t, s: L * 0.27 }, { ...t, s: L * 0.73 }]); k.kusak(a, b, 0, L, y, y + 0.35, 0.05, R.MERMER); k.kusak(a, b, 0, L, y + 2.45, y + 2.75, 0.04, R.BORDUR); for (const s of [0.12, L / 2, L - 0.12]) k.kusak(a, b, s - 0.12, s + 0.12, y, y + 2.45, 0.05, R.PORFIR); k.kusak(a, b, 0, L, H - 0.4, H, 0.05, R.BORDUR);
  }
  // eyvan kolları: üç yanı büyük kemerli cam
  for (const [kk, ang] of [['n', 0], ['e', 90], ['s', 180], ['w', 270]]) if (ey.includes(kk)) k.at(0, 0, ang, 0, (q) => {
    const h = r + ed, cm = { a: y + 0.35, b: y + 3.3, k: 's', p: R.CAM, d: 0.3, kr: R.MERMER }; q.duvar([-c, -h], [c, -h], y - 0.1, H, R.KESME, [{ ...cm, s: c * 0.5, w: c * 0.82, n: [4, 7] }, { ...cm, s: c * 1.5, w: c * 0.82, n: [4, 7] }]); q.duvar([c, -h], [c, -r], y - 0.1, H, R.KESME, [{ ...cm, s: ed / 2, w: Math.min(ed * 0.8, 2.6), n: [4, 7] }]); q.duvar([-c, -r], [-c, -h], y - 0.1, H, R.KESME, [{ ...cm, s: ed / 2, w: Math.min(ed * 0.8, 2.6), n: [4, 7] }]); for (const [a, b, L] of [[[-c, -h], [c, -h], 2 * c], [[c, -h], [c, -r], ed], [[-c, -r], [-c, -h], ed]]) { q.kusak(a, b, 0, L, y, y + 0.32, 0.06, R.MERMER); q.kusak(a, b, 0, L, y + 1.0, y + 1.16, 0.05, R.MERMER); }
  });
}
export function bagdatKosku(k) {
  k.at(-36.7, -205.2, 9.1, 0, (q) => {
    const y = LT + 0.35, r = 5.6, H = y + 6.6, D = 9.4; q.box(-D - 0.6, D + 0.6, LT - 0.5, y, -D - 0.6, D + 0.6, R.MERMER, 'b', R.MZEMIN);
    kosk(q, { y, r, ey: 'news', ed: 3.3, H, cini: R.CINIB });
    // dışta mermer sütunlu revak: 22 sütun, sivri kemer, kırmızı-beyaz kilit taşları
    const c = Math.tan(PI / 8) * r + 0.35, O = { th: 0.45, r: 0.2, k: 's', K2: [[MZ.MERMER, 178, 122, 108], R.MERMER], Kc: () => R.MERMER, kur: 0.2, bas: 0.56, fw: 0.36 }, P = [[-c, -D], [c, -D], [D, -c], [D, c], [c, D], [-c, D], [-D, c], [-D, -c]];
    for (let i = 0; i < 8; i++) { const a = P[i], b = P[(i + 1) % 8]; if (i % 2 === 0) continue; q.revak(a, b, 3, y, y + 4.0, H, R.KESME, { ...O, uc: [1, 1] }); }
    // geniş çift katlı saçak + kurşun çatı + kubbe
    q.torna(0, 0, [[D + 2.9, H - 0.35], [D + 2.9, H - 0.2], [r * 0.95, H + 2.0]], [[MZ.AHSAP, 104, 100, 84], R.KURSUN], 8, { sm: false, a0: PI / 8, a1: PI / 8 + 2 * PI }); q.torna(0, 0, [[D - 0.2, H + 0.02], [D + 2.9, H - 0.35]], R.SACAKY.with(1, 150).with(2, 140), 8, { sm: false, a0: PI / 8, a1: PI / 8 + 2 * PI }); q.torna(0, 0, [[0.1, H + 0.02], [D - 0.2, H + 0.021]], R.SACAKY, 8, { sm: false, a0: PI / 8, a1: PI / 8 + 2 * PI });
    q.kubbe(0, 0, 4.6, H + 1.9, { h: 1.2, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.8, pen: 0.8, kn: 8, alem: 1.7 }); q.baca(-4.2, 4.2, H + 0.5, H + 5.6, 0.42, R.KESME, R.KURSUN2);
  });
}
export function revanKosku(k) {
  k.at(-13.2, -174.9, 0.8, 0, (q) => {
    const y = LT + 0.35, r = 4.3, H = y + 5.9; q.box(-10, 10, LT - 0.5, y, -6.3, 6.3, R.MERMER, 'b', R.MZEMIN); kosk(q, { y, r, ey: 'nes', ed: 2.0, H, cini: R.CINIH });
    const O = { th: 0.42, r: 0.18, k: 's', K2: [R.MERMERG, R.MERMER], Kc: () => R.MERMER, kur: 0.15, bas: 0.5, fw: 0.3 }; q.revak([-9.6, -5.9], [-3.2, -5.9], 3, y, y + 3.5, H, R.KESME, O); q.revak([3.2, -5.9], [9.6, -5.9], 3, y, y + 3.5, H, R.KESME, O); q.revak([9.6, -5.9], [9.6, 5.9], 4, y, y + 3.5, H, R.KESME, { ...O, uc: [0, 0] }); q.revak([-9.6, 5.9], [-9.6, -5.9], 4, y, y + 3.5, H, R.KESME, { ...O, uc: [0, 0] });
    q.kirma(-9.8, 9.8, -6.2, 6.2, H, 2.0, R.KURSUN, { ov: 2.0, Ks: R.SACAKY, tepe: 2.2, sar: -0.3 }); q.alan([[-9.8, -6.2], [9.8, -6.2], [9.8, 6.2], [-9.8, 6.2]], H - 0.02, R.SACAKY, [], -1); q.kubbe(0, 0, 3.6, H + 1.6, { h: 1.0, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.8, pen: 0.7, alem: 1.4 });
  });
}
export function sunnetOdasi(k) {
  k.at(-43.9, -162.4, 3.8, 0, (q) => { const y = LT, H = y + 6.6, u = 5.7, v = 7.0, d = { w: 1.15, a: y + 0.7, b: y + 2.3, k: 'd', p: R.KAFES, n: [5, 7], f: R.MERMER, fw: 0.2 }, t = { w: 0.95, a: y + 4.0, b: y + 5.1, k: 's', p: R.CAM, n: [3, 4], f: R.MERMER, fw: 0.12 };
    q.duvar([-u, -v], [u, -v], y - 9, H, R.SIVA, [{ ...d, s: 2.4 }, { ...d, s: 9 }, ...dizi(2 * u, 3, t)]); q.duvar([u, -v], [u, v], y - 0.1, H, R.SIVA, [{ ...d, s: 2.6 }, { ...d, s: 11.4 }, { s: 7, w: 1.5, a: y + 0.2, b: y + 2.6, k: 'y', p: R.SEDEF, n: [1, 1], f: R.MERMER, fw: 0.45, ft: 0.1 }, ...dizi(2 * v, 4, t)]); q.duvar([u, v], [-u, v], y - 9, H, R.SIVA, dizi(2 * u, 2, d)); q.duvar([-u, v], [-u, -v], y - 9, H, R.KESME, [...dizi(2 * v, 3, d), ...dizi(2 * v, 3, t)]);
    for (const [a, b, S] of [[[-u, -v], [u, -v], [[0.1, 1.5], [3.4, 8.0], [10, 11.3]]], [[u, -v], [u, v], [[0.15, 1.7], [3.5, 5.6], [8.4, 10.5], [12.3, 13.9]]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (const [s0, s1] of S) { q.kusak(a, b, s0, s1, y + 0.95, y + 3.3, 0.04, R.CINIS); q.kusak(a, b, s0, s1, y, y + 0.9, 0.05, R.MERMERG); } q.kusak(a, b, 0, L, y + 3.3, y + 3.62, 0.05, R.BORDUR); q.kusak(a, b, 0, L, y + 3.62, y + 3.8, 0.05, [MZ.DUZ, 30, 48, 118]); }
    q.kirma(-u, u, -v, v, H, 2.6, R.KURSUN, { ov: 1.5, Ks: R.SACAK, sar: -0.2 }); q.baca(-2, 3, H + 1, H + 4.6, 0.4, R.KESME, R.KURSUN2); });
}
// Sofa (Kara Mustafa Paşa) Köşkü: ahşap, üç yanı boydan boya pencere
export function sofaKosku(k) {
  k.at(0.3, -199.5, 3.2, 0, (q) => { const y = L4 + 2.6, H = y + 4.5, w = { w: 0.95, a: y + 0.45, b: y + 2.3, k: 'd', p: R.CAM, n: [2, 4], d: 0.1, f: R.SIVA, fw: 0.09 }, t = { ...w, a: y + 2.6, b: y + 3.5, n: [2, 2] }, F = (L) => { const n = Math.max(1, Math.round(L / 1.3)); return [...dizi(L, n, w), ...dizi(L, n, t)]; }, A = [MZ.AHSAP, 236, 232, 220];
    for (const [u0, u1, v0, v1] of [[-10.3, -2.3, -8.8, 4.5], [1.4, 10.3, -8.8, 8.8], [-2.3, 1.4, -4.1, 2]]) { q.box(u0, u1, L4 - 1, y - 0.1, v0, v1, R.KESME); q.box(u0 - 0.2, u1 + 0.2, y - 0.1, y, v0 - 0.2, v1 + 0.2, R.MERMER, ''); q.kutle(u0, u1, v0, v1, y, H, A, { n: F(u1 - u0), s: F(u1 - u0), e: F(v1 - v0), w: F(v1 - v0) }); q.kirma(u0, u1, v0, v1, H, 1.5, R.KURSUN, { ov: 1.1, Ks: R.SACAKB }); } q.basamak(-2, 1.2, 2, 5.6, L4, y, 12, 's', R.MERMER); });
}
export function hekimbasi(k) { k.at(61.5, -182.2, 3.1, 0, (q) => { const H = L4 + 11, t = { w: 0.9, a: L4 + 7.6, b: L4 + 9.2, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.15 }, s = { w: 0.5, a: L4 + 3.4, b: L4 + 4.2, k: 'd', p: R.CAMD }; q.kutle(-3.3, 3.3, -3.1, 3.1, L4 - 2, H, R.KESME, { n: [...dizi(6.6, 2, t), ...dizi(6.6, 1, s)], s: [...dizi(6.6, 2, t), { s: 3.3, w: 1.1, a: L4, b: L4 + 2, k: 's', p: R.KAPIK, f: R.MERMER, fw: 0.25 }], e: [...dizi(6.2, 2, t), ...dizi(6.2, 1, s)], w: [...dizi(6.2, 2, t), ...dizi(6.2, 1, s)] }); q.kirma(-3.3, 3.3, -3.1, 3.1, H, 1.9, R.KURSUN, { ov: 0.7, Ks: R.SACAKB }); }); }

// ---- Mecidiye Köşkü: kesme taş, yay alınlıklı pencereler, vazolu nişler; denize iki kat, bahçeye tek kat
export const MEC = { u0: 65.9, u1: 81.4, v0: -230.9, v1: -192.2 };
export function mecidiye(k) {
  const { u0, u1, v0, v1 } = MEC, y = L4 + 1.0, H = y + 6.9, W = u1 - u0, L = v1 - v0, p = { w: 1.35, a: y + 0.7, b: y + 3.9, k: 'b', p: R.CAMK, n: [2, 4], d: 0.3, f: R.TAS2, fw: 0.3, ft: 0.12 }, kap = { ...p, w: 1.7, a: y, b: y + 3.9, p: R.KAPIK };
  const nis = (a, b, s) => { k.kusak(a, b, s - 0.75, s - 0.5, y + 0.6, y + 5.2, 0.2, R.TAS); k.kusak(a, b, s + 0.5, s + 0.75, y + 0.6, y + 5.2, 0.2, R.TAS); }, S = (n, l, m = {}) => { const o = []; for (let i = 0; i < n; i++) { const s = ((i + 0.5) * l) / n; o.push(m[i] ? { ...m[i], s } : { ...p, s }); } return o; }, F = { w: [[u0, v1], [u0, v0]], e: [[u1, v0], [u1, v1]], n: [[u0, v0], [u1, v0]], s: [[u1, v1], [u0, v1]] };
  k.duvar(...F.w, L4 - 1, H, R.TAS, S(9, L, { 4: kap })); k.duvar(...F.e, L4 - 6, H, R.TAS, [...S(9, L, { 4: kap }), ...S(9, L).map((x) => ({ ...x, a: L4 - 3.6, b: L4 - 1.6, k: 'y', p: R.CAMD }))]); k.duvar(...F.n, L4 - 6, H, R.TAS, S(4, W)); k.duvar(...F.s, L4 - 1, H, R.TAS, S(4, W, { 1: kap }));
  for (const [f, l, n] of [[F.w, L, 9], [F.e, L, 9], [F.n, W, 4], [F.s, W, 4]]) { k.kusak(...f, 0, l, y - 0.35, y, 0.22, R.TAS2); k.kusak(...f, 0, l, y + 0.45, y + 0.58, 0.1, R.TAS); k.kusak(...f, 0, l, H - 1.1, H - 0.95, 0.12, R.TAS2); for (let i = 0; i <= n; i++) { const s = Math.min(l - 0.3, Math.max(0.3, (l * i) / n)); k.kusak(...f, s - 0.3, s + 0.3, y + 0.58, H - 1.1, 0.16, R.TAS); k.kusak(...f, s - 0.4, s + 0.4, H - 1.5, H - 1.1, 0.26, R.TAS2); if (i < n && i % 2 === 0 && n > 4) { const m = (l * (i + 0.5)) / n; k.kusak(...f, m - 1.0, m + 1.0, y + 4.85, y + 5.1, 0.22, R.TAS2); } }
    k.kusak(...f, -0.3, l + 0.3, H - 0.25, H + 0.1, 0.45, R.TAS); if (k.q > 1) for (let i = 0, m = Math.round(l / 0.55); i < m; i++) k.kusak(...f, (l * (i + 0.3)) / m, (l * (i + 0.7)) / m, H - 0.5, H - 0.25, 0.3, R.TAS2); }
  k.box(u0, u1, H + 0.1, H + 0.7, v0, v1, R.TAS, 'b', R.KURSUN2); k.kirma(u0 + 0.6, u1 - 0.6, v0 + 0.6, v1 - 0.6, H + 0.6, 1.5, R.KURSUN, { ov: 0, tepe: 2.5 }); for (const v of [-226, -218, -205, -197]) k.baca(70, v, H + 1, H + 3.3, 0.45, R.TAS, R.TAS2);
  // köşkün deniz terası
  k.box(u0 - 3, u1 + 9, L4 - 9, L4 + 0.1, v0 - 4, v1 + 0.5, R.TAS, 'b', R.MZEMIN); k.korkuluk([u1 + 8.8, v0 - 3.8], [u1 + 8.8, v1 + 0.3], L4 + 0.1); k.korkuluk([u0 - 2.8, v0 - 3.8], [u1 + 8.8, v0 - 3.8], L4 + 0.1); k.basamak(u0 - 2.6, u0, -213.4, -209.6, L4, y, 5, 'w', R.MERMER); k.basamak(u1, u1 + 2.6, -213.4, -209.6, L4, y, 5, 'e', R.MERMER);
}
// Esvap Odası: köşkün güneyindeki tek odalı kagir yapı; Sofa Camii
export function esvapOdasi(k) { const y = L4, p = { w: 1.3, a: y + 0.8, b: y + 3.0, k: 'b', p: R.CAMK, f: R.TAS2, fw: 0.25, ft: 0.1 }; k.at(84.5, -186.6, 0, 0, (q) => { q.kutle(-3.4, 3.4, -3.1, 3.1, y - 3, y + 4.6, R.TAS, { s: dizi(6.8, 2, p), w: [{ ...p, s: 3.1, a: y, w: 1.4, p: R.KAPI }], e: dizi(6.2, 2, p), n: dizi(6.8, 2, p) }); q.box(-3.8, 3.8, y + 4.6, y + 5.0, -3.5, 3.5, R.TAS2, ''); q.kirma(-3.4, 3.4, -3.1, 3.1, y + 5, 0.9, R.KURSUN, { ov: 0.1 }); }); }
export function sofaCamii(k) { k.at(83.6, -171.4, 4, 0, (q) => { const y = L4, p = { w: 1.15, a: y + 1.2, b: y + 3.6, k: 'y', p: R.CAM, n: [3, 5], f: R.TAS2, fw: 0.25, ft: 0.08 }; q.kutle(-5.6, 5.6, -3.6, 3.6, y - 3, y + 6.2, R.TAS, { n: dizi(11.2, 4, p), s: [...dizi(11.2, 4, p)], e: dizi(7.2, 2, p), w: [{ ...p, s: 3.6, w: 1.4, a: y, p: R.KAPI }] }); q.box(-5.9, 5.9, y + 6.2, y + 6.6, -3.9, 3.9, R.TAS2, ''); q.kirma(-5.6, 5.6, -3.6, 3.6, y + 6.6, 1.7, R.KURSUN, { ov: 0.2 }); q.torna(-4.9, 4.4, [[0.8, y - 1], [0.8, y + 6.6], [0.55, y + 7.2], [0.5, y + 13.4], [0.95, y + 13.9], [0.95, y + 14.7], [0.45, y + 14.7], [0.45, y + 16.8], [0.55, y + 16.9], [0.02, y + 20.4]], [R.TAS, R.TAS, R.TAS, R.TAS, R.TAS, R.TAS, R.TAS, R.TAS, R.KURSUN], 12, { sm: false }); q.alem(-4.9, 4.4, y + 20.2, 0.6); }); }
// Lale Bahçesi'ndeki üç kademeli mermer fıskiye (fotoğraf: kargalı çeşme) ve havuzlar
export function fiskiye(k) {
  const u = -17, v = -191.3 - 12, y = L4; k.at(u, v, 0, 0, (q) => { const M = R.MERMER, D = { sm: false }; q.torna(0, 0, [[3.4, y - 0.3], [3.4, y + 0.42], [3.05, y + 0.42], [3.05, y + 0.1]], M, 8, D); q.torna(0, 0, [[0.02, y + 0.27], [3.06, y + 0.28]].reverse(), R.SU, 8, D); q.torna(0, 0, [[1.25, y + 0.2], [1.25, y + 0.5], [0.85, y + 0.52], [0.8, y + 1.15], [1.35, y + 1.3], [1.42, y + 1.5], [1.3, y + 1.52]], M, 8, D); q.torna(0, 0, [[0.5, y + 1.5], [0.46, y + 1.75], [0.46, y + 2.7], [0.55, y + 2.8], [1.12, y + 2.95], [1.16, y + 3.2], [1.05, y + 3.22]], M, 8, D); q.torna(0, 0, [[0.2, y + 3.15], [0.17, y + 3.85], [0.55, y + 4.1], [0.58, y + 4.35], [0.5, y + 4.36]], M, 10, D); q.torna(0, 0, [[0.12, y + 4.3], [0.1, y + 4.5], [0.32, y + 4.68], [0.38, y + 4.92], [0.3, y + 5.18], [0.1, y + 5.32], [0.08, y + 5.5], [0.2, y + 5.62], [0.02, y + 5.75]], M, 10); q.torna(0, 0, [[1.3, y + 1.51], [0.4, y + 1.5]], R.SU, 8, D); });
}
export function ucuncuKapi(k) { const y = L4 - 0.5, V = -237.2; for (const [u, r] of [[33.3, 2.3], [51.1, 2.3]]) { k.torna(u, V, [[r, y - 12], [r, y + 6.2], [r + 0.3, y + 6.3], [r + 0.3, y + 6.8]], R.KESME, 8, { sm: false }); k.kulah(u, V, r + 0.1, y + 6.8, 3.6, 8, R.KURSUN); } k.kutle(38.8, 44.8, V - 1.7, V + 1.7, y - 12, y + 7.4, R.KESME, { n: [{ s: 3, w: 2.6, a: y, b: y + 2.8, k: 's', p: R.KAPIK, f: R.MERMER, fw: 0.4 }], s: [{ s: 3, w: 2.6, a: y, b: y + 2.8, k: 's', p: R.KAPIK, f: R.MERMER, fw: 0.4 }] }); k.kirma(38.8, 44.8, V - 1.7, V + 1.7, y + 7.4, 1.6, R.KURSUN, { ov: 1.0, Ks: R.SACAKB }); }
