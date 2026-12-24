// Yol–duvar aralığı: yolun binaya değdiği yerler (veri araçlarının sonuncusu; sırası README.md'de, yeniden çalıştırmak zararsızdır; LISTE=1 kesilen binaları yazar).
// 1) Aynı yolun iki kez yazılmış hâli silinir.
// 2) Servis yolu bir binanın ya da simge yapının (sur, cami) içinden geçiyorsa yapının iki yanında biter (gerçekte altından ya da içinden geçit vardır). Simge yapıyı sıyıran sokak ondan uzaklaşır.
// 3) Yolun geçemediği ya da arabanın dönemediği (keskin köşe) yerde binanın köşesi yolun dar şeridi kadar kesilir; işe yarar parça kalmazsa bina gizlenir.
// 4) Yolun kayıtlı genişliği duvarların gerçek yerine indirilir: asfalt, trafik ve yayalar duvarın içine girmez.
import fs from 'node:fs';
import polygonClipping from 'polygon-clipping';
import { bend, refine } from '../src/world/bend.ts';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname, C = 12; // VERI: denemek için başka klasör
const R = JSON.parse(fs.readFileSync(D + 'roads.json')), meta = JSON.parse(fs.readFileSync(D + 'meta.json')), CH = meta.chunk, bb = fs.readFileSync(D + 'buildings.bin'), g = meta.grid, gb = fs.readFileSync(D + 'ground.bin');
const H = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i, h = (q) => gb.readInt16LE(q * 2) / 100; return u + v <= 1 ? h(k) + (h(k + 1) - h(k)) * u + (h(k + n) - h(k)) * v : h(k + n + 1) + (h(k + n) - h(k + n + 1)) * (1 - u) + (h(k + 1) - h(k + n + 1)) * (1 - v); }; // src/world/ground.ts ile aynı
const run = (p) => { const c = [0]; for (let k = 2; k < p.length; k += 2) c.push(c[c.length - 1] + Math.hypot(p[k] - p[k - 2], p[k + 1] - p[k - 1])); return c; }, area = (r) => { let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1]; return Math.abs(a) / 2; };
const pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };

// ---- binalar: kayıtlar olduğu gibi tutulur, yalnız kesilenler yeniden yazılır ----
const blds = [], lists = meta.chunks.map(([cx, cz, off, len]) => { const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH, L = []; let p = off;
  const polys = () => { const o = [], np = bb[p++]; for (let a = 0; a < np; a++) { const nr = bb[p++], pl = []; for (let q = 0; q < nr; q++) { const n = bb.readUInt16LE(p), r = []; p += 2; for (let k = 0; k < n; k++, p += 4) r.push(bb.readInt16LE(p) / 10 + ox, bb.readInt16LE(p + 2) / 10 + oz); pl.push(r); } o.push(pl); } return o; };
  while (p < off + len) { const at = p, fl = bb[at + 3]; p = at + 12 + (fl & 1 ? 24 : 0); const P = polys(); if (fl & 2) polys(); const b = { raw: bb.subarray(at, p), fl, P, ox, oz, cut: null, id: blds.length }; L.push(b); blds.push(b); }
  return L; });
const E = new Map(), put = (s) => { const L = Math.hypot(s[2] - s[0], s[3] - s[1]), m = Math.max(1, Math.ceil(L / 5)); let last = null; for (let q = 0; q <= m; q++) { const k = Math.floor((s[0] + (s[2] - s[0]) * q / m) / C) * 100003 + Math.floor((s[1] + (s[3] - s[1]) * q / m) / C); if (k === last) continue; last = k; let l = E.get(k); if (!l) E.set(k, (l = [])); if (l[l.length - 1] !== s) l.push(s); } };
const edges = (b, P) => { for (const pl of P) for (const r of pl) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) put([r[j], r[j + 1], r[i], r[i + 1], b]); };
for (const b of blds) if (!(b.fl & 128)) edges(b, b.P);
{ const ix = JSON.parse(fs.readFileSync(D + 'lm/index.json')); for (const k of ix.walls) { const f = fs.readFileSync(`${D}lm/lmc_${k}.bin`); for (let o = 0; o < f.length; o += 16) put([f.readFloatLE(o), f.readFloatLE(o + 4), f.readFloatLE(o + 8), f.readFloatLE(o + 12), null]); } } // simge yapılar kesilmez, yol onlara göre daralır
const near = (x, z, out) => { out.clear(); const i = Math.floor(x / C), j = Math.floor(z / C); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = E.get((i + a) * 100003 + j + b); if (l) for (const s of l) if (!s[4] || !s[4].dead) out.add(s); } return out; }, Q = new Set();
const segD = (x, z, s) => { const dx = s[2] - s[0], dz = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return [Math.hypot(x - s[0] - dx * t, z - s[1] - dz * t), s[0] + dx * t, s[1] + dz * t]; };

