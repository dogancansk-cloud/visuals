// Ağaçlar ve sokak lambaları: tek çizimde çok kopya (instancing), sadece arabanın çevresinde.
import * as THREE from 'three';
import { lightAdd } from './night';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import type { PropHit } from '../game/car';

function colored(g: THREE.BufferGeometry, c: string) {
  g = g.toNonIndexed(); const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
// sonbahar ağaç renkleri (eski harita)
const AUTUMN = ['#7d9a3c', '#6c8c36', '#8aa53e', '#5d8733', '#9aa33e', '#b9a23a', '#c98e30', '#b5672c', '#86a046', '#6f9440', '#a8b04a', '#c7742b'].map((c) => new THREE.Color(c)); // çoğu yeşil, arada sararmış/kızarmış
export const lampUniform = { uNight: { value: 0 } };
/** yumuşak ışık lekesi dokusu. halo: lamba başının parıltısı (ortası parlak nokta, çevresi çabuk söner); değilse yere düşen aydınlık. Kenarı belli olmaz */
export function glowTexture(warm = true, halo = false) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); const col = warm ? '255,190,110' : '255,245,220';
  for (let i = 0; i <= 16; i++) { const r = i / 16; gr.addColorStop(r, `rgba(${col},${(halo ? 0.75 * (1 - r) ** 2 + 0.25 * Math.exp(-((r / 0.14) ** 2)) : 1 - r * r * (3 - 2 * r)).toFixed(3)})`); }
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** yere düşen ışık lekesinin (yarıçapı r) duruşu: zeminin eğimine yatar ve hiçbir yerinde zeminin altına girmeyecek kadar kalkar (düz durunca yokuşta yarısı yolun içinde kalıp bıçak gibi kesiliyordu) */
export function lieFlat(H: (x: number, z: number) => number, x: number, z: number, r: number, M: THREE.Matrix4, lift = 0.08) {
  const e = r * 0.6, gx = (H(x + e, z) - H(x - e, z)) / (2 * e), gz = (H(x, z + e) - H(x, z - e)) / (2 * e); let y = H(x, z);
  for (let i = 0; i < 12; i++) { const a = i * 0.5236, q = i % 2 ? r * 0.85 : r * 0.5, dx = Math.cos(a) * q, dz = Math.sin(a) * q; y = Math.max(y, H(x + dx, z + dz) - gx * dx - gz * dz); }
  const n = LV.set(-gx, 1, -gz).normalize(); return M.compose(LP.set(x, y + lift, z), LQ.setFromUnitVectors(LU, n), LS);
}
const LU = new THREE.Vector3(0, 1, 0), LV = new THREE.Vector3(), LP = new THREE.Vector3(), LS = new THREE.Vector3(1, 1, 1), LQ = new THREE.Quaternion();

