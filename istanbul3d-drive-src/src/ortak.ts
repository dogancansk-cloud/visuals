// Ortak görüntü kuralları. Sahnedeki HER malzeme (nerede kurulmuş olursa olsun) buradan geçer; böylece aynı ışık, sis ve kamera verisi her nesnede aynıdır:
//  · gökyüzü açıklığı: dar sokakta gökten az ışık gelir, eksik kalan yerde binalardan dönen ışık vardır; yansımada ufkun altında sokağın kendisi görünür
//  · gölge: yakında gölge haritası (dibe yakın keskin, uzaklaştıkça yumuşak), uzakta şehrin yükseklik haritasından hesaplanan gölge
//  · atmosfer: yere yakın yoğun, güneşe doğru parlayan sis; rengi o yöndeki ufkun rengidir
//  · kamera verisi (ikinci çıktı): nesnenin kendi hareketi, doğrudan ışığın ve ortam ışığının payı → temas gölgesi, zamansal yumuşatma ve hareket bulanıklığı bunları okur
// Kütüphanenin gölgelendirici parçaları (ShaderChunk) burada bir kez değiştirilir; malzemelere tek tek dokunulmaz.
import * as THREE from 'three';
import { VERI } from './net';

/** post: kamera efektleri açık (ikinci çıktı yazılır, sis güneşi hacimsel) · gurultu: gölge örnekleri her karede döner (zamansal yumuşatma varken) */
export const gor = { post: false, gurultu: false, /** kaçıncı kare (nesnelerin hareketini izlemek için) */ kare: 0 };
/** nesnenin son karedeki yer değiştirmesi: [x, y, z, yön, kare, dx, dy, dz, dyön]. e: dünya matrisi */
export interface Izli { iz?: Float64Array }
export function izle(o: Izli, e: ArrayLike<number>): Float64Array {
  const q = (o.iz ??= new Float64Array(9)), a = Math.atan2(e[8], e[10]); if (q[4] === gor.kare) return q; const on = q[4] === gor.kare - 1; let da = a - q[3]; da = Math.atan2(Math.sin(da), Math.cos(da)); const dx = e[12] - q[0], dy = e[13] - q[1], dz = e[14] - q[2], ok = on && Math.abs(dx) + Math.abs(dz) < 6;
  q[5] = ok ? dx : 0; q[6] = ok ? dy : 0; q[7] = ok ? dz : 0; q[8] = ok ? da : 0; q[0] = e[12]; q[1] = e[13]; q[2] = e[14]; q[3] = a; q[4] = gor.kare; return q;
}

const V4 = (x = 0, y = 0, z = 0, w = 0) => new THREE.Vector4(x, y, z, w), tek = (r: number, g: number, b: number, a = 255) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, a]), 1, 1); t.needsUpdate = true; return t; };
/** bütün malzemelerin paylaştığı canlı değerler */
export const OU = {
  /** sis: x yoğunluk (1/m, deniz seviyesinde) · y 1/yükseklik ölçeği · z güneş saçılmasının başladığı uzaklık · w gölge gürültüsünün kare sırası */
  uSis: { value: V4(0.0004, 1 / 110, 0, 0) }, /** renk başına yoğunluk: açık havada mavi daha çok saçılır */ uSisK: { value: new THREE.Vector3(0.8, 1, 1.28) }, /** sisin tabanı (m): bu yükseklikten sonra seyrelir */ uSisT: { value: 0 },
  /** ufuk rengi, güneşe göre yöne bağlı (1, cos, sin, cos2, sin2) */ uSisU: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector3()) }, /** güneşin çevresinde parlayan pus */ uSisG: { value: new THREE.Vector3() }, uGunS: { value: new THREE.Vector3(0, 1, 0) },
  tGok: { value: tek(255, 255, 255) as THREE.Texture }, /** r: zemin yüksekliği /190, g: çevredeki binaların boyu /102 */ tYer: { value: tek(0, 40, 0) as THREE.Texture }, uGokK: { value: V4(-7200, -4300, 1 / 13948, 1 / 10348) },
  /** uzak gölge: r = o noktada güneşin göründüğü en alçak yükseklik (m) */ tUzG: { value: tek(0, 0, 0) as THREE.Texture }, /** köşe x, z, 1/boy, açık mı */ uUzK: { value: V4(0, 0, 1, 0) },
  /** çevredeki cephelerin ve yolun parlaklığı */ uSehir: { value: new THREE.Color(0.2, 0.18, 0.15) }, uYol: { value: new THREE.Color(0.06, 0.06, 0.06) },
  /** önceki karenin görüş matrisi; oyuncu arabasının bir karedeki hareketi (şimdiki yer → önceki yer) */ uOnce: { value: new THREE.Matrix4() }, uHero: { value: new THREE.Matrix4() },
  /** gece ışık haritası (world/isik.ts): merkez x, z, 1/boy, güç */ tIsA: { value: tek(0, 0, 0, 0) as THREE.Texture }, tIsB: { value: tek(0, 0, 0, 0) as THREE.Texture }, uIsK: { value: V4() }, /** sokak ışığının oyuncu arabasındaki payı (sürücü kamerasında kabinin içi az aydınlanır) */ uIsH: { value: 1 },
};

