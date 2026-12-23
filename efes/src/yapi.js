// Efes yapılarını kuran parametrik kalıplar. Her kalıp `P(etiket, u, v, aci)` ile parça kiti alır (etiket: yıkım düzeyi parça parça
// verilebilsin diye: 'govde', 'cephe', 'cavea', 'sahne', 'cati' …). Yerel eksen: u = yapının "a" açısı yönü, v = ona dik (sağ el: a = 0 iken u doğu, v güney).
// Ölçüler metre. Renkler 0–255 sRGB; kit bunları doğrusal uzaya çevirir.
import { egikKutu } from './harabe.js?v=4';
import { DT, kolon, sacaklik, isle, antefiks, kapiCer, pencere, kaideli, koy } from './detay.js?v=3';
export const RENK = {
  mermer: [238, 232, 218], mermer2: [222, 214, 196], kirec: [216, 202, 172], tas: [196, 184, 160], tasK: [168, 156, 136], moloz: [176, 162, 140],
  kiremit: [193, 115, 88], kiremit2: [178, 108, 85], tugla: [186, 126, 100], kerpic: [184, 150, 110], ahsap: [128, 92, 60], kursun: [126, 136, 148],
  bronz: [150, 120, 70], altin: [212, 176, 84], siva: [232, 220, 200], sivaB: [240, 236, 226], toprak: [170, 148, 112], su: [110, 190, 214],
  golge: [70, 62, 54], cim: [136, 160, 96], beton: [200, 200, 196], cam: [120, 150, 170], demir: [84, 88, 92], kirmizi: [170, 60, 50], saz: [176, 160, 110],
};
const R = RENK;
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- küçük yardımcılar (k: kit) ----------
const C = (k, c, f = 1) => k.K(c[0], c[1], c[2], f);
function sutun(k, u, v, y0, h, r, c, seg = 6, duzen = 'kor') { if (DT && h > r * 5) kolon(k, u, v, y0, h, r, c, { duzen }); else { if (k.hb) k.hb.duzen = duzen; k.cyl(u, v, r, y0, y0 + h, c, seg); } }
// saçaklık: uzakta düz kutu, yakında bantlı arşitrav, friz, diş sırası ve korniş
const sacak = (k, u0, u1, y0, y1, v0, v1, c, o) => (DT ? sacaklik(k, u0, u1, y0, y1, v0, v1, c, o) : k.box(u0, u1, y0, y1, v0, v1, c, ''));
function sutunDizi(k, u0, v0, u1, v1, n, y0, h, r, c, bas = null, duzen = 'kor') {
  for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0.5, u = lerp(u0, u1, t), v = lerp(v0, v1, t); sutun(k, u, v, y0, h, r, c, 6, duzen); if (bas) k.box(u - r * 1.35, u + r * 1.35, y0 + h, y0 + h + r * 0.7, v - r * 1.35, v + r * 1.35, bas, ''); }
}
// beşik çatı; eksen 'u': mahya u boyunca
function besik(k, u0, u1, v0, v1, y, rise, cR, cF, eksen = 'u', sacak = 0) {
  if (eksen === 'u') {
    const vm = (v0 + v1) / 2, a = u0 - sacak, b = u1 + sacak;
    k.quad([a, y, v0 - sacak], [b, y, v0 - sacak], [b, y + rise, vm], [a, y + rise, vm], cR, [0, 1, -1]);
    k.quad([a, y, v1 + sacak], [b, y, v1 + sacak], [b, y + rise, vm], [a, y + rise, vm], cR, [0, 1, 1]);
    k.tri([u0, y, v0], [u0, y, v1], [u0, y + rise, vm], cF, [-1, 0, 0]); k.tri([u1, y, v0], [u1, y, v1], [u1, y + rise, vm], cF, [1, 0, 0]);
    if (DT && !k.hb) { k.box(a, b, y + rise - 0.12, y + rise + 0.16, vm - 0.17, vm + 0.17, koy(cR, 0.9), 'b'); antefiks(k, [a + 0.1, v0 - sacak + 0.05], [b - 0.1, v0 - sacak + 0.05], y - 0.02, koy(cR, 1.12)); antefiks(k, [a + 0.1, v1 + sacak - 0.05], [b - 0.1, v1 + sacak - 0.05], y - 0.02, koy(cR, 1.12)); }
  } else {
    const um = (u0 + u1) / 2, a = v0 - sacak, b = v1 + sacak;
    k.quad([u0 - sacak, y, a], [u0 - sacak, y, b], [um, y + rise, b], [um, y + rise, a], cR, [-1, 1, 0]);
    k.quad([u1 + sacak, y, a], [u1 + sacak, y, b], [um, y + rise, b], [um, y + rise, a], cR, [1, 1, 0]);
    k.tri([u0, y, v0], [u1, y, v0], [um, y + rise, v0], cF, [0, 0, -1]); k.tri([u0, y, v1], [u1, y, v1], [um, y + rise, v1], cF, [0, 0, 1]);
    if (DT && !k.hb) k.box(um - 0.17, um + 0.17, y + rise - 0.12, y + rise + 0.16, a, b, koy(cR, 0.9), 'b');
  }
}
// tek eğimli çatı: yüksek kenar v = vHi, alçak kenar v = vLo
function sundurma(k, u0, u1, vHi, vLo, yHi, yLo, c) { k.quad([u0, yHi, vHi], [u1, yHi, vHi], [u1, yLo, vLo], [u0, yLo, vLo], c, [0, 1, vLo > vHi ? 0.4 : -0.4]); }
// beşik tonoz (yarım silindir), eksen u
function tonoz(k, u0, u1, v0, v1, y, cR, cF, seg = 6, basik = 1) {
  const vm = (v0 + v1) / 2, r = (v1 - v0) / 2; let p = [v0, y];
  for (let i = 1; i <= seg; i++) { const a = (Math.PI * i) / seg, q = [vm - Math.cos(a) * r, y + Math.sin(a) * r * basik], m = (Math.PI * (i - 0.5)) / seg;
    k.quad([u0, p[1], p[0]], [u1, p[1], p[0]], [u1, q[1], q[0]], [u0, q[1], q[0]], cR, [0, Math.sin(m), -Math.cos(m)]);
    k.tri([u0, y, vm], [u0, p[1], p[0]], [u0, q[1], q[0]], cF, [-1, 0, 0]); k.tri([u1, y, vm], [u1, p[1], p[0]], [u1, q[1], q[0]], cF, [1, 0, 0]); p = q; }
}
// yarım daire apsis (dışa doğru +u yönünde), üstü yarım kubbe
function apsis(k, uc, vc, r, y0, y1, cW, cR, seg = 8, yon = 1) {
  for (let i = 0; i < seg; i++) { const a = -Math.PI / 2 + (Math.PI * i) / seg, b = -Math.PI / 2 + (Math.PI * (i + 1)) / seg, m = (a + b) / 2;
    const A = [uc + yon * Math.cos(a) * r, vc + Math.sin(a) * r], B = [uc + yon * Math.cos(b) * r, vc + Math.sin(b) * r];
    k.quad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], cW, [yon * Math.cos(m), 0, Math.sin(m)]);
    for (let j = 0; j < 3; j++) { const p0 = (Math.PI / 2) * (j / 3), p1 = (Math.PI / 2) * ((j + 1) / 3), c0 = Math.cos(p0), c1 = Math.cos(p1);
      k.quad([uc + yon * Math.cos(a) * r * c0, y1 + r * 0.8 * Math.sin(p0), vc + Math.sin(a) * r * c0], [uc + yon * Math.cos(b) * r * c0, y1 + r * 0.8 * Math.sin(p0), vc + Math.sin(b) * r * c0],
        [uc + yon * Math.cos(b) * r * c1, y1 + r * 0.8 * Math.sin(p1), vc + Math.sin(b) * r * c1], [uc + yon * Math.cos(a) * r * c1, y1 + r * 0.8 * Math.sin(p1), vc + Math.sin(a) * r * c1], cR, [yon * Math.cos(m), 0.8, Math.sin(m)]); }
  }
}
// kemerli duvar: f yüzünde (uzunluk L, kalınlık D, içeri doğru), açıklıklar [{s, hw, sp (üzengi), siv}]
function kemerliDuvar(k, f, L, D, y0, yt, acik, c, cIc = c) {
  if (k.hb) return k.hb.kemerli(kemerliDuvar, f, L, D, y0, yt, acik, c, cIc);
  const b = { o: [f.o[0] + f.d[0] * L - f.n[0] * D, f.o[1] + f.d[1] * L - f.n[1] * D], d: [-f.d[0], -f.d[1]], n: [-f.n[0], -f.n[1]] };
  const O = [...acik].sort((p, q) => p.s - q.s);
  for (const [F, flip] of [[f, false], [b, true]]) {
    let prev = 0;
    for (const o of (flip ? [...O].reverse() : O)) { const sc = flip ? L - o.s : o.s; k.wq(F, prev, sc - o.hw, y0, yt, 0, c); k.archFill(F, sc, o.hw, o.sp, yt, c, 0, 8, o.siv || 0); prev = sc + o.hw; }
    k.wq(F, prev, L, y0, yt, 0, c);
  }
  for (const o of O) {            // kemer içi ve söveler
    const n = 8; let p = null;
    for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n, s = o.s - Math.cos(a) * o.hw, y = o.sp + Math.sin(a) * o.hw * (1 + (o.siv || 0) * 0.35), q = [k.FP(f, s, y, 0), k.FP(f, s, y, -D)];
      if (p) k.quad(p[0], q[0], q[1], p[1], cIc, [0, -1, 0]); p = q; }
    for (const s of [o.s - o.hw, o.s + o.hw]) k.quad(k.FP(f, s, y0, 0), k.FP(f, s, y0, -D), k.FP(f, s, o.sp, -D), k.FP(f, s, o.sp, 0), cIc, [f.d[0] * (s < o.s ? 1 : -1), 0, f.d[1] * (s < o.s ? 1 : -1)]);
  }
  k.quad(k.FP(f, 0, yt, 0), k.FP(f, L, yt, 0), k.FP(f, L, yt, -D), k.FP(f, 0, yt, -D), c, [0, 1, 0]);
  k.quad(k.FP(f, 0, y0, 0), k.FP(f, 0, y0, -D), k.FP(f, 0, yt, -D), k.FP(f, 0, yt, 0), c, [-f.d[0], 0, -f.d[1]]);
  k.quad(k.FP(f, L, y0, 0), k.FP(f, L, y0, -D), k.FP(f, L, yt, -D), k.FP(f, L, yt, 0), c, [f.d[0], 0, f.d[1]]);
}
// u boyunca uzanan stoa: arka duvar v = vA, sütunlar v = vO; çatı arkadan öne eğimli
function stoa(k, u0, u1, vA, vO, h, o = {}) {
  const { ara = 3.2, r = 0.42, cS = C(k, R.mermer), cD = C(k, R.kirec), cC = C(k, R.kiremit), y0 = 0, etek = -5, kat = 1, arka = true, duzen = 'dor', duzen2 = 'ion', iki = false, kapilar = 0, tente = false } = o, yon = vO > vA ? 1 : -1, n = Math.max(2, Math.round((u1 - u0) / ara) + 1);
  const a = Math.min(vA, vO), b = Math.max(vA, vO), d = Math.abs(vO - vA);
  k.box(u0, u1, etek, y0 + 0.35, a, b, C(k, R.mermer2), 'b');                                   // zemin döşemesi
  if (DT) k.box(u0, u1, etek, y0 + 0.17, Math.min(vO, vO + yon * 0.4), Math.max(vO, vO + yon * 0.4), C(k, R.mermer2, 0.94), 'b');      // basamak
  for (let q = 0; q < kat; q++) { const yb = y0 + 0.35 + q * (h + 0.7), dz = q ? duzen2 : duzen;
    sutunDizi(k, u0 + r, vO - yon * r, u1 - r, vO - yon * r, n, yb, h, r * (q ? 0.85 : 1), cS, null, dz);
    if (iki && DT && !q && !k.hb) sutunDizi(k, u0 + r, vA + yon * d * 0.48, u1 - r, vA + yon * d * 0.48, Math.round(n / 2), yb, h, r * 0.95, cS, null, 'ion');
    sacak(k, u0, u1, yb + h, yb + h + 0.7, Math.min(vO - yon * 1.0, vO), Math.max(vO - yon * 1.0, vO), cS, { yuz: yon > 0 ? 's' : 'n', trig: dz === 'dor' });
    if (DT > 1 && q && !k.hb) isle(k, 1, () => { for (let i = 0; i + 1 < n; i++) { const m0 = u0 + r + ((u1 - u0 - 2 * r) * i) / (n - 1) + r, m1 = u0 + r + ((u1 - u0 - 2 * r) * (i + 1)) / (n - 1) - r, v = vO - yon * r; k.box(m0, m1, yb + 0.85, yb + 1, v - 0.09, v + 0.09, cS, ''); k.box(m0, m1, yb, yb + 0.12, v - 0.09, v + 0.09, cS, 'b'); k.box(m0, m1, yb + 0.12, yb + 0.85, v - 0.03, v + 0.03, cS, 'bt'); } }); }      // üst kat korkuluğu
  const top = y0 + 0.35 + kat * (h + 0.7);
  if (arka) k.box(u0, u1, etek, top + 1.4, vA, vA + yon * 0.7, cD, 'b');
  if (kapilar && DT && arka) { const f = yon > 0 ? { o: [u0, vA + 0.7], d: [1, 0], n: [0, 1] } : { o: [u1, vA - 0.7], d: [-1, 0], n: [0, -1] }, L = u1 - u0, m = Math.max(1, Math.round(L / kapilar)), ah = [[150, 104, 66], [128, 88, 58], [92, 110, 96]], tn = [[196, 72, 54], [226, 178, 84], [84, 122, 150], [232, 222, 200], [120, 146, 84]];
    for (let i = 0; i < m; i++) { const s = (L * (i + 0.5)) / m, w = Math.min(3, kapilar * 0.56); kapiCer(k, f, s, w, 3, y0 + 0.35, cS, { kanat: i % 5 === 3 ? C(k, ah[i % 3]) : null, ust: false }); if (tente && !k.hb && i % 5 !== 3) tezgahOn(k, f, s, w, y0 + 0.35, C(k, tn[(i * 7) % 5]), i); } }
  sundurma(k, u0, u1, vA, vO + yon * 0.5, top + 1.5, top, cC); if (!k.hb) antefiks(k, [u0 + 0.2, vO + yon * 0.45], [u1 - 0.2, vO + yon * 0.45], top - 0.05, C(k, R.kiremit, 1.12));
  k.tri([u0, top, vA], [u0, top + 1.5, vA], [u0, top, vO], cD, [-1, 0, 0]); k.tri([u1, top, vA], [u1, top + 1.5, vA], [u1, top, vO], cD, [1, 0, 0]);
}
// dükkân önü: kapının üstünde bez gölgelik, önünde tezgâh, sepet ve amforalar
function tezgahOn(k, f, s, w, y, cT, i = 0) { const P = (q, yy, t) => k.FP(f, s + q, yy, t), ah = C(k, [146, 104, 68]), am = C(k, [196, 122, 84]), sp = C(k, [190, 158, 104]), mal = [[206, 74, 48], [232, 168, 60], [116, 140, 66], [150, 96, 60], [236, 226, 200]][i % 5];
  isle(k, 4, () => { k.quad(P(-w / 2 - 0.2, y + 3.05, 0.05), P(w / 2 + 0.2, y + 3.05, 0.05), P(w / 2 + 0.2, y + 2.35, 1.5), P(-w / 2 - 0.2, y + 2.35, 1.5), cT, [0, 1, 0]); k.quad(P(-w / 2 - 0.2, y + 2.35, 1.5), P(w / 2 + 0.2, y + 2.35, 1.5), P(w / 2 + 0.2, y + 2.12, 1.52), P(-w / 2 - 0.2, y + 2.12, 1.52), koy(cT, 0.85), [f.n[0], 0, f.n[1]]);
    const a = P(-w * 0.14, y, 0.75), e = Math.abs(f.d[0]) > 0.5, hu = e ? w * 0.34 : 0.34, hv = e ? 0.34 : w * 0.34; k.box(a[0] - hu, a[0] + hu, y + 0.72, y + 0.84, a[2] - hv, a[2] + hv, ah, ''); k.box(a[0] - hu * 0.9, a[0] + hu * 0.9, y, y + 0.72, a[2] - hv * 0.6, a[2] + hv * 0.6, koy(ah, 0.7), 'bt');
    if (DT > 1) for (let q = 0; q < 4; q++) { const g = P(-w * 0.14 + (q - 1.5) * w * 0.16, y, 0.75); k.cyl(g[0], g[2], 0.17, y + 0.84, y + 0.98, sp, 6); k.dome(g[0], g[2], 0.15, y + 0.96, C(k, mal, 0.85 + 0.1 * (q % 3)), 6, 2, 0.7); }
    for (let q = 0; q < (DT > 1 ? 3 : 1); q++) { const g = P(w * 0.42, y, 0.45 + q * 0.42); k.frustum(g[0], g[2], 0.07, y, 0.17, y + 0.5, am); k.frustum(g[0], g[2], 0.17, y + 0.5, 0.05, y + 0.85, am); } }); }

