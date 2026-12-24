// Şehir hayatı: metro / Marmaray / Tünel / füniküler girişleri ve benzinlik + tamirci.
// Yerleri hazırlıkta (tools/prep.mjs → citylife.json) belirlenir: istasyonlar gerçek yerlerine en yakın kaldırıma,
// benzinlikler ana yol kenarındaki boş arsalara. Benzinlikte pompanın yanında durulunca araba onarılır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PropHit } from '../game/car';
import { still, type Still } from '../game/fleet';

export interface CityData { stations: { t: string; n: string; x: number; z: number; yaw: number }[]; fuel: { x: number; z: number; yaw: number }[] }

function col(g: THREE.BufferGeometry, hex: string) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
const cyl = (r: number, h: number, x: number, y: number, z: number, hex: string, seg = 8) => col(new THREE.CylinderGeometry(r, r, h, seg).translate(x, y + h / 2, z), hex);

const KIND: Record<string, { bg: string; fg: string; letter: string; label: string; frame: string }> = {
  M: { bg: '#c8201c', fg: '#ffffff', letter: 'M', label: 'Metro', frame: '#27445f' },
  R: { bg: '#0d8f94', fg: '#ffffff', letter: 'M', label: 'Marmaray', frame: '#1e5a5e' },
  T: { bg: '#6a2a22', fg: '#f3dfb0', letter: 'T', label: 'Tünel · 1875', frame: '#4a2a22' },
  F: { bg: '#e07b1a', fg: '#ffffff', letter: 'F', label: 'Füniküler', frame: '#27445f' },
};
const ROWS = 32, RW = 512, RH = 64;
/** tabela dokusu: her satır bir yazı (solda renkli rozet, yanında ad) */
function signAtlas(rows: { bg: string; fg: string; badge: string; text: string; board: string; ink: string }[]) {
  const cv = document.createElement('canvas'); cv.width = RW; cv.height = ROWS * RH; const c = cv.getContext('2d')!; c.textBaseline = 'middle';
  rows.forEach((r, i) => { const y = i * RH; c.fillStyle = r.board; c.fillRect(0, y, RW, RH); c.fillStyle = r.bg; c.fillRect(0, y, RH, RH); c.fillStyle = r.fg; c.textAlign = 'center'; c.font = '900 46px system-ui, "Segoe UI", Arial, sans-serif'; c.fillText(r.badge, RH / 2, y + RH / 2 + 3, RH - 8);
    c.fillStyle = r.ink; c.textAlign = 'left'; c.font = '800 36px system-ui, "Segoe UI", Arial, sans-serif'; c.fillText(r.text, RH + 14, y + RH / 2 + 2, RW - RH - 24); });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** dokunun i. satırını gösteren levha (u0..u1: satırın yatay dilimi); +z'ye bakar */
function plate(w: number, h: number, x: number, y: number, z: number, row: number, u0 = 0, u1 = 1, back = false) {
  const g = new THREE.PlaneGeometry(w, h); if (back) g.rotateY(Math.PI); g.translate(x, y, z); const uv = g.attributes.uv;
  for (let k = 0; k < uv.count; k++) { uv.setX(k, u0 + uv.getX(k) * (u1 - u0)); uv.setY(k, 1 - (row + 1 - uv.getY(k)) / ROWS); } return g.toNonIndexed();
}
const place = (g: THREE.BufferGeometry, x: number, y: number, z: number, yaw: number) => g.rotateY(yaw).translate(x, y, z);

export class CityLife {
  readonly group = new THREE.Group();
  readonly pins: { x: number; z: number; icon: string; name: string }[] = [];
  /** tamircideki arabalar (trafikle birlikte çizilir) */
  readonly cars: Still[] = [];
  onToast: ((t: string, ms?: number) => void) | null = null; onRepair: (() => void) | null = null;
  private solid: { x: number; z: number; r: number }[] = []; private grid = new Map<number, number[]>();
  private fuel: { x: number; z: number; c: number; s: number; t: number; hint: boolean }[] = [];
  private signMat: THREE.MeshLambertMaterial;

  constructor(data: CityData, H: (x: number, z: number) => number) {
    const rows: Parameters<typeof signAtlas>[0] = []; const body: THREE.BufferGeometry[] = [], signs: THREE.BufferGeometry[] = [];
    const addSolid = (x: number, z: number, r: number) => { const i = this.solid.length; this.solid.push({ x, z, r }); const k = Math.floor(x / 12) * 100003 + Math.floor(z / 12); let l = this.grid.get(k); if (!l) this.grid.set(k, (l = [])); l.push(i); };
    const local = (ox: number, oz: number, yaw: number, lx: number, lz: number): [number, number] => [ox + lx * Math.cos(yaw) + lz * Math.sin(yaw), oz - lx * Math.sin(yaw) + lz * Math.cos(yaw)];

    // ---- istasyon girişleri: merdiven kuyusu, cam saçak, ad levhası, rozetli direk ----
    for (const s of data.stations) {
      const K = KIND[s.t] || KIND.M, row = rows.length; if (row >= ROWS - 4) break;
      rows.push({ bg: K.bg, fg: K.fg, badge: K.letter, text: `${s.n} · ${K.label}`, board: '#f4f1e8', ink: '#1c232b' });
      const y = H(s.x, s.z) + 0.05, old = s.t === 'T', fr = K.frame, parts = [
        box(0.22, 1.05, 5.0, -1.45, 0.52, -0.2, old ? '#b9ad96' : '#c9ccd0'), box(0.22, 1.05, 5.0, 1.45, 0.52, -0.2, old ? '#b9ad96' : '#c9ccd0'), box(3.1, 1.05, 0.22, 0, 0.52, -2.7, old ? '#b9ad96' : '#c9ccd0'),
        box(2.7, 0.04, 4.9, 0, 0.03, -0.2, '#17191d'), ...[0, 1, 2, 3].map((i) => box(2.7, 0.16, 0.45, 0, 0.05 - i * 0.02, 1.9 - i * 0.5, i % 2 ? '#3a3d42' : '#55595f')),
        ...[[-1.5, -2.7], [1.5, -2.7], [-1.5, 2.3], [1.5, 2.3]].map(([px, pz]) => cyl(0.06, 2.9, px, 0, pz, fr, 6)),
        old ? box(3.5, 0.2, 5.6, 0, 3.0, -0.2, '#6a2a22') : box(3.5, 0.08, 5.6, 0, 2.94, -0.2, '#9fc4d0'), box(3.5, 0.5, 0.1, 0, 2.62, 2.55, '#f4f1e8'), box(3.5, 0.5, 0.1, 0, 2.62, -2.95, '#f4f1e8'),
        cyl(0.07, 4.6, 2.5, 0, 2.2, fr, 6), box(1.02, 1.02, 0.12, 2.5, 4.2, 2.2, K.bg),
      ];
      body.push(place(mergeGeometries(parts)!, s.x, y, s.z, s.yaw));
      signs.push(place(mergeGeometries([plate(3.3, 0.41, 0, 2.62, 2.61, row), plate(3.3, 0.41, 0, 2.62, -3.01, row, 0, 1, true), plate(0.9, 0.9, 2.5, 4.2, 2.27, row, 0, RH / RW), plate(0.9, 0.9, 2.5, 4.2, 2.13, row, 0, RH / RW, true)])!, s.x, y, s.z, s.yaw));
      for (const [lx, lz] of [[-1.45, -1.5], [-1.45, 0.8], [1.45, -1.5], [1.45, 0.8], [0, -2.7], [2.5, 2.2]]) { const [wx, wz] = local(s.x, s.z, s.yaw, lx, lz); addSolid(wx, wz, lx === 2.5 ? 0.25 : 0.75); }
      this.pins.push({ x: s.x, z: s.z, icon: K.letter === 'M' ? 'Ⓜ' : K.letter, name: `${s.n} (${K.label})` });
    }

    // ---- benzinlik + tamirci ----
    const rP = rows.length; rows.push({ bg: '#c8201c', fg: '#ffffff', badge: '⛽', text: 'BOĞAZ PETROL', board: '#ffffff', ink: '#c8201c' });
    const rT = rows.length; rows.push({ bg: '#f1c21b', fg: '#1c232b', badge: '🔧', text: 'OTO TAMİR', board: '#f1c21b', ink: '#1c232b' });
    const rM = rows.length; rows.push({ bg: '#1d5fb4', fg: '#ffffff', badge: '☕', text: 'MARKET · ÇAY', board: '#ffffff', ink: '#1d5fb4' });
    for (const f of data.fuel) {
      let y = -1e9; for (const [lx, lz] of [[0, 0], [-13, -7], [13, -7], [-13, 6], [13, 6]]) { const [wx, wz] = local(f.x, f.z, f.yaw, lx, lz); y = Math.max(y, H(wx, wz)); } y += 0.06;
      const W = '#f4f2ec', RED = '#c8201c', parts = [
        box(28.5, 1.6, 18.5, 0, -0.8, -1.0, '#3b3e44'),                                                                  // zemin (asfalt)
        box(16, 0.55, 8.2, 0, 5.3, 1.0, W), box(16.1, 0.2, 8.3, 0, 5.12, 1.0, RED), ...[-6.6, 6.6].map((px) => cyl(0.3, 5.05, px, 0, 1.0, W, 8)), // saçak: iki direk pompa adasının uçlarında
        box(12.4, 0.18, 1.25, 0, 0.09, 1.0, '#9a9da2'), ...[-3.4, 0, 3.4].flatMap((px) => [box(0.55, 1.55, 0.75, px, 0.95, 1.0, W), box(0.57, 0.28, 0.77, px, 1.86, 1.0, RED), box(0.3, 0.4, 0.79, px, 1.3, 1.0, '#1c2530')]), // pompa adası (yola paralel; iki yanından geçilir)
        box(9, 3.4, 5, -8.6, 1.7, -5.6, W), box(7.4, 2.1, 0.08, -8.6, 1.35, -3.08, '#22384c'), box(9.2, 0.62, 5.2, -8.6, 3.72, -5.6, '#1d5fb4'),                              // market
        box(8.2, 4.3, 5.6, 7.6, 2.15, -5.5, '#d2d5d8'), box(4.4, 3.3, 0.1, 6.6, 1.65, -2.68, '#15181c'), box(8.4, 0.7, 5.8, 7.6, 4.65, -5.5, '#f1c21b'),   // tamirhane (açık kapı, içeride araba)
        ...[0, 1, 2].map((i) => col(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 12).translate(10.9, 0.11 + i * 0.22, -2.3), '#17181a')),                              // lastik yığını
        box(0.45, 6.4, 0.45, -13, 3.2, 6.4, W), box(2.0, 2.5, 0.3, -13, 5.2, 6.4, RED),                                                                                 // fiyat direği
      ];
      body.push(place(mergeGeometries(parts)!, f.x, y, f.z, f.yaw));
      signs.push(place(mergeGeometries([plate(7.2, 0.5, 0, 5.3, 5.13, rP), plate(7.2, 0.5, 0, 5.3, -3.13, rP, 0, 1, true), plate(1.8, 1.8, -13, 5.2, 6.56, rP, 0, RH / RW), plate(1.8, 1.8, -13, 5.2, 6.24, rP, 0, RH / RW, true),
        plate(5.6, 0.56, 7.6, 4.65, -2.58, rT), plate(4.6, 0.5, -8.6, 3.72, -2.98, rM)])!, f.x, y, f.z, f.yaw));
      for (const [lx, lz, r] of [[-6.6, 1, 0.4], [6.6, 1, 0.4], ...[-5.2, -3.9, -2.6, -1.3, 0, 1.3, 2.6, 3.9, 5.2].map((q) => [q, 1, 0.62]), [6.6, -1.6, 1.1], [-11.2, -5.6, 2.3], [-8.6, -5.6, 2.3], [-6, -5.6, 2.3], [5.2, -5.5, 2.5], [7.6, -5.7, 2.5], [10, -5.5, 2.5], [-13, 6.4, 0.4]]) { const [wx, wz] = local(f.x, f.z, f.yaw, lx, lz); addSolid(wx, wz, r); }
      { const [cx, cz] = local(f.x, f.z, f.yaw, 6.6, -2.6), c = still('old', '#8f2f22'); c.mt.makeRotationY(f.yaw).setPosition(cx, y, cz); this.cars.push(c); } // tamircinin kapısından burnu çıkmış araba
      this.fuel.push({ x: f.x, z: f.z, c: Math.cos(f.yaw), s: Math.sin(f.yaw), t: 0, hint: false });
      this.pins.push({ x: f.x, z: f.z, icon: '⛽', name: 'Benzinlik · tamirci' });
    }
    if (body.length) { const m = new THREE.Mesh(mergeGeometries(body)!, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; m.receiveShadow = true; this.group.add(m); }
    this.signMat = new THREE.MeshLambertMaterial({ map: signAtlas(rows), emissive: 0xffffff, emissiveIntensity: 0 }); this.signMat.emissiveMap = this.signMat.map;
    if (signs.length) this.group.add(new THREE.Mesh(mergeGeometries(signs)!, this.signMat));
  }
  /** gece: tabelalar ışıklı */
  night(n: number) { this.signMat.emissiveIntensity = n * 0.7; }
  /** (x, z) çevresindeki sağlam engeller */
  query(x: number, z: number, out: PropHit[]) {
    const ci = Math.floor(x / 12), cj = Math.floor(z / 12);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = this.grid.get((ci + a) * 100003 + cj + b); if (!l) continue; for (const i of l) { const q = this.solid[i]; if (Math.abs(q.x - x) < 9 && Math.abs(q.z - z) < 9) out.push({ x: q.x, z: q.z, r: q.r, solid: true, slow: 0, dmg: 0 }); } }
  }
  /** benzinlikte pompanın yanında durulunca araba onarılır */
  update(dt: number, car: { x: number; z: number; speed: number; scarred: boolean }) {
    for (const f of this.fuel) {
      const dx = car.x - f.x, dz = car.z - f.z; if (Math.abs(dx) > 40 || Math.abs(dz) > 40) { f.hint = false; f.t = 0; continue; }
      const u = dx * f.c - dz * f.s, v = dx * f.s + dz * f.c, under = Math.abs(u) < 7.8 && v > -3 && v < 5;
      if (!f.hint && Math.abs(u) < 15 && v > -3 && v < 9) { f.hint = true; if (car.scarred) this.onToast?.('⛽ Benzinlik · tamirci\nPompanın yanında dur: araba onarılır', 2600); }
      if (under && car.speed < 2.5 && car.scarred) { f.t += dt; if (f.t > 1.1) { f.t = 0; this.onRepair?.(); this.onToast?.('🔧 Araba onarıldı\nİyi yolculuklar!', 2200); } } else f.t = 0;
    }
  }
}
