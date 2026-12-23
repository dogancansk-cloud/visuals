// Yeni görüntü: elle boyanmış dokular, çizgisiz, yumuşak gölge. Yalnız görünümü değiştirir; oyun kuralları bu dosyayı bilmez.
import * as THREE from 'three';

/** yeni tarz şimdilik Galata'da; diğer üç pist onaydan sonra geçecek */
export const NEW = !['kc', 'bg', 'sa'].includes(new URLSearchParams(location.search).get('pist') || '');

const URLS = import.meta.glob('../assets/tex/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const url = (n: string) => URLS[`../assets/tex/${n}.webp`];
/** dokular: tonlanabilir olanların ortalama parlaklığı (doğrusal) çarpan olarak saklanır */
export const TX: Record<string, THREE.Texture> = {};
export let FAC: { col: THREE.DataArrayTexture; glow: THREE.DataArrayTexture } | null = null;
export const FAC_WIN = 12, FAC_SHOP = 8;
const MOB = matchMedia('(pointer: coarse)').matches;
const EXTRA = ['crate', 'pad'];
const REPEAT = ['road', 'planks', 'wood', 'curb', 'wall', 'stone', 'pave', 'tiles', 'plaster', 'plaster_m', 'grass', 'dirt', 'leaves', 'bark', 'water', 'fur', 'noise'];
const DATA = new Set(['plaster_m', 'water', 'noise', 'fur', 'clouds', 'fx']);

const img = (n: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('doku: ' + n)); i.decoding = 'async'; i.src = url(n); });
function tex(i: HTMLImageElement, n: string, repeat: boolean) {
  const t = new THREE.Texture(i); t.colorSpace = DATA.has(n) ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = (n === 'road' || n === 'planks' || n === 'curb' || n === 'pave' ? 8 : 4) / (MOB ? 2 : 1);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (n === 'clouds') { t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  if (n === 'fx') { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  t.needsUpdate = true; return t;
}
/** ortak dokular (karakter, efekt) her pistte; dünya dokuları yalnız yeni tarzda yüklenir */
export async function loadLook(onProgress: (p: number) => void) {
  const names = NEW ? [...REPEAT, ...EXTRA, 'clouds', 'fx'] : ['fur', 'noise', 'fx']; let done = 0; const total = names.length + (NEW ? 2 : 0), tick = () => onProgress(++done / total);
  await Promise.all(names.map(async (n) => { TX[n] = tex(await img(n), n, REPEAT.includes(n)); tick(); }));
  if (!NEW) return;
  const [a, m] = await Promise.all(['facade', 'facade_m'].map(async (n) => { const i = await img(n); tick(); return i; }));
  const S = a.width, N = FAC_WIN + FAC_SHOP, px = (i: HTMLImageElement, k: number) => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true })!; g.translate(0, S); g.scale(1, -1); g.drawImage(i, 0, k * S, S, S, 0, 0, S, S); return g.getImageData(0, 0, S, S).data; };
  const col = new Uint8Array(S * S * 4 * N), glow = new Uint8Array(S * S * N);
  for (let k = 0; k < N; k++) {
    const p = px(a, k), q = px(m, k), o = k * S * S;
    for (let j = 0; j < S * S; j++) { col[(o + j) * 4] = p[j * 4]; col[(o + j) * 4 + 1] = p[j * 4 + 1]; col[(o + j) * 4 + 2] = p[j * 4 + 2]; col[(o + j) * 4 + 3] = q[j * 4]; glow[o + j] = q[j * 4 + 1]; }
    await new Promise((r) => setTimeout(r, 0));
  }
  const arr = (d: Uint8Array<ArrayBuffer>, f: THREE.PixelFormat, srgb: boolean) => { const t = new THREE.DataArrayTexture(d, S, S, N); t.format = f; t.type = THREE.UnsignedByteType; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = MOB ? 2 : 4; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  FAC = { col: arr(col, THREE.RGBAFormat, true), glow: arr(glow, THREE.RedFormat, false) };
}

// ---------------------------------------------------------------- ışık: yumuşak, renkli geçiş
export function patchLighting() {
  if (!NEW) return;
  const C = THREE.ShaderChunk as Record<string, string>;
  // ışık-gölge sınırı sıcak kızıla kayar (boyalı ten/taş etkisi)
  C.lights_lambert_pars_fragment = C.lights_lambert_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 wr = vec3( 0.16, 0.05, 0.0 ); vec3 irradiance = saturate( ( dot( geometryNormal, directLight.direction ) + wr ) / ( 1.0 + wr ) ) * directLight.color;');
  // gölge haritasının kenarı sert bitmesin
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('return mix( 1.0, shadow, shadowIntensity );', 'vec2 eK = abs( shadowCoord.xy - 0.5 ); shadow = mix( shadow, 1.0, smoothstep( 0.40, 0.5, max( eK.x, eK.y ) ) ); return mix( 1.0, shadow, shadowIntensity );');
}

