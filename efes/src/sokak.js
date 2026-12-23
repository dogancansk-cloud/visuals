// Kent içi zemin: döşeli ızgara sokakları, yamaçta basamaklı sokaklar, plansız mahallelerin yolları, avlu zeminleri ve meydanlar.
// Her parça arazi ağının üçgenleriyle kesilir ve ona tam oturur; taş, basamak, toprak ve bahçe deseni gölgelendiricide çizilir (gorunum.js, G.zemin).
// aYol = (boyuna metre, enine metre, yarım genişlik ya da tohum, tür). Türler:
export const TUR = { tas: 0, kaldirim: 1, toprak: 2, basamak: 3, avlu: 4, bahce: 5, asfalt: 6, meydan: 7, cadde: 8, otopark: 9 };

export function sokakKur({ THREE, scene, G, vivid, lin, Yb, sdYil, Dn, Hc, NX, NZ, X0, Z0, ST, clamp }) {
  const RENK = { tas: [214, 206, 190], kaldirim: [186, 174, 152], toprak: [190, 164, 122], basamak: [208, 199, 182], avlu: [212, 198, 172], bahce: [128, 146, 82], sikToprak: [198, 174, 134], meydan: [212, 200, 176], cadde: [230, 224, 210], yanKal: [206, 194, 170] };
  for (const k in RENK) RENK[k] = RENK[k].map(lin);
  const hucre = new Map(), hat = [], avlu = [], meydan = [];
  const egim = (a, b) => Math.abs(Yb(b[0], b[1]) - Yb(a[0], a[1])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);

  // ---- ızgara: ada kenarındaki sokak hücreleri; iki komşu ada aynı hücreyi paylaşır ----
  function sokakHucre(anahtar, P, w, s0, d, o) { const e = hucre.get(anahtar); if (e) { e.d = Math.min(e.d, d); e.o = Math.max(e.o, o); return; } hucre.set(anahtar, { P, w, s0, d, o, dik: egim(P[0], P[1]) > 0.15 }); }
  // i, j: ada; k: sıra; c: sütun; gec(x, z): sokağın geçebileceği yer mi
  function parsel(g, a, i, j, k, c, tek, nr, d, o, gec) { const ca = Math.cos(a), sa = Math.sin(a), pu = g.bu + g.su, pv = g.bv + g.sv, yer = (u, v) => [u * ca - v * sa, u * sa + v * ca], ad = g.bv > 120 ? 'L' : 'K';
    const kg = (ii, q) => { const u = g.u0 + ii * pu, v0 = g.v0 + j * pv + (q / nr) * pv, v1 = g.v0 + j * pv + ((q + 1) / nr) * pv, A = yer(u, v0), B = yer(u, v1); if (gec((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) sokakHucre(`${ad}|k|${ii}|${j}|${q}`, [A, B], g.su, v0, d, o); };
    const db = (jj, h) => { const v = g.v0 + jj * pv, u0 = g.u0 + i * pu + (h / 2) * pu, A = yer(u0, v), B = yer(u0 + pu / 2, v); if (gec((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) sokakHucre(`${ad}|d|${i}|${jj}|${h}`, [A, B], g.sv, u0, d, o); };
    if (tek || c === 0) kg(i, k); if (tek || c === 1) kg(i + 1, k); if (k === 0) for (const h of tek ? [0, 1] : [c]) db(j, h); if (k === nr - 1) for (const h of tek ? [0, 1] : [c]) db(j + 1, h); }
  // evin avlusu: zemin parselin tamamına serilir, kanatlar üstünü örter
  function avluEkle(P, hu, hv, d, o, r) { avlu.push({ P, hu, hv, d, o, r }); }
  // plansız mahallenin yolu
  function yolEkle(h, w, d, o, tur) { if (h.length > 1) hat.push({ h, w, d, o, tur }); }
  function meydanEkle(Q, d, o) { const n = 8, L = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = (u, v) => [0, 1].map((e) => (Q[0][e] * (1 - u) + Q[1][e] * u) * (1 - v) + (Q[3][e] * (1 - u) + Q[2][e] * u) * v); L.push([q(i / n, j / n), q((i + 1) / n, j / n), q((i + 1) / n, (j + 1) / n), q(i / n, (j + 1) / n)]); } meydan.push({ L, d, o }); }

  // ---- araziye tam oturan parça: her dörtgen, arazi ağının üçgenleriyle kesilir; böylece hiçbir köşe toprağın altında kalmaz ----
  // arazi hücresi (32 m) iki üçgendir; köşegen (i, j+1) – (i+1, j) yönündedir (main.js tGeo sırası)
  const Yt = (x, z) => { const fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), a = fx | 0, b = fz | 0, u = fx - a, v = fz - b, k = b * NX + a, h01 = Hc[k + NX], h10 = Hc[k + 1]; return u + v <= 1 ? Hc[k] + (h10 - Hc[k]) * u + (h01 - Hc[k]) * v : Hc[k + NX + 1] + (h01 - Hc[k + NX + 1]) * (1 - u) + (h10 - Hc[k + NX + 1]) * (1 - v); };
  const kirp = (P, f) => { const out = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
  // q: [a, b, c, d] köşeler; ya, yb, yd: a, b, d köşelerindeki desen koordinatı (aradakiler doğrusal). Sonuç: [x, z, y1, y2, y3] köşe dizisi (üçgenler)
  function parcala(q, ya, yb, yd) { const [a, b, , d] = q, ex = b[0] - a[0], ez = b[1] - a[1], gx = d[0] - a[0], gz = d[1] - a[1], det = ex * gz - ez * gx || 1e-9, out = [];
    const xs = q.map((p) => p[0]), zs = q.map((p) => p[1]), i0 = Math.floor((Math.min(...xs) - X0) / ST), i1 = Math.floor((Math.max(...xs) - X0) / ST), j0 = Math.floor((Math.min(...zs) - Z0) / ST), j1 = Math.floor((Math.max(...zs) - Z0) / ST);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { if (i < 0 || j < 0 || i >= NX - 1 || j >= NZ - 1) continue; const x0 = X0 + i * ST, z0 = Z0 + j * ST; let P = q; if (i0 !== i1) P = kirp(kirp(P, (p) => p[0] - x0), (p) => x0 + ST - p[0]); if (j0 !== j1 && P.length > 2) P = kirp(kirp(P, (p) => p[1] - z0), (p) => z0 + ST - p[1]); if (P.length < 3) continue;
      const kos = (p) => (p[0] - x0) + (p[1] - z0) - ST;
      for (const yon of [-1, 1]) { const T = kirp(P, (p) => kos(p) * yon); if (T.length < 3) continue; const V = T.map((p) => { const px = p[0] - a[0], pz = p[1] - a[1], s = (px * gz - pz * gx) / det, t = (ex * pz - ez * px) / det; return [p[0], p[1], ya[0] + (yb[0] - ya[0]) * s + (yd[0] - ya[0]) * t, ya[1] + (yb[1] - ya[1]) * s + (yd[1] - ya[1]) * t, ya[2]]; });
        for (let n = 1; n + 1 < V.length; n++) { const A = V[0]; let B = V[n], C = V[n + 1]; const al = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(al) < 1e-4) continue; if (al > 0) [B, C] = [C, B]; out.push(...A, ...B, ...C); } } }
    return out; }
  const seritParca = (P0, P1, w, s0) => { const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) || 1, ux = (P1[0] - P0[0]) / L, uz = (P1[1] - P0[1]) / L, h = w / 2, p = (s, e) => [P0[0] + ux * s - uz * e, P0[1] + uz * s + ux * e]; return parcala([p(0, -h), p(L, -h), p(L, h), p(0, h)], [s0, -h, h], [s0 + L, -h, h], [s0, h, h]); };
  // çoklu çizgi: dirseklerde üçgen boşluk kalmasın diye parçalar yarım genişlik kadar uzar
  const hatParca = (h, w, gec) => { const out = []; let s = 0; for (let i = 0; i + 1 < h.length; i++) { const a = h[i], b = h[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue; const e = Math.min(w * 0.22, L * 0.4) / L, a1 = i ? [a[0] - (b[0] - a[0]) * e, a[1] - (b[1] - a[1]) * e] : a, b1 = i + 2 < h.length ? [b[0] + (b[0] - a[0]) * e, b[1] + (b[1] - a[1]) * e] : b; if (!gec || (gec(a[0], a[1]) && gec(b[0], b[1]))) out.push(...seritParca(a1, b1, w, s - (i ? e * L : 0))); s += L; } return out; };

  // bir ağın geometrisi: öğeler { v: köşe dizisi, r: renk, dy, t: tür }
  const ag = (etki) => { const geo = new THREE.BufferGeometry(), mesh = new THREE.Mesh(geo, G.zemin(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -etki, polygonOffsetUnits: -etki })))); mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.visible = false; scene.add(mesh);
    const kur = (L) => { let n = 0; for (const e of L) n += e.v.length / 5; const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), yol = new Float32Array(n * 4); let k = 0;
      for (const { v, r, dy, t } of L) for (let q = 0; q < v.length; q += 15) { const k0 = k; for (let e = 0; e < 3; e++, k++) { const o = q + e * 5; pos[3 * k] = v[o]; pos[3 * k + 1] = Yt(v[o], v[o + 1]) + dy; pos[3 * k + 2] = v[o + 1]; col[3 * k] = r[0]; col[3 * k + 1] = r[1]; col[3 * k + 2] = r[2]; yol[4 * k] = v[o + 2]; yol[4 * k + 1] = v[o + 3]; yol[4 * k + 2] = v[o + 4]; yol[4 * k + 3] = t; }
        const a = 3 * k0, ax = pos[a + 3] - pos[a], ay = pos[a + 4] - pos[a + 1], az = pos[a + 5] - pos[a + 2], bx = pos[a + 6] - pos[a], by = pos[a + 7] - pos[a + 1], bz = pos[a + 8] - pos[a + 2]; let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; for (let e = 0; e < 3; e++) { nor[a + 3 * e] = nx; nor[a + 3 * e + 1] = ny; nor[a + 3 * e + 2] = nz; } }
      for (const [ad, v, b] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['aYol', yol, 4]]) geo.setAttribute(ad, new THREE.BufferAttribute(v, b)); mesh.visible = n > 0; };
    return { geo, mesh, kur }; };
  const yollar = ag(2), bugun = ag(2), cadde = [], kir = [], yeni = []; let imzaY = '', imzaB = '';
  // ana cadde: ortası büyük levhalı döşeme, iki yanında kaldırım. acik(yil): o yıl görünür mü
  function caddeEkle(h, w, kal, acik) { cadde.push({ h, w, kal, acik }); }
  function kirYolu(h, w, y0, y1, tur) { kir.push({ h, w, y0, y1, tur }); }                 // kent dışı yol
  function yeniYol(h, w, y0, tur, r) { yeni.push({ h, w, y0, tur, r: r.map(lin) }); }       // bugünün yolları, patikalar
  // bugünün otoparkları: çokgen, en uzun kenarı boyunca çizgili
  function yeniAlan(G, y0, r) { let a = 0, el = 0; for (let i = 0; i < G.length; i++) { const p = G[i], q = G[(i + 1) % G.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L > el) { el = L; a = Math.atan2(q[1] - p[1], q[0] - p[0]); } } const ca = Math.cos(a), sa = Math.sin(a), yer = (p) => [(p[0] - G[0][0]) * ca + (p[1] - G[0][1]) * sa, -(p[0] - G[0][0]) * sa + (p[1] - G[0][1]) * ca, 0], V = G.map((p) => new THREE.Vector2(p[0], p[1])), v = [];
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) { const [p, q, c] = t.map((i) => G[i]); v.push(...parcala([p, q, c, c], yer(p), yer(q), yer(c))); } yeni.push({ v, y0, tur: 'otopark', r: r.map(lin), w: 5 }); }
  const yan = (h, u) => h.map((p, i) => { const a = h[Math.max(0, i - 1)], b = h[Math.min(h.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / L) * u, p[1] + ((b[0] - a[0]) / L) * u]; });
  // ---- kentin bütün parçaları (her dönem) tek ağda durur: köşe başına doğum ve bitiş yılı (aOmur) vardır, gölgelendirici parçayı o yıllarda yumuşakça açıp kapatır.
  // Yıl değişince yalnız çizilecek üçgenlerin listesi (index) yazılır; ağ yeniden kurulmaz.
  let kent = null;
  function kentKur() { const O = [], ekle = (e, v, r, dy, t, d, o, ac = null) => { if (v.length) O.push({ e, v, r, dy, t, d, o, ac, a: 0, n: v.length / 5 }); };
    for (const e of avlu) { const t = e.r < 0.46 ? 'avlu' : e.r < 0.78 ? 'bahce' : null; if (!t) continue; const ca = Math.cos(e.P.a), sa = Math.sin(e.P.a), p = (u, v) => [e.P.x + u * ca - v * sa, e.P.z + u * sa + v * ca], { hu, hv } = e, s = (e.r * 7.31) % 1; ekle(e, parcala([p(-hu, -hv), p(hu, -hv), p(hu, hv), p(-hu, hv)], [-hu, -hv, s], [hu, -hv, s], [-hu, hv, s]), RENK[t], 0.06, TUR[t], e.d, e.o); }
    for (const e of hucre.values()) ekle(e, seritParca(e.P[0], e.P[1], e.w + 0.5, e.s0), null, 0.09, e.dik ? 'basamak' : 'tas', e.d, e.o);
    for (const e of hat) ekle(e, hatParca(e.h, e.w), RENK[e.tur], 0.1, TUR[e.tur], e.d, e.o);
    for (const e of meydan) ekle(e, e.L.flatMap(([a, b, c, d]) => [...parcala([a, b, c, c], [a[0], a[1], 0], [b[0], b[1], 0], [c[0], c[1], 0]), ...parcala([a, c, d, d], [a[0], a[1], 0], [c[0], c[1], 0], [d[0], d[1], 0])]), RENK.meydan, 0.12, TUR.meydan, e.d, e.o);
    for (const e of cadde) { ekle(e, hatParca(e.h, e.w), null, 0.18, 'cadde', -99999, 99999, e.acik); if (e.kal) { const u = e.w / 2 + e.kal / 2 - 0.15; ekle(e, [...hatParca(yan(e.h, u), e.kal + 0.3), ...hatParca(yan(e.h, -u), e.kal + 0.3)], RENK.yanKal, 0.26, TUR.meydan, -30, 99999, e.acik); } }
    let N = 0; for (const p of O) { p.a = N; N += p.n; } const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), yol = new Float32Array(N * 4), om = new Float32Array(N * 2), idx = new Uint32Array(N);
    for (const p of O) { let en = -1e9; for (let q = 0; q < p.n; q++) { const k = p.a + q, o = q * 5; pos[3 * k] = p.v[o]; pos[3 * k + 2] = p.v[o + 1]; yol[4 * k] = p.v[o + 2]; yol[4 * k + 1] = p.v[o + 3]; yol[4 * k + 2] = p.v[o + 4]; if (p.r) { col.set(p.r, 3 * k); yol[4 * k + 3] = p.t; } om[2 * k] = p.d; om[2 * k + 1] = p.o; const x = p.v[o], z = p.v[o + 1], yb = Yb(x, z); en = Math.max(en, yb - (0.18 + 0.2 * sdYil(Math.max(p.d, -1400), x, z))); } p.kiyi = en > -0.05; p.v = null; }      // kiyi: kıyı çizgisi oynadıkça yüksekliği değişebilen parça
    const geo = new THREE.BufferGeometry(); for (const [ad, v, b] of [['position', pos, 3], ['color', col, 3], ['aYol', yol, 4], ['aOmur', om, 2]]) geo.setAttribute(ad, new THREE.BufferAttribute(v, b)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.setDrawRange(0, 0);
    const mesh = new THREE.Mesh(geo, G.zemin(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), true)); mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); kent = { O, geo, mesh, pos, col, yol, idx, imza: '', doseli: null, ilk: true }; }
  function guncelle(yil, kiyiDegisti) {
    if (!kent) kentKur(); const doseli = yil >= -30, g = kent.geo.attributes;       // döşeli sokaklar Augustus dönemiyle yaygınlaşır (Groh 2006, s. 114); öncesi toprak
    if (doseli !== kent.doseli) { kent.doseli = doseli; for (const p of kent.O) { if (p.r) continue; const t = doseli ? p.t : 'toprak', r = RENK[t]; for (let k = p.a; k < p.a + p.n; k++) { kent.col.set(r, 3 * k); kent.yol[4 * k + 3] = TUR[t]; } } g.color.needsUpdate = g.aYol.needsUpdate = true; }
    if (kiyiDegisti || kent.ilk) { let deg = false; for (const p of kent.O) { if (!p.kiyi && !kent.ilk) continue; if (!kent.ilk && (yil < p.d || yil >= p.o)) continue; for (let k = p.a; k < p.a + p.n; k++) kent.pos[3 * k + 1] = (p.kiyi ? Yt(kent.pos[3 * k], kent.pos[3 * k + 2]) : Yb(kent.pos[3 * k], kent.pos[3 * k + 2])) + p.dy; deg = true; } if (deg) g.position.needsUpdate = true; kent.ilk = false; }
    { let n = 0, im = 0; for (let i = 0; i < kent.O.length; i++) { const p = kent.O[i]; p.gor = p.d <= yil && p.o > yil && (!p.ac || p.ac(yil)); if (p.gor) { n += p.n; im = (im * 31 + i * 7 + 1) | 0; } } if (im !== kent.imza) { kent.imza = im; let q = 0; for (const p of kent.O) { if (!p.gor) continue; if (p.kiyi) for (let k = p.a; k < p.a + p.n; k++) kent.pos[3 * k + 1] = Yt(kent.pos[3 * k], kent.pos[3 * k + 2]) + p.dy; for (let k = 0; k < p.n; k++) kent.idx[q++] = p.a + k; } kent.geo.setDrawRange(0, n); kent.geo.index.needsUpdate = true; g.position.needsUpdate = true; kent.mesh.visible = n > 0; } }
    const K = kir.filter((e) => yil >= e.y0 && yil < e.y1), iy = K.map((e) => kir.indexOf(e)).join(); if (iy !== imzaY || kiyiDegisti) { imzaY = iy; yollar.kur(K.map((e) => ({ v: hatParca(e.h, e.w, (x, z) => Dn(x, z) > 7), r: RENK[e.tur], dy: 0.08, t: TUR[e.tur] }))); }
    const B = yeni.filter((e) => yil >= e.y0), ib = B.length + ''; if (ib !== imzaB || (kiyiDegisti && B.length)) { imzaB = ib; bugun.kur(B.map((e) => ({ v: (e.v ||= hatParca(e.h, e.w)), r: e.r, dy: e.w > 9 ? 0.16 : 0.12, t: TUR[e.tur] }))); } }
  const ucgen = () => (kent && kent.mesh.visible ? kent.geo.drawRange.count / 3 : 0) + [yollar, bugun].reduce((n, a) => n + (a.mesh.visible ? a.geo.attributes.position.count / 3 : 0), 0);
  return { parsel, avluEkle, yolEkle, meydanEkle, caddeEkle, kirYolu, yeniYol, yeniAlan, guncelle, sayi: () => ({ hucre: hucre.size, hat: hat.length, avlu: avlu.length, kose: kent ? kent.idx.length : 0, ucgen: ucgen() }) };
}
