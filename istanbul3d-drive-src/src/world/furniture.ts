// Sokak mobilyası: çöp kutusu, otobüs durağı, bank, saksı, reklam panosu, büfe, trafik levhaları.
// Yerleri hazırlıkta (tools/prep.mjs) kaldırıma dizilir; burada yalnız arabanın çevresindekiler çizilir (instancing).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PropHit } from '../game/car';
import type { Spot } from '../game/spots';
import { pbr, Y } from './yuzey';

function col(g: THREE.BufferGeometry, hex: string) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
/** yerden çıkan direk, ayak: yarım metre toprağın içine uzanır ki yokuşta alt ucu havada kalmasın */
const DIP = 0.5, pole = (r: number, h: number, x: number, z: number, hex: string) => col(new THREE.CylinderGeometry(r, r, h + DIP, 6).translate(x, (h - DIP) / 2, z), hex);
/** +z'ye bakan ince disk (levha yüzü) */
const disc = (r: number, seg: number, y: number, z: number, hex: string, rot = 0) => col(new THREE.CylinderGeometry(r, r, 0.03, seg).rotateY(rot).rotateX(Math.PI / 2).translate(0, y, z), hex);
const M = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts)!;
/** levha yazısı: harfler ince dikdörtgenlerden (en 0,55, boy 1 birim; [x0, y0, x1, y1]) */
const GLYPH: Record<string, number[][]> = { D: [[0, 0, 0.14, 1], [0.14, 0, 0.42, 0.14], [0.14, 0.86, 0.42, 1], [0.41, 0.1, 0.55, 0.9]], U: [[0, 0.06, 0.14, 1], [0.41, 0.06, 0.55, 1], [0.06, 0, 0.49, 0.14]], R: [[0, 0, 0.14, 1], [0.14, 0.86, 0.46, 1], [0.14, 0.44, 0.46, 0.58], [0.41, 0.54, 0.55, 0.92], [0.38, 0, 0.55, 0.46]],
  5: [[0, 0.86, 0.55, 1], [0, 0.5, 0.14, 0.88], [0.1, 0.5, 0.48, 0.64], [0.41, 0.08, 0.55, 0.56], [0, 0, 0.48, 0.14]], 0: [[0, 0.06, 0.14, 0.94], [0.41, 0.06, 0.55, 0.94], [0.06, 0, 0.49, 0.14], [0.06, 0.86, 0.49, 1]] };
