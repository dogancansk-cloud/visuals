// Mahalle camileri ve kiliseler.
// Eski haritada bunlar "yer tutucu"ydu: sıradan bina gövdesinin üstüne konmuş küçük bir kubbe / külah ve yanında bir minare.
// v2 haritasına pişirilince gövde ya düz gri bir kutu olarak kaldı ya da yerine apartman görünümlü sıradan bina geldi;
// kubbe çoğu yerde çatının içinde kaldı. Burada her biri, kendi taban alanı üzerinde baştan kurulur:
// taş gövde, kemerli pencereler, kapı, kurşun kubbe (ya da kiremit çatı), minare; kiliselerde kule / kubbe / külah ve haç.
import { Earcut } from 'three/src/extras/Earcut.js';

const pip = (r, x, z) => { let c = false; for (let a = 0, b = r.length - 2; a < r.length; b = a, a += 2) if ((r[a + 1] > z) !== (r[b + 1] > z) && x < (r[b] - r[a]) * (z - r[a + 1]) / (r[b + 1] - r[a + 1]) + r[a]) c = !c; return c; };
const dseg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
const dring = (r, x, z) => { let d = 1e9; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; d = Math.min(d, dseg(x, z, r[i], r[i + 1], r[j], r[j + 1])); } return d; };
const sarea = (r) => { let a = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return a / 2; };
const bbox = (r) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } return [x0, z0, x1, z1]; };
/** çok kısa kenarları ve doğru üstündeki köşeleri at; saat yönünün tersine çevir */
const tidy = (ring) => {
  let r = ring.slice(); if (r.length >= 4 && Math.hypot(r[0] - r[r.length - 2], r[1] - r[r.length - 1]) < 0.05) r = r.slice(0, -2);
  for (let pass = 0; pass < 400; pass++) { const n = r.length / 2; if (n <= 3) break; let hit = -1;
    for (let i = 0; i < n && hit < 0; i++) { const p = (i + n - 1) % n, q = (i + 1) % n, ax = r[2 * p], az = r[2 * p + 1], bx = r[2 * i], bz = r[2 * i + 1], cx = r[2 * q], cz = r[2 * q + 1]; if (Math.hypot(bx - ax, bz - az) < 0.35 || dseg(bx, bz, ax, az, cx, cz) < 0.12) hit = i; }
    if (hit < 0) break; r.splice(2 * hit, 2); }
  if (sarea(r) < 0) { const o = []; for (let i = r.length - 2; i >= 0; i -= 2) o.push(r[i], r[i + 1]); r = o; }
  return r;
};
/** yarı düzlemle kırp: (X − P)·n ≥ 0 olan taraf kalır */
const clipHalf = (r, px, pz, nx, nz) => { const o = [], n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = r[2 * i], az = r[2 * i + 1], bx = r[2 * j], bz = r[2 * j + 1], da = (ax - px) * nx + (az - pz) * nz, db = (bx - px) * nx + (bz - pz) * nz;
  if (da >= 0) o.push(ax, az); if ((da >= 0) !== (db >= 0)) { const t = da / (da - db); o.push(ax + (bx - ax) * t, az + (bz - az) * t); } } return o; };
const segX = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d); return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)); };
/** halkayı içeri (d > 0) ya da dışarı (d < 0) kaydır; bozulursa null */
const inset = (r, d) => { const n = r.length / 2, o = [];
  for (let i = 0; i < n; i++) { const p = (i + n - 1) % n, q = (i + 1) % n; let ax = r[2 * i] - r[2 * p], az = r[2 * i + 1] - r[2 * p + 1], bx = r[2 * q] - r[2 * i], bz = r[2 * q + 1] - r[2 * i + 1]; const la = Math.hypot(ax, az) || 1, lb = Math.hypot(bx, bz) || 1; ax /= la; az /= la; bx /= lb; bz /= lb;
    const n1x = -az, n1z = ax, n2x = -bz, n2z = bx; let k = 1 + n1x * n2x + n1z * n2z; if (k < 0.34) k = 0.34; o.push(r[2 * i] + (n1x + n2x) / k * d, r[2 * i + 1] + (n1z + n2z) / k * d); }
  if (d > 0) { const a0 = sarea(r), a1 = sarea(o); if (a1 <= 1 || a1 >= a0) return null; for (let i = 0; i < n; i++) if (!pip(r, o[2 * i], o[2 * i + 1])) return null;
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; const i2 = (i + 1) % n, j2 = (j + 1) % n; if (segX([o[2 * i], o[2 * i + 1]], [o[2 * i2], o[2 * i2 + 1]], [o[2 * j], o[2 * j + 1]], [o[2 * j2], o[2 * j2 + 1]])) return null; } }
  return o; };
/** içine sığan en büyük dairenin merkezi ve yarıçapı */
const pole = (r, holes = []) => { const [x0, z0, x1, z1] = bbox(r); let best = [(x0 + x1) / 2, (z0 + z1) / 2, 0], st = Math.max(0.4, Math.min(x1 - x0, z1 - z0) / 30);
  for (let pass = 0; pass < 2; pass++) { const [bx, bz] = best, a0 = pass ? bx - st * 5 : x0, a1 = pass ? bx + st * 5 : x1, c0 = pass ? bz - st * 5 : z0, c1 = pass ? bz + st * 5 : z1, s = pass ? st / 5 : st;
    for (let x = a0; x <= a1; x += s) for (let z = c0; z <= c1; z += s) { if (!pip(r, x, z) || holes.some((h) => pip(h, x, z))) continue; let d = dring(r, x, z); for (const h of holes) d = Math.min(d, dring(h, x, z)); if (d > best[2]) best = [x, z, d]; } }
  return best; };
/** en küçük çevre dikdörtgeni: [merkez x, z, uzun eksen ux, uz, yarı boy, yarı en] */
const obb = (r) => { let best = null; const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; let ux = r[2 * j] - r[2 * i], uz = r[2 * j + 1] - r[2 * i + 1]; const l = Math.hypot(ux, uz); if (l < 0.5) continue; ux /= l; uz /= l; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let q = 0; q < n; q++) { const a = r[2 * q] * ux + r[2 * q + 1] * uz, b = -r[2 * q] * uz + r[2 * q + 1] * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); } const A = (a1 - a0) * (b1 - b0); if (!best || A < best[0]) best = [A, ux, uz, a0, a1, b0, b1]; }
  if (!best) return null; const [, ux, uz, a0, a1, b0, b1] = best, ca = (a0 + a1) / 2, cb = (b0 + b1) / 2, cx = ca * ux - cb * uz, cz = ca * uz + cb * ux, L = (a1 - a0) / 2, W = (b1 - b0) / 2; return L >= W ? [cx, cz, ux, uz, L, W] : [cx, cz, -uz, ux, W, L]; };

