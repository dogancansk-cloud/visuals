// Tramvay seferleri: her hat kapalı bir tur (gidiş + dönüş). Tramvay durakta kapı açar, kırmızıda ve önü kapalıyken bekler, uçta makasla karşı raya geçip yön değiştirir.
import * as THREE from 'three';
import type { Ground } from '../world/ground';
import { LIFT, type TramData, type TramLine } from '../world/tramline';
import type { Obstacle } from './car';
import { makeTram, tramDepth, TRAM_LEN, type TramType } from './trammodel';
import { LITE } from './carmodel';
import { nightU, lightAdd } from '../world/night';
import { glowTexture } from '../world/props';
import { izle, type Izli } from '../ortak';

interface Stop { s: number; side: number; name: string }
interface Path { n: number; x: Float32Array; y: Float32Array; z: Float32Array; s: Float32Array; roll: Float32Array; vl: Float32Array; len: number; hid: [number, number][]; stops: Stop[]; sig: { s: number; node: number; stop: number; dx: number; dz: number }[] }
interface Tram { type: string; L: number; leg: number; s: number; v: number; a: number; wait: number; door: number; side: number; next: number; stuck: number; turn: boolean; hold: boolean; spin: number; /** vagonların son yerleri */ mz?: Izli[] }
interface Line { id: string; legs: [Path, Path]; trams: Tram[]; zone: number; vmax: number }
interface Kit { type: TramType; near: THREE.InstancedMesh[]; glass: THREE.InstancedMesh[]; far: THREE.InstancedMesh[] }
const FLEET: Record<string, { types: string[]; gap: number; vmax: number; street: number; zone: number }> = {
  T1: { types: ['C', 'F', 'C'], gap: 1150, vmax: 12.5, street: 6.2, zone: 165 }, T5: { types: ['P'], gap: 1350, vmax: 12.5, street: 9, zone: 165 }, T4: { types: ['D'], gap: 1500, vmax: 13, street: 9, zone: 165 }, T2: { types: ['N'], gap: 1e9, vmax: 4.2, street: 4.2, zone: 0 },
};
const ACC = 0.95, DEC = 1.05;

export class TramFleet {
  readonly group = new THREE.Group(); obstacles: Obstacle[] = [];
  /** yakındaki vagonların konumu ve yönü (x, z, yön x, yön z, y beşlileri): trafik araçları aynı yöndekinin arkasında bekler */
  carPos: number[] = [];
  onBell: ((dist: number) => void) | null = null;
  /** (x, z) çevresinde, y yüksekliğinde araba ya da oyuncu var mı */
  blocked: ((x: number, z: number, y: number) => boolean) | null = null;
  private readonly cap = LITE.on ? 14 : 26; // bir türden en çok kaç vagon çizilir
  readonly lines: Line[] = []; private kits = new Map<string, Kit>(); private light: ((node: number, dx: number, dz: number) => 'g' | 'y' | 'r') | null = null;

