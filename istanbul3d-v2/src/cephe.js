// Sıradan binaların cephesi ve çatısı: geometri eklenmez, duvar ölçülerinden (wd: duvar boyunca konum, yükseklik, duvar uzunluğu, bina yüksekliği) parça gölgelendiricisinde çizilir.
//  - Kat ≈ 3,1 m. Üç cephe tipi (bina yüksekliğinden türeyen sabit rastgele sayıyla): dar dikey pencereli eski ev, balkonlu apartman, geniş pencereli yeni bina. Kuleler cam giydirme.
//  - Pencerede çerçeve, denizlik, orta kayıt, perde ve gök yansıması; zemin katta dükkân ya da kapı; kat silmesi, saçak altı gölgesi, sıva lekesi; eğimli çatıda kiremit sıraları.
//  - Her öğe kutu süzgeciyle (band) çizilir: pikselden küçülünce ortalama tona karışır, kırpışmaz. Hücre pikselden küçülünce tamamı ortalamaya döner.
//  - Gece: pencerelerin uLit oranı yanar, dükkânlar aydınlıktır, sokak lambaları cephenin altını ısıtır.
//  - Telefonda (phone): orta kayıt, denizlik, balkon korkuluğu, ince sıva dokusu ve kiremit sıraları çizilmez.
import { ISIK } from './atmosfer.js?v=20261223c';
export function cepheKur(m, detTex, phone) {
  const prev = m.onBeforeCompile, D = (s) => (phone ? '' : s);
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); sh.uniforms.uDet = { value: detTex }; sh.uniforms.uOrta = ISIK.uOrta; sh.uniforms.uGece = ISIK.uGece; sh.uniforms.uLit = ISIK.uLit;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 wd;\nvarying vec4 vWd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWd = wd * 0.02;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vWd;
uniform sampler2D uDet; uniform vec3 uOrta; uniform float uGece, uLit;
float band( float x, float a, float b, float w ) { return clamp( ( min( b, x + 0.5 * w ) - max( a, x - 0.5 * w ) ) / w, 0.0, 1.0 ); }
float h11( float n ) { return fract( sin( n * 12.9898 + 4.1 ) * 43758.5453 ); }
float h21( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }`).replace('#include <color_fragment>', `#include <color_fragment>
	{
		float px = max( fwidth( vWd.x ), 1e-3 ), py = max( fwidth( vWd.y ), 1e-3 );
		vec3 fn = cross( dFdx( vFogWorld ), dFdy( vFogWorld ) ); fn /= max( length( fn ), 1e-6 );
		if ( vWd.w > 0.5 ) {
			vec3 wall = diffuseColor.rgb;
			float bh = floor( vWd.w * 50.0 + 0.5 ), bl = floor( vWd.z * 50.0 + 0.5 ), rb = h11( bh * 0.731 ), rw = h11( bl * 0.377 + bh * 0.119 );      // rb: binanın, rw: duvarın sabit rastgele sayısı
			float x = vWd.x, y = vWd.y, L = vWd.z, H = vWd.w;
			float cw = step( 58.0, H ) * step( wall.r * 1.35, wall.b );                    // cam giydirme cepheli kule (duvar renginden anlaşılır)
			float eski = ( 1.0 - cw ) * step( rb, 0.36 ) * step( H, 19.0 ), apt = ( 1.0 - cw ) * ( 1.0 - eski ) * step( rb, 0.78 );
			float FH = H / max( 1.0, floor( H / mix( 3.1, 3.9, cw ) + 0.4 ) ), bay = mix( mix( 3.5, 2.9, apt ), 2.35, eski ); bay = mix( bay, 4.0, cw );
			float nb = max( 1.0, floor( L / bay + 0.3 ) ), BW = L / nb;
			vec2 g = vec2( x / BW, y / FH ), id = floor( g ), f = ( g - id ) * vec2( BW, FH );
			float bul = max( px / BW, py / FH ), net = 1.0 - smoothstep( 0.22, 0.55, bul ), dik = step( 0.0, y ) * step( y, H ) * step( 1.9, L );
			float r1 = h21( id + vec2( bl * 0.13, bh * 0.07 ) ), r2 = fract( r1 * 57.31 ), sut = h21( vec2( id.x + 3.0, bh * 0.011 ) );
			float zemin = step( id.y, 0.5 ) * step( 5.0, H );
			// duvar: ton farkı, leke, akıntı izi, zeminde kir, saçak altı gölgesi
			float le = texture2D( uDet, vec2( x, y ) * vec2( 0.021, 0.034 ) + rb * 7.0 ).r - 0.5;
			wall *= mix( vec3( 0.93, 0.95, 0.99 ), vec3( 1.05, 1.0, 0.94 ), rw ) * ( 1.0 + le * mix( 0.20, 0.34, eski ) );
			${D('wall *= 1.0 + ( texture2D( uDet, vec2( x * 0.31, y * 0.045 ) + rw ).g - 0.5 ) * 0.13 * net;')}
			wall *= 1.0 - 0.26 * exp( - max( y, 0.0 ) * 1.1 ) * ( 1.0 - cw );
			wall *= 1.0 - 0.20 * band( y, H - 0.95, H - 0.30, py ) * ( 1.0 - cw );
			wall *= 1.0 + 0.10 * band( y, H - 0.30, H + 1.0, py ) * ( 1.0 - cw );
			// kat silmesi: eski evlerde ince, ötekilerde döşeme izi
			wall *= 1.0 + mix( - 0.07, 0.10, eski ) * band( f.y, 0.0, 0.16, py ) * step( 0.5, id.y ) * ( 1.0 - cw );
			// pencere
			float k = FH / 3.1, yarim = mix( mix( 1.12, 0.74, apt ), 0.52, eski ), s0 = mix( 0.82, 0.88, eski ) * k, s1 = mix( 2.32, 2.46, eski ) * k;
			float bal = apt * step( 0.56, sut ) * step( 0.5, id.y ) * step( 9.0, H ) * step( 4.0, L );      // balkonlu sütun: boydan boya kapı-pencere
			s0 = mix( s0, 0.12, bal ); yarim = mix( yarim, 1.02, bal ); yarim = min( mix( yarim, BW * 0.44, cw ), BW * 0.44 ); s0 = mix( s0, 0.35, cw ); s1 = mix( s1, FH - 0.25, cw );
			float cx = BW * 0.5, dk = zemin * ( 1.0 - cw ), dukkan = dk * step( 0.52, rw ) * step( 4.6, L ), kapi = dk * ( 1.0 - dukkan ) * step( abs( id.x - floor( fract( rw * 13.7 ) * nb ) ), 0.5 ) * step( 3.2, L );
			float win = band( f.x, cx - yarim, cx + yarim, px ) * band( f.y, s0, s1, py ), cer = band( f.x, cx - yarim - 0.15, cx + yarim + 0.15, px ) * band( f.y, s0 - 0.12, s1 + 0.17, py );
			vec3 cerc = mix( min( wall * 1.22 + 0.03, vec3( 0.86 ) ), wall * 0.80, step( 0.72, rb ) );
			// cam: koyu iç, üstte lento gölgesi, bazı pencerelerde perde, yatık bakışta gök yansıması
			vec3 bak = normalize( cameraPosition - vFogWorld ); float fr = 1.0 - abs( dot( fn, bak ) ); fr = 0.10 + 0.55 * fr * fr * fr;
			vec3 gok = uOrta * uOrta; gok = mix( vec3( dot( gok, vec3( 0.3, 0.5, 0.2 ) ) ), gok, 0.55 );
			vec3 cam = mix( vec3( 0.042, 0.050, 0.060 ), vec3( 0.34, 0.32, 0.28 ), step( 0.60, r2 ) * ( 0.25 + 0.5 * fract( r2 * 9.7 ) ) * ( 1.0 - cw ) );
			cam = mix( cam, wall * vec3( 0.30, 0.42, 0.50 ), cw * 0.8 );
			cam *= 1.0 - 0.45 * band( f.y, s1 - 0.32, s1, py ) * ( 1.0 - cw );
			cam = mix( cam, gok * 0.75, fr * ( 0.55 + 0.45 * r1 ) );
			${D('cam = mix( cam, cerc * 0.9, max( band( f.x, cx - 0.045, cx + 0.045, px ), band( f.y, s0 + ( s1 - s0 ) * 0.70, s0 + ( s1 - s0 ) * 0.70 + 0.07, py ) * eski ) * ( 1.0 - cw ) * 0.85 );')}
			float yer = ( 1.0 - dukkan ) * ( 1.0 - kapi );
			vec3 c = mix( wall, cerc, max( cer - win, 0.0 ) * yer * ( 1.0 - cw ) * 0.9 );
			${D('c = mix( c, cerc * 1.05, band( f.x, cx - yarim - 0.22, cx + yarim + 0.22, px ) * band( f.y, s0 - 0.26, s0 - 0.10, py ) * yer * ( 1.0 - bal ) * ( 1.0 - cw ) ); c *= 1.0 - 0.22 * band( f.x, cx - yarim - 0.15, cx + yarim + 0.15, px ) * band( f.y, s0 - 0.50, s0 - 0.26, py ) * yer * ( 1.0 - bal ) * ( 1.0 - cw );')}
			c = mix( c, cam, win * yer );
			// balkon: döşeme çizgisi ve korkuluk
			{ float bx = band( f.x, 0.22, BW - 0.22, px ) * bal; c *= 1.0 - 0.30 * bx * band( f.y, FH - 0.55, FH, py ); c = mix( c, wall * 1.12, bx * band( f.y, 0.0, 0.20, py ) );
			  ${D('float dol = step( 0.5, fract( rb * 31.0 ) ); c = mix( c, mix( vec3( 0.10, 0.11, 0.12 ), wall * 1.05, dol ), bx * band( f.y, 0.20, 1.02, py ) * mix( 0.42, 0.96, dol ) );')} }
			// zemin kat: dükkân camı ve tabela, ya da kapı
			if ( dk > 0.5 ) {
				vec3 tab = r1 < 0.22 ? vec3( 0.30, 0.035, 0.03 ) : r1 < 0.40 ? vec3( 0.03, 0.09, 0.22 ) : r1 < 0.55 ? vec3( 0.04, 0.16, 0.09 ) : r1 < 0.75 ? vec3( 0.62, 0.58, 0.50 ) : vec3( 0.06, 0.06, 0.07 );
				float dc = band( f.x, 0.16, BW - 0.16, px ), dw = dc * band( f.y, 0.30, 2.30 * k, py );
				c = mix( c, mix( vec3( 0.050, 0.055, 0.062 ), gok * 0.6, fr * 0.8 ), dw * dukkan ); c = mix( c, tab, dc * band( f.y, 2.36 * k, 2.92 * k, py ) * dukkan * 0.92 );
				vec3 kr = r2 < 0.5 ? vec3( 0.12, 0.055, 0.03 ) : r2 < 0.8 ? vec3( 0.05, 0.055, 0.065 ) : vec3( 0.07, 0.12, 0.10 );
				c = mix( c, cerc, band( f.x, cx - 0.82, cx + 0.82, px ) * band( f.y, 0.0, 2.50, py ) * kapi ); c = mix( c, kr, band( f.x, cx - 0.62, cx + 0.62, px ) * band( f.y, 0.0, 2.30, py ) * kapi );
				totalEmissiveRadiance += vec3( 1.0, 0.80, 0.52 ) * ( dw * dukkan * uGece * smoothstep( 0.18, 0.40, uLit ) * ( 0.35 + 0.75 * r2 ) );
			}
			// uzakta (hücre pikselden küçük): ortalama ton
			vec3 ort = mix( wall, vec3( 0.06, 0.068, 0.08 ), 0.17 ); ort = mix( ort, mix( wall, wall * vec3( 0.30, 0.42, 0.50 ), 0.56 ), cw );
			diffuseColor.rgb = mix( wall, mix( ort, c, net ), dik );
			if ( uGece > 0.004 ) {
				float yan = step( r1, mix( uLit, 0.22 + 0.5 * uLit, cw ) ), ha = fract( r1 * 191.7 );
				vec3 isik = mix( ha < 0.62 ? vec3( 1.0, 0.62, 0.28 ) : ha < 0.9 ? vec3( 1.0, 0.80, 0.54 ) : vec3( 0.78, 0.88, 1.0 ), vec3( 0.86, 0.92, 1.0 ), cw * 0.7 );
				totalEmissiveRadiance += dik * uGece * mix( vec3( 1.0, 0.70, 0.38 ) * 0.17 * uLit, isik * ( win * yer * yan * ( 0.35 + 0.95 * r2 ) ), net );
				totalEmissiveRadiance += wall * vec3( 1.0, 0.60, 0.30 ) * uGece * ( 0.05 + 0.34 * exp( - max( y, 0.0 ) / 5.5 ) );
			}
		} else {
			// çatı: hava koşullarının bıraktığı ton farkı; eğimli çatıda kiremit sıraları
			float n1 = texture2D( uDet, vFogWorld.xz / 23.0 ).r - 0.5${D(', n2 = texture2D( uDet, vFogWorld.xz / 5.1 + 0.4 ).g - 0.5')};
			diffuseColor.rgb *= 1.0 + n1 * 0.34${D(' + n2 * 0.20')};
			${D(`float ny = abs( fn.y ), kir = step( diffuseColor.b * 1.35, diffuseColor.r );
			if ( ny > 0.35 && ny < 0.985 && kir > 0.5 ) {
				float sl = sqrt( 1.0 - ny * ny ); vec2 t = vec2( dot( vFogWorld.xz, vec2( - fn.z, fn.x ) / sl ) / 0.52, vFogWorld.y / sl / 0.62 ), tw = max( fwidth( t ), vec2( 1e-4 ) ), tf = fract( t );
				diffuseColor.rgb *= 1.0 - 0.32 * mix( 0.24, band( tf.y, 0.38, 0.62, tw.y ), 1.0 - smoothstep( 0.22, 0.50, tw.y ) ) - 0.18 * mix( 0.30, band( tf.x, 0.35, 0.65, tw.x ), 1.0 - smoothstep( 0.18, 0.40, tw.x ) );
			}`)}
		}
	}`);
  };
  m.customProgramCacheKey = () => 'cephe' + (phone ? 1 : 0);
  return m;
}
