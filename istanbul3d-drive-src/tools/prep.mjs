// İstanbul 3D Sürüş — veri hazırlama (bir kez çalışır, oyun sadece çıktıyı yükler).
// Girdi: ../istanbul3d/data (binalar, arazi, park/su), tools/data (yollar, başlangıç noktaları)
// Çıktı: ../istanbul3d-drive/data/
//   ground.bin   tek parça zemin: 10 m ızgara, yükseklik (cm, Int16) + zemin türü (Uint8). Yollar zeminin İÇİNDE düzleştirilir.
//   buildings.bin binalar 250 m parçalar halinde; taban yüksekliği zemine göre önceden hesaplı (eğime oturur)
//   roads.json   yollar (köprü güverte yükseklikleriyle), isimler, lambalar
//   trees.bin    ağaçlar
//   meta.json    ızgara ve parça bilgileri
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildWorship, lmClusters, dropFloating, dropRoadBodies, listBoxes, MINARETS as MIN_W } from './worship.mjs';
import { buildGrand, MINARETS as MIN_G } from './grand.mjs';
import { buildOrtakoy, ORTAKOY } from './ortakoy.mjs';
import { buildSokullu, buildAzapkapi, buildDolmabahceCami, CUSTOM_MOSQUES } from './three.mjs';
import { buildBosphorusBridge } from './asia.mjs';
import { buildRoadNetwork } from './roadnet.mjs';
import { solveHeights } from './roadheights.mjs';
import { buildHistoric } from './historic.mjs';
import { dropStrays } from './strays.mjs';
import zlib from 'node:zlib';
import polygonClipping from 'polygon-clipping';
import { execSync } from 'node:child_process';

