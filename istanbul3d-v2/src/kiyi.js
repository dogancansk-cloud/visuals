// Kıyı: tam kıyı çizgisi (data/kiyi.bin ve meta.sea; ikisini de tools/kiyi_patch.py üretir).
//  - denizSor: bir nokta suda mı? Arazi ızgarası 25 m olduğu için kıyıda araziye bakmak yanıltır; soru deniz çokgenlerine sorulur.
//  - kiyiOku: denizle karanın birlikte bulunduğu hücrelerin gerçek kıyıdan kesilmiş üçgenleri ve rıhtım duvarı kenarları.
//  - rihtimKur: rıhtım duvarı + taş kaplama şeridi (1 km'lik öbekler); açık denize bakan kıyılarda ve mendireklerde duvar yerine kaya tahkimatı
//    (alanlar: tools/kiyi_kaya.json). Kayalar kıyı boyunca 3–4 m arayla dizilen, yüksekliği ve çıkıntısı yere göre değişen köşelerden örülür.
export function denizSor(sea) {
  const S = new Map(), B = 25;          // kenarlar 25 m'lik yatay dilimlere ayrılır; soru yalnız kendi dilimindeki kenarlara bakar
  for (const poly of sea) for (const r of poly) for (let i = 0, n = r.length; i < n; i += 2) {
    const j = (i + 2) % n, a = [r[i], r[i + 1], r[j], r[j + 1]]; if (a[1] === a[3]) continue;
    for (let k = Math.floor(Math.min(a[1], a[3]) / B), e = Math.floor(Math.max(a[1], a[3]) / B); k <= e; k++) { let L = S.get(k); if (!L) S.set(k, (L = [])); L.push(a); }
  }
  return (x, z) => { const L = S.get(Math.floor(z / B)); let c = false; if (L) for (const e of L) if (e[1] > z !== e[3] > z && x < ((e[2] - e[0]) * (z - e[1])) / (e[3] - e[1]) + e[0]) c = !c; return c; };
}
export function kiyiOku(buf, { x0, tz0, nx, step }) {
  const d = new DataView(buf), nv = d.getUint32(0, true), nt = d.getUint32(4, true), ne = d.getUint32(8, true), q = d.getFloat32(12, true), nc = d.getUint32(16, true); let o = 20;
  const al = (T, n) => { const a = new T(buf, o, n); o += a.byteLength; return a; }, hc = al(Uint16Array, nc * 2), p = al(Uint16Array, nv * 2), tri = al(Uint16Array, nt * 3), kenar = al(Uint16Array, ne * 2), say = al(Uint8Array, nc), kaya = al(Uint8Array, ne);
  const x = new Float32Array(nv), z = new Float32Array(nv); const m = Math.round(step / q); for (let i = 0; i < nv; i++) { x[i] = x0 + (p[2 * i] * step) / m; z[i] = tz0 + (p[2 * i + 1] * step) / m; }      // adım, ızgaranın tam böleni
  const hucre = new Map(); let t = 0;             // hücre no -> üçgen numaraları
  for (let c = 0; c < nc; c++) { const L = []; for (let k = 0; k < say[c]; k++) L.push(t++); hucre.set(hc[2 * c + 1] * (nx - 1) + hc[2 * c], L); }
  return { x, z, tri, kenar, kaya, hucre, ne };
}
const KAYALAR = [[139, 135, 126], [122, 118, 110], [152, 147, 137], [110, 108, 101], [130, 123, 112]], ISLAK = [[84, 88, 80], [74, 79, 74], [94, 94, 84]];
const ras = (x, z, k) => { const s = Math.sin(Math.round(x * 4) * 12.9898 + Math.round(z * 4) * 78.233 + k * 37.719) * 43758.5453; return s - Math.floor(s); };
const lin = (v) => Math.pow(v / 255, 2.2), TAS = [184, 178, 166], DUVAR = [158, 152, 140], YOSUN = [92, 96, 84], KAYA = [128, 124, 116];
export function rihtimKur(THREE, K, ground, phone = false) {
  const { x, z, kenar, kaya, ne } = K, ic = new Map(), T = new Map();
  // köşe başına içe (karaya) bakan yön: komşu iki kenarın ortalaması; taş kaplama şeridi köşelerde açılmasın
  for (let i = 0; i < ne; i++) { const a = kenar[2 * i], b = kenar[2 * i + 1], dx = x[b] - x[a], dz = z[b] - z[a], L = Math.hypot(dx, dz) || 1; for (const v of [a, b]) { const n = ic.get(v) || [0, 0]; n[0] -= dz / L; n[1] += dx / L; ic.set(v, n); } }
  for (const n of ic.values()) { const L = Math.hypot(n[0], n[1]) || 1; n[0] /= L; n[1] /= L; }
  for (let i = 0; i < ne; i++) {
    const a = kenar[2 * i], b = kenar[2 * i + 1], k = Math.floor((x[a] + x[b]) / 2000) + '_' + Math.floor((z[a] + z[b]) / 2000), w = kaya[i] ? 0 : 1.3, up = kaya[i] ? 0 : 0.14; let G = T.get(k); if (!G) T.set(k, (G = { pos: [], col: [], x: 0, z: 0, n: 0 }));
    G.x += x[a]; G.z += z[a]; G.n++;
    const na = ic.get(a), nb = ic.get(b), ya = ground(x[a], z[a]) + up, yb = ground(x[b], z[b]) + up, A = [x[a], ya, z[a]], Bb = [x[b], yb, z[b]], Ai = [x[a] + na[0] * w, ya, z[a] + na[1] * w], Bi = [x[b] + nb[0] * w, yb, z[b] + nb[1] * w];
    const put = (L, C) => L.forEach((p, q) => { G.pos.push(p[0], p[1], p[2]); const c = C[q]; G.col.push(lin(c[0]), lin(c[1]), lin(c[2])); });
    const A2 = [x[a], -1, z[a]], B2 = [x[b], -1, z[b]], W = kaya[i] ? KAYA : DUVAR;
    put([A, Bb, A2, Bb, B2, A2], [W, W, YOSUN, W, YOSUN, YOSUN]);
    if (w) { put([A, Ai, Bb, Bb, Ai, Bi], [TAS, TAS, TAS, TAS, TAS, TAS]); continue; }
    // kaya: karadan denize dört sıra köşe (üst kenar, sırt, etek, su altı); yer değiştirmeler köşenin yerine bağlı olduğu için komşu kenarlar tam birleşir
    const L = Math.hypot(x[b] - x[a], z[b] - z[a]), n = Math.max(1, Math.round(L / (phone ? 5 : 3.4))), S = [];
    for (let j = 0; j <= n; j++) {
      const t = j / n, X = x[a] + (x[b] - x[a]) * t, Z = z[a] + (z[b] - z[a]) * t; let ox = -(na[0] + (nb[0] - na[0]) * t), oz = -(na[1] + (nb[1] - na[1]) * t); const m = Math.hypot(ox, oz) || 1; ox /= m; oz /= m; const y = ground(X, Z), h = (k2) => ras(X, Z, k2), at = (o, s2, yy) => [X + ox * o - oz * s2, yy, Z + oz * o + ox * s2];
      S.push([at(-0.9 - h(1) * 0.8, 0, y + 0.1 + 0.5 * h(2)), at(0.9 + 1.5 * h(3), (h(4) - 0.5) * 1.8, y + 0.9 * h(5) - 0.15), at(2.9 + 1.7 * h(6), (h(7) - 0.5) * 2, 0.2 + 0.95 * h(8)), at(5 + 1.6 * h(9), (h(10) - 0.5) * 2, -1)]);
    }
    for (let j = 0; j < n; j++) for (let q = 0; q < 3; q++) { const p = S[j], r = S[j + 1], c1 = (q < 2 ? KAYALAR : ISLAK)[Math.floor(ras(p[q][0], p[q][2], 11) * (q < 2 ? 5 : 3))], c2 = (q < 2 ? KAYALAR : ISLAK)[Math.floor(ras(r[q][0], r[q][2], 12) * (q < 2 ? 5 : 3))]; put([p[q], r[q], p[q + 1]], [c1, c1, c1]); put([r[q], r[q + 1], p[q + 1]], [c2, c2, c2]); }
  }
  return [...T.values()].map((G) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(G.pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(G.col), 3)); return { g, x: G.x / G.n, z: G.z / G.n }; });
}
