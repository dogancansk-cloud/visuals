// Çatallar: bir yolun ikiye ayrıldığı ya da iki yolun birleştiği yerde uçları yana kaydırır (roads.json, yolun 10. alanı [baş, son]); oyun yolu src/world/bend.ts ile büker.
// Haritada bölünmüş yolun iki yönü ve kollar tek noktada buluşur: gidiş ve geliş son 20-30 m'de üst üste biniyor, şeritler çaprazlaşıyor, araçlar orada kilitleniyordu.
// Bina, su, tramvay rayı, başka yol ve dik yamaç varsa kayma azaltılır ya da yapılmaz. Köprüde ve dolguda yalnız aynı yükseklikteki engeller sayılır. Daraltılmış yollar bükülmez.
// Veri araçlarının sırası README.md'de (yeniden çalıştırmak zararsızdır).
import fs from 'node:fs';
import { bend, reach, refine } from '../src/world/bend.ts';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname, C = 20;
const R = JSON.parse(fs.readFileSync(D + 'roads.json')), meta = JSON.parse(fs.readFileSync(D + 'meta.json')), g = meta.grid, gb = fs.readFileSync(D + 'ground.bin');
const H = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i, h = (q) => gb.readInt16LE(q * 2) / 100; return u + v <= 1 ? h(k) + (h(k + 1) - h(k)) * u + (h(k + n) - h(k)) * v : h(k + n + 1) + (h(k + n) - h(k + n + 1)) * (1 - u) + (h(k + 1) - h(k + n + 1)) * (1 - v); }; // src/world/ground.ts ile aynı
// engeller: 20 m'lik hücrelerde bina kenarları, raylar ve yollar
const put = (M, x0, z0, x1, z1, m, v) => { for (let a = Math.floor((Math.min(x0, x1) - m) / C); a <= Math.floor((Math.max(x0, x1) + m) / C); a++) for (let b = Math.floor((Math.min(z0, z1) - m) / C); b <= Math.floor((Math.max(z0, z1) + m) / C); b++) { const c = a * 100003 + b; let l = M.get(c); if (!l) M.set(c, (l = [])); l.push(v); } };
const at = (M, x, z) => M.get(Math.floor(x / C) * 100003 + Math.floor(z / C)) || [];
const segD = (x, z, s) => { const dx = s[2] - s[0], dz = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-6))); return Math.hypot(x - s[0] - dx * t, z - s[1] - dz * t); };
const wall = new Map(), rail = new Map(), road = new Map();
{ const b = fs.readFileSync(D + 'buildings.bin'), CH = meta.chunk;
  for (const [cx, cz, off, len] of meta.chunks) { const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH; let p = off;
    const polys = (use, top) => { const np = b[p++]; for (let a = 0; a < np; a++) { const nr = b[p++]; for (let q = 0; q < nr; q++) { const n = b.readUInt16LE(p), s = p + 2; p = s + 4 * n; if (use && !q) for (let k = 0; k < n; k++) { const e = s + 4 * k, f = s + 4 * ((k + 1) % n), x0 = b.readInt16LE(e) / 10 + ox, z0 = b.readInt16LE(e + 2) / 10 + oz, x1 = b.readInt16LE(f) / 10 + ox, z1 = b.readInt16LE(f + 2) / 10 + oz; put(wall, x0, z0, x1, z1, 2, [x0, z0, x1, z1, top]); } } } }; // top: binanın saçağı
    while (p < off + len) { const fl = b[p + 3], top = b.readInt16LE(p + 6) / 10; p += 12 + (fl & 1 ? 24 : 0); polys(!(fl & 128), top); if (fl & 2) polys(false, 0); } } }
