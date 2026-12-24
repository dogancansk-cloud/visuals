// Geometri işçisi: bölge dosyalarını çözer, 500 m'lik parçalar hâlinde bina ve yol geometrisi üretir.
let T = null, M = null, WALL = [], ROOF = [];
const chunks = new Map();          // "cx_cz" -> bina listesi
const CH = 500;
// köşe renkleri doğrusal uzayda okunur; sRGB değerini çevirmezsek renkler soluk çıkar
const lin = (v) => Math.round(255 * Math.pow(v / 255, 2.2));
const hex = (h) => [lin(parseInt(h.slice(1, 3), 16)), lin(parseInt(h.slice(3, 5), 16)), lin(parseInt(h.slice(5, 7), 16))];
function ground(x, z) {
  const fx = (x - M.x0) / M.step, fz = (z - M.tz0) / M.step;          // arazi ızgarasının kökeni tz0 (kuzey şeridi dahil); bölge kökeni z0 ayrı
  const i = Math.max(0, Math.min(M.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(M.tnz - 2, Math.floor(fz)));
  const u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j));
  const a = T[j * M.nx + i] / 10, b = T[j * M.nx + i + 1] / 10, c = T[(j + 1) * M.nx + i] / 10, d = T[(j + 1) * M.nx + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
// nokta suda mı: deniz çokgenleri (src/kiyi.js: denizSor ile aynı; işçi ayrı dosya olduğu için burada yinelenir)
let SU = null;
function suKur(sea) { SU = new Map(); for (const poly of sea) for (const r of poly) for (let i = 0, n = r.length; i < n; i += 2) { const j = (i + 2) % n, a = [r[i], r[i + 1], r[j], r[j + 1]]; if (a[1] === a[3]) continue; for (let k = Math.floor(Math.min(a[1], a[3]) / 25), e = Math.floor(Math.max(a[1], a[3]) / 25); k <= e; k++) { let L = SU.get(k); if (!L) SU.set(k, (L = [])); L.push(a); } } }
function su(x, z) { const L = SU.get(Math.floor(z / 25)); let c = false; if (L) for (const e of L) if (e[1] > z !== e[3] > z && x < ((e[2] - e[0]) * (z - e[1])) / (e[3] - e[1]) + e[0]) c = !c; return c; }
// kulak kesme; p = [x0,z0,x1,z1...], dönen: köşe indisleri
function earcut(p) {
  const n = p.length / 2, out = [];
  if (n < 3) return out;
  let A = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += p[2 * i] * p[2 * j + 1] - p[2 * j] * p[2 * i + 1]; }
  const V = []; for (let i = 0; i < n; i++) V.push(A > 0 ? i : n - 1 - i);
  if (n > 48) { for (let i = 1; i < n - 1; i++) out.push(V[0], V[i], V[i + 1]); return out; }
  const cr = (a, b, c) => (p[2 * b] - p[2 * a]) * (p[2 * c + 1] - p[2 * a + 1]) - (p[2 * b + 1] - p[2 * a + 1]) * (p[2 * c] - p[2 * a]);
  let guard = 0;
  while (V.length > 3 && guard++ < 400) {
    let cut = false;
    for (let i = 0; i < V.length; i++) {
      const a = V[(i + V.length - 1) % V.length], b = V[i], c = V[(i + 1) % V.length];
      if (cr(a, b, c) <= 1e-7) continue;
      let ok = true;
      for (const q of V) { if (q === a || q === b || q === c) continue; if (cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0) { ok = false; break; } }
      if (!ok) continue;
      out.push(a, b, c); V.splice(i, 1); cut = true; break;
    }
    if (!cut) { for (let i = 1; i < V.length - 1; i++) out.push(V[0], V[i], V[i + 1]); return out; }
  }
  if (V.length === 3) out.push(V[0], V[1], V[2]);
  return out;
}
function parseRegion(key, buf) {
  const [rx, rz] = key.split('_').map(Number), ox = M.x0 + rx * M.reg - 200, oz = M.z0 + rz * M.reg - 200;
  const dv = new DataView(buf), n = dv.getUint32(0, true); let o = 4; const touched = new Map();
  for (let k = 0; k < n; k++) {
    const nv = dv.getUint8(o), flags = dv.getUint8(o + 1), wall = dv.getUint8(o + 2), roof = dv.getUint8(o + 3), h = dv.getUint16(o + 4, true) / 10, base = dv.getInt16(o + 6, true) / 10; o += 8;
    const p = new Float32Array(nv * 2); let cx = 0, cz = 0;
    for (let i = 0; i < nv; i++) { p[2 * i] = ox + dv.getUint16(o, true) * 0.04; p[2 * i + 1] = oz + dv.getUint16(o + 2, true) * 0.04; cx += p[2 * i]; cz += p[2 * i + 1]; o += 4; }
    cx /= nv; cz /= nv;
    const ck = Math.floor((cx - M.x0) / CH) + '_' + Math.floor((cz - M.z0) / CH);
    let L = chunks.get(ck); if (!L) { L = []; chunks.set(ck, L); }
    L.push({ p, flags, wall, roof, h, base, cx, cz });
    const t = touched.get(ck) || [0, 0, 0, 0]; t[0] += cx; t[1] += cz; t[2] = Math.max(t[2], base + h); t[3]++; touched.set(ck, t);
  }
  return [...touched].map(([k, t]) => ({ key: k, x: t[0] / t[3], z: t[1] / t[3], top: t[2], n: t[3] }));
}
function buildChunk(key, lite) {
  const L = chunks.get(key) || [], pos = [], col = [], idx = [];
  // wd: pencere çizimi için duvar ölçüleri (yalnız yakın parçalarda): [duvar boyunca konum, tabandan yükseklik, duvar uzunluğu, bina yüksekliği], birim 2 cm; çatıda 0
  const wd = lite ? null : [];
  const V = (x, y, z, c, f) => { pos.push(x, y, z); col.push(Math.min(255, c[0] * f), Math.min(255, c[1] * f), Math.min(255, c[2] * f)); if (wd) wd.push(0, 0, 0, 0); return pos.length / 3 - 1; };
  const Q = (v) => Math.max(-32000, Math.min(32000, Math.round(v * 50)));
  for (const b of L) {
    if (lite && (b.flags & 8)) continue;
    const p = b.p, n = p.length / 2; const y0 = b.base - 1.5, y1 = b.base + b.h, j = ((b.flags >> 4) & 7) / 7;
    let A = 0; for (let i = 0; i < n; i++) { const k = (i + 1) % n; A += p[2 * i] * p[2 * k + 1] - p[2 * k] * p[2 * i + 1]; }
    // büyük düz çatılı yapılar (iş merkezi, okul, hastane, otel...): kum rengi blok gibi durmasın diye ayrı duvar ve çatı renkleri, yakında korkuluk + çatı kutusu
    const flat = (b.flags & 7) === 0, big = flat && (Math.abs(A) / 2 >= 1100 || b.h >= 34), par = !lite && flat && Math.abs(A) / 2 >= 40 ? (big ? 0.9 : 0.6) : 0, yw = y1 + par;      // düz çatı: yakında korkuluk + içeri çekilmiş çatı
    const lift = big ? Math.max(0, b.base - ground(b.cx, b.cz)) : 0, off = lift > 12 ? lift : 0, tow = big && b.h + off >= 58, cw = tow && b.wall % TOWW.length < 5;      // kuleler: yarısından çoğu cam giydirme (main.js gölgelendiricisi duvar renginden anlar)
    const wc = tow ? TOWW[b.wall % TOWW.length] : big ? BIGW[b.wall % BIGW.length] : WALL[b.wall % WALL.length], rc = big ? BIGR[b.roof % BIGR.length] : ROOF[b.roof % ROOF.length], wf = 0.94 + j * 0.1, rf = 0.9 + ((b.flags >> 5) & 3) * 0.06;
    const s0 = pos.length / 3;
    if (lite) {
      const wl = cw ? [wc[0] * 0.634, wc[1] * 0.696, wc[2] * 0.738] : [wc[0] * 0.844 + 1.4, wc[1] * 0.844 + 2.2, wc[2] * 0.844 + 3.6];      // uzak parça: pencerelerin ortalama koyuluğu duvar rengine katılır (yakındaki pencereli görünümle aynı ton)
      for (let i = 0; i < n; i++) { V(p[2 * i], y0, p[2 * i + 1], wl, wf * 0.74); V(p[2 * i], y1, p[2 * i + 1], wl, wf); }
      for (let i = 0; i < n; i++) { const k = (i + 1) % n, a = s0 + 2 * i, c = s0 + 2 * k; if (A > 0) idx.push(a, a + 1, c, c, a + 1, c + 1); else idx.push(a, c, a + 1, c, c + 1, a + 1); }
    } else {
      // yakın parça: her duvarın kendi dört köşesi var; pencereler duvar başına ortalanır
      const hq = Q(b.h + off), bq = off ? Q(off) : Q(y0 - b.base);       // off: kule parçası yukarıdan başlıyorsa pencere düzeni alttaki parçayla aynı hizada sürer
      for (let i = 0; i < n; i++) {
        const k = (i + 1) % n, ax = p[2 * i], az = p[2 * i + 1], bx = p[2 * k], bz = p[2 * k + 1], lq = Q(Math.hypot(bx - ax, bz - az));
        const a = V(ax, y0, az, wc, wf * 0.74), a1 = V(ax, yw, az, wc, wf), c = V(bx, y0, bz, wc, wf * 0.74), c1 = V(bx, yw, bz, wc, wf), o = a * 4;
        wd[o] = 0; wd[o + 1] = bq; wd[o + 2] = lq; wd[o + 3] = hq; wd[o + 4] = 0; wd[o + 5] = hq; wd[o + 6] = lq; wd[o + 7] = hq;
        wd[o + 8] = lq; wd[o + 9] = bq; wd[o + 10] = lq; wd[o + 11] = hq; wd[o + 12] = lq; wd[o + 13] = hq; wd[o + 14] = lq; wd[o + 15] = hq;
        if (A > 0) idx.push(a, a1, c, c, a1, c1); else idx.push(a, c, a1, c, c1, a1);
      }
    }
    let type = lite ? 0 : b.flags & 7;
    const tri = (a, bb, c) => { idx.push(a, bb, c); };
    if (type === 1) {       // kırma çatı: dikdörtgene yakınsa
      const ax = p[2] - p[0], az = p[3] - p[1], bx = p[4] - p[2], bz = p[5] - p[3], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
      const dot = Math.abs(ax * bx + az * bz) / (la * lb + 1e-6), cx2 = p[4] - p[6], cz2 = p[5] - p[7];
      if (dot > 0.25 || Math.abs(Math.hypot(cx2, cz2) - la) > la * 0.3) type = 2;
      else {
        const long = la >= lb, sh = long ? lb : la, rise = Math.min(4.2, sh * 0.34), ins = Math.min(sh * 0.5, (long ? la : lb) * 0.5);
        const q = (i) => [p[2 * (i % 4)], p[2 * (i % 4) + 1]], o = long ? 0 : 1;           // o: uzun kenarın başladığı köşe
        const P0 = q(o), P1 = q(o + 1), P2 = q(o + 2), P3 = q(o + 3), Lg = long ? la : lb, t = ins / Lg;
        const m = (a, c, k) => [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k];
        const r0 = m(m(P0, P3, 0.5), m(P1, P2, 0.5), t), r1 = m(m(P0, P3, 0.5), m(P1, P2, 0.5), 1 - t);
        const e = [P0, P1, P2, P3].map((c) => V(c[0], y1, c[1], rc, rf)), R0 = V(r0[0], y1 + rise, r0[1], rc, rf * 1.06), R1 = V(r1[0], y1 + rise, r1[1], rc, rf * 1.06);
        const f = (a, bb, c) => { if (A > 0) tri(a, c, bb); else tri(a, bb, c); };
        f(e[0], e[1], R1); f(e[0], R1, R0); f(e[2], e[3], R0); f(e[2], R0, R1); f(e[3], e[0], R0); f(e[1], e[2], R1);
      }
    }
    if (type === 2) {       // çekme çatı: içe çekilmiş ve yükseltilmiş halka
      const rise = Math.min(2.8, Math.sqrt(Math.abs(A) / 2) * 0.2), k = 0.42, s = pos.length / 3;
      for (let i = 0; i < n; i++) { V(p[2 * i], y1, p[2 * i + 1], rc, rf); V(p[2 * i] + (b.cx - p[2 * i]) * k, y1 + rise, p[2 * i + 1] + (b.cz - p[2 * i + 1]) * k, rc, rf * 1.05); }
      for (let i = 0; i < n; i++) { const q = (i + 1) % n, a = s + 2 * i, c = s + 2 * q; if (A > 0) idx.push(a, a + 1, c, c, a + 1, c + 1); else idx.push(a, c, a + 1, c, c + 1, a + 1); }
      const s2 = pos.length / 3, ip = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { ip[2 * i] = p[2 * i] + (b.cx - p[2 * i]) * k; ip[2 * i + 1] = p[2 * i + 1] + (b.cz - p[2 * i + 1]) * k; V(ip[2 * i], y1 + rise, ip[2 * i + 1], rc, rf * 1.08); }
      const e = earcut(ip); for (let i = 0; i < e.length; i += 3) tri(s2 + e[i], s2 + e[i + 2], s2 + e[i + 1]);
    }
    if (par) {              // büyük düz çatı: korkuluk (üstü + iç yüzü), içeride gri çatı, üstünde asansör / tesisat kutuları
      const s = pos.length / 3, ip = new Float32Array(n * 2), yr = y1 + 0.25;
      for (let i = 0; i < n; i++) {
        const dx = b.cx - p[2 * i], dz = b.cz - p[2 * i + 1], k = Math.min(0.3, 1.1 / (Math.hypot(dx, dz) || 1)); ip[2 * i] = p[2 * i] + dx * k; ip[2 * i + 1] = p[2 * i + 1] + dz * k;
        V(p[2 * i], yw, p[2 * i + 1], wc, wf * 1.05); V(ip[2 * i], yw, ip[2 * i + 1], wc, wf * 1.05); V(ip[2 * i], yw, ip[2 * i + 1], wc, wf * 0.78); V(ip[2 * i], yr, ip[2 * i + 1], wc, wf * 0.78);
      }
      for (let i = 0; i < n; i++) {
        const q = (i + 1) % n, a = s + 4 * i, c = s + 4 * q;
        if (A > 0) idx.push(a, a + 1, c, c, a + 1, c + 1, a + 3, c + 3, a + 2, c + 3, c + 2, a + 2); else idx.push(a, c, a + 1, c, c + 1, a + 1, a + 3, a + 2, c + 3, c + 3, a + 2, c + 2);
      }
      const s2 = pos.length / 3; for (let i = 0; i < n; i++) V(ip[2 * i], yr, ip[2 * i + 1], rc, rf);
      const e = earcut(ip); for (let i = 0; i < e.length; i += 3) tri(s2 + e[i], s2 + e[i + 2], s2 + e[i + 1]);
      // çatı kutuları: en büyük bir-iki üçgenin ortasına
      const T3 = []; for (let i = 0; i < e.length; i += 3) { const x1 = ip[2 * e[i]], z1 = ip[2 * e[i] + 1], x2 = ip[2 * e[i + 1]], z2 = ip[2 * e[i + 1] + 1], x3 = ip[2 * e[i + 2]], z3 = ip[2 * e[i + 2] + 1]; T3.push([Math.abs((x2 - x1) * (z3 - z1) - (x3 - x1) * (z2 - z1)) / 2, (x1 + x2 + x3) / 3, (z1 + z2 + z3) / 3]); }
      T3.sort((u, v) => v[0] - u[0]);
      const ex = p[2] - p[0], ez = p[3] - p[1], el = Math.hypot(ex, ez) || 1, ux = ex / el, uz = ez / el, nb = Math.abs(A) / 2 > 4000 ? 2 : big || j > 0.35 ? 1 : 0;      // küçük düz çatıların yaklaşık yarısında merdiven / asansör kulesi
      for (let q = 0; q < nb && q < T3.length; q++) {
        if (T3[q][0] < (big ? 60 : 28)) break;
        const hw = Math.min(3.4, Math.sqrt(T3[q][0]) * 0.22) * (1 + j * 0.5), hd = hw * 0.62, bh = (big ? 2.2 : 1.7) + j * 1.6, gx = T3[q][1], gz = T3[q][2], sb = pos.length / 3, kc = BOXC;
        const cs = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => [gx + ux * u - uz * v, gz + uz * u + ux * v]);
        for (const c of cs) { V(c[0], yr, c[1], kc, 0.82); V(c[0], yr + bh, c[1], kc, 1); }
        for (let i = 0; i < 4; i++) { const k2 = (i + 1) % 4, a = sb + 2 * i, c = sb + 2 * k2; idx.push(a, a + 1, c, c, a + 1, c + 1); }
        const st = pos.length / 3; for (const c of cs) V(c[0], yr + bh, c[1], kc, 1.06); idx.push(st, st + 2, st + 1, st, st + 3, st + 2);
      }
    } else if (type === 0 || type > 2) {
      const s = pos.length / 3; for (let i = 0; i < n; i++) V(p[2 * i], y1, p[2 * i + 1], rc, rf);
      const e = earcut(p); for (let i = 0; i < e.length; i += 3) tri(s + e[i], s + e[i + 2], s + e[i + 1]);
    }
  }
  return { pos: new Float32Array(pos), col: new Uint8Array(col), idx: new Uint32Array(idx), wd: wd ? new Int16Array(wd) : null };
}
const TOWW = ['#a8c2d6', '#b4c8d4', '#93b4cc', '#a2c4cc', '#9db2ca', '#e6ded0', '#dcdfe2', '#efe9de', '#d3c6b4'].map(hex);
const BIGW = ['#e8e5de', '#d8dde2', '#efede8', '#cdd5dc', '#e4ddd0', '#dad6ce', '#c6d0d8', '#f1ece2', '#d2d6d6'].map(hex), BIGR = ['#8d959d', '#99958f', '#848d96', '#a19b93', '#7d8791'].map(hex), BOXC = hex('#c9c9c4');
// yol renkleri: asfalt (ana yol koyu, sokak açık gri), yaya yolu açık taş
const RC = [[94, 96, 102], [108, 109, 114], [124, 124, 126], [178, 170, 154]].map((c) => c.map(lin)), RY = [0.22, 0.17, 0.13, 0.1];
const BRC = [150, 144, 136].map(lin);
// minor: false → ana yollar (otoyol, bulvar, cadde: sınıf 0 ya da yarı genişliği 3,7 m ve üstü), true → sokaklar ve yaya yolları.
// İkisi ayrı ağdır: sokaklar uzaktan görünmediği için belli bir uzaklıktan sonra çizilmez (main.js).
// Köprü, viyadük ve üst geçitler burada değil, data/ust.bin'dedir (buildUst); elle modellenen köprülerin üstündeki yollar veriden çıkarılmıştır (tools/yol_patch.py).
function buildRoads(key, buf, minor) {
  const [rx, rz] = key.split('_').map(Number), ox = M.x0 + rx * M.reg - 1000, oz = M.z0 + rz * M.reg - 1000, X1 = M.x0 + M.w - 3, Z1 = M.z0 + M.d - 3, X0 = M.x0 + 3, Z0 = M.tz0 + 3;
  const dv = new DataView(buf), n = dv.getUint32(0, true); let o = 4; const pos = [], col = [], idx = [];
  for (let k = 0; k < n; k++) {
    const cls = dv.getUint8(o), w = dv.getUint8(o + 1) / 20, np = dv.getUint8(o + 2); o += 3;
    if ((cls === 0 || w >= 3.7) === minor) { o += np * 4; continue; }
    const pts = []; for (let i = 0; i < np; i++) { pts.push([ox + dv.getUint16(o, true) * 0.08, oz + dv.getUint16(o + 2, true) * 0.08]); o += 4; }
    // uçlar biraz uzatılır: ayrı kayıtların birleştiği dönemeçlerde dış kenarda çentik kalmasın (harita kenarında uzatılmaz)
    const uz = Math.min(2.2, w * 0.45); for (const [a, b] of [[0, 1], [np - 1, np - 2]]) { const p = pts[a], q = pts[b], L = Math.hypot(p[0] - q[0], p[1] - q[1]); if (L > 0.3 && p[0] > X0 && p[0] < X1 && p[1] > Z0 && p[1] < Z1) pts[a] = [p[0] + ((p[0] - q[0]) / L) * uz, p[1] + ((p[1] - q[1]) / L) * uz]; }
    const d = [pts[0]];     // ~9 m'de bir örnekle ki araziye otursun
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / 9)); for (let q = 1; q <= m; q++) d.push([a[0] + (b[0] - a[0]) * q / m, a[1] + (b[1] - a[1]) * q / m]); }
    const c = RC[cls], s = pos.length / 3, sud = [];
    for (let i = 0; i < d.length; i++) {
      const a = d[Math.max(0, i - 1)], b = d[Math.min(d.length - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
      const g0 = ground(d[i][0], d[i][1]), kiyi = g0 < 3, sw = kiyi && su(d[i][0], d[i][1]); sud.push(sw);
      for (const sgn of [-1, 1]) {
        let h = w, x = d[i][0] - tz * h * sgn, z = d[i][1] + tx * h * sgn;
        if (kiyi && !sw && su(x, z)) { let u = 0.3 * w, v = w; for (let q = 0; q < 5; q++) { h = (u + v) / 2; if (su(d[i][0] - tz * h * sgn, d[i][1] + tx * h * sgn)) v = h; else u = h; } h = u; x = d[i][0] - tz * h * sgn; z = d[i][1] + tx * h * sgn; }      // kıyıda yolun kenarı suya taşmaz
        pos.push(x, (sw ? 1.25 : Math.max(ground(x, z), g0)) + RY[cls], z); col.push(c[0], c[1], c[2]);
      }
      if (i) { const q = s + 2 * i; idx.push(q - 2, q, q - 1, q - 1, q, q + 1); }
    }
    // suyun üstünde kalan kısa parçalar (iskele yolu, taş dolgu): iki yanda suya inen duvar
    for (let i = 1; i < d.length; i++) if (sud[i] || sud[i - 1]) { const q = s + 2 * i; for (const k of [0, 1]) { const e = pos.length / 3; for (const v of [q - 2 + k, q + k]) { pos.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2], pos[v * 3], -1, pos[v * 3 + 2]); for (let r = 0; r < 2; r++) col.push(BRC[0], BRC[1], BRC[2]); } idx.push(e, e + 1, e + 2, e + 2, e + 1, e + 3); } }
  }
  return { pos: new Float32Array(pos), col: new Uint8Array(col), idx: new Uint32Array(idx) };
}
// Üst yollar (data/ust.bin, tools/yol_patch.py): viyadük, köprülü kavşak, rampa; yaya üst geçitleri; tünel ağızları. Kotlar dosyada yazılıdır.
// Kenar bayrakları: 1 sol korkuluk, 2 sağ korkuluk, 4 altı açık (köprü); 4 yoksa rampa: iki yanda zemine inen istinat duvarı.
const UB = { korkuluk: [198, 194, 186], alin: [172, 168, 160], alt: [118, 115, 110], ayak: [164, 160, 152], duvar: [156, 150, 138], celik: [128, 140, 146], doseme: [170, 166, 158], kara: [18, 18, 20] }; for (const k in UB) UB[k] = UB[k].map(lin);
function buildUst(buf) {
  const dv = new DataView(buf), N = [0, 4, 8, 12].map((q) => dv.getUint32(q, true)); let o = 16; const G = new Map();
  const oku = () => { const p = [M.x0 + dv.getUint16(o, true) * 0.2, M.tz0 + dv.getUint16(o + 2, true) * 0.21, dv.getUint16(o + 4, true) * 0.02 - 10]; o += 6; return p; };
  const grup = (x, z, ince, yol) => { const k = Math.floor(x / 1500) + '_' + Math.floor(z / 1500) + (ince ? 'i' : yol ? 'y' : ''); let g = G.get(k); if (!g) G.set(k, (g = { pos: [], col: [], idx: [], ince, yol })); return g; };
  const dort = (g, a, b, c, d, k, k2 = k) => { const s = g.pos.length / 3; g.pos.push(...a, ...b, ...c, ...d); g.col.push(...k, ...k, ...k2, ...k2); g.idx.push(s, s + 1, s + 2, s, s + 2, s + 3); };       // a, b: k rengi; c, d: k2
  const kutu = (g, x, z, dx, dz, hl, hw, y0, y1, k) => {      // eksen (dx, dz) boyunca hl, yana hw
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([l, w]) => [x + dx * hl * l - dz * hw * w, z + dz * hl * l + dx * hw * w]);
    for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; dort(g, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], k); }
    dort(g, [c[0][0], y1, c[0][1]], [c[1][0], y1, c[1][1]], [c[2][0], y1, c[2][1]], [c[3][0], y1, c[3][1]], k);
  };
  const serit = (P, w) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; return { x: p[0], z: p[1], y: p[2], nx: -tz / L, nz: tx / L, w }; });
  const kn = (s, off, y) => [s.x + s.nx * off, y, s.z + s.nz * off];
  for (let r = 0; r < N[0]; r++) {
    const cls = dv.getUint8(o), w = dv.getUint8(o + 1) / 20, np = dv.getUint8(o + 2); o += 3; const P = []; for (let i = 0; i < np; i++) P.push(oku()); const F = new Uint8Array(buf, o, np - 1); o += np - 1;
    const S = serit(P, w), c = RC[cls], K = 1.15;
    for (const s of S) { s.y += RY[cls]; s.gl = Math.min(s.y, ground(s.x + s.nx * w, s.z + s.nz * w)) - 0.8; s.gr = Math.min(s.y, ground(s.x - s.nx * w, s.z - s.nz * w)) - 0.8; }
    for (let i = 1; i < np; i++) {
      const a = S[i - 1], b = S[i], f = F[i - 1], acik = f & 4, g = grup((a.x + b.x) / 2, (a.z + b.z) / 2);
      dort(g, kn(a, w, a.y), kn(a, -w, a.y), kn(b, -w, b.y), kn(b, w, b.y), c);
      if (acik) dort(g, kn(a, w, a.y - K), kn(a, -w, a.y - K), kn(b, -w, b.y - K), kn(b, w, b.y - K), UB.alt);
      for (const sg of [1, -1]) {
        const bit = sg > 0 ? 1 : 2, ga = sg > 0 ? a.gl : a.gr, gb = sg > 0 ? b.gl : b.gr;
        if (f & bit) {
          const e = w + 0.3, h = 0.95, alt1 = acik ? a.y - K : ga, alt2 = acik ? b.y - K : gb, kk = acik ? UB.alin : UB.duvar;
          dort(g, kn(a, sg * e, a.y + h), kn(b, sg * e, b.y + h), kn(b, sg * e, alt2), kn(a, sg * e, alt1), UB.korkuluk, kk);
          dort(g, kn(a, sg * w, a.y + h), kn(b, sg * w, b.y + h), kn(b, sg * e, b.y + h), kn(a, sg * e, a.y + h), UB.korkuluk);
          dort(g, kn(a, sg * w, a.y + h), kn(b, sg * w, b.y + h), kn(b, sg * w, b.y), kn(a, sg * w, a.y), UB.korkuluk);
        } else if (!acik) dort(g, kn(a, sg * w, a.y), kn(b, sg * w, b.y), kn(b, sg * w, gb), kn(a, sg * w, ga), UB.duvar);
      }
    }
    for (let i = 1; i < np - 1; i++) if ((F[i - 1] & 4) !== (F[i] & 4)) { const s = S[i], g = grup(s.x, s.z); dort(g, kn(s, w, s.y - 0.1), kn(s, -w, s.y - 0.1), kn(s, -w, s.gr), kn(s, w, s.gl), UB.duvar); }      // köprü ayağı: rampanın alnı
  }
  for (let r = 0; r < N[1]; r++) {          // ayaklar
    const [x, z, y] = oku(), t = dv.getUint16(o, true) * 0.02 - 10, dx = dv.getInt8(o + 2) / 100, dz = dv.getInt8(o + 3) / 100, hw = dv.getUint8(o + 4) / 20, g = grup(x, z), ust = y - 1.1; o += 5;
    kutu(g, x, z, dx, dz, 0.85, hw * 1.3, ust - 1.1, ust, UB.ayak);
    if (y - t > 17) kutu(g, x, z, dx, dz, 1.3, hw * 0.95, t, ust - 1.1, UB.ayak); else if (hw > 3.6) for (const q of [-0.62, 0.62]) kutu(g, x - dz * hw * q, z + dx * hw * q, dx, dz, 0.75, 0.8, t, ust - 1.1, UB.ayak); else kutu(g, x, z, dx, dz, 0.75, Math.min(1.1, hw), t, ust - 1.1, UB.ayak);
  }
  for (let r = 0; r < N[2]; r++) {          // yaya üst geçitleri ve merdivenleri
    const np = dv.getUint8(o); o += 2; const P = []; for (let i = 0; i < np; i++) P.push(oku()); const w = 1.3, S = serit(P, w);
    for (let i = 1; i < np; i++) {
      const a = S[i - 1], b = S[i], g = grup((a.x + b.x) / 2, (a.z + b.z) / 2, true);
      dort(g, kn(a, w, a.y), kn(a, -w, a.y), kn(b, -w, b.y), kn(b, w, b.y), UB.doseme); dort(g, kn(a, w, a.y - 0.45), kn(a, -w, a.y - 0.45), kn(b, -w, b.y - 0.45), kn(b, w, b.y - 0.45), UB.alt);
      for (const sg of [1, -1]) dort(g, kn(a, sg * w, a.y + 1.05), kn(b, sg * w, b.y + 1.05), kn(b, sg * w, b.y - 0.45), kn(a, sg * w, a.y - 0.45), UB.celik);
    }
  }
  for (let r = 0; r < N[3]; r++) {          // tünel / alt geçit ağzı: yol 25 m boyunca kararır, iki yanda (bitişikte şerit yoksa) istinat duvarı, uçta karanlık açıklığın üstünde beton alın
    const [x, z, by] = oku(), dx = dv.getInt8(o) / 100, dz = dv.getInt8(o + 1) / 100, w = dv.getUint8(o + 2) / 20, g = grup(x, z), gy = grup(x, z, false, true), at = (s, off, h) => { const px = x + dx * s - dz * off, pz = z + dz * s + dx * off; return [px, ground(px, pz) + h, pz]; }; o += 3;
    const R = [0, 5, 10, 15, 20, 25], H0 = RY[0] + 0.12, kar = (t) => UB.kara.map((v, i) => v + (RC[0][i] - v) * t);
    for (let i = 1; i < R.length; i++) { const t0 = Math.max(0, (R[i - 1] - 3) / 22), t1 = Math.max(0, (R[i] - 3) / 22); dort(gy, at(R[i - 1], w, H0), at(R[i - 1], -w, H0), at(R[i], -w, H0), at(R[i], w, H0), kar(t0), kar(t1)); }      // yol malzemesiyle: yanındaki şeridin yüzeyi rampayı örtmesin
    for (const sg of [1, -1]) if (Math.round(by) & (sg > 0 ? 1 : 2)) for (let i = 1; i < 6; i++) { const e = w + 0.45, h = H0 + 1.05 - i * 0.12, h0 = h + 0.12; dort(g, at(R[i - 1], sg * w, h0), at(R[i], sg * w, h), at(R[i], sg * w, 0), at(R[i - 1], sg * w, 0), UB.duvar); dort(g, at(R[i - 1], sg * w, h0), at(R[i], sg * w, h), at(R[i], sg * e, h), at(R[i - 1], sg * e, h0), UB.korkuluk); dort(g, at(R[i - 1], sg * e, h0), at(R[i], sg * e, h), at(R[i], sg * e, -0.5), at(R[i - 1], sg * e, -0.5), UB.duvar); }
    const y0 = at(0, 0, 0)[1]; kutu(g, x - dx * 1.1, z - dz * 1.1, dx, dz, 1.1, w + 0.9, y0 - 0.6, y0 + H0 + 1.9, UB.korkuluk); dort(g, at(0.05, w, H0), at(0.05, -w, H0), at(0.05, -w, H0 + 1.25), at(0.05, w, H0 + 1.25), UB.kara);
  }
  return [...G].map(([key, g]) => ({ key, ince: g.ince, yol: g.yol, pos: new Float32Array(g.pos), col: new Uint8Array(g.col), idx: new Uint32Array(g.idx) }));
}
onmessage = (e) => {
  const m = e.data;
  if (m.t === 'init') { M = m.meta; suKur(M.sea); T = new Int16Array(m.terrain); WALL = M.palette.walls.map(hex); ROOF = M.palette.roofs.map(hex); }
  else if (m.t === 'region') postMessage({ t: 'region', key: m.key, chunks: parseRegion(m.key, m.buf) });
  else if (m.t === 'build') { const g = buildChunk(m.key, m.lite); postMessage({ t: 'chunk', key: m.key, lite: m.lite, ...g }, g.wd ? [g.pos.buffer, g.col.buffer, g.idx.buffer, g.wd.buffer] : [g.pos.buffer, g.col.buffer, g.idx.buffer]); }
  else if (m.t === 'ust') for (const g of buildUst(m.buf)) postMessage({ t: 'ust', ...g }, [g.pos.buffer, g.col.buffer, g.idx.buffer]);
  else if (m.t === 'roads') for (const minor of [false, true]) { const g = buildRoads(m.key, m.buf, minor); postMessage({ t: 'roads', key: m.key, minor, ...g }, [g.pos.buffer, g.col.buffer, g.idx.buffer]); }
};
