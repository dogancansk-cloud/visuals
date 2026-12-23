// Karakterler ve kartlar: CTR tarzı çizgi film — büyük kafa, iri gözler, yuvarlak hatlar, canlı renkler.
// Tamamen ilkel şekillerden. Model +x yönüne bakar.
import * as THREE from 'three';
import { chunk, NEW, TX, paint, vertexAO, shadeColor } from './look';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface CharDef { id: string; name: string; color: number; accent: number; blurb: string; stats: [number, number, number]; /** Garaj'da simitle açılır */ price?: number }
export const CHARS: CharDef[] = [
  { id: 'marti', name: 'Martı', color: 0x1e9bff, accent: 0xffc21a, blurb: 'Simit kapmada usta', stats: [3, 4, 4] },
  { id: 'kedi', name: 'Sokak Kedisi', color: 0xf0304a, accent: 0xfff2d9, blurb: 'Dar sokakların kralı', stats: [3, 3, 5] },
  { id: 'simitci', name: 'Simitçi', color: 0xffc61a, accent: 0xe0352f, blurb: 'Tablası hiç düşmez', stats: [4, 4, 3] },
  { id: 'kaptan', name: 'Vapur Kaptanı', color: 0x2748c8, accent: 0xffffff, blurb: 'Boğaz’ın eski kurdu', stats: [5, 3, 3] },
  { id: 'balikci', name: 'Balıkçı', color: 0x0fb9a3, accent: 0xffd21a, blurb: 'Oltası hep hazır', stats: [4, 3, 4] },
  { id: 'tekir', name: 'Tekir', color: 0x74d62c, accent: 0x2b2833, blurb: 'Sessiz ve hızlı', stats: [2, 5, 4], price: 500 },
  { id: 'guvercin', name: 'Güvercin', color: 0x9a5cf0, accent: 0x34d6b0, blurb: 'Her meydanda tanıdığı var', stats: [2, 4, 5] },
  { id: 'kopek', name: 'Sokak Köpeği', color: 0xff8a1f, accent: 0x3b2f8f, blurb: 'Mahallenin bekçisi', stats: [5, 2, 4] },
  { id: 'hamal', name: 'Hamal', color: 0x8a5a34, accent: 0xf2c94c, blurb: 'Sırtındaki yük onu yavaşlatmaz', stats: [4, 2, 5], price: 1000 },
  { id: 'midyeci', name: 'Midyeci', color: 0x1f2a44, accent: 0xffd23a, blurb: 'Tepsisi başında, limonu hazır', stats: [3, 5, 3], price: 1000 },
];

// ---------------------------------------------------------------- Garaj: görünüm (yarışı etkilemez)
export interface Look { paint?: string; hat?: string; trail?: string }
export interface Paint { id: string; name: string; color: number; accent: number; price: number; team?: boolean }
export const PAINTS: Paint[] = [
  { id: 'altin', name: 'Altın', color: 0xf2b632, accent: 0x7a4a12, price: 200 },
  { id: 'gece', name: 'Gece Mavisi', color: 0x1b2a6b, accent: 0x6fd3ff, price: 150 },
  { id: 'nar', name: 'Nar', color: 0xc8102e, accent: 0xffd27a, price: 150 },
  { id: 'cini', name: 'Çini', color: 0x1f6fd6, accent: 0xffffff, price: 200 },
  { id: 'lale', name: 'Lale', color: 0xff4f9a, accent: 0x3dbb5a, price: 200 },
  { id: 'kara', name: 'Kara', color: 0x2b2833, accent: 0xffc233, price: 250 },
  { id: 'sk', name: 'Sarı-Kırmızı', color: 0xffc21a, accent: 0xd7141c, price: 300, team: true },
  { id: 'sl', name: 'Sarı-Lacivert', color: 0xffd400, accent: 0x0a2a6b, price: 300, team: true },
  { id: 'sb', name: 'Siyah-Beyaz', color: 0x1a1a1a, accent: 0xffffff, price: 300, team: true },
  { id: 'bm', name: 'Bordo-Mavi', color: 0x7a1630, accent: 0x2f8fdc, price: 300, team: true },
];
export interface Hat { id: string; name: string; price: number }
export const HATS: Hat[] = [
  { id: 'fes', name: 'Fes', price: 300 },
  { id: 'kasket', name: 'Kasket', price: 300 },
  { id: 'gozluk', name: 'Güneş gözlüğü', price: 400 },
  { id: 'nazar', name: 'Nazar kolye', price: 350 },
  { id: 'tac', name: 'Altın taç', price: 600 },
];
export interface Trail { id: string; name: string; colors: number[]; price: number }
export const TRAILS: Trail[] = [
  { id: 'cini', name: 'Çini mavisi', colors: [0x2f8fff, 0x9fe0ff], price: 250 },
  { id: 'lale', name: 'Lale', colors: [0xff4f9a, 0xffb3d1], price: 250 },
  { id: 'altin', name: 'Altın', colors: [0xffc233, 0xfff1a8], price: 300 },
  { id: 'yesil', name: 'Zümrüt', colors: [0x2fd27a, 0xb8ffd4], price: 250 },
  { id: 'gokkusagi', name: 'Gökkuşağı', colors: [0xff4f4f, 0xffb02e, 0xffe14d, 0x4fd16a, 0x3fa7ff, 0xa66bff], price: 500 },
];
/** şapkanın kafa üstündeki yüksekliği: kendi başlığı olan karakterlerde yukarı alınır */
const HAT_Y: Record<string, number> = { simitci: 0.78, midyeci: 0.78, kaptan: 0.66, balikci: 0.55, hamal: 0.5 };
function hatModel(id: string, ch: string): THREE.Object3D {
  const g = new THREE.Group(), y = HAT_Y[ch] ?? 0.36;
  if (id === 'fes') {
    add(g, C(0.2, 0.25, 0.32, 16), 0xc8102e, 0, y + 0.12, 0);
    add(g, C(0.205, 0.205, 0.02, 16), 0x9a0c22, 0, y + 0.28, 0, false);
    limb(g, 0x1a1722, [0, y + 0.29, 0], [-0.18, y + 0.14, 0.05], 0.02);
    add(g, S(0.05, 8, 6), 0x1a1722, -0.2, y + 0.1, 0.06, false);
  } else if (id === 'kasket') {
    add(g, S(0.34, 16, 10), 0x5a5f6b, 0, y - 0.02, 0).scale.set(1.05, 0.42, 1.05);
    const v = add(g, C(0.24, 0.24, 0.03, 14), 0x3f434d, 0.24, y - 0.08, 0); v.scale.set(1, 1, 1.2); v.rotation.z = -0.2;
  } else if (id === 'tac') {
    add(g, C(0.24, 0.26, 0.16, 12, ), 0xffc233, 0, y + 0.06, 0);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; add(g, CONE(0.06, 0.16, 5), 0xffc233, Math.cos(a) * 0.22, y + 0.2, Math.sin(a) * 0.22); add(g, S(0.035, 6, 5), [0xe0303a, 0x2f8fdc, 0x3fae5a][k % 3], Math.cos(a) * 0.25, y + 0.08, Math.sin(a) * 0.25, false); }
  } else if (id === 'gozluk') {
    const gy = HAT_Y[ch] ? 0.06 : 0.06, gx = ch === 'marti' || ch === 'guvercin' ? 0.3 : ch === 'kedi' || ch === 'tekir' || ch === 'kopek' ? 0.36 : 0.38;
    for (const sd of [-1, 1]) add(g, RB(0.06, 0.13, 0.18, 0.03), 0x15131c, gx, gy, sd * 0.14, false);
    add(g, RB(0.04, 0.03, 0.12, 0.01), 0x15131c, gx, gy + 0.03, 0, false);
    for (const sd of [-1, 1]) limb(g, 0x15131c, [gx, gy + 0.03, sd * 0.22], [0, gy + 0.05, sd * 0.4], 0.015);
  } else if (id === 'nazar') {
    add(g, new THREE.TorusGeometry(0.24, 0.018, 6, 20), 0xd9c8a4, 0.06, -0.42, 0, false).rotation.x = Math.PI / 2;
    const n = add(g, C(0.1, 0.1, 0.04, 16), 0x1f5fd6, 0.3, -0.5, 0, false); n.rotation.z = Math.PI / 2;
    const w = add(g, C(0.065, 0.065, 0.045, 14), 0xffffff, 0.305, -0.5, 0, false); w.rotation.z = Math.PI / 2;
    const b = add(g, C(0.035, 0.035, 0.05, 12), 0x5fb6ff, 0.31, -0.5, 0, false); b.rotation.z = Math.PI / 2;
    const p = add(g, C(0.016, 0.016, 0.055, 8), 0x0d1a3a, 0.315, -0.5, 0, false); p.rotation.z = Math.PI / 2;
  }
  return g;
}
export const paintOf = (look?: Look) => PAINTS.find((p) => p.id === look?.paint);
export const trailOf = (look?: Look) => TRAILS.find((t) => t.id === look?.trail);