// ---- 1: çift yazılmış yollar ----
let twin = 0; { const M = new Map(), del = new Set(); R.ways.forEach((w, i) => { const k = JSON.stringify([w[0], w[3], w[4], w[5]]); if (M.has(k)) del.add(i); else M.set(k, i); }); twin = del.size; drop(del); }
/** yolları siler; adlar yol sırasına bağlı olduğu için onlar da kayar */
function drop(del) { if (!del.size) return; const names = {}; let n = 0; R.ways.forEach((_, i) => { if (del.has(i)) return; if (R.names[i] !== undefined) names[n] = R.names[i]; n++; }); R.ways = R.ways.filter((_, i) => !del.has(i)); R.names = names; }
const line = (w) => { const q = w[4] === 1 ? { pts: w[5], hw: null } : refine(w[5], w[7] || null); return { p: w[9] ? bend(q.pts, ...w[9]) : q.pts, hw: q.hw, raw: q.pts }; };

// ---- 2: yapının içinden geçen servis yolu ----
let split = 0; { const del = new Set(), add = [], BG = new Map(); for (const b of blds) { if (b.fl & 128 || !b.P[0]?.[0]) continue; const A = area(b.P[0][0]); if (A < 60) continue; const r = b.P[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } for (let a = Math.floor(x0 / 40); a <= Math.floor(x1 / 40); a++) for (let c = Math.floor(z0 / 40); c <= Math.floor(z1 / 40); c++) { const k = a * 100003 + c; (BG.get(k) || BG.set(k, []).get(k)).push(b); } }
  const hit = (x, z) => (BG.get(Math.floor(x / 40) * 100003 + Math.floor(z / 40)) || []).some((b) => pip(b.P[0][0], x, z) && !b.P[0].slice(1).some((h) => pip(h, x, z))), lmHit = (x, z) => { for (const s of near(x, z, Q)) if (!s[4] && segD(x, z, s)[0] < 0.6) return true; return false; };
  R.ways.forEach((w, i) => { if (w[0] !== 8 || w[4] === 1) return; const p = refine(w[5]).pts, c = run(p), len = c[c.length - 1], at = (s) => { let k = 0; while (k < c.length - 2 && c[k + 1] < s) k++; const t = (s - c[k]) / (c[k + 1] - c[k] || 1); return [p[2 * k] + (p[2 * k + 2] - p[2 * k]) * t, p[2 * k + 1] + (p[2 * k + 3] - p[2 * k + 1]) * t]; };
    const inside = (f, gap, min) => { const I = []; let st = -1, end = -1; for (let s = 0; s <= len + 0.01; s += 0.5) { if (f(...at(Math.min(s, len)))) { if (st < 0) st = s; end = s; } else if (st >= 0 && s - end > gap) { I.push([st, end]); st = -1; } } if (st >= 0) I.push([st, Math.min(len, end)]); return I.filter(([a, b]) => b - a >= min); }, big = [...inside(hit, 0, 4), ...inside(lmHit, 6, 0)].sort((a, b) => a[0] - b[0]); if (!big.length) return;
    const parts = []; let from = 0; for (const [a, b] of big) { if (a - 1.4 - from > (from ? 40 : 5)) parts.push([from, a - 1.4]); from = Math.max(from, b + 1.4); } if (len - from > 5) parts.push([from, len]); split++; console.log(`servis yolu yapıda bölündü: ${R.names[i] || i} (${p[0].toFixed(0)},${p[1].toFixed(0)}) içeride ${big.map(([a, b]) => (b - a).toFixed(0)).join('+')} m → ${parts.length} parça`);
    const make = ([a, b]) => { const o = [...(a > 0 ? at(a) : p.slice(0, 2))]; for (let k = 0; k < c.length; k++) if (c[k] > a + 0.3 && c[k] < b - 0.3) o.push(p[2 * k], p[2 * k + 1]); o.push(...(b < len ? at(b) : p.slice(-2))); return [w[0], w[1], w[2], w[3], 0, o.map((v) => Math.round(v * 10) / 10)]; };
    if (!parts.length) { del.add(i); return; } R.ways[i] = make(parts[0]); for (const q of parts.slice(1)) add.push([make(q), R.names[i]]); });
  for (const [w, n] of add) { if (n !== undefined) R.names[R.ways.length] = n; R.ways.push(w); } drop(del); }

