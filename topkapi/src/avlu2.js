// Birinci avlu cephesi ve İkinci Avlu (Divan Meydanı): Bâbüsselâm, mutfaklar, Kubbealtı, Adalet Kulesi, Dış Hazine, Bâbüssaâde, revaklar, Has Ahırlar, Baltacılar.
import { MZ, dizi } from './kit.js?v=20261223b';
import { R, L1, L2, L3, LA, sutunRengi } from './ortak.js?v=20261223b';
const PI = Math.PI;

// Türk bayrağı: g eninde (boyu 2/3), iki yüzlü, hafif dalgalı
export function bayrak(k, u, y, v, g) {
  const h = g / 1.5, z = (x) => 0.09 * g * Math.sin(x * 4.4) * x, n = 8, B = [MZ.DUZ, 255, 255, 255], K = [MZ.DUZ, 206, 30, 40], S = (x, t, d) => [u + x * g, y + t * h, v + z(x) + d];
  for (const s of [-1, 1]) { for (let i = 0; i < n; i++) k.quad(S(i / n, 0, 0), S((i + 1) / n, 0, 0), S((i + 1) / n, 1, 0), S(i / n, 1, 0), K, [0, 0, s]); const d = 0.02 * s, c = (m, r, a) => [m + (r * Math.cos(a)) / 1.5, 0.5 + r * Math.sin(a)], N = k.q > 1 ? 18 : 8;
    for (let i = 0; i < N; i++) { const p = 0.72 + ((2 * PI - 1.44) * i) / N, q = 0.72 + ((2 * PI - 1.44) * (i + 1)) / N, f = (a) => c(1 / 3, 0.25, a), e = (a) => { const o = f(a), dx = (o[0] - 0.375) * 1.5, dy = o[1] - 0.5, l = Math.hypot(dx, dy) || 1, r = Math.min(0.2, l); return [0.375 + (dx / l) * r / 1.5, 0.5 + (dy / l) * r]; }; k.quad(S(...f(p), d), S(...f(q), d), S(...e(q), d), S(...e(p), d), B, [0, 0, s]); }
    for (let i = 0; i < 5; i++) { const a = PI + (i * 2 * PI) / 5, o = c(0.535, 0.125, a), l = c(0.535, 0.048, a - PI / 5), r = c(0.535, 0.048, a + PI / 5); k.face([S(...o, d), S(...l, d), S(0.535, 0.5, d), S(...r, d)], B, [0, 0, s]); } }
}
// ---- Bâbüsselâm (Orta Kapı): sekizgen iki kule, konsollu yürüyüş yolu, sivri uçlu dendanlar, derin kemerli kapı
export function babusselam(k) {
  const G = L1, HW = 10.4, RT = 2.85, C = [-0.75, 17.65], VT = 128.9, VF = 128.2, U0 = 1.7, U1 = 15.2, um = 8.45, dk = PI / 8;
  for (const u of C) {
    const y = G - 2, a0 = dk, P = (r) => r / Math.cos(dk), t = { sm: false, a0, a1: a0 + 2 * PI };
    k.torna(u, VT, [[P(RT + 0.12), y], [P(RT + 0.12), G + 0.5], [P(RT), G + 0.7], [P(RT), G + 7.2], [P(RT + 0.07), G + 7.25], [P(RT + 0.07), G + 7.5], [P(RT - 0.05), G + 7.6], [P(RT - 0.05), G + 13.47]], R.KESME, 8, t);
    k.torna(u, VT, [[P(RT + 0.38), G + 13.5], [P(RT + 0.38), G + 16.1]], R.KESME, 8, t); k.torna(u, VT, [[P(RT - 0.05), G + 13.45], [P(RT + 0.38), G + 13.5]], R.KESME2, 8, t);
    for (let i = 0; i < 8; i++) {                       // her yüzde konsollar, pencere ve mazgal
      const a = a0 + ((i + 0.5) * PI) / 4, deg = (a * 180) / PI + 90;
      k.at(u + (RT + 0.38) * Math.cos(a), VT + (RT + 0.38) * Math.sin(a), deg, 0, (q) => {
        q.at(0, 0, 180, 0, (z) => { const w = 1.32; for (let j = 0; j < (z.q > 1 ? 4 : 2); j++) { const s = -w + (2 * w * (j + 0.5)) / (z.q > 1 ? 4 : 2); z.box(s - 0.15, s + 0.15, G + 12.75, G + 13.5, 0.04, 0.46, R.KESME2, 's'); }
          const p = [[-0.36, G + 14.1], [0.36, G + 14.1], [0.36, G + 15.0], [0.18, G + 15.35], [-0.18, G + 15.35], [-0.36, G + 15.0]]; z.face(p.map((c) => [c[0], c[1], -0.03]), R.KARA, [0, 0, -1]); });
      });
      for (const y0 of [G + 2.4, G + 5.0, G + 9.4]) k.at(u + (RT + 0.02) * Math.cos(a), VT + (RT + 0.02) * Math.sin(a), deg + 180, 0, (q) => q.quad([-0.07, y0, 0], [0.07, y0, 0], [0.07, y0 + 0.75, 0], [-0.07, y0 + 0.75, 0], R.KARA, [0, 0, -1]));
    }
    k.kulah(u, VT, P(RT + 0.38), G + 16.1, 8.3, 8, R.KURSUN, { a0: dk, ov: 0.35 }); k.alem(u, VT, G + 24.2, 1.15);
  }
  // kapı duvarı: büyük kemer içinde ikinci kapı
  const F = [[U1, VF], [U0, VF]], L = U1 - U0, sm = L / 2 + (U1 + U0) / 2 - um;
  k.duvar(...F, G - 2, G + HW, R.KESME, [{ s: sm, w: 6.3, a: G - 0.1, b: G + 4.8, k: 'y', p: null, d: 2.3, f: R.MERMER, fw: 0.35, ft: 0.06 }]);
  const IV = VF - 2.3, I0 = [um + 3.15, IV], I1 = [um - 3.15, IV];
  k.duvar(I0, I1, G - 1, G + 8.1, R.KESME, [{ s: 3.15, w: 3.0, a: G - 0.1, b: G + 3.1, k: 's', p: null, d: 1.4, f: R.MERMER, fw: 0.4 }]);
  k.pano(I0, I1, 1.75, 4.55, G + 5.75, G + 6.75, 0.06, R.KITABE); k.kusak(I0, I1, 1.65, 4.65, G + 5.65, G + 5.75, 0.1, R.ALTINB); k.kusak(I0, I1, 1.65, 4.65, G + 6.75, G + 6.85, 0.1, R.ALTINB);
  for (const s of [0.75, 5.55]) k.pano(I0, I1, s - 0.38, s + 0.38, G + 2.1, G + 3.4, 0.05, R.LEVHA, [0, 0, 0.5, 0.35]);
  k.at(um, IV + 0.1, 0, 0, (q) => { q.torna(0, 0, [[0.42, G + 5.0], [0.42, G + 5.02]], R.ALTINB, 12); }); k.pano(I0, I1, 2.85, 3.45, G + 4.95, G + 5.5, 0.08, R.ALTINB);
  // geçit + iki yanda kapıcı odaları, üstte yürüyüş yolu
  const VB = 113.4, KW = 2.6; for (const s of [-1, 1]) k.duvar(...(s < 0 ? [[um - KW, IV - 1.4], [um - KW, VB]] : [[um + KW, VB], [um + KW, IV - 1.4]]).reverse(), G - 1, G + 5.2, R.SIVAK, []); k.alan([[um - KW, VB], [um + KW, VB], [um + KW, IV], [um - KW, IV]], G + 5.2, R.SACAKB, [], -1);
  k.alan([[um - KW, VB - 0.3], [um + KW, VB - 0.3], [um + KW, IV + 0.1], [um - KW, IV + 0.1]], L2 + 0.24, R.DOSEME);
  k.box(U0, U1, G + HW, G + HW + 0.02, VF - 6, VF, R.DOSEME, 'b'); k.duvar([U0 - 2, VF - 6], [U1 + 2, VF - 6], G + 4, G + HW + 0.5, R.KESME2); for (const [a, b] of [[[U1, VF - 6], [U1, VF]], [[U0, VF], [U0, VF - 6]]]) k.duvar(a, b, G + 6, G + HW, R.KESME2);
  { const n = k.q > 1 ? 15 : 8; for (let i = 0; i < n; i++) { const u = U0 + 0.5 + ((L - 1) * i) / (n - 1); k.box(u - 0.17, u + 0.17, G + HW - 0.95, G + HW - 0.1, VF, VF + 0.55, R.KESME2, 'n'); } k.box(U0, U1, G + HW - 0.1, G + HW + 0.45, VF - 0.2, VF + 0.6, R.KESME, ''); k.at(U1, VF + 0.55, 180, 0, (q) => q.dendan([0, 0], [L, 0], G + HW + 0.45, 1.5, 0.95, 0.36, 0.5, R.KESME, 0.42)); if (k.q > 1) for (let i = 0; i < 10; i++) { const u = U0 + 0.55 + i * 1.315; k.torna(u, VF + 0.3, [[0.05, G + HW + 2.2], [0.1, G + HW + 2.45], [0.02, G + HW + 2.75]], R.KESME, 5); } }
  k.cubuk([um, G + HW, VF - 1.2], [um, G + HW + 6.2, VF - 1.2], 0.05, R.MERMERG); bayrak(k, um + 0.05, G + HW + 4.9, VF - 1.2, 1.9);
  // iç yapı: odalar + avluya bakan revak (10 sütun), geniş saçaklı kurşun çatı
  const A0 = -11.2, A1 = 33.2, H = 6.9, pen = { w: 1.05, a: G + 1.3, b: G + 3.0, k: 'd', p: R.CAMD, f: R.MERMER, fw: 0.2 };
  k.duvar([A1, VF - 3], [C[1] + RT, VF - 3], G - 2, G + 7.4, R.MOLOZ); k.duvar([C[0] - RT, VF - 3], [A0, VF - 3], G - 2, G + 7.4, R.MOLOZ); k.duvar([A1, VB], [A1, VF - 3], G - 2, G + H, R.MOLOZ, dizi(VF - 3 - VB, 2, pen)); k.duvar([A0, VF - 3], [A0, VB], G - 2, G + H, R.MOLOZ, dizi(VF - 3 - VB, 2, pen));
  k.duvar([A0, VB], [A1, VB], L2 - 1, G + H, R.SIVA, [{ s: um - A0, w: 3.4, a: L2 + 0.1, b: L2 + 3.2, k: 's', p: null, d: 1.0, f: R.MERMER, fw: 0.5 }, ...[4, 10, 15, 25, 30.5, 36.5, 41].map((s) => ({ ...pen, s, a: L2 + 1.2, b: L2 + 3.1 }))]);
  const VR = 105.3; for (const [a, b, n, uc] of [[A1 - 0.6, um + 2, 6, [1, 1]], [um + 2, um - 2, 1, [0, 0]], [um - 2, A0 + 0.6, 4, [1, 1]]]) k.revak([a, VR], [b, VR], n, L2, L2 + 3.9, L2 + 6.5, R.KREM, { th: 0.62, r: 0.27, k: 's', K2: [R.MERMERG, R.MERMER], Kc: sutunRengi, uc });
  for (const u of [A0 + 0.6, A1 - 0.6]) k.revak(u > 0 ? [u, VB] : [u, VR], u > 0 ? [u, VR] : [u, VB], 2, L2, L2 + 3.9, L2 + 6.5, R.KREM, { th: 0.6, r: 0.27, uc: [0, 0], Kc: sutunRengi, K2: [R.MERMERG, R.MERMER] });
  k.box(A0, A1, L2 - 1, L2 + 0.12, VR - 0.7, VB, R.MZEMIN, 'bs');
  k.kirma(A0, A1, VR - 0.3, VF - 3.2, G + 6.75, 4.0, R.KURSUN, { ov: 1.9, Ks: R.SACAK, sar: 0.35 });
}