let grad: THREE.Texture | null = null;
function gradient() {
  if (grad) return grad;
  const d = new Uint8Array([105, 175, 232, 255]);
  const t = new THREE.DataTexture(d, 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return (grad = t);
}
function rim(m: THREE.MeshToonMaterial) {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
      float rimK = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
      outgoingLight += (diffuseColor.rgb * 0.55 + 0.12) * rimK * 0.75;
      #include <opaque_fragment>`);
  };
}
// ---------------------------------------------------------------- boyalı karakter malzemesi
/** yüzey türleri: 0 kumaş · 1 parlak kart boyası · 2 metal · 3 lastik/deri · 4 kürk/tüy · 5 ten · 6 göz */
const CLOTH = 0, PAINT = 1, METAL = 2, RUBBER = 3, FUR = 4, SKINC = 5, EYE = 6;
let CLS = CLOTH;
/** ışık ayarı: güneş yönü ve gökyüzü parlaklığı (gece kısılır) */
export const charU = { sun: { value: new THREE.Vector3(-0.5, 0.74, 0.46).normalize() }, env: { value: 1 } };
let charM: THREE.MeshLambertMaterial | null = null;
function charMat() {
  if (charM) return charM; const m = new THREE.MeshLambertMaterial({ vertexColors: true }); charM = m;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uSun: charU.sun, uEnv: charU.env, tFur: { value: TX.fur }, tNz: { value: TX.noise } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float mt; varying float vMt; varying vec3 vOP; varying vec3 vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMt = mt; vOP = position; vON = normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying float vMt; varying vec3 vOP; varying vec3 vON; uniform vec3 uSun; uniform float uEnv; uniform sampler2D tFur, tNz;
      vec3 tri3( sampler2D t, vec3 p, vec3 n ) { vec3 w = pow( abs( n ), vec3( 4.0 ) ); w /= w.x + w.y + w.z; return texture2D( t, p.zy ).rgb * w.x + texture2D( t, p.xz ).rgb * w.y + texture2D( t, p.xy ).rgb * w.z; }
      vec3 sky3( float h ) { vec3 c = mix( vec3( 0.34, 0.22, 0.20 ), vec3( 1.0, 0.92, 0.78 ), smoothstep( -0.16, 0.04, h ) ); return mix( c, vec3( 0.22, 0.52, 1.0 ), smoothstep( 0.10, 0.55, h ) ); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float mk = floor( vMt + 0.5 ); vec3 oN = normalize( vON ); vec3 nz3 = tri3( tNz, vOP * 0.9, oN );
      if ( mk == 4.0 ) { float f = tri3( tFur, vOP * 1.7, oN ).r; diffuseColor.rgb *= 0.44 + 1.10 * f; }
      else if ( mk == 0.0 ) diffuseColor.rgb *= ( 0.86 + 0.24 * nz3.r ) * ( 0.95 + 0.05 * sin( ( vOP.y + vOP.x * 0.6 ) * 190.0 ) );
      else if ( mk == 1.0 ) diffuseColor.rgb *= 0.90 + 0.18 * nz3.r;
      else if ( mk != 6.0 ) diffuseColor.rgb *= 0.84 + 0.28 * nz3.r;`)
      .replace('#include <opaque_fragment>', `
      vec3 V3 = normalize( vViewPosition ); float nv = saturate( dot( normal, V3 ) ), fr = pow( 1.0 - nv, 3.0 ); vec3 R3 = inverseTransformDirection( reflect( -V3, normal ), viewMatrix ); float rs = max( dot( R3, uSun ), 0.0 ); vec3 env = sky3( R3.y ) * uEnv;
      if ( mk == 1.0 ) outgoingLight += env * ( 0.10 + 0.62 * fr ) + vec3( 1.0, 0.94, 0.82 ) * ( smoothstep( 0.955, 0.975, rs ) * 0.95 + pow( rs, 10.0 ) * 0.14 ) * uEnv;
      else if ( mk == 2.0 ) outgoingLight = mix( outgoingLight, diffuseColor.rgb * ( env * 1.5 + 0.05 ), 0.72 ) + vec3( 1.0, 0.95, 0.85 ) * smoothstep( 0.93, 0.96, rs ) * 1.2 * uEnv;
      else if ( mk == 3.0 ) outgoingLight += env * fr * 0.30 + vec3( 0.5 ) * smoothstep( 0.90, 0.97, rs ) * 0.12 * uEnv;
      else if ( mk == 6.0 ) outgoingLight += vec3( 1.0 ) * smoothstep( 0.90, 0.94, dot( normal, normalize( vec3( -0.35, 0.60, 0.72 ) ) ) ) * 0.9 * uEnv;
      else outgoingLight += ( diffuseColor.rgb * 0.75 + 0.10 ) * fr * ( 0.35 + 0.65 * uEnv ) * ( mk == 4.0 ? 0.95 : 0.65 ) + ( mk == 5.0 ? diffuseColor.rgb * vec3( 0.16, 0.03, 0.02 ) * uEnv : vec3( 0.0 ) );
      #include <opaque_fragment>`);
  };
  return m;
}

const COL = new THREE.Color(), DUMMY = new THREE.MeshBasicMaterial();
/** hareketli parça: birleştirmede ayrı tutulur */
const D = <T extends THREE.Object3D>(o: T) => { o.userData.dyn = true; return o; };
/** tek başına oynayan parça (dil, kuyruk boğumu, gagadaki simit): rengi ve yüzey türü köşelere yazılır */
function lone(me: THREE.Mesh) {
  const g = me.geometry.clone(), n = g.attributes.position.count, a = new Float32Array(n * 3); COL.setHex(me.userData.col); for (let i = 0; i < n; i++) a.set([COL.r, COL.g, COL.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('mt', new THREE.BufferAttribute(new Float32Array(n).fill(me.userData.cls ?? CLOTH), 1)); me.geometry = g; me.material = charMat();
}
/** kökün altındaki sabit parçaları tek ağda birleştirir (hareketli alt ağaçlar kendi içinde birleşir) */
function bake(root: THREE.Object3D, ground?: number) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), geos: THREE.BufferGeometry[] = [], cols: Float32Array[] = [], small: boolean[] = [], gone: THREE.Object3D[] = [], m4 = new THREE.Matrix4();
  const walk = (o: THREE.Object3D) => {
    for (const c of [...o.children]) {
      if (c.userData.dyn) { const dm = c as THREE.Mesh; bake(c); if (dm.isMesh && dm.material === DUMMY) lone(dm); continue; }
      const me = c as THREE.Mesh;
      if (me.isMesh) {
        const g0 = me.geometry.index ? me.geometry.toNonIndexed() : me.geometry.clone(); g0.deleteAttribute('uv');
        g0.applyMatrix4(m4.multiplyMatrices(inv, me.matrixWorld));
        const col = COL.setHex(me.userData.col), n = g0.attributes.position.count, a = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
        const kl = new Float32Array(n).fill(me.userData.cls ?? CLOTH); g0.setAttribute('mt', new THREE.BufferAttribute(kl, 1)); cols.push(a); small.push(me.userData.cls === EYE); geos.push(g0); gone.push(me);
      } else walk(c);
    }
  };
  walk(root);
  for (const o of gone) o.parent!.remove(o);
  if (geos.length) { const ao = vertexAO(geos, { k: 0.62, floor: 0.40, ground }); geos.forEach((g, i) => { if (small[i]) for (let q = 0; q < ao[i].length; q++) ao[i][q] = 0.5 + 0.5 * ao[i][q]; g.setAttribute('color', new THREE.BufferAttribute(shadeColor(cols[i], ao[i]), 3)); }); const m = new THREE.Mesh(mergeGeometries(geos), charMat()); m.castShadow = true; root.add(m); }
}
const matCache = new Map<number, THREE.Material & { color: THREE.Color }>();
/** çizgi film malzemesi: kademeli gölge + kenar ışığı (siluet parlar) */
export function toon(c: number): THREE.Material & { color: THREE.Color } {
  let m = matCache.get(c);
  if (!m) {
    if (NEW) m = paint(new THREE.MeshLambertMaterial({ color: c }), { det: 'noise', scale: 0.8, obj: true, rim: 0.6 });
    else { const t = new THREE.MeshToonMaterial({ color: c, gradientMap: gradient() }); rim(t); m = t; }
    matCache.set(c, m);
  }
  return m;
}

