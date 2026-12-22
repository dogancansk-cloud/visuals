// Haritanın büyümesi: Anadolu yakası (Üsküdar – Harem – Haydarpaşa – Kadıköy) ve Ortaköy / 15 Temmuz Şehitler Köprüsü.
// Avrupa yakasının yolları eski sürüş oyununun verisinden (drive_world.json: ad, şerit, tek yön, köprü bilgisiyle) geliyor; o veri
// Boğaz'ın karşısını kapsamıyor. Burada eksik kalan yollar İstanbul 3D v2 haritasının yol karolarından (r_*.bin: yalnız sınıf ve
// eksen) alınır ve aynı biçime çevrilir:
//   • hangi yaka: v2 deniz çokgenlerinden kara maskesi, bağlı kara parçaları (Avrupa / Anadolu)
//   • Avrupa'da yalnız kuzeydoğu köşe (Ortaköy – Kuruçeşme – köprü yolu), eski verinin kapsamadığı parçalar
//   • tek yön: verideki bölünmüş yolların iki şeridi ayrı çizgidir ve gidiş yönünde çizilmiştir; solunda ters yönlü ikizi olan yol tek yönlüdür
//   • köprü: v2 verisinde ana açıklık yok (iki ucu açık); buradan eklenir. Otoyol, eğimi sınırlı bir zarf eğrisiyle vadilerin
//     üstünden viyadükle geçer (veride köprü/viyadük işareti yok; işaretsiz bırakılsa yol Ortaköy vadisine inip çıkardı).
import fs from 'node:fs';

const DECK_Y = 66; // ana açıklıkta güverte (gerçekte deniz üstünde 64 m)

