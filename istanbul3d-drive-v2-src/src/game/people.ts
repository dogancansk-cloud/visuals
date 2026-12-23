// İnsan figürü (kodla üretilir): giysili gövde + baş, sallanan kollar ve bacaklar.
// Yüzeyler "yuva"lara ayrılır (üst giysi, alt giysi, ten, saç, aksesuar...); her kişinin kendi renkleri vardır:
// aynı gövde tipinden iki kişi farklı tende, saçta ve giysi renginde görünür. Kısa kol ve çıplak baldır da kişiye göre açılır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LITE } from './carmodel';

export const PED = { hip: 0.86, shoulder: 1.366, hipX: 0.085 };
/** eklem yükseklikleri: dirsek (omuzdan), diz (kalçadan) */
export const JOINT = { elbow: -0.29, knee: -0.42 };
/** yüzey yuvaları: 0 sabit renk · 1 üst giysi · 2 alt giysi · 3 ten · 4 saç · 5 aksesuar · 6 kol ağzı (üst ya da ten) · 7 baldır (alt ya da ten) · 8 ayakkabı */
const S = { fix: 0, top: 1, bot: 2, skin: 3, hair: 4, acc: 5, sleeve: 6, shin: 7, shoe: 8, head: 9, shell: 13, shirt: 17, jacket: 18, vest: 19, hood: 20 };
// 17-20: ön yüzü pikselde çizilen üstler (gömlek ve kemer, ceket ve kravat, yelek, sırt çantası askılı kapüşonlu)
// 9-12: baş (yüz piksel düzeyinde çizilir) · 13-16: saç/örtü kabuğu (yüz açıklığı pikselde kesilir). Saç biçimi: 0 kısa · 1 uzun · 2 başörtüsü · 3 dökülmüş
/** gövde tipleri: 0 gömlekli erkek · 1 ceketli erkek · 2 uzun saçlı kadın · 3 başörtülü, pardösülü · 4 elbiseli kadın · 5 sırt çantalı genç · 6 yaşlı adam · 7 başörtülü, tunikli */
export const BODY_N = 8;
/** etek boyu (bacak salınımını kısar) ve ses perdesi için */
/** omuz yeri (kolun gövdeye bağlandığı x) ve kol kalınlığı: kadın gövdesi dar */
export const BODY_SHX = [0.172, 0.18, 0.15, 0.162, 0.15, 0.182, 0.176, 0.158], BODY_ARM = [1, 1.08, 0.84, 0.95, 0.84, 1.08, 1, 0.92];
export const BODY_LONG = [0, 0, 0, 1, 0.45, 0, 0, 0.25], BODY_FEMALE = [0, 0, 1, 1, 1, 0, 0, 1];

const WHITE = new THREE.Color(1, 1, 1), C = (h: string) => new THREE.Color(h);
const EYEW = C('#e9e5dc'), EYE = C('#1b1512'), SOLE = C('#1a1a1c'), SHIRTW = C('#eeeae0'), BELT = C('#231c17');

type Painter = (x: number, y: number, z: number) => [number, number, THREE.Color?] | null;
/** geometriyi yuvaya atar: color = sabit renk ya da gölge çarpanı (yuva rengi kişiden gelir), aSlot = yuva */
function slot(g: THREE.BufferGeometry, s: number, shade: number | ((y: number) => number) = 1, col: THREE.Color = WHITE): THREE.BufferGeometry {
  if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv');
  const p = g.attributes.position, n = p.count, c = new Float32Array(n * 3), a = new Float32Array(n);
  for (let i = 0; i < n; i++) { const k = typeof shade === 'number' ? shade : shade(p.getY(i)); c[3 * i] = col.r * k; c[3 * i + 1] = col.g * k; c[3 * i + 2] = col.b * k; a[i] = s; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aSlot', new THREE.BufferAttribute(a, 1)); g.clearGroups(); return g;
}
/** dörtgen dörtgen yeniden boyar (keskin sınırlar: yaka, kemer, ceketin açıklığı). loft() her dörtgeni art arda iki üçgen olarak yazar */
function repaint(g: THREE.BufferGeometry, fn: Painter) {
  const p = g.attributes.position, c = g.attributes.color, a = g.attributes.aSlot;
  for (let i = 0; i < p.count; i += 6) {
    const m = Math.min(6, p.count - i); let x = 0, y = 0, z = 0; for (let k = 0; k < m; k++) { x += p.getX(i + k); y += p.getY(i + k); z += p.getZ(i + k); }
    const r = fn(x / m, y / m, z / m); if (!r) continue;
    const col = r[2] || WHITE; for (let k = 0; k < m; k++) { a.setX(i + k, r[0]); c.setXYZ(i + k, col.r * r[1], col.g * r[1], col.b * r[1]); }
  }
  return g;
}
// kesit açıları: önde sık (yaka ve ceket açıklığı ince çizilsin), arkada seyrek
const ANG = () => (LITE.on ? [0, 12, 30, 60, 95, 135, 180] : [0, 6, 14, 26, 45, 70, 100, 135, 180]).flatMap((d, i, A) => (i === 0 || i === A.length - 1 ? [d] : [d, -d])).sort((x, y) => x - y).map((d) => (d * Math.PI) / 180);
/** kesitlerden gövde: [y, yarı genişlik, yarı derinlik, z kayması]; pw < 1 köşeli (omuz), 1 elips */
function loft(secs: number[][], pw = 0.86, caps = 3): THREE.BufferGeometry {
  const A = ANG(), seg = A.length, pos: number[] = [], idx: number[] = [], n = secs.length;
  for (const [y, hw, hd, z0 = 0] of secs) for (const a of A) { const s = Math.sin(a), c = Math.cos(a); pos.push(hw * Math.sign(s) * Math.abs(s) ** pw, y, z0 + hd * Math.sign(c) * Math.abs(c) ** pw); }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const a = j * seg + i, b = j * seg + ((i + 1) % seg), c = a + seg, d = b + seg; idx.push(a, b, d, a, d, c); }
  const cap = (j: number, up: boolean) => { const k = pos.length / 3; pos.push(0, secs[j][0], secs[j][3] || 0); for (let i = 0; i < seg; i++) { const a = j * seg + i, b = j * seg + ((i + 1) % seg); if (up) idx.push(k, a, b); else idx.push(k, b, a); } };
  if (caps & 1) cap(0, false); if (caps & 2) cap(n - 1, true);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, ws = 8, hs = 6) => new THREE.SphereGeometry(1, LITE.on ? Math.min(ws, 6) : ws, LITE.on ? Math.min(hs, 4) : hs).scale(rx, ry, rz).translate(x, y, z);