export type Anim = (t: number, v: number, steer: number) => void;
export interface KartModel { root: THREE.Group; body: THREE.Group; wheels: THREE.Object3D[]; front: THREE.Object3D[]; driver: THREE.Group; exhaust: THREE.Vector3[]; anim: Anim[] }

function add(p: THREE.Object3D, g: THREE.BufferGeometry, c: number, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(g, DUMMY); m.userData.col = c; m.userData.cls = AUTO[c] ?? CLS; m.position.set(x, y, z); m.castShadow = shadow; p.add(m); return m;
}
const S = (r: number, w = 14, h = 10) => { const q = r < 0.05 ? 6 : r < 0.09 ? 8 : r < 0.16 ? 11 : r < 0.3 ? 13 : 16; return new THREE.SphereGeometry(r, Math.min(w, q), Math.min(h, Math.ceil(q * 0.7))); };
const B = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);
const RB = (x: number, y: number, z: number, r = 0.08) => { const mn = Math.min(x, y, z), mx = Math.max(x, y, z), q = Math.min(r, mn / 2); return mx < 0.36 || mn < 0.07 ? chunk(x, y, z, q * 0.8) : new RoundedBoxGeometry(x, y, z, mx > 0.9 && mn > 0.2 ? 2 : 1, q); };
const C = (r1: number, r2: number, h: number, s = 16) => new THREE.CylinderGeometry(r1, r2, h, s);
const CAP = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, r < 0.06 ? 1 : r < 0.12 ? 2 : 3, r < 0.06 ? 6 : r < 0.12 ? 9 : 12);
const CONE = (r: number, h: number, s = 12) => new THREE.ConeGeometry(r, h, s);
const UP = new THREE.Vector3(0, 1, 0);
/** iki nokta arasında kapsül (kol, bacak, boru) */
function limb(p: THREE.Object3D, c: number, a: [number, number, number], b: [number, number, number], r: number) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), L = d.length();
  const m = add(p, CAP(r, L), c); m.position.copy(va).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
/** +x'e bakan gülümseme yayı */
function smile(p: THREE.Object3D, c: number, x: number, y: number, r: number, arc = 2.0, tube = 0.022) {
  const g = new THREE.TorusGeometry(r, tube, 4, 10, arc); g.rotateZ(-Math.PI / 2 - arc / 2); g.rotateY(Math.PI / 2);
  return add(p, g, c, x, y, 0, false);
}

const DARK = 0x2b2833, WHITE = 0xfffaf2, CHROME = 0xdfe3ee, TYRE = 0x2a2731, GOLDM = 0xffc648, IRON = 0x5a5670;
/** belirli renkler her zaman aynı yüzey türündedir */
const AUTO: Record<number, number> = { [CHROME]: METAL, [TYRE]: RUBBER, [DARK]: RUBBER, [GOLDM]: METAL, [IRON]: METAL, 0xf6c9a4: SKINC, 0xe7a67e: SKINC };
const as = <T,>(k: number, f: () => T): T => { const o = CLS; CLS = k; const r = f(); CLS = o; return r; };

function wheel(r: number, w: number, hub: number, outer: number) {
  const g = new THREE.Group();
  // yanağı bombeli, omzu yuvarlak lastik
  const pts = [[r * 0.52, -w * 0.92], [r * 0.70, -w * 1.06], [r * 0.88, -w * 1.02], [r * 0.985, -w * 0.72], [r, -w * 0.3], [r, w * 0.3], [r * 0.985, w * 0.72], [r * 0.88, w * 1.02], [r * 0.70, w * 1.06], [r * 0.52, w * 0.92]].map(([a, b]) => new THREE.Vector2(a, b));
  const tg = new THREE.LatheGeometry(pts, 20); tg.rotateX(Math.PI / 2); add(g, tg, TYRE);
  // kalın dişler, iki sıra kaydırmalı
  for (let k = 0; k < 12; k++) for (const s of [-1, 1]) { const a = ((k + (s > 0 ? 0.5 : 0)) / 12) * Math.PI * 2; const t = add(g, B(r * 0.17, 0.055, w * 0.86), 0x3b3745, Math.cos(a) * r * 1.0, Math.sin(a) * r * 1.0, s * w * 0.46, false); t.userData.cls = RUBBER; t.rotation.z = a - Math.PI / 2; t.rotation.y = 0; }
  as(PAINT, () => { const h = add(g, C(r * 0.55, r * 0.55, w * 1.7, 18), hub, 0, 0, 0, false); h.rotation.x = Math.PI / 2; });
  for (const sd of [outer]) { // yalnız dış yüz ayrıntılı: iç yüz görünmez
    add(g, new THREE.TorusGeometry(r * 0.53, r * 0.055, 5, 18), CHROME, 0, 0, sd * w * 0.95, false);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, sp = as(PAINT, () => add(g, RB(r * 0.44, r * 0.15, 0.04, 0.015), WHITE, Math.cos(a) * r * 0.28, Math.sin(a) * r * 0.28, sd * w * 0.94, false)); sp.rotation.z = a; add(g, new THREE.SphereGeometry(r * 0.05, 5, 3), CHROME, Math.cos(a + 0.63) * r * 0.36, Math.sin(a + 0.63) * r * 0.36, sd * w * 0.92, false); }
    const cap = add(g, S(r * 0.17, 10, 8), GOLDM, 0, 0, sd * w * 1.0, false); cap.scale.z = 0.6;
    // tek noktalı işaret: dönüş gözle seçilsin
    as(PAINT, () => { add(g, C(r * 0.10, r * 0.10, 0.03, 10), 0xe0352b, r * 0.40, 0, sd * w * 0.99, false).rotation.x = Math.PI / 2; });
    // yanakta beyaz şerit yazı izi
    const st = add(g, new THREE.TorusGeometry(r * 0.76, r * 0.026, 3, 12, 1.9), 0xf2ead8, 0, 0, sd * w * 1.055, false); st.rotation.z = 0.6; const s2 = add(g, new THREE.TorusGeometry(r * 0.76, r * 0.026, 3, 12, 1.9), 0xf2ead8, 0, 0, sd * w * 1.055, false); s2.rotation.z = 0.6 + Math.PI;
  }
  return g;
}