export function extendWorld({ world, V2, V2M, v2H, log }) {
  const { x0: X0, z0: Z0, w: W, d: D, reg: REG } = V2M;
  // ---- 1) v2 yolları ----
  const roads = [];
  for (const key of V2M.roadRegions) {
    const [rx, rz] = key.split('_').map(Number), ox = X0 + rx * REG - 1000, oz = Z0 + rz * REG - 1000, b = fs.readFileSync(`${V2}/r_${key}.bin`), dv = new DataView(b.buffer, b.byteOffset, b.length), n = dv.getUint32(0, true); let o = 4;
    for (let i = 0; i < n; i++) { const k = dv.getUint8(o), wd = dv.getUint8(o + 1), m = dv.getUint8(o + 2); o += 3; const pts = []; for (let q = 0; q < m; q++) { pts.push([Math.round((ox + dv.getUint16(o, true) * 0.08) * 10) / 10, Math.round((oz + dv.getUint16(o + 2, true) * 0.08) * 10) / 10]); o += 4; }
      if (k === 3 && wd === 22) continue; // yaya yolu, merdiven
      const p2 = pts.filter((p, q) => q === 0 || p[0] !== pts[q - 1][0] || p[1] !== pts[q - 1][1]); if (p2.length >= 2) roads.push({ k, wd, pts: p2 }); }
  }
  // ---- 2) kara maskesi (20 m) ve yakalar ----
  const MS = 20, mw = Math.ceil(W / MS), mh = Math.ceil(D / MS), sea = new Uint8Array(mw * mh);
  for (const poly of V2M.sea) { let z0 = 1e9, z1 = -1e9; for (let i = 1; i < poly[0].length; i += 2) { z0 = Math.min(z0, poly[0][i]); z1 = Math.max(z1, poly[0][i]); }
    for (let j = Math.max(0, Math.ceil((z0 - Z0) / MS - 0.5)); j <= Math.min(mh - 1, Math.floor((z1 - Z0) / MS - 0.5)); j++) { const z = Z0 + (j + 0.5) * MS, xs = [];
      for (const r of poly) for (let a = 0, c = r.length - 2; a < r.length; c = a, a += 2) { const za = r[a + 1], zb = r[c + 1]; if ((za > z) !== (zb > z)) xs.push(r[a] + (z - za) / (zb - za) * (r[c] - r[a])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] - X0) / MS - 0.5)); i <= Math.min(mw - 1, Math.floor((xs[k + 1] - X0) / MS - 0.5)); i++) sea[j * mw + i] = 1; } }
  const lab = new Uint8Array(mw * mh);
  const fill = (sx, sz, id) => { let si = Math.round((sx - X0) / MS - 0.5), sj = Math.round((sz - Z0) / MS - 0.5); const st = [sj * mw + si]; lab[st[0]] = id; let n = 0;
    while (st.length) { const c = st.pop(), i = c % mw, j = (c - i) / mw; n++; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= mw || jj >= mh) continue; const q = jj * mw + ii; if (!sea[q] && !lab[q]) { lab[q] = id; st.push(q); } } } return n; };
  const nE = fill(-400, -240, 1), nA = fill(3560, -60, 2);
  /** 0 deniz ya da adacık, 1 Avrupa, 2 Anadolu (v2 haritasının kapsamı dışında 0) */
  const side = (x, z) => { const i = Math.floor((x - X0) / MS), j = Math.floor((z - Z0) / MS); return i < 0 || j < 0 || i >= mw || j >= mh ? 0 : lab[j * mw + i]; };
  const isSea = (x, z) => { const i = Math.floor((x - X0) / MS), j = Math.floor((z - Z0) / MS); return i < 0 || j < 0 || i >= mw || j >= mh ? false : sea[j * mw + i] === 1; };
  // ---- 3) eski yol verisinin kapsadığı yerler ----
  const HC = 20, OH = new Map(), OV = new Map();
  for (const w of world.ways) { const p = w[5]; for (let i = 0; i + 2 < p.length; i += 2) { const ax = p[i], az = p[i + 1], bx = p[i + 2], bz = p[i + 3];
      for (let a = Math.floor((Math.min(ax, bx) - 10) / HC); a <= Math.floor((Math.max(ax, bx) + 10) / HC); a++) for (let c = Math.floor((Math.min(az, bz) - 10) / HC); c <= Math.floor((Math.max(az, bz) + 10) / HC); c++) { const k = a * 100003 + c; (OH.get(k) || OH.set(k, []).get(k)).push(ax, az, bx, bz); } }
    for (let i = 0; i < p.length; i += 2) { const k = Math.floor(p[i] / 4) * 100003 + Math.floor(p[i + 1] / 4); (OV.get(k) || OV.set(k, []).get(k)).push(p[i], p[i + 1]); } }
  const oldDist = (x, z) => { const l = OH.get(Math.floor(x / HC) * 100003 + Math.floor(z / HC)); let best = 1e9; if (l) for (let q = 0; q < l.length; q += 4) { const dx = l[q + 2] - l[q], dz = l[q + 3] - l[q + 1], t = Math.max(0, Math.min(1, ((x - l[q]) * dx + (z - l[q + 1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(x - l[q] - dx * t, z - l[q + 1] - dz * t); if (d < best) best = d; } return best; };
  /** eski verinin en yakın köşesi (dikiş: yeni yolun ucu ona oturtulur) */
  const oldVertex = (x, z, rad) => { let best = null, bd = rad; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = OV.get((Math.floor(x / 4) + a) * 100003 + Math.floor(z / 4) + c); if (l) for (let q = 0; q < l.length; q += 2) { const d = Math.hypot(l[q] - x, l[q + 1] - z); if (d < bd) { bd = d; best = [l[q], l[q + 1]]; } } } return best; };
  // ---- 4) seçim ----
  const lenOf = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
  const picked = [], seam = new Set(); let nAs = 0, nEu = 0, trimmed = 0;
  for (const r of roads) {
    let as = 0, eu = 0; for (const [x, z] of r.pts) { const s = side(x, z); if (s === 2) as++; else if (s === 1) eu++; }
    if (as > 0 && eu === 0) { if (r.k === 2 && lenOf(r.pts) < 25) continue; picked.push({ ...r, asia: true }); nAs++; continue; }
    if (eu === 0 || as > 0) continue;
    const ne = r.pts.some(([x, z]) => (x > 3250 && z < -1700) || (r.wd === 150 && x > 2300 && z < -3000)); if (!ne) continue;
    // eski verinin kapsamadığı kesimler: kenarın ortası eski yola 6 m'den uzaksa yeni
    const P = r.pts, unc = []; for (let i = 0; i + 1 < P.length; i++) unc.push(oldDist((P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2) > 6 || oldDist(P[i][0], P[i][1]) > 9 || oldDist(P[i + 1][0], P[i + 1][1]) > 9);
    let i = 0; while (i < unc.length) { if (!unc[i]) { i++; continue; } let j = i; while (j < unc.length && unc[j]) j++; const part = P.slice(i, j + 1).map((p) => p.slice());
      if (lenOf(part) >= (r.k === 2 ? 25 : 14)) { for (const e of [0, part.length - 1]) { const v = oldVertex(part[e][0], part[e][1], 2.5); if (v) { part[e] = v; seam.add(`${v[0]},${v[1]}`); } } picked.push({ k: r.k, wd: r.wd, pts: part, asia: false }); nEu++; if (i > 0 || j < unc.length) trimmed++; }
      i = j; }
  }
  // ---- 4b) gölge yollar: başka bir yolun 3,2 m yakınında onunla aynı doğrultuda uzanan yol atılır (ayrı çizilmiş otobüs şeridi, çift kayıt);
  //      üst üste binip tek yol gibi görünür ama trafik ikisinde ayrı akar ----
  let nShadow = 0;
  { const SC = 30, SH = new Map(), rank = (r) => (r.k === 2 ? 900 : r.k === 3 ? 800 : 200 - r.wd);
    picked.forEach((r, ri) => { if (r.k === 2) return; r.len = lenOf(r.pts); for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; for (let a = Math.floor((Math.min(ax, bx) - 4) / SC); a <= Math.floor((Math.max(ax, bx) + 4) / SC); a++) for (let c = Math.floor((Math.min(az, bz) - 4) / SC); c <= Math.floor((Math.max(az, bz) + 4) / SC); c++) { const k = a * 100003 + c; (SH.get(k) || SH.set(k, []).get(k)).push(ri, i); } } });
    const drop = new Set();
    for (let ri = 0; ri < picked.length; ri++) { const r = picked[ri]; if (r.k === 2 || r.len < 12) continue; const cov = new Map(); let anti = new Map();
      for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.3) continue; const hx = (bx - ax) / L, hz = (bz - az) / L, n = Math.max(1, Math.round(L / 6));
        for (let q = 0; q < n; q++) { const mx = ax + (bx - ax) * (q + 0.5) / n, mz = az + (bz - az) * (q + 0.5) / n, l = SH.get(Math.floor(mx / SC) * 100003 + Math.floor(mz / SC)); if (!l) continue; const seen = new Set();
          for (let e = 0; e < l.length; e += 2) { const oi = l[e]; if (oi === ri || seen.has(oi)) continue; const o = picked[oi], [cx, cz] = o.pts[l[e + 1]], [dx, dz] = o.pts[l[e + 1] + 1], M = Math.hypot(dx - cx, dz - cz); if (M < 0.3) continue; const ox = (dx - cx) / M, oz = (dz - cz) / M, cs = hx * ox + hz * oz; if (Math.abs(cs) < 0.9) continue;
            const t = ((mx - cx) * ox + (mz - cz) * oz) / M; if (t < -0.02 || t > 1.02) continue; if (Math.abs((mx - cx) * -oz + (mz - cz) * ox) > 3.2) continue; seen.add(oi); cov.set(oi, (cov.get(oi) || 0) + L / n); if (cs < 0) anti.set(oi, (anti.get(oi) || 0) + L / n); } } }
      for (const [oi, c] of cov) { if (drop.has(oi) || c < r.len * 0.7) continue; const o = picked[oi], ra = rank(r), rb = rank(o); if (rb < ra || (rb === ra && (o.len > r.len + 0.5 || (Math.abs(o.len - r.len) <= 0.5 && oi < ri)))) { drop.add(ri); if ((anti.get(oi) || 0) > c * 0.5) o.twoWay = true; break; } } }
    if (drop.size) { const keep = picked.filter((_, i) => !drop.has(i)); nShadow = drop.size; picked.length = 0; picked.push(...keep); } }
  // ---- 5) tek yön: solunda ters yönlü ikizi olan ana yol ----
  const TC = 40, TH = new Map(); picked.forEach((r, ri) => { if (r.k !== 0) return; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; for (let a = Math.floor((Math.min(ax, bx) - 45) / TC); a <= Math.floor((Math.max(ax, bx) + 45) / TC); a++) for (let c = Math.floor((Math.min(az, bz) - 45) / TC); c <= Math.floor((Math.max(az, bz) + 45) / TC); c++) { const k = a * 100003 + c; (TH.get(k) || TH.set(k, []).get(k)).push(ri, i); } } });
  let nOne = 0;
  for (let ri = 0; ri < picked.length; ri++) { const r = picked[ri]; r.oneway = false; if (r.k !== 0) continue; if (r.wd === 150) { r.oneway = true; nOne++; continue; } if (r.twoWay) continue;
    const dmax = r.wd === 140 ? 40 : 24; let tot = 0, hit = 0;
    for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.5) continue; const hx = (bx - ax) / L, hz = (bz - az) / L, mx = (ax + bx) / 2, mz = (az + bz) / 2; tot += L;
      const l = TH.get(Math.floor(mx / TC) * 100003 + Math.floor(mz / TC)); let ok = false;
      if (l) for (let q = 0; q < l.length && !ok; q += 2) { if (l[q] === ri) continue; const o = picked[l[q]]; if (o.wd !== r.wd) continue; const [cx, cz] = o.pts[l[q + 1]], [dx, dz] = o.pts[l[q + 1] + 1], M = Math.hypot(dx - cx, dz - cz); if (M < 0.5) continue; const ox = (dx - cx) / M, oz = (dz - cz) / M;
        if (hx * ox + hz * oz > -0.85) continue; const t = ((mx - cx) * ox + (mz - cz) * oz) / M; if (t < -0.15 || t > 1.15) continue; const px = cx + (dx - cx) * Math.max(0, Math.min(1, t)), pz = cz + (dz - cz) * Math.max(0, Math.min(1, t)), lat = (px - mx) * -hz + (pz - mz) * hx; // + sağ, − sol
        if (lat < -3.5 && lat > -dmax) ok = true; }
      if (ok) hit += L; }
    if (tot > 0 && hit / tot >= 0.55) { r.oneway = true; nOne++; } }
  // ---- 6) köprü açıklığı: iki ucu açık otoyol parçaları birleştirilir ----
  const endKey = (p) => `${p[0]},${p[1]}`, deg = new Map(); for (const r of picked) for (const p of r.pts) deg.set(endKey(p), (deg.get(endKey(p)) || 0) + 1);
  const inStrait = (p) => p[0] > 3900 && p[0] < 5300 && p[1] > -3400 && p[1] < -1600;
  const ends = picked.filter((r) => r.wd === 150 && deg.get(endKey(r.pts[r.pts.length - 1])) === 1 && inStrait(r.pts[r.pts.length - 1])).map((r) => r.pts[r.pts.length - 1]);
  const starts = picked.filter((r) => r.wd === 150 && deg.get(endKey(r.pts[0])) === 1 && inStrait(r.pts[0])).map((r) => r.pts[0]);
  const spans = []; for (const a of ends) { let best = null, bd = 1e9; for (const b of starts) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d > 800 && d < 1600 && d < bd) { bd = d; best = b; } } if (best) spans.push([a, best]); }
  for (const [a, b] of spans) picked.push({ k: 0, wd: 150, pts: [a, b], oneway: true, asia: false, span: true });
  // ---- 7) otoyol profili: eğimi %3,5 ile sınırlı zarf; arazinin 3 m'den fazla üstünde kalan kesim viyadük ----
  const G = (x, z) => Math.max(0, v2H(x, z)), GMAX = 0.035;
  const mw5 = picked.filter((r) => r.wd === 150);
  for (const r of mw5) { const P = []; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 5)); for (let q = 0; q < n; q++) P.push([ax + (bx - ax) * q / n, az + (bz - az) * q / n]); } P.push(r.pts[r.pts.length - 1].slice()); r.pts = P;
    r.g = P.map(([x, z]) => G(x, z)); r.y = r.g.slice();
    if (r.span) { const n = P.length; let i0 = 0, i1 = n - 1; while (i0 < n && !isSea(...P[i0])) i0++; while (i1 > 0 && !isSea(...P[i1])) i1--; r.t0 = i0 / (n - 1); r.t1 = i1 / (n - 1); for (let i = Math.max(0, i0 - 2); i <= Math.min(n - 1, i1 + 2); i++) r.y[i] = DECK_Y + 2 * Math.sin(Math.PI * (i - i0) / Math.max(1, i1 - i0)); } }
  { // komşuluk: yol boyunca, ortak uçlar, yan şerit
    const all = []; mw5.forEach((r, ri) => r.pts.forEach((p, i) => all.push([ri, i]))); const C = 30, gh = new Map(); all.forEach(([ri, i], q) => { const p = mw5[ri].pts[i], k = Math.floor(p[0] / C) * 100003 + Math.floor(p[1] / C); (gh.get(k) || gh.set(k, []).get(k)).push(q); });
    const nb = all.map(() => []); all.forEach(([ri, i], q) => { const p = mw5[ri].pts[i]; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = gh.get((Math.floor(p[0] / C) + a) * 100003 + Math.floor(p[1] / C) + c); if (l) for (const o of l) { if (o === q) continue; const [rj, j] = all[o], d = Math.hypot(mw5[rj].pts[j][0] - p[0], mw5[rj].pts[j][1] - p[1]); if ((rj === ri && Math.abs(j - i) === 1) || (rj !== ri && d < 28)) nb[q].push([o, rj === ri || d < 0.3 ? d : d * 0.4]); } } });
    for (let it = 0; it < 4000; it++) { let ch = false; for (let q = 0; q < all.length; q++) { const [ri, i] = all[q]; let y = mw5[ri].y[i]; for (const [o, d] of nb[q]) { const v = mw5[all[o][0]].y[all[o][1]] - GMAX * d; if (v > y + 1e-4) { y = v; ch = true; } } mw5[ri].y[i] = y; } if (!ch) break; }
    // eski veriye dikilen uç zeminde başlar: oradan %6'dan dik çıkılmaz (yoksa dikişte basamak kalır)
    // haritanın kenarında kesilen otoyol ucu da zemine iner (yoksa yol havada biter)
    const loose = new Set(); for (const r of mw5) for (const e of [0, r.pts.length - 1]) { const k = endKey(r.pts[e]); if (!r.span && deg.get(k) === 1 && !inStrait(r.pts[e])) loose.add(k); }
    const cap = all.map(([ri, i]) => { const k = `${mw5[ri].pts[i][0]},${mw5[ri].pts[i][1]}`; return seam.has(k) || loose.has(k) ? mw5[ri].g[i] : 1e9; });
    for (let it = 0; it < 4000; it++) { let ch = false; for (let q = 0; q < all.length; q++) for (const [o, d] of nb[q]) { const v = cap[o] + 0.06 * d; if (v < cap[q] - 1e-4) { cap[q] = v; ch = true; } } if (!ch) break; }
    all.forEach(([ri, i], q) => { mw5[ri].y[i] = Math.max(mw5[ri].g[i], Math.min(mw5[ri].y[i], cap[q])); });
  }
  if (process.env.DEBUGMW) for (const r of mw5) { const n = r.pts.length; let s2 = ''; for (let i = 0; i < n; i += Math.max(1, Math.round(n / 14))) s2 += ` ${r.g[i].toFixed(0)}/${r.y[i].toFixed(0)}`; console.log('MW', r.span ? 'AÇIKLIK' : '', (n * 5), 'm', r.pts[0].map(Math.round).join(','), '→', r.pts[n - 1].map(Math.round).join(','), '| zemin/yol:', s2); }
  // ---- 8) biçime çevir ve ekle ----
  const base = world.ways.length; let nBr = 0, brLen = 0; const spanIdx = [];
  // ys: hazır güverte profili, yolun üstünde ayrı alan olarak taşınır (eski verinin 7. alanı başka bir şey; ona dokunulmaz)
  const push = (code, width, lanes, oneway, bridge, pts, ys, name) => { const w = [code, width, lanes, oneway ? 1 : 0, bridge ? 1 : 0, pts.flat().map((v) => Math.round(v * 10) / 10), []]; if (ys) w.ys = ys.map((v) => Math.round(v * 100) / 100); if (name) world.names[String(world.ways.length)] = name; world.ways.push(w); return world.ways.length - 1; };
  for (const r of picked) {
    if (r.wd === 150) { // otoyol: zemin ve viyadük kesimlerine ayrılır
      const n = r.pts.length, br = r.pts.map((_, i) => r.span || r.y[i] - r.g[i] > 3);
      for (let i = 0; i < n; i++) if (!br[i] && i > 0 && i < n - 1 && br[i - 1] && br[i + 1]) br[i] = true;
      { let i = 0; while (i < n) { if (!br[i]) { i++; continue; } let j = i; while (j < n && br[j]) j++; if (!r.span && (j - i) * 5 < 30) for (let q = i; q < j; q++) br[q] = false; i = j; } }
      const segB = []; for (let q = 0; q + 1 < n; q++) segB.push(br[q] || br[q + 1]); // kenar: iki ucundan biri havadaysa köprü (köprünün ucu zemine iner)
      let i = 0; while (i < n - 1) { let j = i; while (j < n - 1 && segB[j] === segB[i]) j++; const isB = segB[i];
        const idx = push(1, 10.5, 3, true, isB, r.pts.slice(i, j + 1), isB ? r.y.slice(i, j + 1) : null, r.span ? '15 Temmuz Şehitler Köprüsü' : isB ? 'O-1 (viyadük)' : 'O-1'); if (isB) { nBr++; brLen += (j - i) * 5; } if (r.span) spanIdx.push(idx); i = j; }
      continue; }
    const [code, width, lanes] = r.k === 0 ? (r.wd === 140 ? (r.oneway ? [1, 9.6, 3] : [1, 12.8, 4]) : r.wd === 110 ? (r.oneway ? [2, 7.5, 2] : [2, 8, 2]) : (r.oneway ? [3, 6.5, 2] : [3, 7.5, 2])) : r.k === 1 ? (r.wd === 75 ? [4, 7, 2] : r.wd === 45 ? [7, 4.6, 2] : [6, 5.5, 2]) : r.k === 2 ? [8, 3.6, 2] : [7, 4.6, 2];
    push(code, width, lanes, r.oneway, false, r.pts, null, null);
  }
  // köprü ekseni: iki şeridin ortası
  let bridge = null;
  if (spans.length === 2) { // eksen: uzun açıklık çizgisi, öbür şeride doğru yarım aralık kaydırılmış
    const [s1, s2] = spans.slice().sort((p, q) => Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) - Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])), L = Math.hypot(s1[1][0] - s1[0][0], s1[1][1] - s1[0][1]), ux = (s1[1][0] - s1[0][0]) / L, uz = (s1[1][1] - s1[0][1]) / L, nx = -uz, nz = ux;
    const off = ((s2[0][0] - s1[0][0]) * nx + (s2[0][1] - s1[0][1]) * nz + (s2[1][0] - s1[0][0]) * nx + (s2[1][1] - s1[0][1]) * nz) / 2, A = [s1[0][0] + nx * off / 2, s1[0][1] + nz * off / 2], B = [s1[1][0] + nx * off / 2, s1[1][1] + nz * off / 2];
    let t0 = 0, t1 = 1; for (let t = 0; t <= 1; t += 0.002) if (isSea(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)) { t0 = t; break; } for (let t = 1; t >= 0; t -= 0.002) if (isSea(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)) { t1 = t; break; }
    bridge = { A, B, t0: Math.max(0.01, t0 - 0.012), t1: Math.min(0.99, t1 + 0.012), half: Math.abs(off) / 2, spanIdx }; }
  const km = (f) => (picked.filter(f).reduce((s, r) => s + lenOf(r.pts), 0) / 1000).toFixed(0);
  log(`harita büyütme: v2 yollarından ${world.ways.length - base} yol eklendi (Anadolu ${nAs} yol / ${km((r) => r.asia)} km, Avrupa kuzeydoğu ${nEu} parça / ${km((r) => !r.asia)} km, ${trimmed} tanesi eski veriye dikildi); ${nShadow} gölge yol atıldı; tek yön ${nOne}; köprü açıklığı ${spans.length}, viyadük ${nBr} kesim / ${(brLen / 1000).toFixed(1)} km; kara hücresi Avrupa ${nE}, Anadolu ${nA}`);
  return { side, isSea, bridge, base };
}