// ---- Orta Kapı'nın iki yanındaki avlu duvarı (taş-tuğla, kiremit harpuştalı)
export function avluDuvari(k) {
  const pen = { w: 1.0, a: L1 + 3.6, b: L1 + 5.0, k: 'd', p: R.CAMD, f: R.KESME, fw: 0.16 };
  const parca = (a, b, h, ac = []) => { k.duvar(a, b, L1 - 4, L1 + h, R.MOLOZ, ac); k.duvar(b.map((x, i) => x + (i ? -1.2 : 0)), a.map((x, i) => x + (i ? -1.2 : 0)), L2 - 3, L1 + h, R.MOLOZ); const u0 = Math.min(a[0], b[0]), u1 = Math.max(a[0], b[0]), v = a[1]; k.besik(u0, u1, v - 1.2, v, L1 + h, 0.55, R.KIREMIT, R.MOLOZ, { ov: 0.25, uc: 0 }); for (const [u, s] of [[u0, 1], [u1, -1]]) k.quad([u, L2 - 3, v - 1.2], [u, L2 - 3, v], [u, L1 + h, v], [u, L1 + h, v - 1.2], R.MOLOZ, [-s, 0, 0]); };
  parca([68, 125.6], [33.2, 125.6], 6.6, [{ ...pen, s: 25 }]); parca([110, 125.8], [68, 125.6], 5.9, [{ s: 9, w: 3, a: L1, b: L1 + 3.4, k: 'd', p: R.KAPIK, f: R.KESME, fw: 0.3 }, { ...pen, s: 24 }, { ...pen, s: 33 }]);
  parca([-11.2, 125.4], [-54, 126], 7.6, [{ ...pen, s: 6 }, { ...pen, s: 15 }, { ...pen, s: 27 }]); parca([-54, 126], [-97, 125], 7.0);
}

