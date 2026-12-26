// Yollar: yol ağı verisi, şerit çizgileri ve köprü güverteleri. Zemindeki asfalt ve kaldırım burada çizilmez; zemin dokusuna boyanır (roadpaint.ts).
// Ayrıca yol ağı (kavşaklar) ve "bu noktada hangi yol var" araması.
import * as THREE from 'three';
import { bend, refine } from './bend';
import { Packer } from './pack';
import { packed } from './packed';
import { roadPatch, type Ground } from './ground';
import type { WallSet } from '../game/car';
import { pbr, Y } from './yuzey';

/** bridge: yüzeyi zeminden bağımsız, kendi yüksekliğinde (ys) çizilen yol; solid: bunun altı dolu olanı (yamaçta yan yana farklı yükseklikte giden otoyol şeridi, kavşak kolu; tools/roadsteps.mjs).
 *  lanes: haritadaki şerit sayısı; nl, lw: bir gidiş yönündeki şerit sayısı ve genişliği; park: kenarına araç park edilen yol (0 yok, 1 sağ, 2 iki yan). Boyanan çizgiler ve araçlar aynı düzeni kullanır */
export interface Way { i: number; code: number; width: number; lanes: number; nl: number; lw: number; park: 0 | 1 | 2; oneway: boolean; bridge: boolean; solid: boolean; /** köprünün hazır modelle kaplı kesimi [baş m, son m] (tools/kopru.mjs): tabliye, korkuluk ve ayak modelden gelir, burada yalnız asfalt ve çizgiler çizilir */ model: [number, number] | null; pts: Float32Array; ys: Float32Array | null; hw: Float32Array | null; /** en dar yerinin yarı genişliği */ mh: number; /** iki arabanın yan yana geçemediği çift yönlü sokak */ alley: boolean; len: number; cum: Float32Array; /** her noktada yolun sağına bakan birim vektör (köşede iki parçanın ortalaması) */ nv: Float32Array; /** haritadaki yolun ortası (kalıcı anahtar: explore.ts) */ mid: [number, number]; name?: string; a: number; b: number }
export interface Node { id: number; x: number; z: number; ways: { w: number; end: 0 | 1 }[] }

/** park şeridinin genişliği */
export const PARKW = 2.1;
/** güvertenin yanında sayılan pay (deckAt) */
const SIDE = 2, unit = (v: number) => Math.max(0, Math.min(1, v));
export const DRIVE = new Set([1, 2, 3, 4, 5, 6, 7, 9]); // servis yolları (8) haritada var ama trafik yok

export class Roads {
  ways: Way[] = [];
  nodes: Node[] = [];
  private grid = new Map<number, number[]>(); // 40 m hücre -> [way, seg, way, seg, ...] (parçanın ortasına göre)
  private half = 0; // en uzun parçanın yarısı: aranan yarıçapa bu kadar eklenir
  readonly CELL = 40;
  readonly group = new THREE.Group();
  readonly asphalt: THREE.MeshStandardMaterial;
  private chunks: { mesh: THREE.Group; cx: number; cz: number }[] = [];
  names: Record<string, string>;
  lamps: number[][]; private duvar: number[];

