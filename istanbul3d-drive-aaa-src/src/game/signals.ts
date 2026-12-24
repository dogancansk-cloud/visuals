// Kavşaklar ve trafik ışıkları: ana yolların buluştuğu kavşaklarda iki fazlı döngü (yeşil → sarı → kırmızı).
// Yaya geçidi ve durma çizgisi de burada çizilir.
import * as THREE from 'three';
import type { Roads, Node } from '../world/roads';
import { DRIVE } from '../world/roads';
import type { Ground } from '../world/ground';
import type { PropHit } from './car';
import { roadPatch } from '../world/ground';

export type Light = 'g' | 'y' | 'r';
interface Approach { w: number; end: 0 | 1; dx: number; dz: number; hw: number; phase: 0 | 1; /** kavşağın içindeki kısa bağlantı (bölünmüş yolun ortası): ışık, çizgi ve geçit yok, giren araç durmadan çıkar */ inner?: boolean; /** direğin yeri; null: konacak yer yok */ pole?: [number, number] | null }
interface Sig { node: Node; ap: Approach[]; stop: number; off: number; cycle: number }
/** ana yol sayılan sınıflar: ana arter, cadde, toplayıcı ve tramvay caddesi */
const major = (code: number) => code <= 4 || code === 9;

const G_A = 13, G_B = 11, Y = 3, ALLRED = 1.5;
const LIGHTS: Light[] = ['r', 'y', 'g'], OFF = new THREE.Color('#2a2a2a'), ON = { r: new THREE.Color('#ff3020').multiplyScalar(2.2), y: new THREE.Color('#ffb000').multiplyScalar(2.2), g: new THREE.Color('#30e070').multiplyScalar(2.2) };