// ---- Matbah-ı Âmire: avlu revağı, iç yol, on gözlü asıl mutfak; kubbeler ve iki sıra baca
export function mutfaklar(k) {
  const U = 69.6, V0 = -38.5, V1 = 118, n = 34, pen = { w: 1.05, a: L2 + 1.2, b: L2 + 2.9, k: 'd', p: R.CAMD, f: R.MERMER, fw: 0.18 };
  k.revak([U, V1], [U, V0], n, L2, L2 + 3.3, L2 + 5.35, R.ALM, { th: 0.6, r: 0.22, k: 's', K2: [R.TUGLA, R.KESME], Kc: sutunRengi, kur: 0.2 }); k.sundurma([U, V1], [U, V0], 6.6, L2 + 5.4, L2 + 7.2, R.KURSUN, { ov: 1.1, Ks: R.SACAKK });
  k.box(U - 0.6, 75.6, L2 - 1, L2 + 0.14, V0, V1, R.DOSEME, 'be');
  // revak arkasındaki odalar ve iç yola açılan üç kapı
  const kap = [30, 78, 128].map((s) => ({ s, w: 3.2, a: L2 + 0.05, b: L2 + 2.8, k: 's', p: null, d: 0.9, f: R.MERMER, fw: 0.4 })), L = V1 - V0, od = []; for (let s = 5; s < L; s += 4.6) if (kap.every((x) => Math.abs(x.s - s) > 3)) od.push({ ...pen, s });
  k.duvar([75.6, V1], [75.6, V0], L2 - 2, L2 + 7.3, R.MOLOZ, [...kap, ...od]); for (const [a, b] of [[-38.5, -13.6], [-8.6, 34.4], [39.6, 84.4], [89.6, 118]].map(([a, b]) => [Math.max(a, V0), b])) { k.duvar([81.3, a], [81.3, b], L2 - 2, L2 + 6.4, R.ALM, dizi(b - a, Math.round((b - a) / 4), pen)); k.duvar([75.6, a], [81.3, a], L2 - 1, L2 + 7, R.ALM); k.duvar([81.3, b], [75.6, b], L2 - 1, L2 + 7, R.ALM); k.at(78.45, (a + b) / 2, 90, 0, (q) => q.besik(-(b - a) / 2, (b - a) / 2, -2.85, 2.85, L2 + 6.4, 1.7, R.KURSUN, R.ALM, { ov: 0.35, uc: 0.1 })); }
  // asıl mutfak: 10 göz
  const A = 86.6, B = 107.4, C0 = -45.5, C1 = 67, N = 10, g = (C1 - C0) / N, H = 9.2, kapi = dizi(C1 - C0, N, { w: 2.2, a: L2, b: L2 + 2.6, k: 's', p: R.KAPIK, f: R.KESME, fw: 0.35 }), ust = dizi(C1 - C0, N, { w: 1.5, a: L2 + 5.0, b: L2 + 6.6, k: 's', p: R.CAMD, f: R.KESME, fw: 0.2 });
  k.duvar([A, C1], [A, C0], L2 - 2, L2 + H, R.ALM, [...kapi, ...ust]); k.duvar([B, C0], [B, C1], L2 - 9, L2 + H, R.ALM, dizi(C1 - C0, N * 2, { w: 1.3, a: L2 + 3.2, b: L2 + 5.2, k: 's', p: R.CAMD, f: R.KESME, fw: 0.2 })); k.duvar([A, C0], [B, C0], L2 - 5, L2 + H, R.ALM); k.duvar([B, C1], [A, C1], L2 - 2, L2 + H, R.ALM);
  for (let i = 0; i <= N; i++) { const v = C0 + g * i; k.box(B, B + 1.3, L2 - 9, L2 + 6.8, v - 0.8, v + 0.8, R.KESME2, 'bw'); }
  k.box(A - 0.4, B + 0.4, L2 + H, L2 + H + 0.45, C0 - 0.4, C1 + 0.4, R.KESME, 'bt'); k.quad([A - 0.4, L2 + H + 0.45, C0 - 0.4], [B + 0.4, L2 + H + 0.45, C0 - 0.4], [B + 0.4, L2 + H + 0.45, C1 + 0.4], [A - 0.4, L2 + H + 0.45, C1 + 0.4], R.KURSUN2, [0, 1, 0]);
  for (let i = 0; i < N; i++) {
    const v = C0 + g * (i + 0.5), y = L2 + H + 0.45;
    k.kubbe(A + 5.1, v, 4.1, y, { h: 1.3, sy: 0.62, K: R.KURSUN, Kk: R.KURSUN2, alem: 0 }); k.torna(A + 5.1, v, [[0.7, y + 3.7], [0.7, y + 4.6], [0.05, y + 5.4]], [R.CAMD, R.KURSUN], 8, { sm: false });
    // ocak davlumbazı: geniş piramit + kısa baca; arkada uzun konik baca
    const P4 = { sm: false, a0: PI / 4, a1: PI / 4 + 2 * PI }; k.torna(A + 13.4, v, [[6.0, y], [1.25, y + 5.2]], R.KURSUN, 4, P4); k.torna(A + 13.4, v, [[1.15, y + 5.0], [1.0, y + 7.0], [1.25, y + 7.05], [1.25, y + 7.3], [0.05, y + 8.2]], [R.KESME, R.KESME, R.KESME, R.KURSUN], 8, { sm: false });
    k.torna(B - 2.3, v, [[2.3, y - 0.2], [1.55, y + 2.4], [0.95, y + 8.8], [1.2, y + 8.85], [1.2, y + 9.2], [0.05, y + 10.4]], [R.KESME, R.KESME, R.KESME, R.KESME, R.KURSUN], 8, { sm: false });
  }
  // güneyde kiler ve şirvanîler bölümü
  const D0 = 95.2, S = [67, 125]; k.duvar([D0, S[1]], [D0, S[0]], L2 - 2, L2 + 7.2, R.ALM, dizi(58, 12, { w: 1.2, a: L2 + 1.4, b: L2 + 3.4, k: 's', p: R.CAMD, f: R.KESME, fw: 0.18 })); k.duvar([B, S[0]], [B + 0.6, S[1]], L2 - 8, L2 + 7.2, R.ALM, dizi(58, 14, { w: 1.1, a: L2 + 2.4, b: L2 + 4.2, k: 's', p: R.CAMD, f: R.KESME, fw: 0.18 })); k.duvar([B + 0.6, S[1]], [D0, S[1]], L2 - 4, L2 + 7.2, R.ALM);
  k.at((D0 + B) / 2, 96, 90, 0, (q) => q.kirma(-29, 29, -6.2, 6.4, L2 + 7.2, 3.0, R.KURSUN, { ov: 0.6 })); for (const v of [78, 90, 102, 114]) k.baca(B - 2.5, v, L2 + 7.5, L2 + 11, 0.55, R.TUGLA, R.KURSUN2);
}

