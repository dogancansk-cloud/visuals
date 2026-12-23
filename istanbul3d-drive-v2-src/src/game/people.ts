// İnsan figürü (kodla üretilir): gövde + baş, sallanan kollar ve bacaklar. Beyaz yüzeyler örnek rengiyle boyanır
// (gömlek/pantolon); ten, saç ve ayakkabı kendi renginde kalır.
import * as THREE from 'three';
import { part, LITE } from './carmodel';
import { finish } from './vehicles';

const W = new THREE.Color(1, 1, 1), SKIN = new THREE.Color('#d6a583'), SHOE = new THREE.Color('#1c1c1e'), EYE = new THREE.Color('#1d1613'), LIP = new THREE.Color('#a8675a');
export const PED = { hip: 0.86, shoulder: 1.375, shoulderX: 0.196, hipX: 0.085 };

/** dönel gövde parçası: [yarıçap, yükseklik] kesitlerinden; derinlik genişliğin flat katı (insan gövdesi önden geniş, yandan dardır) */
const turn = (prof: number[][], flat: number, c: THREE.Color, seg = 12) => part(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0005), y)), LITE.on ? Math.min(seg, 8) : seg).scale(1, 1, flat), c);
const limb = (r0: number, r1: number, len: number, c: THREE.Color) => part(new THREE.CylinderGeometry(r0, r1, len, LITE.on ? 5 : 8, 1).translate(0, -len / 2, 0), c);
const ball = (rx: number, ry: number, rz: number, x: number, y: number, z: number, c: THREE.Color, seg = 8) => part(new THREE.SphereGeometry(1, LITE.on ? Math.min(seg, 7) : seg, LITE.on ? 4 : Math.max(5, seg - 2)).scale(rx, ry, rz).translate(x, y, z), c);