/** sekiz bitlik ya da daha dar paletli / gri, taramasız PNG (zemin sınıfları) → { w, h, d: piksel başına sınıf no } */
function pngOku(f) {
  const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20), bit = b[24]; if (b[28]) throw new Error('taramalı png'); const idat = []; let o = 8;
  while (o < b.length) { const n = b.readUInt32BE(o), t = b.toString('latin1', o + 4, o + 8); if (t === 'IDAT') idat.push(b.subarray(o + 8, o + 8 + n)); o += 12 + n; }
  const r = zlib.inflateSync(Buffer.concat(idat)), L = Math.ceil(w * bit / 8), d = Buffer.alloc(w * h); let prev = Buffer.alloc(L);
  for (let y = 0; y < h; y++) { const q = y * (L + 1), ft = r[q], cur = Buffer.from(r.subarray(q + 1, q + 1 + L));
    for (let i = 0; i < L; i++) { const a = i ? cur[i - 1] : 0, u = prev[i], c = i ? prev[i - 1] : 0; let v = 0; if (ft === 1) v = a; else if (ft === 2) v = u; else if (ft === 3) v = (a + u) >> 1; else if (ft === 4) { const p = a + u - c, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - c); v = pa <= pb && pa <= pc ? a : pb <= pc ? u : c; } cur[i] = (cur[i] + v) & 255; }
    for (let x = 0; x < w; x++) d[y * w + x] = bit === 8 ? cur[x] : (cur[(x * bit) >> 3] >> (8 - bit - ((x * bit) & 7))) & ((1 << bit) - 1); prev = cur; }
  return { w, h, d };
}
const HERE = path.dirname(fileURLToPath(import.meta.url));
const MAP = path.resolve(HERE, '../../istanbul3d/data');
const DRV = path.join(HERE, 'data'); // yolların ve başlangıç noktalarının ilk hâli
const OUT = path.resolve(HERE, '../../istanbul3d-drive/data');
fs.mkdirSync(OUT, { recursive: true });
const J = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const t0 = Date.now(); const log = (...a) => { const m = process.memoryUsage(); console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s${process.env.MEMLOG ? ` rss ${(m.rss / 1e9).toFixed(2)} heap ${(m.heapUsed / 1e9).toFixed(2)} ext ${((m.external + m.arrayBuffers) / 1e9).toFixed(2)}` : ""}]`, ...a); };

const scene = J(`${MAP}/scene.json`);
const bjk = J(`${MAP}/wm14_besiktas.json`);
const T1 = J(`${MAP}/terrain.json`), T2 = J(`${MAP}/wm14_terrain_bjk.json`), T3 = J(`${MAP}/terrain_far.json`);
const world = J(`${DRV}/drive_world.json`);
const spawns = J(`${DRV}/drive_spawns.json`);
log('girdiler okundu');

// ---------- ham arazi (DEM) ----------
const EXAG = 1.2;
function gridH(T, x, z) {
  const fx = Math.min(Math.max((x - T.x0) / T.step, 0), T.nx - 1.001), fz = Math.min(Math.max((z - T.z0) / T.step, 0), T.nz - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, n = T.nx, h = T.h;
  return (h[j * n + i] * (1 - u) + h[j * n + i + 1] * u) * (1 - v) + (h[(j + 1) * n + i] * (1 - u) + h[(j + 1) * n + i + 1] * u) * v;
}
const inT = (T, x, z, m = 0) => x >= T.x0 + m && z >= T.z0 + m && x <= T.x0 + T.step * (T.nx - 1) - m && z <= T.z0 + T.step * (T.nz - 1) - m;
// İstanbul 3D v2 haritası (istanbul3d-v2/): arazi, binalar ve simge yapılar oradan alınır
// Oyun haritanın 10 Aralık 2026'daki kopyasıyla kalır (Doğancan'ın 20 Aralık kararı: "şimdilik böyle kalsın").
// Harita projesi sonradan değişti (elle yapılan yapılar, kuzey eklentisi, oyunun camileri haritaya aktarıldı); onları almamak için
// v2 verisi git'ten sabit sürümden (V2_PIN) okunur. Yeni haritaya geçmek için V2_PIN değiştirilir ya da V2DATA verilir.
const V2_PIN = '2be1435';
const V2 = process.env.V2DATA || (() => {
  const dir = path.resolve(HERE, `../.cache/v2-${V2_PIN}`), repo = path.resolve(HERE, '../..');
  if (!fs.existsSync(`${dir}/istanbul3d-v2/data/meta.json`)) {
    fs.mkdirSync(dir, { recursive: true });
    try { execSync(`git -C "${repo}" cat-file -e ${V2_PIN}^{commit}`, { stdio: 'ignore' }); } catch { execSync(`git -C "${repo}" fetch -q --depth=1 origin ${V2_PIN}`); }
    execSync(`git -C "${repo}" archive ${V2_PIN} istanbul3d-v2/data | tar -x -C "${dir}"`, { maxBuffer: 1 << 30 });
  }
  return `${dir}/istanbul3d-v2/data`;
})(), V2M = J(`${V2}/meta.json`);
// ---------- güncel İstanbul haritası (istanbul3d-v2, tek kaynak): arazi, kuzey şeridi (Mecidiyeköy–Levent–Rumeli Hisarı), deniz, sıradan binalar, park ve ağaçlar ----------
// Simge yapıların eski modelleri (camiler, surlar…) sabit sürümden okunmaya devam eder; haritanın sonradan yapılan yapıları tools/harita.py ile girer.
const Y2 = process.env.HARITA || path.resolve(HERE, '../../istanbul3d-v2/data'), Y2M = J(`${Y2}/meta.json`), KUZ = Y2M.north;
/** haritanın bütün alanı (kuzey şeridi dahil) */
const VG = { x0: Y2M.x0, z0: KUZ.z0, w: Y2M.w, d: Y2M.d + KUZ.d, sea: Y2M.sea };
const V2T = (() => { const oku = (f) => { const b = fs.readFileSync(`${Y2}/${f}`); return new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); }, a = oku('terrain_n.bin'), b = oku('terrain.bin'), h = new Int16Array(a.length + b.length); h.set(a); h.set(b, a.length); return h; })(), TNZ = KUZ.nz + Y2M.nz;
const v2H = (x, z) => {
  const fx = Math.min(Math.max((x - VG.x0) / Y2M.step, 0), Y2M.nx - 1.001), fz = Math.min(Math.max((z - VG.z0) / Y2M.step, 0), TNZ - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, n = Y2M.nx, a = V2T[j * n + i] / 10, b = V2T[j * n + i + 1] / 10, c = V2T[(j + 1) * n + i] / 10, d = V2T[(j + 1) * n + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v); // haritadaki üçgenlemeyle aynı
};
// eski haritanın ek parçaları: Anadolu yakası (bina, park, meydan, ağaç, cami) ve Haydarpaşa
const asia = J(`${MAP}/wm17_asia.json`), hpasa = J(`${MAP}/wm13_haydarpasa.json`);
// yol ağı: bütün harita OpenStreetMap'ten (tools/roadnet.mjs; eski drive_world yolları yalnız şerit/genişlik aktarımı için okunur)
const oldPts = [...scene.buildings, ...bjk.buildings].map((b) => b.p?.[0]?.[0]).filter((e) => e && e.length >= 6).map((e) => [e[0], e[1]]);
// Oyunun çerçevesi: eski haritadan gelen her şey (simge yapılar, surlar, camiler) doğu-batı yönünde %0,0568 kısa ölçekte (roadnet.mjs: frameShift).
// Haritanın binaları, kuzey şeridi, sonradan yapılan yapıları ve yollar içeri alınırken aynı çerçeveye getirilir: hepsi birbirine tam oturur.
const CERCEVE = 1 - 0.000568, cx_ = (x) => x * CERCEVE;
const KUZEY_DOGU = -6130; // bunun kuzeyinde harita doğuda Rumeli Hisarı kıyısına kadar (x = 6600) uzanır
const EXT = buildRoadNetwork({ world, V2M: VG, file: path.join(HERE, 'data/osm_roads.json.gz'), bbox: [-6710, VG.z0, 6600, VG.z0 + VG.d - 150], kes: (x, z) => x > VG.x0 + VG.w - 150 && z > KUZEY_DOGU, log, oldPts, frame: cx_ });
fs.mkdirSync(path.join(HERE, '../.cache'), { recursive: true }); fs.writeFileSync(path.join(HERE, '../.cache/deadends.json'), JSON.stringify(EXT.deadEnds)); // yalnız yol denetimi için
// Haritanın doğu kenarının ötesi (x > 6500): Boğaz'ın karşı yakası (Vaniköy, Kandilli, Anadolu Hisarı, Kanlıca) yaklaşık kıyı çizgisi ve tepeleriyle sürer; yoksa Bebek'ten bakınca açık deniz görünüyordu.
// Izgaranın dışını aynı çizgiyle oyun çizer (meta.json `asya`, src/world/uzaksehir.ts). [z, kıyının x'i]
const ASYA = [[-3900, 6230], [-4300, 6240], [-4500, 6390], [-4700, 6545], [-5000, 6565], [-5300, 6495], [-5500, 6495], [-5650, 6560], [-6080, 7000], [-6470, 7245], [-6800, 7250], [-7533, 7440], [-8420, 7200], [-9535, 8330], [-10260, 9500], [-12155, 10000], [-14900, 11000]];
/** karşı yakada karanın yüksekliği; denizde ya da haritanın içinde null */
const asyaH = (x, z) => { if (x <= 6500 || z > ASYA[0][0] || z < -14900) return null; let k = 1; while (z < ASYA[k][0]) k++; const [z0, x0] = ASYA[k - 1], [z1, x1] = ASYA[k], t = x - (x0 + ((x1 - x0) * (z - z0)) / (z1 - z0)); return t < 8 ? null : 2 + 116 * (1 - Math.exp(-Math.max(0, t - 25) / 330)) * (0.86 + 0.14 * Math.sin(z / 310 + x / 700)); };
const inV2 = (x, z) => x >= VG.x0 && z >= VG.z0 && x <= VG.x0 + VG.w && z <= VG.z0 + VG.d;
function Hraw(x, z) {
  // v2 haritasının kapsadığı yerde onun arazisi (abartısız); dışında eski arazi, 300 m'de karışır
  const dv = Math.min(x - VG.x0, z - VG.z0, VG.x0 + VG.w - x, VG.z0 + VG.d - z);
  const as = asyaH(x, z); if (as !== null) { const h = Math.max(0, v2H(x, z)), t = Math.min(1, (x - 6500) / 120); return h + (as - h) * t * t * (3 - 2 * t); }
  if (dv >= 300 || z < V2M.z0) { // kuzey şeridi: kenarların ötesinde haritanın son yüksekliği sürer; Rumeli Hisarı'nın kıyısı (x > 6500) denize iner
    let h = Math.max(0, v2H(x, z)); if (x > 6470 && z < KUZEY_DOGU) { const t = Math.min(1, (x - 6470) / 45); h = Math.max(2, h) + (2 - Math.max(2, h)) * t * t * (3 - 2 * t); } return h; }
  const old = HrawOld(x, z); if (dv <= 0) return old; const k = dv / 300; return old * (1 - k) + Math.max(0, v2H(x, z)) * k;
}
function HrawOld(x, z) {
  let h = gridH(T3, x, z);
  if (inT(T1, x, z)) { // 60 m ana arazi; kenarında veri zayıf, 400 m'de uzak araziye karışır
    const d = Math.min(x - T1.x0, z - T1.z0, T1.x0 + T1.step * (T1.nx - 1) - x, T1.z0 + T1.step * (T1.nz - 1) - z);
    const w = Math.min(1, Math.max(0, (d - 60) / 400)); h = h * (1 - w) + gridH(T1, x, z) * w;
  }
  if (inT(T2, x, z)) { // Beşiktaş 30 m yaması, kenarda yumuşak geçiş
    const d = Math.min(x - T2.x0, z - T2.z0, T2.x0 + T2.step * (T2.nx - 1) - x, T2.z0 + T2.step * (T2.nz - 1) - z);
    const w = Math.min(1, d / 120); h = h * (1 - w) + gridH(T2, x, z) * w;
  }
  return Math.max(0, h) * EXAG;
}

// ---------- ızgara ----------
let bx0 = 1e9, bz0 = 1e9, bx1 = -1e9, bz1 = -1e9;
for (const w of world.ways) { const c = w[5]; for (let i = 0; i < c.length; i += 2) { bx0 = Math.min(bx0, c[i]); bx1 = Math.max(bx1, c[i]); bz0 = Math.min(bz0, c[i + 1]); bz1 = Math.max(bz1, c[i + 1]); } }
const STEP = 10, PAD = 400;
const GX0 = Math.floor((bx0 - PAD) / 100) * 100, GZ0 = Math.floor((bz0 - PAD) / 100) * 100;
bx1 = Math.min(bx1, VG.x0 + VG.w - 150); bz1 = Math.min(bz1, VG.z0 + VG.d - 150); // doğu ve güney kenarı: v2 haritasının bittiği yer (ötesinde bina/arazi verisi yok)
const NX = Math.ceil((bx1 + PAD - GX0) / STEP) + 1, NZ = Math.ceil((bz1 + PAD - GZ0) / STEP) + 1;
const N = NX * NZ;
const H = new Float32Array(N), KIND = new Uint8Array(N); // 0 kara, 1 su, 2 park, 3 meydan
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) H[j * NX + i] = Hraw(GX0 + i * STEP, GZ0 + j * STEP);
log(`ızgara ${NX}×${NZ}`);

const lmPos = {};
// ---------- anıtların altı düzlenir (modeller düz zemine göre yapılmış; Topkapı hariç: o, oyunda araziye göre eğilir) ----------
{
  const [lo0, la0] = scene.origin, kx0 = Math.cos(la0 * Math.PI / 180) * 111320;
  const PR = { ayasofya: 100, sultanahmet: 95, yenicami: 70, rustempasa: 30, galata: 14, nusretiye: 32, ayatriada: 28, stantoine: 60, dikilitas: 7, ormedikilitas: 7, yilanlisutun: 7, almancesmesi: 7 };
  const pads = [];
  for (const [id, r] of Object.entries(PR)) { const f = path.resolve(MAP, `../models/${id}.anchor.json`); if (!fs.existsSync(f)) continue; const a = J(f); pads.push([(a.anchor.lon - lo0) * kx0, -(a.anchor.lat - la0) * 110574, r, r > 20 ? 30 : 10]); lmPos[id] = pads[pads.length - 1]; }
  { const L = scene.landmarks.find((l) => l.id === 'suleymaniye'); if (L) { pads.push([L.label[0], L.label[1], 85, 30]); lmPos.suleymaniye = pads[pads.length - 1]; } }
  for (const [x, z, r, bl] of []) { void pads; // v2 haritasının simge yapıları kendi arazisine oturtulmuş: zemin düzlenmez
    const ci = Math.round((x - GX0) / STEP), cj = Math.round((z - GZ0) / STEP), n = Math.ceil((r + bl) / STEP);
    const h0 = H[cj * NX + ci];
    for (let j = Math.max(0, cj - n); j <= Math.min(NZ - 1, cj + n); j++) for (let i = Math.max(0, ci - n); i <= Math.min(NX - 1, ci + n); i++) {
      const d = Math.hypot(GX0 + i * STEP - x, GZ0 + j * STEP - z); if (d > r + bl) continue;
      let w = d <= r ? 1 : 1 - (d - r) / bl; w = w * w * (3 - 2 * w); const k = j * NX + i; H[k] += (h0 - H[k]) * w;
    }
  }
  log(`anıt zeminleri: ${pads.length}`);
}

// çokgeni ızgaraya boya (hücre merkezi içerideyse). poly = [dış, delik...] düz halkalar
function raster(poly, fn) {
  let z0 = 1e9, z1 = -1e9;
  for (let i = 1; i < poly[0].length; i += 2) { z0 = Math.min(z0, poly[0][i]); z1 = Math.max(z1, poly[0][i]); }
  const j0 = Math.max(0, Math.ceil((z0 - GZ0) / STEP)), j1 = Math.min(NZ - 1, Math.floor((z1 - GZ0) / STEP));
  for (let j = j0; j <= j1; j++) {
    const z = GZ0 + j * STEP, xs = [];
    for (const r of poly) for (let a = 0, b = r.length - 2; a < r.length; b = a, a += 2) {
      const za = r[a + 1], zb = r[b + 1];
      if ((za > z) !== (zb > z)) xs.push(r[a] + (z - za) / (zb - za) * (r[b] - r[a]));
    }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const i0 = Math.max(0, Math.ceil((xs[k] - GX0) / STEP)), i1 = Math.min(NX - 1, Math.floor((xs[k + 1] - GX0) / STEP));
      for (let i = i0; i <= i1; i++) fn(j * NX + i);
    }
  }
}
// su: harita su çokgenleri + DEM ≈ 0 (yalnız harita sınırı dışında) + Beşiktaş bölgesinde kara çokgeni dışı
const [sb0, sb1, sb2, sb3] = scene.bounds_m; // x0, z0, x1, z1
const inScene = (x, z) => x >= sb0 && x <= sb2 && z >= sb1 && z <= sb3;
const Z = bjk.zone; const inZone = (x, z) => x >= Z[0] && x <= Z[2] && z >= Z[1] && z <= Z[3];
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = GX0 + i * STEP, z = GZ0 + j * STEP, k = j * NX + i;
  if (!inScene(x, z) && !inZone(x, z) && !inV2(x, z) && H[k] < 0.4) KIND[k] = 1;
}
// eski haritanın ayrıntılı kıyısı olmayan yerlerde (Anadolu yakası, kuzey ve batı kenarlar) kıyı v2 haritasının deniz çokgenlerinden
for (const p of V2M.sea) raster(p, (k) => { const i = k % NX, j = (k - i) / NX, x = GX0 + i * STEP, z = GZ0 + j * STEP; if (z >= V2M.z0 && !inScene(x, z) && !inZone(x, z)) KIND[k] = 1; });
for (const p of VG.sea) raster(p, (k) => { const i = k % NX, j = (k - i) / NX; if (GZ0 + j * STEP < V2M.z0) KIND[k] = 1; });
for (let j = 0; GZ0 + j * STEP < V2M.z0; j++) for (let i = 0; i < NX; i++) { const x = GX0 + i * STEP, z = GZ0 + j * STEP; if (x > 6700 || (x > 6500 && z >= KUZEY_DOGU - 200 + (6700 - x)) || (z < VG.z0 && x > 6290 + (VG.z0 - z) * 0.2)) KIND[j * NX + i] = asyaH(x, z) === null ? 1 : 2; } // haritanın doğusu ve kuzeydoğusu: Boğaz, ötesinde karşı yakanın yeşili
for (const p of scene.water) raster(p, (k) => { KIND[k] = 1; });
{ const landZ = new Uint8Array(N); for (const p of bjk.land) raster(p, (k) => { landZ[k] = 1; });
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (inZone(GX0 + i * STEP, GZ0 + j * STEP) && !inScene(GX0 + i * STEP, GZ0 + j * STEP)) KIND[k] = landZ[k] ? 0 : 1; } }
for (const p of [...scene.parks, ...bjk.parks, ...asia.parks]) raster(p, (k) => { if (KIND[k] !== 1) KIND[k] = 2; });
for (const p of [...scene.plazas, ...bjk.plazas, ...asia.plazas]) raster(p, (k) => { if (KIND[k] !== 1) KIND[k] = 3; });
// haritanın zemin sınıfları (istanbul3d-v2-src/tools/zemin_sinif*.png; 3,125 m/piksel): 0 kara, 1 deniz, 2 park, 3 çim, 4 orman, 5 mezarlık, 6 meydan, 7 kum, 8 saha
const SINIF = (() => { const T = path.resolve(HERE, '../../istanbul3d-v2-src/tools'), a = pngOku(`${T}/zemin_sinif_n.png`), b = pngOku(`${T}/zemin_sinif.png`), w = a.w, m = VG.w / w, d = Buffer.concat([a.d, b.d]), h = a.h + b.h;
  return (x, z) => { const i = Math.floor((x / CERCEVE - VG.x0) / m), j = Math.floor((z - VG.z0) / m); return i < 0 || j < 0 || i >= w || j >= h ? 0 : d[j * w + i]; }; })();
const yesil = (c) => c >= 2 && c <= 5 || c === 8;
/** kuzey ? kuzey şeridi : geri kalan yer. Haritada park, çim, orman, mezarlık olan yer çim olur; meydan döşenir */
const bahceler = (kuzey) => { let n = 0; for (let j = 0; j < NZ; j++) { const z = GZ0 + j * STEP; if (z < V2M.z0 !== kuzey) continue; for (let i = 0; i < NX; i++) { const k = j * NX + i; if (KIND[k] !== 0) continue; const c = SINIF(GX0 + i * STEP, z); if (yesil(c)) { KIND[k] = 2; n++; } else if (c === 6 && kuzey) { KIND[k] = 3; n++; } } } return n; };
log(`su/park/meydan boyandı; kuzeyde haritadan ${bahceler(true)} hücre park ve meydan`);

// ---------- yollar: yükseklik profili ----------
const DRIVE_CODES = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
const ways = world.ways.filter((w) => DRIVE_CODES.has(w[0]));
// ---------- kıyı çizgisi: pürüzsüz kıyı, rıhtım, taş dolgu ----------
// Su/kara ızgarası 10 m; doğrudan kullanınca kıyı basamak basamak görünüyordu. Burada maske yumuşatılır, kıyı çizgisi
// çıkarılır, her hücrenin kıyıya işaretli uzaklığı (SD: + kara, − su) bulunur. Şehir kıyısı rıhtımdır: kara 10 m denize
// uzatılır, üstünü oyunda taş rıhtım kaplar (shore.ts). Park kıyıları yumuşak eğimli taş dolgudur.
const SD = new Float32Array(N).fill(99), NAT = new Uint8Array(N);
const shoreOut = { lines: [], piers: [] };
const QW = 10; // rıhtım genişliği (m)
{
  const forced = new Uint8Array(N); let roadWater = 0;
  for (const w of ways) { // köprü olmayan yolların altı ve yanı her zaman kara
    if (w[4] === 1) continue; const c = w[5], r = w[1] / 2 + 12;
    for (let i = 0; i + 2 < c.length; i += 2) {
      const L = Math.hypot(c[i + 2] - c[i], c[i + 3] - c[i + 1]), n = Math.max(1, Math.ceil(L / 5));
      for (let q = 0; q <= n; q++) {
        const x = c[i] + (c[i + 2] - c[i]) * q / n, z = c[i + 1] + (c[i + 3] - c[i + 1]) * q / n;
        const i0 = Math.max(0, Math.ceil((x - r - GX0) / STEP)), i1 = Math.min(NX - 1, Math.floor((x + r - GX0) / STEP)), j0 = Math.max(0, Math.ceil((z - r - GZ0) / STEP)), j1 = Math.min(NZ - 1, Math.floor((z + r - GZ0) / STEP));
        for (let j = j0; j <= j1; j++) for (let ii = i0; ii <= i1; ii++) if (Math.hypot(GX0 + ii * STEP - x, GZ0 + j * STEP - z) <= r) forced[j * NX + ii] = 1;
      }
    }
  }
  for (let k = 0; k < N; k++) if (forced[k] && KIND[k] === 1) { KIND[k] = 0; roadWater++; }
  let M = new Float32Array(N); for (let k = 0; k < N; k++) M[k] = KIND[k] === 1 ? 0 : 1;
  const blur = () => {
    const T = new Float32Array(N);
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; T[k] = (M[j * NX + Math.max(0, i - 1)] + 2 * M[k] + M[j * NX + Math.min(NX - 1, i + 1)]) / 4; }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; M[k] = (T[Math.max(0, j - 1) * NX + i] + 2 * T[k] + T[Math.min(NZ - 1, j + 1) * NX + i]) / 4; }
  };
  for (let it = 0; it < 3; it++) { blur(); for (let k = 0; k < N; k++) if (forced[k]) M[k] = Math.max(M[k], 0.8); }
  const mAt = (x, z) => { const fx = Math.min(Math.max((x - GX0) / STEP, 0), NX - 1.001), fz = Math.min(Math.max((z - GZ0) / STEP, 0), NZ - 1.001), i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j; return (M[j * NX + i] * (1 - u) + M[j * NX + i + 1] * u) * (1 - v) + (M[(j + 1) * NX + i] * (1 - u) + M[(j + 1) * NX + i + 1] * u) * v; };
  // eş düzey çizgisi (0.5)
  const P = new Map(), adj = new Map();
  const pt = (id, i, j, vert) => { if (P.has(id)) return; const a = M[j * NX + i], b = vert ? M[(j + 1) * NX + i] : M[j * NX + i + 1], t = (0.5 - a) / (b - a); P.set(id, vert ? [GX0 + i * STEP, GZ0 + (j + t) * STEP] : [GX0 + (i + t) * STEP, GZ0 + j * STEP]); };
  const link = (a, b) => { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
  for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) {
    const a = M[j * NX + i] > 0.5, b = M[j * NX + i + 1] > 0.5, c = M[(j + 1) * NX + i + 1] > 0.5, d = M[(j + 1) * NX + i] > 0.5;
    const idx = (a ? 1 : 0) | (b ? 2 : 0) | (c ? 4 : 0) | (d ? 8 : 0); if (idx === 0 || idx === 15) continue;
    const Tt = 2 * (j * NX + i), Bb = 2 * ((j + 1) * NX + i), Ll = 2 * (j * NX + i) + 1, Rr = 2 * (j * NX + i + 1) + 1;
    const E = { T: () => { pt(Tt, i, j, 0); return Tt; }, B: () => { pt(Bb, i, j + 1, 0); return Bb; }, L: () => { pt(Ll, i, j, 1); return Ll; }, R: () => { pt(Rr, i + 1, j, 1); return Rr; } };
    const cen = (M[j * NX + i] + M[j * NX + i + 1] + M[(j + 1) * NX + i + 1] + M[(j + 1) * NX + i]) / 4 > 0.5;
    const segs = { 1: ['LT'], 2: ['TR'], 3: ['LR'], 4: ['RB'], 5: cen ? ['TR', 'BL'] : ['LT', 'RB'], 6: ['TB'], 7: ['LB'], 8: ['BL'], 9: ['TB'], 10: cen ? ['LT', 'RB'] : ['TR', 'BL'], 11: ['RB'], 12: ['LR'], 13: ['TR'], 14: ['LT'] }[idx];
    for (const s of segs) link(E[s[0]](), E[s[1]]());
  }
  const used = new Set(), raw = [];
  const walk = (start) => { const line = [start]; used.add(start); let cur = start; for (;;) { const nx = (adj.get(cur) || []).find((q) => !used.has(q)); if (nx === undefined) break; used.add(nx); line.push(nx); cur = nx; } return line; };
  for (const [id, nb] of adj) if (nb.length === 1 && !used.has(id)) raw.push({ ids: walk(id), closed: false });
  for (const [id] of adj) if (!used.has(id)) raw.push({ ids: walk(id), closed: true });
  let total = 0, natLen = 0;
  const segH = new Map(), SC = 50; const allSeg = [];
  for (const { ids, closed } of raw) {
    let pts = ids.map((id) => P.get(id)); if (closed) pts.push(pts[0]);
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (len < (closed ? 260 : 120)) continue; // küçük havuz/gölet: rıhtımsız kalır
    // 5 m'de yeniden örnekle
    const n = Math.max(4, Math.round(len / 5)), rs = []; let acc = 0, k = 0;
    for (let q = 0; q < (closed ? n : n + 1); q++) { const s = len * q / n; while (k < pts.length - 2 && acc + Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]) < s) { acc += Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]); k++; } const L = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]) || 1, t = Math.min(1, (s - acc) / L); rs.push([pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t]); }
    for (let it = 0; it < 6; it++) { const c = rs.map((p) => p.slice()), m = rs.length; for (let i = 0; i < m; i++) { if (!closed && (i === 0 || i === m - 1)) continue; const a = c[(i - 1 + m) % m], b = c[(i + 1) % m]; rs[i] = [(a[0] + 2 * c[i][0] + b[0]) / 4, (a[1] + 2 * c[i][1] + b[1]) / 4]; } }
    // yön: su solda kalsın (dışa doğru normal = (-tz, tx))
    { const m = rs.length, i = m >> 1, a = rs[i - 1], b = rs[i + 1 < m ? i + 1 : 0]; const tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1; if (mAt(rs[i][0] - tz / l * 6, rs[i][1] + tx / l * 6) > 0.5) rs.reverse(); }
    const m = rs.length, nat = new Uint8Array(m);
    for (let i = 0; i < m; i++) { const a = rs[(i - 1 + m) % m], b = rs[(i + 1) % m]; const tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1; const kd = (dd) => { const ii = Math.round((rs[i][0] + tz / l * dd - GX0) / STEP), jj = Math.round((rs[i][1] - tx / l * dd - GZ0) / STEP); return ii >= 0 && jj >= 0 && ii < NX && jj < NZ ? KIND[jj * NX + ii] : 0; }; nat[i] = kd(12) === 2 && kd(26) === 2 ? 1 : 0; }
    // kısa parçaları komşusuna uydur (en az 60 m)
    for (let pass = 0; pass < 2; pass++) { let i = 0; while (i < m) { let j = i; while (j < m && nat[j] === nat[i]) j++; if (j - i < 12 && !(i === 0 && j === m)) { const v = nat[i] ? 0 : 1; for (let q = i; q < j; q++) nat[q] = v; } i = j; } }
    total += len; for (let i = 0; i < m; i++) if (nat[i]) natLen += 5;
    shoreOut.lines.push({ c: closed ? 1 : 0, p: rs.flat().map((v) => Math.round(v * 10) / 10), n: Array.from(nat).join('') });
    for (let i = 0; i < (closed ? m : m - 1); i++) { const a = rs[i], b = rs[(i + 1) % m]; allSeg.push([a[0], a[1], b[0], b[1], nat[i]]); }
  }
  // işaretli uzaklık
  const RNG = 45;
  for (const [ax, az, bx, bz, nt] of allSeg) {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9, l = Math.sqrt(l2), ox = -dz / l, oz = dx / l;
    const i0 = Math.max(0, Math.ceil((Math.min(ax, bx) - RNG - GX0) / STEP)), i1 = Math.min(NX - 1, Math.floor((Math.max(ax, bx) + RNG - GX0) / STEP)), j0 = Math.max(0, Math.ceil((Math.min(az, bz) - RNG - GZ0) / STEP)), j1 = Math.min(NZ - 1, Math.floor((Math.max(az, bz) + RNG - GZ0) / STEP));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = GX0 + i * STEP, z = GZ0 + j * STEP, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), qx = x - ax - dx * t, qz = z - az - dz * t, d = Math.hypot(qx, qz); if (d > RNG) continue;
      const k = j * NX + i; if (d < Math.abs(SD[k])) { SD[k] = (qx * ox + qz * oz > 0 ? -1 : 1) * d; NAT[k] = nt; }
    }
  }
  // su/kara: rıhtımda kara QW metre denize uzar; taş dolguda kıyı çizgisinin kendisi
  let toLand = 0, toWater = 0;
  for (let k = 0; k < N; k++) { if (SD[k] > 90) continue; const land = NAT[k] ? SD[k] >= 0 : SD[k] >= -QW; if (land && KIND[k] === 1) { KIND[k] = 0; toLand++; } else if (!land && KIND[k] !== 1) { KIND[k] = 1; toWater++; } }
  for (let k = 0; k < N; k++) if (KIND[k] !== 1) H[k] = Math.max(1.25, H[k]);
  // iskeleler: bilinen vapur iskelelerine en yakın rıhtım noktası
  const [lo0, la0] = scene.origin, kx0 = Math.cos(la0 * Math.PI / 180) * 111320;
  const SITES = { 'EMİNÖNÜ': [41.0172, 28.9762], 'KARAKÖY': [41.0222, 28.9775], 'KABATAŞ': [41.0339, 28.9925], 'BEŞİKTAŞ': [41.0407, 29.0058], 'KASIMPAŞA': [41.0317, 28.9667], 'FENER': [41.0300, 28.9510], 'BALAT': [41.0345, 28.9470], 'EYÜP': [41.0470, 28.9350], 'SİRKECİ': [41.0158, 28.9800], 'ÜSKÜDAR': [41.0275, 29.0150], 'HAREM': [41.0117, 29.0095], 'KADIKÖY': [40.9925, 29.0233] };
  for (const [name, [la, lo]] of Object.entries(SITES)) {
    const x = (lo - lo0) * kx0, z = -(la - la0) * 110574; let bd = 260, best = null;
    for (const L of shoreOut.lines) { const m = L.p.length / 2; for (let i = 2; i < m - 2; i++) { if (L.n[i] === '1') continue; const d = Math.hypot(L.p[2 * i] - x, L.p[2 * i + 1] - z); if (d < bd) { bd = d; const tx = L.p[2 * i + 2] - L.p[2 * i - 2], tz = L.p[2 * i + 3] - L.p[2 * i - 1], l = Math.hypot(tx, tz) || 1; best = { name, x: L.p[2 * i], z: L.p[2 * i + 1], ox: +(-tz / l).toFixed(3), oz: +(tx / l).toFixed(3) }; } } }
    if (best && !inScene(best.x, best.z) && !inZone(best.x, best.z) && EXT.side(best.x - best.ox * 25, best.z - best.oz * 25) !== 2) best = null; // haritanın boş kalan kıyısına iskele konmaz
    if (best) shoreOut.piers.push(best);
  }
  log(`kıyı: ${shoreOut.lines.length} çizgi, ${(total / 1000).toFixed(1)} km (taş dolgu ${(natLen / 1000).toFixed(1)} km), yol altı suydu ${roadWater} hücre, karaya ${toLand}, suya ${toWater}, iskele ${shoreOut.piers.map((p) => p.name).join(' ')}`);
}
log(`haritadan bahçe ve park: ${bahceler(false)} hücre`);
const sampleG = (x, z) => { // ham ızgara (düzleştirme öncesi), su üstünde 0
  const fx = Math.min(Math.max((x - GX0) / STEP, 0), NX - 1.001), fz = Math.min(Math.max((z - GZ0) / STEP, 0), NZ - 1.001);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
  return (H[j * NX + i] * (1 - u) + H[j * NX + i + 1] * u) * (1 - v) + (H[(j + 1) * NX + i] * (1 - u) + H[(j + 1) * NX + i + 1] * u) * v;
};
const isWater = (x, z) => { const i = Math.round((x - GX0) / STEP), j = Math.round((z - GZ0) / STEP); return i >= 0 && j >= 0 && i < NX && j < NZ && KIND[j * NX + i] === 1; };
// her yol: 5 m aralıkla nokta, ham yükseklik, boyuna yumuşatma
const mkR = (w) => {
  const c = w[5], pts = [], on = [], ok = []; // on/ok: kaynak (OSM) düğümlerinin nokta sırası ve anahtarı — kavşakları bulmak için
  for (let i = 0; i + 2 < c.length; i += 2) {
    const L = Math.hypot(c[i + 2] - c[i], c[i + 3] - c[i + 1]), n = Math.max(1, Math.ceil(L / 5));
    on.push(pts.length); ok.push(`${Math.round(c[i] * 10)},${Math.round(c[i + 1] * 10)}`);
    for (let k = 0; k < n; k++) pts.push([c[i] + (c[i + 2] - c[i]) * k / n, c[i + 1] + (c[i + 3] - c[i + 1]) * k / n]);
  }
  on.push(pts.length); ok.push(`${Math.round(c[c.length - 2] * 10)},${Math.round(c[c.length - 1] * 10)}`);
  pts.push([c[c.length - 2], c[c.length - 1]]);
  const r = { w, pts, h: pts.map(([x, z]) => sampleG(x, z)), bridge: w[4] === 1, on, ok };
  // güverte profili hazır gelen köprü (otoyol viyadükleri, Boğaz köprüsü): kaynak noktalarındaki yükseklik 5 m noktalara yayılır
  if (w.ys) { r.fixed = []; for (let q = 0; q + 1 < on.length; q++) { const n = on[q + 1] - on[q]; for (let k = 0; k < n; k++) r.fixed.push(w.ys[q] + (w.ys[q + 1] - w.ys[q]) * k / n); } r.fixed.push(w.ys[w.ys.length - 1]); }
  return r;
};
const R = ways.map(mkR);
const key = (x, z) => `${Math.round(x * 2)},${Math.round(z * 2)}`;
function smooth(r, sig) {
  const n = r.h.length, out = new Array(n), s = [0];
  for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]));
  for (let i = 0; i < n; i++) {
    let a = 0, b = 0;
    for (let k = i; k >= 0 && s[i] - s[k] < 3 * sig; k--) { const g = Math.exp(-((s[i] - s[k]) ** 2) / (2 * sig * sig)); a += r.h[k] * g; b += g; }
    for (let k = i + 1; k < n && s[k] - s[i] < 3 * sig; k++) { const g = Math.exp(-((s[k] - s[i]) ** 2) / (2 * sig * sig)); a += r.h[k] * g; b += g; }
    out[i] = a / b;
  }
  return out;
}
// yükseklikler: bütün ağ tek çizge olarak (kavşaklar ortak), eğim sınırı, köprü güvertesi ve rampalar (tools/roadheights.mjs)
solveHeights({ R, sampleG, isWater, bosphorus: EXT.bridge, log });
// köprüye çıkan rampa, yanından ya da altından geçen daha alçak bir yola çok yakınsa 10 m'lik zemin ızgarası ikisini birden
// taşıyamaz: rampa çöker (köprü ucunda basamak, güverte alttaki yola iner) ya da alttaki yol tümsek olur. Böyle rampalar
// köprü ucundan dolgunun bittiği yere kadar güverteye (köprüye) çevrilir, yükseklikler yeniden çözülür.
{ let nElev = 0, elevM = 0;
  const HS = 20, HH = new Map();
  R.forEach((r, ri) => { if (r.bridge) return; r.pts.forEach(([x, z], i) => { const k = Math.floor(x / HS) * 100003 + Math.floor(z / HS); (HH.get(k) || HH.set(k, []).get(k)).push(ri, i); }); });
  const conflict = (r, ri, i) => { const [x, z] = r.pts[i], hp = r.h[i], n0 = r.nid[i];
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const l = HH.get((Math.floor(x / HS) + a) * 100003 + Math.floor(z / HS) + b); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) { const oj = l[q]; if (oj === ri) continue; const o = R[oj], k = l[q + 1]; if (o.nid[k] === n0) continue; const dh = hp - o.h[k]; if (dh < 1.5) continue;
        if (Math.hypot(o.pts[k][0] - x, o.pts[k][1] - z) - (r.w[1] + o.w[1]) / 2 < Math.max(10, 2 * dh)) return true; } } return false; };
  const use = new Map(), bridgeNode = new Set(); R.forEach((r) => { r.nid.forEach((n) => use.set(n, (use.get(n) || 0) + 1)); if (r.bridge) r.nid.forEach((n) => bridgeNode.add(n)); });
  const runs = new Map();
  R.forEach((r, ri) => { if (r.bridge || !r.raise) return; const n = r.pts.length;
    for (const end of [0, 1]) { const e = end ? n - 1 : 0, st = end ? -1 : 1; if (!bridgeNode.has(r.nid[e])) continue;
      let k = e, hit = false; while (k + st >= 0 && k + st < n && r.raise[k + st] > 1.0) { const nn = r.nid[k + st]; if (use.get(nn) > 1 && !bridgeNode.has(nn) && k + st !== n - 1 - e) break; k += st; if (!hit && r.raise[k] > 1.5 && conflict(r, ri, k)) hit = true; }
      if (hit && k !== e) (runs.get(ri) || runs.set(ri, []).get(ri)).push(end ? [k, e] : [e, k]); } });
  const r1 = (p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
  for (const [ri, list] of runs) { const r = R[ri], w = r.w, idx = world.ways.indexOf(w), last = r.pts.length - 1;
    list.sort((a, b) => a[0] - b[0]); const m = []; for (const q of list) { if (m.length && q[0] <= m[m.length - 1][1]) m[m.length - 1][1] = Math.max(m[m.length - 1][1], q[1]); else m.push(q.slice()); }
    const cuts = [...new Set([0, last, ...m.flat()])].sort((a, b) => a - b), pieces = [];
    for (let c = 0; c + 1 < cuts.length; c++) { const a = cuts[c], b = cuts[c + 1], elev = m.some(([x, y]) => a >= x && b <= y); const pts = [r1(r.pts[a])];
      for (const o of r.on) if (o > a && o < b) { const p = r1(r.pts[o]), q = pts[pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.3) pts.push(p); }
      const pb = r1(r.pts[b]), q = pts[pts.length - 1]; if (Math.hypot(pb[0] - q[0], pb[1] - q[1]) > 0.3 || pts.length < 2) pts.push(pb); else pts[pts.length - 1] = pb;
      if (pts.length >= 2) pieces.push({ pts, elev }); if (elev) { nElev++; for (let i = a; i < b; i++) elevM += Math.hypot(r.pts[i + 1][0] - r.pts[i][0], r.pts[i + 1][1] - r.pts[i][1]); } }
    pieces.forEach((pc, k) => { let nw = w; if (k > 0) { nw = [w[0], w[1], w[2], w[3], 0, [], []]; for (const key of ['level', 'osm', 'grade', 'cls']) nw[key] = w[key]; if (world.names[String(idx)]) world.names[String(world.ways.length)] = world.names[String(idx)]; world.ways.push(nw); }
      nw[4] = pc.elev ? 1 : 0; nw[5] = pc.pts.flat(); if (pc.elev) { nw.elevated = true; nw.level = Math.max(1, nw.level ?? 0); } }); }
  log(`köprüye çıkan rampa güverteye çevrildi: ${nElev} parça, ${(elevM / 1000).toFixed(2)} km (yanındaki alçak yola çok yakın dolgu)`);
  if (nElev) { ways.length = 0; ways.push(...world.ways.filter((w) => DRIVE_CODES.has(w[0]))); R.length = 0; R.push(...ways.map(mkR)); solveHeights({ R, sampleG, isWater, bosphorus: EXT.bridge, log }); } }
log(`yollar: ${R.length}, profil hazır`);

// ---------- zemin düzleştirme: yol yüzeyi zeminin parçası ----------
const best = new Float32Array(N), tgt = new Float32Array(N);
const flatten = () => {
best.fill(0); tgt.fill(0);
for (const r of R) {
  if (r.bridge) continue;
  const half = r.w[1] / 2, inner = half + (r.w[0] >= 2 && r.w[0] <= 6 ? 4 : 1.5), outer = inner + 9; // kaldırım da düz zeminde kalsın
  for (let p = 0; p < r.pts.length; p++) {
    const [x, z] = r.pts[p], hh = r.h[p];
    const i0 = Math.max(0, Math.floor((x - outer - GX0) / STEP)), i1 = Math.min(NX - 1, Math.ceil((x + outer - GX0) / STEP));
    const j0 = Math.max(0, Math.floor((z - outer - GZ0) / STEP)), j1 = Math.min(NZ - 1, Math.ceil((z + outer - GZ0) / STEP));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k = j * NX + i; if (KIND[k] === 1) continue;
      const d = Math.hypot(GX0 + i * STEP - x, GZ0 + j * STEP - z);
      let wgt = d <= inner ? 1 : d >= outer ? 0 : 1 - (d - inner) / (outer - inner);
      wgt = wgt * wgt * (3 - 2 * wgt);
      if (wgt > best[k] + 1e-4 || (wgt >= 0.999 && best[k] >= 0.999 && Math.abs(hh - H[k]) < Math.abs(tgt[k] - H[k]))) { best[k] = wgt; tgt[k] = hh; }
    }
  }
}
for (let k = 0; k < N; k++) if (best[k] > 0) H[k] = H[k] + (tgt[k] - H[k]) * best[k];
};
flatten();
// çukur/basamak onarımı: iki yol birbirini farklı kotta kesiyorsa (alt-üst geçit, yan yana yollar) zemin birinin kotunu alır,
// öbürü üstünde çukur ya da tümsek olur. Böyle yollar zeminden yeniden okunur, yumuşatılır, zemin tekrar düzlenir.
const mismatch = () => { let n = 0, pts = 0; for (const r of R) { if (r.bridge) continue; r.bad = false; for (let i = 2; i < r.pts.length - 2; i++) if (Math.abs(sampleG(...r.pts[i]) - r.h[i]) > 0.7) { r.bad = true; pts++; } if (r.bad) n++; } return [n, pts]; };
const mm0 = mismatch();
for (let it = 0; it < 4; it++) {
  for (const r of R) if (r.bad) { r.h = r.pts.map(([x, z]) => sampleG(x, z)); r.h = smooth(r, 9); }
  flatten(); if (mismatch()[1] === 0) break;
}
const mm1 = mismatch();
log(`çukur/basamak: ${mm0[0]} yol, ${mm0[1]} nokta → ${mm1[0]} yol, ${mm1[1]} nokta`);
// kıyı: kara en az 0.8 m, su tabanı -3 m (deniz yüzeyi y=0)
for (let k = 0; k < N; k++) {
  const d = SD[k];
  if (KIND[k] === 1) H[k] = d > 90 ? -4 : NAT[k] ? Math.max(-4, 0.2 * d - 0.05) : Math.max(-14, 1.25 + 3 * (d + QW));
  else { H[k] = Math.max(1.25, H[k]); if (NAT[k] && d < 6 && best[k] === 0) H[k] = Math.min(H[k], 0.05 + 0.2 * d); }
}
fs.writeFileSync(`${OUT}/shore.json`, JSON.stringify(shoreOut));
// köprüler (son zemine göre yeniden): karadaki uçlar zemine tam oturur; su üstünde güverte 4.5 m'de düz gider,
// kıyıdan 40 m'lik yumuşak rampayla çıkar (eskiden kıyıda basamak, parçalı köprülerde dalga yapıyordu)
const DECK = 4.5;
const groundNode = new Set(), bridgeUse = new Map(); for (const r of R) if (r.nid) { if (!r.bridge) for (const q of r.nid) groundNode.add(q); else for (const q of [r.nid[0], r.nid[r.nid.length - 1]]) bridgeUse.set(q, (bridgeUse.get(q) || 0) + 1); }
for (const r of R) if (r.bridge) {
  const n = r.h.length, wa = isWater(...r.pts[0]), wb = isWater(...r.pts[n - 1]), a = wa ? DECK : sampleG(...r.pts[0]), b = wb ? DECK : sampleG(...r.pts[n - 1]);
  const s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]));
  if (r.fixed) { // hazır profil: yalnız zemine inen uç zemine tam oturtulur (40 m'de söner); havada başka köprüye bağlanan uç olduğu gibi kalır
    r.h = r.fixed.slice();
    // yalnız zemin yoluna bağlanan uç (başka köprüye ya da hiçbir yola bağlanmayan uç olduğu gibi kalır); kısa köprüde iki uç birbirini bozmasın
    const LF = Math.min(40, (s[n - 1] || 1) * 0.6);
    for (const e of [0, n - 1]) { const d = (e === 0 ? a : b) - r.fixed[e]; if ((e === 0 ? wa : wb) || Math.abs(d) > 7 || (r.nid && !groundNode.has(r.nid[e]) && bridgeUse.get(r.nid[e]) > 1)) continue; for (let i = 0; i < n; i++) { const ds = Math.abs(s[i] - s[e]); if (ds > LF) continue; let f = 1 - ds / LF; f = f * f * (3 - 2 * f); r.h[i] += d * f; } }
    continue; }
  const S = s[n - 1] || 1, wet = r.pts.some((p) => isWater(...p));
  for (let i = 0; i < n; i++) { const t = s[i] / S, lin = a + (b - a) * t; let f = Math.min(1, Math.min(wa ? 1e9 : s[i], wb ? 1e9 : S - s[i]) / 40); f = f * f * (3 - 2 * f); r.h[i] = lin + (wet ? Math.max(0, DECK - lin) * f : 0); }
}
log('zemin düzleştirildi');
const sampleF = (x, z) => sampleG(x, z); // artık düzleştirilmiş ızgara

// ---------- binalar ----------
const removePts = world.remove;
const pip = (r, x, z) => { let c = false; for (let a = 0, b = r.length - 2; a < r.length; b = a, a += 2) if ((r[a + 1] > z) !== (r[b + 1] > z) && x < (r[b] - r[a]) * (z - r[a + 1]) / (r[b + 1] - r[a + 1]) + r[a]) c = !c; return c; };
const blds = [];
// Kaynak: v2 haritasının binaları (taban alanı, yükseklik, renk). Eski haritadaki eşi bulunursa (aynı yerde, benzer alan)
// çatı biçimi ve cephe tarzı ondan alınır; bulunamazsa taban alanından türetilir.
let obbOf = null;
const src = (() => {
  const areaR = (r) => { let a = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return Math.abs(a / 2); };
  const cen = (r) => { let x = 0, z = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; z += r[i + 1]; } return [x / (r.length / 2), z / (r.length / 2)]; };
  const OG = new Map();
  for (const b of [...scene.buildings, ...bjk.buildings, ...asia.buildings, ...hpasa.detail_buildings]) { const e = b.p?.[0]?.[0]; if (!e || e.length < 6) continue; const [x, z] = cen(e), k = `${Math.floor(x / 8)},${Math.floor(z / 8)}`; (OG.get(k) || OG.set(k, []).get(k)).push([x, z, areaR(e), b]); }
  const hsh = (x, z, k) => { const v = Math.sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };
  // en küçük alanlı çevre dikdörtgeni: [merkez x, z, açı, boy, en]
  const obb = obbOf = (r) => { let best = null; const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; let ux = r[2 * j] - r[2 * i], uz = r[2 * j + 1] - r[2 * i + 1]; const l = Math.hypot(ux, uz); if (l < 0.5) continue; ux /= l; uz /= l; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let q = 0; q < n; q++) { const a = r[2 * q] * ux + r[2 * q + 1] * uz, b = -r[2 * q] * uz + r[2 * q + 1] * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); } const A = (a1 - a0) * (b1 - b0); if (!best || A < best[0]) best = [A, ux, uz, a0, a1, b0, b1]; } if (!best) return null; let [A, ux, uz, a0, a1, b0, b1] = best; let L = a1 - a0, W = b1 - b0; const ca = (a0 + a1) / 2, cb = (b0 + b1) / 2, cx = ca * ux - cb * uz, cz = ca * uz + cb * ux; let ang = Math.atan2(uz, ux); if (W > L) { [L, W] = [W, L]; ang += Math.PI / 2; } return [cx, cz, ang, L, W, A]; };
  const out = []; let matched = 0, total = 0;
  for (const key of V2M.regions) {
    const [rx, rz] = key.split('_').map(Number), ox = V2M.x0 + rx * V2M.reg - 200, oz = V2M.z0 + rz * V2M.reg - 200;
    const buf = fs.readFileSync(`${V2}/b_${key}.bin`), dv = new DataView(buf.buffer, buf.byteOffset, buf.length), n = dv.getUint32(0, true); let o = 4;
    for (let k = 0; k < n; k++) {
      const nv = dv.getUint8(o), flags = dv.getUint8(o + 1), wall = dv.getUint8(o + 2), roof = dv.getUint8(o + 3), h = dv.getUint16(o + 4, true) / 10; o += 8;
      const ring = []; for (let i = 0; i < nv; i++) { ring.push(Math.round((ox + dv.getUint16(o, true) * 0.04) * 10) / 10, Math.round((oz + dv.getUint16(o + 2, true) * 0.04) * 10) / 10); o += 4; }
      if (nv < 3) continue; const [cx, cz] = cen(ring);
      if (cx < GX0 + 20 || cz < GZ0 + 20 || cx > GX0 + (NX - 1) * STEP - 20 || cz > GZ0 + (NZ - 1) * STEP - 20) continue;
      total++; const A = areaR(ring); if (A < 6) continue;
      let m = null, md = 3.5; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const l = OG.get(`${Math.floor(cx / 8) + a},${Math.floor(cz / 8) + c}`); if (l) for (const q of l) { const d = Math.hypot(q[0] - cx, q[1] - cz); if (d < md && q[2] > A * 0.85 && q[2] < A * 1.18) { md = d; m = q[3]; } } }
      if (m) { matched++; out.push({ ...m, h: Math.max(3, h), _old: 1 }); continue; } // eski bina: biçimi aynen, yüksekliği v2'den
      const type = flags & 7, b = { p: [[ring]], h: Math.max(3, h), m: 0, e: 1, w: wall % 9, r: roof < 7 ? roof : Math.floor(hsh(cx, cz, 1) * 6), g: hsh(cx, cz, 2) < 0.22 ? 1 : 0, c: 0, k: 4, hip: null };
      if (type !== 0 && h < 22) { const q = obb(ring); if (q && A > q[5] * 0.72 && q[4] > 3 && nv <= 14) { b.k = type === 1 ? (hsh(cx, cz, 3) < 0.6 ? 1 : 2) : 2; b.hip = [q[0], q[1], +q[2].toFixed(3), +q[3].toFixed(1), +q[4].toFixed(1), +Math.min(3.4, q[4] * 0.3).toFixed(1)].map((v, i) => (i < 2 ? Math.round(v * 10) / 10 : v)); } }
      out.push(b);
    }
  }
  if (process.env.DUMPSRC) fs.writeFileSync(process.env.DUMPSRC, JSON.stringify(out.map((b) => [b.p[0][0], b._old ? 1 : 0])));
  log(`v2 haritasından ${out.length} bina (ızgara içinde ${total}; ${matched} tanesinin biçimi eski haritadaki eşinden)`);
  return out;
})();
let dropped = 0;
// eski haritanın gizleme listeleri: köprü üstü, Taksim meydanı, yer altı (metro kutuları), çift kayıt / deniz içi
const hide = [];
for (const [f, tol] of [['bridge_filter', 1.5], ['taksim_building_filter', 3], ['underground_filter', 1.5]]) for (const c of J(`${MAP}/${f}.json`).centroids) hide.push([c[0], c[1], tol, f === 'underground_filter']);
for (const d of J(`${MAP}/wm11_building_filter.json`).detail) if (!String(d.why).startsWith('under')) hide.push([d.c[0], d.c[1], 1.5, false]);
// yol ekseni noktaları (5 m aralık): bir bina bunlardan birini içine alıyorsa yolun ortasında demektir
const RP = new Map(); const RC = 50;
for (const r of R) { if (r.w[0] === 7 || r.w[0] === 8 || r.bridge) continue; for (const [x, z] of r.pts) { const k = `${Math.floor(x / RC)},${Math.floor(z / RC)}`; (RP.get(k) || RP.set(k, []).get(k)).push(x, z); } }
const onRoad = (ext) => {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < ext.length; i += 2) { x0 = Math.min(x0, ext[i]); x1 = Math.max(x1, ext[i]); z0 = Math.min(z0, ext[i + 1]); z1 = Math.max(z1, ext[i + 1]); }
  for (let a = Math.floor(x0 / RC); a <= Math.floor(x1 / RC); a++) for (let c = Math.floor(z0 / RC); c <= Math.floor(z1 / RC); c++) {
    const l = RP.get(`${a},${c}`); if (!l) continue;
    // yol ekseni binanın kenarını birkaç metre sıyırıyorsa bina kalır (eksen sonra binaların arasına kaydırılır); ancak binanın içine
    // en az 2 m girmişse (yol binanın ortasından geçiyor) bina çıkar
    for (let i = 0; i < l.length; i += 2) if (l[i] >= x0 && l[i] <= x1 && l[i + 1] >= z0 && l[i + 1] <= z1 && pip(ext, l[i], l[i + 1])) {
      let dmin = 1e9; for (let q = 0; q < ext.length; q += 2) { const r2 = (q + 2) % ext.length, ex = ext[r2] - ext[q], ez = ext[r2 + 1] - ext[q + 1], L2 = ex * ex + ez * ez || 1e-9, t = Math.max(0, Math.min(1, ((l[i] - ext[q]) * ex + (l[i + 1] - ext[q + 1]) * ez) / L2)); dmin = Math.min(dmin, Math.hypot(l[i] - ext[q] - ex * t, l[i + 1] - ext[q + 1] - ez * t)); }
      if (dmin >= 2) return true; }
  }
  return false;
};
const roadDroppedB = [], roadDropO = []; // yol ekseni içinden geçen binalar: yol yerleşince kesilip geri konur
let wallDrop = 0, hidden = 0, roadHit = 0, roadArea = 0, seaDrop = 0, spDrop = 0, plazaDrop = 0;
const SULEY = (scene.landmarks.find((l) => l.id === 'suleymaniye')?.prims || []).filter((q) => q.t === 'prism' || q.t === 'pave').map((q) => q.p[0][0]);
// ---------- özel modelle çizilen büyük yapılar (eski haritanın verisinden): camiler, çarşılar, saraylar, Yedikule ----------
const JJ = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const SP = (() => {
  const w11 = JJ(`${MAP}/wm11_landmarks.json`), w15 = JJ(`${MAP}/wm15.json`), kap = JJ(`${MAP}/kapalicarsi.json`), dol = JJ(`${MAP}/dolmabahce_fix.json`);
  const r1 = (v) => Math.round(v * 10) / 10, QIB = [0.6335, 0.7737];
  // yönlü dikdörtgen halkası: merkez, ileri yön (ux, uz), yarı derinlik, yarı genişlik
  const rect = (x, z, ux, uz, hu, hv) => [x + ux * hu - uz * hv, z + uz * hu + ux * hv, x + ux * hu + uz * hv, z + uz * hu - ux * hv, x - ux * hu + uz * hv, z - uz * hu - ux * hv, x - ux * hu - uz * hv, z - uz * hu + ux * hv];
  const grand = w15.mosques.map((m) => ({ n: m.n, x: m.x, z: m.z, qx: m.qx, qz: m.qz, D: m.D, W: m.W, court: m.court || 0, courtW: m.courtW || m.W, wallH: m.wallH, coreH: m.coreH, drumH: m.drumH || 2, domeR: m.domeR, domeH: m.domeH || m.domeR, halves: m.halves || 0, cd: m.court_domes || 0, min: (m.minarets || []).map((q) => [r1(q[0]), r1(q[1]), q[2]]) }));
  // yalnız yeri ve ölçüsü bilinenler: klasik şemadan türetilir (kubbe çapı, duvar yüksekliği ölçüden)
  for (const [n, o, nm] of [['Nuruosmaniye Camii', w11.nuruosmaniye, 2], ['Fatih Camii', w11.fatih, 2], ['Küçük Ayasofya Camii', w11.kucukayasofya, 1], ['Dolmabahçe Camii', w11.dolmabahce_camii, 2]]) {
    if (!o) continue; const L = Math.max(o.L, o.W), W = Math.min(o.L, o.W); let best = [1, 0], bd = -9;
    for (const a of [o.ang, o.ang + Math.PI / 2, o.ang + Math.PI, o.ang - Math.PI / 2]) { const d = Math.cos(a) * QIB[0] + Math.sin(a) * QIB[1]; if (d > bd) { bd = d; best = [Math.cos(a), Math.sin(a)]; } }
    // uzun eksen kıble yönündeyse avlu vardır
    const along = Math.abs(Math.cos(o.ang) * best[0] + Math.sin(o.ang) * best[1]) > 0.7 ? (o.L >= o.W) : (o.W > o.L);
    const D = along && L > W * 1.35 ? Math.min(W, L * 0.55) : (along ? L : W), Wd = along ? W : L, court = along && L > W * 1.35 ? L - D : 0, sh = court / 2;
    const wallH = Math.min(17, Math.max(9, Wd * 0.36)), domeR = Math.min(13, Math.min(D, Wd) * 0.27);
    const cx = o.x + best[0] * sh, cz = o.z + best[1] * sh, min = [];
    for (let k = 0; k < nm; k++) { const sgn = k ? -1 : 1; min.push([r1(cx - best[0] * D / 2 - best[1] * sgn * (Wd / 2 + 1)), r1(cz - best[1] * D / 2 + best[0] * sgn * (Wd / 2 + 1)), Math.round(wallH * 2.7)]); }
    grand.push({ n, x: r1(cx), z: r1(cz), qx: +best[0].toFixed(4), qz: +best[1].toFixed(4), D: r1(D), W: r1(Wd), court: r1(court), courtW: r1(Wd), wallH: r1(wallH), coreH: r1(wallH + domeR * 0.75), drumH: 2.2, domeR: r1(domeR), domeH: r1(domeR * 0.95), halves: 2, cd: court ? 16 : 0, min });
  }
  const cir = w11.ciragan, palace = { buildings: dol.buildings.flatMap((b) => b.p.map((poly) => ({ p: poly.map((r) => r.map(r1)), h: b.h, col: b.col || '#f1ece2' }))), dome: dol.dome, clock: w11.clock ? { p: w11.clock.outline, h: w11.clock.h } : null, ciragan: cir ? { p: rect(cir.x, cir.z, Math.cos(cir.ang), Math.sin(cir.ang), cir.L / 2, cir.W / 2).map(r1), h: cir.h } : null };
  const cells = kap.cells.map((c) => { let x = 0, z = 0, n = c.p.length / 2; for (let i = 0; i < c.p.length; i += 2) { x += c.p[i]; z += c.p[i + 1]; } x /= n; z /= n; let r = 1e9; for (let i = 0; i < c.p.length; i += 2) { const j = (i + 2) % c.p.length, dx = c.p[j] - c.p[i], dz = c.p[j + 1] - c.p[i + 1], l = Math.hypot(dx, dz) || 1; r = Math.min(r, Math.abs((x - c.p[i]) * dz - (z - c.p[i + 1]) * dx) / l); } return [r1(x), r1(z), r1(Math.min(4.2, r * 0.9))]; }).filter((c) => c[2] > 1.3);
  const out = { grand, misir: { roof: w11.misir.roof.map(r1), eave: w11.misir.eave || 11, domes: w11.misir.domes, eave_domes: w11.misir.eave_domes }, kapali: { blocks: kap.blocks.map((b) => b.map(r1)), cells }, yedikule: w15.yedikule ? { rtowers: w15.yedikule.rtowers, ptowers: w15.yedikule.ptowers } : null, palace };
  // bu halkaların içindeki sıradan binalar çizilmez
  const rings = [w11.misir.roof, kap.outline, ...palace.buildings.map((b) => b.p[0])];
  if (palace.clock) rings.push(palace.clock.p);
  for (const o of [w11.nuruosmaniye, w11.fatih, w11.kucukayasofya]) if (o?.outline) rings.push(o.outline);
  for (const g of grand) rings.push(rect(g.x - g.qx * g.court / 2, g.z - g.qz * g.court / 2, g.qx, g.qz, (g.D + g.court) / 2 + 2, Math.max(g.W, g.courtW) / 2 + 2));
  return { out, rings, centers: grand.map((g) => [g.x, g.z]) };
})();
const elekle = (list) => { for (const b of list) {
  if (!b.p || !b.p.length || !b.p[0] || !b.p[0][0] || b.p[0][0].length < 6) continue;
  const ext = b.p[0][0];
  if (removePts.some(([x, z]) => pip(ext, x, z))) { dropped++; continue; }
  { let vx = 0, vz = 0; for (let i = 0; i < ext.length; i += 2) { vx += ext[i]; vz += ext[i + 1]; } vx /= ext.length / 2; vz /= ext.length / 2;
    if (hide.some(([x, z, tol, inside]) => Math.hypot(x - vx, z - vz) < tol || (inside && pip(ext, x, z)))) { hidden++; continue; } }
  { // bina diye kaydedilmiş sur parçaları (ince uzun taban) çizilmez: surun kendi modeli var. Bacak gibi incecik uzayan binaların boyu kısılır.
    let a2 = 0, per = 0, ex = 0, ez = 0; for (let i = 0; i < ext.length; i += 2) { const j = (i + 2) % ext.length; a2 += ext[i] * ext[j + 1] - ext[j] * ext[i + 1]; per += Math.hypot(ext[j] - ext[i], ext[j + 1] - ext[i + 1]); ex += ext[i]; ez += ext[i + 1]; } const A = Math.abs(a2 / 2), wd = (2 * A) / (per || 1); ex /= ext.length / 2; ez /= ext.length / 2;
    if ((A > 250 && wd < 4.2) || (A > 500 && wd < 5.3 && ex < -2900) || Math.hypot(ex + 3230.4, ez + 1144.6) < 6 /* Tekfur Sarayı: kendi modeli var */) { wallDrop++; continue; }
    if (b.h > 5 * Math.sqrt(A) && b.h > 15 && !b.kule) b.h = +(5 * Math.sqrt(A)).toFixed(1); if (!b.yeni && ex > -4500 && ex < 700 && ez > 300 && b.h > 26) b.h = 26; }
  if (b.p.some((poly) => onRoad(poly[0]))) { roadDroppedB.push(ext); roadDropO.push(b); roadHit++; let a = 0; for (let i = 0; i < ext.length; i += 2) { const j = (i + 2) % ext.length; a += ext[i] * ext[j + 1] - ext[j] * ext[i + 1]; } roadArea += Math.abs(a / 2); continue; }
  let mn = 1e9, mx = -1e9, cx = 0, cz = 0, n = 0;
  for (const poly of b.p) for (let i = 0; i < poly[0].length; i += 2) { const h = sampleF(poly[0][i], poly[0][i + 1]); mn = Math.min(mn, h); mx = Math.max(mx, h); cx += poly[0][i]; cz += poly[0][i + 1]; n++; }
  cx /= n; cz /= n;
  if (isWater(cx, cz)) { seaDrop++; continue; } // denizin içinde kalan bina
  { let a2 = 0; for (let i = 0; i < ext.length; i += 2) { const j = (i + 2) % ext.length; a2 += ext[i] * ext[j + 1] - ext[j] * ext[i + 1]; } // meydanın ortasında tek başına duran küçük bina (veri artığı) çizilmez
    if (Math.abs(a2 / 2) < 450 && KIND[Math.round((cz - GZ0) / STEP) * NX + Math.round((cx - GX0) / STEP)] === 3) { plazaDrop++; continue; } }
  const base = mn - 0.4; // temel zemine gömülür, havada kalmaz
  const eave = Math.max((mn + mx) / 2 + b.h, mx + 2.6); // yokuş üstü tarafta da en az bir kat
  blds.push({ b, cx, cz, base, eave });
} };
elekle(src);
if (process.env.DUMPB) fs.writeFileSync(process.env.DUMPB, JSON.stringify(roadDroppedB.map((e) => e.map((v) => Math.round(v * 10) / 10))));
log(`binalar: ${blds.length} (elle silinen ${dropped}, gizleme listesi ${hidden}, yol ortasında ${roadHit}, denizde/anıt içinde ${seaDrop}, sur parçası ${wallDrop}, meydan ortasında ${plazaDrop}, ort. alan ${(roadArea / Math.max(1, roadHit)).toFixed(0)} m²)`);

// ---------- simge yapılar (1/2): v2 haritasının pişirilmiş modelleri (istanbul3d-v2/data/lm) okunur ----------
// Araba boyundaki (zeminden 0,5–3,2 m) kısımlarının yeri 1 m'lik ızgaraya işlenir. Bu, binalar gibi yol genişliği hesabına girer:
// sur yolun yanından gidiyorsa yol sura göre kayar/daralır (sur kesilmez); yalnız yolun gerçekten içinden geçtiği yerde açıklık bırakılır.
const LMC = 1, LMW = Math.ceil(((NX - 1) * STEP) / LMC), LMH = Math.ceil(((NZ - 1) * STEP) / LMC);
const lmOccFill = (grid, A, B, C) => {
  const ymin = Math.min(A[1], B[1], C[1]), ymax = Math.max(A[1], B[1], C[1]);
  const g = sampleF((A[0] + B[0] + C[0]) / 3, (A[2] + B[2] + C[2]) / 3); if (ymin > g + 3.2 || ymax < g + 0.5) return;
  const e = Math.max(Math.hypot(A[0] - B[0], A[2] - B[2]), Math.hypot(B[0] - C[0], B[2] - C[2]), Math.hypot(C[0] - A[0], C[2] - A[2])), n = Math.max(1, Math.ceil(e / 0.6));
  for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) {
    const a = u / n, b = v / n, c = 1 - a - b, y = A[1] * a + B[1] * b + C[1] * c; if (y < g + 0.5 || y > g + 3.2) continue;
    const x = A[0] * a + B[0] * b + C[0] * c, z = A[2] * a + B[2] * b + C[2] * c, i = Math.floor((x - GX0) / LMC), j = Math.floor((z - GZ0) / LMC);
    if (i >= 0 && j >= 0 && i < LMW && j < LMH) grid[j * LMW + i] = 1;
  }
};
/** dolu hücrelerin açık kenarları (satır/sütun boyunca birleştirilmiş) */
const lmEdges = (grid, push) => {
  const occ = (i, j) => i >= 0 && j >= 0 && i < LMW && j < LMH && grid[j * LMW + i] === 1;
  for (let j = 0; j <= LMH; j++) { let st = -1, side = 0; for (let i = 0; i <= LMW; i++) { const s2 = i < LMW && occ(i, j) !== occ(i, j - 1) ? (occ(i, j) ? 1 : 2) : 0; if (s2 !== side) { if (side) push(GX0 + st * LMC, GZ0 + j * LMC, GX0 + i * LMC, GZ0 + j * LMC); side = s2; st = i; } } }
  for (let i = 0; i <= LMW; i++) { let st = -1, side = 0; for (let j = 0; j <= LMH; j++) { const s2 = j < LMH && occ(i, j) !== occ(i - 1, j) ? (occ(i, j) ? 1 : 2) : 0; if (s2 !== side) { if (side) push(GX0 + i * LMC, GZ0 + st * LMC, GX0 + i * LMC, GZ0 + j * LMC); side = s2; st = j; } } }
};
const LMIX = J(`${V2}/lm/index.json`);
const LMSRC = LMIX.tiles.map((t) => {
  const buf = fs.readFileSync(`${V2}/lm/lm_${t[0]}_${t[1]}.bin`), dv = new DataView(buf.buffer, buf.byteOffset, buf.length);
  const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
  let o = 16; const pos = new Uint16Array(buf.buffer.slice(buf.byteOffset + o, buf.byteOffset + o + nv * 6)); o += nv * 6; const col = Uint8Array.from(buf.subarray(o, o + nv * 3)); o += nv * 3; o += (4 - (o % 4)) % 4;
  const idx = nv < 65536 ? new Uint16Array(buf.buffer.slice(buf.byteOffset + o, buf.byteOffset + o + ni * 2)) : new Uint32Array(buf.buffer.slice(buf.byteOffset + o, buf.byteOffset + o + ni * 4));
  return { t, ox, oz, pos, col, idx, ni, P: (i) => [ox + pos[3 * i] * 0.05, pos[3 * i + 1] * 0.05 - 60, oz + pos[3 * i + 2] * 0.05] };
});
// ---------- Bozdoğan Kemeri: yola göre yeniden kurulur ----------
// Haritadaki modelde kemer aralıkları uydurma (kaynakta da "yaklaşık"); ayaklar bulvarın şeritlerine denk geliyordu.
// Burada aynı eksende, aynı yükseklikte yeniden örülür: her yolun geçtiği yere bir kemer gözü, ayaklar yolların arasına.
{
  const L = J(`${MAP}/aqueduct.json`).line, cum = [0]; for (let i = 1; i < L.length; i++) cum.push(cum[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
  const LEN = cum[cum.length - 1], TH = 2.6; // yarı kalınlık
  const at = (sv, lat = 0) => { const q = Math.max(0, Math.min(LEN - 1e-6, sv)); let k = 0; while (k < cum.length - 2 && cum[k + 1] <= q) k++; const t = (q - cum[k]) / (cum[k + 1] - cum[k] || 1), dx = (L[k + 1][0] - L[k][0]) / (cum[k + 1] - cum[k] || 1), dz = (L[k + 1][1] - L[k][1]) / (cum[k + 1] - cum[k] || 1); return [L[k][0] + (L[k + 1][0] - L[k][0]) * t - dz * lat, L[k][1] + (L[k + 1][1] - L[k][1]) * t + dx * lat]; };
  const dLine = (x, z) => { let d = 1e9; for (let i = 0; i + 1 < L.length; i++) { const dx = L[i + 1][0] - L[i][0], dz = L[i + 1][1] - L[i][1], t = Math.max(0, Math.min(1, ((x - L[i][0]) * dx + (z - L[i][1]) * dz) / (dx * dx + dz * dz || 1e-9))); d = Math.min(d, Math.hypot(x - L[i][0] - dx * t, z - L[i][1] - dz * t)); } return d; };
  // 1) haritadaki kemer üçgenleri çıkarılır; tepe düzeyi ve taş rengi onlardan alınır
  const ysTop = []; let cr = 0, cg = 0, cb = 0, cn = 0, removed = 0;
  for (const T of LMSRC) { if (Math.hypot(T.t[2] + 1870, T.t[3] - 900) > 1400) continue; const keepIdx = [];
    for (let k = 0; k < T.ni; k += 3) { const a = T.idx[k], b = T.idx[k + 1], c = T.idx[k + 2], A = T.P(a), B = T.P(b), C = T.P(c), x = (A[0] + B[0] + C[0]) / 3, z = (A[2] + B[2] + C[2]) / 3;
      if (Math.abs(x + 1870) < 420 && Math.abs(z - 900) < 320 && dLine(x, z) < 5.6) { removed++; ysTop.push(Math.max(A[1], B[1], C[1])); cr += T.col[3 * a]; cg += T.col[3 * a + 1]; cb += T.col[3 * a + 2]; cn++; } else keepIdx.push(a, b, c); }
    if (keepIdx.length !== T.ni) { T.idx = Uint32Array.from(keepIdx); T.ni = keepIdx.length; } }
  ysTop.sort((a, b) => a - b); const TOP = ysTop.length ? ysTop[Math.floor(ysTop.length * 0.97)] : sampleF(...at(LEN / 2)) + 20;
  const stone = cn ? [cr / cn, cg / cn, cb / cn] : [170, 140, 100];
  // 2) yolların kemer eksenini kestiği yerler → kemer gözleri
  const ops = [];
  for (const r of R) { if (r.bridge) continue; const full = r.w[1] / 2, P = r.pts;
    for (let i = 0; i + 1 < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1]; if (dLine((ax + bx) / 2, (az + bz) / 2) > 8) continue;
      for (let k = 0; k + 1 < L.length; k++) { const [cx, cz] = L[k], [dx, dz] = L[k + 1], rx = bx - ax, rz = bz - az, lx = dx - cx, lz = dz - cz, den = rx * lz - rz * lx; if (Math.abs(den) < 1e-6) continue;
        const t = ((cx - ax) * lz - (cz - az) * lx) / den, u = ((cx - ax) * rz - (cz - az) * rx) / den; if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
        const sin = Math.abs(den) / (Math.hypot(rx, rz) * Math.hypot(lx, lz)), sv = cum[k] + u * (cum[k + 1] - cum[k]);
        const want = Math.min(7.5, (Math.min(full, 5.5) + 0.45) / Math.max(0.5, sin)), min = Math.min(want, (Math.max(1.9, full * 0.55) + 0.5) / Math.max(0.5, sin));
        ops.push({ s: sv, a: sv - want, b: sv + want, min, road: true }); } } }
  ops.sort((p, q) => p.s - q.s);
  const open = []; for (const o of ops) { const p = open[open.length - 1]; if (!p || o.a >= p.b + 2.4) { open.push(o); continue; }
    // iki göz üst üste: araya 2,4 m'lik ayak sığıyorsa sınır orantılı paylaşılır, sığmıyorsa tek göz olur
    if (o.s - p.s >= p.min + o.min + 2.4) { const room = o.s - p.s - 2.4 - p.min - o.min, m = p.s + p.min + room * (p.min / (p.min + o.min)) + 1.2; p.b = m - 1.2; o.a = m + 1.2; open.push(o); }
    else { p.b = Math.max(p.b, o.b); p.a = Math.min(p.a, o.a); p.min = (p.b - p.a) / 2; p.s = (p.a + p.b) / 2; } }
  // 3) boş kalan yerlere düzenli gözler (ayak 2,6 m, göz ~5,6 m)
  const bays = []; let cur = 0; const fill = (a, b) => { const len = b - a; if (len < 2.2) return; const n = Math.max(0, Math.round((len - 2.6) / 8.2)); if (n === 0) return; const span = (len - 2.6 * (n + 1)) / n; for (let i = 0; i < n; i++) { const x0 = a + 2.6 + i * (span + 2.6); bays.push({ a: x0, b: x0 + span, road: false }); } };
  for (const o of open) { const a = Math.max(0, o.a), b = Math.min(LEN, o.b); if (b - a < 2) continue; fill(cur, a); bays.push({ a, b, road: true }); cur = b; } fill(cur, LEN); bays.sort((p, q) => p.a - q.a);
  // 4) geometri: gözlerin dışında dolu duvar (ayak), gözlerde kemer + üstü
  const V = [], C8 = [], hs = (i) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
  const colr = (k) => stone.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  const tri = (a, b, c, col) => { V.push(a, b, c); C8.push(col, col, col); }, quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  const W = (sv, lat, y) => { const q = at(sv, lat); return [q[0], y, q[1]]; };
  const gAt = (sv) => Math.min(sampleF(...at(sv, -TH)), sampleF(...at(sv, TH)), sampleF(...at(sv)));
  /** [s0, s1] arasında, alt sınırı yLo(s), üst sınırı yHi olan duvar dilimi (iki yüz + alt + üst) */
  const slab = (s0, s1, yLo, yHi, k, soffit = true, topFace = false) => { const n = Math.max(1, Math.ceil((s1 - s0) / 0.7));
    for (let i = 0; i < n; i++) { const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, la = yLo(a), lb = yLo(b); if (la >= yHi && lb >= yHi) continue; const ya = Math.min(la, yHi), yb = Math.min(lb, yHi);
      for (const sg of [-1, 1]) quad(W(a, sg * TH, ya), W(b, sg * TH, yb), W(b, sg * TH, yHi), W(a, sg * TH, yHi), colr(k * (sg > 0 ? 1 : 0.94)));
      if (soffit) quad(W(a, -TH, ya), W(b, -TH, yb), W(b, TH, yb), W(a, TH, ya), colr(k * 0.66));
      if (topFace) quad(W(a, -TH, yHi), W(b, -TH, yHi), W(b, TH, yHi), W(a, TH, yHi), colr(k * 0.9)); } };
  const endFace = (sv, y0, y1, k) => { if (y1 > y0) quad(W(sv, -TH, y0), W(sv, TH, y0), W(sv, TH, y1), W(sv, -TH, y1), colr(k * 0.8)); };
  let prev = 0, nRoad = 0, nBay = 0, nGap = 0;
  const solid = (a, b, i) => { if (b - a < 0.05) return; const n = Math.max(1, Math.ceil((b - a) / 6)); for (let q = 0; q < n; q++) { const s0 = a + (b - a) * q / n, s1 = a + (b - a) * (q + 1) / n, g = Math.min(gAt(s0), gAt(s1)); if (TOP - g < 0.6) continue; const k = 0.93 + 0.12 * hs(i * 7 + q); slab(s0, s1, () => g - 2.5, TOP, k, false, true); endFace(s0, g - 2.5, TOP, k); endFace(s1, g - 2.5, TOP, k); } };
  bays.forEach((B, bi) => {
    solid(prev, B.a, bi); prev = B.b;
    const c = (B.a + B.b) / 2, h = (B.b - B.a) / 2, g = Math.max(gAt(B.a), gAt(B.b), gAt(c)), H = TOP - g, k = 0.95 + 0.1 * hs(bi * 3.1);
    if (H < 2.2) { if (!B.road) { prev = B.a; } else nGap++; return; }                                 // kemer yere iniyor: göz yok (yol varsa açıklık)
    const arch = (crown, rise) => (sv) => crown - rise + rise * Math.sqrt(Math.max(0, 1 - ((sv - c) / h) ** 2));
    if (H - 1.3 < (B.road ? 4.7 : 3)) { if (B.road) { nGap++; return; } prev = B.a; return; }           // alçak yer: yol için açıklık, yoksa dolu duvar
    if (H > 15) { // iki katlı: alt kemer, kuşak, üst kemer
      const bandLo = g + H * 0.54, bandHi = bandLo + 1.3, r1 = Math.min(h, bandLo - g - (B.road ? 3.6 : 2.5)), r2 = Math.min(h, TOP - 1.4 - bandHi - 1.2);
      slab(B.a, B.b, arch(bandLo, r1), bandHi, k, true, true);
      if (r2 > 0.8) slab(B.a, B.b, arch(TOP - 1.4, r2), TOP, k, true, true); else slab(B.a, B.b, () => bandHi, TOP, k, false, true);
    } else { const r1 = Math.min(h, TOP - 1.3 - g - (B.road ? 3.6 : 2.2)); slab(B.a, B.b, arch(TOP - 1.3, r1), TOP, k, true, true); }
    if (B.road) nRoad++; else nBay++;
  });
  solid(prev, LEN, 9999);
  // 5) sahte karo olarak ekle (yol kesimi uygulanmaz: gözler zaten yola göre açıldı)
  const n = V.length, col = new Uint8Array(n * 3); for (let i = 0; i < n; i++) { col[3 * i] = C8[i][0]; col[3 * i + 1] = C8[i][1]; col[3 * i + 2] = C8[i][2]; }
  const idx = new Uint32Array(n); for (let i = 0; i < n; i++) idx[i] = i; const mid = at(LEN / 2);
  LMSRC.push({ t: [900, 0, Math.round(mid[0]), Math.round(mid[1]), n], ox: Math.round(mid[0]) - 1600, oz: Math.round(mid[1]) - 1600, pos: { length: n * 3 }, col, idx, ni: n, P: (i) => V[i], nocut: true });
  { let hm = 0; for (let q = 0; q < LEN; q += 5) hm = Math.max(hm, TOP - gAt(q)); log(`Bozdoğan Kemeri en yüksek yeri ${hm.toFixed(1)} m`); }
  log(`Bozdoğan Kemeri yeniden kuruldu: ${LEN.toFixed(0)} m, tepe ${TOP.toFixed(1)} m; haritadan ${removed} üçgen çıkarıldı, ${n / 3} üçgen eklendi; ${nRoad} yol gözü, ${nBay} düzenli göz, ${nGap} açıklık`);
}
// 15 Temmuz Şehitler Köprüsü: ekseni ve viyadük ayakları (tools/asia.mjs); köprülerin kendisi haritadan (tools/kopru.mjs)
const BOSB = buildBosphorusBridge({ bridge: EXT.bridge, R, LMSRC, sampleF, isWater, log });
// ---------- mahalle camileri ve kiliseler: kendi taban alanları üzerinde yeniden kurulur (tools/worship.mjs) ----------
const WSR = [], HISTN = [];
const inWorship = (x, z) => { for (const w of WSR) if (x >= w[0] && x <= w[2] && z >= w[1] && z <= w[3] && pip(w[4], x, z)) return true; return false; };
const KUZEY = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(HERE, 'data/osm_kuzey.json.gz')))); // tools/kuzey.py: kuzey şeridinin cami, kilise ve bina kullanımları
/** kuzeydeki cami ve kiliseler: taban alanı bilinir; kubbe ve minare ölçüsü alandan türetilir (gerçek yer, yaklaşık biçim) */
const KIB = KUZEY.ibadet.map(([t, n, r0]) => { const r = r0.map((v, i) => (i % 2 ? v : Math.round(cx_(v) * 10) / 10)), m = r.length / 2; let x = 0, z = 0, a = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; x += r[i]; z += r[i + 1]; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } x /= m; z /= m; a = Math.abs(a / 2);
  let uz = 0, ux = r[0], uy = r[1]; for (let i = 0; i < r.length; i += 2) { const d = Math.hypot(r[i] - x, r[i + 1] - z); if (d > uz) { uz = d; ux = r[i]; uy = r[i + 1]; } } const R0 = +Math.max(2.4, Math.min(8.5, Math.sqrt(a) * 0.24)).toFixed(1);
  return { t, n, x, z, r: R0, y: +(Math.max(7, Math.min(16, Math.sqrt(a) * 0.5))).toFixed(1), k: 'orth', ring: r, m: [[+(x + (ux - x) * 1.06).toFixed(1), +(z + (uy - z) * 1.06).toFixed(1), Math.round(Math.max(20, Math.min(42, 14 + Math.sqrt(a) * 0.9))), 1.1]] }; }).filter((q) => q.z < V2M.z0 + 30);
const BLDDATA = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(HERE, 'data/osm_buildings.json.gz')))); // tools/bld_extract.mjs çıktısı: tarihî yapı planları ve bina kullanımları (OpenStreetMap)
const inGrid = (x, z) => x > GX0 + 40 && z > GZ0 + 40 && x < GX0 + (NX - 1) * STEP - 40 && z < GZ0 + (NZ - 1) * STEP - 40;
{
  const v2B = [...blds.map((o) => ({ ring: o.b.p[0][0], ref: o })), ...roadDroppedB.map((ring) => ({ ring, ref: null }))];
  const res = buildWorship({ mosques: [...J(`${MAP}/mosques.json`).mosques, ...asia.mosques, ...KIB.filter((q) => q.t === 'c')].filter((m) => !CUSTOM_MOSQUES.some((c) => Math.hypot(m.x - c[0], m.z - c[1]) < 6)) /* üçü kendi planıyla kurulur (tools/three.mjs) */, churches: [...J(`${MAP}/churches.json`).churches, ...KIB.filter((q) => q.t === 'k')], oldB: [...scene.buildings, ...bjk.buildings, ...asia.buildings, ...hpasa.detail_buildings, ...KIB.map((q) => ({ p: [[q.ring]] }))], v2B, LMSRC, sampleF, R, inGrid, isWater, log });
  const keep = blds.filter((o) => !res.dropV2.has(o)); blds.length = 0; for (const o of keep) blds.push(o); /* yayma (…) 160 bin öğede yığını taşırıyor */
  // büyük camiler ve Taksim anıtı (tools/grand.mjs): mahalle camilerinden SONRA (onlar, modeli olan yapıya dokunmaz)
  const gr = process.env.NOGRAND ? { rings: [], names: [] } : buildGrand({ grand: SP.out.grand, taksim: JJ(`${MAP}/wm11_landmarks.json`).taksim_anit, palaceDome: process.env.NOHIST ? SP.out.palace.dome : null /* kubbe artık sarayla birlikte kurulur (tools/historic.mjs) */, LMSRC, sampleF, log, custom: [buildOrtakoy, buildSokullu, buildAzapkapi, buildDolmabahceCami] });
  // saraylar, kışlalar, köşkler, medreseler, hamamlar, türbeler + Yedikule, Kız Kulesi (tools/historic.mjs)
  if (!process.env.NOHIST) { const inR = (l, x, z) => l.some((g) => pip(g, x, z)); const hs = buildHistoric({ hist: BLDDATA.hist, LMSRC, sampleF, fx: EXT.fx, inGrid, isWater, taken: (ring, cx, cz) => { let n = 0; for (let q = 0; q < ring.length; q += 2) if (inR(res.rings, ring[q], ring[q + 1]) || inR(gr.rings, ring[q], ring[q + 1])) n++; return inR(res.rings, cx, cz) || inR(gr.rings, cx, cz) || n > ring.length / 4; }, log }); gr.rings.push(...hs.rings); HISTN.push(...hs.names); }
  { const keep2 = blds.filter((o) => { const r = o.b.p[0][0]; let cx = 0, cz = 0, ins = 0; for (let q = 0; q < r.length; q += 2) { cx += r[q]; cz += r[q + 1]; } cx /= r.length / 2; cz /= r.length / 2; return !gr.rings.some((g) => { if (pip(g, cx, cz)) return true; ins = 0; for (let q = 0; q < r.length; q += 2) if (pip(g, r[q], r[q + 1])) ins++; if (ins >= r.length / 4) return true; { let gx = 0, gz = 0; for (let q = 0; q < g.length; q += 2) { gx += g[q]; gz += g[q + 1]; } if (Math.hypot(gx / (g.length / 2) - cx, gz / (g.length / 2) - cz) < 7) { const ar = (e) => { let a = 0; for (let i = 0; i < e.length; i += 2) { const j = (i + 2) % e.length; a += e[i] * e[j + 1] - e[j] * e[i + 1]; } return Math.abs(a); }; const k = ar(r) / ar(g); return k > 0.7 && k < 1.4; } } /* aynı yapının sıradan kaydı (U biçimli planda orta nokta dışarıda kalır) */ return false; }); }); if (keep2.length !== blds.length) log(`  büyük camilerin taban alanında kalan ${blds.length - keep2.length} sıradan bina çıkarıldı`); blds.length = 0; blds.push(...keep2);
    const touch = []; for (const o of blds) { const r = o.b.p[0][0]; let ins = 0, cx = 0, cz = 0; for (let q = 0; q < r.length; q += 2) { cx += r[q]; cz += r[q + 1]; if (gr.rings.some((g) => pip(g, r[q], r[q + 1]))) ins++; } if (ins) touch.push([Math.round(cx / (r.length / 2)), Math.round(cz / (r.length / 2)), ins, r.length / 2]); } if (touch.length) log(`  taban alanına değen ama bırakılan binalar [x, z, içerideki köşe, köşe]: ${JSON.stringify(touch)}`); }
  for (const r of [...res.rings, ...gr.rings]) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } WSR.push([x0, z0, x1, z1, r]); }
  if (process.env.DUMP) fs.writeFileSync(`${process.env.DUMP}/wsdbg.json`, JSON.stringify(res.dbg));
  if (process.env.DUMP) fs.writeFileSync(`${process.env.DUMP}/wsextra.json`, JSON.stringify(res.extraLog));
  let LMK = null;
  { // eski haritadan kalan artıklar: havada duran yer tutucular ve yolun üstünde kalan kutu gövdeler
    let protect = []; try { protect = J(`${OUT}/meta.json`).landmarks.map((l) => [l.x, l.z]); } catch { /* ilk çalıştırma */ }
    const K = (LMK = lmClusters({ LMSRC, sampleF })), fl = dropFloating({ K, sampleF, inGrid, log }), rb = dropRoadBodies({ K, R, protect, inGrid, log }); const bx = listBoxes({ K, protect, inGrid }); if (process.env.DUMP) fs.writeFileSync(`${process.env.DUMP}/boxes.json`, JSON.stringify(bx.map(({ r, c, ...o }) => o)));
    const BR = new Map(); blds.forEach((o) => { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / 40); a <= Math.floor(x1 / 40); a++) for (let c = Math.floor(z0 / 40); c <= Math.floor(z1 / 40); c++) { const k = a * 100003 + c; (BR.get(k) || BR.set(k, []).get(k)).push(e); } });
    const inAny = (x, z) => inWorship(x, z) || (BR.get(Math.floor(x / 40) * 100003 + Math.floor(z / 40)) || []).some((e) => pip(e, x, z));
    const fill = dropStrays({ K, LMSRC, sampleF, inGrid, isWater, log, covered: (ring, cx, cz) => { let n = 0; const m = ring.length / 2; for (let i = 0; i < ring.length; i += 2) if (inAny(ring[i] * 0.7 + cx * 0.3, ring[i + 1] * 0.7 + cz * 0.3)) n++; return inAny(cx, cz) || n > m * 0.25; } });
    { // OpenStreetMap'te olup oyunda karşılığı bulunmayan binalar (Deniz Müzesi gibi): yerinde simge yapı ya da bina yoksa eklenir
      const lmAt = (x, z) => { const l = K.G.get(Math.floor(x / K.CELL) * 100003 + Math.floor(z / K.CELL)); if (!l) return false; const g = sampleF(x, z); for (let i = 0; i < l.length; i += 3) { const C = K.comps[l[i]], c = K.cl.get(C.root); if (!C.gone && !(c && c.gone) && l[i + 2] - g > 2.5) return true; } return false; }; let add = 0, area = 0;
      for (const [r0, h, u] of JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(HERE, 'data/osm_extra.json.gz'))))) { const ring = []; let cx = 0, cz = 0, a2 = 0, per = 0; for (let i = 0; i < r0.length; i += 2) { const x = EXT.fx(r0[i] / 10, r0[i + 1] / 10), z = r0[i + 1] / 10; ring.push(Math.round(x * 10) / 10, z); cx += x; cz += z; } cx /= ring.length / 2; cz /= ring.length / 2; for (let i = 0; i < ring.length; i += 2) { const j = (i + 2) % ring.length; a2 += ring[i] * ring[j + 1] - ring[j] * ring[i + 1]; per += Math.hypot(ring[j] - ring[i], ring[j + 1] - ring[i + 1]); } const A = Math.abs(a2 / 2); if (!inGrid(cx, cz) || A < 40 || (2 * A) / per < 3) continue;
        let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < ring.length; i += 2) { x0 = Math.min(x0, ring[i]); x1 = Math.max(x1, ring[i]); z0 = Math.min(z0, ring[i + 1]); z1 = Math.max(z1, ring[i + 1]); } const st = Math.max(1.5, Math.sqrt(A) / 9); let n = 0, bad = 0; for (let x = x0 + st / 2; x < x1; x += st) for (let z = z0 + st / 2; z < z1; z += st) { if (!pip(ring, x, z)) continue; n++; if (inAny(x, z) || lmAt(x, z) || isWater(x, z) || fill.some((f) => pip(f[0], x, z))) bad++; } if (!n || bad > n * 0.12) continue; if (process.env.DBGS && A > 700) console.log('EKSIK', Math.round(cx), Math.round(cz), Math.round(A), h, u); fill.push([ring, Math.min(h, 40), A, u]); add++; area += A; }
      log(`eksik binalar: ${add} bina eklendi (${Math.round(area)} m² taban)`); }
    for (const [ring, h, A] of fill) { const hs = (k) => { const v = Math.sin(ring[0] * 12.9898 + ring[1] * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); }, b = { p: [[ring]], h: +h.toFixed(1), m: 0, w: Math.floor(hs(1) * 9), r: Math.floor(hs(2) * 6), g: 0, c: 0, k: 4, hip: null }, q = obbOf(ring); if (q && A > q[5] * 0.72 && q[4] > 3 && ring.length <= 28 && h < 20) { b.k = 2; b.hip = [q[0], q[1], +q[2].toFixed(3), +q[3].toFixed(1), +q[4].toFixed(1), +Math.min(3.4, q[4] * 0.3).toFixed(1)].map((v, i) => (i < 2 ? Math.round(v * 10) / 10 : v)); }
      let mn = 1e9, mx = -1e9, cx = 0, cz = 0; for (let i = 0; i < ring.length; i += 2) { const y = sampleF(ring[i], ring[i + 1]); mn = Math.min(mn, y); mx = Math.max(mx, y); cx += ring[i]; cz += ring[i + 1]; } blds.push({ b, ek: true, cx: cx / (ring.length / 2), cz: cz / (ring.length / 2), base: mn - 0.4, eave: Math.max((mn + mx) / 2 + b.h, mx + 2.6) }); }
    if (process.env.STOPS) process.exit(0);
    K.apply();
    if (process.env.DUMP) { fs.writeFileSync(`${process.env.DUMP}/floating.json`, JSON.stringify(fl)); fs.writeFileSync(`${process.env.DUMP}/roadbodies.json`, JSON.stringify(rb)); } }
  if (process.env.DUMP) fs.writeFileSync(`${process.env.DUMP}/wsrings.json`, JSON.stringify({ rings: res.rings, bl: blds.map((o) => o.b.p[0][0]) }));
  { // ---- gece ışıkları: minare şerefeleri, büyük camilerde mahya, boğaz köprüsünün halatları ----
    const mins = [...MIN_W, ...MIN_G].map((m) => [m[0], m[1], m[2], m[3], m[4], 0]);
    // haritadan gelen hazır modellerin (Süleymaniye, Sultanahmet, Yeni Cami…) minareleri: ince, yüksek, tek parça gövdeler
    const baked = []; for (const C of LMK ? LMK.comps : []) { if (C.gone || C.hi - C.low < 22 || Math.max(C.bx1 - C.bx0, C.bz1 - C.bz0) > 7.5 || C.tris.length < 8) continue; const x = (C.bx0 + C.bx1) / 2, z = (C.bz0 + C.bz1) / 2, g = sampleF(x, z), H = C.hi; const q = baked.find((b) => Math.hypot(b[0] - x, b[1] - z) < 4); if (q) { if (H > q[2]) q[2] = H; continue; } baked.push([x, z, H, g, Math.max(C.bx1 - C.bx0, C.bz1 - C.bz0) / 2]); }
    for (const [x, z, H, g, r] of baked) { if (mins.some((m) => Math.hypot(m[0] - x, m[1] - z) < 5)) continue; const rr = Math.max(1.6, Math.min(2.6, r * 1.1)); for (const k of H > 52 ? [0.42, 0.58, 0.72] : H > 38 ? [0.5, 0.68] : [0.64]) mins.push([x, z, g + H * k, g + H, rr, 1]); }
    // mahya: aynı caminin iki yüksek minaresi arasına (22–70 m; her cami için bir tane, en yüksek çift)
    const tall = []; for (const m of mins) { const g = sampleF(m[0], m[1]); if (m[3] - g < 34) continue; const q = tall.find((t) => Math.hypot(t[0] - m[0], t[1] - m[1]) < 3); if (q) { q[2] = Math.max(q[2], m[2]); continue; } tall.push([m[0], m[1], m[2], m[3]]); }
    const pairs = []; for (let i = 0; i < tall.length; i++) for (let j = i + 1; j < tall.length; j++) { const d = Math.hypot(tall[i][0] - tall[j][0], tall[i][1] - tall[j][1]); if (d >= 22 && d <= 70) pairs.push([Math.min(tall[i][3], tall[j][3]) - d * 0.05, i, j]); }
    pairs.sort((a, b) => b[0] - a[0]); const mahya = [];
    for (const [, i, j] of pairs) { const a = tall[i], b = tall[j], cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2; if (mahya.some((m) => Math.hypot((m[0] + m[2]) / 2 - cx, (m[1] + m[3]) / 2 - cz) < 110)) continue; mahya.push([+a[0].toFixed(1), +a[1].toFixed(1), +b[0].toFixed(1), +b[1].toFixed(1), +(Math.min(a[2], b[2]) - 0.5).toFixed(1)]); }
    fs.writeFileSync(`${OUT}/nightlights.json`, JSON.stringify({ note: 'gece ışıkları. minarets: [x, z, şerefe y, yarıçap] dörtlüleri; mahya: [x1, z1, x2, z2, y]; bridge: [x, y, z] üçlüleri (15 Temmuz Şehitler Köprüsü halatları ve kuleleri; tools/kopru.mjs yazar)', minarets: mins.flatMap((m) => [+m[0].toFixed(1), +m[1].toFixed(1), +m[2].toFixed(1), +m[4].toFixed(1)]), mahya, bridge: [] }));
    log(`gece ışıkları: ${mins.length} şerefe (${baked.length} hazır model minaresi dahil), ${mahya.length} mahya`); }
}
// ---------- sıradan binalar güncel haritadan (tek kaynak) ----------
// Buraya kadarki liste (eski biçimler) yalnız cami, saray, medrese gibi yapıların taban alanını bulmaya yaradı. Oyunda görünen sıradan binalar
// istanbul3d-v2/data/b_*.bin'den gelir: taban alanı, yükseklik, çatı biçimi, duvar ve çatı rengi haritanınkiyle aynıdır.
//   k: çatı (1 kırma · 5 eteği eğimli, üstü düz: etek oyunda kurulur · 4 düz) · w, r: haritanın duvar ve çatı renk numarası · c: haritanın bayrakları
{
  const areaR = (r) => { let a = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return Math.abs(a / 2); };
  const yeni = []; let kuleN = 0; const cati = [0, 0, 0];
  for (const key of Y2M.regions) {
    const [rx, rz] = key.split('_').map(Number), ox = Y2M.x0 + rx * Y2M.reg - 200, oz = Y2M.z0 + rz * Y2M.reg - 200, buf = fs.readFileSync(`${Y2}/b_${key}.bin`), dv = new DataView(buf.buffer, buf.byteOffset, buf.length), n = dv.getUint32(0, true); let o = 4;
    for (let k = 0; k < n; k++) {
      const nv = dv.getUint8(o), fl = dv.getUint8(o + 1), wall = dv.getUint8(o + 2), roof = dv.getUint8(o + 3), h = dv.getUint16(o + 4, true) / 10, by = dv.getInt16(o + 6, true) / 10; o += 8;
      const ring = []; let cx = 0, cz = 0, g1 = -1e9; for (let i = 0; i < nv; i++) { const x = ox + dv.getUint16(o, true) * 0.04, z = oz + dv.getUint16(o + 2, true) * 0.04; o += 4; g1 = Math.max(g1, v2H(x, z)); cx += x; cz += z; ring.push(Math.round(cx_(x) * 10) / 10, Math.round(z * 10) / 10); }
      if (nv < 3) continue; cx = cx_(cx / nv); cz /= nv; if (cx < GX0 + 20 || cz < GZ0 + 20 || cx > GX0 + (NX - 1) * STEP - 20 || cz > GZ0 + (NZ - 1) * STEP - 20) continue;
      const A = areaR(ring); if (A < 6) continue;
      const kat = by - g1 > 6 ? by - g1 : 0; if (kat) kuleN++; // kaide üstündeki kule parçası: duvarı zemine kadar iner (kaidenin içinde kalır), boyu kaideyle birlikte
      const b = { p: [[ring]], h: Math.max(3, h) + kat, m: 0, e: 1, w: wall, r: roof, g: 0, c: fl, k: 4, hip: null, yeni: true, kule: kat > 0 || h >= 34 }, t = fl & 7, q = t && b.h < 34 ? obbOf(ring) : null;
      if (q && q[4] > 2.5) { const oran = A / q[5];
        if (oran > (t === 1 ? 0.7 : 0.82) && nv <= 16) { b.k = 1; b.hip = [q[0], q[1], +q[2].toFixed(3), +q[3].toFixed(1), +q[4].toFixed(1), +Math.min(t === 1 ? 4.2 : 3.4, q[4] * (t === 1 ? 0.34 : 0.3)).toFixed(1)].map((v, i) => (i < 2 ? Math.round(v * 10) / 10 : v)); cati[0]++; }
        else { b.k = 5; b.rh = +Math.min(2.8, Math.sqrt(A) * 0.2).toFixed(1); cati[1]++; } } else cati[2]++;
      yeni.push(b); } }
  // simge yapıların taban alanları: aynı yapının sıradan kaydı alınmaz (yukarıdaki kuralla aynı)
  const RC = 40, RG = new Map(); WSR.forEach((w) => { for (let a = Math.floor(w[0] / RC); a <= Math.floor(w[2] / RC); a++) for (let c = Math.floor(w[1] / RC); c <= Math.floor(w[3] / RC); c++) { const k = a * 100003 + c; (RG.get(k) || RG.set(k, []).get(k)).push(w); } });
  const yapida = (r) => { let cx = 0, cz = 0; for (let q = 0; q < r.length; q += 2) { cx += r[q]; cz += r[q + 1]; } cx /= r.length / 2; cz /= r.length / 2;
    for (const w of RG.get(Math.floor(cx / RC) * 100003 + Math.floor(cz / RC)) || []) { const g = w[4]; if (pip(g, cx, cz)) return true; let ins = 0; for (let q = 0; q < r.length; q += 2) if (pip(g, r[q], r[q + 1])) ins++; if (ins >= r.length / 4) return true;
      let gx = 0, gz = 0; for (let q = 0; q < g.length; q += 2) { gx += g[q]; gz += g[q + 1]; } if (Math.hypot(gx / (g.length / 2) - cx, gz / (g.length / 2) - cz) < 7) { const k = areaR(r) / areaR(g); if (k > 0.7 && k < 1.4) return true; } } return false; };
  const once = blds.length, ekler = blds.filter((o) => o.ek); blds.length = 0; roadDroppedB.length = 0; roadDropO.length = 0; dropped = hidden = roadHit = roadArea = seaDrop = wallDrop = plazaDrop = 0;
  const kalan = yeni.filter((b) => !yapida(b.p[0][0])); elekle(kalan);
  // OpenStreetMap'te olup haritada da karşılığı bulunmayan binalar (yukarıda bulunanlardan) kalır
  const BG = new Map(); for (const o of blds) { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / RC); a <= Math.floor(x1 / RC); a++) for (let c = Math.floor(z0 / RC); c <= Math.floor(z1 / RC); c++) { const k = a * 100003 + c; (BG.get(k) || BG.set(k, []).get(k)).push(e); } }
  const dolu = (x, z) => (BG.get(Math.floor(x / RC) * 100003 + Math.floor(z / RC)) || []).some((e) => pip(e, x, z)); let ekN = 0;
  for (const o of ekler) { const e = o.b.p[0][0]; let n = 0; for (let i = 0; i < e.length; i += 2) if (dolu(e[i] * 0.7 + o.cx * 0.3, e[i + 1] * 0.7 + o.cz * 0.3)) n++; if (n || dolu(o.cx, o.cz)) continue; const hs = (k) => { const v = Math.sin(e[0] * 12.9898 + e[1] * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); }; o.b.w = Math.floor(hs(1) * 9); o.b.r = o.b.hip ? Math.floor(hs(2) * 6) : 7 + Math.floor(hs(2) * 4); o.b.c = Math.floor(hs(3) * 8) << 4; o.b.k = o.b.hip ? 1 : 4; blds.push(o); ekN++; }
  log(`sıradan binalar güncel haritadan: ${blds.length} bina (eski listede ${once}; haritada ${yeni.length}, simge yapı yerinde ${yeni.length - kalan.length}, gizleme ${hidden + dropped}, yol ortasında ${roadHit}, denizde ${seaDrop}, sur parçası ${wallDrop}, meydanda ${plazaDrop}, OSM'den ${ekN}); çatı: kırma ${cati[0]}, etekli ${cati[1]}, düz ${cati[2]}; kaide üstü kule ${kuleN}`);
}
const LMOCC0 = new Uint8Array(LMW * LMH);
// yapının o noktadaki tepe yüksekliği (zeminden, 0,25 m adım; 2 m'lik ızgara): geniş yolun üstünden geçen yüksek yapıyı (su kemeri) ayırt etmek için
const LTW = Math.ceil(LMW / 2), LTH = Math.ceil(LMH / 2), LMTOP = new Uint8Array(LTW * LTH);
const lmTopFill = (A, B, C) => { const e = Math.max(Math.hypot(A[0] - B[0], A[2] - B[2]), Math.hypot(B[0] - C[0], B[2] - C[2]), Math.hypot(C[0] - A[0], C[2] - A[2])), n = Math.max(1, Math.ceil(e / 1.5));
  for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const a = u / n, b = v / n, c = 1 - a - b, x = A[0] * a + B[0] * b + C[0] * c, z = A[2] * a + B[2] * b + C[2] * c, i = Math.floor((x - GX0) / 2), j = Math.floor((z - GZ0) / 2); if (i < 0 || j < 0 || i >= LTW || j >= LTH) continue; const h = Math.max(0, Math.min(255, Math.round((A[1] * a + B[1] * b + C[1] * c - sampleF(x, z)) * 4))); if (h > LMTOP[j * LTW + i]) LMTOP[j * LTW + i] = h; } };
