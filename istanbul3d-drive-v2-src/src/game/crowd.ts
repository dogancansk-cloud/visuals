// İnsanlar: iskeletli gerçekçi modeller (Microsoft Rocketbox, MIT) ve gerçek insandan kaydedilmiş hareketler.
// Her kişinin duruşu işlemcide hesaplanır (yürüyüş + jest + bakış + yokuş), kemik matrisleri tek dokuda ekran kartına gider;
// aynı modelden herkes tek çağrıda çizilir. Modeller oyun açıldıktan sonra arka planda, birer birer gelir.
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';

export const NB = 28;
const PARENT = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 10, 9, 3, 13, 14, 15, 16, 17, 16, 0, 20, 21, 22, 0, 24, 25, 26];
export const B = { pelvis: 0, spine: 1, spine1: 2, spine2: 3, neck: 4, head: 5, lClav: 6, lArm: 7, lFore: 8, lHand: 9, rClav: 13, rArm: 14, rFore: 15, rHand: 16, lThigh: 20, lCalf: 21, lFoot: 22, rThigh: 24, rCalf: 25, rFoot: 26 };
const CH = 3 + NB * 3; // bir karedeki sayı: kalça yeri + 28 dönüşün x, y, z'si

interface ClipMeta { o: number; n: number; fps: number; v: number }
export interface Clip extends ClipMeta { dur: number; name: string }
interface AvMeta { v: number; lod: number[]; upto: number[]; h: number; top: number[] | null; bot: number[] | null; scarf?: number[] }
export type Role = 'f' | 'm' | 'girl' | 'boy' | 'worker' | 'police';
interface Avatar {
  name: string; role: Role; sex: 'm' | 'f'; w: number; meta: AvMeta; ready: boolean; loading: boolean; tints: number; // tints: 1 üst boyanır, 2 alt boyanır, 4 başörtüsü boyanır
  bp: Float32Array; bq: Float32Array; off: Float32Array; hip: number; leg: number; hipK: number; geo: THREE.BufferGeometry[]; mat: THREE.Material | null; mesh: (THREE.InstancedMesh | null)[]; n: number[]; old: number; vest: number;
}
/** [ad, rol, sıklık, boyanabilir yerler, yaşlı mı] */
const CAST: [string, Role, number, number, number?][] = [
  ['Male_Adult_08', 'm', 1.2, 3], ['Female_Adult_06', 'f', 1.5, 7], ['Male_Adult_07', 'm', 1.2, 3], ['Female_Adult_05', 'f', 1.1, 2], ['Male_Adult_13', 'm', 1, 3], ['Female_Adult_14', 'f', 1.1, 3],
  ['Male_Adult_03', 'm', 1.2, 3, 1], ['Female_Adult_09', 'f', 1, 3], ['Male_Adult_02', 'm', 1, 3], ['Female_Child_02', 'girl', 1.6, 7], ['Male_Adult_20', 'm', 1, 3], ['Female_Adult_08', 'f', 1, 3],
  ['Business_Male_02', 'm', 0.8, 3], ['Female_Adult_15', 'f', 0.9, 3], ['Male_Adult_05', 'm', 1.1, 3, 1], ['Male_Child_01', 'boy', 1, 3], ['Construction_Male_07', 'worker', 1, 0], ['Police_Male_03', 'police', 1, 0],
  ['Business_Male_06', 'm', 1, 3], ['Female_Adult_01', 'f', 0.7, 3], ['Male_Adult_06', 'm', 1, 3], ['Business_Female_02', 'f', 0.7, 3], ['Male_Adult_11', 'm', 0.9, 3], ['Female_Adult_07', 'f', 1, 3],
  ['Male_Adult_14', 'm', 1, 3, 1], ['Female_Adult_17', 'f', 0.7, 3], ['Business_Male_04', 'm', 0.8, 3], ['Female_Adult_10', 'f', 0.45, 0], ['Male_Adult_09', 'm', 0.7, 3], ['Female_Adult_02', 'f', 0.7, 3],
  ['Wood_Male_01', 'm', 1, 3], ['Business_Female_04', 'f', 0.7, 3], ['Business_Male_07', 'm', 0.8, 3, 1], ['Female_Adult_13', 'f', 0.7, 3], ['Male_Adult_01', 'm', 0.7, 1], ['Female_Child_01', 'girl', 0.8, 3],
  ['Construction_Male_08', 'worker', 1, 0], ['Business_Female_03', 'f', 0.6, 3], ['Female_Adult_11', 'f', 0.6, 1], ['Male_Adult_19', 'm', 0.25, 0],
];
const TOPS = ['#1c1f26', '#2a2c31', '#39404b', '#23324d', '#3c4f70', '#6b7f99', '#8d9298', '#b9b6ad', '#e4e0d6', '#f1efe9', '#5a2327', '#7d2d2c', '#6c4a34', '#a98c67', '#c9b48d', '#41513b', '#5e6d4a', '#2f5a57', '#7f6f87', '#b57f72', '#c9a24b'];
const BOTS = ['#17181c', '#1f232b', '#2b3442', '#33455e', '#45607e', '#5f7c9a', '#4b4a47', '#6d6558', '#8c7b61', '#b3a182', '#3a2f28', '#3d4437'];
const SCARF = ['#f0ece4', '#d9c3b0', '#b98f86', '#7c3140', '#2f3e5c', '#1d1e22', '#6f7f6b', '#c7a7b6', '#8b6f56', '#4f6d86', '#a7a39b'];
const COAT = ['#2b2f37', '#4a4338', '#7c6f5c', '#5b4a52', '#39465a', '#6d7468', '#8f8478', '#3b2f2c', '#a39680'];

