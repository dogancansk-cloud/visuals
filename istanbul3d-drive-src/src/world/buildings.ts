// Binalar: 250 m parçalar, yakında detaylı, uzakta sade.
// Duvar ve çatılar fotoğraf dokulu fiziksel yüzeylerdir (yuzey.ts), bina rengini taşır; pencereler gölgelendiricide,
// piksel boyutuna göre yumuşatılarak çizilir (uzakta kum gibi titremez).
import * as THREE from 'three';
import type { Packed } from './pack';
import { packed } from './packed';
import BWorker from './buildings.worker.ts?worker';
import { FACADE_GLSL } from './facade.glsl';
import { YUZ_GLSL, yuzFx, yuzU } from './yuzey';
import type { WallSet } from '../game/car';
import type { UzakKaro } from './buildings.worker';

export interface ChunkInfo { ci: number; cx: number; cz: number }
export const facadeUniforms = {
  uNight: { value: 0 }, /** ışığı yanan pencerelerin oranı (saate göre) */ uLit: { value: 0.4 }, uWet: { value: 0 }, uSignDir: { value: 1 }, tSign: { value: null as THREE.Texture | null },
  // gökyüzü ve güneş (uzaktaki camların yansıması, pencere girintisinin gölgesi): her karede Env doldurur
  uSkyZ: { value: new THREE.Color(0.03, 0.1, 0.34) }, uSkyH: { value: new THREE.Color(0.4, 0.55, 0.78) }, uSunC: { value: new THREE.Color(1, 0.95, 0.87) }, uSunA: { value: 1 }, uSunDirF: { value: new THREE.Vector3(0.3, 0.8, 0.5) },
};
/** cephe ayrıntısı: room = camın arkasında oda (Düşük dışında), hq = lekeler ve izler (bilgisayarda) */
export const facadeFx = { room: true, hq: true };

/** tabela yazıları: 32 satırlık tek doku (beyaz yazı, R kanalı). Marka adı yok, genel dükkân adları. */
const SHOPS = ['BAKKAL', 'ECZANE', 'KAFE', 'LOKANTA', 'BERBER', 'FIRIN', 'MARKET', 'KUAFÖR', 'ÇAY EVİ', 'KİTABEVİ', 'TERZİ', 'MANAV', 'KASAP', 'BÜFE', 'HALI KİLİM', 'ANTİKA', 'DÖNERCİ', 'TATLICI', 'ÇİÇEKÇİ', 'KIRTASİYE', 'NALBUR', 'KUYUMCU', 'BÖREKÇİ', 'PASTANE', 'TUHAFİYE', 'ÇANTACI', 'AYAKKABI', 'OPTİK', 'EMLAK', 'KEBAP', 'BALIKÇI', 'SAATÇİ'];
function signTexture(small: boolean) {
  const W = small ? 256 : 512, RH = small ? 32 : 64, c = document.createElement('canvas'); c.width = W; c.height = RH * 32; const g = c.getContext('2d')!;
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  SHOPS.forEach((name, i) => { g.font = `bold ${RH * (i % 3 === 0 ? 0.66 : 0.6)}px ${i % 4 === 1 ? 'Georgia, "Times New Roman", serif' : 'system-ui, "Segoe UI", Arial, sans-serif'}`; g.fillText(name, W / 2, i * RH + RH * 0.54, W * 0.6); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}

export function facadeMaterial(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
  m.defines = { ...(m.defines || {}), ...(facadeFx.room ? { FACADE_ROOM: 1 } : {}), ...(facadeFx.hq ? { FACADE_HQ: 1 } : {}), ...(yuzFx.hafif ? { HAFIF: 1 } : {}) };
  if (!facadeUniforms.tSign.value) facadeUniforms.tSign.value = signTexture(matchMedia('(pointer: coarse)').matches);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, facadeUniforms, yuzU);
    // katman, tohum ve cephe verisi üçgen başına sabit: 'flat' ile aktarılır (aradeğerleme gürültüsü pencereleri benekli yapıyordu)
    // duvar uzayı: x duvar boyunca, y yukarı, z dışarı. Bakış yönü köşeden aradeğerlenir, güneş yönü üçgen başına sabittir
    sh.vertexShader = 'invariant gl_Position;\nattribute vec4 wa;\nattribute vec4 wb;\nuniform vec3 uSunDirF;\nvarying vec2 vUv2;\nvarying vec3 vTV;\nflat out vec3 vTL;\nflat out vec2 vWf;\nflat out vec4 vWb;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vUv2 = wa.xy; vWf = wa.zw; vWb = wb;
      { vec3 wN = normalize(normal), wT = vec3(wN.z, 0.0, -wN.x); float tl = length(wT); wT = tl > 1e-3 ? wT / tl : vec3(1.0, 0.0, 0.0);
        vec3 wV = cameraPosition - position;
        vTV = vec3(dot(wV, wT), wV.y, dot(wV, wN)); vTL = vec3(dot(uSunDirF, wT), uSunDirF.y, dot(uSunDirF, wN)); }`);
    sh.fragmentShader = 'uniform sampler2D tSign;\nuniform float uSignDir;\nuniform float uNight;\nuniform float uLit;\nuniform float uWet;\nuniform vec3 uSkyZ;\nuniform vec3 uSkyH;\nuniform vec3 uSunC;\nuniform float uSunA;\nvarying vec2 vUv2;\nvarying vec3 vTV;\nflat in vec3 vTL;\nflat in vec2 vWf;\nflat in vec4 vWb;\n' +
      sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\n' + YUZ_GLSL + '\n' + FACADE_GLSL)
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.22 * (1.0 - gCam)); gOyuk = mix(1.0, gF.ao, gKb);')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(mix(gF.r, 0.5, uWet * 0.4), 0.08, gCam);')
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = gMet * gKb;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += gEmis;')
        // kabartma ve camların hafif eğikliği duvarın kendi yönlerinde uygulanır
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 nw = inverseTransformDirection(normal, viewMatrix); float d = length(nw.xz); vec3 t = d > 0.02 ? vec3(nw.z, 0.0, -nw.x) / d : vec3(1.0, 0.0, 0.0), b = d > 0.02 ? cross(nw, t) : vec3(0.0, 0.0, 1.0); vec2 e = gF.n * gKb + gCe * gCam; normal = normalize(normal + (viewMatrix * vec4(t * e.x + b * e.y, 0.0)).xyz); }`);
  };
  m.customProgramCacheKey = () => 'cephe-p2' + (facadeFx.room ? 'r' : '') + (facadeFx.hq ? 'q' : '') + (yuzFx.hafif ? 'h' : '');
  return m;
}

