// Efes haritasının çevresi: bitki örtüsü, kent dışı yollar, yol boyu mezarlar, bugünkü otoparklar.
// Hepsi yıla göre görünür ya da gizlenir. main.js bağlamı (c) verir; guncelle(yil, kiyiDegisti) her yıl değişiminde çağrılır.
// Ağaçların yeri ve sayısı temsilîdir (belgeli değil): tepelerde orman ve maki, alçak yamaçlarda zeytinlik, dere boylarında kavak;
// bugünün ormanı, meyve bahçeleri ve mezarlıkları OpenStreetMap alanlarından gelir.

// Ağaç yoğunluğu, yıla göre (0–1). 0: tepeler, 1: kent çevresindeki yamaçlar, 2: ova, 3: zeytinlik.
const ara = (y, a, b, u, v) => u + (v - u) * Math.min(1, Math.max(0, (y - a) / (b - a)));
export const ORMAN_YOG = [
  (y) => (y < -800 ? 1 : y < -300 ? ara(y, -800, -300, 1, 0.8) : y < 650 ? 0.72 : y < 1900 ? 0.86 : 0.93),
  (y) => (y < -300 ? 1 : y < -200 ? ara(y, -300, -200, 1, 0.32) : y < 620 ? 0.32 : y < 900 ? ara(y, 620, 900, 0.32, 0.8) : y < 1950 ? 0.8 : 0.95),
  (y) => (y < -1500 ? 0.55 : y < 1900 ? 0.8 : 1),
  (y) => (y < -700 ? 0 : y < -300 ? ara(y, -700, -300, 0, 0.5) : y < 100 ? ara(y, -300, 100, 0.5, 1) : y < 620 ? 1 : y < 1000 ? ara(y, 620, 1000, 1, 0.45) : y < 1900 ? 0.6 : 1),
];