// ---- Kubbealtı (Divân-ı Hümâyun): üç kubbe, iki cepheli geniş saçaklı revak, yaldızlı şebekeler
export function kubbealti(k) {
  const A = -31.4, B = -19.6, V0 = -13.9, V1 = 12.8, y = L2 + 0.55, H = 8.3, E = [[B, V0], [B, V1]], S = [[B, V1], [A - 6, V1]], sb = (s, w = 1.75) => ({ s, w, a: y + 1.35, b: y + 3.55, k: 'd', p: R.SEBEKE, n: [1, 1], d: 0.18, f: R.ALTINB, fw: 0.14, ft: 0.06 }), us = (s) => ({ s, w: 2.6, a: y + 4.5, b: y + 5.15, k: 'y', p: R.SEBEKE, n: [1.3, 0.8], d: 0.15, f: R.ALTINB, fw: 0.18, ft: 0.07 });
  // iç oda duvarları iç mekânda (ic.js) kurulur; burada dış yüz
  k.duvar(...E, L2 - 1, L2 + H, R.BOYAY, [sb(3), sb(6.4), sb(11.4), sb(15.4), sb(19.6), sb(25.4), { s: 22.55, w: 1.75, a: y, b: y + 2.6, k: 'b', p: null, d: 0.7, f: R.ALTINB, fw: 0.26, ft: 0.09 }, { s: 13.4, w: 1.6, a: y, b: y + 2.5, k: 'b', p: R.KARA, d: 0.5, f: R.ALTINB, fw: 0.26, ft: 0.09 }, us(4.7), us(13.4), us(22.5)]);
  k.duvar(...S, L2 - 1, L2 + H, R.KREM, [sb(3), sb(6), us(4.5), { s: 13.2, w: 1.1, a: y, b: y + 2.0, k: 's', p: R.KAPI, f: R.KESME, fw: 0.4, ft: 0.08 }]);
  for (const [f, L, Q] of [[E, 26.7, [0.7, 8.9, 17.8, 26]], [S, 17.8, [0.4, 9, 17.4]]]) { for (const s of Q) { k.kusak(...f, s - 0.32, s + 0.32, y, y + 5.2, 0.12, R.MERMERG); k.kusak(...f, s - 0.4, s + 0.4, y + 5.2, y + 5.5, 0.2, R.ALTINB); } k.kusak(...f, 0, L, y + 0.7, y + 0.82, 0.05, R.ALTINB); k.kusak(...f, 0, L, y + 4.05, y + 4.2, 0.08, R.ALTINB); k.kusak(...f, 0, L, y + 6.8, y + 6.95, 0.08, R.BOYAG); }
  k.duvar([A, V1], [A, V0], L2 - 1, L2 + H, R.ALM); k.duvar([A, V0], [B, V0], L2 - 1, L2 + H, R.ALM);
  // sofa (iki basamaklı mermer) + revak
  const X = -14.9, Z = 24.3, W = -37.4, P = [[B - 0.1, V0], [X + 0.6, V0], [X + 0.6, Z + 0.6], [W, Z + 0.6], [W, V1 - 0.1], [B - 0.1, V1 - 0.1]]; k.prizma(P, L2 - 1, L2 + 0.28, R.MERMER); k.prizma([[B - 0.1, V0], [X + 0.25, V0], [X + 0.25, Z + 0.25], [W, Z + 0.25], [W, V1 - 0.1], [B - 0.1, V1 - 0.1]], L2 + 0.2, L2 + 0.55, R.MERMER, R.MZEMIN);
  const O = { th: 0.6, r: 0.3, k: 'b', bas: 0.85, kur: 0.45, Kc: (i) => [R.YESIL, R.MERMER, R.PORFIR, R.MERMERG][i % 4], K2: null }; k.revak([X, V0 + 0.6], [X, Z], 7, y, y + 4.3, y + 6.7, R.BOYAY, O); k.revak([X, Z], [W + 0.4, Z], 4, y, y + 4.3, y + 6.7, R.BOYAY, { ...O, uc: [0, 1] });
  for (const [a, b, L] of [[[X + 0.32, V0 + 0.6], [X + 0.32, Z], 37.6], [[X, Z + 0.32], [W + 0.4, Z + 0.32], 22]]) { k.kusak(a, b, 0, L, y + 6.35, y + 6.7, 0.1, R.ALTINB); k.kusak(a, b, 0, L, y + 5.95, y + 6.05, 0.05, R.BOYAG); }
  // çatı: iki kanat, geniş saçak (yeşil-altın kafesli), kurşun
  const s0 = y + 6.75, ov = 2.3, e = 0.29, X0 = X + ov, Z0 = Z + ov, Xi = X - 7, Zi = Z - 7, ya = s0 - e * ov, yi = s0 + e * 7, yu = yi + e * 4.4;
  for (const [d, Kc, n] of [[0.18, R.KURSUN, 1], [0, R.SACAKY, -1]]) { k.quad([X0, ya + d, V0 - 0.4], [X0, ya + d, Z0], [Xi, yi + d, Zi], [Xi, yi + d, V0 - 0.4], Kc, [e * n, n, 0]); k.quad([X0, ya + d, Z0], [W - 0.4, ya + d, Z0], [W - 0.4, yi + d, Zi], [Xi, yi + d, Zi], Kc, [0, n, e * n]); k.quad([Xi, yi + d, Zi], [W - 0.4, yi + d, Zi], [W - 0.4, yu + d, V1], [Xi, yu + d, V1], Kc, [0, n, e * n]); k.face([[Xi, yi + d, Zi], [Xi, yu + d, V1], [Xi, yi + d, V1]], Kc, [1, 0, 0]); }
  k.quad([X0, ya, V0 - 0.4], [X0, ya, Z0], [X0, ya + 0.18, Z0], [X0, ya + 0.18, V0 - 0.4], R.BOYAG, [1, 0, 0]); k.quad([X0, ya, Z0], [W - 0.4, ya, Z0], [W - 0.4, ya + 0.18, Z0], [X0, ya + 0.18, Z0], R.BOYAG, [0, 0, 1]); k.quad([X0, ya, V0 - 0.4], [X0, ya + 0.18, V0 - 0.4], [Xi, yi + 0.18, V0 - 0.4], [Xi, yi, V0 - 0.4], R.BOYAG, [0, 0, -1]); k.quad([W - 0.4, ya, Z0], [W - 0.4, ya + 0.18, Z0], [W - 0.4, yu + 0.18, V1], [W - 0.4, yu, V1], R.BOYAG, [-1, 0, 0]);
  if (k.q > 1) for (let i = 0; i < 7; i++) { const v = V0 + 0.6 + (Z - V0 - 0.6) * (i / 7); k.cubuk([X + 0.3, y + 4.6, v], [X + 2.1, s0 - 0.35, v], 0.07, R.ALTINB); }
  k.box(A, B, L2 + H, L2 + H + 0.5, V0, V1, R.KESME, 'b', R.KURSUN2); for (const [v, r] of [[8.35, 4.0], [-0.6, 4.0], [-9.5, 3.9]]) k.kubbe((A + B) / 2, v, r, L2 + H + 0.5, { h: 1.7, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.8, pen: 0.8, alem: 1.1 });
}

