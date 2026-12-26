// Fiziksel tabanlı yüzeyler: 17 fotoğraf dokusu (renk, kabartma, pürüz, yükseklik, oyuk gölgesi) tek doku dizisinde durur; zemin, bina, anıt, eşya hepsi buradan okur.
// Dokular hazır gelmezse (yavaş ağ) nesneler düz renk ve ortalama pürüzle görünür, oyun beklemez.
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { getBin } from '../net';

/** katman sırası (tools/yuzey.py) */
export const Y = { asfalt: 0, parke: 1, arnavut: 2, plaka: 3, cim: 4, toprak: 5, siva: 6, beton: 7, kesmetas: 8, bosaj: 9, tugla: 10, kiremit: 11, kursun: 12, kaya: 13, ahsap: 14, mermer: 15, rogar: 16 } as const;
/** ortalama renk (doğrusal) ve pürüz: doku yokken bunlar kullanılır, bina rengi dokuya bunlara göre çarpılır */
const ORT: [number, number, number, number][] = [[0.088, 0.087, 0.086, 0.861], [0.27, 0.262, 0.245, 0.764], [0.2, 0.19, 0.175, 0.678], [0.315, 0.295, 0.262, 0.633], [0.105, 0.128, 0.042, 0.833], [0.15, 0.117, 0.083, 0.848], [0.66, 0.65, 0.625, 0.845], [0.43, 0.425, 0.41, 0.795], [0.4, 0.355, 0.275, 0.816], [0.359, 0.315, 0.25, 0.828], [0.29, 0.165, 0.115, 0.788], [0.26, 0.128, 0.084, 0.828], [0.27, 0.285, 0.3, 0.552], [0.19, 0.175, 0.15, 0.805], [0.35, 0.33, 0.3, 0.75], [0.619, 0.6, 0.559, 0.422], [0.111, 0.117, 0.118, 0.541]];
/** bir doku karesinin gerçek boyu (metre) */
const BOY = [1.55, 0.92, 1.32, 2.4, 2.2, 1.9, 2.2, 2.6, 2.0, 1.9, 1.02, 1.6, 2.16, 2.3, 3.2, 2.2, 1.15];
const bos = () => { const t = new THREE.DataArrayTexture(new Uint8Array(17 * 4).fill(128), 1, 1, 17); t.needsUpdate = true; return t; };
export const yuzU = { tYr: { value: bos() as THREE.Texture }, tYn: { value: bos() as THREE.Texture }, /** 0: dokular henüz yok */ uYz: { value: 0 }, uYm: { value: ORT.map((q) => new THREE.Vector4(...q)) }, uYb: { value: BOY } };
/** hafif: telefonda çift örnekleme ve ince ayrıntı kapalı */
export const yuzFx = { hafif: false };

/** gölgelendirici işlevleri. Yuz: c renk, ao oyuk, n (x sağa, y yukarı) kabartma, r pürüz, h yükseklik */
export const YUZ_GLSL = `
precision highp sampler2DArray;
uniform sampler2DArray tYr; uniform sampler2DArray tYn; uniform float uYz; uniform vec4 uYm[17]; uniform float uYb[17];
struct Yuz { vec3 c; float ao; vec2 n; float r; float h; };
float yzL(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
Yuz yzDuz(int l){ vec4 m = uYm[l]; return Yuz(m.rgb, 1.0, vec2(0.0), m.a, 0.5); }
/* m: yüzeyde metre; dx, dy: ekran türevleri (metre) */
Yuz yuz(int l, vec2 m, vec2 dx, vec2 dy){ if (uYz < 0.5) return yzDuz(l); float b = 1.0 / uYb[l]; vec2 k = l == 11 ? vec2(b, 1.0 / 1.44) : vec2(b); vec4 a = textureGrad(tYr, vec3(m * k, float(l)), dx * k, dy * k), n = textureGrad(tYn, vec3(m * k, float(l)), dx * k, dy * k); return Yuz(a.rgb, a.a, n.rg * 2.0 - 1.0, n.b, n.a); }
Yuz yzKar(Yuz a, Yuz b, float t){ return Yuz(mix(a.c, b.c, t), mix(a.ao, b.ao, t), mix(a.n, b.n, t), mix(a.r, b.r, t), mix(a.h, b.h, t)); }
/* tekrarı gizleyen örnekleme: doku, yavaş değişen bir gürültüye göre kaydırılmış iki kopyasının karışımıdır (g: 0-1 gürültü) */
Yuz yuzN(int l, vec2 m, vec2 dx, vec2 dy, float g){
#ifdef HAFIF
  return yuz(l, m, dx, dy);
#else
  float q = g * 6.0, i = floor(q), f = fract(q); vec2 oa = vec2(skh(i * 3.1 + 1.0), skh(i * 7.7 + 2.0)) * 9.0, ob = vec2(skh(i * 3.1 + 4.1), skh(i * 7.7 + 9.7)) * 9.0; Yuz a = yuz(l, m + oa, dx, dy); if (f < 0.15) return a; Yuz b = yuz(l, m + ob, dx, dy); return yzKar(a, b, smoothstep(0.35, 0.65, f - 0.25 * (a.h - b.h)));
#endif
}
/* tek düzlemli dünya eşlemesi: yüzeyin baktığı yöne göre duvar ya da zemin. N: yüzey normali (dünya), t, b: teğet ve yukarı yön */
vec2 yzEs(vec3 p, vec3 N, out vec3 t, out vec3 b){ float d = length(N.xz); if (abs(N.y) > 0.72 || d < 1e-3) { t = vec3(1.0, 0.0, 0.0); b = vec3(0.0, 0.0, -1.0); return p.xz; } float az = floor(atan(N.x, N.z) * 2.5464791 + 0.5) * 0.39269908; t = vec3(cos(az), 0.0, -sin(az)); b = normalize(cross(N, t)); return vec2(dot(p, t), -p.y / max(d, 0.35)); }
`;

