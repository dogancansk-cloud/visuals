// İstanbul zaman haritasının yapılarını kuran parametrik kalıplar. İlk bölüm Efes haritasından (tapınak, avlu, tiyatro, sur, cadde …),
// ikinci bölüm İstanbul 1453 haritasından uyarlanan Bizans kalıpları, üçüncü bölüm bu harita için yazılan Osmanlı ve bugünkü yapılar. Her kalıp `P(etiket, u, v, aci)` ile parça kiti alır (etiket: yıkım düzeyi parça parça
// verilebilsin diye: 'govde', 'cephe', 'cavea', 'sahne', 'cati' …). Yerel eksen: u = yapının "a" açısı yönü, v = ona dik (sağ el: a = 0 iken u doğu, v güney).
// Ölçüler metre. Renkler 0–255 sRGB; kit bunları doğrusal uzaya çevirir.
export const RENK = {
  mermer: [238, 232, 218], mermer2: [222, 214, 196], kirec: [216, 202, 172], tas: [196, 184, 160], tasK: [168, 156, 136], moloz: [176, 162, 140],
  kiremit: [184, 110, 78], kiremit2: [168, 98, 70], tugla: [186, 120, 92], kerpic: [184, 150, 110], ahsap: [128, 92, 60], kursun: [126, 136, 148],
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
  for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, ya = Y(a[0], a[1]) + 0.22, yb = Y(b[0], b[1]) + 0.22, hw = w / 2;
    k.quad([a[0] + nx * hw, ya, a[1] + nz * hw], [b[0] + nx * hw, yb, b[1] + nz * hw], [b[0] - nx * hw, yb, b[1] - nz * hw], [a[0] - nx * hw, ya, a[1] - nz * hw], c, [0, 1, 0]);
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

// ====================================================================================================================
// İstanbul: Bizans kalıpları (istanbul1453/src/yapi.js'ten uyarlandı). Çerçeve: +u yapının ekseni (kiliselerde apsis yönü), v ona dik.
// Gövdeler zeminin 7 m altından başlar (yamaçta havada kalmasın).
// ====================================================================================================================
const B = -7;
const rnd1 = (i) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
const pal53 = (k) => ({ WALL: k.K(206, 158, 126), WALL2: k.K(214, 176, 150), STONE: k.K(222, 212, 192), MARBLE: k.K(234, 230, 218), TILE: k.K(178, 92, 62), LEAD: k.K(124, 134, 148), DARK: k.K(58, 48, 42), RUIN: k.K(188, 176, 156), GOLD: k.K(214, 174, 70), PORPH: k.K(118, 50, 62), BRONZE: k.K(74, 112, 96), WOOD: k.K(124, 88, 58), GREY: k.K(190, 184, 172), GRAN: k.K(198, 152, 134), WHITE: k.K(240, 236, 226), WATER: k.K(110, 190, 214), GREEN: k.K(136, 160, 96), OCHRE: k.K(226, 196, 140), RED: k.K(176, 96, 72) });
const cone = (k, uc, vc, r, y, h, col, seg = 10) => { for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg, m = (a + b) / 2; k.tri([uc + r * Math.cos(a), y, vc + r * Math.sin(a)], [uc + r * Math.cos(b), y, vc + r * Math.sin(b)], [uc, y + h, vc], col, [Math.cos(m), 0.6, Math.sin(m)]); } };
const gableU = (k, u0, u1, v0, v1, y, rise, kr, kw) => { const m = (v0 + v1) / 2; k.quad([u0, y, v0], [u1, y, v0], [u1, y + rise, m], [u0, y + rise, m], kr, [0, 1, -1]); k.quad([u0, y, v1], [u1, y, v1], [u1, y + rise, m], [u0, y + rise, m], kr, [0, 1, 1]); k.tri([u0, y, v0], [u0, y, v1], [u0, y + rise, m], kw, [-1, 0, 0]); k.tri([u1, y, v0], [u1, y, v1], [u1, y + rise, m], kw, [1, 0, 0]); };
const gableV = (k, u0, u1, v0, v1, y, rise, kr, kw) => { const m = (u0 + u1) / 2; k.quad([u0, y, v0], [u0, y, v1], [m, y + rise, v1], [m, y + rise, v0], kr, [-1, 1, 0]); k.quad([u1, y, v0], [u1, y, v1], [m, y + rise, v1], [m, y + rise, v0], kr, [1, 1, 0]); k.tri([u0, y, v0], [u1, y, v0], [m, y + rise, v0], kw, [0, 0, -1]); k.tri([u0, y, v1], [u1, y, v1], [m, y + rise, v1], kw, [0, 0, 1]); };
const lean = (k, u0, u1, v0, v1, yLow, yHigh, kr) => k.quad([u0, yLow, v0], [u1, yLow, v0], [u1, yHigh, v1], [u0, yHigh, v1], kr, [0, 1, v0 < v1 ? -1 : 1]);      // v0 alçak kenar, v1 yüksek kenar
const domed = (k, c, uc, vc, r, y, drum, roof = c.LEAD, seg = 10, wall = c.WALL) => { k.cyl(uc, vc, r, y, y + drum, wall, seg, null, c.DARK); k.cyl(uc, vc, r * 1.06, y + drum, y + drum + 0.35, c.STONE, seg, roof); k.dome(uc, vc, r * 1.02, y + drum + 0.35, roof, seg, 3, 0.82); };
const apse = (k, c, u, v, r, h, roof) => { k.cyl(u, v, r, B, h, c.WALL, 8); cone(k, u, v, r * 1.05, h, r * 0.55, roof, 8); };
// Osmanlı minaresi: (u, v) eksen, H toplam boy, r gövde yarıçapı, şerefe sayısı
function minare(k, u, v, H, r = 1.2, serefe = 1, tas = [232, 226, 212]) {
  const c = k.K(...tas), c2 = k.K(tas[0] * 0.9, tas[1] * 0.9, tas[2] * 0.9), L = k.K(110, 122, 138), kaide = Math.min(8, H * 0.22);
  k.box(u - r * 1.5, u + r * 1.5, B, kaide, v - r * 1.5, v + r * 1.5, c2, 'b'); const govde = H * 0.84;
  k.cyl(u, v, r, kaide, govde, c, 8);
  for (let i = 0; i < serefe; i++) { const y = serefe === 1 ? H * 0.66 : H * (0.48 + (0.3 * i) / Math.max(1, serefe - 1)); k.cyl(u, v, r * 1.75, y, y + 1.1, c2, 8, c2); }
  cone(k, u, v, r * 1.15, govde, H - govde, L, 8);
}