// ---- Adalet Kulesi: kagir gövde, konsollu balkon, dört yüzü kemer pencereli ve köşe sütunlu köşk, yay alınlık, sekizgen sivri külah
export function adaletKulesi(k) {
  const uc = -35.35, vc = 8.75, r = 4.3, G = L2, Y = G + 20.5, D = { sm: false, a0: PI / 8, a1: PI / 8 + 2 * PI };
  k.at(uc, vc, 0, 0, (q) => {
    const pen = (h, w = 0.9) => ({ s: r, w, a: h, b: h + 1.3, k: 's', p: R.CAMD, f: R.KESME2, fw: 0.15 }); q.kutle(-r, r, -r, r, G - 3, G + 9.5, R.ALM, { n: [pen(G + 6)], s: [pen(G + 6)], e: [pen(G + 6)], w: [pen(G + 6)] }); q.kutle(-r + 0.12, r - 0.12, -r + 0.12, r - 0.12, G + 9.5, Y - 1.1, R.KESME, { n: [pen(G + 14, 0.7)], s: [pen(G + 14, 0.7)], e: [pen(G + 14, 0.7)], w: [pen(G + 14, 0.7)] }); q.box(-r - 0.05, r + 0.05, G + 9.3, G + 9.6, -r - 0.05, r + 0.05, R.KESME2, '');
    for (let i = 0; i < 4; i++) q.at(0, 0, 90 * i, 0, (z) => { const n = z.q > 1 ? 11 : 5; for (let j = 0; j < n; j++) { const s = -r + 0.35 + ((2 * r - 0.7) * j) / (n - 1); z.box(s - 0.17, s + 0.17, Y - 1.05, Y - 0.35, -r - 0.38, -r + 0.12, R.KESME2, 's'); } });
    q.box(-r - 0.55, r + 0.55, Y - 0.35, Y, -r - 0.55, r + 0.55, R.KESME, '', R.DOSEME);
    if (q.q > 1) for (let i = 0; i < 4; i++) q.at(0, 0, 90 * i, 0, (z) => { z.box(-r - 0.5, r + 0.5, Y + 0.95, Y + 1.0, -r - 0.5, -r - 0.45, R.DEMIR, ''); for (let j = 0; j <= 6; j++) { const s = -r - 0.48 + ((2 * r + 0.96) * j) / 6; z.box(s - 0.03, s + 0.03, Y, Y + 0.95, -r - 0.5, -r - 0.45, R.DEMIR); } });
    const c = 3.25, H = 8.2;                          // köşk
    for (let i = 0; i < 4; i++) q.at(0, 0, 90 * i, 0, (z) => {
      z.duvar([-c, -c], [c, -c], Y, Y + H, R.KESME, [{ s: c, w: 2.7, a: Y + 0.5, b: Y + 5.0, k: 'y', p: R.CAMD, n: [4, 8], d: 0.55, f: R.KESME2, fw: 0.36, ft: 0.12 }]);
      for (const s of [-c - 0.18, c + 0.18, -c + 1.05, c - 1.05]) z.sutun(s, -c - 0.28, Y + 0.2, Y + H - 0.9, 0.27, R.KESME, { Kb: R.KESME, bil: 0, bas: 0.72, bh: 0.85 }); z.box(-c - 0.55, c + 0.55, Y, Y + 0.3, -c - 0.6, -c, R.KESME2, 's');
      z.box(-c - 0.6, c + 0.6, Y + H - 0.9, Y + H, -c - 0.65, -c, R.KESME, ''); z.box(-c - 0.85, c + 0.85, Y + H, Y + H + 0.3, -c - 0.95, -c, R.KESME2, 's');
      // yay alınlık
      const w = c + 0.9, h = 1.75, N = 12, f = (x) => Y + H + 0.3 + h * (1 - (x / w) ** 2), P = []; for (let j = 0; j <= N; j++) { const x = -w + (2 * w * j) / N; P.push([x, f(x)]); } for (let j = 0; j < N; j++) { const [x0, y0] = P[j], [x1, y1] = P[j + 1], b = Y + H + 0.3; z.quad([x0, b, -c - 0.6], [x1, b, -c - 0.6], [x1, y1, -c - 0.6], [x0, y0, -c - 0.6], R.KESME, [0, 0, -1]); z.quad([x0, y0, -c - 0.98], [x1, y1, -c - 0.98], [x1, y1, 0], [x0, y0, 0], R.KURSUN, [0, 1, 0]); z.quad([x0, y0 - 0.32, -c - 0.98], [x1, y1 - 0.32, -c - 0.98], [x1, y1, -c - 0.98], [x0, y0, -c - 0.98], R.KESME2, [0, 0, -1]); z.quad([x0, y0 - 0.32, -c - 0.98], [x1, y1 - 0.32, -c - 0.98], [x1, y1 - 0.32, -c - 0.6], [x0, y0 - 0.32, -c - 0.6], R.KESME2, [0, -1, 0]); }
    });
    q.torna(0, 0, [[3.75, Y + H + 0.6], [3.5, Y + H + 2.0], [0.06, Y + H + 10.6]], R.KURSUN, 8, D); q.alem(0, 0, Y + H + 10.4, 1.5);
  });
}

