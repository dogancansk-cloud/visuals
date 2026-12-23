// Araçların içi (kodla üretilir): koltuklar, ön panel, direksiyon, sürücü ve yolcular. Camların arkasında görünür;
// oyuncu arabasında sürücü kamerasının önündeki panel, göstergeler ve dönen direksiyon da buradan gelir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { tag, MATS, type Mat } from './carmodel';

const C = (r: number, g: number, b: number) => new THREE.Color().setRGB(r, g, b);
const SEAT = C(0.03, 0.031, 0.034), SEAT2 = C(0.055, 0.056, 0.06), PANEL = C(0.02, 0.0205, 0.022), PANEL2 = C(0.045, 0.045, 0.047), CARPET = C(0.014, 0.014, 0.015), SILVER = C(0.45, 0.46, 0.48), SKIN = new THREE.Color('#d6a583'), HAIR = new THREE.Color('#2a1e16'), JEANS = new THREE.Color('#2b3550');
const CL = MATS.cloth, TR: Mat = [0.6, 0, 0, 0], SOFT: Mat = [0.75, 0, 0, 0];
/** köşeleri yuvarlak kutu; rx: x ekseninde eğim (merkezinde) */
export function rbox(w: number, h: number, l: number, r: number, x: number, y: number, z: number, c: THREE.Color, m: Mat, rx = 0, seg = 1) {
  const g = new RoundedBoxGeometry(w, h, l, seg, Math.min(r, w / 2.01, h / 2.01, l / 2.01)); if (rx) g.rotateX(rx); return tag(g.translate(x, y, z), c, m);
}
/** iki nokta arasında incelen çubuk (kol, bacak, boru) */
export function bone(a: number[], b: number[], r0: number, r1: number, c: THREE.Color, m: Mat, seg = 7) {
  const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number])), d = B.clone().sub(A), l = d.length() || 1e-3;
  const g = new THREE.CylinderGeometry(r1, r0, l, seg, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return tag(g, c, m);
}
export const orb = (rx: number, ry: number, rz: number, x: number, y: number, z: number, c: THREE.Color, m: Mat, seg = 8) => tag(new THREE.SphereGeometry(1, seg, Math.max(5, seg - 2)).scale(rx, ry, rz).translate(x, y, z), c, m);