let nudged = 0; for (const w of R.ways) for (let pass = 0; pass < 4; pass++) { if (w[4] === 1 || w[0] > 6 || w[9]) break; const { p, hw } = line(w), n = p.length / 2, sh = new Array(n).fill(0); let any = false;
  for (let k = 1; k < n - 1; k++) { const x = p[2 * k], z = p[2 * k + 1], dx = p[2 * k + 2] - p[2 * k - 2], dz = p[2 * k + 3] - p[2 * k - 1], L = Math.hypot(dx, dz) || 1; let l = 9, r = 9, lm = 0; for (const s of near(x, z, Q)) { const [d, ex, ez] = segD(x, z, s); if (d > 9) continue; const sd = ((ex - x) * -dz + (ez - z) * dx) / L; if (Math.abs(sd) < d * 0.5) continue; if (sd > 0) { if (d < r) { r = d; if (!s[4] && d < 1.25) lm = 1; } } else if (d < l) { l = d; if (!s[4] && d < 1.25) lm = -1; } } // sağdaki duvar +
    if (lm && (lm > 0 ? r < l - 0.3 : l < r - 0.3)) { sh[k] = -lm * Math.min(Math.abs(l - r) / 2, 1.45 - Math.min(l, r)); any = true; } }
  if (!any) break; const s2 = sh.slice(); for (let k = 1; k < n - 1; k++) if (!sh[k]) s2[k] = (sh[k - 1] + sh[k + 1]) / 2; w[5] = p.map((v, i) => { const k = i >> 1, a = Math.max(0, k - 1), b = Math.min(n - 1, k + 1), dx = p[2 * b] - p[2 * a], dz = p[2 * b + 1] - p[2 * a + 1], L = Math.hypot(dx, dz) || 1; return Math.round((v + (i & 1 ? dx : -dz) / L * s2[k]) * 10) / 10; }); if (hw) w[7] = hw; if (!pass) nudged++; }

// ---- 3: yolu kapatan bina köşeleri ----
/** yolun iki yanındaki duvarlar arasında kalması gereken en az yarı genişlik (m) */
const need = (w, h) => (w[0] === 8 ? 1.4 : Math.min(h, w[0] >= 6 && w[0] !== 9 ? 1.5 : w[0] >= 4 && w[0] !== 9 ? 1.9 : 2.6));
/** bina y yüksekliğindeki güvertenin üstünde de var mı */
const tops = (b, y) => b.raw.readInt16LE(6) / 10 >= y + 0.3 && b.raw.readInt16LE(4) / 10 <= y + 1.2;
const mark = () => { for (const w of R.ways) { if ((w[4] === 1 && w[0] !== 8) || w[0] === 7) continue; const { p, hw } = line(w), full = w[1] / 2, y = w[4] === 1 ? w[6] : null; // y: servis yolu köprüsünde yalnız güvertenin üstüne çıkan bina
  const n = p.length / 2, c = run(p), dir = (k) => { const a = Math.max(0, Math.min(n - 2, k)); return Math.atan2(p[2 * a + 3] - p[2 * a + 1], p[2 * a + 2] - p[2 * a]); }, turn = (k) => { let a = k, b = k; while (a > 0 && c[k] - c[a] < 3) a--; while (b < n - 1 && c[b] - c[k] < 3) b++; const d = Math.abs(dir(b - 1) - dir(a)) % (2 * Math.PI); return Math.min(d, 2 * Math.PI - d) * 57.3; }, extra = Array.from({ length: n }, (_, k) => (k && k < n - 1 ? 1.1 * Math.max(0, Math.min(1, (turn(k) - 35) / 45)) : 0)); // keskin köşede araba dönebilsin diye pay
  for (let k = 0; k + 3 < p.length; k += 2) { const L = Math.hypot(p[k + 2] - p[k], p[k + 3] - p[k + 1]), m = Math.max(1, Math.ceil(L / 0.7)), ha = Math.max(need(w, hw ? hw[k / 2] : full), extra[k / 2] ? 1.5 + extra[k / 2] : 0), hb = Math.max(need(w, hw ? hw[k / 2 + 1] : full), extra[k / 2 + 1] ? 1.5 + extra[k / 2 + 1] : 0); if (L < 0.05) continue; const S = new Set();
    for (let q = 0; q <= m; q++) { const t = q / m, x = p[k] + (p[k + 2] - p[k]) * t, z = p[k + 1] + (p[k + 3] - p[k + 1]) * t, h = ha + (hb - ha) * t - 0.08; let l = 9, r = 9; const N = [];
      for (const s of near(x, z, Q)) { const [d, ex, ez] = segD(x, z, s); if (y && s[4] && !tops(s[4], y[k / 2])) continue; if (d < 9) { const sd = ((ex - x) * -(p[k + 3] - p[k + 1]) + (ez - z) * (p[k + 2] - p[k])) / L, front = Math.abs(sd) < d * 0.6; if (sd >= 0 || front) r = Math.min(r, d); if (sd <= 0 || front) l = Math.min(l, d); } if (s[4] && d < h) N.push(s[4]); }
      if (w[0] !== 8 || l + r < 2.6 || extra[k / 2] + extra[k / 2 + 1] > 0.3) for (const b of N) S.add(b); // servis yolunda yalnız araba sığmıyorsa
      const seen = new Set(); for (const s of Q) if (s[4] && !seen.has(s[4])) { seen.add(s[4]); if ((!y || tops(s[4], y[k / 2])) && s[4].P.some((pl) => pip(pl[0], x, z) && !pl.slice(1).some((i) => pip(i, x, z)))) S.add(s[4]); } }
    for (const b of S) (b.cut ||= []).push([p[k], p[k + 1], p[k + 2], p[k + 3], ha + 0.12, hb + 0.12]); } } };