// ---------- kalıplar ----------
export const KUR = {};

// Peripteros / dipteros tapınak; uzun eksen u, giriş -u (batı cepheli tapınaklar için a ona göre verilir)
KUR.tapinak = (P, p) => {
  const k = P('govde'), { L, W, nL, nW, colH = 10, r = colH / 18, pod = 1.2, bas = 3, dip = false, cella = true, cati = R.kiremit, tas = R.mermer, alinlik = true, ahsap = false } = p;
  const cM = C(k, tas), cM2 = C(k, tas, 0.9), cR = C(k, cati), cA = C(k, ahsap ? R.ahsap : tas);
  for (let i = 0; i < bas; i++) { const d = (bas - i) * 0.55; k.box(-L / 2 - d, L / 2 + d, i ? pod * (i - 1) / bas : -6, (pod * i) / bas + 0.001, -W / 2 - d, W / 2 + d, cM2, 'b'); }
  k.box(-L / 2, L / 2, pod * (bas - 1) / bas, pod, -W / 2, W / 2, cM, 'b');
  const ring = (ins, kk) => { const a = L / 2 - ins, b = W / 2 - ins, nl = nL - kk * 2, nw = nW - kk * 2;
    sutunDizi(k, -a, -b, a, -b, nl, pod, colH, r, cA); sutunDizi(k, -a, b, a, b, nl, pod, colH, r, cA);
    sutunDizi(k, -a, -b + (2 * b) / (nw - 1), -a, b - (2 * b) / (nw - 1), nw - 2, pod, colH, r, cA); sutunDizi(k, a, -b + (2 * b) / (nw - 1), a, b - (2 * b) / (nw - 1), nw - 2, pod, colH, r, cA); };
  const sp = (L - 2 * r * 1.6) / (nL - 1), yE = pod + colH, e = colH * 0.11;
  if (p.prostil) { sutunDizi(k, -L / 2 + r * 1.6, -W / 2 + r * 1.6, -L / 2 + r * 1.6, W / 2 - r * 1.6, nW, pod, colH, r, cA); k.box(-L / 2 + sp * 1.6, L / 2, pod, yE, -W / 2 + 0.4, W / 2 - 0.4, cM2, 'bt'); k.box(-L / 2, L / 2, yE, yE + e, -W / 2, W / 2, cM, ''); if (alinlik) besik(k, -L / 2, L / 2, -W / 2, W / 2, yE + e, W * 0.13, cR, cM, 'u', 0.5); return; }
  ring(r * 1.6, 0); if (dip) ring(r * 1.6 + sp, 1);
  k.box(-L / 2, L / 2, yE, yE + e, -W / 2, W / 2, cM, '');
  if (cella) { const ins = r * 1.6 + sp * (dip ? 2 : 1), cl = L / 2 - ins, cw = W / 2 - ins; if (cl > 2 && cw > 1.5) { k.box(-cl * 0.86, cl, pod, yE, -cw, cw, cM2, 'bt'); sutunDizi(k, -cl * 0.86 - sp * 0.5, -cw + r, -cl * 0.86 - sp * 0.5, cw - r, Math.max(2, nW - (dip ? 4 : 2)), pod, colH, r, cA); } }
  if (alinlik) besik(k, -L / 2, L / 2, -W / 2, W / 2, yE + e, W * 0.13, cR, cM, 'u', 0.5);
};

// Dört yanı stoalı avlu (agora, palaestra, temenos). p: L, W (dış), d (stoa derinliği), h, kat, dukkan (arkadaki dükkân derinliği),
// bos: girişler [[yan, orta, genişlik]] (n ve s'de u, w ve e'de v boyunca)
KUR.avlu = (P, p) => {
  const { L, W, d = 7, h = 5.2, kat = 1, tek = '', yan = 'nsew', saat = 0, zemin = R.mermer2, ara = 3.4, dukkan = 0, bos = [], duzen = 'dor', duzen2 = 'ion', iki = false, kapilar = dukkan ? 5.2 : 0, tente = !!dukkan, heykel: hy = 0, cim = false } = p, k = P('govde'); if (k.hb && p.gom) k.hb.gom = p.gom;      // gom: harabede toprağın üstünde görünen oran (kazılmamış alan)
  k.box(-L / 2, L / 2, -6, 0.2, -W / 2, W / 2, C(k, zemin), 'b');
  const o = { h, kat, ara, y0: 0.2, duzen, duzen2, iki, kapilar, tente }, parca = (y, a, b) => { let L_ = [[a, b]]; for (const [q, m, g] of bos) if (q === y) L_ = L_.flatMap(([s, e]) => [[s, Math.min(e, m - g / 2)], [Math.max(s, m + g / 2), e]].filter(([x, z]) => z - x > 3)); return L_; };
  if (yan.includes('n')) for (const [a, b] of parca('n', -L / 2, L / 2)) stoa(P('govde'), a, b, -W / 2, -W / 2 + d, h, o);
  if (yan.includes('s')) for (const [a, b] of parca('s', -L / 2, L / 2)) stoa(P('govde'), a, b, W / 2, W / 2 - d, h, o);
  if (yan.includes('w')) for (const [a, b] of parca('w', -W / 2 + d, W / 2 - d)) stoa(P('govde', 0, 0, 90), a, b, L / 2, L / 2 - d, h, tek.includes('w') ? { ...o, kat: 1 } : o);
  if (yan.includes('e')) for (const [a, b] of parca('e', -W / 2 + d, W / 2 - d)) stoa(P('govde', 0, 0, 90), a, b, -L / 2, -L / 2 + d, h, tek.includes('e') ? { ...o, kat: 1 } : o);
  if (cim && !(k.hb && !k.hb.sag)) isle(k, 5, () => k.quad([-L / 2 + d + 3, 0.26, -W / 2 + d + 3], [L / 2 - d - 3, 0.26, -W / 2 + d + 3], [L / 2 - d - 3, 0.26, W / 2 - d - 3], [-L / 2 + d + 3, 0.26, W / 2 - d - 3], C(k, [206, 178, 128]), [0, 1, 0]));      // palaestra kumu
  if (saat) { const ks = P('govde'), cm = C(ks, R.mermer), c2 = C(ks, R.kirec); ks.box(-5, 5, -3, 0.9, -2.95, 2.95, c2, 'b'); ks.box(-4.2, -0.4, 0.9, 4, -1.9, 1.9, cm, 'b'); besik(ks, -4.4, -0.2, -2.1, 2.1, 4, 0.9, C(ks, R.kiremit), cm, 'u', 0.1); ks.box(2, 3.2, 0.9, 2.4, -0.9, 0.9, cm, 'b'); }      // meydanın ortasında su ve güneş saati (horologion)
  if (hy && DT) { const kh = P('govde'), cm = C(kh, R.mermer), cb = C(kh, R.bronz), a = L / 2 - d - 1.6, b = W / 2 - d - 1.6, n = Math.round(hy / 2); for (let i = 0; i < n; i++) { const t = -1 + (2 * (i + 0.5)) / n; for (const s of [-1, 1]) { const g = (i * 5 + s) % 3 === 0; if (Math.abs(t * a) > 5) kaideli(kh, t * a, s * b, 0.2, cm, { h: 1.9, yon: s > 0 ? -90 : 90, cH: g ? cb : cm, mod: g ? 4 : 1 }); if (Math.abs(t * b) > 5) kaideli(kh, s * a, t * b, 0.2, cm, { h: 1.9, yon: s > 0 ? 180 : 0, cH: (i + s) % 3 ? cm : cb }); } } }
  if (dukkan) { const kd = P('govde'), c = C(kd, R.kirec), cr = C(kd, R.kiremit);         // stoaların arkasında dükkân sırası
    for (const s of [-1, 1]) for (const [a, b] of parca(s < 0 ? 'n' : 's', -L / 2 - dukkan, L / 2 + dukkan)) { kd.box(a, b, -6, h * kat + 1.6, s * (W / 2 + dukkan), s * W / 2, c, 'b'); sundurma(kd, a, b, s * W / 2, s * (W / 2 + dukkan + 0.4), h * kat + 2.9, h * kat + 1.6, cr); } }
};

// Tiyatro: orkestra merkezi başlangıç noktası, seyirci -u yanında oturur, sahne +u yanında
KUR.tiyatro = (P, p) => {
  const { r0 = 12, r1 = 70, H = 28, sira = 14, aci = 110, kat = 3, sahneW = 42, sahneD = 10, sahneH = 18, dis = true, odeon = false } = p, k = P('cavea'), cT = C(k, R.mermer2), cY = C(k, R.mermer, 0.86), cD = C(k, R.kirec);
  const seg = odeon ? 14 : 26, a0 = (-aci * Math.PI) / 180, a1 = (aci * Math.PI) / 180, pt = (r, a, y) => [-r * Math.cos(a), y, r * Math.sin(a)];
  const bolum = kat, per = Math.ceil(sira / bolum);
  for (let i = 0; i < sira; i++) {
    const t0 = i / sira, t1 = (i + 1) / sira, ra = lerp(r0, r1, t0), rb = lerp(r0, r1, t1), y = 0.6 + H * Math.pow(t1, 1.12), yp = i ? 0.6 + H * Math.pow(t0, 1.12) : 0.2, diaz = i % per === per - 1 && i < sira - 1;
    for (let s = 0; s < seg; s++) { const a = lerp(a0, a1, s / seg), b = lerp(a0, a1, (s + 1) / seg), m = (a + b) / 2;
      k.quad(pt(ra, a, yp), pt(ra, b, yp), pt(ra, b, y), pt(ra, a, y), cY, [Math.cos(m), 0, -Math.sin(m)]);
      k.quad(pt(ra, a, y), pt(ra, b, y), pt(rb, b, y), pt(rb, a, y), diaz ? cD : cT, [0, 1, 0]); }
    for (const a of [a0, a1]) k.quad(pt(ra, a, -4), pt(rb, a, -4), pt(rb, a, y), pt(ra, a, y), cD, [0, 0, a < 0 ? -1 : 1]);
  }
  if (dis) for (let s = 0; s < seg; s++) { const a = lerp(a0, a1, s / seg), b = lerp(a0, a1, (s + 1) / seg), m = (a + b) / 2, yT = 0.6 + H + (odeon ? 0 : 2.2);
    k.quad(pt(r1, a, -8), pt(r1, b, -8), pt(r1, b, yT), pt(r1, a, yT), cD, [-Math.cos(m), 0, Math.sin(m)]);
    if (!odeon) { k.quad(pt(r1 - 2.5, a, 0.6 + H), pt(r1 - 2.5, b, 0.6 + H), pt(r1 - 2.5, b, yT), pt(r1 - 2.5, a, yT), cD, [Math.cos(m), 0, -Math.sin(m)]); k.quad(pt(r1 - 2.5, a, yT), pt(r1 - 2.5, b, yT), pt(r1, b, yT), pt(r1, a, yT), cT, [0, 1, 0]); } }
  k.cyl(0, 0, r0, -4, 0.2, C(k, R.mermer2), 16, C(k, R.mermer));
  const s = P('sahne'), cS = C(s, R.mermer), cS2 = C(s, R.kirec), u0 = r0 * 0.55;
  s.box(u0, u0 + sahneD, -5, sahneH, -sahneW / 2, sahneW / 2, cS2, 'b'); s.box(u0 - 5, u0, -5, 2.6, -sahneW / 2 + 2, sahneW / 2 - 2, cS, 'b');
  const katS = Math.max(1, Math.round(sahneH / 6));
  for (let q = 0; q < katS; q++) { const yb = 2.6 + q * (sahneH - 2.6) / katS, hh = (sahneH - 2.6) / katS - 0.8; sutunDizi(s, u0 - 1.2, -sahneW / 2 + 3, u0 - 1.2, sahneW / 2 - 3, Math.round(sahneW / 4.2), yb, hh, 0.36, cS); s.box(u0 - 1.9, u0, yb + hh, yb + hh + 0.8, -sahneW / 2 + 2, sahneW / 2 - 2, cS, ''); }
  if (odeon) { const c = P('cati'), cr = C(c, R.kiremit); besik(c, -r1, u0 + sahneD, -r1, r1, H + 3, 7, cr, C(c, R.kirec), 'v', 0.6); c.box(-r1, u0 + sahneD, 0.6 + H, H + 3, -r1, r1, C(c, R.kirec), 'bt'); }
};