// Kilise: plan 'cross' (kapalı Yunan haçı; varsayılan), 'bazilika', 'hac5' (Havariyyun), 'uclu' (Pantokrator, Lips), 'sekiz' (Sergios ve Bakkhos), 'bes' (beş kubbeli)
KUR.kilise = (P, q, ctx) => {
  const k = P('govde'), c = pal53(k), w = q.w, d = q.d, h = q.h, r = q.dome || 0, u0 = -d / 2, u1 = d / 2, v0 = -w / 2, v1 = w / 2, sx = ctx.d.x, sz = ctx.d.z, roof = q.plan === 'bazilika' && !q.dome ? c.TILE : c.LEAD, uo = 0, vo = 0;
  if (q.plan === 'bazilika') {
    const nv = w * 0.27;
    k.box(u0, u1, B, h, vo - nv, vo + nv, c.WALL, 'b'); gableU(k, u0 - 0.5, u1 + 0.5, vo - nv - 0.5, vo + nv + 0.5, h, nv * 0.55, roof, c.WALL);
    k.box(u0, u1, B, h * 0.58, v0, vo - nv, c.WALL, 'bst'); k.box(u0, u1, B, h * 0.58, vo + nv, v1, c.WALL, 'bnt'); lean(k, u0, u1, v0 - 0.4, vo - nv, h * 0.58, h * 0.78, roof); lean(k, u0, u1, v1 + 0.4, vo + nv, h * 0.58, h * 0.78, roof);
    for (let i = 0; i < Math.floor(d / 5); i++) for (const s of [-1, 1]) k.box(u0 + 2.5 + i * 5, u0 + 3.9 + i * 5, h * 0.8, h * 0.94, vo + s * (nv + 0.12) - 0.02, vo + s * (nv + 0.12) + 0.02, c.DARK, '');
    apse(k, c, u1, vo, nv * 0.8, h * 0.82, roof);
    k.box(u0 - 5, u0, B, h * 0.62, v0, v1, c.WALL, 'b'); k.quad([u0 - 5.4, h * 0.62, v0 - 0.3], [u0, h * 0.8, v0 - 0.3], [u0, h * 0.8, v1 + 0.3], [u0 - 5.4, h * 0.62, v1 + 0.3], roof, [-0.3, 1, 0]);
    if (r) { k.box(uo - r - 1, uo + r + 1, h, h + nv * 0.6, vo - nv, vo + nv, c.WALL, 'b'); domed(k, c, uo + d * 0.08, vo, r, h + nv * 0.6, r * 0.45); if (q.dome2 !== 0) domed(k, c, uo - d * 0.24, vo, r * 0.72, h + nv * 0.55, r * 0.2); }
    if (q.atrium) { const a = P('atrium'), ca = pal53(a), a0 = u0 - 5 - w * 0.85; for (const [ua, ub, va, vb] of [[a0, u0 - 5, v0, v0 + 1], [a0, u0 - 5, v1 - 1, v1], [a0, a0 + 1, v0, v1]]) a.box(ua, ub, B, 5, va, vb, ca.WALL, 'b'); a.box(a0 + 1, u0 - 5, 5, 5.4, v0 + 1, v0 + 4.5, ca.TILE, 'b'); a.box(a0 + 1, u0 - 5, 5, 5.4, v1 - 4.5, v1 - 1, ca.TILE, 'b'); a.box(a0 + 1, a0 + 4.5, 5, 5.4, v0 + 4.5, v1 - 4.5, ca.TILE, 'b'); }
    if (q.can) { const s = Math.min(5.5, w * 0.3), t = P('kule'), ct = pal53(t); t.box(u0 - 5, u0 - 5 + s, B, h * 1.9, v1 - s, v1, ct.GREY, 'b'); t.box(u0 - 5 + 0.8, u0 - 5 + s - 0.8, h * 1.55, h * 1.8, v1 - s - 0.05, v1 + 0.05, ct.DARK, ''); t.frustum(u0 - 5 + s / 2, v1 - s / 2, s / 2 + 0.4, h * 1.9, 0, h * 1.9 + s * 0.9, ct.TILE); }
    if (q.minare) minare(P('minare'), u0 - 2, v1 + 2, q.minare, 1.1);
    return;
  }
  if (q.plan === 'hac5') {
    const a = w * 0.19, kol = [[u0, u1, vo - a, vo + a], [uo - a, uo + a, v0, v1]];
    for (const [ua, ub, va, vb] of kol) k.box(ua, ub, B, h, va, vb, c.WALL, 'b');
    gableU(k, u0, u1, vo - a - 0.4, vo + a + 0.4, h, 2.4, c.LEAD, c.WALL); gableV(k, uo - a - 0.4, uo + a + 0.4, v0, v1, h, 2.4, c.LEAD, c.WALL);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { k.box(uo + s * a, uo + s * (a + 8), B, h * 0.6, vo + t * a, vo + t * (a + 8), c.WALL, 'b'); k.hip(Math.min(uo + s * a, uo + s * (a + 8)), Math.max(uo + s * a, uo + s * (a + 8)), Math.min(vo + t * a, vo + t * (a + 8)), Math.max(vo + t * a, vo + t * (a + 8)), h * 0.6, 1.6, c.LEAD); }
    domed(k, c, uo, vo, r, h + 1.2, r * 0.7, c.LEAD, 12);
    for (const [du, dv] of [[d * 0.33, 0], [-d * 0.33, 0], [0, w * 0.33], [0, -w * 0.33]]) domed(k, c, uo + du, vo + dv, r * 0.82, h + 1.2, r * 0.4);
    apse(k, c, u1, vo, a * 0.8, h * 0.8, c.LEAD); k.box(u0 - 6, u0, B, h * 0.6, vo - a - 8, vo + a + 8, c.WALL, 'b'); k.hip(u0 - 6.4, u0, vo - a - 8.4, vo + a + 8.4, h * 0.6, 1.5, c.LEAD);
    const m = P('mezar'), cm = pal53(m); for (const t of (q.mezar === 1 ? [1] : [-1, 1])) { m.cyl(u1 + 2, vo + t * (a + 13), 8, B, h * 0.7, cm.WALL, 10); cone(m, u1 + 2, vo + t * (a + 13), 8.5, h * 0.7, 5, cm.LEAD, 10); }      // imparator mezar yapıları (Konstantinos ve Iustinianos heroonları)
    return;
  }
  if (q.plan === 'uclu') {
    const ws = w / 3; k.box(u0 - 5, u0, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 5.4, u0 + 0.2, v0 - 0.3, v1 + 0.3, h * 0.72, 1.4, c.LEAD);
    [-1, 0, 1].forEach((s, i) => {
      const vc = vo + s * ws, hw = ws / 2, hh = i === 1 ? h * 0.86 : h; k.box(u0, u1 - 3, B, hh, vc - hw, vc + hw, i % 2 ? c.WALL2 : c.WALL, 'b'); k.hip(u0 - 0.3, u1 - 2.7, vc - hw - 0.3, vc + hw + 0.3, hh, 1.5, c.LEAD);
      if (i === 1) { domed(k, c, uo - d * 0.18, vc, r * 0.62, hh + 1, r * 0.5); domed(k, c, uo + d * 0.14, vc, r * 0.62, hh + 1, r * 0.5); } else domed(k, c, uo - 1, vc, i ? r : r * 0.9, hh + 1.2, r * 0.75, c.LEAD, 12);
      apse(k, c, u1 - 3, vc, hw * 0.55, hh * 0.8, c.LEAD);
    });
    return;
  }
  if (q.plan === 'sekiz') {
    k.box(u0, u1 - 4, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 0.4, u1 - 3.6, v0 - 0.4, v1 + 0.4, h * 0.72, 1.5, c.LEAD);
    k.cyl(uo - 2, vo, r * 1.08, h * 0.72, h + 2.5, c.WALL, 8, null, c.DARK); k.cyl(uo - 2, vo, r * 1.14, h + 2.5, h + 2.9, c.STONE, 16, c.LEAD); k.dome(uo - 2, vo, r * 1.08, h + 2.9, c.LEAD, 16, 4, 0.62);
    apse(k, c, u1 - 4, vo, w * 0.15, h * 0.75, c.LEAD); k.box(u0 - 5, u0, B, h * 0.6, v0, v1, c.WALL, 'b'); k.hip(u0 - 5.4, u0 + 0.2, v0 - 0.3, v1 + 0.3, h * 0.6, 1.3, c.LEAD);
    return;
  }
  // haç planlı (kapalı Yunan haçı): köşe hacimleri alçak, haç kolları yüksek, ortada kasnaklı kubbe; 'bes': köşelerde dört küçük kubbe daha
  const a = w * 0.2, ue = u1 - Math.min(4, d * 0.16), roofc = q.tile ? c.TILE : q.tile === 0 ? c.LEAD : (rnd1(sx) < 0.45 ? c.TILE : c.LEAD);
  k.box(u0, ue, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 0.3, ue + 0.3, v0 - 0.3, v1 + 0.3, h * 0.72, 0.9, roofc);
  k.box(u0, ue, h * 0.6, h, vo - a, vo + a, c.WALL, 'b'); gableU(k, u0 - 0.3, ue + 0.3, vo - a - 0.3, vo + a + 0.3, h, a * 0.5, roofc, c.WALL);
  const um = (u0 + ue) / 2; k.box(um - a, um + a, h * 0.6, h, v0, v1, c.WALL, 'b'); gableV(k, um - a - 0.3, um + a + 0.3, v0 - 0.3, v1 + 0.3, h, a * 0.5, roofc, c.WALL);
  domed(k, c, um, vo, r, h + a * 0.2, r * 0.95, roofc, 10);
  if (q.plan === 'bes') for (const s of [-1, 1]) for (const t of [-1, 1]) domed(k, c, um + s * (ue - u0) * 0.33, vo + t * w * 0.33, r * 0.55, h * 0.76, r * 0.5, roofc, 8);
  apse(k, c, ue, vo, a * 0.85, h * 0.78, roofc); apse(k, c, ue, vo - w * 0.33, a * 0.5, h * 0.55, roofc); apse(k, c, ue, vo + w * 0.33, a * 0.5, h * 0.55, roofc);
  k.box(u0 - 4, u0, B, h * 0.62, v0 - 0.5, v1 + 0.5, c.WALL2, 'b'); k.hip(u0 - 4.4, u0 + 0.2, v0 - 0.9, v1 + 0.9, h * 0.62, 1.1, roofc);
  if (w > 20) { domed(k, c, u0 - 2, v0 + 2.5, r * 0.45, h * 0.66, r * 0.4, roofc, 8); domed(k, c, u0 - 2, v1 - 2.5, r * 0.45, h * 0.66, r * 0.4, roofc, 8); }
  if (q.minare) minare(P('minare'), u0 - 1, v1 + 2, q.minare, 1.1);
};
// Manastır: kilise + çevre duvarı ve iki kanat
KUR.manastir = (P, q, ctx) => {
  KUR.kilise(P, { ...q, plan: q.plan || 'cross' }, ctx); const k = P('avlu'), c = pal53(k), R = Math.max(26, (q.ko || 36) * 0.95);
  for (const [ua, ub, va, vb] of [[-R, R, -R, -R + 1], [-R, R, R - 1, R], [R - 1, R, -R, R], [-R, -R + 1, -R, -5], [-R, -R + 1, 5, R]]) k.box(ua, ub, B, 3.4, va, vb, c.STONE, 'b');
  k.box(-R + 2, R - 2, B, 5, R - 8, R - 2, c.WALL2, 'b'); gableU(k, -R + 1.6, R - 1.6, R - 8.4, R - 1.6, 5, 2, c.TILE, c.WALL2);
  k.box(-R + 2, -R + 8, B, 5, -R + 2, R - 10, c.WALL2, 'b'); gableV(k, -R + 1.6, -R + 8.4, -R + 1.6, R - 9.6, 5, 2, c.TILE, c.WALL2);
};
// Ayasofya'nın Bizans dönemi ekleri: atrium, vaftizhane, skeuophylakion, patrikhane kanadı (gövde hazır modelden gelir). Çerçeve Ayasofya ile aynı: +u apsis.
KUR.ayasofyaEk = (P, q) => {
  const k = P('atrium'), c = pal53(k), W = c.WALL2, L = c.LEAD;
  for (const [ua, ub, va, vb] of [[-98, -60, -30, -28.5], [-98, -60, 28.5, 30], [-98, -96.5, -30, 30]]) k.box(ua, ub, B, 7, va, vb, c.STONE, 'b');
  k.box(-96.5, -60, 6.6, 7.1, -28.5, -22, c.TILE, 'b'); k.box(-96.5, -60, 6.6, 7.1, 22, 28.5, c.TILE, 'b'); k.box(-96.5, -90, 6.6, 7.1, -22, 22, c.TILE, 'b'); k.cyl(-78, 0, 3.2, B, 2.2, c.MARBLE, 8, c.MARBLE);
  const p = P('patrikhane'), cp = pal53(p); p.box(-24, 24, B, 10, 36, 46, cp.WALL2, 'b'); gableU(p, -24.4, 24.4, 35.6, 46.4, 10, 2.2, cp.TILE, cp.WALL2);
  void W; void L;
};
// Ayasofya I ve II (360, 415): ahşap çatılı beş nefli bazilika, batıda atrium ve anıtsal giriş
KUR.ayasofyaEski = (P, q) => {
  const k = P('govde'), c = pal53(k), L = q.L || 78, W = q.W || 54, h = q.h || 21, nv = W * 0.2, u0 = -L / 2, u1 = L / 2;
  k.box(u0, u1, B, h, -nv, nv, c.WALL2, 'b'); gableU(k, u0 - 0.6, u1 + 0.6, -nv - 0.6, nv + 0.6, h, nv * 0.55, c.TILE, c.WALL2);
  for (const s of [-1, 1]) { k.box(u0, u1, B, h * 0.66, s * nv, s * nv * 1.9, c.WALL2, 'b'); lean(k, u0, u1, s * (nv * 1.9 + 0.3), s * nv, h * 0.66, h * 0.8, c.TILE); k.box(u0, u1, B, h * 0.42, s * nv * 1.9, s * W / 2, c.WALL, 'b'); lean(k, u0, u1, s * (W / 2 + 0.4), s * nv * 1.9, h * 0.42, h * 0.58, c.TILE); }
  for (let i = 0; i < Math.floor(L / 5.2); i++) for (const s of [-1, 1]) k.box(u0 + 3 + i * 5.2, u0 + 4.6 + i * 5.2, h * 0.82, h * 0.95, s * (nv + 0.1) - 0.03, s * (nv + 0.1) + 0.03, c.DARK, '');
  apse(k, c, u1, 0, nv * 0.85, h * 0.85, c.TILE);
  const f = P('giris'), cf = pal53(f); f.box(u0 - 7, u0, B, h * 0.55, -W / 2, W / 2, cf.MARBLE, 'b'); for (let i = 0; i < 12; i++) f.cyl(u0 - 8.2, -W / 2 + 2.4 + (i * (W - 4.8)) / 11, 0.75, 0, h * 0.5, cf.MARBLE, 6); f.box(u0 - 9.2, u0 - 7, h * 0.5, h * 0.58, -W / 2, W / 2, cf.MARBLE, ''); f.tri([u0 - 9.2, h * 0.58, -W * 0.32], [u0 - 9.2, h * 0.58, W * 0.32], [u0 - 9.2, h * 0.58 + 5.5, 0], cf.MARBLE, [-1, 0, 0]);
  const a = P('atrium'), ca = pal53(a), a0 = u0 - 9 - 46; for (const [ua, ub, va, vb] of [[a0, u0 - 9, -W / 2, -W / 2 + 1.2], [a0, u0 - 9, W / 2 - 1.2, W / 2], [a0, a0 + 1.2, -W / 2, W / 2]]) a.box(ua, ub, B, 7, va, vb, ca.STONE, 'b');
  a.box(a0 + 1.2, u0 - 9, 6.6, 7.1, -W / 2 + 1.2, -W / 2 + 7, ca.TILE, 'b'); a.box(a0 + 1.2, u0 - 9, 6.6, 7.1, W / 2 - 7, W / 2 - 1.2, ca.TILE, 'b'); a.box(a0 + 1.2, a0 + 7, 6.6, 7.1, -W / 2 + 7, W / 2 - 7, ca.TILE, 'b');
};

