// Son rötuşlar. Veri araçlarının sırası README.md'de (yeniden çalıştırmak zararsızdır).
// 1) Yolun içinde duran sokak lambası, ağaç ve sokak eşyası veriden çıkarılır.
// 2) Köprü güvertesini delen binalar: yükseklikler uydudan geldiği için köprünün altındaki yapı köprüden yüksek çıkabiliyor (Haliç Köprüsü'nün ortasında apartman duruyordu).
//    Güvertenin altına sığan bina alçaltılır (en çok 7 m), sığmayan ve asma köprünün bina sayılmış kule ayağı gizlenir (bayrak 128: işçi atlar).
// 3) Bir köşesi havada kalan binanın tabanı zemine indirilir.
// 4) İğne gibi binalar: büfe, trafo, kulübe gibi küçücük yapılar uydudaki yükseklik yüzünden (yandaki minarenin, ağacın, apartmanın boyuyla) 5–6 katlı kule olmuştu;
//    boyları enlerine göre kısalır. Bitişik nizam dar evlere dokunulmaz (en çok yanındakinden bir kat uzun olabilir). (2, 3 ve 4'te dosya boyu ve sıralama değişmez)
import fs from 'node:fs';
import { bend, refine } from '../src/world/bend.ts';
const D = process.env.VERI || new URL('../../istanbul3d-drive-v2/data/', import.meta.url).pathname, C = 20; // VERI: denemek için başka klasör
const R = JSON.parse(fs.readFileSync(D + 'roads.json')), cell = new Map(), P = R.ways.map((w) => (w[9] ? bend(refine(w[5]).pts, ...w[9]) : w[5])); // P: çatallarda uçları yana kaymış yollar
R.ways.forEach((w, i) => { const p = P[i], m = w[1] / 2; for (let k = 0; k + 3 < p.length; k += 2) for (let a = Math.floor((Math.min(p[k], p[k + 2]) - m) / C); a <= Math.floor((Math.max(p[k], p[k + 2]) + m) / C); a++) for (let b = Math.floor((Math.min(p[k + 1], p[k + 3]) - m) / C); b <= Math.floor((Math.max(p[k + 1], p[k + 3]) + m) / C); b++) { const c = a + ',' + b; let l = cell.get(c); if (!l) cell.set(c, (l = [])); l.push([i, k]); } });
/** (x, z) bir yolun asfaltında mı (daraltılmış yolda o noktanın genişliğiyle) */
const onRoad = (x, z) => (cell.get(Math.floor(x / C) + ',' + Math.floor(z / C)) || []).some(([i, k]) => { const w = R.ways[i], p = P[i], dx = p[k + 2] - p[k], dz = p[k + 3] - p[k + 1], t = Math.max(0, Math.min(1, ((x - p[k]) * dx + (z - p[k + 1]) * dz) / (dx * dx + dz * dz || 1e-6))), a = w[7] ? w[7][k / 2] + (w[7][k / 2 + 1] - w[7][k / 2]) * t : w[1] / 2; return Math.hypot(x - p[k] - dx * t, z - p[k + 1] - dz * t) < a; });
const lamps = R.lamps.filter((l) => !onRoad(l[0], l[1])), nl = R.lamps.length - lamps.length; if (nl) { R.lamps = lamps; fs.writeFileSync(D + 'roads.json', JSON.stringify(R)); }
const tb = fs.readFileSync(D + 'trees.bin'), keep = []; for (let i = 0; i + 9 < tb.length; i += 10) if (!onRoad(tb.readFloatLE(i), tb.readFloatLE(i + 4))) keep.push(tb.subarray(i, i + 10)); const nt = tb.length / 10 - keep.length; if (nt) fs.writeFileSync(D + 'trees.bin', Buffer.concat(keep));
const F = JSON.parse(fs.readFileSync(D + 'furniture.json')), it = F.items, o = []; for (let i = 0; i < it.length; i += 5) if (!onRoad(it[i + 1] / 10, it[i + 2] / 10)) o.push(...it.slice(i, i + 5)); const nf = (it.length - o.length) / 5; if (nf) { F.items = o; fs.writeFileSync(D + 'furniture.json', JSON.stringify(F)); }
console.log(`yoldan kaldırılan: ${nl} lamba, ${nt} ağaç, ${nf} sokak eşyası`);