const lmTop = (x, z) => { const i = Math.floor((x - GX0) / 2), j = Math.floor((z - GZ0) / 2); let m = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const ii = i + a, jj = j + b; if (ii >= 0 && jj >= 0 && ii < LTW && jj < LTH && LMTOP[jj * LTW + ii] > m) m = LMTOP[jj * LTW + ii]; } return m / 4; };
for (const T of LMSRC) for (let k = 0; k < T.ni; k += 3) { const A = T.P(T.idx[k]), B = T.P(T.idx[k + 1]), C = T.P(T.idx[k + 2]); lmOccFill(LMOCC0, A, B, C); lmTopFill(A, B, C); }
log(`simge yapılar okundu: ${LMSRC.length} karo, ${LMSRC.reduce((a, T) => a + T.ni / 3, 0)} üçgen`);

// ---------- yol genişliği: binalar arasındaki gerçek boşluğa göre daralt ----------
// Veri genişliği dar sokaklarda gerçek aralıktan fazla; binalar yola taşıyordu. Her yol noktasında en yakın duvara uzaklık ölçülür.
{
  const EC = 20, EH = new Map();
  const areaOf = (r) => { let a = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return Math.abs(a / 2); };
  blds.forEach((o, bi) => { o.area = areaOf(o.b.p[0][0]); for (const poly of o.b.p) for (const r of poly) for (let i = 0; i < r.length; i += 2) {
    const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1];
    for (let a = Math.floor(Math.min(ax, bx) / EC); a <= Math.floor(Math.max(ax, bx) / EC); a++) for (let c = Math.floor(Math.min(az, bz) / EC); c <= Math.floor(Math.max(az, bz) / EC); c++) { const k = `${a},${c}`; (EH.get(k) || EH.set(k, []).get(k)).push(bi, ax, az, bx, bz); }
  } });
  // simge yapıların kenarları da (bina sırası -1 ile) aynı tabloya girer
  let lmE = 0; lmEdges(LMOCC0, (ax, az, bx, bz) => { lmE++; for (let a = Math.floor(Math.min(ax, bx) / EC); a <= Math.floor(Math.max(ax, bx) / EC); a++) for (let c = Math.floor(Math.min(az, bz) / EC); c <= Math.floor(Math.max(az, bz) / EC); c++) { const k = `${a},${c}`; (EH.get(k) || EH.set(k, []).get(k)).push(-1, ax, az, bx, bz); } });
  const dseg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
  const kill = new Set();
  const clearance = (x, z, max, onNear) => {
    let d = max;
    for (let a = Math.floor((x - max) / EC); a <= Math.floor((x + max) / EC); a++) for (let c = Math.floor((z - max) / EC); c <= Math.floor((z + max) / EC); c++) {
      const l = EH.get(`${a},${c}`); if (!l) continue;
      for (let i = 0; i < l.length; i += 5) { if (l[i] < 0 || kill.has(l[i])) continue; const q = dseg(x, z, l[i + 1], l[i + 2], l[i + 3], l[i + 4]); if (q < d) d = q; if (onNear && q < 1.2) onNear(l[i]); }
    }
    return d;
  };
  /** yalnız simge yapılara uzaklık */
  const clearLm = (x, z, max) => {
    let d = max;
    for (let a = Math.floor((x - max) / EC); a <= Math.floor((x + max) / EC); a++) for (let c = Math.floor((z - max) / EC); c <= Math.floor((z + max) / EC); c++) {
      const l = EH.get(`${a},${c}`); if (!l) continue;
      for (let i = 0; i < l.length; i += 5) { if (l[i] >= 0) continue; const q = dseg(x, z, l[i + 1], l[i + 2], l[i + 3], l[i + 4]); if (q < d) d = q; }
    }
    return d;
  };
  // 0a) servis yolları (kod 8) binanın içine giriyorsa orada biter: garaj / avlu girişleri. Yolun binanın içinde kalan kısmı atılır.
  let trimmedWays = 0, trimmedM = 0;
  { const BHt = new Map(), BT = 50; blds.forEach((o, bi) => { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / BT); a <= Math.floor(x1 / BT); a++) for (let c = Math.floor(z0 / BT); c <= Math.floor(z1 / BT); c++) { const k = a * 100003 + c; let l = BHt.get(k); if (!l) { l = []; BHt.set(k, l); } l.push(bi); } });
    const inB = (x, z) => { if (inWorship(x, z)) return true; const l = BHt.get(Math.floor(x / BT) * 100003 + Math.floor(z / BT)); if (!l) return false; for (const bi of l) if (pip(blds[bi].b.p[0][0], x, z)) return true; return false; };
    const out = [];
    for (const r of R) { if (r.bridge || r.w[0] !== 8) { out.push(r); continue; }
      const P = r.pts, n = P.length, ins = P.map(([x, z]) => inB(x, z)); if (!ins.some(Boolean)) { out.push(r); continue; }
      trimmedWays++; let a = -1;
      const flush = (b) => { if (a < 0) return; let L = 0; for (let i = a + 1; i <= b; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (b > a && L >= 8) { const on = [], ok = []; r.on.forEach((idx, q) => { if (idx >= a && idx <= b) { on.push(idx - a); ok.push(r.ok[q]); } }); out.push({ w: r.w, pts: P.slice(a, b + 1), h: r.h.slice(a, b + 1), bridge: false, on, ok }); } else trimmedM += L; a = -1; };
      for (let i = 0; i < n; i++) { if (ins[i]) { if (a >= 0) flush(i - 1); trimmedM += i ? Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) : 0; } else if (a < 0) a = i; } flush(n - 1); }
    R.length = 0; R.push(...out); }
  // koşut komşu yollar (bölünmüş yolun iki yönü gibi): eksenler kaydırılırken birbirinin üstüne binmesin diye
  const PSC = 20, PSH = new Map(); R.forEach((r, ri) => { if (r.bridge) return; for (let i = 0; i + 1 < r.pts.length; i++) { const k = Math.floor((r.pts[i][0] + r.pts[i + 1][0]) / 2 / PSC) * 100003 + Math.floor((r.pts[i][1] + r.pts[i + 1][1]) / 2 / PSC); let l = PSH.get(k); if (!l) { l = []; PSH.set(k, l); } l.push(ri, r.pts[i][0], r.pts[i][1], r.pts[i + 1][0], r.pts[i + 1][1]); } });
  /** (x,z) noktasında, teğeti (tx,tz) olan yola koşut giden başka yolların yanal uzaklığı: [solda en yakın, sağda en yakın] (yoksa 99) */
  const partners = (ri, x, z, tx, tz) => { let pl = 99, pr = 99; const nx = -tz, nz = tx;
    for (let a = Math.floor((x - 12) / PSC); a <= Math.floor((x + 12) / PSC); a++) for (let c = Math.floor((z - 12) / PSC); c <= Math.floor((z + 12) / PSC); c++) { const l = PSH.get(a * 100003 + c); if (!l) continue;
      for (let q = 0; q < l.length; q += 5) { if (l[q] === ri) continue; const ax = l[q + 1], az = l[q + 2], dx = l[q + 3] - ax, dz = l[q + 4] - az, dl = Math.hypot(dx, dz) || 1; if (Math.abs((dx * tx + dz * tz) / dl) < 0.92) continue;
        const t = ((x - ax) * dx + (z - az) * dz) / (dl * dl); if (t < -0.15 || t > 1.15) continue; const lat = (ax + dx * t - x) * nx + (az + dz * t - z) * nz; if (Math.abs(lat) < 0.4 || Math.abs(lat) > 10) continue; if (lat > 0) pl = Math.min(pl, lat); else pr = Math.min(pr, -lat); } }
    return [pl, pr]; };
  // 0a2) büyük bina kalır: ara sokak (kod 6, 7) büyük bir binanın kenarından içeri giriyorsa sokak binanın dışına itilir (en çok 7 m).
  //      Daha derinden geçiyorsa bina, sokağın geçtiği dar şerit kadar kesilir (adım 2c). Ana yollar itilmez.
  const bigDrop = [], MINOR = (r) => r.w[0] === 6 || r.w[0] === 7, laneHalf = (r) => (r.w[0] === 7 ? 1.5 : 2.1);
  for (const b of roadDropO) { const area = areaOf(b.p[0][0]); if (area >= 300) bigDrop.push({ b, area }); }
  let bigPush = 0;
  { const BT = 60, BG = new Map(), L = []; const add = (ring, bi) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < ring.length; i += 2) { x0 = Math.min(x0, ring[i]); x1 = Math.max(x1, ring[i]); z0 = Math.min(z0, ring[i + 1]); z1 = Math.max(z1, ring[i + 1]); } const id = L.length; L.push(ring); for (let a = Math.floor(x0 / BT); a <= Math.floor(x1 / BT); a++) for (let c = Math.floor(z0 / BT); c <= Math.floor(z1 / BT); c++) { const k = a * 100003 + c; (BG.get(k) || BG.set(k, []).get(k)).push(id); } void bi; };
    blds.forEach((o, bi) => { if (o.area >= 300) add(o.b.p[0][0], bi); }); for (const o of bigDrop) add(o.b.p[0][0], -1);
    const at = (x, z) => { const l = BG.get(Math.floor(x / BT) * 100003 + Math.floor(z / BT)); if (l) for (const id of l) if (pip(L[id], x, z)) return id; return -1; };
    const exit = (ring, x, z, nx, nz) => { let far = 0; for (let i = 0; i < ring.length; i += 2) { const j = (i + 2) % ring.length, ax = ring[i] - x, az = ring[i + 1] - z, dx = ring[j] - ring[i], dz = ring[j + 1] - ring[i + 1], det = nx * -dz + nz * dx; if (Math.abs(det) < 1e-9) continue; const t = (ax * -dz + az * dx) / det, u = (nx * az - nz * ax) / det; if (t > 0 && u >= -0.001 && u <= 1.001) far = Math.max(far, t); } return far; };
    for (const r of R) { if (r.bridge || !MINOR(r)) continue; const P = r.pts, n = P.length; if (n < 3) continue; const ids = P.map(([x, z]) => at(x, z)); if (ids.every((v) => v < 0)) continue;
      const N = P.map((_, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l]; });
      const S = [0]; for (let i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      const push = new Array(n).fill(0); let any = false;
      for (let i = 0; i < n; i++) { if (ids[i] < 0) continue; let e = i; while (e + 1 < n && ids[e + 1] === ids[i]) e++; let mL = 0, mR = 0; const dl = [], dr = []; for (let k = i; k <= e; k++) { const a = exit(L[ids[i]], ...P[k], ...N[k]), b = exit(L[ids[i]], ...P[k], -N[k][0], -N[k][1]); dl.push(a); dr.push(b); mL = Math.max(mL, a); mR = Math.max(mR, b); }
        const sg = mL <= mR ? 1 : -1, m = Math.min(mL, mR), D = sg > 0 ? dl : dr, off = laneHalf(r) + 0.3; if (m <= 7) { let bad = false; for (let k = i; k <= e; k++) { const v = sg * (D[k - i] + off), q = at(P[k][0] + N[k][0] * v, P[k][1] + N[k][1] * v); if (q >= 0 && q !== ids[i]) bad = true; } if (!bad) { for (let k = i; k <= e; k++) push[k] = sg * (D[k - i] + off); any = true; } } i = e; }
      if (!any) continue; bigPush++; r.moved = true; const sh = push.slice();
      for (let i = 0; i < n; i++) if (push[i]) for (let j = 0; j < n; j++) { if (push[j]) continue; const w = Math.max(0, 1 - Math.abs(S[j] - S[i]) / 12), v = push[i] * w * w * (3 - 2 * w); if (Math.abs(v) > Math.abs(sh[j])) sh[j] = v; }
      for (let j = 0; j < n; j++) if (Math.abs(sh[j]) > 0.05) P[j] = [P[j][0] + N[j][0] * sh[j], P[j][1] + N[j][1] * sh[j]]; } }
  // 0) yol eksenini iki yandaki duvarların ortasına kaydır (OSM ekseni ile bina çizimi çoğu dar sokakta 1-2 m kaçık)
  let shifted = 0;
  for (let ri = 0; ri < R.length; ri++) { const r = R[ri];
    if (r.bridge) continue; const P = r.pts, n = P.length, full = r.w[1] / 2, C = full + 1.5; if (n < 4) continue;
    for (let pass = 0; pass < 2; pass++) {
      const sh = new Array(n).fill(0), N = new Array(n);
      for (let i = 0; i < n; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = -tz, nz = tx; N[i] = [nx, nz];
        let dL = C, dR = C; const [x, z] = P[i], rad = C + 1;
        for (let ca = Math.floor((x - rad) / EC); ca <= Math.floor((x + rad) / EC); ca++) for (let cc = Math.floor((z - rad) / EC); cc <= Math.floor((z + rad) / EC); cc++) {
          const L = EH.get(`${ca},${cc}`); if (!L) continue;
          for (let k = 0; k < L.length; k += 5) {
            const ax = L[k + 1], az = L[k + 2], dx = L[k + 3] - ax, dz = L[k + 4] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9)));
            const vx = ax + dx * t - x, vz = az + dz * t - z, al = vx * tx + vz * tz; if (Math.abs(al) > 2.5) continue; const lat = vx * nx + vz * nz;
            if (lat > 0) dL = Math.min(dL, lat); else dR = Math.min(dR, -lat);
          }
        }
        if (Math.min(dL, dR) < full + 0.3) { let v = Math.max(-2.5, Math.min(2.5, (dL - dR) / 2)); if (pass === 0) { const [pl, pr] = partners(ri, x, z, tx, tz); if (v > 0 && pl < 99) v = Math.min(v, pl * 0.12); else if (v < 0 && pr < 99) v = Math.max(v, -pr * 0.12); r.pl = r.pl || []; r.pl[i] = [pl, pr]; } else if (r.pl && r.pl[i]) { const [pl, pr] = r.pl[i]; if (v > 0 && pl < 99) v = Math.min(v, pl * 0.05); else if (v < 0 && pr < 99) v = Math.max(v, -pr * 0.05); } sh[i] = v; }
      }
      let any = false;
      for (let it = 0; it < 8; it++) { const c = sh.slice(); for (let i = 1; i < n - 1; i++) sh[i] = (c[i - 1] + 2 * c[i] + c[i + 1]) / 4; } // yumuşak kayma: eksen dalgalanmasın
      for (let i = 0; i < n; i++) { const v = sh[i]; if (Math.abs(v) > 0.15) { P[i] = [P[i][0] + N[i][0] * v, P[i][1] + N[i][1] * v]; any = true; } } // uçlar da kayar: kavşakta ortak düğüme 0c çeker
      if (any && pass === 0) { shifted++; r.moved = true; }
    }
  }
  // 0b) simge yapıyı yalnız bir yandan sıyıran yol (köşe tıraşı): ekseni karşı tarafa, orada yer varsa, yerel olarak it.
  //     Böylece yapı kesilmez, yol onun yanından geçer. İki yandan da sıkışan ya da yapının içinden geçen yol geçit olarak kalır.
  let pushed = 0;
  for (let ri = 0; ri < R.length; ri++) { const r = R[ri];
    if (r.bridge) continue; const P = r.pts, n = P.length, full = r.w[1] / 2; if (n < 2) continue;
    const minHalf = r.w[0] === 7 || r.w[0] === 8 ? 0.9 : 1.2, lmFloor = r.w[0] >= 6 ? 1.05 : Math.max(1.6, full * 0.55), C = full + 2;
    const push = new Array(n).fill(0), N = new Array(n), S = [0]; for (let i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    let any = false;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = -tz, nz = tx; N[i] = [nx, nz];
      let lmL = C, lmR = C, allL = C + 3, allR = C + 3; const [x, z] = P[i], rad = C + 4;
      for (let ca = Math.floor((x - rad) / EC); ca <= Math.floor((x + rad) / EC); ca++) for (let cc = Math.floor((z - rad) / EC); cc <= Math.floor((z + rad) / EC); cc++) {
        const L = EH.get(`${ca},${cc}`); if (!L) continue;
        for (let k = 0; k < L.length; k += 5) {
          const ax = L[k + 1], az = L[k + 2], dx = L[k + 3] - ax, dz = L[k + 4] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9)));
          const vx = ax + dx * t - x, vz = az + dz * t - z, al = vx * tx + vz * tz; if (Math.abs(al) > 3) continue; const lat = vx * nx + vz * nz;
          if (lat > 0) { allL = Math.min(allL, lat); if (L[k] < 0) lmL = Math.min(lmL, lat); } else { allR = Math.min(allR, -lat); if (L[k] < 0) lmR = Math.min(lmR, -lat); }
        }
      }
      { const [pl, pr] = partners(ri, x, z, tx, tz); if (pl < 99) allL = Math.min(allL, minHalf + 0.4 + pl * 0.12); if (pr < 99) allR = Math.min(allR, minHalf + 0.4 + pr * 0.12); }
      const need = (d) => lmFloor + 0.5 - d;
      if (lmL < lmFloor && lmR >= lmFloor + 0.5 && lmL > 0.05) { const room = allR - (minHalf + 0.4); const v = Math.min(need(lmL), room, 3); if (v > 0.2) { push[i] = -v; any = true; } }
      else if (lmR < lmFloor && lmL >= lmFloor + 0.5 && lmR > 0.05) { const room = allL - (minHalf + 0.4); const v = Math.min(need(lmR), room, 3); if (v > 0.2) { push[i] = v; any = true; } }
    }
    if (!any) continue;
    // yumuşak tümsek: her itme çevresine 8 m'de sönerek yayılır (en büyüğü geçerli)
    const sh = new Array(n).fill(0);
    for (let i = 0; i < n; i++) if (push[i]) for (let j = 0; j < n; j++) { const w = Math.max(0, 1 - Math.abs(S[j] - S[i]) / 8); const v = push[i] * (w * w * (3 - 2 * w)); if (Math.abs(v) > Math.abs(sh[j])) sh[j] = v; }
    for (let j = 0; j < n; j++) { if (Math.abs(sh[j]) > 0.05) P[j] = [P[j][0] + N[j][0] * sh[j], P[j][1] + N[j][1] * sh[j]]; }
    pushed++; r.moved = true;
  }
  // 0c) kavşak düğümleri. Kaynak veride bir sokağın ucu çoğu yerde ana yolun ARA noktasına bağlanır (ana yol orada bölünmemiştir),
  //     iki yol da ara noktalarından kesişebilir. Yukarıdaki kaydırmalar ana yolun o noktasını yerinden oynatır, sokağın ucu eski yerinde kalır.
  //     Burada her düğümde bütün yollar tek noktaya çekilir (baskın yol: sınıfı en yüksek geçen yol); ayırma işlemi adım 2'den sonra yapılır.
  const NODE = new Map(), cutAtIdx = new Map(); let snapped = 0, snapMax = 0, defold = 0;
  { for (const r of R) r.on.forEach((idx, q) => { let l = NODE.get(r.ok[q]); if (!l) { l = []; NODE.set(r.ok[q], l); } l.push([r, idx]); });
    const jn = new Map(); // yol → kavşak nokta sıraları (komşu kavşağı oynatmamak için)
    for (const inc of NODE.values()) { if (new Set(inc.map(([r]) => r)).size < 2) continue; for (const [r, i] of inc) { let l = jn.get(r); if (!l) { l = []; jn.set(r, l); } l.push(i); } }
    for (const l of jn.values()) l.sort((a, b) => a - b);
    const blend = (r, i, dx, dz) => { const P = r.pts, n = P.length, J = jn.get(r) || [];
      for (const dir of [-1, 1]) { let lim = 14, s = 0; { let q = 0; for (let k = i + dir; k >= 0 && k < n; k += dir) { q += Math.hypot(P[k][0] - P[k - dir][0], P[k][1] - P[k - dir][1]); if (J.includes(k)) { lim = Math.min(lim, q); break; } if (q > 14) break; } }
        for (let k = i + dir; k >= 0 && k < n; k += dir) { s += Math.hypot(P[k][0] - P[k - dir][0], P[k][1] - P[k - dir][1]); if (s >= lim) break; const t = 1 - s / lim, wgt = t * t * (3 - 2 * t); P[k] = [P[k][0] + dx * wgt, P[k][1] + dz * wgt]; } }
      P[i] = [P[i][0] + dx, P[i][1] + dz]; r.moved = true; };
    const rank = ([r, i]) => (r.w[0] === 9 ? 3.5 : r.w[0]) * 100 - r.w[1] + (i > 0 && i < r.pts.length - 1 ? 0 : 0.5); // sınıf, sonra genişlik, sonra geçen yol uçtan önce
    for (const inc of NODE.values()) { if (new Set(inc.map(([r]) => r)).size < 2) continue;
      const ord = inc.slice().sort((a, b) => rank(a) - rank(b)), [dr, di] = ord[0], T = dr.pts[di];
      for (const [r, i] of inc) { if (r === dr && i === di) continue; const dx = T[0] - r.pts[i][0], dz = T[1] - r.pts[i][1], d = Math.hypot(dx, dz); if (d > 0.02) { blend(r, i, dx, dz); snapped++; snapMax = Math.max(snapMax, d); } }
      for (const [r, i] of inc) if (i > 0 && i < r.pts.length - 1) { let l = cutAtIdx.get(r); if (!l) { l = new Set(); cutAtIdx.set(r, l); } l.add(i); } }
    // katlanma temizliği: kaydırma ve düğüme çekme, kısa parçalarda ekseni geri kıvırabilir (kavşak dibinde kanca, 2-3 m'lik zikzak).
    // Kavşak düğümü olmayan, keskin dönüşlü ve kısa kenarlı ara noktalar atılır.
    for (const r of R) { if (r.bridge) continue; const J = new Set(jn.get(r) || []); let P = r.pts, idx = P.map((_, i) => i), ch = false;
      for (let guard = 0; guard < 60; guard++) { let hit = -1; const n = P.length; if (n <= 2) break;
        for (let i = 1; i + 1 < n && hit < 0; i++) { const ax = P[i][0] - P[i - 1][0], az = P[i][1] - P[i - 1][1], bx = P[i + 1][0] - P[i][0], bz = P[i + 1][1] - P[i][1], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
          const turn = la < 0.05 || lb < 0.05 ? 180 : Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) * 180 / Math.PI; if (turn < 62 || Math.min(la, lb) > 3.6) continue;
          // atılacak nokta: kendisi (kavşak değilse), değilse kısa kenarın öbür ucu
          if (!J.has(idx[i])) hit = i; else if (la <= lb && i - 1 > 0 && !J.has(idx[i - 1])) hit = i - 1; else if (i + 1 < n - 1 && !J.has(idx[i + 1])) hit = i + 1; }
        if (hit < 0) break; P = P.filter((_, k) => k !== hit); idx = idx.filter((_, k) => k !== hit); ch = true; }
      if (!ch) continue; defold++; const map = new Map(idx.map((o, k) => [o, k])); r.pts = P; r.h = idx.map((o) => r.h[o]); r.moved = true;
      const cs = cutAtIdx.get(r); if (cs) cutAtIdx.set(r, new Set([...cs].filter((o) => map.has(o)).map((o) => map.get(o)))); }
  }
  // 1) araç yolunun tam üstündeki küçük binalar çıkarılır (araba geçemez)
  const cand = new Set();
  for (const r of R) { if (r.bridge || r.w[0] === 7 || r.w[0] === 8) continue; for (const [x, z] of r.pts) clearance(x, z, 2, (bi) => cand.add(bi)); }
  // yaşam sokakları (kod 7): yalnız ekseni tam içinden geçen küçük binalar çıkar (dibinden geçtiği bina kalır)
  { const BHk = new Map(), BT = 50; blds.forEach((o, bi) => { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / BT); a <= Math.floor(x1 / BT); a++) for (let c = Math.floor(z0 / BT); c <= Math.floor(z1 / BT); c++) { const k = a * 100003 + c; let l = BHk.get(k); if (!l) { l = []; BHk.set(k, l); } l.push(bi); } });
    for (const r of R) { if (r.bridge || r.w[0] !== 7) continue; for (const [x, z] of r.pts) { const l = BHk.get(Math.floor(x / BT) * 100003 + Math.floor(z / BT)); if (!l) continue; for (const bi of l) if (pip(blds[bi].b.p[0][0], x, z)) cand.add(bi); } } }
  for (const bi of cand) kill.add(bi);
  if (process.env.DUMPK) fs.writeFileSync(process.env.DUMPK, JSON.stringify([...cand].map((bi) => blds[bi].b.p[0][0].map((v) => Math.round(v * 10) / 10))));
  // 2) kalan binalara göre nokta nokta yarı genişlik
  let narrowed = 0, tight = 0, lmNarrow = 0, lmCross = 0;
  const narrowAll = () => { narrowed = 0; tight = 0; lmNarrow = 0; lmCross = 0;
  for (const r of R) {
    const full = r.w[1] / 2; if (r.bridge) continue;
    const minHalf = r.w[0] === 7 || r.w[0] === 8 ? 0.9 : 1.2;
    // simge yapı (sur, cami duvarı…): yol yanından geçiyorsa ona göre daralır; yolun ortasına kadar giriyorsa orası bir geçittir, yapı orada açılır
    const lmFloor = r.w[0] >= 6 ? 1.05 : Math.max(1.6, full * 0.55); r.cross = null; // dar sokak yapının yanından sıkışarak geçer; ana yol en çok yarıya kadar daralır
    const raw = r.pts.map(([x, z], i) => { let d = clearance(x, z, full + 0.3, null) - 0.3; const dl = clearLm(x, z, full + 0.3) - 0.3; if (dl < d) { if (dl >= lmFloor) { d = dl; lmNarrow++; } else { lmCross++; (r.cross || (r.cross = new Set())).add(i); } } if (d < minHalf) tight++; return Math.max(minHalf, Math.min(full, d)); });
    // kenar dalgalanmasın: önce ±2 nokta en küçük, sonra yumuşat, sonra yine ölçülen boşluğu aşma
    const nn = raw.length, mn = raw.map((_, i) => { let m = 1e9; for (let k = Math.max(0, i - 3); k <= Math.min(nn - 1, i + 3); k++) m = Math.min(m, raw[k]); return m; });
    const hw = mn.slice(); for (let it = 0; it < 6; it++) { const c = hw.slice(); for (let i = 1; i < nn - 1; i++) hw[i] = (c[i - 1] + 2 * c[i] + c[i + 1]) / 4; }
    for (let i = 0; i < nn; i++) hw[i] = Math.min(hw[i], raw[i]);
    if (hw.some((v) => v < full - 0.05)) { r.hw = hw; narrowed++; } else if (r.moved) r.hw = hw;
  } };
  narrowAll();
  // 2b) daraltmadan sonra bile sürülen yolun içine giren bina (yol ekseni binanın içinden ya da dibinden geçiyor, yol en dar hâline
  //     inmiş): 3000 m²'den küçükse çıkarılır, yollar yeniden daraltılır (kalan bina yine yolu daraltır)
  let overlapKill = 0;
  { const C = 20, SG2 = new Map(), DRV2 = new Set([1, 2, 3, 4, 5, 6, 7, 9]);
    R.forEach((r) => { if (r.bridge || !DRV2.has(r.w[0])) return; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], hwv = Math.min(r.hw ? r.hw[i] : r.w[1] / 2, r.hw ? r.hw[i + 1] : r.w[1] / 2);
      for (let a = Math.floor((Math.min(ax, bx) - 8) / C); a <= Math.floor((Math.max(ax, bx) + 8) / C); a++) for (let c = Math.floor((Math.min(az, bz) - 8) / C); c <= Math.floor((Math.max(az, bz) + 8) / C); c++) { const k = a * 100003 + c; (SG2.get(k) || SG2.set(k, []).get(k)).push(ax, az, bx, bz, hwv); } } });
    blds.forEach((o, bi) => { if (kill.has(bi)) return; const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); }
      let hit = 0;
      for (let x = x0 + 0.4; x <= x1 && hit < 2; x += 1.5) for (let z = z0 + 0.4; z <= z1 && hit < 2; z += 1.5) { if (!pip(e, x, z)) continue; const l = SG2.get(Math.floor(x / C) * 100003 + Math.floor(z / C)); if (!l) continue;
        for (let q = 0; q < l.length; q += 5) { if (dseg(x, z, l[q], l[q + 1], l[q + 2], l[q + 3]) < l[q + 4] - 0.5) { hit++; break; } } }
      if (hit >= 2) { kill.add(bi); overlapKill++; } });
    if (overlapKill) narrowAll(); }
  // 2c) yola taşan binalar silinmez, taşan yerinden kesilir: yolun (daraltılmış) şeridi binanın tabanından çıkarılır, işe yarar parça kalırsa
  //     bina o hâliyle geri konur. Ana yolda şerit yolun tam genişliği, ara sokakta dar şerittir (bina kalsın, sokak daralsın).
  let clipKept = 0, clipGone = 0, clipParts = 0; const goneL = [];
  { const C = 30, SG = new Map(); R.forEach((r) => { if (r.bridge || r.w[0] === 8) return; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; const mn = MINOR(r) ? laneHalf(r) : 99, ha = Math.min(mn, r.hw ? r.hw[i] : r.w[1] / 2) + 0.32, hb = Math.min(mn, r.hw ? r.hw[i + 1] : r.w[1] / 2) + 0.32; const e = [ax, az, bx, bz, ha, hb];
      for (let a = Math.floor((Math.min(ax, bx) - 9) / C); a <= Math.floor((Math.max(ax, bx) + 9) / C); a++) for (let c = Math.floor((Math.min(az, bz) - 9) / C); c <= Math.floor((Math.max(az, bz) + 9) / C); c++) { const k = a * 100003 + c; (SG.get(k) || SG.set(k, []).get(k)).push(e); } } });
    const capsule = ([ax, az, bx, bz, ha, hb]) => { const L = Math.hypot(bx - ax, bz - az) || 1e-6, a0 = Math.atan2(bz - az, bx - ax), o = []; for (let k = 0; k <= 4; k++) { const a = a0 + Math.PI / 2 + (Math.PI * k) / 4; o.push([ax + Math.cos(a) * ha, az + Math.sin(a) * ha]); } for (let k = 0; k <= 4; k++) { const a = a0 - Math.PI / 2 + (Math.PI * k) / 4; o.push([bx + Math.cos(a) * hb, bz + Math.sin(a) * hb]); } void L; o.push(o[0]); return [o]; };
    const simp = (r) => { let o = r.slice(0, -1); for (let g = 0; g < 80 && o.length > 3; g++) { let bi = -1, bd = 0.22; for (let i = 0; i < o.length; i++) { const a = o[(i + o.length - 1) % o.length], b = o[(i + 1) % o.length], d = dseg(o[i][0], o[i][1], a[0], a[1], b[0], b[1]); if (d < bd) { bd = d; bi = i; } } if (bi < 0) break; o.splice(bi, 1); } return o.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]); };
    const per = (r) => { let l = 0; for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length; l += Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]); } return l; };
    const redo = [...[...kill].map((bi) => blds[bi].b), ...roadDropO.filter((b) => { const e = b.p[0][0]; let cx = 0, cz = 0, n = 0; for (let i = 0; i < e.length; i += 2) { cx += e[i]; cz += e[i + 1]; if (inWorship(e[i], e[i + 1])) n++; } return !inWorship(cx / (e.length / 2), cz / (e.length / 2)) && n < e.length / 8; })];
    for (const b of redo) { const A0 = b.p.reduce((a, poly) => a + areaOf(poly[0]), 0); let P = b.p.map((poly) => poly.map((r) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); o.push(o[0]); return o; })); const cut = new Set();
      for (const poly of b.p) { const r = poly[0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); } for (let a = Math.floor(x0 / C); a <= Math.floor(x1 / C); a++) for (let c = Math.floor(z0 / C); c <= Math.floor(z1 / C); c++) for (const e of SG.get(a * 100003 + c) || []) { const m = Math.max(e[4], e[5]); if (Math.max(e[0], e[2]) + m > x0 && Math.min(e[0], e[2]) - m < x1 && Math.max(e[1], e[3]) + m > z0 && Math.min(e[1], e[3]) - m < z1) cut.add(e); } }
      let G; G = P; for (const e of cut) { try { G = polygonClipping.difference(G, capsule(e)); } catch { /* bozuk kenar: bu şerit atlanır */ } }
      let kept = 0; for (const poly of G) { const ext = simp(poly[0]); if (ext.length < 6) continue; const A = areaOf(ext); if (process.env.DBGC && A0 > 2000) console.log('DBGC', Math.round(b.p[0][0][0]), Math.round(b.p[0][0][1]), A0, A, ext.length, isWater(ext[0], ext[1])); if (A < 28 || (2 * A) / per(ext) < 1.9 || (A < A0 * 0.3 && A < 150)) continue; // ince dilim, kırıntı kalmasın
        const holes = poly.slice(1).map(simp).filter((h) => h.length >= 6 && areaOf(h) > 6), b2 = { ...b, p: [[ext, ...holes]], in: undefined, hip: null, k: 4 }; const q = obbOf(ext);
        if (b.hip && q && A > q[5] * 0.72 && q[4] > 3 && !holes.length) { b2.k = b.k; b2.hip = [q[0], q[1], +q[2].toFixed(3), +q[3].toFixed(1), +q[4].toFixed(1), +Math.min(3.4, q[4] * 0.3).toFixed(1)].map((v, i) => (i < 2 ? Math.round(v * 10) / 10 : v)); }
        let mn = 1e9, mx = -1e9, cx = 0, cz = 0; for (let i = 0; i < ext.length; i += 2) { const h = sampleF(ext[i], ext[i + 1]); mn = Math.min(mn, h); mx = Math.max(mx, h); cx += ext[i]; cz += ext[i + 1]; } cx /= ext.length / 2; cz /= ext.length / 2; if (isWater(cx, cz)) continue;
        const bi = blds.length; blds.push({ b: b2, cx, cz, base: mn - 0.4, eave: Math.max((mn + mx) / 2 + b.h, mx + 2.6), area: A }); kept++; clipParts++;
        for (const r of b2.p[0]) for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1]; for (let a = Math.floor(Math.min(ax, bx) / EC); a <= Math.floor(Math.max(ax, bx) / EC); a++) for (let c = Math.floor(Math.min(az, bz) / EC); c <= Math.floor(Math.max(az, bz) / EC); c++) { const k = `${a},${c}`; (EH.get(k) || EH.set(k, []).get(k)).push(bi, ax, az, bx, bz); } } }
      if (kept) clipKept++; else { clipGone++; const e = b.p[0][0]; goneL.push([Math.round(e[0]), Math.round(e[1]), Math.round(A0)]); } }
    narrowAll(); goneL.sort((a, b) => b[2] - a[2]); log(`büyük bina kalsın: ${bigPush} ara sokak binanın dışına itildi; en büyük kayıplar: ${JSON.stringify(goneL.slice(0, 12))}`); if (process.env.DUMPG) fs.writeFileSync(process.env.DUMPG, JSON.stringify(goneL)); }
  // 3) yollar kavşak düğümlerinde parçalara ayrılır: oyunun yol ağı (trafik, ışıklar, şerit çizgileri) düğümleri yol uçlarından kurar
  let pieces = 0, tiny = 0;
  { const out = [];
    for (const r of R) { const cs = cutAtIdx.get(r); if (!cs) { out.push(r); continue; }
      const n = r.pts.length, S = [0]; for (let i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]));
      // çok yakın (< 1,5 m) iki kavşak tek kesim sayılır
      const idx = [0]; for (const i of [...cs].sort((a, b) => a - b)) { if (S[i] - S[idx[idx.length - 1]] < 1.5 || S[n - 1] - S[i] < 1.5) { tiny++; continue; } idx.push(i); } idx.push(n - 1);
      if (idx.length === 2) { out.push(r); continue; }
      for (let q = 0; q + 1 < idx.length; q++) { const a = idx[q], b = idx[q + 1]; pieces++;
        out.push({ w: r.w, pts: r.pts.slice(a, b + 1).map((p) => [p[0], p[1]]), h: r.h.slice(a, b + 1), bridge: r.bridge, moved: r.moved, part: q, hw: r.hw ? r.hw.slice(a, b + 1) : undefined,
          cross: r.cross ? (() => { const c = new Set(); for (const i of r.cross) if (i >= a && i <= b) c.add(i - a); return c.size ? c : null; })() : null }); } }
    R.length = 0; R.push(...out); }
  log(`kavşak düğümleri: ${snapped} yol noktası ortak düğüme çekildi (en çok ${snapMax.toFixed(1)} m); ${defold} yolda katlanma temizlendi; yollar kavşaklarda ayrıldı → ${R.length} parça (${tiny} çok yakın kavşak birleştirildi)`);
  const before = blds.length; const keep = blds.filter((_, i) => !kill.has(i)); blds.length = 0; for (const o of keep) blds.push(o); /* yayma (…) 160 bin öğede yığını taşırıyor */
  { const top = R.filter((r) => r.cross).map((r) => [r.cross.size, world.names[String(world.ways.indexOf(r.w))] || '?', Math.round(r.pts[0][0]), Math.round(r.pts[0][1])]).sort((a, b) => b[0] - a[0]).slice(0, 14); log(`simge yapı–yol: ${lmE} kenar; ${lmNarrow} noktada yol yapıya göre daraldı, ${lmCross} noktada yapı yolun içinde (geçit). En çok: ${JSON.stringify(top)}`); }
  { const sites = []; for (const r of R) if (r.cross) { const ids = [...r.cross].sort((a, b) => a - b); let st = ids[0], pv = ids[0]; const flush = (a, b) => { const m = Math.round((a + b) / 2), q = Math.max(0, a - 5), P = r.pts; sites.push([Math.round(P[q][0]), Math.round(P[q][1]), +Math.atan2(P[Math.min(P.length - 1, q + 1)][0] - P[q][0], P[Math.min(P.length - 1, q + 1)][1] - P[q][1]).toFixed(2), b - a + 1, r.w[0], Math.round(P[m][0]), Math.round(P[m][1])]); }; for (const i of ids.slice(1)) { if (i > pv + 2) { flush(st, pv); st = i; } pv = i; } flush(st, pv); }
    if (process.env.SITES) fs.writeFileSync(process.env.SITES, JSON.stringify(sites)); }
  if (process.env.DUMP) { const D = process.env.DUMP; fs.mkdirSync(D, { recursive: true }); fs.writeFileSync(`${D}/occ0.bin`, LMOCC0); fs.writeFileSync(`${D}/top.bin`, LMTOP);
    fs.writeFileSync(`${D}/roads.json`, JSON.stringify(R.map((r) => ({ s: world.ways.indexOf(r.w), c: r.w[0], w: r.w[1], b: r.bridge ? 1 : 0, p: r.pts.map((q) => [+q[0].toFixed(1), +q[1].toFixed(1)]), hw: r.hw ? r.hw.map((v) => +v.toFixed(2)) : null, x: r.cross ? [...r.cross] : null }))));
    fs.writeFileSync(`${D}/bl.json`, JSON.stringify(blds.filter((_, i) => !kill.has(i)).map((o) => o.b.p[0][0].map((v) => +v.toFixed(1)))));
    fs.writeFileSync(`${D}/meta.json`, JSON.stringify({ GX0, GZ0, LMW, LMH, LTW, LTH })); }
  log(`servis yolları: ${trimmedWays} yolun bina içinde kalan ${trimmedM.toFixed(0)} m'si kırpıldı`);
  log(`yol daraltma: daraltmadan sonra yola taşan ${overlapKill} bina; ${shifted} yol ekseni ortalandı, ${pushed} yol simge yapının yanından geçecek kadar itildi, ${narrowed} yol daraltıldı, ${clipGone} bina yol üstünde olduğu için çıkarıldı, ${clipKept} bina yola taşan yerinden kesilip bırakıldı (${clipParts} parça), ${tight} sıkışık nokta`);
}