// Hippodrom (sağlam hâli). +u: carceres (başlangıç kapıları, kuzeydoğu); -u ucu yuvarlak (sphendone); +v: saray yanı (kathisma).
KUR.hipodrom = (P, q) => {
  const U0 = -185, U1 = 205, RI = 40, RO = 59, N = 5, T = (i) => 3.2 + i * 2.5;
  const k = P('govde'), c = pal53(k), seat = c.MARBLE, riser = c.STONE;
  k.box(U0, U1, B, 0.25, -RI, RI, k.K(206, 186, 150), 'b');                                                             // kum pist
  for (const s of [-1, 1]) { for (let i = 0; i < N; i++) { const va = RI + (i * (RO - RI - 3)) / N, vb = RI + ((i + 1) * (RO - RI - 3)) / N, y = T(i), yp = i ? T(i - 1) : 0.25;
      k.quad([U0, yp, s * va], [U1, yp, s * va], [U1, y, s * va], [U0, y, s * va], riser, [0, 0, -s]); k.quad([U0, y, s * va], [U1, y, s * va], [U1, y, s * vb], [U0, y, s * vb], seat, [0, 1, 0]); }
    k.box(U0, U1, B, T(N - 1) + 5.5, s > 0 ? RO - 3 : -RO, s > 0 ? RO : -RO + 3, c.STONE, 'b');                         // dış duvar + üst galeri
    for (let i = 0; i < 36; i++) k.box(U0 + 6 + i * 10.6, U0 + 9.4 + i * 10.6, 3, 9.5, s * RO - 0.05, s * RO + 0.05, c.DARK, '');   // dış kemer açıklıkları
    for (let i = 0; i < 72; i++) k.cyl(U0 + 3 + i * 5.4, s * (RO - 3.4), 0.4, T(N - 1), T(N - 1) + 4.6, c.MARBLE, 5);      // üst sütun dizisi
    k.box(U0, U1, T(N - 1) + 4.6, T(N - 1) + 5.3, s > 0 ? RO - 4.2 : -RO + 2.6, s > 0 ? RO - 2.6 : -RO + 4.2, c.MARBLE, ''); }
  const sp = P('sphendone'), cs = pal53(sp), M = 16;
  for (let i = 0; i < M; i++) { const a0 = Math.PI / 2 + (Math.PI * i) / M, a1 = Math.PI / 2 + (Math.PI * (i + 1)) / M, Q = (r, a) => [U0 + r * Math.cos(a), r * Math.sin(a)];
    for (let t = 0; t < N; t++) { const ra = RI + (t * (RO - RI - 3)) / N, rb = RI + ((t + 1) * (RO - RI - 3)) / N; sp.prism([Q(ra, a0), Q(rb, a0), Q(rb, a1), Q(ra, a1)], t ? T(t - 1) : B, T(t), cs.MARBLE, cs.STONE); }
    sp.prism([Q(RO - 3, a0), Q(RO, a0), Q(RO, a1), Q(RO - 3, a1)], -26, T(N - 1) + 5.5, cs.STONE, cs.WALL);                 // güney yamaçta yüksek altyapı
    const m = (a0 + a1) / 2, qq = Q(RO - 3.4, m); sp.cyl(qq[0], qq[1], 0.45, T(N - 1), T(N - 1) + 4.6, cs.MARBLE, 5); }
  const ca = P('carceres'), cc = pal53(ca);
  ca.box(U1, U1 + 9, B, 9, -RO, RO, cc.STONE, 'b'); for (let i = 0; i < 12; i++) ca.box(U1 - 0.05, U1 + 0.05, 0.3, 6, -RI + 3 + i * 6.3, -RI + 7.6 + i * 6.3, cc.DARK, '');
  ca.box(U1 + 1, U1 + 8, 9, 17, -6, 6, cc.STONE, 'b'); ca.box(U1 + 2, U1 + 7, 17, 19.6, -3, 3, cc.BRONZE, '');                    // orta kule ve üstünde tunç dört at (quadriga)
  for (const s of [-1, 1]) { ca.box(U1, U1 + 9, 9, 15, s * RO - (s > 0 ? 9 : 0), s * RO + (s > 0 ? 0 : 9), cc.STONE, 'b'); }
  const ka = P('kathisma'), ck = pal53(ka); ka.box(10, 62, B, 17, RO, RO + 16, ck.WALL2, 'b'); gableU(ka, 9.6, 62.4, RO - 0.4, RO + 16.4, 17, 3, ck.TILE, ck.WALL2); ka.box(22, 50, T(N - 1), T(N - 1) + 7.5, RO - 9, RO, ck.MARBLE, 'b'); for (let i = 0; i < 6; i++) ka.cyl(24 + i * 4.8, RO - 9, 0.4, T(N - 1) + 7.5 - 5, T(N - 1) + 7.5, ck.PORPH, 5);
  const s2 = P('spina'), c2 = pal53(s2); s2.box(-125, 135, B, 1.5, -3.2, 3.2, c2.MARBLE, 'b'); for (const u of [-125, 135]) { for (const v of [-2, 0, 2]) cone(s2, u, v, 1.3, 1.5, 6, c2.BRONZE, 6); }
};
// Sütunlar ve dikili anıtlar. kind: milion | porfir | atli | sarmal | duz | dikilitas | orme | yilanli
KUR.sutun = (P, q) => {
  const k = P('govde'), c = pal53(k), h = q.h || 20;
  if (q.kind === 'milion') { for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 5 - 1.2, s * 5 + 1.2, B, 7.5, t * 5 - 1.2, t * 5 + 1.2, c.MARBLE, 'b'); k.box(-6.4, 6.4, 7.5, 8.6, -6.4, 6.4, c.MARBLE, ''); k.dome(0, 0, 5.6, 8.6, c.LEAD, 10, 3, 0.6); return; }
  if (q.kind === 'porfir') {
    k.box(-5, 5, B, 1.2, -5, 5, c.STONE, 'b'); k.box(-4, 4, 1.2, 2.4, -4, 4, c.STONE, 'b'); k.box(-2.6, 2.6, 2.4, 7, -2.6, 2.6, q.cember ? c.STONE : c.MARBLE, 'b');
    for (let i = 0; i < 7; i++) { k.cyl(0, 0, 1.45, 7 + i * 3.4, 7 + i * 3.4 + 3.1, q.cember ? k.K(96, 58, 60) : c.PORPH, 10); k.cyl(0, 0, 1.62, 7 + i * 3.4 + 3.1, 7 + i * 3.4 + 3.4, q.cember ? c.DARK : c.BRONZE, 10, c.BRONZE); }
    k.box(-2, 2, 30.8, 32.6, -2, 2, c.MARBLE, '');
    const t = P('tepe'), ct = pal53(t); if (q.tepe === 'hac') { t.box(-0.18, 0.18, 32.6, 36, -0.18, 0.18, ct.GOLD, ''); t.box(-0.18, 0.18, 34.4, 34.8, -1.1, 1.1, ct.GOLD, ''); } else if (q.tepe !== 'yok') { t.cyl(0, 0, 0.75, 32.6, 36.6, ct.BRONZE, 6, ct.BRONZE); t.cyl(0, 0, 0.55, 36.6, 37.6, ct.GOLD, 6, ct.GOLD); for (let i = 0; i < 7; i++) { const a = (i * 2 * Math.PI) / 7; t.box(Math.cos(a) * 0.9 - 0.06, Math.cos(a) * 0.9 + 0.06, 37, 38.4, Math.sin(a) * 0.9 - 0.06, Math.sin(a) * 0.9 + 0.06, ct.GOLD, ''); } }   // güneş taçlı Konstantinos heykeli
    return;
  }
  if (q.kind === 'atli') {
    for (let i = 0; i < 6; i++) k.box(-7 + i * 0.9, 7 - i * 0.9, B + (i ? 7 + i * 0.7 : 0), i * 0.7 + 0.7, -7 + i * 0.9, 7 - i * 0.9, c.MARBLE, 'b');
    k.cyl(0, 0, 1.9, 4.2, h - 2, c.BRONZE, 12); k.cyl(0, 0, 2.6, h - 2, h, c.MARBLE, 12, c.MARBLE);
    const t = P('heykel'), ct = pal53(t); t.box(-2.2, 2.2, h + 1.6, h + 3.4, -0.7, 0.7, ct.BRONZE, ''); for (const u of [-1.8, 1.8]) t.box(u - 0.25, u + 0.25, h, h + 1.6, -0.5, 0.5, ct.BRONZE, ''); t.box(1.8, 3, h + 3, h + 4.6, -0.45, 0.45, ct.BRONZE, ''); t.box(-0.5, 0.5, h + 3.4, h + 6, -0.5, 0.5, ct.BRONZE, ''); t.box(0.2, 1.6, h + 5.2, h + 5.6, -0.2, 0.2, ct.BRONZE, ''); return;
  }
  if (q.kind === 'sarmal') {
    k.box(-4.5, 4.5, B, 2, -4.5, 4.5, c.STONE, 'b'); k.box(-3.4, 3.4, 2, 9, -3.4, 3.4, c.MARBLE, 'b');
    for (let i = 0; i < 10; i++) k.cyl(0, 0, 2.0, 9 + (i * (h - 13)) / 10, 9 + ((i + 1) * (h - 13)) / 10, i % 2 ? c.MARBLE : c.STONE, 12);
    k.cyl(0, 0, 2.9, h - 4, h - 2.6, c.MARBLE, 12, c.MARBLE); k.cyl(0, 0, 1.5, h - 2.6, h, c.MARBLE, 8, c.MARBLE);
    const t = P('heykel'), ct = pal53(t); t.cyl(0, 0, 0.8, h, h + 4.2, ct.BRONZE, 6, ct.BRONZE); return;
  }
  if (q.kind === 'dikilitas') { k.box(-3.6, 3.6, B, 2.6, -3.6, 3.6, c.MARBLE, 'b'); k.box(-2.6, 2.6, 2.6, 5.4, -2.6, 2.6, c.MARBLE, 'b'); for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 1.2 - 0.3, s * 1.2 + 0.3, 5.4, 6, t * 1.2 - 0.3, t * 1.2 + 0.3, c.BRONZE, ''); k.frustum(0, 0, 1.35, 6, 0.95, 24.4, c.GRAN); k.frustum(0, 0, 0.95, 24.4, 0, 25.8, c.GRAN); return; }
  if (q.kind === 'orme') { const kap = q.kaplama ? c.BRONZE : c.RUIN; k.box(-2.6, 2.6, B, 2, -2.6, 2.6, c.STONE, 'b'); k.frustum(0, 0, 1.9, 2, 1.2, 32, kap); k.frustum(0, 0, 1.2, 32, 0, 33.5, kap); return; }
  if (q.kind === 'yilanli') { const hh = q.bas ? 6.5 : 5.2; k.cyl(0, 0, 0.45, B, hh, c.BRONZE, 6, c.BRONZE); if (q.bas) { for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3; k.box(Math.cos(a) * 0.9 - 0.3, Math.cos(a) * 0.9 + 0.3, 6.3, 7.1, Math.sin(a) * 0.9 - 0.3, Math.sin(a) * 0.9 + 0.3, c.BRONZE, ''); } if (q.kazan) { k.cyl(0, 0, 1.4, 7.1, 7.6, c.GOLD, 8, c.GOLD); } } return; }
  k.box(-1.6, 1.6, B, 2.6, -1.6, 1.6, c.MARBLE, 'b'); k.cyl(0, 0, 0.8, 2.6, h - 1.4, q.granit ? c.GREY : c.MARBLE, 10); k.box(-1.3, 1.3, h - 1.4, h, -1.3, 1.3, c.MARBLE, '');
  if (q.heykel) { const t = P('heykel'), ct = pal53(t); t.cyl(0, 0, 0.6, h, h + 3, ct.BRONZE, 6, ct.BRONZE); }
};
// Valens Su Kemeri (iki katlı kemer dizisi): p.x2, p.z2 öteki uç (dünya); çerçeve ilk uçta, u ekseni kemer boyunca
KUR.valens = (P, q, ctx) => {
  const k = P('govde'), c = pal53(k), d = ctx.d, len = Math.hypot(q.x2 - d.x, q.z2 - d.z), n = Math.round(len / 10.4), bay = len / n, G = (u) => ctx.Y(d.x + d.ux * u, d.z + d.uz * u) - d.y0, top = Math.max(G(0), G(len)) + 4, hw = 2.7;
  for (let i = 0; i <= n; i++) {
    const u = i * bay, g = G(u), H = top - g; k.box(u - 1.9, u + 1.9, g - 3, top - 2.4, -hw, hw, c.STONE, 'b');
    if (i < n) {
      k.box(u, u + bay, top - 2.4, top, -hw, hw, c.STONE, ''); for (const s of [0, 1]) k.box(u + (s ? bay - 3.3 : 1.9), u + (s ? bay - 1.9 : 3.3), top - 4.6, top - 2.4, -hw, hw, c.STONE, 't');
      if (H > 15) { const ym = top - 13.5; k.box(u, u + bay, ym - 1.6, ym, -hw - 0.3, hw + 0.3, c.STONE, ''); for (const s of [0, 1]) k.box(u + (s ? bay - 3.3 : 1.9), u + (s ? bay - 1.9 : 3.3), ym - 3.6, ym - 1.6, -hw - 0.3, hw + 0.3, c.STONE, 't'); }
    }
  }
};
// Saraylar. kind: tekfur | podesta | bukoleon | blakhernai | buyuk (Büyük Saray, sağlam) | eski (Eski Saray, Beyazıt) | sahil (ahşap sahil sarayı)
KUR.saray = (P, q, ctx) => {
  const k = P('govde'), c = pal53(k), kind = q.kind, d = ctx.d, gl = (u, v) => ctx.Y(d.x + d.ux * u - d.uz * v, d.z + d.uz * u + d.ux * v) - d.y0;
  if (kind === 'podesta') { const g = c.GREY; k.box(-12, 12, B, 14, -7, 7, g, 'b'); gableU(k, -12.4, 12.4, -7.4, 7.4, 14, 3.4, c.TILE, g); for (let f = 0; f < 3; f++) for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(-10 + i * 5 - 0.9, -10 + i * 5 + 0.9, 1.5 + f * 4.3, 4.2 + f * 4.3, s * 7.06 - 0.04, s * 7.06 + 0.04, c.DARK, ''); return; }
  if (kind === 'bukoleon') {                                    // +u denize doğru; cephe v boyunca, deniz surunun üstünde
    k.box(-10, 4, B, 15, -32, 32, c.WALL2, 'b'); for (let i = 0; i < 7; i++) { k.box(4.02, 4.1, 8.5, 12.5, -27 + i * 9 - 1.8, -27 + i * 9 + 1.8, c.DARK, ''); k.box(4, 4.5, 8.1, 8.5, -27 + i * 9 - 2.4, -27 + i * 9 + 2.4, c.MARBLE, ''); }
    gableV(k, -10.4, 4.4, -32.4, 32.4, 15, 3, c.TILE, c.WALL2); k.box(-24, -10, B, 9, -20, 6, c.WALL, 'b'); k.hip(-24.3, -9.7, -20.3, 6.3, 9, 1.6, c.TILE);
    const l = P('liman'), cl = pal53(l); l.box(4, 40, -4, 1.6, -40, -36, cl.STONE, 'b'); l.box(36, 40, -4, 1.6, -36, 0, cl.STONE, 'b'); l.box(4, 30, -4, 1.6, 34, 38, cl.STONE, 'b'); for (const v of [-38, 36]) { l.box(38, 40.5, 1.6, 3.4, v - 1, v + 1, cl.MARBLE, ''); }   // küçük saray limanı; iskelede aslan ve boğa heykeli
    return;
  }
  const hall = (kk, cc, u0, u1, v0, v1, h, along = 1, roof = cc.TILE, wall = cc.WALL) => { const g = gl((u0 + u1) / 2, (v0 + v1) / 2); kk.box(u0, u1, g + B - 4, g + h, v0, v1, wall, 'b'); (along ? gableU : gableV)(kk, u0 - 0.4, u1 + 0.4, v0 - 0.4, v1 + 0.4, g + h, Math.min(u1 - u0, v1 - v0) * 0.26, roof, wall); for (let i = 0; i < Math.floor((along ? u1 - u0 : v1 - v0) / 6); i++) { if (along) for (const s of [v0 - 0.05, v1 + 0.05]) kk.box(u0 + 3 + i * 6 - 0.9, u0 + 3 + i * 6 + 0.9, g + h * 0.5, g + h * 0.82, s - 0.03, s + 0.03, cc.DARK, ''); else for (const s of [u0 - 0.05, u1 + 0.05]) kk.box(s - 0.03, s + 0.03, g + h * 0.5, g + h * 0.82, v0 + 3 + i * 6 - 0.9, v0 + 3 + i * 6 + 0.9, cc.DARK, ''); } return g; };
  const domeHall = (kk, cc, u, v, r, h) => { const g = gl(u, v); kk.cyl(u, v, r, g + B - 4, g + h, cc.WALL2, 8, null, null); kk.cyl(u, v, r * 1.05, g + h, g + h + 0.5, cc.STONE, 16, cc.LEAD); kk.dome(u, v, r, g + h + 0.5, cc.LEAD, 16, 4, 0.7); };
  const court = (kk, cc, u0, u1, v0, v1, h = 5) => { const g = gl((u0 + u1) / 2, (v0 + v1) / 2); kk.box(u0, u1, g + B, g + 0.3, v0, v1, cc.MARBLE, 'b'); for (const [a, b, e, f] of [[u0, u1, v0, v0 + 4], [u0, u1, v1 - 4, v1], [u0, u0 + 4, v0 + 4, v1 - 4], [u1 - 4, u1, v0 + 4, v1 - 4]]) { kk.box(a, b, g + h, g + h + 0.5, e, f, cc.TILE, ''); } for (let i = 0; i <= Math.floor((u1 - u0) / 4); i++) for (const v of [v0 + 4, v1 - 4]) kk.cyl(u0 + i * 4, v, 0.32, g + 0.3, g + h, cc.MARBLE, 5); for (let i = 1; i < Math.floor((v1 - v0) / 4); i++) for (const u of [u0 + 4, u1 - 4]) kk.cyl(u, v0 + i * 4, 0.32, g + 0.3, g + h, cc.MARBLE, 5); };
  if (kind === 'buyuk') {
    // Büyük Saray: yerleri yaklaşık bilinen bölümler şematik kütlelerle. -v: Hippodrom yanı, +v: deniz; +u: Augustaion / Ayasofya yönü.
    const A = P('khalke'), cA = pal53(A); hall(A, cA, 150, 185, -205, -180, 13, 1, cA.LEAD, cA.MARBLE); domeHall(A, cA, 167, -192, 9, 15);                                 // Khalke kapısı (Augustaion'a açılan kubbeli giriş)
    const g1 = P('daphne'), c1 = pal53(g1); hall(g1, c1, 40, 120, -150, -132, 12); hall(g1, c1, 122, 140, -170, -110, 11, 0); court(g1, c1, 60, 118, -128, -84); hall(g1, c1, -20, 36, -160, -140, 14); domeHall(g1, c1, 8, -122, 8, 12); hall(g1, c1, -70, -24, -150, -128, 11);      // Daphne, Konsistorion, Augusteus; kathisma'ya bağlanan kanat
    const g2 = P('magnaura'), c2 = pal53(g2); hall(g2, c2, 170, 230, -150, -124, 16); court(g2, c2, 172, 228, -120, -84);                                                    // Magnaura (taht salonu)
    hall(k, c, 30, 100, -70, -52, 13); hall(k, c, -40, 20, -60, -40, 10); court(k, c, 30, 96, -46, 0); hall(k, c, 104, 124, -74, 6, 11, 0);                                  // 19 Akkubita salonu ve avlular
    hall(k, c, -110, -60, -80, -58, 9); hall(k, c, -130, -112, -78, -10, 8, 0); hall(k, c, 140, 200, -60, -40, 10); hall(k, c, 150, 170, -36, 40, 9, 0);
    if (q.asagi) { const g3 = P('asagi'), c3 = pal53(g3); domeHall(g3, c3, -30, 70, 12, 14); hall(g3, c3, -80, -46, 58, 84, 11); hall(g3, c3, -14, 40, 90, 108, 10); court(g3, c3, -10, 50, 20, 56); hall(g3, c3, -140, -90, 100, 120, 9); hall(g3, c3, 0, 60, 130, 146, 9); }   // Aşağı Saray: Khrysotriklinos (kubbeli taht salonu), Pharos kilisesi, teraslar
    return;
  }
  if (kind === 'eski') {            // Eski Saray (1454–58): yüksek duvarla çevrili bahçe içinde köşkler; +u doğu
    const R = q.R || 190, W = q.W || 160; for (const [a, b, e, f] of [[-R, R, -W, -W + 1.6], [-R, R, W - 1.6, W], [-R, -R + 1.6, -W, W], [R - 1.6, R, -W, W]]) { const g = gl((a + b) / 2, (e + f) / 2); k.box(a, b, g + B - 3, g + 8, e, f, c.STONE, 'b'); }
    const g = P('kosk'), cg = pal53(g); hall(g, cg, -60, 20, -30, -8, 10, 1, cg.LEAD, cg.WHITE); hall(g, cg, 30, 50, -60, 20, 9, 0, cg.LEAD, cg.WHITE); court(g, cg, -56, 24, -4, 44); hall(g, cg, -110, -70, 30, 50, 8, 1, cg.TILE, cg.OCHRE); hall(g, cg, 60, 110, 50, 70, 8, 1, cg.TILE, cg.OCHRE); domeHall(g, cg, -20, 70, 7, 9);
    return;
  }
  if (kind === 'sahil') {           // ahşap sahil sarayı: kıyı boyunca (u) dizilen köşkler
    const L = q.L || 150, W = q.W || 26, n = Math.max(2, Math.round(L / 26)); for (let i = 0; i < n; i++) { const u0 = -L / 2 + (L * i) / n, u1 = u0 + L / n - 1.5, e = (i % 2) * 3.5, hh = (q.h || 9) + (i % 2 ? 1.6 : 0), wc = [c.OCHRE, c.RED, c.WHITE][i % 3]; const g = gl((u0 + u1) / 2, 0); k.box(u0, u1, g + B, g + hh, -W / 2 - e, W / 2, wc, 'b'); k.hip(u0 - 0.6, u1 + 0.6, -W / 2 - e - 0.6, W / 2 + 0.6, g + hh, 3.2, i % 2 ? c.LEAD : c.TILE); for (let j = 0; j < Math.floor((u1 - u0) / 3); j++) k.box(u0 + 1.2 + j * 3, u0 + 2.4 + j * 3, g + hh - 3.4, g + hh - 1.2, -W / 2 - e - 0.05, -W / 2 - e + 0.02, c.DARK, ''); }
    return;
  }
  // Blakhernai: +u kuzey, -v batı (sur). Teraslar üstünde salonlar ve kuleler
  hall(k, c, -60, -14, -70, -52, 17); hall(k, c, -8, 30, -64, -48, 14); hall(k, c, 36, 52, -86, -30, 15, 0); hall(k, c, -96, -70, -58, -42, 11); hall(k, c, -40, -18, -34, 2, 10, 0); hall(k, c, 60, 96, -60, -46, 10);
  const t = P('kule'), ct = pal53(t); for (const [u, v, w, h] of [[-36, -98, 13, 27], [4, -100, 12, 24], [44, -100, 11, 22]]) { const g = gl(u, v); t.box(u - w / 2, u + w / 2, g + B - 6, g + h, v - w / 2, v + w / 2, ct.STONE, 'b'); for (const s of [-1, 1]) for (const tt of [-1, 1]) t.box(u + s * (w / 2 - 1) - 0.9, u + s * (w / 2 - 1) + 0.9, g + h, g + h + 1.2, v + tt * (w / 2 - 1) - 0.9, v + tt * (w / 2 - 1) + 0.9, ct.STONE, 'b'); }      // Isaakios Angelos ve Anemas kuleleri
};
// Üstü açık sarnıç: su (su: 1) ya da bostan
KUR.sarnic = (P, q) => { const k = P('govde'), c = pal53(k), hw = q.w / 2, hd = q.d / 2, t = 2.6; for (const [ua, ub, va, vb] of [[-hw, hw, -hd, -hd + t], [-hw, hw, hd - t, hd], [-hw, -hw + t, -hd, hd], [hw - t, hw, -hd, hd]]) k.box(ua, ub, -9, 1.6, va, vb, c.WALL, 'b'); const ic = P('ic'), ci = pal53(ic); ic.quad([-hw + t, 0.5, -hd + t], [hw - t, 0.5, -hd + t], [hw - t, 0.5, hd - t], [-hw + t, 0.5, hd - t], q.su ? ci.WATER : ci.GREEN, [0, 1, 0]);
  if (!q.su) for (let i = 0; i < Math.floor(q.w / 14); i++) ic.quad([-hw + t + 3 + i * 14, 0.56, -hd + t + 2], [-hw + t + 9 + i * 14, 0.56, -hd + t + 2], [-hw + t + 9 + i * 14, 0.56, hd - t - 2], [-hw + t + 3 + i * 14, 0.56, hd - t - 2], ic.K(120, 150, 84), [0, 1, 0]); };
