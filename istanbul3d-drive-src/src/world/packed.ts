// Sıkı geometriyi (pack.ts) three.js geometrisine çevirir
import * as THREE from 'three';
import type { Packed } from './pack';

/** Köşeler ekran kartına gidince sayfanın belleğindeki kopyası bırakılır (telefonda bellek dolunca Safari sayfayı kapatıyor). Yalnız bir daha okunmayacak ve değişmeyecek
    geometri için: kutu ve küre burada, veri dururken hesaplanır. Görüntü kesilirse oyun zaten sayfayı yeniden açar (main.ts, webglcontextlost). */
export function birak<T extends THREE.BufferGeometry>(g: T): T {
  if (!g.boundingBox) g.computeBoundingBox(); if (!g.boundingSphere) g.computeBoundingSphere();
  const S = new Set<{ array: ArrayLike<number>; onUpload(f: () => void): unknown }>(); for (const a of [...Object.values(g.attributes), g.index]) if (a) S.add(((a as THREE.InterleavedBufferAttribute).data ?? a) as never);
  for (const b of S) b.onUpload(() => { b.array = new (b.array.constructor as Uint8ArrayConstructor)(0); }); return g;
}
/** extra: konumdan sonraki özniteliklerin adı ve bileşen sayısı; tag, glow: varsa bu baytların öznitelik adı */
export function packed(p: Packed, extra: [string, number][] = [], o: { color?: boolean; tag?: string; glow?: string } = {}): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), F = new THREE.InterleavedBuffer(p.f, 3 + extra.reduce((s, q) => s + q[1], 0)), N = new THREE.InterleavedBuffer(p.n, 4), A = (b: THREE.InterleavedBuffer, n: number, at: number, norm = false) => new THREE.InterleavedBufferAttribute(b, n, at, norm);
  g.setAttribute('position', A(F, 3, 0)); let at = 3; for (const [name, n] of extra) { g.setAttribute(name, A(F, n, at)); at += n; }
  g.setAttribute('normal', A(N, 3, 0, true)); if (o.tag) g.setAttribute(o.tag, A(N, 1, 3));
  if (o.color !== false) { const C = new THREE.InterleavedBuffer(p.c, 4); g.setAttribute('color', A(C, 3, 0, true)); if (o.glow) g.setAttribute(o.glow, A(C, 1, 3, true)); }
  g.setIndex(new THREE.BufferAttribute(p.i, 1)); return birak(g);
}
/** başka geometrilerle birleştirilebilsin diye (mergeGeometries) düz, indissiz, ondalık sayılı kopya; yalnız adı verilen öznitelikler */
export function loose(g: THREE.BufferGeometry, names: string[]): THREE.BufferGeometry {
  const o = new THREE.BufferGeometry(), I = g.index!, n = I.count;
  for (const k of names) { const s = g.attributes[k], a = new Float32Array(n * s.itemSize); for (let i = 0; i < n; i++) for (let c = 0; c < s.itemSize; c++) a[i * s.itemSize + c] = s.getComponent(I.getX(i), c); o.setAttribute(k, new THREE.BufferAttribute(a, s.itemSize)); }
  return o;
}
