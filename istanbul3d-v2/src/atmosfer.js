// Gökyüzü, pus ve deniz: gerçekçi görünümün ortak parçaları.
//  - Pus: yüksekliğe göre incelen hava pusu. Uzaktaki yapılar ufuk rengine karışır; yukarıdan bakınca harita net kalır.
//    three'nin sis parçaları (ShaderChunk.fog_*) bir kez değiştirilir, bütün malzemeler kendiliğinden kullanır (scene.fog = FogExp2; yoğunluk = zemindeki değer).
//    Pus köşe başına hesaplanır (ucuz); üçgenleri kilometrelerce uzanan ağlarda (deniz, harita eteği) malzemeye FOG_FRAG tanımı verilir, piksel başına hesaplanır.
//  - Gökyüzü: kamerayla birlikte gezen kubbe; ufukta pus rengi, yukarıda mavi, güneşin çevresinde parıltı, ince bulutlar.
//    Renkler ekran uzayında verilir ki pusla tam aynı tonda buluşsun.
//  - Deniz: derinlik rengi, kıyıda açık ton, gökyüzü yansıması, güneş parıltısı, dalga (bkz. denizMat).
export const HAZE = [0.800, 0.855, 0.910];            // ufuk / pus rengi (ekran uzayı, 0–1)
const GLSL3 = (v) => `vec3( ${v.map((x) => x.toFixed(4)).join(', ')} )`;
// güneş yönüne bakarken pus ve ufuk ısınır; gökyüzü ile pus aynı ifadeyi kullanır
const sunTint = (s) => `( vec3( 1.0, 0.84, 0.60 ) * ( 0.11 * pow( ${s}, 6.0 ) + 0.16 * pow( ${s}, 48.0 ) ) )`;

export function pusKur(THREE, scene, SUN, { density = 0.00009, height = 700 } = {}) {
  const C = THREE.ShaderChunk, H = height.toFixed(1);
  const fn = `vec4 hazeAt( vec3 world, vec3 cam, vec3 col, float dens ) {
	vec3 ray = world - cam;
	float len = length( ray ), y0 = max( cam.y, 0.0 ), y1 = max( world.y, 0.0 ), dy = y1 - y0, e0 = exp( - y0 / ${H} ), e1 = exp( - y1 / ${H} );
	float s = max( dot( ray / max( len, 1.0 ), ${GLSL3([SUN.x, SUN.y, SUN.z])} ), 0.0 );
	return vec4( col + ${sunTint('s')}, 1.0 - exp( - dens * len * ( abs( dy ) > 0.5 ? ( e0 - e1 ) * ${H} / dy : e0 ) ) );
}`;
  C.fog_pars_vertex = `#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogWorld;
	#ifndef FOG_FRAG
		uniform vec3 fogColor;
		uniform float fogDensity;
		varying vec4 vFogV;
		${fn}
	#endif
#endif`;
  C.fog_vertex = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vec4 fogW4 = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		fogW4 = instanceMatrix * fogW4;
	#endif
	vFogWorld = ( modelMatrix * fogW4 ).xyz;
	#ifndef FOG_FRAG
		vFogV = hazeAt( vFogWorld, cameraPosition, fogColor, fogDensity );
	#endif
#endif`;
  C.fog_pars_fragment = `#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogWorld;
	#ifdef FOG_FRAG
		uniform vec3 fogColor;
		uniform float fogDensity;
		${fn}
	#else
		varying vec4 vFogV;
	#endif
#endif`;
  C.fog_fragment = `#ifdef USE_FOG
	#ifdef FOG_FRAG
		vec4 fogV = hazeAt( vFogWorld, cameraPosition, fogColor, fogDensity );
	#else
		vec4 fogV = vFogV;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogV.rgb, fogV.a );
#endif`;
  scene.fog = new THREE.FogExp2(new THREE.Color().setRGB(HAZE[0], HAZE[1], HAZE[2], THREE.SRGBColorSpace), density);
  return scene.fog;
}

