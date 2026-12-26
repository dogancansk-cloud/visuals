// Yol ağı: bütün harita için OpenStreetMap yolları (tools/data/osm_roads.json.gz, Overture Maps 2026-11-18 üzerinden).
// Önceden Avrupa yakası eski sürüş oyununun verisinden (drive_world.json), Anadolu yakası İstanbul 3D v2 haritasının ad ve
// tek yön bilgisi olmayan yol karolarından geliyordu. İkisinde de eksik ve kopuk yerler vardı (haritanın batı ve kuzey şeridinde
// sokaksız mahalleler, kavşağa 2–10 m kala biten yollar, kavşaksız kesişen köprüler). Burada:
//   • parçalar köprü/tünel sınırlarından bölünür; tüneller atılır (yer altı), köprüler işaretli kalır, kat (level) taşınır
//   • kapalı (araca yasak) ve yaya yolları alınmaz; tek yön OSM'den (ters yönlü olan çevrilir)
//   • aynı yerde üst üste iki yol (çift kayıt) varsa biri atılır
//   • Avrupa yakasında eski verideki şerit sayısı ve genişlik, eşleşen yola aktarılır (OSM şerit bilgisi bu kopyada yok)
//   • kavşak olmayan köşeler sınıfına göre yuvarlatılır (viraj): kavşak noktaları yerinden oynamaz
//   • 15 Temmuz Şehitler Köprüsü'nün ekseni modeli için çıkarılır
import fs from 'node:fs';
import zlib from 'node:zlib';

const CLASS = {
  motorway: { code: 1, one: [10.5, 3], two: [21, 6], r: 400, g: 0.06, s: 2.5 },
  trunk: { code: 1, one: [9.6, 3], two: [12.8, 4], r: 200, g: 0.08, s: 2.5 },
  primary: { code: 2, one: [6.4, 2], two: [8, 2], r: 80, g: 0.12, s: 2 },
  secondary: { code: 3, one: [6.5, 2], two: [7.5, 2], r: 50, g: 0.14, s: 1.8 },
  tertiary: { code: 4, one: [7, 2], two: [7, 2], r: 30, g: 0.16, s: 1.5 },
  unclassified: { code: 6, one: [5.5, 1], two: [5.5, 2], r: 10, g: 0.22, s: 1 },
  residential: { code: 6, one: [5.5, 1], two: [5.5, 2], r: 10, g: 0.22, s: 1 },
  living_street: { code: 7, one: [4.6, 1], two: [4.6, 2], r: 7, g: 0.24, s: 0.8 },
  pedestrian: { code: 7, one: [4.6, 1], two: [4.6, 2], r: 7, g: 0.24, s: 0.8 },
  service: { code: 8, one: [3.6, 1], two: [3.6, 2], r: 6, g: 0.24, s: 0.8 },
};
const LINK = { one: [4.8, 1], two: [6, 2], r: 60, g: 0.10, s: 2 };
const DRIVABLE = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'service']);
/** yol sınıfına göre köşe yuvarlatma yarıçapı ve eğim sınırı (prep'teki yükseklik çözümü de kullanır) */

const lenOf = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };

/** çoklu çizgiyi parça boyunca t (0–1) değerlerinden böler: [[t0, t1, noktalar], ...] */
function splitAt(pts, ts) {
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = cum[cum.length - 1] || 1, cuts = [0, ...[...new Set(ts)].filter((t) => t > 1e-4 && t < 1 - 1e-4).sort((a, b) => a - b), 1];
  const at = (s) => { let k = 0; while (k < pts.length - 2 && cum[k + 1] < s) k++; const f = (s - cum[k]) / ((cum[k + 1] - cum[k]) || 1); return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f]; };
  const out = [];
  for (let c = 0; c + 1 < cuts.length; c++) { const s0 = cuts[c] * L, s1 = cuts[c + 1] * L; if (s1 - s0 < 0.05) continue;
    const p = [c === 0 ? pts[0] : at(s0)]; for (let k = 1; k < pts.length - 1; k++) if (cum[k] > s0 + 0.05 && cum[k] < s1 - 0.05) p.push(pts[k]); p.push(c === cuts.length - 2 ? pts[pts.length - 1] : at(s1));
    out.push([cuts[c], cuts[c + 1], p]); }
  return out;
}
/** çoklu çizginin dikdörtgen içinde kalan kısımları */
function clip(pts, [x0, z0, x1, z1]) {
  const inside = (p) => p[0] >= x0 && p[0] <= x1 && p[1] >= z0 && p[1] <= z1;
  const cross = (a, b) => { let t0 = 0, t1 = 1; const dx = b[0] - a[0], dz = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - x0], [dx, x1 - a[0]], [-dz, a[1] - z0], [dz, z1 - a[1]]]) { if (p === 0) { if (q < 0) return null; continue; } const r = q / p; if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); }
    return t0 <= t1 ? [t0, t1] : null; };
  const out = []; let cur = null;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], c = cross(a, b); if (!c) { if (cur) { out.push(cur); cur = null; } continue; }
    const pa = c[0] > 0 ? [a[0] + (b[0] - a[0]) * c[0], a[1] + (b[1] - a[1]) * c[0]] : a, pb = c[1] < 1 ? [a[0] + (b[0] - a[0]) * c[1], a[1] + (b[1] - a[1]) * c[1]] : b;
    if (!cur) cur = [pa]; cur.push(pb); if (c[1] < 1) { out.push(cur); cur = null; } }
  if (cur) out.push(cur);
  return out.map((p) => p.map((q) => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10])).filter((p) => p.length >= 2 && lenOf(p) > 0.3);
}

