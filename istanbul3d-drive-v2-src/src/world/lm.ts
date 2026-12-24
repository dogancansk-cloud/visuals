// Simge yapılar: İstanbul 3D v2 haritasının pişirilmiş modelleri (camiler, saraylar, surlar, kuleler, çeşmeler…).
// Hazırlıkta (tools/prep.mjs) yol üstüne gelen parçaları kesilmiş karolar hâlinde data/lm altına yazılır.
// Burada arabaya yakın karolar yüklenir; çarpışma kenarları (lmc_*.bin) 500 m'lik parçalarla gelir.
import * as THREE from 'three';
import { nightU } from './night';
import { faceShadow } from './shade';
import type { WallSet } from '../game/car';
import { getBin, getJson } from '../net';

/** gece: yapı alttan projektörle aydınlatılmış gibi kendi renginde ışır (duvarlar çok, çatılar az); k = güç */
function floodlit(k: number) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }); /* iki yüzlü: yolun açtığı yerde yapının içi boşluk gibi görünmesin */
  mat.onBeforeCompile = (sh) => { faceShadow(sh); sh.uniforms.uNight = nightU; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float up = abs(dot(normal, viewMatrix[1].xyz)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.68, 0.36) * (${k.toFixed(2)} * (1.0 - 0.6 * up)) * uNight; }`); };
  mat.customProgramCacheKey = () => 'lmflood2' + k.toFixed(2);
  return mat;
}

/** Bizans suru: kesme taş sıraları, her ~2,7 m'de kırmızı tuğla kuşak, taş taş renk farkı, tabanda yosun/kir. Gündüz ışık alır, gece projektörle ışır. */
function masonry() {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    faceShadow(sh); sh.uniforms.uNight = nightU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMw = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform float uNight; varying vec3 vMw;
float mh(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float mn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mh(i), mh(i + vec2(1.0, 0.0)), f.x), mix(mh(i + vec2(0.0, 1.0)), mh(i + vec2(1.0, 1.0)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 wn = (vec4(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), 0.0) * viewMatrix).xyz; float px = max(length(fwidth(vMw)), 1e-4), // yön kameraya göre konumdan: dünya konumu binlerce metre olduğundan farkları gürültülü çıkıyor, taş örgüsü karıncalanıyordu
    nearK = 1.0 - smoothstep(0.10, 0.34, px), midK = 1.0 - smoothstep(0.35, 1.3, px);
  if (abs(wn.y) < 0.6) {
    float an = floor(atan(wn.x, -wn.z) / 0.0349066 + 0.5) * 0.0349066; vec2 t = vec2(cos(an), sin(an)); if (abs(t.x) > abs(t.y) ? t.x < 0.0 : t.y < 0.0) t = -t; float s = dot(vMw.xz, t), y = vMw.y; // duvarın yönü 2°'ye yuvarlanır: komşu noktalarda birebir aynı olsun
    float per = 2.7, band = fract(y / per) * per, isB = step(per - 0.62, band) * step(0.6, vColor.r); // tuğla kuşak (koyu işaretli duvarlarda yok: Topkapı)
    float rowH = isB > 0.5 ? 0.124 : 0.416, row = floor(y / rowH), w = isB > 0.5 ? 0.42 : 0.74, off = fract(row * 0.5) * w + mh(vec2(row, 3.0)) * 0.12; vec2 cell = vec2(floor((s + off) / w), row);
    float r = mh(cell); vec3 st = mix(vec3(0.80, 0.74, 0.62), vec3(0.62, 0.57, 0.49), r); if (r > 0.93 && vColor.r > 0.6) st = vec3(0.60, 0.40, 0.31); // yer yer tuğla yama
    vec3 br = mix(vec3(0.62, 0.36, 0.27), vec3(0.50, 0.29, 0.22), r);
    vec2 g = vec2(fract((s + off) / w) * w, fract(y / rowH) * rowH); float jw = isB > 0.5 ? 0.022 : 0.032, jt = max(step(g.x, jw), step(g.y, jw));
    vec3 far = mix(vec3(0.71, 0.655, 0.555), vec3(0.56, 0.35, 0.27), isB), c = mix(far, isB > 0.5 ? br : st, midK); c = mix(c, vec3(0.70, 0.65, 0.56), jt * 0.55 * nearK);
    c = mix(mix(vec3(0.68, 0.60, 0.50), c, 0.35), c, 1.0 - smoothstep(0.9, 2.6, px)); // uzakta kuşaklar titremesin
    float big = mn(vec2(s * 0.16, y * 0.22)), sm = mn(vec2(s * 0.9, y * 0.35)); c *= 0.80 + 0.30 * big + 0.10 * sm; c = mix(c, c * vec3(0.74, 0.80, 0.62), smoothstep(0.62, 0.9, big) * 0.55);
    diffuseColor.rgb = c * c * (0.55 + 0.45 * dot(diffuseColor.rgb, vec3(0.333)) / 0.42);
  } else { float n = mn(vMw.xz * 0.35); diffuseColor.rgb = mix(vec3(0.36, 0.32, 0.24), vec3(0.22, 0.25, 0.13), smoothstep(0.45, 0.8, n)); } }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float up = abs(dot(normal, viewMatrix[1].xyz)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.68, 0.36) * (0.26 * (1.0 - 0.6 * up)) * uNight; }`);
  };
  mat.customProgramCacheKey = () => 'lmmason3';
  return mat;
}