  readonly beam: THREE.InstancedMesh; private beamMat: THREE.MeshBasicMaterial;
  constructor(private net: TramLine, D: TramData, private G: Ground, private renderer: THREE.WebGLRenderer, private nearD = 105) {
    this.beamMat = lightAdd(new THREE.MeshBasicMaterial({ map: glowTexture(false), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -18 })); // farların yere düşen ışığı
    this.beam = new THREE.InstancedMesh(new THREE.PlaneGeometry(5.5, 14).rotateX(-Math.PI / 2).translate(0, 0.1, 7.5), this.beamMat, 12); this.beam.count = 0; this.beam.frustumCulled = false; this.beam.renderOrder = 4; this.group.add(this.beam);
    for (const [id, legs] of Object.entries(D.legs)) {
      const F = FLEET[id]; if (!F) continue; const P = legs.map((l) => this.path(l, D, id, F)) as [Path, Path], total = P[0].len + P[1].len, trams: Tram[] = [], n = id === 'T2' ? 2 : Math.max(2, Math.round(total / F.gap));
      for (let q = 0; q < n; q++) { const type = F.types[q % F.types.length], L = TRAM_LEN[type]; let S = total * (q + 0.42) / n, leg = 0; if (S > P[0].len) { S -= P[0].len; leg = 1; } S = Math.min(P[leg].len - 2, Math.max(L + 1, S)); trams.push({ type, L, leg, s: S, v: 0, a: 0, wait: 0, door: 0, side: 1, next: 0, stuck: 0, turn: false, hold: false, spin: 0 }); }
      if (id === 'T2') { trams[0].leg = 0; trams[0].s = P[0].len * 0.2; trams[1].leg = 1; trams[1].s = P[1].len * 0.2; }
      for (const t of trams) this.seek(t, P[t.leg]); this.lines.push({ id, legs: P, trams, zone: F.zone, vmax: F.vmax });
    }
  }
  private seek(t: Tram, p: Path) { t.next = p.stops.findIndex((q) => this.halt(q, t, p) > t.s + 1); if (t.next < 0) t.next = p.stops.length; }
  /** durakta tramvayın başının geleceği yer (peron ortası = dizi ortası) */
  private halt(q: Stop, t: Tram, p: Path) { return Math.min(p.len - 0.6, Math.max(t.L + 0.5, q.s + t.L / 2)); }
  private path(segs: number[][], D: TramData, id: string, F: { vmax: number; street: number }): Path {
    const X: number[] = [], Y: number[] = [], Z: number[] = [], S: number[] = [0], hidA: boolean[] = [], st: boolean[] = [], T = this.net.tracks, at = new Map<number, number>();
    for (const [ti, a, b] of segs) { const t = T[ti], d = b >= a ? 1 : -1; for (let i = a; d > 0 ? i <= b : i >= b; i += d) { const k = X.length; at.set(ti * 100000 + i, Math.max(0, k)); if (k) { const L = Math.hypot(t.x[i] - X[k - 1], t.z[i] - Z[k - 1]); if (L < 0.35) { at.set(ti * 100000 + i, k - 1); continue; } S.push(S[k - 1] + L); } X.push(t.x[i]); Y.push(t.y[i] + LIFT + 0.012); Z.push(t.z[i]); hidA.push((t.f[i] & 1) === 1); st.push((t.f[i] & 16) !== 0 || t.f[i] >> 5 === 0); } }
    const n = X.length, sm = (a: number[], it: number) => { let u = a.slice(); for (let q = 0; q < it; q++) { const v = u.slice(); for (let i = 1; i < n - 1; i++) v[i] = (u[i - 1] + 2 * u[i] + u[i + 1]) / 4; u = v; } return u; };
    for (let i = 0; i < n; i++) if (hidA[i]) { let a = i, b = i; while (a > 0 && hidA[a]) a--; while (b < n - 1 && hidA[b]) b++; const f = (i - a) / Math.max(1, b - a); Y[i] = hidA[a] ? Y[b] : hidA[b] ? Y[a] : Y[a] + (Y[b] - Y[a]) * f; } // tünelde uçlar arası düz
    const y2 = sm(Y, 3), roll = sm(X.map((x, i) => { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), l = Math.hypot(X[b] - X[a], Z[b] - Z[a]) || 1, dx = (X[b] - X[a]) / l, dz = (Z[b] - Z[a]) / l; if (hidA[i] || Math.abs(this.G.H(x, Z[i]) - Y[i]) > 0.25) return 0; return Math.max(-0.12, Math.min(0.12, Math.atan((this.G.H(x + dz * 0.72, Z[i] - dx * 0.72) - this.G.H(x - dz * 0.72, Z[i] + dx * 0.72)) / 1.44))); }), 3);
    const vl = new Float32Array(n); for (let i = 0; i < n; i++) { const a = Math.max(0, i - 4), b = Math.min(n - 1, i + 4); let d = Math.atan2(X[b] - X[i], Z[b] - Z[i]) - Math.atan2(X[i] - X[a], Z[i] - Z[a]); d = Math.abs(Math.atan2(Math.sin(d), Math.cos(d))); const R = (S[b] - S[a]) / 2 / Math.max(1e-4, d); vl[i] = Math.min(st[i] ? F.street : F.vmax, Math.max(2.6, Math.sqrt(0.7 * R))); }
    for (let i = n - 2; i >= 0; i--) vl[i] = Math.min(vl[i], Math.sqrt(vl[i + 1] ** 2 + 2 * 0.8 * (S[i + 1] - S[i])));
    const hid: [number, number][] = []; for (let i = 0; i < n; i++) if (hidA[i] && (i === 0 || !hidA[i - 1])) { let j = i; while (j < n - 1 && hidA[j + 1]) j++; const box = (k: number) => { let m = 0, bd = 9; for (const q of D.portals) { const d = Math.hypot(q[0] / 100 - X[k], q[1] / 100 - Z[k]); if (d < bd) { bd = d; m = q[6]; } } return Math.max(0, m - 0.4); }; hid.push([i ? S[i] + box(i) : -1e9, j < n - 1 ? S[j] - box(j) : 1e9]); i = j; }
    const stops: Stop[] = []; for (const [ti, i, side, name] of D.stops) for (const [sq, a, b] of segs) { if (sq !== ti || i < Math.min(a, b) || i > Math.max(a, b)) continue; const k = at.get(ti * 100000 + i); if (k !== undefined) stops.push({ s: S[k], side: b >= a ? side : -side, name }); } // yan yoldan geçilen durak (Galatasaray'daki geçme yeri): en yakın noktaya yazılır
    if (id === 'T2') for (const [ti, i, , name] of D.stops) { const t = T[ti]; if (t.line !== 'T2' || stops.some((q) => q.name === name)) continue; let bk = -1, bd = 8; for (let k = 0; k < n; k++) { const d = Math.hypot(X[k] - t.x[i], Z[k] - t.z[i]); if (d < bd) { bd = d; bk = k; } } if (bk >= 0) stops.push({ s: S[bk], side: 1, name }); }
    stops.sort((a, b) => a.s - b.s);
    // uçta makastan sonra karşı rayın durağı da listeye girer; aynı ad iki kez durdurmasın
    for (let i = stops.length - 1; i > 0; i--) if (stops[i].name === stops[i - 1].name && stops[i].s - stops[i - 1].s < 80) stops.splice(i, 1); if (id === 'T2') for (const q of stops) q.side = 1;
    return { n, x: Float32Array.from(X), y: Float32Array.from(y2), z: Float32Array.from(Z), s: Float32Array.from(S), roll: Float32Array.from(roll), vl, len: S[n - 1], hid, stops, sig: [] };
  }
  /** hatların geçtiği ışıklı kavşaklar; tramvay kırmızıda dur çizgisinde bekler */
  setSignals(list: { node: { id: number; x: number; z: number }; stop: number }[], light: (node: number, dx: number, dz: number) => 'g' | 'y' | 'r') {
    this.light = light; for (const L of this.lines) for (const p of L.legs) { p.sig = []; for (const sg of list) { let bi = -1, bd = 9; for (let i = 0; i < p.n; i += 2) { const ax = p.x[i] - sg.node.x; if (ax > 9 || ax < -9) continue; const d = Math.hypot(ax, p.z[i] - sg.node.z); if (d < bd) { bd = d; bi = i; } } if (bi < 0 || p.hid.some(([u, v]) => p.s[bi] > u && p.s[bi] < v)) continue; const a = Math.max(0, bi - 3), b = Math.min(p.n - 1, bi + 3), l = Math.hypot(p.x[b] - p.x[a], p.z[b] - p.z[a]) || 1; p.sig.push({ s: p.s[bi], node: sg.node.id, stop: sg.stop, dx: (p.x[b] - p.x[a]) / l, dz: (p.z[b] - p.z[a]) / l }); } p.sig.sort((u, v) => u.s - v.s); }
  }
  private idx(p: Path, s: number) { let lo = 0, hi = p.n - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (p.s[m] <= s) lo = m; else hi = m - 1; } return Math.min(lo, p.n - 2); }
  private o = [0, 0, 0, 0];
  private at(p: Path, s: number, o = this.o) { s = Math.max(0, Math.min(p.len - 0.001, s)); const k = this.idx(p, s), u = (s - p.s[k]) / (p.s[k + 1] - p.s[k] || 1); o[0] = p.x[k] + (p.x[k + 1] - p.x[k]) * u; o[1] = p.y[k] + (p.y[k + 1] - p.y[k]) * u; o[2] = p.z[k] + (p.z[k + 1] - p.z[k]) * u; o[3] = p.roll[k]; return o; }
  private kit(id: string): Kit {
    let k = this.kits.get(id); if (k) return k; const type = makeTram(id, this.renderer);
    const mk = (g: THREE.BufferGeometry, m: THREE.Material) => { g.setAttribute('aDyn', new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4)); g.setAttribute('aSel', new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 3), 3)); g.setAttribute('aHiz', new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4)); const im = new THREE.InstancedMesh(g, m, this.cap); im.count = 0; im.frustumCulled = false; im.castShadow = true; im.receiveShadow = true; im.customDepthMaterial = tramDepth(); this.group.add(im); return im; };
    const near = !this.nearD ? [] : type.mods.map((m) => mk(m.near, type.mat));
    const glass = near.map((n, i) => { const g = type.mods[i].glass; g.setAttribute('aDyn', n.geometry.attributes.aDyn); g.setAttribute('aSel', n.geometry.attributes.aSel); g.setAttribute('aHiz', n.geometry.attributes.aHiz); const im = new THREE.InstancedMesh(g, type.matGlass, 1); im.instanceMatrix = n.instanceMatrix; im.count = 0; im.frustumCulled = false; im.receiveShadow = true; im.renderOrder = 5; this.group.add(im); return im; }); // camlar: aynı konumlar, saydam geçiş
    k = { type, near, glass, far: type.mods.map((m) => mk(m.far, type.matFar)) }; this.kits.set(id, k); return k;
  }
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private A = [0, 0, 0, 0]; private B = [0, 0, 0, 0]; private F = [0, 0, 0, 0]; private F2 = [0, 0, 0, 0]; private M2 = new THREE.Matrix4();

  update(dt: number, px: number, pz: number, far: number) {
    this.obstacles.length = 0; this.carPos.length = 0; this.beam.count = 0; const N = nightU.value; this.beamMat.opacity = N * 0.32; for (const k of this.kits.values()) for (const m of [...k.near, ...k.far]) m.count = 0;
    for (const L of this.lines) {
      for (const t of L.trams) this.drive(L, t, dt, px, pz);
      for (const t of L.trams) this.place(L, t, px, pz, far);
    }
    for (const k of this.kits.values()) for (const m of [...k.near, ...k.far]) { m.visible = m.count > 0; if (!m.count) continue; m.instanceMatrix.needsUpdate = true; m.geometry.attributes.aDyn.needsUpdate = true; m.geometry.attributes.aSel.needsUpdate = true; m.geometry.attributes.aHiz.needsUpdate = true; }
    this.beam.visible = N > 0.05 && this.beam.count > 0; this.beam.instanceMatrix.needsUpdate = true;
    for (const k of this.kits.values()) k.near.forEach((n, i) => { k.glass[i].count = n.count; k.glass[i].visible = n.visible; });
  }
  private drive(L: Line, t: Tram, dt: number, px: number, pz: number) {
    const p = L.legs[t.leg], h = this.at(p, t.s), d = Math.hypot(h[0] - px, h[2] - pz), T2 = L.id === 'T2';
    if (t.wait > 0) { // durakta: kapılar açılır, bekler, kapanır, zil çalar
      t.v = 0; t.a = 0; t.wait -= dt; const open = t.wait > 2.4 && !T2; t.door += Math.sign((open ? 1 : 0) - t.door) * Math.min(Math.abs((open ? 1 : 0) - t.door), dt / 1.5);
      if (t.hold && t.wait < 3) { const o = L.trams.find((q) => q !== t)!; if (!o.hold) t.wait = 3; else if (t.wait < 2.6) { t.hold = false; o.hold = false; o.wait = Math.min(o.wait, 2.6); } } // tek hatta karşı tramvay geçme yerine gelmeden kalkmaz
      if (t.wait <= 0) { t.wait = 0; t.door = 0; if (d < 170) this.onBell?.(d); if (t.turn) { t.turn = false; t.leg = 1 - t.leg; t.s = t.L + 0.6; this.seek(t, L.legs[t.leg]); } } return; }
    let lim = p.vl[this.idx(p, t.s)]; const ahead = (dist: number, k = DEC) => { lim = Math.min(lim, Math.sqrt(2 * k * Math.max(0, dist))); };
    { const mid = this.idx(p, Math.max(0, t.s - t.L)); lim = Math.min(lim, p.vl[mid] + 1.5); } // kuyruk virajı bitirmeden hızlanma
    const st = p.stops[t.next], hs = st ? this.halt(st, t, p) : 1e9; if (st) ahead(hs - t.s, 0.85); ahead(p.len - 0.6 - t.s, 0.85);
    if (this.light) for (const g of p.sig) { const q = g.s - g.stop - 1.5 - t.s; if (q < -2) continue; if (q > 55) break; const c = this.light(g.node, g.dx, g.dz); if (c !== 'g' && !(c === 'y' && q < t.v * 1.3)) ahead(q, 1.2); break; }
    // öndeki tramvay; uçtaki makas bölgesine aynı anda tek tramvay girer
    for (const o of L.trams) { if (o === t || T2) continue; if (o.leg === t.leg && o.s > t.s) ahead(o.s - o.L - t.s - 9); if (L.zone && t.s < p.len - L.zone && (o.leg === t.leg ? o.s > p.len - L.zone : o.s - o.L < L.zone + 12)) ahead(p.len - L.zone - 4 - t.s); }
    // önündeki araba, oyuncu, yaya
    let hard = false;
    if (d < 320 && this.blocked && t.stuck < 14) { for (const f of [2, 5, 8.5, 12.5, 17, 21.5, 26, 30.5]) { if (f > 6 && f > t.v * 2.6 + 4) break; if (p.hid.some(([u, v]) => t.s + f > u && t.s + f < v)) continue; /* tünelde: üstteki sokağın araçları engel değil */ const q = this.at(p, t.s + f, this.A); if (this.blocked(q[0], q[2], q[1])) { if (t.v > 2 && f < 12 && Math.random() < dt * 0.8) this.onBell?.(d); ahead(f - 5.8, 2.4); hard = true; break; } } }
    const dv = lim - t.v, a = dv >= 0 ? Math.min(ACC, dv / dt) : Math.max(-(hard ? 3.6 : lim < t.v - 2.5 ? 3 : 1.5), dv / dt); t.a += (a - t.a) * Math.min(1, dt * 5); t.v = Math.max(0, Math.min(Math.max(lim, t.v + Math.min(0, a) * dt), t.v + a * dt)); t.stuck = t.v < 0.15 ? t.stuck + dt : 0; if (t.stuck > 22) t.stuck = 0;
    t.s += t.v * dt; t.spin = (t.spin + (t.v * dt) / 0.3) % 6.28318;
    const end = t.s >= p.len - 1.1; if ((st && t.s >= hs - 0.25) || end) { const term = end || hs > p.len - 2; t.side = st ? st.side : 1; t.wait = term ? 22 : T2 ? 9 : 13 + ((t.next * 7) % 6); t.turn = term; t.v = 0; t.next++; if (T2 && st?.name === 'Galatasaray') { t.hold = true; } }
  }
  private place(L: Line, t: Tram, px: number, pz: number, far: number) {
    const p = L.legs[t.leg], c = this.at(p, t.s - t.L / 2), dc = Math.hypot(c[0] - px, c[2] - pz); if (dc > far + 60) return; const K = this.kit(t.type), ty = K.type, sel = 1 - t.leg; let d0 = 0;
    ty.train.forEach((m, mi) => { const len = ty.mods[m.m].len; d0 += m.gap; const sa = t.s - d0 - len * 0.12, sb = t.s - d0 - len * 0.88, sm = t.s - d0 - len / 2; d0 += len; const a = this.at(p, sa, this.A), b = this.at(p, sb, this.B), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, z = (a[2] + b[2]) / 2, dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2], h = Math.hypot(dx, dz) || 1, d = Math.hypot(x - px, z - pz);
      // tünelde kalan kısım çizilmez: modülün boyuna [lo, hi] aralığı görünür
      let lo = -1e3, hi = 1e3; for (const [q0, q1] of p.hid) { if (sm + len < q0 || sm - len > q1) continue; const u0 = q0 - sm, u1 = q1 - sm; if (u0 <= -len / 2 - 1 && u1 >= len / 2 + 1) { lo = 1e3; break; } if (u0 > -len / 2 - 1) hi = Math.min(hi, u0); if (u1 < len / 2 + 1) lo = Math.max(lo, u1); } if (lo > hi) return;
      const rl = (a[3] + b[3]) / 2, s = m.rev ? -1 : 1; this.e.set(-Math.atan2(dy, h) * s, Math.atan2(dx, dz) + (m.rev ? Math.PI : 0), rl * s, 'YXZ'); this.q.setFromEuler(this.e); this.M.compose(this.P.set(x, y, z), this.q, this.S);
      if (mi === 0 && d < 330 && this.beam.count < 12) { const f = this.at(p, t.s, this.F), f2 = this.at(p, t.s + 14, this.F2), g = Math.hypot(f2[0] - f[0], f2[2] - f[2]); if (g > 5) { this.e.set(-Math.atan2(f2[1] - f[1], g), Math.atan2(f2[0] - f[0], f2[2] - f[2]), 0, 'YXZ'); this.beam.setMatrixAt(this.beam.count++, this.M2.compose(this.P.set(f[0], f[1], f[2]), this.q.setFromEuler(this.e), this.S)); } }
      const nearM = K.near.length && d < this.nearD, im = nearM ? K.near[m.m] : K.far[m.m]; if (im.count < this.cap) { const i = im.count++; im.setMatrixAt(i, this.M); (im.geometry.attributes.aDyn as THREE.InstancedBufferAttribute).setXYZW(i, mi === 0 ? 1 : 0, t.a < -0.3 || t.wait > 0 ? 1 : 0, -t.side * s * t.door, t.spin * s); (im.geometry.attributes.aSel as THREE.InstancedBufferAttribute).setXYZ(i, sel, m.rev ? -hi : lo, m.rev ? -lo : hi); const iz = izle(((t.mz ??= [])[mi] ??= {}), this.M.elements); (im.geometry.attributes.aHiz as THREE.InstancedBufferAttribute).setXYZW(i, iz[5], iz[6], iz[7], iz[8]); }
      const ux = dx / h, uz = dz / h; if (dc < 400) for (let q = -len / 2 + 2.3; q <= len / 2 - 1.8; q += 4.6) this.carPos.push(x + ux * q, z + uz * q, ux, uz, y);
      if (d < 60) this.obstacles.push({ x, y, z, r: len / 2 + 1, vx: ux * t.v, vz: uz * t.v, hl: len / 2, hw: ty.half, yaw: Math.atan2(dx, dz) }); });
  }
  /** deneme: en yakın tramvay */
  nearest(px: number, pz: number, line = '') { let bd = 1e9, r: { line: string; type: string; x: number; z: number; yaw: number; s: number; tram: Tram; path: Path } | null = null; for (const L of this.lines) { if (line && L.id !== line) continue; for (const t of L.trams) { const p = L.legs[t.leg], a = this.at(p, t.s, this.A), d = Math.hypot(a[0] - px, a[2] - pz); if (d < bd) { bd = d; const b = this.at(p, t.s - 6, this.B); r = { line: L.id, type: t.type, x: a[0], z: a[2], yaw: Math.atan2(a[0] - b[0], a[2] - b[2]), s: t.s, tram: t, path: p }; } } } return r; }
}