const RH = new Map(), RHC = 25; // yol noktaları: x, z, yarı genişlik, kod, köprü, yol sırası
// yol parçaları (ardışık iki nokta): başlangıç x, z, yarı genişlik, kod, köprü, yol sırası, bitiş x, z, yarı genişlik
R.forEach((r, ri) => r.pts.forEach(([x, z], i) => { const j = Math.min(i + 1, r.pts.length - 1), k = `${Math.floor(x / RHC)},${Math.floor(z / RHC)}`; (RH.get(k) || RH.set(k, []).get(k)).push(x, z, r.hw ? r.hw[i] : r.w[1] / 2, r.w[0], r.bridge ? 1 : 0, ri, r.pts[j][0], r.pts[j][1], r.hw ? r.hw[j] : r.w[1] / 2); }));
/** en yakın yol: [eksene uzaklık, o yerdeki yarı genişlik, kod, köprü, eksendeki en yakın nokta x, z] (yol parçasına tam uzaklık) */
const roadNear = (x, z, max = 14) => { let bd = max, out = null; const m = max + 5; for (let a = Math.floor((x - m) / RHC); a <= Math.floor((x + m) / RHC); a++) for (let c = Math.floor((z - m) / RHC); c <= Math.floor((z + m) / RHC); c++) { const l = RH.get(`${a},${c}`); if (!l) continue;
  for (let i = 0; i < l.length; i += 9) { const ax = l[i], az = l[i + 1], dx = l[i + 6] - ax, dz = l[i + 7] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; out = [d, l[i + 2] + (l[i + 8] - l[i + 2]) * t, l[i + 3], l[i + 4], px, pz]; } } } return out; };