/** oturan insan. (x, y, z): kalça; hands: ellerin yeri (yoksa dizde). lo: uzaktan görülen sade hâli */
export function sitter(x: number, y: number, z: number, shirt: THREE.Color, hands: number[][] | null, lo = false, hair = HAIR): THREE.BufferGeometry[] {
  const s = lo ? 6 : 10, p: THREE.BufferGeometry[] = [];
  p.push(orb(0.18, 0.31, 0.12, x, y + 0.26, z - 0.06, shirt, CL, s), orb(0.215, 0.11, 0.11, x, y + 0.47, z - 0.11, shirt, CL, s));       // gövde, omuzlar
  p.push(orb(0.088, 0.115, 0.102, x, y + 0.72, z - 0.07, SKIN, SOFT, s + 2), tag(new THREE.SphereGeometry(1, s, 5, 0, Math.PI * 2, 0, Math.PI * 0.56).rotateX(-0.42).scale(0.096, 0.121, 0.111).translate(x, y + 0.727, z - 0.077), hair, CL)); // baş, saç
  if (!lo) p.push(bone([x, y + 0.52, z - 0.1], [x, y + 0.64, z - 0.08], 0.055, 0.048, SKIN, SOFT), orb(0.013, 0.019, 0.017, x, y + 0.71, z + 0.033, SKIN, SOFT, 6), orb(0.011, 0.008, 0.006, x + 0.034, y + 0.74, z + 0.018, HAIR, SOFT, 5), orb(0.011, 0.008, 0.006, x - 0.034, y + 0.74, z + 0.018, HAIR, SOFT, 5));
  for (const sx of [1, -1]) {
    const sh = [x + sx * 0.2, y + 0.46, z - 0.1], h = hands ? hands[sx > 0 ? 0 : 1] : [x + sx * 0.13, y + 0.1, z + 0.28], el = [(sh[0] + h[0]) / 2 + sx * 0.07, Math.min(sh[1], h[1]) - (hands ? 0.02 : -0.05), (sh[2] + h[2]) / 2 - 0.04];
    p.push(bone(sh, el, 0.055, 0.045, shirt, CL, lo ? 5 : 8), bone(el, h, 0.042, 0.03, shirt, CL, lo ? 5 : 8), orb(0.04, 0.045, 0.05, h[0], h[1], h[2], SKIN, SOFT, 6));
    if (!lo) { const kn = [x + sx * 0.13, y + 0.07, z + 0.42]; p.push(bone([x + sx * 0.09, y + 0.05, z], kn, 0.085, 0.065, JEANS, CL), bone(kn, [x + sx * 0.12, y - 0.24, z + 0.62], 0.06, 0.042, JEANS, CL)); }
  }
  return p;
}
/** koltuk: oturak, sırtlık, başlık */
function seat(x: number, y: number, z: number, w: number, lo: boolean, c = SEAT): THREE.BufferGeometry[] {
  if (lo) return [tag(new THREE.BoxGeometry(w, 0.12, 0.46).translate(x, y - 0.06, z), c, CL), tag(new THREE.BoxGeometry(w, 0.56, 0.1).rotateX(-0.2).translate(x, y + 0.26, z - 0.27), c, CL), tag(new THREE.BoxGeometry(w * 0.5, 0.15, 0.08).translate(x, y + 0.63, z - 0.34), c, CL)];
  const o = [rbox(w, 0.15, 0.5, 0.05, x, y - 0.07, z, c, CL, -0.08, 2), rbox(w, 0.62, 0.13, 0.055, x, y + 0.25, z - 0.28, c, CL, -0.2, 2), rbox(w * 0.5, 0.17, 0.09, 0.04, x, y + 0.66, z - 0.36, c, CL, -0.1, 2)];
  for (const s of [-1, 1]) o.push(rbox(0.075, 0.5, 0.13, 0.035, x + s * (w / 2 - 0.03), y + 0.24, z - 0.235, SEAT2, CL, -0.2), rbox(0.07, 0.1, 0.46, 0.03, x + s * (w / 2 - 0.03), y - 0.02, z, SEAT2, CL, -0.08), bone([x + s * 0.06, y + 0.55, z - 0.35], [x + s * 0.06, y + 0.62, z - 0.36], 0.008, 0.008, SILVER, MATS.chrome, 5));
  return o;
}