// ---- Dış Hazine: sekiz kubbeli taş-tuğla hol
export function disHazine(k) {
  const A = -31.8, B = -15.4, V0 = -46.2, V1 = -14.1, H = 8.2, pen = { w: 1.3, a: L2 + 2.0, b: L2 + 3.6, k: 's', p: R.CAMD, f: R.KESME, fw: 0.2 }, ust = { ...pen, w: 1.0, a: L2 + 5.4, b: L2 + 6.4 };
  k.kutle(A, B, V0, V1, L2 - 2, L2 + H, R.ALM, { e: [...dizi(32.1, 4, pen), ...dizi(32.1, 4, ust), { s: 16.05, w: 1.8, a: L2, b: L2 + 2.4, k: 's', p: R.KAPI, f: R.MERMER, fw: 0.4 }], w: [...dizi(32.1, 4, ust)], n: dizi(16.4, 2, ust) }); k.box(A - 0.3, B + 0.3, L2 + H, L2 + H + 0.4, V0 - 0.3, V1 + 0.3, R.KESME, 'b', R.KURSUN2);
  for (let i = 0; i < 4; i++) for (const u of [A + 4.1, B - 4.1]) k.kubbe(u, V0 + 4 + i * 8.03, 3.1, L2 + H + 0.4, { h: 0.7, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.72, alem: 0.7 });
  k.revak([B + 3.6, V0 + 5.6], [B + 3.6, V1 - 0.5], 6, L2, L2 + 3.4, L2 + 5.0, R.KREM, { th: 0.5, r: 0.2, Kc: sutunRengi, K2: [R.MERMERG, R.MERMER] }); k.sundurma([B + 3.6, V0 + 5.6], [B + 3.6, V1], 3.8, L2 + 5.05, L2 + 6.0, R.KURSUN, { ov: 1.0, Ks: R.SACAKB }); k.box(B, B + 4.1, L2 - 1, L2 + 0.14, V0 + 5.6, V1, R.DOSEME, 'bw');
}