type Mz = THREE.Material & { _ozel?: (sh: THREE.WebGLProgramParametersWithUniforms, r: THREE.WebGLRenderer) => void; _anahtar?: () => string; isShaderMaterial?: boolean };
/** userData.hareket: 1 oyuncu arabası, 2 örnek başına (aHiz özniteliği) */
const ek = (m: Mz) => { const add = m.blending === THREE.AdditiveBlending || (m.blending === THREE.CustomBlending && m.blendDst === THREE.OneFactor), pre = m.blending === THREE.CustomBlending && m.blendSrc === THREE.OneFactor; return `${m.transparent ? 's' : ''}${add ? 'k' : ''}${pre ? 'o' : ''}${gor.post ? 'v' + (m.userData.hareket || '') : ''}${gor.gurultu ? 'g' : ''}`; };
function kanca(this: Mz, sh: THREE.WebGLProgramParametersWithUniforms, r: THREE.WebGLRenderer) {
  this._ozel?.call(this, sh, r);
  if (this.isShaderMaterial) { // sahnede çizilen özel gölgelendirici (userData.sahne): ikinci çıktıya dokunmadığını bildirir (çarpan karışımda 1, ötekilerde 0)
    if (gor.post && this.userData.sahne) sh.fragmentShader = 'layout(location = 1) out highp vec4 pc_veri;\n' + sh.fragmentShader.replace('void main(){', `void main(){ pc_veri = vec4(${this.blending === THREE.MultiplyBlending ? '1.0' : '0.0'});`); return; }
  Object.assign(sh.uniforms, OU); const e = ek(this), d = `${e.includes('s') ? '#define SEFFAF\n' : ''}${e.includes('k') ? '#define SIS_KARA\n' : ''}${e.includes('o') ? '#define ON_CARPIM\n' : ''}${gor.post ? `#define VERI\n${this.userData.hareket ? `#define HAREKET ${this.userData.hareket}\n` : ''}` : ''}${gor.gurultu ? '#define GURULTU\n' : ''}`;
  sh.fragmentShader = d + sh.fragmentShader; sh.vertexShader = d + sh.vertexShader;
}
{ const P = THREE.Material.prototype as unknown as Record<string, unknown>;
  Object.defineProperty(P, 'onBeforeCompile', { configurable: true, get() { return kanca; }, set(f) { (this as Mz)._ozel = f; } });
  Object.defineProperty(P, 'customProgramCacheKey', { configurable: true, get() { return function (this: Mz) { return (this._anahtar ? this._anahtar() : this._ozel ? this._ozel.toString() : '') + '|' + ek(this); }; }, set(f) { (this as Mz)._anahtar = f; } }); }

const C = THREE.ShaderChunk as unknown as Record<string, string>;
const degis = (ad: string, bul: string, yeni: string) => { if (!C[ad].includes(bul)) console.warn('gölgelendirici parçası bulunamadı', ad, bul.slice(0, 40)); C[ad] = C[ad].replace(bul, () => yeni); };