/** Lambert yerine kullanılan ortak fiziksel malzeme: köşe rengi ya da düz renk + ince yüzey dokusu (kabartma, pürüz, hafif kir).
 *  yz: katman · yzK: doku rengi ne kadar karışır (0 yalnız köşe rengi) · yzN: kabartma gücü */
export interface PbrOpts extends THREE.MeshStandardMaterialParameters { yz?: number; yzK?: number; yzN?: number }
export function pbr(o: PbrOpts = {}): THREE.MeshStandardMaterial {
  const { yz = Y.beton, yzK = 0.55, yzN = 0.7, ...p } = o, m = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0, ...p }); m.userData.yz = { yz, yzK, yzN }; yuzeyEkle(m, yz, yzK, yzN); return m;
}
/** hazır bir standart malzemeye yüzey dokusu ekler (kendi onBeforeCompile'ı varsa ondan sonra) */
export function yuzeyEkle(m: THREE.MeshStandardMaterial, yz: number, yzK: number, yzN: number) {
  m.defines = { ...(m.defines || {}), ...(yuzFx.hafif ? { HAFIF: 1 } : {}) };
  m.onBeforeCompile = (sh) => { yuzeyYama(sh, yz, yzK, yzN); };
  m.customProgramCacheKey = () => `pbr${yz}_${yzK}_${yzN}${yuzFx.hafif ? 'h' : ''}${m.roughness}`;
}
/** gölgelendirici metnine yüzey dokusunu işler (özel yaması olan malzemeler kendi değişikliklerinden sonra çağırır) */
export function yuzeyYama(sh: THREE.WebGLProgramParametersWithUniforms, yz: number, yzK: number, yzN: number) {
  Object.assign(sh.uniforms, yuzU);
  sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${YUZ_GLSL}\nYuz gYz = Yuz(vec3(1.0), 1.0, vec2(0.0), 0.8, 0.5); vec3 gYt = vec3(1.0, 0.0, 0.0); vec3 gYb = vec3(0.0, 1.0, 0.0);`)
    .replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
  { vec3 wp = cameraPosition - vViewPosition * mat3(viewMatrix), wN = normalize(cross(dFdx(wp), dFdy(wp))); if (dot(wN, cameraPosition - wp) < 0.0) wN = -wN; vec2 dxm; vec2 q = yzEs(wp, wN, gYt, gYb); vec2 dx = vec2(dot(dFdx(wp), gYt), -dot(dFdx(wp), gYb)), dy = vec2(dot(dFdy(wp), gYt), -dot(dFdy(wp), gYb)); if (abs(wN.y) > 0.72) { dx = dFdx(wp).xz; dy = dFdy(wp).xz; }
    float pm = max(length(dx), length(dy)); if (pm < 0.14) { gYz = yuz(${yz}, q, dx, dy); gYz.n *= ${yzN.toFixed(2)} * (1.0 - smoothstep(0.05, 0.14, pm)); diffuseColor.rgb *= mix(vec3(1.0), gYz.c / uYm[${yz}].rgb, ${yzK.toFixed(2)} * (1.0 - smoothstep(0.08, 0.14, pm))); gOyuk = mix(1.0, gYz.ao, 0.8); } }`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor * mix(1.0, gYz.r / uYm[${yz}].a, uYz * 0.8), 0.04, 1.0);`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + (viewMatrix * vec4(gYt * gYz.n.x + gYb * gYz.n.y, 0.0)).xyz);');
}

/** ETC2 dokuyu kabul edip simsiyah okuyan sürücü var (Apple'ın iPhone benzetiminde bütün zemin ve binalar kararıyordu). İlk doku küçük bir deneme çizimiyle sınanır; okunmuyorsa bütün dokular sıkıştırmasız açılır */
export const dokuFx = { etcYok: false };
export function ktxKur(basis: string, isci: number, r: THREE.WebGLRenderer): KTX2Loader {
  const k = new KTX2Loader().setTranscoderPath(basis).setWorkerLimit(isci).detectSupport(r); if (dokuFx.etcYok) Object.assign((k as unknown as { workerConfig: Record<string, boolean> }).workerConfig, { etc1Supported: false, etc2Supported: false, pvrtcSupported: false }); return k;
}
/** dizideki katmanların çoğu siyahtan farklı bir renk veriyor mu */
function okunuyor(r: THREE.WebGLRenderer, t: THREE.Texture, n = 17): boolean {
  try {
    const rt = new THREE.WebGLRenderTarget(n, 1, { depthBuffer: false }), m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { t: { value: t } }, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'precision highp sampler2DArray; uniform sampler2DArray t; out vec4 o; void main(){ o = vec4(sqrt(textureLod(t, vec3(0.5, 0.5, floor(gl_FragCoord.x)), 6.0).rgb), 1.0); }' });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), s = new THREE.Scene(), eski = r.getRenderTarget(), p = new Uint8Array(n * 4); q.frustumCulled = false; s.add(q); r.setRenderTarget(rt); r.render(s, new THREE.Camera()); r.readRenderTargetPixels(rt, 0, 0, n, 1, p); r.setRenderTarget(eski); rt.dispose(); m.dispose(); q.geometry.dispose();
    let dolu = 0; for (let i = 0; i < n; i++) if (p[i * 4] + p[i * 4 + 1] + p[i * 4 + 2] > 24) dolu++; return dolu > n / 2;
  } catch { return true; }
}
/** doku dizilerini yükler: katmanlar tek dosyada art arda gelir, her biri ekran kartının kendi sıkışık biçimine çevrilip tek diziye dizilir */
/** renk: 512 ya da 1024 piksel, kabartma: ayrı seçilir (en büyük dosya odur) */
export async function loadSurfaces(base: string, basis: string, renderer: THREE.WebGLRenderer, renk: 512 | 1024, kab: 512 | 1024): Promise<boolean> {
  const small = renk < 1024;
  try {
    let ktx = ktxKur(basis, small ? 1 : 3, renderer);
    const dizi = async (k: 'r' | 'n', S: number) => {
      const b = await getBin(`${base}${k}_${S}.bin`), dv = new DataView(b), n = dv.getUint32(0, true), par: ArrayBuffer[] = []; let o = 4 + 4 * n; for (let i = 0; i < n; i++) { const l = dv.getUint32(4 + 4 * i, true); par.push(b.slice(o, o + l)); o += l; }
      const T = await Promise.all(par.map((p) => new Promise<THREE.CompressedTexture>((ok, no) => (ktx as unknown as { parse: (b: ArrayBuffer, ok: (t: THREE.CompressedTexture) => void, no: (e: unknown) => void) => void }).parse(p, ok, no)))), f = T[0].format;
      if (T.some((t) => t.format !== f || t.mipmaps!.length !== T[0].mipmaps!.length)) throw new Error('katman biçimleri farklı');
      const mips = T[0].mipmaps!.map((m, l) => { const u = m.data as unknown as Uint8Array, d = new Uint8Array(u.byteLength * n); T.forEach((t, i) => { const q = t.mipmaps![l].data as unknown as Uint8Array; d.set(new Uint8Array(q.buffer, q.byteOffset, q.byteLength), i * u.byteLength); }); return { data: d, width: m.width, height: m.height }; });
      let t: THREE.Texture;
      if ((f as number) === THREE.RGBAFormat) { const q = new THREE.DataArrayTexture(mips[0].data, S, S, n); q.generateMipmaps = true; t = q; } // sıkıştırma desteklenmiyorsa
      else t = new THREE.CompressedArrayTexture(mips as unknown as ImageData[], S, S, n, f as THREE.CompressedPixelFormat, T[0].type);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = Math.min(small ? 4 : 8, renderer.capabilities.getMaxAnisotropy()); t.colorSpace = k === 'r' ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; T.forEach((q) => q.dispose()); renderer.initTexture(t); return t;
    };
    let [r, n] = await Promise.all([dizi('r', renk), dizi('n', Math.min(kab, 512))]);
    if (!okunuyor(renderer, r)) { dokuFx.etcYok = true; console.warn('ETC2 doku okunmuyor, sıkıştırmasız açılıyor'); r.dispose(); n.dispose(); ktx.dispose(); ktx = ktxKur(basis, 1, renderer); kab = 512; [r, n] = await Promise.all([dizi('r', 512), dizi('n', 512)]); }
    yuzU.tYr.value = r; yuzU.tYn.value = n; yuzU.uYz.value = 1;
    if (kab > 512) setTimeout(() => { dizi('n', kab).then((q) => { yuzU.tYn.value = q; n.dispose(); }).catch(() => { /* küçük boy kalır */ }).finally(() => ktx.dispose()); }, 2500); else ktx.dispose(); // ayrıntılı kabartma, oyun açıldıktan sonra arka planda gelir
    return true;
  } catch (e) { console.warn('yüzey dokuları yüklenemedi, düz renk kullanılıyor', e); return false; }
}
