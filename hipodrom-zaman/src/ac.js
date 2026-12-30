// data/*.binz dosyaları gzip'lidir (sunucu .bin'i sıkıştırmadan yolluyor; boyut üçte bire iniyor).
// Tarayıcıda DecompressionStream varsa onunla, yoksa (eski Safari) aşağıdaki küçük inflate ile açılır.
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const CL = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function agac(lens) { const count = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(lens.length); for (let i = 0; i < lens.length; i++) count[lens[i]]++; count[0] = 0; for (let i = 1, s = 0; i < 16; i++) { offs[i] = s; s += count[i]; } for (let i = 0; i < lens.length; i++) if (lens[i]) sym[offs[lens[i]]++] = i; return { count, sym }; }
export function gunzip(src) {
  let pos = 10; const flg = src[3]; if (flg & 4) pos += 2 + src[pos] + (src[pos + 1] << 8); if (flg & 8) while (src[pos++]); if (flg & 16) while (src[pos++]); if (flg & 2) pos += 2;
  const n = src.length, out = new Uint8Array((src[n - 4] | (src[n - 3] << 8) | (src[n - 2] << 16) | (src[n - 1] << 24)) >>> 0); let bit = 0, buf = 0, o = 0, son;
  const bits = (k) => { while (bit < k) { buf |= src[pos++] << bit; bit += 8; } const v = buf & ((1 << k) - 1); buf >>>= k; bit -= k; return v; };
  const coz = (t) => { let code = 0, first = 0, index = 0; for (let len = 1; len < 16; len++) { code |= bits(1); const c = t.count[len]; if (code - c < first) return t.sym[index + (code - first)]; index += c; first = (first + c) << 1; code <<= 1; } throw new Error('inflate: bozuk veri'); };
  do {
    son = bits(1); const tip = bits(2);
    if (tip === 0) { bit = 0; buf = 0; const len = src[pos] | (src[pos + 1] << 8); pos += 4; out.set(src.subarray(pos, pos + len), o); o += len; pos += len; continue; }
    let lt, dt;
    if (tip === 1) { const l = new Uint8Array(288); l.fill(8, 0, 144); l.fill(9, 144, 256); l.fill(7, 256, 280); l.fill(8, 280, 288); lt = agac(l); dt = agac(new Uint8Array(30).fill(5)); }
    else { const hlit = bits(5) + 257, hdist = bits(5) + 1, hclen = bits(4) + 4, cl = new Uint8Array(19); for (let i = 0; i < hclen; i++) cl[CL[i]] = bits(3); const ct = agac(cl), lens = new Uint8Array(hlit + hdist);
      for (let i = 0; i < hlit + hdist;) { const s = coz(ct); if (s < 16) lens[i++] = s; else { let rep, v = 0; if (s === 16) { v = lens[i - 1]; rep = 3 + bits(2); } else if (s === 17) rep = 3 + bits(3); else rep = 11 + bits(7); while (rep--) lens[i++] = v; } }
      lt = agac(lens.subarray(0, hlit)); dt = agac(lens.subarray(hlit)); }
    for (;;) { const s = coz(lt); if (s < 256) out[o++] = s; else if (s === 256) break; else { const k = s - 257, len = LB[k] + bits(LE[k]), d = coz(dt), dist = DB[d] + bits(DE[d]); for (let i = 0; i < len; i++, o++) out[o] = out[o - dist]; } }
  } while (!son);
  return out;
}
export async function al(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const ham = await r.arrayBuffer();
  if (typeof DecompressionStream === 'function') { try { return await new Response(new Blob([ham]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); } catch (e) { /* aşağıdaki yedek */ } }
  return gunzip(new Uint8Array(ham)).buffer;
}