for (const t of R.trams) for (let k = 0; k + 3 < t.length; k += 2) put(rail, t[k], t[k + 1], t[k + 2], t[k + 3], 8, [t[k], t[k + 1], t[k + 2], t[k + 3]]);
R.ways.forEach((w, i) => { if (w[0] === 7) return; const p = w[5]; for (let k = 0; k + 3 < p.length; k += 2) put(road, p[k], p[k + 1], p[k + 2], p[k + 3], w[1] / 2, [p[k], p[k + 1], p[k + 2], p[k + 3], i, k / 2]); });
/** engel olan yolun (x, z) yakınındaki yüksekliği */
const roadY = (t, x, z) => { const w = R.ways[t[4]]; if (!w[6]) return H(x, z); const l = Math.hypot(t[2] - t[0], t[3] - t[1]) || 1, u = Math.max(0, Math.min(1, ((x - t[0]) * (t[2] - t[0]) + (z - t[1]) * (t[3] - t[1])) / (l * l))); return w[6][t[5]] * (1 - u) + w[6][t[5] + 1] * u; };
// Dolmabahçe Gazhane Caddesi'nde iki kolun birleştiği 9 m'lik köprü parçası haritada 5 şerit yazıyor (iki yanı da 4 şerit): çimenin üstüne taşan geniş bir levha oluyordu
for (const w of R.ways) if (w[4] === 1 && w[2] === 5 && w[1] === 16 && Math.hypot(w[5][0] - 1185.9, w[5][1] + 1991.4) < 3 && w[5].length <= 6) { w[1] = 12.8; w[2] = 4; }
// düğümler
const N = new Map(), sub = (w) => refine(w[5]).pts;
R.ways.forEach((w, i) => { if (w[0] === 7 || w[0] === 8) return; const p = w[5], n = p.length;
  for (const e of [0, 1]) {
    const go = (m) => { let x = p[e ? n - 2 : 0], z = p[e ? n - 1 : 1], s = 0; for (let k = 1; k < n / 2; k++) { const j = e ? n - 2 - 2 * k : 2 * k, l = Math.hypot(p[j] - x, p[j + 1] - z); if (s + l >= m) { const t = (m - s) / l; return [x + (p[j] - x) * t, z + (p[j + 1] - z) * t]; } s += l; x = p[j]; z = p[j + 1]; } return [x, z]; };
    const x = p[e ? n - 2 : 0], z = p[e ? n - 1 : 1], a = go(10), l = Math.hypot(a[0] - x, a[1] - z) || 1, K = `${Math.round(x * 2)},${Math.round(z * 2)}`; let L = N.get(K); if (!L) N.set(K, (L = []));
    L.push({ i, e, x, z, d: [(a[0] - x) / l, (a[1] - z) / l], far: go(20), W: w[1], one: w[3] === 1, code: w[0], fix: !!w[7] && !w[9] });
  } });