/** hareket katmanı: bir parçayı aralığında döndürür, değişince yumuşak geçer */
export class Layer {
  c: Clip | null = null; t = 0; a = 0; b = 0; rate = 1; once = false; pc: Clip | null = null; pt = 0; f = 1; fd = 0.3;
  play(c: Clip, fade = 0.35, a = 0, b = 0, once = false, t = -1) { if (this.c && fade > 0) { this.pc = this.c; this.pt = this.t; this.f = 0; this.fd = fade; } else { this.pc = null; this.f = 1; } this.c = c; this.a = a; this.b = b > 0 ? Math.min(b, c.dur) : c.dur; this.once = once; this.t = t < 0 ? a : Math.min(t, this.b - 0.01); this.rate = 1; }
  tick(dt: number) {
    if (!this.c) return; if (this.f < 1) { this.f = Math.min(1, this.f + dt / this.fd); this.pt = Math.min(this.pt + dt, this.pc ? this.pc.dur - 0.001 : 0); }
    this.t += dt * this.rate; if (this.t >= this.b) { if (this.once) this.t = this.b - 0.001; else if (this.a > 0 || this.b < this.c.dur - 0.05) { const c = this.c; this.pc = c; this.pt = Math.min(this.t, c.dur - 0.001); this.f = 0; this.fd = 0.7; this.t = this.a; } else this.t -= this.b - this.a; }
  }
  get done() { return this.once && !!this.c && this.t >= this.b - 0.01; }
}
/** eldeki nesneler: telefon (sağ), şemsiye (sol), torba (sağ), olta */
export const HOLD = { phone: 1, umbrella: 2, bag: 4, rod: 8 };
let actorId = 0;
export class Actor {
  id = actorId++; av: Avatar; x = 0; y = 0; z = 0; yaw = 0; sc = 1; top: [number, number, number, number] = [0, 0, 0, 0]; bot: [number, number, number, number] = [0, 0, 0, 0]; acc: [number, number, number, number] = [0, 0, 0, 0];
  /** yer hızı (m/sn) ve yürüyüş evresi 0-1 */
  v = 0; ph = Math.random(); wl = 0; gait: Clip; gaitK = 1;
  act = new Layer(); over = new Layer(); wo = 0; woT = 0; mask: Float32Array = MASK.arms;
  /** bakılan yer: gövdeye göre açı (radyan) ve ağırlığı */
  ly = 0; lp = 0; lyT = 0; lpT = 0;
  /** yokuş: ileri ve sağa doğru eğim */
  gf = 0; gs = 0; tilt = 0; tx = 1; tz = 0; hold = 0; holdCol = 0; bagCol = 0xb98a5a; lean = 0;
  /** gövdenin yerden yüksekliği (oturan kişide oturak farkı) */ lift = 0;
  lod = 3; row = -1; age = 0; seen = 0; dist = 0;
  constructor(av: Avatar, gait: Clip) { this.av = av; this.gait = gait; }
}
const maskOf = (o: Record<string, number>) => { const m = new Float32Array(NB), set = (r: number[], w: number) => r.forEach((i) => (m[i] = w)); const L = [6, 7, 8, 9, 10, 11, 12], R = [13, 14, 15, 16, 17, 18, 19]; if (o.l) set(L, o.l); if (o.r) set(R, o.r); if (o.s) { m[1] = o.s * 0.25; m[2] = o.s * 0.6; m[3] = o.s; } if (o.h) { m[4] = o.h; m[5] = o.h; } return m; };
/** jestin karıştığı kemikler: kollar, sağ kol, sol kol, üst gövde */
export const MASK = { arms: maskOf({ l: 1, r: 1, s: 0.8, h: 0.9 }), right: maskOf({ r: 1, h: 0.75, s: 0.25 }), left: maskOf({ l: 1 }), both: maskOf({ l: 1, r: 1, h: 0.9, s: 0.4 }) };

// ---- dördey yardımcıları (dizi içinde) ----
type Arr = Float32Array | Float64Array;
const mulq = (o: Arr, i: number, ax: number, ay: number, az: number, aw: number, bx: number, by: number, bz: number, bw: number) => { o[i] = aw * bx + ax * bw + ay * bz - az * by; o[i + 1] = aw * by - ax * bz + ay * bw + az * bx; o[i + 2] = aw * bz + ax * by - ay * bx + az * bw; o[i + 3] = aw * bw - ax * bx - ay * by - az * bz; };

const VERT_PARS = /* glsl */ `
attribute vec4 bi; attribute vec4 bw; attribute vec4 nk; attribute float iRow; attribute vec4 iTop; attribute vec4 iBot; attribute vec4 iAcc;
uniform highp sampler2D uBones; varying vec2 vU; varying float vK; varying vec4 vTop; varying vec4 vBot; varying vec4 vAcc;
mat4 boneAt(float b){ int y = int(iRow + 0.5), x = int(b * 255.0 + 0.5) * 3; vec4 a = texelFetch(uBones, ivec2(x, y), 0), c = texelFetch(uBones, ivec2(x + 1, y), 0), d = texelFetch(uBones, ivec2(x + 2, y), 0); return mat4(a.x, c.x, d.x, 0.0, a.y, c.y, d.y, 0.0, a.z, c.z, d.z, 0.0, a.w, c.w, d.w, 1.0); }
mat4 skinM(){ mat4 m = boneAt(bi.x) * bw.x; if (bw.y > 0.0) m += boneAt(bi.y) * bw.y; if (bw.z > 0.0) m += boneAt(bi.z) * bw.z; if (bw.w > 0.0) m += boneAt(bi.w) * bw.w; return m; }
`;
const FRAG_PARS = /* glsl */ `
uniform sampler2D uTex; uniform vec3 uAvg; uniform float uHalf; varying vec2 vU; varying float vK; varying vec4 vTop; varying vec4 vBot; varying vec4 vAcc;
float gSkin = 0.0;
float shd(float l, float a){ return pow(clamp(l / a, 0.05, 3.0), mix(0.42, 0.9, smoothstep(0.015, 0.14, a))); }
`;
const FRAG_MAP = /* glsl */ `
{
  vec4 tx = texture2D(uTex, vU); vec3 c = tx.rgb;
  if (vK > 0.8) { float al = pow(texture2D(uTex, vec2(vU.x + 0.25, 0.6666667 + (vU.y - 0.6666667) * uHalf)).g, 0.4545); if (al < 0.42) discard; if (vAcc.a > 0.0) c = mix(c, vAcc.rgb * (0.35 + 0.75 * dot(c, vec3(0.3333))), vAcc.a); }
  else if (vK > 0.2) { // baş: yüz, saç, başörtüsü
    if (vAcc.a > 0.0) { vec2 h = vec2(vU.x * 2.0, (vU.y - 0.6666667) * 3.0); float m = smoothstep(0.35, 0.65, texture2D(uTex, vec2(0.75 + h.x * 0.25, 0.7526042 + h.y * 0.078125)).g); c = mix(c, vAcc.rgb * shd(dot(c, vec3(0.3333)), uAvg.z), m * vAcc.a); gSkin = 1.0 - m; } else gSkin = 1.0;
  } else { vec2 b = vec2(vU.x, vU.y * 1.5); vec2 m = smoothstep(vec2(0.25), vec2(0.7), texture2D(uTex, vec2(0.75 + b.x * 0.25, 0.8333333 + b.y * 0.1666667)).rg); float l = dot(c, vec3(0.3333));
    c = mix(c, vTop.rgb * shd(l, uAvg.x), m.r * vTop.a); c = mix(c, vBot.rgb * shd(l, uAvg.y), m.g * vBot.a); gSkin = (1.0 - max(m.r, m.g)) * smoothstep(0.02, 0.12, c.r - c.b); }
  diffuseColor.rgb *= c;
}
`;

