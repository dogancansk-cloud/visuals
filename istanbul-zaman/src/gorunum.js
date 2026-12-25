// İstanbul zaman haritasının görünümü: gökyüzü, su, arazi, taş ve kurşun yüzeyler, üç dönem ev cephesi, bulut gölgesi, yükselme / çökme kesiti.
// Hiçbiri doku dosyası değildir: hepsi gölgelendiricide işlemsel çizilir ve uzaklaştıkça kendiliğinden söner. (Efes haritasındaki gorunum.js'ten geliştirildi.)
import { YOL_BAS, YOL_RENK } from './yol.js?v=1';
const GURULTU = `
varying vec3 vWp;
float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float en(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1.0, 0.0)), f.x), mix(eh(i + vec2(0.0, 1.0)), eh(i + vec2(1.0, 1.0)), f.x), f.y); }
float ef(vec2 p){ return en(p) * 0.5 + en(p * 2.03 + 7.1) * 0.3 + en(p * 4.01 + 3.7) * 0.2; }
vec2 levha(vec2 p, float en_, float boy){ float r = floor(p.y / en_), fy = fract(p.y / en_), sb = boy * (0.75 + 0.5 * eh(vec2(r, 7.0))), x = p.x / sb + eh(vec2(r, 3.0)) * 5.0, fx = fract(x); float a = min(fy, 1.0 - fy) * en_, b = min(fx, 1.0 - fx) * sb; return vec2(1.0 - smoothstep(0.008, 0.034, min(a, b)), eh(vec2(floor(x), r)) * 0.8 + 0.2 * en(p * 5.0)); }
uniform vec2 uBul; uniform float uBulG;
float bulut(vec2 p){ vec2 q = p * 0.00062 + uBul; float b = en(q) * 0.6 + en(q * 2.3 + 5.0) * 0.4; return 1.0 - uBulG * smoothstep(0.46, 0.78, b); }
//GURULTU_SON
`;
const WP_V = ['#include <common>', '#include <common>\nvarying vec3 vWp;'], WP_P = ['#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;'];

// ---- zaman: bir yapının yükselme oranı (0 yok … 1 ayakta). uP: yıl → olayın gerçekleşme oranı (gecis.js her karede günceller); uDur: çubuk duruyorsa 1 ----
export const ZAMAN = `
uniform highp sampler2D uP; uniform float uYil; uniform float uDur;
float zP(float y){ int i = int(clamp(y, -6501.0, 2027.0) + 6501.5); return texelFetch(uP, ivec2(i & 127, i >> 7), 0).r; }
float zE(float y, float r){ return smoothstep(0.0, 1.0, clamp(zP(y) * 2.6 - r * 1.6, 0.0, 1.0)); }
float zBuy(float b, float e, float r){ return uDur > 0.5 ? ((uYil >= b && uYil < e) ? 1.0 : 0.0) : zE(b, r) * (1.0 - zE(e, r)); }
`;

