// Karadaki havuz ve göletler. Veri araçlarının sırası README.md'de (yeniden çalıştırmak zararsızdır).
// Hazırlık (prep.mjs) haritadaki her su alanını deniz sayıp zemini -4 m'ye indiriyordu: parklardaki havuzlar denizden 20-110 m yüksekte olduğundan
// yerlerinde dibi görünmeyen kuyular kalmıştı (Sultanahmet Meydanı, Gezi Parkı, Gülhane, Maçka, Saraçhane…). Burada:
// 1) kuyular çevrelerindeki zemine göre doldurulur, o noktaların türü (park, meydan) komşularından alınır;
// 2) havuzlar gerçek kenar çizgileriyle ponds.json'a yazılır: su düzlemi yüksekliği, çevrede en alçak yere göre. Büyük göletin tabanı ve kıyısı düzlenir;
// 3) havuzun kendisi bina sanılmışsa o bina gizlenir (Sultanahmet Meydanı), gerçek bir binanın altında kalan havuz çizilmez;
// 4) suyun içinde kalan ağaç ve sokak eşyası kalkar. Çizimi src/world/ponds.ts.
import fs from 'node:fs';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname, SCENE = new URL('../../istanbul3d/data/scene.json', import.meta.url).pathname;
const meta = JSON.parse(fs.readFileSync(D + 'meta.json')), g = meta.grid, gb = fs.readFileSync(D + 'ground.bin'), N = g.nx * g.nz, kind = gb.subarray(N * 2, N * 3), h = new Float64Array(N); for (let i = 0; i < N; i++) h[i] = gb.readInt16LE(i * 2) / 100;
const X = (k) => g.x0 + (k % g.nx) * g.step, Z = (k) => g.z0 + Math.floor(k / g.nx) * g.step, A8 = [1, -1, g.nx, -g.nx, g.nx + 1, g.nx - 1, 1 - g.nx, -1 - g.nx];
// 1) çevresi denizden belirgin yüksek su parçaları
const seen = new Uint8Array(N), pits = [];
for (let s = 0; s < N; s++) { if (kind[s] !== 1 || seen[s]) continue; const c = [s]; seen[s] = 1; let lo = 1e9; for (let q = 0; q < c.length; q++) for (const d of A8) { const k = c[q] + d; if (k < 0 || k >= N || Math.abs((k % g.nx) - (c[q] % g.nx)) > 1) continue; if (kind[k] !== 1) lo = Math.min(lo, h[k]); else if (!seen[k]) { seen[k] = 1; c.push(k); } } if (c.length < 400 && lo > 1.25) pits.push(c); }
if (!pits.length) { console.log('karada kuyu yok (havuzlar daha önce kurulmuş)'); process.exit(0); }
for (const c of pits) {
  const S = new Set(c), cnt = [0, 0, 0, 0]; let m = 0, n = 0; for (const k of c) for (const d of A8) if (!S.has(k + d)) { m += h[k + d]; n++; cnt[kind[k + d]]++; } cnt[1] = -1; const kd = cnt.indexOf(Math.max(...cnt));
  for (const k of c) { h[k] = m / n; kind[k] = kd; } for (let it = 0; it < 400; it++) for (const k of c) h[k] = (h[k - 1] + h[k + 1] + h[k - g.nx] + h[k + g.nx]) / 4;
}
const H = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i; return u + v <= 1 ? h[k] + (h[k + 1] - h[k]) * u + (h[k + n] - h[k]) * v : h[k + n + 1] + (h[k + n] - h[k + n + 1]) * (1 - u) + (h[k + 1] - h[k + n + 1]) * (1 - v); }; // src/world/ground.ts ile aynı
const inside = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
const off = (r, x, z) => { let b = 1e9; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const dx = r[i] - r[j], dz = r[i + 1] - r[j + 1], t = Math.max(0, Math.min(1, ((x - r[j]) * dx + (z - r[j + 1]) * dz) / (dx * dx + dz * dz || 1e-6))); b = Math.min(b, Math.hypot(x - r[j] - dx * t, z - r[j + 1] - dz * t)); } return b; };
const area = (r) => { let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1]; return a / 2; };
// simge yapıların (saray avlusu gibi) üstünü örttüğü havuz çizilmez
const lm = new Set(); for (const f of fs.readdirSync(D + 'lm')) { if (!/^lm_.*\.bin$/.test(f)) continue; const b = fs.readFileSync(D + 'lm/' + f), nv = b.readUInt32LE(0), ox = b.readFloatLE(8), oz = b.readFloatLE(12); for (let i = 0; i < nv; i++) lm.add(Math.floor((b.readUInt16LE(16 + i * 6) * 0.05 + ox) / 4) * 100003 + Math.floor((b.readUInt16LE(20 + i * 6) * 0.05 + oz) / 4)); }
const R = JSON.parse(fs.readFileSync(D + 'roads.json')), nearRoad = (x, z, d) => R.ways.some((w) => { if (w[0] > 7) return false; const p = w[5]; for (let k = 0; k + 3 < p.length; k += 2) { if (Math.min(p[k], p[k + 2]) > x + 30 || Math.max(p[k], p[k + 2]) < x - 30 || Math.min(p[k + 1], p[k + 3]) > z + 30 || Math.max(p[k + 1], p[k + 3]) < z - 30) continue; const dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], t = Math.max(0, Math.min(1, ((x - p[k]) * dx + (z - p[k + 1]) * dz) / (dx * dx + dz * dz || 1e-6))); if (Math.hypot(x - p[k] - dx * t, z - p[k + 1] - dz * t) < d + w[1] / 2) return true; } return false; });
// binaların taban çizgileri (bayt yerleriyle)
const bb = fs.readFileSync(D + 'buildings.bin'), blds = [];
for (const [cx, cz, start, len] of meta.chunks) { const ox = (cx + 0.5) * meta.chunk, oz = (cz + 0.5) * meta.chunk; let p = start; const polys = () => { const o = [], np = bb[p++]; for (let a = 0; a < np; a++) { const nr = bb[p++], poly = []; for (let q = 0; q < nr; q++) { const n = bb.readUInt16LE(p), r = []; p += 2; for (let k = 0; k < n; k++) { r.push(bb.readInt16LE(p) / 10 + ox, bb.readInt16LE(p + 2) / 10 + oz); p += 4; } poly.push(r); } o.push(poly); } return o; }; while (p < start + len) { const at = p, fl = bb[at + 3]; p = at + 12; if (fl & 1) p += 24; const P = polys(); if (fl & 2) polys(); const r = P[0]?.[0]; if (r && !(fl & 128)) blds.push({ at, r, x: r[0], z: r[1] }); } }
// 2) havuzlar
const ponds = [], log = []; let hid = 0;
for (const poly of JSON.parse(fs.readFileSync(SCENE)).water) {
  const r = poly[0].slice(); if (r[0] === r[r.length - 2] && r[1] === r[r.length - 1]) r.length -= 2; if (r.length < 6) continue; if (area(r) < 0) { const t = []; for (let i = r.length - 2; i >= 0; i -= 2) t.push(r[i], r[i + 1]); r.splice(0, r.length, ...t); }
  const a = area(r), xs = r.filter((_, i) => !(i % 2)), zs = r.filter((_, i) => i % 2), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  if (a > 6e4 || a < 15 || cx < g.x0 + 60 || cz < g.z0 + 60 || cx > g.x0 + (g.nx - 7) * g.step || cz > g.z0 + (g.nz - 7) * g.step) continue;
  if (ponds.some((q) => inside(q.p, cx, cz) || Math.hypot(q.cx - cx, q.cz - cz) < 4)) continue; // aynı havuz iki kez
  const edge = [], pts = []; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const l = Math.hypot(r[i] - r[j], r[i + 1] - r[j + 1]), m = Math.max(1, Math.ceil(l / 2)); for (let s = 0; s < m; s++) edge.push(H(r[j] + ((r[i] - r[j]) * s) / m, r[j + 1] + ((r[i + 1] - r[j + 1]) * s) / m)); }
  for (let x = Math.floor(x0) + 0.5; x < x1; x++) for (let z = Math.floor(z0) + 0.5; z < z1; z++) if (inside(r, x, z)) pts.push([x, z]);
  edge.sort((p, q) => p - q); if (edge[0] < 1.3) continue; // deniz kıyısındaki rıhtımda
  if (pts.filter(([x, z]) => lm.has(Math.floor(x / 4) * 100003 + Math.floor(z / 4))).length > pts.length * 0.35) { log.push(`(${cx.toFixed(0)}, ${cz.toFixed(0)}) simge yapının içinde: yalnız dolduruldu`); continue; }
  const over = blds.filter((q) => Math.abs(q.x - cx) < 120 && Math.abs(q.z - cz) < 120).map((q) => ({ q, a: Math.abs(area(q.r)), c: pts.filter(([x, z]) => inside(q.r, x, z)).length })).filter((q) => q.c > 0);
  for (const { q, a: ba, c } of over) if (ba < a * 1.6 && c > ba * 0.4) { bb[q.at + 3] |= 128; hid++; log.push(`(${cx.toFixed(0)}, ${cz.toFixed(0)}) havuzun yerindeki bina gizlendi`); } // havuzun taş çevresi bina olarak da gelmiş
  if (over.some(({ q, c }) => !(bb[q.at + 3] & 128) && c > pts.length * 0.35)) { log.push(`(${cx.toFixed(0)}, ${cz.toFixed(0)}) binanın altında: yalnız dolduruldu`); continue; }
  let y;
  if (a > 200) { // gölet: su, kıyının alçak yerine göre; tabanı iner, çevresi suya doğru yatıklaşır
    y = edge[Math.floor(edge.length * 0.2)] + 0.05;
    for (let j = Math.floor((z0 - 22 - g.z0) / g.step); j <= Math.ceil((z1 + 22 - g.z0) / g.step); j++) for (let i = Math.floor((x0 - 22 - g.x0) / g.step); i <= Math.ceil((x1 + 22 - g.x0) / g.step); i++) { const k = j * g.nx + i, x = X(k), z = Z(k), d = off(r, x, z); if (inside(r, x, z)) h[k] = Math.min(h[k], y - Math.min(0.9, 0.35 + d * 0.1)); else if (d < 22 && !nearRoad(x, z, 9)) h[k] = Math.max(y - 0.25 - Math.max(0, d - 10) * 0.3, Math.min(y + 0.02 + Math.max(0, d - 10) * 0.5, h[k])); }
  } else y = Math.max(edge[edge.length - 1], ...pts.map(([x, z]) => H(x, z))) + 0.1; // küçük havuz: taş kenarlı, zeminin üstünde
  const wetland = () => pts.filter(([x, z]) => H(x, z) > y - 0.02).length / pts.length; for (let t = 0; t < 16 && wetland() > 0.015; t++) y += 0.05; // yola yakın kıyı düzlenmez: orada su biraz yükselir
  const poke = wetland(); ponds.push({ y: +y.toFixed(2), p: r.map((v) => +v.toFixed(1)), cx, cz });
  log.push(`(${cx.toFixed(0)}, ${cz.toFixed(0)}) ${a.toFixed(0)} m² su ${y.toFixed(1)} m, kıyı ${edge[0].toFixed(1)}–${edge[edge.length - 1].toFixed(1)}${poke > 0.02 ? `, suyu aşan zemin %${(poke * 100).toFixed(0)}` : ''}`);
}
for (let i = 0; i < N; i++) gb.writeInt16LE(Math.round(h[i] * 100), i * 2); fs.writeFileSync(D + 'ground.bin', gb);
fs.writeFileSync(D + 'ponds.json', JSON.stringify({ note: 'karadaki havuz ve göletler: y su yüzeyi (m), p kenar noktaları [x, z, …] (OpenStreetMap)', ponds: ponds.map(({ y, p }) => ({ y, p })) }));
if (hid) fs.writeFileSync(D + 'buildings.bin', bb);
// 4) suyun içindeki ağaç ve eşya
const wet = (x, z) => ponds.some((q) => Math.abs(q.cx - x) < 60 && Math.abs(q.cz - z) < 60 && (inside(q.p, x, z) || off(q.p, x, z) < 1));
const tb = fs.readFileSync(D + 'trees.bin'), keep = []; for (let i = 0; i + 9 < tb.length; i += 10) if (!wet(tb.readFloatLE(i), tb.readFloatLE(i + 4))) keep.push(tb.subarray(i, i + 10)); const nt = tb.length / 10 - keep.length; if (nt) fs.writeFileSync(D + 'trees.bin', Buffer.concat(keep));
const F = JSON.parse(fs.readFileSync(D + 'furniture.json')), it = F.items, o = []; for (let i = 0; i < it.length; i += 5) if (!wet(it[i + 1] / 10, it[i + 2] / 10)) o.push(...it.slice(i, i + 5)); const nf = (it.length - o.length) / 5; if (nf) { F.items = o; fs.writeFileSync(D + 'furniture.json', JSON.stringify(F)); }
if (process.env.LISTE) console.log(log.join('\n'));
console.log(`doldurulan kuyu: ${pits.length} (${pits.flat().length} nokta), havuz ve gölet: ${ponds.length}; yerinden kaldırılan bina: ${hid}; sudan kaldırılan ${nt} ağaç, ${nf} eşya`);
