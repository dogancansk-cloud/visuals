// Simge yapılar: İstanbul 3D v2 haritasının pişirilmiş modelleri (camiler, saraylar, surlar, kuleler, çeşmeler…).
// Hazırlıkta (tools/prep.mjs) yol üstüne gelen parçaları kesilmiş karolar hâlinde data/lm altına yazılır.
// Burada arabaya yakın karolar yüklenir; çarpışma kenarları (lmc_*.bin) 500 m'lik parçalarla gelir.
import * as THREE from 'three';
import { birak } from './packed';
import { nightU } from './night';
import { NOISE, groundUniforms } from './ground';
import { YUZ_GLSL, yuzFx, yuzU } from './yuzey';
import { facadeUniforms } from './buildings';
import type { WallSet } from '../game/car';
import { getBin, getJson } from '../net';

/** Köşe normali ışığa bakan yana çevrilir: iki yüzlü modellerde sarım karışık, ters normalle gölge payı içeri kayıyor, düz yüzlerde çizgi çizgi gölge çıkıyordu (ışıklandırma kendi yönünü ekrandan hesaplar) */
const NRM_VS = 'vec3 objectNormal = dot(aN.xyz, uSunDirF) < 0.0 ? -aN.xyz : aN.xyz;';
/** Anıt taşı, kurşun kubbe, kiremit, tuğla, cam ve altın alem: malzeme, modelin köşe renginden ve yüzeyin baktığı yönden seçilir; her biri gerçek yüzey dokusuyla kaplanır.
 *  Kubbe ve kemerlerde ışık yumuşak döner (aN: yumuşatılmış normal, w = ne kadar yumuşak), köşeli yerler keskin kalır. k = gece projektörünün gücü; sur: Bizans suru (kesme taş + tuğla kuşak) */
function anit(k: number, sur = false, yapi = false) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }); /* iki yüzlü: yolun açtığı yerde yapının içi boşluk gibi görünmesin */
  mat.defines = { ...(mat.defines || {}), ...(yuzFx.hafif ? { HAFIF: 1 } : {}) };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, yuzU); sh.uniforms.uNight = nightU; sh.uniforms.uWet = groundUniforms.uWet; sh.uniforms.uSunDirF = facadeUniforms.uSunDirF;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uSunDirF; attribute vec4 aN; varying vec3 vMw; varying vec4 vMn;').replace('#include <beginnormal_vertex>', NRM_VS).replace('#include <begin_vertex>', '#include <begin_vertex>\nvMw = (modelMatrix * vec4(position, 1.0)).xyz; vMn = aN;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>