// Kuleler. kind: galata (1348, külahlı) | kiz (12. yy taş kule) | eugenios | kastellion | mermer | atesl (yangın kulesi, ahşap)
KUR.kule = (P, q) => {
  const k = P('govde'), c = pal53(k), kind = q.kind;
  if (kind === 'galata') { const g = c.GREY; k.cyl(0, 0, 8.3, B, 44, g, 16); k.cyl(0, 0, 8.7, 44, 45, c.STONE, 16, c.STONE); k.cyl(0, 0, 7.6, 45, 53, g, 16, null, c.DARK); k.cyl(0, 0, 8.3, 53, 53.8, c.STONE, 16, c.STONE); const t = P('kulah'), ct = pal53(t); cone(t, 0, 0, 8.4, 53.8, 15, ct.LEAD, 16); t.box(-0.15, 0.15, 68.8, 71.5, -0.15, 0.15, ct.GOLD, ''); if (q.hac) t.box(-0.8, 0.8, 70.2, 70.5, -0.12, 0.12, ct.GOLD, ''); return; }
  if (kind === 'kiz') { k.cyl(0, 0, 15, -3, 1.4, c.RUIN, 10, c.RUIN, null, 11); k.box(-4.6, 4.6, 1.4, 17, -4.6, 4.6, q.ahsap ? c.WOOD : c.STONE, 'b'); k.box(-5, 5, 17, 18, -5, 5, c.STONE, ''); if (q.ahsap) k.frustum(0, 0, 5.2, 18, 0, 23, c.TILE); else for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 4 - 0.9, s * 4 + 0.9, 18, 19.2, t * 4 - 0.9, t * 4 + 0.9, c.STONE, 'b'); k.box(4.6, 11, 1.4, 5.5, -3.5, 3.5, c.STONE, 'b'); k.quad([4.6, 5.5, -3.9], [11.3, 5.5, -3.9], [11.3, 7, 0], [4.6, 7, 0], c.TILE, [0, 1, -1]); k.quad([4.6, 5.5, 3.9], [11.3, 5.5, 3.9], [11.3, 7, 0], [4.6, 7, 0], c.TILE, [0, 1, 1]); return; }
  const S = { eugenios: [11, 21, c.STONE], kastellion: [13, 19, c.GREY], mermer: [13, 27, c.MARBLE] }[kind] || [q.w || 10, q.h || 20, c.STONE], w = S[0] / 2, h = S[1];
  k.box(-w, w, B - 3, h, -w, w, S[2], 'b'); k.box(-w - 0.4, w + 0.4, h, h + 0.8, -w - 0.4, w + 0.4, S[2], ''); for (const s of [-1, 0, 1]) for (const t of [-1, 0, 1]) if (s || t) k.box(s * (w - 0.9) - 0.9, s * (w - 0.9) + 0.9, h + 0.8, h + 2, t * (w - 0.9) - 0.9, t * (w - 0.9) + 0.9, S[2], 'b');
  if (kind === 'kastellion') { k.box(-22, -w, B - 3, 11, -9, 9, c.GREY, 'b'); k.box(-22.4, -w, 11, 11.8, -9.4, 9.4, c.GREY, ''); }
  if (kind === 'mermer') k.box(-4, 4, B - 3, 12, w, w + 16, c.STONE, 'b');
};
// Altın Kapı (+u batı / şehir dışı)
KUR.altinkapi = (P, q) => {
  const k = P('govde'), c = pal53(k), m = c.MARBLE;
  for (const s of [-1, 1]) { k.box(-4, 15, B, 25, s * 31 - 9, s * 31 + 9, m, 'b'); k.box(-4.5, 15.5, 25, 26, s * 31 - 9.5, s * 31 + 9.5, m, ''); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(5.5 + a * 9 - 1, 5.5 + a * 9 + 1, 26, 27.4, s * 31 + b * 8.5 - 1, s * 31 + b * 8.5 + 1, m, 'b'); }
  k.box(0, 6, B, 18, -22, 22, m, 'b'); k.box(-0.5, 6.5, 18, 19, -22.5, 22.5, m, '');
  for (const [v, w, h] of [[0, 3.9, 12], [-12.5, 2.6, 8.5], [12.5, 2.6, 8.5]]) for (const u of [-0.06, 6.06]) k.box(u - 0.04, u + 0.04, -1, h, v - w, v + w, q.oruk ? c.STONE : c.DARK, '');
  if (!q.oruk) { const t = P('heykel'), ct = pal53(t); t.box(1, 5, 19, 22, -6, 6, ct.BRONZE, ''); }                                                     // kapının üstündeki tunç filler (quadriga)
  const o = P('onkapi'), co = pal53(o); o.box(30, 33, B, 9, -9, 9, co.STONE, 'b'); o.box(33.02, 33.1, -1, 6, -2.2, 2.2, co.DARK, ''); for (const s of [-1, 1]) o.cyl(31.5, s * 6, 1, 9, 12, m, 6, m);
};
// Hisarlar. kind: anadolu (Güzelce Hisar) — Rumeli Hisarı hazır modelden gelir
KUR.hisar = (P, q, ctx) => {
  const k = P('govde'), c = pal53(k), st = c.GREY, d = ctx.d, G = (u, v) => ctx.Y(d.x + d.ux * u - d.uz * v, d.z + d.uz * u + d.ux * v) - d.y0;
  const rt = (kk, u, v, r, h, seg = 14, roof = 1) => { const g = G(u, v); kk.cyl(u, v, r, g - 9, g + h, st, seg); kk.cyl(u, v, r + 0.5, g + h, g + h + 1, c.STONE, seg, c.STONE); if (roof) cone(kk, u, v, r + 0.6, g + h + 1, r * 0.95, c.LEAD, seg); };
  const cw = (kk, a, b, H = 9, th = 2.6) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(len / 9)), dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len; for (let i = 0; i < n; i++) { const u0 = a[0] + (dx * len * i) / n, v0 = a[1] + (dz * len * i) / n, u1 = a[0] + (dx * len * (i + 1)) / n, v1 = a[1] + (dz * len * (i + 1)) / n, g0 = G(u0, v0), g1 = G(u1, v1), nx = -dz * th / 2, nz = dx * th / 2;
    for (const s of [1, -1]) kk.quad([u0 + nx * s, g0 - 6, v0 + nz * s], [u1 + nx * s, g1 - 6, v1 + nz * s], [u1 + nx * s, g1 + H, v1 + nz * s], [u0 + nx * s, g0 + H, v0 + nz * s], st, [nx * s, 0, nz * s]);
    kk.quad([u0 + nx, g0 + H, v0 + nz], [u1 + nx, g1 + H, v1 + nz], [u1 - nx, g1 + H, v1 - nz], [u0 - nx, g0 + H, v0 - nz], c.STONE, [0, 1, 0]); } };
  const g = G(0, 0); k.box(-8, 8, g - 8, g + 22, -8, 8, st, 'b'); k.box(-8.5, 8.5, g + 22, g + 23, -8.5, 8.5, c.STONE, ''); k.frustum(0, 0, 8.6, g + 23, 0, g + 29, c.LEAD);
  const I = [[-14, -14], [14, -14], [14, 14], [-14, 14], [-14, -14]]; for (let i = 0; i < 4; i++) { cw(k, I[i], I[i + 1], 8, 2); rt(k, I[i][0], I[i][1], 2.6, 10, 8, 0); }
  const o = P('dis'), O = [[-34, -30], [30, -38], [42, 6], [26, 40], [-30, 34], [-34, -30]]; for (let i = 0; i < 5; i++) cw(o, O[i], O[i + 1], 6.5, 2); for (const qq of [O[1], O[3], O[4]]) rt(o, qq[0], qq[1], 5.5, 12, 12);      // dış sur (II. Mehmed, 1452)
};

