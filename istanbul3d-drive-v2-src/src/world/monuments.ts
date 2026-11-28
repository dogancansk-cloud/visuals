// Ek anıtlar (eski haritanın verisinden): cami kubbeleri ve minareleri, Süleymaniye Külliyesi, Kara Surları,
// Bozdoğan Kemeri. Hepsi sade geometri; gece sıcak ışıkla aydınlatılmış görünür.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import type { Roads } from './roads';
import { nightU } from './night';

interface Prim { t: string; p?: number[][][]; z0?: number; z1?: number; col: string; x?: number; z?: number; pr?: number[][]; seg?: number; a?: number[] }
export interface MonData {
  mosques: [number, number, number, number, number[][]][];
  suleymaniye: { x: number; z: number; prims: Prim[] };
  walls: [number, number, number, number, number, number, string][]; // x, z, boy, yükseklik, kalınlık, açı, tür
  towers: { p: number[]; h: number }[]; ytowers: number[][];
  aqueduct: { line: number[][]; w: number; hmax: number };
  beyazit: { x: number; z: number; base: number; h: number };
}
const paint = (g: THREE.BufferGeometry, c: THREE.Color) => { if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (!g.attributes.normal) g.computeVertexNormals(); return g; };
/** dikine çekilmiş çokgen (delikli olabilir): duvarlar + üst kapak */
function prism(rings: number[][], y0: number, y1: number, c: THREE.Color, top = true) {
  const pos: number[] = [];
  const V = rings.map((r) => { const v: THREE.Vector2[] = []; for (let i = 0; i < r.length; i += 2) v.push(new THREE.Vector2(r[i], r[i + 1])); return v; });
  for (const v of V) for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length]; pos.push(a.x, y0, a.y, b.x, y0, b.y, b.x, y1, b.y, a.x, y0, a.y, b.x, y1, b.y, a.x, y1, a.y); }
  if (top) { try { const all = V[0].concat(...V.slice(1)); for (const t of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) for (const k of [t[0], t[2], t[1]]) pos.push(all[k].x, y1, all[k].y); } catch { /* bozuk çokgen: kapaksız */ } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return paint(g, c);
}

