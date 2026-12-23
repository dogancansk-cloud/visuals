// Çok kopyalı nesneler (ağaç, seyirci, direk, fener...) 100 m'lik hücrelere bölünür: kadrajda, gölge alanında ya da yakında olmayan hücre hiç çizilmez.
import * as THREE from 'three';

interface Cell { m: THREE.InstancedMesh; x: number; z: number; r: number; far: number }
const list: Cell[] = [];
const tris = (g: THREE.BufferGeometry) => (g.index ? g.index.count : g.attributes.position.count) / 3;
/** hareketli (her karede yeri değişen) olanlar userData.live ile işaretlenir ve bölünmez */
export function splitInstanced(scene: THREE.Object3D, size = 100) {
  const all: THREE.InstancedMesh[] = []; scene.traverse((o) => { const m = o as THREE.InstancedMesh; if (m.isInstancedMesh && !m.userData.live && !m.userData.cell && m.count > 7 && tris(m.geometry) * m.count > 2500) all.push(m); });
  const a = new THREE.Matrix4(), s = new THREE.Vector3(), c = new THREE.Color();
  for (const im of all) {
    const g = im.geometry, by = new Map<string, number[]>(); if (!g.boundingSphere) g.computeBoundingSphere(); let big = 0;
    // seyrek türlerde hücre büyür: hücre başına en az ~9000 üçgen, yoksa çizim sayısı boşuna artar
    for (let sz = size; sz <= size * 8; sz *= 1.5) { by.clear(); for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, a); s.setFromMatrixScale(a); big = Math.max(big, Math.max(s.x, s.y, s.z)); const k = `${Math.floor(a.elements[12] / sz)},${Math.floor(a.elements[14] / sz)}`; (by.get(k) || by.set(k, []).get(k)!).push(i); } if ((im.count * tris(g)) / by.size > 9000) break; }
    const far = Math.min(1400, Math.max(180, (g.boundingSphere!.radius + g.boundingSphere!.center.length() * 0.5) * big * 270)), inst = Object.entries(g.attributes).filter(([, v]) => (v as THREE.InstancedBufferAttribute).isInstancedBufferAttribute);
    for (const ids of by.values()) {
      let geo = g;
      if (inst.length) { geo = new THREE.BufferGeometry(); if (g.index) geo.setIndex(g.index); for (const [k, v] of Object.entries(g.attributes)) if (!inst.some(([n]) => n === k)) geo.setAttribute(k, v as THREE.BufferAttribute); for (const [k, v] of inst) { const q = v as THREE.InstancedBufferAttribute, n = q.itemSize, arr = new Float32Array(ids.length * n); ids.forEach((i, j) => { for (let e = 0; e < n; e++) arr[j * n + e] = q.array[i * n + e]; }); geo.setAttribute(k, new THREE.InstancedBufferAttribute(arr, n)); } geo.boundingSphere = g.boundingSphere; }
      const m = new THREE.InstancedMesh(geo, im.material, ids.length); m.userData.cell = true; ids.forEach((i, j) => { im.getMatrixAt(i, a); m.setMatrixAt(j, a); if (im.instanceColor) { im.getColorAt(i, c); m.setColorAt(j, c); } });
      m.castShadow = im.castShadow; m.receiveShadow = im.receiveShadow; m.renderOrder = im.renderOrder; m.computeBoundingSphere(); m.boundingSphere!.radius += 1.5; im.add(m);
      const b = m.boundingSphere!; list.push({ m, x: b.center.x, z: b.center.z, r: b.radius, far });
    }
    im.count = 0; im.layers.disableAll(); im.frustumCulled = false; im.castShadow = false;
  }
  return list.length;
}
/** uzaktaki hücreleri kapat (her karede) */
export function cullCells(cam: THREE.Vector3) { for (const c of list) c.m.visible = Math.hypot(c.x - cam.x, c.z - cam.z) - c.r < c.far; }