export function buildKart(def: CharDef, look?: Look): KartModel {
  const root = new THREE.Group(), body = D(new THREE.Group()); root.add(body);
  const pt = paintOf(look), col = pt ? pt.color : def.color, acc = pt ? pt.accent : def.accent;
  // --- gövde: yuvarlak hatlı, önü alçalan şasi; açıkta motor, borular, cıvatalar ---
  CLS = PAINT;
  add(body, RB(2.0, 0.3, 1.14, 0.13), col, -0.05, 0.44, 0);
  add(body, RB(2.1, 0.09, 1.02, 0.04), IRON, -0.02, 0.27, 0, false);
  const nose = add(body, S(0.6, 22, 14), col, 1.0, 0.47, 0); nose.scale.set(1.25, 0.44, 0.86);
  const stripe = add(body, S(0.6, 20, 12), acc, 1.0, 0.475, 0, false); stripe.scale.set(1.285, 0.468, 0.20);
  for (const sd of [-1, 1]) { const s2 = add(body, S(0.6, 18, 10), acc, 1.0, 0.472, sd * 0.02, false); s2.scale.set(1.28, 0.464, 0.055); s2.position.z = sd * 0.20; }
  // ön tampon: krom boru, uçları kapaklı, ortada mazgal
  const bump = add(body, CAP(0.10, 1.28), CHROME, 1.64, 0.33, 0); bump.rotation.x = Math.PI / 2; for (const sd of [-1, 1]) { add(body, S(0.125, 10, 8), acc, 1.64, 0.33, sd * 0.70, false); limb(body, IRON, [1.15, 0.36, sd * 0.34], [1.62, 0.33, sd * 0.40], 0.05); }
  for (let k = -2; k <= 2; k++) as(METAL, () => add(body, RB(0.04, 0.16, 0.035, 0.012), 0x3a3650, 1.70 - Math.abs(k) * 0.018, 0.47, k * 0.085, false));
  for (const sd of [-1, 1]) { // farlar: krom çerçeveli, parlak
    const ring = add(body, C(0.135, 0.12, 0.12, 16), CHROME, 1.50, 0.585, sd * 0.37, false); ring.rotation.z = -Math.PI / 2 + 0.12; as(EYE, () => { const l = add(body, S(0.108, 14, 10), 0xfff0a0, 1.545, 0.59, sd * 0.37, false); l.scale.set(0.55, 1, 1); });
  }
  // yan dubalar: hava girişi, üç yarık, renkli kapak
  for (const sd of [-1, 1]) {
    const pod = add(body, CAP(0.205, 0.92), acc, -0.08, 0.49, sd * 0.70); pod.rotation.z = Math.PI / 2;
    add(body, RB(0.72, 0.065, 0.17, 0.03), col, -0.05, 0.655, sd * 0.75, false);
    for (let k = 0; k < 3; k++) { const v = add(body, RB(0.05, 0.17, 0.035, 0.012), DARK, -0.28 + k * 0.17, 0.50, sd * 0.892, false); v.rotation.z = -0.35; }
    const inl = add(body, C(0.15, 0.17, 0.10, 14), CHROME, 0.44, 0.50, sd * 0.70, false); inl.rotation.z = -Math.PI / 2; const hole = add(body, C(0.115, 0.115, 0.03, 12), DARK, 0.50, 0.50, sd * 0.70, false); hole.rotation.z = -Math.PI / 2;
    for (const x of [-0.42, 0.28]) add(body, S(0.028, 6, 5), GOLDM, x, 0.695, sd * 0.75, false);
    // salıncak kolları
    limb(body, IRON, [0.62, 0.40, sd * 0.40], [0.82, 0.33, sd * 0.68], 0.036); limb(body, IRON, [0.98, 0.42, sd * 0.40], [0.82, 0.33, sd * 0.68], 0.036); limb(body, IRON, [-0.52, 0.42, sd * 0.45], [-0.74, 0.40, sd * 0.66], 0.045);
  }
  // koltuk: dikişli minder
  CLS = RUBBER; const seat = add(body, RB(0.28, 0.76, 0.84, 0.13), 0x3a3246, -0.74, 0.92, 0); seat.rotation.z = 0.2; for (let k = 0; k < 3; k++) { const c2 = add(body, RB(0.12, 0.15, 0.62, 0.05), 0x7a2f3a, -0.585 - k * 0.045, 0.78 + k * 0.185, 0, false); c2.rotation.z = 0.2; }
  add(body, RB(0.7, 0.14, 0.8, 0.06), 0x3a3246, -0.32, 0.62, 0, false); CLS = PAINT;
  // motor: iki silindir sırası, soğutma kanatları, hava trompetleri
  as(METAL, () => {
    add(body, RB(0.54, 0.40, 0.72, 0.08), 0x7a768c, -1.02, 0.64, 0); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const f = add(body, RB(0.46, 0.045, 0.30, 0.015), 0xa8a6ba, -1.0, 0.86 + k * 0.066, sd * (0.20 + k * 0.022), false); f.rotation.x = sd * 0.42; }
    for (let k = 0; k < 2; k++) { const x = -0.90 - k * 0.24; add(body, C(0.055, 0.05, 0.22, 10), CHROME, x, 1.08, 0, false); add(body, C(0.105, 0.05, 0.10, 12), CHROME, x, 1.22, 0, false); add(body, C(0.08, 0.08, 0.02, 10), DARK, x, 1.268, 0, false); }
    add(body, C(0.12, 0.12, 0.10, 14), GOLDM, -1.30, 0.62, 0.12, false).rotation.z = Math.PI / 2; add(body, C(0.07, 0.07, 0.10, 12), IRON, -1.30, 0.78, -0.14, false).rotation.z = Math.PI / 2;
  });
  for (const sd of [-1, 1]) {
    limb(body, CHROME, [-0.92, 0.70, sd * 0.34], [-1.16, 0.74, sd * 0.47], 0.066); limb(body, CHROME, [-1.16, 0.74, sd * 0.47], [-1.44, 0.95, sd * 0.41], 0.076);
    const tip = add(body, C(0.115, 0.082, 0.18, 14), GOLDM, -1.47, 0.975, sd * 0.4, false); tip.rotation.z = Math.PI / 2 + 0.5; const in2 = add(body, C(0.09, 0.09, 0.03, 12), DARK, -1.548, 1.017, sd * 0.4, false); in2.rotation.z = Math.PI / 2 + 0.5;
  }
  // arka kanat
  for (const sd of [-1, 1]) { const st = add(body, RB(0.10, 0.44, 0.06, 0.025), IRON, -1.2, 1.12, sd * 0.42); st.rotation.z = 0.12; }
  const wing = add(body, RB(0.38, 0.075, 1.36, 0.035), acc, -1.25, 1.335, 0); wing.rotation.z = -0.16; const w2 = add(body, RB(0.13, 0.05, 1.32, 0.022), col, -1.42, 1.43, 0, false); w2.rotation.z = -0.35;
  for (const sd of [-1, 1]) { add(body, RB(0.50, 0.30, 0.055, 0.025), col, -1.27, 1.36, sd * 0.70); add(body, S(0.03, 6, 5), GOLDM, -1.14, 1.40, sd * 0.735, false); add(body, S(0.03, 6, 5), GOLDM, -1.40, 1.40, sd * 0.735, false); }
  // direksiyon ve gösterge
  limb(body, IRON, [0.72, 0.62, 0], [0.46, 0.96, 0], 0.036);
  const sw = add(body, new THREE.TorusGeometry(0.2, 0.046, 8, 20), DARK, 0.44, 0.98, 0); sw.rotation.y = Math.PI / 2; sw.rotation.z = -0.55; add(body, S(0.06, 8, 6), GOLDM, 0.45, 0.97, 0, false);
  add(body, RB(0.12, 0.16, 0.46, 0.05), DARK, 0.66, 0.70, 0, false);
  // numara plakası
  add(body, C(0.215, 0.215, 0.02, 22), acc === 0xffffff || acc === 0xfff2d9 ? 0xe0352b : acc, 1.0, 0.737, 0, false); add(body, C(0.175, 0.175, 0.035, 20), WHITE, 1.0, 0.74, 0, false);
  // tekerler
  const wheels: THREE.Object3D[] = [], front: THREE.Object3D[] = [];
  for (const [x, z, r, w] of [[0.82, 0.76, 0.31, 0.15], [0.82, -0.76, 0.31, 0.15], [-0.74, 0.8, 0.39, 0.2], [-0.74, -0.8, 0.39, 0.2]] as const) {
    const pivot = D(new THREE.Group()); pivot.position.set(x, r, z); root.add(pivot);
    const spin = D(wheel(r, w, acc === 0xffffff || acc === 0xfff2d9 ? col : acc, Math.sign(z))); pivot.add(spin);
    wheels.push(spin); if (x > 0) front.push(pivot);
  }
  const driver = D(new THREE.Group()); driver.position.set(-0.3, 0.9, 0); body.add(driver);
  const anim: Anim[] = [];
  CLS = ['marti', 'guvercin', 'kedi', 'tekir', 'kopek'].includes(def.id) ? FUR : CLOTH; DRIVERS[def.id](driver, anim); CLS = CLOTH;
  if (look?.hat) {
    // kafa: sürücünün altındaki en yüksek hareketli grup
    let head: THREE.Object3D | null = null;
    for (const c of driver.children) if (c.userData.dyn && (!head || c.position.y > head.position.y)) head = c;
    if (head) head.add(hatModel(look.hat, def.id));
  }
  bake(root);
  return { root, body, wheels, front, driver, exhaust: [new THREE.Vector3(-1.56, 1.0, 0.4), new THREE.Vector3(-1.56, 1.0, -0.4)], anim };
}