/** sis, açıklık ve sokak yansıması işlevleri (deniz ve gökyüzü gibi özel gölgelendiriciler de kullanır) */
export const SIS_GLSL = `
uniform vec4 uSis; uniform float uSisT; uniform vec3 uSisK; uniform vec3 uSisU[5]; uniform vec3 uSisG; uniform vec3 uGunS;
/* d yönündeki ufkun rengi */
vec3 sisUfuk(vec3 d){ vec2 h = d.xz / max(length(d.xz), 1e-4), s = uGunS.xz / max(length(uGunS.xz), 1e-4); float c = dot(h, s), k = h.y * s.x - h.x * s.y; return max(uSisU[0] + uSisU[1] * c + uSisU[2] * k + uSisU[3] * (2.0 * c * c - 1.0) + uSisU[4] * (2.0 * c * k), vec3(0.0)); }
vec3 sisGun(vec3 d){ float mu = max(dot(d, uGunS), 0.0); return uSisG * (0.10 * pow(mu, 3.0) + 0.34 * pow(mu, 14.0) + 0.7 * pow(mu, 90.0)); }
/* kameradan p noktasına (dünya, kameraya göre) havanın geçirgenliği ve eklediği ışık */
vec3 sisGecir(vec3 p, float sd, float uzak){ float a = max(cameraPosition.y - uSisT, 0.0) * uSis.y, b = max(cameraPosition.y + p.y - uSisT, 0.0) * uSis.y, f = b - a; float od = uSis.x * sd * (abs(f) < 1e-3 ? exp(-a) : (exp(-a) - exp(-b)) / f); return exp(-od * uSisK) * (1.0 - smoothstep(uzak * 0.6, uzak, sd)); }
`;
C.fog_pars_vertex = `
#ifdef USE_FOG
varying vec3 vSisP;
#endif
#ifdef HAREKET
varying vec3 vHrA; varying vec3 vHrB; uniform mat4 uOnce; uniform mat4 uHero;
#if HAREKET == 2
attribute vec4 aHiz;
#endif
#endif
`;
C.fog_vertex = `
#ifdef USE_FOG
 vSisP = mvPosition.xyz;
#endif
#ifdef HAREKET
 { vec4 hw = vec4(transformed, 1.0);
 #if HAREKET == 1
  hw = modelMatrix * hw; vec4 ho = uHero * hw;
 #else
  hw = modelMatrix * instanceMatrix * hw; vec4 ho = hw; vec3 hc = (modelMatrix * instanceMatrix[3]).xyz, hd = hw.xyz - hc; float hs = sin(aHiz.w), hk = cos(aHiz.w); hd.xz = vec2(hd.x * hk - hd.z * hs, hd.x * hs + hd.z * hk); ho.xyz = hc + hd - aHiz.xyz;
 #endif
  vHrA = (uOnce * ho).xyw; vHrB = (uOnce * hw).xyw; }
#endif
`;
C.fog_pars_fragment = `
#ifdef USE_FOG
varying vec3 vSisP; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
#endif
${SIS_GLSL}
#ifdef HAREKET
varying vec3 vHrA; varying vec3 vHrB;
#endif
#ifdef VERI
layout(location = 1) out highp vec4 pc_veri;
#endif
uniform sampler2D tGok; uniform sampler2D tYer; uniform vec4 uGokK; uniform sampler2D tUzG; uniform vec4 uUzK; uniform vec3 uSehir; uniform vec3 uYol;
#ifdef VERI
uniform sampler2D tIsA; uniform sampler2D tIsB; uniform vec4 uIsK; uniform float uIsH;
#endif
/* gWP dünya konumu · gAcik gökyüzü açıklığı · gOyuk dokunun oyuk gölgesi · gYansi ekran yansıması işareti · gDirekt, gDolayli: ışığın payları · gPar: parlama payı (çim, yaprak, toprak yatık bakışta ayna gibi parlamaz) */
vec3 gWP = vec3(0.0); float gAcik = 1.0; float gOyuk = 1.0; float gYansi = 0.0; vec3 gDirekt = vec3(0.0); vec3 gDolayli = vec3(0.0); vec3 gOnceki = vec3(0.0); float gPar = 1.0;
float gokAcik(vec3 p){ vec2 uv = (p.xz - uGokK.xy) * uGokK.zw; if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 1.0; vec2 y = texture2D(tYer, uv).rg; float k = clamp((p.y - y.x * 190.0) / max(y.y * 102.0, 4.0), 0.0, 1.0); return mix(texture2D(tGok, uv).r, 1.0, k * (2.0 - k)); }
/* uzakta (gölge haritasının dışında) güneş görünüyor mu */
float uzakGolge(vec3 p){ if (uUzK.w < 0.5) return 1.0; vec2 uv = (p.xz - uUzK.xy) * uUzK.z, e = min(uv, 1.0 - uv); if (min(e.x, e.y) < 0.0) return 1.0; float s = texture2D(tUzG, uv).r; return mix(1.0, smoothstep(-1.6, 1.6, p.y - s), smoothstep(0.0, 0.05, min(e.x, e.y))); }
float skh(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
/* yansıma ışını sokağa mı göğe mi gidiyor: ufkun altı yol, çevredeki binaların tepesine kadar cephe, üstü gökyüzü */
vec3 sokak(vec3 L, vec3 r, float p){ float hz = 0.72 * sqrt(max(0.0, 1.0 - gAcik)), w = 0.025 + 0.55 * p; vec3 duvar = uSehir; if (p < 0.5) { float az = atan(r.x, r.z) * 3.2 + (gWP.x + gWP.z) * 0.045, q = az * 1.7, i = floor(q), f = smoothstep(0.42, 0.58, fract(q)); hz *= mix(0.72 + 0.5 * skh(i), 0.72 + 0.5 * skh(i + 1.0), f); duvar *= mix(0.7 + 0.6 * skh(i + 31.0), 0.7 + 0.6 * skh(i + 32.0), f); }
  return mix(mix(uYol, duvar, smoothstep(-w, w, r.y)), L, smoothstep(hz - w, hz + w, r.y)); }
`;
C.fog_fragment = ''; // sis, ton eşlemeden önce (aşağıda, opaque_fragment içinde) uygulanır
C.opaque_fragment = `
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
{ float sT = 1.0;
#ifdef USE_FOG
 float sd = max(length(vSisP), 1e-3); vec3 sp = vSisP * mat3(viewMatrix), sw = sp / sd, T = sisGecir(sp, sd, fogFar); sT = T.y;
 #ifdef SIS_KARA
  gl_FragColor.rgb *= T;
 #else
  vec3 si = sisUfuk(sw) + sisGun(sw) * smoothstep(0.0, 260.0, sd - uSis.z);
  #ifdef ON_CARPIM
   si *= gl_FragColor.a;
  #endif
  gl_FragColor.rgb = gl_FragColor.rgb * T + si * (1.0 - T);
 #endif
#endif
#ifdef VERI
 #ifdef SEFFAF
  pc_veri = vec4(0.0);
 #else
  vec2 hz = vec2(0.0);
  #ifdef HAREKET
   hz = (vHrA.xy / vHrA.z - vHrB.xy / vHrB.z) * 0.5;
  #endif
  float vl = sT / (dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)) + 1e-5);
  pc_veri = vec4(hz, clamp(dot(gDirekt, vec3(0.2126, 0.7152, 0.0722)) * vl, 0.0, 1.0), clamp(dot(gDolayli, vec3(0.2126, 0.7152, 0.0722)) * vl, 0.0, 1.0));
  gl_FragColor.a += gYansi;
 #endif
#endif
}
`;
// ---- ışık ----
degis('lights_fragment_begin', 'vec3 geometryPosition = - vViewPosition;', 'gWP = cameraPosition - vViewPosition * mat3(viewMatrix);\n#ifdef STANDARD\n material.specularF90 *= gPar * mix(1.0, max(1.0 - material.roughness, 0.06), 0.75); material.specularColor *= gPar;\n#endif\nvec3 geometryPosition = - vViewPosition;');
degis('lights_fragment_begin', '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', 'gOnceki = reflectedLight.directDiffuse + reflectedLight.directSpecular;\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )');
C.lights_fragment_maps += `
#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( RE_IndirectSpecular )
{ gAcik = gokAcik(gWP); iblIrradiance = (iblIrradiance * gAcik + uSehir * ( PI * (1.0 - gAcik) )) * gOyuk;
  vec3 sr = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix); radiance = sokak(radiance, sr, material.roughness) * mix(1.0, gOyuk, 0.7);
 #ifdef USE_CLEARCOAT
  sr = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix); clearcoatRadiance = sokak(clearcoatRadiance, sr, material.clearcoatRoughness);
 #endif
}
#endif
`;
C.aomap_fragment += `
#if defined( VERI ) && ( defined( STANDARD ) || defined( LAMBERT ) )
 gDirekt = max(reflectedLight.directDiffuse + reflectedLight.directSpecular - gOnceki, vec3(0.0)); gDolayli = reflectedLight.indirectDiffuse + reflectedLight.indirectSpecular * 0.6;
 #ifdef RE_Direct
 if (uIsK.w > 0.0) { // gece: lambalar ve farlar (ortam gölgesi bunları da karartır: aracın altı karanlık kalır)
  vec2 iu = (gWP.xz - uIsK.xy) * uIsK.z, ie = abs(iu); if (max(ie.x, ie.y) < 0.5) { vec4 ib = texture2D(tIsB, iu + 0.5); if (ib.w > 2e-4) {
   vec3 lv = vec3(ib.x / ib.w, ib.y / ib.w - gWP.y, ib.z / ib.w), od = reflectedLight.directDiffuse, os = reflectedLight.directSpecular; float ld = max(length(lv), 0.3);
   directLight.direction = normalize((viewMatrix * vec4(lv / ld, 0.0)).xyz); directLight.color = texture2D(tIsA, iu + 0.5).rgb * uIsK.w * (1.0 - smoothstep(-0.6, 2.2, -lv.y)) * smoothstep(0.5, 0.44, max(ie.x, ie.y)); directLight.visible = true;
   #ifdef HAREKET
   #if HAREKET == 1
    directLight.color *= uIsH;
   #endif
   #endif
   #ifdef USE_CLEARCOAT
    vec3 oc = clearcoatSpecularDirect;
   #endif
   RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   reflectedLight.directSpecular = os + min(reflectedLight.directSpecular - os, vec3(1.3)); // yakındaki farın cilada yansıması göz almasın
   #ifdef USE_CLEARCOAT
    clearcoatSpecularDirect = oc + min(clearcoatSpecularDirect - oc, vec3(1.3));
   #endif
   gDolayli += (reflectedLight.directDiffuse - od + (reflectedLight.directSpecular - os) * 0.5) * 0.85; } } }
 #endif
#endif
`;
// ---- gölge: dibe yakın keskin, uzaklaştıkça yumuşayan kenar (güneşin gerçek büyüklüğü gibi); haritanın bittiği yerde uzak gölgeye geçer ----
{ const s = C.shadowmap_pars_fragment, i = s.indexOf('float getShadow( sampler2D shadowMap'), j = s.indexOf('vec2 cubeToUV'); if (i < 0) console.warn('gölge parçası bulunamadı');
  const e = j > 0 ? s.lastIndexOf('}', j) + 1 : s.length, yumusak = `
	float golgeB(sampler2D m, vec2 uv){ return unpackRGBAToDepth(texture2D(m, uv)); }
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		if (shadowIntensity < 0.01) return 1.0; shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias; vec2 uv = shadowCoord.xy, k = abs(uv - 0.5) * 2.0; float ic = 1.0 - smoothstep(0.86, 0.98, max(k.x, k.y)); if (shadowCoord.z > 1.0) ic = 0.0;
		float uz = ic < 1.0 ? uzakGolge(gWP) : 1.0; if (ic <= 0.0) return mix(1.0, uz, shadowIntensity);
		vec2 t = 1.0 / shadowMapSize; float s = 0.0;
	#ifdef GURULTU
		/* engel arama: gölgeyi düşüren yüzey ne kadar uzakta */
		float a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * uSis.w, vec2(0.06711056, 0.00583715)))) * 6.2832, bs = 0.0, bn = 0.0, ara = 9.0;
		for (int i = 0; i < 6; i++) { float r = sqrt((float(i) + 0.5) / 6.0), a = a0 + float(i) * 2.39996; float d = golgeB(shadowMap, uv + vec2(cos(a), sin(a)) * r * ara * t); if (d < shadowCoord.z) { bs += d; bn += 1.0; } }
		if (bn < 0.5) return mix(1.0, mix(uz, 1.0, ic), shadowIntensity);
		float mes = max(0.0, shadowCoord.z - bs / bn) * 699.0, R = clamp(mes * 0.012 * shadowMapSize.x / (shadowRadius * 2.0), 1.1, 9.0);
		for (int i = 0; i < 10; i++) { float r = sqrt((float(i) + 0.5) / 10.0), a = a0 + float(i) * 2.39996; s += step(shadowCoord.z, golgeB(shadowMap, uv + vec2(cos(a), sin(a)) * r * R * t)); }
		s *= 0.1;
	#else
		vec2 f = fract(uv * shadowMapSize + 0.5), u0 = uv - f * t; /* 3x3, yumuşak ağırlıklı */
		s = ( texture2DCompare(shadowMap, u0, shadowCoord.z) + texture2DCompare(shadowMap, u0 + vec2(t.x, 0.0), shadowCoord.z) + texture2DCompare(shadowMap, u0 + vec2(0.0, t.y), shadowCoord.z) + texture2DCompare(shadowMap, u0 + t, shadowCoord.z)
			+ mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, 0.0), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, 0.0), shadowCoord.z), f.x) + mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, t.y), shadowCoord.z), f.x)
			+ mix(texture2DCompare(shadowMap, u0 + vec2(0.0, -t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(0.0, 2.0 * t.y), shadowCoord.z), f.y) + mix(texture2DCompare(shadowMap, u0 + vec2(t.x, -t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(t.x, 2.0 * t.y), shadowCoord.z), f.y)
			+ mix(mix(texture2DCompare(shadowMap, u0 - t, shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, -t.y), shadowCoord.z), f.x), mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, 2.0 * t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + 2.0 * t, shadowCoord.z), f.x), f.y) ) / 9.0;
	#endif
		return mix(1.0, mix(uz, s, ic), shadowIntensity);
	}
`;
  C.shadowmap_pars_fragment = s.slice(0, i) + yumusak + s.slice(e); }