/** oyuncu arabasında direksiyonun yeri, sürücünün göz yeri */
export const COCKPIT = { wx: 0.36, wy: 0.875, wz: 0.2, tilt: 0.42, r: 0.185, eye: [0.36, 1.165, -0.3], hip: [0.36, 0.47, -0.3] };
/** sedanın içi. lo: trafikteki sade hâli; driver: sürücüsü var mı (park etmiş arabada yok) */
export function sedanInterior(lo: boolean, driver = true, shirt = '#5a6470'): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [], K = COCKPIT;
  if (lo) {
    p.push(...seat(0.36, 0.5, -0.3, 0.48, true), ...seat(-0.36, 0.5, -0.3, 0.48, true), tag(new THREE.BoxGeometry(1.3, 0.12, 0.45).translate(0, 0.46, -1.08), SEAT, CL), tag(new THREE.BoxGeometry(1.3, 0.55, 0.1).rotateX(-0.3).translate(0, 0.74, -1.36), SEAT, CL));
    p.push(tag(new THREE.BoxGeometry(1.5, 0.2, 0.42).translate(0, 0.83, 0.72), PANEL, TR), tag(new THREE.TorusGeometry(0.18, 0.018, 4, 10).rotateX(K.tilt).translate(K.wx, K.wy, K.wz), PANEL, TR), tag(new THREE.BoxGeometry(1.56, 0.03, 2.3).translate(0, 0.3, -0.2), CARPET, CL));
    if (driver) p.push(...sitter(0.36, 0.46, -0.3, new THREE.Color(shirt), [[0.5, 0.88, 0.16], [0.22, 0.88, 0.16]], true));
    return mergeGeometries(p)!;
  }
  p.push(tag(new THREE.BoxGeometry(1.6, 0.03, 2.7).translate(0, 0.3, -0.25), CARPET, CL));
  p.push(...seat(0.36, 0.5, -0.32, 0.5, false), ...seat(-0.36, 0.5, -0.32, 0.5, false));
  p.push(rbox(1.36, 0.17, 0.5, 0.06, 0, 0.43, -1.08, SEAT, CL, -0.06, 2), rbox(1.36, 0.6, 0.14, 0.06, 0, 0.72, -1.38, SEAT, CL, -0.32, 2)); for (const x of [-0.42, 0.42]) p.push(rbox(0.26, 0.15, 0.09, 0.04, x, 1.02, -1.47, SEAT, CL, -0.2, 2));
  // ön panel: camın dibinden sürücüye doğru yükselip aşağı kırılan kesit
  { const sh = new THREE.Shape(); ([[1.02, 0.9], [0.62, 0.935], [0.47, 0.93], [0.425, 0.89], [0.43, 0.83], [0.49, 0.74], [0.5, 0.62], [0.62, 0.52], [1.02, 0.5]] as number[][]).forEach(([z, y], i) => (i ? sh.lineTo(-z, y) : sh.moveTo(-z, y))); sh.closePath();
    p.push(tag(new THREE.ExtrudeGeometry(sh, { depth: 1.56, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }).rotateY(Math.PI / 2).translate(-0.78, 0, 0), PANEL, SOFT)); }
  p.push(rbox(0.42, 0.075, 0.2, 0.03, K.wx, 0.955, 0.53, PANEL, SOFT, 0.1, 2));                                   // gösterge siperi
  p.push(rbox(1.5, 0.016, 0.02, 0.006, 0, 0.862, 0.418, SILVER, MATS.chrome));                                    // panel boyunca metal şerit
  for (const x of [-0.7, -0.17, 0.17, 0.7]) { p.push(rbox(0.13, 0.055, 0.02, 0.012, x, 0.825, 0.428, C(0.004, 0.004, 0.005), MATS.gloss)); for (let i = 0; i < 3; i++) p.push(tag(new THREE.BoxGeometry(0.115, 0.004, 0.012).translate(x, 0.81 + i * 0.015, 0.415), PANEL2, TR)); } // havalandırmalar
  p.push(rbox(0.26, 0.155, 0.02, 0.012, 0, 0.975, 0.44, C(0.004, 0.004, 0.005), MATS.gloss, 0.12));                // orta ekranın çerçevesi
  p.push(rbox(0.24, 0.2, 0.9, 0.04, 0, 0.42, 0.05, PANEL2, SOFT, 0, 2), rbox(0.2, 0.12, 0.34, 0.04, 0, 0.58, -0.36, SEAT2, CL, 0, 2)); // orta konsol, kol dayama
  p.push(bone([0, 0.5, 0.16], [0, 0.63, 0.13], 0.012, 0.01, SILVER, MATS.chrome), orb(0.03, 0.038, 0.034, 0, 0.65, 0.125, PANEL, MATS.gloss)); // vites topuzu
  for (const s of [-1, 1]) { // kapı döşemesi: kol dayama ve kol
    p.push(rbox(0.05, 0.5, 1.15, 0.02, s * 0.8, 0.65, 0.12, PANEL, SOFT), rbox(0.09, 0.06, 0.5, 0.025, s * 0.755, 0.7, 0.02, PANEL2, SOFT), rbox(0.02, 0.022, 0.12, 0.008, s * 0.765, 0.83, 0.28, SILVER, MATS.chrome), rbox(0.05, 0.5, 0.85, 0.02, s * 0.8, 0.65, -0.95, PANEL, SOFT));
  }
  p.push(rbox(0.25, 0.07, 0.03, 0.02, 0, 1.315, 0.2, PANEL, MATS.gloss, 0, 2), tag(new THREE.PlaneGeometry(0.225, 0.05).rotateY(Math.PI).translate(0, 1.315, 0.183), C(0.7, 0.72, 0.75), MATS.chrome), bone([0, 1.34, 0.21], [0, 1.385, 0.24], 0.01, 0.01, PANEL, TR, 5)); // dikiz aynası
  return mergeGeometries(p)!;
}
/** direksiyon simidi: merkezi (0,0,0), yüzü −z'ye (sürücüye) bakar */
export function steeringWheel(): THREE.BufferGeometry {
  const R = COCKPIT.r, p = [tag(new THREE.TorusGeometry(R, 0.0155, 10, 36), C(0.018, 0.018, 0.019), SOFT), orb(0.062, 0.055, 0.03, 0, -0.005, -0.005, PANEL, SOFT, 14)];
  for (const [a, w] of [[0, 0.036], [Math.PI, 0.036], [-Math.PI / 2, 0.05]]) p.push(tag(new THREE.BoxGeometry(R - 0.03, w, 0.014).translate(R / 2 + 0.01, 0, 0.004).rotateZ(a), PANEL2, SOFT), tag(new THREE.BoxGeometry(0.05, w * 0.5, 0.004).translate(0.1, 0, -0.006).rotateZ(a), SILVER, MATS.chrome));
  return mergeGeometries(p)!;
}
/** oyuncu arabasının sürücüsü */
export function driverGeom(): THREE.BufferGeometry {
  const K = COCKPIT, [x, y, z] = K.hip, hy = K.wy + 0.02, hz = K.wz - 0.01; return mergeGeometries(sitter(x, y, z, new THREE.Color('#33475e'), [[x + 0.165, hy, hz], [x - 0.165, hy, hz]]))!;
}

