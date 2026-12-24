// models/ altındaki anıtları karo biçiminde pişirir: data/lm/lm_960_N.bin (0,02 m adım), index.json 'extra' listesi, models/sil.json (eski modelin silineceği alanlar).
// Kullanım: node pisir.mjs && python3 ../tools/foto_patch.py      (yinelenebilir)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const H = path.dirname(fileURLToPath(import.meta.url)), D = path.join(H, '../../istanbul3d-v2/data'), LM = path.join(D, 'lm');
const LISTE = [['camiler', 'sultanahmet'], ['camiler', 'suleymaniye'], ['camiler', 'yeniCami'], ['anitlar', 'ayasofya'], ['anitlar', 'galataKulesi'], ['kiyi', 'ortakoy'], ['kiyi', 'dolmabahceCamii'], ['kiyi', 'nusretiye'], ['kiyi', 'ayaTriada'], ['kiyi', 'sentAntuan'], ['kiyi', 'svetiStefan'], ['istiklal', 'istiklal0'], ['istiklal', 'istiklal1'], ['istiklal', 'istiklal2'], ['bogaz', 'kizKulesi'], ['bogaz', 'saatKulesi'], ['bogaz', 'periliKosk'], ['kopruler', 'halicMetro']];
const I0 = 960, ADIM = 0.02, extra = [], sil = [];
for (let n = 0; n < LISTE.length; n++) {
  const [mod, fn] = LISTE[n]; if (!fs.existsSync(path.join(H, mod + '.mjs'))) continue; const M = await import('./' + mod + '.mjs'); if (!M[fn]) continue;
  const o = M[fn](), { pos, col } = o.T, N = pos.length / 3; let x0 = 1e9, z0 = 1e9, cx = 0, cz = 0; for (let i = 0; i < N; i++) { x0 = Math.min(x0, pos[3 * i]); z0 = Math.min(z0, pos[3 * i + 2]); cx += pos[3 * i] / N; cz += pos[3 * i + 2] / N; }
  const ox = Math.floor(x0) - 1, oz = Math.floor(z0) - 1, map = new Map(), P = [], C = [], idx = [];
  for (let t = 0; t < N; t += 3) {
    const v = []; for (let k = 0; k < 3; k++) { const i = 3 * (t + k), q = [Math.round((pos[i] - ox) / ADIM), Math.round((pos[i + 1] + 60) / ADIM), Math.round((pos[i + 2] - oz) / ADIM)], c = [0, 1, 2].map((j) => Math.max(0, Math.min(255, Math.round(col[i + j] * 255)))); if (q.some((a) => a < 0 || a > 65535)) throw new Error(fn + ' sınır dışı ' + q); const key = q.join() + '|' + c.join(); let e = map.get(key); if (e === undefined) { e = map.size; map.set(key, e); P.push(...q); C.push(...c); } v.push(e); }
    if (v[0] !== v[1] && v[1] !== v[2] && v[0] !== v[2]) idx.push(...v);
  }
  const nv = map.size, big = nv >= 65536, pad = (4 - ((16 + nv * 9) % 4)) % 4, buf = Buffer.alloc(16 + nv * 9 + pad + idx.length * (big ? 4 : 2)); buf.writeUInt32LE(nv, 0); buf.writeUInt32LE(idx.length, 4); buf.writeFloatLE(ox, 8); buf.writeFloatLE(oz, 12);
  Buffer.from(new Uint16Array(P).buffer).copy(buf, 16); Buffer.from(new Uint8Array(C).buffer).copy(buf, 16 + nv * 6); Buffer.from((big ? new Uint32Array(idx) : new Uint16Array(idx)).buffer).copy(buf, 16 + nv * 9 + pad);
  fs.writeFileSync(path.join(LM, `lm_${I0}_${n}.bin`), buf); extra.push([I0, n, Math.round(cx), Math.round(cz), idx.length / 3, ...(o.far ? [o.far] : [])]); if (o.sil?.length) sil.push({ ad: fn, F: { ox: o.F.ox, oz: o.F.oz, ux: o.F.ux, uz: o.F.uz }, R: o.sil, ...(o.bina ? { B: o.bina } : {}) }); console.log(fn, idx.length / 3, 'üçgen', nv, 'köşe', Math.round(buf.length / 1024) + ' KB');
}
const ix = JSON.parse(fs.readFileSync(path.join(LM, 'index.json'))); ix.extra = [...ix.extra.filter((e) => e[0] !== I0), ...extra]; fs.writeFileSync(path.join(LM, 'index.json'), JSON.stringify(ix)); fs.writeFileSync(path.join(H, 'sil.json'), JSON.stringify(sil));