export interface CrowdOpts { phone: boolean; low: boolean; hi: boolean; base: string; basis: string; rows: number; after?: Promise<unknown> }
export class Crowd {
  readonly group = new THREE.Group(); avs: Avatar[] = []; clips = new Map<string, Clip>(); private data = new Int16Array(0); hipRef = { m: 0.9, f: 0.92 };
  /** hareketler ve en az iki model geldi mi */
  ready = false; loaded = 0; private bones: THREE.DataTexture; private bd: Float32Array<ArrayBuffer>; private rows: number; private depth: THREE.MeshDepthMaterial; private uB: { value: THREE.Texture };
  private queue: Avatar[] = []; private ktx: KTX2Loader | null = null; private busy = 0; private frus = new THREE.Frustum(); private pm = new THREE.Matrix4(); private sph = new THREE.Sphere(new THREE.Vector3(), 1.4);
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private qa = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(); private A = new THREE.Vector3(); private H = new THREE.Matrix4(); private frame = 0;
  private lq = new Float64Array(NB * 4); private tq = new Float64Array(NB * 4); private uq = new Float64Array(NB * 4); private wq = new Float64Array(NB * 4); private wt = new Float64Array(NB * 3); private hp = new Float64Array(3); private hp2 = new Float64Array(3);
  private props: THREE.InstancedMesh[] = []; private pn = [0, 0, 0, 0]; private C = new THREE.Color(); private C2 = new THREE.Color(); stats = { drawn: 0, calls: 0, tris: 0 };
  constructor(private o: CrowdOpts, private renderer: THREE.WebGLRenderer) {
    this.rows = o.rows; this.bd = new Float32Array(NB * 3 * 4 * o.rows); this.bones = new THREE.DataTexture(this.bd, NB * 3, o.rows, THREE.RGBAFormat, THREE.FloatType); this.bones.needsUpdate = true; this.uB = { value: this.bones };
    this.depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); this.depth.onBeforeCompile = (sh) => { sh.uniforms.uBones = this.uB; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', 'vec3 transformed = (skinM() * vec4(position * 2.0, 1.0)).xyz;'); }; this.depth.customProgramCacheKey = () => 'crowd-depth';
    this.buildProps(); this.buildSoles(); void this.start().catch((e) => console.warn('insanlar yüklenemedi', e));
  }
  private async get(f: string) { const r = await fetch(this.o.base + f); if (!r.ok) throw new Error(f + ' ' + r.status); return r; }
  private async start() {
    const [aj, an, ab] = await Promise.all([this.get('avatars.json').then((r) => r.json() as Promise<Record<string, AvMeta>>), this.get('anims.json').then((r) => r.json() as Promise<{ hip: { m: number; f: number }; clips: Record<string, ClipMeta> }>), this.get('anims.bin').then((r) => r.arrayBuffer())]);
    this.hipRef = an.hip; const raw = gunzipSync(new Uint8Array(ab)), n = raw.length / 2, d = new Int16Array(n); let k = 0;
    for (const [name, c] of Object.entries(an.clips)) { this.clips.set(name, { ...c, dur: c.n / c.fps, name }); k = c.o; for (let ch = 0; ch < CH; ch++) { let p = 0; const s = c.o + ch * c.n; for (let i = 0; i < c.n; i++) { p = (p + (raw[s + i] | (raw[n + s + i] << 8))) & 65535; d[k + i * CH + ch] = p; } } }
    this.data = d;
    const want = this.o.phone || this.o.low ? 18 : CAST.length;
    this.avs = CAST.slice(0, want).filter(([n]) => aj[n]).map(([name, role, w, tints, old]) => ({ name, role, sex: /Female/.test(name) ? 'f' : 'm', w, meta: aj[name], ready: false, loading: false, tints, bp: new Float32Array(NB * 3), bq: new Float32Array(NB * 4), off: new Float32Array(NB * 3), hip: 0, leg: 1, hipK: 1, geo: [], mat: null, mesh: [null, null, null, null], n: [0, 0, 0, 0], old: old || 0, vest: 0 } as Avatar));
    await this.o.after; this.queue = [...this.avs]; this.ktx = new KTX2Loader().setTranscoderPath(this.o.basis).setWorkerLimit(this.o.phone ? 1 : 2).detectSupport(this.renderer);
    for (let i = 0; i < 3; i++) void this.pump();
  }
  private async pump() {
    while (this.queue.length) { const a = this.queue.shift()!; this.busy++; try { await this.loadAv(a); } catch (e) { console.warn('insan modeli', a.name, e); } this.busy--; }
    if (!this.busy && this.ktx) { this.ktx.dispose(); this.ktx = null; }
  }
  private async loadAv(a: Avatar) {
    const small = this.o.phone || this.o.low, [buf, tex] = await Promise.all([this.get(a.name + '.bin').then((r) => r.arrayBuffer()), this.ktx!.loadAsync(this.o.base + a.name + (small ? '_s' : '') + '.ktx2')]);
    const raw = gunzipSync(new Uint8Array(buf)), dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength), m = a.meta.v;
    for (let i = 0; i < NB; i++) { for (let k = 0; k < 3; k++) a.bp[i * 3 + k] = dv.getFloat32((i * 7 + k) * 4, true); for (let k = 0; k < 4; k++) a.bq[i * 4 + k] = dv.getFloat32((i * 7 + 3 + k) * 4, true); }
    const q = new THREE.Quaternion(), v = new THREE.Vector3(); for (let i = 1; i < NB; i++) { const p = PARENT[i]; q.fromArray(a.bq, p * 4).invert(); v.set(a.bp[i * 3] - a.bp[p * 3], a.bp[i * 3 + 1] - a.bp[p * 3 + 1], a.bp[i * 3 + 2] - a.bp[p * 3 + 2]).applyQuaternion(q); v.toArray(a.off, i * 3); }
    a.hip = a.bp[1]; a.hipK = a.hip / this.hipRef[a.sex]; a.leg = a.hipK;
    let o = NB * 28; const vb = new Uint8Array(m * 24); for (let k = 0; k < 24; k++) { let p = 0; for (let j = 0; j < m; j++) { p = (p + raw[o + k * m + j]) & 255; vb[j * 24 + k] = p; } } o += m * 24;
    const sub = (off: number, bytes: number) => { const u = new Uint8Array(m * bytes); for (let j = 0; j < m; j++) for (let k = 0; k < bytes; k++) u[j * bytes + k] = vb[j * 24 + off + k]; return u; };
    const at = { position: new THREE.BufferAttribute(new Int16Array(sub(0, 8).buffer), 4, true), nk: new THREE.BufferAttribute(new Int8Array(sub(8, 4).buffer), 4, true), uv: new THREE.BufferAttribute(new Uint16Array(sub(12, 4).buffer), 2, true), bi: new THREE.BufferAttribute(sub(16, 4), 4, true), bw: new THREE.BufferAttribute(sub(20, 4), 4, true) };
    for (const L of a.meta.lod) { const ix = new Uint16Array(L); for (let i = 0; i < L; i++) ix[i] = raw[o + i * 2] | (raw[o + i * 2 + 1] << 8); o += L * 2; const g = new THREE.BufferGeometry(); for (const [k, x] of Object.entries(at)) g.setAttribute(k, x); g.setIndex(new THREE.BufferAttribute(ix, 1)); a.geo.push(g); }
    tex.anisotropy = small ? 2 : 4; a.mat = this.material(a, tex); a.ready = true; this.loaded++; if (this.loaded >= 2) this.ready = true;
  }
  private material(a: Avatar, tex: THREE.Texture) {
    const lin = (c?: number[] | null) => { if (!c) return 0.25; const k = new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace); return Math.max(0.012, (k.r + k.g + k.b) / 3); };
    const avg = new THREE.Vector3(lin(a.meta.top), lin(a.meta.bot), lin(a.meta.scarf)), std = !(this.o.phone || this.o.low), m = std ? new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.9 }) : new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uBones: this.uB, uTex: { value: tex }, uAvg: { value: avg }, uHalf: { value: a.meta.scarf ? 0.24 : 0.5 } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS)
        .replace('#include <beginnormal_vertex>', 'mat4 skM = skinM(); vec3 objectNormal = mat3(skM) * nk.xyz;').replace('#include <begin_vertex>', 'vec3 transformed = (skM * vec4(position * 2.0, 1.0)).xyz; vU = uv; vK = nk.w; vTop = iTop; vBot = iBot; vAcc = iAcc;');
      let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PARS).replace('#include <map_fragment>', FRAG_MAP);
      if (std) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, vK > 0.8 ? 0.6 : 0.52, max(gSkin, step(0.8, vK)));')
        // kumaş kıvrımları: dokudaki açık-koyu farkından kabartma (yalnız yakında)
        .replace('#include <normal_fragment_maps>', `{ float near = 1.0 - smoothstep(5.0, 16.0, length(vViewPosition)); if (near > 0.0 && vK < 0.8) { vec2 ux = dFdx(vU), uy = dFdy(vU); float s = max(1.0, 0.0012 / max(length(ux) + length(uy), 1e-6)); ux *= s; uy *= s;
          vec3 W3 = vec3(0.3333); float h0 = sqrt(dot(texture2D(uTex, vU).rgb, W3)), hx = (sqrt(dot(texture2D(uTex, vU + ux).rgb, W3)) - h0) / s, hy = (sqrt(dot(texture2D(uTex, vU + uy).rgb, W3)) - h0) / s;
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx); float dt = dot(sx, R1) * faceDirection; vec3 gr = sign(dt) * (hx * R1 + hy * R2) * 0.009 * near * (1.0 - 0.6 * gSkin); normal = normalize(abs(dt) * normal - gr); } }`)
        // ten: gölge sınırında kızıl geçiş
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.055, 0.018, 0.010) * gSkin * reflectedLight.directDiffuse.r;');
      sh.fragmentShader = f;
    };
    m.customProgramCacheKey = () => (std ? 'crowd-std' : 'crowd-lam'); return m;
  }
  // ---------- kişiler ----------
  clip(sex: 'm' | 'f', name: string) { return this.clips.get(`${sex}_${name}`)!; }
  /** hazır modellerden rolüne ve sıklığına göre birini seçer */
  pick(role?: Role | 'adult' | 'kid', rnd: () => number = Math.random): Avatar | null {
    let s = 0; const ok = (a: Avatar) => a.ready && (!role ? a.role !== 'worker' && a.role !== 'police' : role === 'adult' ? a.role === 'm' || a.role === 'f' : role === 'kid' ? a.role === 'girl' || a.role === 'boy' : a.role === role);
    const w = (a: Avatar) => (!role && (a.role === 'girl' || a.role === 'boy') ? a.w * 0.45 : a.w); for (const a of this.avs) if (ok(a)) s += w(a); if (!s) return null; let r = rnd() * s; for (const a of this.avs) if (ok(a) && (r -= w(a)) <= 0) return a; return null;
  }
  /** yeni kişi: model, giysi renkleri, boy, yürüyüş tarzı */
  make(role?: Role | 'adult' | 'kid', rnd: () => number = Math.random): Actor | null {
    const av = this.pick(role, rnd); if (!av) return null; const g = av.old ? (rnd() < 0.6 ? 'slow' : 'walk3') : ['walk0', 'walk1', 'walk3', 'walk0', 'walk1', 'walk3', 'walk0', 'walk2'][Math.floor(rnd() * 8)], a = new Actor(av, this.clip(av.sex, g));
    this.dress(a, rnd); const kid = av.role === 'girl' || av.role === 'boy'; a.sc = kid ? 0.82 + rnd() * 0.22 : av.sex === 'f' ? 0.92 + rnd() * 0.09 : 0.93 + rnd() * 0.1; this.idle(a, 0, rnd); a.gaitK = 0.95 + rnd() * 0.1; return a;
  }
  private set4(o: number[], hex: string, k: number) { this.C.set(hex); { const g = (this.C.r + this.C.g + this.C.b) / 3; this.C.lerp(this.C2.setRGB(g, g, g), 0.16); } o[0] = this.C.r; o[1] = this.C.g; o[2] = this.C.b; o[3] = k; }
  dress(a: Actor, rnd: () => number = Math.random) {
    const t = a.av.tints, P = (l: string[]) => l[Math.floor(rnd() * l.length)]; a.top[3] = a.bot[3] = a.acc[3] = 0;
    if (t & 4) { const c = P(COAT); if (rnd() < 0.8) { this.set4(a.top, c, 0.92); this.set4(a.bot, a.av.name === 'Female_Adult_06' || rnd() < 0.6 ? c : P(BOTS), 0.92); } if (rnd() < 0.85) this.set4(a.acc, P(SCARF), 0.92); return; }
    if (t & 1 && rnd() < 0.72) this.set4(a.top, P(TOPS), 0.9); if (t & 2 && rnd() < 0.6) this.set4(a.bot, P(BOTS), 0.88);
  }
  /** renk zorla (olay yerindeki kişiler, satıcılar) */
  tint(a: Actor, top?: string, bot?: string) { if (top && a.av.tints & 1) this.set4(a.top, top, 0.92); if (bot && a.av.tints & 2) this.set4(a.bot, bot, 0.9); }
  idle(a: Actor, fade = 0.5, rnd: () => number = Math.random) { const r = rnd(), n = r < 0.42 ? 'idle0' : r < 0.7 ? 'idle1' : r < 0.9 ? 'idle2' : 'look'; const c = this.clip(a.av.sex, n); if (c) a.act.play(c, fade, 0, 0, false, rnd() * c.dur * 0.9); }
  play(a: Actor, name: string, fade = 0.4, from = 0, to = 0, once = false, t = -1) { const c = this.clip(a.av.sex, name); if (c) a.act.play(c, fade, from, to < 0 ? c.dur + to : to, once, t); return c; }
  /** üst gövdeye jest bindirir (yürürken telefon, konuşma, şemsiye). null: bırak */
  gesture(a: Actor, name: string | null, mask: Float32Array = MASK.arms, from = 0, to = 0, t = -1) { if (!name) { a.woT = 0; return; } const c = this.clip(a.av.sex, name); if (!c) return; if (a.over.c !== c || a.woT === 0) a.over.play(c, a.wo > 0.05 ? 0.4 : 0, from, to < 0 ? c.dur + to : to, false, t); a.mask = mask; a.woT = 1; }

  // ---------- duruş hesabı ----------
  private samp(c: Clip, t: number, out: Float64Array, hp: Float64Array, wrap: boolean) {
    const f = t * c.fps, i0 = Math.min(c.n - 1, Math.max(0, Math.floor(f))), i1 = i0 + 1 < c.n ? i0 + 1 : wrap ? 0 : i0, k = f - i0, D = this.data, a = c.o + i0 * CH, b = c.o + i1 * CH, S = 1 / 32000;
    for (let j = 0; j < 3; j++) hp[j] = (D[a + j] + (D[b + j] - D[a + j]) * k) / 8000;
    for (let i = 0, p = a + 3, r = b + 3, o = 0; i < NB; i++, p += 3, r += 3, o += 4) {
      const ax = D[p] * S, ay = D[p + 1] * S, az = D[p + 2] * S, aw = Math.sqrt(Math.max(0, 1 - ax * ax - ay * ay - az * az)); let bx = D[r] * S, by = D[r + 1] * S, bz = D[r + 2] * S, bw = Math.sqrt(Math.max(0, 1 - bx * bx - by * by - bz * bz));
      if (ax * bx + ay * by + az * bz + aw * bw < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; }
      out[o] = ax + (bx - ax) * k; out[o + 1] = ay + (by - ay) * k; out[o + 2] = az + (bz - az) * k; out[o + 3] = aw + (bw - aw) * k;
    }
  }
  private mix(o: Float64Array, b: Float64Array, k: number, mask: Float32Array | null) { for (let i = 0; i < NB; i++) { const w = mask ? k * mask[i] : k; if (w <= 0) continue; const p = i * 4, d = o[p] * b[p] + o[p + 1] * b[p + 1] + o[p + 2] * b[p + 2] + o[p + 3] * b[p + 3], s = d < 0 ? -w : w, u = 1 - w; for (let j = 0; j < 4; j++) o[p + j] = o[p + j] * u + b[p + j] * s; } }
  private layer(L: Layer, out: Float64Array, hp: Float64Array) { this.samp(L.c!, L.t, out, hp, !L.once); if (L.f < 1 && L.pc) { const e = L.f * L.f * (3 - 2 * L.f); this.samp(L.pc, L.pt, this.tq, this.hp2, false); this.mix(out, this.tq, 1 - e, null); for (let j = 0; j < 3; j++) hp[j] += (this.hp2[j] - hp[j]) * (1 - e); } }
  /** hızına göre yürüyüş, tempolu yürüyüş, hafif koşu, koşu: evreleri uyumlu iki parçayı karıştırır */
  private loco(a: Actor, out: Float64Array, hp: Float64Array) {
    const s = a.av.sex, v = a.v / (a.sc * a.av.leg), g = a.gait, L: Clip[] = [g, this.clip(s, 'brisk'), this.clip(s, 'jog'), this.clip(s, 'run')]; let i = 0; const top = [g.v * 1.18, 2.02, 2.5, 9], lo = [g.v * 1.18, 1.85, 2.15, 3.0]; let k = 0;
    if (v > top[0]) { i = v < lo[1] ? 0 : v < lo[2] ? 1 : v < lo[3] ? 2 : 3; if (i < 3) k = Math.min(1, Math.max(0, (v - (i === 0 ? top[0] : lo[i])) / (lo[i + 1] - (i === 0 ? top[0] : lo[i])))); }
    this.samp(L[i], a.ph * L[i].dur, out, hp, true); if (k > 0.01 && i < 3) { this.samp(L[i + 1], a.ph * L[i + 1].dur, this.tq, this.hp2, true); this.mix(out, this.tq, k, null); for (let j = 0; j < 3; j++) hp[j] += (this.hp2[j] - hp[j]) * k; }
    a.age = L[i].v * L[i].dur * (1 - k) + (i < 3 ? L[i + 1].v * L[i + 1].dur * k : 0); // adım çifti uzunluğu (m)
  }
  /** kişinin saatlerini ilerletir: çizilmese de çalışır */
  tick(a: Actor, dt: number) {
    a.act.tick(dt); if (a.wo > 0 || a.woT > 0) { a.over.tick(dt); a.wo += Math.sign(a.woT - a.wo) * Math.min(Math.abs(a.woT - a.wo), dt * 3.2); }
    const wt = a.v < 0.12 ? 0 : Math.min(1, a.v / 0.45); a.wl += (wt - a.wl) * Math.min(1, dt * 7); if (a.wl < 0.004 && wt === 0) a.wl = 0;
    const st = Math.max(0.5, a.age || a.gait.v * a.gait.dur) * a.sc * a.av.leg; a.ph += Math.max(a.v, a.wl > 0 && wt === 0 ? 0.3 : 0) * dt / st; a.ph -= Math.floor(a.ph);
    a.ly += (a.lyT - a.ly) * Math.min(1, dt * 5); a.lp += (a.lpT - a.lp) * Math.min(1, dt * 5);
  }
  private pose(a: Actor, near: boolean) {
    const q = this.lq, hp = this.hp, av = a.av, wq = this.wq, wt = this.wt;
    if (a.wl >= 0.999) this.loco(a, q, hp); else { this.layer(a.act, q, hp); if (a.wl > 0) { const h0 = hp[0], h1 = hp[1], h2 = hp[2]; this.loco(a, this.uq, hp); this.mix(q, this.uq, a.wl, null); hp[0] = h0 + (hp[0] - h0) * a.wl; hp[1] = h1 + (hp[1] - h1) * a.wl; hp[2] = h2 + (hp[2] - h2) * a.wl; } }
    if (a.wo > 0.01 && a.over.c) { const h0 = hp[0], h1 = hp[1], h2 = hp[2]; this.layer(a.over, this.uq, hp); hp[0] = h0; hp[1] = h1; hp[2] = h2; this.mix(q, this.uq, a.wo * a.wo * (3 - 2 * a.wo), a.mask); }
    // zincir: yerel dönüşlerden model uzayına
    for (let i = 0; i < NB; i++) {
      const o = i * 4, p = PARENT[i]; let x = q[o], y = q[o + 1], z = q[o + 2], w = q[o + 3]; const l = 1 / Math.hypot(x, y, z, w); x *= l; y *= l; z *= l; w *= l;
      if (p < 0) { wq[o] = x; wq[o + 1] = y; wq[o + 2] = z; wq[o + 3] = w; wt[0] = hp[0] * av.hipK; wt[1] = hp[1] * av.hipK; wt[2] = hp[2] * av.hipK; continue; }
      const r = p * 4, ax = wq[r], ay = wq[r + 1], az = wq[r + 2], aw = wq[r + 3]; mulq(wq, o, ax, ay, az, aw, x, y, z, w);
      const vx = av.off[i * 3], vy = av.off[i * 3 + 1], vz = av.off[i * 3 + 2], ux = 2 * (ay * vz - az * vy), uy = 2 * (az * vx - ax * vz), uz = 2 * (ax * vy - ay * vx);
      wt[i * 3] = wt[p * 3] + vx + aw * ux + ay * uz - az * uy; wt[i * 3 + 1] = wt[p * 3 + 1] + vy + aw * uy + az * ux - ax * uz; wt[i * 3 + 2] = wt[p * 3 + 2] + vz + aw * uz + ax * uy - ay * ux;
      // bakış: boyun ve baş dünya düşeyinde döner (yarı yarıya), çok yandaysa omuzlar da katılır
      if ((i === B.spine2 || i === B.neck || i === B.head) && (Math.abs(a.ly) > 0.01 || Math.abs(a.lp) > 0.01)) {
        const ky = i === B.spine2 ? 0.18 : i === B.neck ? 0.34 : 0.48, kp = i === B.head ? 0.7 : i === B.neck ? 0.3 : 0, hy = Math.sin((a.ly * ky) / 2), cy = Math.cos((a.ly * ky) / 2); let bx = wq[o], by = wq[o + 1], bz = wq[o + 2], bw = wq[o + 3]; mulq(wq, o, 0, hy, 0, cy, bx, by, bz, bw);
        if (kp && a.lp) { const t = a.ly, hs = Math.sin((a.lp * kp) / 2), cs = Math.cos((a.lp * kp) / 2); bx = wq[o]; by = wq[o + 1]; bz = wq[o + 2]; bw = wq[o + 3]; mulq(wq, o, hs * Math.cos(t), 0, -hs * Math.sin(t), cs, bx, by, bz, bw); }
      }
    }
    if (near && (a.gf || a.gs) && !a.tilt) this.slope(a);
  }
  private T1 = [0, 0, 0];
  /** yokuşta ayaklar yere bassın: kalça alçalır, ayak bileği eğim kadar iner ya da kalkar, diz ona göre kırılır */
  private slope(a: Actor) {
    const wt = this.wt, wq = this.wq, dy: number[] = []; for (const f of [B.lFoot, B.rFoot]) dy.push((wt[f * 3 + 2] * a.gf + wt[f * 3] * a.gs)); const low = Math.min(dy[0], dy[1], 0) * 0.92; for (let i = 0; i < NB; i++) wt[i * 3 + 1] += low;
    [B.lThigh, B.rThigh].forEach((h, s) => {
      const k = h + 1, f = h + 2, toe = h + 3, d = dy[s] - low; if (Math.abs(d) < 0.004) return; const H = h * 3, K = k * 3, F = f * 3;
      const l1 = Math.hypot(wt[K] - wt[H], wt[K + 1] - wt[H + 1], wt[K + 2] - wt[H + 2]), l2 = Math.hypot(wt[F] - wt[K], wt[F + 1] - wt[K + 1], wt[F + 2] - wt[K + 2]);
      const tx = wt[F] - wt[H], ty = wt[F + 1] + d - wt[H + 1], tz = wt[F + 2] - wt[H + 2]; let L = Math.hypot(tx, ty, tz); const Lm = l1 + l2 - 0.004, ks = L > Lm ? Lm / L : 1; L *= ks; const nx = (tx * ks) / L, ny = (ty * ks) / L, nz = (tz * ks) / L;
      // dizin büküldüğü yön: şimdiki dizin eksenden sapması (yoksa ileri)
      let bx = wt[K] - wt[H], by = wt[K + 1] - wt[H + 1], bz = wt[K + 2] - wt[H + 2]; bz += 0.02; const dt = bx * nx + by * ny + bz * nz; bx -= dt * nx; by -= dt * ny; bz -= dt * nz; const bl = Math.hypot(bx, by, bz) || 1, c = (l1 * l1 + L * L - l2 * l2) / (2 * L), e = Math.sqrt(Math.max(0, l1 * l1 - c * c));
      const kx = wt[H] + nx * c + (bx / bl) * e, ky = wt[H + 1] + ny * c + (by / bl) * e, kz = wt[H + 2] + nz * c + (bz / bl) * e, fx = wt[H] + nx * L, fy = wt[H + 1] + ny * L, fz = wt[H + 2] + nz * L;
      this.turn(h, wt[K] - wt[H], wt[K + 1] - wt[H + 1], wt[K + 2] - wt[H + 2], kx - wt[H], ky - wt[H + 1], kz - wt[H + 2]); this.turn(k, wt[F] - wt[K], wt[F + 1] - wt[K + 1], wt[F + 2] - wt[K + 2], fx - kx, fy - ky, fz - kz);
      const ox = fx - wt[F], oy = fy - wt[F + 1], oz = fz - wt[F + 2]; wt[K] = kx; wt[K + 1] = ky; wt[K + 2] = kz; wt[F] = fx; wt[F + 1] = fy; wt[F + 2] = fz; wt[toe * 3] += ox; wt[toe * 3 + 1] += oy; wt[toe * 3 + 2] += oz;
      // taban yokuşa yatar
      const an = -Math.atan(a.gf) * 0.85, hs = Math.sin(an / 2), cs = Math.cos(an / 2); for (const b of [f, toe]) { const o = b * 4; mulq(wq, o, hs, 0, 0, cs, wq[o], wq[o + 1], wq[o + 2], wq[o + 3]); }
    }); void this.T1;
  }
  /** kemiği, a yönü b yönüne gelecek kadar döndürür */
  private turn(i: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number) { const la = Math.hypot(ax, ay, az) || 1, lb = Math.hypot(bx, by, bz) || 1; let x = (ay * bz - az * by) / (la * lb), y = (az * bx - ax * bz) / (la * lb), z = (ax * by - ay * bx) / (la * lb), w = 1 + (ax * bx + ay * by + az * bz) / (la * lb); const l = Math.hypot(x, y, z, w) || 1; x /= l; y /= l; z /= l; w /= l; const o = i * 4, q = this.wq; mulq(q, o, x, y, z, w, q[o], q[o + 1], q[o + 2], q[o + 3]); }
  private write(a: Actor) {
    const d = this.bd, wq = this.wq, wt = this.wt, av = a.av; let o = a.row * NB * 12;
    for (let i = 0; i < NB; i++, o += 12) {
      const p = i * 4, bx = -av.bq[p], by = -av.bq[p + 1], bz = -av.bq[p + 2], bw = av.bq[p + 3], ax = wq[p], ay = wq[p + 1], az = wq[p + 2], aw = wq[p + 3];
      const x = aw * bx + ax * bw + ay * bz - az * by, y = aw * by - ax * bz + ay * bw + az * bx, z = aw * bz + ax * by - ay * bx + az * bw, w = aw * bw - ax * bx - ay * by - az * bz;
      const r0 = 1 - 2 * (y * y + z * z), r1 = 2 * (x * y - z * w), r2 = 2 * (x * z + y * w), r3 = 2 * (x * y + z * w), r4 = 1 - 2 * (x * x + z * z), r5 = 2 * (y * z - x * w), r6 = 2 * (x * z - y * w), r7 = 2 * (y * z + x * w), r8 = 1 - 2 * (x * x + y * y), P0 = av.bp[i * 3], P1 = av.bp[i * 3 + 1], P2 = av.bp[i * 3 + 2];
      d[o] = r0; d[o + 1] = r1; d[o + 2] = r2; d[o + 3] = wt[i * 3] - (r0 * P0 + r1 * P1 + r2 * P2); d[o + 4] = r3; d[o + 5] = r4; d[o + 6] = r5; d[o + 7] = wt[i * 3 + 1] - (r3 * P0 + r4 * P1 + r5 * P2); d[o + 8] = r6; d[o + 9] = r7; d[o + 10] = r8; d[o + 11] = wt[i * 3 + 2] - (r6 * P0 + r7 * P1 + r8 * P2);
    }
  }
  private meshOf(av: Avatar, l: number) {
    let m = av.mesh[l]; if (m) return m; const g = av.geo[l], cap = l === 0 ? 10 : l === 1 ? 24 : 48; const add = (n: string, k: number) => { const x = new THREE.InstancedBufferAttribute(new Float32Array(cap * k), k); x.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, x); }; add('iRow', 1); add('iTop', 4); add('iBot', 4); add('iAcc', 4);
    m = new THREE.InstancedMesh(g, av.mat!, cap); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = this.depth; m.count = 0; av.mesh[l] = m; this.group.add(m); return m;
  }
  /** listedeki kişileri çizer. far: çizim uzaklığı */
  draw(list: Actor[], cam: THREE.PerspectiveCamera, far: number) {
    this.frame++; for (const a of this.avs) a.n.fill(0); this.pn.fill(0); this.sn = 0; if (!this.ready) return; const cx = cam.matrixWorld.elements[12], cy = cam.matrixWorld.elements[13], cz = cam.matrixWorld.elements[14];
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.frus.setFromProjectionMatrix(this.pm); const zoom = cam.projectionMatrix.elements[5] / 1.73, k = this.o.phone ? 0.62 : this.o.low ? 0.7 : this.o.hi ? 1.25 : 1, D = [8 * k, 24 * k, 62 * k]; let row = 0, tris = 0;
    for (const a of list) {
      const dx = a.x - cx, dy = a.y + 1 - cy, dz = a.z - cz, d = Math.sqrt(dx * dx + dy * dy + dz * dz); a.dist = d; if (d > far || row >= this.rows || (dx * dx + dz * dz < 0.36 && dy > -1.4 && dy < 1.4)) continue; // kameranın içine girdiği kişi çizilmez (yakın düzlem yüzü keserdi)
      this.sph.center.set(a.x, a.y + 0.9, a.z); this.sph.radius = d < 25 ? 3.2 : 1.6; if (!this.frus.intersectsSphere(this.sph)) { a.seen = 0; continue; }
      const e = d / zoom, l = e < D[0] ? 0 : e < D[1] ? 1 : e < D[2] ? 2 : 3; a.row = row++; this.pose(a, e < 45); this.write(a); a.lod = l;
      const m = this.meshOf(a.av, l), n = a.av.n[l]; if (n >= m.instanceMatrix.count) continue; a.av.n[l]++; tris += a.av.meta.lod[l] / 3;
      this.q.setFromAxisAngle(this.A.set(0, 1, 0), a.yaw); if (a.lean) { this.qa.setFromAxisAngle(this.A.set(1, 0, 0), a.lean); this.q.multiply(this.qa); } if (a.tilt) { this.qa.setFromAxisAngle(this.A.set(a.tx, 0, a.tz), a.tilt); this.q.premultiply(this.qa); }
      this.M.compose(this.P.set(a.x, a.y, a.z), this.q, this.S.setScalar(a.sc)); m.setMatrixAt(n, this.M); const g = m.geometry.attributes; (g.iRow.array as Float32Array)[n] = a.row; (g.iTop.array as Float32Array).set(a.top, n * 4); (g.iBot.array as Float32Array).set(a.bot, n * 4); (g.iAcc.array as Float32Array).set(a.acc, n * 4);
      if (a.hold && d < 70) this.held(a); if (e < 42) this.contact(a);
    }
    let calls = 0; for (const a of this.avs) for (let l = 0; l < 4; l++) { const m = a.mesh[l]; if (!m) continue; m.count = a.n[l]; m.visible = a.n[l] > 0; if (!m.visible) continue; calls++; m.instanceMatrix.needsUpdate = true; for (const k of ['iRow', 'iTop', 'iBot', 'iAcc']) m.geometry.attributes[k].needsUpdate = true; }
    this.props.forEach((m, i) => { m.count = this.pn[i]; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    { const m = this.soles; m.count = this.sn; m.visible = this.sn > 0; m.instanceMatrix.needsUpdate = true; m.geometry.attributes.iA.needsUpdate = true; }
    if (row) this.bones.needsUpdate = true; this.stats = { drawn: row, calls, tris };
  }
  // ---------- ayak altı ----------
  /** ayağın yere değdiği yerdeki koyuluk: ayak kalktıkça küçülüp açılır (gölge haritası ince bacağı kaçırıyor, kişi havada görünüyordu) */
  private soles!: THREE.InstancedMesh; private sn = 0; private SM = new THREE.Matrix4();
  private buildSoles() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), n = this.o.phone ? 90 : 220, a = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', a);
    const m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6,
      vertexShader: 'attribute float iA; varying vec2 vP; varying float vA; void main(){ vP = uv * 2.0 - 1.0; vA = iA; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vP; varying float vA; void main(){ float r = 1.0 - min(1.0, length(vP)); gl_FragColor = vec4(vec3(1.0 - vA * r * r * (3.0 - 2.0 * r)), 1.0); }' }), n); m.count = 0; m.frustumCulled = false; m.renderOrder = 3; this.group.add(m); this.soles = m;
  }
  private blob(a: Actor, x: number, z: number, dx: number, dz: number, w: number, l: number, k: number) {
    const m = this.soles; if (this.sn >= m.instanceMatrix.count) return; const y = x * a.gs + z * a.gf - a.lift / a.sc + 0.012; this.X.set(dz * w, (dz * a.gs - dx * a.gf) * w, -dx * w); this.Z.set(dx * l, (dx * a.gs + dz * a.gf) * l, dz * l); this.Y.set(0, 1, 0); this.SM.makeBasis(this.X, this.Y, this.Z).setPosition(x, y, z).premultiply(this.M); m.setMatrixAt(this.sn, this.SM); (m.geometry.attributes.iA.array as Float32Array)[this.sn++] = k;
  }
  private contact(a: Actor) {
    const wt = this.wt, bp = a.av.bp; for (const f of [B.lFoot, B.rFoot]) { const i = f * 3, t = i + 3, x = wt[i] * 0.4 + wt[t] * 0.6, z = wt[i + 2] * 0.4 + wt[t + 2] * 0.6, h = (Math.min(wt[i + 1] - bp[i + 1], wt[t + 1] - bp[t + 1]) - x * a.gs - z * a.gf) * a.sc + a.lift, k = 1 - Math.max(0, h) / 0.2; if (k < 0.1) continue; let dx = wt[t] - wt[i], dz = wt[t + 2] - wt[i + 2]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; this.blob(a, x, z, dx, dz, 0.17 + 0.1 * k, 0.3 + 0.14 * k, 0.72 * k * k); }
    const py = wt[1] * a.sc + a.lift; if (py < 0.62 && !a.lift) this.blob(a, wt[0], wt[2], 0, 1, 0.8, 1.1, 0.6 * (1 - py / 0.7)); // yerde yatan, çömelen
  }
  // ---------- eldekiler ----------
  private buildProps() {
    const paint = (g: THREE.BufferGeometry, hex: string) => { g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }, join = (l: THREE.BufferGeometry[]) => { const o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) { const n = l.reduce((s, g) => s + g.attributes[k].array.length, 0), a = new Float32Array(n); let p = 0; for (const g of l) { a.set(g.attributes[k].array as Float32Array, p); p += g.attributes[k].array.length; } o.setAttribute(k, new THREE.BufferAttribute(a, 3)); } return o; };
    // telefon; şemsiye (sap elde, tente başın üstünde); kâğıt torba
    const phone = paint(new THREE.BoxGeometry(0.072, 0.15, 0.009), '#0e1014'); const can = new THREE.SphereGeometry(0.56, 16, 5, 0, Math.PI * 2, 0, 1.02).scale(1, 0.62, 1), cp = can.attributes.position; for (let i = 0; i < cp.count; i++) { const an = Math.atan2(cp.getZ(i), cp.getX(i)), r = Math.hypot(cp.getX(i), cp.getZ(i)), s = Math.abs(Math.cos(an * 4)); cp.setY(i, cp.getY(i) - 0.05 * r * r * (1 - s) * 4 - 0.28); } can.computeVertexNormals();
    const umb = join([paint(can.translate(0, 0.86, 0), '#ffffff'), paint(new THREE.CylinderGeometry(0.008, 0.008, 1.0, 6).translate(0, 0.43, 0), '#3a3d42'), paint(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8).translate(0, -0.03, 0), '#1c1d20')]);
    const bag = join([paint(new THREE.BoxGeometry(0.27, 0.32, 0.12).translate(0, -0.36, 0), '#ffffff'), paint(new THREE.TorusGeometry(0.075, 0.006, 4, 10, Math.PI).translate(0, -0.2, 0.04).scale(1, 1, 1), '#ffffff'), paint(new THREE.TorusGeometry(0.075, 0.006, 4, 10, Math.PI).translate(0, -0.2, -0.04), '#ffffff')]);
    const rod = join([paint(new THREE.CylinderGeometry(0.004, 0.013, 3.6, 5).translate(0, 1.5, 0), '#2a2a2a'), paint(new THREE.CylinderGeometry(0.017, 0.017, 0.4, 6).translate(0, -0.1, 0), '#7a5a3a'), paint(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8).rotateZ(Math.PI / 2).translate(0, 0.06, 0.035), '#9aa0a6')]);
    this.props = [phone, umb, bag, rod].map((g, i) => { const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: i ? 0.8 : 0.35, side: i === 1 ? THREE.DoubleSide : THREE.FrontSide }), 60); m.count = 0; m.frustumCulled = false; m.castShadow = i > 0; m.receiveShadow = true; this.group.add(m); return m; });
  }
  private hm(bone: number, a: Actor) { const p = bone * 4, t = bone * 3; this.H.compose(this.P.set(this.wt[t], this.wt[t + 1], this.wt[t + 2]), this.qa.set(this.wq[p], this.wq[p + 1], this.wq[p + 2], this.wq[p + 3]), this.S.set(1, 1, 1)); this.H.premultiply(this.M); void a; return this.H; }
  private X = new THREE.Vector3(); private Y = new THREE.Vector3(); private Z = new THREE.Vector3(); private T = new THREE.Vector3(); private PM = new THREE.Matrix4();
  private held(a: Actor) {
    const put = (i: number, m: THREE.Matrix4, hex: number) => { const im = this.props[i], n = this.pn[i]; if (n >= im.instanceMatrix.count) return; im.setMatrixAt(n, m); im.setColorAt(n, this.C.set(hex)); this.pn[i]++; };
    if (a.hold & 1) { const h = this.hm(B.rHand, a).elements; this.X.set(h[0], h[1], h[2]); this.Y.set(h[4], h[5], h[6]); this.Z.set(h[8], h[9], h[10]); this.T.set(h[12], h[13], h[14]).addScaledVector(this.X, 0.085).addScaledVector(this.Y, -0.035); this.PM.makeBasis(this.Z.clone(), this.X.clone(), this.Y.clone()).setPosition(this.T); put(0, this.PM, 0xffffff); }
    if (a.hold & 2) { const h = this.hm(B.lHand, a).elements; this.T.set(h[12] + h[0] * 0.08, h[13] + h[1] * 0.08, h[14] + h[2] * 0.08); this.qa.setFromAxisAngle(this.A.set(Math.cos(a.yaw), 0, -Math.sin(a.yaw)), 0.12); this.PM.compose(this.T, this.qa, this.S.setScalar(1)); put(1, this.PM, a.holdCol); }
    // torba sağ elde; o el telefon tutuyorsa sol kolun dirseğine asılır
    if (a.hold & 4) { const arm = (a.hold & 1) > 0, h = this.hm(arm ? B.lFore : B.rHand, a).elements, u = arm ? 0.035 : 0.07; this.T.set(h[12] + h[0] * u, h[13] + h[1] * u + (arm ? 0.09 : 0), h[14] + h[2] * u); this.qa.setFromAxisAngle(this.A.set(0, 1, 0), a.yaw + Math.PI / 2 + Math.sin(a.ph * 6.28) * 0.12); this.q.setFromAxisAngle(this.A.set(Math.cos(a.yaw), 0, -Math.sin(a.yaw)), Math.sin(a.ph * 6.28) * 0.12 * a.wl); this.qa.premultiply(this.q); this.PM.compose(this.T, this.qa, this.S.setScalar(1)); put(2, this.PM, a.bagCol); }
    if (a.hold & 8) { const h = this.hm(B.rHand, a).elements; this.T.set(h[12] + h[0] * 0.08, h[13] + h[1] * 0.08, h[14] + h[2] * 0.08); this.qa.setFromAxisAngle(this.A.set(Math.cos(a.yaw), 0, -Math.sin(a.yaw)), 0.92); this.PM.compose(this.T, this.qa, this.S.setScalar(1)); put(3, this.PM, 0xffffff); }
  }
}