/** 15 Temmuz Şehitler Köprüsü'nün görünen yapısı: kuleler, ana halatlar, askı halatları, tabliye kirişi, viyadük ayakları */
export function buildBosphorusBridge({ bridge, world, R, LMSRC, sampleF, isWater, log }) {
  if (!bridge) return;
  const V = [], K = [], tri = (a, b, c, col) => { V.push(a, b, c); K.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const sh = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  const { A, B } = bridge, len = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len, uz = (B[1] - A[1]) / len, nx = -uz, nz = ux;
  const at = (t, off = 0) => [A[0] + ux * len * t + nx * off, A[1] + uz * len * t + nz * off];
  /** eksen (ax,az) boyunca yarı uzunluk hl, yana hw, y0..y1 kutu; uçlarda dy kadar eğik (halat parçaları için) */
  const box = (cx, cz, ax, az, hl, hw, y0, y1, col, dy = 0) => { const bx = -az, bz = ax, P = (sl, sw, y) => [cx + ax * hl * sl + bx * hw * sw, y + dy * sl, cz + az * hl * sl + bz * hw * sw];
    quad(P(-1, -1, y0), P(1, -1, y0), P(1, -1, y1), P(-1, -1, y1), sh(col, 0.92)); quad(P(1, 1, y0), P(-1, 1, y0), P(-1, 1, y1), P(1, 1, y1), sh(col, 0.92)); quad(P(-1, 1, y0), P(-1, -1, y0), P(-1, -1, y1), P(-1, 1, y1), sh(col, 0.84)); quad(P(1, -1, y0), P(1, 1, y0), P(1, 1, y1), P(1, -1, y1), sh(col, 0.84)); quad(P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1), col); quad(P(-1, -1, y0), P(1, -1, y0), P(1, 1, y0), P(-1, 1, y0), sh(col, 0.7)); };
  // güverte yüksekliği: açıklık yollarının profilinden
  const spanW = new Set(bridge.spanIdx.map((i) => world.ways[i])), spanR = R.filter((r) => spanW.has(r.w) && r.bridge);
  const deckY = (t) => { const [x, z] = at(t); let best = DECK_Y, bd = 1e9; for (const r of spanR) for (let i = 0; i < r.pts.length; i++) { const d = Math.hypot(r.pts[i][0] - x, r.pts[i][1] - z); if (d < bd) { bd = d; best = r.h[i]; } } return best; };
  const STEEL = [176, 182, 190], GIRD = [104, 110, 120], CONC = [196, 194, 188], TOP = 165, t0 = bridge.t0, t1 = bridge.t1, HW = bridge.half + 5.25 + 2.2, CO = HW + 0.9; // halat düzlemi: tabliye kenarının hemen dışı
  // tabliye kirişi (yolun altında) ve yaya kenarları
  const N = Math.ceil(len / 12);
  for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, m = (a + b) / 2, [x, z] = at(m), ya = deckY(a), yb = deckY(b), ym = (ya + yb) / 2; box(x, z, ux, uz, len / N / 2 + 0.05, HW, ym - 3.2, ym - 0.35, GIRD, (yb - ya) / 2);
    for (const o of [-HW + 0.25, HW - 0.25]) { const [rx, rz] = at(m, o); box(rx, rz, ux, uz, len / N / 2 + 0.05, 0.12, ym - 0.35, ym + 1.15, sh(STEEL, 0.9), (yb - ya) / 2); } }
  // kuleler: iki bacak + üç kiriş
  for (const t of [t0, t1]) { const dy = deckY(t);
    for (const o of [-CO, CO]) { const [x, z] = at(t, o), g = isWater(x, z) ? -6 : sampleF(x, z) - 3; box(x, z, ux, uz, 3.4, 2.6, g, TOP, STEEL); box(x, z, ux, uz, 5.5, 4.6, g, Math.max(3, g + 7), CONC); }
    for (const y of [dy - 7, 112, TOP - 5]) { const [x, z] = at(t); box(x, z, nx, nz, CO, 2.4, y - 2.2, y + 2.2, STEEL); } }
  // ana halatlar ve askılar
  // gece ışıkları: ana halatlar boyunca (9 m'de bir), yan halatlarda, kule yüzlerinde
  const lights = [];
  for (const o of [-CO, CO]) { const low = deckY(0.5) + 4, sagL = (t) => { const k = (t - t0) / (t1 - t0); return low + (TOP - low) * (2 * k - 1) * (2 * k - 1); }, nL = Math.round(((t1 - t0) * len) / 9);
    for (let i = 0; i <= nL; i++) { const t = t0 + (t1 - t0) * i / nL, [x, z] = at(t, o); lights.push(x, sagL(t) + 0.6, z); }
    for (const [ta, tb, ya, yb] of [[0, t0, deckY(0) + 1.5, TOP], [t1, 1, TOP, deckY(1) + 1.5]]) { const n2 = Math.max(4, Math.round((Math.abs(tb - ta) * len) / 11)); for (let i = 0; i < n2; i++) { const t = ta + (tb - ta) * (i + 0.5) / n2, [x, z] = at(t, o); lights.push(x, ya + (yb - ya) * (i + 0.5) / n2 + 0.6, z); } }
    for (const t of [t0, t1]) { const [x, z] = at(t, o); for (let y = deckY(t) + 10; y < TOP; y += 9) lights.push(x, y, z); } }
  for (const o of [-CO, CO]) { const low = deckY(0.5) + 4, sag = (t) => { const k = (t - t0) / (t1 - t0); return low + (TOP - low) * (2 * k - 1) * (2 * k - 1); }, M = 56;
    for (let i = 0; i < M; i++) { const a = t0 + (t1 - t0) * i / M, b = t0 + (t1 - t0) * (i + 1) / M, m = (a + b) / 2, [x, z] = at(m, o), y1 = sag(a), y2 = sag(b); box(x, z, ux, uz, (b - a) * len / 2 + 0.1, 0.5, (y1 + y2) / 2 - 0.5, (y1 + y2) / 2 + 0.5, sh(STEEL, 0.95), (y2 - y1) / 2);
      const hy = sag(m), dk = deckY(m); if (hy - dk > 2.5) box(x, z, ux, uz, 0.14, 0.14, dk + 0.8, hy, sh(STEEL, 1.05)); }
    for (const [ta, tb, ya, yb] of [[0, t0, deckY(0) + 1.5, TOP], [t1, 1, TOP, deckY(1) + 1.5]]) { const Kn = 12; for (let i = 0; i < Kn; i++) { const a = ta + (tb - ta) * i / Kn, b = ta + (tb - ta) * (i + 1) / Kn, [x, z] = at((a + b) / 2, o), y1 = ya + (yb - ya) * i / Kn, y2 = ya + (yb - ya) * (i + 1) / Kn; box(x, z, ux, uz, (b - a) * len / 2 + 0.1, 0.5, (y1 + y2) / 2 - 0.5, (y1 + y2) / 2 + 0.5, sh(STEEL, 0.95), (y2 - y1) / 2); } } }
  // viyadük ayakları: köprü işaretli otoyol kesimlerinde 45 m'de bir (su üstünde ve ana açıklıkta yok)
  let piers = 0;
  const onSpan = (x, z) => { const t = ((x - A[0]) * ux + (z - A[1]) * uz) / len, o = Math.abs((x - A[0]) * nx + (z - A[1]) * nz); return t > t0 - 0.03 && t < t1 + 0.03 && o < 40; };
  // ayak alttaki yolun üstüne gelmesin: zemin yollarının 5 m'lik parçaları
  const RC = 30, RG = new Map(); for (const r of R) { if (r.bridge) continue; for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor(r.pts[i][0] / RC) * 100003 + Math.floor(r.pts[i][1] / RC); (RG.get(k) || RG.set(k, []).get(k)).push(r.pts[i][0], r.pts[i][1], r.pts[i + 1][0], r.pts[i + 1][1], r.w[1] / 2); } }
  const onRoad = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = RG.get((Math.floor(x / RC) + a) * 100003 + Math.floor(z / RC) + b); if (!l) continue; for (let q = 0; q < l.length; q += 5) { const ax = l[q], az = l[q + 1], dx = l[q + 2] - ax, dz = l[q + 3] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < l[q + 4] + 3.5) return true; } } return false; };
  for (const r of R) { if (!r.bridge || r.w[0] !== 1 || !r.fixed) continue; let acc = 22;
    for (let i = 1; i < r.pts.length; i++) { const [x, z] = r.pts[i], d = Math.hypot(x - r.pts[i - 1][0], z - r.pts[i - 1][1]); acc += d; if (acc < 45) continue; if (onRoad(x, z) && acc < 70) continue; acc = 0; if (isWater(x, z) || onSpan(x, z) || onRoad(x, z)) continue; const g = sampleF(x, z), y = r.h[i]; if (y - 1 - Math.max(g, 0) <= 22) continue; // alçak kesimlerin ayağını oyun kendi çizer
      const dx = (r.pts[i][0] - r.pts[i - 1][0]) / (d || 1), dz = (r.pts[i][1] - r.pts[i - 1][1]) / (d || 1); box(x, z, dx, dz, 1.1, 2.6, g - 2, y - 1.2, CONC); box(x, z, dx, dz, 1.5, r.w[1] / 2 + 0.6, y - 1.2, y - 0.35, CONC); piers++; } }
  const n = V.length, col = new Uint8Array(n * 3); for (let q = 0; q < n; q++) { col[3 * q] = K[q][0]; col[3 * q + 1] = K[q][1]; col[3 * q + 2] = K[q][2]; } const idx = new Uint32Array(n); for (let q = 0; q < n; q++) idx[q] = q;
  const [mx, mz] = at(0.5); LMSRC.push({ t: [901, 0, Math.round(mx), Math.round(mz), n], ox: Math.round(mx) - 1600, oz: Math.round(mz) - 1600, pos: { length: n * 3 }, col, idx, ni: n, P: (i) => V[i], nocut: true });
  log(`15 Temmuz Şehitler Köprüsü: açıklık ${Math.round(len)} m, kuleler arası ${Math.round((t1 - t0) * len)} m, güverte ${deckY(0.5).toFixed(0)} m, viyadük ayağı ${piers}; ${n / 3} üçgen`);
  return { x: mx, z: mz, lights };
}