/** şehir haritalarını (açıklık, zemin ve bina boyu) yükler; gelmezse açık alan sayılır */
export async function sehirYukle(base: string, small: boolean, grid: { nx: number; nz: number; x0: number; z0: number; step: number }, h: Float32Array): Promise<ImageData | null> {
  const oku = async (n: string, k = 1) => { const b = await (await fetch(base + n)).blob(), im = await createImageBitmap(b), w = Math.round(im.width * k), q = Math.round(im.height * k), c = document.createElement('canvas'); c.width = w; c.height = q; const g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, w, q); const d = g.getImageData(0, 0, w, q); im.close(); c.width = c.height = 0; return d; };
  try {
    const J = await (await fetch(base + 'sehir.json?v=' + VERI)).json() as { x0: number; z0: number; w: number; h: number; yuk: number; cat: number }, [gk, ct, yk] = await Promise.all([oku('sehir_gok.webp?v=' + VERI, small ? 0.5 : 1), oku('sehir_cat.webp?v=' + VERI), oku('sehir_yuk.webp?v=' + VERI, small ? 0.5 : 1)]);
    const R = (d: ImageData) => { const o = new Uint8Array(d.width * d.height); for (let i = 0; i < o.length; i++) o[i] = d.data[i * 4]; const t = new THREE.DataTexture(o, d.width, d.height, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
    // zemin yüksekliği + çevredeki binaların boyu: 20 m'lik ızgara
    const w = Math.ceil(J.w / 20), q = Math.ceil(J.h / 20), o = new Uint8Array(w * q * 2);
    for (let j = 0; j < q; j++) for (let i = 0; i < w; i++) { const x = J.x0 + ((i + 0.5) / w) * J.w, z = J.z0 + ((j + 0.5) / q) * J.h, gi = Math.min(grid.nx - 1, Math.round((x - grid.x0) / grid.step)), gj = Math.min(grid.nz - 1, Math.round((z - grid.z0) / grid.step)), ci = Math.min(ct.width - 1, Math.floor(((i + 0.5) / w) * ct.width)), cj = Math.min(ct.height - 1, Math.floor(((j + 0.5) / q) * ct.height)); o[(j * w + i) * 2] = Math.max(0, Math.min(255, (h[gj * grid.nx + gi] / 190) * 255)); o[(j * w + i) * 2 + 1] = Math.min(255, ((ct.data[(cj * ct.width + ci) * 4] * J.cat) / 102) * 255); }
    const ty = new THREE.DataTexture(o, w, q, THREE.RGFormat); ty.minFilter = ty.magFilter = THREE.LinearFilter; ty.unpackAlignment = 1; ty.needsUpdate = true;
    OU.tGok.value = R(gk); OU.tYer.value = ty; OU.uGokK.value.set(J.x0, J.z0, 1 / J.w, 1 / J.h); return yk;
  } catch (e) { console.warn('şehir ışık haritası yüklenemedi', e); return null; }
}

/** Uzak gölge: şehrin yükseklik haritasından, güneşin yönünde "kat kat ikiye katlayarak" her noktada güneşin göründüğü en alçak yüksekliği bulur (9 ucuz geçiş).
 *  Araba 200 m ilerleyince ya da güneş yarım derece dönünce yeniden hesaplanır. */
export class UzakGolge {
  private a: THREE.WebGLRenderTarget; private b: THREE.WebGLRenderTarget; private q: THREE.Mesh; private sc = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private m0: THREE.ShaderMaterial; private m1: THREE.ShaderMaterial;
  private cx = 1e9; private cz = 1e9; private sun = new THREE.Vector3(0, -1, 0); private boy: number; private n: number;
  constructor(private r: THREE.WebGLRenderer, yuk: ImageData, private J: { x0: number; z0: number; w: number; h: number }, small: boolean) {
    this.n = small ? 512 : 1024; this.boy = this.n * (small ? 8 : 4); const o = new Uint8Array(yuk.width * yuk.height); for (let i = 0; i < o.length; i++) o[i] = yuk.data[i * 4];
    const t = new THREE.DataTexture(o, yuk.width, yuk.height, THREE.RedFormat); t.unpackAlignment = 1; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    const rt = () => new THREE.WebGLRenderTarget(this.n, this.n, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }); this.a = rt(); this.b = rt();
    const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', P = { depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vs };
    this.m0 = new THREE.ShaderMaterial({ ...P, uniforms: { t: { value: t }, k: { value: V4() }, d: { value: V4() } }, fragmentShader: 'uniform sampler2D t; uniform vec4 k; uniform vec4 d; varying vec2 vUv; void main(){ vec2 uv = k.xy + vUv * k.zw + d.xy; float h = uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ? 0.0 : texture2D(t, uv).r * 178.5; gl_FragColor = vec4(h - d.z, 0.0, 0.0, 1.0); }' });
    this.m1 = new THREE.ShaderMaterial({ ...P, uniforms: { t: { value: null }, d: { value: V4() } }, fragmentShader: 'uniform sampler2D t; uniform vec4 d; varying vec2 vUv; void main(){ float a = texture2D(t, vUv).r, b = texture2D(t, vUv + d.xy).r - d.z; gl_FragColor = vec4(max(a, b), 0.0, 0.0, 1.0); }' });
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m0); this.q.frustumCulled = false; this.sc.add(this.q);
  }
  update(x: number, z: number, sun: THREE.Vector3) {
    if (Math.hypot(x - this.cx, z - this.cz) < 200 && sun.dot(this.sun) > 0.99996) return; this.cx = x; this.cz = z; this.sun.copy(sun);
    const el = Math.max(sun.y, 0.045), hl = Math.hypot(sun.x, sun.z) || 1, tan = el / Math.sqrt(1 - el * el), dx = sun.x / hl, dz = sun.z / hl, px = this.boy / this.n, X = Math.round(x / px) * px - this.boy / 2, Z = Math.round(z / px) * px - this.boy / 2, J = this.J, r = this.r, eski = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false;
    const ilk = 6; (this.m0.uniforms.k.value as THREE.Vector4).set((X - J.x0) / J.w, (Z - J.z0) / J.h, this.boy / J.w, this.boy / J.h); (this.m0.uniforms.d.value as THREE.Vector4).set((dx * ilk) / J.w, (dz * ilk) / J.h, tan * ilk, 0); this.q.material = this.m0; r.setRenderTarget(this.a); r.render(this.sc, this.cam); this.q.material = this.m1;
    let s = this.a, d = this.b; for (let i = 0, a = px; a < 1500; i++, a *= 2) { this.m1.uniforms.t.value = s.texture; (this.m1.uniforms.d.value as THREE.Vector4).set((dx * a) / this.boy, (dz * a) / this.boy, tan * a, 0); r.setRenderTarget(d); r.render(this.sc, this.cam); [s, d] = [d, s]; }
    this.a = s; this.b = d; r.setRenderTarget(eski); r.autoClear = ac; OU.tUzG.value = s.texture; OU.uUzK.value.set(X, Z, 1 / this.boy, 1);
  }
}
