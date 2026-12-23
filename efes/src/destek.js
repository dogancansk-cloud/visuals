// Yıkıntı ağında dayanağı olmayan parçaları atar: toprağa ya da toprağa bağlı başka bir parçaya değmeyen taş, mazgal, çatı parçası havada kalmaz.
// Üçgenler ortak köşelerinden parçalara ayrılır (12 cm'lik ızgarada); yere değen parçalardan başlayıp kutuları 30 cm'den yakın komşulara yayılır, ulaşılamayan silinir. Tek yüzlü küçük parçaların (mazgal deliği, pencere) ortası da taşıyanın içinde olmalıdır.
export function desteksizAt(THREE, geo, Y) {
  const P = geo.attributes.position.array, n = P.length / 9; if (!n) return geo;
  const par = new Int32Array(n), bul = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }; for (let i = 0; i < n; i++) par[i] = i;
  let boy = 1024; while (boy < n * 4.5) boy *= 2; const tab = new Int32Array(boy).fill(-1), K = new Int32Array(n * 9);
  for (let i = 0; i < n * 9; i++) K[i] = Math.round(P[i] * 12);
  for (let v = 0; v < n * 3; v++) { const o = v * 3, a = K[o], b = K[o + 1], c = K[o + 2]; let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791)) >>> 0; for (h &= boy - 1; ; h = (h + 1) & (boy - 1)) { const e = tab[h]; if (e < 0) { tab[h] = v; break; } const q = e * 3; if (K[q] === a && K[q + 1] === b && K[q + 2] === c) { const x = bul((v / 3) | 0), y = bul((e / 3) | 0); if (x !== y) par[x] = y; break; } } }
  const C = new Map(); for (let i = 0; i < n; i++) { const r = bul(i); let c = C.get(r); if (!c) C.set(r, (c = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9, 0, 0])); c[7]++; for (let q = i * 9; q < i * 9 + 9; q += 3) { const x = P[q], y = P[q + 1], z = P[q + 2]; if (x < c[0]) c[0] = x; if (x > c[1]) c[1] = x; if (y < c[2]) c[2] = y; if (y > c[3]) c[3] = y; if (z < c[4]) c[4] = z; if (z > c[5]) c[5] = z; } }
  const L = [...C.values()], G = 6, Z = new Map(), S = [], e = 0.3, gez = (c, p, f) => { for (let a = Math.floor((c[0] - p) / G); a <= Math.floor((c[1] + p) / G); a++) for (let b = Math.floor((c[4] - p) / G); b <= Math.floor((c[5] + p) / G); b++) f(a * 100003 + b); };
  for (const c of L) { gez(c, 0, (k) => { const l = Z.get(k); if (l) l.push(c); else Z.set(k, [c]); }); const t = Math.max(Y(c[0], c[4]), Y(c[1], c[5]), Y(c[0], c[5]), Y(c[1], c[4]), Y((c[0] + c[1]) / 2, (c[4] + c[5]) / 2)); if (c[2] < t + 0.3) { c[6] = 1; S.push(c); } }
  while (S.length) { const c = S.pop(); gez(c, e, (k) => { for (const o of Z.get(k) || []) if (!o[6] && o[0] < c[1] + e && o[1] > c[0] - e && o[2] < c[3] + e && o[3] > c[2] - e && o[4] < c[5] + e && o[5] > c[4] - e && (o[7] > 4 || ((o[0] + o[1]) / 2 < c[1] + e && (o[0] + o[1]) / 2 > c[0] - e && (o[2] + o[3]) / 2 < c[3] && (o[4] + o[5]) / 2 < c[5] + e && (o[4] + o[5]) / 2 > c[4] - e))) { o[6] = 1; S.push(o); } }); }
  if (L.every((c) => c[6])) return geo;
  const kal = new Uint8Array(n); let m = 0; for (let i = 0; i < n; i++) if (C.get(bul(i))[6]) { kal[i] = 1; m++; }
  for (const [ad, at] of Object.entries(geo.attributes)) { const s = at.itemSize * 3, A = at.array, B = new A.constructor(m * s); let j = 0; for (let i = 0; i < n; i++) if (kal[i]) { B.set(A.subarray(i * s, i * s + s), j); j += s; } geo.setAttribute(ad, new THREE.BufferAttribute(B, at.itemSize, at.normalized)); }
  geo.boundingBox = geo.boundingSphere = null; return geo; }