const tube = (r0: number, r1: number, len: number, seg = 8) => new THREE.CylinderGeometry(r0, r1, len, LITE.on ? 6 : seg, 1).translate(0, -len / 2, 0);
/** iki nokta arasında incelen uzuv */
const link = (a: number[], b: number[], r0: number, r1: number, seg = 6) => { const A = new THREE.Vector3(a[0], a[1], a[2]), d = new THREE.Vector3(b[0], b[1], b[2]).sub(A), l = d.length(); return new THREE.CylinderGeometry(r1, r0, l, seg, 1).translate(0, l / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(a[0], a[1], a[2]); };
const sh = (y0: number, y1: number, lo = 0.8) => (y: number) => lo + (1 - lo) * Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));

// ---------- baş ----------
const HY = 1.655, HR = [0.079, 0.115, 0.098], HZ = 0.012;
/** yüz yüzeyinin z'si (gözler, burun, ağız tam yüzeye otursun) */
const faceZ = (x: number, y: number) => HZ + HR[2] * Math.sqrt(Math.max(0.05, 1 - (x / HR[0]) ** 2 - ((y - HY) / HR[1]) ** 2));
/** çeneye doğru daralan kafa yüzeyi; k: büyütme (saç ve örtü kabuğu için) */
function skull(k = 1) {
  const g = new THREE.SphereGeometry(1, LITE.on ? 12 : 18, LITE.on ? 9 : 14).scale(HR[0] * k, HR[1] * k, HR[2] * k), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = Math.min(1, Math.max(0, (-y / (HR[1] * k) - 0.18) / 0.82)); if (t <= 0) continue;
    p.setX(i, p.getX(i) * (1 - 0.36 * t * t)); if (p.getZ(i) < 0) p.setZ(i, p.getZ(i) * (1 - 0.4 * t)); else p.setZ(i, p.getZ(i) * (1 - 0.1 * t * t));
  }
  g.translate(0, HY, HZ); g.computeVertexNormals(); return g;
}
const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** saç çizgisi (gölgelendiricideki hairLine ile aynı): artı = saç/örtü, eksi = ten. Baş merkezine göre konum */
function hairLine(x: number, y: number, z: number, st: number) {
  const az = Math.abs(Math.atan2(x, z)), mix = (a: number, b: number, t: number) => a + (b - a) * t;
  if (st === 2) return z < 0 ? 0.05 : (Math.hypot(x / 0.058, (y + 0.014) / 0.084) - 1) * 0.06;
  if (st === 3) return Math.min((az - 1.15) * 0.08, 0.036 - y, y + 0.078);
  if (st === 1) return y - mix(0.066, -0.13, ss(0.6, 1.05, az));
  return y - mix(mix(0.06, -0.012, ss(0.8, 1.15, az)), -0.085, ss(1.7, 2.15, az));
}
/** baş: kafa, boyun, burun, kulaklar. Yüz çizgileri gölgelendiricide; sabit figürlerde (stat) küçük parçalarla */
function head(st: number, stat: boolean): THREE.BufferGeometry[] {
  const out = [slot(skull(), S.head + st, sh(1.54, 1.62, 0.84)), slot(new THREE.CylinderGeometry(0.044, 0.052, 0.13, LITE.on ? 7 : 10).translate(0, 1.51, 0.002), S.skin, 0.82),
    slot(ell(0.0105, 0.02, 0.015, 0, 1.638, faceZ(0, 1.638) + 0.003, 6, 5), S.skin, 0.97)];
  if (stat) for (const s of [-1, 1]) out.push(slot(ell(0.0105, 0.0055, 0.003, s * 0.031, 1.667, faceZ(0.031, 1.667) + 0.0005, 5, 3), S.fix, 1, EYE), slot(ell(0.017, 0.0034, 0.004, s * 0.032, 1.685, faceZ(0.032, 1.685) + 0.0005, 5, 3), S.hair, 0.6));
  if (stat) out.push(slot(ell(0.021, 0.0045, 0.004, 0, 1.6, faceZ(0, 1.6) - 0.011, 6, 3), S.skin, 0.6));
  if (st !== 2) for (const s of [-1, 1]) out.push(slot(ell(0.009, 0.024, 0.014, s * 0.078, 1.652, 0.002, 5, 5), S.skin, 0.9));
  // saç / örtü kabuğu
  let g = skull(st === 2 ? 1.1 : st === 1 ? 1.085 : st === 3 ? 1.03 : 1.055);
  if (stat) { // sabit figür: yüz açıklığına düşen üçgenler atılır
    g = g.toNonIndexed() as THREE.SphereGeometry; const p = g.attributes.position, keep: number[] = [];
    for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 - HY, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3 - HZ; if (hairLine(x, y, z, st) > 0) for (let k = 0; k < 3; k++) keep.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k)); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3));
    const N: number[] = []; for (let i = 0; i < keep.length; i += 3) { const x = keep[i] / HR[0] ** 2, y = (keep[i + 1] - HY) / HR[1] ** 2, z = (keep[i + 2] - HZ) / HR[2] ** 2, l = Math.hypot(x, y, z) || 1; N.push(x / l, y / l, z / l); } q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    out.push(slot(q, st === 2 ? S.acc : S.hair));
  } else out.push(slot(g, S.shell + st));
  return out;
}
/** kabuğa eklenen saç hacmi: 1 omuza dökülen · 3 topuz */
function hair(style: number): THREE.BufferGeometry[] {
  if (style === 1) return [slot(ell(0.084, 0.15, 0.048, 0, 1.55, -0.064, 10, 6), S.hair, sh(1.42, 1.6, 0.82)), ...[-1, 1].map((s) => slot(ell(0.02, 0.095, 0.04, s * 0.076, 1.57, 0.0, 6, 5), S.hair, 0.92))];
  if (style === 3) return [slot(ell(0.042, 0.04, 0.042, 0, 1.74, -0.082, 8, 6), S.hair, 0.94)];
  return [];
}
/** başörtüsünün boyundan omuza dökülen bölümü (aksesuar rengi) */
const scarf = () => [slot(loft([[1.372, 0.148, 0.118, 0.004], [1.41, 0.136, 0.116, 0.008], [1.455, 0.108, 0.104, 0.008], [1.505, 0.087, 0.094, 0.006], [1.56, 0.08, 0.09, 0], [1.6, 0.078, 0.086, -0.01]], 1, 0), S.acc, sh(1.38, 1.58, 0.8))];

