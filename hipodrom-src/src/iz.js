// Kumdaki izler: tekerlek olukları, nal izleri ve sürüklenen enkazın izi, pistin tamamını kaplayan tek bir dokuya çizilir;
// kum malzemesi (boya.js, ZEMIN) bu dokuyu okur. Kırmızı kanal oluklar, alfa kanalı nalların eşelediği kum.
// Yeni geçen tekerlek kendi oluğunu açarken iki yanındaki eski izi kumla örter: izler tur attıkça bulanmaz, üst üste biner.
import * as THREE from 'three';
import { O } from './olcu.js';

const X0 = -(O.YAR + 1), X1 = O.YAR + 1, Z0 = O.ZK - 3, Z1 = O.ZC + O.YAR + 1;
const VS = `attribute vec2 aP; attribute vec4 aK; varying vec4 vK;
void main() { vK = aK; gl_Position = vec4((aP - vec2(${X0.toFixed(1)}, ${Z0.toFixed(1)})) * vec2(${(2 / (X1 - X0)).toFixed(6)}, ${(2 / (Z1 - Z0)).toFixed(6)}) - 1.0, 0.0, 1.0); }`;
// vK: x,y iz içindeki yer (-1..1), z güç, w oluk çekirdeğinin payı
const FS_OLUK = `varying vec4 vK;
void main() { float k = length(vK.xy); float t = 1.0 - smoothstep(vK.w * 0.44, vK.w, k); gl_FragColor = vec4(t, t, t, (1.0 - smoothstep(0.72, 1.0, k)) * vK.z); }`;
const FS_SOL = `void main() { gl_FragColor = vec4(1.0 / 255.0); }`;
const FS_NAL = `varying vec4 vK;
void main() { float k = length(vK.xy); gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(0.3, 1.0, k)) * vK.z); }`;

class Katman {
  constructor(fs, harman, en) {
    this.en = en; this.n = 0;
    this.P = new Float32Array(en * 8); this.K = new Float32Array(en * 16);
    const g = new THREE.BufferGeometry(), ix = new Uint16Array(en * 6);
    for (let i = 0; i < en; i++) ix.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3], i * 6);
    this.aP = new THREE.BufferAttribute(this.P, 2).setUsage(THREE.DynamicDrawUsage); this.aK = new THREE.BufferAttribute(this.K, 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aP', this.aP); g.setAttribute('aK', this.aK); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.setDrawRange(0, 0);
    this.ag = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, ...harman }));
    this.ag.frustumCulled = false;
  }
  // dört köşe: (x, z, yan, boy)
  dortgen(ax, az, bx, bz, cx, cz, dx, dz, guc, pay, nokta) {
    if (this.n >= this.en) return; const i = this.n++, P = this.P, K = this.K, p = i * 8, k = i * 16, u = nokta ? 1 : 0;
    P[p] = ax; P[p + 1] = az; P[p + 2] = bx; P[p + 3] = bz; P[p + 4] = cx; P[p + 5] = cz; P[p + 6] = dx; P[p + 7] = dz;
    K[k] = -1; K[k + 1] = -u; K[k + 4] = 1; K[k + 5] = -u; K[k + 8] = -1; K[k + 9] = u; K[k + 12] = 1; K[k + 13] = u;
    for (let j = 0; j < 4; j++) { K[k + j * 4 + 2] = guc; K[k + j * 4 + 3] = pay; }
  }
  nokta(x, z, r, guc, pay) { this.dortgen(x - r, z - r, x + r, z - r, x - r, z + r, x + r, z + r, guc, pay, true); }
  yolla() {
    const n = this.n; this.ag.geometry.setDrawRange(0, n * 6); if (!n) return;
    this.aP.clearUpdateRanges(); this.aP.addUpdateRange(0, n * 8); this.aP.needsUpdate = true; this.aK.clearUpdateRanges(); this.aK.addUpdateRange(0, n * 16); this.aK.needsUpdate = true; this.n = 0;
  }
}