  constructor(data: { ways: (number | number[])[][]; names: Record<string, string>; lamps: number[][]; /** köprü modellerindeki bariyerler: [x0, z0, x1, z1, alt y, üst y]… */ duvar?: number[] }, private G: Ground, private noMark: (x: number, z: number) => boolean = () => false) {
    this.names = data.names; this.lamps = data.lamps; this.duvar = data.duvar || [];
    const nodeKey = new Map<string, number>();
    const nodeOf = (x: number, z: number) => {
      const k = `${Math.round(x * 2)},${Math.round(z * 2)}`;
      let id = nodeKey.get(k);
      if (id === undefined) { id = this.nodes.length; nodeKey.set(k, id); this.nodes.push({ id, x, z, ways: [] }); }
      return id;
    };
    data.ways.forEach((w, i) => {
      const raw = w[5] as number[], fork = w[9] as number[] | undefined; let arr = raw, hw = (w[7] || null) as number[] | null;
      if (w[4] !== 1) ({ pts: arr, hw } = refine(raw, hw));
      const run = (P: Float32Array) => { const c = new Float32Array(P.length / 2); for (let k = 1; k < c.length; k++) c[k] = c[k - 1] + Math.hypot(P[2 * k] - P[2 * k - 2], P[2 * k + 1] - P[2 * k - 1]); return c; };
      let pts = new Float32Array(arr), cum = run(pts); const n = pts.length / 2, half = cum[n - 1] / 2; let h = 0; while (h < n - 2 && cum[h + 1] < half) h++;
      const ht = (half - cum[h]) / (cum[h + 1] - cum[h] || 1), mid: [number, number] = [pts[2 * h] + (pts[2 * h + 2] - pts[2 * h]) * ht, pts[2 * h + 1] + (pts[2 * h + 3] - pts[2 * h + 1]) * ht];
      if (fork) { pts = new Float32Array(bend(arr, fork[0], fork[1])); cum = run(pts); } // çatalda uçları yana kayan yol (bend.ts)
      const code = w[0] as number, width = w[1] as number, lanes = w[2] as number, oneway = w[3] === 1, side = oneway ? width : width / 2, fit = Math.max(1, Math.min(oneway ? lanes : lanes >> 1, Math.floor(side / 2.6)));
      const park = w[4] === 1 || code < 4 || code > 6 || cum[n - 1] < 30 ? 0 : (oneway ? width >= 8 : width >= 10) ? 2 : oneway && width >= 6 ? 1 : 0;
      const nl = park ? 1 : fit, way: Way = { i, code, width, lanes, nl, lw: side / nl, park, oneway, bridge: w[4] === 1, solid: w[8] === 1, model: Array.isArray(w[10]) ? w[10] as [number, number] : null, pts, ys: w[6] ? new Float32Array(w[6] as number[]) : null, hw: hw && new Float32Array(hw), mh: hw ? Math.min(...hw) : width / 2, alley: !!hw && !oneway && Math.min(...hw) < 1.85, len: cum[n - 1], cum, nv: new Float32Array(2 * n), mid, name: data.names[i], a: 0, b: 0 };
      for (let k = 0; k < n; k++) { const i = Math.max(0, k - 1), j = Math.min(n - 1, k + 1), dx = pts[2 * j] - pts[2 * i], dz = pts[2 * j + 1] - pts[2 * i + 1], l = Math.hypot(dx, dz) || 1; way.nv[2 * k] = -dz / l; way.nv[2 * k + 1] = dx / l; }
      way.a = nodeOf(raw[0], raw[1]); way.b = nodeOf(raw[raw.length - 2], raw[raw.length - 1]);
      this.nodes[way.a].ways.push({ w: i, end: 0 }); this.nodes[way.b].ways.push({ w: i, end: 1 });
      this.ways.push(way);
      for (let k = 0; k < n - 1; k++) {
        const mx = (pts[2 * k] + pts[2 * k + 2]) / 2, mz = (pts[2 * k + 1] + pts[2 * k + 3]) / 2; this.half = Math.max(this.half, (cum[k + 1] - cum[k]) / 2);
        const c = this.cellKey(mx, mz); let l = this.grid.get(c); if (!l) this.grid.set(c, (l = [])); l.push(i, k);
      }
    });
    // uç uca eklenen iki yolun birleştiği yerde yan vektör ortak olur: şerit çizgisi, güverte kenarı ve korkuluk kırılmadan sürer
    for (const nd of this.nodes) {
      const E = nd.ways.filter((r) => this.ways[r.w].code !== 7 && this.ways[r.w].code !== 8).map((r) => ({ w: this.ways[r.w], e: r.end, d: this.edge(this.ways[r.w], r.end) })); if (E.length < 2) continue;
      const mate = (a: (typeof E)[0]) => { let b: (typeof E)[0] | null = null, m = -0.9; for (const q of E) if (q !== a && q.w !== a.w) { const c = q.d[0] * a.d[0] + q.d[1] * a.d[1]; if (c < m) { m = c; b = q; } } return b; };
      for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
        const a = E[i], b = E[j]; if (mate(a) !== b || mate(b) !== a) continue; const tx = b.d[0] - a.d[0], tz = b.d[1] - a.d[1], l = Math.hypot(tx, tz) || 1; // a'dan b'ye gidiş yönü
        for (const [q, sg] of [[a, a.e === 1 ? 1 : -1], [b, b.e === 0 ? 1 : -1]] as [(typeof E)[0], number][]) { const k = q.e === 0 ? 0 : q.w.nv.length - 2; q.w.nv[k] = (-tz / l) * sg; q.w.nv[k + 1] = (tx / l) * sg; }
      }
    }
    this.indexDecks();
    this.asphalt = new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    this.buildMeshes();
  }
  private cellKey(x: number, z: number) { return Math.floor(x / this.CELL) * 100003 + Math.floor(z / this.CELL); }
  /** yolun k. noktasındaki yarı genişlik (daralan sokaklarda yerel) */
  halfAt(w: Way, k: number, t = 0) { return w.hw ? w.hw[k] + (w.hw[Math.min(k + 1, w.hw.length - 1)] - w.hw[k]) * t : w.width / 2; }
  /** yolun ucundaki parçanın kavşaktan dışarı yönü */
  private edge(w: Way, end: 0 | 1): [number, number] { const P = w.pts, n = P.length, a = end === 0 ? 0 : n - 2, b = end === 0 ? 2 : n - 4, dx = P[b] - P[a], dz = P[b + 1] - P[a + 1], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; }
  /** yolun bir ucundan (0 baş, 1 son) dışarı doğru yön: ilk ~8 m'nin doğrultusu */
  dirAt(w: Way, end: 0 | 1): [number, number] {
    const n = w.pts.length / 2, step = end === 0 ? 1 : -1; let k = end === 0 ? 0 : n - 1; const x0 = w.pts[2 * k], z0 = w.pts[2 * k + 1]; let dx = 0, dz = 0;
    while (k + step >= 0 && k + step < n && Math.hypot(dx, dz) < 8) { k += step; dx = w.pts[2 * k] - x0; dz = w.pts[2 * k + 1] - z0; }
    const l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l];
  }
  /** yolun k. noktasındaki yükseklik */
  yAt(w: Way, k: number) { return w.ys ? w.ys[k] : this.G.H(w.pts[2 * k], w.pts[2 * k + 1]); }

  /** (x,z) çevresindeki en yakın yol parçası. maxD içinde yoksa null. yRef verilirse köprü/alt yol ayrımı yapar. */
  nearest(x: number, z: number, maxD = 20, filter?: (w: Way) => boolean, yRef?: number) {
    let best: { w: Way; k: number; t: number; d: number; px: number; pz: number; y: number; dx: number; dz: number } | null = null;
    const C = this.CELL, R = maxD + this.half, i1 = Math.floor((x + R) / C), j0 = Math.floor((z - R) / C), j1 = Math.floor((z + R) / C);
    for (let a = Math.floor((x - R) / C); a <= i1; a++) for (let b = j0; b <= j1; b++) {
      const l = this.grid.get(a * 100003 + b); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) {
        const w = this.ways[l[q]], k = l[q + 1]; if (filter && !filter(w)) continue;
        const ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2] - ax, bz = w.pts[2 * k + 3] - az;
        const L2 = bx * bx + bz * bz || 1e-6; const t = Math.max(0, Math.min(1, ((x - ax) * bx + (z - az) * bz) / L2));
        const px = ax + bx * t, pz = az + bz * t; let d = Math.sqrt((x - px) ** 2 + (z - pz) ** 2), y = 0;
        if (d >= maxD || (best && d >= best.d)) continue; // önce yatay uzaklık: yükseklik yalnız aday olan parçada hesaplanır
        if (yRef !== undefined) { y = this.yAt(w, k) * (1 - t) + this.yAt(w, k + 1) * t; const dy = Math.abs(y - yRef); if (dy > 4) continue; d += dy * 0.5; if (d >= maxD || (best && d >= best.d)) continue; }
        const L = Math.sqrt(L2); best = { w, k, t, d, px, pz, y, dx: bx / L, dz: bz / L };
      }
    }
    if (best && yRef === undefined) best.y = this.yAt(best.w, best.k) * (1 - best.t) + this.yAt(best.w, best.k + 1) * best.t;
    return best;
  }
  /** (x, z)'nin r metre çevresinden geçen yollar */
  waysNear(x: number, z: number, r: number): Way[] {
    const S = new Set<number>(), C = this.CELL, R = r + this.half, i1 = Math.floor((x + R) / C), j0 = Math.floor((z - R) / C), j1 = Math.floor((z + R) / C);
    for (let a = Math.floor((x - R) / C); a <= i1; a++) for (let b = j0; b <= j1; b++) { const l = this.grid.get(a * 100003 + b); if (l) for (let q = 0; q < l.length; q += 2) S.add(l[q]); } return [...S].map((i) => this.ways[i]);
  }
  /** yol üstünde bir nokta: s yol boyunca (dir -1 ise sondan başa), lat merkez çizgisinden sağa. dx, dz: gidiş yönü; up: köprüde o yöndeki eğim */
  pose(w: Way, s: number, dir: 1 | -1, lat: number) {
    const ss = dir === 1 ? s : w.len - s, cum = w.cum; let lo = 0, hi = cum.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cum[m] <= ss) lo = m; else hi = m - 1; } const k = Math.min(lo, cum.length - 2);
    const t = Math.max(0, Math.min(1, (ss - cum[k]) / (cum[k + 1] - cum[k] || 1)));
    const ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2], bz = w.pts[2 * k + 3];
    let dx = (bx - ax) * dir, dz = (bz - az) * dir; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    if (w.hw) { const h = this.halfAt(w, k, t), full = w.width / 2; lat = Math.sign(lat) * (Math.abs(lat) <= full ? Math.min(Math.abs(lat) * (h / full), Math.max(0, h - 1.05)) : Math.max(0.3, h - 0.5)); } // dar sokak: şerit ve yaya içeride kalsın, araç duvara sürtmesin
    const sd = lat * dir, N = w.nv, x = ax + (bx - ax) * t + (N[2 * k] + (N[2 * k + 2] - N[2 * k]) * t) * sd, z = az + (bz - az) * t + (N[2 * k + 1] + (N[2 * k + 3] - N[2 * k + 1]) * t) * sd; // köşelerde yan vektör yumuşak döner: araç şerit çizgisi gibi kıvrılır, sıçramaz
    return { x, y: w.ys ? w.ys[k] * (1 - t) + w.ys[k + 1] * t : this.G.H(x, z), z, dx, dz, up: w.ys ? ((w.ys[k + 1] - w.ys[k]) / (cum[k + 1] - cum[k] || 1)) * dir : 0 };
  }
  private ringL: Way[][] | null = null;
  /** dönel kavşakların halkaları: tek yönlü kısa yollardan oluşan, sola dönen, yuvarlak ve küçük döngüler */
  get rings(): Way[][] {
    if (this.ringL) return this.ringL; const out: Way[][] = (this.ringL = []), seen = new Set<Way>(), small = (w: Way) => w.oneway && !w.bridge && w.code <= 6 && w.len < 90;
    const round = (L: Way[]) => { let s = 0, l = 0; const P: number[] = []; for (const w of L) { l += w.len; for (let k = 0; k < w.pts.length - 2; k += 2) P.push(w.pts[k], w.pts[k + 1]); } for (let k = 0; k < P.length; k += 2) { const j = (k + 2) % P.length; s += P[k] * P[j + 1] - P[j] * P[k + 1]; } return (-2 * Math.PI * s) / (l * l); }; // 1 = çember (sola dönen artı)
    for (const w0 of this.ways) {
      if (seen.has(w0) || !small(w0)) continue; let best: Way[] | null = null, br = 0.8;
      const go = (L: Way[], len: number) => { for (const r of this.nodes[L[L.length - 1].b].ways) { const w = this.ways[r.w]; if (r.end !== 0 || !small(w)) continue; if (w === w0) { const q = round(L); if (q > br) { br = q; best = L; } } else if (len + w.len < 170 && L.length < 12 && !L.includes(w)) go([...L, w], len + w.len); } };
      go([w0], w0.len); if (best) { out.push(best); for (const w of best as Way[]) seen.add(w); }
    }
    return out;
  }
  /** q. şeridin (0 en sağdaki) ortasının merkez çizgisinden sağa uzaklığı; park eden araçların yanından açık geçer */
  laneAt(w: Way, q: number) {
    if (w.nl > 1) return w.width / 2 - (Math.min(q, w.nl - 1) + 0.5) * w.lw;
    return w.oneway ? (w.park === 1 ? -PARKW / 2 : 0) : Math.min(w.width / 4, w.park ? w.width / 2 - 3.2 : 2.2);
  }
  /** köprü parçaları, 20 m'lik hücrelerde: [yol, parça, …] (aynı yolun parçaları art arda) */
  private decks = new Map<number, number[]>();
  private indexDecks() {
    for (const w of this.ways) if (w.bridge) for (let k = 0, m = w.width / 2 + SIDE; k < w.pts.length / 2 - 1; k++) {
      const ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2], bz = w.pts[2 * k + 3];
      for (let i = Math.floor((Math.min(ax, bx) - m) / 20); i <= Math.floor((Math.max(ax, bx) + m) / 20); i++) for (let j = Math.floor((Math.min(az, bz) - m) / 20); j <= Math.floor((Math.max(az, bz) + m) / 20); j++) { const c = i * 100003 + j; let l = this.decks.get(c); if (!l) this.decks.set(c, (l = [])); l.push(w.i, k); }
    }
  }
  /** (x, z)'de, yRef yüksekliğindeki tekerleğin basacağı güverte: üst üste gelen kolların en yükseği. 0,75 m'den yukarıdakine çıkılamaz (köprünün altından geçen araba yukarı sıçramasın); basacak başka yer yoksa altı dolu yol sayılır (içinden geçilemez).
   *  Güvertenin yanındaki 2 m ve ucundan sonraki 2,5 m, aşağıdaki yüzeye (yandaki kol ya da zemin) inen rampadır: yandan ayrılan ya da katılan araba basamaktan düşmez. Ucun ötesinde aşağısı boşsa güverte düz sürer (iki yolun ek yerindeki aralık). Yoksa null */
  deckAt(x: number, z: number, yRef: number): number | null {
    const l = this.decks.get(Math.floor(x / 20) * 100003 + Math.floor(z / 20)); if (!l) return null;
    let y = null as number | null, high = null as number | null, m = 0, id = -1, d = 0, h = 0, hw = 0, over = 0, solid = false; const E = this.edgeQ;
    const take = () => {
      if (id < 0 || h > 1e8) return; if (over > 0.3 || d > hw) { if (m < 24) { E[m++] = h; E[m++] = Math.sqrt(Math.max(0, d * d - over * over)) - hw; E[m++] = over > 0.3 ? over : 0; } return; } // kenar payında ya da ucun ötesinde: ikinci adımda
      if (h <= yRef + 0.75) y = y === null ? h : Math.max(y, h); else if (solid) high = high === null ? h : Math.min(high, h);
    };
    for (let q = 0; q < l.length; q += 2) {
      const w = this.ways[l[q]], k = l[q + 1]; if (w.i !== id) { take(); id = w.i; hw = w.width / 2; d = hw + SIDE; h = 1e9; solid = w.solid; over = 0; }
      const ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2] - ax, bz = w.pts[2 * k + 3] - az, L = Math.sqrt(bx * bx + bz * bz) || 1e-3, s = ((x - ax) * bx + (z - az) * bz) / L, t = Math.max(0, Math.min(1, s / L)), e = Math.sqrt((x - ax - bx * t) ** 2 + (z - az - bz * t) ** 2);
      if (e < d) { d = e; h = this.yAt(w, k) * (1 - t) + this.yAt(w, k + 1) * t; over = k === 0 && s < 0 ? -s : k === w.pts.length / 2 - 2 && s > L ? s - L : 0; }
    }
    take(); if (!m) return y ?? high;
    const g = y ?? this.G.H(x, z); let out = y;
    for (let q = 0; q < m; q += 3) {
      const h = E[q], e = E[q + 1], o = E[q + 2], up = h - g; if (y !== null && (o || up < 0)) continue; let f = 1;
      if (e > 0) { if (up < 0) f = 1 - unit(e / 1.2); else { const deck = 1 - unit((e - 0.8) / 1.2), land = up < 0.75 ? 1 - unit(e / 0.8) : 0; f = land + (deck - land) * unit(((yRef - g) / up - 0.3) / 0.4); } } // güvertedeki araba korkuluk hizasına (0,8 m) kadar güvertede kalır; aşağıdan gelen son 0,8 m'de çıkar
      if (o) { const far = unit((Math.abs(up) - 1.2) / 0.4); if (o > 2.5 + 4 * far) continue; f *= 1 - (o / 2.5) * (1 - far); }
      const v = g + up * f; if (f > 0 && v <= yRef + 0.75) out = out === null ? v : Math.max(out, v);
    }
    return out ?? high;
  }
  private edgeQ = new Float64Array(24);
  /** (x, z)'yi gören yollar: f her yol için (yol, merkez çizgisine uzaklık, yükseklik) ve "yolun ucunun ötesinde mi" ile çağrılır; true dönerse arama biter */
  private around(x: number, z: number, maxD: number, f: (w: Way, d: number, y: number, end: boolean) => boolean | void): boolean {
    const C = this.CELL, R = maxD + this.half, m2 = maxD * maxD, i1 = Math.floor((x + R) / C), j0 = Math.floor((z - R) / C), j1 = Math.floor((z + R) / C);
    for (let a = Math.floor((x - R) / C); a <= i1; a++) for (let b = j0; b <= j1; b++) {
      const l = this.grid.get(a * 100003 + b); if (!l) continue;
      for (let q = 0; q < l.length; q += 2) {
        const w = this.ways[l[q]], k = l[q + 1], ax = w.pts[2 * k], az = w.pts[2 * k + 1], bx = w.pts[2 * k + 2] - ax, bz = w.pts[2 * k + 3] - az, t = Math.max(0, Math.min(1, ((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz || 1e-6))), d2 = (x - ax - bx * t) ** 2 + (z - az - bz * t) ** 2;
        if (d2 < m2 && f(w, Math.sqrt(d2), this.yAt(w, k) * (1 - t) + this.yAt(w, k + 1) * t, (k === 0 && t === 0) || (t === 1 && 2 * k + 4 === w.pts.length))) return true;
      }
    }
    return false;
  }
  /** (x, z) bir araç yolunun içinde mi (kenarından margin m dışarısı da sayılır; y yüksekliğindeki yollar) ya da tramvay yatağında mı */
  onRoad(x: number, z: number, margin: number, y: number): boolean { return this.noMark(x, z) || this.around(x, z, 16, (w, d, h) => w.code !== 8 && w.code !== 7 && d < w.width / 2 + margin && Math.abs(h - y) < 2.5); }
  /** (x, z)'nin üstünden geçen en alçak köprü güvertesi (kenarından `margin` m dışarısı da sayılır); yoksa null */
  deckOver(x: number, z: number, margin = 0): number | null {
    let y: number | null = null; this.around(x, z, 16, (w, d, h) => { if (w.bridge && !w.solid && d < w.width / 2 + margin && (y === null || h < y)) y = h; }); return y;
  }
  /** köprü korkulukları (çarpışma için): lo güvertenin altı, hi korkuluğun üstü */
  rails: WallSet = { s: new Float32Array(0) };

  // ---------- görünüm ----------
  private buildMeshes() {
    const CH = 500; const buckets = new Map<string, { road: Packer; mark: Packer; deck: Packer }>();
    const bucket = (x: number, z: number) => { const k = `${Math.floor(x / CH)},${Math.floor(z / CH)}`; let b = buckets.get(k); if (!b) buckets.set(k, (b = { road: new Packer(), mark: new Packer(), deck: new Packer() })); return b; };
    const markC = new THREE.Color('#f2ead8'), deckC = new THREE.Color('#8f877b'), railC = new THREE.Color('#a8a297');
    const quad = (m: Packer, a: number[], b: number[], c: number[], d: number[], cc: THREE.Color) => m.quad(b, d, c, a, cc.r, cc.g, cc.b); // a b sol-sağ (başlangıç), c d sol-sağ (bitiş)
    // bir yolu (offset, genişlik) şeridi olarak döşe; s0..s1 metre aralığı
    const strip = (w: Way, off: number, wid: number, lift: number, cc: THREE.Color, target: 'road' | 'mark' | 'deck', s0 = 0, s1 = Infinity, dash = 0, rel = 0) => {
      const full = w.width / 2;
      const n = w.pts.length / 2; const P = w.pts;
      const side = (k: number) => [w.nv[2 * k], w.nv[2 * k + 1]];
      for (let k = 0; k < n - 1; k++) {
        const sa = w.cum[k], sb = w.cum[k + 1]; if (sb < s0 || sa > s1) continue;
        if (dash > 0 && Math.floor((sa + sb) / 2 / dash) % 2 === 1) continue;
        const ta = Math.max(0, (s0 - sa) / (sb - sa || 1)), tb = Math.min(1, (s1 - sa) / (sb - sa || 1));
        const pa = [P[2 * k] + (P[2 * k + 2] - P[2 * k]) * ta, P[2 * k + 1] + (P[2 * k + 3] - P[2 * k + 1]) * ta];
        const pb = [P[2 * k] + (P[2 * k + 2] - P[2 * k]) * tb, P[2 * k + 1] + (P[2 * k + 3] - P[2 * k + 1]) * tb];
        const na = side(k), nb = side(k + 1); if (target === 'mark' && !w.bridge && this.noMark((pa[0] + pb[0]) / 2 + na[0] * off, (pa[1] + pb[1]) / 2 + na[1] * off)) continue; // tramvay yatağının üstüne çizgi çizilmez
        const ya = w.ys ? this.yAt(w, k) * (1 - ta) + this.yAt(w, k + 1) * ta : null, yb = w.ys ? this.yAt(w, k) * (1 - tb) + this.yAt(w, k + 1) * tb : null;
        const pt = (p: number[], nn: number[], o: number, yy: number | null) => { const x = p[0] + nn[0] * o, z = p[1] + nn[1] * o; return [x, (yy ?? this.G.H(x, z)) + lift, z]; };
        const b = bucket(pa[0], pa[1]);
        // yerel yarı genişlik (binalar arasında daralan sokak): rel 1 = orantılı, rel 2 = yol kenarına göre
        let oa = off, ob = off, wa = wid, wb = wid;
        if (w.hw && rel) {
          const ha = w.hw[k] + (w.hw[k + 1] - w.hw[k]) * ta, hb = w.hw[k] + (w.hw[k + 1] - w.hw[k]) * tb;
          if (rel === 1) { oa *= ha / full; ob *= hb / full; wa *= ha / full; wb *= hb / full; }
          else { if (Math.min(ha, hb) < full - 0.3) continue; }
        }
        quad(b[target], pt(pa, na, oa - wa / 2, ya), pt(pa, na, oa + wa / 2, ya), pt(pb, nb, ob - wb / 2, yb), pt(pb, nb, ob + wb / 2, yb), cc);
      }
    };
    // kavşak payı: çizgiler, yolu kesen (aynı doğrultuda devam etmeyen) başka bir araç yolunun kenarında biter.
    // Yaya sokağı ve servis yolu çizgiyi kesmez; iki parçanın uç uca eklendiği yerde de kesilmez.
    const nodeR = (w: Way, end: 0 | 1) => {
      const [ux, uz] = this.dirAt(w, end); let r = 0;
      for (const o of this.nodes[end === 0 ? w.a : w.b].ways) { const q = this.ways[o.w]; if (q === w || q.code === 7 || q.code === 8) continue; const [vx, vz] = this.dirAt(q, o.end); if (ux * vx + uz * vz < -0.9) continue; r = Math.max(r, q.width / 2 + (q.code <= 4 || q.code === 9 ? 3.5 : 1.8)); }
      return r;
    };
    const asph = new THREE.Color('#56575c');
    for (const w of this.ways) {
      const hw = w.width / 2;
      // köprü: güverte, korkuluk ve asfalt geometri olarak (zemindeki yollar zemin dokusuna boyanır: roadpaint.ts)
      if (w.bridge) {
        const M = w.model; if (!M) strip(w, 0, w.width + 1.6, 0.02, deckC, 'deck'); else { if (M[0] > 0.4) strip(w, 0, w.width + 1.6, 0.02, deckC, 'deck', 0, M[0]); if (w.len - M[1] > 0.4) strip(w, 0, w.width + 1.6, 0.02, deckC, 'deck', M[1], w.len); }
        this.bridgeSides(w, bucket, railC, asph);
        strip(w, 0, w.width, 0.06, asph, 'road');
      }
      if (w.code > 6 && w.code !== 9) continue;
      const s0 = nodeR(w, 0), s1 = w.len - nodeR(w, 1); if (s1 - s0 < 4) continue;
      const l = w.bridge ? 0.09 : 0.06;
      // orta çizgi: çift yönlü caddelerde düz, sokaklarda kesikli
      if (!w.oneway && w.lanes >= 2 && w.width >= 5.5) strip(w, 0, 0.16, l, markC, 'mark', s0, s1, w.code <= 3 ? 0 : 4, 1);
      // kenar çizgileri: ana yollarda
      if (w.code <= 3) { strip(w, -(hw - 0.3), 0.14, l, markC, 'mark', s0, s1, 0, 2); strip(w, hw - 0.3, 0.14, l, markC, 'mark', s0, s1, 0, 2); }
      // şerit çizgileri: kesikli. Kenarına park edilen yolda onun yerine park şeridinin ince çizgisi
      for (let q = 1; q < w.nl; q++) for (const sg of w.oneway ? [1] : [1, -1]) strip(w, sg * (hw - q * w.lw), 0.13, l, markC, 'mark', s0, s1, 4, 1);
      if (w.park) for (const sg of w.park === 2 ? [1, -1] : [1]) strip(w, sg * (hw - PARKW - 0.1), 0.09, l, markC, 'mark', Math.max(s0, 10), Math.min(s1, w.len - 10), 0, 2);
    }
    for (let q = 0; q + 5 < this.duvar.length; q += 6) { const [a, b, c, e, lo, hi] = this.duvar.slice(q, q + 6); this.wall(a, b, c, e, lo, hi); }
    this.rails = { s: new Float32Array(this.rail.s), lo: new Float32Array(this.rail.lo), hi: new Float32Array(this.rail.hi) }; this.rail = { s: [], lo: [], hi: [] };
    const mk = (a: Packer, mat: THREE.Material, order: number, shadow = false) => {
      if (!a.m) return null;
      const m = new THREE.Mesh(packed(a.take()), mat); m.renderOrder = order; m.receiveShadow = true; m.castShadow = shadow; m.matrixAutoUpdate = false; return m;
    };
    const markM = new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 });
    const deckM = pbr({ vertexColors: true, side: THREE.DoubleSide, yz: Y.beton, yzK: 0.7, yzN: 0.9 });
    roadPatch(this.asphalt, false); roadPatch(markM, true);
    for (const [k, b] of buckets) {
      const [i, j] = k.split(',').map(Number); const grp = new THREE.Group(); grp.name = `roads_${k}`;
      for (const m of [mk(b.road, this.asphalt, 2), mk(b.mark, markM, 3), mk(b.deck, deckM, 0, true)]) if (m) grp.add(m);
      this.group.add(grp); this.chunks.push({ mesh: grp, cx: (i + 0.5) * CH, cz: (j + 0.5) * CH });
    }
  }
  private rail = { s: [] as number[], lo: [] as number[], hi: [] as number[] };
  private wall(x0: number, z0: number, x1: number, z1: number, lo: number, hi: number) { const r = this.rail; r.s.push(x0, z0, x1, z1); r.lo.push(lo); r.hi.push(hi); }
  /** güverte kenarındaki bir noktanın dışı: null = aynı yükseklikteki başka bir yol (katılan kol, kavşak); yoksa zeminin güverteden kaç metre aşağıda olduğu */
  private drop(w: Way, x: number, z: number, nx: number, nz: number, y: number) {
    return this.around(x, z, 14, (o, d, h, end) => o !== w && !end && d < o.width / 2 + 0.2 && Math.abs(h - y) < 1.2) ? null : y - this.G.H(x + nx * 1.2, z + nz * 1.2);
  }
  private bridgeSides(w: Way, bucket: (x: number, z: number) => { deck: Packer; road: Packer }, c: THREE.Color, asph: THREE.Color) {
    const n = w.pts.length / 2, P = w.pts, hw = w.width / 2 + 0.8, M = w.model, own = (s: number) => M !== null && s > M[0] - 0.2 && s < M[1] + 0.2; // own: modelin çizdiği yer
    for (const s of [-1, 1]) {
      // kenar 2,5 m'lik parçalarla: rail 1 korkuluk, 0 açık (zemin güverteyle bir ya da başka yol katılıyor), 2 alçak beton bordür
      const Q: { arr: Packer; road: Packer; A: number[]; B: number[]; a: number[]; b: number[]; nx: number; nz: number; rail: number; join: boolean; deep: boolean }[] = [];
      for (let k = 0; k < n - 1; k++) {
        const dx = P[2 * k + 2] - P[2 * k], dz = P[2 * k + 3] - P[2 * k + 1], l = Math.hypot(dx, dz) || 1, nx = (-dz / l) * s, nz = (dx / l) * s, ya = this.yAt(w, k), yb = this.yAt(w, k + 1), { deck: arr, road } = bucket(P[2 * k], P[2 * k + 1]), m = Math.max(1, Math.round(l / 2.5));
        const N = w.nv, at = (u: number, out = hw) => { const h = s * out; return [P[2 * k] + dx * u + (N[2 * k] + (N[2 * k + 2] - N[2 * k]) * u) * h, ya + (yb - ya) * u, P[2 * k + 1] + dz * u + (N[2 * k + 1] + (N[2 * k + 3] - N[2 * k + 1]) * u) * h]; }; // güvertenin kenarıyla aynı çizgi: köşelerde boşluk kalmaz
        for (let q = 0; q < m; q++) {
          if (own(w.cum[k] + (l * (q + 0.5)) / m)) continue;
          const A = at(q / m), B = at((q + 1) / m), mx = (A[0] + B[0]) / 2 + nx, mz = (A[2] + B[2]) / 2 + nz, low = this.noMark(mx, mz) || this.noMark(mx + nx, mz + nz); // ortada tramvay varsa (Galata Köprüsü) o yanda yüksek korkuluk yerine alçak bordür olur
          const D = low ? [] : [0.1, 0.5, 0.9].map((u) => { const e = at((q + u) / m); return this.drop(w, e[0], e[2], nx, nz, e[1]); }), join = D.includes(null), h = D as number[];
          Q.push({ arr, road, A, B, a: at(q / m, hw - 0.85), b: at((q + 1) / m, hw - 0.85), nx, nz, rail: low ? 2 : join || Math.min(...h) < 0.7 ? 0 : 1, join, deep: !low && !join && Math.max(...h) > 1.6 });
        }
      }
      // tek tük kalan kısa korkuluk parçaları ve kısa boşluklar temizlenir
      for (const want of [1, 0]) for (let i = 0; i < Q.length;) { let j = i; while (j < Q.length && Q[j].rail === Q[i].rail) j++; if (Q[i].rail === want && j - i < 5 && i > 0 && j < Q.length && Q.slice(i, j).every((q) => (want ? !q.deep : !q.join))) for (let q = i; q < j; q++) Q[q].rail = 1 - want; i = j; }
      for (const { arr, road, A, B, a, b, nx, nz, rail, join } of Q) {
        if (join && !rail) { const up = (p: number[]) => [p[0], p[1] + 0.055, p[2]], [l0, r0, l1, r1] = s > 0 ? [a, A, b, B] : [A, a, B, b]; road.quad(up(r0), up(r1), up(l1), up(l0), asph.r, asph.g, asph.b); } // başka yolun katıldığı yerde banket de asfalttır (arada açık renk şerit kalmaz)
        const quad = (a: number[], b: number[], e: number[], f: number[], r: number, g: number, bl: number) => arr.quad(b, f, e, a, r, g, bl);
        // kenar 1 m aşağı iner; dolgu yolda ve köprünün yere yaklaştığı rampada zemine kadar iner (altı boş görünmez, altına girilmez). Altından yol geçen yer açık kalır (parçanın bir ucu yola girse bile)
        let below = -1e9; for (const u of [0, 0.25, 0.5, 0.75, 1]) { const x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u, z = A[2] + (B[2] - A[2]) * u; this.around(x, z, 14, (o, d, h) => { if (o !== w && d < o.width / 2 + 0.3 && y - h > 2.2 && y - h < 9) below = Math.max(below, h); }); }
        const foot = (p: number[]) => { const g = this.G.H(p[0] + nx * 0.4, p[2] + nz * 0.4); return [p[0], below > -1e8 ? Math.min(p[1] - 0.35, Math.max(p[1] - 1, below + 2.4)) : w.solid || p[1] - g < 3.6 ? Math.min(p[1] - 1, g - 0.4) : p[1] - 1, p[2]]; };
        const up = rail === 1 ? 1 : rail ? 0.34 : 0, A0 = foot(A), B0 = foot(B), A1 = [A[0], A[1] + up, A[2]], B1 = [B[0], B[1] + up, B[2]];
        if (rail === 2) { const ox = nx * 0.24, oz = nz * 0.24, A2 = [A1[0] + ox, A1[1], A1[2] + oz], B2 = [B1[0] + ox, B1[1], B1[2] + oz]; quad(A0, B0, A1, B1, 0.36, 0.345, 0.32); quad(A1, B1, A2, B2, 0.36, 0.345, 0.32); quad(A2, B2, [A2[0], A0[1], A2[2]], [B2[0], B0[1], B2[2]], 0.36, 0.345, 0.32); }
        else quad(A0, B0, A1, B1, c.r, c.g, c.b);
        if (rail) this.wall(A[0], A[2], B[0], B[2], Math.min(A0[1], B0[1]), Math.max(A[1], B[1]) + 1);
      }
    }
    // ayak: her ~45 m'de bir, zemine kadar. Altından yol geçiyorsa güverte boyunca en çok 20 m kayar; orada da yer yoksa konmaz
    if (!w.solid) for (let m = 1; m * 45 < w.len; m++) for (const o of [0, 5, -5, 10, -10, 15, -15, 20, -20]) {
      const s = m * 45 + o; if (s < 4 || s > w.len - 4) continue; if (own(s)) break; const p = this.pose(w, s, 1, 0), g = this.G.H(p.x, p.z), y = p.y - 1, bot = g - 3; if (y - bot < 2.5 || y - Math.max(g, 0) > 22) break; // çok yüksek güverte (otoyol viyadüğü, asma köprü): taşıyıcıları köprü modelinde
      const nx = -p.dz, nz = p.dx, hs = 0.35 * w.width, at = (u: number, v: number) => [p.x + nx * hs * u + p.dx * 1.4 * v, p.z + nz * hs * u + p.dz * 1.4 * v]; let busy = false;
      for (let u = -1; u <= 1 && !busy; u += 0.5) for (let v = -1; v <= 1 && !busy; v++) { const [x, z] = at(u, v); busy = this.around(x, z, 14, (q, d, h) => q !== w && h < p.y - 1.5 && d < q.width / 2 + 0.6); } if (busy) continue;
      const arr = bucket(p.x, p.z).deck, C4 = [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)];
      for (let e = 0; e < 4; e++) { const a = C4[e], b = C4[(e + 1) % 4]; arr.quad([b[0], bot, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], [a[0], bot, a[1]], c.r * 0.9, c.g * 0.9, c.b * 0.9); this.wall(a[0], a[1], b[0], b[1], bot, y); }
      break;
    }
  }
  /** uzak yol parçalarını gizle */
  update(px: number, pz: number, far: number) {
    for (const c of this.chunks) c.mesh.visible = Math.hypot(c.cx - px, c.cz - pz) < far + 360;
  }
}