// Stadyum: uzun eksen u; batı ucu düz, doğu ucu (+u) yuvarlak (sphendone)
KUR.latrina = (P, p) => KUR.avlu(P, p);
KUR.stadyum = (P, p) => {
  const { L = 230, W = 30, d = 20, H = 9, sira = 6 } = p, k = P('govde'), cT = C(k, R.mermer2), cY = C(k, R.mermer, 0.86), cD = C(k, R.kirec), hl = L / 2 - W / 2 - d;
  if (k.hb && !k.hb.sag) return stadyumHarabe(k, L, W, d, H, hl);
  isle(k, 5, () => k.box(-L / 2, hl, -5, 0.5, -W / 2, W / 2, C(k, R.toprak, 1.15), 'b'));
  for (let i = 0; i < sira; i++) { const a = W / 2 + (d * i) / sira, b = W / 2 + (d * (i + 1)) / sira, y = 0.8 + (H * (i + 1)) / sira, yp = i ? 0.8 + (H * i) / sira : 0.15;
    for (const s of [-1, 1]) { k.quad([-L / 2, yp, s * a], [hl, yp, s * a], [hl, y, s * a], [-L / 2, y, s * a], cY, [0, 0, -s]); k.quad([-L / 2, y, s * a], [hl, y, s * a], [hl, y, s * b], [-L / 2, y, s * b], cT, [0, 1, 0]); }
    const seg = 12; for (let q = 0; q < seg; q++) { const A = -Math.PI / 2 + (Math.PI * q) / seg, B = -Math.PI / 2 + (Math.PI * (q + 1)) / seg, m = (A + B) / 2, pt = (r, t, yy) => [hl + r * Math.cos(t), yy, r * Math.sin(t)];
      k.quad(pt(a, A, yp), pt(a, B, yp), pt(a, B, y), pt(a, A, y), cY, [-Math.cos(m), 0, -Math.sin(m)]); k.quad(pt(a, A, y), pt(a, B, y), pt(b, B, y), pt(b, A, y), cT, [0, 1, 0]);
      if (i === sira - 1) k.quad(pt(b, A, -6), pt(b, B, -6), pt(b, B, y), pt(b, A, y), cD, [Math.cos(m), 0, Math.sin(m)]); } }
  const yT = 0.8 + H; for (const s of [-1, 1]) k.quad([-L / 2, -6, s * (W / 2 + d)], [hl, -6, s * (W / 2 + d)], [hl, yT, s * (W / 2 + d)], [-L / 2, yT, s * (W / 2 + d)], cD, [0, 0, s]);
  k.box(-L / 2 - 6, -L / 2, -6, yT + 2, -W / 2 - d, W / 2 + d, cD, 'b');
};

// Stadyumun kalıntısı: otlarla kaplı toprak set, yer yer oturma taşları, kuzey yanda tonoz ayakları
function stadyumHarabe(k, L, W, d, H, hl) { const q = k.hb, kit = q.kit, ot = q.CIM, tp = q.TOPRAK, tas = C(kit, R.kirec), mx = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), kes = [[0, 0.1], [0.16, 0.2], [0.5, 0.62], [0.8, 1], [1.08, 0.72], [1.45, -0.35]], N = Math.round((hl + L / 2) / 7), M = 12;
  const yuk = (x, y) => H * (0.34 + 0.4 * q.gur(...q.W(x, y), 26)), satir = []; for (const s of [-1, 1]) { const S = []; for (let i = 0; i <= N; i++) { const u = -L / 2 + ((hl + L / 2) * i) / N; S.push(kes.map(([t, h]) => { const v = s * (W / 2 + d * t); return [u, t > 1.4 ? Math.min(-0.35, q.yer(u, v) - 0.4) : h * yuk(u, v), v]; })); } satir.push([S, s]); }
  { const S = []; for (let i = 0; i <= M; i++) { const a = -Math.PI / 2 + (Math.PI * i) / M; S.push(kes.map(([t, h]) => { const r = W / 2 + d * t, u = hl + r * Math.cos(a), v = r * Math.sin(a); return [u, t > 1.4 ? Math.min(-0.35, q.yer(u, v) - 0.4) : h * yuk(u, v), v]; })); } satir.push([S, 0]); }
  for (const [S] of satir) for (let i = 0; i + 1 < S.length; i++) for (let j = 0; j + 1 < kes.length; j++) { const a = S[i][j], b = S[i + 1][j], c = S[i + 1][j + 1], e = S[i][j + 1], n = q.hs(a[0], a[2], 51); kit.quad(a, b, c, e, mx(ot, tp, 0.15 + 0.6 * n), [0, 1, 0]); if (j > 0 && j < 3 && n < 0.3) { const p = [0, 1, 2].map((r) => (a[r] + b[r] + c[r] + e[r]) / 4); kit.box(p[0] - 1.6, p[0] + 1.6, p[1] - 0.6, p[1] + 0.35, p[2] - 0.5, p[2] + 0.5, q.ton(tas, p[0], p[2]), 'b'); } }
  kit.quad([-L / 2, 0.16, -W / 2], [hl, 0.16, -W / 2], [hl, 0.16, W / 2], [-L / 2, 0.16, W / 2], mx(ot, tp, 0.5), [0, 1, 0]);
  for (let i = 0; i < 26; i++) { const u = -L / 2 + 6 + i * 8.2; if (u > hl) break; if (q.hs(u, 1, 52) < 0.75) k.hb.duvar(u - 0.9, u + 0.9, -4, 9, -W / 2 - d - 1.4, -W / 2 - d + 3.6, tas, 1.5); }
  k.hb.duvar(-L / 2 - 5, -L / 2 - 2.6, -4, 9, -W / 2 - d, W / 2 + d, tas, 1.2); }

// Hamam – gymnasium: tonozlu salonlar + palaestra avlusu (u boyunca: önce avlu, sonra hamam bloğu)
KUR.hamam = (P, p) => {
  const { L, W, pal = 0.4, h = 15, renk = R.tugla, salon = 3 } = p, k = P('govde'), cW = C(k, renk), cW2 = C(k, renk, 0.9), cR = C(k, R.kiremit), cK = C(k, R.kursun);
  const u0 = -L / 2, uP = u0 + L * pal, u1 = L / 2;
  if (pal > 0.05) KUR.avlu((t, u = 0, v = 0, a = 0) => P(t, (u0 + uP) / 2 + (a ? 0 : u), v, a), { L: uP - u0, W: W * 0.92, d: 5.5, h: 5, yan: 'nsew' });
  const bw = W / salon;
  k.box(uP, u1, -6, h * 0.55, -W / 2, W / 2, cW2, 'b');
  for (let i = 0; i < salon; i++) { const v0 = -W / 2 + i * bw + 1.2, v1 = -W / 2 + (i + 1) * bw - 1.2, hh = i === (salon >> 1) ? h : h * 0.8;
    k.box(uP + 3, u1 - 3, h * 0.55, hh * 0.72, v0, v1, cW, 'bt'); tonoz(k, uP + 3, u1 - 3, v0, v1, hh * 0.72, cK, cW, 6, Math.min(1, (hh * 0.28) / ((v1 - v0) / 2))); }
  k.box(uP, uP + 3, h * 0.55, h * 0.66, -W / 2, W / 2, cW, 'b'); k.box(u1 - 3, u1, h * 0.55, h * 0.62, -W / 2, W / 2, cW, 'b');
};

// Celsus Kütüphanesi: cephe -u yönüne bakar (doğu cepheli: a öyle verilir); iki katlı sütunlu cephe + salon
export { revakSira, sutun, sutunDizi, besik, sundurma, tonoz, apsis, kemerliDuvar, stoa, C, lerp, sacak, tezgahOn };
KUR.celsus = (P, p) => {
  const { W = 21, D = 17, H = 16.5 } = p, f = P('cephe'), g = P('govde'), cM = C(f, R.mermer), cM2 = C(f, R.mermer2), cG = C(g, R.kirec), cK = C(f, R.golge);
  for (let i = 0; i < 9; i++) f.box(-4.6 + i * 0.42 - 0.4, 0.6, i ? i * 0.3 : -5, (i + 1) * 0.3, -W / 2 - 0.3, W / 2 + 0.3, cM2, 'b');           // 9 basamak
  const y0 = 2.7, h1 = 6.6, h2 = 5.4, e = 0.9;
  f.box(0, 1.1, -5, y0 + h1 + e + h2 + e + 0.6, -W / 2, W / 2, cM, 'b');                                                                      // cephe duvarı
  for (const v of [-5.6, 0, 5.6]) f.box(-0.06, 0.02, y0, y0 + (v ? 3.6 : 4.6), v - (v ? 1.05 : 1.4), v + (v ? 1.05 : 1.4), cK, '');               // üç kapı
  for (const v of [-5.6, 0, 5.6]) f.box(-0.06, 0.02, y0 + h1 + e + 1.0, y0 + h1 + e + 3.6, v - 0.9, v + 0.9, cK, '');                             // üst pencereler
  const cv = [-9.2, -6.9, -4.3, -1.4, 1.4, 4.3, 6.9, 9.2];
  for (const v of cv) { sutun(f, -2.1, v, y0, h1, 0.42, cM); sutun(f, -2.1, v, y0 + h1 + e, h2, 0.36, cM); }
  for (let i = 0; i < 8; i += 2) f.box(-2.7, 0, y0 + h1, y0 + h1 + e, cv[i] - 0.6, cv[i + 1] + 0.6, cM, '');                                      // alt kat: 4 çift
  const yU = y0 + h1 + e + h2;
  for (const [a, b, tip] of [[1, 2, 0], [3, 4, 1], [5, 6, 0]]) { f.box(-2.7, 0, yU, yU + e, cv[a] - 0.6, cv[b] + 0.6, cM, '');                    // üst kat: aradaki çiftler + alınlık
    const va = cv[a] - 0.6, vb = cv[b] + 0.6, vm = (va + vb) / 2; if (tip) { f.tri([-2.7, yU + e, va], [-2.7, yU + e, vb], [-2.7, yU + e + 1.5, vm], cM, [-1, 0, 0]); f.quad([-2.7, yU + e, va], [0, yU + e, va], [0, yU + e + 1.5, vm], [-2.7, yU + e + 1.5, vm], cM2, [0, 1, -1]); f.quad([-2.7, yU + e, vb], [0, yU + e, vb], [0, yU + e + 1.5, vm], [-2.7, yU + e + 1.5, vm], cM2, [0, 1, 1]); }
    else for (let q = 0; q < 5; q++) { const A = (Math.PI * q) / 5, B = (Math.PI * (q + 1)) / 5, hw = (vb - va) / 2; f.tri([-2.7, yU + e, vm], [-2.7, yU + e + Math.sin(A) * 1.3, vm - Math.cos(A) * hw], [-2.7, yU + e + Math.sin(B) * 1.3, vm - Math.cos(B) * hw], cM, [-1, 0, 0]); f.quad([-2.7, yU + e + Math.sin(A) * 1.3, vm - Math.cos(A) * hw], [-2.7, yU + e + Math.sin(B) * 1.3, vm - Math.cos(B) * hw], [0, yU + e + Math.sin(B) * 1.3, vm - Math.cos(B) * hw], [0, yU + e + Math.sin(A) * 1.3, vm - Math.cos(A) * hw], cM2, [0, 1, 0]); } }
  for (const i of [0, 7]) f.box(-2.7, 0, yU, yU + e, cv[i] - 0.6, cv[i] + 0.6, cM, '');
  g.box(1.1, D, -5, H, -W / 2 + 0.6, W / 2 - 0.6, cG, 'b'); besik(g, 1.1, D, -W / 2 + 0.6, W / 2 - 0.6, H, 2.6, C(g, R.kiremit), cG, 'u', 0.4);
};