const meta = JSON.parse(fs.readFileSync(D + 'meta.json')), CH = meta.chunk, buf = fs.readFileSync(D + 'buildings.bin'), dv = new DataView(buf.buffer, buf.byteOffset, buf.length);
const seg = []; R.ways.forEach((w, i) => { if (w[4] !== 1 || !w[6] || w[0] === 8 || w[8]) return; const p = w[5], y = w[6]; for (let k = 0; k + 3 < p.length; k += 2) seg.push([p[k], p[k + 1], p[k + 2], p[k + 3], y[k / 2], y[k / 2 + 1], w[1] / 2 + 0.8, i]); });
const inside = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
let low = 0, hid = 0;
for (const [cx, cz, off, len] of meta.chunks) {
  const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH, near = seg.filter((s) => Math.min(s[0], s[2]) < ox + CH && Math.max(s[0], s[2]) > ox - CH && Math.min(s[1], s[3]) < oz + CH && Math.max(s[1], s[3]) > oz - CH); let p = off;
  const polys = () => { const out = [], np = dv.getUint8(p++); for (let a = 0; a < np; a++) { const nr = dv.getUint8(p++), poly = []; for (let b = 0; b < nr; b++) { const n = dv.getUint16(p, true), r = []; p += 2; for (let k = 0; k < n; k++) { r.push(dv.getInt16(p, true) / 10 + ox, dv.getInt16(p + 2, true) / 10 + oz); p += 4; } poly.push(r); } out.push(poly); } return out; };
  while (p < off + len) {
    const at = p, fl = dv.getUint8(at + 3), base = dv.getInt16(at + 4, true) / 10, eave = dv.getInt16(at + 6, true) / 10; p = at + 12; if (fl & 1) p += 24; const P = polys(); if (fl & 2) polys(); const r = P[0]?.[0]; if (!r || fl & 128 || !near.length) continue;
    let y = 1e9, depth = 0, way = -1; for (const s of near) { const L = Math.hypot(s[2] - s[0], s[3] - s[1]) || 1, nx = -(s[3] - s[1]) / L, nz = (s[2] - s[0]) / L; for (let u = 0; u <= 1; u += 0.2) for (let o = -1; o <= 1.001; o += 0.125) if (inside(r, s[0] + (s[2] - s[0]) * u + nx * o * s[6], s[1] + (s[3] - s[1]) * u + nz * o * s[6])) { const h = s[4] + (s[5] - s[4]) * u; if (h < y) y = h; if ((1 - Math.abs(o)) * s[6] > depth) { depth = (1 - Math.abs(o)) * s[6]; way = s[7]; } } }
    if (depth < 1.2) continue; const x = r[0].toFixed(0) + ',' + r[1].toFixed(0), tower = eave - base > 40 && y - base > 40;
    if (!tower && eave < y - 1.9) continue; const h = Math.min(7, y - 2.2 - base);
    if (tower || h < 3) { dv.setUint8(at + 3, fl | 128); hid++; console.log(`gizlendi (${x}) taban ${base} çatı ${eave} güverte ${y.toFixed(1)} · ${R.names[way] || way}`); }
    else { dv.setInt16(at + 6, Math.round((base + h) * 10), true); low++; console.log(`alçaltıldı (${x}) taban ${base} çatı ${eave} → ${(base + h).toFixed(1)} güverte ${y.toFixed(1)} · ${R.names[way] || way}`); }
  }
}
console.log(`güverteyi delen bina: ${low} alçaltıldı, ${hid} gizlendi`);