// ---------------------------------------------------------------- yüz parçaları
interface EyeOpt { r?: number; iris?: number; slit?: boolean; lid?: number; lidDrop?: number; brow?: number; tilt?: number; az?: number; el?: number; look?: number }
/** iri çizgi film gözleri: ak, iris, bebek, parıltı, isteğe bağlı kapak ve kaş. R: kafa yarıçapı */
function eyes(h: THREE.Object3D, R: number, o: EyeOpt = {}) {
  const r = o.r ?? 0.13, az = o.az ?? 0.44, el = o.el ?? 0.16, keep = CLS; CLS = EYE;
  const out: THREE.Object3D[] = [];
  for (const sd of [-1, 1]) {
    const dx = Math.cos(el) * Math.cos(az), dy = Math.sin(el), dz = Math.cos(el) * Math.sin(az) * sd;
    const g = new THREE.Group(); g.position.set(dx * R * 0.88, dy * R * 0.88, dz * R * 0.88); g.rotation.y = -sd * az * 0.75; h.add(g);
    add(g, S(r, 14, 12), 0xffffff, 0, 0, 0, false).scale.set(0.62, 1.16, 1);
    const lk = -sd * (o.look ?? 0.12) * r; // hafif şaşı değil, içe bakış
    if (o.iris !== undefined) add(g, S(r * 0.66, 12, 10), o.iris, r * 0.34, -r * 0.05, lk, false).scale.set(0.5, 1.1, 1);
    const pu = add(g, S(r * 0.42, 10, 8), 0x191622, r * (o.iris !== undefined ? 0.52 : 0.42), -r * 0.05, lk, false); pu.scale.set(0.5, o.slit ? 1.5 : 1.1, o.slit ? 0.45 : 1);
    add(g, S(r * 0.15, 6, 6), 0xffffff, r * 0.66, r * 0.26, lk + sd * r * 0.16, false);
    CLS = keep; if (o.lid !== undefined) {
      const lg = new THREE.SphereGeometry(r * 1.07, 14, 8, 0, Math.PI * 2, 0, (o.lidDrop ?? 0.4) * Math.PI);
      add(g, lg, o.lid, 0, 0, 0, false).scale.set(0.68, 1.16, 1.02);
    }
    if (o.brow !== undefined) {
      const b = add(g, RB(0.07, 0.055, r * 1.7, 0.025), o.brow, r * 0.3, r * 1.36, 0, false); b.rotation.x = -sd * (o.tilt ?? 0.3);
    }
    CLS = EYE; out.push(g);
  }
  CLS = keep; return out;
}
const SKIN = 0xf6c9a4, SKIN2 = 0xe7a67e;

/** insan gövdesi: kısa gövde, direksiyona uzanan kollar */
function humanBody(p: THREE.Object3D, shirt: number, sleeve: number, hand = SKIN) {
  add(p, S(0.31, 16, 12), shirt, 0, 0.14, 0).scale.set(0.86, 1.02, 1.08);
  for (const sd of [-1, 1]) {
    limb(p, sleeve, [0.04, 0.32, sd * 0.3], [0.36, 0.16, sd * 0.3], 0.085);
    limb(p, sleeve, [0.36, 0.16, sd * 0.3], [0.66, 0.12, sd * 0.2], 0.075);
    add(p, S(0.105, 10, 8), hand, 0.7, 0.11, sd * 0.19);
    limb(p, DARK, [0.1, -0.1, sd * 0.16], [0.62, -0.2, sd * 0.2], 0.1); // bacaklar
  }
}
function humanHead(p: THREE.Object3D, R = 0.42) {
  const h = D(new THREE.Group()); h.position.set(0.1, 0.76, 0); p.add(h);
  add(h, S(R, 20, 16), SKIN).scale.set(0.96, 0.98, 1.04);
  for (const sd of [-1, 1]) add(h, S(0.1, 10, 8), SKIN, -0.02, -0.02, sd * R * 1.0).scale.set(0.6, 1, 0.6);
  return h;
}