// Kendini yineleyen gürültü dokusu (256²), bir kez üretilir: R, G = dalga eğimi; B = iri gürültü; A = ince gürültü. Deniz ve bulutlar kullanır.
let NOISE = null;
export function gurultu(THREE, phone) {
  if (NOISE) return NOISE;
  const N = 256, rnd = (() => { let s = 987654321; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
  const blur = (a, r) => { const o = new Float32Array(a.length); for (let p = 0; p < 2; p++) { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; for (let k = -r; k <= r; k++) v += p ? a[((y + k + N) % N) * N + x] : a[y * N + ((x + k + N) % N)]; o[y * N + x] = v / (2 * r + 1); } a.set(o); } return a; };
  const oct = (r) => { const a = blur(blur(Float32Array.from({ length: N * N }, rnd), r), r); let m = 0, v = 0; for (const x of a) m += x; m /= a.length; for (const x of a) v += (x - m) * (x - m); v = Math.sqrt(v / a.length); return a.map((x) => (x - m) / v); };
  const A = oct(7), B = oct(3), C = oct(1), H = new Float32Array(N * N), d = new Uint8Array(N * N * 4), q = (v) => Math.max(0, Math.min(255, v));
  for (let i = 0; i < N * N; i++) H[i] = A[i] * 1.0 + B[i] * 0.45 + C[i] * 0.16;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, dx = H[y * N + ((x + 1) % N)] - H[y * N + ((x + N - 1) % N)], dy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x]; d[4 * i] = q(127.5 - dx * 150); d[4 * i + 1] = q(127.5 - dy * 150); d[4 * i + 2] = q(127.5 + A[i] * 52); d[4 * i + 3] = q(127.5 + B[i] * 52); }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = phone ? 2 : 8; t.needsUpdate = true;
  return (NOISE = t);
}

export function gokKur(THREE, scene, SUN, { clouds = true, phone = false } = {}) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthTest: true, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { uSun: { value: SUN.clone() }, uNoise: { value: gurultu(THREE, phone) } },
    vertexShader: 'varying vec3 vDir;\nvoid main() {\n\tvDir = position;\n\tgl_Position = ( projectionMatrix * modelViewMatrix * vec4( position, 1.0 ) ).xyww;\n}',      // z = w: en uzak derinlik
    fragmentShader: `uniform vec3 uSun;
uniform sampler2D uNoise;
varying vec3 vDir;
void main() {
	vec3 d = normalize( vDir );
	float t = pow( clamp( d.y, 0.0, 1.0 ), 0.45 ), s = max( dot( d, uSun ), 0.0 );
	vec3 haze = ${GLSL3(HAZE)}, col = mix( haze, vec3( 0.50, 0.71, 0.92 ), smoothstep( 0.0, 0.42, t ) );
	col = mix( col, vec3( 0.21, 0.45, 0.80 ), smoothstep( 0.28, 1.0, t ) );
	col += ${sunTint('s')} * ( 1.0 - 0.6 * t );
${clouds ? `	if ( d.y > 0.02 ) {                                  // ince yüksek bulutlar: ufka doğru seyrelir
		vec2 q = d.xz / ( d.y + 0.12 ) * 0.07;
		float n = texture2D( uNoise, q + vec2( 0.31, 0.77 ) ).b * 0.6 + texture2D( uNoise, q * 2.9 + 0.5 ).a * 0.4;
		float c = smoothstep( 0.57, 0.86, n ) * smoothstep( 0.02, 0.22, d.y ) * 0.62;
		col = mix( col, vec3( 0.97, 0.975, 0.98 ) + vec3( 0.03, 0.02, 0.0 ) * pow( s, 4.0 ), c );
	}` : ''}
	col += vec3( 1.0, 0.96, 0.86 ) * ( smoothstep( 0.99960, 0.99985, s ) * 1.5 + pow( s, 900.0 ) * 0.5 );      // güneş kursu ve halesi
	if ( d.y < 0.0 ) col = mix( haze + ${sunTint('s')}, haze * vec3( 0.80, 0.84, 0.88 ), smoothstep( 0.0, -0.30, d.y ) );   // ufkun altı: harita kenarının ötesi
	gl_FragColor = vec4( col, 1.0 );
}`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(20000, 32, 20), mat); sky.name = 'sky'; sky.frustumCulled = false; sky.renderOrder = 1000; sky.matrixAutoUpdate = false; scene.add(sky);      // renderOrder 1000: en son çizilir, yalnız boş kalan piksellerde hesaplanır
  return sky;
}