// ---- ev: köşe konumu. aK.x: 0 duvar, 1 çatı, 2 kalkan, 3 ek kutu (baca / kanat / çatı odası), 4 üst kat, 5 çıkma altı; aK.y: ek kutuda yok; aK.z: yüz (0 −z, 1 +z, 2 −x, 3 +x) ----
export const EV_KONUM = (o) => `attribute vec4 iA; attribute vec4 iB; attribute vec4 iL; attribute vec2 iL2; attribute vec3 aK;
${ZAMAN}
float eR(float k){ return fract(sin(dot(floor(iA.xz * 4.0), vec2(0.129898, 0.78233)) + k * 1.7) * 43758.5453); }
vec3 evPos(vec3 p, out float yan, out float kor, out vec3 yl) {
  float rn = eR(0.0), r = clamp(rn * 0.6 + 0.4 * (0.5 + 0.5 * sin(iA.x * 0.0021 + iA.z * 0.0017)), 0.0, 1.0), al; yan = 0.0; kor = 0.0; yl = p;
  float kod = iB.w, yb2 = step(16383.5, kod); kod -= yb2 * 16384.0; float yb1 = step(8191.5, kod); kod -= yb1 * 8192.0; float duz = step(4095.5, kod);
  if (uDur > 0.5) { al = ((uYil >= iL.x && uYil < iL.y) || (uYil >= iL.z && uYil < iL.w) || (uYil >= iL2.x && uYil < iL2.y)) ? 1.0 : 0.0;
    if (al < 0.5) { if (yb1 > 0.5 && uYil >= iL.y && uYil < min(iL.z, iL.y + 7.0)) yan = 1.0; if (yb2 > 0.5 && uYil >= iL.w && uYil < min(iL2.x, iL.w + 7.0)) yan = 1.0; } }
  else { float d1 = zE(iL.y, r), d2 = zE(iL.w, r); al = max(max(zE(iL.x, r) * (1.0 - d1), zE(iL.z, r) * (1.0 - d2)), zE(iL2.x, r) * (1.0 - zE(iL2.y, r)));
    if (yb1 > 0.5) { yan = d1 * (1.0 - zE(min(iL.z, iL.y + 7.0), r)); kor = 4.0 * d1 * (1.0 - d1); } if (yb2 > 0.5) { yan = max(yan, d2 * (1.0 - zE(min(iL2.x, iL.w + 7.0), r))); kor = max(kor, 4.0 * d2 * (1.0 - d2)); } }
  float boy = max(al, yan * 0.34); if (boy < 0.002) return vec3(iA.x, iA.y - 40.0, iA.z);
  float w = iB.x, h = iB.y, d = iB.z, kisa = min(w, d), kir = step(eR(1.0), ${o.kirma.toFixed(2)}) * (1.0 - duz), oh = duz > 0.5 ? 0.0 : ${o.sacak.toFixed(2)}, rise = duz > 0.5 ? 0.0 : kisa * ${o.egim.toFixed(3)}, ust = duz > 0.5 ? h - 0.65 : h, dus = duz > 0.5 ? 0.0 : oh * rise / (d * 0.5);
  float cu = ${o.cumba ? `step(5.4, h) * step(eR(2.0), 0.8) * 0.5` : '0.0'}, hk = ${o.cumba ? `h > 5.4 ? min(3.5, h - 2.4) : h` : 'h'}, sx = sign(p.x), sz = sign(p.z); vec3 q;
  if (aK.x < 0.5) q = vec3(sx * w * 0.5, p.y * hk, sz * d * 0.5);
  else if (aK.x < 1.5) q = p.y < 1.5 ? vec3(sx * (w * 0.5 + oh), ust - dus, sz * (d * 0.5 + oh + cu)) : vec3(sx * (w * 0.5 + oh - kir * (min(d * 0.5 + cu, w * 0.5) + oh)), ust + rise, 0.0);
  else if (aK.x < 2.5) q = p.y < 1.5 ? (kir > 0.5 ? vec3(sx * (w * 0.5 + oh), ust - dus, sz * (d * 0.5 + oh + cu)) : vec3(sx * w * 0.5, ust, sz * (d * 0.5 + cu))) : vec3(sx * (w * 0.5 + (kir > 0.5 ? oh - (min(d * 0.5 + cu, w * 0.5) + oh) : 0.0)), ust + rise, 0.0);
  else if (aK.x < 3.5) { float a = eR(3.0), b = eR(4.0);
    ${o.ek === 'kanat' ? `float var = step(a, 0.34) * step(4.4, h), yon = b > 0.5 ? 1.0 : -1.0; vec2 bw = vec2(w * (0.4 + 0.3 * eR(5.0)), 2.7); q = vec3((eR(6.0) - 0.5) * (w - bw.x) + p.x * bw.x, p.y * (h * 0.5 - (p.z * yon > 0.0 ? 0.9 : 0.0)), yon * (d * 0.5 + bw.y * 0.5) + p.z * bw.y); if (var < 0.5) q = vec3(0.0);`
    : `if (duz > 0.5) { float var = step(a, 0.6) * step(8.0, w) * step(6.0, d); vec2 bw = min(vec2(4.6, 3.8), vec2(w, d) * 0.42); q = var > 0.5 ? vec3((b - 0.5) * (w - bw.x) * 0.8 + p.x * bw.x, ust - 0.2 + p.y * 2.9, (eR(5.0) - 0.5) * (d - bw.y) * 0.8 + p.z * bw.y) : vec3(0.0); }
      else { float var = step(a, ${o.baca.toFixed(2)}); q = var > 0.5 ? vec3((b - 0.5) * w * 0.55 + p.x * 0.8, h * 0.8 + p.y * (h * 0.2 + rise + 0.9), (eR(5.0) - 0.5) * d * 0.4 + p.z * 0.75) : vec3(0.0); }`} }
  else if (aK.x < 4.5) q = vec3(sx * w * 0.5, mix(hk, h, p.y), sz * (d * 0.5 + cu));
  else q = vec3(sx * w * 0.5, hk, sz * (d * 0.5 + (p.y > 0.5 ? cu : 0.0)));
  yl = q; float ilk = al > 0.0 && uDur < 0.5 ? mix(0.7, 1.0, smoothstep(0.0, 0.5, max(al, yan))) : 1.0, ca = cos(iA.w), sa = sin(iA.w); q.xz *= ilk; q.y *= boy;
  return vec3(iA.x + q.x * ca - q.z * sa, iA.y + q.y, iA.z + q.x * sa + q.z * ca); }\n`;