// Kemerli kapı / zafer takı: genişlik v boyunca, geçiş u yönünde. p: W, H, D, n (geçit), ust (attika), sutunlu
KUR.kapi = (P, p) => {
  const { W = 16, H = 10, D = 3, n = 3, tas = R.mermer, ust = 2, kat = 1, etiket = 'cephe' } = p, k = P(etiket), c = C(k, tas), c2 = C(k, tas, 0.82);
  const f = { o: [-D / 2, -W / 2], d: [0, 1], n: [-1, 0] }, hw = n === 1 ? W * 0.28 : W / (n * 2 + 1.6), acik = [];
  for (let i = 0; i < n; i++) { const s = (W * (i + 0.5)) / n, big = n === 3 && i === 1; acik.push({ s, hw: hw * (big ? 1.12 : n === 3 ? 0.9 : 1), sp: H * (big ? 0.6 : n === 3 ? 0.5 : 0.58) }); }
  kemerliDuvar(k, f, W, D, -5, H, acik, c, c2);
  k.box(-D / 2 - 0.4, D / 2 + 0.4, H, H + ust, -W / 2 - 0.4, W / 2 + 0.4, c, 'b');
  for (let q = 1; q < kat; q++) { const yb = H + ust + (q - 1) * 5.2; sutunDizi(k, 0, -W / 2 + 0.8, 0, W / 2 - 0.8, n * 2, yb, 4.4, 0.3, c); k.box(-D / 2, D / 2, yb + 4.4, yb + 5.2, -W / 2, W / 2, c, ''); }
};

// Anıtsal çeşme (nymphaeum): U biçimli iki katlı sütunlu cephe + havuz; açık yanı -u
KUR.cesme = (P, p) => {
  const { W = 17, D = 8, H = 9.5, kat = 2, apsis: ap = false } = p, k = P('cephe'), g = P('govde'), c = C(k, R.mermer), c2 = C(g, R.kirec);
  g.box(-D / 2, D / 2, -5, 0.5, -W / 2, W / 2, C(g, R.mermer2), 'b'); g.box(-D / 2 + 0.6, D / 2 - 2.4, 0.5, 0.75, -W / 2 + 2.4, W / 2 - 2.4, C(g, R.su), 'b');
  g.box(D / 2 - 1.2, D / 2, 0.5, H, -W / 2, W / 2, c2, 'b'); for (const s of [-1, 1]) g.box(-D / 2, D / 2 - 1.2, 0.5, H, s * (W / 2 - 1.2), s * W / 2, c2, 'b');
  const hh = (H - 0.5) / kat - 0.7;
  for (let q = 0; q < kat; q++) { const yb = 0.5 + q * (hh + 0.7);
    sutunDizi(k, D / 2 - 2.2, -W / 2 + 2.6, D / 2 - 2.2, W / 2 - 2.6, Math.max(4, Math.round(W / 3)), yb, hh, 0.3, c); k.box(D / 2 - 2.8, D / 2 - 1.2, yb + hh, yb + hh + 0.7, -W / 2 + 2, W / 2 - 2, c, '');
    for (const s of [-1, 1]) { sutunDizi(k, -D / 2 + 0.6, s * (W / 2 - 2.2), D / 2 - 3.2, s * (W / 2 - 2.2), 3, yb, hh, 0.3, c); k.box(-D / 2, D / 2 - 2.8, yb + hh, yb + hh + 0.7, s * (W / 2 - 2.8), s * (W / 2 - 1.2), c, ''); } }
  if (ap) apsis(g, D / 2 - 0.2, 0, W * 0.22, 0.5, H * 0.8, c2, C(g, R.kirec, 0.9), 6, 1);
  k.box(D / 2 - 2.8, D / 2 - 1.2, H, H + 0.01, -2.6, 2.6, c, 'b'); k.tri([D / 2 - 2.8, H, -2.6], [D / 2 - 2.8, H, 2.6], [D / 2 - 2.8, H + 1.6, 0], c, [-1, 0, 0]);
};

// Hadrian Tapınağı (Kuretler Caddesi): dört destekli ön cephe, ortada kemer; cephe -u
KUR.hadrian = (P, p) => {
  const k = P('cephe'), g = P('govde'), c = C(k, R.mermer), c2 = C(g, R.mermer2), W = 9.6, H = 6.2;
  k.box(-4.4, 0.5, -5, 0.6, -W / 2 - 0.4, W / 2 + 0.4, C(k, R.mermer2), 'b');
  for (const v of [-4.2, 4.2]) k.box(-3.9, -3.1, 0.6, H, v - 0.42, v + 0.42, c, 'b');
  for (const v of [-1.7, 1.7]) sutun(k, -3.5, v, 0.6, H - 0.6, 0.36, c);
  for (const s of [-1, 1]) k.box(-4.0, -3.0, H, H + 0.8, s * 1.7 - (s > 0 ? 0.5 : 3.0), s * 1.7 + (s > 0 ? 3.0 : 0.5), c, '');
  const f = { o: [-4.0, -1.7], d: [0, 1], n: [-1, 0] }; kemerliDuvar(k, f, 3.4, 1.0, H + 0.01, H + 3.0, [{ s: 1.7, hw: 1.55, sp: H + 0.05 }], c, c2);
  k.tri([-4.0, H + 0.8, -4.7], [-4.0, H + 0.8, -1.7], [-4.0, H + 3.0, -1.7], c, [-1, 0, 0]); k.tri([-4.0, H + 0.8, 4.7], [-4.0, H + 0.8, 1.7], [-4.0, H + 3.0, 1.7], c, [-1, 0, 0]);
  g.box(-1.4, 5.2, -5, H + 1.6, -W / 2, W / 2, c2, 'b'); besik(g, -3.0, 5.2, -W / 2, W / 2, H + 1.6, 1.8, C(g, R.kiremit), c2, 'u', 0.2);
  g.box(-1.46, -1.38, 0.6, 4.4, -1.3, 1.3, C(g, R.golge), '');
};

// Tek anıtlar. tip: oktogon | yuvarlak | heroon | memmius | dortSutun | sutun | piramit | kule
KUR.anit = (P, p) => {
  const { tip, r = 5, H = 12 } = p, k = P('govde'), c = C(k, R.mermer), c2 = C(k, R.mermer2), cr = C(k, R.kiremit);
  if (tip === 'oktogon') { const pol = (rr) => Array.from({ length: 8 }, (_, i) => [rr * Math.cos((Math.PI * (i + 0.5)) / 4), rr * Math.sin((Math.PI * (i + 0.5)) / 4)]);
    k.box(-r - 0.6, r + 0.6, -5, 2.6, -r - 0.6, r + 0.6, c2, 'b'); k.prism(pol(r * 0.72), 2.6, 2.6 + H * 0.42, c, c); for (const q of pol(r * 0.98)) sutun(k, q[0], q[1], 2.6, H * 0.42, 0.3, c);
    k.prism(pol(r * 1.08), 2.6 + H * 0.42, 2.6 + H * 0.5, c, c); const P8 = pol(r * 1.05), y = 2.6 + H * 0.5; for (let i = 0; i < 8; i++) k.tri([P8[i][0], y, P8[i][1]], [P8[(i + 1) % 8][0], y, P8[(i + 1) % 8][1]], [0, y + H * 0.36, 0], c2, [P8[i][0], 2, P8[i][1]]);
  } else if (tip === 'yuvarlak') { k.cyl(0, 0, r, -5, H * 0.3, c2, 14, c2); k.cyl(0, 0, r * 0.74, H * 0.3, H * 0.78, c, 14); for (let i = 0; i < 12; i++) sutun(k, r * 0.9 * Math.cos((Math.PI * i) / 6), r * 0.9 * Math.sin((Math.PI * i) / 6), H * 0.3, H * 0.48, 0.26, c);
    k.cyl(0, 0, r * 0.98, H * 0.78, H * 0.85, c, 14, c); k.dome(0, 0, r * 0.9, H * 0.85, c2, 12, 3, 0.5);
  } else if (tip === 'rundbau') { const g = p.rg || r * 0.85, y1 = H * 0.34, y2 = H * 0.76;         // kare kaide üstünde yarım sütunlu yuvarlak gövde
    k.box(-r, r, -7, y1, -r, r, c2, 'b'); k.box(-r - 0.25, r + 0.25, y1 - 0.35, y1, -r - 0.25, r + 0.25, c, ''); k.cyl(0, 0, g * 0.82, y1, y2, c, 16); for (let i = 0; i < 12; i++) sutun(k, g * 0.86 * Math.cos((Math.PI * i) / 6), g * 0.86 * Math.sin((Math.PI * i) / 6), y1, y2 - y1, 0.24, c);
    k.cyl(0, 0, g, y2, y2 + 0.8, c, 16, c); k.frustum(0, 0, g * 0.96, y2 + 0.8, g * 0.12, H, c2);
  } else if (tip === 'heroon') { KUR.cesme(P, { W: 2 * r, D: r * 0.9, H: H, kat: 2 });
  } else if (tip === 'memmius') { k.box(-r, r, -5, 1.6, -r, r, c2, 'b'); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.box(a * r * 0.9 - 0.9, a * r * 0.9 + 0.9, 1.6, H * 0.55, b * r * 0.9 - 0.9, b * r * 0.9 + 0.9, c, 'b');
    k.box(-r, r, H * 0.55, H * 0.66, -r, r, c, ''); k.cyl(0, 0, r * 0.62, H * 0.66, H * 0.92, c, 10, c); k.frustum(0, 0, r * 0.6, H * 0.92, 0, H * 1.15, c2);
  } else if (tip === 'dortSutun') { k.box(-r, r, -5, 0.3, -r, r, c2, 'b'); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { k.box(a * r * 0.7 - 0.9, a * r * 0.7 + 0.9, 0.3, 2.3, b * r * 0.7 - 0.9, b * r * 0.7 + 0.9, c2, 'b'); sutun(k, a * r * 0.7, b * r * 0.7, 2.3, H - 4, 0.5, c, 8); k.box(a * r * 0.7 - 0.7, a * r * 0.7 + 0.7, H - 1.7, H - 1.1, b * r * 0.7 - 0.7, b * r * 0.7 + 0.7, c, ''); k.box(a * r * 0.7 - 0.28, a * r * 0.7 + 0.28, H - 1.1, H + 0.9, b * r * 0.7 - 0.28, b * r * 0.7 + 0.28, C(k, R.bronz), ''); }
  } else if (tip === 'sutun') { k.box(-1.4, 1.4, -4, 0.8, -1.4, 1.4, c2, 'b'); sutun(k, 0, 0, 0.8, H, 0.9, c, 10); k.box(-1.2, 1.2, H + 0.8, H + 1.4, -1.2, 1.2, c, '');
  } else if (tip === 'kule') { k.box(-r, r, -6, H, -r, r, C(k, R.tas), 'b'); k.box(-r - 0.3, r + 0.3, H, H + 1.2, -r - 0.3, r + 0.3, C(k, R.tasK), 'b'); }
};

// Kiremit çatılı ev kümeleri (yamaç evler): u boyunca sıra, v boyunca yamaç basamakları
KUR.evblok = (P, p) => {
  const { L, W, kat = 3, sira = 3, egim = 0 } = p, k = P('govde'), cW = C(k, R.siva), cW2 = C(k, R.kirec), cR = C(k, R.kiremit), cR2 = C(k, R.kiremit2), bw = W / kat, bl = L / sira;
  for (let j = 0; j < kat; j++) for (let i = 0; i < sira; i++) { const y = j * egim, u0 = -L / 2 + i * bl + 0.4, u1 = u0 + bl - 0.8, v0 = W / 2 - (j + 1) * bw + 0.4, v1 = v0 + bw - 0.8, a = bl * 0.24, h = 6.5 + ((i * 7 + j * 3) % 3);
    k.box(u0, u1, -8, y + h, v0, v0 + a, (i + j) & 1 ? cW : cW2, 'b'); k.box(u0, u1, -8, y + h, v1 - a, v1, cW, 'b'); k.box(u0, u0 + a, -8, y + h, v0 + a, v1 - a, cW2, 'b'); k.box(u1 - a, u1, -8, y + h, v0 + a, v1 - a, cW, 'b');
    k.box(u0 + a, u1 - a, -8, y + 0.3, v0 + a, v1 - a, C(k, R.mermer2), 'b');                 // peristil avlu
    sundurma(k, u0 - 0.3, u1 + 0.3, v0 - 0.3, v0 + a, y + h, y + h + 1.1, cR); sundurma(k, u0 - 0.3, u1 + 0.3, v1 + 0.3, v1 - a, y + h, y + h + 1.1, (i + j) & 1 ? cR2 : cR);
    k.quad([u0 - 0.3, y + h, v0 + a], [u0 - 0.3, y + h, v1 - a], [u0 + a, y + h + 1.1, v1 - a], [u0 + a, y + h + 1.1, v0 + a], cR2, [-1, 1, 0]); k.quad([u1 + 0.3, y + h, v0 + a], [u1 + 0.3, y + h, v1 - a], [u1 - a, y + h + 1.1, v1 - a], [u1 - a, y + h + 1.1, v0 + a], cR, [1, 1, 0]); }
};

