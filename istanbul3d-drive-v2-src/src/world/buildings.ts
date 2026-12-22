// Binalar: 250 m parçalar, yakında detaylı, uzakta sade.
// Görünüm eski haritadan: duvar/çatı dokuları (FreeStylized, tek KTX2 doku dizisi) bina rengini taşır; pencereler gölgelendiricide,
// piksel boyutuna göre yumuşatılarak çizilir (uzakta kum gibi titremez).
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import BWorker from './buildings.worker.ts?worker';

export interface ChunkInfo { ci: number; cx: number; cz: number }
const blank = new THREE.DataArrayTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, 1); blank.needsUpdate = true;
const HUE = [0.0, 0.2, 0.0, 0.32, 0.32, 0.4, 0.1, 0.12, 0.35, 0.1, 0.45]; // katman başına dokunun kendi renginin payı (0 = yalnız bina rengi)
export const facadeUniforms = {
  uNight: { value: 0 }, uWet: { value: 0 }, uTex: { value: 0 }, uSignDir: { value: 1 },
  tSign: { value: null as THREE.Texture | null },
  tArr: { value: blank as THREE.Texture },
  uMean: { value: HUE.map(() => new THREE.Vector3(0.5, 0.5, 0.5)) },
  uHue: { value: HUE },
};
/** duvar/çatı dokularını yükle (haritanın tex klasöründen). Başarısız olursa binalar düz renkle kalır. */
export async function loadFacadeTextures(base: string, renderer: THREE.WebGLRenderer, small: boolean) {
  try {
    const info = await (await fetch(`${base}tex/tex.json`)).json();
    const ktx = new KTX2Loader().setTranscoderPath(`${base}basis/`).detectSupport(renderer);
    const tex = await ktx.loadAsync(`${base}tex/walls_${small ? 512 : 1024}.ktx2`);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = small ? 2 : 4; tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
    ktx.dispose();
    facadeUniforms.uMean.value = info.means.map((c: number[]) => new THREE.Vector3(c[0], c[1], c[2]));
    facadeUniforms.tArr.value = tex; facadeUniforms.uTex.value = 1;
    return true;
  } catch (e) { console.warn('cephe dokuları yüklenemedi, düz renk kullanılıyor', e); return false; }
}

