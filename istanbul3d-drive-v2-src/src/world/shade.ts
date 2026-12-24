// Gölge payı: gölge haritası kaba olduğundan yüzey, kendi gölgesine düşmesin diye ışığa doğru azıcık kaydırılarak sorulur.
// Motor bu payı köşe normallerinden hesaplar; normali olmayan simge yapılar bu yüzden hiç gölge almıyor (kubbe ve minare gölgesi görünmüyordu),
// iki yüzü de görünen ince köprü korkulukları ise ters yöne kaydırılıp çizgi çizgi lekeleniyordu. Burada pay, görünen yüzün ışığa bakan yanına göre her noktada bulunur.
import { ShaderChunk } from 'three';

const swap = (s: string, a: string, b: string) => { if (!s.includes(a)) console.warn('gölge payı: motor parçası bulunamadı', a); return s.replace(a, b); };
const VERT = swap(ShaderChunk.shadowmap_vertex, 'inverseTransformDirection( transformedNormal, viewMatrix )', 'vec3( 0.0 )');
const PARS = `#include <shadowmap_pars_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
vec4 faceShift( vec3 toLight, mat4 m, float b ) { vec3 n = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); if ( dot( n, toLight ) < 0.0 ) n = - n; return m * vec4( ( vec4( n, 0.0 ) * viewMatrix ).xyz * b, 0.0 ); }
#endif`;
const LIGHTS = swap(ShaderChunk.lights_fragment_begin, 'vDirectionalShadowCoord[ i ] )', 'vDirectionalShadowCoord[ i ] + faceShift( directLight.direction, directionalShadowMatrix[ i ], directionalLightShadow.shadowNormalBias * 1.6 ) )');
/** Lambert malzemenin onBeforeCompile'ında çağrılır */
export function faceShadow(sh: { vertexShader: string; fragmentShader: string }) {
  sh.vertexShader = sh.vertexShader.replace('#include <shadowmap_vertex>', VERT);
  sh.fragmentShader = sh.fragmentShader.replace('#include <shadowmap_pars_fragment>', PARS).replace('#include <lights_fragment_begin>', LIGHTS);
}