// ====================================================================================================================
// Osmanlı ve bugünkü yapılar
// ====================================================================================================================
// Cami. +u kıble (mihrap), giriş -u. tip: 'S' (yarım kubbeli büyük cami), 'D' (tek kubbeli), 'M' (kırma çatılı mescit), 'X' (çok kubbeli / kiliseden çevrilme)
KUR.cami = (P, q) => {
  const { tip = 'D', w = 20, h = 12, r = w * 0.42, minare: mn = 1, avlu = 0, yarim = 0, mh = null, l = w, tas = [226, 218, 200], serefe = 1 } = q, k = P('govde'), c = pal53(k), W = k.K(...tas), W2 = k.K(tas[0] * 0.93, tas[1] * 0.93, tas[2] * 0.93), L = c.LEAD, hw = w / 2;
  if (tip === 'M') { const hl = l / 2; k.box(-hl, hl, B, h, -hw, hw, W, 'b'); k.hip(-hl - 0.6, hl + 0.6, -hw - 0.6, hw + 0.6, h, Math.min(w, l) * 0.24, c.TILE); for (const s of [-1, 1]) for (let i = 0; i < Math.max(2, Math.floor(l / 4)); i++) k.box(-hl + 2 + i * 4 - 0.6, -hl + 2 + i * 4 + 0.6, h * 0.35, h * 0.72, s * hw - 0.04, s * hw + 0.04, c.DARK, ''); k.box(-hl - 3.4, -hl, B, h * 0.62, -hw, hw, W2, 'b'); lean(k, -hl - 3.8, -hl, -hw - 0.3, hw + 0.3, h * 0.62, h * 0.62, c.TILE); k.quad([-hl - 3.8, h * 0.62, -hw - 0.3], [-hl, h * 0.78, -hw - 0.3], [-hl, h * 0.78, hw + 0.3], [-hl - 3.8, h * 0.62, hw + 0.3], c.TILE, [-0.3, 1, 0]);
    if (mn) minare(P('minare'), -hl + 1, hw + 1.6, mh || h * 2.6, 0.95, 1, tas); return; }
  if (tip === 'X') { const hl = l / 2, nd = q.kubbe || 2; k.box(-hl, hl, B, h, -hw, hw, W, 'b'); k.quad([-hl, h, -hw], [hl, h, -hw], [hl, h, hw], [-hl, h, hw], L, [0, 1, 0]); for (let i = 0; i < nd; i++) { const v = -hw + (w * (i + 0.5)) / nd; domed(k, c, 0, v, Math.min(r, w / nd * 0.46), h, 1.2, L, 10, W); } k.box(-hl - 4, -hl, B, h * 0.6, -hw, hw, W2, 'b'); k.hip(-hl - 4.3, -hl + 0.2, -hw - 0.3, hw + 0.3, h * 0.6, 1.2, L); if (mn) minare(P('minare'), -hl + 1, hw + 1.8, mh || h * 2.8, 1.05, 1, tas); return; }
  // küp gövde + kasnak + kubbe
  k.box(-hw, hw, B, h, -hw, hw, W, 'b'); for (const s of [-1, 1]) for (let i = 0; i < Math.max(2, Math.floor(w / 5)); i++) { const u = -hw + (w * (i + 0.5)) / Math.max(2, Math.floor(w / 5)); k.box(u - 0.7, u + 0.7, h * 0.18, h * 0.42, s * hw - 0.04, s * hw + 0.04, c.DARK, ''); k.box(u - 0.6, u + 0.6, h * 0.58, h * 0.8, s * hw - 0.04, s * hw + 0.04, c.DARK, ''); }
  k.quad([-hw, h, -hw], [hw, h, -hw], [hw, h, hw], [-hw, h, hw], L, [0, 1, 0]);
  if (tip === 'S') { const hd = h * 1.28; k.box(-r * 1.02, r * 1.02, h, hd, -r * 1.02, r * 1.02, W, 'b'); const dirs = yarim >= 4 ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : yarim === 2 ? [[1, 0], [-1, 0]] : yarim === 1 ? [[1, 0]] : yarim === 3 ? [[1, 0], [0, 1], [0, -1]] : [];
    for (const [du, dv] of dirs) { const cu = du * (hw - r * 0.42), cv = dv * (hw - r * 0.42); k.dome(cu, cv, r * 0.78, h, L, 12, 3, 0.85); }
    k.cyl(0, 0, r, hd, hd + r * 0.22, W, 16, null, c.DARK); k.cyl(0, 0, r * 1.05, hd + r * 0.22, hd + r * 0.22 + 0.5, W2, 16, L); k.dome(0, 0, r * 1.02, hd + r * 0.22 + 0.5, L, 16, 5, 0.8);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { k.cyl(s * (hw - 1.6), t * (hw - 1.6), 1.7, h, hd + 1, W2, 8); k.dome(s * (hw - 1.6), t * (hw - 1.6), 1.8, hd + 1, L, 8, 2, 0.9); } }
  else { k.cyl(0, 0, r, h, h + r * 0.3, W, 12, null, c.DARK); k.cyl(0, 0, r * 1.05, h + r * 0.3, h + r * 0.3 + 0.4, W2, 12, L); k.dome(0, 0, r * 1.02, h + r * 0.3 + 0.4, L, 12, 4, 0.8); }
  // son cemaat yeri (kubbeli revak)
  const nr = Math.max(3, Math.round(w / 5.5)) | 1, pd = Math.min(6, w * 0.22), hp = h * 0.48; k.box(-hw - pd, -hw, hp, hp + 0.5, -hw, hw, W2, ''); for (let i = 0; i < nr; i++) { const v = -hw + (w * (i + 0.5)) / nr; k.dome(-hw - pd / 2, v, Math.min(pd, w / nr) * 0.45, hp + 0.5, L, 8, 2, 0.8); } for (let i = 0; i <= nr; i++) k.cyl(-hw - pd + 0.4, -hw + (w * i) / nr, 0.38, B + 6.5, hp, c.MARBLE, 6);
  if (avlu) { const a = P('avlu'), ca = pal53(a), al = w * 0.95, u1 = -hw - pd, u0 = u1 - al, Wa = a.K(...tas); for (const [ua, ub, va, vb] of [[u0, u1, -hw, -hw + 1], [u0, u1, hw - 1, hw], [u0, u0 + 1, -hw, hw]]) a.box(ua, ub, B, hp, va, vb, Wa, 'b');
    const na = Math.max(3, Math.round(al / 5.5)); for (let i = 0; i < na; i++) for (const s of [-1, 1]) a.dome(u0 + (al * (i + 0.5)) / na, s * (hw - 3), 2.4, hp, ca.LEAD, 8, 2, 0.8); for (let i = 0; i < nr; i++) a.dome(u0 + 3, -hw + (w * (i + 0.5)) / nr, 2.4, hp, ca.LEAD, 8, 2, 0.8); a.cyl((u0 + u1) / 2, 0, 2.6, B + 7, 3.4, ca.MARBLE, 8, ca.LEAD); cone(a, (u0 + u1) / 2, 0, 3.2, 3.4, 1.6, ca.LEAD, 8); }
  const H = mh || h * (tip === 'S' ? 3.2 : 2.9), mp = mn >= 6 ? [[-hw, -hw], [-hw, hw], [hw, -hw], [hw, hw], [-hw - pd - w * 0.95, -hw], [-hw - pd - w * 0.95, hw]] : mn === 4 ? [[-hw, -hw], [-hw, hw], [hw, -hw], [hw, hw]] : mn === 2 ? [[-hw, -hw], [-hw, hw]] : mn === 1 ? [[-hw, hw]] : [];
  mp.forEach(([u, v], i) => minare(P('minare' + (i ? i + 1 : '')), u + (u < 0 ? -0.6 : 0.6), v + (v < 0 ? -1.2 : 1.2), i >= 4 ? H * 0.8 : H, tip === 'S' ? 1.6 : 1.2, i >= 4 ? Math.max(1, serefe - 1) : serefe, tas));
};
// Küçük yapılar (tek ağda toplanır): M mescit, D kubbeli cami, B kilise, S sinagog
KUR.kucuk = (P, q, ctx) => {
  const { tur, w } = q, s = rnd1(q.tohum || 1);
  if (tur === 'B') { const k = P('govde'), c = pal53(k), l = w * 1.5, h = 6 + w * 0.22, hw = w / 2, wl = s < 0.5 ? c.WALL2 : c.STONE; k.box(-l / 2, l / 2, B, h, -hw, hw, wl, 'b'); gableU(k, -l / 2 - 0.4, l / 2 + 0.4, -hw - 0.4, hw + 0.4, h, w * 0.27, c.TILE, wl); k.cyl(l / 2, 0, w * 0.2, B, h * 0.72, wl, 6); cone(k, l / 2, 0, w * 0.22, h * 0.72, w * 0.12, c.TILE, 6); if (w > 11) { k.box(-l / 2 - 3.2, -l / 2, B, h * 1.5, hw - 3.2, hw, wl, 'b'); k.frustum(-l / 2 - 1.6, hw - 1.6, 1.9, h * 1.5, 0, h * 1.5 + 3, c.LEAD); } return; }
  if (tur === 'S') { const k = P('govde'), c = pal53(k), l = w * 1.25, h = 8, hw = w / 2; k.box(-l / 2, l / 2, B, h, -hw, hw, c.OCHRE, 'b'); k.hip(-l / 2 - 0.5, l / 2 + 0.5, -hw - 0.5, hw + 0.5, h, w * 0.2, c.TILE); return; }
  KUR.cami(P, tur === 'D' ? { tip: 'D', w: Math.max(10, w), h: 6.5 + w * 0.28, minare: 1, mh: 22 + w * 0.6, tas: s < 0.5 ? [226, 218, 200] : [218, 206, 186] } : { tip: 'M', w: Math.max(8, w * 0.9), l: Math.max(9, w), h: 5 + (s * 4 | 0) * 0.5, minare: 1, mh: 17 + s * 6, tas: s < 0.6 ? [236, 230, 216] : [226, 204, 170] }, ctx);
};
// Yuvarlak forum (Konstantinos Forumu): iki katlı sütunlu halka, doğu ve batıda tak, kuzeyde senato yapısı
KUR.forum = (P, q) => {
  const { r = 70, tak = 1, senato = 1 } = q, k = P('govde'), c = pal53(k), n = 44; k.cyl(0, 0, r + 9, B, 0.25, c.MARBLE, 40, k.K(226, 218, 200));
  for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2; if (Math.abs(Math.cos(m)) > 0.975) continue;        // ±u yönünde kapı boşluğu
    for (let f = 0; f < 2; f++) k.cyl(r * Math.cos(a), r * Math.sin(a), 0.42, 0.25 + f * 6.2, 5.6 + f * 6.2, c.MARBLE, 5);
    const Q = (rr, t) => [rr * Math.cos(t), rr * Math.sin(t)], A0 = Q(r - 0.6, a), A1 = Q(r - 0.6, b), B0 = Q(r + 8, a), B1 = Q(r + 8, b);
    for (let f = 0; f < 2; f++) k.quad([A0[0], 5.6 + f * 6.2, A0[1]], [A1[0], 5.6 + f * 6.2, A1[1]], [A1[0], 6.45 + f * 6.2, A1[1]], [A0[0], 6.45 + f * 6.2, A0[1]], c.MARBLE, [-Math.cos(m), 0, -Math.sin(m)]);
    k.quad([B0[0], B, B0[1]], [B1[0], B, B1[1]], [B1[0], 13.6, B1[1]], [B0[0], 13.6, B0[1]], c.STONE, [Math.cos(m), 0, Math.sin(m)]); k.quad([A0[0], 12.6, A0[1]], [A1[0], 12.6, A1[1]], [B1[0], 13.9, B1[1]], [B0[0], 13.9, B0[1]], c.TILE, [0, 1, 0]); }
  if (tak) for (const s of [-1, 1]) KUR.kapi((t, u = 0, v = 0, a = 0) => P('tak', s * (r + 4) + u, v, a), { W: 26, H: 13, D: 7, n: 3, tas: RENK.mermer, ust: 3, etiket: 'tak' });
  if (senato) { const s = P('senato'), cs = pal53(s); s.box(-13, 13, B, 13, -r - 34, -r - 10, cs.MARBLE, 'b'); s.dome(0, -r - 22, 10, 13, cs.LEAD, 12, 4, 0.75); for (let i = 0; i < 4; i++) s.cyl(-7.5 + i * 5, -r - 8.6, 0.6, 0.3, 10, cs.PORPH, 6); s.box(-9, 9, 10, 11, -r - 10, -r - 8, cs.MARBLE, ''); }
};
// Köprü: p.a, p.b uçlar (dünya koordinatı). tip: 'duba' (ahşap, dubalar üstünde) | 'demir' (demir, dubalı) | 'kiris' (betonarme / çelik ayaklı) | 'asma'
KUR.kopru = (P, q, ctx) => {
  const { a, b, w = 14, tip = 'duba', y = 2.2 } = q, k = P('govde'), c = pal53(k), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = -uz, nz = ux, hw = w / 2;
  const pt = (s, t, yy) => [a[0] + ux * s + nx * t, yy, a[1] + uz * s + nz * t], dk = tip === 'duba' ? c.WOOD : tip === 'demir' ? k.K(120, 124, 128) : k.K(196, 196, 192), n = Math.max(2, Math.round(L / (tip === 'kiris' ? 60 : 22)));
  const hy = (s) => y + (tip === 'kiris' ? (q.kambur ?? 8) * Math.sin((Math.PI * s) / L) : tip === 'asma' ? 0 : 1.2 * Math.sin((Math.PI * s) / L));
  for (let i = 0; i < n; i++) { const s0 = (L * i) / n, s1 = (L * (i + 1)) / n, y0 = hy(s0), y1 = hy(s1);
    k.quad(pt(s0, -hw, y0), pt(s1, -hw, y1), pt(s1, hw, y1), pt(s0, hw, y0), dk, [0, 1, 0]); for (const t of [-hw, hw]) { k.quad(pt(s0, t, y0 - 1), pt(s1, t, y1 - 1), pt(s1, t, y1 + 1), pt(s0, t, y0 + 1), tip === 'duba' ? c.WOOD : k.K(150, 152, 156), [nx * t, 0, nz * t]); }
    const sm = (s0 + s1) / 2, ym = hy(sm);
    if (tip === 'kiris') { for (const t of [-hw * 0.5, hw * 0.5]) { const p0 = pt(sm, t, 0); k.cyl(p0[0], p0[2], 1.6, -6, ym - 1, k.K(180, 180, 176), 8); } }
    else if (tip !== 'asma') { const p0 = pt(sm, 0, 0); k.box(p0[0] - 5, p0[0] + 5, -1, ym - 0.9, p0[2] - 5, p0[2] + 5, tip === 'duba' ? k.K(110, 84, 60) : k.K(96, 100, 106), 'b'); } }
  if (tip === 'asma') {            // asma köprü: iki kule, ana halat (parabol) ve askılar
    const g = k.K(204, 208, 214), kh = q.kule ?? 105, t0 = q.kuleT ?? 0.14, sa = L * t0, sb = L * (1 - t0), cy = (s) => (s < sa ? y + 2 + ((kh - y - 2) * s) / sa : s > sb ? y + 2 + ((kh - y - 2) * (L - s)) / sa : kh - (kh - y - 5) * (1 - ((2 * (s - L / 2)) / (sb - sa)) ** 2));
    for (const f of [sa, sb]) { for (const t of [-hw, hw]) { const p0 = pt(f, t, 0); k.box(p0[0] - 3, p0[0] + 3, -8, kh, p0[2] - 3, p0[2] + 3, g, 'b'); } const pa = pt(f, -hw, 0), pb = pt(f, hw, 0); for (const yy of [y - 6, kh - 5]) k.quad([pa[0], yy, pa[2]], [pb[0], yy, pb[2]], [pb[0], yy + 4, pb[2]], [pa[0], yy + 4, pa[2]], g, [ux, 0, uz]); }
    const m = 48; for (let i = 0; i < m; i++) { const s0 = (L * i) / m, s1 = (L * (i + 1)) / m; for (const t of [-hw, hw]) { k.quad(pt(s0, t, cy(s0)), pt(s1, t, cy(s1)), pt(s1, t, cy(s1) + 1.2), pt(s0, t, cy(s0) + 1.2), g, [nx * t, 0, nz * t]); if (s0 > sa && s0 < sb && i % 2 === 0) k.quad(pt(s0 - 0.25, t, y), pt(s0 + 0.25, t, y), pt(s0 + 0.25, t, cy(s0)), pt(s0 - 0.25, t, cy(s0)), g, [nx * t, 0, nz * t]); } }
  }
};
// Kışla / han / avlulu büyük yapı: dört kanat, kırma çatı. p: L, W (dış), t (kanat derinliği), h, kule (köşe kuleleri)
KUR.kisla = (P, q) => {
  const { L = 90, W = 70, t = 13, h = 10, kule = 0, duvar = [226, 208, 176], cati = RENK.kiremit, kat = 2 } = q, k = P('govde'), c = pal53(k), Wc = k.K(...duvar), R = k.K(...cati);
  for (const [u0, u1, v0, v1] of [[-L / 2, L / 2, -W / 2, -W / 2 + t], [-L / 2, L / 2, W / 2 - t, W / 2], [-L / 2, -L / 2 + t, -W / 2 + t, W / 2 - t], [L / 2 - t, L / 2, -W / 2 + t, W / 2 - t]]) { k.box(u0, u1, B, h, v0, v1, Wc, 'b'); k.hip(u0 - 0.5, u1 + 0.5, v0 - 0.5, v1 + 0.5, h, t * 0.26, R);
    const along = u1 - u0 > v1 - v0, n = Math.floor((along ? u1 - u0 : v1 - v0) / 3.6); for (let i = 0; i < n; i++) for (let f = 0; f < kat; f++) { const p = (along ? u0 : v0) + 1.8 + i * 3.6, ya = 1.2 + (f * (h - 1.5)) / kat, yb = ya + (h - 1.5) / kat * 0.55; if (along) for (const v of [v0 - 0.04, v1 + 0.04]) k.box(p - 0.55, p + 0.55, ya, yb, v - 0.02, v + 0.02, c.DARK, ''); else for (const u of [u0 - 0.04, u1 + 0.04]) k.box(u - 0.02, u + 0.02, ya, yb, p - 0.55, p + 0.55, c.DARK, ''); } }
  if (kule) { const kk = P('kule'); for (const s of [-1, 1]) for (const tt of [-1, 1]) { kk.box(s * L / 2 - 5, s * L / 2 + 5, B, h + kule, tt * W / 2 - 5, tt * W / 2 + 5, kk.K(...duvar), 'b'); kk.frustum(s * L / 2, tt * W / 2, 5.6, h + kule, 0, h + kule + 9, kk.K(110, 122, 138)); } }
};
// Tersane gözleri: yan yana uzun beşik çatılı kızak hangarları (u: kıyıya dik)
KUR.tersane = (P, q) => { const { L = 34, W = 120, h = 8 } = q, k = P('govde'), c = pal53(k), n = Math.max(3, Math.round(W / 13)), b = W / n; for (let i = 0; i < n; i++) { const v = -W / 2 + b * (i + 0.5); k.box(-L / 2, L / 2, B, h, v - b / 2 + 0.3, v - b / 2 + 0.9, c.STONE, 'b'); gableU(k, -L / 2, L / 2, v - b / 2 + 0.4, v + b / 2 - 0.4, h, 3.4, c.TILE, c.WOOD); k.box(L / 2 - 0.6, L / 2, B, h, v - b / 2 + 0.4, v + b / 2 - 0.4, c.WOOD, 'b'); } };
// Dikdörtgen yapı: pencereli gövde + çatı (kit.block). p: L, W, h, cati 'hip' | 'flat' | 'mansard', renkler
KUR.blok = (P, q) => { const { L = 30, W = 16, h = 12, cati = 'hip', duvar = [232, 224, 208], catiR = RENK.kiremit, kat = null, etiket = 'govde', rise = 2.2 } = q, k = P(etiket), nk = kat || Math.max(1, Math.round(h / 3.6)), rows = Array.from({ length: nk }, (_, i) => [0.8 + (i * (h - 1)) / nk + 0.9, 0.8 + ((i + 1) * (h - 1)) / nk - 0.5]);
  k.block(-L / 2, L / 2, -W / 2, W / 2, h, { WALL: k.K(...duvar), BASE: k.K(duvar[0] * 0.86, duvar[1] * 0.86, duvar[2] * 0.86), TRIM: k.K(Math.min(255, duvar[0] * 1.05), Math.min(255, duvar[1] * 1.05), Math.min(255, duvar[2] * 1.05)), GLASS: k.K(70, 84, 100), ROOF: k.K(...catiR) }, { rows, roof: cati, rise, sk: -7 }); };