export class Monuments {
  readonly group = new THREE.Group();
  /** çarpışma için sur parçalarının kenarları (x0, z0, x1, z1 dörtlüleri) */
  readonly segs: Float32Array;
  constructor(d: MonData, G: Ground, R: Roads) {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => { sh.uniforms.uNight = nightU; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.74, 0.46) * 0.42 * uNight;'); };
    const C = (h: string) => new THREE.Color(h), LEAD = C('#8d98a2'), STONE = C('#e6dcc6'), GOLD = C('#c9a24a'), WALL = C('#b9aa8c');
    const add = (parts: THREE.BufferGeometry[], shadow = true) => { if (!parts.length) return; const m = new THREE.Mesh(mergeGeometries(parts)!, mat); m.castShadow = shadow; m.receiveShadow = true; m.matrixAutoUpdate = false; m.geometry.computeBoundingSphere(); this.group.add(m); };
    // ---- camiler: 500 m'lik gözlere bölünmüş (görüş dışındakiler çizilmez) ----
    const cells = new Map<string, THREE.BufferGeometry[]>();
    const cell = (x: number, z: number) => { const k = `${Math.floor(x / 500)},${Math.floor(z / 500)}`; let a = cells.get(k); if (!a) cells.set(k, (a = [])); return a; };
    for (const [x, z, r, y, mins] of d.mosques) {
      const g = G.H(x, z), by = g + y, out = cell(x, z), dh = Math.min(1.6, r * 0.45);
      out.push(paint(new THREE.CylinderGeometry(r * 1.03, r * 1.06, dh, 12, 1, true).translate(x, by - dh / 2, z), STONE));
      out.push(paint(new THREE.SphereGeometry(r, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2).translate(x, by, z), LEAD));
      out.push(paint(new THREE.ConeGeometry(0.12 + r * 0.03, 0.9 + r * 0.12, 5).translate(x, by + r + 0.4, z), GOLD));
      for (const [mx, mz, mh, mr] of mins) {
        const mg = G.H(mx, mz), rr = (mr || 1.1) * 0.95, sh = mh * 0.8;
        out.push(paint(new THREE.CylinderGeometry(rr * 0.8, rr, sh, 8, 1, true).translate(mx, mg + sh / 2, mz), STONE));
        out.push(paint(new THREE.CylinderGeometry(rr * 1.55, rr * 1.2, 0.55, 8).translate(mx, mg + mh * 0.58, mz), STONE));
        out.push(paint(new THREE.ConeGeometry(rr * 0.95, mh * 0.2, 8).translate(mx, mg + sh + mh * 0.1, mz), LEAD));
      }
    }
    for (const parts of cells.values()) add(parts, false);
    // ---- Süleymaniye: hazır temel şekiller (dikine çekme ve döndürme yüzeyleri) ----
    { const y0 = G.H(d.suleymaniye.x, d.suleymaniye.z), parts: THREE.BufferGeometry[] = [];
      for (const p of d.suleymaniye.prims) {
        const c = C(p.col);
        if (p.t === 'prism' && p.p) for (const poly of p.p) parts.push(prism(poly, y0 + (p.z0 || 0) - 1.5, y0 + (p.z1 || 0), c));
        else if (p.t === 'pave' && p.p) for (const poly of p.p) parts.push(prism(poly, y0 - 1, y0 + (p.z0 || 0.2), c));
        else if (p.t === 'lathe' && p.pr) parts.push(paint(new THREE.LatheGeometry(p.pr.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.001), y)), Math.min(p.seg || 12, 20), p.a ? p.a[0] : 0, p.a ? p.a[1] : Math.PI * 2).translate(p.x!, y0, p.z!), c));
      }
      add(parts); }
    // ---- Kara Surları: taş bloklar (her biri ~10 m), burçlar ----
    { const box = new THREE.BoxGeometry(1, 1, 1); const im = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial(), d.walls.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color(); const segs: number[] = [];
      d.walls.forEach(([x, z, len, h, th, ang, ty], i) => {
        const g = G.H(x, z), hh = h * (0.9 + 0.2 * Math.abs(Math.sin(x * 0.37 + z * 0.11))) * (ty === 'wall' ? 0.92 : 1); // yıpranmış, düzensiz üst çizgi
        q.setFromAxisAngle(up, ang); M.compose(new THREE.Vector3(x, g + hh / 2 - 1, z), q, new THREE.Vector3(len, hh + 2, th)); im.setMatrixAt(i, M);
        const k = 0.86 + 0.22 * Math.abs(Math.sin(x * 1.7 + z * 0.9)); im.setColorAt(i, col.copy(WALL).multiplyScalar(ty === 'tower' || ty === 'otower' ? k * 1.06 : k));
        const cx = Math.cos(ang) * len / 2, sx = -Math.sin(ang) * len / 2, nx = Math.sin(ang) * th / 2, nz = Math.cos(ang) * th / 2;
        segs.push(x - cx - nx, z - sx - nz, x + cx - nx, z + sx - nz, x - cx + nx, z - sx + nz, x + cx + nx, z + sx + nz);
      });
      im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; this.group.add(im); this.segs = new Float32Array(segs);
      const parts: THREE.BufferGeometry[] = [];
      for (const t of d.towers) { let x = 0, z = 0; for (let i = 0; i < t.p.length; i += 2) { x += t.p[i]; z += t.p[i + 1]; } const g = G.H(x / (t.p.length / 2), z / (t.p.length / 2)); parts.push(prism([t.p], g - 1.5, g + t.h, WALL)); }
      for (const [x, z, r, h] of d.ytowers) { const g = G.H(x, z); parts.push(paint(new THREE.CylinderGeometry(r, r * 1.05, h + 1.5, 14).translate(x, g + h / 2 - 0.75, z), WALL)); }
      add(parts); }
    // ---- Bozdoğan Kemeri: sabit üst kot, ayaklar zemine iner; yolun üstüne ayak konmaz ----
    { const L = d.aqueduct.line, w = d.aqueduct.w || 5, AQ = C('#a8987c'), parts: THREE.BufferGeometry[] = []; let gmin = 1e9;
      const pts: number[][] = []; for (let i = 0; i + 1 < L.length; i++) { const len = Math.hypot(L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1]), n = Math.max(1, Math.round(len / 5.4)); for (let k = 0; k < n; k++) pts.push([L[i][0] + (L[i + 1][0] - L[i][0]) * k / n, L[i][1] + (L[i + 1][1] - L[i][1]) * k / n, Math.atan2(-(L[i + 1][1] - L[i][1]), L[i + 1][0] - L[i][0]), len / n]); }
      for (const p of pts) gmin = Math.min(gmin, G.H(p[0], p[1]));
      const deck = gmin + d.aqueduct.hmax;
      pts.forEach(([x, z, ang, sl], i) => {
        const g = G.H(x, z), h = deck - g; if (h < 1.5) return;
        parts.push(paint(new THREE.BoxGeometry(sl + 0.05, Math.min(2.2, h), w).rotateY(ang).translate(x, deck - Math.min(2.2, h) / 2, z), AQ));                    // üst kanal
        if (h > 14) parts.push(paint(new THREE.BoxGeometry(sl + 0.05, 1.3, w).rotateY(ang).translate(x, g + h * 0.52, z), AQ));                                     // iki kat arası kuşak
        const n = R.nearest(x, z, 14, (ww) => ww.code <= 6 && !ww.bridge); const onRoad = !!n && Math.hypot(n.px - x, n.pz - z) < R.halfAt(n.w, n.k, n.t) + 1.6;
        if (i % 1 === 0 && !onRoad && h > 3.5) parts.push(paint(new THREE.BoxGeometry(2.3, h - 2, w * 0.96).rotateY(ang).translate(x, g + (h - 2) / 2 - 0.5, z), AQ));  // ayak
        if (h > 6 && !onRoad) parts.push(paint(new THREE.BoxGeometry(sl + 0.05, 1.5, w * 0.94).rotateY(ang).translate(x, deck - 2.9, z), AQ));                          // kemer üstü dolgu
      });
      add(parts); }
  }
}