uniform float uNight; uniform float uWet; varying vec3 vMw; varying vec4 vMn;
${YUZ_GLSL}
${NOISE}
Yuz gY = Yuz(vec3(1.0), 1.0, vec2(0.0), 0.8, 0.5); vec3 gT = vec3(1.0, 0.0, 0.0); vec3 gB = vec3(0.0, 1.0, 0.0); vec3 gN = vec3(0.0, 1.0, 0.0); float gMt = 0.0; float gCam = 0.0;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 dxw = dFdx(vMw), dyw = dFdy(vMw), fn = (vec4(cross(dFdx(vViewPosition), dFdy(vViewPosition)), 0.0) * viewMatrix).xyz; /* kameraya göre konumdan: dünya konumu binlerce metre, farkı gürültülü */ float fl = length(fn); fn = fl > 1e-12 ? fn / fl : vec3(0.0, 1.0, 0.0); if (dot(fn, cameraPosition - vMw) < 0.0) fn = -fn; gN = fn;
  if (vMn.w > 0.02) { vec3 sn = normalize(vMn.xyz + vec3(1e-5)); if (dot(sn, fn) < 0.0) sn = -sn; gN = normalize(mix(fn, sn, vMn.w)); }
  vec3 c = diffuseColor.rgb; float mx = max(c.r, max(c.g, c.b)), sa = (mx - min(c.r, min(c.g, c.b))) / max(mx, 1e-3), px = max(length(dxw), length(dyw)); int l = 8; float kk = 0.85, nk = 1.0, pz = 1.0, dz = 0.0;
  ${sur ? 'l = 9;' : yapi ? `if (c.b > c.r * 1.07) { if (mx < 0.3) { l = -1; gCam = 1.0; } else { l = 12; gMt = 0.35; c *= 0.9; } } /* cam, çinko */ else if (sa > 0.4 && mx < 0.45) { l = 7; gMt = 0.6; kk = 0.2; } /* bronz, koyu ahşap */ else if (sa > 0.4) { l = 14; kk = 0.5; } else if (mx > 0.74 && sa < 0.2) { l = 15; kk = 0.3; c *= 0.94; } /* beyaz söve, korniş */ else if (c.g > c.r * 1.02 && sa < 0.2) { l = 6; kk = 0.5; dz = 1.0; c = vec3(yzL(c)) * vec3(1.07, 0.97, 0.85); } /* derzli zemin kat: üst katlarla aynı sıva, yatay derzli */ else if (mx > 0.6 && c.r > c.b * 1.25) { l = 3; kk = 0.55; } /* taş kaplama */ else if (mx < 0.12) { l = 7; kk = 0.3; } else { l = 6; kk = 0.5; } /* sıva */` : `if (c.b > c.r * 1.07) { if (mx < 0.21) l = -1; else { l = 12; gMt = 0.12; c = mix(vec3(dot(c, vec3(0.333))), c, 0.6) * 0.78; } } else if (sa > 0.75 && mx > 0.5 && c.g > c.r * 0.42) { l = -2; } /* altın alem: sarı (kırmızı kiremit değil) */ else if (sa > 0.44) l = fn.y > 0.3 ? 11 : 10; else if (mx < 0.12) { l = 7; kk = 0.3; } else c = min(c, vec3(0.86)) * 0.74;`}
  if (l >= 0) {
    // yüzey eşlemesi: duvarda yatay × dikey, eğimli çatıda sıra yönü × yokuş, düzlükte x × z
    float d = length(fn.xz); vec2 q; if (d < 0.17 || (d < 0.6 && l != 11 && l != 12)) { gT = vec3(1.0, 0.0, 0.0); gB = vec3(0.0, 0.0, -1.0); q = vMw.xz; } else { float az = floor(atan(fn.x, fn.z) * 2.5464791 + 0.5) * 0.39269908; gT = vec3(cos(az), 0.0, -sin(az)); gB = normalize(cross(fn, gT)); /* yön 16 basamağa yuvarlanır: titreme dokuyu bozmasın */ q = vec2(dot(vMw, gT), -vMw.y / d); }
    vec2 dx = vec2(dot(dxw, gT), -dot(dxw, gB)), dy = vec2(dot(dyw, gT), -dot(dyw, gB)); float big = vn(vMw.xz * 0.16 + vMw.y * 0.21), sm = vn(vec2(q.x * 0.9, q.y * 0.35));
${sur ? `    float y = vMw.y, per = 2.7, band = fract(y / per) * per, isB = d < 0.6 ? 0.0 : step(per - 0.62, band) * step(0.6, vColor.r); // tuğla kuşak (koyu işaretli duvarlarda yok: Topkapı)
    if (d < 0.6) { gY = yuzN(5, q, dx, dy, vn(q * 0.3)); Yuz g = yuzN(4, q, dx, dy, vn(q * 0.2 + 3.0)); gY = yzKar(gY, g, smoothstep(0.4, 0.7, vn(q * 0.35))); c = gY.c * 1.3; }
    else { if (isB > 0.5) gY = yuz(10, q, dx, dy); else gY = yuz(9, q * 1.05, dx * 1.05, dy * 1.05); vec3 on = isB > 0.5 ? vec3(0.34, 0.17, 0.115) : vec3(0.44, 0.385, 0.295), yakin = gY.c * (isB > 0.5 ? vec3(1.15, 1.0, 0.95) : vec3(1.22, 1.2, 1.12)); c = mix(yakin, mix(vec3(0.43, 0.36, 0.27), on, 0.6), smoothstep(0.35, 1.3, px)) * (0.5 + 0.5 * dot(c, vec3(0.333)) / 0.42);
      c *= 0.78 + 0.34 * big + 0.12 * sm; c = mix(c, c * vec3(0.72, 0.80, 0.60), smoothstep(0.6, 0.88, big) * 0.6); }` : `    gY = yuz(l, q, dx, dy); vec4 m = uYm[l]; float ml = yzL(m.rgb), kn = 1.0 - smoothstep(0.35, 1.1, px); c = mix(c, mix(c * (yzL(gY.c) / ml), gY.c * (yzL(c) / ml), l == 8 ? 0.25 : l == 12 ? 0.35 : 0.45), kk * kn);
    if (l == 8) { c *= 0.9 + 0.14 * big + 0.07 * sm; c = mix(c, c * vec3(0.76, 0.72, 0.66), smoothstep(0.55, 0.9, vn(vec2(q.x * 1.7, q.y * 0.22))) * 0.35); nk = 0.8; } // yağmur izi, is
    if (l == 12) c *= 0.88 + 0.24 * big; if (l == 7 && gMt > 0.5) gY.r = 0.4; if (l == 6) c *= 0.93 + 0.1 * big; if (dz > 0.5) { float f = fract(vMw.y / 0.44), g = min(f, 1.0 - f) * 0.44; c *= mix(1.0, mix(0.5, 1.0, smoothstep(0.012, 0.032, g)), 1.0 - smoothstep(0.03, 0.14, px)); }`}
    gY.n *= nk * (1.0 - smoothstep(0.06, 0.4, px)); gOyuk = mix(1.0, gY.ao, 1.0 - smoothstep(0.1, 0.5, px)); c *= 1.0 - 0.22 * uWet * (l == 12 ? 0.3 : 1.0); gY.r = mix(gY.r, 0.42, uWet * 0.55);
  } else { gY.r = l == -1 ? 0.07 : 0.24; if (gCam > 0.5) { c = vec3(0.17, 0.2, 0.25); gMt = 0.85; gY.r = 0.05; } /* cam: gökyüzünü ve karşı cepheyi yansıtır; düz siyah levha gibi durmasın */ if (l == -2) { gMt = 1.0; c = vec3(0.83, 0.56, 0.18); } }
  diffuseColor.rgb = c; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(gY.r, 0.05, 1.0);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = gMt;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(gN + gT * gY.n.x + gB * gY.n.y, 0.0)).xyz);')
      // gece: projektörler yapıya aşağıdan ve dışarıdan vurur; taşın kabartması ışıkta görünür
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (uNight > 0.01) { vec3 nw = inverseTransformDirection(normal, viewMatrix), Lp = normalize(vec3(gN.x, 0.0, gN.z) + vec3(0.0, -0.85, 0.0) + vec3(1e-4)); float up = abs(gN.y); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.66, 0.34) * (${(k * 1.25).toFixed(3)} * (0.3 + 0.95 * max(dot(nw, Lp), 0.0)) * (1.0 - 0.55 * up)) * uNight * gOyuk; }
if (gCam > 0.5 && uNight > 0.01) { float hh = fract(sin(dot(floor(vec2(dot(vMw.xz, vec2(0.36, 0.23)), vMw.y * 0.27)), vec2(12.9898, 78.233))) * 43758.5453); float ic = 0.55 + 0.45 * vn(vec2(dot(vMw.xz, vec2(1.3, 0.9)), vMw.y * 2.1)); totalEmissiveRadiance += vec3(1.0, 0.7, 0.4) * step(0.6, hh) * (0.25 + hh) * 0.2 * ic * mix(0.55, 1.1, fract(vMw.y * 0.27)) * uNight; } /* ışıklı pencere düz bir levha gibi durmasın: içerisi yukarıdan aydınlık, yer yer gölgeli */
if (gCam > 0.5) { float h2 = fract(sin(dot(floor(vec2(dot(vMw.xz, vec2(0.31, 0.19)), vMw.y * 0.25)), vec2(41.3, 17.7))) * 9631.7); totalEmissiveRadiance += vec3(1.0, 0.86, 0.66) * 0.006 * step(0.4, h2) * (1.0 - uNight); } /* gece: pencerelerin bir kısmı ışıklı */`);
  };
  mat.customProgramCacheKey = () => `anit-p6_${k.toFixed(2)}${sur ? 's' : ''}${yapi ? 'y' : ''}${yuzFx.hafif ? 'h' : ''}`;
  return mat;
}
/** Köprü modelleri (tools/kopru.mjs, 985_*). Malzemeyi köşe renginin son bitleri söyler: 0 beton, 1 çubuklu korkuluk, 2 boyalı çelik, 3 cam, 4 asfalt, 5 taş döşeme, 6 düz boya, 7 lamba.
 *  yon: köprünün doğrultusu (döşeme taşları ve derzler ona paralel). Gece: projektörle aydınlanır (k gücü, renk; 15 Temmuz ve FSM haritadaki gibi pembe-kırmızı) */
function kopruMat(k: number, renk: [number, number, number]) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }), uYon = { value: new THREE.Vector2(1, 0) }; mat.userData.uYon = uYon;
  mat.defines = { ...(mat.defines || {}), ...(yuzFx.hafif ? { HAFIF: 1 } : {}) };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, yuzU); sh.uniforms.uNight = nightU; sh.uniforms.uWet = groundUniforms.uWet; sh.uniforms.uSunDirF = facadeUniforms.uSunDirF; sh.uniforms.uYon = uYon; sh.uniforms.uProj = { value: new THREE.Vector4(...renk, k) };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uSunDirF; attribute vec4 aN; varying vec3 vMw; varying vec4 vMn;').replace('#include <beginnormal_vertex>', NRM_VS).replace('#include <begin_vertex>', '#include <begin_vertex>\nvMw = (modelMatrix * vec4(position, 1.0)).xyz; vMn = aN;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>
uniform float uNight; uniform float uWet; uniform vec2 uYon; uniform vec4 uProj; varying vec3 vMw; varying vec4 vMn;
${YUZ_GLSL}
${NOISE}
Yuz gY = Yuz(vec3(1.0), 1.0, vec2(0.0), 0.8, 0.5); vec3 gT = vec3(1.0, 0.0, 0.0); vec3 gB = vec3(0.0, 1.0, 0.0); vec3 gN = vec3(0.0, 1.0, 0.0); float gMt = 0.0; int gKod = 0;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 dxw = dFdx(vMw), dyw = dFdy(vMw), fn = (vec4(cross(dFdx(vViewPosition), dFdy(vViewPosition)), 0.0) * viewMatrix).xyz; float fl = length(fn); fn = fl > 1e-12 ? fn / fl : vec3(0.0, 1.0, 0.0); if (dot(fn, cameraPosition - vMw) < 0.0) fn = -fn; gN = fn;
  if (vMn.w > 0.02) { vec3 sn = normalize(vMn.xyz + vec3(1e-5)); if (dot(sn, fn) < 0.0) sn = -sn; gN = normalize(mix(fn, sn, vMn.w)); }
  ivec3 b8 = ivec3(vColor.rgb * 255.0 + 0.5); gKod = (b8.r & 1) * 4 + (b8.g & 1) * 2 + (b8.b & 1);
  vec3 c = diffuseColor.rgb; float px = max(length(dxw), length(dyw)), d = length(fn.xz), kk = 0.8; int l = 7; vec2 q; vec3 yan = vec3(-uYon.y, 0.0, uYon.x), boy = vec3(uYon.x, 0.0, uYon.y);
  if (d < 0.35) { gT = boy; gB = -yan; q = vec2(dot(vMw, boy), dot(vMw, yan)); } else { gT = vec3(fn.z, 0.0, -fn.x) / d; gB = cross(fn, gT); q = vec2(dot(vMw, gT), -vMw.y / d); }
  if (gKod == 1) { float per = 0.16, f = abs(fract(q.x / per) - 0.5) * per; if (f > mix(0.017, per, smoothstep(0.02, 0.11, px))) discard; l = -1; c *= mix(1.0, 0.8, smoothstep(0.02, 0.11, px)); } // korkuluk: yakında çubuk çubuk, uzakta dolu görünür
  else if (gKod == 2 || gKod == 6 || gKod == 7) l = -1; else if (gKod == 3) l = -2; else if (gKod == 4) { l = 0; kk = 0.75; } else if (gKod == 5) { l = 3; kk = 0.9; }
  float big = vn(vMw.xz * 0.13 + vMw.y * 0.17), sm = vn(vec2(q.x * 0.9, q.y * 0.35));
  if (l >= 0) { vec2 dx = vec2(dot(dxw, gT), -dot(dxw, gB)), dy = vec2(dot(dyw, gT), -dot(dyw, gB)); gY = yuz(l, q, dx, dy); vec4 m = uYm[l]; float kn = 1.0 - smoothstep(0.35, 1.1, px); c = mix(c, mix(c * (yzL(gY.c) / yzL(m.rgb)), gY.c * (yzL(c) / yzL(m.rgb)), 0.35), kk * kn);
    c *= 0.88 + 0.16 * big + 0.08 * sm; if (gKod == 0 && d > 0.6) c = mix(c, c * vec3(0.72, 0.69, 0.64), smoothstep(0.55, 0.9, vn(vec2(q.x * 1.3, q.y * 0.18))) * 0.5); /* yağmur izi */ gY.n *= 0.9 * (1.0 - smoothstep(0.06, 0.4, px)); gOyuk = mix(1.0, gY.ao, 1.0 - smoothstep(0.1, 0.5, px)); c *= 1.0 - 0.22 * uWet; gY.r = mix(gY.r, 0.42, uWet * 0.55); }
  else if (l == -2) { gY.r = 0.06; gMt = 0.8; c = vec3(0.15, 0.18, 0.22); }
  else { gY.r = gKod == 6 ? 0.8 : 0.46 + 0.14 * sm; gMt = gKod == 6 ? 0.0 : 0.12; c *= 0.9 + 0.14 * big; gY.r = mix(gY.r, 0.3, uWet * 0.5); }
  diffuseColor.rgb = c; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(gY.r, 0.05, 1.0);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = gMt;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(gN + gT * gY.n.x + gB * gY.n.y, 0.0)).xyz);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (uNight > 0.01) { if (gKod == 7) totalEmissiveRadiance += vec3(1.0, 0.72, 0.42) * 5.0 * uNight; else if (gKod == 3) totalEmissiveRadiance += vec3(1.0, 0.74, 0.44) * 0.34 * (0.6 + 0.4 * vn(vMw.xz * 0.9 + vMw.y)) * uNight;
  else if (gKod != 4 && gKod != 5) totalEmissiveRadiance += diffuseColor.rgb * uProj.rgb * (uNight * uProj.w * clamp(0.60 - 0.52 * gN.y + 0.42 * dot(gN.xz, vec2(0.55, 0.83)), 0.05, 1.1)) * gOyuk;
  if (gN.y > 0.6 && gKod != 7) { vec2 q = vMw.xz / 31.0, qi = floor(q), qf = q - qi - 0.5, qo = fract(sin(vec2(dot(qi, vec2(127.1, 311.7)), dot(qi, vec2(269.5, 183.3)))) * 43758.5453) * 0.44 - 0.22; float yk = 1.0 - smoothstep(70.0, 170.0, distance(vMw.xz, cameraPosition.xz)); /* sokak lambası öbekleri: zemindeki yollarla aynı (ground.ts) */
    totalEmissiveRadiance += diffuseColor.rgb * (0.15 / max(diffuseColor.g, 0.12)) * vec3(1.0, 0.62, 0.32) * (uNight * (1.3 - 0.6 * yk) * mix(0.35 + 2.6 * exp(-dot(qf - qo, qf - qo) * 15.0), 0.88, smoothstep(0.3, 0.9, length(fwidth(q))))); } }`);
  };
  mat.customProgramCacheKey = () => `kopru-p2${yuzFx.hafif ? 'h' : ''}`;
  return mat;
}
/** köşe normalleri: aynı noktayı paylaşan ve birbirine yakın yöne bakan yüzler birlikte yumuşatılır (kubbe, minare, kemer); keskin köşede w = 0 → düz gölgeleme. Çıktı: köşe başına 4 bayt */
export function yumusakNormal(pos: Uint16Array, idx: ArrayLike<number>, nv: number): Int8Array {
  const nt = (idx.length / 3) | 0, F = new Float32Array(nt * 3), rep = new Int32Array(nv); let sz = 1; while (sz < nv * 2) sz <<= 1; const H = new Int32Array(sz).fill(-1), msk = sz - 1;
  for (let v = 0; v < nv; v++) { const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]; let h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & msk; for (;;) { const u = H[h]; if (u < 0) { H[h] = v; rep[v] = v; break; } if (pos[u * 3] === x && pos[u * 3 + 1] === y && pos[u * 3 + 2] === z) { rep[v] = u; break; } h = (h + 1) & msk; } }
  const at = new Int32Array(nv + 1); for (let i = 0; i < nt * 3; i++) at[rep[idx[i]] + 1]++; for (let v = 0; v < nv; v++) at[v + 1] += at[v]; const go = at.slice(), L = new Int32Array(nt * 3);
  for (let t = 0; t < nt; t++) { const a = idx[t * 3], b = idx[t * 3 + 1], c = idx[t * 3 + 2], ux = pos[b * 3] - pos[a * 3], uy = pos[b * 3 + 1] - pos[a * 3 + 1], uz = pos[b * 3 + 2] - pos[a * 3 + 2], vx = pos[c * 3] - pos[a * 3], vy = pos[c * 3 + 1] - pos[a * 3 + 1], vz = pos[c * 3 + 2] - pos[a * 3 + 2]; F[t * 3] = uy * vz - uz * vy; F[t * 3 + 1] = uz * vx - ux * vz; F[t * 3 + 2] = ux * vy - uy * vx; L[go[rep[a]]++] = t; L[go[rep[b]]++] = t; L[go[rep[c]]++] = t; }
  const own = new Float32Array(nv * 3), bad = new Uint8Array(nv), O = new Int8Array(nv * 4);
  for (let t = 0; t < nt; t++) { const l = Math.hypot(F[t * 3], F[t * 3 + 1], F[t * 3 + 2]); if (l < 1e-6) continue; for (let k = 0; k < 3; k++) { const v = idx[t * 3 + k] * 3, s = own[v] * F[t * 3] + own[v + 1] * F[t * 3 + 1] + own[v + 2] * F[t * 3 + 2] < 0 ? -1 : 1; own[v] += F[t * 3] * s; own[v + 1] += F[t * 3 + 1] * s; own[v + 2] += F[t * 3 + 2] * s; } }
  for (let v = 0; v < nv; v++) { const l = Math.hypot(own[v * 3], own[v * 3 + 1], own[v * 3 + 2]) || 1; own[v * 3] /= l; own[v * 3 + 1] /= l; own[v * 3 + 2] /= l; }
  for (let t = 0; t < nt; t++) { const l = Math.hypot(F[t * 3], F[t * 3 + 1], F[t * 3 + 2]); if (l < 1e-6) continue; for (let k = 0; k < 3; k++) { const v = idx[t * 3 + k], d = Math.abs(own[v * 3] * F[t * 3] + own[v * 3 + 1] * F[t * 3 + 1] + own[v * 3 + 2] * F[t * 3 + 2]) / l; if (d < 0.8) bad[v] = 1; } }
  for (let v = 0; v < nv; v++) {
    const ox = own[v * 3], oy = own[v * 3 + 1], oz = own[v * 3 + 2]; let x = 0, y = 0, z = 0; if (!bad[v]) for (let i = at[rep[v]]; i < at[rep[v] + 1]; i++) { const t = L[i] * 3, fx = F[t], fy = F[t + 1], fz = F[t + 2], l = Math.hypot(fx, fy, fz); if (l < 1e-6) continue; const d = (fx * ox + fy * oy + fz * oz) / l; if (d > 0.78) { x += fx; y += fy; z += fz; } else if (d < -0.78) { x -= fx; y -= fy; z -= fz; } }
    const l = Math.hypot(x, y, z); if (l > 0) { O[v * 4] = Math.round((x / l) * 127); O[v * 4 + 1] = Math.round((y / l) * 127); O[v * 4 + 2] = Math.round((z / l) * 127); O[v * 4 + 3] = 127; } else { O[v * 4] = Math.round(ox * 127); O[v * 4 + 1] = Math.round(oy * 127); O[v * 4 + 2] = Math.round(oz * 127); }
  }
  return O;
}