// ---------- deniz ----------
// Lambert malzemesinin üstüne kurulur (gölge ve pus kendiliğinden gelir):
//   gövde rengi: açıkta koyu mavi, kıyıya 110 m kala turkuaza döner (data/sea_d.png: kıyıya uzaklık), kıyı çizgisinde hafif köpük;
//   dalga: gürültü dokusundaki eğim üç ölçekte (17 m, 61 m, 233 m) kaydırılarak toplanır; uzakta kendiliğinden düzleşir (kırpışma olmaz);
//   yüzey: bakış açısı yattıkça gökyüzünü yansıtır (Fresnel), güneş yönünde parıltı.
// Telefonda iki ölçek; köpük ve kilometrelik lekeler yok. uTime her çizilen karede ilerler (harita durunca deniz de durur; sürekli çizim yoktur).
export function denizMat(THREE, SUN, { phone = false, shoreTex, rect }) {
  const U = { uWave: { value: gurultu(THREE, phone) }, uShore: { value: shoreTex }, uRect: { value: new THREE.Vector4(rect[0], rect[1], 1 / rect[2], 1 / rect[3]) }, uTime: { value: 0 } };
  const m = new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }); m.userData.U = U; m.defines = { FOG_FRAG: 1 };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D uWave, uShore; uniform vec4 uRect; uniform float uTime;
vec3 seaN; float seaShore, seaSlick;
vec3 seaSky( vec3 r ) {                 // gökyüzünün doğrusal uzaydaki yaklaşık rengi (yansıma için)
	float t = pow( clamp( r.y, 0.0, 1.0 ), 0.45 );
	vec3 c = mix( vec3( 0.58, 0.69, 0.80 ), vec3( 0.21, 0.46, 0.83 ), smoothstep( 0.0, 0.42, t ) );
	return mix( c, vec3( 0.045, 0.17, 0.60 ), smoothstep( 0.28, 1.0, t ) );
}`).replace('#include <color_fragment>', `#include <color_fragment>
	{
		vec2 sp = vFogWorld.xz;
		vec2 sn = ( texture2D( uWave, sp / 61.0 + uTime * vec2( 0.010, 0.006 ) ).rg - 0.5 ) * 1.0 + ( texture2D( uWave, sp / 233.0 + uTime * vec2( 0.004, -0.003 ) + 0.7 ).rg - 0.5 ) * 1.3;
		${phone ? '' : 'sn += ( texture2D( uWave, sp / 17.0 + uTime * vec2( -0.018, 0.012 ) + 0.31 ).rg - 0.5 ) * 0.55;'}
		seaN = normalize( vec3( sn.x * 0.42, 1.0, sn.y * 0.42 ) );
		seaShore = texture2D( uShore, vec2( ( sp.x - uRect.x ) * uRect.z, 1.0 - ( sp.y - uRect.y ) * uRect.w ) ).r * 255.0;      // kıyıya uzaklık, m
		seaSlick = ${phone ? '0.0' : 'texture2D( uWave, sp / 2900.0 + 0.13 ).b - 0.5'};                                          // kilometrelik akıntı / rüzgâr lekeleri
		vec3 deep = vec3( 0.012, 0.078, 0.150 ), shal = vec3( 0.040, 0.215, 0.262 );
		diffuseColor.rgb = mix( shal, deep, smoothstep( 3.0, 110.0, seaShore ) ) * ( 1.0 + 0.36 * seaSlick );
		${phone ? '' : 'diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.62, 0.72, 0.74 ), ( 1.0 - smoothstep( 1.0, 11.0, seaShore ) ) * ( 0.35 + 0.4 * texture2D( uWave, sp / 23.0 + uTime * 0.02 ).b ) );'}
	}`).replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
	normal = normalize( ( viewMatrix * vec4( seaN, 0.0 ) ).xyz );`).replace('#include <opaque_fragment>', `{
		vec3 sv = normalize( cameraPosition - vFogWorld );
		float sc = 1.0 - max( dot( seaN, sv ), 0.0 ), sc2 = sc * sc, sf = 0.02 + 0.98 * sc2 * sc2 * sc;
		vec3 sr = reflect( - sv, seaN ); sr.y = abs( sr.y );
		float sd = max( dot( sr, vec3( ${SUN.x.toFixed(4)}, ${SUN.y.toFixed(4)}, ${SUN.z.toFixed(4)} ) ), 0.0 );
		outgoingLight = mix( outgoingLight, seaSky( sr ), sf * ( 0.92 - 0.25 * seaSlick ) ) + vec3( 1.0, 0.93, 0.80 ) * ( 0.22 * pow( sd, 24.0 ) + 1.6 * pow( sd, 260.0 )${phone ? '' : ' + 6.0 * pow( sd, 2500.0 )'} );
	}
	#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'deniz' + (phone ? 1 : 0);
  return m;
}