// ---------- gövdeler ----------
const shadeT = sh(0.78, 1.34, 0.82);
const pelvis = (w = 1) => slot(loft([[0.755, 0.1 * w, 0.085], [0.8, 0.166 * w, 0.108], [0.88, 0.172 * w, 0.112], [0.975, 0.162 * w, 0.106]], 0.9, 1), S.bot, sh(0.74, 0.98, 0.78));
const TORSO_M = [[0.93, 0.166, 0.112], [1.02, 0.158, 0.108], [1.14, 0.168, 0.118, 0.008], [1.26, 0.18, 0.124, 0.012], [1.34, 0.18, 0.114, 0.008], [1.39, 0.168, 0.1, 0.002], [1.43, 0.126, 0.084, -0.004], [1.468, 0.076, 0.068, -0.005], [1.494, 0.06, 0.062, -0.003]];
const TORSO_F = [[0.93, 0.17, 0.112], [1.04, 0.142, 0.1], [1.14, 0.15, 0.112, 0.01], [1.25, 0.16, 0.124, 0.022], [1.34, 0.158, 0.106, 0.008], [1.39, 0.146, 0.094, 0.002], [1.43, 0.11, 0.08, -0.004], [1.466, 0.07, 0.066, -0.005], [1.49, 0.057, 0.06, -0.003]];
const belt: Painter = (_x, y) => (y > 0.93 && y < 0.975 ? [S.fix, 1, BELT] : null);
/** önü açık ceket: içinden gömlek, ortada kravat (aksesuar rengi gömlekle aynıysa kravatsız görünür) */
const lapel: Painter = (x, y, z) => { if (z < 0 || y < 1.1 || y > 1.5) return null; const w = 0.02 + 0.07 * Math.max(0, (y - 1.14) / 0.3) ** 1.2, ax = Math.abs(x); return ax < 0.016 && y < 1.44 ? [S.acc, 1] : ax < w ? [S.fix, 0.96, SHIRTW] : null; };
/** yaka: boyun çevresinde açık renk şerit */
const collar: Painter = (_x, y) => (y > 1.45 ? [S.fix, 0.98, SHIRTW] : null);
const bagStrap = (s: number) => [slot(link([-s * 0.19, 0.98, 0.0], [s * 0.13, 1.43, 0.045], 0.012, 0.012, 4).scale(1, 1, 1), S.fix, 1, BELT), slot(link([-s * 0.19, 0.98, -0.02], [s * 0.13, 1.43, -0.06], 0.012, 0.012, 4), S.fix, 1, BELT),
  slot(new THREE.BoxGeometry(0.06, 0.16, 0.22).translate(-s * 0.2, 0.9, -0.01), S.acc, sh(0.8, 1.0, 0.85))];