// Kule (modern): TV kulesi / gökdelen. p: h, r, tip 'tv' | 'cam'
KUR.kuleM = (P, q) => { const { h = 200, r = 14, tip = 'tv' } = q, k = P('govde'), g = k.K(214, 218, 222), cam = k.K(96, 132, 160);
  if (tip === 'tv') { k.frustum(0, 0, r, B, r * 0.45, h * 0.5, g); k.cyl(0, 0, r * 0.45, h * 0.5, h * 0.62, g, 12); k.cyl(0, 0, r * 0.95, h * 0.62, h * 0.72, cam, 14, g, k.K(80, 112, 138)); k.cyl(0, 0, r * 0.4, h * 0.72, h * 0.86, g, 10, g); k.cyl(0, 0, 1.1, h * 0.86, h, k.K(190, 60, 50), 6, g); }
  else { k.box(-r, r, B, h, -r * 0.7, r * 0.7, cam, 'b'); k.box(-r - 0.4, r + 0.4, h, h + 1.2, -r * 0.7 - 0.4, r * 0.7 + 0.4, g, ''); for (let i = 1; i < Math.floor(h / 12); i++) k.box(-r - 0.1, r + 0.1, i * 12, i * 12 + 0.6, -r * 0.7 - 0.1, r * 0.7 + 0.1, g, 'bt'); } };