const dot = (a, b) => a.d[0] * b.d[0] + a.d[1] * b.d[1], want = new Map(); let forks = 0;
for (const L of N.values()) {
  if (L.length < 3 || L.some((q) => q.code === 9)) continue;
  for (const t of L) {
    const B = L.filter((q) => q !== t && dot(q, t) < -0.6); if (B.length < 2 || !B.some((b) => b.one)) continue;
    if (!B.every((b) => L.filter((q) => q !== b && dot(q, b) < -0.6).length === 1)) continue; // temiz çatal: kolların karşısında yalnız bu yol var
    const fx = -t.d[0], fz = -t.d[1], key = (b) => (b.far[1] - b.z) * fx - (b.far[0] - b.x) * fz, ty = (b) => (b.one ? (b.e === 0 ? 1 : -1) : 0), tt = t.one ? (t.e === 1 ? 1 : -1) : 0; // key: gövdeden bakınca sağa uzaklık; ty: 1 gövdeden uzağa akan, -1 gövdeye gelen, 0 çift yönlü
    let any = false; const set = (b, u) => { const o = b.e === 0 ? u : -u; if (b.fix || Math.abs(o) < 0.25) return; want.set(b.i + ':' + b.e, [b, o, L]); any = true; };
    for (const s of [1, -1]) { // s = -1: karşı yön için ayna
      const M = B.filter((b) => ty(b) === s).sort((a, b) => s * (key(a) - key(b))); if (!M.length) continue;
      if (tt === 0) { // çift yönlü yol: gidenler sağ yarıya, gelenler sol yarıya. Solunda (aynada sağında) kalan kol çapraz geçiyordur, bükülmez
        for (const b of M) if (B.every((q) => ty(q) === s || s * (key(b) - key(q)) > 0)) set(b, s * Math.max(t.W / 4, b.W / 2));
      } else if (tt === s) { // tek yönlü yol: en soldaki kol sol kenara, en sağdaki sağ kenara yaslanır
        const S = B.filter((b) => ty(b) === s || ty(b) === 0).sort((a, b) => s * (key(a) - key(b))); if (S.length < 2) continue;
        if (ty(S[0]) === s) set(S[0], s * Math.min(0, S[0].W / 2 - t.W / 2)); const z = S[S.length - 1]; if (ty(z) === s) set(z, s * Math.max(0, t.W / 2 - z.W / 2));
      }
    }
    if (any) forks++;
  }
}
// sığdığı kadar uygula
const B2 = new Map(); let nb = 0, cut = 0, no = 0;
for (const [b, o0, L] of want.values()) {
  const w = R.ways[b.i], ys = w[6] || null, q = ys ? w[5] : sub(w), n = q.length / 2, mates = new Set(L.map((x) => x.i)); let len = 0; for (let k = 1; k < n; k++) len += Math.hypot(q[2 * k] - q[2 * k - 2], q[2 * k + 1] - q[2 * k - 1]);
  const both = want.has(b.i + ':' + (1 - b.e)), mx = 0.23 * Math.min(both ? len / 2 : len, 26); let o = Math.sign(o0) * Math.min(Math.abs(o0), mx), ok = false;
  const fits = (v) => {
    const r = bend(q, b.e ? 0 : v, b.e ? v : 0), sg = Math.sign(v), hw = w[1] / 2, A = reach(v, len, both); let s = 0;
    for (let c = 0; c < n; c++) { const k = b.e ? n - 1 - c : c, pk = b.e ? k + 1 : k - 1; if (c) s += Math.hypot(q[2 * k] - q[2 * pk], q[2 * k + 1] - q[2 * pk + 1]); if (s > A + 0.1) break;
      const i = Math.max(0, k - 1), j = Math.min(n - 1, k + 1), dx = r[2 * j] - r[2 * i], dz = r[2 * j + 1] - r[2 * i + 1], l = Math.hypot(dx, dz) || 1, E = (P, m) => [P[2 * k] - (dz / l) * sg * m, P[2 * k + 1] + (dx / l) * sg * m], [ex, ez] = E(r, hw), [ox, oz] = E(q, hw); // yeni ve eski dış kenar
      if (Math.hypot(ex - ox, ez - oz) < 0.15) continue;
      if (ys) { const y = ys[k], [X, Z] = E(r, hw + 0.8), [X0, Z0] = E(q, hw + 0.8), clash = (x, z) => at(wall, x, z).some((t) => t[4] > y - 1 && segD(x, z, t) < 0.7) || at(road, x, z).some((t) => !mates.has(t[4]) && segD(x, z, t) < R.ways[t[4]][1] / 2 + 0.6 && Math.abs(roadY(t, x, z) - y) < 5) || (y - H(x, z) < 4 && at(rail, x, z).some((t) => segD(x, z, t) < 2.2)); if (clash(X, Z) && !clash(X0, Z0)) return false; continue; } // köprü ve dolgu
      for (const m of [hw + 1.1, hw]) { const [x, z] = E(r, m); if (at(wall, x, z).some((t) => segD(x, z, t) < 0.7) ) return false; }
      if (at(rail, ex, ez).some((t) => segD(ex, ez, t) < 1.9) && !at(rail, ox, oz).some((t) => segD(ox, oz, t) < 1.9)) return false;
      if (at(road, ex, ez).some((t) => !mates.has(t[4]) && segD(ex, ez, t) < R.ways[t[4]][1] / 2 + 0.6) && !at(road, ox, oz).some((t) => !mates.has(t[4]) && segD(ox, oz, t) < R.ways[t[4]][1] / 2 + 0.6)) return false;
      const h = H(ex, ez), h0 = H(q[2 * k], q[2 * k + 1]); if (Math.abs(h - h0) > 1 || (h < 0.6 && h0 >= 0.6)) return false; }
    return true;
  };
  for (const k of [1, 0.75, 0.5]) if (Math.abs(o * k) >= 0.25 && fits(o * k)) { if (k < 1) cut++; o *= k; ok = true; break; }
  if (!ok) { no++; continue; } let v = B2.get(b.i); if (!v) B2.set(b.i, (v = [0, 0])); v[b.e] = Math.round(o * 100) / 100; nb++;
}
let ch = 0; R.ways.forEach((w, i) => { const v = B2.get(i), old = JSON.stringify(w[9] || null); if (v) { while (w.length < 9) w.push(w.length === 7 ? null : 0); w[9] = v; } else if (w.length > 9) w.length = 9; if (JSON.stringify(w[9] || null) !== old) ch++; });
if (ch) fs.writeFileSync(D + 'roads.json', JSON.stringify(R));
console.log(`çatal ${forks}, yana alınan yol ucu ${nb} (${cut} tanesi kısmen), yer olmadığı için bırakılan ${no}, değişen yol ${ch}`);