const FACADE_GLSL = `
float h1(float n){ return fract(sin(n) * 43758.5453); }
float lumi(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float boxm(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) - smoothstep(b - e, b + e, x); }
float rectm(float x, float y, float x0, float x1, float y0, float y1, float e){ return boxm(x, x0, x1, e) * boxm(y, y0, y1, e); }
vec3 gEmis = vec3(0.0);
vec3 facade(vec3 tint){
  float L = floor(vWf.x + 0.5);
  if (L < -0.5) return tint;                                             // süs parçaları (balkon, saçak, tente): dokusuz
  int li = int(L);
  float kind = floor(vWb.z + 0.5);
  float sc = kind < 0.5 ? (li >= 6 ? 3.6 : 4.0) : 3.6;                   // doku tekrarı (metre)
  vec3 col = tint;
  if (uTex > 0.5) {
    vec3 tx = texture(tArr, vec3(vUv2 / sc, L)).rgb;
    vec3 m = uMean[li]; float ml = max(lumi(m), 1e-3);
    col = mix(tint * mix(1.0, lumi(tx) / ml, 0.7), tx * (lumi(tint) / ml), uHue[li]);
    if (kind < 0.5 && li >= 6 && li <= 7) {                              // kiremit çatılar: sıra çizgileri uzaktan da okunur
      float pr = length(fwidth(vUv2));
      col = mix(tint * max(0.0, mix(1.0, lumi(tx) / ml, 1.3)), tx * (lumi(tint) / ml), uHue[li] * 0.6);
      col = mix(vec3(lumi(col)), col, 0.74);                              // akşam ışığında turuncuya patlamasın: mat kiremit
      float rows = fract(vUv2.y / 0.36);
      col *= 1.0 - 0.22 * smoothstep(0.72, 0.98, rows) * (1.0 - smoothstep(0.06, 0.25, pr));
    }
  }
  if (kind < 0.5 || kind > 1.5) {
    if (kind > 1.5) col *= 0.82 + 0.18 * smoothstep(0.0, 2.0, vUv2.y);    // düz duvar: dipte hafif gölge
    return col;
  }
  // ---- pencereler: ~3,2 m katlar, ~3 m gözler, her duvar kenarına ortalanmış ----
  float seed = floor(vWf.y * 10.0 + 0.5) / 10.0, u = vUv2.x, v = vUv2.y, wh = vWb.x, el = vWb.y, st = vWb.w;
  bool bal = mod(st, 2.0) >= 1.0, shop = mod(floor(st / 4.0), 2.0) >= 1.0, res = mod(floor(st / 8.0), 2.0) >= 1.0, wood = mod(floor(st / 16.0), 2.0) >= 1.0, tower = st >= 32.0;
  float fh = 3.2 * (0.95 + 0.1 * h1(seed * 17.0));
  float bw0 = (res ? 2.8 : 3.0) * (0.9 + 0.2 * h1(seed * 29.0));
  float nb = max(1.0, floor(el / bw0 + 0.3)), bw = el / nb;
  float px = max(length(vec2(dFdx(u), dFdy(u))), length(vec2(dFdx(v), dFdy(v)))); // piksel başına metre
  float ex = px / bw * 0.75, ey = px / fh * 0.75, pe = px * 0.75;
  float f = floor(v / fh), fy = fract(v / fh), bx = fract(u / bw), bi = floor(u / bw);
  float ww = res ? (h1(seed * 43.0) < 0.4 ? 0.58 + 0.08 * h1(seed * 41.0) : 0.40 + 0.06 * h1(seed * 41.0)) : 0.36 + 0.16 * h1(seed * 41.0);
  float wy0 = 0.26, wy1 = res ? 0.86 : 0.74 + 0.1 * h1(seed * 53.0);
  float wfrac = ww * (wy1 - wy0);
  vec3 avg = col * (1.0 - 0.5 * wfrac - (bal ? 0.12 : 0.0));
  float fade = smoothstep(0.38, 1.1, px);
  float nearF = 1.0 - smoothstep(0.025, 0.09, px);                       // ince ayrıntılar yalnız yakında
  col *= 0.84 + 0.16 * smoothstep(0.0, 2.0, v);                          // dipte hafif gölge
  if (v < 0.0) return col * (0.74 + 0.07 * step(0.5, fract(v / 0.9)) * nearF);  // yokuşta zemin kat çizgisinin altı: taş kaide
  if (wood) col *= 1.0 - 0.13 * mix(0.45, step(fract(v / 0.17), 0.14), nearF);    // ahşap ev: yatay kaplama tahtaları
  if (wh < 4.0 || bw < 1.6) return col;
  if (tower) {                                                           // ofis kulesi: kat boyu cam, ince kayıtlar, kat döşemesi bantları
    float mw = el / max(1.0, floor(el / 1.5 + 0.5)), mx = fract(u / mw) * mw, my = fy * fh, k = h1(floor(u / mw) * 3.1 + f * 7.7 + seed);
    vec3 gl = mix(vec3(0.05, 0.075, 0.10), vec3(0.22, 0.29, 0.37), 0.25 + 0.5 * fract(k * 7.0) * nearF + 0.25 * clamp(v / wh, 0.0, 1.0));
    float pane = boxm(my, 0.62, fh - 0.06, pe) * boxm(mx, 0.05, mw - 0.05, pe); if (v > wh - 1.2) pane = 0.0;
    vec3 tc = mix(col * 0.9, gl, pane), ta = mix(col * 0.9, vec3(0.15, 0.20, 0.26), 0.74);
    if (uNight > 0.01) gEmis += vec3(1.0, 0.86, 0.66) * 0.55 * step(k, 0.34) * pane * uNight * (1.0 - fade * 0.6);
    return mix(tc, ta, smoothstep(0.3, 0.9, px));
  }
  vec3 c = col;
  float style = h1(seed * 61.0);                                         // duvar başına cephe tarzı
  if (h1(seed * 91.0) < 0.3 && el > 5.0) c *= 1.0 - 0.38 * boxm(u, 0.24, 0.33, pe) * nearF; // yağmur borusu
  bool under = (f + 1.0) * fh < wh - 0.35;                               // kat saçağın altına sığıyor
  if (f >= 1.0 && under) {
    if (fy < 0.05) c *= 0.80;                                            // kat silmesi
    else if (fy < 0.09) c = mix(c, vec3(0.80, 0.78, 0.74), 0.35);
    // pencere ölçüleri metre cinsinden: (wx, wy) camın sol alt köşesinden
    float gw = ww * bw, gh = (wy1 - wy0) * fh, wx = (bx - 0.5) * bw + gw * 0.5, wy = (fy - wy0) * fh;
    float fwm = res ? 0.075 : 0.06;
    bool arch = style < (res ? 0.1 : 0.3) && gw < 1.5;                    // kemerli pencere (eski taş yapılar)
    float glass = rectm(wx, wy, 0.0, gw, 0.0, gh, pe), frame = rectm(wx, wy, -fwm, gw + fwm, -fwm, gh + fwm, pe);
    if (arch) { float r = gw * 0.5, dq = length(vec2(wx - r, max(wy - (gh - r), 0.0))); glass *= 1.0 - smoothstep(r - pe, r + pe, dq); frame *= 1.0 - smoothstep(r + fwm - pe, r + fwm + pe, dq); }
    float k = h1(bi * 7.1 + f * 3.7 + seed), k2 = h1(k * 13.7 + seed);
    vec3 fc = wood ? (style > 0.5 ? vec3(0.90, 0.88, 0.82) : vec3(0.16, 0.11, 0.08)) : style > 0.72 ? vec3(0.21, 0.14, 0.10) : (res ? vec3(0.88, 0.88, 0.86) : vec3(0.78, 0.76, 0.72)); // doğrama: ahşap / beyaz / taş
    c *= 1.0 - 0.3 * rectm(wx, wy, -0.12, gw + 0.12, -fwm - 0.17, -fwm - 0.07, pe);                           // denizlik gölgesi
    if (!arch && style > 0.45 && style < 0.72) {                                                             // pencere üstü silme (kornij)
      c = mix(c, col * 1.2, rectm(wx, wy, -0.2, gw + 0.2, gh + fwm + 0.03, gh + fwm + 0.12, pe));
      c *= 1.0 - 0.3 * rectm(wx, wy, -0.18, gw + 0.18, gh + fwm - 0.02, gh + fwm + 0.03, pe) * (1.0 - frame);
    }
    c = mix(c, fc, max(frame - glass, 0.0) * 0.9);
    c = mix(c, vec3(0.80, 0.78, 0.74), rectm(wx, wy, -0.14, gw + 0.14, -fwm - 0.07, -fwm, pe) * 0.9);          // denizlik
    // cam: aşağıda koyu, yukarıda gökyüzü yansıması; çapraz parlama şeridi
    float ty = clamp(wy / gh, 0.0, 1.0), sk = fract((wx + wy * 0.55) / 1.3 + k * 5.0);
    vec3 gl = mix(vec3(0.035, 0.045, 0.06), vec3(0.20, 0.24, 0.33), ty * ty * 0.8) * (0.7 + 0.6 * k);
    gl += 0.05 * smoothstep(0.40, 0.48, sk) * (1.0 - smoothstep(0.56, 0.64, sk)) * nearF;
    float litOK = 1.0;
    if (k2 < 0.30) {                                                     // iki yana toplanmış perde
      float cv = max(1.0 - smoothstep(gw * 0.19, gw * 0.25, wx), smoothstep(gw * 0.75, gw * 0.81, wx));
      vec3 cc = mix(vec3(0.84, 0.82, 0.76), vec3(0.62, 0.54, 0.50), h1(k2 * 31.0)) * (0.84 + 0.16 * sin(wx * 38.0) * nearF);
      gl = mix(gl, cc * 0.72, cv * 0.85);
    } else if (k2 < 0.46) {                                              // yarı inik stor
      float by = gh * (0.35 + 0.4 * h1(k2 * 17.0));
      gl = mix(gl, vec3(0.72, 0.71, 0.68) * (0.9 + 0.1 * sin(wy * 60.0) * nearF), smoothstep(by - 0.01, by + 0.01, wy) * 0.8);
    } else if (k2 < 0.54 && res) {                                       // kapalı ahşap panjur
      vec3 sc2 = h1(k2 * 7.0) < 0.5 ? vec3(0.15, 0.25, 0.19) : vec3(0.30, 0.20, 0.13);
      gl = sc2 * (0.78 + 0.22 * mix(0.6, step(0.45, fract(wy / 0.085)), nearF)) * (1.0 - 0.4 * boxm(wx, gw * 0.5 - 0.012, gw * 0.5 + 0.012, pe));
      litOK = 0.0;
    }
    gl *= 1.0 - 0.45 * smoothstep(gh - 0.17, gh - 0.02, wy);              // lento ve yan pervaz gölgesi: pencere içeri gömülü görünür
    gl *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.1, wx));
    c = mix(c, gl, glass);
    float mul = max(boxm(wx, gw * 0.5 - 0.018, gw * 0.5 + 0.018, pe), gh > 1.5 ? boxm(wy, gh * 0.68 - 0.016, gh * 0.68 + 0.016, pe) : 0.0);
    c = mix(c, fc, mul * glass * litOK * (1.0 - smoothstep(0.02, 0.07, px)) * 0.85);                           // kayıtlar (yalnız yakında)
    if (uNight > 0.01 && litOK > 0.5) {                                  // gece: pencerelerin ~%40'ı ışıklı; çoğu sıcak sarı, birkaçı soğuk (televizyon)
      float lk = h1(bi * 3.1 + f * 9.7 + seed * 2.0);
      if (lk < 0.42) { vec3 wc = lk < 0.045 ? vec3(0.5, 0.68, 1.0) : mix(vec3(1.0, 0.5, 0.18), vec3(1.0, 0.8, 0.52), h1(lk * 91.0)); gEmis += wc * (0.3 + 0.5 * h1(lk * 37.0)) * (0.35 + 2.2 * lumi(gl)) * glass * uNight * (1.0 - fade * 0.3); } // perde ve çerçeve ışıkta da seçilir
    }
    if (res && (bw - gw) * 0.5 > 0.95 && h1(bi * 9.7 + f * 4.1 + seed * 7.0) < 0.11) {                        // klima dış ünitesi
      float ax = wx - gw - 0.13, ay = wy + 0.66, am = rectm(ax, ay, 0.0, 0.72, 0.0, 0.48, pe);
      c *= 1.0 - 0.32 * rectm(ax, ay, 0.05, 0.8, -0.12, 0.0, pe);
      c = mix(c, vec3(0.80, 0.81, 0.80) * (0.92 + 0.08 * step(0.5, fract(ay / 0.06))), am);
      c = mix(c, vec3(0.22, 0.23, 0.24), (1.0 - smoothstep(0.15, 0.17, length(vec2(ax - 0.28, ay - 0.24)))) * am);
    }
    if (res && h1(bi * 5.3 + f * 1.9 + seed * 3.0) < 0.12) {             // bazı pencerelerde çizgili güneşlik
      float aw = boxm(bx, 0.5 - ww / 2.0 - 0.06, 0.5 + ww / 2.0 + 0.06, ex) * boxm(fy, wy1 - 0.2, wy1 + 0.04, ey);
      float stp = step(0.5, fract(u * 2.5));
      c = mix(c, mix(vec3(0.75, 0.73, 0.68), vec3(0.42, 0.40, 0.36), stp), aw);
    }
    if (bal && (h1(seed * 71.0) < 0.5 || mod(bi, 2.0) == 0.0)) {         // balkon (uzakta): koyu korkuluk bandı + döşeme kenarı
      float bwid = res ? 0.86 : 0.7;
      float rail = boxm(bx, 0.5 - bwid / 2.0, 0.5 + bwid / 2.0, ex) * boxm(fy, 0.07, 0.36, ey);
      c = mix(c, vec3(0.035, 0.035, 0.04), rail * 0.85);
      c = mix(c, vec3(0.70, 0.69, 0.66), boxm(bx, 0.5 - bwid / 2.0 - 0.02, 0.5 + bwid / 2.0 + 0.02, ex) * boxm(fy, 0.0, 0.07, ey) * 0.7);
    }
  } else if (f < 1.0 && wh >= 6.0) {                                      // zemin kat
    float gy = fy * fh, gx = bx * bw;
    if (shop) {                                                          // dükkân: vitrin, kapı, tabela
      float t = h1(seed * 83.0 + bi * 1.7), t2 = h1(t * 57.3);
      vec3 pal = t < 0.14 ? vec3(0.60, 0.09, 0.07) : t < 0.28 ? vec3(0.05, 0.13, 0.32) : t < 0.42 ? vec3(0.06, 0.28, 0.15) : t < 0.54 ? vec3(0.05, 0.05, 0.06) : t < 0.66 ? vec3(0.80, 0.74, 0.58) : t < 0.78 ? vec3(0.76, 0.34, 0.06) : t < 0.9 ? vec3(0.34, 0.06, 0.11) : vec3(0.05, 0.31, 0.34);
      c *= 0.9; c = mix(c, c * 0.6, boxm(gy, -1.0, 0.12, pe));                                               // kaide
      float open = rectm(gx, gy, 0.14, bw - 0.14, 0.12, 2.26, pe);
      vec3 fr = t2 < 0.5 ? vec3(0.09, 0.09, 0.10) : pal * 0.55 + 0.03;                                        // doğrama
      float dR = step(0.5, h1(t * 23.0)), dx0 = mix(0.14, bw - 1.09, dR), dx1 = dx0 + 0.95;
      float door = rectm(gx, gy, dx0 + 0.05, dx1 - 0.05, 0.14, 2.12, pe);
      float wx0 = mix(dx1 + 0.06, 0.2, dR), wx1 = mix(bw - 0.2, dx0 - 0.06, dR);
      float win = rectm(gx, gy, wx0, wx1, 0.56, 2.2, pe), knee = rectm(gx, gy, wx0 - 0.06, wx1 + 0.06, 0.12, 0.5, pe);
      // vitrin içi: sıcak loş iç mekân, raflarda renkli ürünler, üstte gökyüzü yansıması
      vec3 inn = mix(vec3(0.11, 0.085, 0.06), vec3(0.03, 0.035, 0.045), smoothstep(0.5, 2.2, gy));
      float sy = fract((gy - 0.56) / 0.42), row = floor((gy - 0.56) / 0.42), cell = floor(gx / 0.17);
      vec3 prod = 0.2 + 0.55 * vec3(h1(cell * 1.3 + t * 9.0 + row), h1(cell * 2.1 + t * 5.0 + row * 3.0), h1(cell * 3.7 + t + row * 7.0));
      inn = mix(inn, prod * 0.38, step(0.22, sy) * step(sy, 0.8) * step(0.14, fract(gx / 0.17)) * step(h1(cell + row * 11.0 + t), 0.8) * 0.75 * nearF);
      inn = mix(inn, vec3(0.16, 0.13, 0.10), step(0.84, sy) * nearF * 0.8);
      inn += vec3(0.15, 0.18, 0.25) * 0.55 * smoothstep(1.1, 2.2, gy);
      bool closed = t2 > 0.91;                                                                               // kepenk kapalı
      c = mix(c, fr, open); c = mix(c, pal * 0.45 + 0.02, knee);
      if (closed) c = mix(c, vec3(0.50, 0.51, 0.52) * (0.8 + 0.2 * mix(0.5, step(0.5, fract(gy / 0.1)), nearF)), rectm(gx, gy, 0.18, bw - 0.18, 0.14, 2.22, pe));
      else {
        c = mix(c, inn, win); c = mix(c, inn * 0.8 + 0.015, door);
        float hx = mix(dx1 - 0.2, dx0 + 0.16, dR); c = mix(c, vec3(0.75, 0.74, 0.70), rectm(gx, gy, hx, hx + 0.035, 0.95, 1.4, pe) * nearF);
        gEmis += vec3(1.0, 0.70, 0.40) * 0.75 * max(win, door) * uNight * step(t2, 0.62);
      }
      // tabela: renkli zemin, üstünde dükkân adı
      float sg = rectm(gx, gy, 0.08, bw - 0.08, 2.36, 2.94, pe);
      float tu = 0.5 + (gx - bw * 0.5) / (0.58 * 8.0) * uSignDir, tv = (floor(h1(t * 91.7 + seed) * 32.0) + 1.0 - (gy - 2.36) / 0.58) / 32.0;
      float txt = tu > 0.02 && tu < 0.98 ? texture(tSign, vec2(tu, 1.0 - tv)).r * (1.0 - smoothstep(0.05, 0.16, px)) : 0.0;
      vec3 tc = lumi(pal) > 0.3 ? vec3(0.10, 0.08, 0.07) : vec3(0.93, 0.90, 0.82), sc = mix(pal, tc, txt);
      sc = mix(sc, mix(pal, tc, 0.5), (1.0 - rectm(gx, gy, 0.11, bw - 0.11, 2.39, 2.91, pe)) * nearF);         // ince çerçeve
      c *= 1.0 - 0.3 * rectm(gx, gy, 0.08, bw - 0.08, 2.26, 2.36, pe);
      c = mix(c, sc, sg); gEmis += sc * 0.55 * sg * uNight;
    } else {                                                             // konut girişi: taş kaide, kapı ya da parmaklıklı pencere
      c *= 0.92; c = mix(c, c * 0.72, boxm(gy, -1.0, 0.5, pe)); c = mix(c, c * 1.18, boxm(gy, 0.5, 0.56, pe));
      bool door = el > 4.0 && bi == floor(nb * h1(seed * 3.1));
      if (door) {
        float dx = gx - bw * 0.5, k3 = h1(seed * 7.7);
        vec3 dc = k3 < 0.3 ? vec3(0.20, 0.11, 0.06) : k3 < 0.55 ? vec3(0.07, 0.16, 0.12) : k3 < 0.8 ? vec3(0.10, 0.13, 0.18) : vec3(0.05, 0.05, 0.055);
        c = mix(c, vec3(0.74, 0.72, 0.68), rectm(dx, gy, -0.68, 0.68, 0.0, 2.56, pe));                        // söve
        vec3 d = dc * (1.0 - 0.3 * boxm(dx, -0.012, 0.012, pe));                                              // iki kanat
        float ax = abs(dx);
        d *= 1.0 - 0.3 * (rectm(ax, gy, 0.1, 0.45, 0.3, 0.95, pe) + rectm(ax, gy, 0.1, 0.45, 1.1, 1.85, pe)) * nearF; // tablalar
        d = mix(d, vec3(0.78, 0.68, 0.40), rectm(ax, gy, 0.03, 0.06, 0.98, 1.12, pe) * nearF);                // kollar
        d = mix(d, mix(vec3(0.04, 0.05, 0.065), vec3(0.16, 0.19, 0.26), smoothstep(2.0, 2.4, gy)), boxm(gy, 2.02, 2.42, pe)); // üst cam
        gEmis += vec3(1.0, 0.72, 0.42) * 0.5 * rectm(dx, gy, -0.55, 0.55, 2.02, 2.42, pe) * uNight;
        c = mix(c, d, rectm(dx, gy, -0.56, 0.56, 0.1, 2.44, pe));
        c = mix(c, vec3(0.70, 0.69, 0.66), rectm(dx, gy, -0.8, 0.8, 0.0, 0.1, pe));                           // basamak
      } else {
        float gw = ww * bw, wx = gx - bw * 0.5 + gw * 0.5, wy = gy - 1.05, gh = 1.2;
        c *= 1.0 - 0.3 * rectm(wx, wy, -0.1, gw + 0.1, -0.2, -0.11, pe);
        c = mix(c, vec3(0.78, 0.76, 0.72), rectm(wx, wy, -0.07, gw + 0.07, -0.11, gh + 0.07, pe) * 0.9);
        vec3 gl = mix(vec3(0.035, 0.045, 0.06), vec3(0.15, 0.18, 0.25), wy / gh) * (1.0 - 0.4 * smoothstep(gh - 0.15, gh, wy));
        float bars = max(step(fract(wx / 0.13), 0.14), max(boxm(wy, 0.28, 0.31, pe), boxm(wy, 0.9, 0.93, pe)));
        gl = mix(gl, vec3(0.02, 0.02, 0.025), bars * nearF * 0.9);                                            // demir parmaklık
        c = mix(c, gl, rectm(wx, wy, 0.0, gw, 0.0, gh, pe));
      }
    }
  }
  if (wh >= 5.0) {                                                        // saçak: açık bant, altında gölge çizgisi
    c = mix(c, col * 1.12, boxm(v, wh - 0.5, wh + 2.0, px * 0.75));
    c = mix(c, col * 0.62, boxm(v, wh - 0.68, wh - 0.5, px * 0.75));
  }
  if (fade > 0.0) gEmis += vec3(1.0, 0.6, 0.27) * 0.42 * wfrac * uNight * fade; // uzakta: ortalama yumuşak ışıltı
  return mix(c, avg, fade);
}`;

