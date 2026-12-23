// Anıt yapılar için ortak parçalar (kit.js üstüne): kurşun kubbe ve yarım kubbe, pencereli kasnak, ağırlık kulesi, minare, alem, revak, kesme taş ve moloz duvar.
// Biçim ve renkler Doğancan'ın fotoğraflarına bakılarak ayarlandı (fotoğraflar siteye konmaz). Renk: K(r,g,b) ekran rengi. Yerel eksen (u, y, v).
export function renkler(K) {
  return {
    TAS: K(225, 219, 206), TAS2: K(206, 199, 185), SIL: K(238, 233, 222), KOYU: K(150, 144, 132), CAM: K(84, 88, 94), KAFES: K(126, 132, 138), GOLGE: K(58, 58, 62),
    KURSUN: K(170, 175, 181), KURSUN2: K(153, 158, 165), KULAH: K(106, 112, 122), KULAH2: K(92, 98, 109), ALTIN: K(214, 168, 62), KIRMIZI: K(168, 104, 88), MERMER: K(232, 229, 222),
  };
}
export function usta(T, tohum = 7) {
  const { K, quad, tri, wq, FP, archPane, archFill, box } = T, C = renkler(K), PI = Math.PI;
  let s = tohum * 9301 + 49297; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }, ton = (k, f) => [k[0] * f, k[1] * f, k[2] * f];
  // döndürülmüş yüzey: P = [[yarıçap, y, renk?], …] alttan üste; k2 verilirse dilimler iki tonludur (kurşun dikişi, yivli gövde)
  const torna = (u, v, P, k, n = 12, o = {}) => {
    const { a0 = 0, a1 = 2 * PI, k2 = null, oyn = 0 } = o;
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, m = (a + b) / 2, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cm = Math.cos(m), sm = Math.sin(m);
      for (let j = 0; j + 1 < P.length; j++) {
        const [r0, y0, c0] = P[j], [r1, y1] = P[j + 1], dy = y1 - y0, dr = r1 - r0; let c = c0 || (k2 && i % 2 ? k2 : k); if (oyn) c = ton(c, 1 - oyn / 2 + oyn * rnd());
        quad([u + r0 * ca, y0, v + r0 * sa], [u + r0 * cb, y0, v + r0 * sb], [u + r1 * cb, y1, v + r1 * sb], [u + r1 * ca, y1, v + r1 * sa], c, [dy * cm, -dr, dy * sm]);
      }
    }
  };
  const alem = (u, v, y, h, k = C.ALTIN) => torna(u, v, [[0.13, 0], [0.34, 0.1], [0.14, 0.2], [0.28, 0.32], [0.1, 0.44], [0.2, 0.55], [0.06, 0.66], [0.03, 1]].map(([r, t]) => [r * h * 0.34, y + t * h]), k, 6);
  const yay = (r, y, sy, m, a0 = 0) => { const P = []; for (let j = 0; j <= m; j++) { const t = a0 + ((PI / 2 - a0) * j) / m; P.push([Math.max(0.001, r * Math.cos(t)), y + r * sy * Math.sin(t)]); } return P; };
  // kubbe: kurşun dilimler, etekte küçük saçak
  const kubbe = (u, v, r, y, o = {}) => { const { n = 20, m = 5, sy = 0.62, k = C.KURSUN, k2 = C.KURSUN2, al = 0, sac = 0.25, a0 = 0, a1 } = o; torna(u, v, [[r + sac, y - 0.22], [r + sac, y + 0.05], ...yay(r, y + 0.05, sy, m)], k, n, { k2, a0, a1: a1 ?? a0 + 2 * PI }); if (al) alem(u, v, y + r * sy - 0.1, al, o.ka); };
  // yarım kubbe: yon = dışarı baktığı açı (yerel u ekseninden)
  const yarim = (u, v, r, y, yon, o = {}) => kubbe(u, v, r, y, { n: 12, m: 4, ...o, al: 0, a0: yon - PI / 2, a1: yon + PI / 2 });
  // kasnak: n yüzlü, her yüzde kemerli pencere; pay: yüzler arasında payanda
  const kasnak = (u, v, r, y0, y1, n, o = {}) => {
    const { a0 = 0, a1 = 2 * PI, hw = 0.55, yp = y0 + (y1 - y0) * 0.2, ys = y0 + (y1 - y0) * 0.62, k = C.TAS, kp = C.KAFES, pay = 0, kc = null, bos = 0, sil = 0.25 } = o;
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, m = (a + b) / 2, A = [u + r * Math.cos(a), v + r * Math.sin(a)], L = 2 * r * Math.sin((b - a) / 2), f = { o: A, d: [-Math.sin(m), Math.cos(m)], n: [Math.cos(m), Math.sin(m)], L };
      wq(f, 0, L, y0, y1, 0, k); if (hw && !(bos && i % bos === 0)) { const h = Math.min(hw, L * 0.4); if (kc) archPane(f, L / 2, h + 0.22, yp - 0.15, ys, kc, 0.05, 6); archPane(f, L / 2, h, yp, ys, kp, 0.1, 6); }
      if (pay) { const c = Math.cos(a), t = Math.sin(a), q = { o: [A[0] + t * 0.35, A[1] - c * 0.35], d: [-t, c], n: [c, t] }; T.band(q, 0, 0.7, y0, y1 - 0.25, pay, o.kpay || k); }
    }
    if (sil) torna(u, v, [[r, y1 - 0.5], [r + sil, y1 - 0.25], [r + sil, y1], [r - 0.6, y1 + 0.02]], C.SIL, n, { a0, a1 });
  };
  // ağırlık kulesi: çokgen gövde, silme, dilimli kubbecik, alem
  const kulecik = (u, v, r, y0, y1, o = {}) => { const { n = 8, k = C.TAS, sy = 0.7, al = 1.6 } = o, ph = PI / n; torna(u, v, [[r, y0], [r, y1 - 0.5], [r + 0.22, y1 - 0.3], [r + 0.22, y1]], k, n, { a0: ph, a1: ph + 2 * PI }); kubbe(u, v, r, y1, { n: n * 2, m: 4, sy, al, sac: 0.1 }); };
  // minare: kare kürsü, pabuç, yivli gövde, mukarnaslı şerefeler, kurşun külah, alem. ser: şerefe yükseklikleri; y1: külah tepesi (alemsiz)
  const minare = (u, v, y0, y1, o = {}) => {
    const { r = 1.8, ser = [], kur = 9, sk = 6, n = 16, k = C.TAS, k2 = C.TAS2, kul = r * 6.2, ku = C.KULAH, ku2 = C.KULAH2, al = 2.6, kn = 8 } = o, a = r * 1.35, yk = y0 + kur;
    torna(u, v, [[a, y0 - sk], [a, yk - 1], [a + 0.25, yk - 0.8], [a + 0.25, yk - 0.3], [r * 1.02, yk + r * 1.5]], k, kn, { a0: PI / kn, a1: PI / kn + 2 * PI });
    const P = [[r, yk + r * 1.4]]; ser.forEach((y, i) => { const q = r * (1 - 0.07 * i), w = q * 1.62; P.push([q, y - q * 1.25], [q * 1.22, y - q * 0.8, k2], [q * 1.4, y - q * 0.4, k2], [w, y - 0.1], [w, y + 1.05], [w - 0.18, y + 1.05], [w - 0.18, y + 0.1], [q * 0.92, y + 0.1]); });
    const re = r * (1 - 0.07 * ser.length), yt = y1 - kul; P.push([re, yt - 0.6], [re * 1.16, yt - 0.35], [re * 1.16, yt]); torna(u, v, P, k, n, { k2: ton(k, 0.93) });
    torna(u, v, [[re * 1.2, yt - 0.05], [re * 1.2, yt + 0.1], [re * 0.52, yt + kul * 0.55], [0.06, y1]], ku, n >> 1, { k2: ku2 }); if (al) alem(u, v, y1 - 0.15, al, o.ka);
  };
  // iki renkli (kırmızı-beyaz) kemer taşları
  const kemerTasi = (f, sc, hw, ys, t, o = {}) => { const { w = 0.5, n = 11, ka = C.MERMER, kb = C.KIRMIZI, p = 0.35 } = o, q = (i, R) => { const a = (PI * i) / n; return FP(f, sc - Math.cos(a) * R, ys + Math.sin(a) * R * (1 + p * 0.35), t); }; for (let i = 0; i < n; i++) quad(q(i, hw), q(i + 1, hw), q(i + 1, hw + w), q(i, hw + w), i % 2 ? ka : kb, [f.n[0], 0, f.n[1]]); };
  // kesme taş duvar: sıra sıra ton farkı (en: taş öbeği eni, boy: sıra yüksekliği)
  const tas = (f, s0, s1, y0, y1, k, o = {}) => {
    const { en = 8, boy = 3, oyn = 0.07, t = 0 } = o, nx = Math.max(1, Math.round((s1 - s0) / en)), ny = Math.max(1, Math.round((y1 - y0) / boy));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) wq(f, s0 + ((s1 - s0) * i) / nx, s0 + ((s1 - s0) * (i + 1)) / nx, y0 + ((y1 - y0) * j) / ny, y0 + ((y1 - y0) * (j + 1)) / ny, t, ton(k, 1 - oyn / 2 + oyn * rnd()));
  };
  // pencere dizisi: [s0, s1] arasında n kemerli pencere (söveli)
  const pencere = (f, s0, s1, n, hw, y0, ys, o = {}) => { const { k = C.CAM, ks = C.SIL, p = 0.4, t = 0.06, sv = 0.22 } = o; for (let i = 0; i < n; i++) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n; if (sv) archPane(f, c, hw + sv, y0 - sv, ys, ks, t, 6, p); archPane(f, c, hw, y0, ys, k, t + 0.06, 6, p); } };
  const dikme = (f, s0, s1, n, hw, y0, y1, o = {}) => { const { k = C.CAM, ks = C.SIL, t = 0.06, sv = 0.2 } = o; for (let i = 0; i < n; i++) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n; if (sv) wq(f, c - hw - sv, c + hw + sv, y0 - sv, y1 + sv, t, ks); wq(f, c - hw, c + hw, y0, y1, t + 0.06, k); } };
  // açık revak: f önündeki kemer dizisi (n göz), sütunlar; arkası gerçekten boştur
  const revak = (f, s0, s1, n, o = {}) => {
    const { y0 = 0, ys = 5.2, yt = 9, r = 0.34, k = C.MERMER, kn = 8, iki = true, p = 0.35, kg = C.GOLGE, der = 0 } = o, B = (s1 - s0) / n, hw = B / 2 - r * 0.9;
    for (let i = 0; i < n; i++) { const c = s0 + (i + 0.5) * B; archFill(f, c, hw, ys, yt, k, 0, 8, p); wq(f, c - B / 2, c - hw, ys, yt, 0, k); wq(f, c + hw, c + B / 2, ys, yt, 0, k); if (iki) kemerTasi(f, c, hw, ys, 0.06, { n: 9, w: 0.45, p }); }
    for (let i = 0; i <= n; i++) { const q = FP(f, s0 + i * B, 0, -r); torna(q[0], q[2], [[r * 1.3, y0], [r * 1.3, y0 + 0.4], [r, y0 + 0.6], [r, ys - 0.8], [r * 1.5, ys - 0.2], [r * 1.5, ys]], k, kn); }
  };
  return { ...T, C, rnd, ton, torna, alem, yay, kubbe, yarim, kasnak, kulecik, minare, kemerTasi, tas, pencere, dikme, revak };
}

