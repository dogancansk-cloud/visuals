// Üçüncü Avlu (Enderun): Arz Odası, III. Ahmed Kütüphanesi, Ağalar Camii, koğuşlar, Fatih Köşkü (Hazine), Has Oda (Kutsal Emanetler).
import { MZ, dizi } from './kit.js?v=20261223b';
import { R, L2, L3, LT, L4, sutunRengi } from './ortak.js?v=20261223b';
const PI = Math.PI, y = L3, pen = { w: 1.05, a: y + 1.2, b: y + 3.0, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.17 }, tep = { w: 0.85, a: y + 5.0, b: y + 6.0, k: 's', p: R.CAM, n: [3, 3], f: null };

export function arzOdasi(k) {
  const A = 25.2, B = 48.2, V0 = -82.4, V1 = -62.6, z = y + 1.15, um = (A + B) / 2, us = z + 3.35, yt = z + 5.6, yk = yt + 0.32;
  k.kutle(A - 0.8, B + 0.8, V0 - 0.8, V1 + 0.8, y - 1, z, R.MERMER); k.box(A - 0.95, B + 0.95, z - 0.2, z - 0.02, V0 - 0.95, V1 + 0.95, R.MERMERG, ''); k.alan([[A - 0.8, V0 - 0.8], [B + 0.8, V0 - 0.8], [B + 0.8, V1 + 0.8], [A - 0.8, V1 + 0.8]], z, R.MZEMIN);
  const O = { th: 0.5, r: 0.23, k: 's', K2: [R.GRANIT, R.MERMER], Kc: (i) => [R.MERMER, R.YESIL, R.GRANIT, R.MERMERG][i % 4], kur: 0.3, bas: 0.66 };      // 22 sütun: 6 x 5 göz
  k.revak([B, V1], [A, V1], 6, z, us, yk, R.KREM, O); k.revak([A, V0], [B, V0], 6, z, us, yk, R.KREM, O); k.revak([B, V0], [B, V1], 5, z, us, yk, R.KREM, { ...O, uc: [0, 0] }); k.revak([A, V1], [A, V0], 5, z, us, yk, R.KREM, { ...O, uc: [0, 0] });
  for (const [a, b] of [[[B, V1 + 0.28], [A, V1 + 0.28]], [[A, V0 - 0.28], [B, V0 - 0.28]], [[B + 0.28, V0], [B + 0.28, V1]], [[A - 0.28, V1], [A - 0.28, V0]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.kusak(a, b, 0, L, yt - 0.62, yt - 0.42, 0.05, [MZ.BORDUR, 235, 240, 250]); k.kusak(a, b, 0, L, yt - 0.4, yk, 0.08, R.SACAKB); }
  // korkuluk; güneyde (Bâbüssaâde yönü) ve kuzeyde merdiven açıklığı
  for (const [a, b] of [[[A, V0], [um - 2.2, V0]], [[um + 2.2, V0], [B, V0]], [[B, V0], [B, V1]], [[A, V1], [A, V0]], [[um - 5.7, V1], [A, V1]], [[B, V1], [um + 5.7, V1]]]) k.korkuluk(a, b, z, { baba: 0, h: 0.85 });
  k.basamak(um - 1.9, um + 1.9, V0 - 2.8, V0 - 0.8, y, z, 5, 'n', R.MERMER); for (const s of [-1, 1]) k.basamak(um + s * 4.2 - 1.3, um + s * 4.2 + 1.3, V1 + 0.8, V1 + 2.8, y, z, 5, 's', R.MERMER);
  // iç oda: çinili dış duvar, alt ve üst pencereler, kapılar
  const a = 29.8, b = 43.6, v0 = -78, v1 = -66.8, H = yt + 0.3, p = { w: 1.15, a: z + 0.8, b: z + 2.4, k: 'd', p: R.SEBEKE, n: [1, 1], f: R.MERMER, fw: 0.18 }, t = { w: 0.95, a: z + 3.4, b: z + 4.3, k: 's', p: R.CAM, n: [3, 3], f: R.BOYAG, fw: 0.1 }, kap = (s) => ({ s, w: 1.35, a: z, b: z + 2.2, k: 'y', p: R.KAPIK, f: R.MERMER, fw: 0.4, ft: 0.1 }), W = b - a;
  k.kutle(a, b, v0, v1, z - 0.2, H, R.KREM, { s: [kap(W / 2 - 4.2), kap(W / 2 + 4.2), { ...p, s: W / 2 }, ...dizi(W, 5, t)], n: [{ ...kap(W / 2), w: 1.6 }, { ...p, s: 2 }, { ...p, s: W - 2 }, ...dizi(W, 5, t)], e: [...dizi(11.2, 4, p), ...dizi(11.2, 4, t)], w: [...dizi(11.2, 4, p), ...dizi(11.2, 4, t)] });
  for (const s of [1.0, W / 2 - 2.4, W / 2 + 1.4, W - 2.0]) k.kusak([b, v1], [a, v1], s, s + 1.0, z + 0.6, z + 2.9, 0.03, R.CINIS); k.kusak([b, v1], [a, v1], 0, W, z + 3.0, z + 3.2, 0.03, R.BORDUR);
  k.kirma(A, B, V0, V1, yt + 0.02, 3.6, R.KURSUN, { ov: 3.6, Ks: R.SACAK, sar: -0.25, tepe: 1.2 }); k.alem(um, (V0 + V1) / 2, yt + 3.8, 1.3); k.alan([[A, V0], [B, V0], [B, V1], [A, V1]], yk - 0.03, R.SACAK, [], -1);
  // Bâbüssaâde ile bağlantı: iki yanı açık, sütunlu kısa geçit
  for (const u of [um - 4, um + 4]) for (const v of [-58.6, -61.0]) k.sutun(u, v, y, y + 4.4, 0.2, R.MERMER, { kur: 0.3 }); k.kirma(um - 4.4, um + 4.4, -62.6, -55.2, y + 4.4, 1.2, R.KURSUN, { ov: 0.8, Ks: R.SACAK });
}

export function kutuphane(k) {
  const uc = 24.75, vc = -95.2, z = y + 2.1, H = z + 6.2, w = { w: 0.95, a: z + 0.7, b: z + 2.5, k: 'd', p: R.CAMD, f: R.MERMERG, fw: 0.18, ft: 0.06 }, t = { w: 0.95, a: z + 3.6, b: z + 4.7, k: 's', p: R.CAM, n: [3, 3], f: R.MERMERG, fw: 0.16 }, F = (L, n) => [...dizi(L, n, w), ...dizi(L, n, t)];
  const X = 9.5, Y = 5.1, a = 4.6, b = 8.05;       // haç plan: kollar
  k.box(uc - X - 0.4, uc + X + 0.4, y - 1, z, vc - Y - 0.4, vc + Y + 0.4, R.MERMERG, 'b', R.MERMER); k.box(uc - a - 0.4, uc + a + 0.4, y - 1, z, vc - b - 0.3, vc + b + 0.3, R.MERMERG, 'b', R.MERMER);
  for (const [u0, u1] of [[uc - X, uc - a], [uc + a, uc + X]]) { k.kutle(u0, u1, vc - Y, vc + Y, z, H, R.MERMER, { n: F(u1 - u0, 1), s: F(u1 - u0, 1), e: F(2 * Y, 3), w: F(2 * Y, 3) }, u0 < uc - a - 0.1 ? 'e' : 'w'); k.kirma(u0, u1, vc - Y, vc + Y, H, 1.3, R.KURSUN, { ov: 0.7, Ks: R.SACAKB }); }
  k.kutle(uc - a, uc + a, vc - b, vc + Y, z, H, R.MERMER, { n: F(2 * a, 3) }); k.duvar([uc + a, vc + Y], [uc - a, vc + Y], z, H, R.MERMER, [{ s: a, w: 1.4, a: z, b: z + 2.6, k: 'b', p: R.KAPI, f: R.MERMERG, fw: 0.35, ft: 0.1 }]); k.kirma(uc - a, uc + a, vc - b, vc + b, H, 1.4, R.KURSUN, { ov: 0.8, Ks: R.SACAKB });
  k.revak([uc + a - 0.3, vc + b - 0.3], [uc - a + 0.3, vc + b - 0.3], 3, z, z + 3.6, H, R.MERMER, { th: 0.5, r: 0.21, k: 'b', K2: [R.MERMERG, R.MERMER], bas: 0.6 }); for (const s of [-1, 1]) k.duvar(...(s > 0 ? [[uc + a, vc + Y], [uc + a, vc + b]] : [[uc - a, vc + b], [uc - a, vc + Y]]), z + 4.4, H, R.MERMER);
  for (const s of [-1, 1]) { k.at(uc + s * (a + 0.4), vc + b - 1.6, 0, 0, (q) => q.basamak(s > 0 ? 0 : -4.2, s > 0 ? 4.2 : 0, -1.2, 1.2, y, z, 9, s > 0 ? 'e' : 'w', R.MERMER)); } k.korkuluk([uc + a, vc + b + 0.1], [uc - a, vc + b + 0.1], z, { h: 0.8, baba: 0 });
  // zeminde çeşme (Sultan III. Ahmed çeşmesi, güney kaidede)
  k.kusak([uc + 2, vc + b + 0.3], [uc - 2, vc + b + 0.3], 0.6, 3.4, y + 0.2, z - 0.1, 0.12, R.MERMER); k.box(uc - 0.9, uc + 0.9, y, y + 0.55, vc + b + 0.4, vc + b + 1.2, R.MERMER); k.kubbe(uc, vc, 4.0, H + 0.6, { h: 1.7, K: R.KURSUN, Kk: R.KURSUN2, pen: 0.8, sy: 0.85, alem: 1.4 });
}

export function agalarCamii(k) {
  k.at(-13, -83.6, 22.6, 0, (q) => { const p = { w: 1.2, a: y + 1.6, b: y + 3.4, k: 's', p: R.CAMD, f: R.KESME, fw: 0.2 }, t = { ...p, w: 1.0, a: y + 5.4, b: y + 6.5 }, H = y + 8.6; q.kutle(-6.6, 6.6, -13.3, 13.3, y - 1, H, R.ALM, { e: [...dizi(26.6, 6, p), ...dizi(26.6, 6, t)], w: [...dizi(26.6, 5, t)], n: [...dizi(13.2, 3, p), ...dizi(13.2, 3, t)], s: [...dizi(13.2, 3, p), ...dizi(13.2, 3, t)] }); q.at(0, 0, 90, 0, (z) => z.kirma(-13.3, 13.3, -6.6, 6.6, H, 4.4, R.KURSUN, { ov: 0.8, Ks: R.SACAKB })); });
  k.duvar([-22.4, -76.6], [-28.6, -76.6], y - 1, y + 6, R.SIVA, dizi(6, 1, pen));
}

// ---- koğuşlar: batı (Has Oda ağaları), kuzey (Hazine ve Kiler), doğu (Seferli)
export function hasOdaKogusu(k) {
  const A = -30, B = -9.6, V0 = -133.4, V1 = -100, H = y + 7.6; k.duvar([B, V0], [B, V1], y - 1, H, R.SIVA, [...dizi(33.4, 7, pen), ...dizi(33.4, 7, { ...pen, a: y + 4.7, b: y + 6.1 })]); k.duvar([B, V1], [A, V1 + 6], y - 1, H, R.SIVA); k.duvar([A, V1 + 24], [A, V0], y - 6, H, R.SIVA, dizi(57, 9, { ...pen, a: y + 4.7, b: y + 6.1 })); k.duvar([-18, V1], [-24, -77], y - 1, H - 1.4, R.SIVA, dizi(23, 4, pen));
  k.at(0, 0, 0, 0, (q) => { q.at((A + B) / 2, -116.7, 90, 0, (z) => z.kirma(-16.9, 16.9, -10.2, 10.2, H, 3.2, R.KURSUN, { ov: 0.7, Ks: R.SACAKB })); q.at(-24.6, -88.5, 90, 0, (z) => z.kirma(-11.8, 11.8, -5.4, 5.8, H - 1.4, 2.4, R.KURSUN, { ov: 0.6, Ks: R.SACAKB })); });
  k.revak([-4.4, V0 + 0.2], [-4.4, -109.8], 6, y, y + 3.4, y + 6.1, R.SIVA, { th: 0.6, r: 0.24, Kc: sutunRengi, K2: [R.MERMERG, R.MERMER] }); k.sundurma([-4.4, V0], [-4.4, -109.8], 5.2, y + 6.15, y + 7.2, R.KURSUN, { ov: 0.9, Ks: R.SACAKB }); k.box(B, -3.8, y - 1, y + 0.13, V0, -109.8, R.MZEMIN, 'bw'); for (const v of [-127, -119, -111, -84]) k.baca(-20, v, H + 1.5, H + 5.2, 0.42, R.TUGLA, R.KURSUN2);
}
function kuzeyBlok(k, U0, U1, o = {}) {
  const V0 = -164, V1 = -141.2, H = y + 7.4, L = U1 - U0, n = Math.round(L / 4.6), VI = V1 - 5.6, dis = { w: 1.05, a: L4 + 6.2, b: L4 + 8.0, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.17 };
  k.duvar([U1, VI], [U0, VI], y - 1, H, R.SIVA, [...dizi(L, n, pen), ...dizi(L, n, { ...pen, a: y + 4.7, b: y + 5.8 })]); k.duvar([U0, V0], [U1, V0], L4 - 2, H, R.SIVA, [...dizi(L, n, dis), ...dizi(L, n, { ...dis, a: L4 + 9.6, b: L4 + 11 })]); k.duvar([U1, V0], [U1, V1], L4 - 2, H, R.SIVA); k.duvar([U0, V1], [U0, V0], L4 - 2, H, R.SIVA);
  k.revak([U1, V1], [U0, V1], Math.round(L / 4), y, y + 3.4, y + 6.1, R.SIVA, { th: 0.6, r: 0.24, Kc: sutunRengi, K2: o.k2 || [R.MERMERG, R.MERMER] }); k.box(U0, U1, y - 1, y + 0.13, VI, V1 + 0.7, R.MZEMIN, 'bn'); k.kirma(U0, U1, V0, V1 - 0.2, H, 3.4, R.KURSUN, { ov: 0.9, Ks: R.SACAKB }); for (const s of [0.2, 0.5, 0.8]) k.baca(U0 + L * s, -157, H + 1.6, H + 5.4, 0.45, R.TUGLA, R.KURSUN2);
}
export function hazineKogusu(k) { kuzeyBlok(k, 13.4, 46.6); }
export function kilerKogusu(k) { kuzeyBlok(k, 49.8, 75.4); }
export function seferliKogusu(k) {
  const A = 78.9, W = 84.4, B = 105.6, V0 = -99.2, V1 = -58.5, H = y + 7.3, L = V1 - V0;
  k.revak([A, V1], [A, V0], 9, y, y + 3.5, y + 6.4, R.SIVA, { th: 0.62, r: 0.25, k: 'y', Kc: sutunRengi, fw: 0.3 }); k.duvar([W, V1], [W, V0], y - 1, H, R.SIVA, [...dizi(L, 9, pen), ...dizi(L, 9, { ...tep, a: y + 4.4, b: y + 5.5 })]); k.box(A - 0.7, W, y - 1, y + 0.13, V0, V1, R.MZEMIN, 'be'); k.sundurma([A, V1], [A, V0], 5.6, y + 6.45, y + 7.3, R.KURSUN, { ov: 0.8, Ks: R.SACAKB });
  k.duvar([B, V0], [B, V1], y - 10, H, R.KESME, dizi(L, 9, { ...pen, f: R.KESME })); k.duvar([B, V1], [W, V1], y - 2, H, R.SIVA); k.duvar([W, V0], [B, V0], y - 2, H + 2, R.SIVA); k.box(W - 0.2, B + 0.3, H, H + 0.35, V0, V1, R.KESME, 'b', R.KURSUN2);
  for (let i = 0; i < 5; i++) for (const u of [W + 5.4, W + 15.6]) k.kubbe(u, V0 + 4.1 + i * 8.12, 3.4, H + 0.35, { h: 0.6, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.6, alem: 0 });
}
export function doguKose(k) { const A = 81.2, B = 105.8, V0 = -58.4, V1 = -46.4, H = y + 6.8; k.kutle(A, B, V0, V1, y - 3, H, R.SIVA, { s: dizi(24.6, 6, { ...pen, a: y + 3 , b: y + 4.8 }), w: dizi(12, 2, pen), e: dizi(12, 3, pen) }, 'n'); k.kirma(A, B, V0, V1, H, 3, R.KURSUN, { ov: 0.7, Ks: R.SACAKB }); }

// ---- Fatih Köşkü (Enderun Hazinesi): kesme taş yüksek revak, köşede iki kubbeli salonlar, denize açık sofa
export function fatihKosku(k) {
  const A = 78.4, W = 85.2, B = 105.2, V0 = -157.6, V1 = -99.4, H = y + 9.2, L = V1 - V0, d = { w: 1.2, a: y + 1.2, b: y + 3.3, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.22 }, t = { w: 0.9, a: y + 5.2, b: y + 6.3, k: 's', p: R.KAFES, n: [5, 6], f: R.MERMERG, fw: 0.14 };
  k.revak([A, V1], [A, -141.4], 7, y, y + 4.9, H - 0.2, R.KESME, { th: 0.75, r: 0.34, k: 'y', Kc: sutunRengi, K2: null, kur: 0.35, bas: 0.95 }); k.kusak([A - 0.38, V1], [A - 0.38, -141.4], 0, 42, H - 0.55, H - 0.2, 0.16, R.KESME2);
  k.duvar([W, V1], [W, V0], y - 1, H, R.SIVA, [...[4, 12, 27, 35, 43, 51].map((s) => ({ ...d, s })), { s: 20, w: 2.0, a: y, b: y + 2.9, k: 'b', p: R.KAPI, f: R.KESME, fw: 0.75, ft: 0.14 }, ...dizi(L, 9, t)]); k.box(A - 0.8, W, y - 1, y + 0.16, -141.6, V1, R.MZEMIN, 'be'); k.sundurma([A, V1], [A, -141.4], 7, H - 0.15, H + 0.7, R.KURSUN, { ov: 0.7, Ks: R.SACAKB });
  // salonlar; denize bakan köşede açık sofa (dört kemer)
  k.duvar([B, V0], [B, V0 + 12], L4 - 12, y - 0.1, R.KESME); k.duvar([B, V0 + 12], [B, V1], L4 - 12, H, R.KESME, [...dizi(L - 12, 7, { ...d, f: R.KESME }), ...dizi(L - 12, 7, { ...t, p: R.CAM, n: [3, 3] })]); k.duvar([75.4, V0], [B, V0], L4 - 9, y - 0.1, R.KESME, dizi(29.6, 6, { w: 1.5, a: L4 - 3, b: L4 - 0.4, k: 's', p: R.CAMD, f: R.KESME2, fw: 0.3 })); k.duvar([75.4, V0], [B - 12, V0], y - 0.1, H, R.SIVA, dizi(17.8, 4, d)); k.duvar([B, V1], [W, V1], y - 2, H, R.KESME); k.duvar([75.6, -141.4], [75.4, V0], L4 - 2, H, R.SIVA, dizi(16, 3, d)); k.duvar([W, -141.4], [75.6, -141.4], y - 1, H, R.SIVA);
  const S0 = B - 12, S1 = V0 + 12; k.alan([[S0, V0], [B, V0], [B, S1], [S0, S1]], y + 0.1, R.MZEMIN); k.revak([B - 0.5, V0 + 0.5], [B - 0.5, S1], 3, y, y + 4.3, H, R.KESME, { th: 0.7, r: 0.3, k: 'y', K2: [R.MERMERG, R.MERMER], Kc: sutunRengi }); k.revak([S0, V0 + 0.5], [B - 0.5, V0 + 0.5], 3, y, y + 4.3, H, R.KESME, { th: 0.7, r: 0.3, k: 'y', K2: [R.MERMERG, R.MERMER], Kc: sutunRengi, uc: [1, 0] }); k.duvar([S0, V0], [S0, S1], y, H, R.SIVA, dizi(12, 2, d)); k.duvar([B, S1], [S0, S1], y, H, R.SIVA, dizi(12, 2, d)); k.korkuluk([B - 0.3, V0 + 0.3], [B - 0.3, S1], y + 0.1); k.korkuluk([S0, V0 + 0.3], [B - 0.3, V0 + 0.3], y + 0.1);
  k.box(75.2, B + 0.4, H, H + 0.45, V0 - 0.4, V1 + 0.2, R.KESME, '', R.KURSUN2); for (const [u, v, r, h] of [[95.2, -112, 5.6, 1.6], [95.2, -132.5, 5.4, 1.6], [84.5, -150, 4.4, 1.2], [99.2, -151.4, 4.6, 1.2]]) k.kubbe(u, v, r, H + 0.45, { h, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.66, pen: h > 1.5 ? 0.9 : 0, alem: 1.2 });
}

// ---- Has Oda (Kutsal Emanetler): dört kubbeli oda; güneyde avlu revağı, kuzey ve batıda havuzlu terasa bakan revak
export function hasOda(k) {
  const A = -37.6, B = 10.6, V0 = -160.4, V1 = -138.6, H = y + 9.4, L = B - A, p = { w: 1.2, a: y + 1.0, b: y + 2.9, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.2 }, t = { w: 1.0, a: y + 5.6, b: y + 6.8, k: 's', p: R.CAM, n: [3, 3], f: R.MERMERG, fw: 0.14 };
  k.duvar([B, V1], [-30, V1], y - 1, H, R.SIVA, [...[4, 9, 14, 25, 30, 35].map((s) => ({ ...p, s })), { s: 19.5, w: 2.1, a: y, b: y + 2.9, k: 'y', p: R.KAPI, f: R.MERMER, fw: 0.55, ft: 0.12 }]); for (const s of [2.0, 6.5, 11.5, 16.4, 22.6, 27.5, 32.5]) k.kusak([B, V1], [-30, V1], s - 0.75, s + 0.75, y + 0.9, y + 3.4, 0.03, R.CINIH); k.kusak([B, V1], [-30, V1], 0, 40, y + 3.55, y + 3.85, 0.03, R.BORDUR);
  k.revak([B, -133.8], [-29.8, -133.8], 9, y, y + 3.6, y + 6.4, R.SIVA, { th: 0.62, r: 0.26, Kc: sutunRengi, K2: [R.MERMERG, R.MERMER] }); k.box(-30, B, y - 1, y + 0.14, V1, -133.1, R.MZEMIN, 'bn'); k.sundurma([B, -133.8], [-29.8, -133.8], 5, y + 6.45, y + 7.6, R.KURSUN, { ov: 0.9, Ks: R.SACAKB });
  // terasa bakan çinili yüzler
  k.duvar([A + 8, V0], [B, V0], y - 5, H, R.SIVA, [...dizi(L - 8, 8, p), ...dizi(L - 8, 8, t)]); k.kusak([A + 8, V0], [B, V0], 0, L - 8, y + 3.2, y + 3.6, 0.03, R.BORDUR); for (let i = 0; i < 9; i++) { const s = i * 5.03 - 1.4; k.kusak([A + 8, V0], [B, V0], Math.max(0, s), Math.min(L - 8, s + 2.8), y + 0.9, y + 3.15, 0.03, i % 2 ? R.CINIS : R.CINIH); }
  k.duvar([A + 8, -133.6], [A + 8, V0], y - 9, H, R.SIVA, [...dizi(26.8, 5, p), ...dizi(26.8, 5, t)]); k.duvar([B, V0], [B, V1], y - 3, H, R.SIVA, dizi(21.8, 4, t));
  const O = { th: 0.6, r: 0.27, k: 's', K2: [[MZ.MERMER, 178, 122, 108], R.MERMER], Kc: (i) => [R.YESIL, R.MERMER, R.PORFIR, R.GRANIT][i % 4] }; k.revak([A + 0.4, -168.8], [-3.4, -168.8], 7, LT, LT + 3.7, y + 6.9, R.SIVA, O); k.revak([A + 0.4, -154.4], [A + 0.4, -168.8], 3, LT, LT + 3.7, y + 6.9, R.SIVA, { ...O, uc: [1, 0] });
  k.sundurma([A + 0.4, -168.8], [-3.4, -168.8], 8.4, y + 6.95, y + 8.8, R.KURSUN, { ov: 1.8, Ks: R.SACAK }); k.sundurma([A + 0.4, -154.4], [A + 0.4, -168.8], 7.6, y + 6.95, y + 8.8, R.KURSUN, { ov: 1.6, Ks: R.SACAK });
  k.box(A + 7.6, B + 0.4, H, H + 0.45, V0 - 0.4, V1 + 0.4, R.KESME, '', R.KURSUN2); for (const [u, v] of [[-23.6, -155], [-23.6, -144], [-9.9, -155], [-9.9, -144], [3.8, -155], [3.8, -144]]) k.kubbe(u, v, 4.7, H + 0.45, { h: 1.5, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.72, pen: 0.8, alem: 1.1 });
}