const glyphs = (text: string, y: number, h: number, z: number, hex: string) => [...text].flatMap((ch, i) => GLYPH[ch].map(([x0, y0, x1, y1]) => col(new THREE.PlaneGeometry((x1 - x0) * h, (y1 - y0) * h).translate(((x0 + x1) / 2 + (i - (text.length - 1) / 2) * 0.72 - 0.275) * h, y + ((y0 + y1) / 2 - 0.5) * h, z), hex)));
const ball = (r: number, x: number, y: number, z: number, hex: string, sy = 1) => col(new THREE.IcosahedronGeometry(r, 0).scale(1, sy, 1).translate(x, y, z), hex);
/** çizgili tente: n şerit, iki renk */
const awning = (w: number, d: number, y: number, a: string, b: string, n = 6) => Array.from({ length: n }, (_, i) => box(w / n, 0.05, d, -w / 2 + (i + 0.5) * (w / n), y, 0.1, i % 2 ? a : b));
const STALL_AW: [string, string][] = [['#2f7d4a', '#f2efe6'], ['#2f6f9f', '#f2efe6'], ['#b3261e', '#f2efe6'], ['#d8a23a', '#f2efe6']];
/** çarşı tezgâhı: 0 manav, 1 balıkçı, 2 baharat-lokum, 3 hediyelik */
function stallGeom(v: number) {
  const [a, b] = STALL_AW[v], p: THREE.BufferGeometry[] = [box(2.3, 0.08, 1.0, 0, 0.86, 0, '#8a5a33'), box(2.3, 0.5, 0.04, 0, 0.58, 0.5, a), ...[[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]].map(([x, z]) => pole(0.035, 0.84, x, z, '#5a4632')),
    ...[[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.75], [1.15, 0.75]].map(([x, z]) => pole(0.03, 2.3, x, z, '#4a4d52')), ...awning(2.5, 1.6, 2.32, a, b)];
  if (v === 0) { const C = ['#e8891c', '#c8302a', '#6aa53a', '#f0c330']; for (let i = 0; i < 4; i++) { const x = -0.84 + i * 0.56; p.push(box(0.5, 0.16, 0.78, x, 0.98, 0, '#b08a5a')); for (let k = 0; k < 6; k++) p.push(ball(0.1, x - 0.12 + (k % 2) * 0.24, 1.1 + (k > 3 ? 0.1 : 0), -0.24 + (k % 3) * 0.24, C[i])); } }
  else if (v === 1) { p.push(box(2.1, 0.1, 0.84, 0, 0.95, 0, '#dfeef5')); for (let i = 0; i < 9; i++) p.push(box(0.36, 0.05, 0.1, -0.8 + (i % 5) * 0.4, 1.03, -0.2 + Math.floor(i / 5) * 0.34, i % 3 ? '#9aa7b0' : '#d58b84')); p.push(ball(0.07, 0.9, 1.06, 0.3, '#f0c330'), ball(0.07, -0.95, 1.06, 0.28, '#f0c330')); }
  else if (v === 2) { const C = ['#c8302a', '#e0a020', '#8a4a22', '#d0652a', '#6a8a2a', '#e8c9a0']; for (let i = 0; i < 6; i++) p.push(col(new THREE.ConeGeometry(0.16, 0.3, 8).translate(-0.9 + i * 0.36, 1.05, 0.18), C[i]), box(0.3, 0.1, 0.3, -0.9 + i * 0.36, 0.95, -0.25, i % 2 ? '#e9a6b8' : '#f3ead8')); }
  else { const C = ['#c8302a', '#2f6f9f', '#e0a020', '#3d8b5f', '#6a4c93', '#f2efe6']; for (let i = 0; i < 6; i++) p.push(box(0.3, 0.62, 0.02, -0.9 + i * 0.36, 1.95, 0.84, C[i])); for (let i = 0; i < 5; i++) p.push(col(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 10).rotateX(Math.PI / 2).translate(-0.8 + i * 0.4, 1.02, 0.3), '#1d5fb4'), ball(0.1, -0.8 + i * 0.4, 1.0, -0.15, i % 2 ? '#d8a23a' : '#b3261e', 0.7)); }
  return M(p);
}
/** seyyar satıcı: 0 kestaneci, 1 mısırcı, 2 midyeci, 3 çay ocağı */
function cartGeom(v: number) {
  const p: THREE.BufferGeometry[] = [], wheel = (x: number, z: number) => col(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12).rotateX(Math.PI / 2).translate(x, 0.26, z), '#2a2c30');
  const umbrella = (hex: string) => [pole(0.025, 2.3, 0, -0.1, '#4a4d52'), col(new THREE.ConeGeometry(1.05, 0.36, 8).translate(0, 2.42, -0.1), hex)];
  if (v === 0) { p.push(box(1.15, 0.5, 0.72, 0, 0.78, 0, '#a8281e'), box(1.2, 0.05, 0.78, 0, 1.05, 0, '#3a3d42'), wheel(-0.45, 0.4), wheel(0.45, 0.4), wheel(-0.45, -0.4), wheel(0.45, -0.4), col(new THREE.CylinderGeometry(0.2, 0.16, 0.22, 8).translate(0.32, 1.18, 0), '#2a2c30'), ...umbrella('#b3261e'));
    for (let i = 0; i < 9; i++) p.push(ball(0.05, -0.38 + (i % 3) * 0.12, 1.11 + (i > 5 ? 0.05 : 0), -0.14 + Math.floor(i / 3) * 0.12, i % 2 ? '#5a3a22' : '#7a4a26')); }
  else if (v === 1) { p.push(box(1.2, 0.5, 0.74, 0, 0.78, 0, '#f1c21b'), box(1.25, 0.05, 0.8, 0, 1.05, 0, '#f6f4ee'), box(0.7, 0.4, 0.6, -0.2, 1.28, 0, '#cfe3ea'), wheel(-0.45, 0.4), wheel(0.45, 0.4), wheel(-0.45, -0.4), wheel(0.45, -0.4), col(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 10).translate(0.38, 1.2, 0), '#9aa0a6'), ...umbrella('#f0c330'));
    for (let i = 0; i < 5; i++) p.push(col(new THREE.CylinderGeometry(0.035, 0.03, 0.2, 6).rotateZ(Math.PI / 2).translate(-0.2, 1.14 + (i % 2) * 0.07, -0.2 + i * 0.1), '#f0c330')); }
  else if (v === 2) { p.push(pole(0.02, 0.95, -0.3, -0.25, '#4a4d52'), pole(0.02, 0.95, 0.3, -0.25, '#4a4d52'), pole(0.02, 0.95, -0.3, 0.25, '#4a4d52'), pole(0.02, 0.95, 0.3, 0.25, '#4a4d52'), col(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 14).translate(0, 0.98, 0), '#b8bcc0'));
    for (let i = 0; i < 14; i++) { const a = i * 0.45, r = 0.12 + (i % 3) * 0.12; p.push(ball(0.05, Math.cos(a) * r, 1.04, Math.sin(a) * r, '#1b1d22', 0.6)); } for (let i = 0; i < 3; i++) p.push(ball(0.045, Math.cos(i * 2.1) * 0.38, 1.05, Math.sin(i * 2.1) * 0.38, '#f0c330')); }
  else { p.push(box(1.5, 1.35, 0.62, 0, 0.28, 0, '#8a5a33'), box(1.6, 0.05, 0.72, 0, 0.98, 0, '#5a4632'), col(new THREE.CylinderGeometry(0.15, 0.17, 0.36, 10).translate(-0.4, 1.18, 0), '#c9a24a'), col(new THREE.CylinderGeometry(0.08, 0.1, 0.16, 8).translate(-0.4, 1.44, 0), '#e8e2d2'), ...awning(1.9, 1.3, 2.2, '#b3261e', '#f2efe6', 5), pole(0.03, 2.2, -0.9, -0.5, '#4a4d52'), pole(0.03, 2.2, 0.9, -0.5, '#4a4d52'), pole(0.03, 2.2, -0.9, 0.7, '#4a4d52'), pole(0.03, 2.2, 0.9, 0.7, '#4a4d52'));
    for (let i = 0; i < 5; i++) p.push(col(new THREE.CylinderGeometry(0.028, 0.02, 0.08, 6).translate(0.05 + i * 0.13, 1.05, 0.12), '#9c2a1c')); for (const x of [-0.6, 0.6]) p.push(col(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 8).translate(x, 0.21, 1.05), '#6a4c2a')); }
  return M(p);
}
/** satıcının tezgâha göre yeri (tür 7: çarşı tezgâhı, 8: seyyar) ve durakta bekleyenler: [x, z, yön, oturuyor mu] */
const VEND: Record<number, number[][]> = { 7: [[0.5, -0.85], [0.5, -0.85], [0.5, -0.85], [0.5, -0.85]], 8: [[0, -0.8], [0, -0.8], [0, -0.62], [0.3, -0.78]] };
const WAIT = [[[-1.2, 0.15, 0.3, 0], [-0.1, -0.42, 0, 1]], [[0.9, 0.2, -0.2, 0], [1.6, 0.35, 0.4, 0], [-1.0, -0.42, 0, 1]], [[-0.3, 0.4, 0, 0], [0.4, -0.42, 0, 1], [-0.7, -0.42, 0, 1], [2.9, 0.4, -0.6, 0]]];

