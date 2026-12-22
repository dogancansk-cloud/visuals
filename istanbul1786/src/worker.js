// Geometri işçisi: ev kayıtlarını (12 bayt) çözer, 400 m'lik parçalar hâlinde üç ayrıntı düzeyinde geometri üretir.
let M = null; const chunks = new Map(), CH = 400;
const lin = (v) => Math.round(255 * Math.pow(v / 255, 2.2)), C = (r, g, b) => [lin(r), lin(g), lin(b)];
// boyasız ahşap, aşı boyası, aşı sarısı, kireç; oranlar temsilî
const WALL = [C(150, 108, 76), C(168, 122, 86), C(136, 98, 72), C(176, 92, 70), C(158, 78, 60), C(204, 164, 104), C(216, 184, 132), C(226, 210, 180), C(184, 140, 104), C(120, 92, 74)];
const ROOF = [C(182, 116, 86), C(170, 104, 78), C(190, 128, 98), C(160, 100, 78), C(178, 122, 96), C(150, 98, 78)], STONE = C(206, 190, 160), CHIM = C(196, 160, 132), SOFF = C(112, 80, 58);
const A8 = [255, 170, 85];                     // kaynak sınıfı alfa kanalında: belgeli / kısmen / tahmini
function parse(key, buf) {
  const [rx, rz] = key.split('_').map(Number), ox = M.x0 + rx * M.reg, oz = M.z0 + rz * M.reg, dv = new DataView(buf), n = buf.byteLength / 12, seen = new Map();
  for (let k = 0, o = 0; k < n; k++, o += 12) {
    const f = dv.getUint8(o + 11), h = { x: ox + dv.getUint16(o, true) * 0.04, z: oz + dv.getUint16(o + 2, true) * 0.04, a: dv.getUint16(o + 4, true) / 65535 * 2 * Math.PI, y: dv.getInt16(o + 6, true) / 10, w: dv.getUint8(o + 8) / 10, d: dv.getUint8(o + 9) / 10, h: dv.getUint8(o + 10) / 10, s: f & 3, r: f >> 2 };
    const ck = Math.floor((h.x - M.x0) / CH) + '_' + Math.floor((h.z - M.z0) / CH); let L = chunks.get(ck); if (!L) chunks.set(ck, (L = [])); L.push(h);
    const t = seen.get(ck) || [0, 0, 0]; t[0] += h.x; t[1] += h.z; t[2]++; seen.set(ck, t);
  }
  return [...seen].map(([k, t]) => ({ key: k, x: t[0] / t[2], z: t[1] / t[2], n: t[2] }));
}
function build(key, lod) {
  const L = chunks.get(key) || [], P = [], K = [], I = [], W = lod === 2 ? [] : null; let c, s, H, al;
  const V = (u, y, v, k, f = 1) => { P.push(H.x + u * c - v * s, y, H.z + u * s + v * c); K.push(Math.min(255, k[0] * f), Math.min(255, k[1] * f), Math.min(255, k[2] * f), al); if (W) W.push(0, 0, 0, 0); return P.length / 3 - 1; };
  const Q = (v) => Math.round(v * 50);
  // duvar: (u0,v0)->(u1,v1), dışı sağda; win: pencere çiz
  const wall = (u0, v0, u1, v1, y0, y1, k, win, f = 1) => {
    const l = Math.hypot(u1 - u0, v1 - v0), a = V(u0, y0, v0, k, f * 0.8), b = V(u1, y0, v1, k, f * 0.8), d = V(u1, y1, v1, k, f), e = V(u0, y1, v0, k, f); I.push(a, e, b, b, e, d);
    if (W && win) { const o = a * 4, lq = Q(l), hq = Q(y1 - y0); W[o] = 0; W[o + 1] = 0; W[o + 2] = lq; W[o + 3] = hq; W[o + 4] = lq; W[o + 5] = 0; W[o + 6] = lq; W[o + 7] = hq; W[o + 8] = lq; W[o + 9] = hq; W[o + 10] = lq; W[o + 11] = hq; W[o + 12] = 0; W[o + 13] = hq; W[o + 14] = lq; W[o + 15] = hq; }
  };
  const roof = (hw, hd, y, rise, k, soff) => {
    const e = [V(-hw, y, -hd, k), V(hw, y, -hd, k), V(hw, y, hd, k), V(-hw, y, hd, k)]; let r0, r1;
    if (hw >= hd) { r0 = V(-hw + hd, y + rise, 0, k, 1.12); r1 = V(hw - hd, y + rise, 0, k, 1.12); I.push(e[0], r0, e[1], e[1], r0, r1, e[1], r1, e[2], e[2], r1, e[3], e[3], r1, r0, e[3], r0, e[0]); }
    else { r0 = V(0, y + rise, -hd + hw, k, 1.12); r1 = V(0, y + rise, hd - hw, k, 1.12); I.push(e[0], r0, e[1], e[1], r0, r1, e[1], r1, e[2], e[2], r1, e[3], e[3], r1, r0, e[3], r0, e[0]); }
    if (soff) { const q = [V(-hw, y, -hd, SOFF), V(hw, y, -hd, SOFF), V(hw, y, hd, SOFF), V(-hw, y, hd, SOFF)]; I.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
  };
  for (H of L) {
    c = Math.cos(H.a); s = Math.sin(H.a); al = A8[H.s]; const r = H.r, j = 0.9 + ((r * 7) % 9) / 40, wc = WALL[(r * 5 + (r >> 3)) % 10].map((v) => v * j), rc = ROOF[r % 6].map((v) => v * (0.88 + ((r * 11) % 7) / 28));
    const hw = H.w / 2, hd = H.d / 2, y0 = H.y - 1.4, yt = H.y + H.h, rise = Math.min(hw, hd) * 0.42 + 0.25;
    if (lod === 0) { const e = 0.5; roof(hw + e, hd + e, yt - 1.6, rise + 1.6, rc, false); continue; }
    if (lod === 1) {
      const q = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]], a = q.map(([u, v]) => [V(u, y0, v, wc, 0.6), V(u, yt, v, wc, 0.85)]);
      for (let i = 0; i < 4; i++) { const A = a[i], B = a[(i + 1) % 4]; I.push(A[0], A[1], B[0], B[0], A[1], B[1]); }
      roof(hw + 0.7, hd + 0.7, yt, rise, rc, false); continue;
    }
    // yakın: taş ya da sıvalı zemin kat, sokağa (−v) taşan üst katlar, cumba, geniş saçak, baca
    const g = H.h > 4.8 ? H.y + 2.7 : yt, st = r % 3 ? STONE.map((v) => v * j) : wc, jet = H.h > 4.8 ? 0.5 : 0, cum = H.h > 4.8 && r % 5 < 3 && H.w > 6;
    wall(-hw, -hd, hw, -hd, y0, g, st, false); wall(hw, -hd, hw, hd, y0, g, st, false, 0.95); wall(hw, hd, -hw, hd, y0, g, st, false); wall(-hw, hd, -hw, -hd, y0, g, st, false, 0.95);
    if (g < yt) {
      const f = -hd - jet; wall(-hw, f, hw, f, g, yt, wc, true); wall(hw, f, hw, hd, g, yt, wc, true, 0.95); wall(hw, hd, -hw, hd, g, yt, wc, true); wall(-hw, hd, -hw, f, g, yt, wc, true, 0.95);
      const b = [V(-hw, g, f, SOFF), V(hw, g, f, SOFF), V(hw, g, -hd, SOFF), V(-hw, g, -hd, SOFF)]; I.push(b[0], b[1], b[2], b[0], b[2], b[3]);
      if (cum) { const cw = H.w * (0.2 + (r % 4) * 0.025), cc = ((r % 3) - 1) * (hw - cw) * 0.55, fv = f - 0.8, g2 = H.h > 7.6 && r % 2 ? g + 2.8 : g;
        wall(cc - cw, fv, cc + cw, fv, g2, yt, wc, true, 1.04); wall(cc + cw, fv, cc + cw, f, g2, yt, wc, false); wall(cc - cw, f, cc - cw, fv, g2, yt, wc, false); const t = [V(cc - cw, g2, fv, SOFF), V(cc + cw, g2, fv, SOFF), V(cc + cw, g2, f, SOFF), V(cc - cw, g2, f, SOFF)]; I.push(t[0], t[1], t[2], t[0], t[2], t[3]); }
    }
    roof(hw + 0.95, hd + 0.95 + jet, yt, rise + 0.2, rc, true);
    if (r % 4) { const u = hw * 0.45 * (r % 2 ? 1 : -1), v = hd * 0.35, t = yt + rise + 0.9, q = 0.42; wall(u - q, v - q, u + q, v - q, yt, t, CHIM, false); wall(u + q, v - q, u + q, v + q, yt, t, CHIM, false); wall(u + q, v + q, u - q, v + q, yt, t, CHIM, false); wall(u - q, v + q, u - q, v - q, yt, t, CHIM, false); const p = [V(u - q, t, v - q, SOFF), V(u + q, t, v - q, SOFF), V(u + q, t, v + q, SOFF), V(u - q, t, v + q, SOFF)]; I.push(p[0], p[2], p[1], p[0], p[3], p[2]); }
  }
  const n = P.length / 3; return { pos: new Float32Array(P), col: new Uint8Array(K), idx: n < 65536 ? new Uint16Array(I) : new Uint32Array(I), wd: W ? new Int16Array(W) : null };
}
onmessage = (e) => {
  const m = e.data;
  if (m.t === 'init') M = m.meta;
  else if (m.t === 'region') postMessage({ t: 'region', key: m.key, chunks: parse(m.key, m.buf) });
  else { const r = build(m.key, m.lod); postMessage({ t: 'chunk', key: m.key, lod: m.lod, ...r }, [r.pos.buffer, r.col.buffer, r.idx.buffer, ...(r.wd ? [r.wd.buffer] : [])]); }
};