export function gorunumKur({ THREE, SAT, CON, SUN, PHONE, ZU }) {
  const U = { t: { value: 0 }, gok: { value: new THREE.Color('#9fd0f0') }, gunes: { value: SUN.clone() }, bul: { value: new THREE.Vector2(3.1, 1.7) }, bulG: { value: 0.16 } };
  // yama zinciri: her yamanın kendi önbellek anahtarı olur (yoksa three.js aynı programı paylaştırır)
  const yama = (m, anahtar, f) => { const once = m.onBeforeCompile, ok = m.customProgramCacheKey ? m.customProgramCacheKey() : ''; m.onBeforeCompile = (sh, r) => { if (once) once(sh, r); f(sh, r); }; m.customProgramCacheKey = () => ok + '|' + anahtar; return m; };
  const dunya = (sh) => { if (sh.fragmentShader.includes('varying vec3 vWp;')) return; Object.assign(sh.uniforms, { uBul: U.bul, uBulG: U.bulG }); sh.vertexShader = sh.vertexShader.replace(...WP_V).replace(...WP_P); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + GURULTU); };
  const renkten = (sh, kod) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + kod); };
  const golge = 'diffuseColor.rgb *= bulut(vWp.xz);';

  const vivid = (m) => yama(m, 'v', (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', `float vL_ = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL_), gl_FragColor.rgb, ${SAT.toFixed(3)})); gl_FragColor.rgb = max(vec3(0.0), (gl_FragColor.rgb - 0.18) * ${CON.toFixed(3)} + 0.18);\n#include <tonemapping_fragment>`); });

  // ---- arazi ----
  const arazi = (m, o = {}) => yama(m, 'arazi' + (o.duz ? 'd' : '') + (o.yol ? 'y' : ''), (sh) => { dunya(sh); if (o.yol) { Object.assign(sh.uniforms, o.yol); sh.fragmentShader = sh.fragmentShader.replace('//GURULTU_SON', YOL_BAS).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += yolIsi;'); } const K = o.duz ? '1.0' : 'smoothstep(-0.02, 0.12, vWp.y)', K2 = o.duz ? '1.0' : 'smoothstep(0.0, 0.4, vWp.y)';
    renkten(sh, `{ vec2 p = vWp.xz; float px = length(fwidth(p)), kara = ${K};
      float n1 = ef(p * 0.018), n2 = ${PHONE ? 'en' : 'ef'}(p * 0.09 + 13.0), yk = 1.0 - smoothstep(0.25, 1.6, px), ince = 0.5; if (yk > 0.0) ince = ${PHONE ? 'en(p * 0.9)' : 'en(p * 0.7) * 0.6 + en(p * 2.3 + 5.0) * 0.4'};
      vec3 c = diffuseColor.rgb * (0.84 + 0.32 * n1) * (0.91 + 0.18 * n2) * mix(vec3(0.95, 1.02, 0.94), vec3(1.09, 0.99, 0.9), smoothstep(0.38, 0.68, n2 * 0.55 + n1 * 0.45)); c *= mix(1.0, 0.85 + 0.3 * ince, yk);
      ${o.duz ? '' : 'c *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.6, vWp.y)) * kara;'}
      diffuseColor.rgb = mix(diffuseColor.rgb * (0.86 + 0.28 * n2), c, kara);
      ${o.yol ? YOL_RENK(PHONE) : ''} ${golge} }`);
    if (!PHONE) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
    { vec2 p = vWp.xz * 0.055; float e = 0.5, h0 = ef(p), hx = ef(p + vec2(e, 0.0)), hz = ef(p + vec2(0.0, e));
      vec3 g = vec3(h0 - hx, 0.0, h0 - hz) * 1.25 * ${K2} * (1.0 - smoothstep(6.0, 40.0, length(fwidth(vWp.xz))));
      normal = normalize(normal + (viewMatrix * vec4(g, 0.0)).xyz); }`); });

  // ---- su ----
  const su = (m) => yama(m, 'su', (sh) => { dunya(sh); Object.assign(sh.uniforms, { uT: U.t, uGok: U.gok, uGunes: U.gunes });
    sh.fragmentShader = sh.fragmentShader.replace('//GURULTU_SON', `
    uniform float uT; uniform vec3 uGok; uniform vec3 uGunes; vec3 suEk = vec3(0.0);
    vec2 suG(vec2 p){ float sn = 1.0 - smoothstep(2.0, 16.0, length(fwidth(p))); if (sn <= 0.0) return vec2(0.0); vec2 q1 = p * 0.05 + uT * vec2(0.04, 0.022), q2 = p * 0.13 - uT * vec2(0.035, 0.05); float e = 0.35;
      ${PHONE ? 'float a0 = en(q2) * 1.5; vec2 g = vec2(en(q2 + vec2(e, 0.0)) * 1.5 - a0, en(q2 + vec2(0.0, e)) * 1.5 - a0);' : 'float a0 = en(q1) + 0.5 * en(q2); vec2 g = vec2(en(q1 + vec2(e, 0.0)) + 0.5 * en(q2 + vec2(e, 0.0)) - a0, en(q1 + vec2(0.0, e)) + 0.5 * en(q2 + vec2(0.0, e)) - a0);'} return g * sn; }`);
    renkten(sh, `{ vec2 p = vWp.xz; vec3 V = normalize(cameraPosition - vWp); vec2 g = suG(p); vec3 Nw = normalize(vec3(-g.x * 1.7, 1.0, -g.y * 1.7));
      float fr = pow(1.0 - max(dot(V, Nw), 0.0), 3.0), gl = pow(max(dot(reflect(-uGunes, Nw), V), 0.0), 110.0), bl = bulut(p);
      vec3 c = diffuseColor.rgb * (0.84 + 0.26 * en(p * 0.005 + 3.0)) * mix(1.0, bl, 0.8); c = mix(c, uGok, clamp(fr * 0.8, 0.0, 0.72));
      suEk = vec3(1.0, 0.94, 0.8) * gl * 1.3 * bl; diffuseColor.rgb = c; diffuseColor.a = mix(diffuseColor.a, 0.97, clamp(fr * 1.3, 0.0, 1.0)); }`);
    if (!PHONE) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
    { vec2 g = suG(vWp.xz); normal = normalize(normal + (viewMatrix * vec4(-g.x, 0.0, -g.y, 0.0)).xyz * 1.1); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight += suEk;\n#include <opaque_fragment>'); });

  // ---- taş yapılar: örgü sıraları, kiremit, kurşun kubbe, döşeme ----
  const TAS = `{ vec3 N = normalize(cross(dFdx(vWp), dFdy(vWp))); float ay = abs(N.y), px = length(fwidth(vWp)); vec3 dc = diffuseColor.rgb;
      if (px < 3.0) diffuseColor.rgb *= 0.9 + 0.2 * ef(vWp.xz * 0.3 + vWp.y * 0.17);
      bool kiremit = dc.r > dc.g * 1.5 && dc.r > dc.b * 1.9, kursun = !kiremit && dc.b > dc.r * 1.03 && ay > 0.06 && ay < 0.9995 && dc.b < 0.55 && dc.b > 0.05;
      vec2 t = normalize(vec2(-N.z, N.x) + vec2(1e-5, 0.0)); float u = dot(vWp.xz, t);
      if (kiremit && ay > 0.1 && ay < 0.985) { float s = vWp.y / max(0.18, sqrt(1.0 - ay * ay)), f1 = 1.0 - smoothstep(0.03, 0.22, px), f2 = 1.0 - smoothstep(0.12, 1.0, px), f3 = 1.0 - smoothstep(0.5, 3.2, px), kaba = abs(fract(u / 1.38) - 0.5) * 2.0;
        float sirt = abs(fract(u / 0.46) - 0.5) * 2.0, sira = fract(s / 0.42);
        if (f1 > 0.0) diffuseColor.rgb *= mix(1.0, (0.74 + 0.38 * (1.0 - sirt * sirt)) * (0.86 + 0.16 * smoothstep(0.0, 0.25, sira)) * (0.9 + 0.2 * eh(floor(vec2(u / 0.46, s / 0.42)))), f1);
        if (f2 > 0.0) diffuseColor.rgb *= mix(1.0, (0.87 + 0.2 * (1.0 - kaba * kaba)) * (0.8 + 0.36 * en(vec2(u * 1.7, s * 0.22) + 3.0)), f2 * (1.0 - f1 * 0.7));
        if (f3 > 0.0) diffuseColor.rgb *= mix(1.0, 0.8 + 0.38 * en(vec2(u * 0.33, s * 0.5) + 11.0), f3); }
      else if (kursun) { vec3 wn = normalize(vWn); float az = atan(wn.z, wn.x) * 5.0930, fa = fwidth(az), dl = abs(fract(az) - 0.5), k = ay > 0.99 ? 0.0 : 1.0 - smoothstep(0.12, 0.42, fa);     // 32 dilimli kurşun levha dikişleri
        float yk = abs(fract(vWp.y / 1.15) - 0.5), f = 1.0 - smoothstep(0.05, 0.5, px);
        diffuseColor.rgb *= mix(1.0, 1.0 - 0.3 * smoothstep(0.5 - 0.06 - fa * 0.7, 0.5, dl), k * f); diffuseColor.rgb *= mix(1.0, 1.0 - 0.14 * smoothstep(0.46, 0.5, yk), f);
        diffuseColor.rgb *= 0.88 + 0.26 * en(vec2(az * 0.7, vWp.y * 0.35)); }
      else if (ay < 0.4 && !kiremit) { float v = vWp.y, sr = floor(v / 0.62), fu = fract(u / 1.3 + 0.5 * mod(sr, 2.0)), fv = fract(v / 0.62), f = 1.0 - smoothstep(0.03, 0.2, px);
        float derz = max(1.0 - smoothstep(0.0, 0.07, min(fv, 1.0 - fv)), (1.0 - smoothstep(0.0, 0.035, min(fu, 1.0 - fu))) * 0.8);
        float acik = dot(dc, vec3(0.333)), koyu = smoothstep(0.02, 0.06, acik);
        diffuseColor.rgb *= mix(1.0, (1.0 - derz * mix(0.3, 0.17, smoothstep(0.35, 0.8, acik))) * (0.93 + 0.14 * eh(vec2(floor(u / 1.3 + 0.5 * mod(sr, 2.0)), sr))), f * koyu);
        if (px < 1.4) diffuseColor.rgb *= mix(1.0, (0.88 + 0.24 * en(vec2(u * 0.9, v * 0.13))) * (0.95 + 0.1 * en(vec2(u * 0.3, v * 1.2))), (1.0 - smoothstep(0.15, 1.4, px)) * (1.0 - f * 0.5)); }
      else if (ay >= 0.985 && !kiremit) { float f = 1.0 - smoothstep(0.05, 0.42, px); if (f > 0.0) { vec2 lv = levha(vec2(vWp.x * 0.966 + vWp.z * 0.259, -vWp.x * 0.259 + vWp.z * 0.966), 1.05, 1.6); diffuseColor.rgb *= mix(1.0, (1.0 - lv.x * 0.34) * (0.87 + 0.22 * lv.y), f); } } ${golge} }`;
  const tas = (m) => yama(m, 'tas', (sh) => { dunya(sh); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWn;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvWn = objectNormal;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWn;'); renkten(sh, TAS); });

  // ---- anıt kesiti: aYer köşenin altındaki zemin; uKes 0…1 (yapının ne kadarı görünür), uBoy yapının boyu, uDal: yol / sur gibi uzun yapılarda dalga, uIsik kesit çizgisinin rengi ----
  const KES_V = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aYer; varying float vYk; varying vec2 vKx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYk = position.y - aYer; vKx = position.xz;'); };
  const KES_F = `varying float vYk; varying vec2 vKx; uniform float uKes; uniform float uBoy; uniform float uDal; uniform vec3 uIsik;
    float kh_(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float kn_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(kh_(i), kh_(i + vec2(1.0, 0.0)), f.x), mix(kh_(i + vec2(0.0, 1.0)), kh_(i + vec2(1.0, 1.0)), f.x), f.y); }
    float kesit(){ float k = clamp(uKes * (1.0 + uDal) - uDal * kn_(vKx * 0.0045), 0.0, 1.0); return k * 1.1 * uBoy - 0.4 + (kn_(vKx * 0.28) - 0.5) * min(3.0, uBoy * 0.16) * min(1.0, k * 3.0); }\n`;
  const kes = (m, KU) => { yama(m, 'kes', (sh) => { Object.assign(sh.uniforms, KU); KES_V(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + KES_F).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat kFark = kesit() - vYk; if (kFark < 0.0) discard;')
      .replace('#include <opaque_fragment>', 'outgoingLight += uIsik * (1.0 - smoothstep(0.0, max(0.7, uBoy * 0.05), kFark)) * step(uKes, 0.995);\n#include <opaque_fragment>'); }); return m; };
  const kesGolge = (KU) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, KU); KES_V(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + KES_F).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vYk > kesit()) discard;'); }; m.customProgramCacheKey = () => 'kes-golge'; return m; };

  // ---- küçük yapılar: köşe başına (yapım, son) yılı ve taban; yerden yükselir ----
  const KUC_V = `attribute vec2 zL; attribute vec2 zT; ${ZAMAN}`, KUC_P = 'vec3 transformed = position; { float g_ = zBuy(zL.x, zL.y, zT.y); if (g_ < 0.002) transformed = vec3(0.0, -9000.0, 0.0); else transformed.y = zT.x + (position.y - zT.x) * g_; }';
  const kucuk = (m, renk255) => yama(m, 'kucuk' + (renk255 ? '2' : ''), (sh) => { Object.assign(sh.uniforms, ZU); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + KUC_V).replace('#include <begin_vertex>', KUC_P); if (renk255) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb = pow(vColor.rgb, vec3(2.2));'); });
  const kucukGolge = () => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, ZU); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + KUC_V).replace('#include <begin_vertex>', KUC_P); }; m.customProgramCacheKey = () => 'kucuk-golge'; return m; };

  // ---- sıradan evler ----
  // yakında: pencere, kapı, kat çizgisi, tahta / tuğla dokusu; uzakta aynı ortalama ton
  const CEPHE = {
    biz: `float kh = 3.1, kt = floor(max(0.0, yb) / kh), yk = fract(max(0.0, yb) / kh) * kh, tug = step(0.52, eR2(7.0)), alm = step(0.5, eR2(8.0));
      if (tug > 0.5) { vec3 tg = vec3(0.46, 0.20, 0.125) * (0.8 + 0.4 * eR2(9.0)); float bt = alm > 0.5 ? smoothstep(0.42, 0.46, fract(yb / 1.25)) * (1.0 - smoothstep(0.96, 1.0, fract(yb / 1.25))) : 1.0; c = mix(c, tg, mix(alm > 0.5 ? 0.5 : 0.8, bt * 0.9, f2));                              // çıplak tuğla ya da taş-tuğla almaşık örgü
        float sr = fract(yb / 0.11), dz = (1.0 - smoothstep(0.02, 0.07, px)); c *= mix(1.0, 0.82 + 0.24 * smoothstep(0.1, 0.35, sr), dz); }
      float n = max(1.0, floor(len / 2.9)), g = (al / len + 0.5) * n, fx = abs(fract(g) - 0.5) * len / n, hd = eh(vec2(floor(g) + rn * 37.0, kt * 3.0 + vF * 7.0));
      float acik = step(kt < 0.5 ? 0.66 : 0.24, hd) * step(yb + 2.4 - yk, vSc.y - 0.7), yy = yk - 1.15, w = step(fx, 0.42) * step(0.0, yy) * step(yy, 1.0) + step(length(vec2(fx, max(0.0, yy - 1.0))), 0.42) * step(1.0, yy);
      float ce = step(fx, 0.6) * step(-0.12, yy) * step(length(vec2(fx, max(0.0, yy - 1.0))), 0.62) * step(yy, 1.7); pen = min(w, 1.0) * acik; cer = ce * acik; cerR = c * 1.22 + 0.03; orta = 0.10;
      camR = mix(vec3(0.035, 0.03, 0.03), vec3(0.20, 0.10, 0.045), step(0.72, fract(hd * 7.3)));`,
    osm: `float kh = 2.8, ust = step(3.5, vL.y), yt = max(0.0, vL.y - 3.5), kt = vL.y < 3.5 ? 0.0 : 1.0 + floor(yt / kh), yk = vL.y < 3.5 ? yb : fract(yt / kh) * kh, ahsap = step(eR2(7.0), 0.82) * step(5.4, vSc.y);
      if (ust < 0.5 && vSc.y > 5.4) c = mix(c, mix(vec3(0.66, 0.58, 0.45), vec3(0.42, 0.37, 0.31), eR2(8.0)), 0.82);                                                                // zemin kat taş ya da sıva
      if (ahsap > 0.5 && ust > 0.5) { float sr = fract(vL.y / 0.24), dz = 1.0 - smoothstep(0.03, 0.14, px); c *= mix(1.0, (0.72 + 0.32 * smoothstep(0.0, 0.3, sr)) * (0.9 + 0.2 * eh(vec2(floor(vL.y / 0.24), rn * 91.0))), dz); c *= 0.9 + 0.2 * en(vec2(al * 0.4, vL.y * 3.0) + rn * 40.0); }
      float n = max(1.0, floor(len / (ust > 0.5 ? 1.75 : 2.6))), g = (al / len + 0.5) * n, fx = abs(fract(g) - 0.5) * len / n, hd = eh(vec2(floor(g) + rn * 37.0, kt * 3.0 + vF * 7.0));
      float acik = step(ust > 0.5 ? 0.1 : 0.6, hd) * step(1.7, ust > 0.5 ? vSc.y - 3.5 - (kt - 1.0) * kh : 3.5), yy = yk - (ust > 0.5 ? 0.62 : 1.2), hh = ust > 0.5 ? 1.6 : 0.9; pen = step(fx, 0.44) * step(0.0, yy) * step(yy, hh) * acik; cer = step(fx, 0.58) * step(-0.14, yy) * step(yy, hh + 0.14) * acik;
      cerR = mix(c * 1.35 + 0.05, vec3(0.80, 0.74, 0.60), step(0.4, eR2(9.0))); orta = 0.17; float kaf = step(0.62, eR2(10.0)) * ust; float ks = step(0.5, fract((al + vL.y) / 0.16)) * 0.5 + step(0.5, fract((al - vL.y) / 0.16)) * 0.5;
      camR = mix(vec3(0.04, 0.05, 0.065), vec3(0.24, 0.13, 0.06) * (0.6 + 0.7 * ks), kaf * step(yy, 0.95)); if (kaf < 0.5) { float cz = step(abs(fx), 0.03) + step(abs(yy - 0.8), 0.03); camR = mix(camR, cerR * 0.8, min(1.0, cz) * (1.0 - smoothstep(0.02, 0.1, px))); }
      if (vSc.y > 5.4) { float dk = max(step(len * 0.5 - 0.17, abs(al)) * ust, step(abs(vL.y - 3.5), 0.14)); c = mix(c, cerR * 0.9, dk * f2 * 0.8); }`,
    mod: `float eski = step(vDog, 1944.0), kh = eski > 0.5 ? 3.5 : 3.0, kt = floor(max(0.0, yb) / kh), yk = fract(max(0.0, yb) / kh) * kh, ar = eski > 0.5 ? 2.3 : 2.9 + eR2(11.0), dukkan = (1.0 - step(0.5, kt)) * uzun * step(0.35, eR2(7.0)) * step(9.0, vSc.y);
      float n = max(1.0, floor(len / ar)), g = (al / len + 0.5) * n, gi = floor(g), fx = abs(fract(g) - 0.5) * len / n, hd = eh(vec2(gi + rn * 37.0, kt * 3.0 + vF * 7.0)), sag = uzun > 0.5 ? 0.04 : step(0.42, eR2(8.0) * 0.5 + 0.25);
      float acik = step(sag, hd) * step(yb - yk + 2.6, vSc.y - 0.7 - (vSc.w > 0.5 ? 0.5 : 0.0)); float bal = eski < 0.5 ? uzun * step(0.5, kt) * step(fract(gi * 0.5 + 0.01), 0.3) * step(0.35, eR2(9.0)) : 0.0;
      float gen = eski > 0.5 ? 0.5 : (bal > 0.5 ? 1.0 : 0.72), alt = eski > 0.5 ? 0.75 : (bal > 0.5 ? 0.95 : 0.95), yus = eski > 0.5 ? 2.75 : 2.35;
      if (dukkan > 0.5) { gen = len / n * 0.42; alt = 0.3; yus = 2.5; acik = 1.0; } pen = step(fx, gen) * step(alt, yk) * step(yk, yus) * acik; cer = step(fx, gen + 0.14) * step(alt - 0.14, yk) * step(yk, yus + 0.16) * acik;
      cerR = eski > 0.5 ? c * 1.28 + 0.05 : mix(vec3(0.78), c * 0.7, step(0.7, eR2(12.0))); orta = eski > 0.5 ? 0.17 : 0.21; camR = mix(vec3(0.045, 0.06, 0.08), vec3(0.16, 0.22, 0.27), step(0.6, hd) * 0.6);
      if (bal > 0.5) { float bk = step(fx, len / n * 0.48) * step(yk, 0.95) * step(0.12, yk); c = mix(c, vec3(0.80, 0.78, 0.74) * (0.7 + 0.3 * step(0.5, eR2(10.0))), bk * f2); }
      float kc = step(yk, 0.16) * step(0.5, kt); c = mix(c, eski > 0.5 ? cerR : c * 0.86, kc * f2 * (eski > 0.5 ? 0.85 : 1.0));
      if (dukkan > 0.5) c = mix(c, vec3(0.3) * (0.6 + 0.7 * vec3(eh(vec2(gi, rn * 9.0)), eh(vec2(gi, rn * 9.0 + 3.0)), eh(vec2(gi, rn * 9.0 + 7.0)))), step(2.55, yk) * f2 * 0.8);`,
  };
  const ev = (m, ad, o, uni) => yama(m, 'ev-' + ad + (o.cumba ? 'c' : ''), (sh) => { dunya(sh); Object.assign(sh.uniforms, ZU, uni);
    const VR = 'varying vec3 vL; varying vec4 vSc; varying float vYan; varying float vKor; flat varying float vRn; flat varying float vK; flat varying float vF; flat varying float vDog;';
    sh.vertexShader = EV_KONUM(o) + `uniform vec3 uDuvar[${uni.uDuvar.value.length}]; uniform vec3 uCati[${uni.uCati.value.length}];\n` + sh.vertexShader.replace('#include <common>', '#include <common>\n' + VR)
      .replace('#include <color_vertex>', `vec3 yl_; vec3 zP_ = evPos(position, vYan, vKor, yl_); float kd = mod(iB.w, 4096.0), dz_ = step(0.5, mod(floor(iB.w / 4096.0), 2.0)); int zw = int(mod(kd, 64.0)), zr = int(floor(kd / 64.0)); float kr_ = step(eR(1.0), ${o.kirma.toFixed(2)}) * (1.0 - dz_);
      vL = yl_; vSc = vec4(iB.xyz, dz_); vRn = eR(0.0); vK = aK.x > 1.5 && aK.x < 2.5 ? (kr_ > 0.5 ? 1.0 : 2.0) : aK.x; vF = aK.z; vDog = uYil < iL.z ? iL.x : uYil < iL2.x ? iL.z : iL2.x;
      vColor = (vK > 0.5 && vK < 1.5) ? uCati[zr] : uDuvar[zw];`).replace('#include <begin_vertex>', 'vec3 transformed = zP_;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + VR + '\nfloat eR2(float k){ return fract(vRn * (13.7 + k * 7.31) + k * 0.371); }');
    renkten(sh, `{ float px = length(fwidth(vWp)), rn = vRn; vec3 c = diffuseColor.rgb;
      if (vK > 0.5 && vK < 1.5) {                                                                                  // çatı
        if (vSc.w > 0.5) { float ke = min(vSc.x * 0.5 - abs(vL.x), vSc.z * 0.5 - abs(vL.z)); c *= (0.86 + 0.22 * ef(vWp.xz * 0.35)) * mix(1.0, 0.72, (1.0 - smoothstep(0.1, 0.9, ke)) * (1.0 - smoothstep(0.4, 2.0, px))); }
        else { bool yx = vF > 1.5; float u = yx ? vL.z : vL.x, s = vL.y * 2.2, f1 = 1.0 - smoothstep(0.03, 0.22, px), f2 = 1.0 - smoothstep(0.12, 1.0, px), f3 = 1.0 - smoothstep(0.5, 3.2, px), sirt = abs(fract(u / 0.46) - 0.5) * 2.0, sira = fract(s / 0.42), kaba = abs(fract(u / 1.38 + rn) - 0.5) * 2.0;
          float r2 = eR2(1.0), ac = dot(c, vec3(0.3, 0.55, 0.15)); c = mix(c, vec3(ac) * vec3(1.22, 0.98, 0.74), 0.42 * r2 * r2); c *= mix(vec3(0.80, 0.78, 0.80), vec3(1.16, 1.06, 0.94), eR2(2.0));   // kimi çatı eskimiş, kimi yeni
          if (f1 > 0.0) c *= mix(1.0, (0.74 + 0.38 * (1.0 - sirt * sirt)) * (0.86 + 0.16 * smoothstep(0.0, 0.25, sira)) * (0.9 + 0.2 * eh(floor(vec2(u / 0.46, s / 0.42)) + rn * 91.0)), f1);
          if (f2 > 0.0) c *= mix(1.0, (0.87 + 0.2 * (1.0 - kaba * kaba)) * (0.8 + 0.36 * en(vec2(u * 1.7, s * 0.22) + rn * 57.0)), f2 * (1.0 - f1 * 0.7));
          if (f3 > 0.0) c *= mix(1.0, 0.82 + 0.34 * en(vec2(u * 0.33, s * 0.5) + rn * 19.0), f3); } }
      else if (vK > 2.5 && vK < 3.5) { c = ${o.ek === 'kanat' ? 'vF > 3.5 ? uCatiR : c * 0.92' : 'vSc.w > 0.5 ? c * 0.9 : mix(vec3(0.36, 0.15, 0.09), vec3(0.5, 0.42, 0.34), eR2(3.0))'}; c *= 0.88 + 0.24 * en(vWp.xz * 0.9 + vWp.y); }
      else if (vK > 4.5) c *= 0.35;
      else { float uzun = vF < 1.5 ? 1.0 : 0.0, al = uzun > 0.5 ? vL.x : vL.z, len = uzun > 0.5 ? vSc.x : vSc.z, yb = vL.y - 0.7, ye = vSc.y - vL.y, f = 1.0 - smoothstep(0.1, 0.75, px), f2 = 1.0 - smoothstep(0.1, 0.5, px), fo = 1.0 - smoothstep(0.4, 2.4, px), pen = 0.0, cer = 0.0, orta = 0.15; vec3 cerR = c, camR = vec3(0.05);
        c *= mix(vec3(1.07, 1.0, 0.92), vec3(0.98, 1.0, 1.02), eR2(4.0)) * (0.92 + 0.16 * eR2(5.0)); if (fo > 0.0) c *= mix(1.0, 0.85 + 0.28 * ef(vec2(al * 0.5 + rn * 31.0, yb * 0.8)), fo);
        ${CEPHE[ad]}
        c *= 1.0 - 0.22 * (1.0 - smoothstep(0.0, 1.5, yb)) * fo; c *= 1.0 - 0.34 * (1.0 - smoothstep(0.0, ${ad === 'osm' ? '1.1' : '0.6'}, ye)) * fo * (1.0 - vSc.w);
        float kd = uzun * step(0.0, (vF - 0.5) * (rn - 0.5)), kx = (eR2(6.0) - 0.5) * max(0.0, len - 3.2), kapi = kd * step(abs(al - kx), 0.6) * step(yb, 2.15), kce = kd * step(abs(al - kx), 0.78) * step(yb, 2.34);
        if (vK > 1.5 && vK < 2.5) { pen = 0.0; cer = 0.0; orta = 0.0; }
        vec3 yak = mix(c, cerR, cer * 0.85); yak = mix(yak, camR, pen); yak = mix(yak, cerR * 0.9, kce); yak = mix(yak, vec3(0.13, 0.065, 0.03) * (0.8 + 0.4 * eR2(12.0)), kapi); c = mix(c * (1.0 - orta), yak, f); }
      if (vYan > 0.001) { float kr = clamp(vYan, 0.0, 1.0); c = mix(c, mix(vec3(0.040, 0.034, 0.031), vec3(0.15, 0.125, 0.105), eR2(13.0) * en(vWp.xz * 0.5 + vWp.y)), kr); }
      diffuseColor.rgb = c; ${golge} }`);
    if (o.ek === 'kanat') sh.fragmentShader = sh.fragmentShader.replace('//GURULTU_SON', 'const vec3 uCatiR = vec3(0.40, 0.19, 0.11);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'if (vKor > 0.01) outgoingLight += vec3(1.5, 0.42, 0.06) * vKor * (0.35 + 0.65 * en(vWp.xz * 0.35 + vWp.y * 0.5)) * (1.0 - 0.6 * vYan);\n#include <opaque_fragment>'); });
  const evGolge = (o) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, ZU); sh.vertexShader = EV_KONUM(o) + sh.vertexShader.replace('#include <begin_vertex>', 'float a_, b_; vec3 c_; vec3 transformed = evPos(position, a_, b_, c_);'); }; m.customProgramCacheKey = () => 'ev-golge-' + JSON.stringify(o); return m; };

  // ---- gökyüzü ----
  const gokKur = (scene, camera) => { const ufuk = new THREE.Color('#cfe6f3'), tepe = new THREE.Color('#2b7bd4');
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { uUfuk: { value: ufuk }, uTepe: { value: tepe }, uGunes: U.gunes, uBul: U.bul },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 uUfuk; uniform vec3 uTepe; uniform vec3 uGunes; uniform vec2 uBul; varying vec3 vD;
        float eh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float en(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1.0, 0.0)), f.x), mix(eh(i + vec2(0.0, 1.0)), eh(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.0); vec3 c = mix(uUfuk, uTepe, pow(y, 0.48));
          float g = max(dot(d, normalize(uGunes)), 0.0); c += vec3(1.0, 0.9, 0.7) * (pow(g, 24.0) * 0.22 + pow(g, 900.0) * 1.6);
          vec2 q = d.xz / (d.y + 0.18) * 1.6 + uBul * 1.3; float b = en(q) * 0.55 + en(q * 2.1 + 4.0) * 0.3 + en(q * 4.3 + 9.0) * 0.15; c = mix(c, vec3(1.0), smoothstep(0.56, 0.86, b) * 0.5 * smoothstep(0.03, 0.3, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` });
    const gok = new THREE.Mesh(new THREE.SphereGeometry(40000, 32, 16), mat); gok.frustumCulled = false; gok.renderOrder = -10; scene.add(gok);
    scene.background = ufuk.clone(); scene.fog = new THREE.Fog(ufuk.clone(), 9000, 42000);
    return { gok, izle: () => gok.position.copy(camera.position) }; };

  return { U, yama, dunya, vivid, arazi, su, tas, kes, kesGolge, kucuk, kucukGolge, ev, evGolge, gokKur };
}