// hepsi +z yönüne (yola) bakar, taban y = 0
const GEOM = {
  bin: () => M([pole(0.035, 1.0, 0, 0, '#3b3d40'), box(0.36, 0.5, 0.28, 0, 0.82, 0.12, '#4d6b58'), box(0.38, 0.05, 0.3, 0, 1.09, 0.12, '#33473b'), box(0.2, 0.06, 0.01, 0, 0.98, 0.265, '#1d2a22')]),
  shelter: () => M([box(4.3, 0.1, 1.7, 0, 2.55, 0, '#3a3f45'), box(4.3, 0.22, 0.12, 0, 2.42, 0.8, '#c8302a'), ...[0.56, 2.34].flatMap((y) => [box(4.06, 0.05, 0.05, 0, y, -0.78, '#3a3f45'), box(0.05, 0.05, 1.36, -2.05, y, -0.1, '#3a3f45')]), ...[-0.68, 0.68].map((x) => box(0.035, 1.76, 0.04, x, 1.45, -0.78, '#3a3f45')),
    pole(0.05, 2.5, -2.05, -0.78, '#3a3f45'), pole(0.05, 2.5, 2.05, -0.78, '#3a3f45'), pole(0.05, 2.5, -2.05, 0.6, '#3a3f45'), pole(0.05, 2.5, 2.05, 0.6, '#3a3f45'),
    box(2.6, 0.07, 0.42, -0.4, 0.5, -0.5, '#8a5a33'), box(0.06, 0.9, 0.36, -1.5, 0.05, -0.5, '#3a3f45'), box(0.06, 0.9, 0.36, 0.7, 0.05, -0.5, '#3a3f45'),
    pole(0.04, 2.9, 2.6, 0.5, '#8d9399'), box(0.5, 0.5, 0.05, 2.6, 2.65, 0.5, '#1d5fb4'), box(0.24, 0.3, 0.06, 2.6, 2.65, 0.5, '#f3f1ea'), box(0.5, 0.22, 0.05, 2.6, 2.24, 0.5, '#f3f1ea')]),
  /** durağın camları (saydam malzemeyle çizilir) */
  glass: () => M([box(4.0, 1.73, 0.02, 0, 1.45, -0.78, '#ffffff'), box(0.02, 1.73, 1.3, -2.05, 1.45, -0.1, '#ffffff')]),
  bench: () => M([box(1.8, 0.07, 0.5, 0, 0.46, 0, '#8a5a33'), box(1.8, 0.42, 0.06, 0, 0.78, -0.24, '#8a5a33'), box(0.07, 0.86, 0.5, -0.8, 0.03, 0, '#2f3134'), box(0.07, 0.86, 0.5, 0.8, 0.03, 0, '#2f3134'), box(0.07, 0.5, 0.07, -0.8, 0.72, -0.24, '#2f3134'), box(0.07, 0.5, 0.07, 0.8, 0.72, -0.24, '#2f3134')]),
  planter: () => M([box(0.9, 0.8, 0.9, 0, 0.1, 0, '#b8b2a6'), box(0.96, 0.07, 0.96, 0, 0.5, 0, '#a39c8e'), col(new THREE.IcosahedronGeometry(0.46, 1).scale(1, 0.75, 1).translate(0, 0.82, 0), '#4d7d3a'),
    ...[[0.2, 1.1, 0.15, '#e2476b'], [-0.22, 1.05, -0.1, '#f0c330'], [0.05, 1.14, -0.25, '#f2f0ea'], [-0.1, 1.08, 0.28, '#e2476b'], [0.3, 0.98, -0.2, '#f0c330'], [-0.3, 0.96, 0.18, '#f2f0ea']].map(([x, y, z, c]) => col(new THREE.IcosahedronGeometry(0.09, 0).translate(x as number, y as number, z as number), c as string))]),
  board: () => M([pole(0.05, 0.9, -0.45, 0, '#3a3f45'), pole(0.05, 0.9, 0.45, 0, '#3a3f45'), box(1.36, 1.96, 0.16, 0, 1.88, 0, '#2f3134')]),
  kiosk: () => M([box(2.6, 2.8, 2.0, 0, 0.9, 0, '#ffffff'), box(2.9, 0.14, 2.5, 0, 2.38, 0.15, '#c8302a'), box(2.0, 0.9, 0.05, 0, 1.55, 1.0, '#1c2530'), box(2.3, 0.08, 0.5, 0, 1.05, 1.2, '#d9d5c8'), box(2.4, 0.38, 0.06, 0, 2.12, 1.02, '#f1c21b'),
    box(0.5, 1.3, 0.4, -1.75, 0.25, 0.7, '#c8302a'), box(0.5, 0.9, 0.4, 1.75, 0.05, 0.6, '#2f6f9f')]),
  // levhalar: dur, hız sınırı, tek yön, yaya geçidi
  sign0: () => M([pole(0.03, 2.5, 0, 0, '#8d9399'), disc(0.36, 8, 2.25, 0.03, '#f6f4ee', Math.PI / 8), disc(0.335, 8, 2.25, 0.04, '#c8201c', Math.PI / 8), ...glyphs('DUR', 2.25, 0.2, 0.072, '#f6f4ee')]),
  sign1: () => M([pole(0.03, 2.5, 0, 0, '#8d9399'), disc(0.33, 16, 2.25, 0.03, '#c8201c'), disc(0.25, 16, 2.25, 0.045, '#f6f4ee'), ...glyphs('50', 2.25, 0.23, 0.076, '#15171a')]),
  sign2: () => M([pole(0.03, 2.5, 0, 0, '#8d9399'), disc(0.32, 16, 2.25, 0.03, '#1d5fb4'), box(0.08, 0.3, 0.02, 0, 2.2, 0.055, '#f6f4ee'), col(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 3).rotateX(Math.PI / 2).rotateZ(Math.PI).translate(0, 2.4, 0.055), '#f6f4ee')]),
  sign3: () => M([pole(0.03, 2.5, 0, 0, '#8d9399'), box(0.6, 0.6, 0.03, 0, 2.2, 0.03, '#1d5fb4'), col(new THREE.CylinderGeometry(0.26, 0.26, 0.02, 3).rotateX(Math.PI / 2).translate(0, 2.17, 0.05), '#f6f4ee'), box(0.06, 0.2, 0.022, 0, 2.15, 0.062, '#15171a'), col(new THREE.IcosahedronGeometry(0.045, 0).translate(0, 2.3, 0.06), '#15171a')]),
};
/** dört uydurma reklam (gerçek marka yok) tek dokuda yan yana */
function adTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const g = c.getContext('2d')!;
  const ads: [string, string, string, string, string][] = [['#0e4c7a', '#ffffff', 'BOĞAZ', 'TURU', 'her gün 10.00'], ['#b3261e', '#fff3d6', 'TAZE', 'ÇAY', 'demlikte'], ['#f1c21b', '#2a1b10', 'LOKUM', 'BAKLAVA', '1890’dan beri'], ['#1f6b4a', '#f6f4ee', 'KONSER', 'CUMARTESİ', 'sahilde 21.00']];
  ads.forEach(([bg, fg, a, b, sub], i) => {
    const x = i * 256; g.fillStyle = bg; g.fillRect(x, 0, 256, 384); g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.arc(x + 200, 70, 120, 0, 7); g.fill(); g.beginPath(); g.arc(x + 40, 340, 90, 0, 7); g.fill();
    g.fillStyle = fg; g.textAlign = 'center'; g.font = '800 54px system-ui, sans-serif'; g.fillText(a, x + 128, 150, 230); g.fillText(b, x + 128, 215, 230); g.font = '500 26px system-ui, sans-serif'; g.fillText(sub, x + 128, 280, 230);
    g.fillRect(x + 78, 300, 100, 5);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** reklam yüzü: panonun iki yanında, dokunun i. dörtte biri */
function adGeom(i: number) {
  const mk = (flip: boolean) => { const g = new THREE.PlaneGeometry(1.24, 1.84); if (flip) g.rotateY(Math.PI); g.translate(0, 1.88, flip ? -0.085 : 0.085); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 4); return g; };
  return mergeGeometries([mk(false), mk(true)])!;
}

const KIOSK = ['#efe6d2', '#d6e3ec'].map((c) => new THREE.Color(c));

// çarpışma: [yarıçap, sağlam mı, yavaşlatma, hasar %, yerel x boyunca daire merkezleri]
const HITSPEC: Record<number, [number, boolean, number, number, number[]]> = {
  0: [0.3, false, 0.05, 1.5, [0]], 1: [0.8, true, 0, 0, [-1.5, 0, 1.5]], 2: [0.5, false, 0.16, 4, [-0.5, 0.5]], 3: [0.55, false, 0.22, 5, [0]],
  4: [0.3, true, 0, 0, [-0.45, 0.45]], 5: [1.2, true, 0, 0, [-0.6, 0.6]], 6: [0.2, false, 0.04, 2, [0]],
  7: [0.8, false, 0.2, 4, [-0.6, 0.6]], 8: [0.6, false, 0.14, 3, [0]], // tezgâh ve seyyar satıcı devrilir
};
export class Furniture {
  readonly group = new THREE.Group();
  /** devrilenler: parça sırası → düşme yönü ve ilerleme (0-1) */
  private down = new Map<number, { dx: number; dz: number; t: number }>(); private anim = 0; private cgrid = new Map<number, number[]>();
  private qa = new THREE.Quaternion(); private ax = new THREE.Vector3();
  /** bir nesne devrildiğinde: (tür, hız) */
  onKnock: ((type: number, speed: number) => void) | null = null;
  private cells = new Map<number, number[]>(); private last = new THREE.Vector2(1e9, 1e9);
  private mesh: Record<string, THREE.InstancedMesh> = {}; private adMat: THREE.MeshStandardMaterial;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private up = new THREE.Vector3(0, 1, 0);
  /** items: [tür, x*10, z*10, yön*100, çeşit] beşlileri; heightAt: zemin (rıhtım dahil) yüksekliği */
  constructor(private items: number[], private heightAt: (x: number, z: number) => number, private radius: number) {
    for (let i = 0; i < items.length; i += 5) { const k = Math.floor(items[i + 1] / 2000) * 4096 + Math.floor(items[i + 2] / 2000); let l = this.cells.get(k); if (!l) this.cells.set(k, (l = [])); l.push(i); }
    for (let i = 0; i < items.length; i += 5) { const k = Math.floor(items[i + 1] / 100) * 100003 + Math.floor(items[i + 2] / 100); let l = this.cgrid.get(k); if (!l) this.cgrid.set(k, (l = [])); l.push(i); }
    const mat = pbr({ vertexColors: true, yz: Y.beton, yzK: 0.4, yzN: 0.5, roughness: 0.62 });
    const add = (name: string, g: THREE.BufferGeometry, cap: number, shadow: boolean, m: THREE.Material = mat) => { const im = new THREE.InstancedMesh(g, m, cap); im.count = 0; im.frustumCulled = false; im.castShadow = shadow; im.receiveShadow = true; this.group.add(im); this.mesh[name] = im; };
    const big = radius > 240 ? 1 : 0.6;
    add('0', GEOM.bin(), Math.round(520 * big), false); add('1', GEOM.shelter(), Math.round(60 * big), true); add('1c', GEOM.glass(), Math.round(60 * big), false, new THREE.MeshLambertMaterial({ color: '#8fb4c4', transparent: true, opacity: 0.3, depthWrite: false })); add('2', GEOM.bench(), Math.round(140 * big), false); add('3', GEOM.planter(), Math.round(320 * big), false);
    add('4', GEOM.board(), Math.round(48 * big), true); add('5', GEOM.kiosk(), 12, true);
    for (let v = 0; v < 4; v++) add('6' + v, (GEOM as Record<string, () => THREE.BufferGeometry>)['sign' + v](), Math.round(110 * big), false);
    this.adMat = new THREE.MeshStandardMaterial({ roughness: 0.12, map: adTexture(), emissive: 0xffffff, emissiveIntensity: 0 }); this.adMat.emissiveMap = this.adMat.map;
    for (let v = 0; v < 4; v++) add('a' + v, adGeom(v), Math.round(16 * big), false, this.adMat);
    for (let v = 0; v < 4; v++) { add('7' + v, stallGeom(v), Math.round(70 * big), true); add('8' + v, cartGeom(v), Math.round(40 * big), true); }
  }
  /** otobüs durakları: [x, z] (trafik: otobüsler burada durur, yolcular burada bekler) */
  stops(): number[][] { const out: number[][] = []; for (let i = 0; i < this.items.length; i += 5) if (this.items[i] === 1) out.push([this.items[i + 1] / 10, this.items[i + 2] / 10]); return out; }
  /** (px, pz) çevresinde insanların durduğu yerler: tezgâh başı, durak, bank */
  people(px: number, pz: number, R: number, out: Spot[]) {
    const c0 = Math.floor((px - R) / 200), c1 = Math.floor((px + R) / 200), d0 = Math.floor((pz - R) / 200), d1 = Math.floor((pz + R) / 200), it = this.items;
    for (let a = c0; a <= c1; a++) for (let b = d0; b <= d1; b++) { const l = this.cells.get(a * 4096 + b); if (!l) continue;
      for (const i of l) { const type = it[i]; if (type !== 7 && type !== 8 && type !== 1 && type !== 2) continue; const x = it[i + 1] / 10, z = it[i + 2] / 10; if (Math.abs(x - px) > R || Math.abs(z - pz) > R || this.down.has(i)) continue;
        const yaw = it[i + 3] / 100, v = it[i + 4], cy = Math.cos(yaw), sy = Math.sin(yaw), y0 = this.heightAt(x, z), add = (lx: number, lz: number, w: number, k: number, o: Partial<Spot>) => { const X = x + cy * lx + sy * lz, Z = z - sy * lx + cy * lz; out.push({ x: X, y: o.seat ? y0 : this.heightAt(X, Z), z: Z, yaw: yaw + w, pose: 'stand', key: i * 8 + k + 1000, ...o }); }; // ayaktaki kendi bastığı yere, oturan oturağın yüksekliğine göre
        if (type === 7 || type === 8) { const [lx, lz] = VEND[type][v & 3]; add(lx, lz, 0, 0, { pose: 'vendor' }); }
        else if (type === 1) WAIT[v % 3].forEach(([lx, lz, w, s], k) => add(lx, lz, w, k, s ? { pose: 'sit', seat: 0.535 } : {}));
        else { const h = Math.abs(Math.sin(i * 7.13)) % 1; if (h < 0.34) add(h < 0.17 ? -0.42 : 0.4, 0, 0, 0, { pose: 'sit', seat: 0.495, open: true }); if (h < 0.15) add(0.42, 0, 0, 1, { pose: 'sit', seat: 0.495, open: true }); } } }
  }
  /** gece: reklam panoları ışıklı */
  night(n: number) { this.adMat.emissiveIntensity = n * 0.75; }
  /** (x, z) çevresindeki çarpılabilir parçalar out'a eklenir */
  query(x: number, z: number, out: PropHit[]) {
    const ci = Math.floor(x / 10), cj = Math.floor(z / 10);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = this.cgrid.get((ci + a) * 100003 + cj + b); if (!l) continue;
      for (const i of l) { if (this.down.has(i)) continue; const ix = this.items[i + 1] / 10, iz = this.items[i + 2] / 10; if (Math.abs(ix - x) > 8 || Math.abs(iz - z) > 8) continue;
        const type = this.items[i], sp = HITSPEC[type]; if (!sp) continue; const yaw = this.items[i + 3] / 100, cx = Math.cos(yaw), sx = -Math.sin(yaw); // yerel +x ekseni
        for (const o of sp[4]) out.push({ x: ix + cx * o, z: iz + sx * o, r: sp[0], solid: sp[1], slow: sp[2], dmg: sp[3], hit: sp[1] ? undefined : (dx, dz, speed) => { if (this.down.has(i)) return; this.down.set(i, { dx, dz, t: 0 }); this.anim++; this.onKnock?.(type, speed); } }); } }
  }
  /** devrilme canlandırması (her karede) */
  tick(dt: number, px: number, pz: number) {
    if (!this.anim) return; let n = 0; for (const d of this.down.values()) if (d.t < 1) { d.t = Math.min(1, d.t + dt * 2.8); if (d.t < 1) n++; } this.anim = n; this.update(px, pz, true);
  }
  update(px: number, pz: number, force = false) {
    if (!force && Math.hypot(this.last.x - px, this.last.y - pz) < 45) return; if (!force) this.last.set(px, pz); else if (this.last.x > 1e8) return; px = this.last.x; pz = this.last.y;
    const n: Record<string, number> = {}; for (const k in this.mesh) n[k] = 0;
    const R = this.radius, c0 = Math.floor((px - R) / 200), c1 = Math.floor((px + R) / 200), d0 = Math.floor((pz - R) / 200), d1 = Math.floor((pz + R) / 200);
    let fall: { dx: number; dz: number; t: number } | undefined;
    const put = (name: string, x: number, y: number, z: number, yaw: number, color?: THREE.Color) => { const im = this.mesh[name], i = n[name]; if (i >= (im.instanceMatrix.count)) return; this.q.setFromAxisAngle(this.up, yaw); if (fall) { const e = 1 - (1 - fall.t) * (1 - fall.t); this.qa.setFromAxisAngle(this.ax.set(fall.dz, 0, -fall.dx), 1.48 * e); this.q.premultiply(this.qa); y += 0.12 * e; } this.P.set(x, y, z); this.m4.compose(this.P, this.q, this.S); im.setMatrixAt(i, this.m4); if (color) im.setColorAt(i, color); n[name] = i + 1; };
    for (let a = c0; a <= c1; a++) for (let b = d0; b <= d1; b++) {
      const l = this.cells.get(a * 4096 + b); if (!l) continue;
      for (const i of l) {
        const x = this.items[i + 1] / 10, z = this.items[i + 2] / 10, d = Math.hypot(x - px, z - pz); if (d > R) continue;
        const type = this.items[i], yaw = this.items[i + 3] / 100, v = this.items[i + 4];
        if (d > R * 0.6 && (type === 0 || type === 3 || type === 2)) continue; // küçük parçalar yalnız yakında
        const y = this.heightAt(x, z); fall = this.down.get(i);
        if (type === 6) put('6' + v, x, y, z, yaw);
        else if (type === 4) { put('4', x, y, z, yaw); put('a' + v, x, y, z, yaw); }
        else if (type === 5) put('5', x, y, z, yaw, KIOSK[v % 2]);
        else if (type === 7 || type === 8) put(String(type) + (v & 3), x, y, z, yaw);
        else if (type === 1) { put('1', x, y, z, yaw); put('1c', x, y, z, yaw); }
        else put(String(type), x, y, z, yaw);
      }
    }
    for (const k in this.mesh) { const im = this.mesh[k]; im.count = n[k]; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
  }
}