export function buildWorship({ mosques, churches, oldB, v2B, LMSRC, sampleF, R, inGrid, isWater, log }) {
  const hsh = (x, z, k) => { const v = Math.sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };
  // ---- eski binalar (taban alanı kaynağı) ----
  const OC = 40, OH = new Map();
  const SIB = new Map(), HOLES = new Map(); // halka → aynı eski binanın öbür parçaları; halka → avlu boşlukları
  for (const b of oldB) { for (const poly of b.p || []) if (poly[0] && poly.length > 1) HOLES.set(poly[0], poly.slice(1).filter((h) => h && h.length >= 6));
    const all = (b.p || []).map((poly) => poly[0]).filter((r) => r && r.length >= 6); for (const ring of all) { const [x0, z0, x1, z1] = bbox(ring); if (x1 - x0 > 400 || z1 - z0 > 400) continue; SIB.set(ring, all);
    for (let a = Math.floor(x0 / OC); a <= Math.floor(x1 / OC); a++) for (let c = Math.floor(z0 / OC); c <= Math.floor(z1 / OC); c++) { const k = `${a},${c}`; (OH.get(k) || OH.set(k, []).get(k)).push(ring); } } }
  const VH = new Map(); v2B.forEach((o, i) => { const [x0, z0, x1, z1] = bbox(o.ring); o.bb = [x0, z0, x1, z1]; for (let a = Math.floor(x0 / OC); a <= Math.floor(x1 / OC); a++) for (let c = Math.floor(z0 / OC); c <= Math.floor(z1 / OC); c++) { const k = `${a},${c}`; (VH.get(k) || VH.set(k, []).get(k)).push(i); } });
  const footprint = (x, z) => { let best = null, bd = 4;
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = OH.get(`${Math.floor(x / OC) + a},${Math.floor(z / OC) + c}`); if (!l) continue; for (const ring of l) { const d = pip(ring, x, z) ? 0 : dring(ring, x, z); if (d < bd || (d === 0 && bd === 0 && best && Math.abs(sarea(ring)) < Math.abs(sarea(best)))) { bd = d; best = ring; } } }
    if (best) return best;
    bd = 10; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) for (const i of VH.get(`${Math.floor(x / OC) + a},${Math.floor(z / OC) + c}`) || []) { const ring = v2B[i].ring, d = pip(ring, x, z) ? 0 : dring(ring, x, z); if (d < bd) { bd = d; best = ring; } }
    return best; };
  // ---- yol noktaları: [x, z, teğet x, z, yarı genişlik, yapının yaklaşabileceği en küçük uzaklık] ----
  const RC = 40, RH = new Map();
  for (const r of R) { if (r.bridge) continue; const P = r.pts, n = P.length, c = r.w[0], half = r.w[1] / 2, minHalf = c === 7 || c === 8 ? 0.9 : 1.2, fl = c >= 6 ? minHalf + 0.2 : Math.max(1.6, half * 0.55), need = fl + 1.5;
    for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const k = `${Math.floor(P[i][0] / RC)},${Math.floor(P[i][1] / RC)}`; (RH.get(k) || RH.set(k, []).get(k)).push(P[i][0], P[i][1], tx, tz, half, need); } }
  const roadPts = (x0, z0, x1, z1, f) => { for (let a = Math.floor(x0 / RC); a <= Math.floor(x1 / RC); a++) for (let c = Math.floor(z0 / RC); c <= Math.floor(z1 / RC); c++) { const l = RH.get(`${a},${c}`); if (!l) continue; for (let i = 0; i < l.length; i += 6) if (l[i] >= x0 && l[i] <= x1 && l[i + 1] >= z0 && l[i + 1] <= z1) f(l[i], l[i + 1], l[i + 2], l[i + 3], l[i + 4], l[i + 5]); } };
  /** yol kenarına uzaklık (eksi: asfaltın içinde) */
  const roadEdge = (x, z) => { let d = 60; roadPts(x - 45, z - 45, x + 45, z + 45, (px, pz, tx, tz, half) => { const q = Math.hypot(px - x, pz - z) - half; if (q < d) d = q; }); return d; };
  // ---- simge yapı karolarındaki bağlı parçalar ----
  const CC = 25, CH = new Map(), comps = [];
  LMSRC.forEach((T, ti) => { if (T.nocut) return; const nv = T.pos.length / 3, w = new Int32Array(nv), key = new Map(); let nw = 0;
    for (let i = 0; i < nv; i++) { const k = T.pos[3 * i] + T.pos[3 * i + 1] * 65536 + T.pos[3 * i + 2] * 4294967296; let id = key.get(k); if (id === undefined) { id = nw++; key.set(k, id); } w[i] = id; }
    const par = new Int32Array(nw); for (let i = 0; i < nw; i++) par[i] = i; const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    for (let k = 0; k < T.ni; k += 3) { const a = find(w[T.idx[k]]), b = find(w[T.idx[k + 1]]), c = find(w[T.idx[k + 2]]); if (a !== b) par[a] = b; const b2 = find(b); if (c !== b2) par[c] = b2; }
    const M = new Map();
    for (let k = 0; k < T.ni; k += 3) { const rt = find(w[T.idx[k]]); let C = M.get(rt); if (!C) { C = { ti, tris: [], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9, rm: false }; M.set(rt, C); comps.push(C); } C.tris.push(k);
      for (let q = 0; q < 3; q++) { const P = T.P(T.idx[k + q]); C.x0 = Math.min(C.x0, P[0]); C.x1 = Math.max(C.x1, P[0]); C.y0 = Math.min(C.y0, P[1]); C.y1 = Math.max(C.y1, P[1]); C.z0 = Math.min(C.z0, P[2]); C.z1 = Math.max(C.z1, P[2]); } } });
  comps.forEach((C, i) => { C.cx = (C.x0 + C.x1) / 2; C.cz = (C.z0 + C.z1) / 2; const k = `${Math.floor(C.cx / CC)},${Math.floor(C.cz / CC)}`; (CH.get(k) || CH.set(k, []).get(k)).push(i); });
  const compsIn = (x0, z0, x1, z1) => { const o = []; for (let a = Math.floor(x0 / CC); a <= Math.floor(x1 / CC); a++) for (let c = Math.floor(z0 / CC); c <= Math.floor(z1 / CC); c++) { const l = CH.get(`${a},${c}`); if (l) for (const i of l) { const C = comps[i]; if (C.cx >= x0 && C.cx <= x1 && C.cz >= z0 && C.cz <= z1) o.push(C); } } return o; };

  // ---- geometri araçları ----
  const tiles = new Map(); let V = null, K = null;
  const tri = (a, b, c, col) => { V.push(a, b, c); K.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const sh = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  const circ = (cx, cz, r, n, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const t = ph + (2 * Math.PI * i) / n; o.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); } return o; };
  /** iki halka arasında boru / koni yüzeyi */
  const tube = (cx, cz, y0, r0, y1, r1, n, col, ph = 0, vary = 0.1) => { const A = circ(cx, cz, r0, n, ph), B = circ(cx, cz, r1, n, ph); for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = sh(col, 1 - vary / 2 + vary * (0.5 + 0.5 * Math.cos((2 * Math.PI * (i + 0.5)) / n + 0.9))); quad([A[i][0], y0, A[i][1]], [A[j][0], y0, A[j][1]], [B[j][0], y1, B[j][1]], [B[i][0], y1, B[i][1]], c); } };
  const disc = (cx, cz, y, r, n, col, ph = 0) => { const A = circ(cx, cz, r, n, ph); for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri([cx, y, cz], [A[i][0], y, A[i][1]], [A[j][0], y, A[j][1]], col); } };
  const GOLD = [204, 160, 56], LEAD = [112, 122, 136], GLASS = [24, 30, 44];
  const alem = (cx, cz, y, s) => { tube(cx, cz, y, 0.16 * s, y + 0.5 * s, 0.05 * s, 4, GOLD, 0, 0); tube(cx, cz, y + 0.5 * s, 0.13 * s, y + 0.75 * s, 0.13 * s, 4, GOLD, 0.6, 0); tube(cx, cz, y + 0.75 * s, 0.13 * s, y + 1.5 * s, 0.01, 4, GOLD, 0.6, 0); };
  const cross = (cx, cz, y, ux, uz, s) => { const w = 0.1 * s; for (const [ax, az] of [[ux, uz], [-uz, ux]]) quad([cx - ax * w, y, cz - az * w], [cx + ax * w, y, cz + az * w], [cx + ax * w, y + 1.7 * s, cz + az * w], [cx - ax * w, y + 1.7 * s, cz - az * w], GOLD);
    quad([cx - ux * 0.55 * s, y + 1.05 * s, cz - uz * 0.55 * s], [cx + ux * 0.55 * s, y + 1.05 * s, cz + uz * 0.55 * s], [cx + ux * 0.55 * s, y + 1.27 * s, cz + uz * 0.55 * s], [cx - ux * 0.55 * s, y + 1.27 * s, cz - uz * 0.55 * s], GOLD); };
  /** kasnak + kubbe; tepe yüksekliğini döndürür */
  const dome = (cx, cz, y, r, stone, lead, segs, rings, drumH, top) => { const ph = Math.PI / segs;
    tube(cx, cz, y - 0.3, r * 1.06, y + drumH, r * 1.06, segs, stone, ph, 0.14);
    if (drumH >= 1.1) { const A = circ(cx, cz, r * 1.06 * Math.cos(Math.PI / segs) + 0.05, segs, 0), wv = Math.min(0.42, r * 0.11); for (let i = 0; i < segs; i += 2) { const [px, pz] = A[i], tx = -(pz - cz), tz = px - cx, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * wv, az = (tz / l) * wv; quad([px - ax, y + drumH * 0.2, pz - az], [px + ax, y + drumH * 0.2, pz + az], [px + ax, y + drumH * 0.8, pz + az], [px - ax, y + drumH * 0.8, pz - az], GLASS); } }
    const yb = y + drumH, hh = r * 0.93; tube(cx, cz, yb, r * 1.1, yb + 0.12, r * 1.1, segs, sh(lead, 0.82), ph, 0.05); disc(cx, cz, yb + 0.12, r * 1.1, segs, sh(lead, 0.9), ph);
    for (let j = 0; j < rings; j++) { const p0 = (Math.PI / 2) * (j / rings), p1 = (Math.PI / 2) * ((j + 1) / rings); tube(cx, cz, yb + 0.12 + hh * Math.sin(p0), r * Math.cos(p0), yb + 0.12 + hh * Math.sin(p1), Math.max(0.02, r * Math.cos(p1)), segs, sh(lead, 0.9 + 0.16 * (j / rings)), ph, 0.16); }
    const ty = yb + 0.12 + hh; if (top === 'alem') alem(cx, cz, ty - 0.05, Math.max(0.7, Math.min(1.6, r * 0.24))); else if (top) cross(cx, cz, ty - 0.05, top[0], top[1], Math.max(0.7, Math.min(1.3, r * 0.3))); return ty; };
  const cone = (cx, cz, y, r, stone, roof, drumH, top) => { const segs = 8, ph = Math.PI / 8; tube(cx, cz, y - 0.3, r, y + drumH, r, segs, stone, ph, 0.16);
    { const A = circ(cx, cz, r * Math.cos(Math.PI / segs) + 0.05, segs, 0), wv = Math.min(0.4, r * 0.13); for (let i = 0; i < segs; i++) { const [px, pz] = A[i], tx = -(pz - cz), tz = px - cx, l = Math.hypot(tx, tz) || 1, ax = (tx / l) * wv, az = (tz / l) * wv; quad([px - ax, y + drumH * 0.25, pz - az], [px + ax, y + drumH * 0.25, pz + az], [px + ax, y + drumH * 0.8, pz + az], [px - ax, y + drumH * 0.8, pz - az], GLASS); } }
    tube(cx, cz, y + drumH, r * 1.12, y + drumH + r * 1.45, 0.02, segs, roof, ph, 0.22); if (top) cross(cx, cz, y + drumH + r * 1.4, top[0], top[1], Math.max(0.7, r * 0.3)); };
  const minaret = (x, z, g, rm, H, yPed, stone, cream) => { const n = 10, yS = g + H * 0.64, yU = g + H * 0.84;
    tube(x, z, g - 1.8, rm * 1.5, yPed, rm * 1.5, 8, stone, Math.PI / 8, 0.14); tube(x, z, yPed, rm * 1.5, yPed + 1.2, rm, 8, sh(stone, 0.9), Math.PI / 8, 0.14);
    tube(x, z, yPed + 1.2, rm, yS, rm * 0.94, n, cream, 0, 0.16);
    tube(x, z, yS, rm * 0.94, yS + 0.6, rm * 1.6, n, sh(cream, 0.84), 0, 0.12); disc(x, z, yS + 0.6, rm * 1.6, n, sh(cream, 0.7)); tube(x, z, yS + 0.6, rm * 1.6, yS + 1.5, rm * 1.6, n, sh(cream, 0.95), 0, 0.14);
    tube(x, z, yS + 0.6, rm * 0.8, yU, rm * 0.76, n, cream, 0, 0.16); tube(x, z, yU, rm * 1.0, g + H, 0.02, n, LEAD, 0, 0.2); alem(x, z, g + H - 0.1, 0.8); };

  /** bir taban alanını hazırla: toparla, içindeki eski parçaları bul, yola taşan kısmı kırp */
  const prepPart = (src, mins) => { const ring0 = tidy(src); if (ring0.length < 6) return null; const bb = bbox(ring0), [bx0, bz0, bx1, bz1] = bb;
    const mine = []; let inside = 0; for (const C of compsIn(bx0 - 9, bz0 - 9, bx1 + 9, bz1 + 9)) { if (C.rm) continue; const d = pip(ring0, C.cx, C.cz) ? 0 : dring(ring0, C.cx, C.cz), thin = Math.max(C.x1 - C.x0, C.z1 - C.z0) < 5.5 && C.y1 - C.y0 > 8;
      if (d < 1.5) { inside += C.tris.length; mine.push(C); } else if (thin && (d < 5 || mins.some((m) => Math.hypot(m[0] - C.cx, m[1] - C.cz) < 3))) mine.push(C); }
    // yola taşan kısım kırpılır: yol yapıya göre daralabilsin, yapı kesilmesin. Yol ortasından geçiyorsa büyük yanı kalır.
    let ring = ring0, P0 = pole(ring0), clipped = false, through = false; const A0 = sarea(ring0), pts = []; roadPts(bx0 - 12, bz0 - 12, bx1 + 12, bz1 + 12, (...a) => pts.push(a));
    for (const [px, pz, tx, tz, , need] of pts) { if (!pip(ring, px, pz) && dring(ring, px, pz) >= need) continue; let nx = -tz, nz = tx, cand; const side = (P0[0] - px) * nx + (P0[1] - pz) * nz;
      if (Math.abs(side) >= need + 1) { if (side < 0) { nx = -nx; nz = -nz; } cand = clipHalf(ring, px + nx * need, pz + nz * need, nx, nz); }
      else { const c1 = clipHalf(ring, px + nx * need, pz + nz * need, nx, nz), c2 = clipHalf(ring, px - nx * need, pz - nz * need, -nx, -nz); cand = (c1.length >= 6 ? sarea(c1) : 0) >= (c2.length >= 6 ? sarea(c2) : 0) ? c1 : c2; }
      if (cand.length >= 6 && sarea(cand) > A0 * 0.3) { ring = tidy(cand); clipped = true; P0 = pole(ring); } else through = true; }
    // avlular: (kırpılmış) dış halkanın tamamen içinde kalan, yeterince büyük boşluklar; saat yönünde tutulur (duvarın dışı avluya baksın)
    const holes = []; if (ring.length >= 6) for (const h0 of HOLES.get(src) || []) { const h = tidy(h0); if (h.length < 6 || sarea(h) < 12) continue; let ok = true; for (let i = 0; i < h.length && ok; i += 2) ok = pip(ring, h[i], h[i + 1]) && dring(ring, h[i], h[i + 1]) > 1.2; if (!ok) continue; const rv = []; for (let i = h.length - 2; i >= 0; i -= 2) rv.push(h[i], h[i + 1]); holes.push(rv); }
    if (holes.length) P0 = pole(ring, holes);
    return { ring0, ring, holes, bb, mine, inside, clipped, through, P0, A: ring.length >= 6 ? sarea(ring) + holes.reduce((a, h) => a + sarea(h), 0) : 0 }; };

  // ---- yapılar ----
  const sites = [...mosques.map((m) => ({ kind: 'cami', n: m.n, x: m.x, z: m.z, mins: m.m || [], big: m.r > 6 })), ...churches.map((c) => ({ kind: c.k, n: c.n, x: c.x, z: c.z, w: c.w, h: c.h, ry: c.ry }))];
  const st = { cami: 0, kilise: 0, ek: 0, cift: [], model: [], yok: [], dar: [], yol: [], kirpilan: 0, minare: 0, minareYok: 0, ucgen: 0, parca: 0 }, rings = [], dropV2 = new Set(), names = [], dbg = [], usedSrc = new Set();
  for (const S of sites) {
    if (!inGrid(S.x, S.z)) continue;
    const src = footprint(S.x, S.z); if (!src) { st.yok.push(S.n || '?'); continue; }
    if (usedSrc.has(src) || rings.some((r) => pip(r, S.x, S.z))) { st.cift.push(S.n || '?'); continue; }
    const M = prepPart(src, S.mins || []); if (!M) { st.yok.push(S.n || '?'); continue; }
    if (M.inside > 600) { st.model.push(`${S.n || '?'} (${M.inside})`); continue; }
    if (M.through) st.yol.push(S.n || '?');
    const { ring, holes, A, inside, mine, clipped, ring0 } = M, [pcx, pcz, inR] = M.P0, [bx0, bz0, bx1, bz1] = M.bb; if (ring.length < 6 || A < 40 || inR < 2) { st.dar.push(`${S.n || '?'} (${A.toFixed(0)} m², ${inR.toFixed(1)})`); continue; }
    // aynı eski binanın öbür parçaları: ek yapı olarak aynı taşla kurulur (yoksa eski kutu hâliyle yeni gövdenin içine girerdi)
    const annex = (SIB.get(src) || []).filter((r) => r !== src && !usedSrc.has(r)).map((r) => { const q = prepPart(r, []); if (q) q.src = r; return q; }).filter((q) => q && q.inside <= 600 && q.ring.length >= 6 && q.A >= 20 && q.P0[2] >= 1.2);
    // eski parçalar ve aynı yerdeki sıradan binalar çıkar
    for (const Q of [M, ...annex]) { if (Q.clipped) st.kirpilan++; for (const C of Q.mine) { if (!C.rm) st.parca++; C.rm = true; } const [qx0, qz0, qx1, qz1] = Q.bb, l = new Set(); for (let a = Math.floor(qx0 / OC); a <= Math.floor(qx1 / OC); a++) for (let c = Math.floor(qz0 / OC); c <= Math.floor(qz1 / OC); c++) for (const i of VH.get(`${a},${c}`) || []) l.add(i);
      for (const i of l) { const o = v2B[i], r = o.ring; let cx = 0, cz = 0, ins = 0; for (let q = 0; q < r.length; q += 2) { cx += r[q]; cz += r[q + 1]; if (pip(Q.ring0, r[q], r[q + 1])) ins++; } cx /= r.length / 2; cz /= r.length / 2; if (pip(Q.ring0, cx, cz) || (Q === M && pip(r, S.x, S.z)) || ins >= r.length / 4) dropV2.add(o.ref); }
      rings.push(Q.ring0); usedSrc.add(Q === M ? src : Q.src); }
    st.ek += annex.length; names.push([S.n || '', Math.round(pcx), Math.round(pcz), S.kind]); dbg.push([S.n || '', Math.round(pcx), Math.round(pcz), S.kind, Math.round(A), inside, mine.length, Math.max(0, ...mine.map((C) => C.tris.length)), clipped ? 1 : 0, annex.length]);
    const tk = `${Math.floor(pcx / 1000)},${Math.floor(pcz / 1000)}`; let TT = tiles.get(tk); if (!TT) { TT = { V: [], K: [] }; tiles.set(tk, TT); } V = TT.V; K = TT.K; const v0 = V.length;
    const n = ring.length / 2, H1 = hsh(S.x, S.z, 1), H2 = hsh(S.x, S.z, 2), H3 = hsh(S.x, S.z, 3), isCami = S.kind === 'cami';
    let g0 = sampleF(pcx, pcz), g1 = g0; for (let i = 0; i < n; i++) { const g = sampleF(ring[2 * i], ring[2 * i + 1]); g0 = Math.min(g0, g); g1 = Math.max(g1, g); }
    const gC = sampleF(pcx, pcz), Hw = Math.max(5.5, Math.min(isCami ? 12.5 : 11, 0.6 * Math.sqrt(A) + 1.2)), yT = Math.max(gC + Hw, g1 + 4.4), yB = g0 - 1.6;
    let domed = isCami ? (A >= 260 || (A >= 140 && H2 < 0.55) || S.big) : S.kind !== 'west';
    if (isCami && holes.length) domed = true;
    if (isCami && !domed) { let ok = false; for (let d = Math.min(inR * 0.9, 5.5); d >= inR * 0.62 && !ok; d -= 0.4) ok = !!inset(ring, d); if (!ok) domed = true; } // girintili taban: kırma çatı oturmaz
    // taş: küfeki, almaşık (tuğla–taş sıralı), sıva; kiliselerde sıva tonları
    const style = isCami ? (H1 < 0.42 ? 0 : H1 < 0.74 ? 1 : 2) : (H1 < 0.5 ? 3 : 4);
    const wall = [[208, 198, 174], [212, 202, 180], [230, 224, 208], [214, 190, 150], [196, 188, 176]][style], brick = [172, 104, 82], frame = [238, 232, 216], roofFlat = [132, 138, 142], tile = sh([152, 64, 40], 0.92 + 0.16 * H3);
    // ön cephe: yola en yakın uzun kenar
    let front = -1, fs = -1e9; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = ring[2 * i], az = ring[2 * i + 1], bx = ring[2 * j], bz = ring[2 * j + 1], L = Math.hypot(bx - ax, bz - az); if (L < 4.2) continue; const dx = (bx - ax) / L, dz = (bz - az) / L, mx = (ax + bx) / 2 + dz * 2.5, mz = (az + bz) / 2 - dx * 2.5, sc = L - 1.2 * Math.min(40, Math.max(0, roadEdge(mx, mz))); if (sc > fs) { fs = sc; front = i; } }
    /** gövde: duvarlar, pencereler, (ön cephede) kapı, çatı. Çatı tepe yüksekliğini döndürür. */
    const body = (ring0b, yB, yT, front0, flat, inR, holes = []) => { let roofTop = yT; for (const [ring, front] of [[ring0b, front0], ...holes.map((h) => [h, -1])]) { const n = ring.length / 2;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = ring[2 * i], az = ring[2 * i + 1], bx = ring[2 * j], bz = ring[2 * j + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.05) continue;
      const ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, gE = Math.max(sampleF(ax, az), sampleF(bx, bz)), W = (t, off, y) => [ax + ux * t + nx * off, y, az + uz * t + nz * off];
      const yP = Math.min(yT - 1, gE + 0.9), yC = yT - 0.45;
      quad(W(0, 0, yB), W(L, 0, yB), W(L, 0, yP), W(0, 0, yP), sh(wall, 0.8));
      if (style === 1) { const nb = Math.max(2, Math.round((yC - yP) / 0.62)); for (let k = 0; k < nb; k++) { const y0 = yP + ((yC - yP) * k) / nb, y1 = yP + ((yC - yP) * (k + 1)) / nb; quad(W(0, 0, y0), W(L, 0, y0), W(L, 0, y1), W(0, 0, y1), k % 3 === 2 ? brick : wall); } }
      else quad(W(0, 0, yP), W(L, 0, yP), W(L, 0, yC), W(0, 0, yC), wall);
      quad(W(0, 0, yC), W(L, 0, yC), W(L, 0, yT + 0.45), W(0, 0, yT + 0.45), sh(frame, 0.94));
      // pencereler ve kapı
      const hgt = yT - gE; if (L < 3 || hgt < 4.6) continue;
      let k = Math.max(1, Math.floor((L - 1) / 3.5)); const door = i === front; if (door && k % 2 === 0) k = k > 1 && L / (k + 1) < 2.9 ? k - 1 : k + 1;
      const opening = (t, y0, w, h, arch, glass, fr) => { const R0 = w / 2, R1 = R0 + 0.2, f = fr >= 1 ? frame : sh(wall, 0.84);
        quad(W(t - R1, 0.05, y0 - 0.12), W(t + R1, 0.05, y0 - 0.12), W(t + R1, 0.05, y0 + h), W(t - R1, 0.05, y0 + h), f); quad(W(t - R0, 0.1, y0), W(t + R0, 0.1, y0), W(t + R0, 0.1, y0 + h), W(t - R0, 0.1, y0 + h), glass);
        if (arch) { const N = 5; for (let q = 0; q < N; q++) { const t0 = (Math.PI * q) / N, t1 = (Math.PI * (q + 1)) / N; tri(W(t, 0.05, y0 + h), W(t + R1 * Math.cos(t0), 0.05, y0 + h + R1 * Math.sin(t0)), W(t + R1 * Math.cos(t1), 0.05, y0 + h + R1 * Math.sin(t1)), f); tri(W(t, 0.1, y0 + h), W(t + R0 * Math.cos(t0), 0.1, y0 + h + R0 * Math.sin(t0)), W(t + R0 * Math.cos(t1), 0.1, y0 + h + R0 * Math.sin(t1)), glass); } } };
      for (let q = 0; q < k; q++) { const t = (L * (q + 0.5)) / k, mid = door && q === (k - 1) / 2;
        if (mid) { const dw = Math.min(2.2, L * 0.4), dh = Math.min(2.9, hgt - 2.4); opening(t, gE + 0.15, dw, dh, true, [66, 46, 32], 1.0); quad(W(t - dw / 2 - 0.9, 0.6, gE - 0.5), W(t + dw / 2 + 0.9, 0.6, gE - 0.5), W(t + dw / 2 + 0.9, 0.6, gE + 0.16), W(t - dw / 2 - 0.9, 0.6, gE + 0.16), sh(frame, 0.8)); quad(W(t - dw / 2 - 0.9, 0, gE + 0.16), W(t + dw / 2 + 0.9, 0, gE + 0.16), W(t + dw / 2 + 0.9, 0.6, gE + 0.16), W(t - dw / 2 - 0.9, 0.6, gE + 0.16), sh(frame, 0.9)); }
        else if (isCami) opening(t, gE + 1.5, 1.05, 1.5, hgt < 7.8, GLASS, 0.98); else opening(t, gE + 1.9, 0.95, Math.min(3.4, hgt - 4), true, GLASS, 0.98);
        if (isCami && hgt >= 7.8) opening(t, gE + hgt * 0.6, 0.9, 1.1, true, GLASS, 0.98); } }
    }
    // çatı
    const ring = ring0b, n = ring.length / 2;
    const flatRoof = (r, y, col, hs = []) => { const hi = []; let all = r; for (const h of hs) { hi.push(all.length / 2); all = all.concat(h); } r = all; const ix = Earcut.triangulate(r, hi.length ? hi : null, 2); for (let q = 0; q < ix.length; q += 3) tri([r[2 * ix[q]], y, r[2 * ix[q] + 1]], [r[2 * ix[q + 1]], y, r[2 * ix[q + 1] + 1]], [r[2 * ix[q + 2]], y, r[2 * ix[q + 2] + 1]], col); };
    if (flat || holes.length) flatRoof(ring, yT + 0.12, flat ? roofFlat : tile, holes);
    else { let d = Math.min(inR * 0.9, 5.5), inn = null; for (; d >= 0.8; d -= 0.4) { inn = inset(ring, d); if (inn) break; }
      if (!inn) flatRoof(ring, yT + 0.12, tile); else { const out = inset(ring, -0.4) || ring, rise = d * 0.62; roofTop = yT + 0.3 + rise;
        for (let i = 0; i < n; i++) { const j = (i + 1) % n, ex = ring[2 * j] - ring[2 * i], ez = ring[2 * j + 1] - ring[2 * i + 1], l = Math.hypot(ex, ez) || 1; quad([out[2 * i], yT + 0.3, out[2 * i + 1]], [out[2 * j], yT + 0.3, out[2 * j + 1]], [inn[2 * j], roofTop, inn[2 * j + 1]], [inn[2 * i], roofTop, inn[2 * i + 1]], sh(tile, 0.9 + 0.14 * (0.5 + 0.5 * (ez / l)))); }
        flatRoof(inn, roofTop, sh(tile, 0.88)); flatRoof(out, yT + 0.28, sh(frame, 0.8)); } }
    return roofTop; };
    const roofTop = body(ring, yB, yT, front, domed && isCami, inR, holes);
    for (const Q of annex) { const r = Q.ring, [qx, qz, qR] = Q.P0; let q0 = sampleF(qx, qz), q1 = q0; for (let i = 0; i < r.length; i += 2) { const g = sampleF(r[i], r[i + 1]); q0 = Math.min(q0, g); q1 = Math.max(q1, g); }
      const hA = Math.max(4.2, Math.min(Hw * 0.82, 0.6 * Math.sqrt(Q.A) + 1.2)), yA = Math.max(sampleF(qx, qz) + hA, q1 + 3.6); body(r, q0 - 1.6, yA, -1, domed && isCami, qR);
      if (domed && isCami && qR >= 2.6) dome(qx, qz, yA + 0.12, Math.min(qR * 0.7, 4), sh(wall, 1.02), LEAD, 10, 4, 0.6, null); }
    // kubbe / külah / kule
    let ax = [1, 0]; { const o = obb(ring); if (o) ax = [o[2], o[3]]; }
    if (isCami && domed) { const Rd = Math.max(2.2, Math.min(11, inR * 0.78)), dH = Math.max(1, Math.min(2.6, Rd * 0.36));
      tube(pcx, pcz, yT, Rd * 1.22, yT + 0.7, Rd * 1.22, 8, sh(wall, 0.97), Math.PI / 8, 0.12); disc(pcx, pcz, yT + 0.7, Rd * 1.22, 8, roofFlat, Math.PI / 8);
      dome(pcx, pcz, yT + 0.7, Rd, sh(wall, 1.02), LEAD, Rd > 5 ? 16 : 12, Rd > 5 ? 6 : 5, dH, 'alem');
      // büyük yapıda küçük kubbeler: boş kalan çatıya, kenara en uzak yerlerden başlayarak
      if (A > 420) { const picks = [[pcx, pcz, Rd * 1.3]], cand = [], stp = Math.max(1, Math.sqrt(A) / 28); for (let x = bx0; x <= bx1; x += stp) for (let z = bz0; z <= bz1; z += stp) if (pip(ring, x, z) && !holes.some((h) => pip(h, x, z))) { let d = dring(ring, x, z); for (const h of holes) d = Math.min(d, dring(h, x, z)); if (d >= 2.4) cand.push([d, x, z]); } cand.sort((a, b) => b[0] - a[0]);
        for (const [d, x, z] of cand) { if (picks.length > 8) break; const rs = Math.min(d * 0.78, Rd * 0.55, 4.2); if (picks.some((p) => Math.hypot(p[0] - x, p[1] - z) < p[2] + rs * 1.15 + 0.5)) continue; picks.push([x, z, rs * 1.1]); dome(x, z, yT + 0.12, rs, sh(wall, 1.02), LEAD, 10, 4, 0.6, rs > 2.4 ? 'alem' : null); } } }
    else if (S.kind === 'orth') { const Rd = Math.max(1.8, Math.min(5.5, inR * 0.5)); dome(pcx, pcz, roofTop - 0.2, Rd, sh(wall, 1.02), sh(tile, 0.9), 12, 5, Math.max(1.2, Rd * 0.6), ax); }
    else if (S.kind === 'arm') { const Rd = Math.max(1.8, Math.min(4.6, inR * 0.48)); cone(pcx, pcz, roofTop - 0.2, Rd, sh(wall, 0.98), [118, 108, 104], Math.max(1.6, Rd * 0.9), ax); }
    else if (S.kind === 'west') { const w = Math.max(3.4, Math.min(S.w || 5.5, inR * 1.5)) / 2, hT = Math.max(Hw * 1.9, Math.min(S.h || 26, 32)), o = obb(ring); let tx = pcx, tz = pcz;
      if (o) { let best = -1e9; for (const sg of [-1, 1]) { const x = o[0] + o[2] * sg * (o[4] - w - 0.4), z = o[1] + o[3] * sg * (o[4] - w - 0.4); if (!pip(ring, x, z) || dring(ring, x, z) < w * 0.6) continue; const sc = -roadEdge(x, z); if (sc > best) { best = sc; tx = x; tz = z; } } }
      const yK = gC + hT * 0.7, C4 = (y, k = 1) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [tx + (ax[0] * a - ax[1] * b) * w * k, y, tz + (ax[1] * a + ax[0] * b) * w * k]), B0 = C4(yT - 0.5), B1 = C4(yK), B2 = C4(yK, 1.12);
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(B0[i], B0[j], B1[j], B1[i], sh(wall, i % 2 ? 0.96 : 1.03));
        const m0 = [(B1[i][0] * 0.7 + B1[j][0] * 0.3), 0, (B1[i][2] * 0.7 + B1[j][2] * 0.3)], m1 = [(B1[i][0] * 0.3 + B1[j][0] * 0.7), 0, (B1[i][2] * 0.3 + B1[j][2] * 0.7)], ox = (B1[i][0] + B1[j][0]) / 2 - tx, oz = (B1[i][2] + B1[j][2]) / 2 - tz, ol = Math.hypot(ox, oz) || 1, ex = (ox / ol) * 0.06, ez = (oz / ol) * 0.06;
        quad([m0[0] + ex, yK - 4.2, m0[2] + ez], [m1[0] + ex, yK - 4.2, m1[2] + ez], [m1[0] + ex, yK - 1.2, m1[2] + ez], [m0[0] + ex, yK - 1.2, m0[2] + ez], [40, 44, 52]);
        tri(B2[i], B2[j], [tx, gC + hT, tz], sh([96, 104, 116], i % 2 ? 0.9 : 1.05)); quad(B1[i], B1[j], B2[j], B2[i], sh(frame, 0.85)); }
      cross(tx, tz, gC + hT - 0.1, ax[0], ax[1], 1.1); }
    // minare: taban alanının köşelerinden, yoldan uzak ve eski yerine en yakın olanı
    if (isCami) { const want = S.mins.length || (S.big ? 1 : 0), rm = Math.max(0.8, Math.min(1.35, 0.72 + A * 0.0007)), Hm = Math.max(15, Math.min(40, Math.max(Hw * 2.3, (S.mins[0]?.[2] || 22) * (A < 170 ? 0.75 : 1) * (S.big ? 1.5 : 1)))), used = [];
      for (let m = 0; m < Math.min(2, want); m++) { let best = null, bs = -1e9; const tgt = S.mins[m];
        for (let i = 0; i < n; i++) { const p = (i + n - 1) % n, q = (i + 1) % n, x = ring[2 * i], z = ring[2 * i + 1], e1x = x - ring[2 * p], e1z = z - ring[2 * p + 1], e2x = ring[2 * q] - x, e2z = ring[2 * q + 1] - z; if (e1x * e2z - e1z * e2x <= 0) continue; // içbükey köşe
          const ox = x - pcx, oz = z - pcz, ol = Math.hypot(ox, oz) || 1, mx = x + (ox / ol) * rm * 0.5, mz = z + (oz / ol) * rm * 0.5, re = roadEdge(mx, mz); if (re < rm * 1.5 + 1.6 || isWater(mx, mz)) continue; if (used.some((u) => Math.hypot(u[0] - mx, u[1] - mz) < 6)) continue;
          const sc = Math.min(re, 12) * 0.4 - (tgt ? Math.min(30, Math.hypot(tgt[0] - mx, tgt[1] - mz)) : 0) + (i === front || q === front ? 2 : 0); if (sc > bs) { bs = sc; best = [mx, mz]; } }
        if (!best) { st.minareYok++; continue; } used.push(best); st.minare++; minaret(best[0], best[1], sampleF(best[0], best[1]), rm, Hm, Math.min(yT + 0.4, sampleF(best[0], best[1]) + Hm * 0.5), sh(wall, 0.98), [232, 226, 210]); } }
    st.ucgen += (V.length - v0) / 3; if (isCami) st.cami++; else st.kilise++;
  }
  // eski parçaların üçgenleri karolardan çıkarılır
  { const rmT = LMSRC.map(() => null); for (const C of comps) if (C.rm) { const s = rmT[C.ti] || (rmT[C.ti] = new Set()); for (const k of C.tris) s.add(k); }
    LMSRC.forEach((T, ti) => { const s = rmT[ti]; if (!s) return; const keep = []; for (let k = 0; k < T.ni; k += 3) if (!s.has(k)) keep.push(T.idx[k], T.idx[k + 1], T.idx[k + 2]); T.idx = Uint32Array.from(keep); T.ni = keep.length; }); }
  // yeni karolar (1 km)
  for (const [k, { V: VV, K: KK }] of tiles) { const [i, j] = k.split(',').map(Number), n = VV.length, col = new Uint8Array(n * 3); for (let q = 0; q < n; q++) { col[3 * q] = KK[q][0]; col[3 * q + 1] = KK[q][1]; col[3 * q + 2] = KK[q][2]; }
    const idx = new Uint32Array(n); for (let q = 0; q < n; q++) idx[q] = q;
    LMSRC.push({ t: [500 + i, 500 + j, i * 1000 + 500, j * 1000 + 500, n], ox: i * 1000 - 200, oz: j * 1000 - 200, pos: { length: n * 3 }, col, idx, ni: n, P: (q) => VV[q], worship: true }); }
  log(`ibadet yapıları: ${st.cami} cami, ${st.kilise} kilise yeniden kuruldu (${st.ek} ek yapıyla; ${st.ucgen} üçgen, ${st.minare} minare; ${st.minareYok} minareye yer bulunamadı); ${st.parca} eski parça ve ${dropV2.size} sıradan bina çıkarıldı; ${st.kirpilan} taban alanı yola göre kırpıldı`);
  log(`  gerçek modeli olan (dokunulmadı): ${st.model.join(', ') || '-'}`);
  log(`  taban alanı bulunamayan: ${st.yok.length} ${st.yok.slice(0, 12).join(', ')}; çok dar: ${st.dar.join(', ') || '-'}; aynı yapıya ikinci kayıt: ${st.cift.join(', ') || '-'}; ortasından yol geçen: ${st.yol.join(', ') || '-'}`);
  return { rings, dropV2, names, stats: st, dbg };
}

