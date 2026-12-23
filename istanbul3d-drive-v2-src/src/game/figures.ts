// Araçların içindeki insanlar: gerçekçi modellerin duruşa sokulmuş, renkleri köşelerine yazılmış sade hâli (tools/people/figures.mjs üretir).
// Araç geometrisine katılır; ayrı çizim gerektirmez. Dosya gelmezse araçlar boş görünür, oyun sürer.
import * as THREE from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';

let data: { dv: DataView; at: number; ids: Record<string, [number, number, number]> } | null = null;
export async function loadFigures(url: string) {
  try { const r = await fetch(url); if (!r.ok) return; const u = gunzipSync(new Uint8Array(await r.arrayBuffer())), dv = new DataView(u.buffer, u.byteOffset, u.byteLength), n = dv.getUint32(0, true); data = { dv, at: 4 + n, ids: JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))) }; } catch (e) { console.warn('araç içi insanlar yüklenemedi', e); }
}
/** aynı aracın her örneğinde başka kişi görünsün: 1-3 sürücü, 4-5 ön yolcu. Hangisinin çizileceğini araç gölgelendiricisi seçer (carmodel.ts) */
export type Pick = 0 | 1 | 2 | 3 | 4 | 5;
/** (x, y, z): oturanda koltuğun üstü, ayaktakinde ayak altı. Yüzü +z'ye bakar */
export function figure(id: string, x: number, y: number, z: number, pick: Pick = 0): THREE.BufferGeometry[] {
  const m = data?.ids[id]; if (!data || !m) return []; const { dv, at } = data, [n, k, o] = m, b = at + o, q = b + n * 13 + (n & 1), P = new Float32Array(k * 3), N = new Float32Array(k * 3), C = new Float32Array(k * 3), M = new Float32Array(k * 4), c = new THREE.Color();
  for (let i = 0; i < k; i++) {
    const v = dv.getUint16(q + i * 2, true); P[i * 3] = dv.getInt16(b + v * 6, true) / 10000 + x; P[i * 3 + 1] = dv.getInt16(b + v * 6 + 2, true) / 10000 + y; P[i * 3 + 2] = dv.getInt16(b + v * 6 + 4, true) / 10000 + z;
    for (let j = 0; j < 3; j++) N[i * 3 + j] = dv.getInt8(b + n * 6 + v * 3 + j) / 127;
    c.setRGB(dv.getUint8(b + n * 9 + v * 3) / 255, dv.getUint8(b + n * 9 + v * 3 + 1) / 255, dv.getUint8(b + n * 9 + v * 3 + 2) / 255, THREE.SRGBColorSpace).toArray(C, i * 3); M[i * 4] = 0.88 - 0.24 * (dv.getUint8(b + n * 12 + v) / 255); M[i * 4 + 3] = pick * 0.05;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(M, 4)); return [g];
}
