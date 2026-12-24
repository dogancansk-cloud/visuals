// Binalar: 250 m parçalar, yakında detaylı, uzakta sade.
// Görünüm eski haritadan: duvar/çatı dokuları (FreeStylized, tek KTX2 doku dizisi) bina rengini taşır; pencereler gölgelendiricide,
// piksel boyutuna göre yumuşatılarak çizilir (uzakta kum gibi titremez).
import { getJson, retry } from '../net';
import * as THREE from 'three';
import type { Packed } from './pack';
import { packed } from './packed';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import BWorker from './buildings.worker.ts?worker';
import { FACADE_GLSL } from './facade.glsl';
import type { WallSet } from '../game/car';

export interface ChunkInfo { ci: number; cx: number; cz: number }
const blank = new THREE.DataArrayTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, 1); blank.needsUpdate = true;
const HUE = [0.0, 0.2, 0.0, 0.32, 0.32, 0.4, 0.1, 0.12, 0.35, 0.1, 0.45]; // katman başına dokunun kendi renginin payı (0 = yalnız bina rengi)
export const facadeUniforms = {
  uNight: { value: 0 }, uWet: { value: 0 }, uTex: { value: 0 }, uSignDir: { value: 1 },
  tSign: { value: null as THREE.Texture | null },
  tArr: { value: blank as THREE.Texture },
  uMean: { value: HUE.map(() => new THREE.Vector3(0.5, 0.5, 0.5)) },
  uHue: { value: HUE },
  // gökyüzü ve güneş (camların yansıması, pencere girintisinin gölgesi): her karede Env doldurur
  uSkyZ: { value: new THREE.Color(0.03, 0.1, 0.34) }, uSkyH: { value: new THREE.Color(0.4, 0.55, 0.78) }, uSunC: { value: new THREE.Color(1, 0.95, 0.87) }, uSunA: { value: 1 }, uSunDirF: { value: new THREE.Vector3(0.3, 0.8, 0.5) },
};
/** cephe ayrıntısı: room = camın arkasında oda (Düşük dışında), hq = kabartma ve lekeler (bilgisayarda) */
export const facadeFx = { room: true, hq: true };
/** duvar/çatı dokularını yükle (haritanın tex klasöründen). Başarısız olursa binalar düz renkle kalır. */
export async function loadFacadeTextures(base: string, renderer: THREE.WebGLRenderer, small: boolean) {
  try {
    const info = await getJson<{ means: number[][] }>(`${base}tex/tex.json`);
    const ktx = new KTX2Loader().setTranscoderPath(`${base}basis/`).detectSupport(renderer);
    const tex = await retry(() => ktx.loadAsync(`${base}tex/walls_${small ? 512 : 1024}.ktx2`));
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = small ? 2 : 4; tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
    ktx.dispose();
    facadeUniforms.uMean.value = info.means.map((c) => new THREE.Vector3(c[0], c[1], c[2]));
    facadeUniforms.tArr.value = tex; facadeUniforms.uTex.value = 1;
    return true;
  } catch (e) { console.warn('cephe dokuları yüklenemedi, düz renk kullanılıyor', e); return false; }
}