/** çizginin yasak alanda (kes) kalmayan kısımları: sınır, komşu iki nokta arasında ikiye bölerek bulunur */
function kirp(pts, kes) {
  const out = []; let cur = null; const sinir = (a, b) => { let u = a, v = b; for (let i = 0; i < 14; i++) { const m = [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; if (kes(m[0], m[1])) v = m; else u = m; } return [Math.round(u[0] * 10) / 10, Math.round(u[1] * 10) / 10]; };
  for (let i = 0; i < pts.length; i++) { const p = pts[i], k = kes(p[0], p[1]); if (k) { if (cur) { cur.push(sinir(pts[i - 1], p)); out.push(cur); cur = null; } } else { if (!cur) cur = i ? [sinir(p, pts[i - 1])] : []; cur.push(p); } }
  if (cur) out.push(cur); return out.filter((q) => q.length >= 2 && lenOf(q) > 0.3);
}

/** OSM parçalarını okur, köprü/tünel/kat sınırlarından böler. kes(x, z): bbox içinde olup alınmayacak yer */
export function loadPieces(file, bbox, kes = null) {
  const d = JSON.parse(zlib.gunzipSync(fs.readFileSync(file)));
  const out = [], portals = []; let tun = 0, closed = 0;
  // ham OSM düğüm derecesi (bütün yol sınıfları, kapalılar dahil): derecesi 1 olan uç OSM'de de çıkmazdır
  const rawDeg = new Map(); for (const s of d.segs) { const xz = s[5], n = xz.length / 2; for (let i = 0; i < n; i++) { const k = `${xz[2 * i]},${xz[2 * i + 1]}`; rawDeg.set(k, (rawDeg.get(k) || 0) + (i === 0 || i === n - 1 ? 1 : 2)); } }
  const [bx0, bz0, bx1, bz1] = bbox, onEdge = (p) => Math.abs(p[0] - bx0) < 0.2 || Math.abs(p[0] - bx1) < 0.2 || Math.abs(p[1] - bz0) < 0.2 || Math.abs(p[1] - bz1) < 0.2 || (!!kes && [[0.5, 0], [0, 0.5], [0, -0.5]].some(([a, b]) => kes(p[0] + a, p[1] + b)));
  const deadEnd = (p) => { const k = `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`, g = rawDeg.get(k); return g === undefined ? onEdge(p) : g === 1; };
  for (const s of d.segs) {
    const [ci, link, one, isClosed, ni, xz, br, tn, lv, osm] = s, cls = d.cls[ci];
    if (!DRIVABLE.has(cls) && cls !== 'pedestrian') continue; // yaya yolu yalnız eski tramvaylı caddeyle eşleşirse kalır (aşağıda)
    // araca kapalı yol alınmaz; ama ana caddeler (tramvaylı Ordu Caddesi, Divanyolu gibi) eski oyundaki gibi sürülebilir kalır
    if (isClosed && !['primary', 'secondary', 'tertiary'].includes(cls)) { closed++; continue; }
    const pts = []; for (let i = 0; i < xz.length; i += 2) { const p = [xz[i] / 10, xz[i + 1] / 10]; if (!pts.length || p[0] !== pts[pts.length - 1][0] || p[1] !== pts[pts.length - 1][1]) pts.push(p); }
    if (pts.length < 2) continue;
    const ts = [...br.flat(), ...tn.flat(), ...lv.flatMap((r) => [r[0], r[1]])];
    for (const [t0, t1, p0] of splitAt(pts, ts)) {
      const tm = (t0 + t1) / 2, isT = tn.some((r) => tm >= r[0] && tm <= r[1]), isB = br.some((r) => tm >= r[0] && tm <= r[1]), lev = (lv.find((r) => tm >= r[0] && tm <= r[1]) || [0, 0, 0])[2];
      // tünel: yer altı yolu atılır. Kısa ve kat bilgisi eksi olmayan "tünel" ise bir yapının altından geçiştir
      // (Bozdoğan Kemeri'nin gözleri, bina altı geçitler): oyunda açık yol olarak kalır.
      // tünel: uzun olan (yer altı yolu) atılır, ağzı kaydedilir. Kısa olan iki türlü: kat bilgisi eksi değilse yapı altı geçit
      // (Bozdoğan Kemeri gözleri, bina altı); eksiyse kavşak altı geçit (alt geçit). Alt geçit oyunda yer altına inemez: yol
      // kesilmesin diye aynı kotta kalır, üstünden geçen yolla kavşak olur.
      const tl = lenOf(p0);
      if (isT && tl > (lev < 0 ? 220 : 60)) { tun++; portals.push(p0[0], p0[p0.length - 1]); continue; }
      for (const p of clip(one < 0 ? p0.slice().reverse() : p0, bbox).flatMap((q) => (kes && q.some((v) => kes(v[0], v[1])) ? kirp(q, kes) : [q]))) out.push({ cls, link: !!link, oneway: one !== 0, name: ni >= 0 ? d.names[ni] : null, pts: p, bridge: isB, level: isT ? 0 : lev, passage: isT && lev >= 0, underpass: isT && lev < 0, osm, dead: [deadEnd(p[0]), deadEnd(p[p.length - 1])] });
    }
  }
  return { pieces: out, tunnels: tun, closed, portals };
}

/** köşe yuvarlatma: kavşak olmayan iç köşelere sınıfına göre yay; yay teğeti komşu kenarın %45'ini geçmez */
export function fillet(pts, R, fixed, smax = 1) {
  if (pts.length < 3) return pts;
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const A = pts[i - 1], B = pts[i], C = pts[i + 1];
    if (fixed(B)) { out.push(B); continue; }
    const l1 = Math.hypot(B[0] - A[0], B[1] - A[1]), l2 = Math.hypot(C[0] - B[0], C[1] - B[1]); if (l1 < 0.2 || l2 < 0.2) { out.push(B); continue; }
    const u1 = [(B[0] - A[0]) / l1, (B[1] - A[1]) / l1], u2 = [(C[0] - B[0]) / l2, (C[1] - B[1]) / l2];
    const cr = u1[0] * u2[1] - u1[1] * u2[0], dt = u1[0] * u2[0] + u1[1] * u2[1], th = Math.atan2(Math.abs(cr), dt); // sapma açısı
    if (th < 0.035 || th > 2.6) { out.push(B); continue; } // 2°'den küçük ya da geri dönüş
    // yarıçap: sınıf üst sınırı ve köşeden içeri en çok smax metre kayma (dik köşede yol köşedeki binaya girmesin)
    const tanH = Math.tan(th / 2), rs = smax / Math.max(1e-6, 1 / Math.cos(th / 2) - 1); let t = Math.min(Math.min(R, rs) * tanH, 0.45 * l1, 0.45 * l2); if (t < 0.25) { out.push(B); continue; }
    const r = t / tanH, P1 = [B[0] - u1[0] * t, B[1] - u1[1] * t], sgn = cr > 0 ? 1 : -1, nx = -u1[1] * sgn, nz = u1[0] * sgn, O = [P1[0] + nx * r, P1[1] + nz * r];
    const n = Math.max(1, Math.ceil(th / 0.2)), a0 = Math.atan2(P1[1] - O[1], P1[0] - O[0]);
    for (let k = 0; k <= n; k++) { const a = a0 + sgn * th * k / n; out.push([Math.round((O[0] + Math.cos(a) * r) * 10) / 10, Math.round((O[1] + Math.sin(a) * r) * 10) / 10]); }
  }
  out.push(pts[pts.length - 1]);
  return out.filter((p, i) => i === 0 || p[0] !== out[i - 1][0] || p[1] !== out[i - 1][1]);
}