// ---------------------------------------------------------------- sürücüler
const DRIVERS: Record<string, (p: THREE.Group, anim: Anim[]) => void> = {
  marti(p, anim) {
    const W = 0xffffff, G = 0xaab6c6, BK = 0x2b2833, BEAK = 0xffb300;
    add(p, S(0.32, 16, 12), W, 0, 0.13, 0).scale.set(0.95, 1.0, 1.05);
    // kanatlar direksiyonda, uçları siyah
    for (const sd of [-1, 1]) {
      const w = D(new THREE.Group()); w.position.set(0.02, 0.3, sd * 0.3); p.add(w);
      const a = add(w, S(0.2, 12, 8), G, 0.24, -0.06, sd * 0.02); a.scale.set(1.7, 0.5, 0.75); a.rotation.z = -0.35;
      const tip = add(w, S(0.12, 10, 8), BK, 0.56, -0.18, -sd * 0.06); tip.scale.set(1.5, 0.5, 0.8); tip.rotation.z = -0.3;
      anim.push((t, v) => { w.rotation.x = sd * (0.06 + Math.sin(t * 13 + sd) * 0.05 * Math.min(1, v / 20)); });
    }
    const tail = add(p, RB(0.42, 0.07, 0.34, 0.03), G, -0.42, 0.14, 0); tail.rotation.z = 0.55;
    add(p, RB(0.2, 0.07, 0.36, 0.03), BK, -0.6, 0.27, 0).rotation.z = 0.55;
    const h = D(new THREE.Group()); h.position.set(0.1, 0.76, 0); p.add(h);
    add(h, S(0.4, 20, 16), W).scale.set(1.0, 0.95, 1.02);
    // gaga: kalın, ucu kıvrık, kırmızı benekli; ağzında simit
    const up = add(h, CONE(0.15, 0.56, 14), BEAK, 0.58, -0.06, 0); up.rotation.z = -Math.PI / 2 - 0.08; up.scale.set(1, 1, 1.05);
    add(h, S(0.07, 10, 8), BEAK, 0.83, -0.12, 0).scale.set(1, 1.3, 0.8);
    const lo = add(h, CONE(0.1, 0.4, 12), 0xf09a00, 0.5, -0.17, 0); lo.rotation.z = -Math.PI / 2 - 0.3;
    add(h, S(0.045, 8, 6), 0xe5342b, 0.64, -0.21, 0, false);
    const sim = D(add(h, new THREE.TorusGeometry(0.13, 0.055, 8, 16), 0xd97a22, 0.7, -0.3, 0)); sim.userData.cls = CLOTH; sim.rotation.y = 0.5;
    anim.push((t, v) => { sim.rotation.z = Math.sin(t * 7) * 0.25 * Math.min(1, v / 12); });
    eyes(h, 0.4, { r: 0.125, iris: 0xffe36b, brow: 0x6f7c8e, tilt: 0.45, az: 0.5, el: 0.2 });
    const tuft = add(h, CONE(0.07, 0.2, 6), W, -0.12, 0.4, 0); tuft.rotation.z = 0.7;
    anim.push((t, _v, s) => { h.rotation.y = -s * 0.3; h.rotation.z = Math.sin(t * 2.3) * 0.03; });
  },
  hamal(p, anim) {
    const VEST = 0x8a5a34, SH = 0xf3ead8;
    humanBody(p, SH, SH);
    add(p, S(0.325, 16, 12), VEST, -0.02, 0.12, 0).scale.set(0.84, 0.96, 1.1);
    add(p, RB(0.5, 0.06, 0.66, 0.03), 0x5a3a20, 0.0, 0.0, 0, false); // kuşak
    // sırtında semer ve küfe, üstünde ip bağlı çuvallar
    const kufe = D(new THREE.Group()); kufe.position.set(-0.42, 0.42, 0); p.add(kufe);
    add(kufe, RB(0.26, 0.62, 0.62, 0.08), 0x6b4a2e, 0, 0, 0);
    add(kufe, RB(0.5, 0.08, 0.7, 0.03), 0xa0703e, -0.08, 0.32, 0);
    add(kufe, RB(0.46, 0.34, 0.56, 0.1), 0xd9b98a, -0.1, 0.55, 0);
    add(kufe, RB(0.36, 0.28, 0.44, 0.09), 0xc9a26e, -0.1, 0.84, 0.02);
    for (const z of [-0.18, 0.18]) add(kufe, RB(0.5, 0.6, 0.03, 0.01), 0x7a5232, -0.1, 0.68, z, false);
    anim.push((t, v) => { kufe.rotation.z = Math.sin(t * 6) * 0.04 * Math.min(1, v / 15); });
    const h = humanHead(p);
    eyes(h, 0.42, { r: 0.1, brow: 0x2b2019, tilt: -0.1, az: 0.36, el: 0.14 });
    add(h, S(0.11, 12, 10), SKIN2, 0.42, -0.04, 0).scale.set(1, 0.9, 0.95);
    for (const sd of [-1, 1]) { const m = add(h, CAP(0.06, 0.22), 0x2b2019, 0.38, -0.16, sd * 0.13, false); m.rotation.x = Math.PI / 2 + sd * 0.4; }
    smile(h, 0x8a3b2e, 0.34, -0.21, 0.09, 1.5);
    // başında yemeni
    const sc = add(h, S(0.43, 16, 10), 0x3a5a3a, -0.04, 0.08, 0); sc.scale.set(0.98, 0.7, 1.04);
    add(h, new THREE.TorusGeometry(0.4, 0.05, 6, 20), 0x2e4a2e, -0.02, 0.06, 0, false).rotation.x = Math.PI / 2;
    anim.push((_t, _v, s) => { h.rotation.y = -s * 0.25; });
  },
  midyeci(p, anim) {
    const SH = 0x1f2a44;
    humanBody(p, SH, SH);
    add(p, RB(0.06, 0.4, 0.5, 0.03), 0xffffff, 0.27, 0.16, 0, false); // önlük
    const h = humanHead(p);
    eyes(h, 0.42, { r: 0.105, brow: 0x1a1410, tilt: 0.2, az: 0.36, el: 0.15 });
    add(h, S(0.1, 12, 10), SKIN2, 0.42, -0.03, 0);
    smile(h, 0x8a3b2e, 0.35, -0.19, 0.11, 2.1);
    const hair = add(h, S(0.43, 16, 10), 0x1a1410, -0.08, 0.06, 0); hair.scale.set(0.92, 0.85, 1.03);
    add(h, CONE(0.12, 0.2, 6), 0x1a1410, 0.18, 0.36, 0).rotation.z = -0.9; // kâkül
    // başta bez halka ve midye tepsisi: açık midye dolmalar, ortada limonlar
    const cloth = add(h, new THREE.TorusGeometry(0.2, 0.09, 8, 16), 0xffffff, 0, 0.38, 0); cloth.rotation.x = Math.PI / 2;
    const tray = D(new THREE.Group()); tray.position.set(0, 0.47, 0); h.add(tray);
    add(tray, C(0.62, 0.58, 0.07, 24), 0xc9ccd6, 0, 0, 0);
    add(tray, new THREE.TorusGeometry(0.61, 0.035, 6, 24), 0x9aa0ae, 0, 0.04, 0).rotation.x = Math.PI / 2;
    const shell = new THREE.SphereGeometry(0.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); shell.scale(1.5, 0.5, 0.9); shell.rotateX(Math.PI);
    const rice = new THREE.SphereGeometry(0.11, 10, 6); rice.scale(1.45, 0.35, 0.82);
    const ring = (n: number, r: number, y: number, off: number) => { for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + off; const g = D(new THREE.Group()); g.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.rotation.y = -a; tray.add(g); add(g, shell, 0x16161f, 0, 0.06, 0); add(g, rice, 0xe8a24a, 0, 0.07, 0, false); } };
    ring(9, 0.44, 0.04, 0); ring(5, 0.22, 0.12, 0.3);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; const l = add(tray, C(0.07, 0.07, 0.035, 12), 0xffe14d, Math.cos(a) * 0.06, 0.24, Math.sin(a) * 0.06, false); l.rotation.set(1.2, a, 0); }
    anim.push((t, v, s) => { h.rotation.y = -s * 0.3; h.rotation.z = Math.sin(t * 3) * 0.03; tray.rotation.z = s * 0.1; tray.rotation.x = Math.sin(t * 5) * 0.03 * Math.min(1, v / 15); });
  },
  kedi(p, anim) { cat(p, anim, { fur: 0xff9a3c, dark: 0xd96a1a, belly: 0xfff6e8, iris: 0x5fd35a, stripes: false, extra: 'bandana' }); },
  tekir(p, anim) { cat(p, anim, { fur: 0xa7a3a0, dark: 0x5d5863, belly: 0xf1ece6, iris: 0xffd21a, stripes: true, extra: 'goggles' }); },
  simitci(p, anim) {
    humanBody(p, 0xffffff, 0xffffff);
    add(p, S(0.325, 16, 12), 0xe0352f, -0.02, 0.12, 0).scale.set(0.84, 0.96, 1.1); // kırmızı yelek
    for (let k = 0; k < 3; k++) add(p, S(0.03, 6, 6), 0xffd21a, 0.25, 0.3 - k * 0.11, 0.08, false);
    const h = humanHead(p);
    eyes(h, 0.42, { r: 0.1, brow: 0x2b2019, tilt: -0.18, az: 0.36, el: 0.14 });
    add(h, S(0.1, 12, 10), SKIN2, 0.42, -0.04, 0).scale.set(1, 0.9, 0.95); // burun
    for (const sd of [-1, 1]) { const m = add(h, CAP(0.055, 0.2), 0x2b2019, 0.38, -0.16, sd * 0.13, false); m.rotation.x = Math.PI / 2 + sd * 0.35; } // pala bıyık
    smile(h, 0x8a3b2e, 0.33, -0.2, 0.1, 1.6);
    const hair = add(h, S(0.43, 16, 10), 0x2b2019, -0.06, 0.03, 0); hair.scale.set(0.95, 0.95, 1.03);
    // başta bez simit ve tabla
    const cloth = add(h, new THREE.TorusGeometry(0.2, 0.09, 8, 16), 0xffffff, 0, 0.42, 0); cloth.rotation.x = Math.PI / 2;
    const tray = D(new THREE.Group()); tray.position.set(0, 0.52, 0); h.add(tray);
    add(tray, C(0.62, 0.58, 0.07, 24), 0xb9753a, 0, 0, 0);
    add(tray, new THREE.TorusGeometry(0.61, 0.035, 6, 24), 0x8a5326, 0, 0.04, 0).rotation.x = Math.PI / 2;
    const tg = new THREE.TorusGeometry(0.14, 0.06, 8, 14); tg.rotateX(Math.PI / 2);
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; add(tray, tg, 0xe09238, Math.cos(a) * 0.38, 0.1, Math.sin(a) * 0.38); }
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; add(tray, tg, 0xd98a32, Math.cos(a) * 0.2, 0.2, Math.sin(a) * 0.2); }
    add(tray, tg, 0xe09238, 0, 0.3, 0);
    anim.push((t, v, s) => { h.rotation.y = -s * 0.25; tray.rotation.z = s * 0.1; tray.rotation.x = Math.sin(t * 5) * 0.03 * Math.min(1, v / 15); });
  },
  kaptan(p, anim) {
    const NAVY = 0x1f3a8a, GOLD = 0xffcf33;
    humanBody(p, NAVY, NAVY, 0xffffff);
    for (const sd of [-1, 1]) { for (let k = 0; k < 2; k++) add(p, S(0.035, 6, 6), GOLD, 0.26, 0.3 - k * 0.14, sd * 0.09, false); add(p, RB(0.2, 0.06, 0.16, 0.03), GOLD, 0.02, 0.4, sd * 0.3, false); }
    for (const sd of [-1, 1]) { const st = add(p, new THREE.TorusGeometry(0.088, 0.016, 6, 12), GOLD, 0.56, 0.125, sd * 0.215, false); st.rotation.y = Math.PI / 2 - sd * 0.33; st.rotation.x = 0.1; }
    const h = humanHead(p);
    eyes(h, 0.42, { r: 0.095, brow: 0xffffff, tilt: 0.25, az: 0.36, el: 0.16 });
    add(h, S(0.1, 12, 10), 0xe9967a, 0.42, -0.02, 0);
    // gür beyaz sakal ve bıyık
    const beard = add(h, S(0.4, 16, 12), 0xffffff, 0.08, -0.2, 0); beard.scale.set(0.9, 0.82, 1.06);
    add(h, S(0.2, 12, 10), 0xffffff, 0.22, -0.4, 0).scale.set(0.9, 0.9, 0.9);
    for (const sd of [-1, 1]) { const m = add(h, CAP(0.06, 0.16), 0xffffff, 0.4, -0.15, sd * 0.12, false); m.rotation.x = Math.PI / 2 + sd * 0.4; }
    // pipo
    limb(h, 0x5a3a2a, [0.4, -0.24, 0.1], [0.62, -0.28, 0.16], 0.025);
    add(h, C(0.06, 0.045, 0.1, 10), 0x5a3a2a, 0.64, -0.24, 0.165);
    // kaptan şapkası
    const cap = new THREE.Group(); cap.position.set(-0.02, 0.3, 0); cap.rotation.z = -0.1; h.add(cap);
    add(cap, C(0.36, 0.38, 0.14, 20), NAVY, 0, 0, 0);
    add(cap, C(0.365, 0.365, 0.035, 20), GOLD, 0, 0.01, 0, false);
    add(cap, C(0.48, 0.36, 0.16, 20), 0xffffff, 0, 0.15, 0);
    add(cap, S(0.48, 20, 8), 0xffffff, 0, 0.22, 0).scale.set(1, 0.16, 1);
    const visor = add(cap, C(0.3, 0.3, 0.04, 18), 0x1a1722, 0.26, -0.06, 0); visor.scale.set(0.9, 1, 1.25); visor.rotation.z = -0.22;
    add(cap, S(0.075, 8, 8), GOLD, 0.37, 0.07, 0, false).scale.set(0.5, 1.1, 1.1);
    anim.push((_t, _v, s) => { h.rotation.y = -s * 0.25; });
  },
  balikci(p, anim) {
    const Y = 0xffd21a, Y2 = 0xf0b400;
    humanBody(p, Y, Y);
    add(p, RB(0.06, 0.5, 0.08, 0.03), Y2, 0.27, 0.14, 0, false);
    const h = humanHead(p);
    eyes(h, 0.42, { r: 0.1, brow: 0x8f8f9a, tilt: 0.1, lid: SKIN, lidDrop: 0.32, az: 0.36, el: 0.12 });
    add(h, S(0.11, 12, 10), 0xe9866a, 0.42, -0.04, 0);
    const beard = add(h, S(0.39, 16, 12), 0xa7a7b3, 0.05, -0.17, 0); beard.scale.set(0.92, 0.8, 1.05);
    smile(h, 0x5a3a36, 0.38, -0.24, 0.09, 1.7);
    // sarı yağmurluk şapkası: arkası uzun siperlik
    const hat = new THREE.Group(); hat.position.set(-0.03, 0.2, 0); hat.rotation.z = 0.08; h.add(hat);
    const dome = add(hat, new THREE.SphereGeometry(0.4, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), Y, 0, 0, 0); dome.scale.set(1, 0.85, 1.02);
    const brim = add(hat, C(0.56, 0.62, 0.05, 22), Y2, -0.1, 0.0, 0); brim.scale.set(1.15, 1, 1); brim.rotation.z = 0.12;
    add(hat, new THREE.TorusGeometry(0.39, 0.03, 6, 20), Y2, 0, 0.04, 0, false).rotation.x = Math.PI / 2;
    // olta ve ucunda balık
    const rod = new THREE.Group(); rod.position.set(-0.3, 0.1, -0.36); rod.rotation.z = 0.7; p.add(rod);
    add(rod, C(0.022, 0.04, 2.3, 6), 0x8a5a3b, 0, 1.15, 0);
    add(rod, C(0.07, 0.07, 0.1, 10), 0x4a4656, 0.05, 0.4, 0).rotation.x = Math.PI / 2;
    const dang = D(new THREE.Group()); dang.position.set(0, 2.3, 0); dang.rotation.z = -0.7; rod.add(dang);
    add(dang, C(0.007, 0.007, 0.6, 4), 0xffffff, 0, -0.3, 0, false);
    const fish = D(new THREE.Group()); fish.position.set(0, -0.68, 0); dang.add(fish);
    add(fish, S(0.13, 12, 10), 0x4fb6ff, 0, 0, 0).scale.set(0.75, 1.6, 0.6);
    add(fish, S(0.09, 8, 6), 0xdff3ff, 0.03, 0, 0, false).scale.set(0.6, 1.5, 0.55);
    add(fish, CONE(0.11, 0.18, 4), 0x2f8fe0, 0, -0.26, 0).rotation.x = Math.PI;
    add(fish, S(0.025, 6, 6), DARK, 0.06, 0.1, 0.05, false);
    anim.push((t, v, s) => { h.rotation.y = -s * 0.25; dang.rotation.z = -0.7 + Math.sin(t * 4) * 0.2 - Math.min(0.5, v / 60); dang.rotation.x = s * 0.4 + Math.sin(t * 3.1) * 0.15; fish.rotation.y = Math.sin(t * 9) * 0.5; });
  },
  guvercin(p, anim) {
    const G = 0x8fa3c4, G2 = 0x66789c, LT = 0xc3cfe2, GR = 0x23c79a, PU = 0x9a5cf0;
    add(p, S(0.33, 16, 12), LT, 0, 0.12, 0).scale.set(0.98, 0.98, 1.08); // tombul gövde
    add(p, S(0.24, 14, 10), GR, 0.05, 0.38, 0).scale.set(0.95, 0.75, 1.0); // yanardöner boyun
    add(p, S(0.25, 14, 10), PU, 0.03, 0.28, 0).scale.set(1.02, 0.6, 1.08);
    for (const sd of [-1, 1]) {
      const w = D(new THREE.Group()); w.position.set(0.0, 0.28, sd * 0.31); p.add(w);
      const a = add(w, S(0.2, 12, 8), G, 0.24, -0.06, 0); a.scale.set(1.7, 0.5, 0.78); a.rotation.z = -0.32;
      for (const k of [0, 1]) { const bar = add(w, RB(0.07, 0.05, 0.3, 0.02), G2, 0.22 + k * 0.16, 0.0 - k * 0.055, 0, false); bar.rotation.z = -0.32; }
      add(w, S(0.11, 10, 8), G2, 0.56, -0.17, -sd * 0.06).scale.set(1.4, 0.5, 0.8);
      anim.push((t, v) => { w.rotation.x = sd * (0.05 + Math.sin(t * 15 + sd * 2) * 0.06 * Math.min(1, v / 20)); });
    }
    const tail = add(p, RB(0.46, 0.07, 0.36, 0.03), G2, -0.44, 0.12, 0); tail.rotation.z = 0.45;
    const h = D(new THREE.Group()); h.position.set(0.12, 0.8, 0); p.add(h);
    add(h, S(0.36, 20, 16), G).scale.set(1, 1.02, 1);
    // kısa gaga ve beyaz burun yumrusu
    const bk = add(h, CONE(0.085, 0.3, 10), 0x4a4656, 0.46, -0.06, 0); bk.rotation.z = -Math.PI / 2 - 0.2;
    add(h, S(0.075, 10, 8), 0xffffff, 0.36, 0.02, 0).scale.set(1, 0.75, 1.3);
    // yusyuvarlak turuncu şaşkın gözler
    eyes(h, 0.36, { r: 0.135, iris: 0xff7a1a, az: 0.62, el: 0.14, look: 0.0 });
    // deri pilot başlığı ve gözlük
    const capG = new THREE.SphereGeometry(0.385, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.36);
    add(h, capG, 0x9a5a2e, -0.05, 0.02, 0).scale.set(1, 1.02, 1.02);
    for (const sd of [-1, 1]) add(h, S(0.1, 10, 8), 0x9a5a2e, -0.05, -0.06, sd * 0.33).scale.set(0.8, 1.5, 0.5);
    add(h, new THREE.TorusGeometry(0.35, 0.03, 6, 22), 0x5a3418, -0.05, 0.18, 0, false).rotation.x = Math.PI / 2;
    for (const sd of [-1, 1]) {
      const gg = new THREE.Group(); gg.position.set(0.16, 0.36, sd * 0.13); gg.rotation.z = 0.95; gg.rotation.x = -sd * 0.2; h.add(gg);
      const ring = add(gg, new THREE.TorusGeometry(0.095, 0.03, 6, 14), 0xcfd3de, 0, 0, 0, false); ring.rotation.y = Math.PI / 2;
      add(gg, S(0.085, 10, 8), 0x7fe0ff, 0, 0, 0, false).scale.set(0.35, 1, 1);
    }
    // güvercin kafa sallaması
    anim.push((t, v, s) => { const k = Math.min(1, v / 14); h.position.x = 0.12 + Math.max(0, Math.sin(t * 9)) * 0.09 * k; h.rotation.y = -s * 0.3; h.rotation.z = Math.sin(t * 9) * 0.04 * k; });
  },
  kopek(p, anim) {
    const TAN = 0xe6ab58, BR = 0x7d4a22, CR = 0xfff0d2, NOSE = 0x1f1a22;
    add(p, S(0.33, 16, 12), TAN, 0, 0.13, 0).scale.set(0.95, 1.02, 1.1);
    add(p, S(0.24, 12, 10), CR, 0.14, 0.12, 0).scale.set(0.7, 1.15, 1.05);
    for (const sd of [-1, 1]) {
      limb(p, TAN, [0.04, 0.3, sd * 0.3], [0.36, 0.16, sd * 0.3], 0.095);
      limb(p, TAN, [0.36, 0.16, sd * 0.3], [0.64, 0.12, sd * 0.2], 0.085);
      add(p, S(0.12, 10, 8), CR, 0.7, 0.11, sd * 0.19).scale.set(1.1, 0.9, 1);
    }
    // kıvrık kuyruk, sallanır
    const tail = D(new THREE.Group()); tail.position.set(-0.3, 0.1, 0); p.add(tail);
    for (let k = 0; k < 7; k++) { const a = k / 6; add(tail, S(0.085 - a * 0.02, 8, 6), k > 4 ? CR : TAN, -0.12 - Math.sin(a * 2.6) * 0.16, 0.06 + a * 0.5 - a * a * 0.12, 0); }
    anim.push((t, v) => { tail.rotation.x = Math.sin(t * 12) * (0.35 + Math.min(0.3, v / 80)); });
    const h = D(new THREE.Group()); h.position.set(0.1, 0.76, 0); p.add(h);
    add(h, S(0.42, 20, 16), TAN).scale.set(0.98, 0.96, 1.05);
    // açık renk yüz maskesi, iri burun, sarkan dil
    add(h, S(0.3, 14, 12), CR, 0.2, -0.02, 0, false).scale.set(0.9, 1.1, 0.62);
    const muz = add(h, S(0.24, 16, 12), CR, 0.4, -0.13, 0); muz.scale.set(1.25, 0.82, 1.05);
    add(h, S(0.095, 12, 10), NOSE, 0.69, -0.06, 0).scale.set(0.9, 0.8, 1.15);
    smile(h, NOSE, 0.6, -0.14, 0.11, 2.2, 0.02);
    const tongue = D(add(h, RB(0.07, 0.22, 0.13, 0.03), 0xff6f91, 0.56, -0.33, 0.07)); tongue.rotation.z = 0.25;
    anim.push((t, v) => { tongue.rotation.x = Math.sin(t * 14) * 0.25 * Math.min(1, v / 14); tongue.scale.y = 1 + Math.min(0.5, v / 60); });
    eyes(h, 0.42, { r: 0.135, iris: 0x8a4b1c, brow: BR, tilt: -0.3, az: 0.42, el: 0.24 });
    // sarkık kulaklar, rüzgârda savrulur; birinde sarı küpe
    for (const sd of [-1, 1]) {
      const e = D(new THREE.Group()); e.position.set(-0.04, 0.3, sd * 0.3); h.add(e);
      const lobe = add(e, S(0.19, 12, 10), BR, -0.02, -0.2, sd * 0.07); lobe.scale.set(0.9, 1.5, 0.42);
      if (sd > 0) { const tag = add(e, C(0.06, 0.06, 0.025, 10), 0xffe01a, 0.06, -0.32, 0.14, false); tag.rotation.x = Math.PI / 2; }
      anim.push((t, v) => { const k = Math.min(1, v / 26); e.rotation.x = sd * (-0.12 - k * 0.9 - Math.sin(t * 11 + sd) * 0.14 * k); e.rotation.z = k * 0.5; });
    }
    anim.push((t, _v, s) => { h.rotation.y = -s * 0.3; h.rotation.x = Math.sin(t * 2.1) * 0.04; });
  },
};

