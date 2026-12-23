// İnsan figürü (kodla üretilir): gövde + baş, sallanan kollar ve bacaklar. Beyaz yüzeyler örnek rengiyle boyanır
// (gömlek/pantolon); ten, saç ve ayakkabı kendi renginde kalır.
import * as THREE from 'three';
import { part } from './carmodel';
import { finish } from './vehicles';

const W = new THREE.Color(1, 1, 1), SKIN = new THREE.Color('#d6a583'), SHOE = new THREE.Color('#1c1c1e');
export const PED = { hip: 0.86, shoulder: 1.4, shoulderX: 0.225, hipX: 0.085 };

/** dönel gövde parçası: [yarıçap, yükseklik] kesitlerinden; derinlik genişliğin flat katı (insan gövdesi önden geniş, yandan dardır) */
const turn = (prof: number[][], flat: number, c: THREE.Color, seg = 12) => part(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0005), y)), seg).scale(1, 1, flat), c);
const limb = (r0: number, r1: number, len: number, c: THREE.Color) => part(new THREE.CylinderGeometry(r0, r1, len, 8, 1).translate(0, -len / 2, 0), c);
const ball = (rx: number, ry: number, rz: number, x: number, y: number, z: number, c: THREE.Color, seg = 8) => part(new THREE.SphereGeometry(1, seg, Math.max(5, seg - 2)).scale(rx, ry, rz).translate(x, y, z), c);

/** gövde + baş. variant 0: kısa saç, ceket; 1: uzun saç, uzun üstlük; 2: başörtülü, uzun pardösü. Omuzlar geniş, bel dar, boyun ve baş gerçek oranlarda */
export function bodyGeom(variant: 0 | 1 | 2) {
  const parts: THREE.BufferGeometry[] = [];
  if (variant === 0) parts.push(turn([[0, 0.8], [0.165, 0.8], [0.172, 0.9], [0.156, 1.05], [0.186, 1.28], [0.206, 1.4], [0.172, 1.455], [0.07, 1.49], [0, 1.5]], 0.58, W));
  else if (variant === 1) parts.push(turn([[0, 0.68], [0.186, 0.68], [0.172, 0.9], [0.148, 1.06], [0.174, 1.28], [0.19, 1.4], [0.156, 1.455], [0.065, 1.49], [0, 1.5]], 0.6, W));
  else parts.push(turn([[0, 0.3], [0.215, 0.3], [0.195, 0.7], [0.166, 1.05], [0.184, 1.28], [0.196, 1.4], [0.16, 1.455], [0.07, 1.49], [0, 1.5]], 0.64, W));
  parts.push(part(new THREE.CylinderGeometry(0.047, 0.054, 0.1, 8).translate(0, 1.52, 0.005), SKIN), ball(0.09, 0.116, 0.104, 0, 1.655, 0.012, SKIN, 12), ball(0.014, 0.02, 0.018, 0, 1.64, 0.112, SKIN, 6)); // boyun, baş, burun
  const hair = (c: string, k: number) => part(new THREE.SphereGeometry(1, 12, 7, 0, Math.PI * 2, 0, Math.PI * k).scale(0.096, 0.12, 0.11).translate(0, 1.665, -0.004), new THREE.Color(c));
  if (variant === 0) parts.push(hair('#2a1e16', 0.5));
  else if (variant === 1) parts.push(hair('#4a2f1c', 0.52), ball(0.092, 0.17, 0.05, 0, 1.52, -0.075, new THREE.Color('#4a2f1c')));
  else parts.push(hair('#c9c2b4', 0.6), ball(0.105, 0.13, 0.09, 0, 1.53, -0.03, new THREE.Color('#c9c2b4')));
  return finish(parts);
}
/** kol: omuzdan aşağı sarkar (dönme merkezi omuz); dirsekten hafif bükük, ucunda el */
export function armGeom() {
  const fore = [limb(0.04, 0.031, 0.27, W), ball(0.034, 0.05, 0.024, 0, -0.31, 0, SKIN, 6)].map((g) => g.rotateX(-0.24).translate(0, -0.29, 0));
  return finish([ball(0.056, 0.056, 0.056, 0, 0, 0, W, 8), limb(0.052, 0.042, 0.29, W), ball(0.042, 0.042, 0.042, 0, -0.29, 0, W, 6), ...fore]);
}
/** bacak: kalçadan aşağı (dönme merkezi kalça); kalın uyluk, ince baldır, burunlu ayakkabı */
export function legGeom() {
  return finish([limb(0.08, 0.058, 0.42, W), ball(0.058, 0.058, 0.058, 0, -0.42, 0, W, 6), part(new THREE.CylinderGeometry(0.056, 0.04, 0.38, 8, 1).translate(0, -0.61, 0), W),
    part(new THREE.BoxGeometry(0.094, 0.06, 0.17).translate(0, -0.83, 0.02), SHOE), ball(0.047, 0.036, 0.075, 0, -0.826, 0.115, SHOE, 6)]);
}