export function cevreKur(c) {
  const { THREE, scene, makeKit, F0, vivid, agacMat = vivid, tasMat = vivid, lin, Yb, Yc, Dn, sdYil, KY, Tb, Sl, OrV, kentYakin, selcukMask, NX, NZ, X0, Z0, X1, Z1, ST, hash2, rnd, lerp, clamp, sstep, icinde, D, CV, BOLGE, bolgeDolu, engel, engelHat, surHat = [], YER, otoparkta, hatUzak, PHONE, YOL, NEKROPOL, boyla } = c;
  const hucre = (x, z) => clamp(((z - Z0) / ST) | 0, 0, NZ - 1) * NX + clamp(((x - X0) / ST) | 0, 0, NX - 1);
  const vn = (x, z, s) => { const a = Math.floor(x / s), b = Math.floor(z / s), u = x / s - a, v = z / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  // bir noktanın denizden kurtulduğu yıl (hep karaysa -9999)
  const kara = (x, z, pay = 30) => { if (sdYil(KY[0], x, z) > pay) return -9999; for (let i = 1; i < KY.length; i++) { const b = sdYil(KY[i], x, z); if (b > pay) { const a = sdYil(KY[i - 1], x, z); return lerp(KY[i - 1], KY[i], clamp((pay - a) / (b - a || 1), 0, 1)); } } return 99999; };
  const bos = (x, z, pay = 6) => { for (const e of engel) { const dx = x - e.d.x, dz = z - e.d.z; if (Math.abs(dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0)) < e.k[0] + pay && Math.abs(-dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0)) < e.k[1] + pay) return false; } for (const e of engelHat) if (hatUzak(e.h, x, z, e.w - 2) < e.w - 2) return false; for (const e of surHat) if (hatUzak(e.h, x, z, e.w) < e.w) return false; return true; };
  const bolgeMaske = (x, z) => { let m = 0; BOLGE.forEach((b, i) => { if (icinde(b.poly, x, z)) m |= 1 << i; }); return m; };
  const alanOf = (P) => { let a = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) a += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return Math.abs(a) / 2; };
  const kutu = (P) => [Math.min(...P.map((p) => p[0])), Math.max(...P.map((p) => p[0])), Math.min(...P.map((p) => p[1])), Math.max(...P.map((p) => p[1]))];

  // ================= ağaçlar =================
  const N = 5, halka = (r, y) => Array.from({ length: N }, (_, i) => { const a = (6.283 * i) / N; return [r * Math.cos(a), y, r * Math.sin(a)]; });
  const govde = (k, h, r = 0.045) => { const br = k.K(150, 118, 92), g = [0, 1, 2].map((i) => [r * Math.cos(2.094 * i), r * Math.sin(2.094 * i)]); for (let i = 0; i < 3; i++) { const a = g[i], b = g[(i + 1) % 3]; k.quad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], br, [a[0] + b[0], 0, a[1] + b[1]]); } };
  const tac = (k, yAlt, yBel, yTepe, dip) => { const a = k.K(255, 255, 255), b = k.K(218, 218, 218), kk = k.K(170, 170, 170), R = halka(0.5, yBel);
    for (let i = 0; i < N; i++) { const p = R[i], q = R[(i + 1) % N], n = [p[0] + q[0], 0.7, p[2] + q[2]]; k.tri(p, q, [0, yTepe, 0], i & 1 ? a : b, n); if (dip) k.tri(p, q, [0, yAlt, 0], kk, [p[0] + q[0], -1.2, p[2] + q[2]]); } };
  // bilgisayarda uzak ağaç: iki halkalı, düzensiz kenarlı taç (telefonda tek halka)
  const tac2 = (k, yA, r0, y0, r1, y1, yT, s) => { const rr = (i) => 0.82 + 0.36 * (((i * 7 + s) * 0.37) % 1), H = (r, y, o) => Array.from({ length: N }, (_, i) => { const a = (6.283 * (i + o)) / N, q = r * rr(i + s); return [q * Math.cos(a), y + 0.05 * (rr(i * 3 + 1) - 1), q * Math.sin(a)]; }), A = H(r0, y0, 0), B = H(r1, y1, 0.5), c = [255, 226, 240, 212, 246].map((v) => k.K(v, v, v)), kk = k.K(196, 196, 196), T = [0.05, yT, 0.03];
    for (let i = 0; i < N; i++) { const j = (i + 1) % N, p = A[i], q = A[j], u = B[i], w = B[j]; k.tri(p, q, u, c[i % 5], [p[0] + q[0], 0.3, p[2] + q[2]]); k.tri(q, w, u, c[(i + 2) % 5], [u[0] + w[0], 0.4, u[2] + w[2]]); k.tri(u, w, T, c[(i + 3) % 5], [u[0] + w[0], 0.8, u[2] + w[2]]); k.tri(p, q, [0, yA, 0], kk, [p[0] + q[0], -1.2, p[2] + q[2]]); } };
  const GEO = !PHONE ? { cam: (() => { const k = makeKit(F0); govde(k, 0.34); tac2(k, 0.3, 0.5, 0.36, 0.4, 0.66, 1, 1); return k.geometry(THREE); })(), selvi: (() => { const k = makeKit(F0); tac2(k, 0.02, 0.46, 0.22, 0.42, 0.55, 1, 3); return k.geometry(THREE); })(), top: (() => { const k = makeKit(F0); govde(k, 0.42); tac2(k, 0.32, 0.46, 0.5, 0.42, 0.78, 1, 5); return k.geometry(THREE); })() } : { cam: (() => { const k = makeKit(F0); govde(k, 0.3); tac(k, 0.3, 0.27, 1, true); return k.geometry(THREE); })(),
    selvi: (() => { const k = makeKit(F0); tac(k, 0.02, 0.26, 1, true); return k.geometry(THREE); })(),
    top: (() => { const k = makeKit(F0); govde(k, 0.4); tac(k, 0.3, 0.62, 1, true); return k.geometry(THREE); })() };
  // tür: [kalıp, yükseklik aralığı, genişlik/yükseklik, renk]
  const TUR = { cam: ['cam', 9, 16, 0.6, [70, 112, 68]], selvi: ['selvi', 10, 17, 0.2, [50, 88, 58]], mese: ['top', 7, 12, 0.95, [92, 126, 68]], zeytin: ['top', 4.6, 6.6, 1.15, [136, 150, 108]], kavak: ['top', 12, 18, 0.4, [116, 150, 76]], meyve: ['top', 3.6, 4.8, 1.0, [96, 140, 64]], cinar: ['top', 11, 16, 0.9, [104, 138, 70]] };
  const AG = { cam: [], selvi: [], top: [] }, m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  const R = rnd(4711);
  const agac = (tur, x, z, o = {}) => { const [kalip, h0, h1, en, renk] = TUR[tur], h = lerp(h0, h1, R()) * (o.boy || 1), w = h * en * (0.85 + R() * 0.3), t = 0.86 + R() * 0.28;
    q4.setFromAxisAngle(up, R() * 6.283); m4.compose(v3.set(x, Yb(x, z) - 0.25, z), q4, s3.set(w, h, w));
    AG[kalip].push({ tur, m: m4.toArray(), c: [lin(renk[0]) * t, lin(renk[1]) * t, lin(renk[2]) * (0.9 + R() * 0.2)], y0: o.y0 ?? -99999, y1: o.y1 ?? 99999, u: o.u ?? R(), s: o.s ?? -1, b: o.b ?? 0, k: o.k ?? 0 }); };
  const KAT = PHONE ? 0.52 : 1;
  const odak = (x, z) => { let m = 0; for (const [fx, fz, r0, r1] of [[1500, 500, 1900, 4400], [3700, -800, 1700, 4000], [790, 3710, 900, 2600], [2300, 300, 1500, 3600]]) m = Math.max(m, 1 - sstep(r0, r1, Math.hypot(x - fx, z - fz))); return 0.3 + 0.7 * m; };

  { // 1) tepeler: orman ve maki (her dönem; yoğunluğu döneme göre)
    const hedef = Math.round(14000 * KAT); let n = 0;
    for (let t = 0; t < hedef * 14 && n < hedef; t++) { const x = lerp(X0 + 40, X1 - 40, R()), z = lerp(Z0 + 40, Z1 - 40, R()), k = hucre(x, z); if (Tb[k] < 11 || Sl[k] > 0.85) continue;
      if (R() > OrV[k] * odak(x, z) || !bos(x, z)) continue;
      const alcak = Tb[k] < 70, r = R(), tur = r < 0.52 ? 'cam' : r < 0.8 ? 'mese' : r < 0.86 ? 'selvi' : alcak ? 'zeytin' : 'cam';
      agac(tur, x, z, { s: kentYakin[k] ? 1 : 0, b: bolgeMaske(x, z), k: selcukMask[k] }); n++; } }
  { // 2) zeytinlikler: alçak, az eğimli yamaçlar (MÖ 7. yy'dan sonra)
    const hedef = Math.round(3600 * KAT), gor = new Set(); let n = 0;
    for (let t = 0; t < hedef * 40 && n < hedef; t++) { const gx = Math.round(lerp(X0 + 60, X1 - 60, R()) / 13), gz = Math.round(lerp(Z0 + 60, Z1 - 60, R()) / 13), a = gx * 100003 + gz; if (gor.has(a)) continue;
      const x = gx * 13 + (hash2(gx, gz) - 0.5) * 6, z = gz * 13 + (hash2(gz, gx + 9) - 0.5) * 6, k = hucre(x, z); if (Tb[k] < 6 || Tb[k] > 78 || Sl[k] < 0.015 || Sl[k] > 0.3) continue;
      if (vn(x + 913, z - 377, 170) < 0.57 || R() > odak(x, z) || !bos(x, z)) continue; const ky = kara(x, z, 60); if (ky > 1900) continue;
      gor.add(a); agac('zeytin', x, z, { s: 3, y0: ky + 80, b: bolgeMaske(x, z), k: selcukMask[k] }); n++; } }
  { // 3) dere ve nehir boyları: kavak, çınar
    for (const [liste, y0] of [[D.dere, -99999], [D.nehir, 1940]]) for (const g of liste) { const P = boyla(g, 34); for (let i = 1; i + 1 < P.length; i++) { if (R() > 0.5 * KAT + 0.12) continue; const a = P[i - 1], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, yan = (R() < 0.5 ? -1 : 1) * (11 + R() * 20), x = P[i][0] - (dz / l) * yan, z = P[i][1] + (dx / l) * yan;
        if (x < X0 + 30 || x > X1 - 30 || z < Z0 + 30 || z > Z1 - 30 || !bos(x, z)) continue; const ky = kara(x, z, 20); if (ky > 1900) continue; agac(R() < 0.7 ? 'kavak' : 'cinar', x, z, { s: 2, y0: Math.max(y0, ky + 50), b: bolgeMaske(x, z), k: selcukMask[hucre(x, z)] }); } } }
  { // 4) ovada tek tük ağaçlar
    const hedef = Math.round(1500 * KAT); let n = 0;
    for (let t = 0; t < hedef * 12 && n < hedef; t++) { const x = lerp(X0 + 60, X1 - 60, R()), z = lerp(Z0 + 60, Z1 - 60, R()), k = hucre(x, z); if (Tb[k] >= 11 || Tb[k] < 0.6 || R() > odak(x, z) || !bos(x, z)) continue; const ky = kara(x, z, 80); if (ky > 1900) continue;
      agac(R() < 0.55 ? 'cinar' : R() < 0.6 ? 'kavak' : 'mese', x, z, { s: 2, y0: ky + 120, b: bolgeMaske(x, z), k: selcukMask[k] }); n++; } }
  { // 5) bugün: orman alanları (OSM), meyve bahçeleri (sıra sıra), mezarlık selvileri
    const top = CV.orman.reduce((s, p) => s + alanOf(p), 0), hedef = Math.round(5200 * KAT);
    for (const P of CV.orman) { const [xa, xb, za, zb] = kutu(P), nn = Math.round((hedef * alanOf(P)) / top); for (let i = 0, t = 0; i < nn && t < nn * 8; t++) { const x = lerp(xa, xb, R()), z = lerp(za, zb, R()); if (!icinde(P, x, z) || !bos(x, z) || Yb(x, z) < 1) continue; const r = R(); agac(r < 0.78 ? 'cam' : r < 0.93 ? 'mese' : 'selvi', x, z, { y0: 1955 + R() * 40, u: 0 }); i++; } }
    const ad = PHONE ? 26 : 19;
    for (const P of CV.bahce) { let e = 0, el = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > el) { el = l; e = Math.atan2(b[1] - a[1], b[0] - a[0]); } }
      const ca = Math.cos(e), sa = Math.sin(e), [xa, xb, za, zb] = kutu(P), cx = (xa + xb) / 2, cz = (za + zb) / 2, yr = Math.hypot(xb - xa, zb - za) / 2, yil0 = 1950 + hash2(Math.round(cx), Math.round(cz)) * 50;
      for (let u = -yr; u <= yr; u += ad) for (let v = -yr; v <= yr; v += ad) { const x = cx + u * ca - v * sa, z = cz + u * sa + v * ca; if (icinde(P, x, z) && Yb(x, z) > 0.8 && bos(x, z, 3)) agac('meyve', x, z, { y0: yil0, u: 0 }); } }
    for (const P of CV.mezar) { const [xa, xb, za, zb] = kutu(P); for (let x = xa; x <= xb; x += 16) for (let z = za; z <= zb; z += 16) if (icinde(P, x, z) && R() < 0.75) agac('selvi', x + R() * 5, z + R() * 5, { y0: 1930, u: 0 }); } }
  { // 6) ören yerindeki çamlar (1960'lardan beri): eski kentin içi, yapıların ve gezi yollarının dışında
    const P = BOLGE.filter((b) => ['hel_cekirdek', 'ust_kent', 'asagi_kent', 'pion_yamac'].includes(b.id)), hedef = Math.round(420 * KAT); let n = 0;
    for (let t = 0; t < hedef * 30 && n < hedef; t++) { const x = lerp(900, 2300, R()), z = lerp(-350, 1250, R()); if (!P.some((b) => icinde(b.poly, x, z)) || !bos(x, z, 9) || D.patika.some((p) => { for (let i = 0; i + 3 < p.length; i += 2) if (Math.hypot(x - p[i], z - p[i + 1]) < 9) return true; return false; })) continue;
      agac(R() < 0.8 ? 'cam' : 'selvi', x, z, { y0: 1958 + R() * 30, u: 0, boy: 0.85 }); n++; } }
  { // 7) Artemision çevresi (tapınak ayaktayken): seyrek ağaçlar. Belgeli bir koru değil, yalnız görünüm için.
    for (let i = 0; i < 60; i++) { const a = R() * 6.283, r = 100 + R() * 130, x = 3392 + Math.cos(a) * r * 1.5, z = -532 + Math.sin(a) * r; if (!bos(x, z, 10)) continue; const ky = kara(x, z, 25); if (ky > 300) continue; agac(R() < 0.45 ? 'selvi' : 'cinar', x, z, { y0: Math.max(-680, ky + 40), y1: 430, u: 0 }); } }

  // son denetim (yer.js): gövdesi yolda, tacı evde ya da tezgâhta kalan ağaç o yıllarda çizilmez; hep öyleyse listeden düşer
  const KATI = new Set(['ev', 'yapi', 'bina', 'tezgah']);
  for (const ad of Object.keys(AG)) AG[ad] = AG[ad].filter((a) => { const x = a.m[12], z = a.m[14], w = Math.hypot(a.m[0], a.m[2]), K = YER.kutu(x, z, 1, 0, 0.3, 0.3, Math.max(a.y0, -1e5), Math.min(a.y1, 1e5)), S = [...YER.ara(K, Math.min(3, 0.6 + w * 0.26), (e) => KATI.has(e.tip)), ...YER.ara(K, 0.7, (e) => !KATI.has(e.tip))]; if (otoparkta(x, z, 1)) S.push({ y0: 1970, y1: 1e5 }); if (!S.length) return true; a.yk = YER.birlestir(S); return !(a.yk.length === 1 && a.yk[0][0] <= Math.max(a.y0, -1e5) + 5 && a.yk[0][1] >= Math.min(a.y1, 9000)); });
  const AM = {}; for (const [ad, L] of Object.entries(AG)) { const n = L.length, mesh = new THREE.InstancedMesh(GEO[ad], agacMat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), Math.max(1, n));
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * 3), 3); mesh.geometry.setAttribute('aG', new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * 2), 2)); if (c.gizleDerin) mesh.customDepthMaterial = c.gizleDerin; mesh.castShadow = !PHONE; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.count = 0; scene.add(mesh); AM[ad] = { mesh, L }; }
  // geçiş: görünürlüğü değişen ağaç birden belirmez; 0,65 saniyede büyür ya da küçülür (gorunum.js, G.buyu). Küçülmesi bitenler bir sonraki toplamada listeden çıkar.
  const SURE = 0.65; let sonQ = null, temizle = 0;
  const yazL = (mesh, L, gor, simdi, ani, yazar) => { const M = mesh.instanceMatrix.array, C = mesh.instanceColor.array, A = mesh.geometry.attributes.aG.array; let n = 0, hareket = false;
    for (const a of L) { if (gor) { const v = gor(a); if (v !== !!a.v) { a.v = v; a.t = ani ? -99 : simdi + a.h * 0.35; } } if (!a.v && simdi - a.t >= SURE) continue; if (simdi - a.t < SURE) hareket = true; yazar(a, M, C, n); A[2 * n] = a.t; A[2 * n + 1] = a.v ? 1 : 0; n++; }
    mesh.count = n; mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.geometry.attributes.aG.needsUpdate = true; return hareket; };
  for (const { L } of Object.values(AM)) for (const a of L) { a.v = false; a.t = -99; a.h = R(); }
  const agacYaz = (a, M, C, n) => { M.set(a.m, n * 16); C[3 * n] = a.c[0]; C[3 * n + 1] = a.c[1]; C[3 * n + 2] = a.c[2]; };
  function agacGuncelle(yil, zorla, simdi, ani) { const qk = Math.round(yil / 6); if (qk === sonQ && !zorla) return false; sonQ = qk;
    const yg = ORMAN_YOG.map((f) => f(yil)), bd = BOLGE.map((b) => bolgeDolu(b, yil) > 0.1), bugun = yil >= 1950;
    const gor = (a) => { if (yil < a.y0 || yil >= a.y1 || (a.yk && a.yk.some((q) => yil >= q[0] && yil < q[1]))) return false; if (a.s >= 0 && a.u > yg[a.s]) return false; if (a.u > 0.07) { if (a.k && bugun) return false; if (a.b) for (let i = 0; i < bd.length; i++) if (bd[i] && a.b & (1 << i)) return false; } return true; };
    for (const { mesh, L } of Object.values(AM)) if (yazL(mesh, L, gor, simdi, ani, agacYaz)) temizle = simdi + SURE + 0.4;
    return true; }

  // ================= yol boyu mezarlar (nekropoller) =================
  const mk = makeKit(F0); { const t = mk.K(214, 204, 184), t2 = mk.K(196, 186, 166), kp = mk.K(92, 74, 58);
    mk.box(-0.5, 0.5, 0, 0.8, -0.5, 0.5, t, 'bt'); mk.quad([-0.54, 0.8, -0.54], [0.54, 0.8, -0.54], [0.54, 1, 0], [-0.54, 1, 0], t2, [0, 1, -1]); mk.quad([-0.54, 0.8, 0.54], [0.54, 0.8, 0.54], [0.54, 1, 0], [-0.54, 1, 0], t2, [0, 1, 1]);
    mk.tri([-0.5, 0.8, -0.5], [-0.5, 0.8, 0.5], [-0.5, 1, 0], t, [-1, 0, 0]); mk.tri([0.5, 0.8, -0.5], [0.5, 0.8, 0.5], [0.5, 1, 0], t, [1, 0, 0]); mk.quad([-0.12, 0, 0.505], [0.12, 0, 0.505], [0.12, 0.55, 0.505], [-0.12, 0.55, 0.505], kp, [0, 0, 1]); }
  const agK = new Set(); for (const { L } of Object.values(AM)) for (const a of L) if (a.y0 < 700) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) agK.add((Math.floor(a.m[12] / 6) + i) * 100003 + Math.floor(a.m[14] / 6) + j);      // ağacın dibine mezar yapılmaz
  const MZ = []; { const Rm = rnd(909);
    for (const nk of NEKROPOL) { const P = boyla(nk.hat, 9), hedef = Math.round(nk.n * (PHONE ? 0.7 : 1)); let n = 0;
      for (let t = 0; t < hedef * 12 && n < hedef; t++) { const i = 1 + ((Rm() * (P.length - 2)) | 0), a = P[i - 1], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, yan = (nk.tek ? nk.tek : Rm() < 0.5 ? -1 : 1) * lerp(nk.yan[0], nk.yan[1], Rm() * Rm()), x = P[i][0] - (dz / l) * yan, z = P[i][1] + (dx / l) * yan, k = hucre(x, z);
        if (Sl[k] > 0.55 || agK.has(Math.floor(x / 6) * 100003 + Math.floor(z / 6)) || !bos(x, z, 5) || MZ.some((m) => Math.hypot(m.x - x, m.z - z) < 8.5)) continue; const ky = kara(x, z, 25); if (ky > nk.y0 + 150) continue;
        const lahit = Rm() < (nk.lahit ?? 0.3), w = lahit ? 2.6 : lerp(5, 9.5, Rm()), dd = lahit ? 1.2 : w * (0.8 + Rm() * 0.4), h = lahit ? 1.5 : lerp(3.6, 6, Rm()), yon = Math.atan2(dz, dx) + (yan > 0 ? Math.PI : 0) + (Rm() - 0.5) * 0.3, y = Yb(x, z) - 0.6, kur = Math.max(nk.y0, ky + 30) + Rm() * (nk.yay ?? 220);
        if (YER.ara(YER.kutu(x, z, Math.cos(yon), Math.sin(yon), w * 0.55, dd * 0.55, kur, nk.y1), 0.6).length) continue;
        q4.setFromAxisAngle(up, -yon); const tam = m4.compose(v3.set(x, y, z), q4, s3.set(w, h + 0.6, dd)).toArray(), yik = m4.compose(v3.set(x, y, z), q4, s3.set(w, (h + 0.6) * (lahit ? 0.8 : 0.42), dd)).toArray();
        MZ.push({ x, z, tam, yik, d: kur, r: nk.y1 - Rm() * 120, o: nk.y1 + 150 + Rm() * 300, c: 0.9 + Rm() * 0.16, v: false, t: -99, h: hash2(Math.round(x), Math.round(z)) }); n++; } } }
  const mMesh = new THREE.InstancedMesh(mk.geometry(THREE), tasMat(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), Math.max(1, MZ.length)); mMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, MZ.length) * 3), 3); mMesh.geometry.setAttribute('aG', new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, MZ.length) * 2), 2)); mMesh.castShadow = true; mMesh.receiveShadow = true; mMesh.frustumCulled = false; mMesh.count = 0; scene.add(mMesh);
  let mYil = 0; const mezarYaz = (m, M, C, n) => { M.set(mYil >= m.r ? m.yik : m.tam, n * 16); C[3 * n] = C[3 * n + 1] = C[3 * n + 2] = m.c * (mYil >= m.r ? 0.9 : 1); };
  function mezarGuncelle(yil, simdi, ani) { mYil = yil; if (yazL(mMesh, MZ, (m) => yil >= m.d && yil < m.o, simdi, ani, mezarYaz)) temizle = simdi + SURE + 0.4; }

  // yakın plan (bitki.js): kamera yürüdükçe yakındaki ağaçlar ayrıntılı kalıba geçer
  let yk = [1e9, 1e9, 0]; const HEP = Object.values(AM).flatMap((m) => m.L);
  function yakin(kx, ky, kz, zorla) { if (!c.bitki) return false; const uz = Math.hypot(kx - yk[0], kz - yk[1]), yuk = ky > 420; if (!zorla && uz < (PHONE ? 14 : 22) && yuk === yk[2]) return false; yk = [kx, kz, yuk]; const R = yuk ? 0 : c.bitki.agaclar(HEP, kx, kz); if (yuk) c.bitki.agaclar([], 0, 0); c.U.yakin.value.set(kx, kz, R); return true; }
  function guncelle(yil, kiyiDegisti, simdi = 0, ani = true) { agacGuncelle(yil, false, simdi, ani); mezarGuncelle(yil, simdi, ani); }
  // geçişi bitenleri toplar; hâlâ hareket varsa true döner
  function tik(simdi) { if (!temizle) return false; if (simdi < temizle) return true; temizle = 0; for (const { mesh, L } of Object.values(AM)) yazL(mesh, L, null, simdi, true, agacYaz); yazL(mMesh, MZ, null, simdi, true, mezarYaz); return true; }
  return { liste: () => Object.values(AM).flatMap((v) => v.L), yakin, HEP, guncelle, tik, sayi: () => ({ agac: Object.fromEntries(Object.entries(AM).map(([k, v]) => [k, v.L.length])), mezar: MZ.length, yol: YOL.length }), agacGorunen: () => Object.values(AM).reduce((s, v) => s + v.mesh.count, 0) };
}