export function bodyGeom(variant: number, stat = false): THREE.BufferGeometry {
  const P: THREE.BufferGeometry[] = [];
  const dress = (g: THREE.BufferGeometry, sl: number, fn: Painter) => (stat ? repaint(slot(g, S.top, shadeT), fn) : slot(g, sl, shadeT)); // sabit figürde dörtgen dörtgen, yayada piksel piksel
  if (variant === 0) {        // gömlekli / tişörtlü erkek: gömlek pantolonun içinde, kemer
    P.push(pelvis(), dress(loft(TORSO_M), S.shirt, belt), ...head(0, stat));
  } else if (variant === 1) { // ceketli erkek: kalçaya inen ceket, içinde gömlek ve kravat
    P.push(pelvis(), dress(loft([[0.8, 0.186, 0.124], [0.9, 0.182, 0.122], ...TORSO_M.slice(1).map((q) => [q[0], q[1] + 0.008, q[2] + 0.008, q[3] || 0])]), S.jacket, (x, y, z) => lapel(x, y, z) || collar(x, y, z)), ...head(0, stat));
  } else if (variant === 2) { // uzun saçlı kadın: bluz, pantolon, omuz çantası
    P.push(pelvis(1.03), slot(loft([[0.86, 0.182, 0.118], ...TORSO_F]), S.top, shadeT), ...head(1, stat), ...hair(1), ...bagStrap(1));
  } else if (variant === 3) { // başörtülü, pardösülü
    P.push(slot(loft([[0.3, 0.215, 0.17], [0.55, 0.2, 0.15], [0.82, 0.19, 0.125], ...TORSO_F.map((q) => [q[0], q[1] + 0.012, q[2] + 0.01, q[3] || 0])]), S.top, sh(0.3, 1.3, 0.76)), ...head(2, stat), ...scarf());
  } else if (variant === 4) { // elbiseli kadın: diz boyu etek, topuz
    P.push(slot(loft([[0.5, 0.225, 0.175], [0.7, 0.2, 0.15], [0.88, 0.178, 0.118], ...TORSO_F]), S.top, sh(0.5, 1.3, 0.78)), ...head(1, stat), ...hair(3));
  } else if (variant === 5) { // sırt çantalı genç: kapüşonlu üst, şapka
    P.push(pelvis(), dress(loft([[0.84, 0.186, 0.126], [0.92, 0.184, 0.126], ...TORSO_M.slice(1).map((q) => [q[0], q[1] + 0.01, q[2] + 0.012, q[3] || 0])]), S.hood, () => null), ...head(0, stat));
    P.push(slot(ell(0.085, 0.07, 0.06, 0, 1.47, -0.09, 8, 5), S.top, 0.88));                                                                                     // kapüşon
    P.push(slot(loft([[1.0, 0.13, 0.07, -0.18], [1.08, 0.15, 0.085, -0.19], [1.3, 0.15, 0.085, -0.185], [1.4, 0.12, 0.06, -0.165]], 0.6), S.acc, sh(1.0, 1.4, 0.82)));  // sırt çantası
    P.push(slot(new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(0.09, 0.075, 0.11).translate(0, 1.708, 0.004), S.acc), slot(ell(0.062, 0.006, 0.055, 0, 1.713, 0.125, 8, 4), S.acc, 0.85)); // şapka
  } else if (variant === 6) { // yaşlı adam: göbekli, yelek, dökülmüş saç, bıyık
    const T = TORSO_M.map((q) => (q[0] < 1.2 ? [q[0], q[1] + 0.014, q[2] + 0.028, 0.018] : q));
    P.push(pelvis(1.06), dress(loft(T), S.vest, (x, y, z) => (z > 0 && Math.abs(x) < 0.05 && y > 0.99 && y < 1.44 ? [S.fix, 0.95, SHIRTW] : y < 0.985 ? [S.fix, 1, BELT] : null)), ...head(3, stat));
  } else {                    // başörtülü, tunikli: diz üstü tunik, pantolon, çanta
    P.push(slot(loft([[0.62, 0.205, 0.15], [0.8, 0.192, 0.128], ...TORSO_F.map((q) => [q[0], q[1] + 0.008, q[2] + 0.008, q[3] || 0])]), S.top, sh(0.62, 1.3, 0.78)), ...head(2, stat), ...scarf(), ...bagStrap(-1));
  }
  return mergeGeometries(P)!;
}
/** kol: omuzdan aşağı sarkar (dönme merkezi omuz). Üst kol giysi; dirsekten aşağısı kısa kolluda ten. bent: duran figürlerde dirseğin sabit büküklüğü */
export function armGeom(bent = 0): THREE.BufferGeometry {
  const fore = [slot(tube(0.04, 0.03, 0.27), S.sleeve, 0.94), slot(ell(0.021, 0.05, 0.034, 0, -0.315, 0.004, 6, 5), S.skin, 0.95), slot(ell(0.011, 0.024, 0.012, 0, -0.3, 0.034, 5, 4), S.skin, 0.9)].map((g) => g.rotateX(-bent).translate(0, -0.29, 0));
  return mergeGeometries([slot(ell(0.05, 0.085, 0.056, -0.0, -0.056, 0, 8, 6), S.top, sh(-0.1, 0.02, 0.92)), slot(tube(0.044, 0.041, 0.29), S.top, 0.94), slot(ell(0.043, 0.043, 0.043, 0, -0.29, 0, 6, 5), S.sleeve, 0.92), ...fore])!;
}
/** bacak: kalçadan aşağı (dönme merkezi kalça). Uyluk alt giysi; baldır etek ve şortta ten; ayakkabı tabanlı */
export function legGeom(): THREE.BufferGeometry {
  return mergeGeometries([slot(tube(0.082, 0.061, 0.42), S.bot, sh(-0.42, 0, 0.86)), slot(ell(0.06, 0.06, 0.06, 0, -0.42, 0, 6, 5), S.shin, 0.86), slot(new THREE.CylinderGeometry(0.057, 0.041, 0.38, LITE.on ? 6 : 8, 1).translate(0, -0.61, 0), S.shin, 0.84),
    slot(ell(0.049, 0.042, 0.11, 0, -0.812, 0.05, 8, 5), S.shoe), slot(new THREE.CylinderGeometry(0.05, 0.048, 0.02, LITE.on ? 8 : 12).scale(1, 1, 2.5).translate(0, -0.848, 0.046), S.fix, 1, SOLE)])!;
}