/** tabela yazıları: 32 satırlık tek doku (beyaz yazı, R kanalı). Marka adı yok, genel dükkân adları. */
const SHOPS = ['BAKKAL', 'ECZANE', 'KAFE', 'LOKANTA', 'BERBER', 'FIRIN', 'MARKET', 'KUAFÖR', 'ÇAY EVİ', 'KİTABEVİ', 'TERZİ', 'MANAV', 'KASAP', 'BÜFE', 'HALI KİLİM', 'ANTİKA', 'DÖNERCİ', 'TATLICI', 'ÇİÇEKÇİ', 'KIRTASİYE', 'NALBUR', 'KUYUMCU', 'BÖREKÇİ', 'PASTANE', 'TUHAFİYE', 'ÇANTACI', 'AYAKKABI', 'OPTİK', 'EMLAK', 'KEBAP', 'BALIKÇI', 'SAATÇİ'];
function signTexture(small: boolean) {
  const W = small ? 256 : 512, RH = small ? 32 : 64, c = document.createElement('canvas'); c.width = W; c.height = RH * 32; const g = c.getContext('2d')!;
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  SHOPS.forEach((name, i) => { g.font = `bold ${RH * (i % 3 === 0 ? 0.66 : 0.6)}px ${i % 4 === 1 ? 'Georgia, "Times New Roman", serif' : 'system-ui, "Segoe UI", Arial, sans-serif'}`; g.fillText(name, W / 2, i * RH + RH * 0.54, W * 0.6); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}

export function facadeMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  if (!facadeUniforms.tSign.value) facadeUniforms.tSign.value = signTexture(matchMedia('(pointer: coarse)').matches);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, facadeUniforms);
    // katman, tohum ve cephe verisi üçgen başına sabit: 'flat' ile aktarılır (aradeğerleme gürültüsü pencereleri benekli yapıyordu)
    sh.vertexShader = 'attribute vec4 wa;\nattribute vec4 wb;\nvarying vec2 vUv2;\nflat out vec2 vWf;\nflat out vec4 vWb;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvUv2 = wa.xy; vWf = wa.zw; vWb = wb;');
    sh.fragmentShader = 'precision highp sampler2DArray;\nuniform sampler2DArray tArr;\nuniform sampler2D tSign;\nuniform float uSignDir;\nuniform vec3 uMean[11];\nuniform float uHue[11];\nuniform float uNight;\nuniform float uWet;\nuniform float uTex;\nvarying vec2 vUv2;\nflat in vec2 vWf;\nflat in vec4 vWb;\n' + FACADE_GLSL + '\n' +
      sh.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += gEmis;');
  };
  return m;
}