// Bazilika planlı kilise: uzun eksen u, apsis +u (doğu), giriş -u. p: L, W, h, atrium, kubbe (orta nefte kubbe sayısı), narteks
KUR.bazilika = (P, p) => {
  const { L, W, h = 13, atrium = 0, kubbe = 0, tas = R.tugla, narteks = 4 } = p, k = P('govde'), cW = C(k, tas), cW2 = C(k, tas, 0.9), cR = C(k, R.kiremit), cK = C(k, R.kursun);
  const u0 = -L / 2, u1 = L / 2 - W * 0.22, nw = W * 0.26;
  k.box(u0, u1, -6, h * 0.55, -W / 2, W / 2, cW2, 'b'); k.box(u0, u1, h * 0.55, h, -nw, nw, cW, 'b');
  for (const s of [-1, 1]) sundurma(k, u0, u1, s * nw, s * (W / 2 + 0.4), h * 0.78, h * 0.55, cR);
  if (kubbe) { const stp = (u1 - u0) / kubbe; k.quad([u0, h, -nw], [u1, h, -nw], [u1, h, nw], [u0, h, nw], cK, [0, 1, 0]); for (let i = 0; i < kubbe; i++) { const uc = u0 + stp * (i + 0.5); k.cyl(uc, 0, nw * 0.92, h, h + 2.2, cW, 12); k.dome(uc, 0, nw * 0.95, h + 2.2, cK, 12, 3, 0.62); } }
  else besik(k, u0, u1, -nw, nw, h, nw * 0.42, cR, cW, 'u', 0.4);
  apsis(k, u1, 0, nw, -6, h * 0.82, cW, cK, 8, 1);
  if (narteks) { k.box(u0 - narteks, u0, -6, h * 0.5, -W / 2, W / 2, cW2, 'b'); k.quad([u0 - narteks - 0.3, h * 0.5, -W / 2 - 0.3], [u0 - narteks - 0.3, h * 0.5, W / 2 + 0.3], [u0, h * 0.62, W / 2 + 0.3], [u0, h * 0.62, -W / 2 - 0.3], cR, [-1, 1, 0]); }
  if (atrium) KUR.avlu((t, u = 0, v = 0, a = 0) => P(t, u0 - narteks - atrium / 2 + (a ? 0 : u), v, a), { L: atrium, W: W, d: 4.5, h: 4.6, yan: 'nsw' });
};

// St. Jean (Iustinianus): haç planlı, altı kubbeli; apsis +u, atrium -u
KUR.stjean = (P, p) => {
  const k = P('govde'), cW = C(k, R.tugla, 1.04), cW2 = C(k, R.kirec), cK = C(k, R.kursun), cR = C(k, R.kiremit), b = 16.5, h = 17, a = 7;         // b: kubbe açıklığı, a: yan nef
  const kub = [[-2.5 * b, 0], [-1.5 * b, 0], [-0.5 * b, 0], [0.5 * b, 0], [-0.5 * b, -b], [-0.5 * b, b]];
  k.box(-3 * b, b, -6, h, -b / 2, b / 2, cW, 'b'); k.box(-b, 0, -6, h, -1.5 * b, 1.5 * b, cW, 'b');
  for (const s of [-1, 1]) { k.box(-3 * b, -b, -6, h * 0.6, s * b / 2, s * (b / 2 + a), cW2, 'b'); sundurma(k, -3 * b, -b, s * b / 2, s * (b / 2 + a + 0.4), h * 0.78, h * 0.6, cR);
    k.box(0, b, -6, h * 0.6, s * b / 2, s * (b / 2 + a), cW2, 'b'); sundurma(k, 0, b, s * b / 2, s * (b / 2 + a + 0.4), h * 0.78, h * 0.6, cR); }
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const u0 = t < 0 ? -b - a : 0, u1 = t < 0 ? -b : a; k.box(u0, u1, -6, h * 0.6, s * (b / 2 + a), s * 1.5 * b, cW2, 'b'); k.quad([t < 0 ? u0 - 0.4 : u1 + 0.4, h * 0.6, s * (b / 2 + a)], [t < 0 ? u0 - 0.4 : u1 + 0.4, h * 0.6, s * 1.5 * b], [t < 0 ? u1 : u0, h * 0.78, s * 1.5 * b], [t < 0 ? u1 : u0, h * 0.78, s * (b / 2 + a)], cR, [t, 1, 0]); }
  for (const [u, v] of kub) { k.cyl(u, v, b * 0.47, h, h + 3, cW, 14); k.dome(u, v, b * 0.5, h + 3, cK, 14, 4, 0.6); }
  apsis(k, b, 0, b * 0.42, -6, h * 0.8, cW, cK, 8, 1);
  k.box(-3 * b - 6, -3 * b, -6, h * 0.5, -b / 2 - a, b / 2 + a, cW2, 'b'); k.quad([-3 * b - 6.3, h * 0.5, -b / 2 - a], [-3 * b - 6.3, h * 0.5, b / 2 + a], [-3 * b, h * 0.62, b / 2 + a], [-3 * b, h * 0.62, -b / 2 - a], cR, [-1, 1, 0]);
  if (k.hb && k.hb.bugun) { const kt = k.hb.kit, cM = C(kt, [206, 210, 214]), cM2 = C(kt, R.mermer2); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = -2.7 * b + i * 3.4, v = s * (b / 2 - 1.2), tam = k.hb.hs(u, v, 61) < 0.62, y1 = tam ? 5.6 : 1.4 + 2.4 * k.hb.hs(u, v, 62); kt.cyl(u, v, 0.42, 0.2, y1, cM, 8, cM); kt.box(u - 0.62, u + 0.62, -0.4, 0.4, v - 0.62, v + 0.62, cM2, 'b'); if (tam) kt.box(u - 0.6, u + 0.6, y1, y1 + 0.55, v - 0.6, v + 0.6, cM2, 'b'); }
    kt.box(-0.78 * b, -0.18 * b, -1, 0.9, -5, 5, cM2, 'b'); for (const [a, e] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { kt.cyl(-0.48 * b + a * 2.6, e * 2.6, 0.22, 0.9, 3.6, C(kt, R.mermer), 8); kt.box(-0.48 * b + a * 2.6 - 0.32, -0.48 * b + a * 2.6 + 0.32, 3.6, 3.95, e * 2.6 - 0.32, e * 2.6 + 0.32, C(kt, R.mermer), 'b'); } }
  KUR.avlu((t, u = 0, v = 0, an = 0) => P('atrium', -3 * b - 6 - 17 + (an ? 0 : u), v, an), { L: 34, W: 47, d: 5, h: 5, yan: 'nsw' });
  const g = P('govde'); g.cyl(-1.2 * b, -b - a - 9, 6.5, -6, 8, C(g, R.tugla), 8); g.dome(-1.2 * b, -b - a - 9, 6.6, 8, C(g, R.kursun), 8, 3, 0.55);        // vaftizhane (sekizgen)
};

// İsa Bey Camii: harim güneyde (+v), avlu kuzeyde; uzun eksen u (doğu–batı)
KUR.isabey = (P, p) => {
  const k = P('govde'), cW = C(k, R.kirec), cM = C(k, R.mermer), cK = C(k, R.kursun), cR = C(k, R.kiremit), W = 56, Dh = 18, Da = 30, H = 12;
  k.box(-W / 2, W / 2, -6, H, 0, Dh, cW, 'b');                                         // harim (iki sahın, ortada mihrap önü iki kubbe)
  besik(k, -W / 2, -5, 0, Dh / 2, H, 2.4, cR, cW, 'u', 0.3); besik(k, -W / 2, -5, Dh / 2, Dh, H, 2.4, cR, cW, 'u', 0.3); besik(k, 5, W / 2, 0, Dh / 2, H, 2.4, cR, cW, 'u', 0.3); besik(k, 5, W / 2, Dh / 2, Dh, H, 2.4, cR, cW, 'u', 0.3);
  k.box(-5, 5, H, H + 2, 0, Dh, cW, 'b'); for (const v of [Dh * 0.27, Dh * 0.74]) { k.cyl(0, v, 4.3, H + 2, H + 4, cW, 12); k.dome(0, v, 4.5, H + 4, cK, 12, 4, 0.75); }
  const a = P('avlu'), cA = C(a, R.kirec);
  for (const s of [-1, 1]) a.box(s * (W / 2 - 1), s * W / 2, -6, H * 0.8, -Da, 0, cA, 'b'); a.box(-W / 2, W / 2, -6, H * 0.8, -Da, -Da + 1, cA, 'b');
  if (!a.hb) { stoa(a, -W / 2 + 1, W / 2 - 1, -Da + 1, -Da + 6, 5, { ara: 4.2, arka: false }); stoa(P('avlu', 0, 0, 90), -Da + 6, 0, W / 2 - 1, W / 2 - 6, 5, { ara: 4.2, arka: false }); stoa(P('avlu', 0, 0, 90), -Da + 6, 0, -W / 2 + 1, -W / 2 + 6, 5, { ara: 4.2, arka: false }); }      // revaklar yıkıldı, bugün avluda yalnız sütunlar var
  else a.quad([-W / 2 + 8, 0.16, -Da + 7], [W / 2 - 8, 0.16, -Da + 7], [W / 2 - 8, 0.16, -5], [-W / 2 + 8, 0.16, -5], C(a, [122, 152, 80]), [0, 1, 0]);
  a.cyl(0, -Da / 2 + 2, 3, 0.2, 1.4, cM, 8, C(a, R.su));
  const kb = P('cephe'); kb.box(-W / 2 - 0.5, -W / 2 + 0.5, -6, H + 5, -Da + 4, -Da + 15, C(kb, R.mermer), 'b');                       // batı taçkapı (mermer kaplı yüksek cephe)
  for (const [s, hm, tag] of [[-1, 30, 'minare'], [1, 30, 'minare2']]) { const m = P(tag); m.box(s * (W / 2 - 4.5), s * (W / 2 - 1), -6, H + 1, -5.5, -2, C(m, R.tugla), 'b'); m.cyl(s * (W / 2 - 2.75), -3.75, 1.5, H + 1, hm * 0.7, C(m, R.tugla), 10); m.cyl(s * (W / 2 - 2.75), -3.75, 2.1, hm * 0.7, hm * 0.74, C(m, R.tugla, 0.9), 10, C(m, R.tugla)); m.cyl(s * (W / 2 - 2.75), -3.75, 1.2, hm * 0.74, hm * 0.9, C(m, R.tugla), 10); m.frustum(s * (W / 2 - 2.75), -3.75, 1.3, hm * 0.9, 0, hm, C(m, R.kursun)); }
};

// Kubbeli küçük yapı: mescit, türbe, hamam. p: W, L, kubbe (adet), minare, tas
KUR.kubbeli = (P, p) => {
  const { W = 9, L = 9, kubbe = 1, minare = 0, tas = R.kirec, h = 6.5, tugla = false } = p, k = P('govde'), c = C(k, tas), cK = C(k, tugla ? R.kiremit : R.kursun);
  k.box(-L / 2, L / 2, -5, h, -W / 2, W / 2, c, 'b'); const nx = Math.max(1, Math.round(Math.sqrt(kubbe * L / W))), nz = Math.ceil(kubbe / nx), r = Math.min(L / nx, W / nz) * 0.46;
  k.quad([-L / 2, h, -W / 2], [L / 2, h, -W / 2], [L / 2, h, W / 2], [-L / 2, h, W / 2], C(k, tas, 0.86), [0, 1, 0]);
  for (let i = 0, q = 0; i < nx; i++) for (let j = 0; j < nz && q < kubbe; j++, q++) { const u = -L / 2 + (L * (i + 0.5)) / nx, v = -W / 2 + (W * (j + 0.5)) / nz; k.cyl(u, v, r, h, h + 0.9, c, 8); k.dome(u, v, r * 1.02, h + 0.9, cK, 8, 3, 0.7); }
  if (minare) { const m = P('minare'), cm = C(m, R.tugla); m.cyl(L / 2 + 1.3, -W / 2 + 1.2, 1.0, -5, minare * 0.72, cm, 8); m.cyl(L / 2 + 1.3, -W / 2 + 1.2, 1.4, minare * 0.72, minare * 0.76, cm, 8, cm); m.cyl(L / 2 + 1.3, -W / 2 + 1.2, 0.8, minare * 0.76, minare * 0.9, cm, 8); m.frustum(L / 2 + 1.3, -W / 2 + 1.2, 0.9, minare * 0.9, 0, minare, C(m, R.kursun)); }
};

