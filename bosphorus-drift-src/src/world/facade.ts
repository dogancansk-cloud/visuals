// Cephe gölgelendiricisi (İstanbul 3D Sürüş v2'den): pencereler, dükkânlar, panjurlar doku dosyası olmadan çizilir.
import * as THREE from 'three';
import { NEW, TX, FAC, FAC_WIN, FAC_SHOP, MEAN } from '../look';
export const facadeUniforms = { uNight: { value: 0 }, uWet: { value: 0 } };

export function facadeMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = facadeUniforms.uNight; sh.uniforms.uWet = facadeUniforms.uWet;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 fac;\nvarying vec4 vFac;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFac = fac;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec4 vFac; uniform float uNight; uniform float uWet;
float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float kind = floor(vFac.z + 0.5); vec3 glow = vec3(0.0);
  float sd = floor(vFac.w * 997.0 + 0.5); // tohum: ara değer gürültüsünü yok et
  if (kind == 1.0) {
    float u = vFac.x, v = vFac.y, sp = 2.9 + sd / 997.0 * 0.8, fh = 3.2;
    vec2 cell = vec2(floor(u / sp), floor(v / fh));
    float fu = fract(u / sp), fv = fract(v / fh);
    bool ground = v < 3.6;
    float bs = fract(sd * 0.6180339);           // bina tarzı
    bool shutters = bs < 0.3;                   // panjurlu eski apartman
    vec3 base = diffuseColor.rgb;
    if (ground) {
      // taş kaide + dükkân camekânı
      diffuseColor.rgb = mix(base, vec3(0.62, 0.58, 0.52), 0.35) * 0.9;
      bool shop = fu > 0.1 && fu < 0.9 && v > 0.35 && v < 2.9;
      bool frame = fu > 0.07 && fu < 0.93 && v > 0.25 && v < 3.0 && !shop;
      if (frame) diffuseColor.rgb = vec3(0.86, 0.84, 0.8);
      // çizgili tente
      float aw = h21(cell * 3.1 + sd * 0.21);
      if (v > 2.95 && v < 3.5 && fu > 0.04 && fu < 0.96 && aw > 0.3) { vec3 ac = 0.5 + 0.5 * cos(6.2831 * (aw * 3.0 + vec3(0.0, 0.33, 0.67))); ac = mix(ac, vec3(dot(ac, vec3(0.33))), -0.5); diffuseColor.rgb = mix(clamp(ac, 0.0, 1.0), vec3(1.0), step(0.5, fract(u * 3.0))) * (0.8 + 0.2 * smoothstep(2.95, 3.3, v)); }
      if (shop) {
        float r = h21(cell + sd * 0.137);
        vec3 glass = mix(vec3(0.1, 0.12, 0.14), vec3(0.24, 0.3, 0.34), smoothstep(0.4, 2.8, v));
        bool door = fu > 0.42 && fu < 0.58 && r > 0.6;
        // vitrin: alt yarıda renkli mallar
        vec3 ware = 0.55 + 0.45 * cos(6.2831 * (h21(vec2(floor(u * 2.6), cell.x) + sd * 0.3) + vec3(0.0, 0.33, 0.67)));
        if (v < 1.5 && v > 0.55 && fract(u * 2.6) > 0.18) glass = mix(glass, ware, 0.62);
        diffuseColor.rgb = door ? vec3(0.36, 0.22, 0.12) : glass;
        if (!door && fract(u * 1.3) < 0.04) diffuseColor.rgb = vec3(0.75);
        float lit = step(0.35, h21(cell * 1.7 + sd * 0.071 + 3.1));
        glow = vec3(1.0, 0.8, 0.5) * lit * uNight * 1.1;
      }
    } else {
      bool win = fu > 0.3 && fu < 0.7 && fv > 0.3 && fv < 0.82;
      bool frame = fu > 0.26 && fu < 0.74 && fv > 0.26 && fv < 0.86 && !win;
      bool shut = shutters && !win && fv > 0.3 && fv < 0.82 && ((fu > 0.17 && fu < 0.29) || (fu > 0.71 && fu < 0.83));
      if (frame) diffuseColor.rgb = mix(base, vec3(0.97, 0.95, 0.9), 0.75);
      if (shut) { vec3 sc = bs < 0.1 ? vec3(0.25, 0.4, 0.3) : bs < 0.2 ? vec3(0.5, 0.32, 0.22) : vec3(0.35, 0.4, 0.45); diffuseColor.rgb = sc * (0.85 + 0.15 * step(0.5, fract(v * 6.0))); }
      if (win) {
        float r = h21(cell + sd * 0.137);
        float wy = (fv - 0.3) / 0.52;
        vec3 glass = mix(vec3(0.14, 0.18, 0.22), vec3(0.42, 0.52, 0.6), wy * 0.8 + r * 0.15);
        if (r > 0.8) glass = mix(glass, vec3(0.85, 0.82, 0.74), 0.55); // perde
        diffuseColor.rgb = glass;
        if (abs(fu - 0.5) < 0.012) diffuseColor.rgb = vec3(0.92);    // orta kayıt
        float lit = step(0.52, h21(cell * 1.7 + sd * 0.071 + 3.1));
        glow = mix(vec3(1.0, 0.72, 0.4), vec3(0.85, 0.9, 1.0), step(0.8, r)) * lit * uNight * 0.85;
      }
      if (fv < 0.035) diffuseColor.rgb *= 0.94; // kat çizgisi
    }
    diffuseColor.rgb *= 0.8 + 0.2 * smoothstep(0.0, 2.2, v); // dip gölgesi
  } else if (kind == 2.0) {
    diffuseColor.rgb *= 0.8 + 0.2 * smoothstep(0.0, 2.2, vFac.y);
  } else if (kind == 0.0) {
    float row = fract(vFac.y / 0.42);
    diffuseColor.rgb *= 0.9 + 0.12 * smoothstep(0.0, 0.25, row) - 0.05 * step(0.85, row);
  }
  diffuseColor.rgb *= 1.0 - uWet * 0.22;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += glow;');
  };
  return m;
}