interface CatOpt { fur: number; dark: number; belly: number; iris: number; stripes: boolean; extra: 'bandana' | 'goggles' }
function cat(p: THREE.Group, anim: Anim[], o: CatOpt) {
  const { fur, belly } = o, PINK = 0xff8fab;
  add(p, S(0.31, 16, 12), fur, 0, 0.12, 0).scale.set(0.92, 1.02, 1.05);
  add(p, S(0.22, 12, 10), belly, 0.14, 0.12, 0).scale.set(0.7, 1.15, 1.05);
  for (const sd of [-1, 1]) {
    limb(p, fur, [0.04, 0.3, sd * 0.28], [0.36, 0.16, sd * 0.29], 0.08);
    limb(p, fur, [0.36, 0.16, sd * 0.29], [0.64, 0.12, sd * 0.2], 0.072);
    add(p, S(0.105, 10, 8), belly, 0.7, 0.11, sd * 0.19);
  }
  const h = D(new THREE.Group()); h.position.set(0.1, 0.74, 0); p.add(h);
  add(h, S(0.42, 20, 16), fur).scale.set(0.94, 0.88, 1.1);
  // yanak tüyleri
  for (const sd of [-1, 1]) for (const k of [0, 1]) { const c = add(h, CONE(0.1, 0.24, 5), k ? fur : belly, 0.1, -0.14 - k * 0.07, sd * (0.42 - k * 0.02)); c.rotation.x = sd * (Math.PI / 2 + 0.25 + k * 0.4); }
  // ağız ve burun
  for (const sd of [-1, 1]) add(h, S(0.12, 12, 10), belly, 0.34, -0.13, sd * 0.085).scale.set(0.8, 0.72, 1);
  add(h, S(0.05, 8, 6), PINK, 0.43, -0.05, 0, false).scale.set(0.8, 0.7, 1.2);
  smile(h, o.dark, 0.4, -0.13, 0.05, 2.4, 0.014);
  eyes(h, 0.42, { r: 0.14, iris: o.iris, slit: true, az: 0.46, el: 0.14, ...(o.extra === 'goggles' ? { lid: fur, lidDrop: 0.36 } : { brow: o.dark, tilt: 0.3 }) });
  // kulaklar
  for (const sd of [-1, 1]) {
    const e = D(new THREE.Group()); e.position.set(-0.04, 0.3, sd * 0.25); e.rotation.x = sd * 0.3; h.add(e);
    add(e, CONE(0.16, 0.34, 4), fur, 0, 0.12, 0).rotation.y = Math.PI / 4;
    add(e, CONE(0.085, 0.22, 4), PINK, 0.05, 0.11, 0, false).rotation.y = Math.PI / 4;
    anim.push((t, v) => { e.rotation.z = -Math.min(0.35, v / 90) + Math.sin(t * 6 + sd * 3) * 0.05; });
  }
  // bıyıklar
  for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) { const w = add(h, B(0.012, 0.012, 0.34), 0xffffff, 0.34, -0.12 + k * 0.035, sd * 0.3, false); w.rotation.x = sd * k * 0.22; w.rotation.y = -sd * 0.25; }
  if (o.stripes) {
    for (let k = 0; k < 3; k++) { const s = add(h, RB(0.09, 0.05, 0.22 - k * 0.03, 0.02), o.dark, 0.2 - k * 0.14, 0.33 - k * 0.012 + (k === 1 ? 0.02 : 0), 0, false); s.rotation.z = -0.55 + k * 0.4; }
    for (const sd of [-1, 1]) for (const k of [0, 1]) { const s = add(h, RB(0.14, 0.045, 0.05, 0.02), o.dark, 0.02 + k * 0.02, 0.02 - k * 0.1, sd * 0.445, false); s.rotation.y = sd * 0.2; }
  }
  if (o.extra === 'bandana') {
    add(p, new THREE.TorusGeometry(0.22, 0.06, 8, 16), 0x1e6fe0, 0.03, 0.4, 0).rotation.x = Math.PI / 2;
    const k = add(p, CONE(0.14, 0.26, 3), 0x1e6fe0, 0.22, 0.27, 0); k.rotation.z = Math.PI + 0.35;
    for (const dz of [-0.07, 0.07]) add(p, S(0.022, 6, 6), 0xffffff, 0.3, 0.3, dz, false);
  } else {
    // yarış gözlüğü alnında
    add(h, new THREE.TorusGeometry(0.4, 0.035, 6, 22), 0x2b2833, -0.01, 0.16, 0, false).rotation.x = Math.PI / 2 + 0.0;
    for (const sd of [-1, 1]) {
      const gg = new THREE.Group(); gg.position.set(0.27, 0.27, sd * 0.14); gg.rotation.z = 0.7; gg.rotation.x = -sd * 0.25; h.add(gg);
      add(gg, new THREE.TorusGeometry(0.1, 0.032, 6, 14), 0xff3b6b, 0, 0, 0, false).rotation.y = Math.PI / 2;
      add(gg, S(0.09, 10, 8), 0x8ff0ff, 0, 0, 0, false).scale.set(0.35, 1, 1);
    }
    add(p, new THREE.TorusGeometry(0.22, 0.055, 8, 16), 0xff3b6b, 0.03, 0.4, 0).rotation.x = Math.PI / 2; // atkı
    const sc = D(new THREE.Group()); sc.position.set(-0.2, 0.4, 0.08); p.add(sc);
    add(sc, RB(0.42, 0.05, 0.13, 0.02), 0xff3b6b, -0.2, 0, 0);
    anim.push((t, v) => { sc.rotation.z = 0.5 - Math.min(0.6, v / 40) + Math.sin(t * 13) * 0.12; sc.rotation.y = Math.sin(t * 9) * 0.25; });
  }
  // kuyruk: kıvrılır ve sallanır
  const tail = new THREE.Group(); tail.position.set(-0.3, 0.02, 0); p.add(tail);
  const segs: THREE.Mesh[] = [];
  for (let k = 0; k < 8; k++) segs.push(D(add(tail, S(0.08 - k * 0.003, 8, 6), (o.stripes && k % 2) || (!o.stripes && k === 7) ? (o.stripes ? o.dark : belly) : fur)));
  anim.push((t, v, s) => {
    for (let k = 0; k < 8; k++) { const a = k / 7, sw = Math.sin(t * 5 - a * 2.2) * 0.22 * a; segs[k].position.set(-0.06 - Math.sin(a * 1.9) * 0.36, a * 0.82, sw + s * a * 0.2); }
    h.rotation.y = -s * 0.3; h.rotation.z = Math.sin(t * 2.5) * 0.03; void v;
  });
}
