// İnsan modelleri: Microsoft Rocketbox (MIT) FBX + TGA → oyunun hafif biçimi.
// Kullanım: SRC=<rocketbox çalışma klasörü> OUT=<çıktı> node avatars.mjs [ad ad ...]
// Çıktı: <ad>.bin.gz (köşeler, 4 ayrıntı düzeyi, iskelet) + <ad>.png (1024×1536 doku yaprağı; sonra textures.mjs ile sıkıştırılır)
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import * as THREE from 'three'; import { loadFbx } from './fbx.mjs'; import { MeshoptSimplifier } from 'meshoptimizer'; import sharp from 'sharp';
import { BONES, SRCB, PARENT } from './bones.mjs';
const SRC = process.env.SRC, OUT = process.env.OUT; fs.mkdirSync(OUT, { recursive: true }); await MeshoptSimplifier.ready;
const AW = 1024, AH = 1536;
const SLOT = { body: [0, 0, 1024, 1024], head: [0, 1024, 512, 512], extra: [512, 1024, 256, 512], alpha: [768, 1024, 256, 256], mask: [768, 1280, 256, 256], alphaS: [768, 1024, 256, 124], scarf: [768, 1156, 256, 120] }; // başörtülülerde saydamlık yarıya iner, altına örtü maskesi gelir (aynı dokuda başka kanala konunca sıkıştırma kanalları birbirine karıştırıyordu)
const readTGA = (f) => { // sıkıştırılmamış ya da RLE 24/32 bit
  const b = fs.readFileSync(f), idl = b[0], ty = b[2], w = b.readUInt16LE(12), h = b.readUInt16LE(14), bpp = b[16] >> 3, top = b[17] & 0x20; let p = 18 + idl; const o = Buffer.alloc(w * h * 4);
  const put = (i, q) => { const x = i % w, y = (i / w) | 0, k = ((top ? y : h - 1 - y) * w + x) * 4; o[k] = b[q + 2]; o[k + 1] = b[q + 1]; o[k + 2] = b[q]; o[k + 3] = bpp === 4 ? b[q + 3] : 255; };
  if (ty === 2) for (let i = 0; i < w * h; i++, p += bpp) put(i, p); else if (ty === 10) for (let i = 0; i < w * h;) { const c = b[p++], n = (c & 127) + 1; if (c & 128) { for (let k = 0; k < n; k++) put(i++, p); p += bpp; } else for (let k = 0; k < n; k++, p += bpp) put(i++, p); } else throw new Error('tga ' + ty);
  return { w, h, d: o };
};
const SCARF = { Female_Adult_06: (r, g, b, x, y) => r > 105 && Math.max(r, g, b) - Math.min(r, g, b) < 26, Female_Child_02: (r, g, b, x, y) => r > g * 1.45 && r < 150 && b > g * 0.8 };
const names = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(SRC, 'av')).sort();
const meta = fs.existsSync(path.join(OUT, 'avatars.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'avatars.json'), 'utf8')) : {};
for (const name of names) {
  const dir = path.join(SRC, 'av', name), g = loadFbx(path.join(dir, 'm.fbx')); g.updateMatrixWorld(true);
  let mesh = null; g.traverse((o) => { if (o.isSkinnedMesh) mesh = o; }); const geo = mesh.geometry, A = geo.attributes, mats = [].concat(mesh.material);
  const sk = mesh.skeleton, bn = (n) => n.replace(/^Bip\d+_?/, ''), bi = new Map(sk.bones.map((b, i) => [bn(b.name), i]));
  // bağlama duruşundaki dünya matrisleri (ters bağlamanın tersi), metre
  const bindW = (k) => { const m = sk.boneInverses[bi.get(k)].clone().invert(); return m; };
  const redOf = new Int16Array(sk.bones.length).fill(-1); sk.bones.forEach((b, i) => { let q = b; while (q && q.isBone) { const r = SRCB.get(bn(q.name)); if (r !== undefined) { redOf[i] = r; break; } q = q.parent; } if (redOf[i] < 0) redOf[i] = 0; });
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tga')), pre = mats.find((m) => /_body$/.test(m.name)).name.replace(/_body$/, '');
  const slotOf = (m) => /_body$/.test(m) ? 'body' : /_head$/.test(m) ? 'head' : /_(opacity|keffiyeh)$/.test(m) ? 'extra' : null; // gözlük, tabanca, donanım çizilmez
  const texF = (m) => path.join(dir, files.find((f) => f === `${m}_color.tga`) || '-');
  // üçgenler: malzeme → yuva; ağız içi atılır
  const grp = geo.groups.length ? geo.groups : [{ start: 0, count: A.position.count, materialIndex: 0 }];
  const V = [], key = new Map(), idx = []; const P = new THREE.Vector3(), N = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(mesh.bindMatrix);
  const uvb = { body: [9, 9, -9, -9], head: [9, 9, -9, -9], extra: [9, 9, -9, -9] }, slotMat = {};
  for (const gr of grp) {
    const mn = mats[gr.materialIndex].name, s = slotOf(mn); if (!s || !fs.existsSync(texF(mn))) { if (s) console.log(name, 'doku yok', mn); continue; } slotMat[s] = mn;
    for (let t = gr.start; t < gr.start + gr.count; t += 3) {
      const tri = [];
      let mouth = 0;
      for (let k = 0; k < 3; k++) {
        const i = t + k; let u = A.uv.getX(i), v = 1 - A.uv.getY(i);
        const w = new Map(); for (let q = 0; q < 4; q++) { const ww = A.skinWeight.getComponent(i, q); if (ww <= 0) continue; const bj = A.skinIndex.getComponent(i, q); if (/MTongue/.test(sk.bones[bj].name)) mouth += ww; const r = redOf[bj]; w.set(r, (w.get(r) || 0) + ww); }
        P.fromBufferAttribute(A.position, i).applyMatrix4(mesh.bindMatrix).multiplyScalar(0.01); N.fromBufferAttribute(A.normal, i).applyMatrix3(nm).normalize();
        const ws = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4); let sum = 0; for (const x of ws) sum += x[1]; for (const x of ws) x[1] /= sum || 1;
        tri.push({ p: P.toArray(), n: N.toArray(), u, v, s, w: ws });
      }
      if (mouth > 1.5) continue;
      for (const q of tri) { const b = uvb[s]; b[0] = Math.min(b[0], q.u); b[1] = Math.min(b[1], q.v); b[2] = Math.max(b[2], q.u); b[3] = Math.max(b[3], q.v);
        const k = [s, ...q.p.map((x) => Math.round(x * 5e3)), Math.round(q.u * 4096), Math.round(q.v * 4096), ...q.n.map((x) => Math.round(x * 6))].join(); let id = key.get(k); if (id === undefined) { id = V.length; key.set(k, id); V.push(q); } idx.push(id); }
    }
  }
  // doku yaprağı
  const img = Buffer.alloc(AW * AH * 3), tex = {}, blit = async (src, slot, crop, ch) => { // crop: 0-1 uv kutusu
    const [x0, y0, w, h] = SLOT[slot], cx = Math.max(0, Math.floor(crop[0] * src.w)), cy = Math.max(0, Math.floor(crop[1] * src.h)), cw = Math.min(src.w - cx, Math.ceil((crop[2] - crop[0]) * src.w)), chh = Math.min(src.h - cy, Math.ceil((crop[3] - crop[1]) * src.h));
    let im = sharp(src.d, { raw: { width: src.w, height: src.h, channels: 4 } }).extract({ left: cx, top: cy, width: cw, height: chh });
    im = ch === 'a' ? im.extractChannel(3).toColourspace('b-w') : im.removeAlpha();
    const o = await im.resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer(), c = o.length / (w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++) img[((y0 + y) * AW + x0 + x) * 3 + k] = o[(y * w + x) * c + (c > 1 ? k : 0)];
  };
  const crop = {};
  for (const s of ['body', 'head', 'extra']) {
    if (!slotMat[s]) continue; const b = uvb[s], m = 0.004; for (let k = 0; k < 4; k++) if (b[k] < -0.02 || b[k] > 1.02) console.log(name, s, 'uv taşıyor', b.map((x) => x.toFixed(2)).join());
    crop[s] = s === 'body' ? [0, 0, 1, 1] : [Math.max(0, b[0] - m), Math.max(0, b[1] - m), Math.min(1, b[2] + m), Math.min(1, b[3] + m)];
    const t = (tex[s] = readTGA(texF(slotMat[s])));
    if (s === 'extra') { // saydam yerlere yakın saç rengi yay (kenarda siyah/beyaz hâle olmasın)
      let r = 0, gg = 0, bb = 0, n = 0; for (let i = 0; i < t.w * t.h; i += 7) { const a = t.d[i * 4 + 3]; if (a > 200) { r += t.d[i * 4]; gg += t.d[i * 4 + 1]; bb += t.d[i * 4 + 2]; n++; } }
      r /= n || 1; gg /= n || 1; bb /= n || 1; t.a = Buffer.from(t.d); for (let i = 0; i < t.w * t.h; i++) { const a = t.d[i * 4 + 3] / 255, k = Math.min(1, a * 1.6); t.a[i * 4] = r + (t.d[i * 4] - r) * k; t.a[i * 4 + 1] = gg + (t.d[i * 4 + 1] - gg) * k; t.a[i * 4 + 2] = bb + (t.d[i * 4 + 2] - bb) * k; }
      await blit({ w: t.w, h: t.h, d: t.a }, 'extra', crop[s]); await blit(t, SCARF[name] ? 'alphaS' : 'alpha', crop[s], 'a');
    } else await blit(t, s, crop[s]);
  }
  // giysi maskesi (R: üst, G: alt): gövde dokusunda köşe kemiğine göre boyanır, ten ve ayakkabı çıkarılır
  const MS = 512, mk = new Float32Array(MS * MS * 2), cov = new Uint8Array(MS * MS), G = (r) => { const n = BONES[r]; return /Thigh|Calf/.test(n) ? 1 : /Foot|Toe/.test(n) ? 2 : /Hand|Fing|Thumb/.test(n) ? 3 : 0; };
  const T = tex.body, px = (u, v) => { const x = Math.min(T.w - 1, Math.max(0, (u * T.w) | 0)), y = Math.min(T.h - 1, Math.max(0, (v * T.h) | 0)), k = (y * T.w + x) * 4; return [T.d[k], T.d[k + 1], T.d[k + 2]]; };
  // ten rengi: ellere ait köşelerin ortancası
  const hs = V.filter((q) => q.s === 'body' && G(q.w[0][0]) === 3).map((q) => px(q.u, q.v)); const med = (k) => hs.map((c) => c[k]).sort((a, b) => a - b)[hs.length >> 1] || 0, skin = [med(0), med(1), med(2)];
  const isSkin = (c) => { const l = (c[0] + c[1] + c[2]) / 3, L = (skin[0] + skin[1] + skin[2]) / 3; if (l < L * 0.42 || l > L * 1.5) return 0; const a = c[0] / (l + 1) - skin[0] / (L + 1), b = c[2] / (l + 1) - skin[2] / (L + 1); return Math.hypot(a, b) < 0.13 ? 1 : 0; };
  // bağlı uv adaları: her ada çoğunluk kemiğine göre üst/alt
  const par = V.map((_, i) => i), find = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }; const uvk = new Map(); V.forEach((q, i) => { if (q.s !== 'body') return; const k = Math.round(q.u * 4096) + ',' + Math.round(q.v * 4096); if (uvk.has(k)) par[find(i)] = find(uvk.get(k)); else uvk.set(k, i); });
  for (let t = 0; t < idx.length; t += 3) if (V[idx[t]].s === 'body') { par[find(idx[t])] = find(idx[t + 1]); par[find(idx[t + 1])] = find(idx[t + 2]); }
  const vote = new Map(); V.forEach((q, i) => { if (q.s !== 'body') return; const r = find(i), v = vote.get(r) || [0, 0, 0, 0]; for (const [b, w] of q.w) v[G(b)] += w; vote.set(r, v); });
  const isl = (i) => { const v = vote.get(find(i)); return v.indexOf(Math.max(...v)); };
  for (let t = 0; t < idx.length; t += 3) {
    const a = V[idx[t]], b = V[idx[t + 1]], c = V[idx[t + 2]]; if (a.s !== 'body') continue; const k = isl(idx[t]);
    const X = [a, b, c].map((q) => q.u * MS), Y = [a, b, c].map((q) => q.v * MS), x0 = Math.floor(Math.min(...X)) - 1, x1 = Math.ceil(Math.max(...X)) + 1, y0 = Math.floor(Math.min(...Y)) - 1, y1 = Math.ceil(Math.max(...Y)) + 1, ar = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]); if (Math.abs(ar) < 1e-6) continue;
    for (let y = Math.max(0, y0); y <= Math.min(MS - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(MS - 1, x1); x++) { const fx = x + 0.5, fy = y + 0.5, l1 = ((fx - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (fy - Y[0])) / ar, l2 = ((X[1] - X[0]) * (fy - Y[0]) - (fx - X[0]) * (Y[1] - Y[0])) / ar, e = 0.12; if (l1 < -e || l2 < -e || l1 + l2 > 1 + e) continue; cov[y * MS + x] = 1; if (k > 1) continue; mk[(y * MS + x) * 2 + k] = 1; mk[(y * MS + x) * 2 + 1 - k] = 0; }
  }
  const stat = [[0, 0, 0, 0], [0, 0, 0, 0]];
  for (let y = 0; y < MS; y++) for (let x = 0; x < MS; x++) { const i = (y * MS + x) * 2, c = px((x + 0.5) / MS, (y + 0.5) / MS); if (!NOSKIN(name) && isSkin(c)) mk[i] = mk[i + 1] = 0; for (let k = 0; k < 2; k++) if (mk[i + k]) { const s = stat[k]; for (let q = 0; q < 3; q++) s[q] += c[q]; s[3]++; } }
  // dikiş yerlerinde eski renk sızmasın: maske, adaların dışındaki boşluğa taşırılır
  for (let it = 0; it < 7; it++) { const add = []; for (let y = 1; y < MS - 1; y++) for (let x = 1; x < MS - 1; x++) { const i = y * MS + x; if (cov[i]) continue; for (const j of [i - 1, i + 1, i - MS, i + MS]) if (cov[j]) { add.push([i, mk[j * 2], mk[j * 2 + 1]]); break; } } for (const [i, a, b] of add) { cov[i] = 1; mk[i * 2] = a; mk[i * 2 + 1] = b; } }
  // başörtüsü: baş dokusunda ten olmayan yerler (baş uv'sinde, kendi yerinde)
  const scarf = SCARF[name]; let sc = null;
  { const m8 = Buffer.alloc(MS * MS * 3); for (let i = 0; i < MS * MS; i++) { m8[i * 3] = mk[i * 2] * 255; m8[i * 3 + 1] = mk[i * 2 + 1] * 255; }
    const close = (n) => { for (const v of [255, 0]) for (let it = 0; it < n; it++) { const o = []; for (let y = 1; y < MS - 1; y++) for (let x = 1; x < MS - 1; x++) { const i = (y * MS + x) * 3 + 2; if (m8[i] !== v && (m8[i - 3] === v || m8[i + 3] === v || m8[i - MS * 3] === v || m8[i + MS * 3] === v)) o.push(i); } for (const i of o) m8[i] = v; } }; // örtüdeki delikler
    if (scarf) { const H = tex.head, c = crop.head; sc = [0, 0, 0, 0]; for (let y = 0; y < MS; y++) for (let x = 0; x < MS; x++) { const hx = Math.min(H.w - 1, ((c[0] + ((x + 0.5) / MS) * (c[2] - c[0])) * H.w) | 0), hy = Math.min(H.h - 1, ((c[1] + ((y + 0.5) / MS) * (c[3] - c[1])) * H.h) | 0), k = (hy * H.w + hx) * 4; if (scarf(H.d[k], H.d[k + 1], H.d[k + 2], x / MS, y / MS)) { m8[(y * MS + x) * 3 + 2] = 255; sc[0] += H.d[k]; sc[1] += H.d[k + 1]; sc[2] += H.d[k + 2]; sc[3]++; } } close(7);
      // göz küresi, dişler ve yüzün ortası örtü değildir
      for (let y = 0; y < MS; y++) for (let x = 0; x < MS; x++) { const u = x / MS, v = y / MS; if ((u < 0.128 && v > 0.735) || Math.hypot(u - 0.268, v - 0.932) < 0.07 || Math.hypot((u - 0.5) / 0.2, (v - 0.36) / 0.22) < 1) m8[(y * MS + x) * 3 + 2] = 0; }
      const g = Buffer.alloc(MS * MS); for (let i = 0; i < MS * MS; i++) { g[i] = m8[i * 3 + 2]; m8[i * 3 + 2] = 0; } const [x0, y0, w, h] = SLOT.scarf, o = await sharp(g, { raw: { width: MS, height: MS, channels: 1 } }).resize(w, h, { fit: 'fill' }).toColourspace('b-w').raw().toBuffer(), cn = o.length / (w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++) img[((y0 + y) * AW + x0 + x) * 3 + k] = o[(y * w + x) * cn]; }
    const [x0, y0, w, h] = SLOT.mask, o = await sharp(m8, { raw: { width: MS, height: MS, channels: 3 } }).median(3).resize(w, h).raw().toBuffer(); for (let y = 0; y < h; y++) o.copy(img, ((y0 + y) * AW + x0) * 3, y * w * 3, (y + 1) * w * 3); }
  await sharp(img, { raw: { width: AW, height: AH, channels: 3 } }).png().toFile(path.join(OUT, name + '.png'));
  // köşe dizileri
  const n = V.length, pos = new Float32Array(n * 3), att = new Float32Array(n * 5), UV = [];
  V.forEach((q, i) => { pos.set(q.p, i * 3); const [x0, y0, w, h] = SLOT[q.s], c = crop[q.s], uu = (x0 + 0.5 + ((q.u - c[0]) / (c[2] - c[0])) * (w - 1)) / AW, vv = (y0 + 0.5 + ((q.v - c[1]) / (c[3] - c[1])) * (h - 1)) / AH; UV.push([uu, vv]); att.set([...q.n, uu * 2, vv * 2], i * 5); });
  // ayrıntı düzeyleri: 0 tam ayrıntıya yakın, 3 uzaktaki nokta gibi insan
  const I0 = new Uint32Array(idx), lods = [], tgt = [4600, 1700, 620, 220], hairT = idx.filter((i, k) => k % 3 === 0 && V[i].s === 'extra').length;
  const solid = new Uint32Array(idx.filter((_, k) => V[idx[k - (k % 3)]].s !== 'extra' || slotMat.extra.includes('keff'))), hair = new Uint32Array(idx.filter((_, k) => V[idx[k - (k % 3)]].s === 'extra' && !slotMat.extra.includes('keff')));
  for (let l = 0; l < 4; l++) {
    const nh = Math.min(hair.length / 3, [900, 420, 130, 40][l]), want = (tgt[l] - nh) * 3; let H = hair, S = solid;
    const simp = (ix, k, e) => { if (ix.length <= k) return ix; const [r] = MeshoptSimplifier.simplifyWithAttributes(ix, pos, 3, att, 5, [0.35, 0.35, 0.35, 0.6, 0.6], null, Math.floor(k / 3) * 3, e, []); let o = r; if (o.length > k * 1.25) { const [q] = MeshoptSimplifier.simplifySloppy(ix, pos, 3, null, Math.floor(k / 3) * 3, 0.2); if (l === 3 && q.length > 90) o = q; } return o; };
    S = simp(solid, want, [0.01, 0.03, 0.08, 0.25][l]); if (hair.length) { H = simp(hair, nh * 3, 0.5); if (H.length > nh * 3) { // kartlar sadeleşmiyorsa seyrelt: en büyükler kalır
        const tr = []; for (let t = 0; t < H.length; t += 3) { const q = [0, 1, 2].map((k) => new THREE.Vector3().fromArray(pos, H[t + k] * 3)); tr.push([q[1].sub(q[0]).cross(q[2].sub(q[0])).length(), t]); } tr.sort((a, b) => b[0] - a[0]); const o = []; for (const [, t] of tr.slice(0, nh)) o.push(H[t], H[t + 1], H[t + 2]); H = new Uint32Array(o); } }
    const r = new Uint32Array(S.length + H.length); r.set(S); r.set(H, S.length); lods.push(r);
  }
  // yalnız kullanılan köşeler kalır; sıra: en uzak düzeyin köşeleri başta
  const order = [], mapV = new Int32Array(n).fill(-1); for (let l = 3; l >= 0; l--) for (const i of lods[l]) if (mapV[i] < 0) { mapV[i] = order.length; order.push(i); }
  const m = order.length, vb = Buffer.alloc(m * 24), upto = lods.map((L) => { let q = 0; for (const i of L) q = Math.max(q, mapV[i]); return q + 1; });
  order.forEach((i, j) => { const q = V[i], o = j * 24; for (let k = 0; k < 3; k++) { vb.writeInt16LE(Math.round(Math.max(-1, Math.min(1, q.p[k] / 2)) * 32767), o + k * 2); vb.writeInt8(Math.round(q.n[k] * 127), o + 8 + k); } vb.writeInt16LE(0, o + 6); vb.writeInt8(q.s === 'extra' ? (slotMat.extra.includes('keff') ? 0 : 127) : q.s === 'head' ? 40 : 0, o + 11);
    vb.writeUInt16LE(Math.round(UV[i][0] * 65535), o + 12); vb.writeUInt16LE(Math.round(UV[i][1] * 65535), o + 14); let left = 255; for (let k = 0; k < 4; k++) { const x = q.w[k]; vb.writeUInt8(x ? x[0] : 0, o + 16 + k); } const ws = q.w.map((x) => Math.round(x[1] * 255)); let s = ws.reduce((a, b) => a + b, 0); ws[0] += 255 - s; for (let k = 0; k < 4; k++) vb.writeUInt8(ws[k] || 0, o + 20 + k); void left; });
  // iskelet: indirgenmiş kemiklerin bağlama duruşu (dünya) — yerel uzaklıklar ve ters bağlama bundan çıkar
  const sb = Buffer.alloc(BONES.length * 7 * 4); const Q = new THREE.Quaternion(), S1 = new THREE.Vector3(); const wp = [];
  BONES.forEach((b, i) => { const src = [...SRCB].find(([, v]) => v === i)[0], W = bindW(src); W.decompose(P, Q, S1); P.multiplyScalar(0.01); wp.push(P.clone()); [P.x, P.y, P.z, Q.x, Q.y, Q.z, Q.w].forEach((x, k) => sb.writeFloatLE(x, (i * 7 + k) * 4)); });
  const ib = Buffer.concat(lods.map((L) => { const b = Buffer.alloc(L.length * 2); L.forEach((i, k) => b.writeUInt16LE(mapV[i], k * 2)); return b; }));
  // sıkışsın diye bayt düzlemlerine ayır
  const planes = Buffer.alloc(vb.length); for (let k = 0; k < 24; k++) for (let j = 0; j < m; j++) { const a = vb[j * 24 + k], p = j ? vb[(j - 1) * 24 + k] : 0; planes[k * m + j] = (a - p) & 255; }
  const out = zlib.gzipSync(Buffer.concat([sb, planes, ib]), { level: 9 }); fs.writeFileSync(path.join(OUT, name + '.bin'), out);
  let top = 0; for (const q of V) top = Math.max(top, q.p[1]);
  const av = (s) => s[3] > 900 ? s.slice(0, 3).map((x) => Math.round(x / s[3])) : null;
  meta[name] = { v: m, lod: lods.map((L) => L.length), upto, h: +top.toFixed(3), top: av(stat[0]), bot: av(stat[1]), hair: hairT, ...(sc ? { scarf: av(sc) } : {}) };
  console.log(name.padEnd(22), 'köşe', m, 'üçgen', lods.map((L) => L.length / 3).join('/'), 'boy', top.toFixed(2), 'KB', (out.length / 1024) | 0, 'üst', av(stat[0])?.join(), 'alt', av(stat[1])?.join(), 'ten', skin.join(), 'saç', hairT);
}
// ten rengine yakın (bej, haki) giysiler ve açık teni olmayanlar: maskede ten araması yapılmaz
function NOSKIN(n) { return ['Female_Adult_06', 'Female_Child_02', 'Male_Adult_02', 'Male_Adult_05', 'Male_Adult_14', 'Male_Adult_19', 'Business_Male_04', 'Wood_Male_01', 'Construction_Male_07', 'Construction_Male_08'].includes(n); }
fs.writeFileSync(path.join(OUT, 'avatars.json'), JSON.stringify(meta, null, 1));