// ---------- dükkân ve kullanım: vitrin yalnız işlek caddeye bakan binada; okul, hastane, otel, fabrika… OpenStreetMap'ten ----------
{ const UG = new Map(), U = [...BLDDATA.use, ...KUZEY.use], CLS = 40; blds.forEach((o, bi) => { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / CLS); a <= Math.floor(x1 / CLS); a++) for (let c = Math.floor(z0 / CLS); c <= Math.floor(z1 / CLS); c++) { const k = a * 100003 + c; (UG.get(k) || UG.set(k, []).get(k)).push(bi); } });
  let nu = 0, ns = 0; for (let i = 0; i < U.length; i += 3) { const x = EXT.fx(U[i], U[i + 1]), z = U[i + 1]; for (const bi of UG.get(Math.floor(x / CLS) * 100003 + Math.floor(z / CLS)) || []) if (pip(blds[bi].b.p[0][0], x, z)) { if (!blds[bi].use) nu++; blds[bi].use = U[i + 2]; break; } }
  for (const o of blds) { const e = o.b.p[0][0]; let shop = false; const hh = Math.abs(Math.sin(o.cx * 12.9898 + o.cz * 78.233) * 43758.5453) % 1;
    for (let i = 0; i < e.length && !shop; i += 2) { const j = (i + 2) % e.length, L = Math.hypot(e[j] - e[i], e[j + 1] - e[i + 1]); if (L < 4) continue; const m = Math.max(1, Math.round(L / 18)); for (let k = 0; k < m && !shop; k++) { const t = (k + 0.5) / m, q = roadNear(e[i] + (e[j] - e[i]) * t, e[i + 1] + (e[j + 1] - e[i + 1]) * t, 16); if (!q || q[3] || q[0] - q[1] > 6.5) continue; const c = q[2]; shop = c <= 1 ? hh < 0.25 : c <= 5 ? hh < 0.88 : c === 7 ? hh < 0.6 : c === 6 ? hh < 0.3 : false; } }
    if (o.use === 3 || o.use === 4 || o.use === 5) shop = false; o.nos = !shop; if (shop) ns++; }
  log(`bina kullanımı: ${nu} binanın türü biliniyor; ${ns} binanın zemininde dükkân (${blds.length} bina içinde)`); }