// Revaklı, kubbeli avlu (şadırvanlı). [u0,u1]×[v0,v1] dış ölçü, girişi v0 yüzünde; v1 yüzü camiye bitişik (son cemaat yeri: ys yüksek)
export function avlu(U, o) {
  const { C, box, faces, wq, band, tas, pencere, dikme, revak, kubbe, torna, archPane, quad, kulecik } = U, { u0, u1, v0, v1, h = 10.5, d = 7, nu = 7, nv = 7, sk = 6, k = C.TAS, son = 2, kapi = 6, sad = 4.2, sadY = 5.6 } = o;
  const F = faces(u0, u1, v0, v1); // 0:+v 1:-v 2:+u 3:-u
  for (const i of [1, 2, 3]) { const f = F[i]; wq(f, 0, f.L, -sk, 0.6, 0.25, C.TAS2); tas(f, 0, f.L, 0.6, h, k); band(f, 0, f.L, h - 0.6, h, 0.35, C.SIL); const n = Math.round(f.L / 5.2); dikme(f, 1, f.L - 1, n, 0.7, 1.9, 4, { k: C.GOLGE }); pencere(f, 1, f.L - 1, n, 0.55, 5.9, 7.1); }
  // iç yüzler, çatı ve kubbeler
  const I = [[{ o: [u0 + d, v0 + d], d: [1, 0], n: [0, 1] }, u1 - u0 - 2 * d, nu, 0], [{ o: [u0 + d, v0 + d], d: [0, 1], n: [1, 0] }, v1 - v0 - 2 * d, nv, 0], [{ o: [u1 - d, v0 + d], d: [0, 1], n: [-1, 0] }, v1 - v0 - 2 * d, nv, 0], [{ o: [u0 + d, v1 - d], d: [1, 0], n: [0, -1] }, u1 - u0 - 2 * d, nu, son]];
  for (const [f, L, n, e] of I) { const y = h + e; wq(f, -d, L + d, 0, y, -d + 0.4, C.TAS2); revak(f, 0, L, n, { ys: 5.4 + e, yt: y, k: C.MERMER }); band(f, 0, L, y - 0.35, y, 0.25, C.SIL);
    const q = (s, t, yy) => U.FP(f, s, yy, t); quad(q(-d, 0, y), q(L + d, 0, y), q(L + d, -d, y), q(-d, -d, y), C.KURSUN2, [0, 1, 0]); if (e) for (const s of [-d, L + d]) { const a = q(s, 0, h), b = q(s, -d, h), c = q(s, -d, y), g = q(s, 0, y); quad(a, b, c, g, C.TAS, [s < 0 ? -f.d[0] : f.d[0], 0, s < 0 ? -f.d[1] : f.d[1]]); }
    const B = L / n, r = Math.min(B, d) / 2 * 0.92; for (let i = 0; i < n; i++) { const p = q((i + 0.5) * B, -d / 2, 0), orta = e && i === (n - 1) / 2; if (orta) { box(p[0] - B * 0.55, p[0] + B * 0.55, y, y + 1.6, p[2] - d / 2 - 0.05, p[2] + d / 2, C.TAS, 'b'); wq({ o: [p[0] - 2.4, p[2] - d / 2 - 0.05], d: [1, 0], n: [0, -1] }, 0, 4.8, y - 1.5, y - 0.2, 0.12, U.K(30, 74, 58)); } torna(p[0], p[2], [[r + 0.15, y + (orta ? 1.6 : 0)], [r + 0.15, y + (orta ? 2 : 0.5)]], C.TAS, 12); kubbe(p[0], p[2], r, y + (orta ? 2 : 0.5), { n: 12, m: 3, sy: 0.62, al: 1, ka: C.MERMER }); } }
  for (const [u, v] of [[u0, v0], [u1 - d, v0], [u0, v1 - d], [u1 - d, v1 - d]]) { const e = v > v0 ? son : 0; torna(u + d / 2, v + d / 2, [[d * 0.44, h + e], [d * 0.44, h + e + 0.5]], C.TAS, 12); kubbe(u + d / 2, v + d / 2, d * 0.43, h + e + 0.5, { n: 12, m: 3, al: 1, ka: C.MERMER }); }
  box(u0 + d, u1 - d, -0.4, 0.12, v0 + d, v1 - d, C.SIL, 'b');
  // taç kapı
  if (kapi) { const c = (u0 + u1) / 2, w = kapi / 2, y = h + 4.2, f = { o: [c - w, v0 - 1.6], d: [1, 0], n: [0, -1] }; box(c - w, c + w, -sk, y, v0 - 1.6, v0 + d * 0.6, C.SIL, 'b'); archPane(f, w, w * 0.66, 0, y * 0.55, C.TAS2, 0.06, 10, 1.6); archPane(f, w, w * 0.44, 0, y * 0.3, C.GOLGE, 0.12, 8, 0.6); wq(f, w - w * 0.5, w + w * 0.5, y * 0.46, y * 0.52, 0.14, U.K(40, 84, 66)); band(f, -0.2, kapi + 0.2, y - 0.7, y, 0.3, C.MERMER); torna(c, v0 + 0.6, [[w * 0.6, y], [w * 0.6, y + 1.2]], C.TAS, 12); kubbe(c, v0 + 0.6, w * 0.62, y + 1.2, { n: 12, m: 4, al: 1.6 }); for (let i = 0; i < 6; i++) box(c - w - 1 - i * 0.35, c + w + 1 + i * 0.35, -sk, 0.1 - i * 0.3, v0 - 1.6 - (i + 1) * 0.5, v0 - 1.6, C.TAS2, 'b'); }
  // şadırvan
  if (sad) { const c = (u0 + u1) / 2, v = (v0 + v1) / 2 + (o.sadV || 0), n = 6; for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2, L = 2 * sad * Math.sin(Math.PI / n); revak({ o: [c + sad * Math.cos(a), v + sad * Math.sin(a)], d: [-Math.sin(m), Math.cos(m)], n: [Math.cos(m), Math.sin(m)] }, 0, L, 1, { ys: sadY - 2.6, yt: sadY, r: 0.26, k: C.MERMER, iki: false }); } torna(c, v, [[sad + 0.4, sadY - 0.1], [sad + 0.4, sadY + 0.2], [sad * 0.8, sadY + 0.7]], C.SIL, 6); kubbe(c, v, sad * 0.82, sadY + 0.6, { n: 16, m: 4, sy: 0.7, al: 1.4 }); torna(c, v, [[sad * 0.55, 0], [sad * 0.55, 1.6], [0.01, 1.6]], C.TAS2, 6); }
}