// ---- Bâbüssaâde: iki yanda revak, ortada barok saçaklı taht sayvanı ve yaldız alemli kubbe
export function babussaade(k) {
  const VR = -40.2, VW = -46.3, VA = -55.0, U0 = -11.2, U1 = 68.4, uc = 36.3, y = L2, O = { th: 0.6, r: 0.25, k: 's', K2: [R.MERMERG, R.MERMER], Kc: sutunRengi, kur: 0.25 }, c0 = uc - 8.2, c1 = uc + 8.2;
  k.revak([U1, VR], [c1, VR], 6, y, y + 3.2, y + 6.0, R.KESME, O); k.revak([c0, VR], [U0, VR], 9, y, y + 3.2, y + 6.0, R.KESME, O);
  if (k.q > 1) for (const [a, b, n] of [[c1, U1, 6], [U0, c0, 9]]) for (let i = 0; i < n; i++) { const g = (b - a) / n, s = a + g * i; k.pano([b, VR + 0.33], [a, VR + 0.33], b - s - g + 0.5, b - s - 0.5, y + 5.05, y + 5.85, 0.01, [MZ.SIVA, 150, 148, 128]); }
  k.sundurma([U1, VR], [c1 - 1, VR], 6.2, y + 6.05, y + 7.6, R.KURSUN, { ov: 1.5, Ks: R.SACAK }); k.sundurma([c0 + 1, VR], [U0, VR], 6.2, y + 6.05, y + 7.6, R.KURSUN, { ov: 1.5, Ks: R.SACAK });
  k.box(U0, U1, y - 1, y + 0.14, VW, VR + 0.7, R.MZEMIN, 'bn');
  // kapı duvarı: boyalı panolar, tuğralı kemer kapı
  const F = [[U1, VW], [U0, VW]], sc = U1 - uc; k.duvar(...F, y - 1, y + 7.5, R.ALM, [{ s: sc, w: 3.3, a: y + 0.1, b: y + 3.2, k: 'y', p: null, d: 1.4, f: R.MERMER, fw: 0.45, ft: 0.1 }, ...[6, 13, 20].map((s) => ({ s, w: 1.05, a: y + 1.4, b: y + 3, k: 'd', p: R.CAMD, f: R.MERMER, fw: 0.18 })), ...[44, 51, 58, 65, 72].map((s) => ({ s, w: 1.05, a: y + 1.4, b: y + 3, k: 'd', p: R.CAMD, f: R.MERMER, fw: 0.18 }))]);
  k.kusak(...F, sc - 8.2, sc - 3.6, y, y + 7.4, 0.06, R.SIVA); k.kusak(...F, sc + 3.6, sc + 8.2, y, y + 7.4, 0.06, R.SIVA);
  for (const d of [-1, 1]) { const s = sc + d * 2.95; k.kusak(...F, s - 0.62, s + 0.62, y + 0.2, y + 4.9, 0.1, R.BOYAG); k.pano(...F, s - 0.46, s + 0.46, y + 0.7, y + 3.4, 0.13, [MZ.MERMER, 108, 52, 40]); k.pano(...F, s - 0.42, s + 0.42, y + 3.6, y + 4.5, 0.13, R.KITABE); }
  k.kusak(...F, sc - 3.6, sc + 3.6, y + 5.1, y + 7.0, 0.1, R.BOYAG); k.pano(...F, sc - 3.2, sc + 3.2, y + 5.35, y + 6.0, 0.14, R.LEVHA, [0, 0, 1, 0.1]); k.pano(...F, sc - 1.6, sc + 1.6, y + 6.1, y + 6.9, 0.14, R.KITABE); k.kusak(...F, sc - 3.6, sc + 3.6, y + 5.05, y + 5.15, 0.16, R.ALTINB);
  // sayvan: önde 4, yanlarda 2'şer sütun
  const VF = -33.4, yc = y + 4.95, pil = [[c0 + 0.4, VF], [uc - 3.9, VF], [uc + 3.9, VF], [c1 - 0.4, VF], [c0 + 0.4, VR], [c1 - 0.4, VR], [uc - 3.9, VR], [uc + 3.9, VR]]; for (const [u, v] of pil) k.sutun(u, v, y, yc, 0.26, R.MERMER, { kur: 0.7, bas: 0.75 });
  k.box(c0 - 0.2, c1 + 0.2, y - 1, y + 0.14, VR + 0.7, VF + 0.7, R.MZEMIN, 'bn'); for (const [a, b] of [[[c1 - 0.4, VF + 0.35], [c0 + 0.4, VF + 0.35]], [[c1 - 0.05, VR], [c1 - 0.05, VF]], [[c0 + 0.05, VF], [c0 + 0.05, VR]]]) k.duvar(a, b, yc, yc + 0.85, R.KREM); k.box(c0 + 0.1, c1 - 0.1, yc, yc + 0.85, VF - 0.35, VF + 0.35, R.KREM, ''); for (const u of [c0 + 0.4, c1 - 0.4]) k.box(u - 0.35, u + 0.35, yc, yc + 0.85, VR, VF, R.KREM, '');
  k.alan([[c0, VR - 6], [c1, VR - 6], [c1, VF], [c0, VF]], yc + 0.8, R.SACAK, [], -1); k.box(c0 + 0.2, c1 - 0.2, yc + 0.66, yc + 0.83, VF + 0.35, VF + 0.42, R.ALTINB, ''); 
  k.kirma(c0, c1, VR - 5, VF, yc + 0.85, 1.7, R.KURSUN, { ov: 2.4, Ks: R.SACAK, tepe: 3.2, sar: 0.2, al: 0.22 });
  const yd = yc + 2.9, vd = VR + 0.4; k.kubbe(uc, vd, 3.15, yd, { h: 1.35, K: R.KURSUN, Kk: R.KURSUN2, sy: 0.88, kr: 3.55, alem: 1.7 }); for (let i = 0; i < 8; i++) { const a = PI / 8 + (i * PI) / 4; k.alem(uc + 3.45 * Math.cos(a), vd + 3.45 * Math.sin(a), yd + 1.4, 0.85); }
  // arkadaki Ak Ağalar odaları ve geçit
  k.alan([[uc - 1.76, VA - 0.6], [uc + 1.76, VA - 0.6], [uc + 1.76, VW + 0.1], [uc - 1.76, VW + 0.1]], L3 + 0.28, R.DOSEME);
  const pn = { w: 1.05, a: L3 + 1.5, b: L3 + 3.1, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.16 }, A = [[-15.4, VA], [81.2, VA]]; k.duvar(...A, L3 - 1, L3 + 7.4, R.SIVA, [{ s: uc + 15.4, w: 3.1, a: L3 + 0.05, b: L3 + 3.1, k: 's', p: null, d: 1.0, f: R.MERMER, fw: 0.4 }, ...Array.from({ length: 22 }, (_, i) => 3 + i * 4.25).filter((s) => Math.abs(s - uc - 15.4) > 3.4).flatMap((s) => [{ ...pn, s }, { ...pn, s, a: L3 + 4.6, b: L3 + 5.9 }])]);
  for (const d of [-1, 1]) k.duvar(...(d < 0 ? [[uc - 1.75, VW - 1.4], [uc - 1.75, VA + 1]] : [[uc + 1.75, VA + 1], [uc + 1.75, VW - 1.4]]).reverse(), y - 1, y + 5, R.SIVAK); k.alan([[uc - 1.75, VA + 0.9], [uc + 1.75, VA + 0.9], [uc + 1.75, VW - 1.3], [uc - 1.75, VW - 1.3]], y + 5, R.SACAKB, [], -1);
  k.duvar([81.2, VA], [81.2, VW], L3 - 2, L3 + 7.4, R.SIVA); k.kirma(-15.4, 81.2, VA, VW + 0.2, L3 + 7.4, 2.4, R.KURSUN, { ov: 0.7, Ks: R.SACAKB }); for (const u of [2, 14, 55, 70]) k.baca(u, VA + 3, L3 + 8.5, L3 + 11.6, 0.42, R.TUGLA, R.KURSUN2);
}