// Basit yapılar: 'ev' (taş ev / şapel), 'depo' (uzun beşik çatılı), 'golgelik' (koruma çatısı), 'istasyon', 'kulube'
KUR.basit = (P, p) => {
  const { tip = 'ev', L = 10, W = 7, h = 4.5, tas = R.tas, cati = R.kiremit } = p, k = P('govde'), c = C(k, tas), cr = C(k, cati);
  if (tip === 'golgelik') { const dus = p.dus || 20, n = 6, cC = C(k, [232, 234, 232]), cC2 = C(k, [214, 220, 220]), cY = C(k, [176, 196, 204]), cD = C(k, R.demir);   // yamaçtan aşağı basamaklanan hafif koruma çatısı (-v yukarı): membran örtü, çelik kiriş ve direkler, yanlarda yarı saydam panel
    for (let j = 0; j < n; j++) { const v0 = -W / 2 + (W * j) / n, v1 = v0 + W / n, ya = h + dus * (1 - j / n), yb = ya - (dus / n) * 0.45, m = 8;
      for (let i = 0; i < m; i++) { const a = -L / 2 + (L * i) / m, b = a + L / m, o = (a + b) / 2, kb = 0.5; k.quad([a, ya, v0], [o, ya + kb, v0], [o, yb + kb, v1], [a, yb, v1], i & 1 ? cC : cC2, [-0.2, 1, 0.2]); k.quad([o, ya + kb, v0], [b, ya, v0], [b, yb, v1], [o, yb + kb, v1], i & 1 ? cC2 : cC, [0.2, 1, 0.2]); }
      k.box(-L / 2, L / 2, yb - 0.4, yb - 0.05, v1 - 0.12, v1 + 0.12, cC2, ''); if (j < n - 1) k.quad([-L / 2, yb - 0.1, v1], [L / 2, yb - 0.1, v1], [L / 2, ya - dus / n + 0.1, v1], [-L / 2, ya - dus / n + 0.1, v1], cY, [0, 0, 1]);
      for (const u of [-L / 2, L / 2]) { const g = Math.sign(u) * 0.06; k.quad([u + g, ya - 0.45, v0], [u + g, yb - 0.45, v1], [u + g, yb + 0.02, v1], [u + g, ya + 0.02, v0], cC2, [Math.sign(u), 0, 0]); k.quad([u, ya - 3.2, v0], [u, yb - 3.2, v1], [u, yb - 0.4, v1], [u, ya - 0.4, v0], cY, [Math.sign(u), 0, 0]); }
      for (const u of [-L / 2, -L / 6, L / 6, L / 2]) k.box(u - 0.17, u + 0.17, yb - 13, yb, v1 - 0.32, v1 + 0.02, cD, 'b'); }
    return; }
  if (tip === 'bazstoa') {                                                       // üç nefli uzun stoa: arka duvar -v, ön cephe +v sütunlu, içeride iki sütun sırası
    const cM = C(k, R.mermer), n = Math.round(L / 5.2), h2 = h * 0.74, d = W / 3; k.box(-L / 2, L / 2, -6, 0.35, -W / 2, W / 2, C(k, R.mermer2), 'b'); k.box(-L / 2, L / 2, -6, h, -W / 2, -W / 2 + 0.9, c, 'b'); for (const s of [-1, 1]) k.box(s * L / 2 - (s > 0 ? 0.9 : 0), s * L / 2 + (s > 0 ? 0 : 0.9), -6, h, -W / 2 + 0.9, W / 2 - 1.4, c, 'b');
    sutunDizi(k, -L / 2 + 1, W / 2 - 0.9, L / 2 - 1, W / 2 - 0.9, n, 0.35, h2 - 0.35, 0.44, cM, null, 'ion'); sacak(k, -L / 2, L / 2, h2, h2 + 0.9, W / 2 - 1.5, W / 2 - 0.2, cM, { yuz: 's' }); for (const v of [-d / 2, d / 2]) { sutunDizi(k, -L / 2 + 3, v, L / 2 - 3, v, n - 1, 0.35, h - 0.9, 0.5, cM, null, v < 0 ? 'kor' : 'ion'); k.box(-L / 2, L / 2, h - 0.5, h + 0.5, v - 0.5, v + 0.5, cM, ''); }
    sundurma(k, -L / 2 - 0.3, L / 2 + 0.3, d / 2 + 0.6, W / 2 + 0.5, h + 0.1, h2 + 0.9, cr); sundurma(k, -L / 2 - 0.3, L / 2 + 0.3, -d / 2 - 0.6, -W / 2 - 0.4, h + 0.1, h2 + 1.2, cr); besik(k, -L / 2, L / 2, -d / 2 - 0.6, d / 2 + 0.6, h + 0.5, 2.2, cr, c, 'u', 0.4); return; }
  if (tip === 'kulube') { k.cyl(0, 0, W / 2, -3, h * 0.55, C(k, R.kerpic), 8); for (let i = 0; i < 8; i++) { const a = (Math.PI * i) / 4, b = (Math.PI * (i + 1)) / 4, rr = W / 2 + 0.4; k.tri([rr * Math.cos(a), h * 0.55, rr * Math.sin(a)], [rr * Math.cos(b), h * 0.55, rr * Math.sin(b)], [0, h * 1.25, 0], C(k, R.saz), [Math.cos((a + b) / 2), 1, Math.sin((a + b) / 2)]); } return; }
  if (tip === 'teras') { k.box(-L / 2, L / 2, -8, h, -W / 2, W / 2, c, 'bt'); k.quad([-L / 2, h, -W / 2], [L / 2, h, -W / 2], [L / 2, h, W / 2], [-L / 2, h, W / 2], cr, [0, 1, 0]); const f = k.faces(-L / 2, L / 2, -W / 2, W / 2); for (const q of [0, 1]) for (let i = 0; i < Math.floor(L / 6); i++) k.band(f[q], 2 + i * 6, 3 + i * 6, -2, h, 0.5, k.K(R.mermer[0], R.mermer[1], R.mermer[2])); return; }
  k.box(-L / 2, L / 2, -6, h, -W / 2, W / 2, c, 'b'); besik(k, -L / 2, L / 2, -W / 2, W / 2, h, W * 0.2, cr, c, 'u', 0.4);
  if (tip === 'sapel') { apsis(k, L / 2, 0, W * 0.3, -6, h * 0.85, c, C(k, R.kiremit2), 6, 1); k.box(-L / 2 - 3.2, -L / 2, -6, h * 0.8, -W * 0.3, W * 0.3, c, 'b'); k.cyl(-L / 2 - 1.6, 0, W * 0.24, h * 0.8, h * 0.95, c, 8); k.dome(-L / 2 - 1.6, 0, W * 0.26, h * 0.95, C(k, R.kiremit2), 8, 3, 0.6); }
  if (tip === 'istasyon') { k.box(-L / 2 - 6, L / 2 + 6, 0, 0.5, W / 2, W / 2 + 5, C(k, R.beton), 'b'); for (let i = 0; i < 6; i++) k.box(-L / 2 + (L * i) / 5 - 0.12, -L / 2 + (L * i) / 5 + 0.12, 0.5, 3.6, W / 2 + 3.4, W / 2 + 3.64, C(k, R.demir), 'b'); sundurma(k, -L / 2 - 1, L / 2 + 1, W / 2, W / 2 + 4.2, h, 3.6, C(k, R.kiremit2)); }
};

// Höyük / erken yerleşim: çitle çevrili kulübeler
KUR.koy = (P, p) => {
  const { r = 40, n = 14, tohum = 1, tip = 'kulube', sur = false } = p, k = P('govde'); let s = tohum * 9301 + 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), yer = [];
  for (let i = 0; i < n; i++) { const w = 4.5 + rnd() * 3; let u = 0, v = 0, ok = false; for (let q = 0; q < 80 && !ok; q++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.88; u = d * Math.cos(a); v = d * Math.sin(a); ok = yer.every((e) => Math.hypot(e[0] - u, e[1] - v) > (e[2] + w) * 0.98 + 0.5); } if (!ok) continue; yer.push([u, v, w]);      // evler birbirinin içine girmez
    if (tip === 'kulube') KUR.basit((t) => P('govde', u, v, rnd() * 90), { tip: 'kulube', W: w, h: 3.6 });
    else { const kk = P('govde', u, v, rnd() * 180), c = C(kk, R.kerpic, 0.9 + rnd() * 0.2); kk.box(-w * 0.9, w * 0.9, -4, 2.8 + rnd(), -w * 0.55, w * 0.55, c, 'b'); kk.box(-w * 0.9, w * 0.9, 2.8, 3.1, -w * 0.55, w * 0.55, C(kk, R.toprak), ''); } }
  if (sur) for (let i = 0; i < 20; i++) { const a = (Math.PI * 2 * i) / 20, b = (Math.PI * 2 * (i + 1)) / 20; k.quad([r * Math.cos(a), -4, r * Math.sin(a)], [r * Math.cos(b), -4, r * Math.sin(b)], [r * Math.cos(b), 2.6, r * Math.sin(b)], [r * Math.cos(a), 2.6, r * Math.sin(a)], C(k, R.tasK), [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); }
};