const capsule = ([ax, az, bx, bz, ha, hb]) => { const a0 = Math.atan2(bz - az, bx - ax), o = []; for (let k = 0; k <= 8; k++) { const a = a0 + Math.PI / 2 + (Math.PI * k) / 8; o.push([ax + Math.cos(a) * ha, az + Math.sin(a) * ha]); } for (let k = 0; k <= 8; k++) { const a = a0 - Math.PI / 2 + (Math.PI * k) / 8; o.push([bx + Math.cos(a) * hb, bz + Math.sin(a) * hb]); } o.push(o[0]); return [o]; };
const dseg = (x, z, ax, az, bx, bz) => segD(x, z, [ax, az, bx, bz])[0];
const simp = (r) => { const o = r.slice(0, -1); for (let q = 0; q < 80 && o.length > 3; q++) { let bi = -1, bd = 0.12; for (let i = 0; i < o.length; i++) { const a = o[(i + o.length - 1) % o.length], b = o[(i + 1) % o.length], d = dseg(o[i][0], o[i][1], a[0], a[1], b[0], b[1]); if (d < bd) { bd = d; bi = i; } } if (bi < 0) break; o.splice(bi, 1); } return o.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]); };
const per = (r) => { let l = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) l += Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]); return l; };
const q10 = (v) => Math.max(-32768, Math.min(32767, Math.round(v * 10))); let clipped = 0, gone = 0, lost = 0;
for (let pass = 0; pass < 4; pass++) { mark(); const n0 = clipped + gone;
for (let ci = 0; ci < lists.length; ci++) { const L = lists[ci], out = [], extra = [];
  for (const b of L) { if (!b.cut) { out.push(b); continue; }
    const A0 = b.P.reduce((a, pl) => a + area(pl[0]), 0); let G = b.P.map((pl) => pl.map((r) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); o.push(o[0]); return o; })); for (const e of b.cut) { try { G = polygonClipping.difference(G, capsule(e)); } catch { /* bozuk kenar: bu şerit atlanır */ } }
    const parts = []; for (const pl of G) { const ext = simp(pl[0]); if (ext.length < 6) continue; const A = area(ext); if (A < 14 || (2 * A) / per(ext) < 1.1 || (A < A0 * 0.3 && A < 60)) continue; parts.push([[ext, ...pl.slice(1).map(simp).filter((h) => h.length >= 6 && area(h) > 6)], A]); }
    b.dead = true; if (!parts.length) { gone++; lost = Math.max(lost, A0); const raw = Buffer.from(b.raw); raw[3] |= 128; out.push({ raw }); continue; /* gizlenir: sıra bozulmasın (cephe rengi sıradan gelir) */ } clipped++; parts.sort((a, c) => c[1] - a[1]); if (process.env.LISTE) console.log(`kesildi ${A0.toFixed(0)} → ${parts.map((q) => q[1].toFixed(0)).join('+')} m² (${b.P[0][0][0].toFixed(0)},${b.P[0][0][1].toFixed(0)})`);
    parts.forEach(([pl, A], n) => { const hip = b.fl & 1, keep = hip && A > A0 * 0.6, head = Buffer.from(b.raw.subarray(0, 12)), body = []; // çatının yeri ve eğimi değişmez, yalnız kenarı kesilir
      let fl = b.fl & ~3; if (keep) fl |= 1; else if (hip) head[0] = 4; head[3] = fl; let base = b.raw.readInt16LE(4) / 10; for (let i = 0; i < pl[0].length; i += 2) base = Math.min(base, H(pl[0][i], pl[0][i + 1]) - 0.4); head.writeInt16LE(q10(base), 4);
      if (keep) body.push(b.raw.subarray(12, 36));
      const rec = [1, pl.length]; body.push(Buffer.from(rec)); for (const r of pl) { const u = Buffer.alloc(2 + 2 * r.length); u.writeUInt16LE(r.length / 2, 0); for (let i = 0; i < r.length; i += 2) { u.writeInt16LE(q10(r[i] - b.ox), 2 + 2 * i); u.writeInt16LE(q10(r[i + 1] - b.oz), 4 + 2 * i); } body.push(u); }
      const nb = { raw: Buffer.concat([head, ...body]), fl, P: [pl], ox: b.ox, oz: b.oz }; edges(nb, nb.P); (n ? extra : out).push(nb); }); }
  lists[ci] = out.concat(extra); }
  if (clipped + gone === n0) break; } // kesilen binanın kalan parçası da yola değiyorsa yeniden kesilir