/** wait: yüklenemeyen karo bu ana (ms) kadar yeniden istenmez */
interface Tile { i: number; j: number; x: number; z: number; /** bu uzaklığa kadar görünür */ far: number; mesh: THREE.Mesh | null; state: 0 | 1 | 2; wait: number }
interface Index { tiles: number[][]; wallChunk: number; walls: string[] }
const RETRY = 6000;

export class LandmarkTiles {
  readonly group = new THREE.Group();
  private tiles: Tile[] = []; private mat = anit(0.3) /* eski haritanın hazır modelleri, surlar, köprü */; private matHist = anit(0.42) /* saraylar, kışlalar, medreseler (tools/historic.mjs) */; private matStone = anit(0.26, true) /* surlar, Yedikule */; private matYapi = anit(0.06, false, true) /* kabartmalı cepheli yapılar: sıva, söve, bronz, cam (tools/cephe3d.py) */; private matLit = anit(0.5) /* yeniden kurulan camiler, kiliseler, su kemeri */;
  /** köprüler (985_N): Galata, Atatürk, 15 Temmuz, FSM, Haliç Metro. Her birinin yönü ve gece ışığı kendine göre */
  private matKopru: THREE.MeshStandardMaterial[] = ([[0.3, 1, 0.74, 0.46], [0.24, 1, 0.74, 0.46], [0.62, 1, 0.14, 0.36], [0.62, 1, 0.14, 0.36], [0.24, 0.86, 0.92, 1]] as number[][]).map(([k, r, g, b]) => kopruMat(k, [r, g, b]));
  private wallKeys = new Set<string>(); private wallData = new Map<string, WallSet | null>(); private CS = 500; private near: WallSet[] = []; private nearKey = '';
  private busy = 0; private ready = false;
  /** yakındaki çarpışma kenarları değişince çağrılır */
  onWalls: (() => void) | null = null;
  /** deckOver: noktanın üstünden geçen köprü güvertesinin yüksekliği (yoksa null): köprünün ayakları güvertedeki arabayı durdurmasın */
  constructor(private base: string, private far: number, /** şehrin siluetini kuran simgeler (Süleymaniye, Ayasofya, Galata Kulesi, Levent kuleleri, köprüler…) buradan görünür */ private ufuk: number, private deckOver: (x: number, z: number) => number | null) {
    this.start();
  }
  private start() {
    getJson<Index>(this.base + 'index.json').then((ix) => {
      this.tiles = ix.tiles.map((t) => ({ i: t[0], j: t[1], x: t[2], z: t[3], far: (t[0] === 960 && (t[1] < 11 || t[1] > 13)) || t[0] === 901 || t[0] === 985 || (t[0] === 970 && (t[1] === 45 || t[1] === 16)) ? Math.max(this.far, this.ufuk) : this.far, mesh: null, state: 0, wait: 0 })); this.CS = ix.wallChunk; for (const k of ix.walls) this.wallKeys.add(k); this.ready = true;
    }).catch((e) => { console.warn('simge yapı listesi', e); setTimeout(() => this.start(), RETRY); });
  }
  /** yakındaki çarpışma kenarları (Walls.rebuild'e verilir) */
  get segs(): WallSet[] { return this.near; }
  private wallSet(b: ArrayBuffer): WallSet { const s = new Float32Array(b), hi = new Float32Array(s.length / 4); for (let i = 0; i < hi.length; i++) { hi[i] = 1e6; for (const u of [0, 0.5, 1]) hi[i] = Math.min(hi[i], (this.deckOver(s[4 * i] + (s[4 * i + 2] - s[4 * i]) * u, s[4 * i + 1] + (s[4 * i + 3] - s[4 * i + 1]) * u) ?? 1e6) - 0.6); } return { s, hi }; }
  /** köprünün doğrultusu: köşelerin en uzun yayıldığı yön (yatayda ana eksen) */
  private kopruYon(j: number, pos: Uint16Array, ix: ArrayLike<number>) {
    let mx = 0, mz = 0, a = 0, b = 0, c = 0; const n = ix.length; for (let i = 0; i < n; i++) { mx += pos[ix[i] * 3]; mz += pos[ix[i] * 3 + 2]; } mx /= n; mz /= n; for (let i = 0; i < n; i++) { const x = pos[ix[i] * 3] - mx, z = pos[ix[i] * 3 + 2] - mz; a += x * x; b += x * z; c += z * z; }
    const t = 0.5 * Math.atan2(2 * b, a - c), m = this.matKopru[j] || this.matKopru[0]; (m.userData.uYon as { value: THREE.Vector2 }).value.set(Math.cos(t), Math.sin(t)); return m;
  }
  /** hepsi yüklendi mi (ilk açılışta beklemek için) */
  get loading() { return !this.ready || this.busy > 0; }
  private async load(t: Tile) {
    t.state = 1; this.busy++;
    try {
      const buf = await getBin(`${this.base}lm_${t.i}_${t.j}.bin`), dv = new DataView(buf);
      const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
      let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); const ix = nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.setAttribute('aN', new THREE.BufferAttribute(yumusakNormal(pos, ix, nv), 4, true));
      const m = new THREE.Mesh(g, t.i === 985 ? this.kopruYon(t.j, pos, ix) : t.i === 980 ? this.matYapi : t.i === 960 ? this.matLit /* fotoğraftan modellenen anıtlar (tools/harita.py) */ : t.i === 970 ? this.matHist /* İstanbul haritasından gelen yapılar */ : t.i >= 910 ? this.matStone : t.i > 780 && t.i < 820 ? this.matHist : t.i >= 500 && t.i <= 900 ? this.matLit : this.mat); m.scale.setScalar(0.05); m.position.set(ox, -60, oz); m.matrixAutoUpdate = false; m.updateMatrix(); m.updateMatrixWorld(); birak(g);
      m.castShadow = m.receiveShadow = true; this.group.add(m); t.mesh = m; t.state = 2;
    } catch (e) { console.warn('simge yapı', t.i, t.j, e); t.state = 0; t.wait = performance.now() + RETRY; }
    this.busy--; this.iste();
  }
  private yer: [number, number] = [0, 0];
  /** en yakın karolar önce, aynı anda dört tane; biri bitince sıradaki başlar (açılışta çevredeki yapılar saniyede bir iki değil, hemen gelir) */
  private iste() {
    const now = performance.now(), [px, pz] = this.yer;
    while (this.busy < 4) { let best: Tile | null = null, bd = 1e9; for (const t of this.tiles) { if (t.state !== 0 || now < t.wait) continue; const d = Math.hypot(t.x - px, t.z - pz); if (d < bd && d < t.far) { bd = d; best = t; } } if (!best) break; void this.load(best); }
  }
  update(px: number, pz: number) {
    if (!this.ready) return;
    this.yer = [px, pz];
    for (const t of this.tiles) {
      const d = Math.hypot(t.x - px, t.z - pz);
      if (t.state === 2 && t.mesh) { if (d > t.far + 600) { this.group.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh = null; t.state = 0; } else t.mesh.visible = d < t.far + 200; }
    }
    this.iste();
    // çarpışma: arabanın çevresindeki 3×3 parça
    const ci = Math.floor(px / this.CS), cj = Math.floor(pz / this.CS), keys: string[] = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = `${ci + a}_${cj + b}`; if (this.wallKeys.has(k)) keys.push(k); }
    for (const k of keys) if (!this.wallData.has(k)) { this.wallData.set(k, null); getBin(`${this.base}lmc_${k}.bin`).then((b) => { this.wallData.set(k, this.wallSet(b)); this.nearKey = ''; }).catch(() => setTimeout(() => this.wallData.delete(k), RETRY)); }
    const have = keys.filter((k) => this.wallData.get(k)), nk = have.join(',');
    if (nk !== this.nearKey) { this.nearKey = nk; this.near = have.map((k) => this.wallData.get(k)!); this.onWalls?.(); }
  }
}