// ---------- dünya koordinatında çizgisel yapılar (ctx.Y: arazi yüksekliği) ----------
function yolBoyu(pts, adim) {                 // çoklu çizgiyi eşit aralıklı noktalara böler
  const out = [pts[0].slice()]; let kalan = adim;
  for (let i = 0; i + 1 < pts.length; i++) { let a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0; while (L - t > kalan) { t += kalan; out.push([a[0] + ((b[0] - a[0]) * t) / L, a[1] + ((b[1] - a[1]) * t) / L]); kalan = adim; } kalan -= L - t; }
  const e = pts[pts.length - 1]; if (Math.hypot(out[out.length - 1][0] - e[0], out[out.length - 1][1] - e[1]) > adim * 0.3) out.push(e.slice()); return out;
}
// Sur: p.hat = [[x,z]..] dizileri; h, w, kule aralığı. Üst çizgi yamaçta basamak basamak iner çıkar, her basamak kendi içinde düzdür; mazgallar dış yüzde.
// p.ic: içeride kalan bir nokta (dış yüzü bulmak için); p.gecit: [{x, z, w, bos}] yolun geçtiği yerler (bos: kapı yapısı ayrı kurulu, yalnız açıklık bırakılır; bugun: yalnız kalıntıda)
KUR.sur = (P, p, ctx) => {
  const { hat, h = 7, w = 2.6, kuleAra = 70, kuleH = 10.5, kuleW = 7, tas = R.tas, dendan = true, kapali = false, ic = [1500, 500], gecit = [] } = p, k0 = P('govde'), hb = k0.hb, k = hb ? hb.kit : k0, c = C(k, tas), c2 = C(k, tas, 0.88), cT = C(k, tas, 1.08), Y = ctx.Y;
  const yuz4 = (Q, y0, y1, cc, cu, ust = true) => { const mx = Q.reduce((s, q) => s + q[0], 0) / 4, mz = Q.reduce((s, q) => s + q[1], 0) / 4; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; k.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], cc, [(a[0] + b[0]) / 2 - mx, 0, (a[1] + b[1]) / 2 - mz]); } if (ust) k.quad([Q[0][0], y1, Q[0][1]], [Q[1][0], y1, Q[1][1]], [Q[2][0], y1, Q[2][1]], [Q[3][0], y1, Q[3][1]], cu, [0, 1, 0]); };
  const kutu = (x, z, ux, uz, a, b) => [[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => [x + ux * u - uz * v, z + uz * u + ux * v]);
  const kule = (x, z, ux, uz, kw, yuk) => { const Q = kutu(x, z, ux, uz, kw, kw), ys = Q.map((q) => Y(q[0], q[1])), alt = Math.min(...ys) - 1.8, ust = Math.round((Math.max(Y(x, z), Math.max(...ys) - 1.5) + yuk) * 2) / 2;
    if (hb) { if (hb.bugun && ctx.bugunYol && ctx.bugunYol(x, z)) return; for (const a of [-0.5, 0.5]) for (const b of [-0.5, 0.5]) { const qx = x + ux * kw * a - uz * kw * b, qz = z + uz * kw * a + ux * kw * b, t = Math.min(ust, hb.kes(qx, qz) + (yuk - h) * hb.lv); yuz4(kutu(qx, qz, ux, uz, kw / 2, kw / 2), alt, t, hb.ton(c, qx, qz), hb.karis(hb.ton(cT, qx, qz), hb.bugun && !hb.sag ? hb.CIM : [0.8, 0.76, 0.68], 0.3)); if (!hb.sag && hb.hs(qx, qz, 71) < 0.5) hb.blokTas(qx + ux * kw * a * 2.6, qz + ux * kw * b * 2.6, hb.ton(c, qx, qz), 1.3); } return; }
    yuz4(Q, alt, ust, c, cT); if (!dendan) return; const m = ctx.az ? 2 : 3; for (let s = 0; s < 4; s++) { const a = Q[s], b = Q[(s + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, e = L / (m + 0.5); for (let i = 0; i < m; i++) { const t = e * (i + 0.42), px = a[0] + dx * t - dz * 0.3, pz = a[1] + dz * t + dx * 0.3; yuz4(kutu(px, pz, dx, dz, e * 0.28, 0.3), ust, ust + 1.25, c, cT); } } };
  for (const H0 of hb ? hat : [...hat, ...(p.ek || [])]) { let H = [H0[0]]; for (let i = 1; i < H0.length; i++) if (Math.hypot(H0[i][0] - H[H.length - 1][0], H0[i][1] - H[H.length - 1][1]) > 2.2 || i === H0.length - 1) H.push(H0[i]); if (kapali) H.push(H[0]); if (H.length < 2) continue;
    let yon = 0; for (let i = 0; i + 1 < H.length; i++) { const dx = H[i + 1][0] - H[i][0], dz = H[i + 1][1] - H[i][1]; yon += -dz * ((H[i][0] + H[i + 1][0]) / 2 - ic[0]) + dx * ((H[i][1] + H[i + 1][1]) / 2 - ic[1]); } yon = yon < 0 ? -1 : 1;
    const kum = [0]; for (let i = 0; i + 1 < H.length; i++) kum.push(kum[i] + Math.hypot(H[i + 1][0] - H[i][0], H[i + 1][1] - H[i][1])); const top = kum[kum.length - 1], yerde = (s) => { let i = 0; while (i + 2 < kum.length && kum[i + 1] <= s) i++; const t = (s - kum[i]) / (kum[i + 1] - kum[i] || 1); return [H[i][0] + (H[i + 1][0] - H[i][0]) * t, H[i][1] + (H[i + 1][1] - H[i][1]) * t, i]; };
    // yolun geçtiği açıklıklar
    const G = []; for (const g of gecit) { if (g.bugun && !(hb && hb.bugun)) continue; let en = 14, es = -1; for (let i = 0; i + 1 < H.length; i++) { const dx = H[i + 1][0] - H[i][0], dz = H[i + 1][1] - H[i][1], L2 = dx * dx + dz * dz || 1, t = Math.min(1, Math.max(0, ((g.x - H[i][0]) * dx + (g.z - H[i][1]) * dz) / L2)), u = Math.hypot(g.x - H[i][0] - dx * t, g.z - H[i][1] - dz * t); if (u < en) { en = u; es = kum[i] + t * Math.sqrt(L2); } } if (es >= 0 && !G.some((o) => Math.abs((o.a + o.b) / 2 - es) < (o.b - o.a) / 2 + g.w / 2 + 12)) G.push({ a: Math.max(0, es - g.w / 2), b: Math.min(top, es + g.w / 2), g }); }
    // kesim noktaları: köşeler, açıklık kenarları, düz boylarda ≈ 7 m (dik yamaçta 3,5 m)
    const S = new Set(kum); for (const g of G) { S.add(g.a); S.add(g.b); } const S0 = [...S].sort((a, b) => a - b).filter((v, i, L) => !i || v - L[i - 1] > 0.4), T = [S0[0]]; for (let i = 1; i < S0.length; i++) { const a = S0[i - 1], b = S0[i], pa = yerde(a), pb = yerde(b), eg = Math.abs(Y(pa[0], pa[1]) - Y(pb[0], pb[1])) / (b - a), n = Math.max(1, Math.round((b - a) / (hb ? (ctx.az ? 7.5 : 2.6) : eg > 0.22 ? 3.6 : 7))); for (let q = 1; q <= n; q++) T.push(a + ((b - a) * q) / n); }
    const N = T.map((s) => yerde(s)), nrm = N.map((p_, i) => { let nx = 0, nz = 0; for (const [a, b] of [[i - 1, i], [i, i + 1]]) { const A = N[a] || (kapali ? N[N.length - 2] : null), B = N[b] || (kapali ? N[1] : null); if (!A || !B) continue; const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; nx += -(B[1] - A[1]) / L; nz += (B[0] - A[0]) / L; } const l = Math.hypot(nx, nz) || 1, kk = Math.min(1.5, 2 / l); return [((nx / l) * (l > 1.2 ? kk : 1)) * yon, ((nz / l) * (l > 1.2 ? kk : 1)) * yon]; });
    let ust = null, onc = null, sonK = -kuleAra * 0.6; const hw = w / 2;
    for (let i = 0; i + 1 < N.length; i++) { const a = N[i], b = N[i + 1], ms = (T[i] + T[i + 1]) / 2, L = T[i + 1] - T[i], ya = Y(a[0], a[1]), yb = Y(b[0], b[1]), ac = G.find((g) => ms > g.a && ms < g.b), is = (ya + yb) / 2 + h; if (ust === null || Math.abs(is - ust) > 0.75) ust = Math.round(is / 0.6) * 0.6; if (ust < Math.max(ya, yb) + h * 0.7) ust = Math.ceil((Math.max(ya, yb) + h * 0.7) / 0.6) * 0.6;
      const A0 = [a[0] + nrm[i][0] * hw, a[1] + nrm[i][1] * hw], A1 = [a[0] - nrm[i][0] * hw, a[1] - nrm[i][1] * hw], B0 = [b[0] + nrm[i + 1][0] * hw, b[1] + nrm[i + 1][1] * hw], B1 = [b[0] - nrm[i + 1][0] * hw, b[1] - nrm[i + 1][1] * hw], alt = Math.min(ya, yb) - 1.6, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = -uz * yon, nz = ux * yon;
      if (ac) { onc = null; if (!ac.cizildi) { ac.cizildi = 1; if (!ac.g.bos) { const p0 = yerde(ac.a), p1 = yerde(ac.b), gl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, gx = (p1[0] - p0[0]) / gl, gz = (p1[1] - p0[1]) / gl, yg = Math.min(Y(p0[0], p0[1]), Y(p1[0], p1[1])), kw = Math.min(kuleW, 7) * 0.46, D = w + 1;                     // kapı: kemerli geçit ve iki yanında burç
            if (!hb || hb.sag) kemerliDuvar(k0, { o: [p0[0] - gz * yon * D / 2, p0[1] + gx * yon * D / 2], d: [gx, gz], n: [-gz * yon, gx * yon] }, gl, D, yg - 1.5, ust + 0.8, [{ s: gl / 2, hw: Math.max(1.4, gl / 2 - 0.7), sp: yg + Math.min(3.4, h * 0.5) }], c, c2);
            for (const [q, s] of [[p0, -1], [p1, 1]]) kule(q[0] + gx * s * (kw + 0.2), q[1] + gz * s * (kw + 0.2), gx, gz, kw, kuleAra ? kuleH * 0.95 : h * 1.35); } } sonK = ac.b - kuleAra * 0.35; continue; }
      if (hb) { const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (hb.bugun && ctx.bugunYol && ctx.bugunYol(mx, mz)) continue; const t = Math.min(ust, hb.kes(mx, mz)), tn = hb.ton(c, mx, mz); yuz4([A1, B1, B0, A0], alt, t, tn, hb.karis(tn, hb.bugun && !hb.sag ? (hb.hs(mx, mz, 4) < 0.5 ? hb.CIM : hb.TOPRAK) : [0.8, 0.76, 0.68], 0.3)); if (dendan && hb.lv > 0.68 && t >= ust - 0.05 && hb.hs(mx, mz, 72) < hb.lv - 0.1) { const Q = kutu(mx + nx * (hw - 0.3), mz + nz * (hw - 0.3), ux, uz, L * 0.27, 0.3); yuz4(Q, t, t + 1.3, tn, tn); } if (!hb.sag && hb.hs(mx, mz, 73) < 0.16) { const e = (hb.hs(mx, mz, 74) < 0.6 ? 1 : -1) * (hw + 0.8 + 2.5 * hb.hs(mx, mz, 75)); hb.blokTas(mx + nx * e, mz + nz * e, tn, 1.15); } }
      else { k.quad([A0[0], alt, A0[1]], [B0[0], alt, B0[1]], [B0[0], ust, B0[1]], [A0[0], ust, A0[1]], c, [nx, 0, nz]); k.quad([A1[0], alt, A1[1]], [B1[0], alt, B1[1]], [B1[0], ust, B1[1]], [A1[0], ust, A1[1]], c2, [-nx, 0, -nz]); k.quad([A0[0], ust, A0[1]], [B0[0], ust, B0[1]], [B1[0], ust, B1[1]], [A1[0], ust, A1[1]], cT, [0, 1, 0]);
        const uc = (P0, P1, y0, y1, s) => k.quad([P0[0], y0, P0[1]], [P1[0], y0, P1[1]], [P1[0], y1, P1[1]], [P0[0], y1, P0[1]], c2, [ux * s, 0, uz * s]); if (onc === null) uc(A0, A1, alt, ust, -1); else if (onc !== ust) uc(A0, A1, Math.min(onc, ust), Math.max(onc, ust), ust > onc ? -1 : 1); const sn = G.some((g) => Math.abs(g.a - T[i + 1]) < 0.01) || i + 2 === N.length; if (sn) uc(B0, B1, alt, ust, 1);
        if (dendan) { const m = Math.max(1, Math.round(L / 3.4)), e = L / m; for (let q = 0; q < m; q++) { const t = e * (q + 0.5), x = a[0] + ux * t + nx * (hw - 0.3), z = a[1] + uz * t + nz * (hw - 0.3); yuz4(kutu(x, z, ux, uz, e * 0.27, 0.3), ust, ust + 1.3, c, cT); } } onc = ust; }
      if (kuleAra && T[i] - sonK >= kuleAra && !G.some((g) => T[i] > g.a - kuleW * 2.2 && T[i] < g.b + kuleW * 2.2)) { sonK = T[i]; const kw = kuleW / 2; kule(a[0] + nx * kw * 0.55, a[1] + nz * kw * 0.55, ux, uz, kw, kuleH); } } }
};
// Su kemeri: p.hat boyunca kemer dizisi (h: su yolunun yerden yüksekliği en çukur noktada), ya da p.ayak: tek tek ayaklar
KUR.kemer = (P, p, ctx) => {
  const { hat, aralik = 7.5, kalin = 2.2, ust = null, tas = R.tas, h = 12 } = p, k = P('govde'), c = C(k, tas), c2 = C(k, tas, 0.84), Y = ctx.Y;
  for (const H of hat) { const Q = yolBoyu(H, aralik); const yTop = ust ?? Math.max(...Q.map((q) => Y(q[0], q[1]))) + h * 0.35 + 2;
    for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, yg = Math.min(Y(a[0], a[1]), Y(b[0], b[1])); if (k.hb && k.hb.bugun && ctx.bugunYol && [0, 0.25, 0.5, 0.75, 1].some((t) => ctx.bugunYol(a[0] + ux * L * t, a[1] + uz * L * t))) continue;
      const kk = k, top = Math.max(yTop, yg + 3), f = { o: [a[0] + uz * kalin / 2, a[1] - ux * kalin / 2], d: [ux, uz], n: [uz, -ux] }, sp = Math.max(yg + 1, top - 1.2 - (L - 1.8) / 2);
      kemerliDuvar(kk, f, L, kalin, yg - 5, top, [{ s: L / 2, hw: Math.max(0.6, (L - 1.8) / 2), sp }], c, c2); }
  }
};
// Cadde: döşeme şeridi + iki yanda sütun dizisi. p.hat = [[x,z]..], w (genişlik), sutun (0/1), stoaD (yan revak derinliği)
// sütun dizisinin nerede kesileceği: 2 göz (sütun ve kiriş), 1 dizinin son sütunu, 0 boş. Başka yapının ya da yolun üstüne gelen gözler çıkar; üç gözden kısa kalan parça dizi sayılmaz
function revakSira(Q, hw, yan, ctx, hat, cati) { const bos = (x, z, q = 0.7) => !ctx.dolu || !ctx.dolu(x, z, q, hat), O = {}; for (const s of yan) { const G = Q.map((a, i) => { const b = Q[i + 1]; if (!b) return 0; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, o = (hw + 0.5) * s, px = a[0] + nx * o, pz = a[1] + nz * o, qx = b[0] + nx * o, qz = b[1] + nz * o; return L > 1.6 && bos(px, pz) && bos(qx, qz) && bos((px + qx) / 2, (pz + qz) / 2) && (!cati || (bos(px + nx * s * 3.2, pz + nz * s * 3.2, 1.6) && bos(qx + nx * s * 3.2, qz + nz * s * 3.2, 1.6))) ? 2 : 0; });
  for (let i = 0; i < G.length; ) { if (!G[i]) { i++; continue; } let j = i; while (G[j] === 2) j++; if (j - i < 3) for (let q = i; q < j; q++) G[q] = 0; else if (j < G.length) G[j] = 1; i = j + 1; } O[s] = G; } return O; }
KUR.cadde = (P, p, ctx) => {
  const { hat, w = 8, sutun: sv = 1, colH = 5, ara = 4, zemin = R.mermer2, cati = false, yan = [-1, 1] } = p, k = P('zemin'), s = P('sutun'), c = C(k, zemin), cS = C(s, R.mermer), cR = C(s, R.kiremit), Y = ctx.Y;
  const Q = yolBoyu(hat, sv ? ara : 12), RS = sv ? revakSira(Q, w / 2, yan, ctx, hat, cati) : null;
  for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, ya = Y(a[0], a[1]) + 0.2, yb = Y(b[0], b[1]) + 0.2, hw = w / 2, g = 1.6;       // görünen döşemeyi sokak.js çizer; buradaki yüzey toprağın altında, yalnız dokununca seçilsin diye
    k.quad([a[0] + nx * hw, ya - g, a[1] + nz * hw], [b[0] + nx * hw, yb - g, b[1] + nz * hw], [b[0] - nx * hw, yb - g, b[1] - nz * hw], [a[0] - nx * hw, ya - g, a[1] - nz * hw], c, [0, 1, 0]);
    if (sv) for (const sg of yan) { const px = a[0] + nx * (hw + 0.5) * sg, pz = a[1] + nz * (hw + 0.5) * sg, qx = b[0] + nx * (hw + 0.5) * sg, qz = b[1] + nz * (hw + 0.5) * sg; if (!RS[sg][i]) continue;
      s.cyl(px, pz, 0.34, ya - 0.5, ya + colH, cS, 5); if (RS[sg][i] < 2) continue; s.quad([px, ya + colH, pz], [qx, yb + colH, qz], [qx, yb + colH + 0.6, qz], [px, ya + colH + 0.6, pz], cS, [-nx * sg, 0, -nz * sg]);
      if (cati) s.quad([px, ya + colH + 0.6, pz], [qx, yb + colH + 0.6, qz], [qx + nx * 4 * sg, yb + colH + 1.7, qz + nz * 4 * sg], [px + nx * 4 * sg, ya + colH + 1.7, pz + nz * 4 * sg], cR, [-nx * sg * 0.3, 1, -nz * sg * 0.3]); }
  }
};
// Rıhtım: liman kıyısı boyunca taş set (üstü düz), p.hat, w
KUR.rihtim = (P, p, ctx) => {
  const { hat, w = 9, y = 1.4 } = p, k = P('govde'), c = C(k, R.kirec), c2 = C(k, R.mermer2), Q = yolBoyu(hat, 16).filter((q, i, L) => !i || Math.hypot(q[0] - L[i - 1][0], q[1] - L[i - 1][1]) > 0.5), hw = w / 2;
  // her noktada iki komşu parçanın ortalama dikmesi: dirsekte boşluk ve bindirme olmaz
  const nr = Q.map((q, i) => { const f = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }, a = i ? f(Q[i - 1], q) : f(q, Q[1]), b = i + 1 < Q.length ? f(q, Q[i + 1]) : a, m = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(m[0], m[1]) || 1, n = [m[0] / l, m[1] / l], e = 1 / Math.max(0.5, n[0] * a[0] + n[1] * a[1]); return [n[0] * e, n[1] * e]; });
  const A = Q.map((q, i) => [q[0] + nr[i][0] * hw, q[1] + nr[i][1] * hw]), B = Q.map((q, i) => [q[0] - nr[i][0] * hw, q[1] - nr[i][1] * hw]);
  for (let i = 0; i + 1 < Q.length; i++) { const [a0, a1, b0, b1] = [A[i], A[i + 1], B[i], B[i + 1]], n = nr[i];
    k.quad([a0[0], -4, a0[1]], [a1[0], -4, a1[1]], [a1[0], y, a1[1]], [a0[0], y, a0[1]], c, [n[0], 0, n[1]]); k.quad([b0[0], -4, b0[1]], [b1[0], -4, b1[1]], [b1[0], y, b1[1]], [b0[0], y, b0[1]], c, [-n[0], 0, -n[1]]); k.quad([a0[0], y, a0[1]], [a1[0], y, a1[1]], [b1[0], y, b1[1]], [b0[0], y, b0[1]], c2, [0, 1, 0]); }
  for (const i of [0, Q.length - 1]) { const g = i ? Q.length - 2 : 1, n = [Q[i][0] - Q[g][0], 0, Q[i][1] - Q[g][1]]; k.quad([A[i][0], -4, A[i][1]], [B[i][0], -4, B[i][1]], [B[i][0], y, B[i][1]], [A[i][0], y, A[i][1]], c, n); }
};