// ---------------------------------------------------------------- boyalı malzeme
const TRI = `
vec3 triTex( sampler2D t, vec3 p, vec3 n ) {
  vec3 w = pow( abs( n ), vec3( 5.0 ) ); w /= w.x + w.y + w.z; vec3 c = vec3( 0.0 ); vec3 px = dFdx( p ), py = dFdy( p );
  if ( w.x > 0.03 ) c += textureGrad( t, p.zy, px.zy, py.zy ).rgb * w.x; if ( w.y > 0.03 ) c += textureGrad( t, p.xz, px.xz, py.xz ).rgb * w.y; if ( w.z > 0.03 ) c += textureGrad( t, p.xy, px.xy, py.xy ).rgb * w.z;
  return c;
}`;
export interface PaintOpt { det?: string; scale?: number; /** dokunun ortalama parlaklığı: renk korunarak çarpılır */ mean?: number; amt?: number; /** hareketli nesne: doku nesneye yapışık */ obj?: boolean; own?: boolean; rim?: number }
/** Lambert malzemeye üç eksenli boyalı doku ekler. own: dokunun kendi rengi, değilse malzeme rengi × doku ayrıntısı */
export function paint<T extends THREE.MeshLambertMaterial>(m: T, o: PaintOpt = {}, extra?: (sh: THREE.WebGLProgramParametersWithUniforms) => void): T {
  if (!NEW) return m;
  const det = o.det || 'noise', scale = o.scale ?? 0.25, mean = o.mean ?? MEAN[det] ?? 0.5, prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev?.call(m, sh, r); extra?.(sh);
    sh.uniforms.tDet = { value: TX[det] };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPP; varying vec3 vPN;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 q = vec4( transformed, 1.0 ); vec3 qn = objectNormal;
        #ifdef USE_INSTANCING
          ${o.obj ? '' : 'q = instanceMatrix * q; qn = mat3( instanceMatrix ) * qn;'}
        #endif
        ${o.obj ? 'vPP = q.xyz; vPN = qn;' : 'vPP = ( modelMatrix * q ).xyz; vPN = mat3( modelMatrix ) * qn;'} }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPP; varying vec3 vPN; uniform sampler2D tDet;' + TRI)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 dT = triTex( tDet, vPP * ${scale.toFixed(4)}, normalize( vPN ) );
        ${det === 'noise' ? `diffuseColor.rgb *= mix( 1.0, 0.74 + 0.34 * dT.r + 0.18 * dT.g, ${(o.amt ?? 1).toFixed(3)} );`
        : o.own ? 'diffuseColor.rgb *= dT;' : `diffuseColor.rgb *= mix( vec3( 1.0 ), dT / ${mean.toFixed(4)}, ${(o.amt ?? 1).toFixed(3)} );`}`);
    if (o.rim) sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight += ( diffuseColor.rgb * 0.7 + 0.1 ) * pow( 1.0 - saturate( dot( normalize( vViewPosition ), normal ) ), 3.0 ) * ${o.rim.toFixed(3)};\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `boya|${det}|${scale}|${mean}|${o.amt}|${o.obj}|${o.own}|${o.rim}|${extra ? extra.toString().length : 0}|${prev ? prev.toString().length : 0}`;
  return m;
}
/** doğrusal uzayda ortalama parlaklıklar (tools/paint/means.py) */
export const MEAN: Record<string, number> = { bark: 0.1617, dirt: 0.4515, fur: 0.5139, grass: 0.2457, leaves: 0.3964, pave: 0.5244, plaster: 0.6144, stone: 0.4803, tiles: 0.4194, wood: 0.3493 };
export const lam = (c: number, o: PaintOpt = {}) => paint(new THREE.MeshLambertMaterial({ color: c }), o);
export const lamVC = (o: PaintOpt = {}) => paint(new THREE.MeshLambertMaterial({ vertexColors: true }), o);
export const own = (det: string, scale: number, c = 0xffffff) => paint(new THREE.MeshLambertMaterial({ color: c }), { det, scale, own: true });

// ---------------------------------------------------------------- köşe gölgesi: parçaların birbirini kararttığı yerler boyanır (PS1 usulü ön ışık)
export function vertexAO(geos: THREE.BufferGeometry[], o: { ground?: number; k?: number; floor?: number } = {}) {
  const S = geos.map((g) => { g.computeBoundingBox(); const b = g.boundingBox!, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()).multiplyScalar(0.5); return { x: c.x, y: c.y, z: c.z, r: Math.cbrt(Math.max(1e-6, s.x * s.y * s.z)) * 0.95 }; });
  const k = o.k ?? 0.85, fl = o.floor ?? 0.34;
  return geos.map((g, gi) => {
    const P = g.attributes.position, N = g.attributes.normal, n = P.count, a = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i); let v = 1;
      for (let j = 0; j < S.length; j++) {
        if (j === gi) continue; const s = S[j], dx = s.x - x, dy = s.y - y, dz = s.z - z, d2 = dx * dx + dy * dy + dz * dz, rr = s.r * s.r; if (d2 > rr * 14) continue;
        const d = Math.sqrt(d2) || 1e-4, c = (dx * nx + dy * ny + dz * nz) / d, w = d < s.r ? 0.75 : (c * 0.65 + 0.35) * (rr / d2); if (w > 0) v *= 1 - Math.min(0.8, w * k);
      }
      if (o.ground !== undefined) { const h = Math.max(0, y - o.ground); v *= 1 - 0.42 * Math.exp(-h * 3.2) * (0.5 + 0.5 * (1 - ny) * 0.5 + 0.25); if (ny < -0.4) v *= 0.6; }
      a[i] = fl + (1 - fl) * v;
    }
    return a;
  });
}
/** gölgeyi renge uygula: koyulaşırken mora kayar */
export function shadeColor(col: Float32Array, ao: Float32Array) { for (let i = 0; i < ao.length; i++) { const a = ao[i], q = 1 - a; col[i * 3] *= a - q * 0.05; col[i * 3 + 1] *= a - q * 0.10; col[i * 3 + 2] *= a + q * 0.12; } return col; }

/** taş/ahşap kutu: kenarları pahlı, hafif yamuk */
export function chunk(x: number, y: number, z: number, b = 0.06, wob = 0, seed = 1) {
  const g = new THREE.BoxGeometry(x, y, z, 1, 1, 1), hx = x / 2, hy = y / 2, hz = z / 2; g.dispose();
  const r = Math.min(b, hx * 0.8, hy * 0.8, hz * 0.8), P: number[] = [], I: number[] = []; let sd = seed * 7919 % 2147483647 || 1; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const J = Array.from({ length: 8 }, () => [rn() * wob, rn() * wob, rn() * wob]);
  const V: Record<string, number> = {}; const id = (cx: number, cy: number, cz: number, ax: number) => { const k = `${cx},${cy},${cz},${ax}`; if (!(k in V)) { V[k] = P.length / 3; const j = J[(cx > 0 ? 1 : 0) + (cy > 0 ? 2 : 0) + (cz > 0 ? 4 : 0)]; P.push(cx * (hx - (ax === 0 ? 0 : r)) + j[0], cy * (hy - (ax === 1 ? 0 : r)) + j[1], cz * (hz - (ax === 2 ? 0 : r)) + j[2]); } return V[k]; };
  const quad = (a: number, b2: number, c: number, d: number, n: number[]) => { const p = (i: number) => new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), u = p(b2).sub(p(a)), v = p(c).sub(p(a)); if (u.cross(v).dot(new THREE.Vector3(...n)) > 0) I.push(a, b2, c, a, c, d); else I.push(a, c, b2, a, d, c); };
  for (const s of [-1, 1]) { quad(id(s, -1, -1, 0), id(s, 1, -1, 0), id(s, 1, 1, 0), id(s, -1, 1, 0), [s, 0, 0]); quad(id(-1, s, -1, 1), id(1, s, -1, 1), id(1, s, 1, 1), id(-1, s, 1, 1), [0, s, 0]); quad(id(-1, -1, s, 2), id(1, -1, s, 2), id(1, 1, s, 2), id(-1, 1, s, 2), [0, 0, s]); }
  for (const a of [-1, 1]) for (const c of [-1, 1]) { quad(id(a, c, -1, 0), id(a, c, 1, 0), id(a, c, 1, 1), id(a, c, -1, 1), [a, c, 0]); quad(id(a, -1, c, 0), id(a, 1, c, 0), id(a, 1, c, 2), id(a, -1, c, 2), [a, 0, c]); quad(id(-1, a, c, 1), id(1, a, c, 1), id(1, a, c, 2), id(-1, a, c, 2), [0, a, c]); }
  for (const a of [-1, 1]) for (const c of [-1, 1]) for (const d of [-1, 1]) { const A = id(a, c, d, 0), B = id(a, c, d, 1), C = id(a, c, d, 2); if (a * c * d > 0) I.push(A, B, C); else I.push(A, C, B); }
  let o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setIndex(I); o = o.toNonIndexed(); o.computeVertexNormals(); return o;
}
