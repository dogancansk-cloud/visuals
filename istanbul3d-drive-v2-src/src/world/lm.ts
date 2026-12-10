// Simge yapılar: İstanbul 3D v2 haritasının pişirilmiş modelleri (camiler, saraylar, surlar, kuleler, çeşmeler…).
// Hazırlıkta (tools/prep.mjs) yol üstüne gelen parçaları kesilmiş karolar hâlinde data/lm altına yazılır.
// Burada arabaya yakın karolar yüklenir; çarpışma kenarları (lmc_*.bin) 500 m'lik parçalarla gelir.
import * as THREE from 'three';
import { nightU } from './night';

/** gece: yapı alttan projektörle aydınlatılmış gibi kendi renginde ışır (duvarlar çok, çatılar az); k = güç */
function floodlit(k: number) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }); /* iki yüzlü: yolun açtığı yerde yapının içi boşluk gibi görünmesin */
  mat.onBeforeCompile = (sh) => { sh.uniforms.uNight = nightU; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float up = abs(dot(normal, viewMatrix[1].xyz)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.68, 0.36) * (${k.toFixed(2)} * (1.0 - 0.6 * up)) * uNight; }`); };
  mat.customProgramCacheKey = () => 'lmflood' + k.toFixed(2);
  return mat;
}

interface Tile { i: number; j: number; x: number; z: number; mesh: THREE.Mesh | null; state: 0 | 1 | 2 }
interface Index { tile: number; tiles: number[][]; wallChunk: number; walls: string[] }

export class LandmarkTiles {
  readonly group = new THREE.Group();
  private tiles: Tile[] = []; private mat = floodlit(0.2) /* eski haritanın hazır modelleri, surlar, köprü */; private matLit = floodlit(0.82) /* yeniden kurulan camiler, kiliseler, su kemeri */;
  private wallKeys = new Set<string>(); private wallData = new Map<string, Float32Array | null>(); private CS = 500; private near: Float32Array[] = []; private nearKey = '';
  private busy = 0; private ready = false;
  /** yakındaki çarpışma kenarları değişince çağrılır */
  onWalls: (() => void) | null = null;
  constructor(private base: string, private far: number) {
    fetch(base + 'index.json').then((r) => r.json()).then((ix: Index) => {
      this.tiles = ix.tiles.map((t) => ({ i: t[0], j: t[1], x: t[2], z: t[3], mesh: null, state: 0 })); this.CS = ix.wallChunk; for (const k of ix.walls) this.wallKeys.add(k); this.ready = true;
    }).catch((e) => console.warn('lm index', e));
  }
  /** yakındaki çarpışma kenarları (Walls.rebuild'e verilir) */
  get segs(): Float32Array[] { return this.near; }
  /** hepsi yüklendi mi (ilk açılışta beklemek için) */
  get loading() { return !this.ready || this.busy > 0; }
  private async load(t: Tile) {
    t.state = 1; this.busy++;
    try {
      const buf = await (await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(), dv = new DataView(buf);
      const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
      let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni), 1));
      const m = new THREE.Mesh(g, t.i >= 500 && t.i <= 900 ? this.matLit : this.mat); m.scale.setScalar(0.05); m.position.set(ox, -60, oz); m.matrixAutoUpdate = false; m.updateMatrix(); m.updateMatrixWorld(); g.computeBoundingSphere();
      m.castShadow = m.receiveShadow = true; this.group.add(m); t.mesh = m; t.state = 2;
    } catch (e) { console.warn('lm', t.i, t.j, e); t.state = 0; }
    this.busy--;
  }
  update(px: number, pz: number) {
    if (!this.ready) return;
    // en yakın karo önce yüklenir (liste sırası değil): araba neredeyse oranın yapıları ilk gelsin
    let best: Tile | null = null, bd = this.far;
    for (const t of this.tiles) {
      const d = Math.hypot(t.x - px, t.z - pz);
      if (t.state === 0) { if (d < bd) { bd = d; best = t; } }
      else if (t.state === 2 && t.mesh) { if (d > this.far + 600) { this.group.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh = null; t.state = 0; } else t.mesh.visible = d < this.far + 200; }
    }
    if (best && this.busy < 3) void this.load(best);
    // çarpışma: arabanın çevresindeki 3×3 parça
    const ci = Math.floor(px / this.CS), cj = Math.floor(pz / this.CS), keys: string[] = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = `${ci + a}_${cj + b}`; if (this.wallKeys.has(k)) keys.push(k); }
    for (const k of keys) if (!this.wallData.has(k)) { this.wallData.set(k, null); fetch(`${this.base}lmc_${k}.bin`).then((r) => r.arrayBuffer()).then((b) => { this.wallData.set(k, new Float32Array(b)); this.nearKey = ''; }).catch(() => this.wallData.delete(k)); }
    const have = keys.filter((k) => this.wallData.get(k)), nk = have.join(',');
    if (nk !== this.nearKey) { this.nearKey = nk; this.near = have.map((k) => this.wallData.get(k)!); this.onWalls?.(); }
  }
}