/** Simge yapı karolarındaki parçaları, birbirine değenleri tek öbek sayarak grupla (yere değiyor mu, altında ne var sorularına yanıt için). */
export function lmClusters({ LMSRC, sampleF }) {
  const comps = [], G = new Map(), CELL = 2;
  LMSRC.forEach((T, ti) => { if (T.nocut || T.worship) return; const nv = T.pos.length / 3, w = new Int32Array(nv), key = new Map(); let nw = 0;
    for (let i = 0; i < nv; i++) { const k = T.pos[3 * i] + T.pos[3 * i + 1] * 65536 + T.pos[3 * i + 2] * 4294967296; let id = key.get(k); if (id === undefined) { id = nw++; key.set(k, id); } w[i] = id; }
    const par = new Int32Array(nw); for (let i = 0; i < nw; i++) par[i] = i; const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    for (let k = 0; k < T.ni; k += 3) { const a = find(w[T.idx[k]]), b = find(w[T.idx[k + 1]]); if (a !== b) par[a] = b; const b2 = find(b), c = find(w[T.idx[k + 2]]); if (c !== b2) par[c] = b2; }
    const M = new Map();
    for (let k = 0; k < T.ni; k += 3) { const rt = find(w[T.idx[k]]); let C = M.get(rt); if (!C) { C = { id: comps.length, ti, tris: [], low: 1e9, hi: 0, x: 0, z: 0, bx0: 1e9, bx1: -1e9, bz0: 1e9, bz1: -1e9, band: [] }; M.set(rt, C); comps.push(C); } C.tris.push(k);
      const A = T.P(T.idx[k]), B = T.P(T.idx[k + 1]), D = T.P(T.idx[k + 2]), e = Math.max(Math.hypot(A[0] - B[0], A[2] - B[2]), Math.hypot(B[0] - D[0], B[2] - D[2]), Math.hypot(D[0] - A[0], D[2] - A[2])), n = Math.max(1, Math.ceil(e / 1.6));
      for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const a = u / n, b = v / n, c = 1 - a - b, x = A[0] * a + B[0] * b + D[0] * c, y = A[1] * a + B[1] * b + D[1] * c, z = A[2] * a + B[2] * b + D[2] * c, h = y - sampleF(x, z); if (h < C.low) { C.low = h; C.x = x; C.z = z; } if (h > C.hi) C.hi = h; if (x < C.bx0) C.bx0 = x; if (x > C.bx1) C.bx1 = x; if (z < C.bz0) C.bz0 = z; if (z > C.bz1) C.bz1 = z;
        if (h > 0.5 && h < 3.2) C.band.push(x, z);
        const ck = Math.floor(x / CELL) * 100003 + Math.floor(z / CELL); let l = G.get(ck); if (!l) { l = []; G.set(ck, l); } const L = l.length; if (L >= 3 && l[L - 3] === C.id) { if (y < l[L - 2]) l[L - 2] = y; if (y > l[L - 1]) l[L - 1] = y; } else l.push(C.id, y, y); } } });
  const par = new Int32Array(comps.length); for (let i = 0; i < par.length; i++) par[i] = i; const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  for (const l of G.values()) for (let a = 0; a < l.length; a += 3) for (let b = a + 3; b < l.length; b += 3) { if (l[a] === l[b]) continue; if (l[a + 1] <= l[b + 2] + 0.9 && l[b + 1] <= l[a + 2] + 0.9) { const p = find(l[a]), q = find(l[b]); if (p !== q) par[p] = q; } }
  const cl = new Map(); for (const C of comps) { const r = find(C.id); C.root = r; let c = cl.get(r); if (!c) { c = { low: 1e9, hi: 0, tris: 0, list: [], x: 0, z: 0, x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9, gone: false }; cl.set(r, c); } c.list.push(C); c.tris += C.tris.length; if (C.low < c.low) { c.low = C.low; c.x = C.x; c.z = C.z; } c.hi = Math.max(c.hi, C.hi); c.x0 = Math.min(c.x0, C.bx0); c.x1 = Math.max(c.x1, C.bx1); c.z0 = Math.min(c.z0, C.bz0); c.z1 = Math.max(c.z1, C.bz1); }
  /** işaretlenen öbeklerin üçgenlerini karolardan çıkar */
  const apply = () => { const rm = LMSRC.map(() => null); let n = 0; for (const c of cl.values()) for (const C of c.list) { if (!c.gone && !C.gone) continue; const q = rm[C.ti] || (rm[C.ti] = new Set()); for (const k of C.tris) q.add(k); n += C.tris.length; }
    LMSRC.forEach((T, ti) => { const q = rm[ti]; if (!q) return; const keep = []; for (let k = 0; k < T.ni; k += 3) if (!q.has(k)) keep.push(T.idx[k], T.idx[k + 1], T.idx[k + 2]); T.idx = Uint32Array.from(keep); T.ni = keep.length; }); return n; };
  return { comps, G, CELL, cl, apply };
}

