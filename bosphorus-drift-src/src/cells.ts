// Çok kopyalı nesneler (ağaç, seyirci, direk, fener...) 100 m'lik hücrelere bölünür: kadrajda, gölge alanında ya da yakında olmayan hücre hiç çizilmez.
import * as THREE from 'three';

interface Cell { m: THREE.InstancedMesh; /** uzak için sade örgü */ lo: THREE.InstancedMesh | null; loAt: number; x: number; z: number; r: number; far: number }
const list: Cell[] = [];
const tris = (g: THREE.BufferGeometry) => (g.index ? g.index.count : g.attributes.position.count) / 3;
/** hareketli (her karede yeri değişen) olanlar userData.live ile işaretlenir ve bölünmez.
 *  userData.far: bundan uzaktaki hücre çizilmez · userData.lo / loAt: bu uzaklıktan sonra sade örgü kullanılır */
export function splitInstanced(scene: THREE.Object3D, size = 100) {
  const all: THREE.InstancedMesh[] = []; scene.traverse((o) => { const m = o as THREE.InstancedMesh; if (m.isInstancedMesh && !m.userData.live && !m.userData.cell && m.count > 7 && tris(m.geometry) * m.count > 2500) all.push(m); });
  const a = new THREE.Matrix4(), s = new THREE.Vector3(), c = new THREE.Color();
  for (const im of all) {
    const g = im.geometry, by = new Map<string, number[]>(), lo = im.userData.lo as THREE.BufferGeometry | undefined, loAt = (im.userData.loAt as number) || 55, sz0 = lo ? 36 : size, min = lo ? 3500 : 9000; if (!g.boundingSphere) g.computeBoundingSphere(); let big = 0;
    // seyrek türlerde hücre büyür: hücre başına en az ~9000 üçgen, yoksa çizim sayısı boşuna artar
    for (let sz = sz0; sz <= size * 8; sz *= 1.5) { by.clear(); for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, a); s.setFromMatrixScale(a); big = Math.max(big, Math.max(s.x, s.y, s.z)); const k = `${Math.floor(a.elements[12] / sz)},${Math.floor(a.elements[14] / sz)}`; (by.get(k) || by.set(k, []).get(k)!).push(i); } if ((im.count * tris(g)) / by.size > min) break; }
    const far = (im.userData.far as number) || Math.min(1400, Math.max(180, (g.boundingSphere!.radius + g.boundingSphere!.center.length() * 0.5) * big * 270)), inst = Object.entries(g.attributes).filter(([, v]) => (v as THREE.InstancedBufferAttribute).isInstancedBufferAttribute);
    for (const ids of by.values()) {
      const own = (src: THREE.BufferGeometry) => { if (!inst.length) return src; const geo = new THREE.BufferGeometry(); if (src.index) geo.setIndex(src.index); for (const [k, v] of Object.entries(src.attributes)) if (!inst.some(([n]) => n === k)) geo.setAttribute(k, v as THREE.BufferAttribute); for (const [k, v] of inst) { const q = v as THREE.InstancedBufferAttribute, n = q.itemSize, arr = new Float32Array(ids.length * n); ids.forEach((i, j) => { for (let e = 0; e < n; e++) arr[j * n + e] = q.array[i * n + e]; }); geo.setAttribute(k, new THREE.InstancedBufferAttribute(arr, n)); } geo.boundingSphere = g.boundingSphere; return geo; };
      const make = (src: THREE.BufferGeometry) => { const m = new THREE.InstancedMesh(own(src), im.material, ids.length); m.userData.cell = true; ids.forEach((i, j) => { im.getMatrixAt(i, a); m.setMatrixAt(j, a); if (im.instanceColor) { im.getColorAt(i, c); m.setColorAt(j, c); } }); m.castShadow = im.castShadow; m.receiveShadow = im.receiveShadow; m.renderOrder = im.renderOrder; m.computeBoundingSphere(); m.boundingSphere!.radius += 1.5; im.add(m); return m; };
      const m = make(g), b = m.boundingSphere!; list.push({ m, lo: lo ? make(lo) : null, loAt, x: b.center.x, z: b.center.z, r: b.radius, far });
    }
    im.count = 0; im.layers.disableAll(); im.frustumCulled = false; im.castShadow = false;
  }
  return list.length;
}
// ---- birleşik ağlar: uzaklığa göre; kapalı mekânda ayrıca pist dilimine göre (duvarın öbür yanındaki sokak hiç çizilmez)
interface Stat { m: THREE.Object3D; x: number; z: number; r: number; far: number; seg: { s0: number; s1: number; len: number; reach: number } | null }
const stat: Stat[] = []; let path: { x: Float32Array; z: Float32Array; n: number; len: number } | null = null;
/** pist dilimine göre ayıklama için pist noktaları */
export function cullPath(x: Float32Array, z: Float32Array, n: number, len: number) { path = { x, z, n, len }; }
export function trackCull(m: THREE.Mesh, seg: Stat['seg'], far = 1200) { const b = m.geometry.boundingSphere || (m.geometry.computeBoundingSphere(), m.geometry.boundingSphere!); stat.push({ m, x: b.center.x + m.position.x, z: b.center.z + m.position.z, r: b.radius, far, seg }); }
/** uzaktaki hücreleri kapat (her karede) */
export function cullCells(cam: THREE.Vector3) {
  for (const c of list) { const d = Math.hypot(c.x - cam.x, c.z - cam.z) - c.r, v = d < c.far, w = !!c.lo && d > c.loAt; c.m.visible = v && !w; if (c.lo) c.lo.visible = v && w; }
  if (!stat.length) return; let s = 0;
  if (path) { let bd = 1e18, bi = 0; for (let i = 0; i < path.n; i += 3) { const d = (path.x[i] - cam.x) ** 2 + (path.z[i] - cam.z) ** 2; if (d < bd) { bd = d; bi = i; } } s = (bi / path.n) * path.len; }
  for (const c of stat) { let v = Math.hypot(c.x - cam.x, c.z - cam.z) - c.r < c.far; if (v && c.seg && path) { const L = c.seg.len, a = ((c.seg.s0 - s) % L + L) % L, b = ((s - c.seg.s1) % L + L) % L, w = ((c.seg.s1 - c.seg.s0) % L + L) % L, inside = ((s - c.seg.s0) % L + L) % L <= w; v = inside || Math.min(a, b) < c.seg.reach; } c.m.visible = v; }
}