/** gösterge paneli ve orta ekran: hız, devir, vites (sürücü kamerasında saniyede ~12 kez çizilir) */
export class Dash {
  readonly group = new THREE.Group(); private c = document.createElement('canvas'); private g: CanvasRenderingContext2D; private t: THREE.CanvasTexture; private nav: THREE.MeshBasicMaterial; private navT: THREE.CanvasTexture | null = null; private at = 0;
  constructor() {
    this.c.width = 384; this.c.height = 128; this.g = this.c.getContext('2d')!; this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace;
    const K = COCKPIT, a = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.113).rotateY(Math.PI).rotateX(0.18), new THREE.MeshBasicMaterial({ map: this.t })); a.position.set(K.wx, 0.955, 0.425);
    this.nav = new THREE.MeshBasicMaterial({ color: '#10161c' }); const b = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.135).rotateY(Math.PI).rotateX(0.12), this.nav); b.position.set(0, 0.975, 0.428);
    this.group.add(a, b); this.draw(0, 900, '1');
  }
  /** orta ekranda küçük harita gösterilir */
  setNav(c: HTMLCanvasElement) { this.navT = new THREE.CanvasTexture(c); this.navT.colorSpace = THREE.SRGBColorSpace; this.navT.repeat.set(0.92, 0.52); this.navT.offset.set(0.04, 0.24); this.nav.map = this.navT; this.nav.color.set('#b8c0c8'); this.nav.needsUpdate = true; }
  update(dt: number, kmh: number, rpm: number, gear: string, night: number) {
    this.at -= dt; if (this.at > 0) return; this.at = 0.08; this.draw(kmh, rpm, gear); this.nav.color.setScalar(0.75 - 0.35 * night); if (this.navT) this.navT.needsUpdate = true;
  }
  private dial(x: number, y: number, r: number, f: number, col: string, marks: number, label: (i: number) => string) {
    const g = this.g, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2; g.lineWidth = 3; g.strokeStyle = '#2c3640'; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke();
    g.fillStyle = '#aeb8c2'; g.font = '10px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i <= marks; i++) { const a = a0 + (a1 - a0) * i / marks; g.fillText(label(i), x + Math.cos(a) * (r - 11), y + Math.sin(a) * (r - 11)); }
    const a = a0 + (a1 - a0) * Math.min(1, Math.max(0, f)); g.lineWidth = 4; g.strokeStyle = col; g.beginPath(); g.arc(x, y, r, a0, a); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); g.lineTo(x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)); g.stroke();
  }
  private draw(kmh: number, rpm: number, gear: string) {
    const g = this.g; g.fillStyle = '#05070a'; g.fillRect(0, 0, 384, 128);
    this.dial(72, 70, 54, rpm / 7000, rpm > 6000 ? '#ff4a30' : '#4aa8ff', 7, (i) => String(i)); this.dial(312, 70, 54, kmh / 220, '#4aa8ff', 11, (i) => (i % 2 ? '' : String(i * 20)));
    g.textAlign = 'center'; g.fillStyle = '#f2f6fa'; g.font = 'bold 40px sans-serif'; g.fillText(String(Math.round(kmh)), 192, 58); g.font = '12px sans-serif'; g.fillStyle = '#8b97a3'; g.fillText('km/sa', 192, 84); g.font = 'bold 18px sans-serif'; g.fillStyle = '#4aa8ff'; g.fillText(gear, 192, 106);
    this.t.needsUpdate = true;
  }
}