/** Havada kalan artıklar: yere değmeyen, altında da kendi yapısı olmayan parça öbekleri (eski haritadan kalma yer tutucu kubbeler, çatı parçaları) işaretlenir. */
export function dropFloating({ K, sampleF, inGrid, log }) {
  const { comps, G, CELL, cl } = K;
  // altında başka bir yapı parçası (çatı, duvar) varsa havada sayılmaz: revak kubbeleri, çatı üstü külahlar yerinde kalır
  const sup = new Map(); // öbek → [hücre sayısı, altı dolu hücre sayısı]
  for (const [ck, l] of G) { const gx = Math.floor(ck / 100003 + 0.5), gz = ck - gx * 100003, g = sampleF((gx + 0.5) * CELL, (gz + 0.5) * CELL);
    for (let a = 0; a < l.length; a += 3) { const r = comps[l[a]].root, c = cl.get(r); if (c.low < 4.5) continue; let s = sup.get(r); if (!s) { s = [0, 0]; sup.set(r, s); } s[0]++;
      for (let b = 0; b < l.length; b += 3) if (comps[l[b]].root !== r && l[b + 2] < l[a + 1] + 0.6 && l[b + 2] > g + 1.5) { s[1]++; break; } } }
  const out = []; let nT = 0;
  for (const [r, c] of cl) { if (c.low < 4.5 || c.tris > 1500 || !inGrid(c.x, c.z)) continue; const s = sup.get(r) || [1, 0]; if (s[1] / s[0] > 0.2) continue;
    // yalnız tanınan artıklar: yer tutucu kubbe/külah takımı ya da tek başına duran geniş çatı parçası (kule külahı gibi gerçek parçalara dokunulmaz)
    const kit = c.tris >= 56 && c.tris <= 240 && c.x1 - c.x0 < 30 && c.z1 - c.z0 < 30, shard = c.tris <= 6 && (c.x1 - c.x0) * (c.z1 - c.z0) >= 30 && c.low < 22; if (!kit && !shard) continue;
    out.push([c.tris, Math.round(c.x), Math.round(c.z), +c.low.toFixed(1)]); c.gone = true; nT += c.tris; }
  out.sort((a, b) => b[0] - a[0]);
  log(`havada kalan artıklar: ${out.length} öbek, ${nT} üçgen çıkarıldı. En büyükleri [üçgen, x, z, yerden yükseklik]: ${JSON.stringify(out.slice(0, 16))}`);
  return out;
}