/** gövde + baş. variant 0: kısa saç, ceket; 1: uzun saç, uzun üstlük; 2: başörtülü, uzun pardösü. Omuzlar geniş, bel dar, boyun ve baş gerçek oranlarda */
export function bodyGeom(variant: 0 | 1 | 2) {
  const parts: THREE.BufferGeometry[] = [];
  if (variant === 0) parts.push(turn([[0, 0.8], [0.165, 0.8], [0.172, 0.9], [0.156, 1.05], [0.182, 1.26], [0.192, 1.35], [0.17, 1.415], [0.105, 1.462], [0.06, 1.495], [0, 1.5]], 0.58, W));
  else if (variant === 1) parts.push(turn([[0, 0.68], [0.186, 0.68], [0.172, 0.9], [0.146, 1.06], [0.17, 1.26], [0.178, 1.35], [0.156, 1.415], [0.095, 1.462], [0.056, 1.495], [0, 1.5]], 0.6, W));
  else parts.push(turn([[0, 0.3], [0.215, 0.3], [0.195, 0.7], [0.166, 1.05], [0.178, 1.26], [0.186, 1.35], [0.162, 1.415], [0.1, 1.462], [0.06, 1.495], [0, 1.5]], 0.64, W));
  parts.push(part(new THREE.CylinderGeometry(0.047, 0.054, 0.1, 8).translate(0, 1.52, 0.005), SKIN), ball(0.09, 0.116, 0.104, 0, 1.655, 0.012, SKIN, 12), ball(0.013, 0.021, 0.017, 0, 1.638, 0.113, SKIN, 6)); // boyun, baş, burun
  if (!LITE.on) for (const sx of [-1, 1]) parts.push(ball(0.011, 0.008, 0.006, sx * 0.034, 1.67, 0.1, EYE, 5), ball(0.017, 0.004, 0.005, sx * 0.035, 1.688, 0.099, EYE, 4), ...(variant < 2 ? [ball(0.012, 0.026, 0.016, sx * 0.09, 1.65, 0.005, SKIN, 5)] : [])); // göz, kaş, kulak
  if (!LITE.on) parts.push(ball(0.024, 0.005, 0.006, 0, 1.6, 0.104, LIP, 5));
  const hair = (c: string, k: number) => part(new THREE.SphereGeometry(1, 12, 7, 0, Math.PI * 2, 0, Math.PI * k).rotateX(-0.42).scale(0.097, 0.121, 0.112).translate(0, 1.662, -0.002), new THREE.Color(c)); // saç arkaya yatık: alın açık, ense kapalı
  if (variant === 0) parts.push(hair('#2a1e16', 0.56));
  else if (variant === 1) parts.push(hair('#4a2f1c', 0.58), ball(0.092, 0.17, 0.05, 0, 1.52, -0.075, new THREE.Color('#4a2f1c')));
  else parts.push(hair('#c9c2b4', 0.66), ball(0.105, 0.13, 0.09, 0, 1.53, -0.03, new THREE.Color('#c9c2b4')));
  return finish(parts);
}
/** eklem yükseklikleri: dirsek (omuzdan), diz (kalçadan) */
export const JOINT = { elbow: -0.29, knee: -0.42 };
/** kol: omuzdan aşağı sarkar (dönme merkezi omuz), ucunda el. bent: duran figürlerde dirseğin sabit büküklüğü (yayalarda dirsek canlı bükülür) */
export function armGeom(bent = 0) {
  const fore = [limb(0.042, 0.031, 0.27, W), ball(0.034, 0.05, 0.024, 0, -0.31, 0, SKIN, 6)].map((g) => g.rotateX(-bent).translate(0, -0.29, 0));
  return finish([ball(0.055, 0.052, 0.058, 0, -0.012, 0, W, 8), limb(0.051, 0.042, 0.29, W), ball(0.043, 0.043, 0.043, 0, -0.29, 0, W, 6), ...fore]);
}
/** bacak: kalçadan aşağı (dönme merkezi kalça); kalın uyluk, ince baldır, burunlu ayakkabı */
export function legGeom() {
  return finish([limb(0.08, 0.06, 0.42, W), ball(0.06, 0.06, 0.06, 0, -0.42, 0, W, 6), part(new THREE.CylinderGeometry(0.058, 0.04, 0.38, 8, 1).translate(0, -0.61, 0), W),
    part(new THREE.BoxGeometry(0.094, 0.06, 0.17).translate(0, -0.83, 0.02), SHOE), ball(0.047, 0.036, 0.075, 0, -0.826, 0.115, SHOE, 6)]);
}
/** eklemli uzuv: eklemin altındaki köşeler aBend açısı kadar döner (+ diz geriye, − dirsek öne). Gölgede de aynı bükülme kullanılır */
export function bendPatch<T extends THREE.Material>(m: T, joint: number): T {
  const prev = m.onBeforeCompile, J = joint.toFixed(3), key = m.customProgramCacheKey?.() ?? '';
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute float aBend;\nvec3 limbBend(vec3 v, float jy, vec3 at){ float w = smoothstep(${J} + 0.035, ${J} - 0.035, at.y), a = aBend * w, s = sin(a), c = cos(a); v.y -= jy; v.yz = vec2(v.y * c - v.z * s, v.y * s + v.z * c); v.y += jy; return v; }`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = limbBend(objectNormal, 0.0, position);')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed = limbBend(transformed, ${J}, position);`);
  };
  m.customProgramCacheKey = () => `${key}|bend${J}`; return m;
}
export const bendDepth = (joint: number) => bendPatch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), joint);

/** duran figür (seyyar satıcı vb.): renkleri köşelere işlenmiş tek geometri */
export function staticPerson(shirt: string, pants: string, variant: 0 | 1 | 2 = 0) {
  const tintTo = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), col = g.attributes.color, fx = g.attributes.aFx; for (let i = 0; i < col.count; i++) if (fx.getX(i) > 0.5) col.setXYZ(i, c.r, c.g, c.b); g.deleteAttribute('aFx'); return g; };
  const out = [tintTo(bodyGeom(variant), shirt)];
  for (const s of [-1, 1]) out.push(tintTo(armGeom(0.24), shirt).rotateX(-0.5).translate(s * PED.shoulderX, PED.shoulder, 0), tintTo(legGeom(), pants).translate(s * PED.hipX, PED.hip, 0));
  return out;
}

