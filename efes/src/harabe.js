// Harabe kiti: yapi.js kalıpları aynı parçaları (duvar, sütun, çatı…) buraya çizer, buradan yıkıntı olarak çıkar.
// Duvarlar kısa parçalara bölünür ve her parça ayrı yükseklikte biter (taş sırası basamaklı, içi dolu); sütunların kimi ayakta, kimi kırık, kimi yalnız kaide;
// üst kat ve çatı düşer, büyük kütlelerin yalnız duvarları kalır, döşeme yer yer eksilir, dibe taş blok ve sütun tamburu saçılır.
// o: { lv: ayakta kalan oran, s: durum (h | r | z), sut: tam boy ayakta duran sütun oranı, H: yapının yüksekliği, Y(x,z): arazi, hash2, dunya, kademe: oturma sırası mı, bugun: kazılmış kalıntı }
import { DT, kolon } from './detay.js?v=2';
export function harabeKit(kit, F, o) {
  const ink = DT > 1 ? 0.52 : DT ? 0.8 : 1, hb = {};                       // ink: yakın planda parça boyu küçülür
  const { lv, s, H, Y, hash2, dunya = false, kademe = false, bugun = false, az = false } = o, sag = s !== 'z' && lv >= 0.5, z = s === 'z';
  const lin = (v) => Math.pow(v / 255, 2.2), GRI = [lin(186), lin(172), lin(146)], TOPRAK = [lin(196), lin(170), lin(126)], CIM = [lin(140), lin(156), lin(92)], yip = sag ? 0.08 : z ? 0.3 : 0.2;
  const cl = (v, a, b) => Math.min(b, Math.max(a, v)), W = (u, v) => [F.ox + F.ux * u - F.uz * v, F.oz + F.uz * u + F.ux * v], ort = (a, b, t) => a + (b - a) * t;
  const vn = (x, y, q) => { const a = Math.floor(x / q), b = Math.floor(y / q), u = x / q - a, v = y / q - b, f = (t) => t * t * (3 - 2 * t); return ort(ort(hash2(a, b), hash2(a + 1, b), f(u)), ort(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  const gur = (x, y, q = 8) => cl((0.62 * vn(x, y, q) + 0.38 * vn(x + 51, y - 17, q * 0.32) - 0.2) / 0.6, 0, 1), hs = (u, v, n = 0) => { const [x, y] = W(u, v); return hash2(Math.floor(x * 3.1) + n * 71, Math.floor(y * 3.1) - n * 37); };
  const taban = (u, v) => { if (!dunya) return 0; const [x, y] = W(u, v); return Y(x, y) - F.y0; };
  const yer = (u, v) => { const [x, y] = W(u, v); return Y(x, y) - F.y0; };
  // o noktada yıkıntının tepesi (yerel y); taş sırası yüksekliğine yuvarlanır
  const yolda = o.yolda ? (u, v) => { const [x, y] = W(u, v); return o.yolda(x, y); } : () => false;
  const kes = (u, v) => { if (o.duz) return H * lv; const [x, y] = W(u, v), n = gur(x, y), h = z ? 0.16 + 0.42 * n : H * lv * (sag ? 0.45 + 1.15 * n : 0.18 + 1.55 * n * n + 0.35 * n); return taban(u, v) + Math.max(z ? 0.16 : 0.3, Math.floor(h / 0.5) * 0.5 + 0.1 * hs(u, v)); };
  const ton = (c, u, v, k = 1) => { const t = (0.9 + 0.2 * hs(u, v, 3)) * k, y = c[0] > c[1] * 1.9 && !sag ? yip + 0.2 : yip; return [ort(c[0], GRI[0], y) * t, ort(c[1], GRI[1], y) * t, ort(c[2], GRI[2], y) * t]; };
  const karis = (c, d, t) => [ort(c[0], d[0], t), ort(c[1], d[1], t), ort(c[2], d[2], t)];
  const moloz = [];
  const blokTas = (u, v, c, boy = 1) => { if (yolda(u, v)) return; const a = hs(u, v, 5) * 3.14, w = (0.35 + 0.45 * hs(u, v, 6)) * boy, d = w * (0.5 + 0.4 * hs(u, v, 7)), h = w * (0.7 + 0.5 * hs(u, v, 8)), y = yer(u, v), ca = Math.cos(a), sa = Math.sin(a), P = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([p, q]) => [u + p * ca - q * sa, v + p * sa + q * ca]), e = 0.12 * w;
    for (let i = 0; i < 4; i++) { const A = P[i], B = P[(i + 1) % 4]; kit.quad([A[0], y - 0.3, A[1]], [B[0], y - 0.3, B[1]], [B[0], y + h + (i > 1 ? e : 0), B[1]], [A[0], y + h + (i === 0 || i === 3 ? 0 : e), A[1]], c, [(A[0] + B[0]) / 2 - u, 0, (A[1] + B[1]) / 2 - v]); } kit.quad([P[0][0], y + h, P[0][1]], [P[1][0], y + h + e, P[1][1]], [P[2][0], y + h + e, P[2][1]], [P[3][0], y + h, P[3][1]], karis(c, [1, 1, 1], 0.12), [0, 1, 0]); };
  // yere devrilmiş sütun: aralıklı tamburlar
  const devrik = (u, v, r, boy, c) => { if (yolda(u, v)) return; const a = hs(u, v, 11) * 6.283, du = Math.cos(a), dv = Math.sin(a), n = Math.max(1, Math.min(4, Math.round(boy / 1.7))); let t = r + 0.8;
    for (let q = 0; q < n; q++) { const L = 1.1 + 0.6 * hs(u + q, v, 12), sap = (hs(u, v + q, 13) - 0.5) * 0.5, a1 = [u + du * t - dv * sap, v + dv * t + du * sap], a2 = [a1[0] + du * L, a1[1] + dv * L], y = yer((a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2) + r * 0.82, S = 6; t += L + 0.25 + 0.5 * hs(u, v + q, 14);
      const nk = (p, i) => { const b = (6.2832 * i) / S; return [p[0] - dv * Math.cos(b) * r, y + Math.sin(b) * r, p[1] + du * Math.cos(b) * r]; };
      for (let i = 0; i < S; i++) { const m = (6.2832 * (i + 0.5)) / S; kit.quad(nk(a1, i), nk(a2, i), nk(a2, i + 1), nk(a1, i + 1), c, [-dv * Math.cos(m), Math.sin(m), du * Math.cos(m)]); for (const [p, g] of [[a1, -1], [a2, 1]]) kit.tri([p[0], y, p[1]], nk(p, i), nk(p, i + 1), c, [du * g, 0, dv * g]); } } };
  const izK = new Map(), dolu = (u, v, a, b) => { const l = izK.get(Math.floor(u / 8) * 1009 + Math.floor(v / 8)); return !!l && l.some((e) => u > e[0] - 0.05 && u < e[1] + 0.05 && v > e[2] - 0.05 && v < e[3] + 0.05 && e[4] <= a + 0.05 && e[5] >= b); };      // çizilen duvar parçaları: pencere yalnız duvarı duran yere
  const kutu = (u0, u1, y0, y1, v0, v1, c) => { for (let i = Math.floor(u0 / 8); i <= Math.floor(u1 / 8); i++) for (let j = Math.floor(v0 / 8); j <= Math.floor(v1 / 8); j++) { const q = i * 1009 + j; (izK.get(q) || izK.set(q, []).get(q)).push([u0, u1, v0, v1, y0, y1]); } const um = (u0 + u1) / 2, vm = (v0 + v1) / 2, d = ton(c, um, vm); kit.box(u0, u1, y0, y1, v0, v1, d, 'bt'); kit.quad([u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1], karis(d, bugun && !sag ? (hs(um, vm, 4) < 0.4 ? CIM : TOPRAK) : [0.8, 0.76, 0.68], sag ? 0.1 : 0.3), [0, 1, 0]); };
  // uzun ince kutu → parça parça duvar
  function duvar(u0, u1, y0, y1, v0, v1, c, carpan = 1) { const boyu = u1 - u0 >= v1 - v0, a0 = boyu ? u0 : v0, a1 = boyu ? u1 : v1, L = a1 - a0, n = cl(Math.round(L / ((az ? 3.4 : 2.1) * ink)), 1, 320), um = (u0 + u1) / 2, vm = (v0 + v1) / 2; let bas = a0, onc = null;
    const yaz = (p, q, t) => { if (t === null) return; if (boyu) kutu(p, q, y0, t, v0, v1, c); else kutu(u0, u1, y0, t, p, q, c); };
    for (let i = 0; i < n; i++) { const m = a0 + (L * (i + 0.5)) / n, uu = boyu ? m : um, vv = boyu ? vm : m, b = taban(uu, vv); let t = Math.min(y1, b + (kes(uu, vv) - b) * carpan); if (t < Math.max(y0, b) + 0.1 || yolda(uu, vv)) t = null;
      if (t !== onc) { if (i) yaz(bas, a0 + (L * i) / n, onc); bas = a0 + (L * i) / n; onc = t; }
      const eksik = y1 - (t ?? b); if (!z && eksik > 1.2 && hs(uu, vv, 1) < (sag ? 0.1 : 0.24) * (az ? 0.6 : 1)) { const e = (hs(uu, vv, 2) < 0.5 ? -1 : 1) * (0.9 + 2.6 * hs(uu, vv, 9) + (boyu ? v1 - v0 : u1 - u0) / 2); moloz.push([boyu ? uu : um + e, boyu ? vm + e : vv, ton(c, uu, vv, 1.04), 1]); } }
    yaz(bas, a1, onc); }
  // geniş döşeme: yer yer eksik
  function zemin(u0, u1, y, v0, v1, c) { const al = (u1 - u0) * (v1 - v0), h = Math.max(3 * ink, Math.sqrt(al / (az ? 200 : 420)) * ink), nu = Math.max(1, Math.round((u1 - u0) / h)), nv = Math.max(1, Math.round((v1 - v0) / h)), pay = (sag ? 0.93 : z ? 0.24 : 0.5) * (sag ? 1 : hb.gom ?? 1);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = ort(u0, u1, i / nu), b = ort(u0, u1, (i + 1) / nu), p = ort(v0, v1, j / nv), q = ort(v0, v1, (j + 1) / nv), um = (a + b) / 2, vm = (p + q) / 2, [x, yy] = W(um, vm), n = 0.75 * gur(x, yy, 13) + 0.25 * hs(um, vm, 15), yk = yer(um, vm); if (yolda(um, vm)) continue; if (!bugun && yk > y + 0.15) continue;      // toprak altında kalan döşeme görünmez; kazılmış alanda toprağın eğimini izler
      if (yk < y - 0.7) { if (!z && !(hb.gom && n > pay)) kutu(a, b, yk - 0.8, y, p, q, c); continue; } if (n > pay) continue;      // yamacın aşağı yanında döşemenin altı dolu
      const e = (u, v) => Math.max(y, yer(u, v) + 0.1), duz_ = yk < y - 0.4; kit.quad([a, duz_ ? y : e(a, p), p], [b, duz_ ? y : e(b, p), p], [b, duz_ ? y : e(b, q), q], [a, duz_ ? y : e(a, q), q], karis(ton(c, um, vm), TOPRAK, sag ? 0.05 : 0.18 + 0.5 * n), [0, 1, 0]); } }
  // alçak geniş kütle (podyum): kenarları kırık hücreler
  function podyum(u0, u1, y0, y1, v0, v1, c) { const al = (u1 - u0) * (v1 - v0), h = Math.max(2.6 * ink, Math.sqrt(al / (az ? 80 : 150)) * ink), nu = Math.max(1, Math.round((u1 - u0) / h)), nv = Math.max(1, Math.round((v1 - v0) / h)), b0 = taban((u0 + u1) / 2, (v0 + v1) / 2);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = ort(u0, u1, i / nu), b = ort(u0, u1, (i + 1) / nu), p = ort(v0, v1, j / nv), q = ort(v0, v1, (j + 1) / nv), um = (a + b) / 2, vm = (p + q) / 2, [x, yy] = W(um, vm), n = gur(x, yy, 10), kn = i === 0 || j === 0 || i === nu - 1 || j === nv - 1; let k = sag ? (n < 0.86 ? 1 : 0.6) : z ? (kn && n < 0.5 ? 0.3 : 0) : n < 0.42 ? 1 : n < (kn ? 0.8 : 0.6) ? 0.5 : 0;
      if (!k) continue; const t = b0 + (y1 - b0) * k; if (sag || !kn || (y1 - b0) * k < 0.5) { kutu(a, b, y0, t, p, q, c); continue; } kutu(a, b, y0, t - 0.12 * hs(um, vm, 17), p, q, c); } }
  // büyük kütle: sağlamsa üstü yer yer çökük, değilse yalnız çevre ve bölme duvarları
  function kutle(u0, u1, y0, y1, v0, v1, c) { const lu = u1 - u0, lw = v1 - v0, kisa = Math.min(lu, lw), b = taban((u0 + u1) / 2, (v0 + v1) / 2);
    if (sag) { const nu = cl(Math.round(lu / 6), 1, 26), nv = cl(Math.round(lw / 6), 1, 12); for (let j = 0; j < nv; j++) { const p = ort(v0, v1, j / nv), q = ort(v0, v1, (j + 1) / nv); let bas = 0, onc = null; for (let i = 0; i <= nu; i++) { let t = null; if (i < nu) { const um = ort(u0, u1, (i + 0.5) / nu), k = kes(um, (p + q) / 2); t = k >= y1 * 0.94 ? y1 : Math.max(b + (y1 - b) * 0.45, k); } if (i && (i === nu || t !== onc)) { kutu(ort(u0, u1, bas / nu), ort(u0, u1, i / nu), y0, onc, p, q, c); bas = i; } onc = t; } } return; }
    const t = cl(kisa * 0.07, 0.8, 2.2); duvar(u0, u1, y0, y1, v0, v0 + t, c); duvar(u0, u1, y0, y1, v1 - t, v1, c); duvar(u0, u0 + t, y0, y1, v0 + t, v1 - t, c); duvar(u1 - t, u1, y0, y1, v0 + t, v1 - t, c);
    if (kisa > 9) { const bol = (a0, a1) => { const n = Math.floor((a1 - a0) / cl(kisa * 0.62, 9, 22)); return Array.from({ length: Math.max(0, n - 1) }, (_, i) => a0 + ((a1 - a0) * (i + 1)) / n + (hs(a0 + i, a1, 16) - 0.5) * 2); };
      for (const u of bol(u0, u1)) duvar(u - t / 2, u + t / 2, y0, y1, v0 + t, v1 - t, c, 0.7); if (lw > 26 || lu > 26) for (const v of bol(v0, v1)) duvar(u0 + t, u1 - t, y0, y1, v - t / 2, v + t / 2, c, 0.6); }
    if (!z) zemin(u0 + t, u1 - t, b + 0.12, v0 + t, v1 - t, c); }

  function box(u0, u1, y0, y1, v0, v1, c) { if (u1 < u0) [u0, u1] = [u1, u0]; if (v1 < v0) [v0, v1] = [v1, v0]; if (y1 <= y0) return; const lu = u1 - u0, lw = v1 - v0, um = (u0 + u1) / 2, vm = (v0 + v1) / 2, b = taban(um, vm), kisa = Math.min(lu, lw), uzun = Math.max(lu, lw);
    if (y0 - b > 1.4) {                                                                 // üst parçalar (arşitrav, üst kat, attika): altı ayaktaysa kalır
      if (!sag) return; const n = cl(Math.round(uzun / 5), 1, 60), boyu = lu >= lw; for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, a = boyu ? [ort(u0, u1, p), ort(u0, u1, q), v0, v1] : [u0, u1, ort(v0, v1, p), ort(v0, v1, q)]; if (kes((a[0] + a[1]) / 2, (a[2] + a[3]) / 2) >= y0 + (y1 - y0) * 0.6) kit.box(a[0], a[1], y0, y1, a[2], a[3], ton(c, (a[0] + a[1]) / 2, (a[2] + a[3]) / 2), ''); } return; }
    if (y1 - b < 0.62 && kisa > 5) return zemin(u0, u1, y1, v0, v1, c);
    if (y1 - b < 3.4 && kisa > 5) return podyum(u0, u1, y0, y1, v0, v1, c);
    if (kisa <= 4.4) return duvar(u0, u1, y0, y1, v0, v1, c);
    kutle(u0, u1, y0, y1, v0, v1, c); }

  const kubbeVar = (u, v) => sag && hs(Math.round(u / 2) * 2, Math.round(v / 2) * 2, 21) < lv * 1.04;
  function cyl(uc, vc, r, y0, y1, c, seg = 12, cap = null) { const b = taban(uc, vc), h = y1 - y0;
    if (r < 1.3) {                                                                      // sütun
      if (yolda(uc, vc)) return;
      if (!sag && hb.gom && hs(uc, vc, 27) > hb.gom) return;                              // toprak altında kalmış
      if (y0 - b > 3.2) { if (sag && kes(uc, vc) >= y1 - 0.4) { if (DT && h > r * 5) kolon(kit, uc, vc, y0, h, r, ton(c, uc, vc), { duzen: hb.duzen }); else kit.cyl(uc, vc, r, y0, y1, ton(c, uc, vc), seg, cap); } return; }
      if (h < 1.2) { kit.cyl(uc, vc, r, y0, y1, ton(c, uc, vc), seg, cap); return; }
      const [x, y] = W(uc, vc), oran = o.sut ?? (z ? 0 : lv * 0.42), kume = 0.6 * gur(x + 300, y, 15) + 0.4 * hs(uc, vc, 22); let t = null, tam = sag ? kes(uc, vc) >= y1 - 0.6 : kume < oran * 1.15; const bas = Math.max(y0, b - 0.4);
      if (tam) t = y1; else { const q = hs(uc, vc, 23); if (z) t = q < 0.3 ? b + 0.35 : null; else if (q < 0.42) t = b + 0.5 + h * (0.12 + 0.5 * hs(uc, vc, 24)); else if (q < 0.72) t = b + 0.45; }
      if (t !== null && DT && h > r * 5) { kolon(kit, uc, vc, bas, y1 - bas, r, ton(c, uc, vc, 1.05), { duzen: hb.duzen, t: tam ? null : Math.max(t, bas + r * 1.3) }); if (hb.duzen !== 'dor') kit.box(uc - r * 1.4, uc + r * 1.4, bas - 0.5, bas, vc - r * 1.4, vc + r * 1.4, ton(c, uc, vc), 'b'); }
      else if (t !== null) { const d = ton(c, uc, vc, 1.05); kit.cyl(uc, vc, r, bas, t, d, az ? 5 : seg, tam ? cap : d); if (!az || tam) kit.box(uc - r * 1.4, uc + r * 1.4, bas - 0.3, Math.max(y0, b) + 0.22, vc - r * 1.4, vc + r * 1.4, d, 'b'); if (tam && !sag) kit.box(uc - r * 1.35, uc + r * 1.35, y1, y1 + r * 1.1, vc - r * 1.35, vc + r * 1.35, d, 'b'); }
      if (!tam && !z && hs(uc, vc, 25) < (sag ? 0.12 : 0.2) * (az ? 0.5 : 1)) moloz.push([uc, vc, ton(c, uc, vc, 1.06), 0, r, h]); return; }
    if (y0 - b > 1.4) { if (h < 4 ? kubbeVar(uc, vc) : sag && kes(uc, vc) >= y1 * 0.8) kit.cyl(uc, vc, r, y0, y1, ton(c, uc, vc), seg, cap); return; }
    if (y1 - b < 1.2) { kit.cyl(uc, vc, r, y0, y1, ton(c, uc, vc), seg, cap && ton(cap, uc, vc)); return; }
    const ic = Math.max(0.2, r - Math.min(1, r * 0.3)); for (let i = 0; i < seg; i++) { const a = (6.2832 * i) / seg, a2 = (6.2832 * (i + 1)) / seg, m = (a + a2) / 2, t = Math.min(y1, kes(uc + Math.cos(m) * r, vc + Math.sin(m) * r)), d = ton(c, uc + Math.cos(m) * r, vc + Math.sin(m) * r), q = (rr, w, y) => [uc + rr * Math.cos(w), y, vc + rr * Math.sin(w)], n = [Math.cos(m), 0, Math.sin(m)];
      kit.quad(q(r, a, y0), q(r, a2, y0), q(r, a2, t), q(r, a, t), d, n); kit.quad(q(ic, a, y0), q(ic, a2, y0), q(ic, a2, t), q(ic, a, t), d, [-n[0], 0, -n[2]]); kit.quad(q(r, a, t), q(r, a2, t), q(ic, a2, t), q(ic, a, t), d, [0, 1, 0]); for (const w of [a, a2]) kit.quad(q(r, w, y0), q(ic, w, y0), q(ic, w, t), q(r, w, t), d, [-Math.sin(w) * (w === a ? 1 : -1), 0, Math.cos(w) * (w === a ? -1 : 1)]); } }
  function dome(uc, vc, r, y, c, seg, rings, sy, rv) { if (kubbeVar(uc, vc)) kit.dome(uc, vc, r, y, ton(c, uc, vc), seg, rings, sy, rv); }
  function frustum(uc, vc, r0, y0, r1, y1, c) { if (y0 - taban(uc, vc) < 1.4 || (sag && kes(uc, vc) >= y0 * 0.95)) kit.frustum(uc, vc, r0, y0, r1, y1, ton(c, uc, vc)); }
  function prism(P, y0, y1, c, cs = c) { const u = P.reduce((q, p) => q + p[0], 0) / P.length, v = P.reduce((q, p) => q + p[1], 0) / P.length, b = taban(u, v); if (y0 - b > 3.2 && !sag) return; const t = Math.min(y1, Math.max(kes(u, v), y0 + 0.6)); kit.prism(P, y0, t, ton(c, u, v), ton(cs, u, v)); }

  // serbest yüzler: çatılar düşer (sağlamda parça parça kalır), dik yüzler yıkıntı çizgisinden kesilir
  const kirp = (P, c, n) => { const V = P.map((p) => [p, kes(p[0], p[2])]), out = []; for (let i = 0; i < V.length; i++) { const [a, ka] = V[i], [b, kb] = V[(i + 1) % V.length], fa = ka - a[1], fb = kb - b[1]; if (fa >= 0) out.push(a); if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } } for (let i = 1; i + 1 < out.length; i++) kit.tri(out[0], out[i], out[i + 1], c, n); };
  const yuzNy = (a, b, c) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; return Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1); };
  function quad(a, b, c, d, col, n) { const um = (a[0] + b[0] + c[0] + d[0]) / 4, vm = (a[2] + b[2] + c[2] + d[2]) / 4, ym = (a[1] + b[1] + c[1] + d[1]) / 4, t = taban(um, vm), ny = yuzNy(a, b, c) || yuzNy(a, c, d);
    if (kademe) { const [x, y] = W(um, vm), g = (ym - t) / H, pay = lv * 1.22 - 0.42 * g * g; if (gur(x, y, 7) < pay) kit.quad(a, b, c, d, ton(col, Math.round(um / 3) * 3, Math.round(vm / 3) * 3), n); return; }
    if (ny > 0.15 && ym - t > 1.8) { if (!sag) return; const lu = Math.hypot(b[0] - a[0], b[2] - a[2]), lw = Math.hypot(d[0] - a[0], d[2] - a[2]), nu = cl(Math.round(lu / 4.5), 1, 60), nv = cl(Math.round(lw / 4.5), 1, 6), pt = (p, q) => [0, 1, 2].map((e) => ort(ort(a[e], b[e], p), ort(d[e], c[e], p), q)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const m = pt((i + 0.5) / nu, (j + 0.5) / nv); if (kes(m[0], m[2]) < m[1] * 0.9 || hs(m[0], m[2], 31) < 0.06) continue; kit.quad(pt(i / nu, j / nv), pt((i + 1) / nu, j / nv), pt((i + 1) / nu, (j + 1) / nv), pt(i / nu, (j + 1) / nv), ton(col, m[0], m[2]), n); } return; }
    if (ny > 0.6) { kit.quad(a, b, c, d, ton(col, um, vm), n); return; }
    kirp([a, b, c, d], ton(col, um, vm), n); }
  function tri(a, b, c, col, n) { const um = (a[0] + b[0] + c[0]) / 3, vm = (a[2] + b[2] + c[2]) / 3; if (Math.min(a[1], b[1], c[1]) - taban(um, vm) > 1.4) { if (sag && kes(um, vm) >= Math.min(a[1], b[1], c[1]) * 0.95) kit.tri(a, b, c, ton(col, um, vm), n); return; } kirp([a, b, c], ton(col, um, vm), n); }

  // kemerli duvar (kapı, su kemeri): kemerlerin kimi ayakta, ötekilerin yalnız ayakları
  function kemerli(asil, f, L, D, y0, yt, acik, c, cIc) { const O = [...acik].sort((p, q) => p.s - q.s), yp = (q) => [f.o[0] + f.d[0] * q, f.o[1] + f.d[1] * q], ay = []; let prev = 0; for (const a of O) { ay.push([prev, a.s - a.hw]); prev = a.s + a.hw; } ay.push([prev, L]);
    const dur = O.map((a) => { const [u, v] = yp(a.s); return sag ? kes(u, v) >= (yt - taban(u, v)) * 0.55 + taban(u, v) : hs(u, v, 41) < lv * 0.9; });
    O.forEach((a, i) => { if (!dur[i]) return; const s0 = (ay[i][0] + ay[i][1]) / 2, s1 = (ay[i + 1][0] + ay[i + 1][1]) / 2, sol = i && dur[i - 1] ? s0 : ay[i][0], sag_ = i + 1 < O.length && dur[i + 1] ? s1 : ay[i + 1][1], o0 = yp(sol), m = yp(a.s); asil(kit, { ...f, o: o0 }, sag_ - sol, D, y0, yt, [{ ...a, s: a.s - sol }], ton(c, m[0], m[1]), ton(cIc, m[0], m[1])); });
    ay.forEach(([p, q], i) => { if (q - p < 0.1 || (i && dur[i - 1]) || (i < O.length && dur[i])) return; const [u, v] = yp((p + q) / 2), t = Math.min(yt, kes(u, v)); if (z || t > taban(u, v) + 0.2) egikKutu(kit, f, p, q, y0, t, D, ton(c, u, v)); }); }

  // yukarıdaki parça (saçaklık…): altı ayakta olan bölümleri gerçek biçimiyle çizilir
  function parcali(u0, u1, y0, y1, v0, v1, ciz) { if (!sag && y0 - taban((u0 + u1) / 2, (v0 + v1) / 2) > 1.4) return; const boyu = u1 - u0 >= v1 - v0, L = boyu ? u1 - u0 : v1 - v0, n = cl(Math.round(L / 4), 1, 70); let bas = null; const yaz = (p, q) => (boyu ? ciz(ort(u0, u1, p), ort(u0, u1, q), v0, v1) : ciz(u0, u1, ort(v0, v1, p), ort(v0, v1, q)));
    for (let i = 0; i <= n; i++) { const m = (i + 0.5) / n, v = i < n && kes(boyu ? ort(u0, u1, m) : (u0 + u1) / 2, boyu ? (v0 + v1) / 2 : ort(v0, v1, m)) >= y0 + (y1 - y0) * 0.6; if (v && bas === null) bas = i; if (!v && bas !== null) { yaz(bas / n, i / n); bas = null; } } }
  // sonda: dökülen taşlar ve sütunlar (yalnız yere oturanlar)
  function bitir() { for (const m of moloz) { if (m[3]) blokTas(m[0], m[1], m[2]); else devrik(m[0], m[1], m[4], m[5] * 0.7, m[2]); } }
  Object.assign(hb, { dolu, parcali, H, duzen: 'kor', lv, s, sag, z, bugun, kes, ton, karis, taban, yer, W, gur, hs, kemerli, duvar, blokTas, devrik, CIM, TOPRAK, kit });
  return { ...kit, box, cyl, dome, frustum, prism, quad, tri, hb, bitir };
}
// duvar düzlemi f boyunca (p..q), içeri doğru D kalınlığında kutu
export function egikKutu(k, f, p, q, y0, y1, D, c, cUst = c) { const P = (s, t) => [f.o[0] + f.d[0] * s - f.n[0] * t, f.o[1] + f.d[1] * s - f.n[1] * t], A = P(p, 0), B = P(q, 0), C = P(q, D), E = P(p, D), y = (r, h) => [r[0], h, r[1]];
  for (const [a, b, n] of [[A, B, f.n], [B, C, f.d], [C, E, [-f.n[0], -f.n[1]]], [E, A, [-f.d[0], -f.d[1]]]]) k.quad(y(a, y0), y(b, y0), y(b, y1), y(a, y1), c, [n[0], 0, n[1]]); k.quad(y(A, y1), y(B, y1), y(C, y1), y(E, y1), cUst, [0, 1, 0]); }
