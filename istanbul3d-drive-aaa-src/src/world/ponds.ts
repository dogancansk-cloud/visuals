// Karadaki havuz ve göletler (veri: tools/ponds.mjs): durgun su yüzeyi, zemine inen taş kenar ve arabayı durduran duvar.
import * as THREE from 'three';
import type { WallSet } from '../game/car';
import type { Ground } from './ground';
import { pbr, Y } from './yuzey';

export interface PondData { ponds: { y: number; p: number[] }[] } // y: su yüzeyi, p: kenar noktaları (x, z, …)
const RIM = 0.5, UP = 0.32; // taş kenarın eni ve sudan yüksekliği

export class Ponds {
  readonly group = new THREE.Group(); readonly segs: WallSet;
  constructor(data: PondData, G: Ground, water: THREE.Material) {
    const wp: number[] = [], sp: number[] = [], sn: number[] = [], sc: number[] = [], walls: number[] = [], lo: number[] = [], hi: number[] = [];
    let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const quad = (a: number[], b: number[], c: number[], d: number[], n: number[], v: number) => { for (const q of [a, b, c, a, c, d]) { sp.push(...q); sn.push(...n); sc.push(v * 1.02, v, v * 0.94); } };
    for (const { y, p } of data.ponds) {
      const m = p.length / 2, V = Array.from({ length: m }, (_, i) => new THREE.Vector2(p[2 * i], p[2 * i + 1]));
      for (const t of THREE.ShapeUtils.triangulateShape(V, [])) { const [a, b, c] = t.map((i) => V[i]); const up = (b.y - a.y) * (c.x - a.x) - (b.x - a.x) * (c.y - a.y) > 0; for (const q of up ? [a, b, c] : [a, c, b]) wp.push(q.x, y, q.y); }
      // köşelerin dış çizgisi: komşu iki kenarın dışa bakan yönlerinin ortası (sivri köşede en çok iki kat)
      const cw = THREE.ShapeUtils.area(V) > 0 ? 1 : -1, nrm = V.map((a, i) => { const b = V[(i + 1) % m], l = a.distanceTo(b) || 1; return new THREE.Vector2(((b.y - a.y) / l) * cw, (-(b.x - a.x) / l) * cw); });
      const out = V.map((a, i) => { const s = nrm[i].clone().add(nrm[(i + m - 1) % m]), l = s.length() || 1, k = Math.min(2, 2 / l); return new THREE.Vector2(a.x + (s.x / l) * RIM * k, a.y + (s.y / l) * RIM * k); });
      const top = y + UP;
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m, n = nrm[i], len = V[i].distanceTo(V[j]), cut = Math.max(1, Math.round(len / 1.6)); if (len < 0.02) continue;
        for (let k = 0; k < cut; k++) { // 1,6 m'lik taşlar: tonları biraz farklı; dış yüz zemini izler
          const at = (Q: THREE.Vector2[], t: number) => [Q[i].x + (Q[j].x - Q[i].x) * t, Q[i].y + (Q[j].y - Q[i].y) * t], a = at(V, k / cut), b = at(V, (k + 1) / cut), c = at(out, (k + 1) / cut), d = at(out, k / cut), v = 0.4 + rnd() * 0.09;
          quad([a[0], top, a[1]], [b[0], top, b[1]], [c[0], top, c[1]], [d[0], top, d[1]], [0, 1, 0], v);
          quad([a[0], top, a[1]], [a[0], y - 0.6, a[1]], [b[0], y - 0.6, b[1]], [b[0], top, b[1]], [-n.x, 0, -n.y], v * 0.86);
          quad([d[0], top, d[1]], [c[0], top, c[1]], [c[0], Math.min(top, G.H(c[0], c[1])) - 0.4, c[1]], [d[0], Math.min(top, G.H(d[0], d[1])) - 0.4, d[1]], [n.x, 0, n.y], v * 0.92);
        }
        walls.push(out[i].x, out[i].y, out[j].x, out[j].y); lo.push(y - 3); hi.push(top + 0.6);
      }
    }
    this.segs = { s: new Float32Array(walls), lo: new Float32Array(lo), hi: new Float32Array(hi) };
    if (!wp.length) return;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); g.computeVertexNormals(); const w = new THREE.Mesh(g, water); w.renderOrder = 1; w.name = 'havuz suyu';
    const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); s.setAttribute('normal', new THREE.Float32BufferAttribute(sn, 3)); s.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
    const e = new THREE.Mesh(s, pbr({ vertexColors: true, side: THREE.DoubleSide, yz: Y.kesmetas })); e.receiveShadow = true; e.name = 'havuz kenarı';
    this.group.add(w, e);
  }
}
