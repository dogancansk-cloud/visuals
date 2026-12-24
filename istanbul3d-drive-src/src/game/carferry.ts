// Arabalı vapur (Sirkeci – Harem). İki vapur karşılıklı iskelelerde bekler; araba rampaya yanaşınca güverteye alınır,
// vapurlar karşılıklı geçer (gerçekte 20 dakika süren yol kısaltılmıştır), araba karşı rıhtıma indirilir.
// Yolculuk boyunca arabanın fiziği çalışmaz: duruşu buradan verilir (car.pose).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { tint, unflip, boatMaterial, type Ferries } from '../world/ferries';
import { QW } from '../world/shore';
import { daylit } from '../world/night';
import type { Car } from './car';
import { still, type Still } from './fleet';
import { pbr, Y } from '../world/yuzey';

export interface Terminal { id: string; name: string; x: number; z: number; ox: number; oz: number }
interface Term extends Terminal { i: number; ex: number; ez: number; cx: number; cz: number; qy: number; hint: boolean }
interface Boat { obj: THREE.Group; ramps: THREE.Group[]; wake: THREE.Mesh; at: number; sgn: 1 | -1; yaw: number }

/** boy, yarı en, güverte yüksekliği, rıhtımla arası, rampa boyu, arabanın güvertedeki yeri (ortadan uzaklık), rıhtım kenar taşı */
const LEN = 44, HB = 6.6, DY = 1.5, GAP = 4, RAMP = 5.2, SLOT = 14.5, KH = 0.22;
const T_SAIL = 24; // karşıya geçiş süresi (sn)
const DATIVE: Record<string, string> = { sirkeci: "Sirkeci'ye", harem: "Harem'e" };
const smooth = (k: number) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** dümen suyu: kıçtan geriye açılan köpük (hızlı geçişte uzaktan da görünsün diye yolcu vapurununkinden belirgin) */
function foamMaterial() {
  // tuvalin altı = kıç tarafı (dar ve parlak), üstü = uzak uç
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const c = cv.getContext('2d')!;
  const g = c.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.06, 'rgba(255,255,255,0.78)'); g.addColorStop(0.4, 'rgba(255,255,255,0.42)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(20, 256); c.lineTo(44, 256); c.lineTo(64, 0); c.lineTo(0, 0); c.fill();
  // ortası daha koyu su, iki yanında köpük çizgisi
  c.globalCompositeOperation = 'destination-out'; const h = c.createLinearGradient(0, 256, 0, 0); h.addColorStop(0, 'rgba(0,0,0,0.15)'); h.addColorStop(1, 'rgba(0,0,0,0.75)'); c.fillStyle = h; c.beginPath(); c.moveTo(29, 256); c.lineTo(35, 256); c.lineTo(50, 0); c.lineTo(14, 0); c.fill();
  let s = 5; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${0.1 + rnd() * 0.3})`; const y = rnd() * 256; c.fillRect(rnd() * 64, y, 1 + rnd() * 3, 2 + rnd() * 9); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  return daylit(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
}
/** çift başlı arabalı vapur: iki ucu aynı, ortada köprü üstü ve kaptan köşkü; su hattı y = 0, güverte y = DY */
function ferryGeom(): THREE.BufferGeometry {
  const box = (w: number, h: number, l: number, x: number, y: number, z: number, hex: string) => tint(new THREE.BoxGeometry(w, h, l).translate(x, y, z), hex);
  const hull = (hw: number, y0: number, h: number, hex: string) => {
    const s = new THREE.Shape(), a = LEN / 2, n = 1.5, c = 5; s.moveTo(-hw, -a + c); s.lineTo(-hw, a - c); s.lineTo(-hw + n, a); s.lineTo(hw - n, a); s.lineTo(hw, a - c); s.lineTo(hw, -a + c); s.lineTo(hw - n, -a); s.lineTo(-hw + n, -a); s.closePath();
    return tint(unflip(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).scale(1, 1, -1).translate(0, y0, 0)), hex);
  };
  const W = '#f1efe8', NAVY = '#1e2a36', DECK = '#565b60', top = DY + 4.3;
  const parts = [hull(HB - 0.1, -0.9, 1.25, '#23262b'), hull(HB, 0.35, DY - 0.35, W), box(2 * HB - 1.2, 0.06, LEN - 1.2, 0, DY + 0.02, 0, DECK), box(2 * HB + 0.1, 0.22, LEN - 9, 0, 0.75, 0, '#1f5f8a')];
  for (const sx of [-1, 1]) {
    parts.push(box(1.7, 4.3, 20, sx * (HB - 0.95), DY + 2.15, 0, W), box(1.76, 0.75, 18.6, sx * (HB - 0.95), DY + 1.75, 0, NAVY), box(1.76, 0.6, 18.6, sx * (HB - 0.95), DY + 3.35, 0, NAVY));
    for (const sz of [-1, 1]) parts.push(box(0.22, 1.05, 9.2, sx * (HB - 0.14), DY + 0.52, sz * 14.7, W), box(0.14, 0.05, 30, sx * 1.55, DY + 0.06, 0, '#d8c25a'));
    parts.push(tint(new THREE.CylinderGeometry(0.72, 0.85, 2.7, 10).translate(sx * 3.4, top + 2.5 + 1.35, 0), '#e0a020'), tint(new THREE.CylinderGeometry(0.76, 0.76, 0.5, 10).translate(sx * 3.4, top + 2.5 + 2.9, 0), '#1b1b1d'));
  }
  // köprü üstü (arabalar altından geçer), yolcu salonu, kaptan köşkü
  parts.push(box(2 * HB + 0.3, 0.3, 13, 0, top + 0.15, 0, W), box(2 * HB - 1.4, 2.2, 10.4, 0, top + 1.4, 0, W), box(2 * HB - 1.34, 0.8, 9.6, 0, top + 1.55, 0, NAVY), box(2 * HB - 0.7, 0.14, 11.4, 0, top + 2.57, 0, '#d9d5c8'),
    box(4.4, 1.9, 3.6, 0, top + 3.6, 0, W), box(4.46, 0.75, 3.66, 0, top + 3.85, 0, NAVY), box(4.9, 0.12, 4.1, 0, top + 4.6, 0, '#d9d5c8'), tint(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 5).translate(0, top + 6.2, 0), '#d9d5c8'));
  for (const sz of [-1, 1]) parts.push(box(2 * HB + 0.3, 0.9, 0.12, 0, top + 0.75, sz * 6.45, W)); // köprü korkuluğu
  return mergeGeometries(parts)!;
}

/** güvertede bekleyen arabaların yeri [x, z] (orta şerit oyuncunun arabasına boş kalır) ve modelleri */
const DECK = [[-3.15, -15.5], [-3.15, -4.2], [-3.15, 3.6], [-3.15, 15.2], [3.15, -16], [3.15, -9.3], [3.15, 2.4], [3.15, 14.6]], LOAD = ['hatch', 'combi', 'sedan', 'suv', 'cargo', 'taksi', 'old', 'hatch', 'sedan', 'suv', 'city', 'pickup', 'sedan', 'hatch', 'mini', 'suv'];

export class CarFerry {
  readonly group = new THREE.Group();
  /** küçük haritadaki iskele işaretleri */
  readonly pins: { x: number; z: number; icon: string; name: string }[] = [];
  /** güvertedeki arabalar (trafikle birlikte çizilir) */
  readonly cars: Still[] = [];
  /** araba rampanın yanında: "Vapura bin" düğmesi gösterilir (karşı iskelenin adıyla) */
  prompt: { to: string; label: string } | null = null;
  phase: 'idle' | 'board' | 'sail' | 'land' = 'idle';
  /** vapur kamerası: yer ve bakış noktası (ana döngü takip kamerasıyla yumuşakça karıştırır) */
  readonly cam = { x: 0, y: 0, z: 0, lx: 0, ly: 0, lz: 0 };
  /** yolculuk sırasında sokak adının yerine yazılır */
  label = '';
  /** 0-1: vapurun o anki hızı (iskelede 0, açıkta 1) */
  cruise = 0;
  onHorn: (() => void) | null = null; onToast: ((t: string, ms?: number) => void) | null = null;
  /** yanaşmış vapurların yeri: öbür tekneler buraya girmez ([x, z, yarıçap]) */
  static blocked(terms: Terminal[]) { return terms.map((t) => [t.x + t.ox * (QW + GAP + LEN / 2), t.z + t.oz * (QW + GAP + LEN / 2), 62]); }
  private terms: Term[] = []; private boats: Boat[] = []; private path: number[] = []; private cum: number[] = []; private len = 0;
  private ride = 0; private dest = 0; private u = 0; private rideZ = 0; /** indikten sonra düğmenin yeniden çıkmasına kalan sn */ private cool = 0;
  private anim: { p: number[]; cum: number[]; dur: number; t: number; yaw: number; a: number } | null = null;
  private camA = 0.9; private camD = 34; private camH = 13; private camYaw = 0; private ease: Float32Array; private tmp = [0, 0];
  get ready() { return this.boats.length === 2; }
  /** vapur gövdeleri (martılar izler) */
  get hulls() { return this.boats.map((b) => b.obj); }
  get active() { return this.phase !== 'idle'; }

  constructor(terms: Terminal[], ferries: Ferries, private ground: (x: number, z: number) => number) {
    // hız eğrisi: yavaş kalkış, açıkta hızlı, yavaş yanaşma
    const N = 240, w = (u: number) => smooth(u / 0.2) * smooth((1 - u) / 0.26); this.ease = new Float32Array(N + 1); for (let i = 1; i <= N; i++) this.ease[i] = this.ease[i - 1] + w((i - 0.5) / N); for (let i = 1; i <= N; i++) this.ease[i] /= this.ease[N];
    if (terms.length < 2) return;
    this.terms = terms.slice(0, 2).map((t, i) => { const ex = t.x + t.ox * QW, ez = t.z + t.oz * QW; return { ...t, i, ex, ez, cx: ex + t.ox * (GAP + LEN / 2), cz: ez + t.oz * (GAP + LEN / 2), qy: Math.max(1.3, ground(ex - t.ox * 2.6, ez - t.oz * 2.6)), hint: false }; });
    const [A, B] = this.terms;
    // rota: iskele önünden düz çıkış, açıkta su ızgarası üstünden en kısa yol (köşeleri yuvarlatılmış), karşıya düz yanaşma
    const raw = ferries.route(A.cx + A.ox * 120, A.cz + A.oz * 120, B.cx + B.ox * 120, B.cz + B.oz * 120); if (!raw) return;
    const nav = ferries.nav, okAt = (x: number, z: number) => { const i = Math.floor((x - nav.x0) / nav.ST), j = Math.floor((z - nav.z0) / nav.ST); return i >= 0 && j >= 0 && i < nav.nx && j < nav.nz && nav.ok[j * nav.nx + i] === 1; };
    const los = (p: number[], q: number[]) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(d / 14); for (let k = 1; k < n; k++) if (!okAt(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n)) return false; return true; };
    const pulled = [raw[0]]; for (let i = 0; i < raw.length - 1;) { let j = raw.length - 1; while (j > i + 1 && !los(raw[i], raw[j])) j--; pulled.push(raw[j]); i = j; }
    let pts: number[][] = [[A.cx, A.cz], [A.cx + A.ox * 95, A.cz + A.oz * 95], ...pulled.filter((p) => Math.hypot(p[0] - A.cx, p[1] - A.cz) > 190 && Math.hypot(p[0] - B.cx, p[1] - B.cz) > 190), [B.cx + B.ox * 95, B.cz + B.oz * 95], [B.cx, B.cz]];
    // uzun düz parçalar bölünür ki köşe yuvarlatma yalnız köşenin çevresini etkilesin
    { const o: number[][] = [pts[0]]; for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(d / 160)); for (let k = 1; k <= n; k++) o.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); } pts = o; }
    for (let it = 0; it < 4; it++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; o.push([p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]); } o.push(pts[pts.length - 1]); pts = o; }
    this.path = pts.flat(); this.cum = [0]; for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); this.len = this.cum[this.cum.length - 1];

    const geo = ferryGeom(), mat = boatMaterial(), wakeMat = foamMaterial();
    const rampGeo = mergeGeometries([tint(new THREE.BoxGeometry(8.8, 0.16, RAMP).translate(0, -0.02, RAMP / 2), '#6b7076'), ...[-1, 1].map((s) => tint(new THREE.BoxGeometry(0.16, 0.5, RAMP).translate(s * 4.4, 0.25, RAMP / 2), '#e0a020'))])!;
    for (const T of this.terms) {
      const obj = new THREE.Group(), m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; obj.add(m);
      const ramps = [1, -1].map((s) => { const g = new THREE.Group(); g.position.set(0, DY, s * LEN / 2); g.rotation.y = s > 0 ? 0 : Math.PI; const r = new THREE.Mesh(rampGeo, mat); r.castShadow = true; g.add(r); obj.add(g); return g; });
      const wake = new THREE.Mesh(new THREE.PlaneGeometry(24, 100).rotateX(-Math.PI / 2).translate(0, 0.08, -50), wakeMat); wake.renderOrder = 2; wake.visible = false; obj.add(wake);
      const b: Boat = { obj, ramps, wake, at: T.i, sgn: 1, yaw: Math.atan2(T.ox, T.oz) };
      obj.position.set(T.cx, 0.12, T.cz); obj.rotation.y = b.yaw; this.boats.push(b); this.group.add(obj);
      for (let k = 0; k < DECK.length; k++) this.cars.push(still(LOAD[T.i * DECK.length + k]));
      this.pins.push({ x: T.ex, z: T.ez, icon: '⛴', name: `Arabalı vapur · ${T.name}` });
      this.group.add(this.gantry(T, this.terms[1 - T.i]));
    }
    this.setRamps(1);
  }

  /** iskele kapısı: iki direk, üstünde tabela */
  private gantry(T: Term, other: Term) {
    const g = new THREE.Group(), y0 = Math.max(1.2, this.ground(T.x - T.ox * 2, T.z - T.oz * 2));
    g.position.set(T.x - T.ox * 1.5, y0, T.z - T.oz * 1.5); g.rotation.y = Math.atan2(T.ox, T.oz); // yerel +z = denize doğru
    const box = (w: number, h: number, l: number, x: number, y: number, hex: string) => tint(new THREE.BoxGeometry(w, h, l).translate(x, y, 0), hex);
    const frame = new THREE.Mesh(mergeGeometries([box(0.34, 6, 0.34, -5.6, 3, '#3a4a5c'), box(0.34, 6, 0.34, 5.6, 3, '#3a4a5c'), box(11.6, 0.3, 0.3, 0, 6, '#3a4a5c'), box(10.9, 1.7, 0.16, 0, 5, '#14324f')])!, pbr({ vertexColors: true, yz: Y.siva, yzK: 0.3, yzN: 0.4, roughness: 0.5 })); frame.castShadow = true; g.add(frame);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 160; const c = cv.getContext('2d')!; c.fillStyle = '#14324f'; c.fillRect(0, 0, 1024, 160); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.strokeRect(8, 8, 1008, 144);
    c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 76px system-ui, "Segoe UI", Arial, sans-serif'; c.fillText(`ARABALI VAPUR  ›  ${other.name.toLocaleUpperCase('tr')}`, 512, 84, 960);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; const sm = new THREE.MeshBasicMaterial({ map: tex });
    for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(10.7, 1.55), sm); p.position.set(0, 5, s * 0.09); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); }
    return g;
  }

  /** rotada s uzaklığındaki nokta (dir yönünde giden vapur sağından gider: karşılıklı iki vapur çarpışmaz) */
  private at(s: number, dir: number, out: number[]) {
    s = Math.min(this.len, Math.max(0, s)); let lo = 0, hi = this.cum.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.cum[m] <= s) lo = m; else hi = m - 1; }
    const k = Math.min(lo, this.cum.length - 2), f = (s - this.cum[k]) / (this.cum[k + 1] - this.cum[k] || 1), P = this.path;
    const tx = P[2 * k + 2] - P[2 * k], tz = P[2 * k + 3] - P[2 * k + 1], l = Math.hypot(tx, tz) || 1, off = 30 * smooth((Math.min(s, this.len - s) - 130) / 330) * dir;
    out[0] = P[2 * k] + tx * f - tz / l * off; out[1] = P[2 * k + 1] + tz * f + tx / l * off;
  }
  /** rampalar: karaya bakan uç iner (iskelede), öbürü ve seyirdeyken ikisi de kalkık */
  private setRamps(k: number) {
    for (const b of this.boats) { const T = this.terms[b.at]; b.ramps.forEach((g, i) => {
      const end = i === 0 ? 1 : -1, down = this.phase !== 'sail' && end === -b.sgn, tgt = (down ? -Math.asin(Math.max(-0.5, Math.min(0.5, (T.qy + KH + 0.06 - DY - b.obj.position.y) / RAMP))) : -0.95) * end;
      g.rotation.x += (tgt - g.rotation.x) * k; }); }
  }
  /** binerken/inerken arabanın altındaki yükseklik: rıhtım → rampa → güverte */
  private yAt(x: number, z: number, T: Term, b: Boat, yRef: number, car: Car) {
    const a = (x - T.ex) * T.ox + (z - T.ez) * T.oz, yd = b.obj.position.y + DY + 0.05; if (a <= -1) return car.groundY(x, z, yRef);
    return T.qy + KH * smooth((a + 1) / 0.8) + (yd - T.qy - KH) * smooth((a - 0.2) / (GAP - 0.2));
  }
  private slotWorld(b: Boat, out: number[]) { out[0] = b.obj.position.x + Math.sin(b.yaw) * this.rideZ; out[1] = b.obj.position.z + Math.cos(b.yaw) * this.rideZ; }
  /** v0: başlangıç hızı (m/sn); araba çizginin sonunda durur */
  private polyline(pts: number[][], speed: number, yaw: number, v0 = 0) { const p = pts.flat(), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const L = cum[cum.length - 1], dur = Math.min(5.5, Math.max(2.6, L / speed)); this.anim = { p, cum, dur, t: 0, yaw, a: Math.min(1.6, Math.max(0, v0 * dur / L)) }; }

  /** arabayı yanındaki iskeleden vapura al (düğme, tuş ya da rampaya sürünce) */
  board(car: Car) {
    if (!this.ready || this.phase !== 'idle') return false;
    const T = this.terms.find((t) => Math.hypot(car.x - (t.ex - t.ox * 4), car.z - (t.ez - t.oz * 4)) < 20); if (!T) return false;
    const bi = this.boats.findIndex((b) => b.at === T.i); if (bi < 0) return false; const b = this.boats[bi];
    this.ride = bi; this.dest = 1 - T.i; this.rideZ = -SLOT * b.sgn; this.u = 0; // araba kıç güvertede durur: arkadan bakan kamera onu görür
    // yol: arabanın durduğu yerden rampanın önüne kavis, sonra güverte boyunca düz
    const a = (car.x - T.ex) * T.ox + (car.z - T.ez) * T.oz, lat = Math.abs((car.x - T.ex) * -T.oz + (car.z - T.ez) * T.ox), qa = a < -3.5 ? -0.5 : Math.min(GAP + 6, a + 3 + lat * 0.7);
    const Q = [T.ex + T.ox * qa, T.ez + T.oz * qa], [fx, fz] = car.fwd, d = Math.hypot(Q[0] - car.x, Q[1] - car.z), k = Math.min(9, Math.max(1.5, d * 0.45));
    const B0 = [car.x, car.z], B1 = [car.x + fx * k, car.z + fz * k], B2 = [Q[0] - T.ox * k, Q[1] - T.oz * k], pts: number[][] = [];
    for (let i = 0; i <= 18; i++) { const t = i / 18, m = 1 - t; pts.push([m * m * m * B0[0] + 3 * m * m * t * B1[0] + 3 * m * t * t * B2[0] + t * t * t * Q[0], m * m * m * B0[1] + 3 * m * m * t * B1[1] + 3 * m * t * t * B2[1] + t * t * t * Q[1]]); }
    this.slotWorld(b, this.tmp); pts.push([this.tmp[0], this.tmp[1]]);
    this.polyline(pts, 9, car.yaw, Math.max(2.5, car.vLong)); this.phase = 'board'; this.prompt = null;
    this.label = `Arabalı vapur · ${T.name} → ${this.terms[this.dest].name}`;
    this.camYaw = Math.atan2(T.ox, T.oz); this.camA = 0.95; this.camD = 34; this.camH = 13;
    this.onToast?.(`⛴ ${T.name} → ${this.terms[this.dest].name}\nVapura biniliyor`, 2600);
    return true;
  }

  /** her karede; true dönerse araba vapurun elindedir (fizik adımı atlanır) */
  update(dt: number, t: number, car: Car): boolean {
    if (!this.ready) return false; const r = this.move(dt, t, car);
    this.boats.forEach((b, i) => { b.obj.updateMatrix(); DECK.forEach(([x, z], k) => { const c = this.cars[i * DECK.length + k]; c.mt.makeTranslation(x, DY + 0.05, z).premultiply(b.obj.matrix); }); }); return r;
  }
  private move(dt: number, t: number, car: Car): boolean {
    const bob = (i: number) => 0.12 + Math.sin(t * 0.8 + i * 2.3) * 0.07;
    if (this.phase === 'idle') {
      this.boats.forEach((b, i) => { b.obj.position.y = bob(i); b.obj.rotation.z = Math.sin(t * 0.6 + i) * 0.006; }); this.setRamps(1 - Math.exp(-dt * 2.5));
      let near: Term | null = null;
      for (const T of this.terms) {
        const d = Math.hypot(car.x - (T.ex - T.ox * 4), car.z - (T.ez - T.oz * 4));
        if (d < 150 && !T.hint) { T.hint = true; this.onToast?.(`⛴ Arabalı vapur iskelesi\n${DATIVE[this.terms[1 - T.i].id] || this.terms[1 - T.i].name} geçmek için rampaya yanaş`, 3200); } else if (d > 320) T.hint = false;
        if (d < 15) near = T;
        // rampaya doğru sürülürse kendiliğinden biner (denize düşmek yerine)
        const a = (car.x - T.ex) * T.ox + (car.z - T.ez) * T.oz, lat = (car.x - T.ex) * -T.oz + (car.z - T.ez) * T.ox, [fx, fz] = car.fwd;
        if (a > -7 && a < -1.2 && Math.abs(lat) < 3.6 && fx * T.ox + fz * T.oz > 0.6 && car.vLong > 1.2 && !car.inWater) { this.board(car); return this.active; }
      }
      if (this.cool > 0) this.cool = this.terms.every((q) => Math.hypot(car.x - q.ex, car.z - q.ez) > 34) ? 0 : this.cool - dt;
      this.prompt = near && this.cool <= 0 && car.speed < 8 && !car.inWater ? { to: this.terms[1 - near.i].name, label: `⛴ Vapura bin · ${DATIVE[this.terms[1 - near.i].id] || this.terms[1 - near.i].name} geç` } : null;
      return false;
    }
    const b = this.boats[this.ride];
    if (this.phase === 'sail') {
      const u0 = this.u; this.u = Math.min(1, this.u + dt / T_SAIL);
      const ev = (u: number) => { const q = u * 240, i = Math.min(239, Math.floor(q)); return this.ease[i] + (this.ease[i + 1] - this.ease[i]) * (q - i); };
      const e = ev(this.u); this.cruise = Math.min(1, (e - ev(u0)) / Math.max(1e-6, this.u - u0) / 1.3);
      this.boats.forEach((q, i) => {
        const dir = q.at === 0 ? 1 : -1, s = dir > 0 ? e * this.len : (1 - e) * this.len; this.at(s, dir, this.tmp); const x = this.tmp[0], z = this.tmp[1];
        this.at(s + 16 * dir, dir, this.tmp); let hx = this.tmp[0], hz = this.tmp[1]; this.at(s - 16 * dir, dir, this.tmp); hx -= this.tmp[0]; hz -= this.tmp[1];
        q.obj.position.set(x, bob(i) + this.cruise * 0.1, z); if (Math.hypot(hx, hz) > 0.5) q.yaw += wrap(Math.atan2(hx * q.sgn, hz * q.sgn) - q.yaw) * (1 - Math.exp(-dt * 7)); q.obj.rotation.y = q.yaw;
        q.wake.visible = this.cruise > 0.03; q.wake.rotation.y = q.sgn > 0 ? 0 : Math.PI; q.wake.position.z = -(LEN / 2 - 3) * q.sgn; q.wake.scale.set(1, 1, 0.3 + this.cruise * 1.3); // iz kıçtan başlar
      });
      this.setRamps(1 - Math.exp(-dt * 2.2));
      this.slotWorld(b, this.tmp); car.pose(this.tmp[0], b.obj.position.y + DY + 0.05, this.tmp[1], b.yaw + (b.sgn > 0 ? 0 : Math.PI));
      if (this.u >= 1) { // yanaştı: vapurlar iskele değiştirdi, yön değişti; araba iner
        for (const q of this.boats) { q.at = 1 - q.at; const T = this.terms[q.at]; q.obj.position.x = T.cx; q.obj.position.z = T.cz; q.yaw = Math.atan2(-T.ox * q.sgn, -T.oz * q.sgn); q.obj.rotation.y = q.yaw; q.sgn = -q.sgn as 1 | -1; q.wake.visible = false; }
        const T = this.terms[this.dest]; this.slotWorld(b, this.tmp); this.cruise = 0;
        this.polyline([[this.tmp[0], this.tmp[1]], [T.ex + T.ox * 2, T.ez + T.oz * 2], [T.ex - T.ox * (QW + 6), T.ez - T.oz * (QW + 6)]], 7.5, Math.atan2(-T.ox, -T.oz)); this.phase = 'land'; this.onHorn?.();
      }
    } else {
      // biniş / iniş: araba çizgi boyunca kendi kendine yürür
      const A = this.anim!, T = this.terms[this.phase === 'board' ? b.at : this.dest]; A.t = Math.min(A.dur, A.t + dt);
      const L = A.cum[A.cum.length - 1], k = A.t / A.dur, a = A.a, s = L * (a * k + (3 - 2 * a) * k * k + (a - 2) * k * k * k), v = L / A.dur * (a + 2 * (3 - 2 * a) * k + 3 * (a - 2) * k * k);
      const P = (q: number, out: number[]) => { q = Math.min(L, Math.max(0, q)); let i = 0; while (i < A.cum.length - 2 && A.cum[i + 1] < q) i++; const f = (q - A.cum[i]) / (A.cum[i + 1] - A.cum[i] || 1); out[0] = A.p[2 * i] + (A.p[2 * i + 2] - A.p[2 * i]) * f; out[1] = A.p[2 * i + 1] + (A.p[2 * i + 3] - A.p[2 * i + 1]) * f; };
      const p0 = [0, 0], p1 = [0, 0], p2 = [0, 0]; P(s, p0); P(s + 1.3, p1); P(s - 1.3, p2);
      if (Math.hypot(p1[0] - p2[0], p1[1] - p2[1]) > 0.4) A.yaw += wrap(Math.atan2(p1[0] - p2[0], p1[1] - p2[1]) - A.yaw) * (1 - Math.exp(-dt * 9));
      this.boats.forEach((q, i) => { q.obj.position.y = bob(i); }); this.setRamps(1 - Math.exp(-dt * 2.5));
      car.pose(p0[0], this.yAt(p0[0], p0[1], T, b, car.y, car), p0[1], A.yaw, v, dt);
      if (A.t >= A.dur) {
        if (this.phase === 'board') { this.phase = 'sail'; this.u = 0; this.onHorn?.(); this.onToast?.(`⛴ Vapur kalkıyor\n${T.name} → ${this.terms[this.dest].name}`, 2400); }
        else { this.phase = 'idle'; this.label = ''; this.cool = 9; this.anim = null; car.place(p0[0], p0[1], A.yaw); this.onToast?.(`${DATIVE[T.id] || T.name} vardın`, 2200); return false; }
      }
    }
    { // kamera: vapurun arkasından, yandan; açıkta yükselip uzaklaşır
      const sail = this.phase === 'sail', T = this.terms[this.phase === 'land' ? this.dest : b.at], hy = sail ? b.yaw + (b.sgn > 0 ? 0 : Math.PI) : this.phase === 'board' ? Math.atan2(T.ox, T.oz) : Math.atan2(-T.ox, -T.oz);
      const k = 1 - Math.exp(-dt * 1.6); this.camYaw += wrap(hy - this.camYaw) * (1 - Math.exp(-dt * 3));
      this.camA += ((this.phase === 'board' ? 0.95 : 0.42) - this.camA) * k; this.camD += ((this.phase === 'board' ? 34 : 48 + 46 * this.cruise) - this.camD) * k; this.camH += ((this.phase === 'board' ? 13 : 17 + 24 * this.cruise) - this.camH) * k;
      const bx = b.obj.position.x, bz = b.obj.position.z, ang = this.camYaw + Math.PI - this.camA, fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw), fwd = 4 + 26 * this.cruise;
      this.cam.x = bx + Math.sin(ang) * this.camD; this.cam.z = bz + Math.cos(ang) * this.camD; this.cam.y = this.camH; this.cam.lx = bx + fx * fwd; this.cam.ly = 3.5; this.cam.lz = bz + fz * fwd;
    }
    return true;
  }
}
