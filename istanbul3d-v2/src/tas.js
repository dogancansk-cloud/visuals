// Anıtların taş dokusu: geometri eklenmez, parça gölgelendiricisinde çizilir. Dik ve taş/tuğla renkli yüzlerde taş sıraları (≈ 0,46 m; tuğlada 0,22 m), derz ve yağmur izi; kurşun kubbe ve çatılar griye çekilir, hafif lekelenir.
// Taş pikselden küçülünce doku silinir, kırpışmaz. Mavimsi (cam, kurşun) ve koyu yüzlere derz çizilmez. Telefonda yalnız taş sırası çizilir, leke dokusu okunmaz.
export function tasDoku(m, detTex, phone) {
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey, D = (s) => (phone ? '' : s);
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); sh.uniforms.uDetT = { value: detTex };
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDetT;\nfloat th21( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }').replace('#include <color_fragment>', `#include <color_fragment>
	{
		vec3 tn = cross( dFdx( vFogWorld ), dFdy( vFogWorld ) ); tn /= max( length( tn ), 1e-6 ); vec3 tc = diffuseColor.rgb;
		float tl = dot( tc, vec3( 0.3, 0.55, 0.15 ) );
		// eski modellerdeki mavimsi kurşun → fotoğraftaki nötr gri (yalnız eğik ve yatay yüzler)
		if ( tn.y > 0.12 && tl > 0.07 && tl < 0.72 && tc.b > tc.r * 1.12 && tc.g < tc.b ) diffuseColor.rgb = tc = mix( tc, vec3( 0.955, 0.99, 1.035 ) * tl * 0.96, 0.85 );
		float ts = dot( vFogWorld.xz, normalize( vec2( - tn.z, tn.x ) + 1e-5 ) ), ty = vFogWorld.y; vec2 tf = fwidth( vec2( ts, ty ) );
		if ( abs( tn.y ) < 0.5 && tl > 0.15 && tc.r > tc.b * 0.98 ) {
			float guc = mix( 1.0, 0.55, smoothstep( 0.60, 0.90, tl ) );
			if ( max( tf.x, tf.y * 2.2 ) < 0.62 ) {      // uzaktaki yüzlerde taş hesabı hiç yapılmaz
				float tu = step( tc.b * 2.6, tc.r ); vec2 tb = mix( vec2( 1.05, 0.46 ), vec2( 0.56, 0.22 ), tu ), tg = vec2( ts, ty ) / tb; float ro = floor( tg.y ); tg.x += 0.5 * mod( ro, 2.0 ) + 0.35 * th21( vec2( ro, 3.0 ) );
				vec2 tw = tf / tb, td = abs( fract( tg ) - 0.5 ); float tk = max( tw.x, tw.y ), tnet = 1.0 - smoothstep( 0.22, 0.62, tk ), yak = 1.0 - smoothstep( 0.07, 0.26, tk ), rr = th21( vec2( floor( tg.x ), ro ) );
				vec2 tj = smoothstep( vec2( 0.5 ) - vec2( 0.025, 0.055 ) - tw, vec2( 0.5 ) - vec2( 0.005, 0.01 ), td );
				diffuseColor.rgb *= 1.0 + guc * ( tnet * ( rr - 0.5 ) * 0.15 - yak * 0.17 * max( tj.x, tj.y ) );
			}
			${D('float tz = texture2D( uDetT, vec2( ts * 0.061, ty * 0.013 ) ).r - 0.5, tz2 = texture2D( uDetT, vec2( ts, ty ) * 0.021 + 0.37 ).g - 0.5; diffuseColor.rgb *= 1.0 + tz * 0.26 * guc + tz2 * 0.16;')}
		}
		${D('else if ( tn.y > 0.1 && tl > 0.06 ) { float tz = texture2D( uDetT, vFogWorld.xz * 0.043 + vFogWorld.y * 0.05 ).r - 0.5; diffuseColor.rgb *= 1.0 + tz * 0.22; }')}
	}`);
  };
  m.customProgramCacheKey = () => key.call(m) + '|tas' + (phone ? 1 : 0); return m;
}