const CH = 250;
const chunks = new Map();
for (const o of blds) { const k = `${Math.floor(o.cx / CH)},${Math.floor(o.cz / CH)}`; (chunks.get(k) || chunks.set(k, []).get(k)).push(o); }
// ikili kayıt
const parts = []; const index = [];
let off = 0;
const q = (v) => Math.max(-32768, Math.min(32767, Math.round(v * 10)));
for (const [k, list] of chunks) {
  const [ci, cj] = k.split(',').map(Number); const ox = (ci + 0.5) * CH, oz = (cj + 0.5) * CH;
  const bytes = [];
  const dv = new DataView(new ArrayBuffer(4 * 1024 * 1024)); let p = 0;
  const u8 = (v) => { dv.setUint8(p, v); p += 1; }, i16 = (v) => { dv.setInt16(p, v, true); p += 2; }, u16 = (v) => { dv.setUint16(p, v, true); p += 2; }, f32 = (v) => { dv.setFloat32(p, v, true); p += 4; };
  const polys = (P) => { u8(P.length); for (const poly of P) { u8(poly.length); for (const r of poly) { u16(r.length / 2); for (let i = 0; i < r.length; i += 2) { i16(q(r[i] - ox)); i16(q(r[i + 1] - oz)); } } } };
  for (const { b, base, eave, nos, use } of list) {
    const hasHip = !!(b.hip && b.hip.length >= 6), hasIn = !!(b.in && b.in.length);
    u8(b.k ?? 0); u8(b.w ?? 0); u8(b.r ?? 0); u8((hasHip ? 1 : 0) | (hasIn ? 2 : 0) | (nos ? 4 : 0) | (b.g ? 8 : 0) | ((use || 0) << 4));
    i16(q(base)); i16(q(eave)); u16(Math.round((b.rh ?? 0) * 10)); u16((b.c ?? 0) & 0xffff);
    if (hasHip) { f32(b.hip[0] - ox); f32(b.hip[1] - oz); f32(b.hip[2]); f32(b.hip[3]); f32(b.hip[4]); f32(b.hip[5]); }
    polys(b.p); if (hasIn) polys(b.in);
  }
  const buf = Buffer.from(dv.buffer.slice(0, p)); // kopya: 4 MB'lık geçici tampon bırakılsın
  parts.push(buf); index.push([ci, cj, off, p, list.length]); off += p; void bytes;
}
fs.writeFileSync(`${OUT}/buildings.bin`, Buffer.concat(parts));
log(`buildings.bin ${(off / 1e6).toFixed(2)} MB, ${index.length} parça`);

// ---------- zemin dosyası ----------
{
  const buf = Buffer.alloc(N * 3);
  for (let k = 0; k < N; k++) buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(H[k] * 100))), k * 2);
  Buffer.from(KIND.buffer).copy(buf, N * 2);
  fs.writeFileSync(`${OUT}/ground.bin`, buf);
  log(`ground.bin ${(buf.length / 1e6).toFixed(2)} MB`);
}

// ---------- denetim: haritayı tara, bulunan hataları düzelt ----------
const BH = new Map(), BHC = 50;
blds.forEach((o, bi) => { const e = o.b.p[0][0]; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.length; i += 2) { x0 = Math.min(x0, e[i]); x1 = Math.max(x1, e[i]); z0 = Math.min(z0, e[i + 1]); z1 = Math.max(z1, e[i + 1]); } for (let a = Math.floor(x0 / BHC); a <= Math.floor(x1 / BHC); a++) for (let c = Math.floor(z0 / BHC); c <= Math.floor(z1 / BHC); c++) { const k = `${a},${c}`; (BH.get(k) || BH.set(k, []).get(k)).push(bi); } });
const inBuilding = (x, z) => { if (inWorship(x, z)) return true; const l = BH.get(`${Math.floor(x / BHC)},${Math.floor(z / BHC)}`); if (!l) return false; for (const bi of l) for (const poly of blds[bi].b.p) if (pip(poly[0], x, z)) return true; return false; };
const audit = {};
{ // yollar: su üstünde köprüsüz yol, dik yokuş, köprü ucu basamağı
  let wet = 0, steep = 0, step = 0, worst = 0; const steepList = [];
  for (const r of R) {
    if (r.bridge) { for (const e of [0, r.pts.length - 1]) { const d = Math.abs(r.h[e] - sampleF(...r.pts[e])); if (d > 0.6) { step++; } } continue; }
    let ws = 0;
    for (let i = 0; i < r.pts.length; i++) { if (isWater(...r.pts[i])) wet++; if (i) { const sl = Math.abs(sampleF(...r.pts[i]) - sampleF(...r.pts[i - 1])) / (Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]) || 1); if (sl > 0.3 && r.w[0] <= 7) { steep++; ws = Math.max(ws, sl); } worst = Math.max(worst, sl); } }
    if (ws > 0) steepList.push([+ws.toFixed(2), Math.round(r.pts[0][0]), Math.round(r.pts[0][1])]);
    if (ws > 0.45 && process.env.DBG) console.log('DIK', r.w[0], r.w[1], r.pts.length, r.pts.map(([x, z], i) => `${sampleF(x, z).toFixed(1)}/${r.h[i].toFixed(1)}/${Hraw(x, z).toFixed(1)}${KIND[Math.round((z - GZ0) / STEP) * NX + Math.round((x - GX0) / STEP)]}`).join(' ').slice(0, 700));
  }
  audit.roads = { suUstundeNokta: wet, dikNokta: steep, enDik: +worst.toFixed(2), kopruUcuBasamak: step, dikYollar: steepList.sort((a, b) => b[0] - a[0]).slice(0, 12) };
}
// ---------- yollar ----------
// ---------- simge yapılar (2/2): yolun içinden geçtiği yerde açıklık, kesik uçlara kapak, çarpışma duvarları ----------
// Çıktı: data/lm/ (kaynakla aynı karo düzeni) + lmc_*.bin (çarpışma kenarları, 500 m'lik parçalar)
const LMOCC = new Uint8Array(LMW * LMH);
const lmAt = (x, z, r = 0) => { const i = Math.floor((x - GX0) / LMC), j = Math.floor((z - GZ0) / LMC); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const ii = i + a, jj = j + b; if (ii >= 0 && jj >= 0 && ii < LMW && jj < LMH && LMOCC[jj * LMW + ii]) return true; } return false; };
{
  const outDir = `${OUT}/lm`; fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(outDir, { recursive: true });
  // yol parçaları (5 m'lik doğru parçaları): tam uzaklık için. [ax, az, bx, bz, yarı genişlik a, b, köprü, güverte a, b, yol sınıfı]
  const SG = new Map(), SGC = 30;
  for (const r of R) { if (r.w[0] === 8 && !r.bridge) continue; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], ha = r.hw ? r.hw[i] : r.w[1] / 2, hb = r.hw ? r.hw[i + 1] : r.w[1] / 2;
    for (let a = Math.floor((Math.min(ax, bx) - 12) / SGC); a <= Math.floor((Math.max(ax, bx) + 12) / SGC); a++) for (let c = Math.floor((Math.min(az, bz) - 12) / SGC); c <= Math.floor((Math.max(az, bz) + 12) / SGC); c++) { const k = a * 100003 + c; (SG.get(k) || SG.set(k, []).get(k)).push(ax, az, bx, bz, ha, hb, r.bridge ? 1 : 0, r.h[i], r.h[i + 1], r.w[0]); } } }
  /** en çok içine girilen yol: [içerilik (yarı genişlik − uzaklık; >0 yolun içinde), yarı genişlik, köprü, güverte y] */
  const roadIn = (x, z) => { const l = SG.get(Math.floor(x / SGC) * 100003 + Math.floor(z / SGC)); if (!l) return null; let best = null, bi = -1e9;
    for (let i = 0; i < l.length; i += 10) { const dx = l[i + 2] - l[i], dz = l[i + 3] - l[i + 1], t = Math.max(0, Math.min(1, ((x - l[i]) * dx + (z - l[i + 1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(x - l[i] - dx * t, z - l[i + 1] - dz * t), hw = l[i + 4] + (l[i + 5] - l[i + 4]) * t, inn = hw - d; if (inn > bi) { bi = inn; best = [inn, hw, l[i + 6], l[i + 7] + (l[i + 8] - l[i + 7]) * t, l[i + 9]]; } }
    return best; };
  // Kapılar: v2 haritasında kapı yapısı dolu bir kütle; burada içinden kemerli geçit açılır ve içi kaplanır.
  // [ad, merkez x, z, duvar boyunca yön (ux, uz), yarı derinlik, yarı açıklık, kemer başlangıç yüksekliği]
  const GATES = [['Bâb-ı Hümâyun (Topkapı Sarayı)', 208.9, 1647.8, 0.713, 0.701, 8.4, 2.9, 5.2]].map(([name, x, z, ux, uz, dep, w, spring]) => ({ name, x, z, ux, uz, nx: -uz, nz: ux, dep, w, spring, g: sampleF(x, z) }));
  const gateNear = (x, z) => GATES.some((G) => Math.hypot(x - G.x, z - G.z) < 30);
  const gateCut = (x, y, z) => { for (const G of GATES) { const a = (x - G.x) * G.nx + (z - G.z) * G.nz, l = (x - G.x) * G.ux + (z - G.z) * G.uz; if (Math.abs(a) < G.dep + 2 && Math.abs(l) < G.w && y < G.g + G.spring + Math.sqrt(G.w * G.w - l * l) && y > G.g - 1) return true; } return false; };
  /** bu nokta kesilecek mi: yolun içinde ve kemer biçimli açıklığın altında (kenarda 3,4 m, ortada yol yarı genişliği kadar daha yüksek).
   *  Dar yolda yüksek yapı (kapı kütlesi, cami altı geçit) yolun üstünde kemer olarak kalır; alçak duvar tamamen açılır. */
  const cutAt = (x, y, z) => { if (gateCut(x, y, z)) return true; const q = roadIn(x, z); if (!q || q[0] < 0.15) return false; if (q[2]) return y > q[3] - 1.3 && y < q[3] + 7; const g = sampleF(x, z);
    if (q[4] <= 3 || q[4] === 5) { const top = lmTop(x, z); if (top > 13) return y < g + top - Math.max(3.2, top * 0.2); } // ana yolun üstünden geçen yüksek yapı: ayaklar kalkar, üst kuşak köprü gibi kalır
    return y < g + 3.4 + Math.min(9, Math.sqrt(Math.max(0, q[1] * q[1] - (q[1] - q[0]) * (q[1] - q[0])))); };
  let triIn = 0, triOut = 0, cutN = 0, segN = 0, capN = 0; const KEEP = LMSRC.map(() => []), caps = [];
  LMSRC.forEach((T, ti) => {
    const out = KEEP[ti]; let keep = [], anyCut = false, fine = 0.5;
    if (T.nocut) { for (let k = 0; k < T.ni; k += 3) { const a = T.idx[k], b = T.idx[k + 1], c = T.idx[k + 2]; triIn++; out.push(T.P(a), T.P(b), T.P(c), [T.col[3 * a], T.col[3 * a + 1], T.col[3 * a + 2]], [T.col[3 * b], T.col[3 * b + 1], T.col[3 * b + 2]], [T.col[3 * c], T.col[3 * c + 1], T.col[3 * c + 2]]); } return; }
    const emit = (A, B, C, ca, cb, cc, depth, PA, PB, PC) => {
      const dAB = Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), dBC = Math.hypot(B[0] - C[0], B[1] - C[1], B[2] - C[2]), dCA = Math.hypot(C[0] - A[0], C[1] - A[1], C[2] - A[2]), e = Math.max(dAB, dBC, dCA);
      const cx = (A[0] + B[0] + C[0]) / 3, cy = (A[1] + B[1] + C[1]) / 3, cz = (A[2] + B[2] + C[2]) / 3;
      if (depth === 0 && !gateNear(cx, cz)) { const q = roadIn(cx, cz); if (!q || q[0] < -e) { keep.push(A, B, C, ca, cb, cc); return; } }
      const ka = cutAt(A[0], A[1], A[2]), kb = cutAt(B[0], B[1], B[2]), kc = cutAt(C[0], C[1], C[2]), mixed = ka !== kb || kb !== kc;
      if ((e > 2.2 || (mixed && e > fine)) && depth < 12) { // en uzun kenardan böl: yol kenarında yarım metreye kadar incelir
        const mid = (U, V) => [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2, (U[2] + V[2]) / 2], mc = (u, v) => [(u[0] + v[0]) >> 1, (u[1] + v[1]) >> 1, (u[2] + v[2]) >> 1];
        if (dAB >= dBC && dAB >= dCA) { const M = mid(A, B), m = mc(ca, cb); emit(A, M, C, ca, m, cc, depth + 1, PA, PB, PC); emit(M, B, C, m, cb, cc, depth + 1, PA, PB, PC); }
        else if (dBC >= dCA) { const M = mid(B, C), m = mc(cb, cc); emit(A, B, M, ca, cb, m, depth + 1, PA, PB, PC); emit(A, M, C, ca, m, cc, depth + 1, PA, PB, PC); }
        else { const M = mid(C, A), m = mc(cc, ca); emit(A, B, M, ca, cb, m, depth + 1, PA, PB, PC); emit(M, B, C, m, cb, cc, depth + 1, PA, PB, PC); }
        return;
      }
      if (!(mixed ? cutAt(cx, cy, cz) : ka)) { keep.push(A, B, C, ca, cb, cc); return; }
      cutN++; anyCut = true;
      // kesilen parçanın, aynı yüzeyde kalan (kesilmeyen) komşuya bakan kenarları: kesik ucun çevresi
      for (const [U, V, W, cu, cv] of [[A, B, C, ca, cb], [B, C, A, cb, cc], [C, A, B, cc, ca]]) {
        const mx = (U[0] + V[0]) / 2, my = (U[1] + V[1]) / 2, mz = (U[2] + V[2]) / 2, qx = mx + (mx - W[0]) * 0.3, qy = my + (my - W[1]) * 0.3, qz = mz + (mz - W[2]) * 0.3;
        // q, ana üçgenin içinde mi (aynı yüzey)
        const v0 = [PB[0] - PA[0], PB[1] - PA[1], PB[2] - PA[2]], v1 = [PC[0] - PA[0], PC[1] - PA[1], PC[2] - PA[2]], v2 = [qx - PA[0], qy - PA[1], qz - PA[2]];
        const d00 = v0[0] * v0[0] + v0[1] * v0[1] + v0[2] * v0[2], d01 = v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2], d11 = v1[0] * v1[0] + v1[1] * v1[1] + v1[2] * v1[2], d20 = v2[0] * v0[0] + v2[1] * v0[1] + v2[2] * v0[2], d21 = v2[0] * v1[0] + v2[1] * v1[1] + v2[2] * v1[2], den = d00 * d11 - d01 * d01 || 1e-12;
        const bv = (d11 * d20 - d01 * d21) / den, bw = (d00 * d21 - d01 * d20) / den; if (bv < 0 || bw < 0 || bv + bw > 1) continue;
        if (!T.worship && !cutAt(qx, qy, qz)) caps.push([U, V, [(cu[0] + cv[0]) >> 1, (cu[1] + cv[1]) >> 1, (cu[2] + cv[2]) >> 1]]);
      }
    };
    for (let k = 0; k < T.ni; k += 3) { const a = T.idx[k], b = T.idx[k + 1], c = T.idx[k + 2], A = T.P(a), B = T.P(b), C = T.P(c); triIn++; const ca = [T.col[3 * a], T.col[3 * a + 1], T.col[3 * a + 2]], cb = [T.col[3 * b], T.col[3 * b + 1], T.col[3 * b + 2]], cc = [T.col[3 * c], T.col[3 * c + 1], T.col[3 * c + 2]];
      keep = []; anyCut = false; fine = gateNear(A[0], A[2]) ? 0.3 : Math.max(A[1], B[1], C[1]) - Math.min(A[1], B[1], C[1]) > 0.6 ? 0.5 : 1.5; // yatık döşemede kaba kesim yeter; kapı kemerinde ince
      emit(A, B, C, ca, cb, cc, 0, A, B, C);
      if (anyCut) for (const v of keep) out.push(v); else out.push(A, B, C, ca, cb, cc); } // hiç kesilmeyen üçgen bölünmeden kalır
  });
  // kapaklar: birbirine değen kesik kenarları öbekle, her öbeği ağırlık merkezine yelpazeyle kapat (surun kesiti dolu görünür)
  { const par = caps.map((_, i) => i), find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; }, Q = 0.6, cell = new Map();
    const key = (p) => `${Math.round(p[0] / Q)},${Math.round(p[1] / Q)},${Math.round(p[2] / Q)}`;
    caps.forEach((c, i) => { for (const p of [c[0], c[1]]) { const k = key(p), j = cell.get(k); if (j === undefined) cell.set(k, i); else { const a = find(i), b = find(j); if (a !== b) par[a] = b; } } });
    // komşu hücreler de aynı öbek sayılır
    for (const [k, i] of cell) { const [x, y, z] = k.split(',').map(Number); for (const [dx, dy, dz] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [1, -1, 0], [1, 0, -1], [0, 1, -1]]) { const j = cell.get(`${x + dx},${y + dy},${z + dz}`); if (j !== undefined) { const a = find(i), b = find(j); if (a !== b) par[a] = b; } } }
    const groups = new Map(); caps.forEach((c, i) => { const r = find(i); (groups.get(r) || groups.set(r, []).get(r)).push(c); });
    for (const g of groups.values()) {
      let L = 0, cx = 0, cy = 0, cz = 0, y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, cr = 0, cg = 0, cb = 0;
      for (const [U, V, c] of g) { const l = Math.hypot(U[0] - V[0], U[1] - V[1], U[2] - V[2]); L += l; cx += (U[0] + V[0]) / 2 * l; cy += (U[1] + V[1]) / 2 * l; cz += (U[2] + V[2]) / 2 * l; cr += c[0] * l; cg += c[1] * l; cb += c[2] * l; for (const p of [U, V]) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[2]); z1 = Math.max(z1, p[2]); } }
      if (process.env.NOCAPS) continue;
      // yalnız sur gibi ince, yüksek bir duvarın kesiti kapatılır (iki düşey kenar + üst): yoksa kapak sokağın içine anlamsız bir yüzey olarak taşar
      if (y1 - y0 < 3 || Math.hypot(x1 - x0, z1 - z0) > 4.5 || L < 2 * (y1 - y0)) continue; // duvar kesiti değil (zemin döşemesi, yola paralel uzun yüzey…)
      { // kapak yalnız düzgün bir kesit için: bütün kenarlar tek bir düşey düzlemde olmalı (yoksa yelpaze sokağın üstüne taşar)
        let sxx = 0, sxz = 0, szz = 0; const mx = cx / L, mz = cz / L; for (const [U, V] of g) for (const p of [U, V]) { const dx = p[0] - mx, dz = p[2] - mz; sxx += dx * dx; sxz += dx * dz; szz += dz * dz; }
        const th = 0.5 * Math.atan2(2 * sxz, sxx - szz), nx = -Math.sin(th), nz = Math.cos(th); let off = 0; for (const [U, V] of g) for (const p of [U, V]) off = Math.max(off, Math.abs((p[0] - mx) * nx + (p[2] - mz) * nz));
        if (off > 0.5) continue; }
      { const q = roadIn(cx / L, cz / L); if (!q || q[0] > 0.7 || q[0] < -0.7 || gateCut(cx / L, cy / L, cz / L)) continue; } // açıklığın ortasına denk gelen kapak geçidi kapatırdı
      const Cn = [cx / L, cy / L, cz / L], col = [Math.round(cr / L * 0.82), Math.round(cg / L * 0.82), Math.round(cb / L * 0.82)];
      let ti = 0, bd = 1e18; LMSRC.forEach((T, i) => { const d = (T.t[2] - Cn[0]) ** 2 + (T.t[3] - Cn[2]) ** 2; if (d < bd) { bd = d; ti = i; } });
      for (const [U, V] of g) { KEEP[ti].push(U, V, Cn, col, col, col, V, U, Cn, col, col, col); capN += 2; } // iki yüzlü
    } }
  // kapı geçitlerinin içi (yan duvarlar + kemer tonoz) ve cephe süsü (mermer kemer çerçevesi, kitabe, iki niş)
  for (const G of GATES) {
    let ti = 0, bd = 1e18; LMSRC.forEach((T, i) => { const d = (T.t[2] - G.x) ** 2 + (T.t[3] - G.z) ** 2; if (d < bd) { bd = d; ti = i; } });
    // taş rengi: kapı kütlesinin kendi ortalama rengi
    let cr = 0, cg = 0, cb = 0, cn = 0; { const T = LMSRC[ti]; for (let i = 0; i < T.pos.length / 3; i++) { const P = T.P(i); if (Math.hypot(P[0] - G.x, P[2] - G.z) < 22 && P[1] > G.g + 8) { cr += T.col[3 * i]; cg += T.col[3 * i + 1]; cb += T.col[3 * i + 2]; cn++; } } }
    const stone = cn ? [cr / cn, cg / cn, cb / cn].map(Math.round) : [190, 165, 120], dark = stone.map((v) => Math.round(v * 0.62)), marble = [226, 218, 198], gold = [196, 150, 48], green = [14, 44, 30], out = KEEP[ti];
    const W = (a, l, y) => [G.x + G.nx * a + G.ux * l, y, G.z + G.nz * a + G.uz * l];
    const quad = (p0, p1, p2, p3, c) => { out.push(p0, p1, p2, c, c, c, p0, p2, p3, c, c, c); };
    // cephelerin gerçek yeri: kapı kütlesinin iki yüzü (geçit ekseni boyunca en uç köşeler)
    const face = { '-1': 0, '1': 0 }; { const T = LMSRC[ti]; for (let i = 0; i < T.pos.length / 3; i++) { const P = T.P(i), a = (P[0] - G.x) * G.nx + (P[2] - G.z) * G.nz, l = (P[0] - G.x) * G.ux + (P[2] - G.z) * G.uz; if (Math.abs(l) < 14 && Math.abs(a) < G.dep + 4 && P[1] > G.g + 1.5 && P[1] < G.g + 11) { if (a > face[1]) face[1] = a; if (-a > face[-1]) face[-1] = -a; } } }
    const d = Math.max(face[1], face[-1], G.dep) + 0.02, y0 = G.g - 0.6, ys = G.g + G.spring, N = 12;
    for (const sg of [-1, 1]) quad(W(-d, sg * G.w, y0), W(d, sg * G.w, y0), W(d, sg * G.w, ys), W(-d, sg * G.w, ys), dark);
    for (let k = 0; k < N; k++) { const t0 = Math.PI * k / N, t1 = Math.PI * (k + 1) / N; quad(W(-d, G.w * Math.cos(t0), ys + G.w * Math.sin(t0)), W(d, G.w * Math.cos(t0), ys + G.w * Math.sin(t0)), W(d, G.w * Math.cos(t1), ys + G.w * Math.sin(t1)), W(-d, G.w * Math.cos(t1), ys + G.w * Math.sin(t1)), dark.map((v) => Math.round(v * (0.8 + 0.2 * Math.sin(t0))))); }
    for (const sg of [-1, 1]) { const a = sg * ((face[sg] || G.dep) + 0.1), a2 = sg * ((face[sg] || G.dep) + 0.18), R1 = G.w + 0.6;
      for (const l0 of [-1, 1]) quad(W(a, l0 * G.w, y0 + 0.6), W(a, l0 * R1, y0 + 0.6), W(a, l0 * R1, ys), W(a, l0 * G.w, ys), marble);           // kemer çerçevesi: iki söve
      for (let k = 0; k < N; k++) { const t0 = Math.PI * k / N, t1 = Math.PI * (k + 1) / N; quad(W(a, G.w * Math.cos(t0), ys + G.w * Math.sin(t0)), W(a, R1 * Math.cos(t0), ys + R1 * Math.sin(t0)), W(a, R1 * Math.cos(t1), ys + R1 * Math.sin(t1)), W(a, G.w * Math.cos(t1), ys + G.w * Math.sin(t1)), marble); }
      const py = ys + R1 + 0.7; quad(W(a, -2.6, py), W(a, 2.6, py), W(a, 2.6, py + 1.5), W(a, -2.6, py + 1.5), gold); quad(W(a2, -2.4, py + 0.15), W(a2, 2.4, py + 0.15), W(a2, 2.4, py + 1.35), W(a2, -2.4, py + 1.35), green); // kitabe
      for (const l0 of [-8.5, 8.5]) { quad(W(a, l0 - 1.1, G.g + 1.2), W(a, l0 + 1.1, G.g + 1.2), W(a, l0 + 1.1, G.g + 4.2), W(a, l0 - 1.1, G.g + 4.2), dark); for (let k = 0; k < 6; k++) { const t0 = Math.PI * k / 6, t1 = Math.PI * (k + 1) / 6; out.push(W(a, l0, G.g + 4.2), W(a, l0 + 1.1 * Math.cos(t0), G.g + 4.2 + 1.1 * Math.sin(t0)), W(a, l0 + 1.1 * Math.cos(t1), G.g + 4.2 + 1.1 * Math.sin(t1)), dark, dark, dark); } } // nişler
    }
    log(`kapı açıldı: ${G.name} (cepheler ${face[-1].toFixed(1)} / ${face[1].toFixed(1)} m)`);
  }
  // geçit kaplaması: yolun, üstü kapalı bir yapının içinden geçtiği yerde (cami altı, kemerli geçit) açılan boşluğun içi
  // tünel gibi kaplanır (iki yan duvar + kemer tonoz); böylece yapının içi boş kabuk gibi görünmez
  { const topRaw = (x, z) => { const i = Math.floor((x - GX0) / 2), j = Math.floor((z - GZ0) / 2); return i >= 0 && j >= 0 && i < LTW && j < LTH ? LMTOP[j * LTW + i] / 4 : 0; };
    let lin = 0; const NV = 8, dark = [112, 98, 78], dark2 = [92, 80, 64];
    for (const r of R) { if (r.bridge || r.w[0] === 8 || !r.cross) continue; const P = r.pts, n = P.length, sec = new Array(n).fill(null);
      for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = -tz, nz = tx, hw = (r.hw ? r.hw[i] : r.w[1] / 2) - 0.15, [x, z] = P[i], g = sampleF(x, z), need = 3.4 + hw * 0.7;
        if (hw > 6 || Math.min(topRaw(x, z), topRaw(x + nx * hw * 0.7, z + nz * hw * 0.7), topRaw(x - nx * hw * 0.7, z - nz * hw * 0.7)) < need) continue; // üstü açık: kaplama yok
        const ring = [[x - nx * hw, g - 0.4, z - nz * hw]]; for (let k = 0; k <= NV; k++) { const t = Math.PI * k / NV, lat = -hw * Math.cos(t); ring.push([x + nx * lat, g + 3.4 + hw * Math.sin(t), z + nz * lat]); } ring.push([x + nx * hw, g - 0.4, z + nz * hw]); sec[i] = ring; }
      for (let i = 0; i + 1 < n; i++) { const A = sec[i], B = sec[i + 1]; if (!A || !B) continue; let ti = 0, bd = 1e18; LMSRC.forEach((T, q) => { if (T.nocut) return; const d = (T.t[2] - P[i][0]) ** 2 + (T.t[3] - P[i][1]) ** 2; if (d < bd) { bd = d; ti = q; } });
        for (let k = 0; k + 1 < A.length; k++) { const c = k === 0 || k === A.length - 2 ? dark : dark2; KEEP[ti].push(A[k], B[k], B[k + 1], c, c, c, A[k], B[k + 1], A[k + 1], c, c, c); lin += 2; } } }
    log(`geçit kaplaması: ${lin} üçgen`); }
  // doluluk (kesimden sonra) ve karo dosyaları
  const tilesOut = [];
  LMSRC.forEach((T, ti) => {
    const keep = KEEP[ti], { ox, oz, t } = T;
    for (let k = 0; k < keep.length; k += 6) lmOccFill(LMOCC, keep[k], keep[k + 1], keep[k + 2]);
    const vmap = new Map(), vp = [], vc = [], vi = [];
    for (let k = 0; k < keep.length; k += 6) for (let q = 0; q < 3; q++) {
      const V = keep[k + q], c = keep[k + 3 + q], qx = Math.max(0, Math.min(65535, Math.round((V[0] - ox) / 0.05))), qy = Math.max(0, Math.min(65535, Math.round((V[1] + 60) / 0.05))), qz = Math.max(0, Math.min(65535, Math.round((V[2] - oz) / 0.05)));
      const key = `${qx},${qy},${qz},${c[0]},${c[1]},${c[2]}`; let id = vmap.get(key); if (id === undefined) { id = vp.length / 3; vmap.set(key, id); vp.push(qx, qy, qz); vc.push(c[0], c[1], c[2]); } vi.push(id);
    }
    const n2 = vp.length / 3, w16 = n2 < 65536; let size = 16 + n2 * 6 + n2 * 3; size += (4 - (size % 4)) % 4; const io = size; size += vi.length * (w16 ? 2 : 4);
    const ob = Buffer.alloc(size); ob.writeUInt32LE(n2, 0); ob.writeUInt32LE(vi.length, 4); ob.writeFloatLE(ox, 8); ob.writeFloatLE(oz, 12);
    for (let k = 0; k < vp.length; k++) ob.writeUInt16LE(vp[k], 16 + k * 2); for (let k = 0; k < vc.length; k++) ob[16 + n2 * 6 + k] = vc[k];
    if (w16) for (let k = 0; k < vi.length; k++) ob.writeUInt16LE(vi[k], io + k * 2); else for (let k = 0; k < vi.length; k++) ob.writeUInt32LE(vi[k], io + k * 4);
    fs.writeFileSync(`${outDir}/lm_${t[0]}_${t[1]}.bin`, ob); triOut += vi.length / 3; tilesOut.push([t[0], t[1], t[2], t[3], n2]);
  });
  if (process.env.DUMP) fs.writeFileSync(`${process.env.DUMP}/occ.bin`, LMOCC);
  // çarpışma duvarları: dolu hücrelerin açık kenarları (yol içindeki hücreler boşaltılır), 500 m'lik parçalarda
  for (let j = 0; j < LMH; j++) for (let i = 0; i < LMW; i++) { if (!LMOCC[j * LMW + i]) continue; const q = roadIn(GX0 + (i + 0.5) * LMC, GZ0 + (j + 0.5) * LMC); if (q && !q[2] && q[0] > -0.3) LMOCC[j * LMW + i] = 0; }
  const CS = 500, segs = new Map();
  lmEdges(LMOCC, (x0, z0, x1, z1) => { const k = `${Math.floor(((x0 + x1) / 2) / CS)}_${Math.floor(((z0 + z1) / 2) / CS)}`; (segs.get(k) || segs.set(k, []).get(k)).push(x0, z0, x1, z1); segN++; });
  const chunksC = []; for (const [k, a] of segs) { fs.writeFileSync(`${outDir}/lmc_${k}.bin`, Buffer.from(new Float32Array(a).buffer)); chunksC.push(k); }
  fs.writeFileSync(`${outDir}/index.json`, JSON.stringify({ note: 'Kaynak: istanbul3d-v2/data/lm (eski haritadan pişirilmiş simge yapılar). Yolun içinden geçtiği yerde açıklık bırakıldı, kesik uçlar kapatıldı. tiles: [i, j, merkez x, z, köşe sayısı]; indis köşe sayısı < 65536 ise 16 bit; walls: 500 m parçalarda çarpışma kenarları (x0,z0,x1,z1 float32)', tile: LMIX.tile, tiles: tilesOut, wallChunk: CS, walls: chunksC }));
  audit.simgeYapilar = { ucgen: triIn, kesimSonrasi: triOut, yoldanKesilen: cutN, kapak: capN, carpismaKenari: segN };
  log(`simge yapılar: ${triIn} üçgen → ${triOut} (yol içinden ${cutN} parça çıkarıldı, ${capN} kapak üçgeni), ${segN} çarpışma kenarı`);
}
// düz giden ara noktalar atılır (oyun 5 m'ye kendisi böler): dosya küçülür, eksen 5 cm'den fazla oynamaz
const thin = (pts) => { const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) { const a = out[out.length - 1], b = pts[i], c = pts[i + 1], ux = c[0] - a[0], uz = c[1] - a[1], l = Math.hypot(ux, uz) || 1; if (Math.abs((b[0] - a[0]) * uz - (b[1] - a[1]) * ux) / l > 0.04) out.push(b); }
  out.push(pts[pts.length - 1]); return out; };