/** Yolun üstünde kalan eski bina gövdeleri: v2 haritasına eski haritadan pişirilmiş düz kutu gövdeler (duvar + çatı).
 *  Yol ekseni içlerinden ya da dibinden geçiyorsa, sıradan binalarda olduğu gibi bütünüyle çıkarılır;
 *  yoksa yol açılırken yarım kesilip içi boş bir kabuk olarak kalıyorlardı. Gerçek simge yapılara (büyük, ayrıntılı ya da korunan) dokunulmaz. */
export function dropRoadBodies({ K, R, protect, inGrid, log }) {
  const RC = 20, RH = new Map();
  for (const r of R) { if (r.bridge) continue; const P = r.pts, c = r.w[0], half = r.w[1] / 2, minHalf = c === 7 || c === 8 ? 0.9 : 1.2, fl = c >= 6 ? minHalf + 0.2 : Math.max(1.6, half * 0.55);
    for (let i = 0; i + 1 < P.length; i++) for (let q = 0; q < 4; q++) { const x = P[i][0] + (P[i + 1][0] - P[i][0]) * q / 4, z = P[i][1] + (P[i + 1][1] - P[i][1]) * q / 4, k = Math.floor(x / RC) * 100003 + Math.floor(z / RC); let l = RH.get(k); if (!l) { l = []; RH.set(k, l); } l.push(x, z, fl + 0.9); } }
  const near = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = RH.get((Math.floor(x / RC) + a) * 100003 + Math.floor(z / RC) + b); if (!l) continue; for (let q = 0; q < l.length; q += 3) if (Math.hypot(l[q] - x, l[q + 1] - z) < l[q + 2]) return true; } return false; };
  const out = []; let nT = 0;
  for (const c of K.cl.values()) { if (c.gone || c.low > 1.5 || c.tris > 200 || c.hi < 4.5 || !inGrid(c.x, c.z)) continue;
    // düz kutu gövde: kubbe, minare gibi yuvarlak / ince uzun parçası olmayan öbek
    if (c.list.some((C) => C.tris.length > 60 || (Math.max(C.bx1 - C.bx0, C.bz1 - C.bz0) < 5.5 && C.hi - C.low > 8))) continue;
    if (protect.some(([x, z]) => x > c.x0 - 30 && x < c.x1 + 30 && z > c.z0 - 30 && z < c.z1 + 30)) continue;
    const hitC = c.list.filter((C) => { for (let i = 0; i < C.band.length; i += 2) if (near(C.band[i], C.band[i + 1])) return true; return false; }); if (!hitC.length) continue;
    // yolun değdiği gövdeler ve onların üstündeki çatılar
    for (const C of c.list) { const cx = (C.bx0 + C.bx1) / 2, cz = (C.bz0 + C.bz1) / 2; if (hitC.includes(C) || (C.band.length === 0 && hitC.some((H) => cx > H.bx0 - 0.5 && cx < H.bx1 + 0.5 && cz > H.bz0 - 0.5 && cz < H.bz1 + 0.5))) { if (!process.env.NORB) C.gone = true; nT += C.tris.length; } }
    const H = hitC[0]; out.push([hitC.reduce((a, C) => a + C.tris.length, 0), Math.round((H.bx0 + H.bx1) / 2), Math.round((H.bz0 + H.bz1) / 2), Math.round((H.bx1 - H.bx0) * (H.bz1 - H.bz0))]); }
  out.sort((a, b) => b[3] - a[3]);
  log(`yol üstündeki eski gövdeler: ${out.length} öbek, ${nT} üçgen çıkarıldı. En büyükleri [üçgen, x, z, kapladığı alan]: ${JSON.stringify(out.slice(0, 14))}`);
  return out;
}