// ---- Batı revağı, Zülüflü Baltacılar Koğuşu, Has Ahırlar, Beşir Ağa Camii
export function batiRevagi(k) { const O = { th: 0.6, r: 0.23, k: 's', K2: [R.TUGLA, R.KESME], Kc: sutunRengi, kur: 0.2 }; k.revak([-43.2, 27], [-47.6, 92], 15, L2, L2 + 3.3, L2 + 5.3, R.ALM, O); k.sundurma([-43.2, 27], [-47.6, 92], 6, L2 + 5.35, L2 + 7, R.KURSUN, { ov: 1.1, Ks: R.SACAKK }); k.duvar([-49.1, 26.6], [-53.4, 92], L2 - 1, L2 + 7.2, R.MOLOZ); k.duvar([-54, 92], [-49.7, 26.6], LA - 1, L2 + 7.2, R.MOLOZ); k.alan([[-42.7, 26.6], [-49.2, 26.2], [-53.5, 92.4], [-47, 92.4]], L2 + 0.13, R.DOSEME); }
export function baltacilar(k) {
  const pen = (a) => ({ w: 1.05, a, b: a + 1.7, k: 'd', p: R.CAMK, f: R.MERMER, fw: 0.16 }), y = LA;
  k.at(0, 0, 4.7, 0, (q) => { q.kutle(-70, -36.8, 17.4, 47, y - 2, L2 + 7.6, R.ALM, { s: [...dizi(33, 7, pen(y + 1.5)), ...dizi(33, 7, pen(y + 5.0)), ...dizi(33, 7, pen(L2 + 3.6))], w: [...dizi(29, 5, pen(y + 5)), ...dizi(29, 5, pen(L2 + 3.6))], n: dizi(33, 6, pen(L2 + 3.6)) }); q.kirma(-70, -36.8, 17.4, 47, L2 + 7.6, 4.4, R.KURSUN, { ov: 1.1, Ks: R.SACAKB }); for (const [u, v] of [[-62, 24], [-52, 40], [-44, 26]]) q.baca(u, v, L2 + 9, L2 + 13.6, 0.5, R.TUGLA, R.KURSUN2); });
  k.kutle(-94, -70.5, 19, 36, y - 3, L2 + 5.2, R.MOLOZ, { s: [...dizi(23.5, 5, pen(y + 1.6)), ...dizi(23.5, 5, pen(L2 + 1.8))], w: dizi(17, 4, pen(L2 + 1.8)) }); k.kirma(-94, -70.5, 19, 36, L2 + 5.2, 3.2, R.KURSUN, { ov: 0.8, Ks: R.SACAKB });
}
export function hasAhirlar(k) {
  const y = LA, pen = { w: 1.1, a: y + 2.2, b: y + 3.6, k: 's', p: R.CAMD, f: R.KESME, fw: 0.18 }; k.at(-95, 80, 6.2, 0, (q) => { q.kutle(-6, 6, -43, 43, y - 6, y + 6.4, R.ALM, { e: [...dizi(86, 14, pen), { s: 43, w: 2.6, a: y, b: y + 2.8, k: 's', p: R.KAPIK, f: R.MERMER, fw: 0.4 }], w: dizi(86, 16, pen), s: dizi(12, 2, pen) }); q.at(0, 0, 90, 0, (z) => z.kirma(-43, 43, -6, 6, y + 6.4, 3.4, R.KURSUN, { ov: 0.7 })); });
  k.at(-73.7, 112, 7.8, 0, (q) => { const p = { w: 1.0, a: y + 1.4, b: y + 3.2, k: 's', p: R.CAMD, f: R.KESME, fw: 0.18 }; q.kutle(-6.2, 6.2, -6.2, 6.2, y - 2, y + 6.8, R.ALM, { n: dizi(12.4, 3, p), e: dizi(12.4, 3, p), s: dizi(12.4, 3, p), w: dizi(12.4, 3, p) }); q.kirma(-6.2, 6.2, -6.2, 6.2, y + 6.8, 3.6, R.KURSUN, { ov: 0.9, Ks: R.SACAKB }); q.torna(5, -5, [[0.95, y + 5], [0.9, y + 13.2], [1.5, y + 13.8], [1.5, y + 14.7], [0.8, y + 14.7], [0.8, y + 17], [0.95, y + 17.1], [0.03, y + 21.4]], [R.KESME, R.KESME, R.KESME, R.KESME, R.KESME, R.KESME, R.KURSUN], 12, { sm: false }); q.alem(5, -5, y + 21.2, 0.8); });
}
