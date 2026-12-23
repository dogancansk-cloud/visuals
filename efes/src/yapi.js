// Efes yapılarını kuran parametrik kalıplar. Her kalıp `P(etiket, u, v, aci)` ile parça kiti alır (etiket: yıkım düzeyi parça parça
// verilebilsin diye: 'govde', 'cephe', 'cavea', 'sahne', 'cati' …). Yerel eksen: u = yapının "a" açısı yönü, v = ona dik (sağ el: a = 0 iken u doğu, v güney).
// Ölçüler metre. Renkler 0–255 sRGB; kit bunları doğrusal uzaya çevirir.
export const RENK = {
  mermer: [238, 232, 218], mermer2: [222, 214, 196], kirec: [216, 202, 172], tas: [196, 184, 160], tasK: [168, 156, 136], moloz: [176, 162, 140],
  kiremit: [193, 115, 88], kiremit2: [178, 108, 85], tugla: [194, 118, 90], kerpic: [184, 150, 110], ahsap: [128, 92, 60], kursun: [126, 136, 148],
  bronz: [150, 120, 70], altin: [212, 176, 84], siva: [232, 220, 200], sivaB: [240, 236, 226], toprak: [170, 148, 112], su: [110, 190, 214],
  golge: [70, 62, 54], cim: [136, 160, 96], beton: [200, 200, 196], cam: [120, 150, 170], demir: [84, 88, 92], kirmizi: [170, 60, 50], saz: [176, 160, 110],
};
const R = RENK;
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- küçük yardımcılar (k: kit) ----------
const C = (k, c, f = 1) => k.K(c[0], c[1], c[2], f);
function sutun(k, u, v, y0, h, r, c, seg = 6) { k.cyl(u, v, r, y0, y0 + h, c, seg); }
function sutunDizi(k, u0, v0, u1, v1, n, y0, h, r, c, bas = null) {
  for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0.5, u = lerp(u0, u1, t), v = lerp(v0, v1, t); sutun(k, u, v, y0, h, r, c); if (bas) k.box(u - r * 1.35, u + r * 1.35, y0 + h, y0 + h + r * 0.7, v - r * 1.35, v + r * 1.35, bas, ''); }
}
// beşik çatı; eksen 'u': mahya u boyunca
function besik(k, u0, u1, v0, v1, y, rise, cR, cF, eksen = 'u', sacak = 0) {
  if (eksen === 'u') {
    const vm = (v0 + v1) / 2, a = u0 - sacak, b = u1 + sacak;
    k.quad([a, y, v0 - sacak], [b, y, v0 - sacak], [b, y + rise, vm], [a, y + rise, vm], cR, [0, 1, -1]);
    k.quad([a, y, v1 + sacak], [b, y, v1 + sacak], [b, y + rise, vm], [a, y + rise, vm], cR, [0, 1, 1]);
    k.tri([u0, y, v0], [u0, y, v1], [u0, y + rise, vm], cF, [-1, 0, 0]); k.tri([u1, y, v0], [u1, y, v1], [u1, y + rise, vm], cF, [1, 0, 0]);
  } else {
    const um = (u0 + u1) / 2, a = v0 - sacak, b = v1 + sacak;
    k.quad([u0 - sacak, y, a], [u0 - sacak, y, b], [um, y + rise, b], [um, y + rise, a], cR, [-1, 1, 0]);
    k.quad([u1 + sacak, y, a], [u1 + sacak, y, b], [um, y + rise, b], [um, y + rise, a], cR, [1, 1, 0]);
    k.tri([u0, y, v0], [u1, y, v0], [um, y + rise, v0], cF, [0, 0, -1]); k.tri([u0, y, v1], [u1, y, v1], [um, y + rise, v1], cF, [0, 0, 1]);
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
  const { ara = 3.2, r = 0.42, cS = C(k, R.mermer), cD = C(k, R.kirec), cC = C(k, R.kiremit), y0 = 0, etek = -5, kat = 1, arka = true } = o, yon = vO > vA ? 1 : -1, n = Math.max(2, Math.round((u1 - u0) / ara) + 1);
  const a = Math.min(vA, vO), b = Math.max(vA, vO);
  k.box(u0, u1, etek, y0 + 0.35, a, b, C(k, R.mermer2), 'b');                                   // zemin döşemesi
  for (let q = 0; q < kat; q++) { const yb = y0 + 0.35 + q * (h + 0.7);
    sutunDizi(k, u0 + r, vO - yon * r, u1 - r, vO - yon * r, n, yb, h, r * (q ? 0.85 : 1), cS);
    k.box(u0, u1, yb + h, yb + h + 0.7, vO - yon * 1.0, vO, cS, ''); }
  const top = y0 + 0.35 + kat * (h + 0.7);
  if (arka) k.box(u0, u1, etek, top + 1.4, vA, vA + yon * 0.7, cD, 'b');
  sundurma(k, u0, u1, vA, vO + yon * 0.5, top + 1.5, top, cC);
  k.tri([u0, top, vA], [u0, top + 1.5, vA], [u0, top, vO], cD, [-1, 0, 0]); k.tri([u1, top, vA], [u1, top + 1.5, vA], [u1, top, vO], cD, [1, 0, 0]);
}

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

// Dört yanı stoalı avlu (agora, palaestra, temenos). p: L, W (dış), d (stoa derinliği), h, kat, kapı yok; orta: 'tapinak' | 'havuz'
KUR.avlu = (P, p) => {
  const { L, W, d = 7, h = 5.2, kat = 1, yan = 'nsew', zemin = R.mermer2, ara = 3.4, dukkan = 0 } = p, k = P('govde');
  k.box(-L / 2, L / 2, -6, 0.2, -W / 2, W / 2, C(k, zemin), 'b');
  const o = { h, kat, ara, y0: 0.2 };
  if (yan.includes('n')) stoa(P('govde'), -L / 2, L / 2, -W / 2, -W / 2 + d, h, o);
  if (yan.includes('s')) stoa(P('govde'), -L / 2, L / 2, W / 2, W / 2 - d, h, o);
  if (yan.includes('w')) stoa(P('govde', 0, 0, 90), -W / 2 + d, W / 2 - d, L / 2, L / 2 - d, h, o);
  if (yan.includes('e')) stoa(P('govde', 0, 0, 90), -W / 2 + d, W / 2 - d, -L / 2, -L / 2 + d, h, o);
  if (dukkan) { const kd = P('govde'), c = C(kd, R.kirec), cr = C(kd, R.kiremit);         // stoaların arkasında dükkân sırası
    for (const s of [-1, 1]) { kd.box(-L / 2 - dukkan, L / 2 + dukkan, -6, h * kat + 1.6, s * (W / 2 + dukkan), s * W / 2, c, 'b'); sundurma(kd, -L / 2 - dukkan, L / 2 + dukkan, s * W / 2, s * (W / 2 + dukkan + 0.4), h * kat + 2.9, h * kat + 1.6, cr); } }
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
KUR.stadyum = (P, p) => {
  const { L = 230, W = 30, d = 20, H = 9, sira = 6 } = p, k = P('govde'), cT = C(k, R.mermer2), cY = C(k, R.mermer, 0.86), cD = C(k, R.kirec), hl = L / 2 - W / 2 - d;
  k.box(-L / 2, hl, -5, 0.15, -W / 2, W / 2, C(k, R.toprak, 1.15), 'b');
  for (let i = 0; i < sira; i++) { const a = W / 2 + (d * i) / sira, b = W / 2 + (d * (i + 1)) / sira, y = 0.8 + (H * (i + 1)) / sira, yp = i ? 0.8 + (H * i) / sira : 0.15;
    for (const s of [-1, 1]) { k.quad([-L / 2, yp, s * a], [hl, yp, s * a], [hl, y, s * a], [-L / 2, y, s * a], cY, [0, 0, -s]); k.quad([-L / 2, y, s * a], [hl, y, s * a], [hl, y, s * b], [-L / 2, y, s * b], cT, [0, 1, 0]); }
    const seg = 12; for (let q = 0; q < seg; q++) { const A = -Math.PI / 2 + (Math.PI * q) / seg, B = -Math.PI / 2 + (Math.PI * (q + 1)) / seg, m = (A + B) / 2, pt = (r, t, yy) => [hl + r * Math.cos(t), yy, r * Math.sin(t)];
      k.quad(pt(a, A, yp), pt(a, B, yp), pt(a, B, y), pt(a, A, y), cY, [-Math.cos(m), 0, -Math.sin(m)]); k.quad(pt(a, A, y), pt(a, B, y), pt(b, B, y), pt(b, A, y), cT, [0, 1, 0]);
      if (i === sira - 1) k.quad(pt(b, A, -6), pt(b, B, -6), pt(b, B, y), pt(b, A, y), cD, [Math.cos(m), 0, Math.sin(m)]); } }
  const yT = 0.8 + H; for (const s of [-1, 1]) k.quad([-L / 2, -6, s * (W / 2 + d)], [hl, -6, s * (W / 2 + d)], [hl, yT, s * (W / 2 + d)], [-L / 2, yT, s * (W / 2 + d)], cD, [0, 0, s]);
  k.box(-L / 2 - 6, -L / 2, -6, yT + 2, -W / 2 - d, W / 2 + d, cD, 'b');
};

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
  stoa(a, -W / 2 + 1, W / 2 - 1, -Da + 1, -Da + 6, 5, { ara: 4.2, arka: false }); stoa(P('avlu', 0, 0, 90), -Da + 6, 0, W / 2 - 1, W / 2 - 6, 5, { ara: 4.2, arka: false }); stoa(P('avlu', 0, 0, 90), -Da + 6, 0, -W / 2 + 1, -W / 2 + 6, 5, { ara: 4.2, arka: false });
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
  if (tip === 'golgelik') { const dus = p.dus || 20, n = 5;                  // yamaçtan aşağı basamaklanan koruma çatısı (-v yukarı)
    for (let j = 0; j < n; j++) { const v0 = -W / 2 + (W * j) / n, v1 = v0 + W / n, ya = h + dus * (1 - j / n), yb = ya - (dus / n) * 0.55; k.quad([-L / 2, ya, v0], [L / 2, ya, v0], [L / 2, yb, v1], [-L / 2, yb, v1], C(k, [226, 229, 232]), [0, 1, 0.3]);
      for (const u of [-L / 2, 0, L / 2]) for (const [v, yy] of [[v0 + 0.3, ya], [v1 - 0.3, yb]]) k.box(u - 0.22, u + 0.22, yy - 14, yy, v - 0.22, v + 0.22, C(k, R.demir), 'b'); }
    return; }
  if (tip === 'kulube') { k.cyl(0, 0, W / 2, -3, h * 0.55, C(k, R.kerpic), 8); for (let i = 0; i < 8; i++) { const a = (Math.PI * i) / 4, b = (Math.PI * (i + 1)) / 4, rr = W / 2 + 0.4; k.tri([rr * Math.cos(a), h * 0.55, rr * Math.sin(a)], [rr * Math.cos(b), h * 0.55, rr * Math.sin(b)], [0, h * 1.25, 0], C(k, R.saz), [Math.cos((a + b) / 2), 1, Math.sin((a + b) / 2)]); } return; }
  if (tip === 'teras') { k.box(-L / 2, L / 2, -8, h, -W / 2, W / 2, c, 'bt'); k.quad([-L / 2, h, -W / 2], [L / 2, h, -W / 2], [L / 2, h, W / 2], [-L / 2, h, W / 2], cr, [0, 1, 0]); const f = k.faces(-L / 2, L / 2, -W / 2, W / 2); for (const q of [0, 1]) for (let i = 0; i < Math.floor(L / 6); i++) k.band(f[q], 2 + i * 6, 3 + i * 6, -2, h, 0.5, k.K(R.mermer[0], R.mermer[1], R.mermer[2])); return; }
  k.box(-L / 2, L / 2, -6, h, -W / 2, W / 2, c, 'b'); besik(k, -L / 2, L / 2, -W / 2, W / 2, h, W * 0.2, cr, c, 'u', 0.4);
  if (tip === 'sapel') { apsis(k, L / 2, 0, W * 0.3, -6, h * 0.85, c, C(k, R.kiremit2), 6, 1); k.box(-L / 2 - 3.2, -L / 2, -6, h * 0.8, -W * 0.3, W * 0.3, c, 'b'); k.cyl(-L / 2 - 1.6, 0, W * 0.24, h * 0.8, h * 0.95, c, 8); k.dome(-L / 2 - 1.6, 0, W * 0.26, h * 0.95, C(k, R.kiremit2), 8, 3, 0.6); }
  if (tip === 'istasyon') { k.box(-L / 2 - 6, L / 2 + 6, 0, 0.5, W / 2, W / 2 + 5, C(k, R.beton), 'b'); for (let i = 0; i < 6; i++) k.box(-L / 2 + (L * i) / 5 - 0.12, -L / 2 + (L * i) / 5 + 0.12, 0.5, 3.6, W / 2 + 3.4, W / 2 + 3.64, C(k, R.demir), 'b'); sundurma(k, -L / 2 - 1, L / 2 + 1, W / 2, W / 2 + 4.2, h, 3.6, C(k, R.kiremit2)); }
};

// Höyük / erken yerleşim: çitle çevrili kulübeler
KUR.koy = (P, p) => {
  const { r = 40, n = 14, tohum = 1, tip = 'kulube', sur = false } = p, k = P('govde'); let s = tohum * 9301 + 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.85, u = d * Math.cos(a), v = d * Math.sin(a), w = 4.5 + rnd() * 3;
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
// Sur: p.hat = [[x,z]..] dizileri; h, w, kule aralığı
KUR.sur = (P, p, ctx) => {
  const { hat, h = 7, w = 2.6, kuleAra = 70, kuleH = 10.5, kuleW = 7, tas = R.tas, dendan = true, kapali = false } = p, k = P('govde'), c = C(k, tas), c2 = C(k, tas, 0.86), cT = C(k, tas, 1.06), Y = ctx.Y;
  for (const H0 of hat) { const H = kapali ? [...H0, H0[0]] : H0, Q = yolBoyu(H, 14); let yol = 0, sonKule = -1e9;
    for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, ya = Y(a[0], a[1]), yb = Y(b[0], b[1]), hw = w / 2;
      const A0 = [a[0] + nx * hw, a[1] + nz * hw], A1 = [a[0] - nx * hw, a[1] - nz * hw], B0 = [b[0] + nx * hw, b[1] + nz * hw], B1 = [b[0] - nx * hw, b[1] - nz * hw];
      k.quad([A0[0], ya - 5, A0[1]], [B0[0], yb - 5, B0[1]], [B0[0], yb + h, B0[1]], [A0[0], ya + h, A0[1]], c, [nx, 0, nz]); k.quad([A1[0], ya - 5, A1[1]], [B1[0], yb - 5, B1[1]], [B1[0], yb + h, B1[1]], [A1[0], ya + h, A1[1]], c2, [-nx, 0, -nz]);
      k.quad([A0[0], ya + h, A0[1]], [B0[0], yb + h, B0[1]], [B1[0], yb + h, B1[1]], [A1[0], ya + h, A1[1]], cT, [0, 1, 0]);
      if (dendan) { const m = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2], ym = (ya + yb) / 2 + h, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (const s of [-0.25, 0.25]) { const q = [m[0] + d[0] * L * s, m[1] + d[1] * L * s]; k.quad([q[0] - d[0] * 1.6, ym, q[1] - d[1] * 1.6], [q[0] + d[0] * 1.6, ym, q[1] + d[1] * 1.6], [q[0] + d[0] * 1.6, ym + 1.5, q[1] + d[1] * 1.6], [q[0] - d[0] * 1.6, ym + 1.5, q[1] - d[1] * 1.6], c, [nx, 0, nz]); } }
      yol += L;
      if (kuleAra && yol - sonKule >= kuleAra) { sonKule = yol; const t = k, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, kw = kuleW / 2, cx = a[0] + nx * kw * 0.5, cz = a[1] + nz * kw * 0.5;
        const pts = [[-kw, -kw], [kw, -kw], [kw, kw], [-kw, kw]].map(([u, v]) => [cx + ux * u - uz * v, cz + uz * u + ux * v]);
        for (let q = 0; q < 4; q++) { const s = pts[q], e = pts[(q + 1) % 4]; t.quad([s[0], ya - 6, s[1]], [e[0], ya - 6, e[1]], [e[0], ya + kuleH, e[1]], [s[0], ya + kuleH, s[1]], q & 1 ? c : c2, [(s[0] + e[0]) / 2 - cx, 0, (s[1] + e[1]) / 2 - cz]); }
        t.quad([pts[0][0], ya + kuleH, pts[0][1]], [pts[1][0], ya + kuleH, pts[1][1]], [pts[2][0], ya + kuleH, pts[2][1]], [pts[3][0], ya + kuleH, pts[3][1]], cT, [0, 1, 0]); }
    } }
};
// Su kemeri: p.hat boyunca kemer dizisi (h: su yolunun yerden yüksekliği en çukur noktada), ya da p.ayak: tek tek ayaklar
KUR.kemer = (P, p, ctx) => {
  const { hat, aralik = 7.5, kalin = 2.2, ust = null, tas = R.tas, h = 12 } = p, k = P('govde'), c = C(k, tas), c2 = C(k, tas, 0.84), Y = ctx.Y;
  for (const H of hat) { const Q = yolBoyu(H, aralik); const yTop = ust ?? Math.max(...Q.map((q) => Y(q[0], q[1]))) + h * 0.35 + 2;
    for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, yg = Math.min(Y(a[0], a[1]), Y(b[0], b[1]));
      const kk = k, top = Math.max(yTop, yg + 3), f = { o: [a[0] + uz * kalin / 2, a[1] - ux * kalin / 2], d: [ux, uz], n: [uz, -ux] }, sp = Math.max(yg + 1, top - 1.2 - (L - 1.8) / 2);
      kemerliDuvar(kk, f, L, kalin, yg - 5, top, [{ s: L / 2, hw: Math.max(0.6, (L - 1.8) / 2), sp }], c, c2); }
  }
};
// Cadde: döşeme şeridi + iki yanda sütun dizisi. p.hat = [[x,z]..], w (genişlik), sutun (0/1), stoaD (yan revak derinliği)
KUR.cadde = (P, p, ctx) => {
  const { hat, w = 8, sutun: sv = 1, colH = 5, ara = 4, zemin = R.mermer2, cati = false } = p, k = P('zemin'), s = P('sutun'), c = C(k, zemin), cS = C(s, R.mermer), cR = C(s, R.kiremit), Y = ctx.Y;
  const Q = yolBoyu(hat, sv ? ara : 12);
  for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, ya = Y(a[0], a[1]) + 0.2, yb = Y(b[0], b[1]) + 0.2, hw = w / 2, g = 1.6;       // görünen döşemeyi sokak.js çizer; buradaki yüzey toprağın altında, yalnız dokununca seçilsin diye
    k.quad([a[0] + nx * hw, ya - g, a[1] + nz * hw], [b[0] + nx * hw, yb - g, b[1] + nz * hw], [b[0] - nx * hw, yb - g, b[1] - nz * hw], [a[0] - nx * hw, ya - g, a[1] - nz * hw], c, [0, 1, 0]);
    if (sv) for (const sg of [-1, 1]) { const px = a[0] + nx * (hw + 0.5) * sg, pz = a[1] + nz * (hw + 0.5) * sg, qx = b[0] + nx * (hw + 0.5) * sg, qz = b[1] + nz * (hw + 0.5) * sg;
      s.cyl(px, pz, 0.34, ya - 0.5, ya + colH, cS, 5); s.quad([px, ya + colH, pz], [qx, yb + colH, qz], [qx, yb + colH + 0.6, qz], [px, ya + colH + 0.6, pz], cS, [-nx * sg, 0, -nz * sg]);
      if (cati) s.quad([px, ya + colH + 0.6, pz], [qx, yb + colH + 0.6, qz], [qx + nx * 4 * sg, yb + colH + 1.7, qz + nz * 4 * sg], [px + nx * 4 * sg, ya + colH + 1.7, pz + nz * 4 * sg], cR, [-nx * sg * 0.3, 1, -nz * sg * 0.3]); }
  }
};
// Rıhtım: liman kıyısı boyunca taş set (üstü düz), p.hat, w
KUR.rihtim = (P, p, ctx) => {
  const { hat, w = 9, y = 1.4 } = p, k = P('govde'), c = C(k, R.kirec), c2 = C(k, R.mermer2), Q = yolBoyu(hat, 16);
  for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, hw = w / 2;
    const A0 = [a[0] + nx * hw, a[1] + nz * hw], A1 = [a[0] - nx * hw, a[1] - nz * hw], B0 = [b[0] + nx * hw, b[1] + nz * hw], B1 = [b[0] - nx * hw, b[1] - nz * hw];
    k.quad([A0[0], -4, A0[1]], [B0[0], -4, B0[1]], [B0[0], y, B0[1]], [A0[0], y, A0[1]], c, [nx, 0, nz]); k.quad([A1[0], -4, A1[1]], [B1[0], -4, B1[1]], [B1[0], y, B1[1]], [A1[0], y, A1[1]], c, [-nx, 0, -nz]); k.quad([A0[0], y, A0[1]], [B0[0], y, B0[1]], [B1[0], y, B1[1]], [A1[0], y, A1[1]], c2, [0, 1, 0]); }
};