/** wait: yüklenemeyen karo bu ana (ms) kadar yeniden istenmez */
interface Tile { i: number; j: number; x: number; z: number; mesh: THREE.Mesh | null; state: 0 | 1 | 2; wait: number }
interface Index { tiles: number[][]; wallChunk: number; walls: string[] }
const RETRY = 6000;

export class LandmarkTiles {
  readonly group = new THREE.Group();
  private tiles: Tile[] = []; private mat = floodlit(0.2) /* eski haritanın hazır modelleri, surlar, köprü */; private matHist = floodlit(0.46) /* saraylar, kışlalar, medreseler (tools/historic.mjs) */; private matStone = masonry() /* surlar, Yedikule */; private matLit = floodlit(0.82) /* yeniden kurulan camiler, kiliseler, su kemeri */;
  private wallKeys = new Set<string>(); private wallData = new Map<string, WallSet | null>(); private CS = 500; private near: WallSet[] = []; private nearKey = '';
  private busy = 0; private ready = false;
  /** yakındaki çarpışma kenarları değişince çağrılır */
  onWalls: (() => void) | null = null;
  /** deckOver: noktanın üstünden geçen köprü güvertesinin yüksekliği (yoksa null): köprünün ayakları güvertedeki arabayı durdurmasın */
  constructor(private base: string, private far: number, private deckOver: (x: number, z: number) => number | null) {
    this.start();
  }
  private start() {
    getJson<Index>(this.base + 'index.json').then((ix) => {
      this.tiles = ix.tiles.map((t) => ({ i: t[0], j: t[1], x: t[2], z: t[3], mesh: null, state: 0, wait: 0 })); this.CS = ix.wallChunk; for (const k of ix.walls) this.wallKeys.add(k); this.ready = true;
    }).catch((e) => { console.warn('simge yapı listesi', e); setTimeout(() => this.start(), RETRY); });
  }
  /** yakındaki çarpışma kenarları (Walls.rebuild'e verilir) */
  get segs(): WallSet[] { return this.near; }
  private wallSet(b: ArrayBuffer): WallSet { const s = new Float32Array(b), hi = new Float32Array(s.length / 4); for (let i = 0; i < hi.length; i++) { hi[i] = 1e6; for (const u of [0, 0.5, 1]) hi[i] = Math.min(hi[i], (this.deckOver(s[4 * i] + (s[4 * i + 2] - s[4 * i]) * u, s[4 * i + 1] + (s[4 * i + 3] - s[4 * i + 1]) * u) ?? 1e6) - 0.6); } return { s, hi }; }
  /** hepsi yüklendi mi (ilk açılışta beklemek için) */
  get loading() { return !this.ready || this.busy > 0; }
  private async load(t: Tile) {
    t.state = 1; this.busy++;
    try {
      const buf = await getBin(`${this.base}lm_${t.i}_${t.j}.bin`), dv = new DataView(buf);
      const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
      let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni), 1));
      const m = new THREE.Mesh(g, t.i >= 910 ? this.matStone : t.i > 780 && t.i < 820 ? this.matHist : t.i >= 500 && t.i <= 900 ? this.matLit : this.mat); m.scale.setScalar(0.05); m.position.set(ox, -60, oz); m.matrixAutoUpdate = false; m.updateMatrix(); m.updateMatrixWorld(); g.computeBoundingSphere();
      m.castShadow = m.receiveShadow = true; this.group.add(m); t.mesh = m; t.state = 2;
    } catch (e) { console.warn('simge yapı', t.i, t.j, e); t.state = 0; t.wait = performance.now() + RETRY; }
    this.busy--;
  }
  update(px: number, pz: number) {
    if (!this.ready) return;
    // en yakın karo önce yüklenir (liste sırası değil): araba neredeyse oranın yapıları ilk gelsin
    let best: Tile | null = null, bd = this.far; const now = performance.now();
    for (const t of this.tiles) {
      const d = Math.hypot(t.x - px, t.z - pz);
      if (t.state === 0) { if (d < bd && now > t.wait) { bd = d; best = t; } }
      else if (t.state === 2 && t.mesh) { if (d > this.far + 600) { this.group.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh = null; t.state = 0; } else t.mesh.visible = d < this.far + 200; }
    }
    if (best && this.busy < 3) void this.load(best);
    // çarpışma: arabanın çevresindeki 3×3 parça
    const ci = Math.floor(px / this.CS), cj = Math.floor(pz / this.CS), keys: string[] = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = `${ci + a}_${cj + b}`; if (this.wallKeys.has(k)) keys.push(k); }
    for (const k of keys) if (!this.wallData.has(k)) { this.wallData.set(k, null); getBin(`${this.base}lmc_${k}.bin`).then((b) => { this.wallData.set(k, this.wallSet(b)); this.nearKey = ''; }).catch(() => setTimeout(() => this.wallData.delete(k), RETRY)); }
    const have = keys.filter((k) => this.wallData.get(k)), nk = have.join(',');
    if (nk !== this.nearKey) { this.nearKey = nk; this.near = have.map((k) => this.wallData.get(k)!); this.onWalls?.(); }
  }
}