/** yeni tarz: pencere ve dükkânlar elle boyanmış hücrelerden, duvarlar sıva / taş / ahşap kaplama, çatılar kiremit dokusu */
export function paintedFacade(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uNight: facadeUniforms.uNight, uWet: facadeUniforms.uWet, tFac: { value: FAC!.col }, tGlow: { value: FAC!.glow }, tPl: { value: TX.plaster }, tPm: { value: TX.plaster_m }, tSt: { value: TX.stone }, tWd: { value: TX.wood }, tRf: { value: TX.tiles } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 fac;\nvarying vec4 vFac; varying vec3 vPP; varying vec3 vPN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFac = fac; vPP = position; vPN = normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      precision mediump sampler2DArray;
      varying vec4 vFac; varying vec3 vPP; varying vec3 vPN; uniform float uNight, uWet; uniform sampler2DArray tFac, tGlow; uniform sampler2D tPl, tPm, tSt, tWd, tRf;
      float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float kind = floor(vFac.z + 0.5); vec3 glow = vec3(0.0); float sd = floor(vFac.w * 997.0 + 0.5), bs = fract(sd * 0.6180339);
      vec3 nn = normalize(vPN); vec2 tg = normalize(vec2(-nn.z, nn.x) + 1e-5), wp = vec2(dot(vPP.xz, tg), vPP.y); vec2 wx = dFdx(wp), wy = dFdy(wp), fx = dFdx(vFac.xy), fy = dFdy(vFac.xy);
      if (kind == 1.0 || kind == 2.0 || kind == 6.0) {
        vec3 base = diffuseColor.rgb, wallC; vec2 q = wp / 6.0 + vec2(bs * 7.0, bs * 3.0);
        if (kind == 6.0 || bs > 0.76) wallC = base * mix(vec3(1.0), textureGrad(tWd, wp / 1.7 + bs, wx / 1.7, wy / 1.7).rgb / ${MEAN.wood.toFixed(4)}, 0.85) * 0.94;
        else if (bs < 0.13) wallC = mix(base, vec3(0.80, 0.66, 0.46), 0.55) * textureGrad(tSt, wp / 3.6, wx / 3.6, wy / 3.6).rgb / ${MEAN.stone.toFixed(4)};
        else { vec3 pl = textureGrad(tPl, q, wx / 6.0, wy / 6.0).rgb; float br = textureGrad(tPm, q, wx / 6.0, wy / 6.0).r; wallC = mix(base * pl / ${MEAN.plaster.toFixed(4)}, pl, br); }
        if (kind != 2.0) {
          float v = vFac.y; bool gr = v < 3.4 && kind == 1.0; vec2 cell = vec2(floor(vFac.x), gr ? -1.0 : floor(v / 3.2)); float fh = gr ? 3.4 : 3.2; vec2 uv = vec2(fract(vFac.x), gr ? v / 3.4 : fract(v / 3.2)), gx = vec2(fx.x, fx.y / fh), gy = vec2(fy.x, fy.y / fh);
          float r = h21(cell * 1.37 + sd * 0.137), lay;
          if (gr) lay = ${FAC_WIN}.0 + min(floor(h21(cell + sd * 0.231) * ${FAC_SHOP}.0), ${FAC_SHOP - 1}.0);
          else { float a = floor(fract(bs * 13.7) * 6.0), mainL = a < 1.0 ? 0.0 : a < 2.0 ? 1.0 : a < 3.0 ? 2.0 : a < 4.0 ? 4.0 : a < 5.0 ? 9.0 : 11.0, k = floor(fract(r * 57.3) * 6.0), sp = k < 1.0 ? 3.0 : k < 2.0 ? 5.0 : k < 3.0 ? 7.0 : k < 4.0 ? 10.0 : k < 5.0 ? 6.0 : 8.0; lay = r < 0.70 ? mainL : sp; }
          vec4 c = textureGrad(tFac, vec3(uv, lay), gx, gy); wallC = mix(wallC * min(c.rgb * 4.9, vec3(1.35)), c.rgb * 1.04, c.a);
          float g = textureGrad(tGlow, vec3(uv, lay), gx, gy).r, lit = step(gr ? 0.30 : 0.46, h21(cell * 1.7 + sd * 0.071 + 3.1)); glow = (c.rgb * 0.9 + vec3(1.0, 0.62, 0.26) * 0.5) * g * lit * uNight * 1.5;
        }
        diffuseColor.rgb = wallC * (0.62 + 0.38 * smoothstep(0.0, 2.6, vFac.y)) * mix(vec3(0.94, 0.90, 1.0), vec3(1.04, 1.02, 0.96), smoothstep(0.0, 14.0, vFac.y));
      } else if (kind == 0.0) { vec2 q = vFac.xy / 2.6; diffuseColor.rgb *= textureGrad(tRf, q, fx / 2.6, fy / 2.6).rgb / ${MEAN.tiles.toFixed(4)}; }
      else if (kind == 5.0) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.95, 0.85), step(0.5, fract(vFac.x * 0.5))) * (0.86 + 0.2 * sin(vFac.x * 6.2831)); }
      else if (kind == 7.0) { diffuseColor.rgb *= textureGrad(tRf, vPP.xz / 2.6, dFdx(vPP.xz) / 2.6, dFdy(vPP.xz) / 2.6).rgb / ${MEAN.tiles.toFixed(4)}; }
      else if (kind == 3.0) { vec2 q = vPP.xz / 3.4; diffuseColor.rgb *= mix(vec3(1.0), texture2D(tSt, q).rgb / ${MEAN.stone.toFixed(4)}, 0.8); }
      else { vec2 q = wp / 3.0; diffuseColor.rgb *= texture2D(tPl, q).rgb / ${MEAN.plaster.toFixed(4)}; }
      diffuseColor.rgb *= 1.0 - uWet * 0.22;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += glow;');
  };
  return m;
}
export const facadeMat = () => (NEW && FAC ? paintedFacade() : facadeMaterial());