// Oval stadyum (eski İnönü Stadı gibi): tribün halkası + saha
KUR.stad = (P, q) => { const { a = 110, b = 80, d = 26, h = 16 } = q, k = P('govde'), g = k.K(206, 204, 198), n = 28; k.cyl(0, 0, a - d, B, 0.3, k.K(120, 164, 96), 24, k.K(112, 160, 90), null, b - d);
  for (let i = 0; i < n; i++) { const t0 = (2 * Math.PI * i) / n, t1 = (2 * Math.PI * (i + 1)) / n, m = (t0 + t1) / 2, Q = (f, t) => [(a - d * (1 - f)) * Math.cos(t), (b - d * (1 - f)) * Math.sin(t)];
    for (let s = 0; s < 4; s++) { const f0 = s / 4, f1 = (s + 1) / 4, y = 1 + h * f1, p0 = Q(f0, t0), p1 = Q(f0, t1), q0 = Q(f1, t0), q1 = Q(f1, t1); k.quad([p0[0], s ? 1 + h * f0 : 0.3, p0[1]], [p1[0], s ? 1 + h * f0 : 0.3, p1[1]], [p1[0], y, p1[1]], [p0[0], y, p0[1]], k.K(190, 188, 182), [-Math.cos(m), 0, -Math.sin(m)]); k.quad([p0[0], y, p0[1]], [p1[0], y, p1[1]], [q1[0], y, q1[1]], [q0[0], y, q0[1]], g, [0, 1, 0]); }
    const o0 = Q(1, t0), o1 = Q(1, t1); k.quad([o0[0], B, o0[1]], [o1[0], B, o1[1]], [o1[0], 1 + h + 1.5, o1[1]], [o0[0], 1 + h + 1.5, o0[1]], k.K(224, 220, 210), [Math.cos(m), 0, Math.sin(m)]); } };
