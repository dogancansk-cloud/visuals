// Galata Köprüsü'nün alt katı: iki yanda sıra sıra balık lokantaları, kahveler, denize bakan teraslar. Köprünün kendisi haritadan gelen modeldir (tools/kopru.mjs, lm 985_0);
// alt katın yeri, boyu ve güverte yüksekliği oradan (meta.json `kopru.galata`). Ortadaki açıklık (teknelerin geçtiği yer) boş kalır. Yalnız görüntü: araba üst kattan geçer.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { boatMaterial } from './ferries';
import { figures } from '../game/spots';

/** a: eksenin başı, u: yönü, hw: tabliyenin yarı genişliği, d0–d1: denizin üstündeki kesim, orta ± acik: açılan bölüm, y: 5 m'de bir güverte yüksekliği */
export interface GalataBilgi { a: [number, number]; u: [number, number]; hw: number; d0: number; d1: number; orta: number; acik: number; y: number[] }
/** meta.json `kopru` */
export interface KopruBilgi { galata?: GalataBilgi; /** köprü modellerindeki lamba başları: [x, y, z]… */ lamba?: number[] }
export const galataY = (K: GalataBilgi, d: number) => { const f = Math.max(0, Math.min(K.y.length - 1.001, d / 5)), i = Math.floor(f); return K.y[i] + (K.y[i + 1] - K.y[i]) * (f - i); };

function col(g: THREE.BufferGeometry, hex: string) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
const NAMES = ['BALIK EKMEK', 'LOKANTA', 'MEYHANE', 'ÇAY · KAHVE', 'BALIKÇI', 'MEZE EVİ', 'NARGİLE', 'IZGARA'];
const BAND = ['#b3261e', '#1d5fb4', '#2f7d4a', '#8a4a22', '#0d6f74', '#6a2a5a', '#c47a12', '#3a4a5c'];
const TENTE = ['#c43c2c', '#e29628', '#286e96', '#ece2cc', '#963c32', '#3c825a']; // haritadaki tente renkleri
const FLOOR = 1.5, UNIT = 9.6, ON = 17.2, TERAS = 24.4; // alt kat döşemesi (su hattından), lokanta aralığı, dükkânların önü ve terasın ucu (köprü ekseninden)