const roadsOut = R.map((r) => {
  // köprü değilse OSM noktaları yeterli (oyun 5 m'ye kendisi böler); köprüde güverte profili için 5 m noktalar
  const src = r.bridge || r.hw ? r.pts.flat() : r.part !== undefined ? thin(r.pts).flat() : r.w[5];
  const o = [r.w[0], r.w[1], r.w[2], r.w[3], r.bridge ? 1 : 0, src.map((v) => Math.round(v * 10) / 10)];
  if (r.bridge) o.push(r.h.map((h) => Math.round(h * 100) / 100));
  else if (r.hw) o.push(0, r.hw.map((h) => Math.round(h * 10) / 10)); // daraltılmış yol: nokta başına yarı genişlik (noktalar 5 m aralıklı, oyun bölmez)
  return o;
});
const names = {}; { const srcIdx = new Map(world.ways.map((w, i) => [w, i])); let prev = -1; R.forEach((r, i) => { const si = srcIdx.get(r.w); if (si < prev) throw new Error('yol parçaları kaynak sırasında değil'); prev = si; const n = world.names[String(si)]; if (n) names[i] = n; }); }
// lambalar: denizde / bina içinde olanlar çıkar, asfaltın üstünde kalanlar kaldırıma itilir
const lampsOut = []; { let sea = 0, inB = 0, moved = 0;
  for (const L of world.lamps) {
    let [x, z] = L; if (isWater(x, z)) { sea++; continue; }
    const nr = roadNear(x, z, 12);
    if (nr && !nr[3] && nr[0] < nr[1] + 0.5) { const d = nr[0] || 0.01, k = (nr[1] + 0.7) / d; x = nr[4] + (x - nr[4]) * k; z = nr[5] + (z - nr[5]) * k; moved++; const n2 = roadNear(x, z, 12); if (n2 && n2[0] < n2[1] + 0.3) { inB++; continue; } }
    if (inBuilding(x, z) || lmAt(x, z, 1)) { inB++; continue; }
    lampsOut.push([Math.round(x * 10) / 10, Math.round(z * 10) / 10, ...L.slice(2)]);
  }
  audit.lambalar = { toplam: world.lamps.length, denizde: sea, binaIcindeVeyaYolda: inB, kaldirimaItilen: moved, kalan: lampsOut.length }; }
const cityLots = []; // benzinlik arsaları: ağaç dikilmez
// ---------- sokak mobilyası: çöp kutusu, durak, bank, saksı, reklam panosu, büfe, trafik levhası ----------
// kaldırıma (yol kenarının hemen dışına) dizilir; binaya, suya, başka yola, özel yapıya denk gelen atlanır
{ const F = [], cnt = {}; const hsh = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const lampG = new Map(); for (const L of lampsOut) { const k = `${Math.floor(L[0] / 6)},${Math.floor(L[1] / 6)}`; (lampG.get(k) || lampG.set(k, []).get(k)).push(L); }
  const nearLamp = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = lampG.get(`${Math.floor(x / 6) + a},${Math.floor(z / 6) + b}`); if (l) for (const L of l) if (Math.hypot(L[0] - x, L[1] - z) < 2.2) return true; } return false; };
  const free = (x, z, r) => {
    if (isWater(x, z) || nearLamp(x, z) || lmAt(x, z, 1)) return false;
    for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { if (inBuilding(x + a, z + b)) return false; }
    if (SP.rings.some((ring) => pip(ring, x, z))) return false;
    const nr = roadNear(x, z, 14); if (nr && nr[0] < nr[1] + 0.35 + r * 0.5) return false;
    return true; };
  const put = (type, x, z, yaw, v = 0) => { F.push(type, Math.round(x * 10), Math.round(z * 10), Math.round(yaw * 100), v); cnt[type] = (cnt[type] || 0) + 1; };
  // kavşak dereceleri: yol uçlarının buluştuğu noktalar
  const ends = new Map(); R.forEach((r) => { for (const p of [r.pts[0], r.pts[r.pts.length - 1]]) { const k = key(p[0], p[1]); (ends.get(k) || ends.set(k, []).get(k)).push(r.w[0]); } });
  R.forEach((r, ri) => {
    const code = r.w[0], hw0 = r.w[1] / 2, one = r.w[3] === 1; if (r.bridge || code === 8 || code === 9 || code === 5 || code === 1) return;
    const P = r.pts, n = P.length; if (n < 5) return; const len = (n - 1) * 5;
    const at = (k, side, off, type, r0, yawMode, v = 0) => { // k: nokta sırası; side: +1 sağ; yawMode 0: yola bakar, 1: gelen trafiğe bakar
      if (k < 2 || k > n - 3) return false; const a = P[k - 1], b = P[k + 1]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const hw = r.hw ? r.hw[k] : hw0, x = P[k][0] - dz * side * (hw + off), z = P[k][1] + dx * side * (hw + off);
      if (!free(x, z, r0)) return false;
      put(type, x, z, yawMode === 0 ? Math.atan2(dz * side, -dx * side) : Math.atan2(-dx * side, -dz * side), v); return true; };
    const along = (spacing, phase, fn) => { for (let d = phase; d < len - 12; d += spacing) fn(Math.round(d / 5)); };
    let alt = hsh(ri, 1) < 0.5 ? 1 : -1;
    if (code === 2 || code === 3 || code === 4 || code === 7) along(code === 7 ? 55 : 75, 14 + hsh(ri, 2) * 40, (k) => { at(k, alt, 0.9, 0, 0.4, 0); alt = -alt; });           // çöp kutusu
    else if (code === 6) along(130, 20 + hsh(ri, 2) * 90, (k) => { at(k, alt, 0.8, 0, 0.4, 0); alt = -alt; });
    if (code >= 2 && code <= 4) { along(380, 60 + hsh(ri, 3) * 280, (k) => at(k, 1, 2.1, 1, 1.3, 0, Math.floor(hsh(ri, k) * 3)));                                             // otobüs durağı
      if (!one) along(380, 250 + hsh(ri, 4) * 100, (k) => at(k, -1, 2.1, 1, 1.3, 0, Math.floor(hsh(ri, k + 7) * 3))); }
    if (code === 7) { along(42, 10 + hsh(ri, 5) * 30, (k) => at(k, hsh(ri, k) < 0.5 ? 1 : -1, 1.0, 2, 0.8, 0)); along(34, 26 + hsh(ri, 6) * 20, (k) => at(k, hsh(ri, k + 3) < 0.5 ? 1 : -1, 0.8, 3, 0.5, 0, Math.floor(hsh(ri, k) * 3))); } // bank, saksı
    else if (code <= 4) along(95, 40 + hsh(ri, 6) * 60, (k) => at(k, hsh(ri, k + 3) < 0.5 ? 1 : -1, 0.8, 3, 0.5, 0, Math.floor(hsh(ri, k) * 3)));
    else if (code === 6) along(48, 12 + hsh(ri, 5) * 40, (k) => { const a = P[k], pk = KIND[Math.round((a[1] - GZ0) / STEP) * NX + Math.round((a[0] - GX0) / STEP)]; if (pk === 2) at(k, hsh(ri, k) < 0.5 ? 1 : -1, 1.2, 2, 0.8, 0); }); // park içi yollarda bank
    if (code === 2 || code === 3) { along(270, 120 + hsh(ri, 7) * 200, (k) => at(k, 1, 1.4, 4, 0.7, 1, Math.floor(hsh(ri, k) * 4)));                                           // reklam panosu
      along(950, 300 + hsh(ri, 8) * 600, (k) => at(k, hsh(ri, k) < 0.5 ? 1 : -1, 2.6, 5, 1.6, 0, Math.floor(hsh(ri, k + 1) * 2))); }                                            // büfe
    // levhalar: 0 dur, 1 hız sınırı, 2 tek yön, 3 yaya geçidi
    const eEnd = ends.get(key(P[n - 1][0], P[n - 1][1])) || [], eSt = ends.get(key(P[0][0], P[0][1])) || [];
    if (len > 40 && code >= 6 && eEnd.length >= 3 && eEnd.some((c) => c < code && c <= 4)) at(n - 3, 1, 0.7, 6, 0.3, 1, 0);
    if (len > 40 && code >= 6 && !one && eSt.length >= 3 && eSt.some((c) => c < code && c <= 4)) at(2, -1, 0.7, 6, 0.3, 1, 0);
    if (len > 160 && code <= 4) at(7, 1, 0.7, 6, 0.3, 1, 1);
    if (one && len > 50 && eSt.length >= 3) at(3, 1, 0.7, 6, 0.3, 1, 2);
    if (len > 60 && code <= 4 && eEnd.length >= 3) at(n - 5, 1, 0.7, 6, 0.3, 1, 3);
  });
  // ---- çarşılar ve seyyar satıcılar: tür 7 tezgâh (0 manav, 1 balıkçı, 2 baharat/lokum, 3 hediyelik), tür 8 araba (0 kestane, 1 mısır, 2 midye, 3 çay ocağı) ----
  { const ZONES = [[3823, 3649, 240], [2215, -2190, 175], [-700, 760, 300], [-800, 1150, 260], [-126, -1194, 135], [3151, -299, 155], [3990, -2660, 100]]; // Kadıköy, Beşiktaş, Eminönü–Tahtakale, Mahmutpaşa, Balık Pazarı, Üsküdar, Ortaköy
    const inZ = (x, z) => ZONES.some(([a, b, r]) => Math.hypot(x - a, z - b) < r);
    const freeS = (x, z, r) => { if (isWater(x, z) || nearLamp(x, z) || lmAt(x, z, 1) || SP.rings.some((ring) => pip(ring, x, z))) return false; for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (inBuilding(x + a, z + b)) return false; return true; };
    const used = []; const clear = (x, z, d) => { for (let i = F.length - 5; i >= 0; i -= 5) { if (F[i] !== 7 && F[i] !== 8 && F[i] !== 1 && F[i] !== 5) continue; if (Math.hypot(F[i + 1] / 10 - x, F[i + 2] / 10 - z) < d) return false; } return true; }; void used;
    R.forEach((r, ri) => {
      const code = r.w[0]; if (r.bridge || code < 6 || code > 7) return; const P = r.pts, n = P.length; if (n < 5) return; const mid = P[n >> 1], zone = inZ(mid[0], mid[1]); if (!zone && code !== 7) return;
      const hw0 = r.w[1] / 2; let side = hsh(ri, 11) < 0.5 ? 1 : -1;
      const place = (k, type, off, rad, v, gap) => { if (k < 2 || k > n - 3) return; const a = P[k - 1], b = P[k + 1]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const hw = r.hw ? r.hw[k] : hw0;
        for (const sd of [side, -side]) { const x = P[k][0] - dz * sd * (hw + off), z = P[k][1] + dx * sd * (hw + off); if (!freeS(x, z, rad) || !clear(x, z, gap)) continue; const o = roadNear(x, z, 8); if (o && o[0] < hw + off - 0.3) continue; put(type, x, z, Math.atan2(dz * sd, -dx * sd), v); side = -sd; return; } };
      if (zone) { for (let k = 2 + Math.floor(hsh(ri, 12) * 2); k < n - 2; k += 2) if (hsh(ri, k * 3 + 1) < 0.78) place(k, 7, 0.38, 0.6, Math.floor(hsh(ri, k + 40) * 4), 3.4);
        for (let k = 5; k < n - 2; k += 11) place(k, 8, 0.5, 0.5, Math.floor(hsh(ri, k + 80) * 4), 9); }
      else for (let k = 6 + Math.floor(hsh(ri, 13) * 20); k < n - 2; k += 30) place(k, 8, 0.6, 0.5, Math.floor(hsh(ri, k + 80) * 4), 25); // yaya sokaklarında arada bir araba
    });
    // iskelelerin ve keşif noktalarının yanına birer seyyar satıcı
    for (const q of shoreOut.piers) for (const [a, b, v] of [[-13, 6.5, 0], [12, 7.5, 2]]) { const x = q.x + q.ox * b - q.oz * a, z = q.z + q.oz * b + q.ox * a; if (!isWater(x, z) && !inBuilding(x, z) && clear(x, z, 4)) put(8, x, z, Math.atan2(q.ox, q.oz), v); }
  }
  // ---- istasyon girişleri (gerçek yerler; yola en yakın boş kaldırım noktasına oturtulur) ve benzinlikler ----
  { const LON0 = 28.979, LAT0 = 41.0235, KXc = 84034, KZc = 110574;
    // [tür, ad, enlem, boylam] tür: M metro, R Marmaray, T Tünel, F füniküler
    const ST = [['M', 'Taksim', 41.0370, 28.9858], ['M', 'Şişhane', 41.0286, 28.9735], ['M', 'Vezneciler', 41.0128, 28.9595], ['M', 'Osmanbey', 41.0530, 28.9875], ['M', 'Aksaray', 41.0115, 28.9483], ['M', 'Emniyet-Fatih', 41.0176, 28.9393], ['M', 'Topkapı-Ulubatlı', 41.0245, 28.9302],
      ['M', 'Yenikapı', 41.0050, 28.9512], ['M', 'Kadıköy', 40.9905, 29.0225], ['M', 'Fıstıkağacı', 41.0283, 29.0280], ['M', 'Bağlarbaşı', 41.0215, 29.0353], ['M', 'Altunizade', 41.0222, 29.0456], ['M', 'Üsküdar', 41.0262, 29.0146],
      ['R', 'Sirkeci', 41.0152, 28.9768], ['R', 'Üsküdar', 41.0254, 29.0156], ['R', 'Ayrılık Çeşmesi', 41.0002, 29.0301], ['R', 'Yenikapı', 41.0044, 28.9524], ['R', 'Söğütlüçeşme', 40.9912, 29.0375], ['R', 'Kazlıçeşme', 40.9925, 28.9178],
      ['F', 'Kabataş', 41.0340, 28.9920], ['F', 'Taksim', 41.0366, 28.9866], ['T', 'Karaköy', 41.0227, 28.9744], ['T', 'Beyoğlu', 41.0277, 28.9741]];
    const stations = [], taken = [];
    const spot = (tx, tz, maxD, rad, off) => { let best = null, bd = maxD; for (const r of R) { const code = r.w[0]; if (r.bridge || code < 2 || code > 7 || code === 5) continue; const P = r.pts, n = P.length, hw0 = r.w[1] / 2; if (Math.abs(P[0][0] - tx) > 1200 || Math.abs(P[0][1] - tz) > 1200) continue;
        for (let k = 2; k < n - 2; k++) { const d0 = Math.hypot(P[k][0] - tx, P[k][1] - tz); if (d0 > bd + 12) continue; const a = P[k - 1], b = P[k + 1]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const hw = r.hw ? r.hw[k] : hw0;
          for (const sd of [1, -1]) { const x = P[k][0] - dz * sd * (hw + off), z = P[k][1] + dx * sd * (hw + off), d = Math.hypot(x - tx, z - tz); if (d >= bd || !free(x, z, rad) || taken.some((q) => Math.hypot(q[0] - x, q[1] - z) < 14)) continue; let ok = true; for (const e of [-rad, rad]) if (!free(x + dx * e, z + dz * e, rad * 0.6)) ok = false; if (!ok) continue; bd = d; best = { x, z, yaw: Math.atan2(dz * sd, -dx * sd) }; } } }
      return best; };
    for (const [t, name, la, lo] of ST) { const tx = (lo - LON0) * KXc, tz = -(la - LAT0) * KZc; if (tx < GX0 + 60 || tz < GZ0 + 60 || tx > GX0 + (NX - 1) * STEP - 60 || tz > GZ0 + (NZ - 1) * STEP - 60) continue; const b = spot(tx, tz, 170, 2.4, 2.9); if (!b) continue; taken.push([b.x, b.z]); stations.push({ t, n: name, x: +b.x.toFixed(1), z: +b.z.toFixed(1), yaw: +b.yaw.toFixed(3), d: Math.round(Math.hypot(b.x - tx, b.z - tz)) }); }
    // benzinlik + tamirci: ana yol kenarında 28 × 15 m boş, düz arsa; birbirinden en az 1,3 km uzak
    const fuel = [], cand = [];
    R.forEach((r, ri) => { const code = r.w[0]; if (r.bridge || code < 1 || code > 3) return; const P = r.pts, n = P.length, hw0 = r.w[1] / 2;
      for (let k = 6; k < n - 6; k += 4) { const a = P[k - 1], b = P[k + 1]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const hw = r.hw ? r.hw[k] : hw0, sd = 1, cx = P[k][0] - dz * sd * (hw + 10.5), cz = P[k][1] + dx * sd * (hw + 10.5);
        if (Math.hypot(P[k + 5][0] - P[k - 5][0], P[k + 5][1] - P[k - 5][1]) < 48) continue; // yol düz olmalı
        let ok = true, h0 = 1e9, h1 = -1e9; for (let u = -14; u <= 14 && ok; u += 3.5) for (let v = -8.5; v <= 10.8; v += 3.2) { const x = cx + dx * u - dz * sd * v, z = cz + dz * u + dx * sd * v; if (isWater(x, z) || inBuilding(x, z) || lmAt(x, z, 1) || SP.rings.some((ring) => pip(ring, x, z))) { ok = false; break; } if (v > -6) { const o = roadNear(x, z, 7); if (o && o[0] < o[1] + 1.2) { ok = false; break; } } const h = sampleF(x, z); h0 = Math.min(h0, h); h1 = Math.max(h1, h); }
        if (!ok || h1 - h0 > 1.3 || h0 < 0.6) continue; if (WSR.some((q) => cx > q[0] - 140 && cx < q[2] + 140 && cz > q[1] - 140 && cz < q[3] + 140)) continue; // cami, kilise yanına benzinlik konmaz
        if (shoreOut.piers.some((q) => Math.hypot(q.x - cx, q.z - cz) < 300) || [[630, -1455], [-100, 1850], [-1000, 1500], [-560, 670], [3780, 3500], [2850, -255], [4000, -2650], [2300, -2050], [-330, 119], [0, 800], [1812, -1722], [-400, -236], [82, 1655]].some(([a, b]) => Math.hypot(a - cx, b - cz) < 450)) continue; // iskele ve meydanlara da
        cand.push([hsh(ri, k), cx, cz, Math.atan2(dz * sd, -dx * sd), code]); } });
    cand.sort((a, b) => a[0] - b[0]);
    for (const c of cand) { if (fuel.length >= 16) break; if (fuel.some((f) => Math.hypot(f.x - c[1], f.z - c[2]) < 1300) || stations.some((q) => Math.hypot(q.x - c[1], q.z - c[2]) < 40)) continue; fuel.push({ x: +c[1].toFixed(1), z: +c[2].toFixed(1), yaw: +c[3].toFixed(3) }); }
    // benzinlik arsasındaki mobilya ve ağaçlar kalkar
    { const inLot = (x, z) => fuel.some((f) => { const dx = x - f.x, dz = z - f.z, c = Math.cos(f.yaw), s2 = Math.sin(f.yaw), u = dx * c - dz * s2, v = dx * s2 + dz * c; return Math.abs(u) < 15 && v > -11.5 && v < 11.5; }); let w = 0, rem = 0; for (let i = 0; i < F.length; i += 5) { if (inLot(F[i + 1] / 10, F[i + 2] / 10)) { rem++; continue; } for (let q = 0; q < 5; q++) F[w++] = F[i + q]; } F.length = w; cityLots.push(inLot); void rem; for (let i = lampsOut.length - 1; i >= 0; i--) if (inLot(lampsOut[i][0], lampsOut[i][1])) lampsOut.splice(i, 1); }
    fs.writeFileSync(`${OUT}/citylife.json`, JSON.stringify({ note: 'istasyon girişleri (t: M metro, R Marmaray, T Tünel, F füniküler; yerler yaklaşık, en yakın kaldırıma oturtuldu) ve benzinlik+tamirci arsaları (yön: yola bakan)', stations, fuel }));
    log(`şehir hayatı: ${stations.length}/${ST.length} istasyon girişi (yerinden en çok ${Math.max(0, ...stations.map((q) => q.d))} m kaydı), ${fuel.length} benzinlik (${cand.length} uygun arsadan); tezgâh ${cnt[7] || 0}, seyyar satıcı ${cnt[8] || 0}`); }
  fs.writeFileSync(`${OUT}/furniture.json`, JSON.stringify({ note: '[tür, x*10, z*10, yön*100, çeşit] beşlileri. Türler: 0 çöp kutusu, 1 durak, 2 bank, 3 saksı, 4 reklam panosu, 5 büfe, 6 levha, 7 çarşı tezgâhı, 8 seyyar satıcı arabası', items: F }));
  audit.mobilya = cnt; log(`sokak mobilyası: ${F.length / 5} parça ${JSON.stringify(cnt)}`); }