/**
 * Eski harita çerçevesi: eski haritanın (istanbul3d) binaları, simge yapıları, surları, camileri ve eski yol verisi doğu-batı yönünde
 * %0,0568 kısa ölçekle yerleştirilmiş (x = gerçek x × 0,999432; batıda x = −5000'de 2,8 m, doğuda x = 2500'de 1,4 m kayma). v2 haritasının
 * kendi binaları ve OSM gerçek ölçekte. Oyundaki binaların %63'ü eski biçimden geldiği için yollar, eski haritanın kapsadığı yerde
 * eski çerçeveye, kapsamadığı yerde (en batı şerit, Anadolu yakası, Ortaköy) gerçek çerçeveye oturtulur; arada 500 m'de yumuşak geçiş.
 * oldPts: eski harita binalarının merkezleri.
 */
export function frameShift(oldPts) {
  const C = 100, cnt = new Map(); for (const [x, z] of oldPts) { const k = Math.floor(x / C) * 100003 + Math.floor(z / C); cnt.set(k, 1); }
  const cache = new Map();
  const w = (x, z) => { const ci = Math.floor(x / C), cj = Math.floor(z / C), key = ci * 100003 + cj; let v = cache.get(key); if (v !== undefined) return v; let s = 0, n = 0; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { n++; if (cnt.has((ci + a) * 100003 + cj + b)) s++; } v = Math.min(1, s / n * 2.2); cache.set(key, v); return v; };
  return (x, z) => x * (1 - 0.000568 * w(x, z));
}

/** Çerçeve ağırlığı binalardan: 50 m hücrelerde eski biçimli bina oranı (5×5 hücre penceresi; az bina varsa 9×9; hiç yoksa eski harita varlığı). */
export function frameShiftB(samples, oldPts) {
  const C = 50, all = new Map(), old = new Map(); for (const [x, z, o] of samples) { const k = Math.floor(x / C) * 100003 + Math.floor(z / C); all.set(k, (all.get(k) || 0) + 1); if (o) old.set(k, (old.get(k) || 0) + 1); }
  const fb = frameShift(oldPts), cache = new Map();
  const wc = (ci, cj) => { const key = ci * 100003 + cj; let v = cache.get(key); if (v !== undefined) return v; const x = (ci + 0.5) * C, z = (cj + 0.5) * C;
    for (const R of [2, 4]) { let a = 0, o = 0; for (let p = -R; p <= R; p++) for (let q = -R; q <= R; q++) { const k = (ci + p) * 100003 + cj + q; a += all.get(k) || 0; o += old.get(k) || 0; } if (a >= 6) { v = Math.min(1, (o / a) * 1.4); break; } }
    if (v === undefined) v = Math.abs(x) > 1 ? (x - fb(x, z)) / (0.000568 * x) : 1; cache.set(key, v); return v; };
  // hücre merkezleri arasında çift doğrusal ara değer: kayma yol boyunca basamaksız değişir
  const w = (x, z) => { const fx = x / C - 0.5, fz = z / C - 0.5, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j; return (wc(i, j) * (1 - u) + wc(i + 1, j) * u) * (1 - v) + (wc(i, j + 1) * (1 - u) + wc(i + 1, j + 1) * u) * v; };
  return (x, z) => x * (1 - 0.000568 * w(x, z));
}