// Dizinsiz üçgenlerin yumuşak normalleri: aynı noktada, aralarındaki açı 44°'den küçük yüzler ortalanır (kubbe yuvarlak, duvar köşesi keskin).
export function yumusatNormal(pos, yum = null) {
  const n = pos.length / 9 | 0, F = new Float32Array(n * 3), nor = new Int8Array(n * 9), H = new Map(), C = Math.cos(44 * Math.PI / 180);
  for (let i = 0; i < n; i++) { const o = 9 * i, ax = pos[o + 3] - pos[o], ay = pos[o + 4] - pos[o + 1], az = pos[o + 5] - pos[o + 2], bx = pos[o + 6] - pos[o], by = pos[o + 7] - pos[o + 1], bz = pos[o + 8] - pos[o + 2]; F[3 * i] = ay * bz - az * by; F[3 * i + 1] = az * bx - ax * bz; F[3 * i + 2] = ax * by - ay * bx;
    if (yum && !yum[i]) continue; for (let c = 0; c < 3; c++) { const k = Math.round(pos[o + 3 * c] * 30) * 73856093 ^ Math.round(pos[o + 3 * c + 1] * 30) * 19349663 ^ Math.round(pos[o + 3 * c + 2] * 30) * 83492791; const L = H.get(k); if (L) L.push(i); else H.set(k, [i]); } }
  for (let i = 0; i < n; i++) { const o = 9 * i, fx = F[3 * i], fy = F[3 * i + 1], fz = F[3 * i + 2], fl = Math.hypot(fx, fy, fz) || 1;
    for (let c = 0; c < 3; c++) { const k = Math.round(pos[o + 3 * c] * 30) * 73856093 ^ Math.round(pos[o + 3 * c + 1] * 30) * 19349663 ^ Math.round(pos[o + 3 * c + 2] * 30) * 83492791, L = H.get(k); let x = 0, y = 0, z = 0;
      for (const j of (yum && !yum[i]) || !L || L.length > 60 ? [i] : L) { const gx = F[3 * j], gy = F[3 * j + 1], gz = F[3 * j + 2], gl = Math.hypot(gx, gy, gz); if (gl < 1e-9) continue; const d = (fx * gx + fy * gy + fz * gz) / (fl * gl); if (d > C) { x += gx; y += gy; z += gz; } else if (d < -C) { x -= gx; y -= gy; z -= gz; } }
      const l = Math.hypot(x, y, z) || 1; nor[o + 3 * c] = Math.round(x / l * 127); nor[o + 3 * c + 1] = Math.round(y / l * 127); nor[o + 3 * c + 2] = Math.round(z / l * 127); } }
  return nor;
}