/** yapraklı ağaç: birkaç pürüzlü küreden taç (yumuşak gölgeli, altı koyu), dallı gövde. detail 1 = yakın, 0 = uzak */
function leafyTree(detail: 0 | 1): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const hsh = (a: number, b: number, c: number) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); };
  const blobs = detail ? [[0, 5.3, 0, 2.5], [1.5, 4.7, 0.6, 1.8], [-1.3, 4.9, -0.7, 1.9], [0.2, 6.6, -0.4, 1.9], [-0.4, 4.6, 1.5, 1.6]] : [[0, 5.2, 0, 2.8], [0.9, 6.3, 0.3, 1.9]];
  for (const [bx, by, bz, r] of blobs) {
    const g = new THREE.IcosahedronGeometry(r, detail ? 1 : 0); g.deleteAttribute('uv');
    const P = g.attributes.position, N = g.attributes.normal, C = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) {
      let x = P.getX(i), y = P.getY(i) * 0.9, z = P.getZ(i);
      const k = 1 + (hsh(Math.round(x * 20), Math.round(y * 20), Math.round(z * 20)) - 0.5) * (detail ? 0.3 : 0.16); x *= k; y *= k; z *= k; // pürüz
      P.setXYZ(i, x + bx, y + by, z + bz);
      const nl = Math.hypot(x, y, z) || 1, cx = x + bx, cy = y + by - 5.2, cz = z + bz, cl = Math.hypot(cx, cy, cz) || 1; // küre + ağaç merkezinden: yumuşak, bütünlüklü gölge
      const nx = x / nl * 0.55 + cx / cl * 0.45, ny = y / nl * 0.55 + cy / cl * 0.45, nz = z / nl * 0.55 + cz / cl * 0.45, l2 = Math.hypot(nx, ny, nz) || 1; N.setXYZ(i, nx / l2, ny / l2, nz / l2);
      const sh = 0.55 + 0.45 * Math.min(1, Math.max(0, (y + by - 3.2) / 4.2)) + (hsh(i, bx, r) - 0.5) * 0.1; C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = sh;
    }
    g.setAttribute('color', new THREE.BufferAttribute(C, 3)); parts.push(g);
  }
  const bark = (g: THREE.BufferGeometry) => { const o = colored(g, '#3a2d25'); o.deleteAttribute('uv'); return o; };
  parts.push(bark(new THREE.CylinderGeometry(0.16, 0.3, 3.6, detail ? 7 : 5).translate(0, 1.8, 0)));
  if (detail) { parts.push(bark(new THREE.CylinderGeometry(0.07, 0.13, 2.2, 5).translate(0, 1.1, 0).rotateZ(-0.7).translate(0.1, 2.9, 0))); parts.push(bark(new THREE.CylinderGeometry(0.07, 0.12, 2.0, 5).translate(0, 1.0, 0).rotateZ(0.75).rotateY(1.9).translate(-0.1, 3.1, 0))); }
  return mergeGeometries(parts)!;
}
/** yaprak dokusu: 2×2 yaprak öbeği (şeffaf zeminde), tam ortada gövde için küçük dolu kare. Açık tonlu çizilir: ağacın rengi sonradan çarpılır */
function leafAtlas() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d')!;
  let seed = 4321; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let cell = 0; cell < 4; cell++) {
    const cx = (cell % 2) * 256 + 128, cy = (cell >> 1) * 256 + 128, n = 95 + cell * 12;
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, r = Math.pow(rnd(), 0.6) * 100, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.92, len = 20 + rnd() * 20, wid = len * (0.32 + rnd() * 0.16), rot = a + (rnd() - 0.5) * 2.2, l = 46 + (i / n) * 34 + rnd() * 12;
      g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = `hsl(${82 + rnd() * 30},${14 + rnd() * 14}%,${l}%)`;
      g.beginPath(); g.moveTo(-len / 2, 0); g.quadraticCurveTo(0, -wid, len / 2, 0); g.quadraticCurveTo(0, wid, -len / 2, 0); g.fill();
      g.strokeStyle = `hsla(90,12%,${l - 16}%,0.7)`; g.lineWidth = 1; g.beginPath(); g.moveTo(-len / 2, 0); g.lineTo(len / 2, 0); g.stroke(); g.restore();
    }
  }
  g.fillStyle = '#fff'; g.fillRect(S / 2 - 8, S / 2 - 8, 16, 16);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** yaprak kartlı ağaç (bilgisayar): taç, yaprak öbeği resimli yüzlerce küçük yüzeyden oluşur; gölgelenme tacın ortasından dışa doğru yumuşaktır. detail 1 = yakın */