interface Slot { lod: number; mesh?: THREE.Mesh; pending?: number }

export class Buildings {
  readonly group = new THREE.Group();
  readonly mat = facadeMaterial();
  /** ön derinlik geçişi: önce yalnız derinlik çizilir, böylece başka binanın arkasında kalan cephelerin pahalı boyası hiç hesaplanmaz.
   *  Telefonda kapalı (oradaki ekran kartları görünmeyeni kendisi atlar) */
  prepass = false; private depthMat = (() => { const m = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 }); m.onBeforeCompile = (sh) => { sh.vertexShader = 'invariant gl_Position;\n' + sh.vertexShader; }; return m; })(); // iki geçişin derinliği ekran kartında çok az farklı çıkabilir (yakın duvarda siyah kareler): ön geçiş bir tık geride durur
  private w: Worker;
  private slots = new Map<number, Slot>();
  private reqId = 0; private inflight = 0;
  private chunks: ChunkInfo[];
  /** çarpışma: parçalara göre duvarlar ve üst yükseklikleri */
  readonly colliders = new Map<number, WallSet>();
  onCollidersChanged: (() => void) | null = null;
  /** hangi 250 m'lik parça yüklü: uzaktaki sade kütleler yalnız ayrıntılısı hazır olan yerde gizlenir, araya boşluk girmez (uzaksehir.ts). k: ilk parçanın sırası ve 1 / boyut */
  readonly dolu: { d: Uint8Array; tex: THREE.DataTexture; k: THREE.Vector4; nx: number; nz: number };
  private yaz(ci: number, v: number) { const c = this.chunks[ci], D = this.dolu, i = Math.floor(c.cx / this.CH) - D.k.x + (Math.floor(c.cz / this.CH) - D.k.y) * D.nx; if (D.d[i] !== v) { D.d[i] = v; D.tex.needsUpdate = true; } }
  constructor(buf: ArrayBuffer, index: number[][], look: { oldZ: number; sa: number[]; gk: number[] }, readonly CH: number, ground?: { grid: { x0: number; z0: number; step: number; nx: number; nz: number }; gh: ArrayBuffer }, zones?: (string | number)[][]) {
    this.chunks = index.map((r, ci) => ({ ci, cx: (r[0] + 0.5) * CH, cz: (r[1] + 0.5) * CH }));
    { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const r of index) { a = Math.min(a, r[0]); c = Math.max(c, r[0]); b = Math.min(b, r[1]); e = Math.max(e, r[1]); } const nx = c - a + 1, nz = e - b + 1, m = new Uint8Array(nx * nz).fill(255); for (const r of index) m[r[0] - a + (r[1] - b) * nx] = 0;
      const t = new THREE.DataTexture(m, nx, nz, THREE.RedFormat); t.unpackAlignment = 1; t.needsUpdate = true; this.dolu = { d: m, tex: t, k: new THREE.Vector4(a, b, 1 / nx, 1 / nz), nx, nz }; }
    this.w = new BWorker();
    this.w.postMessage({ type: 'init', buf, index, look, grid: ground?.grid, gh: ground?.gh, zones });
    this.w.onmessage = (e) => this.done(e.data);
    this.group.name = 'buildings';
  }
  /** bütün şehrin sade kütleleri (uzaksehir.ts): işçi boş kaldıkça hesaplar */
  uzak(): Promise<UzakKaro[]> { return new Promise((r) => { this.uzakR = r; this.w.postMessage({ type: 'uzak' }); }); } private uzakR: ((t: UzakKaro[]) => void) | null = null;
  private done(d: { id: number; chunk: number; lod: number; geo: Packed; seg: Float32Array; segH: Float32Array } & { uzak?: UzakKaro[] }) {
    if (d.uzak) { this.uzakR?.(d.uzak); this.uzakR = null; return; }
    this.inflight--; this.iste();
    const s = this.slots.get(d.chunk); if (!s || s.pending !== d.id) return;
    s.pending = undefined;
    if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); }
    const g = packed(d.geo, [['wa', 4], ['wb', 4]]);
    const m = new THREE.Mesh(g, this.mat); m.matrixAutoUpdate = false; m.castShadow = d.lod < 2; m.receiveShadow = true;
    if (this.prepass) { const z = new THREE.Mesh(g, this.depthMat); z.matrixAutoUpdate = false; z.renderOrder = -20; m.add(z); }
    this.group.add(m); s.mesh = m; s.lod = d.lod; this.yaz(d.chunk, 255);
    if (d.lod < 2) { this.colliders.set(d.chunk, { s: d.seg, hi: d.segH }); this.onCollidersChanged?.(); }
  }
  /** yakın / uzak yarıçapına göre parçaları iste */
  update(px: number, pz: number, near: number, far: number, detail = 0) {
    const want: [number, number, number][] = [];
    for (const c of this.chunks) {
      const d = Math.max(0, Math.hypot(c.cx - px, c.cz - pz) - this.CH * 0.71);
      if (d < far) want.push([c.ci, d < detail ? 0 : d < near ? 1 : 2, d]);
    }
    const keep = new Set(want.map((w) => w[0]));
    for (const [ci, s] of this.slots) if (!keep.has(ci)) {
      if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); this.yaz(ci, 0); }
      this.slots.delete(ci); if (this.colliders.delete(ci)) this.onCollidersChanged?.();
    }
    want.sort((a, b) => a[2] - b[2]); this.sira = want; this.iste();
  }
  private sira: [number, number, number][] = [];
  /** sıradaki parçaları iste; işçi biri bitince hemen yenisini alır (ışınlanınca çevre saniyeler içinde dolar) */
  private iste() {
    for (const [ci, lod] of this.sira) {
      if (this.inflight >= 3) break;
      let s = this.slots.get(ci);
      if (s && (s.pending !== undefined ? s.lod === lod : s.lod === lod && s.mesh)) continue;
      if (!s) { s = { lod }; this.slots.set(ci, s); }
      s.lod = lod; s.pending = ++this.reqId; this.inflight++;
      if (lod === 2 && this.colliders.delete(ci)) this.onCollidersChanged?.();
      this.w.postMessage({ type: 'build', id: s.pending, chunk: ci, lod });
    }
  }
  get busy() { return this.inflight > 0; }
  private cell = new Map<number, number>();
  /** (x, z) bir binanın içinde mi ya da duvarına 0,35 m'den yakın mı. Oradaki binalar henüz yüklenmediyse null */
  solidAt(x: number, z: number): boolean | null {
    if (!this.cell.size) for (const c of this.chunks) this.cell.set(Math.floor(c.cx / this.CH) * 100003 + Math.floor(c.cz / this.CH), c.ci);
    const i = Math.floor(x / this.CH), j = Math.floor(z / this.CH), own = this.cell.get(i * 100003 + j); if (own !== undefined && !this.colliders.has(own)) return null;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const ci = this.cell.get((i + a) * 100003 + j + b), S = ci === undefined ? undefined : this.colliders.get(ci)?.s; if (!S) continue; let odd = false; // bina ortasının düştüğü parçada durur: komşulara da bakılır
      for (let q = 0; q < S.length; q += 4) {
        const ax = S[q], az = S[q + 1], bx = S[q + 2], bz = S[q + 3]; if ((az > z) !== (bz > z) && x < ((bx - ax) * (z - az)) / (bz - az) + ax) odd = !odd;
        if (Math.min(ax, bx) > x + 0.4 || Math.max(ax, bx) < x - 0.4 || Math.min(az, bz) > z + 0.4 || Math.max(az, bz) < z - 0.4) continue;
        const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-6))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < 0.35) return true;
      }
      if (odd) return true;
    }
    return false;
  }
}