/** duran figür (seyyar satıcı vb.): renkleri köşelere işlenmiş tek geometri */
export function staticPerson(shirt: string, pants: string, variant: 0 | 1 | 2 = 0) {
  const tintTo = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), col = g.attributes.color, fx = g.attributes.aFx; for (let i = 0; i < col.count; i++) if (fx.getX(i) > 0.5) col.setXYZ(i, c.r, c.g, c.b); g.deleteAttribute('aFx'); return g; };
  const out = [tintTo(bodyGeom(variant), shirt)];
  for (const s of [-1, 1]) out.push(tintTo(armGeom(), shirt).rotateX(-0.5).translate(s * PED.shoulderX, PED.shoulder, 0), tintTo(legGeom(), pants).translate(s * PED.hipX, PED.hip, 0));
  return out;
}

/** oturan figür (bank, çay bahçesi): oturma yüksekliği 0,46 m, yüzü +z'ye. Beyaz gömlek örnek rengiyle boyanır. */
export function seatedGeom() {
  const PANTS = new THREE.Color('#30343c'), HAIR = new THREE.Color('#2a1e16'), bx = (w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color) => part(new THREE.BoxGeometry(w, h, l).translate(x, y, z), c);
  const parts = [bx(0.36, 0.5, 0.2, 0, 0.78, -0.02, W), part(new THREE.SphereGeometry(0.11, 8, 6).translate(0, 1.17, 0), SKIN), part(new THREE.SphereGeometry(0.118, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.52).translate(0, 1.185, -0.015), HAIR)];
  for (const s of [-1, 1]) parts.push(bx(0.14, 0.13, 0.44, s * 0.1, 0.53, 0.2, PANTS), bx(0.12, 0.46, 0.12, s * 0.1, 0.24, 0.4, PANTS), bx(0.11, 0.07, 0.24, s * 0.1, 0.035, 0.45, SHOE), part(new THREE.BoxGeometry(0.09, 0.36, 0.1).rotateX(-0.7).translate(s * 0.22, 0.78, 0.1), W), part(new THREE.SphereGeometry(0.045, 6, 5).translate(s * 0.2, 0.62, 0.24), SKIN));
  return finish(parts);
}
/** aFx'li geometriyi sabit renge boyar (örneklenmeyen, tek parça sahneler için) */
export function bake(g: THREE.BufferGeometry, hex: string) { const c = new THREE.Color(hex), col = g.attributes.color, fx = g.attributes.aFx; for (let i = 0; i < col.count; i++) if (fx.getX(i) > 0.5) col.setXYZ(i, c.r, c.g, c.b); g.deleteAttribute('aFx'); return g; }

/** ayakta duran sade figür (az üçgenli; oltacı, satıcı gibi sabit sahneler için). Beyaz gömlek boyanır. */
export function standGeom(pants = '#30343c') {
  const PANTS = new THREE.Color(pants), HAIR = new THREE.Color('#2a1e16'), bx = (w: number, h: number, l: number, x: number, y: number, z: number, c: THREE.Color) => part(new THREE.BoxGeometry(w, h, l).translate(x, y, z), c);
  const parts = [bx(0.38, 0.56, 0.21, 0, 1.17, 0, W), part(new THREE.SphereGeometry(0.11, 8, 6).translate(0, 1.62, 0), SKIN), part(new THREE.SphereGeometry(0.118, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.52).translate(0, 1.635, -0.015), HAIR)];
  for (const s of [-1, 1]) parts.push(bx(0.15, 0.86, 0.16, s * 0.095, 0.47, 0, PANTS), bx(0.12, 0.07, 0.25, s * 0.095, 0.035, 0.05, SHOE), part(new THREE.BoxGeometry(0.1, 0.5, 0.11).rotateX(-0.9).translate(s * 0.24, 1.22, 0.2), W), part(new THREE.SphereGeometry(0.048, 6, 5).translate(s * 0.24, 1.07, 0.4), SKIN));
  return finish(parts);
}