// ---- 4: yolun genişliği duvarlara göre ----
let nar = 0, fresh = 0, worst = 0;
for (const w of R.ways) { if (w[4] === 1 || w[0] === 7) continue; const { p, hw, raw } = line(w), full = w[1] / 2, n = p.length / 2, mn = w[0] === 8 ? 0.9 : 1.2, cl = new Array(n).fill(9);
  for (let k = 0; k + 1 < n; k++) { const ax = p[2 * k], az = p[2 * k + 1], bx = p[2 * k + 2], bz = p[2 * k + 3], L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 0.6)); for (let q = 0; q <= m; q++) { const t = q / m, x = ax + (bx - ax) * t, z = az + (bz - az) * t; let d = full + 0.3; for (const s of near(x, z, Q)) d = Math.min(d, segD(x, z, s)[0]); if (t < 0.999) cl[k] = Math.min(cl[k], d); if (t > 0.001) cl[k + 1] = Math.min(cl[k + 1], d); } }
  const old = hw || new Array(n).fill(full), nu = old.map((h, k) => (cl[k] - 0.12 < h - 0.1 ? Math.max(mn, Math.floor((cl[k] - 0.12) * 10) / 10) : h)); if (!nu.some((h, k) => h < old[k] - 0.05)) continue;
  worst = Math.max(worst, ...nu.map((h, k) => old[k] - h)); nar++; if (!w[7]) { fresh++; w[5] = raw.map((v) => Math.round(v * 10) / 10); while (w.length < 7) w.push(0); } else if (raw.length !== w[5].length) w[5] = raw.map((v) => Math.round(v * 10) / 10); w[7] = nu.map((h) => Math.round(h * 10) / 10); }

const buf = lists.map((L) => Buffer.concat(L.map((b) => b.raw))); let off = 0; meta.chunks.forEach((c, i) => { c[2] = off; c[3] = buf[i].length; if (c.length > 4) c[4] = lists[i].length; off += buf[i].length; });
if (clipped || gone) { fs.writeFileSync(D + 'buildings.bin', Buffer.concat(buf)); fs.writeFileSync(D + 'meta.json', JSON.stringify(meta)); }
if (twin || split || nudged || nar) fs.writeFileSync(D + 'roads.json', JSON.stringify(R));
console.log(`çift yol ${twin}, yapıda bölünen servis yolu ${split}, simge yapıdan uzaklaşan sokak ${nudged}; kesilen bina ${clipped}, gizlenen ${gone} (en büyüğü ${lost.toFixed(0)} m²); daralan yol ${nar} (${fresh} tanesi ilk kez; en çok ${worst.toFixed(1)} m)`);
