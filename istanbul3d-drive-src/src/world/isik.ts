// Gece ışık haritası: sokak lambaları, farlar ve tepe lambaları, arabanın çevresindeki alana kuşbakışı işlenir (her karede tek ucuz geçiş).
// Sahnedeki her malzeme ışığı oradan okur (ortak.ts): asfaltın dokusu, duvarlar, insanlar, ağaçlar ve araçların gövdesi lambanın yönüne göre gerçekten aydınlanır.
// İki görüntü: A = ışığın rengi × gücü · B = (güç × kaynağa giden yatay yol x, güç × kaynağın yüksekliği, güç × yatay yol z, güç)
import * as THREE from 'three';
import { OU, gor } from '../ortak';

type Tur = 'lamba' | 'far' | 'cakar';
const VS = `
uniform vec4 uAlan; uniform vec4 uP; /* yükseklik, yarıçap, güç, kaynağın öndeki yeri */
varying vec2 vW; varying vec3 vK; varying vec2 vF;
#ifdef RENKLI
varying vec3 vR;
#endif
void main(){ vec3 o = instanceMatrix[3].xyz; float ol = dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz); vec2 f = instanceMatrix[2].xz; f /= max(length(f), 1e-4);
#ifdef FAR
 vK = o + vec3(f.x * uP.w, uP.x, f.y * uP.w); vec2 w = vK.xz + f * (position.y * 0.5 + 0.5) * uP.y + vec2(f.y, -f.x) * position.x * uP.y * 0.42;
#else
 vK = o + vec3(0.0, uP.x, 0.0); vec2 w = o.xz + position.xy * uP.y;
#endif
 vW = w; vF = f;
#ifdef RENKLI
 vR = instanceColor;
#endif
 gl_Position = ol < 1e-3 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4((w - uAlan.xy) * uAlan.z, 0.0, 1.0); }`;
const FS = `
layout(location = 1) out highp vec4 oB;
uniform vec4 uP; uniform vec3 uRenk; varying vec2 vW; varying vec3 vK; varying vec2 vF;
#ifdef RENKLI
varying vec3 vR;
#endif
void main(){ vec2 d = vW - vK.xz; float r2 = dot(d, d);
#ifdef FAR
 float L = sqrt(r2), c = dot(d, vF) / max(L, 1e-3), E = uP.z * smoothstep(0.80, 0.985, c) * smoothstep(1.0, 7.0, L) * exp(-L / 12.0) * (1.0 - smoothstep(uP.y * 0.75, uP.y, L));
#else
 float h2 = uP.x * uP.x, D2 = r2 + h2, q = max(0.0, 1.0 - r2 / (uP.y * uP.y)), E = uP.z * h2 / D2 * sqrt(h2 / D2) * q * sqrt(q);
#endif
 vec3 R = uRenk;
#ifdef RENKLI
 R *= vR;
#endif
 gl_FragColor = vec4(R * E, E); oB = vec4(-d.x * E, vK.y * E, -d.y * E, E); }`;

export class IsikHaritasi {
  private rt: THREE.WebGLRenderTarget; private sc = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private alan = { value: new THREE.Vector4() }; private L: { src: THREE.InstancedMesh; m: THREE.InstancedMesh; }[] = []; private q = new THREE.PlaneGeometry(2, 2);
  constructor(private r: THREE.WebGLRenderer, private small: boolean) {
    const n = small ? 256 : 512; this.rt = new THREE.WebGLRenderTarget(n, n, { count: 2, type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); OU.tIsA.value = this.rt.textures[0]; OU.tIsB.value = this.rt.textures[1];
  }
  /** src: ışığı yere düşen leke olarak çizen eski ağ (artık görünmez, yerleri buradan okunur) */
  ekle(src: THREE.InstancedMesh, tur: Tur, renk: [number, number, number], yuk: number, yari: number, guc: number, on = 0) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', this.q.attributes.position); g.setIndex(this.q.index); const m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: { ...(tur === 'far' ? { FAR: 1 } : {}), ...(tur === 'cakar' ? { RENKLI: 1 } : {}) }, uniforms: { uAlan: this.alan, uP: { value: new THREE.Vector4(yuk, yari, guc, on) }, uRenk: { value: new THREE.Vector3(...renk) } }, depthTest: false, depthWrite: false, toneMapped: false, fog: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, side: THREE.DoubleSide }), 1);
    m.instanceMatrix = src.instanceMatrix; if (tur === 'cakar') m.instanceColor = src.instanceColor; m.frustumCulled = false; this.sc.add(m); this.L.push({ src, m }); src.layers.disableAll();
  }
  /** haritayı arabanın önüne doğru kaydırılmış alana çizer. gece: 0-1 */
  update(x: number, z: number, gece: number) {
    OU.uIsK.value.w = gece > 0.02 ? gece : 0; if (gece <= 0.02) return; const S = this.small ? 256 : 384, px = S / this.rt.width, cx = Math.round(x / px) * px, cz = Math.round(z / px) * px, r = this.r, eski = r.getRenderTarget(), ac = r.autoClear;
    this.alan.value.set(cx, cz, 2 / S, 0); OU.uIsK.value.set(cx, cz, 1 / S, gece); for (const { src, m } of this.L) { m.count = src.count; m.visible = src.count > 0; }
    r.getClearColor(this.c); const ca = r.getClearAlpha(); r.setClearColor(0, 0); r.autoClear = true; r.setRenderTarget(this.rt); r.render(this.sc, this.cam); r.setRenderTarget(eski); r.setClearColor(this.c, ca); r.autoClear = ac;
  }
  private c = new THREE.Color();
}
/** ışık haritası yalnız kamera hattı açıkken kullanılır (öbür türlü eski ışık lekeleri kalır) */
export const isikVar = () => gor.post;