// ---------- kişiye özel görünüm ----------
const pack = (c: THREE.Color) => Math.round(Math.sqrt(Math.max(0, c.r)) * 255) * 65536 + Math.round(Math.sqrt(Math.max(0, c.g)) * 255) * 256 + Math.round(Math.sqrt(Math.max(0, c.b)) * 255);
const pal = (a: string[]) => a.map((h) => pack(C(h)));
const SKIN = pal(['#e8c3a4', '#deb28f', '#d3a17c', '#c58f69', '#b47c56', '#96633f', '#f0cdb4', '#d9a886']);
const HAIR = pal(['#17120e', '#241a13', '#33241a', '#4a3120', '#6b4a2c', '#8f6a3e', '#1b1512', '#2b1f16']), HAIR_OLD = pal(['#9a9690', '#c4c0b8', '#6f6c68', '#e2dfd8']);
const TOPS = pal(['#1f2f4a', '#2c2c30', '#e9e6de', '#6b1f24', '#3a4a36', '#7b8794', '#c9bfa8', '#274a5c', '#8a5a3a', '#b8c4d2', '#4a4038', '#d8d2c6', '#52607a', '#a8433a', '#5a6e52', '#c2a05a']);
const BOTS = pal(['#2c3850', '#3a4a66', '#1c1c20', '#2f3238', '#5c5348', '#525e72', '#3a3f4a', '#7a6c58', '#23262c', '#46526a']);
const COATS = pal(['#2a2a30', '#5a4a3c', '#3a3550', '#6a6258', '#274038', '#8a7a68', '#3f2c30', '#cfc6b4']);
const SCARF = pal(['#d8cfc0', '#2a2a30', '#7a2f3a', '#2f4a6a', '#c9a98a', '#4a5a48', '#9a8fb0', '#e2ddd2', '#b8623a', '#587a8a']);
const ACC = pal(['#2a2a2e', '#5a3a22', '#7a1f24', '#1f3a5a', '#c9c2b0', '#3a4a36', '#8a6a3a']);
const DRESS = pal(['#7a2f3a', '#2f4a6a', '#d8cfc0', '#3a5a4a', '#c98a5a', '#2a2a30', '#b0627a', '#e0d6b8', '#5a6a8a']);
const WHITEP = pack(SHIRTW);
export interface Look { v: number; a: number[]; f: number }
/** rastgele kişi: gövde tipi + [üst, alt, ten, saç, aksesuar] renkleri + bayraklar (1 kısa kol · 2 çıplak baldır · 4 beyaz ayakkabı). warm: sıcak hava (kısa kol sık) */
export function randomLook(rnd: () => number = Math.random, variant = -1): Look {
  const pick = (a: number[]) => a[Math.floor(rnd() * a.length)], r = rnd();
  const v = variant >= 0 ? variant : r < 0.2 ? 0 : r < 0.34 ? 1 : r < 0.52 ? 2 : r < 0.63 ? 3 : r < 0.74 ? 4 : r < 0.86 ? 5 : r < 0.93 ? 6 : 7;
  const skin = pick(SKIN), old = v === 6 || (v !== 5 && rnd() < 0.12);
  const hairC = old ? pick(HAIR_OLD) : pick(HAIR);
  let top = pick(TOPS), bot = pick(BOTS), acc = pick(ACC), f = rnd() < 0.3 ? 4 : 0;
  if (v === 0) { if (rnd() < 0.5) f |= 1; }
  else if (v === 1) { top = pick(COATS); acc = rnd() < 0.45 ? pick(DRESS) : WHITEP; }
  else if (v === 2) { if (rnd() < 0.35) f |= 1; if (rnd() < 0.2) f |= 2; }
  else if (v === 3) { top = pick(COATS); acc = pick(SCARF); f &= ~4; }
  else if (v === 4) { top = pick(DRESS); if (rnd() < 0.55) f |= 1; if (rnd() < 0.7) f |= 2; else bot = pack(C('#1c1c20')); }
  else if (v === 5) { if (rnd() < 0.3) f |= 2; f |= 4; }
  else if (v === 6) { top = pick(COATS); }
  else { top = pick(DRESS); acc = pick(SCARF); }
  return { v, a: [top, bot, skin, hairC, acc], f };
}
export const packHex = (h: string) => pack(C(h));
/** malzemeye yuva renklerini ekler: kişi başına iLook (üst, alt, ten, saç) ve iOpt (aksesuar, bayraklar) */
export function pedPatch<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (shd) => {
    shd.vertexShader = shd.vertexShader.replace('#include <common>', `#include <common>
attribute float aSlot; attribute vec4 iLook; attribute vec2 iOpt; flat out float vSl; varying vec3 vLp; varying vec3 vHr;
vec3 unp(float f){ vec3 c = vec3(floor(f / 65536.0), floor(mod(f, 65536.0) / 256.0), mod(f, 256.0)) / 255.0; return c * c; }`)
      .replace('#include <color_vertex>', `vColor = color; vSl = aSlot; vLp = position; vHr = vec3(0.0);
#ifdef USE_INSTANCING
 { float fl = iOpt.y, fs = mod(fl, 2.0), fb = mod(floor(fl / 2.0), 2.0), fw = mod(floor(fl / 4.0), 2.0); int sl = int(aSlot + 0.5);
   vec3 top = unp(iLook.x), bot = unp(iLook.y), skin = unp(iLook.z), hr = unp(iLook.w), acc = unp(iOpt.x); vHr = sl >= 17 ? acc : hr;
   vColor *= sl == 1 ? top : sl == 2 ? bot : sl == 3 ? skin : sl == 4 ? hr : sl == 5 ? acc : sl == 6 ? mix(top, skin, fs) : sl == 7 ? mix(bot, skin, fb) : sl == 8 ? mix(vec3(0.03, 0.028, 0.026), vec3(0.72, 0.71, 0.68), fw)
     : sl >= 17 ? top : sl >= 13 ? (sl == 15 ? acc : hr) : sl >= 9 ? skin : vec3(1.0); }
#endif`);
    shd.fragmentShader = shd.fragmentShader.replace('#include <common>', `#include <common>
flat in float vSl; varying vec3 vLp; varying vec3 vHr;
float pn(vec3 p){ return fract(sin(dot(floor(p), vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float pvn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(pn(i), pn(i + vec3(1,0,0)), f.x), mix(pn(i + vec3(0,1,0)), pn(i + vec3(1,1,0)), f.x), f.y), mix(mix(pn(i + vec3(0,0,1)), pn(i + vec3(1,0,1)), f.x), mix(pn(i + vec3(0,1,1)), pn(i + vec3(1,1,1)), f.x), f.y), f.z); }
float hairLine(vec3 p, int st){
  float az = abs(atan(p.x, p.z));
  if (st == 2) return p.z < 0.0 ? 0.05 : (length(vec2(p.x / 0.058, (p.y + 0.014) / 0.084)) - 1.0) * 0.06;
  if (st == 3) return min(min((az - 1.15) * 0.08, 0.036 - p.y), p.y + 0.078);
  if (st == 1) return p.y - mix(0.066, -0.13, smoothstep(0.6, 1.05, az));
  return p.y - mix(mix(0.06, -0.012, smoothstep(0.8, 1.15, az)), -0.085, smoothstep(1.7, 2.15, az));
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
 { int sl = int(vSl + 0.5);
   if (sl == 1 || sl == 2 || sl == 5 || sl == 6 || sl == 7 || sl >= 17) { if (fwidth(vLp.y) < 0.02) diffuseColor.rgb *= 0.91 + 0.17 * pvn(vLp * vec3(17.0, 7.0, 17.0)); }     // kumaş kıvrımları
   if (sl >= 17) {
     vec3 c = diffuseColor.rgb, top0 = c, white = vec3(0.78, 0.76, 0.71); float x = vLp.x, y = vLp.y, ax = abs(x), e = max(length(fwidth(vLp.xy)), 0.0006) * 0.8; bool fr = vLp.z > 0.0;
     #define LN(v, w) smoothstep((w) + e, (w) - e * 0.3, abs(v))
     #define UP(v, t) smoothstep((t) - e, (t) + e, v)
     if (sl == 17) {                                                                                      // gömlek: düğme sırası, yaka, kemer
       if (fr) { c *= 1.0 - 0.22 * LN(ax - 0.014, 0.0012); c = mix(c, c * 0.45, LN(x, 0.0045) * LN(fract(y / 0.075) - 0.5, 0.06)); }
       c *= 1.0 - 0.18 * LN(y - 1.448, 0.002); float bl = UP(y, 0.932) * (1.0 - UP(y, 0.97));
       vec3 bc = fr && ax < 0.026 ? mix(vec3(0.03, 0.022, 0.017), vec3(0.45, 0.42, 0.36), LN(ax - 0.02, 0.004)) : vec3(0.03, 0.022, 0.017); c = mix(c, bc, bl);
     } else if (sl == 18) {                                                                               // ceket: yaka, kravat, düğme, cep
       if (fr) {
         float w = y > 1.12 ? 0.004 + 0.085 * pow(clamp((y - 1.12) / 0.32, 0.0, 1.0), 1.15) : 0.0;
         c *= 1.0 - 0.45 * LN(x - 0.006, 0.0016) * (1.0 - UP(y, 1.12));                                      // kapanış çizgisi
         float lw = w + 0.034 * smoothstep(1.12, 1.2, y); c = mix(c, c * 1.18, step(w, ax) * (1.0 - UP(ax, lw)) * step(1.12, y)); c *= 1.0 - 0.4 * LN(ax - lw, 0.0016) * step(1.13, y);  // devrik yaka
         c *= 1.0 - 0.4 * LN(y - 0.985, 0.002) * step(0.075, ax) * step(ax, 0.135);                         // cep
         c = mix(c, vec3(0.02), 0.8 * smoothstep(0.0065 + e, 0.0065 - e, min(length(vec2(x + 0.006, y - 1.09)), length(vec2(x + 0.006, y - 0.99)))));
         float sh = (1.0 - UP(ax, w)) * step(1.12, y); vec3 sc = white * (0.72 + 0.28 * smoothstep(0.0, 0.02, w - ax));
         float tw = 0.0125 + 0.007 * smoothstep(1.42, 1.15, y); sc = mix(sc, vHr * (0.85 + 0.2 * step(0.5, fract((x + y) * 55.0))), (1.0 - UP(ax, tw)) * (1.0 - UP(y, 1.452))); c = mix(c, sc, sh);
       }
       c = mix(c, white * 0.95, UP(y, 1.456));
     } else if (sl == 19) {                                                                               // yelek / hırka: önü açık, içinde gömlek
       if (fr) { float w = 0.03 + 0.045 * smoothstep(1.2, 1.44, y); vec3 sc = white * 0.94 * (1.0 - 0.18 * LN(ax - 0.012, 0.0012)); sc = mix(sc, vec3(0.3), LN(x, 0.004) * LN(fract(y / 0.075) - 0.5, 0.055)); c *= 1.0 - 0.35 * LN(ax - w - 0.006, 0.002); c = mix(sc * (0.75 + 0.25 * smoothstep(0.0, 0.015, w - ax)), c, UP(ax, w)); }
       c = mix(c, white * 0.92, UP(y, 1.45)); c = mix(vec3(0.03, 0.022, 0.017), c, UP(y, 0.965));
     } else {                                                                                             // kapüşonlu: fermuar, kanguru cep, sırt çantası askıları
       if (fr) { c *= 1.0 - 0.35 * LN(ax - 0.004, 0.0014); c *= 1.0 - 0.3 * LN(ax - (0.11 - 0.35 * max(0.0, y - 0.93)), 0.002) * step(0.88, y) * step(y, 1.05); c *= 1.0 - 0.25 * LN(y - 1.05, 0.002) * step(ax, 0.07); c = mix(c, vec3(0.7), LN(ax - 0.022 - 0.01 * sin(y * 30.0), 0.0022) * step(1.24, y) * step(y, 1.42) * 0.8); }
       float sx = 0.118 + 0.03 * smoothstep(1.3, 1.05, y); c = mix(c, vHr * 0.75, LN(ax - sx, 0.017) * step(1.04, y) * step(-0.05, vLp.z)); c *= 1.0 - 0.28 * smoothstep(0.9, 0.86, y) * 0.8;
     }
     diffuseColor.rgb = c;
   }
   else if (sl >= 9) {
     int st = (sl - 9) % 4; vec3 p = vLp - vec3(0.0, ${HY.toFixed(3)}, ${HZ.toFixed(3)}); float az = atan(p.x, p.z), hl = hairLine(p, st), px = max(length(fwidth(p.xy)), 0.0004);
     if (st != 2) hl += (pn(vec3(az * 26.0, 1.0, float(st))) - 0.5) * 0.007;
     if (sl >= 13) {
       if (hl < 0.0) discard;
       diffuseColor.rgb *= st == 2 ? 0.88 + 0.2 * pvn(vec3(p.x * 20.0, p.y * 34.0, p.z * 20.0)) : 0.72 + 0.5 * pvn(vec3(az * 24.0, p.y * 9.0, 3.0));   // örtü kıvrımı / saç telleri
       diffuseColor.rgb *= 0.72 + 0.28 * smoothstep(0.0, 0.012, hl);
     } else {
       vec3 skin = diffuseColor.rgb, c = skin; float ax = abs(p.x), e = px * 0.7; bool fem = st == 1 || st == 2;
       if (p.z > 0.0) {
         c *= 1.0 - 0.2 * exp(-pow(length(vec2(ax - 0.031, (p.y - 0.014) * 1.25)) / 0.018, 2.0));                                         // göz çukuru
         c *= 1.0 - 0.16 * exp(-pow(length(vec2(p.x, p.y + 0.04) / vec2(0.016, 0.006)), 2.0));                                            // burun altı
         c = mix(c, c * vec3(1.12, 0.84, 0.8), 0.45 * exp(-pow(length(vec2(ax - 0.042, p.y + 0.024)) / 0.02, 2.0)));                       // yanak
         if (!fem) c = mix(c, c * vec3(0.8, 0.82, 0.86), 0.6 * smoothstep(-0.026, -0.046, p.y) * smoothstep(0.0, 0.03, ax + max(0.0, -p.y - 0.05)));   // sakal gölgesi
         vec2 q = vec2(ax - 0.031, p.y - 0.012); float lid = 0.0072 * (1.0 - pow(abs(q.x) / 0.0165, 2.0));
         float eye = smoothstep(e, -e, abs(q.y) - max(lid, 0.0)) * step(abs(q.x), 0.0165);
         vec3 ec = mix(vec3(0.46, 0.44, 0.42), vec3(0.075, 0.042, 0.022), smoothstep(0.0074 + e, 0.0074 - e, length(q))); ec = mix(ec, vec3(0.01), smoothstep(0.0034 + e, 0.0034 - e, length(q)));
         ec *= 0.6 + 0.4 * smoothstep(0.006, 0.001, q.y); c = mix(c, ec, eye);
         c = mix(c, vec3(0.03, 0.022, 0.018), (fem ? 0.85 : 0.6) * smoothstep(0.0013 + e, 0.0002, abs(q.y - lid - 0.0008)) * step(abs(q.x), 0.0175));    // kirpik çizgisi
         float by = 0.031 + 0.005 * (1.0 - pow((ax - 0.036) / 0.02, 2.0)) - 0.0; c = mix(c, vHr * 0.55, 0.85 * smoothstep((fem ? 0.0018 : 0.0032) + e, 0.0004, abs(p.y - by)) * smoothstep(0.012, 0.017, ax) * smoothstep(0.058, 0.05, ax));  // kaş
         vec2 m = vec2(p.x / 0.0235, (p.y + 0.056) / 0.0085); float lp = smoothstep(1.0 + e * 60.0, 0.85, length(m)); c = mix(c, skin * (fem ? vec3(0.92, 0.42, 0.42) : vec3(0.84, 0.58, 0.55)), lp * 0.85); c *= 1.0 - 0.5 * lp * smoothstep(0.0013 + e, 0.0, abs(p.y + 0.0555));  // dudak
         if (st == 3) c = mix(c, vHr * 0.8, smoothstep(0.0055 + e, 0.002, abs(p.y + 0.043 + ax * 0.18)) * smoothstep(0.03, 0.024, ax) * 0.95);         // bıyık
       }
       if (st != 2) c = mix(c, vHr * 0.6, smoothstep(-0.003, 0.003, hl));                                                                 // saç dibi
       else c *= 1.0 - 0.4 * smoothstep(-0.012, 0.0, hl);
       diffuseColor.rgb = c;
     }
   } }`);
  };
  m.customProgramCacheKey = () => 'ped-look5'; return m;
}