// ---------- bugünün yapıları ----------
// Çokgen tabanlı tek katlı yapı (p.g: dünya koordinatında taban; F merkezine göre yerelleştirilir)
const cokgen = (k, G, x, z, a) => { const ca = Math.cos((a * Math.PI) / 180), sa = Math.sin((a * Math.PI) / 180); return G.map(([p, q]) => [(p - x) * ca + (q - z) * sa, -(p - x) * sa + (q - z) * ca]); };
// Efes Müzesi (Selçuk). Taban ve yön OSM'den (≈ 92 × 45 m); 1964 güney bölümü, 1976 kuzey eki, orta bahçe ve iç bahçedeki taş eserler yayından; cephe düzeni ve bahçenin yeri şematik.
KUR.muze = (P, p) => {
  const k = P('govde'), D = { WALL: C(k, [238, 230, 212]), BASE: C(k, [186, 172, 148]), TRIM: C(k, [214, 202, 178]), GLASS: C(k, [70, 92, 106]), ROOF: C(k, [206, 202, 192]) }, cT = C(k, [208, 194, 166]), cM = C(k, R.mermer), cM2 = C(k, R.mermer2), cCim = C(k, [120, 150, 84]), cC = C(k, [150, 178, 190]), cK = C(k, R.kiremit), cD = C(k, R.demir);
  const Q = cokgen(k, p.g, p.x, p.z, p.a), orta = p.orta.map((o) => { const [a, b, c, d] = o; return [[a, c], [b, c], [b, d], [a, d]]; }), H = 6.2;
  k.poly(Q, H, D, { holes: orta, rows: [[3.6, 4.9]], sp: 4.6, ww: 2.2, base: 1.1, cor: 0.35, ch: 0.55, par: 0.8, belts: [[2.9, 3.1, 0.08]], minW: 5 });
  // çatı ışıklıkları ve klima kutuları
  for (const [a, b, c, d] of p.isik) { k.box(a, b, H + 0.6, H + 1.5, c, d, D.TRIM, 'bt'); k.quad([a, H + 1.5, c], [b, H + 1.5, c], [b, H + 2.6, (c + d) / 2], [a, H + 2.6, (c + d) / 2], cC, [0, 1, -1]); k.quad([a, H + 1.5, d], [b, H + 1.5, d], [b, H + 2.6, (c + d) / 2], [a, H + 2.6, (c + d) / 2], cC, [0, 1, 1]); for (const [u, s] of [[a, -1], [b, 1]]) k.tri([u, H + 1.5, c], [u, H + 1.5, d], [u, H + 2.6, (c + d) / 2], D.TRIM, [s, 0, 0]); }
  // bahçeler: çim, taş yol, çevrede revak, içinde sütun, lahit, başlık, heykel
  p.orta.forEach(([a, b, c, d], bi) => { k.quad([a, 0.12, c], [b, 0.12, c], [b, 0.12, d], [a, 0.12, d], cCim, [0, 1, 0]); const e = 2.6, y = 3.5; k.box(a, b, -0.5, 0.3, c, c + e, cT, 'b'); k.box(a, b, -0.5, 0.3, d - e, d, cT, 'b'); k.box(a, a + e, -0.5, 0.3, c + e, d - e, cT, 'b'); k.box(b - e, b, -0.5, 0.3, c + e, d - e, cT, 'b');
    for (const [v, yo] of [[c, 1], [d, -1]]) { sutunDizi(k, a + 1.2, v + yo * e, b - 1.2, v + yo * e, Math.max(3, Math.round((b - a) / 3.4)), 0.3, y - 0.3, 0.17, D.TRIM); k.quad([a, y + 0.9, v], [b, y + 0.9, v], [b, y, v + yo * (e + 0.4)], [a, y, v + yo * (e + 0.4)], cK, [0, 1, yo * 0.3]); }
    const n = Math.max(2, Math.floor((b - a - 8) / 4)); for (let i = 0; i < n; i++) for (const s of [0, 1]) { const u = a + 5 + i * 4, v = s ? d - e - 1.8 : c + e + 1.8, t = (i * 3 + s * 2 + bi) % 5; if (Math.abs(d - c) < 11 && s) continue;
      if (t === 0) { k.box(u - 1.15, u + 1.15, 0, 0.9, v - 0.55, v + 0.55, cM2, 'b'); besik(k, u - 1.2, u + 1.2, v - 0.6, v + 0.6, 0.9, 0.5, cM, cM, 'u', 0); }            // lahit
      else if (t === 1) { sutun(k, u, v, 0, 2.6 + (i % 3) * 0.5, 0.3, cM, 8); k.box(u - 0.42, u + 0.42, 2.6 + (i % 3) * 0.5, 3 + (i % 3) * 0.5, v - 0.42, v + 0.42, cM, 'b'); }
      else if (t === 2) { k.box(u - 0.5, u + 0.5, 0, 0.55, v - 0.5, v + 0.5, cM2, 'b'); k.frustum(u, v, 0.32, 0.55, 0.52, 1.15, cM); k.box(u - 0.56, u + 0.56, 1.15, 1.32, v - 0.56, v + 0.56, cM, 'b'); }                                     // korint başlığı
      else if (t === 3) { k.box(u - 0.4, u + 0.4, 0, 1, v - 0.4, v + 0.4, cM2, 'b'); k.cyl(u, v, 0.24, 1, 2.2, cM, 6); k.dome(u, v, 0.17, 2.25, cM, 6, 2, 1.4); }                                                                          // kaidesinde heykel
      else { k.box(u - 0.45, u + 0.45, 0, 1.7, v - 0.14, v + 0.14, cM, 'b'); } } });                                                                                                                                                 // stel
  // giriş: saçak, basamak, tabela; ön bahçede eserler ve alçak duvar
  const g = p.giris, f = { o: [g[0], g[1]], d: [Math.cos(g[2]), Math.sin(g[2])], n: [Math.sin(g[2]), -Math.cos(g[2])] }, uc = (s, t, y) => [f.o[0] + f.d[0] * s + f.n[0] * t, y, f.o[1] + f.d[1] * s + f.n[1] * t];
  k.band(f, -5, 5, 3.7, 4.2, 3.2, cT); for (const s of [-4.4, 4.4]) { const q = uc(s, 2.8, 0); k.box(q[0] - 0.22, q[0] + 0.22, -1, 3.7, q[2] - 0.22, q[2] + 0.22, cM, 'b'); } k.wq(f, -2.4, 2.4, 0.3, 3.2, 0.07, D.GLASS); k.band(f, -5.4, 5.4, -1, 0.28, 4, cT); k.wq(f, -4.2, 4.2, 4.7, 5.6, 0.1, C(k, [150, 58, 44]));
  for (let i = 0; i < 7; i++) { const s = (i < 3 ? -9 - i * 4.2 : 9 + (i - 3) * 4.2), q = uc(s, 3.2 + (i % 2) * 1.4, 0); if (i % 3 === 0) { k.box(q[0] - 1, q[0] + 1, -0.6, 0.85, q[2] - 0.5, q[2] + 0.5, cM2, 'b'); } else if (i % 3 === 1) sutun(k, q[0], q[2], -0.6, 3.2, 0.32, cM, 8); else { k.box(q[0] - 0.55, q[0] + 0.55, -0.6, 0.5, q[2] - 0.55, q[2] + 0.55, cM2, 'b'); k.frustum(q[0], q[2], 0.34, 0.5, 0.56, 1.2, cM); } }
};
// Efes Deneyim Müzesi (2023): ören yerindeki alçak, düz çatılı yapı; yansıtıcı cephe, rampayla inilen yarı kapalı giriş avlusu (yayından); ölçü ve yer OSM'den
KUR.deneyim = (P, p) => { const k = P('govde'), { L, W, h = 5 } = p, cA = C(k, [150, 160, 158]), cY = C(k, [128, 146, 140]), cT = C(k, [200, 196, 186]), cB = C(k, R.beton), av = L * 0.24, F = k.faces(-L / 2 + av, L / 2, -W / 2, W / 2);
  k.box(-L / 2 + av, L / 2, -4, h, -W / 2, W / 2, cA, 'b'); k.box(-L / 2 + av - 0.3, L / 2 + 0.3, h, h + 0.45, -W / 2 - 0.3, W / 2 + 0.3, cT, 'b'); for (const f of F) { const n = Math.round(f.L / 2.4); for (let i = 0; i < n; i++) k.wq(f, (f.L * i) / n + 0.06, (f.L * (i + 1)) / n - 0.06, 0.2, h - 0.2, 0.05, i & 1 ? cY : cA); }
  k.quad([-L / 2, 0.1, -W / 2], [-L / 2 + av, 0.1, -W / 2], [-L / 2 + av, 0.1, W / 2], [-L / 2, 0.1, W / 2], cB, [0, 1, 0]); k.box(-L / 2, -L / 2 + av, -3, 2.8, -W / 2, -W / 2 + 0.5, cA, 'b'); k.box(-L / 2, -L / 2 + 0.5, -3, 2.8, -W / 2, W / 2 - 6, cA, 'b'); k.box(-L / 2 + av - 0.1, -L / 2 + av, 0.1, 3.2, -3, 3, C(k, [40, 46, 50]), ''); };
// Su dolu çukur (Artemision bugün): düzensiz kenarlı gölet, kıyısında saz, çevresinde dağınık taş bloklar
KUR.golet = (P, p) => { const k = P('govde'), { L, W, n = 90, tohum = 3, iz = null } = p; let s = tohum * 7919 + 13; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), N = 22, kh = Array.from({ length: N }, () => 0.62 + 0.5 * r()), kn = kh.map((v, i) => (kh[(i + N - 1) % N] + 2 * v + kh[(i + 1) % N]) / 4), hal = (m) => Array.from({ length: N }, (_, i) => { const a = (6.2832 * i) / N; return [Math.cos(a) * (L / 2) * kn[i] * m, Math.sin(a) * (W / 2) * kn[i] * m]; }), A = hal(1), B = hal(1.12), cS = C(k, [96, 132, 112]), cS2 = C(k, [112, 146, 96]);
  for (let i = 0; i < N; i++) { const a = A[i], b = A[(i + 1) % N], c = B[(i + 1) % N], d = B[i]; k.tri([0, 0.16, 0], [a[0], 0.16, a[1]], [b[0], 0.16, b[1]], cS, [0, 1, 0]); k.quad([a[0], 0.16, a[1]], [b[0], 0.16, b[1]], [c[0], 0.3, c[1]], [d[0], 0.3, d[1]], cS2, [0, 1, 0]); }
  for (let i = 0; i < 90; i++) { const j = (r() * N) | 0, t = 0.9 + r() * 0.2, u = A[j][0] * t + (r() - 0.5) * 3, v = A[j][1] * t + (r() - 0.5) * 3, h = 0.5 + r() * 0.8; k.frustum(u, v, 0.09, 0.1, 0.03, h, C(k, [128 + r() * 40, 150, 78])); k.frustum(u + 0.3, v + 0.2, 0.08, 0.1, 0.02, h * 0.75, C(k, [118, 142, 70])); }
  if (iz) { const [a, b] = iz, sira = (u0, v0, u1, v1, k0) => { const T = Math.hypot(u1 - u0, v1 - v0), m = Math.round(T / 1.9); for (let i = 0; i < m; i++) { if (r() > k0) continue; const t = (i + 0.5) / m, w = 0.7 + r() * 0.35, u = u0 + (u1 - u0) * t, v = v0 + (v1 - v0) * t, y = 0.18 + r() * 0.4; k.box(u - w, u + w, -0.8, y, v - w * 0.7, v + w * 0.7, C(k, r() < 0.3 ? R.mermer2 : R.tasK, 0.84 + r() * 0.2), 'b'); } };      // tapınak temelinin kenar taşları
    for (const s of [-1, 1]) { sira(-a / 2, (s * b) / 2, a / 2, (s * b) / 2, 0.42); sira((s * a) / 2, -b / 2, (s * a) / 2, b / 2, 0.5); sira(-a / 2 + 6, s * (b / 2 - 7), a / 2 - 10, s * (b / 2 - 7), 0.2); } }
  for (let i = 0; i < n; i++) { const a = r() * 6.2832, m = 0.35 + r() * 0.95, u = Math.cos(a) * (p.Lt || L) / 2 * m, v = Math.sin(a) * (p.Wt || W) / 2 * m, w = 0.4 + r() * 0.8, kk = P('govde', u, v, r() * 90); kk.box(-w, w, -0.8, 0.25 + r() * 0.75, -w * 0.6, w * 0.6, C(kk, r() < 0.4 ? R.mermer2 : R.tasK, 0.86 + r() * 0.2), 'b'); } };
// Ören yeri girişi: gişe kulübesi, turnike sırası, gölgelik
KUR.gise = (P, p) => { const k = P('govde'), { L = 22, W = 9 } = p, cA = C(k, [176, 148, 112]), cC = C(k, [226, 220, 204]), cD = C(k, R.demir), cW = C(k, [232, 222, 200]); k.box(-L / 2, L / 2, -3, 0.18, -W / 2, W / 2, C(k, R.mermer2), 'b'); for (const s of [-1, 1]) { k.box(s * L / 2 - (s > 0 ? 5 : 0), s * L / 2 + (s > 0 ? 0 : 5), 0, 3, -2.4, 2.4, cW, 'b'); k.box(s * (L / 2 - 2.5) - 1.6, s * (L / 2 - 2.5) + 1.6, 1.1, 2.3, 2.38, 2.46, C(k, R.cam), ''); }
  k.box(-L / 2 - 0.6, L / 2 + 0.6, 3.6, 3.85, -W / 2, W / 2, cC, ''); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(-L / 2 + (L * i) / 5 - 0.12, -L / 2 + (L * i) / 5 + 0.12, 0, 3.6, s * (W / 2 - 0.4) - 0.12, s * (W / 2 - 0.4) + 0.12, cA, 'b'); for (let i = 0; i < 6; i++) k.box(-5 + i * 2 - 0.14, -5 + i * 2 + 0.14, 0.18, 1.15, -0.8, 0.8, cD, 'b'); };