fs.writeFileSync(`${OUT}/roads.json`, JSON.stringify({ note: 'OSM (c) OpenStreetMap contributors, ODbL. v2: yol ekseni (köprülerde 5 m noktalar + güverte yüksekliği). [kod, genişlik, şerit, tekyön, köprü, xz..., (köprü y... | 0), (yarı genişlikler)]', codes: world.codes, ways: roadsOut, names, trams: world.trams /* oyun okumaz; istanbul3d-v2-src/tools/istiklal_plan.py kullanır */, lamps: lampsOut }));
log(`roads.json ${(fs.statSync(`${OUT}/roads.json`).size / 1e6).toFixed(2)} MB`);

// ---------- ağaçlar ----------
{
  const inG = (t) => t[0] > GX0 + 5 && t[1] > GZ0 + 5 && t[0] < GX0 + (NX - 1) * STEP - 5 && t[1] < GZ0 + (NZ - 1) * STEP - 5;
  const T0 = [...scene.trees, ...bjk.trees, ...asia.trees.filter(inG)]; let tSea = 0, tRoad = 0, tBld = 0, tHar = 0;
  { // haritanın ağaçları: kuzeyin tamamı; geri kalan yerde yalnız oyunda ağaç bulunmayan park ve bahçelere (Beylerbeyi, Yıldız, koru…). Biçimler oyununki.
    const C = 9, G0 = new Set(), k = (x, z) => Math.floor(x / C) * 100003 + Math.floor(z / C); for (const t of T0) G0.add(k(t[0], t[1]));
    for (const f of ['trees_n.bin', 'trees.bin']) { const b = fs.readFileSync(`${Y2}/${f}`), a = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
      for (let i = 0; i < a.length; i += 4) { const x = cx_(a[i]), z = a[i + 2], v = a[i + 3], tur = v >= 8 ? Math.floor(v / 8) - 1 : 0, ol = v >= 8 ? v % 8 : v; if (!inG([x, z])) continue; if (z >= V2M.z0) { if (!yesil(SINIF(x, z))) continue; let var_ = false; for (let p = -1; p <= 1 && !var_; p++) for (let q = -1; q <= 1; q++) if (G0.has(k(x + p * C, z + q * C))) { var_ = true; break; } if (var_) continue; }
        T0.push([Math.round(x * 10) / 10, Math.round(z * 10) / 10, Math.max(0.6, Math.min(1.6, ol)), tur === 1 || tur === 3 ? 2 : (i >> 2) % 2 ? 0 : 1]); tHar++; } } }
  const T = T0.filter((t) => { if (isWater(t[0], t[1]) || (SD[Math.round((t[1] - GZ0) / STEP) * NX + Math.round((t[0] - GX0) / STEP)] ?? 99) < 1.5) { tSea++; return false; } const nr = roadNear(t[0], t[1], 12); if (nr && nr[0] < nr[1] + 0.6) { tRoad++; return false; } if (inBuilding(t[0], t[1]) || lmAt(t[0], t[1], 1) || cityLots.some((f) => f(t[0], t[1]))) { tBld++; return false; } return true; });
  audit.agaclar = { toplam: T0.length, denizdeVeyaRihtimda: tSea, yolda: tRoad, binaIcinde: tBld, haritadan: tHar, kalan: T.length };
  const buf = Buffer.alloc(T.length * 10);
  T.forEach((t, i) => { buf.writeFloatLE(t[0], i * 10); buf.writeFloatLE(t[1], i * 10 + 4); buf.writeUInt8(Math.min(255, Math.round((t[2] ?? 1) * 100)), i * 10 + 8); buf.writeUInt8(t[3] ?? 0, i * 10 + 9); });
  fs.writeFileSync(`${OUT}/trees.bin`, buf);
  log(`trees.bin ${T.length} ağaç`);
}

// ---------- önemli yapılar (GLB modelleri istanbul3d/models içinde) ----------
const [lon0, lat0] = scene.origin; const kx = Math.cos(lat0 * Math.PI / 180) * 111320;
const LM = ['ayasofya', 'sultanahmet', 'yenicami', 'galata', 'rustempasa', 'nusretiye', 'ayatriada', 'stantoine', 'topkapi', 'dikilitas', 'ormedikilitas', 'yilanlisutun', 'almancesmesi'];
const landmarks = [];
for (const id of LM) {
  const f = path.resolve(MAP, `../models/${id}.anchor.json`); if (!fs.existsSync(f)) continue;
  const a = J(f); const x = (a.anchor.lon - lon0) * kx, z = -(a.anchor.lat - lat0) * 110574;
  landmarks.push({ id, name: a.name, model: a.model_web, x: +x.toFixed(2), z: +z.toFixed(2), y: +sampleF(x, z).toFixed(2), ry: a.three_rotation_y_rad, s: a.scale_m });
}

// ---------- ek anıtlar: eski haritanın hazır verisinden (kubbeler, minareler, Süleymaniye, surlar, su kemeri) ----------
{
  const yap = J(`${MAP}/yapilar.json`), w11 = J(`${MAP}/wm11_landmarks.json`), w15 = J(`${MAP}/wm15.json`), aq = J(`${MAP}/aqueduct.json`), wallsJ = J(`${MAP}/walls.json`), kap = J(`${MAP}/kapalicarsi.json`), dol = J(`${MAP}/dolmabahce_fix.json`);
  const inMap = (x, z) => inScene(x, z) || inZone(x, z) || EXT.side(x, z) === 2 || (x > 3250 && z < -1700 && inV2(x, z)) || z < V2M.z0;
  const r1 = (v) => Math.round(v * 10) / 10;
  // camiler: kubbe + minareler (büyük modeli olanların yanındakiler hariç)
  const sul = scene.landmarks.find((l) => l.id === 'suleymaniye');
  const big = [...landmarks.map((l) => [l.x, l.z]), [sul.label[0], sul.label[1]], ...SP.centers];
  const mosques = J(`${MAP}/mosques.json`).mosques.filter((m) => inMap(m.x, m.z) && !isWater(m.x, m.z) && !big.some(([x, z]) => Math.hypot(x - m.x, z - m.z) < 75))
    .map((m) => [r1(m.x), r1(m.z), m.r, m.y, (m.m || []).filter((q) => !isWater(q[0], q[1])).map((q) => [r1(q[0]), r1(q[1]), q[2], q[3]])]);
  // surlar: yolu kesen parçalar çıkarılır (kapı boşluğu)
  let cut = 0;
  const boxes = [];
  for (const b of wallsJ.boxes) { // uzun parçalar ~10 m'lik dilimlere bölünür; yolun üstüne gelen dilim atılır
    if (b[7] === 'scarp') continue; const [x, , z, len, h, th, ang, ty] = b, cx = Math.cos(ang), sx = Math.sin(ang), n = Math.max(1, Math.round(len / 10)), sl = len / n;
    for (let q = 0; q < n; q++) {
      const o = -len / 2 + (q + 0.5) * sl, px = x + cx * o, pz = z - sx * o; if (!inMap(px, pz) || isWater(px, pz)) continue;
      let hit = false; for (const e of [-sl / 2, 0, sl / 2]) { const nr = roadNear(px + cx * e, pz - sx * e, 16); if (nr && nr[0] < nr[1] + th / 2 + 1.2 && nr[2] <= 6) hit = true; }
      if (hit) { cut++; continue; } boxes.push([px, 0, pz, sl + 0.05, h, th, ang, ty]);
    }
  }
  const towers = wallsJ.tpolys.filter((t) => inMap(t.p[0], t.p[1])).map((t) => ({ p: t.p.map(r1), h: t.h }));
  // keşif noktaları: bilgi metni Doğancan'ın yapı tablosundan (yapilar.json, özetin ilk cümlesi)
  // özetin ilk cümlesi; "II." ya da "I." gibi kısaltmalarda kesilmez
  const fact = (k) => { const t = (yap[k]?.ozet_tr || '').trim(); for (let i = 40; i < t.length; i++) { if (!'.!?'.includes(t[i])) continue; if (i + 1 < t.length && !(t[i + 1] === ' ' && /[A-ZÇĞİÖŞÜ0-9]/.test(t[i + 2] || ''))) continue; const w = t.slice(0, i).split(/\s/).pop(); if (/^([IVXLC]+|[A-ZÇĞİÖŞÜ]|\d+)$/.test(w)) continue; return t.slice(0, i + 1); } return t; };
  for (const L of landmarks) { const key = { ayasofya: 'Ayasofya', sultanahmet: 'Sultanahmet Camii', yenicami: 'Yeni Cami', galata: 'Galata Kulesi', rustempasa: 'Rüstem Paşa Camii', nusretiye: 'Nusretiye Camii', stantoine: 'Sent Antuan', topkapi: 'Topkapı Sarayı', dikilitas: 'Dikilitaş', almancesmesi: 'Alman Çeşmesi' }[L.id]; if (key && yap[key]) L.fact = fact(key); }
  const cen = (ring) => { let x = 0, z = 0; for (let i = 0; i < ring.length; i += 2) { x += ring[i]; z += ring[i + 1]; } return [x / (ring.length / 2), z / (ring.length / 2)]; };
  const mid = aq.line[aq.line.length >> 1];
  const wallPt = (() => { let best = null, bd = 1e9; for (const b of boxes) { if (b[7] !== 'wall') continue; const nr = roadNear(b[0], b[2], 60); const d = (nr ? nr[0] : 500) + Math.abs(b[2] - 1400) * 0.05; if (d < bd) { bd = d; best = [b[0], b[2]]; } } return best; })();
  const galB = (() => { const a = shoreOut.piers.find((q) => q.name === 'EMİNÖNÜ'), c = shoreOut.piers.find((q) => q.name === 'KARAKÖY'); if (!a || !c) return null; let best = null, bd = 400; for (const r of R) { if (!r.bridge || r.w[0] > 3) continue; const m = r.pts[r.pts.length >> 1], d = Math.hypot(m[0] - (a.x + c.x) / 2 + 160, m[1] - (a.z + c.z) / 2); if (d < bd && isWater(m[0], m[1])) { bd = d; best = m; } } return best; })();
  const EX = [
    ['suleymaniye', 'Süleymaniye Camii', 'Süleymaniye', sul.label, 130], ['kapalicarsi', 'Kapalıçarşı', 'Kapalıçarşı', cen(kap.outline), 210], ['nuruosmaniye', 'Nuruosmaniye Camii', 'Nuruosmaniye', [w11.nuruosmaniye.x, w11.nuruosmaniye.z], 75],
    ['misir', 'Mısır Çarşısı', 'Mısır Çarşısı', [w11.misir.x, w11.misir.z], 90], ['fatih', 'Fatih Camii', 'Fatih Camii', [w11.fatih.x, w11.fatih.z], 120], ['kucukayasofya', 'Küçük Ayasofya', 'Küçük Ayasofya', [w11.kucukayasofya.x, w11.kucukayasofya.z], 70],
    ['beyazitkulesi', 'Beyazıt Kulesi', 'Beyazıt Kulesi', [w15.beyazit_tower.x, w15.beyazit_tower.z], 90], ['bozdogan', 'Bozdoğan Kemeri', 'Bozdoğan Kemeri', mid, 90], ['surlar', 'Kara Surları', 'Kara Surları', wallPt, 90],
    ['yedikule', 'Yedikule', 'Yedikule', w15.yedikule?.rtowers?.[1], 150], ['galatakoprusu', 'Galata Köprüsü', 'Galata Köprüsü', galB, 60], ['taksim', 'Taksim Cumhuriyet Anıtı', 'Taksim', [w11.taksim_anit.x, w11.taksim_anit.z], 70],
    // harita büyütme: Ortaköy, köprü ve Anadolu yakası (yerler v2 haritasının etiketlerinden, bilgi Doğancan'ın yapı tablosundan)
    ['ortakoy', 'Ortaköy Camii', 'Ortaköy Camii', [ORTAKOY.x, ORTAKOY.z], 110], ['bogazkoprusu', '15 Temmuz Şehitler Köprüsü', '15 Temmuz Şehitler Köprüsü', BOSB ? [BOSB.x, BOSB.z] : null, 220],
    ['kizkulesi', 'Kız Kulesi', 'Kız Kulesi', [2344, 214], 90] /* kule denizde: Salacak kıyı yolundan görülür */, ['mihrimahuskudar', 'Mihrimah Sultan Camii (Üsküdar)', 'Mihrimah Sultan', [3108, -376], 95], ['semsipasa', 'Şemsi Paşa Camii', 'Şemsi Paşa Camii', [2719, -272], 75],
    ['selimiyecami', 'Selimiye Camii', 'Selimiye Camii', [3133, 1537], 90], ['selimiyekisla', 'Selimiye Kışlası', 'Selimiye Kışlası', [3099, 1736], 210], ['karacaahmet', 'Karacaahmet Mezarlığı', 'Karacaahmet Mezarlığı', [3304, 930], 200],
    ['sakirin', 'Şakirin Camii', 'Şakirin Camii', [3803, 1157], 90], ['haydarpasa', 'Haydarpaşa Garı', 'Haydarpaşa Garı', [3318, 3030], 150],
    // kuzey (yerler haritanın etiketlerinden; son alan bilgi metni)
    ['rumelihisari', 'Rumeli Hisarı', '', [cx_(6480), -6780], 170, "Fatih Sultan Mehmed, Boğaz'ı denetlemek için 1452'de yaklaşık dört ayda yaptırdı."], ['perilikosk', 'Perili Köşk', '', [cx_(6518), -7251], 80, "Yusuf Ziya Paşa Köşkü; kırmızı tuğlalı cephesi ve kulesiyle Rumeli Hisarı kıyısının simgesi."],
    ['bogaziciuni', 'Boğaziçi Üniversitesi', '', [cx_(5950), -6850], 190, "1863'te Robert Kolej olarak kuruldu, 1971'de üniversite oldu."], ['misirkons', 'Hidiva Sarayı', '', [cx_(5468), -5629], 90, "Bebek kıyısında, 1902'de Art Nouveau üslubunda yapıldı; bugün Mısır Başkonsolosluğu."],
    ['sapphire', 'İstanbul Sapphire', '', [cx_(2265), -6797], 150, "261 metrelik kule; 2011'de açıldığında Türkiye'nin en yüksek binasıydı."], ['adliye', 'İstanbul Adalet Sarayı', '', [cx_(115), -5027], 190, "Çağlayan'da 2011'de açıldı; Avrupa'nın en büyük adliye binalarından."],
    ['santral', 'Silahtarağa Elektrik Santrali', '', [cx_(-2760), -4900], 170, "Osmanlı'nın kent ölçeğindeki ilk elektrik santrali (1914); bugün enerji müzesi."], ['kuleli', 'Kuleli Askerî Lisesi', '', [cx_(6349), -3860], 150, "19. yüzyılda süvari kışlası olarak yapıldı; adını iki yanındaki kulelerden alır."],
    ['dolmabahce', 'Dolmabahçe Sarayı', 'Dolmabahçe', cen(dol.platform.ring), 170], ['ciragan', 'Çırağan Sarayı', 'Çırağan Sarayı', bjk.poi?.['Çırağan Sarayı'] || [w11.ciragan.x, w11.ciragan.z], 110], // eski verideki nokta 200 m içeride, yamaçtaydı; saray kıyıda
  ];
  const added = [];
  for (const [id, name, key, pos, r, bilgi] of EX) {
    if (!pos || !inMap(pos[0], pos[1])) continue; let ok = false; for (let a = 0; a < 16 && !ok; a++) for (const d of [0, r * 0.5, r * 0.9]) { if (roadNear(pos[0] + Math.cos(a * 0.39) * d, pos[1] + Math.sin(a * 0.39) * d, 14)) { ok = true; break; } }
    if (!ok) continue; // arabayla yaklaşılamıyor
    landmarks.push({ id, name, model: null, x: +pos[0].toFixed(1), z: +pos[1].toFixed(1), y: +sampleF(pos[0], pos[1]).toFixed(2), ry: 0, s: 1, r, fact: bilgi || fact(key) }); added.push(id);
  }
  log(`ek anıtlar: ${mosques.length} cami (${mosques.reduce((a, m) => a + m[4].length, 0)} minare), sur ${boxes.length} parça (${cut} parça yol için açıldı), ${towers.length} burç; keşif +${added.length}: ${added.join(' ')}`);
}

{ // binalar: anıt modelinin içinde kalan sıradan binalar, denizde kalanlar; başlangıç noktaları
  const PRm = { ayasofya: 45, sultanahmet: 50, yenicami: 34, rustempasa: 16, galata: 8, nusretiye: 14, ayatriada: 14, stantoine: 20 };
  const hit = {}; let seaB = 0;
  for (const o of blds) { if (isWater(o.cx, o.cz)) seaB++; for (const L of landmarks) { const r = PRm[L.id]; if (r && Math.hypot(o.cx - L.x, o.cz - L.z) < r) hit[L.id] = (hit[L.id] || 0) + 1; } }
  audit.binalar = { toplam: blds.length, denizde: seaB, anitIcinde: hit };
  audit.baslangic = spawns.spawns.map((sp) => { const nr = roadNear(sp.x, sp.z, 20); return [sp.id, nr ? +nr[0].toFixed(1) : 'yol yok', isWater(sp.x, sp.z) ? 'SU' : 'kara', inBuilding(sp.x, sp.z) ? 'BİNA' : 'açık']; });
}
// yeni başlangıç noktaları: hedefe en yakın cadde noktası
for (const [id, tx, tz, label] of [['uskudar', 2850, -255, 'Üsküdar'], ['kadikoy', 3780, 3500, 'Kadıköy'], ['ortakoy', 4000, -2668, 'Ortaköy'], ['mecidiyekoy', 1420, -4900, 'Mecidiyeköy'], ['levent', 2700, -6480, 'Levent'], ['bebek', 5446, -5640, 'Bebek'], ['rumelihisari', 6535, -6800, 'Rumeli Hisarı']]) {
  let best = null, bd = 300; for (const r of R) { if (r.bridge || r.w[0] < 2 || r.w[0] > 6) continue; for (let i = 1; i + 1 < r.pts.length; i++) { const d = Math.hypot(r.pts[i][0] - tx, r.pts[i][1] - tz); if (d < bd && !inBuilding(r.pts[i][0], r.pts[i][1])) { bd = d; best = [r, i]; } } }
  if (best) { const [r, i] = best; spawns.spawns.push({ id, x: +r.pts[i][0].toFixed(1), z: +r.pts[i][1].toFixed(1), yaw: +Math.atan2(r.pts[i + 1][0] - r.pts[i - 1][0], r.pts[i + 1][1] - r.pts[i - 1][1]).toFixed(3), road: label }); }
}
// arabalı vapur iskeleleri (Sirkeci – Harem): yolcu iskelesinin yanında, rıhtım kenarında; önü açık deniz, çevresi boş, yola yakın bir nokta
const carferry = [];
for (const [id, pier, label] of [['sirkeci', 'SİRKECİ', 'Sirkeci'], ['harem', 'HAREM', 'Harem']]) {
  const P0 = shoreOut.piers.find((q) => q.name === pier); if (!P0) continue; let best = null, bs = -1e9;
  for (const L of shoreOut.lines) { const m = L.p.length / 2; for (let i = 3; i < m - 3; i++) { if (L.n[i] === '1') continue; const x = L.p[2 * i], z = L.p[2 * i + 1], d = Math.hypot(x - P0.x, z - P0.z); if (d < 55 || d > 260) continue;
      const tx = L.p[2 * i + 4] - L.p[2 * i - 4], tz = L.p[2 * i + 5] - L.p[2 * i - 3], l = Math.hypot(tx, tz) || 1, ox = -tz / l, oz = tx / l; // denize doğru
      if (![24, 50, 80, 110].every((q) => isWater(x + ox * q, z + oz * q)) || ![-22, 0, 22].every((q) => isWater(x + ox * 40 + (tx / l) * q, z + oz * 40 + (tz / l) * q))) continue;
      // rıhtım düz olmalı: iki yanda 20 m aynı doğrultu
      const t2x = L.p[2 * i + 8] - L.p[2 * i], t2z = L.p[2 * i + 9] - L.p[2 * i + 1], t3x = L.p[2 * i] - L.p[2 * i - 8], t3z = L.p[2 * i + 1] - L.p[2 * i - 7]; if ((t2x * tx + t2z * tz) / (Math.hypot(t2x, t2z) * l || 1) < 0.96 || (t3x * tx + t3z * tz) / (Math.hypot(t3x, t3z) * l || 1) < 0.96) continue;
      let clear = true; for (const a of [4, 10, 16, 22]) for (const b of [-7, 0, 7]) { const qx = x - ox * a + (tx / l) * b, qz = z - oz * a + (tz / l) * b; if (inBuilding(qx, qz) || lmAt(qx, qz, 1) || isWater(qx, qz)) clear = false; } if (!clear) continue;
      const nr = roadNear(x - ox * 22, z - oz * 22, 90); if (!nr) continue; const sc = -nr[0] - d * 0.05; if (sc > bs) { bs = sc; best = { id, name: label, x: +x.toFixed(1), z: +z.toFixed(1), ox: +ox.toFixed(3), oz: +oz.toFixed(3), road: +nr[0].toFixed(0) }; } } }
  if (best) carferry.push(best);
}
log(`arabalı vapur iskeleleri: ${carferry.map((c) => `${c.name} (${c.x}, ${c.z}; yola ${c.road} m)`).join(' · ') || 'yer bulunamadı'}; başlangıç noktaları: ${spawns.spawns.map((sp) => sp.id).join(' ')}`);
console.log('DENETİM', JSON.stringify(audit, null, 1));
fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify({
  note: 'İstanbul 3D Sürüş v2 verisi. OSM (c) OpenStreetMap contributors (ODbL); arazi Copernicus DEM GLO-30 (© DLR, Airbus DS). Yükseklikler yaklaşık.',
  grid: { x0: GX0, z0: GZ0, step: STEP, nx: NX, nz: NZ },
  palette: scene.palette,
  chunk: CH, chunks: index,
  spawns: spawns.spawns, asya: ASYA,
  carferry,
  landmarks,
  // eski haritanın görünüm kuralları için: tarihî yarımada sınırı (z), Sultanahmet ve Galata merkezleri
  // semt karakteri: [ad, x, z, yarıçap]
  zones: [['balat', 41.0298, 28.9478, 500], ['suleymaniye', 41.0172, 28.9612, 400], ['zeyrek', 41.0200, 28.9560, 300], ['han', 41.0150, 28.9690, 430], ['beyoglu', 41.0335, 28.9785, 620], ['cihangir', 41.0318, 28.9840, 350], ['kumkapi', 41.0045, 28.9640, 420]].map(([n, la, lo, r]) => [n, Math.round((lo - lon0) * kx), Math.round(-(la - lat0) * 110574), r]),
  look: { oldZ: -(41.0195 - lat0) * 110574, sa: [(28.9784 - lon0) * kx, -(41.0066 - lat0) * 110574], gk: [(28.9741 - lon0) * kx, -(41.0256 - lat0) * 110574] },
}));
log('bitti');