export class Signals {
  private egN = new THREE.Vector3(); private egQ = new THREE.Quaternion();
  readonly list: Sig[] = []; readonly byNode = new Map<number, Sig>();
  private t = 0;
  private poles: THREE.InstancedMesh; private heads: THREE.InstancedMesh; private lamps: THREE.InstancedMesh; private stripes: THREE.InstancedMesh;
  /** çizilen direkler; on: o an yanan lamba (renk yalnız ışık değişince yazılır) */
  private shown: { s: Sig; a: Approach; i: number; x: number; y: number; z: number; on: Light | '' }[] = [];
  private px = 1e9; private pz = 1e9;
  constructor(private R: Roads, private G: Ground, scene: THREE.Scene) {
    const ring = new Set<number>(); for (const L of R.rings) for (const w of L) ring.add(w.a); // dönel kavşakta ışık olmaz
    for (const node of R.nodes) {
      if (ring.has(node.id)) continue;
      const ws = node.ways.filter((r) => DRIVE.has(R.ways[r.w].code) && R.ways[r.w].code !== 7);
      if (ws.length < 3) continue;
      if (!ws.some((r) => major(R.ways[r.w].code))) continue;
      const ap: Approach[] = ws.map((r) => { const w = R.ways[r.w], [dx, dz] = R.dirAt(w, r.end); return { w: r.w, end: r.end, dx, dz, hw: w.width / 2, phase: 0 as 0 | 1 }; }); // kavşaktan dışa doğru yön
      // iki faz: en büyük yolun ekseninde olanlar (±40°) A, onu kesenler B
      const lead = ap.reduce((a, b) => { const ca = R.ways[a.w], cb = R.ways[b.w], ra = ca.code === 9 ? 3.5 : ca.code, rb = cb.code === 9 ? 3.5 : cb.code; return rb < ra || (rb === ra && cb.width > ca.width) ? b : a; });
      const a0 = Math.atan2(lead.dz, lead.dx);
      let nb = 0; for (const a of ap) { let d = Math.abs(((Math.atan2(a.dz, a.dx) - a0) % Math.PI + Math.PI) % Math.PI); d = Math.min(d, Math.PI - d); a.phase = d < 0.7 ? 0 : 1; nb += a.phase; }
      if (nb === 0 || nb === ap.length) continue;
      // ışık yalnız iki ana yolun kesiştiği yerde: her iki fazda da bir ana yol olmalı (ana yola açılan ara sokakta ışık olmaz, ara sokak yol verir)
      if (!ap.some((a) => a.phase === 0 && major(R.ways[a.w].code)) || !ap.some((a) => a.phase === 1 && major(R.ways[a.w].code))) continue;
      const stop = Math.max(...ap.map((a) => a.hw)) + 4;
      const s: Sig = { node, ap, stop, off: (node.id * 7.31) % 30, cycle: G_A + G_B + 2 * (Y + ALLRED) };
      this.list.push(s); this.byNode.set(node.id, s);
    }
    for (const s of this.list) {
      const inn = s.ap.filter((a) => !(R.ways[a.w].oneway && a.end === 0)), mid = inn.filter((a) => { const w = R.ways[a.w]; return w.len < 26 && this.byNode.has(a.end === 0 ? w.b : w.a); });
      if (mid.length < inn.length) for (const a of mid) a.inner = true;
    }
    // birbirine çok yakın ışıklar (bölünmüş yolun iki şeridi, yan yana iki kavşak) tek kavşak gibi çalışır: aynı anda, aynı eksene yeşil
    { const cell = new Map<string, Sig[]>(); const key = (x: number, z: number) => `${Math.floor(x / 40)},${Math.floor(z / 40)}`;
      for (const s of this.list) { const k = key(s.node.x, s.node.z); let l = cell.get(k); if (!l) cell.set(k, (l = [])); l.push(s); }
      const seen = new Set<Sig>();
      for (const s0 of this.list) {
        if (seen.has(s0)) continue; const grp: Sig[] = [s0], st = [s0]; seen.add(s0);
        while (st.length) { const c = st.pop()!, ci = Math.floor(c.node.x / 40), cj = Math.floor(c.node.z / 40);
          for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) for (const o of cell.get(`${i},${j}`) || []) if (!seen.has(o) && Math.hypot(o.node.x - c.node.x, o.node.z - c.node.z) < 32) { seen.add(o); grp.push(o); st.push(o); } }
        if (grp.length < 2) continue;
        // ortak eksen: gruptaki en büyük yolun doğrultusu
        let lead: Approach = s0.ap[0], lr = 99, lw = 0;
        for (const s of grp) for (const a of s.ap) { const w = R.ways[a.w], r = w.code === 9 ? 3.5 : w.code; if (r < lr || (r === lr && w.width > lw)) { lr = r; lw = w.width; lead = a; } }
        const a0 = Math.atan2(lead.dz, lead.dx);
        for (const s of grp) { s.off = s0.off; const ph = s.ap.map((a) => { let d = Math.abs(((Math.atan2(a.dz, a.dx) - a0) % Math.PI + Math.PI) % Math.PI); d = Math.min(d, Math.PI - d); return (d < 0.7 ? 0 : 1) as 0 | 1; }); if (ph.some((p) => p === 0) && ph.some((p) => p === 1)) s.ap.forEach((a, i) => (a.phase = ph[i])); }
      }
    }
    const mat = new THREE.MeshStandardMaterial({ color: '#30343a', roughness: 0.45, metalness: 0.5 });
    this.poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.1, 3.4, 6).translate(0, 1.7, 0), mat, 600);
    this.heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 1.0, 0.26).translate(0, 3.6, 0), mat, 600);
    this.lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 1800);
    const boya = new THREE.MeshStandardMaterial({ color: '#ecebe4', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 }); roadPatch(boya, true); // yaya geçidi: aşınmış yol boyası
    this.stripes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.03, 1), boya, 4000);
    for (const m of [this.poles, this.heads, this.lamps, this.stripes]) { m.count = 0; m.frustumCulled = false; scene.add(m); }
    this.poles.castShadow = this.heads.castShadow = true; this.stripes.receiveShadow = true;
  }
  /** kavşak node'unda, w yolundan gelen araç için ışık */
  state(nodeId: number, w: number): Light {
    const s = this.byNode.get(nodeId); if (!s) return 'g';
    const a = s.ap.find((q) => q.w === w); if (!a || a.inner) return 'g';
    return this.phaseLight(s, a.phase);
  }
  /** (dx, dz) yönünde kavşağa gelen (tramvay gibi yola bağlı olmayan) araç için ışık */
  stateDir(nodeId: number, dx: number, dz: number): Light {
    const s = this.byNode.get(nodeId); if (!s) return 'g';
    let best = s.ap[0], bd = 1e9; for (const a of s.ap) { const d = a.dx * dx + a.dz * dz; if (d < bd) { bd = d; best = a; } }
    return this.phaseLight(s, best.phase);
  }
  stopDist(nodeId: number) { return this.byNode.get(nodeId)?.stop ?? 0; }
  private phaseLight(s: Sig, ph: 0 | 1): Light {
    const t = (this.t + s.off) % s.cycle;
    const aG = G_A, aY = aG + Y, aR = aY + ALLRED, bG = aR + G_B, bY = bG + Y;
    if (ph === 0) return t < aG ? 'g' : t < aY ? 'y' : 'r';
    return t >= aR && t < bG ? 'g' : t >= bG && t < bY ? 'y' : 'r';
  }
  /** kavşağın yüzeyi: zemin ya da (kavşak köprüdeyse) güverte. y0: kavşağın yüksekliği */
  private surf(x: number, z: number, y0: number) { const g = this.G.H(x, z), d = this.R.deckAt(x, z, y0 + 0.4); return d !== null && d > g - 0.5 ? d + 0.03 : g; }
  private rebuild(px: number, pz: number) {
    this.shown = []; let p = 0, st = 0;
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), E = new THREE.Euler();
    for (const s of this.list) {
      if (Math.hypot(s.node.x - px, s.node.z - pz) > 420) continue;
      for (const a of s.ap) {
        if (p >= 600) break;
        const w = this.R.ways[a.w];
        // tek yönlü ve kavşaktan çıkan yolda ışık yok
        if ((w.oneway && a.end === 0) || a.inner) continue;
        const rx = a.dz, rz = -a.dx; // gelen araca göre sağ taraf
        const yaw = Math.atan2(a.dx, a.dz), at = this.poleAt(s, a), y0 = this.R.yAt(w, a.end === 0 ? 0 : w.cum.length - 1); q.setFromAxisAngle(up, yaw);
        if (at) {
          const [x, z] = at, y = this.surf(x, z, y0); P.set(x, y, z); M.compose(P, q, S);
          this.poles.setMatrixAt(p, M); this.heads.setMatrixAt(p, M);
          for (let j = 0; j < 3; j++) { P.set(x + a.dx * 0.14, y + 3.95 - j * 0.33, z + a.dz * 0.14); M.compose(P, q, S); this.lamps.setMatrixAt(p * 3 + j, M); }
          this.shown.push({ s, a, i: p, x, y, z, on: '' }); p++;
        }
        // durma çizgisi + yaya geçidi: yokuşa ve yan eğime yatar (düz durunca bir ucu asfalta gömülüyor, öbürü havada kalıyordu)
        const lay = (x: number, z: number, wid: number, len: number) => {
          if (st >= 4000) return; const H = (u: number, v: number) => this.surf(x + a.dx * u + rx * v, z + a.dz * u + rz * v, y0), f = H(len / 2, 0), b = H(-len / 2, 0), r = H(0, wid / 2), l = H(0, -wid / 2);
          q.setFromEuler(E.set(-Math.atan2(f - b, len), yaw, Math.atan2(r - l, wid), 'YXZ')); P.set(x, Math.max((f + b + r + l) / 4, H(0, 0)) + 0.035, z); S.set(wid, 1, len); M.compose(P, q, S); this.stripes.setMatrixAt(st++, M);
        };
        const cx = s.node.x + a.dx * s.stop, cz = s.node.z + a.dz * s.stop, zx = s.node.x + a.dx * (s.stop - 2.2), zz = s.node.z + a.dz * (s.stop - 2.2);
        const lineW = (w.oneway ? w.width : a.hw) - 0.3, lc = w.oneway ? 0 : a.hw / 2, n = Math.ceil(lineW / 3.5); // iki yönlüde yalnız gelen şerit
        for (let k = 0; k < n; k++) { const o = lc + ((k + 0.5) / n - 0.5) * lineW; lay(cx + rx * o, cz + rz * o, lineW / n, 0.4); }
        for (let k = -a.hw + 0.5; k < a.hw - 0.3; k += 1.0) lay(zx + rx * k, zz + rz * k, 0.5, 2.6);
        S.set(1, 1, 1);
      }
    }
    this.poles.count = this.heads.count = p; this.lamps.count = p * 3; this.stripes.count = st;
    this.poles.instanceMatrix.needsUpdate = this.heads.instanceMatrix.needsUpdate = this.lamps.instanceMatrix.needsUpdate = this.stripes.instanceMatrix.needsUpdate = true;
  }
  /** (x, z) binanın içinde mi (oradaki binalar henüz yüklenmediyse null) */
  solid: ((x: number, z: number) => boolean | null) | null = null; private later = 0;
  /** ışık direğinin yeri: gelen aracın sağında, durma çizgisinin 1 m ilerisinde, kaldırımda. Orası başka bir yolun (dar açılı kavşak) ya da binanın içiyse biraz geriye, dışarı ya da yolun soluna alınır */
  private poleAt(s: Sig, a: Approach): [number, number] | null {
    if (a.pole !== undefined) return a.pole; let wall: [number, number] | null = null;
    for (const m of [1.1, 0.6, 2, 3.2, -1.1, -0.6, -2, 0.4, -0.4]) for (let d = s.stop - 1; d < s.stop + 10; d += 1.5) {
      const l = m > 0 ? a.hw + m : m - a.hw, x = s.node.x + a.dx * d + a.dz * l, z = s.node.z + a.dz * d - a.dx * l; if (this.R.onRoad(x, z, 0.3, this.G.H(x, z))) continue;
      const b = this.solid ? this.solid(x, z) : false; if (b === null) { if (Math.hypot(x - this.px, z - this.pz) < 140) this.later = 1; return [x, z]; } // yer kesinleşmedi: binalar yüklenince yeniden bakılır
      if (!b) return (a.pole = [x, z]); wall = wall || [x, z];
    }
    return (a.pole = wall);
  }
  /** (x, z) çevresindeki ışık direkleri (sağlam engel) */
  query(x: number, z: number, out: PropHit[]) { for (const q of this.shown) if (Math.abs(q.x - x) < 7 && Math.abs(q.z - z) < 7) out.push({ x: q.x, y: q.y, z: q.z, r: 0.12, solid: true, slow: 0, dmg: 0 }); }
  update(dt: number, car: { x: number; z: number }) {
    this.t += dt;
    if (this.later) this.later += dt; if (this.later > 2.5 || Math.hypot(car.x - this.px, car.z - this.pz) > 80) { this.later = 0; this.px = car.x; this.pz = car.z; this.rebuild(car.x, car.z); }
    let n = 0;
    for (const q of this.shown) { const L = this.phaseLight(q.s, q.a.phase); if (L === q.on) continue; q.on = L; n++; LIGHTS.forEach((k, j) => this.lamps.setColorAt(q.i * 3 + j, k === L ? ON[k] : OFF)); }
    if (n && this.lamps.instanceColor) this.lamps.instanceColor.needsUpdate = true;
  }
}
