// Yol maskesi: her zemin karosu için yollar bir tuvale çizilir (R = asfalt, G = kaldırım, B = yaya taşı; B'nin 0,72 değeri park yolu).
// Tuval çizgileri yuvarlak uçlu ve birleşimli olduğundan kavşaklar, virajlar ve genişlik değişimleri kendiliğinden temiz birleşir.
import * as THREE from 'three';
import type { Roads, Way } from './roads';
import type { MaskPainter } from './ground';

const WALK = 2.3; // kaldırım genişliği (m)
const SCR = new Map<number, HTMLCanvasElement>();
const scratch = (n: number) => { let c = SCR.get(n); if (!c) { c = document.createElement('canvas'); c.width = c.height = n; SCR.set(n, c); } return c; };

/** park, bahçe ve kıyı patikaları (tools/patika.py → data/patika.bin): yarı genişlik ve [x, z, …] */
export interface Patika { h: number; p: Float32Array }
export function patikaOku(buf: ArrayBuffer): Patika[] {
  if (buf.byteLength < 4) return []; const dv = new DataView(buf), n = dv.getUint32(0, true), out: Patika[] = []; let o = 4;
  for (let i = 0; i < n; i++) { const k = dv.getUint8(o), h = dv.getUint8(o + 1) / 50, p = new Float32Array(k * 2); o += 2; for (let q = 0; q < k * 2; q++) { p[q] = dv.getInt16(o, true) / 4; o += 2; } out.push({ h, p }); }
  return out;
}
/** lots: yol gibi asfalt boyanacak alanlar (benzinlik), her biri [x, z, x, z, …] çokgeni */
export function makeRoadPainter(R: Roads, maxAniso: number, lots: number[][] = [], patika: Patika[] = []): MaskPainter {
  // karo başına yol listesi için kaba ızgara
  const CELL = 160, grid = new Map<number, number[]>();
  const key = (i: number, j: number) => i * 100003 + j;
  for (const w of R.ways) {
    if (w.bridge && !w.solid) continue; // köprüler ayrı geometri (güverte). Dolgu yol zemine de boyanır: kenarında zemin yola değdiği yerde renk aynı kalır
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const P = w.pts;
    for (let k = 0; k < P.length; k += 2) { x0 = Math.min(x0, P[k]); x1 = Math.max(x1, P[k]); z0 = Math.min(z0, P[k + 1]); z1 = Math.max(z1, P[k + 1]); }
    const m = w.width / 2 + WALK + 2;
    for (let i = Math.floor((x0 - m) / CELL); i <= Math.floor((x1 + m) / CELL); i++) for (let j = Math.floor((z0 - m) / CELL); j <= Math.floor((z1 + m) / CELL); j++) { const k = key(i, j); let l = grid.get(k); if (!l) grid.set(k, (l = [])); l.push(w.i); }
  }
  const pg = new Map<number, number[]>(); patika.forEach((q, n) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < q.p.length; k += 2) { x0 = Math.min(x0, q.p[k]); x1 = Math.max(x1, q.p[k]); z0 = Math.min(z0, q.p[k + 1]); z1 = Math.max(z1, q.p[k + 1]); } for (let i = Math.floor((x0 - 2) / CELL); i <= Math.floor((x1 + 2) / CELL); i++) for (let j = Math.floor((z0 - 2) / CELL); j <= Math.floor((z1 + 2) / CELL); j++) { const k = key(i, j); let l = pg.get(k); if (!l) pg.set(k, (l = [])); l.push(n); } });
  const stroke = (c: CanvasRenderingContext2D, w: Way, extra: number, sx: number, x0: number, z0: number, onlyFull: boolean) => {
    const P = w.pts, n = P.length / 2;
    if (!w.hw) { // sabit genişlik: tek çizgi
      c.lineWidth = (w.width + 2 * extra) * sx; c.beginPath();
      for (let k = 0; k < n; k++) { const x = (P[2 * k] - x0) * sx, y = (P[2 * k + 1] - z0) * sx; if (k) c.lineTo(x, y); else c.moveTo(x, y); }
      c.stroke(); return;
    }
    // binalar arasında daralan sokak: iki kenarı ayrı ayrı izleyen tek çokgen (kenarlar pürüzsüz), uçlarda yuvarlak kapak
    const full = w.width / 2, L: number[] = [], Rt: number[] = [];
    const flush = () => {
      if (L.length >= 4) { c.beginPath(); c.moveTo(L[0], L[1]); for (let i = 2; i < L.length; i += 2) c.lineTo(L[i], L[i + 1]); for (let i = Rt.length - 2; i >= 0; i -= 2) c.lineTo(Rt[i], Rt[i + 1]); c.closePath(); c.fill(); }
      L.length = 0; Rt.length = 0;
    };
    for (let k = 0; k < n; k++) {
      const k0 = Math.max(0, k - 1), k1 = Math.min(n - 1, k + 1); let dx = P[2 * k1] - P[2 * k0], dz = P[2 * k1 + 1] - P[2 * k0 + 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const narrow = w.hw[k] < full - 0.3; if (onlyFull && narrow) { flush(); continue; } // sıkışık yerde kaldırıma yer yok
      const h = (w.hw[k] + extra) * sx, x = (P[2 * k] - x0) * sx, y = (P[2 * k + 1] - z0) * sx;
      L.push(x - dz * h, y + dx * h); Rt.push(x + dz * h, y - dx * h);
      if (k === 0 || k === n - 1) { c.beginPath(); c.arc(x, y, h, 0, Math.PI * 2); c.fill(); }
    }
    flush();
  };
  return (x0, z0, size, res) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = res;
    const c = cv.getContext('2d')!; const sx = res / size;
    c.fillStyle = '#000'; c.fillRect(0, 0, res, res);
    c.lineCap = c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
    const seen = new Set<number>(), list: Way[] = [];
    for (let i = Math.floor(x0 / CELL); i <= Math.floor((x0 + size) / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor((z0 + size) / CELL); j++) for (const wi of grid.get(key(i, j)) || []) if (!seen.has(wi)) { seen.add(wi); list.push(R.ways[wi]); }
    // kaldırım (yeşil kanal): cadde ve sokakların iki yanında
    c.strokeStyle = c.fillStyle = '#00ff00';
    for (const w of list) if (w.code >= 2 && w.code <= 6) stroke(c, w, WALK, sx, x0, z0, true);
    // park yolları: mavi kanalın ara değeri (üst üste binen patikalar yaya taşına dönüşmesin diye toplanmaz, büyüğü kalır)
    if (pg.size) { const g = new Set<number>(); for (let i = Math.floor(x0 / CELL); i <= Math.floor((x0 + size) / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor((z0 + size) / CELL); j++) for (const q of pg.get(key(i, j)) || []) g.add(q);
      if (g.size) { c.globalCompositeOperation = 'lighten'; c.strokeStyle = '#0000b8'; for (const q of g) { const { h, p } = patika[q]; c.lineWidth = 2 * h * sx; c.beginPath(); for (let k = 0; k < p.length; k += 2) { const x = (p[k] - x0) * sx, y = (p[k + 1] - z0) * sx; if (k) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); } c.globalCompositeOperation = 'lighter'; } }
    // yaya yolları (mavi kanal)
    c.strokeStyle = c.fillStyle = '#0000ff';
    for (const w of list) if (w.code === 7) stroke(c, w, 0, sx, x0, z0, false);
    // asfalt (kırmızı kanal): ayrı tuvale keskin çizilir, ana tuvale yumuşatılmış hâli basılır. Böylece doku, yol kenarına uzaklığı
    // taşır (0,5 = kenar): kenar her çözünürlükte pürüzsüz çıkar, bordür ve su oluğu bu uzaklıktan çizilir (ground.ts).
    const PAD = 8, a = scratch(res + 2 * PAD), ca = a.getContext('2d')!;
    ca.clearRect(0, 0, a.width, a.height); ca.lineCap = ca.lineJoin = 'round'; ca.strokeStyle = ca.fillStyle = '#ff0000';
    for (const w of list) if (w.code !== 7) stroke(ca, w, 0, sx, x0 - PAD / sx, z0 - PAD / sx, false);
    for (const L of lots) if (Math.abs(L[0] - x0 - size / 2) < size / 2 + 60 && Math.abs(L[1] - z0 - size / 2) < size / 2 + 60) { ca.beginPath(); for (let k = 0; k < L.length; k += 2) ca.lineTo((L[k] - x0) * sx + PAD, (L[k + 1] - z0) * sx + PAD); ca.closePath(); ca.fill(); }
    c.shadowColor = '#ff0000'; c.shadowBlur = res >= 512 ? 2.4 : 0.9; c.shadowOffsetX = res * 3; c.drawImage(a, -PAD - res * 3, -PAD);
    c.shadowColor = 'rgba(0,0,0,0)'; c.shadowBlur = 0; c.shadowOffsetX = 0;
    const t = new THREE.CanvasTexture(cv);
    t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = res >= 512 ? maxAniso : 2; // yol kenarı yatık açıda da keskin kalsın
    t.onUpdate = () => { cv.width = cv.height = 0; }; // ekran kartına geçince tuvalin belleği geri verilir (yakındaki karolarda toplam 50-60 MB)
    return t;
  };
}