export function galataLower(K: GalataBilgi | undefined): { group: THREE.Group; night: (n: number) => void } | null {
  if (!K) return null; const [dx, dz] = K.u, nx = -dz, nz = dx, P = (s: number, t: number): [number, number] => [K.a[0] + dx * s + nx * t, K.a[1] + dz * s + nz * t];
  let s0 = K.d0, s1 = K.d1; while (s0 < K.orta && galataY(K, s0) < 5.4) s0++; while (s1 > K.orta && galataY(K, s1) < 5.4) s1--; // alt kata yer kalan kesim
  const parts: THREE.BufferGeometry[] = [], signs: THREE.BufferGeometry[] = [], turn = Math.atan2(dx, dz) - Math.PI / 2; let ui = 0;
  for (const [a, b] of [[s0, K.orta - K.acik], [K.orta + K.acik, s1]]) {
    if (b - a < UNIT * 2) continue;
    { const c = (a + b) / 2, [cx, cz] = P(c, 0); parts.push(box(b - a + 1, 0.3, 2 * TERAS, 0, FLOOR - 0.15, 0, '#b9b1a0').rotateY(turn).translate(cx, 0, cz)); // döşeme: boydan boya, iki yanda terasla dışarı taşar
      for (const sd of [-1, 1]) { const [ex, ez] = P(c, sd * TERAS); parts.push(box(b - a + 1.4, 0.55, 0.5, 0, FLOOR - 0.35, 0, '#8b857a').rotateY(turn).translate(ex, 0, ez)); } }
    const n = Math.floor((b - a) / UNIT), st = (b - a) / n;
    for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
      const sa = a + st * i, s = sa + st / 2, [ox, oz] = P(s, sd * ON), yaw = Math.atan2(nx * sd, nz * sd), k = (ui * 5 + (sd > 0 ? 0 : 3)) % 8, tc = TENTE[(ui++ * 5 + (sd > 0 ? 2 : 0)) % 6], w = st - 0.7, HT = Math.min(galataY(K, sa), galataY(K, sa + st)) - 1.42 - FLOOR;
      const u: THREE.BufferGeometry[] = [box(w, HT, 7.1, 0, FLOOR + HT / 2, -3.6, '#e2d6be'), box(w - 0.9, 0.5, 0.1, 0, FLOOR + 0.25, -0.02, '#d9d2bd'), box(w - 0.9, HT - 1.45, 0.06, 0, FLOOR + 0.5 + (HT - 1.45) / 2, -0.03, '#1e2a36'), box(w, 0.42, 0.14, 0, FLOOR + HT - 0.62, 0.04, BAND[k]),
        col(new THREE.BoxGeometry(w, 0.07, 3.1).rotateX(0.15).translate(0, FLOOR + HT - 0.52, 1.65), tc), col(new THREE.BoxGeometry(w, 0.24, 0.05).translate(0, FLOOR + HT - 0.86, 3.18), tc),
        box(st, 0.07, 0.07, 0, FLOOR + 1.05, TERAS - ON - 0.15, '#466882'), box(st, 0.05, 0.05, 0, FLOOR + 0.7, TERAS - ON - 0.15, '#466882'), box(st, 0.05, 0.05, 0, FLOOR + 0.36, TERAS - ON - 0.15, '#466882'), ...[-st / 2, -st / 6, st / 6].map((q) => box(0.07, 1.05, 0.07, q, FLOOR + 0.52, TERAS - ON - 0.15, '#466882')), box(0.6, HT, 0.6, -st / 2, FLOOR + HT / 2, 0.1, '#b6b2aa')];
      { const nm = Math.max(2, Math.round((w - 0.9) / 1.4)); for (let q = 0; q <= nm; q++) u.push(box(0.09, HT - 1.45, 0.1, -(w - 0.9) / 2 + (q * (w - 0.9)) / nm, FLOOR + 0.5 + (HT - 1.45) / 2, 0.02, '#f2efe6')); } // doğrama
      for (const tx of [-w / 3, 0, w / 3]) for (const tz of [1.5, 3.9]) { u.push(box(0.85, 0.05, 0.85, tx, FLOOR + 0.74, tz, '#f2efe6'), box(0.08, 0.72, 0.08, tx, FLOOR + 0.37, tz, '#4a4d52'), box(0.4, 0.05, 0.4, tx - 0.75, FLOOR + 0.45, tz, '#8a5a33'), box(0.4, 0.05, 0.4, tx + 0.75, FLOOR + 0.45, tz, '#8a5a33'));
        if (tz > 2 && (ui + (tx > 0 ? 1 : 0)) % 3) { const lx = tx + (tx > 0 ? 0.75 : -0.75), cy = Math.cos(yaw), sy = Math.sin(yaw); figures.push({ x: ox + cy * lx + sy * tz, y: FLOOR, z: oz - sy * lx + cy * tz, yaw: yaw + (tx > 0 ? -Math.PI / 2 : Math.PI / 2), pose: 'table', seat: 0.475, key: 8e6 + figures.length }); } }
      parts.push(mergeGeometries(u)!.rotateY(yaw).translate(ox, 0, oz));
      const pl = new THREE.PlaneGeometry(Math.min(6, w - 1.2), 0.36).translate(0, FLOOR + HT - 0.62, 0.12), uv = pl.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setY(q, 1 - (k + 1 - uv.getY(q)) / 8); signs.push(pl.toNonIndexed().rotateY(yaw).translate(ox, 0, oz));
    }
  }
  if (!parts.length) return null;
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 8 * 40; const c = cv.getContext('2d')!; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 28px system-ui, "Segoe UI", Arial, sans-serif';
  NAMES.forEach((t, i) => { c.fillStyle = BAND[i]; c.fillRect(0, i * 40, 512, 40); c.fillStyle = '#fff6dc'; c.fillText(t, 256, i * 40 + 21, 490); });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const signMat = new THREE.MeshStandardMaterial({ roughness: 0.45, map: tex, emissive: 0xffffff, emissiveIntensity: 0 }); signMat.emissiveMap = tex;
  const group = new THREE.Group(), m = new THREE.Mesh(mergeGeometries(parts)!, boatMaterial()); m.castShadow = true; m.receiveShadow = true; group.add(m, new THREE.Mesh(mergeGeometries(signs)!, signMat));
  return { group, night: (n) => { signMat.emissiveIntensity = n * 0.8; } };
}