/** tabela yazıları: 32 satırlık tek doku (beyaz yazı, R kanalı). Marka adı yok, genel dükkân adları. */
const SHOPS = ['BAKKAL', 'ECZANE', 'KAFE', 'LOKANTA', 'BERBER', 'FIRIN', 'MARKET', 'KUAFÖR', 'ÇAY EVİ', 'KİTABEVİ', 'TERZİ', 'MANAV', 'KASAP', 'BÜFE', 'HALI KİLİM', 'ANTİKA', 'DÖNERCİ', 'TATLICI', 'ÇİÇEKÇİ', 'KIRTASİYE', 'NALBUR', 'KUYUMCU', 'BÖREKÇİ', 'PASTANE', 'TUHAFİYE', 'ÇANTACI', 'AYAKKABI', 'OPTİK', 'EMLAK', 'KEBAP', 'BALIKÇI', 'SAATÇİ'];
function signTexture(small: boolean) {
  const W = small ? 256 : 512, RH = small ? 32 : 64, c = document.createElement('canvas'); c.width = W; c.height = RH * 32; const g = c.getContext('2d')!;
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  SHOPS.forEach((name, i) => { g.font = `bold ${RH * (i % 3 === 0 ? 0.66 : 0.6)}px ${i % 4 === 1 ? 'Georgia, "Times New Roman", serif' : 'system-ui, "Segoe UI", Arial, sans-serif'}`; g.fillText(name, W / 2, i * RH + RH * 0.54, W * 0.6); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}

export function facadeMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.defines = { ...(facadeFx.room ? { FACADE_ROOM: 1 } : {}), ...(facadeFx.hq ? { FACADE_HQ: 1 } : {}) };
  if (!facadeUniforms.tSign.value) facadeUniforms.tSign.value = signTexture(matchMedia('(pointer: coarse)').matches);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, facadeUniforms);
    // katman, tohum ve cephe verisi üçgen başına sabit: 'flat' ile aktarılır (aradeğerleme gürültüsü pencereleri benekli yapıyordu)
    // duvar uzayı: x duvar boyunca, y yukarı, z dışarı. Bakış yönü köşeden aradeğerlenir, güneş yönü üçgen başına sabittir
    sh.vertexShader = 'invariant gl_Position;\nattribute vec4 wa;\nattribute vec4 wb;\nuniform vec3 uSunDirF;\nvarying vec2 vUv2;\nvarying vec3 vTV;\nflat out vec3 vTL;\nflat out vec2 vWf;\nflat out vec4 vWb;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vUv2 = wa.xy; vWf = wa.zw; vWb = wb;
      { vec3 wN = normalize(normal), wT = vec3(wN.z, 0.0, -wN.x); float tl = length(wT); wT = tl > 1e-3 ? wT / tl : vec3(1.0, 0.0, 0.0);
        vec3 wV = cameraPosition - position;
        vTV = vec3(dot(wV, wT), wV.y, dot(wV, wN)); vTL = vec3(dot(uSunDirF, wT), uSunDirF.y, dot(uSunDirF, wN)); }`);
    sh.fragmentShader = 'precision highp sampler2DArray;\nuniform sampler2DArray tArr;\nuniform sampler2D tSign;\nuniform float uSignDir;\nuniform vec3 uMean[11];\nuniform float uHue[11];\nuniform float uNight;\nuniform float uWet;\nuniform float uTex;\nuniform vec3 uSkyZ;\nuniform vec3 uSkyH;\nuniform vec3 uSunC;\nuniform float uSunA;\nvarying vec2 vUv2;\nvarying vec3 vTV;\nflat in vec3 vTL;\nflat in vec2 vWf;\nflat in vec4 vWb;\n' + FACADE_GLSL +'\n' +
      sh.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += gEmis;')
        // kabartma: dokunun aydınlık yeri yüksek sayılır, yüzey eğimi ekran türevinden bulunur (taş derzleri, kiremit sıraları ışıkta belirir)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifdef FACADE_HQ
        { vec2 dH = vec2(dFdx(gH), dFdy(gH)); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
          if (abs(det) > 1e-12) normal = normalize(abs(det) * normal - sign(det) * (dH.x * r1 + dH.y * r2)); }
#endif`)
        // güneş duvarı sıyırıp geçiyorken (ya da duvar arkadayken) sıvadaki her pürüz tek tek parlayıp duvarı karıncalandırıyordu: o açıda güneş yumuşakça kısılır
        .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );\n#ifdef FACADE_HQ\n\t\tdirectLight.color *= smoothstep(-0.05, 0.22, vTL.z);\n#endif'));
  };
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
  constructor(buf: ArrayBuffer, index: number[][], look: { oldZ: number; sa: number[]; gk: number[] }, readonly CH: number, ground?: { grid: { x0: number; z0: number; step: number; nx: number; nz: number }; gh: ArrayBuffer }, zones?: (string | number)[][]) {
    this.chunks = index.map((r, ci) => ({ ci, cx: (r[0] + 0.5) * CH, cz: (r[1] + 0.5) * CH }));
    this.w = new BWorker();
    this.w.postMessage({ type: 'init', buf, index, look, grid: ground?.grid, gh: ground?.gh, zones });
    this.w.onmessage = (e) => this.done(e.data);
    this.group.name = 'buildings';
  }
  private done(d: { id: number; chunk: number; lod: number; geo: Packed; seg: Float32Array; segH: Float32Array }) {
    this.inflight--;
    const s = this.slots.get(d.chunk); if (!s || s.pending !== d.id) return;
    s.pending = undefined;
    if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); }
    const g = packed(d.geo, [['wa', 4], ['wb', 4]]);
    const m = new THREE.Mesh(g, this.mat); m.matrixAutoUpdate = false; m.castShadow = d.lod < 2; m.receiveShadow = true;
    if (this.prepass) { const z = new THREE.Mesh(g, this.depthMat); z.matrixAutoUpdate = false; z.renderOrder = -20; m.add(z); }
    this.group.add(m); s.mesh = m; s.lod = d.lod;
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
      if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); }
      this.slots.delete(ci); if (this.colliders.delete(ci)) this.onCollidersChanged?.();
    }
    want.sort((a, b) => a[2] - b[2]);
    for (const [ci, lod] of want) {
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