// ---------- eklemli uzuv ----------
/** eklemin altındaki köşeler aBend açısı kadar döner (+ diz geriye, − dirsek öne). Gölgede de aynı bükülme kullanılır */
export function bendPatch<T extends THREE.Material>(m: T, joint: number): T {
  const prev = m.onBeforeCompile, J = joint.toFixed(3), key = m.customProgramCacheKey?.() ?? '';
  m.onBeforeCompile = (shd, r) => {
    prev.call(m, shd, r);
    shd.vertexShader = shd.vertexShader.replace('#include <common>', `#include <common>\nattribute float aBend;\nvec3 limbBend(vec3 v, float jy, vec3 at){ float w = smoothstep(${J} + 0.035, ${J} - 0.035, at.y), a = aBend * w, s = sin(a), c = cos(a); v.y -= jy; v.yz = vec2(v.y * c - v.z * s, v.y * s + v.z * c); v.y += jy; return v; }`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = limbBend(objectNormal, 0.0, position);')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed = limbBend(transformed, ${J}, position);`);
  };
  m.customProgramCacheKey = () => `${key}|bend${J}`; return m;
}
export const bendDepth = (joint: number) => bendPatch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), joint);

// ---------- sabit figürler (satıcı, oltacı, çay bahçesi): renkler köşelere işlenir ----------
const unpack = (f: number) => { const r = Math.floor(f / 65536) / 255, g = (Math.floor(f / 256) % 256) / 255, b = (f % 256) / 255; return new THREE.Color(r * r, g * g, b * b); };
let seq = 7;
const seqRnd = () => { seq = (seq * 16807) % 2147483647; return (seq & 0xffff) / 65536; };
/** yuvaları kişinin renkleriyle doldurur. paintTop: üst giysi beyaz kalır ve aFx ile işaretlenir (örnek rengiyle boyanabilsin) */
function resolve(g: THREE.BufferGeometry, lk: Look, paintTop: boolean): THREE.BufferGeometry {
  const c = g.attributes.color, a = g.attributes.aSlot, n = c.count, fx = new Float32Array(n * 2), [top, bot, skin, hr, acc] = lk.a.map(unpack);
  const dark = new THREE.Color(0.03, 0.028, 0.026), lightS = new THREE.Color(0.72, 0.71, 0.68);
  for (let i = 0; i < n; i++) {
    const s = Math.round(a.getX(i)); if (s === 0) continue;
    const isTop = s === 1 || (s === 6 && !(lk.f & 1)); if (isTop && paintTop) { fx[2 * i] = 1; continue; }
    const k = s === 1 ? top : s === 2 ? bot : s === 3 || (s >= 9 && s < 13) ? skin : s === 4 ? hr : s === 5 ? acc : s === 6 ? (lk.f & 1 ? skin : top) : s === 7 ? (lk.f & 2 ? skin : bot) : lk.f & 4 ? lightS : dark;
    c.setXYZ(i, c.getX(i) * k.r, c.getY(i) * k.g, c.getZ(i) * k.b);
  }
  g.deleteAttribute('aSlot'); if (paintTop) g.setAttribute('aFx', new THREE.BufferAttribute(fx, 2)); return g;
}
const STAND_V = [0, 0, 1, 6, 5, 0, 2, 6];
/** duran figür (seyyar satıcı, görevli): renkleri köşelere işlenmiş parçalar */
export function staticPerson(shirt: string, pants: string, variant = 0): THREE.BufferGeometry[] {
  const lk = randomLook(seqRnd, variant); lk.a[0] = packHex(shirt); lk.a[1] = packHex(pants); lk.f &= ~3;
  const out = [bodyGeom(variant, true)];
  for (const s of [-1, 1]) out.push(armGeom(0.24).rotateX(-0.5).translate(s * BODY_SHX[variant], PED.shoulder, 0), legGeom().translate(s * PED.hipX, PED.hip, 0));
  return out.map((g) => resolve(g, lk, false));
}
/** aFx'li geometriyi sabit renge boyar (örneklenmeyen, tek parça sahneler için) */
export function bake(g: THREE.BufferGeometry, hex: string) { const c = new THREE.Color(hex), col = g.attributes.color, fx = g.attributes.aFx; for (let i = 0; i < col.count; i++) if (fx.getX(i) > 0.5) col.setXYZ(i, col.getX(i) * c.r, col.getY(i) * c.g, col.getZ(i) * c.b); g.deleteAttribute('aFx'); return g; }
/** ayakta duran figür (oltacı, satıcı gibi sabit sahneler için): kollar hafif önde. Üst giysi boyanır (bake ya da örnek rengi). */
export function standGeom(pants = '#30343c'): THREE.BufferGeometry {
  const v = STAND_V[Math.floor(seqRnd() * STAND_V.length)], lk = randomLook(seqRnd, v); lk.a[1] = packHex(pants); lk.f &= ~2;
  const P = [bodyGeom(v, true)];
  for (const s of [-1, 1]) P.push(armGeom(0.5).rotateX(-0.3).rotateZ(s * 0.06).translate(s * BODY_SHX[v], PED.shoulder, 0), legGeom().rotateZ(s * 0.03).translate(s * PED.hipX, PED.hip, 0));
  return resolve(mergeGeometries(P)!, lk, true);
}
/** oturan figür (bank, çay bahçesi): oturma yüksekliği 0,46 m, yüzü +z'ye. Üst giysi boyanır. */
export function seatedGeom(): THREE.BufferGeometry {
  const v = STAND_V[Math.floor(seqRnd() * STAND_V.length)], lk = randomLook(seqRnd, v); lk.f &= ~2;
  const drop = PED.hip - 0.53, P = [bodyGeom(v, true).translate(0, -drop, -0.02)];
  for (const s of [-1, 1]) {
    P.push(armGeom(1.15).rotateX(-0.42).rotateZ(s * 0.1).translate(s * BODY_SHX[v], PED.shoulder - drop, -0.02));
    // bacak: uyluk öne yatık, baldır aşağı
    P.push(slot(link([s * 0.09, 0.53, 0], [s * 0.11, 0.55, 0.42], 0.084, 0.063), S.bot, 0.9), slot(link([s * 0.11, 0.55, 0.42], [s * 0.11, 0.09, 0.44], 0.058, 0.04), S.shin, 0.86),
      slot(ell(0.049, 0.042, 0.11, s * 0.11, 0.05, 0.5, 8, 5), S.shoe), slot(new THREE.CylinderGeometry(0.05, 0.048, 0.02, 8).scale(1, 1, 2.5).translate(s * 0.11, 0.012, 0.495), S.fix, 1, SOLE));
  }
  return resolve(mergeGeometries(P)!, lk, true);
}
