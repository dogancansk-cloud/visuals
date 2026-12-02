// Ek anıtlar (eski haritanın verisinden): cami kubbeleri ve minareleri, Süleymaniye Külliyesi, Kara Surları,
// Bozdoğan Kemeri. Hepsi sade geometri; gece sıcak ışıkla aydınlatılmış görünür.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import type { Roads } from './roads';
import { nightU } from './night';

interface Prim { t: string; p?: number[][][]; z0?: number; z1?: number; col: string; x?: number; z?: number; pr?: number[][]; seg?: number; a?: number[] }
interface Grand { n: string; x: number; z: number; qx: number; qz: number; D: number; W: number; court: number; courtW: number; wallH: number; coreH: number; drumH: number; domeR: number; domeH: number; halves: number; cd: number; min: number[][] }
export interface MonData {
  grand?: Grand[];
  misir?: { roof: number[]; eave: number; domes: number[][]; eave_domes: number[][] };
  kapali?: { blocks: number[][]; cells: number[][] };
  yedikule?: { rtowers: number[][]; ptowers: { p: number[]; h: number }[] } | null;
  palace?: { buildings: { p: number[][]; h: number; col: string }[]; dome: { x: number; z: number; r: number; y0: number; y1: number }[]; clock: { p: number[]; h: number } | null; ciragan: { p: number[]; h: number } | null };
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
    // ---- Süleymaniye: hazır temel şekiller (dikine çekme ve döndürme yüzeyleri) ----
    { const y0 = G.H(d.suleymaniye.x, d.suleymaniye.z), parts: THREE.BufferGeometry[] = [];
      for (const p of d.suleymaniye.prims) {
        const c = C(p.col);
        if (p.t === 'prism' && p.p) for (const poly of p.p) parts.push(prism(poly, y0 + (p.z0 || 0) - 1.5, y0 + (p.z1 || 0), c));
        else if (p.t === 'pave' && p.p) for (const poly of p.p) parts.push(prism(poly, y0 - 1, y0 + (p.z0 || 0.2), c));
        else if (p.t === 'lathe' && p.pr) parts.push(paint(new THREE.LatheGeometry(p.pr.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.001), y)), Math.min(p.seg || 12, 20), p.a ? p.a[0] : 0, p.a ? p.a[1] : Math.PI * 2).translate(p.x!, y0, p.z!), c));
      }
      add(parts); }
    // ---- büyük camiler: klasik şema (harim, orta kubbe, yarım kubbeler, revaklı avlu, minareler) ----
    const minaret = (out: THREE.BufferGeometry[], mx: number, mz: number, mh: number, rr = 1.45) => {
      const mg = G.H(mx, mz), sh = mh * 0.8;
      out.push(paint(new THREE.CylinderGeometry(rr * 1.25, rr * 1.35, 5, 10).translate(mx, mg + 2.5, mz), STONE), paint(new THREE.CylinderGeometry(rr * 0.78, rr, sh, 10, 1, true).translate(mx, mg + sh / 2, mz), STONE));
      for (const f of mh > 50 ? [0.46, 0.63] : [0.6]) out.push(paint(new THREE.CylinderGeometry(rr * 1.6, rr * 1.15, 0.7, 10).translate(mx, mg + mh * f, mz), STONE));
      out.push(paint(new THREE.ConeGeometry(rr * 0.95, mh * 0.2, 10).translate(mx, mg + sh + mh * 0.1, mz), LEAD), paint(new THREE.ConeGeometry(0.16, 1.6, 5).translate(mx, mg + mh + 0.6, mz), GOLD));
    };
    const dome = (out: THREE.BufferGeometry[], x: number, y: number, z: number, r: number, hgt = r, c = LEAD) => { out.push(paint(new THREE.SphereGeometry(r, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, hgt / r, 1).translate(x, y, z), c)); };
    for (const g of d.grand || []) {
      const out = cell(g.x, g.z), y0 = G.H(g.x, g.z), ux = g.qx, uz = g.qz, vx = -uz, vz = ux;
      const P = (a: number, b: number): [number, number] => [g.x + ux * a + vx * b, g.z + uz * a + vz * b];
      const ring = (a0: number, a1: number, b0: number, b1: number) => [...P(a0, b0), ...P(a1, b0), ...P(a1, b1), ...P(a0, b1)];
      const hd = g.D / 2, hw = g.W / 2, R0 = g.domeR, core = Math.min(R0 * 1.25, Math.min(hd, hw) * 0.9);
      out.push(prism([ring(-hd, hd, -hw, hw)], y0 - 2, y0 + g.wallH, STONE), prism([ring(-hd - 0.5, hd + 0.5, -hw - 0.5, hw + 0.5)], y0 + g.wallH, y0 + g.wallH + 0.5, LEAD));
      out.push(prism([ring(-core, core, -core, core)], y0 + g.wallH, y0 + g.coreH, STONE));
      const [cx, cz] = P(0, 0);
      out.push(paint(new THREE.CylinderGeometry(R0 * 1.03, R0 * 1.07, g.drumH, 16, 1, true).translate(cx, y0 + g.coreH + g.drumH / 2, cz), STONE)); dome(out, cx, y0 + g.coreH + g.drumH, cz, R0, g.domeH);
      out.push(paint(new THREE.ConeGeometry(0.3, 2.4, 6).translate(cx, y0 + g.coreH + g.drumH + g.domeH + 1, cz), GOLD));
      const hy = y0 + g.wallH + (g.coreH - g.wallH) * 0.25;
      for (const [a, b] of g.halves >= 4 ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : g.halves >= 2 ? [[1, 0], [-1, 0]] : []) { const [x, z] = P(a * Math.min(core, hd - R0 * 0.4), b * Math.min(core, hw - R0 * 0.4)); dome(out, x, hy, z, R0 * 0.72); }
      for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const [x, z] = P(a * (hd - R0 * 0.42), b * (hw - R0 * 0.42)); dome(out, x, y0 + g.wallH + 0.5, z, R0 * 0.32); }
      if (g.court > 6) { // revaklı avlu: dört kanat + küçük kubbeler
        const c0 = -hd - g.court, c1 = -hd, cw = g.courtW / 2, t = Math.min(5, g.court * 0.16), ah = Math.min(7, g.wallH * 0.5);
        for (const r of [ring(c0, c0 + t, -cw, cw), ring(c0, c1, -cw, -cw + t), ring(c0, c1, cw - t, cw)]) out.push(prism([r], y0 - 2, y0 + ah, STONE));
        const per: [number, number][] = []; const na = Math.max(2, Math.round(g.court / 5.5)), nb = Math.max(3, Math.round(g.courtW / 5.5));
        for (let i = 0; i < na; i++) { const a = c0 + (i + 0.5) * (g.court / na); per.push([a, -cw + t / 2], [a, cw - t / 2]); } for (let i = 1; i < nb - 1; i++) per.push([c0 + t / 2, -cw + (i + 0.5) * (g.courtW / nb)]);
        for (const [a, b] of per) { const [x, z] = P(a, b); dome(out, x, y0 + ah, z, Math.min(2.2, t * 0.45)); }
        const [fx, fz] = P((c0 + c1) / 2, 0); out.push(paint(new THREE.CylinderGeometry(2.2, 2.4, 2.6, 8).translate(fx, y0 + 1.3, fz), STONE)); dome(out, fx, y0 + 2.6, fz, 2.5, 1.6); // şadırvan
      }
      for (const [mx, mz, mh] of g.min) minaret(out, mx, mz, mh);
    }
    for (const parts of cells.values()) add(parts.splice(0), true);
    // ---- Mısır Çarşısı ve Kapalıçarşı: kurşun kaplı kubbe dizileri ----
    if (d.misir) { const m = d.misir, y0 = G.H(m.roof[0], m.roof[1]), parts: THREE.BufferGeometry[] = [prism([m.roof], y0 - 2, y0 + m.eave, C('#d9cdb4')), prism([m.roof], y0 + m.eave, y0 + m.eave + 0.4, LEAD)];
      for (const [x, z] of m.domes) dome(parts, x, y0 + m.eave + 0.4, z, 3.4, 2.4); for (const [x, z] of m.eave_domes) dome(parts, x, y0 + m.eave + 0.4, z, 1.7, 1.2);
      add(parts); }
    if (d.kapali) { const parts: THREE.BufferGeometry[] = [], TILE = C('#b4553a'), KW = C('#d8c9ab');
      for (const b of d.kapali.blocks) { let x = 0, z = 0; for (let i = 0; i < b.length; i += 2) { x += b[i]; z += b[i + 1]; } const g = G.H(x / (b.length / 2), z / (b.length / 2)); parts.push(prism([b], g - 2, g + 7.5, KW, false), prism([b], g + 7.5, g + 8.1, TILE)); }
      for (const [x, z, r] of d.kapali.cells) dome(parts, x, G.H(x, z) + 8.1, z, r, r * 0.6);
      add(parts); }
    // ---- Yedikule: yuvarlak ve çokgen kuleler ----
    if (d.yedikule) { const parts: THREE.BufferGeometry[] = [];
      for (const [x, z, r, h] of d.yedikule.rtowers) { const g = G.H(x, z); parts.push(paint(new THREE.CylinderGeometry(r, r * 1.04, h + 2, 18).translate(x, g + h / 2 - 1, z), WALL), paint(new THREE.CylinderGeometry(r * 1.08, r * 1.08, 1.6, 18, 1, true).translate(x, g + h + 0.6, z), WALL)); }
      for (const t of d.yedikule.ptowers) { let x = 0, z = 0; for (let i = 0; i < t.p.length; i += 2) { x += t.p[i]; z += t.p[i + 1]; } const g = G.H(x / (t.p.length / 2), z / (t.p.length / 2)); parts.push(prism([t.p], g - 2, g + t.h, WALL)); }
      add(parts); }
    // ---- Dolmabahçe, saat kulesi, Çırağan: açık renk taş kütleler, sıra sıra pencereler ----
    if (d.palace) { const parts: THREE.BufferGeometry[] = [], GL = C('#2b3440'), ROOF = C('#7d8791');
      const windows = (ring: number[], g: number, h: number) => { // her katta 3,4 m'de bir koyu pencere dörtgeni (duvarın 6 cm önünde)
        const pos: number[] = [], n = ring.length / 2, fl = Math.max(1, Math.round(h / 5.5)), fh = h / fl;
        for (let i = 0; i < n; i++) { const ax = ring[2 * i], az = ring[2 * i + 1], bx = ring[(2 * i + 2) % ring.length], bz = ring[(2 * i + 3) % ring.length], len = Math.hypot(bx - ax, bz - az); if (len < 5) continue; const dx = (bx - ax) / len, dz = (bz - az) / len, k = Math.floor(len / 3.4), m0 = (len - k * 3.4) / 2;
          for (const sgn of [1, -1]) { const ox = -dz * 0.06 * sgn, oz = dx * 0.06 * sgn; for (let f = 0; f < fl; f++) for (let q = 0; q < k; q++) { const s0 = m0 + q * 3.4 + 1.0, s1 = s0 + 1.4, ya = g + f * fh + fh * 0.22, yb = g + f * fh + fh * 0.8; const A = [ax + dx * s0 + ox, az + dz * s0 + oz], B = [ax + dx * s1 + ox, az + dz * s1 + oz]; pos.push(A[0], ya, A[1], B[0], ya, B[1], B[0], yb, B[1], A[0], ya, A[1], B[0], yb, B[1], A[0], yb, A[1]); } } }
        if (!pos.length) return; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.computeVertexNormals(); parts.push(paint(ge, GL)); };
      const mass = (rings: number[][], h: number, col: THREE.Color) => { const r = rings[0]; let x = 0, z = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; z += r[i + 1]; } const g = G.H(x / (r.length / 2), z / (r.length / 2)); parts.push(prism(rings, g - 2, g + h, col, false), prism(rings, g + h, g + h + 0.7, ROOF)); windows(r, g, h); return g; };
      let pg = 0; for (const b of d.palace.buildings) { const g = mass(b.p, b.h, C(b.col)); pg = pg || g; }
      for (const q of d.palace.dome) parts.push(paint(new THREE.CylinderGeometry(q.r * 0.86, q.r, q.y1 - q.y0, 20).translate(q.x, G.H(q.x, q.z) + (q.y0 + q.y1) / 2, q.z), ROOF));
      if (d.palace.clock) { // saat kulesi: yukarı doğru daralan üç kat + sivri çatı
        const c = d.palace.clock, n = c.p.length / 2; let x = 0, z = 0; for (let i = 0; i < c.p.length; i += 2) { x += c.p[i] / n; z += c.p[i + 1] / n; } const g = G.H(x, z), col = C('#efe8da');
        const sc = (k: number) => c.p.map((v, i) => (i % 2 ? z : x) + (v - (i % 2 ? z : x)) * k);
        for (const [k, a, b] of [[0.8, -2, 9], [0.64, 9, 17.5], [0.5, 17.5, 24]]) { const r = sc(k); parts.push(prism([r], g + a, g + b, col, false), prism([sc(k * 1.08)], g + b, g + b + 0.45, ROOF)); windows(r, g + Math.max(0, a), b - Math.max(0, a)); }
        parts.push(paint(new THREE.ConeGeometry(3.4, 4.5, 4).rotateY(Math.PI / 4 - Math.atan2(c.p[3] - c.p[1], c.p[2] - c.p[0])).translate(x, g + 24.45 + 2.25, z), ROOF)); }
      if (d.palace.ciragan) mass([d.palace.ciragan.p], d.palace.ciragan.h, C('#ece4d2'));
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