export function buildRoadNetwork({ world, V2M, file, bbox, kes = null, log, oldPts = [], frameSamples = null, frame = null }) {
  const { x0: X0, z0: Z0, w: W, d: D } = V2M;
  // ---- kara maskesi (20 m) ve yakalar: v2 haritasının deniz çokgenlerinden ----
  const MS = 20, mw = Math.ceil(W / MS), mh = Math.ceil(D / MS), sea = new Uint8Array(mw * mh);
  for (const poly of V2M.sea) { let za = 1e9, zb = -1e9; for (let i = 1; i < poly[0].length; i += 2) { za = Math.min(za, poly[0][i]); zb = Math.max(zb, poly[0][i]); }
    for (let j = Math.max(0, Math.ceil((za - Z0) / MS - 0.5)); j <= Math.min(mh - 1, Math.floor((zb - Z0) / MS - 0.5)); j++) { const z = Z0 + (j + 0.5) * MS, xs = [];
      for (const r of poly) for (let a = 0, c = r.length - 2; a < r.length; c = a, a += 2) { const z1 = r[a + 1], z2 = r[c + 1]; if ((z1 > z) !== (z2 > z)) xs.push(r[a] + (z - z1) / (z2 - z1) * (r[c] - r[a])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] - X0) / MS - 0.5)); i <= Math.min(mw - 1, Math.floor((xs[k + 1] - X0) / MS - 0.5)); i++) sea[j * mw + i] = 1; } }
  const lab = new Uint8Array(mw * mh);
  const fill = (sx, sz, id) => { const si = Math.round((sx - X0) / MS - 0.5), sj = Math.round((sz - Z0) / MS - 0.5), st = [sj * mw + si]; lab[st[0]] = id;
    while (st.length) { const c = st.pop(), i = c % mw, j = (c - i) / mw; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= mw || jj >= mh) continue; const q = jj * mw + ii; if (!sea[q] && !lab[q]) { lab[q] = id; st.push(q); } } } };
  fill(-400, -240, 1); fill(3560, -60, 2);
  /** 0 deniz ya da adacık, 1 Avrupa, 2 Anadolu (v2 haritasının kapsamı dışında: batıdaki eski veri alanı Avrupa sayılır) */
  const side = (x, z) => { const i = Math.floor((x - X0) / MS), j = Math.floor((z - Z0) / MS); if (i < 0 && x > -7000 && z > Z0 && z < Z0 + D) return 1; return i < 0 || j < 0 || i >= mw || j >= mh ? 0 : lab[j * mw + i]; };
  const isSea = (x, z) => { const i = Math.floor((x - X0) / MS), j = Math.floor((z - Z0) / MS); return i < 0 || j < 0 || i >= mw || j >= mh ? false : sea[j * mw + i] === 1; };

  // ---- 1) OSM parçaları ----
  const { pieces, tunnels, closed, portals } = loadPieces(file, bbox, kes);
  const fx = frame || (frameSamples ? frameShiftB(frameSamples, oldPts) : frameShift(oldPts)); let maxShift = 0;
  for (const p of pieces) for (const q of p.pts) { const nx = Math.round(fx(q[0], q[1]) * 10) / 10; maxShift = Math.max(maxShift, Math.abs(nx - q[0])); q[0] = nx; }
  for (const p of pieces) p.deadXZ = [p.dead[0] ? p.pts[0].slice() : null, p.dead[1] ? p.pts[p.pts.length - 1].slice() : null];
  const P = pieces.filter((p) => !(p.cls === 'service' && lenOf(p.pts) < 12));
  for (const p of P) { const spec = p.link && p.cls !== 'service' ? LINK : CLASS[p.cls]; p.code = p.link && CLASS[p.cls].code <= 4 ? 5 : CLASS[p.cls].code; [p.width, p.lanes] = p.oneway ? spec.one : spec.two; p.rad = spec.r; p.grade = spec.g; p.smax = spec.s; p.len = lenOf(p.pts); }

  // ---- 2) çift kayıt: aynı kotta, 2,5 m içinde, aynı doğrultuda, kısa olanın %80'ini örten başka yol ----
  let nShadow = 0;
  { const SC = 30, SH = new Map(); const rank = (r) => r.code * 100 - r.width;
    P.forEach((r, ri) => { for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; for (let a = Math.floor((Math.min(ax, bx) - 3) / SC); a <= Math.floor((Math.max(ax, bx) + 3) / SC); a++) for (let c = Math.floor((Math.min(az, bz) - 3) / SC); c <= Math.floor((Math.max(az, bz) + 3) / SC); c++) { const k = a * 100003 + c; (SH.get(k) || SH.set(k, []).get(k)).push(ri, i); } } });
    const drop = new Set();
    for (let ri = 0; ri < P.length; ri++) { const r = P[ri]; if (r.len < 8) continue; const cov = new Map();
      for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.3) continue; const hx = (bx - ax) / L, hz = (bz - az) / L, n = Math.max(1, Math.round(L / 4));
        for (let q = 0; q < n; q++) { const mx = ax + (bx - ax) * (q + 0.5) / n, mz = az + (bz - az) * (q + 0.5) / n, l = SH.get(Math.floor(mx / SC) * 100003 + Math.floor(mz / SC)); if (!l) continue; const seen = new Set();
          for (let e = 0; e < l.length; e += 2) { const oi = l[e]; if (oi === ri || seen.has(oi)) continue; const o = P[oi]; if (o.bridge !== r.bridge || o.level !== r.level) continue; const [cx, cz] = o.pts[l[e + 1]], [dx, dz] = o.pts[l[e + 1] + 1], M = Math.hypot(dx - cx, dz - cz); if (M < 0.3) continue; const ox = (dx - cx) / M, oz = (dz - cz) / M; if (Math.abs(hx * ox + hz * oz) < 0.93) continue;
            const t = ((mx - cx) * ox + (mz - cz) * oz) / M; if (t < -0.02 || t > 1.02) continue; if (Math.abs((mx - cx) * -oz + (mz - cz) * ox) > 2.5) continue; seen.add(oi); cov.set(oi, (cov.get(oi) || 0) + L / n); } } }
      for (const [oi, c] of cov) { if (drop.has(oi) || drop.has(ri) || c < r.len * 0.8) continue; const o = P[oi]; if (rank(o) < rank(r) || (rank(o) === rank(r) && (o.len > r.len || (o.len === r.len && oi < ri)))) { drop.add(ri); break; } } }
    nShadow = drop.size; if (drop.size) { const keep = P.filter((_, i) => !drop.has(i)); P.length = 0; P.push(...keep); } }

  // ---- 2b) tünel ağzına giden çıkmaz yollar (tünel atıldığı için havada kalan yaklaşım rampaları) geri kırpılır ----
  let nStub = 0, stubM = 0;
  { const pk = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`, r1 = (v) => Math.round(v * 10) / 10, port = new Set(portals.map((p) => pk([r1(fx(r1(p[0]), r1(p[1]))), r1(p[1])])));
    for (let it = 0; it < 6; it++) { const cnt = new Map(); for (const r of P) for (const p of r.pts) cnt.set(pk(p), (cnt.get(pk(p)) || 0) + 1);
      const drop = new Set(); P.forEach((r, i) => { if (r.len > 300) return; for (const e of [r.pts[0], r.pts[r.pts.length - 1]]) { const k = pk(e); if (cnt.get(k) === 1 && (port.has(k) || it > 0 && port.has(`s${k}`))) { drop.add(i); return; } } });
      if (!drop.size) break;
      // kırpılan parçanın öbür ucu yeni çıkmaz olursa o da bir sonraki turda gider
      P.forEach((r, i) => { if (!drop.has(i)) return; nStub++; stubM += r.len; for (const e of [r.pts[0], r.pts[r.pts.length - 1]]) port.add(`s${pk(e)}`); });
      const keep = P.filter((_, i) => !drop.has(i)); P.length = 0; P.push(...keep); } }

  // ---- 3) eski veriden şerit/genişlik ve tramvaylı cadde (kod 9) aktarımı (yalnız Avrupa yakası) ----
  let nAttr = 0, nTram = 0, nPedDrop = 0;
  { const OC = 20, OH = new Map(), old = world.ways;
    old.forEach((w, wi) => { const p = w[5]; for (let i = 0; i + 2 < p.length; i += 2) { const k = Math.floor((p[i] + p[i + 2]) / 2 / OC) * 100003 + Math.floor((p[i + 1] + p[i + 3]) / 2 / OC); (OH.get(k) || OH.set(k, []).get(k)).push(wi, i); } });
    for (const r of P) { if (r.code === 8) continue; const tally = new Map(); let tot = 0;
      for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.3) continue; const hx = (bx - ax) / L, hz = (bz - az) / L, n = Math.max(1, Math.round(L / 5));
        for (let q = 0; q < n; q++) { const mx = ax + (bx - ax) * (q + 0.5) / n, mz = az + (bz - az) * (q + 0.5) / n; tot += L / n; let best = null, bd = 3.5;
          for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = OH.get((Math.floor(mx / OC) + a) * 100003 + Math.floor(mz / OC) + c); if (!l) continue;
            for (let e = 0; e < l.length; e += 2) { const p = old[l[e]][5], i2 = l[e + 1], cx = p[i2], cz = p[i2 + 1], dx = p[i2 + 2] - cx, dz = p[i2 + 3] - cz, M = Math.hypot(dx, dz); if (M < 0.3) continue; if (Math.abs(hx * dx / M + hz * dz / M) < 0.9) continue;
              const t = Math.max(0, Math.min(1, ((mx - cx) * dx + (mz - cz) * dz) / (M * M))), dd = Math.hypot(mx - cx - dx * t, mz - cz - dz * t); if (dd < bd) { bd = dd; best = l[e]; } } }
          if (best === null) { // tramvaylı cadde (eski veride tek eksen, OSM'de iki yön ayrı): 9 m'ye kadar
            for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = OH.get((Math.floor(mx / OC) + a) * 100003 + Math.floor(mz / OC) + c); if (!l) continue;
              for (let e = 0; e < l.length; e += 2) { if (old[l[e]][0] !== 9) continue; const p = old[l[e]][5], i2 = l[e + 1], cx = p[i2], cz = p[i2 + 1], dx = p[i2 + 2] - cx, dz = p[i2 + 3] - cz, M = Math.hypot(dx, dz); if (M < 0.3 || Math.abs(hx * dx / M + hz * dz / M) < 0.9) continue;
                const t = Math.max(0, Math.min(1, ((mx - cx) * dx + (mz - cz) * dz) / (M * M))); if (Math.hypot(mx - cx - dx * t, mz - cz - dz * t) < 12) best = l[e]; } } }
          if (best !== null) tally.set(best, (tally.get(best) || 0) + L / n); } }
      let bw = -1, bl = 0; for (const [wi, L] of tally) if (L > bl) { bl = L; bw = wi; }
      if (bw < 0 || bl < tot * 0.5) continue; const o = old[bw];
      if (o[0] === 9) { if (!r.oneway && r.code >= 4 && !r.bridge) { r.code = 9; r.width = Math.max(r.width, o[1]); r.lanes = o[2]; r.tramOld = true; } continue; }
      if ((o[3] === 1) === r.oneway && Math.abs(o[0] - r.code) <= 2 && o[0] !== 8) { r.width = o[1]; r.lanes = o[2]; nAttr++; }
      if (!r.name && world.names[String(bw)]) r.name = world.names[String(bw)]; } }

  // ---- 3b) tramvaylı cadde: OSM'de Ordu ve Yeniçeriler caddeleri yaya yolu, Divanyolu yalnız kaldırım olarak geçiyor.
  // Eski oyundaki gibi tramvay hattının ekseninde tek parça, 10 m'lik, iki yönlü sürülebilir cadde kurulur (eski verinin ekseni);
  // OSM'de bu yaya yollarına bağlanan yan sokaklar caddeye bağlanır, karşıdan karşıya geçenler kavşak olur.
  const pedKeys = new Set(); const pk = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
  for (const r of P) if (r.cls === 'pedestrian') for (const p of r.pts) pedKeys.add(pk(p));
  { const before = P.length; const keep = P.filter((r) => r.cls !== 'pedestrian'); P.length = 0; P.push(...keep); nPedDrop = before - P.length; nTram = 0; }
  let nTramLink = 0;
  { const cand = world.ways.filter((w) => w[0] === 9).map((w) => { const p = []; for (let i = 0; i < w[5].length; i += 2) p.push([w[5][i], w[5][i + 1]]); return p; }).sort((a, b) => lenOf(b) - lenOf(a))[0];
    if (cand) {
      // 2 m'de bir örnek: aynı doğrultuda 6 m içinde başka sürülebilir yol varsa o kesim "dolu" (Aksaray'da bulvar, Sultanahmet'ten sonra Alemdar Caddesi)
      const segNear = (x, z, hx, hz, R, f) => { let best = null; for (const r of P) { if (!f(r)) continue; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; if (Math.min(ax, bx) > x + R || Math.max(ax, bx) < x - R || Math.min(az, bz) > z + R || Math.max(az, bz) < z - R) continue; const dx = bx - ax, dz = bz - az, M = Math.hypot(dx, dz); if (M < 0.2) continue; if (hx !== null && Math.abs((dx * hx + dz * hz) / M) < 0.85) continue; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (M * M))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < R && (!best || d < best.d)) best = { r, i, t, d, p: [Math.round((ax + dx * t) * 10) / 10, Math.round((az + dz * t) * 10) / 10] }; } } return best; };
      const S = []; for (let i = 0; i + 1 < cand.length; i++) { const [ax, az] = cand[i], [bx, bz] = cand[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2)); for (let q = 0; q < n; q++) S.push({ i, x: ax + (bx - ax) * q / n, z: az + (bz - az) * q / n, hx: (bx - ax) / L, hz: (bz - az) / L }); }
      const free = S.map((s) => !segNear(s.x, s.z, s.hx, s.hz, 6, (r) => r.code !== 8 && !r.bridge));
      let b0 = 0, b1 = -1; for (let a = 0; a < S.length;) { if (!free[a]) { a++; continue; } let b = a; while (b + 1 < S.length && (free[b + 1] || (b + 6 < S.length && free.slice(b + 1, b + 7).some(Boolean)))) b++; if (b - a > b1 - b0) { b0 = a; b1 = b; } a = b + 1; }
      if (b1 > b0) {
        const ax = [[S[b0].x, S[b0].z]]; for (let i = S[b0].i + 1; i <= S[b1].i; i++) ax.push(cand[i].slice()); ax.push([S[b1].x, S[b1].z]);
        let axis = ax.map((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]).filter((p, i, a) => i === 0 || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.5);
        // uçlar en yakın yola (15 m içinde) bağlanır: o yolun çizgisine köşe eklenir
        const hook = (end) => { const p = end ? axis[axis.length - 1] : axis[0]; const c = segNear(p[0], p[1], null, null, 15, (r) => r.code !== 8 && !r.bridge); if (!c) return; c.r.pts.splice(c.i + 1, 0, c.p); c.r.pts = c.r.pts.filter((q, k, a) => k === 0 || q[0] !== a[k - 1][0] || q[1] !== a[k - 1][1]); if (end) axis.push(c.p); else axis.unshift(c.p); nTramLink++; };
        hook(false); hook(true);
        const T = { cls: 'tram', link: false, oneway: false, name: null, pts: axis, bridge: false, level: 0, osm: 'tramvay', code: 9, width: 10, lanes: 2, rad: 60, grade: 0.12, smax: 0.01 };
        // yaya yoluna bağlı olup artık boşta kalan uçlar caddeye bağlanır (16 m içinde)
        const deg = new Map(); for (const r of P) for (const p of r.pts) deg.set(pk(p), (deg.get(pk(p)) || 0) + 1);
        const nearAxis = (x, z) => { let best = null; for (let i = 0; i + 1 < T.pts.length; i++) { const [ax2, az2] = T.pts[i], [bx2, bz2] = T.pts[i + 1], dx = bx2 - ax2, dz = bz2 - az2, M = dx * dx + dz * dz; if (M < 0.01) continue; const t = Math.max(0, Math.min(1, ((x - ax2) * dx + (z - az2) * dz) / M)), d = Math.hypot(x - ax2 - dx * t, z - az2 - dz * t); if (!best || d < best.d) best = { i, d, p: [Math.round((ax2 + dx * t) * 10) / 10, Math.round((az2 + dz * t) * 10) / 10] }; } return best; };
        const ins = (c) => { T.pts.splice(c.i + 1, 0, c.p); T.pts = T.pts.filter((q, k, a) => k === 0 || Math.hypot(q[0] - a[k - 1][0], q[1] - a[k - 1][1]) > 0.05); };
        for (const r of P) for (const end of [0, 1]) { const p = end ? r.pts[r.pts.length - 1] : r.pts[0]; if (deg.get(pk(p)) !== 1 || !pedKeys.has(pk(p)) || r.bridge) continue; const c = nearAxis(p[0], p[1]); if (!c || c.d > 16 || c.d < 0.05) continue; ins(c); if (end) r.pts.push(c.p); else r.pts.unshift(c.p); nTramLink++; }
        // caddeyi kesen yollar: kesişme noktası iki çizgiye de köşe olarak eklenir
        const inter = (a, b, c, d) => { const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, u = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den; return t > 1e-3 && t < 1 - 1e-3 && u > 1e-3 && u < 1 - 1e-3 ? [t, u] : null; };
        for (const r of P) { if (r.bridge) continue; for (let k = 0; k + 1 < r.pts.length; k++) for (let i = 0; i + 1 < T.pts.length; i++) { const X = inter(T.pts[i], T.pts[i + 1], r.pts[k], r.pts[k + 1]); if (!X) continue; const p = [Math.round((T.pts[i][0] + (T.pts[i + 1][0] - T.pts[i][0]) * X[0]) * 10) / 10, Math.round((T.pts[i][1] + (T.pts[i + 1][1] - T.pts[i][1]) * X[0]) * 10) / 10]; T.pts.splice(i + 1, 0, p); r.pts.splice(k + 1, 0, p); nTramLink++; k++; break; } }
        // adlar: Aksaray–Beyazıt Ordu Caddesi, Beyazıt–Çemberlitaş Yeniçeriler Caddesi, Çemberlitaş–Sultanahmet Divanyolu Caddesi
        const cuts = [[-1131, 'Ordu Caddesi'], [-664, 'Yeniçeriler Caddesi'], [1e9, 'Divanyolu Caddesi']]; const parts = []; let cur = [T.pts[0]], ci = cuts.findIndex((c) => T.pts[0][0] < c[0]);
        for (let i = 1; i < T.pts.length; i++) { const p = T.pts[i]; cur.push(p); const nci = cuts.findIndex((c) => p[0] < c[0]); if (nci !== ci && i < T.pts.length - 1) { parts.push([cur, cuts[ci][1]]); cur = [p]; ci = nci; } }
        parts.push([cur, cuts[ci][1]]);
        for (const [pts, name] of parts) if (pts.length >= 2) { P.push({ ...T, pts, name, len: lenOf(pts) }); nTram++; }
      } } }

  // ---- 3c) köprü ucunun hemen ötesinde (30 m içinde) başka bir yolu düğümsüz kesen yol: köprü o kesişmenin 12 m ötesine uzatılır
  // (OSM'de köprü parçası kısa çizilmiş; alttaki yol köprü ucunun dibinden geçiyor, zemin ikisini birden taşıyamıyordu)
  let nExt = 0;
  { const key = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
    const bEnds = new Set(); for (const r of P) if (r.bridge) { bEnds.add(key(r.pts[0])); bEnds.add(key(r.pts[r.pts.length - 1])); }
    const SC = 25, SH = new Map(); P.forEach((r, ri) => { for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor((r.pts[i][0] + r.pts[i + 1][0]) / 2 / SC) * 100003 + Math.floor((r.pts[i][1] + r.pts[i + 1][1]) / 2 / SC); (SH.get(k) || SH.set(k, []).get(k)).push(ri, i); } });
    const inter = (a, b, c, d) => { const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, u = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den; return t > 0.01 && t < 0.99 && u > 0.01 && u < 0.99 ? t : null; };
    const splitAtLen = (pts, S) => { let s = 0; for (let i = 0; i + 1 < pts.length; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); if (s + L >= S) { const f = (S - s) / L, c = [Math.round((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f) * 10) / 10, Math.round((pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f) * 10) / 10]; const A = pts.slice(0, i + 1), B = pts.slice(i + 1);
      if (Math.hypot(c[0] - A[A.length - 1][0], c[1] - A[A.length - 1][1]) > 0.3) A.push(c); else c.splice(0, 2, ...A[A.length - 1]); if (Math.hypot(c[0] - B[0][0], c[1] - B[0][1]) > 0.3) B.unshift(c); else B[0] = c; return [A, B]; } s += L; } return [pts, null]; };
    // köprünün son 15 m'sinde düğümsüz kesişme: köprü ucundan geriye uzaklığı (en küçük)
    const tail = new Map();
    for (const br of P) { if (!br.bridge) continue; for (const end of [0, 1]) { const pts = end ? br.pts.slice().reverse() : br.pts; let s = 0, hit = null;
        for (let i = 0; i + 1 < pts.length && s < 15 && hit === null; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (let da = -1; da <= 1 && hit === null; da++) for (let db = -1; db <= 1 && hit === null; db++) { const l = SH.get((Math.floor((a[0] + b[0]) / 2 / SC) + da) * 100003 + Math.floor((a[1] + b[1]) / 2 / SC) + db); if (!l) continue;
            for (let q = 0; q < l.length; q += 2) { const o = P[l[q]]; if (o === br || o.bridge || o.level < 0) continue; const k = l[q + 1], t = inter(a, b, o.pts[k], o.pts[k + 1]); if (t === null || s + t * L > 15) continue; hit = s + t * L; break; } }
          s += L; }
        if (hit !== null) { const k = key(pts[0]); tail.set(k, Math.min(tail.get(k) ?? 1e9, hit)); } } }
    const add = [];
    for (const r of P) { if (r.bridge || r.code === 8) continue;
      for (const end of [0, 1]) { const E = end ? r.pts[r.pts.length - 1] : r.pts[0]; if (!bEnds.has(key(E))) continue;
        const pts = end ? r.pts.slice().reverse() : r.pts; let s = 0, hit = null;
        for (let i = 0; i + 1 < pts.length && s < 30 && hit === null; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (let da = -1; da <= 1 && hit === null; da++) for (let db = -1; db <= 1 && hit === null; db++) { const l = SH.get((Math.floor((a[0] + b[0]) / 2 / SC) + da) * 100003 + Math.floor((a[1] + b[1]) / 2 / SC) + db); if (!l) continue;
            for (let q = 0; q < l.length; q += 2) { const o = P[l[q]]; if (o === r || o.bridge || o.level < 0) continue; const k = l[q + 1], t = inter(a, b, o.pts[k], o.pts[k + 1]); if (t === null || s + t * L > 30) continue; hit = s + t * L; break; } }
          s += L; }
        if (tail.has(key(E))) hit = Math.max(hit ?? -1e9, -tail.get(key(E)));
        if (hit === null || hit + 12 < 3) continue;
        const total = lenOf(pts), cut = total - (hit + 12) < 8 ? total : hit + 12;
        const [A, B] = cut >= total ? [pts, null] : splitAtLen(pts, cut);
        const mk = (q, br) => ({ ...r, pts: end ? q.slice().reverse() : q, bridge: br, level: br ? 1 : r.level, len: lenOf(q), dead: undefined, deadXZ: br ? undefined : r.deadXZ, drop: false, passage: false, underpass: false });
        r.drop = true; add.push(mk(A, true)); if (B) add.push(mk(B, false)); nExt++; break; } }
    if (nExt) { const keep = P.filter((r) => !r.drop); P.length = 0; P.push(...keep, ...add); } }

  // ---- 3d) ana yollarda (otoyol … ara yol ve bağlantıları) OSM'deki küçük kopukluk: birbirine bakan iki uç 35 m'den yakınsa birleşir ----
  let nGap = 0;
  { const key = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`, deg = new Map(); for (const r of P) for (const p of r.pts) deg.set(key(p), (deg.get(key(p)) || 0) + 1);
    const ends = []; for (const r of P) { if (r.code === 8 || r.level < 0) continue; for (const end of [0, 1]) { const n = r.pts.length, E = end ? r.pts[n - 1] : r.pts[0], Q = end ? r.pts[n - 2] : r.pts[1]; const L = Math.hypot(E[0] - Q[0], E[1] - Q[1]) || 1; ends.push({ r, end, p: E, dx: (E[0] - Q[0]) / L, dz: (E[1] - Q[1]) / L, free: deg.get(key(E)) === 1 }); } }
    const used = new Set();
    for (const e of ends) { if (!e.free || used.has(e) || !(e.r.code <= 5 || e.r.code === 9)) continue; let best = null, bd = 35;
      for (const f of ends) { if (f === e || used.has(f) || f.r === e.r || f.r.code > 6) continue; const vx = f.p[0] - e.p[0], vz = f.p[1] - e.p[1], d = Math.hypot(vx, vz); if (d >= bd || d < 0.3) continue;
        if ((e.dx * vx + e.dz * vz) / d < 0.8 || (f.dx * -vx + f.dz * -vz) / d < 0.8) continue; if (e.r.oneway && f.r.oneway && e.end === f.end) continue; best = f; bd = d; }
      if (!best) continue; used.add(e); if (best.free) used.add(best); nGap++;
      const pts = e.end === 1 || !e.r.oneway ? [e.p.slice(), best.p.slice()] : [best.p.slice(), e.p.slice()];
      P.push({ ...e.r, pts, bridge: false, level: 0, len: lenOf(pts), deadXZ: undefined, passage: false, underpass: false, osm: 'bağlantı' }); } }

  // ---- 3e) aynı kotta düğümsüz kesişen yollar kavşak olur (alt geçitler de: oyunda yer altına inemez, aynı kotta kalır).
  // Kesişme noktası iki çizgiye de köşe olarak eklenir (prep yolları ortak köşelerden böler). Çok dar açılı (20°'den az)
  // kesişmeler (üst üste çizilmiş yan yollar) kavşak yapılmaz.
  let nUnder = 0, nCross = 0, nLevel = 0;
  { const inter = (a, b, c, d) => { const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, u = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den; return t > 1e-3 && t < 1 - 1e-3 && u > 1e-3 && u < 1 - 1e-3 ? [t, u, Math.abs(den) / (Math.hypot(r1, r2) * Math.hypot(s1, s2))] : null; };
    const SC = 25, SH = new Map(); P.forEach((r, ri) => { if (r.bridge) return; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; for (let a = Math.floor(Math.min(ax, bx) / SC); a <= Math.floor(Math.max(ax, bx) / SC); a++) for (let c = Math.floor(Math.min(az, bz) / SC); c <= Math.floor(Math.max(az, bz) / SC); c++) { const k = a * 100003 + c; (SH.get(k) || SH.set(k, []).get(k)).push(ri, i); } } });
    const cuts = new Map(), seen = new Set(); // parça → [[segment, t, nokta]]
    for (const l of SH.values()) for (let x = 0; x < l.length; x += 2) for (let y = x + 2; y < l.length; y += 2) { let ri = l[x], i = l[x + 1], oj = l[y], k = l[y + 1]; if (ri === oj) continue; if (ri > oj) [ri, i, oj, k] = [oj, k, ri, i];
      const key = `${ri},${i},${oj},${k}`; if (seen.has(key)) continue; seen.add(key); const u = P[ri], o = P[oj], X = inter(u.pts[i], u.pts[i + 1], o.pts[k], o.pts[k + 1]); if (!X || X[2] < 0.34) continue; if ((u.level || 0) !== (o.level || 0) && !u.underpass && !o.underpass) { nLevel++; continue; }
      const pt = [Math.round((u.pts[i][0] + (u.pts[i + 1][0] - u.pts[i][0]) * X[0]) * 10) / 10, Math.round((u.pts[i][1] + (u.pts[i + 1][1] - u.pts[i][1]) * X[0]) * 10) / 10];
      (cuts.get(u) || cuts.set(u, []).get(u)).push([i, X[0], pt]); (cuts.get(o) || cuts.set(o, []).get(o)).push([k, X[1], pt]); if (u.underpass || o.underpass) nUnder++; else nCross++; }
    for (const [r, list] of cuts) { list.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const out = []; let q = 0;
      for (let i = 0; i < r.pts.length; i++) { out.push(r.pts[i]); while (q < list.length && list[q][0] === i) { out.push(list[q][2]); q++; } }
      r.pts = out.filter((p, i) => i === 0 || p[0] !== out[i - 1][0] || p[1] !== out[i - 1][1]); } }

  // ---- 4) virajlar: kavşak olmayan köşelerin yuvarlatılması ----
  const vcount = new Map(); const vk = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
  for (const r of P) for (const p of r.pts) vcount.set(vk(p), (vcount.get(vk(p)) || 0) + 1);
  let nVert0 = 0, nVert1 = 0;
  for (const r of P) { nVert0 += r.pts.length; r.pts = fillet(r.pts, r.rad, (p) => vcount.get(vk(p)) > 1, r.smax); nVert1 += r.pts.length; r.len = lenOf(r.pts); }

  // ---- 5) dünyaya yaz (eski yol listesi tamamen değişir) ----
  const oldCount = world.ways.length;
  world.ways = []; world.names = {};
  const spanIdx = [];
  for (const r of P) {
    const w = [r.code, r.width, r.lanes, r.oneway ? 1 : 0, r.bridge ? 1 : 0, r.pts.flat(), []];
    w.level = r.level; w.osm = r.osm; w.grade = r.grade; w.cls = r.cls;
    if (r.name) world.names[String(world.ways.length)] = r.name;
    if (r.bridge && r.name === '15 Temmuz Şehitler Köprüsü') { w.bosphorus = true; spanIdx.push(world.ways.length); }
    world.ways.push(w);
  }

  // ---- 6) 15 Temmuz Şehitler Köprüsü: ana açıklığın ekseni (iki şeridin ortası) ----
  let bridge = null;
  const strait = (p) => p[0] > 3900 && p[0] < 5300 && p[1] > -3400 && p[1] < -1600;
  const spans = spanIdx.map((i) => { const c = world.ways[i][5], pts = []; for (let k = 0; k < c.length; k += 2) pts.push([c[k], c[k + 1]]); const S = [];
    for (let k = 0; k + 1 < pts.length; k++) { const L = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]), n = Math.max(1, Math.ceil(L / 5)); for (let q = 0; q < n; q++) S.push([pts[k][0] + (pts[k + 1][0] - pts[k][0]) * q / n, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * q / n]); }
    const wet = S.filter((p) => strait(p) && isSea(...p)); if (wet.length < 10) return null; const a = wet[0], b = wet[wet.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    return [[a[0] - ux * 120, a[1] - uz * 120], [b[0] + ux * 120, b[1] + uz * 120]]; }).filter(Boolean);
  if (spans.length === 2) {
    // iki şerit ters yönlü: ikincisini aynı yöne çevir
    const [s1, s2] = spans; if ((s2[1][0] - s2[0][0]) * (s1[1][0] - s1[0][0]) + (s2[1][1] - s2[0][1]) * (s1[1][1] - s1[0][1]) < 0) s2.reverse();
    const L = Math.hypot(s1[1][0] - s1[0][0], s1[1][1] - s1[0][1]), ux = (s1[1][0] - s1[0][0]) / L, uz = (s1[1][1] - s1[0][1]) / L, nx = -uz, nz = ux;
    const off = ((s2[0][0] - s1[0][0]) * nx + (s2[0][1] - s1[0][1]) * nz + (s2[1][0] - s1[0][0]) * nx + (s2[1][1] - s1[0][1]) * nz) / 2;
    const A = [s1[0][0] + nx * off / 2, s1[0][1] + nz * off / 2], B = [s1[1][0] + nx * off / 2, s1[1][1] + nz * off / 2];
    let t0 = 0, t1 = 1; for (let t = 0; t <= 1; t += 0.002) if (isSea(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)) { t0 = t; break; } for (let t = 1; t >= 0; t -= 0.002) if (isSea(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)) { t1 = t; break; }
    bridge = { A, B, t0: Math.max(0.01, t0 - 0.012), t1: Math.min(0.99, t1 + 0.012), half: Math.abs(off) / 2, spanIdx };
  }
  const km = (f) => (P.filter(f).reduce((s, r) => s + r.len, 0) / 1000).toFixed(0);
  log(`yol ağı OSM'den: ${P.length} yol (${km(() => true)} km; Avrupa ${km((r) => side(...r.pts[0]) !== 2)} km, Anadolu ${km((r) => side(...r.pts[0]) === 2)} km), yapı altı geçit ${P.filter((r) => r.passage).length}, köprü ${P.filter((r) => r.bridge).length}, tünel parçası atıldı ${tunnels}, araca kapalı ${closed}, çift kayıt ${nShadow}; tünel ağzında biten yaklaşım yolu ${nStub} (${(stubM / 1000).toFixed(1)} km) kırpıldı, alt geçit kavşağı ${nUnder}, düğümsüz kesişme kavşak yapıldı ${nCross} (kat farkı olduğu için bırakılan ${nLevel}); köprü ucu kesişmenin ötesine uzatıldı ${nExt}; ana yol kopukluğu birleştirildi ${nGap}; eski veriden şerit/genişlik ${nAttr}, tramvaylı cadde ${nTram} parça + eski veriden ${P.filter((r) => r.tramOld).length} (bağlantı ${nTramLink}; yaya yolu atılan ${nPedDrop}); virajlar: ${nVert0} → ${nVert1} nokta; eski harita çerçevesine kaydırma en çok ${maxShift.toFixed(1)} m; eski yol sayısı ${oldCount}`);
  // OSM'de de çıkmaz olan (ya da harita kenarında kesilen) yol uçları: denetimde "kopuk" sayılmaz
  const deadEnds = []; { const deg = new Map(), k = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`; for (const r of P) for (const p of r.pts) deg.set(k(p), (deg.get(k(p)) || 0) + 1);
    for (const r of P) { if (!r.deadXZ) continue; [r.pts[0], r.pts[r.pts.length - 1]].forEach((p, e) => { const q = r.deadXZ[e]; if (q && deg.get(k(p)) === 1 && Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.05) deadEnds.push([p[0], p[1]]); }); } }
  return { side, isSea, bridge, base: 0, deadEnds, fx };
}