/** iki nokta arasında incelen uzuv */
const link = (a: number[], b: number[], r0: number, r1: number, c: THREE.Color) => { const A = new THREE.Vector3(a[0], a[1], a[2]), d = new THREE.Vector3(b[0], b[1], b[2]).sub(A), l = d.length(); return part(new THREE.CylinderGeometry(r1, r0, l, 6, 1).translate(0, l / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(a[0], a[1], a[2]), c); };
/** baş, boyun, saç (sade): çene altı y */
const head = (y: number, z = 0) => [part(new THREE.CylinderGeometry(0.046, 0.053, 0.1, 6).translate(0, y, z), SKIN), ball(0.088, 0.114, 0.102, 0, y + 0.135, z + 0.007, SKIN, 8), part(new THREE.SphereGeometry(1, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.56).rotateX(-0.42).scale(0.096, 0.12, 0.111).translate(0, y + 0.143, z - 0.007), new THREE.Color('#2a1e16'))];
/** oturan figür (bank, çay bahçesi): oturma yüksekliği 0,46 m, yüzü +z'ye. Beyaz gömlek örnek rengiyle boyanır. */
export function seatedGeom() {
  const PANTS = new THREE.Color('#30343c');
  const parts = [turn([[0, 0], [0.16, 0], [0.165, 0.08], [0.152, 0.24], [0.178, 0.46], [0.186, 0.54], [0.16, 0.6], [0.09, 0.645], [0, 0.66]], 0.62, W, 9).translate(0, 0.48, -0.02), ...head(1.16)];
  for (const s of [-1, 1]) parts.push(link([s * 0.09, 0.53, 0], [s * 0.11, 0.55, 0.42], 0.084, 0.063, PANTS), link([s * 0.11, 0.55, 0.42], [s * 0.11, 0.09, 0.44], 0.058, 0.04, PANTS), part(new THREE.BoxGeometry(0.09, 0.07, 0.24).translate(s * 0.11, 0.035, 0.49), SHOE), ball(0.054, 0.052, 0.054, s * 0.19, 1.02, -0.02, W, 6), link([s * 0.19, 1.02, -0.02], [s * 0.24, 0.76, 0.06], 0.05, 0.042, W), link([s * 0.24, 0.76, 0.06], [s * 0.14, 0.64, 0.27], 0.04, 0.031, W), ball(0.034, 0.03, 0.045, s * 0.13, 0.63, 0.3, SKIN, 6));
  return finish(parts);
}
/** aFx'li geometriyi sabit renge boyar (örneklenmeyen, tek parça sahneler için) */
export function bake(g: THREE.BufferGeometry, hex: string) { const c = new THREE.Color(hex), col = g.attributes.color, fx = g.attributes.aFx; for (let i = 0; i < col.count; i++) if (fx.getX(i) > 0.5) col.setXYZ(i, c.r, c.g, c.b); g.deleteAttribute('aFx'); return g; }

/** ayakta duran sade figür (az üçgenli; oltacı, satıcı gibi sabit sahneler için). Beyaz gömlek boyanır. */
export function standGeom(pants = '#30343c') {
  const PANTS = new THREE.Color(pants);
  const parts = [turn([[0, 0.8], [0.165, 0.8], [0.17, 0.9], [0.154, 1.05], [0.18, 1.26], [0.19, 1.35], [0.168, 1.415], [0.1, 1.465], [0, 1.5]], 0.6, W, 9), ...head(1.52)];
  for (const s of [-1, 1]) parts.push(link([s * 0.085, 0.86, 0], [s * 0.1, 0.45, 0.02], 0.08, 0.06, PANTS), link([s * 0.1, 0.45, 0.02], [s * 0.1, 0.07, 0], 0.058, 0.041, PANTS), part(new THREE.BoxGeometry(0.095, 0.07, 0.25).translate(s * 0.1, 0.035, 0.05), SHOE), ball(0.055, 0.053, 0.056, s * 0.196, 1.365, 0, W, 6), link([s * 0.196, 1.365, 0], [s * 0.26, 1.12, 0.1], 0.051, 0.042, W), link([s * 0.26, 1.12, 0.1], [s * 0.24, 1.08, 0.36], 0.04, 0.031, W), ball(0.036, 0.034, 0.046, s * 0.24, 1.07, 0.4, SKIN, 6));
  return finish(parts);
}