interface Slot { lod: number; mesh?: THREE.Mesh; pending?: number; seg?: Float32Array }

export class Buildings {
  readonly group = new THREE.Group();
  readonly mat = facadeMaterial();
  private w: Worker;
  private slots = new Map<number, Slot>();
  private reqId = 0; private inflight = 0;
  private chunks: ChunkInfo[];
  /** çarpışma: parçalara göre duvar parçaları */
  readonly colliders = new Map<number, Float32Array>();
  onCollidersChanged: (() => void) | null = null;
  constructor(buf: ArrayBuffer, index: number[][], look: { oldZ: number; sa: number[]; gk: number[] }, readonly CH: number, ground?: { grid: { x0: number; z0: number; step: number; nx: number; nz: number }; gh: ArrayBuffer }, zones?: (string | number)[][]) {
    this.chunks = index.map((r, ci) => ({ ci, cx: (r[0] + 0.5) * CH, cz: (r[1] + 0.5) * CH }));
    this.w = new BWorker();
    this.w.postMessage({ type: 'init', buf, index, look, grid: ground?.grid, gh: ground?.gh, zones });
    this.w.onmessage = (e) => this.done(e.data);
    this.group.name = 'buildings';
  }
  private done(d: { id: number; chunk: number; lod: number; pos: Float32Array; nor: Float32Array; col: Float32Array; wa: Float32Array; wb: Float32Array; seg: Float32Array }) {
    this.inflight--;
    const s = this.slots.get(d.chunk); if (!s || s.pending !== d.id) return;
    s.pending = undefined;
    if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3));
    g.setAttribute('color', new THREE.BufferAttribute(d.col, 3));
    g.setAttribute('wa', new THREE.BufferAttribute(d.wa, 4)); g.setAttribute('wb', new THREE.BufferAttribute(d.wb, 4));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.mat); m.matrixAutoUpdate = false; m.castShadow = d.lod < 2; m.receiveShadow = true;
    this.group.add(m); s.mesh = m; s.lod = d.lod;
    if (d.lod < 2) { this.colliders.set(d.chunk, d.seg); this.onCollidersChanged?.(); }
  }
  /** yakın / uzak yarıçapına göre parçaları iste */
  update(px: number, pz: number, near: number, far: number, detail = 0) {
    const want: [number, number, number][] = [];
    for (const c of this.chunks) {
      const d = Math.max(0, Math.hypot(c.cx - px, c.cz - pz) - this.CH * 0.71);
      if (d < far) want.push([c.ci, d < detail ? 0 : d < near ? 1 : 2, d]);
    }
    const keep = new Set(want.map((w) => w[0]));
    for (const [ci, s] of this.slots) if (!keep.has(ci)) {
      if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); }
      this.slots.delete(ci); if (this.colliders.delete(ci)) this.onCollidersChanged?.();
    }
    want.sort((a, b) => a[2] - b[2]);
    for (const [ci, lod] of want) {
      if (this.inflight >= 3) break;
      let s = this.slots.get(ci);
      if (s && (s.pending !== undefined ? s.lod === lod : s.lod === lod && s.mesh)) continue;
      if (!s) { s = { lod }; this.slots.set(ci, s); }
      s.lod = lod; s.pending = ++this.reqId; this.inflight++;
      if (lod === 2 && this.colliders.delete(ci)) this.onCollidersChanged?.();
      this.w.postMessage({ type: 'build', id: s.pending, chunk: ci, lod });
    }
  }
  get busy() { return this.inflight > 0; }
}