const g = meta.grid, gb = fs.readFileSync(D + 'ground.bin'), b = buf; let nb = 0, mx = 0;
const H = (x, z) => { const fx = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / g.step)), fz = Math.max(0, Math.min(g.nz - 1.001, (z - g.z0) / g.step)), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = g.nx, k = j * n + i, h = (q) => gb.readInt16LE(q * 2) / 100; return u + v <= 1 ? h(k) + (h(k + 1) - h(k)) * u + (h(k + n) - h(k)) * v : h(k + n + 1) + (h(k + n) - h(k + n + 1)) * (1 - u) + (h(k + 1) - h(k + n + 1)) * (1 - v); }; // src/world/ground.ts ile aynı
for (const [cx, cz, off, len] of meta.chunks) {
  const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH; let p = off, low = 0, base = 0;
  const polys = (look) => { const np = b[p++]; for (let a = 0; a < np; a++) { const nr = b[p++]; for (let q = 0; q < nr; q++) { const n = b.readUInt16LE(p), at = p + 2; p = at + 4 * n; if (!look || q) continue;
    for (let k = 0; k < n; k++) { const e = at + 4 * k, f = at + 4 * ((k + 1) % n), x = b.readInt16LE(e) / 10 + ox, z = b.readInt16LE(e + 2) / 10 + oz, dx = b.readInt16LE(f) / 10 + ox - x, dz = b.readInt16LE(f + 2) / 10 + oz - z, m = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 3)); for (let s = 0; s < m; s++) low = Math.min(low, H(x + (dx * s) / m, z + (dz * s) / m) - base); } } } };
  while (p < off + len) { const at = p, fl = b[at + 3]; base = b.readInt16LE(at + 4) / 10; low = 0; p = at + 12 + (fl & 1 ? 24 : 0); polys(!(fl & 128)); if (fl & 2) polys(false); if (low < -0.12) { b.writeInt16LE(Math.floor((base + low - 0.05) * 10), at + 4); nb++; mx = Math.min(mx, low); } }
}
// ---- iğne gibi binalar ----
const L = [], EC = 12, eg = new Map(); let cut = 0, alone = 0, worst = 0;
for (const [cx, cz, off, len] of meta.chunks) { const ox = (cx + 0.5) * CH, oz = (cz + 0.5) * CH; let p = off; const rings = () => { const out = [], np = b[p++]; for (let a = 0; a < np; a++) { const nr = b[p++]; for (let q = 0; q < nr; q++) { const n = b.readUInt16LE(p), r = []; p += 2; for (let k = 0; k < n; k++, p += 4) r.push(b.readInt16LE(p) / 10 + ox, b.readInt16LE(p + 2) / 10 + oz); if (!q) out.push(r); } } return out; };
  while (p < off + len) { const at = p, fl = b[at + 3]; p = at + 12 + (fl & 1 ? 24 : 0); const R = rings(); if (fl & 2) rings(); const r = R[0]; if (!r || fl & 128 || r.length < 6) continue; let A = 0, per = 0, g0 = 1e9; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { A += r[j] * r[i + 1] - r[i] * r[j + 1]; per += Math.hypot(r[i] - r[j], r[i + 1] - r[j + 1]); g0 = Math.min(g0, H(r[i], r[i + 1])); } A = Math.abs(A) / 2;
    const o = { at, r, A, per, g0, h: b.readInt16LE(at + 6) / 10 - g0, w: Math.min(Math.sqrt(A), (4 * A) / per) /* eni */, multi: R.length > 1 }; L.push(o); for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const s = [r[j], r[j + 1], r[i], r[i + 1], o]; for (let u = Math.floor((Math.min(s[0], s[2]) - 1) / EC); u <= Math.floor((Math.max(s[0], s[2]) + 1) / EC); u++) for (let v = Math.floor((Math.min(s[1], s[3]) - 1) / EC); v <= Math.floor((Math.max(s[1], s[3]) + 1) / EC); v++) { const k = u * 100003 + v; (eg.get(k) || eg.set(k, []).get(k)).push(s); } } } }
for (let pass = 0, again = true; again && pass < 8; pass++) { again = false; for (const o of L) { if (o.w > 9 || o.A > 160 || o.multi || o.h < 5.4) continue; const r = o.r; let share = 0, tall = 0; // çevresinin kaçta kaçı başka binaya bitişik, bitişik olanın boyu
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const l = Math.hypot(r[i] - r[j], r[i + 1] - r[j + 1]), m = Math.max(1, Math.round(l / 1.5)); for (let q = 0; q < m; q++) { const t = (q + 0.5) / m, x = r[j] + (r[i] - r[j]) * t, z = r[j + 1] + (r[i + 1] - r[j + 1]) * t; let n = 0; for (const s of eg.get(Math.floor(x / EC) * 100003 + Math.floor(z / EC)) || []) { if (s[4] === o) continue; const dx = s[2] - s[0], dz = s[3] - s[1], c = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-6))); if (Math.hypot(x - s[0] - dx * c, z - s[1] - dz * c) < 0.9) n = Math.max(n, s[4].h + s[4].g0 - o.g0); } if (n) { share += l / m / o.per; tall = Math.max(tall, n); } } }
    const free = share < 0.15, top = free ? (o.w < 4.3 ? 3.6 : 1.7 * o.w + 1.2) : Math.max(3 * o.w + 2, tall + 3); if (o.h <= top + 0.6) continue; worst = Math.max(worst, o.h - top); o.h = Math.max(3.4, top); b.writeInt16LE(Math.round((o.g0 + o.h) * 10), o.at + 6); cut++; if (free) alone++; again = true; } }
if (nb || low || hid || cut) fs.writeFileSync(D + 'buildings.bin', b); console.log(`tabanı zemine indirilen bina: ${nb} (en çok ${(-mx).toFixed(1)} m); boyu kısalan iğne gibi bina: ${cut} (${alone} tanesi tek başına duran; en çok ${worst.toFixed(0)} m kısaldı)`);