function leafTree(detail: 0 | 1): THREE.BufferGeometry {
  let seed = detail ? 77 : 191; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], col: number[] = [], tint: number[] = [];
  const blobs = [[0, 5.5, 0, 2.6], [1.7, 4.9, 0.5, 1.9], [-1.5, 5.0, -0.8, 2.0], [0.2, 6.9, -0.3, 2.0], [-0.4, 4.7, 1.7, 1.75], [0.9, 5.2, -1.7, 1.65]], n = detail ? 125 : 34, size = detail ? 1.55 : 2.9;
  const u = new THREE.Vector3(), v = new THREE.Vector3(), d = new THREE.Vector3(), nn = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) {
    const b = blobs[i % blobs.length]; do { d.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); } while (d.lengthSq() > 1 || d.lengthSq() < 0.05 || d.y / d.length() < -0.6); d.normalize();
    const f = detail ? 0.5 + 0.5 * Math.sqrt(rnd()) : 0.72 + 0.28 * rnd(), cx = b[0] + d.x * b[3] * f, cy = b[1] + d.y * b[3] * f * 0.9, cz = b[2] + d.z * b[3] * f;
    nn.set(d.x + (rnd() - 0.5) * 1.3, d.y + (rnd() - 0.5) * 1.3 + 0.25, d.z + (rnd() - 0.5) * 1.3).normalize(); u.crossVectors(nn, Math.abs(nn.y) > 0.92 ? v.set(1, 0, 0) : up).normalize(); v.crossVectors(nn, u);
    const rot = rnd() * 6.283, cr = Math.cos(rot), sr = Math.sin(rot), s = size * (0.78 + 0.5 * rnd()) * 0.5, cell = i % 4, u0 = (cell % 2) * 0.5 + 0.03, v0 = (1 - (cell >> 1)) * 0.5 - 0.5 + 0.03;
    const sh = (0.42 + 0.58 * Math.min(1, Math.max(0, (cy - 3.3) / 3.8))) * (0.72 + 0.28 * f), sx = cx, sy = cy - 4.9, sz = cz, sl = Math.hypot(sx, sy, sz) || 1; // içte ve altta koyu
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, c]) => { const ax = (a * cr - c * sr) * s, ay = (a * sr + c * cr) * s; return [cx + u.x * ax + v.x * ay, cy + u.y * ax + v.y * ay, cz + u.z * ax + v.z * ay, u0 + (a * 0.5 + 0.5) * 0.44, v0 + (c * 0.5 + 0.5) * 0.44]; });
    for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(q[j][0], q[j][1], q[j][2]); const px = q[j][0] * 0.25 + sx / sl, py = (q[j][1] - 4.9) * 0.25 + sy / sl + 0.15, pz = q[j][2] * 0.25 + sz / sl, pl = Math.hypot(px, py, pz) || 1; nor.push(px / pl, py / pl, pz / pl); uv.push(q[j][3], q[j][4] < 0 ? q[j][4] + 1 : q[j][4]); col.push(sh, sh, sh); tint.push(1); }
  }
  const bark = new THREE.Color('#3b2e26'), stem = (g: THREE.BufferGeometry) => { g = g.toNonIndexed(); const P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); uv.push(0.5, 0.5); col.push(bark.r, bark.g, bark.b); tint.push(0); } };
  stem(new THREE.CylinderGeometry(0.15, 0.3, 3.9, detail ? 8 : 5).translate(0, 1.95, 0));
  if (detail) for (const [rz, ry, len, y] of [[-0.75, 0.3, 2.6, 3.0], [0.7, 2.0, 2.4, 3.2], [0.55, 4.1, 2.2, 3.5], [-0.25, 5.3, 2.4, 3.7]]) stem(new THREE.CylinderGeometry(0.05, 0.13, len, 5).translate(0, len / 2, 0).rotateZ(rz).rotateY(ry).translate(0, y, 0));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aTint', new THREE.Float32BufferAttribute(tint, 1)); return g;
}
/** rüzgâr saati (yapraklar hafifçe salınır) */
export const windU = { value: 0 };
function leafMaterial() {
  const m = new THREE.MeshLambertMaterial({ map: leafAtlas(), vertexColors: true, alphaTest: 0.4, side: THREE.DoubleSide, alphaToCoverage: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = windU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aTint; uniform float uWind; varying float vLeaf;')
      .replace('#include <color_vertex>', 'vLeaf = aTint; vColor = color;\n#ifdef USE_INSTANCING_COLOR\n vColor *= mix(vec3(1.0), instanceColor.xyz * 1.25, aTint);\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
  { float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.53, hK = max(0.0, transformed.y - 2.4) * aTint;
    transformed.x += (sin(uWind * 1.3 + ph) * 0.03 + sin(uWind * 3.1 + ph * 1.7 + transformed.y * 1.3) * 0.012) * hK;
    transformed.z += (cos(uWind * 1.1 + ph * 1.3) * 0.026 + sin(uWind * 2.7 + transformed.x * 1.9) * 0.012) * hK; }
#endif`);
    // yaprak kartlarının arka yüzünde normal ters çevrilmez: gölgelenme tacın biçimini izler
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = gl_FrontFacing ? 1.0 : -1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      // yan duran kart ağacın dışında ince bir çizgi gibi asılı görünüyordu: bakışa paralelleştikçe silinir
      .replace('#include <common>', '#include <common>\nvarying float vLeaf;').replace('#include <alphatest_fragment>', 'if (vLeaf > 0.5) { vec3 fn = cross(dFdx(vViewPosition), dFdy(vViewPosition)); diffuseColor.a *= smoothstep(0.12, 0.45, abs(dot(fn, vViewPosition)) / max(1e-6, length(fn) * length(vViewPosition))); }\n#include <alphatest_fragment>');
  };
  return m;
}
/** selvi: ince uzun, koyu yeşil */
function cypress(): THREE.BufferGeometry {
  const prof = [[0.02, 1.0], [0.6, 1.7], [0.85, 3.6], [0.74, 6.2], [0.42, 8.4], [0.02, 9.8]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(prof, 8).toNonIndexed(); g.deleteAttribute('uv');
  const P = g.attributes.position, C = new Float32Array(P.count * 3), base = new THREE.Color('#33502f');
  for (let i = 0; i < P.count; i++) { const k = 0.7 + 0.45 * (P.getY(i) / 9.8); C[i * 3] = base.r * k; C[i * 3 + 1] = base.g * k; C[i * 3 + 2] = base.b * k; }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  const t = colored(new THREE.CylinderGeometry(0.12, 0.18, 1.3, 5).translate(0, 0.65, 0), '#4a3a2e'); t.deleteAttribute('uv');
  return mergeGeometries([g, t])!;
}

export class Props {
  readonly group = new THREE.Group();
  readonly trees: Float32Array; readonly nTrees: number;
  private poolMesh: THREE.InstancedMesh; private poolMat: THREE.MeshBasicMaterial; private treeMesh: THREE.InstancedMesh; private treeNear!: THREE.InstancedMesh; private nearCap = 260; private pineMesh: THREE.InstancedMesh; private lampMesh: THREE.InstancedMesh; private bulbMesh: THREE.InstancedMesh;
  private last = new THREE.Vector2(1e9, 1e9); private cityMat: THREE.PointsMaterial;
  constructor(treeBuf: ArrayBuffer, private lamps: number[][], private G: Ground, maxTrees: number, private maxLamps: number, extraLights: number[] = [], fx = false) {
    const dv = new DataView(treeBuf); this.nTrees = treeBuf.byteLength / 10; this.trees = new Float32Array(this.nTrees * 4);
    for (let i = 0; i < this.nTrees; i++) { this.trees[i * 4] = dv.getFloat32(i * 10, true); this.trees[i * 4 + 1] = dv.getFloat32(i * 10 + 4, true); this.trees[i * 4 + 2] = dv.getUint8(i * 10 + 8) / 100; this.trees[i * 4 + 3] = dv.getUint8(i * 10 + 9); }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    // ağaçlar: yakındakiler ayrıntılı, uzaktakiler sade (ikisi de yumuşak gölgeli); selviler tek model
    const lm = fx ? leafMaterial() : mat; // bilgisayarda yaprak kartlı ağaç, telefonda sade taç
    this.treeMesh = new THREE.InstancedMesh(fx ? leafTree(0) : leafyTree(0), lm, maxTrees);
    this.treeNear = new THREE.InstancedMesh(fx ? leafTree(1) : leafyTree(1), lm, this.nearCap);
    this.pineMesh = new THREE.InstancedMesh(cypress(), mat, Math.ceil(maxTrees / 3));
    // lamba direği
    const pole = colored(new THREE.CylinderGeometry(0.07, 0.1, 7, 5).translate(0, 3.5, 0), '#3b3d40');
    const arm = colored(new THREE.BoxGeometry(1.4, 0.08, 0.08).translate(0.7, 7, 0), '#3b3d40');
    this.lampMesh = new THREE.InstancedMesh(mergeGeometries([pole, arm])!, mat, maxLamps);
    const bulbMat = new THREE.MeshLambertMaterial({ color: '#d8d4c8', emissive: '#ffcf86', emissiveIntensity: 0 });
    bulbMat.onBeforeCompile = (sh) => { sh.uniforms.uNight = lampUniform.uNight; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;'); };
    this.bulbMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.15, 0.3).translate(1.3, 6.9, 0), bulbMat, maxLamps);
    this.poolMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12, fog: true }));
    this.poolMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2), this.poolMat, maxLamps); this.poolMesh.renderOrder = 4;
    this.group.add(this.poolMesh); this.poolMesh.count = 0; this.poolMesh.frustumCulled = false;
    // şehir ışıkları: haritadaki bütün sokak lambaları (ve köprü lambaları) uzaktan da ışık noktası olarak görünür
    { const cp: number[] = []; for (const L of lamps) { const a = L[2] ?? 0; cp.push(L[0] + Math.cos(a) * 1.3, G.H(L[0], L[1]) + 6.85, L[1] - Math.sin(a) * 1.3); } cp.push(...extraLights);
      const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
      this.cityMat = lightAdd(new THREE.PointsMaterial({ color: new THREE.Color(2, 2, 2), map: glowTexture(true, true), size: 4.2, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      const pts = new THREE.Points(cg, this.cityMat); pts.frustumCulled = false; pts.renderOrder = 5; pts.visible = false; this.group.add(pts); this.cityPts = pts; }
    for (const m of [this.treeMesh, this.treeNear, this.pineMesh, this.lampMesh, this.bulbMesh]) { m.count = 0; m.castShadow = m !== this.bulbMesh; m.frustumCulled = false; this.group.add(m); }
  }
  private cityPts!: THREE.Points;
  /** devrilen lamba direkleri (hızla çarpılınca kökünden kopar): sıra → düşme yönü ve ilerleme */
  private lampDown = new Map<number, { dx: number; dz: number; t: number }>(); private lampSlot = new Map<number, number>(); private falling = 0;
  onLamp: ((x: number, z: number) => void) | null = null;
  private lampMatrix(li: number, M: THREE.Matrix4) {
    const L = this.lamps[li], d = this.lampDown.get(li), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), L[2] ?? 0); let y = this.G.H(L[0], L[1]) - 0.1;
    if (d) { const e = 1 - (1 - d.t) * (1 - d.t); q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(d.dz, 0, -d.dx), 1.5 * e)); y += 0.25 * e; }
    return M.compose(new THREE.Vector3(L[0], y, L[1]), q, new THREE.Vector3(1, 1, 1));
  }
  /** devrilme canlandırması (her karede) */
  tick(dt: number) {
    windU.value += dt;
    if (!this.falling) return; let n = 0; const M = new THREE.Matrix4();
    for (const [li, d] of this.lampDown) { if (d.t >= 1) continue; d.t = Math.min(1, d.t + dt * 1.9); if (d.t < 1) n++; const c = this.lampSlot.get(li); if (c === undefined) continue; this.lampMesh.setMatrixAt(c, this.lampMatrix(li, M)); M.makeScale(0, 0, 0); this.bulbMesh.setMatrixAt(c, M); this.poolMesh.setMatrixAt(c, M); }
    this.falling = n; this.lampMesh.instanceMatrix.needsUpdate = true; this.bulbMesh.instanceMatrix.needsUpdate = true; this.poolMesh.instanceMatrix.needsUpdate = true;
  }
  private cgrid: Map<number, number[]> | null = null;
  /** (x, z) çevresindeki ağaç gövdeleri ve lamba direkleri (sağlam engel) out'a eklenir */
  query(x: number, z: number, out: PropHit[]) {
    if (!this.cgrid) { // ilk kullanımda ızgara: ağaç sırası ≥ 0, lamba sırası −(i+1)
      this.cgrid = new Map(); const add = (px: number, pz: number, id: number) => { const k = Math.floor(px / 10) * 100003 + Math.floor(pz / 10); let l = this.cgrid!.get(k); if (!l) this.cgrid!.set(k, (l = [])); l.push(id); };
      for (let i = 0; i < this.nTrees; i++) add(this.trees[i * 4], this.trees[i * 4 + 1], i); this.lamps.forEach((L, i) => add(L[0], L[1], -(i + 1))); }
    const ci = Math.floor(x / 10), cj = Math.floor(z / 10);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = this.cgrid.get((ci + a) * 100003 + cj + b); if (!l) continue;
      for (const id of l) { if (id >= 0) { const tx = this.trees[id * 4], tz = this.trees[id * 4 + 1]; if (Math.abs(tx - x) < 7 && Math.abs(tz - z) < 7) out.push({ x: tx, z: tz, r: 0.26 * Math.max(0.6, Math.min(1.6, this.trees[id * 4 + 2] || 1)), solid: true, slow: 0, dmg: 0 }); }
        else { const li = -id - 1, L = this.lamps[li]; if (!this.lampDown.has(li) && Math.abs(L[0] - x) < 7 && Math.abs(L[1] - z) < 7) out.push({ x: L[0], z: L[1], r: 0.14, solid: true, slow: 0, dmg: 0, breakAt: 12.5, hit: (dx, dz) => { if (this.lampDown.has(li)) return; this.lampDown.set(li, { dx, dz, t: 0 }); this.falling++; this.onLamp?.(L[0], L[1]); { const P = this.cityPts.geometry.attributes.position; P.setY(li, -999); P.needsUpdate = true; } } }); } } } // uzaktan görünen ışık noktası da söner
  }
  night(n: number) { this.poolMat.opacity = n * 0.6; this.poolMesh.visible = n > 0.05; this.cityMat.opacity = n; this.cityPts.visible = n > 0.05; }
  update(px: number, pz: number, rTree: number, rLamp: number) {
    if (this.last.distanceTo(new THREE.Vector2(px, pz)) < 60) return;
    this.last.set(px, pz);
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let a = 0, b = 0, an = 0; const T = this.trees, nr2 = 150 * 150;
    const r2 = rTree * rTree;
    // en yakın ağaçlar ayrıntılı modele: önce uzaklığa göre eşik bul
    const nd: number[] = [], pd: number[] = []; for (let i = 0; i < this.nTrees; i++) { const dx = T[i * 4] - px, dz = T[i * 4 + 1] - pz, d = dx * dx + dz * dz; if (d > r2) continue; if (T[i * 4 + 3] % 3 === 2) pd.push(d); else if (d < nr2) nd.push(d); }
    nd.sort((u, v) => u - v); const nearLim = nd.length > this.nearCap ? nd[this.nearCap - 1] : nr2;
    const pCap = this.pineMesh.instanceMatrix.count; pd.sort((u, v) => u - v); const pineLim = pd.length > pCap ? pd[pCap - 1] : r2; // selvi mezarlıkta sınırı aşabilir: en yakınlar çizilir
    for (let i = 0; i < this.nTrees; i++) {
      const x = T[i * 4], z = T[i * 4 + 1], dx = x - px, dz = z - pz; if (dx * dx + dz * dz > r2) continue;
      const sc = Math.max(0.6, Math.min(1.6, T[i * 4 + 2] || 1)); const pine = T[i * 4 + 3] % 3 === 2;
      q.setFromAxisAngle(up, (i * 2.399) % 6.283); s.setScalar(sc); p.set(x, this.G.H(x, z) - 0.2, z); M.compose(p, q, s);
      const col = AUTUMN[(i * 7 + (i >> 3)) % AUTUMN.length];
      if (pine) { if (b < pCap && dx * dx + dz * dz <= pineLim) this.pineMesh.setMatrixAt(b++, M); }
      else if (dx * dx + dz * dz <= nearLim && an < this.nearCap) { this.treeNear.setColorAt(an, col); this.treeNear.setMatrixAt(an++, M); }
      else if (a < this.treeMesh.instanceMatrix.count) { this.treeMesh.setColorAt(a, col); this.treeMesh.setMatrixAt(a++, M); }
    }
    this.treeMesh.count = a; this.pineMesh.count = b; this.treeNear.count = an; this.treeNear.instanceMatrix.needsUpdate = true; if (this.treeNear.instanceColor) this.treeNear.instanceColor.needsUpdate = true;
    let c = 0; const rl2 = rLamp * rLamp;
    this.lampSlot.clear();
    for (let li = 0; li < this.lamps.length; li++) {
      const L = this.lamps[li], dx = L[0] - px, dz = L[1] - pz; if (dx * dx + dz * dz > rl2 || c >= this.maxLamps) continue;
      this.lampSlot.set(li, c);
      if (this.lampDown.has(li)) { this.lampMesh.setMatrixAt(c, this.lampMatrix(li, M)); M.makeScale(0, 0, 0); this.bulbMesh.setMatrixAt(c, M); this.poolMesh.setMatrixAt(c, M); c++; continue; }
      q.setFromAxisAngle(up, L[2] ?? 0); s.setScalar(1); p.set(L[0], this.G.H(L[0], L[1]) - 0.1, L[1]); M.compose(p, q, s);
      this.lampMesh.setMatrixAt(c, M); this.bulbMesh.setMatrixAt(c, M);
      this.poolMesh.setMatrixAt(c, lieFlat((a, b) => this.G.H(a, b), L[0] + Math.cos(L[2] ?? 0) * 1.6, L[1] - Math.sin(L[2] ?? 0) * 1.6, 8, M));
      c++;
    }
    this.lampMesh.count = this.bulbMesh.count = this.poolMesh.count = c; this.poolMesh.instanceMatrix.needsUpdate = true;
    for (const m of [this.treeMesh, this.pineMesh, this.lampMesh, this.bulbMesh]) m.instanceMatrix.needsUpdate = true;
    if (this.treeMesh.instanceColor) this.treeMesh.instanceColor.needsUpdate = true;
  }
}
