// Galata Köprüsü'nün alt katı: iki yanda sıra sıra balık lokantaları, kahveler, denize bakan teraslar.
// Ortadaki açıklık (teknelerin geçtiği yer) boş kalır. Yalnız görüntü: araba üst kattan geçer.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { boatMaterial } from './ferries';
import { seatedGeom, bake } from '../game/people';
import type { Roads } from './roads';

function col(g: THREE.BufferGeometry, hex: string) {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.clearGroups(); return g;
}
const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => col(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
const NAMES = ['BALIK EKMEK', 'LOKANTA', 'MEYHANE', 'ÇAY · KAHVE', 'BALIKÇI', 'MEZE EVİ', 'NARGİLE', 'IZGARA'];
const BAND = ['#b3261e', '#1d5fb4', '#2f7d4a', '#8a4a22', '#0d6f74', '#6a2a5a', '#c47a12', '#3a4a5c'];
const FLOOR = 1.0, UNIT = 9; // alt kat döşemesi (su hattından), lokanta aralığı

export function galataLower(R: Roads): { group: THREE.Group; night: (n: number) => void } | null {
  const ways = R.ways.filter((w) => w.bridge && w.ys && (w.name || '').includes('Galata Köprüsü')); if (ways.length < 1) return null;
  // köprü ekseni: yolların iki ucunun ortalaması (Eminönü → Karaköy)
  const ends = (w: (typeof ways)[0]) => { const n = w.pts.length; return w.pts[1] > w.pts[n - 1] ? [w.pts[0], w.pts[1], w.pts[n - 2], w.pts[n - 1]] : [w.pts[n - 2], w.pts[n - 1], w.pts[0], w.pts[1]]; };
  let ax = 0, az = 0, bx = 0, bz = 0; for (const w of ways) { const e = ends(w); ax += e[0]; az += e[1]; bx += e[2]; bz += e[3]; } ax /= ways.length; az /= ways.length; bx /= ways.length; bz /= ways.length;
  const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, nx = -dz, nz = dx;
  let half = 0; for (const w of ways) for (let i = 0; i < w.pts.length; i += 2) half = Math.max(half, Math.abs((w.pts[i] - ax) * nx + (w.pts[i + 1] - az) * nz) + w.width / 2);
  // güvertenin yeterince yüksek olduğu kesim (alt kata 3,3 m yer kalmalı)
  const w0 = ways[0], hi: number[] = []; for (let k = 0; k < w0.pts.length / 2; k++) if (w0.ys![k] >= FLOOR + 3.3) hi.push((w0.pts[2 * k] - ax) * dx + (w0.pts[2 * k + 1] - az) * dz);
  if (hi.length < 10) return null; const s0 = Math.min(...hi) + 4, s1 = Math.max(...hi) - 4, mid = L / 2, gap = 38;
  const parts: THREE.BufferGeometry[] = [], signs: THREE.BufferGeometry[] = [];
  const P = (s: number, t: number): [number, number] => [ax + dx * s + nx * t, az + dz * s + nz * t];
  const seat = (shirt: string) => { let g = bake(seatedGeom(), shirt); if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k); g.clearGroups(); return g; };
  const SH = ['#c0392b', '#2e6f9e', '#e9e4d2', '#3d8b5f', '#d8a23a', '#6a4c93'];
  let ui = 0;
  for (const [a, b] of [[s0, mid - gap], [mid + gap, s1]]) {
    if (b - a < UNIT * 2) continue;
    // döşeme: güvertenin altında boydan boya, iki yanda terasla dışarı taşar
    { const T = half + 3.3, c = (a + b) / 2, [cx, cz] = P(c, 0), g = box(b - a + 1, 0.3, 2 * T, 0, FLOOR - 0.15, 0, '#8f8b82'); g.rotateY(Math.atan2(dx, dz) - Math.PI / 2).translate(cx, 0, cz); parts.push(g);
      const g2 = box(b - a + 1.4, 0.5, 0.5, 0, FLOOR - 0.4, 0, '#6f6b63'); for (const sd of [-1, 1]) { const [ex, ez] = P(c, sd * T); parts.push(g2.clone().rotateY(Math.atan2(dx, dz) - Math.PI / 2).translate(ex, 0, ez)); } }
    const n = Math.floor((b - a) / UNIT), st = (b - a) / n;
    for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
      const s = a + st * (i + 0.5), [ox, oz] = P(s, sd * half), yaw = Math.atan2(nx * sd, nz * sd), k = (ui++ * 5 + (sd > 0 ? 0 : 3)) % 8, w = st - 0.6, aw = k % 2 ? '#f2efe6' : BAND[k];
      // güvertenin yan yüzü 3,3 m'ye kadar iner: tabela ve tente onun altında kalır
      const u: THREE.BufferGeometry[] = [box(w, 2.3, 6, 0, FLOOR + 1.15, -3.5, '#e9e2d0'), box(w - 0.9, 0.5, 0.1, 0, FLOOR + 0.25, -0.46, '#d9d2bd'), box(w - 0.9, 1.25, 0.06, 0, FLOOR + 1.12, -0.47, '#1e2a36'), box(w, 0.4, 0.14, 0, FLOOR + 2.0, -0.43, BAND[k]),
        ...[0, 1, 2, 3, 4, 5].map((q) => box(w / 6, 0.06, 2.6, -w / 2 + (q + 0.5) * (w / 6), FLOOR + 1.8, 0.92, q % 2 ? aw : '#f2efe6')),
        box(st, 0.07, 0.07, 0, FLOOR + 1.0, 3.15, '#3a3f45'), box(st, 0.05, 0.05, 0, FLOOR + 0.55, 3.15, '#3a3f45'), ...[-st / 2, 0].map((q) => box(0.07, 1.0, 0.07, q, FLOOR + 0.5, 3.15, '#3a3f45')), box(0.5, 3.5, 0.5, -st / 2, FLOOR + 1.75, -0.2, '#a9a59b')];
      { const nm = Math.max(2, Math.round((w - 0.9) / 1.4)); for (let q = 0; q <= nm; q++) u.push(box(0.09, 1.25, 0.1, -(w - 0.9) / 2 + (q * (w - 0.9)) / nm, FLOOR + 1.12, -0.43, '#f2efe6')); } // doğrama
      for (const tx of [-w / 4, w / 4]) { u.push(box(0.85, 0.05, 0.85, tx, FLOOR + 0.74, 1.7, '#f2efe6'), box(0.08, 0.72, 0.08, tx, FLOOR + 0.37, 1.7, '#4a4d52'), box(0.4, 0.05, 0.4, tx - 0.75, FLOOR + 0.45, 1.7, '#8a5a33'), box(0.4, 0.05, 0.4, tx + 0.75, FLOOR + 0.45, 1.7, '#8a5a33'));
        if ((ui + (tx > 0 ? 1 : 0)) % 3) u.push(seat(SH[(ui + (tx > 0 ? 2 : 0)) % SH.length]).rotateY(tx > 0 ? -Math.PI / 2 : Math.PI / 2).translate(tx + (tx > 0 ? 0.75 : -0.75), FLOOR - 0.05, 1.7)); }
      parts.push(mergeGeometries(u)!.rotateY(yaw).translate(ox, 0, oz));
      const pl = new THREE.PlaneGeometry(Math.min(6, w - 1.2), 0.34).translate(0, FLOOR + 2.0, -0.35), uv = pl.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setY(q, 1 - (k + 1 - uv.getY(q)) / 8); signs.push(pl.toNonIndexed().rotateY(yaw).translate(ox, 0, oz));
    }
  }
  if (!parts.length) return null;
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 8 * 40; const c = cv.getContext('2d')!; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 28px system-ui, "Segoe UI", Arial, sans-serif';
  NAMES.forEach((t, i) => { c.fillStyle = BAND[i]; c.fillRect(0, i * 40, 512, 40); c.fillStyle = '#fff6dc'; c.fillText(t, 256, i * 40 + 21, 490); });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const signMat = new THREE.MeshLambertMaterial({ map: tex, emissive: 0xffffff, emissiveIntensity: 0 }); signMat.emissiveMap = tex;
  const group = new THREE.Group(), m = new THREE.Mesh(mergeGeometries(parts)!, boatMaterial()); m.castShadow = true; m.receiveShadow = true; group.add(m, new THREE.Mesh(mergeGeometries(signs)!, signMat));
  return { group, night: (n) => { signMat.emissiveIntensity = n * 0.8; } };
}
