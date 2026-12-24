// Yerinde duran insanlar: satıcı, oltacı, çay bahçesinde ve bankta oturan, durakta bekleyen.
// Dünya parçaları yalnız "burada biri var" der (figures); yakındakiler canlı kişi olur: çalışır, konuşur, etrafına bakar.
import { Crowd, Actor, MASK, HOLD, type Role } from './crowd';

/** pose: sit bank/iskemle · table masada · vendor tezgâhta · fish oltacı · stand ayakta. seat: oturağın yüksekliği. key: her seferinde aynı kişi olsun diye */
export interface Spot { x: number; y: number; z: number; yaw: number; pose: 'sit' | 'table' | 'vendor' | 'fish' | 'stand'; seat?: number; key: number; role?: Role | 'adult'; open?: boolean }
/** sabit yerler (dünya kurulurken eklenir) */
export const figures: Spot[] = [];
const hash = (n: number) => { const v = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); };
const seeded = (s: number) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
interface Live { s: Spot; a: Actor; t: number; gl: number; seen: number; busy: boolean }

export class Spots {
  /** deneme için */ readonly figures = figures;
  private live = new Map<number, Live>(); private t = 0; private n = 0; private near: Spot[] = [];
  /** konumu değişebilen yerler (sokak mobilyası, rıhtım bankları) */
  sources: ((x: number, z: number, r: number, out: Spot[]) => void)[] = [];
  /** (x, z) binanın içinde mi (binalar yüklenmediyse null): duvarın içinde kalan yere kimse konmaz */
  solid: ((x: number, z: number) => boolean | null) | null = null; private walled = new Map<number, boolean>();
  private inWall(s: Spot) { let w = this.walled.get(s.key); if (w === undefined && this.solid) { const b = this.solid(s.x, s.z); if (b !== null) this.walled.set(s.key, (w = b)); } return !!w; }
  constructor(private F: Crowd, private max: number, private radius: number) {}
  /** dens: saate göre kalabalık 0-1. Kişileri out'a ekler */
  update(dt: number, px: number, pz: number, car: { x: number; z: number; speed: number }, dens: number, rain: number, out: Actor[]) {
    const F = this.F; if (!F.ready || F.loaded < Math.min(5, F.avs.length)) return; this.t -= dt;
    if (this.t <= 0) {
      this.t = 0.5; this.n++; const c: Spot[] = [], R = this.radius; for (const s of figures) if (Math.abs(s.x - px) < R && Math.abs(s.z - pz) < R) c.push(s); for (const f of this.sources) f(px, pz, R, c);
      const ok = c.filter((s) => hash(s.key + 7) < 0.25 + 0.75 * dens && !(rain > 0.25 && s.open) && !this.inWall(s)); for (const s of ok) (s as Spot & { d: number }).d = Math.hypot(s.x - px, s.z - pz); ok.sort((a, b) => (a as Spot & { d: number }).d - (b as Spot & { d: number }).d); this.near = ok.slice(0, this.max).filter((s) => (s as Spot & { d: number }).d < R);
      for (const s of this.near) { const L = this.live.get(s.key); if (L) { L.s = s; L.seen = this.n; } else { const a = this.birth(s); if (a) this.live.set(s.key, { s, a, t: 3 + Math.random() * 8, gl: Math.random() * 3, seen: this.n, busy: false }); } }
      for (const [k, L] of this.live) if (L.seen < this.n - 2) this.live.delete(k);
    }
    for (const L of this.live.values()) {
      const { s, a } = L; if (L.seen < this.n) continue; L.t -= dt; L.gl -= dt; a.v = 0; a.x = s.x; a.z = s.z; a.yaw = s.yaw; a.y = s.y + (s.pose === 'sit' || s.pose === 'table' ? Math.max(-0.03, (s.seat ?? 0.46) - 0.465 * a.sc) : 0); a.lift = a.y - s.y;
      if (L.t <= 0) { L.t = 6 + Math.random() * 14; this.next(L); }
      if (L.gl <= 0) { L.gl = 1.5 + Math.random() * 4; const dx = car.x - a.x, dz = car.z - a.z, d = Math.hypot(dx, dz); let ly = (Math.random() - 0.5) * 1.5; if (d < 16 && car.speed > 3 && Math.random() < 0.7) { const q = Math.atan2(dx, dz) - a.yaw; ly = Math.atan2(Math.sin(q), Math.cos(q)); if (Math.abs(ly) > 1.9) ly = 0; } a.lyT = L.busy ? 0 : Math.max(-1.2, Math.min(1.2, ly)); a.lpT = s.pose === 'fish' ? 0.15 : 0; }
      F.tick(a, dt); out.push(a);
    }
  }
  /** (x, z) yanındaki duran kişiler: yürüyenler çarpmadan geçsin */
  near2(x: number, z: number, out: { x: number; z: number; r: number }[]) { for (const L of this.live.values()) if (Math.abs(L.s.x - x) < 4.5 && Math.abs(L.s.z - z) < 4.5) out.push({ x: L.s.x, z: L.s.z, r: 0.22 }); }
  private birth(s: Spot): Actor | null {
    const r = seeded(Math.floor(hash(s.key) * 1e9)), F = this.F; let a = F.make(s.role || (s.pose === 'vendor' || s.pose === 'fish' ? (r() < (s.pose === 'fish' ? 0.96 : 0.8) ? 'm' : 'f') : 'adult'), r); if (!a) return null; for (let k = 0; k < 4 && s.pose !== 'sit' && s.pose !== 'stand' && a.av.w < 0.65; k++) a = F.make(s.role || 'm', r) || a; /* satıcı: gündelik giyimli */ const T = r() * 12; a.wl = 0; a.v = 0;
    if (s.pose === 'sit') F.play(a, r() < 0.5 ? 'sit0' : 'sit1', 0, 0, 0, false, T); else if (s.pose === 'table') F.play(a, 'sitT', 0, 0, 0, false, T); else if (s.pose === 'vendor') F.play(a, 'work', 0, 0, 0, false, T * 0.6);
    else if (s.pose === 'fish') { F.play(a, 'idle0', 0, 0, 0, false, T * 0.7); F.gesture(a, 'text', MASK.both, 5, -5, 5 + T * 0.5); a.wo = 1; a.hold |= HOLD.rod; } else F.idle(a, 0, r);
    return a;
  }
  /** iş değiştir: satıcı çalışır, müşteri bekler, konuşur; bekleyen telefona bakar */
  private next(L: Live) {
    const F = this.F, { s, a } = L, r = Math.random(); L.busy = false; if (s.pose === 'vendor') { if (r < 0.5) { F.play(a, 'work', 0.7); L.busy = true; } else if (r < 0.7) F.play(a, 'talk0', 0.7, 0, 0, false, Math.random() * 12); else F.idle(a, 0.7); }
    else if (s.pose === 'sit') F.play(a, r < 0.5 ? 'sit0' : 'sit1', 1, 0, 0, false, Math.random() * 15);
    else if (s.pose === 'stand') { a.hold &= ~HOLD.phone; if (r < 0.3) { F.play(a, 'text', 0.7, 0, -5); a.hold |= HOLD.phone; L.t = 14; L.busy = true; } else F.idle(a, 0.7); }
  }
}