// Yedikule: kapalı sur halkası + kuleler (dünya koordinatı). p.pts: köşeler, p.kule: [[x, z, r, h, çatılı]]
KUR.yedikule = (P, q, ctx) => { const k = P('govde'), c = pal53(k), Y = ctx.Y, pts = q.pts;
  KUR.sur(() => k, { hat: [[...pts, pts[0]]], h: q.h || 11, w: 3.2, kuleAra: 0, tas: [208, 196, 170] }, ctx);
  for (const [x, z, r, h, cati] of q.kule) { const g = Y(x, z); k.cyl(x, z, r, g - 6, g + h, k.K(208, 196, 170), 14); k.cyl(x, z, r + 0.5, g + h, g + h + 1.4, c.STONE, 14, c.STONE); if (cati) cone(k, x, z, r + 0.7, g + h + 1.4, r * 1.05, c.LEAD, 14); } };
// Haliç zinciri: kütükler üstünde yüzen zincir (dünya koordinatı; p.a, p.b)
KUR.zincir = (P, q) => { const k = P('govde'), c = pal53(k), { a, b } = q, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 9); for (let i = 0; i <= n; i++) { const x = a[0] + ((b[0] - a[0]) * i) / n, z = a[1] + ((b[1] - a[1]) * i) / n; k.box(x - 2.2, x + 2.2, -0.3, 0.6, z - 0.9, z + 0.9, i % 2 ? c.WOOD : c.DARK, 'b'); } };
// Mendirek / dalgakıran: taş set (dünya; p.hat)
KUR.mendirek = (P, q, ctx) => KUR.rihtim(P, { hat: q.hat, w: q.w || 10, y: q.y || 2.2 }, ctx);