export class Izler {
  constructor(o = {}) {
    const w = o.kucuk ? 512 : 1024, h = o.kucuk ? 2048 : 4096;
    this.rt = new THREE.WebGLRenderTarget(w, h, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, colorSpace: THREE.NoColorSpace });
    this.rt.texture.anisotropy = o.kucuk ? 4 : 8; this.rt.texture.name = 'izler';
    this.alan = new THREE.Vector4(X0, Z0, 1 / (X1 - X0), 1 / (Z1 - Z0));
    this.oluk = new Katman(FS_OLUK, { blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }, 96);
    this.ez = new Katman(FS_NAL, { blendSrc: THREE.ZeroFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }, 160);
    // eski oluklar yavaşça dolar: saniyenin dörtte üçünde bir bütün dokudan bir basamak silinir (üç turda kaybolur); nal izleri kalır
    this.sol = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FS_SOL, depthTest: false, depthWrite: false, transparent: true,
      blending: THREE.CustomBlending, blendEquation: THREE.ReverseSubtractEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }));
    this.sol.frustumCulled = false; this.sol.renderOrder = -1; this.sol.visible = false; this.solT = 0;
    this.sahne = new THREE.Scene(); this.sahne.add(this.sol, this.ez.ag, this.oluk.ag); this.ez.ag.renderOrder = 0; this.oluk.ag.renderOrder = 1; this.kam = new THREE.Camera();
    this.atSon = new Float32Array(32).fill(NaN);     // her ekibin atlarının son yeri
    this.son = new Float32Array(64).fill(NaN);       // her tekerin son yeri (araba başına iki teker)
    this.temiz = false; this.sayac = 0; this._renk = new THREE.Color();
  }
  /** Arabanın iki tekeri: önceki yerden şimdikine birer oluk parçası. guc 0..1 (kayarken derin). */
  teker(i, x0, z0, x1, z1, guc) { this.parca(i * 4, x0, z0, guc); this.parca(i * 4 + 2, x1, z1, guc); }
  parca(k, x, z, guc) {
    const S = this.son, px = S[k], pz = S[k + 1];
    if (px !== px) { S[k] = x; S[k + 1] = z; return; }
    const dx = x - px, dz = z - pz, u = Math.hypot(dx, dz); if (u < 0.12) return;
    S[k] = x; S[k + 1] = z; if (u > 4) return;                     // sıçrama: araya çizgi çekilmez
    const E = 0.21, nx = -dz / u * E, nz = dx / u * E;
    this.oluk.dortgen(px + nx, pz + nz, px - nx, pz - nz, x + nx, z + nz, x - nx, z - nz, Math.min(1, guc) * 0.85, 0.5, false);
  }
  kes(i) { const S = this.son, k = i * 4; S[k] = S[k + 2] = NaN; }
  /** Dört atın geçtiği şerit: kum eşelenir, tarak izleri silinir. (x, z) atların ortası. */
  serit(i, x, z) {
    const S = this.atSon, k = i * 2, px = S[k], pz = S[k + 1]; if (px !== px) { S[k] = x; S[k + 1] = z; return; }
    const dx = x - px, dz = z - pz, u = Math.hypot(dx, dz); if (u < 0.35) return; S[k] = x; S[k + 1] = z; if (u > 5) return;
    const E = 2.15, nx = -dz / u * E, nz = dx / u * E; this.ez.dortgen(px + nx, pz + nz, px - nx, pz - nz, x + nx, z + nz, x - nx, z - nz, 0.34, 1, false);
  }
  seritKes(i) { this.atSon[i * 2] = NaN; }
  /** Yere basan nal. */
  nal(x, z) { this.ez.nokta(x, z, 0.17, 0.5, 1); }
  /** Sürüklenen enkaz: geniş, sığ bir iz. */
  surt(x, z) { this.oluk.nokta(x, z, 0.62, 0.30, 0.95); this.ez.nokta(x, z, 0.9, 0.25, 1); }
  sil() { this.temiz = false; this.solT = 0; this.son.fill(NaN); this.atSon.fill(NaN); this.oluk.n = 0; this.ez.n = 0; }
  guncelle(renderer, dt = 0) {
    this.solT += dt; this.sol.visible = this.solT > 0.75; if (this.sol.visible) this.solT = 0;
    if (this.temiz && !this.oluk.n && !this.ez.n && !this.sol.visible) return;
    const eski = renderer.getRenderTarget(), oto = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(this.rt);
    if (!this.temiz) { const a = renderer.getClearAlpha(); renderer.getClearColor(this._renk); renderer.setClearColor(0x000000, 0); renderer.clear(true, false, false); renderer.setClearColor(this._renk, a); this.temiz = true; }
    this.oluk.yolla(); this.ez.yolla(); renderer.render(this.sahne, this.kam);
    renderer.setRenderTarget(eski); renderer.autoClear = oto;
  }
}
