import * as THREE from 'three';
import { O } from './olcu.js';

// Boyalı görünüm: bütün yüzeyler bu tek ışıkla çizilir. Fırça izi yüzeye yapışıktır
// (koşan atta dinlenme konumundan okunur), gölge kenarı fırça dokusuyla bozulur, gölgede çapraz tarama vardır.
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/** Bütün malzemelerin paylaştığı değerler (ışık, sis, zaman, gölge haritaları). */
export const G = {
  uZaman: { value: 0 }, uRuzgar: { value: new THREE.Vector4(0, 0, 0, 0.25) },   // xyz: yele/etek akışı (at uzayı), w: seyirci coşkusu
  uGunes: { value: V3(0.893, 0.407, -0.19).normalize() },
  uIsik: { value: V3(1.31, 1.065, 0.785) }, uGok: { value: V3(0.43, 0.425, 0.44) }, uYer: { value: V3(0.345, 0.27, 0.20) },
  uSis: { value: new THREE.Vector4(1.28, 1.06, 0.78, 0.0008) }, uSisGunes: { value: V3(2.0, 1.5, 0.9) },
  uFirca: { value: null },
  uGY: { value: null }, uGO: { value: null }, uGU: { value: null },
  uGYM: { value: new THREE.Matrix4() }, uGOM: { value: new THREE.Matrix4() }, uGUM: { value: new THREE.Matrix4() },
  uGolgeBoy: { value: new THREE.Vector4(1 / 4096, 1 / 2048, 1 / 8192, 1 / 2048) },
  uEkip: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
};

const VS = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 aRenk;
#ifdef KALABALIK
attribute vec4 iYer; attribute vec4 iRenk; attribute vec4 iRenk2; attribute vec4 iEk; attribute vec3 aKol;
uniform vec4 uEkip[4];
#endif
uniform float uZaman; uniform vec4 uRuzgar; uniform float uEsnek;
varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec4 vC; varying vec2 vUv; varying vec3 vDur;
float h1(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vC = aRenk; vUv = uv;
  #ifdef RUZGAR
  {
    float e = uv.x * uEsnek; float f = dot(position, vec3(9.1, 7.3, 11.7));
    vec3 y = vec3(sin(uZaman * 7.1 + f) + 0.6 * sin(uZaman * 12.7 + f * 1.7), 0.55 * sin(uZaman * 9.3 + f * 1.3), sin(uZaman * 8.3 + f * 0.8));
    transformed += (y * 0.05 + uRuzgar.xyz) * e;
  }
  #endif
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  #ifdef KALABALIK
    float s = iRenk.a; float parca = aRenk.a;
    // en yakın arabalar: coşku (yakin) ve bakılan yön (enY). Seyirci gövdesini geçen arabalara çevirir.
    float yakin = 0.0, enW = 0.0; vec2 enY = vec2(0.0, 1.0);
    for (int i = 0; i < 4; i++) {
      vec2 dv = uEkip[i].xz - iYer.xz; float d = length(dv); yakin = max(yakin, uEkip[i].w * (1.0 - smoothstep(14.0, 60.0, d)));
      #ifndef UZAK
      float ww = uEkip[i].w * (1.0 - smoothstep(30.0, 170.0, d)); if (ww > enW) { enW = ww; enY = dv; }
      #endif
    }
    float istek = uRuzgar.w * 0.9 + yakin * 0.85;
    float dalga = 0.5 + 0.5 * sin(uZaman * (0.7 + s * 0.9) + s * 40.0 + (iYer.x + iYer.z) * 0.05);
    float kalk = smoothstep(0.35, 0.75, istek + (dalga - 0.5) * 0.5 - h1(s * 91.7) * 0.55 + 0.2);
    float zip = abs(sin(uZaman * (4.0 + s * 3.0) + s * 60.0)) * kalk * (0.03 + 0.10 * istek);
    float kol = max(kalk, 0.55 * smoothstep(0.80, 1.0, dalga) * step(h1(s * 61.3), 0.30)) * step(0.3, h1(s * 17.3)) * (0.6 + 0.4 * sin(uZaman * (5.0 + s * 4.0) + s * 30.0));   // otururken de ara sıra kol kalkar
    float tek = step(0.55, h1(s * 29.3));                                                        // yarısı tek kolunu sallar
    vec3 q = transformed + aKol * kol * mix(1.0, step(position.x, 0.0), tek);
    q.x += aKol.y * kol * 0.11 * sin(uZaman * (6.0 + s * 5.0) + s * 20.0);                       // kalkan kol sağa sola
    #ifndef UZAK
    if (parca > 3.5) {                                                                           // mendil: beşte birinde; kol kalkınca açılır, dalgalanır
      float gos = step(h1(s * 23.1), 0.22) * smoothstep(0.2, 0.6, kol);
      q += vec3(uv.x + 0.25 * uv.y * sin(uZaman * 11.0 + s * 9.0 + uv.x * 9.0), uv.y, 0.04 * sin(uZaman * 9.0 + uv.x * 20.0 + s * 4.0)) * gos;
    }
    #endif
    q.y *= iEk.y;
    q.x += sin(uZaman * (1.5 + s) + s * 50.0) * 0.03 * q.y;
    q.y += zip - iEk.z * (1.0 - kalk);
    float aci = iYer.w;
    #ifndef UZAK
    { float ah = atan(enY.x, enY.y), da = atan(sin(ah - aci), cos(ah - aci)); aci += clamp(da, -1.3, 1.3) * enW * (0.45 + 0.55 * h1(s * 5.1)); }   // yakındakiler arabaları izler
    #endif
    float c = cos(aci), si = sin(aci);
    vec3 wn = vec3(objectNormal.x * c + objectNormal.z * si, objectNormal.y, -objectNormal.x * si + objectNormal.z * c);
    vec4 w = vec4(iYer.xyz + vec3(q.x * c + q.z * si, q.y, -q.x * si + q.z * c), 1.0);
    vec3 ten = mix(vec3(0.50, 0.345, 0.255), vec3(0.31, 0.20, 0.14), iEk.x);
    vec3 sac = iRenk2.a > 0.5 ? iRenk2.rgb : mix(vec3(0.085, 0.06, 0.045), vec3(0.42, 0.34, 0.26), h1(s * 7.7) * h1(s * 3.1));     // örtülü baş ya da saç
    vec3 renk = parca < 0.5 ? iRenk.rgb : (parca < 1.5 ? ten : (parca < 2.5 ? sac : (parca < 3.5 ? iRenk2.rgb : mix(vec3(0.84, 0.81, 0.72), iRenk2.rgb, 0.45))));
    vC = vec4(renk * aRenk.rgb, 1.0);
  #else
    #ifdef USE_INSTANCING
      mat4 mm = modelMatrix * instanceMatrix;
    #else
      mat4 mm = modelMatrix;
    #endif
    vec4 w = mm * vec4(transformed, 1.0);
    vec3 wn = normalize(mat3(mm) * objectNormal);
  #endif
  #ifdef BAYRAK
    w.xyz += wn * (sin(uZaman * 2.3 + w.x * 0.4 + w.z * 0.4 + uv.y * 3.0) * 0.10 + sin(uZaman * 4.1 + uv.y * 5.0 + w.x) * 0.04) * aRenk.a;
  #endif
  vW = w.xyz; vN = wn;
  #ifdef DURUS
    vDur = position; vNd = normal;
  #else
    vDur = w.xyz; vNd = wn;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FS = /* glsl */`
#include <common>
#include <packing>
layout(location = 0) out highp vec4 oRenk;
layout(location = 1) out highp vec4 oNormal;
uniform sampler2D uFirca; uniform sampler2D uYazi;
uniform sampler2D uGY; uniform sampler2D uGO; uniform sampler2D uGU;
uniform mat4 uGYM; uniform mat4 uGOM; uniform mat4 uGUM; uniform vec4 uGolgeBoy;
uniform vec3 uGunes; uniform vec3 uIsik; uniform vec3 uGok; uniform vec3 uYer; uniform vec4 uSis; uniform vec3 uSisGunes; uniform float uZaman;
uniform vec3 uRenk; uniform vec3 uRenk2; uniform float uBenek; uniform vec4 uBlok; uniform vec4 uParlak;
#ifdef IZ
uniform sampler2D uIz; uniform vec4 uIzAlan;
#endif
uniform float uFircaOlcek; uniform float uFircaGuc; uniform float uLekeGuc; uniform float uTarama; uniform float uYaziGuc; uniform float uCizgi;
varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec4 vC; varying vec2 vUv; varying vec3 vDur;

float hash1(float n) { return fract(sin(n) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 fir(vec2 u) { return texture(uFirca, u).rgb; }
vec3 ucYon(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z); return fir(p.zy) * w.x + fir(p.xz + 0.37) * w.y + fir(p.xy + 0.71) * w.z; }
vec2 huc(vec2 p) {
  vec2 i = floor(p), f = fract(p); float a = 8.0, b = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)); vec2 o = vec2(hash2(i + g), hash2(i + g + 17.3)); vec2 q = g + o - f; float d = dot(q, q);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return sqrt(vec2(a, b));
}
float golgeOku(sampler2D m, vec3 sc, vec2 tx) {
  float s = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) s += step(sc.z, unpackRGBAToDepth(texture(m, sc.xy + vec2(float(i), float(j)) * tx)));
  return s / 9.0;
}
// Üç harita: yakın ve orta her karede (at, araba, sürücü), uzak bir kez (yapılar).
float Golge(vec3 ws, vec3 n, float boz) {
  float egim = 1.0 + 2.0 * (1.0 - clamp(dot(n, uGunes), 0.0, 1.0));
  float su = 1.0;
  vec4 c = uGUM * vec4(ws + n * (0.09 * egim), 1.0);
  if (c.x > 0.002 && c.x < 0.998 && c.y > 0.002 && c.y < 0.998 && c.z < 1.0) su = golgeOku(uGU, vec3(c.xy + boz * uGolgeBoy.zw * 2.5, c.z - 0.0007), uGolgeBoy.zw);
  float sd = 1.0;
  vec4 a = uGYM * vec4(ws + n * (0.025 * egim), 1.0);
  vec2 k = abs(a.xy - 0.5) * 2.0; float ic = max(k.x, k.y);
  if (ic < 1.0 && a.z < 1.0 && a.z > 0.0) sd = golgeOku(uGY, vec3(a.xy + boz * uGolgeBoy.x * 2.0, a.z - 0.0004), vec2(uGolgeBoy.x));
  if (ic > 0.85) {
    float so = 1.0; vec4 b = uGOM * vec4(ws + n * (0.10 * egim), 1.0); vec2 kb = abs(b.xy - 0.5) * 2.0;
    if (max(kb.x, kb.y) < 1.0 && b.z < 1.0 && b.z > 0.0) so = golgeOku(uGO, vec3(b.xy, b.z - 0.0012), vec2(uGolgeBoy.y));
    sd = mix(sd, so, smoothstep(0.85, 1.0, ic));
  }
  return min(su, sd);
}
vec3 Aydinlat(vec3 alb, vec3 n, vec3 f1) {
  float boz = f1.r - 0.5;
  float gg = Golge(vW, n, boz);
  float ndl = dot(n, uGunes);
  float g2 = smoothstep(0.22, 0.78, gg + boz * 0.55);
  float is = smoothstep(-0.12, 0.62, ndl + boz * 0.42) * g2;
  vec3 cev = mix(uYer, uGok, n.y * 0.5 + 0.5); cev *= 1.0 + 0.25 * clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
  #ifdef KALABALIK
  cev += vec3(0.36, 0.345, 0.32);                                        // pistin kumundan tribüne vuran ışık: gölgedeki kalabalık kararmasın
  #endif
  #ifdef KISI
  // At, sürücü, araba: boyalı biçim. Işıkta düz kalmaz (güneşe dönük yüz en açık), güneşe sırtı dönük yüzde çekirdek gölge, alttan kumun sıcak yansısı.
  is *= 0.64 + 0.36 * clamp(ndl * 1.2, 0.0, 1.0);
  cev *= mix(0.68, 1.0, smoothstep(-0.75, 0.30, ndl + boz * 0.3));
  cev += uIsik * vec3(0.46, 0.36, 0.24) * (max(0.0, -n.y) * 0.34 + 0.04);
  #endif
  vec3 r = alb * (cev + uIsik * is);
  #ifdef KALABALIK
  r = max(vec3(0.0), mix(vec3(dot(r, vec3(0.3, 0.56, 0.14))), r, 1.08));                    // giysi renkleri canlı kalsın
  #endif
  float kar = 1.0 - clamp(is * 1.6 + dot(cev, vec3(0.33)) * 0.25, 0.0, 1.0);
  r *= 1.0 - kar * smoothstep(0.52, 0.30, f1.b) * uTarama;               // gölgede çapraz tarama
  vec3 V = normalize(cameraPosition - vW);
  float fr = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 3.0); r += alb * uGok * fr * 0.35;
  if (uParlak.w > 0.0) {
    vec3 H = normalize(V + uGunes); float s = pow(clamp(dot(n, H) + boz * 0.10, 0.0, 1.0), uParlak.w);
    r += uParlak.rgb * smoothstep(0.25, 0.75, s) * (0.25 + 0.75 * g2);
    vec3 R = reflect(-V, n); r += uParlak.rgb * 0.28 * smoothstep(-0.1, 0.9, R.y + boz * 0.3);
  }
  return r;
}
vec3 Sisle(vec3 r) {
  vec3 d = vW - cameraPosition; float u = length(d); vec3 V = d / u;
  float k = 1.0 - exp(-pow(u * uSis.w, 1.15)); k *= exp(-max(0.0, vW.y - 10.0) * 0.006);
  float g = pow(clamp(dot(V, uGunes), 0.0, 1.0), 5.0);
  return mix(r, mix(uSis.rgb, uSisGunes, g), clamp(k, 0.0, 1.0));
}
#ifdef ZEMIN
// Kum: izler pist boyunca akar, virajda döner. Akış koordinatı x ekseninde simetriktir, hiçbir yerde kopmaz.
vec2 akis(vec3 w) { float zz = w.z - ${O.SPG.toFixed(1)}; if (zz <= 0.0) return vec2(w.z, abs(w.x)); return vec2(${O.SPG.toFixed(1)} + atan(zz, abs(w.x)) * 20.0, length(vec2(w.x, zz))); }
// Tarak izleri: yarıştan önce kum pist boyunca taranır. Her geçiş 2,2 m enindedir; dişler 13 cm arayla ince çizgi bırakır.
// Dönen: x diş çizgisi (−1…1), y geçişler arasındaki sınır çizgisi (0…1), z geçişten geçişe ton farkı (−1…1). Uzakta, piksel izden büyüdükçe silinir.
vec3 tarak(vec2 u) {
  float y = u.y + (fir(vec2(u.x * 0.004, 0.37)).g - 0.5) * 0.9 + (fir(vec2(u.x * 0.03, 0.71)).r - 0.5) * 0.12; float fw = fwidth(y);
  float g = y / 2.2; float gq = min(fract(g), 1.0 - fract(g)) * 2.2;
  float sinir = smoothstep(0.11 + fw, 0.02, gq) * clamp(1.6 - fw / 0.5, 0.0, 1.0);
  float d = y / 0.13 + hash1(floor(g)) * 3.0; float dis = abs(fract(d) - 0.5) * 4.0 - 1.0;
  return vec3(dis * clamp(1.0 - fw / 0.04, 0.0, 1.0), sinir, (hash1(floor(g) * 3.7 + 1.3) - 0.5) * 2.0 * clamp(1.5 - fw / 1.4, 0.0, 1.0));
}
#endif
vec3 Albedo(inout vec3 n, out vec3 f1) {
  vec3 nd = normalize(vNd);
  f1 = ucYon(vDur * uFircaOlcek, nd); vec3 f2 = ucYon(vDur * uFircaOlcek * 0.19 + 0.31, nd);
  vec3 a;
  #if defined(ZEMIN)
    vec2 u = akis(vW); float uz = length(vW - cameraPosition);
    vec3 a1 = fir(u * vec2(0.05, 0.16)), a2 = fir(u * vec2(0.012, 0.055) + 0.4), a3 = fir(vW.xz * 0.055), ince = fir(u * vec2(0.16, 0.62) + 0.2);
    float yak = clamp(1.3 - uz / 70.0, 0.0, 1.0); vec4 t0 = vec4(0.0, 0.0, 0.0, 1.0);
    #ifdef IZ
    vec2 iu = (vW.xz - uIzAlan.xy) * uIzAlan.zw; t0 = texture(uIz, iu);                // yarışın bıraktığı izler: r tekerlek oluğu, a eşelenmiş kum
    #endif
    float bz = smoothstep(0.06, 0.40, t0.a + t0.r);                                   // 0: taranmış, dokunulmamış kum; 1: atların ve tekerlerin bozduğu kum
    a = uRenk; a *= 1.0 + ((a1.r - 0.5) * 0.18 + (a2.g - 0.5) * 0.22 + (a3.g - 0.5) * 0.20) * mix(0.5, 1.0, bz) + (ince.b - 0.5) * 0.14 * yak;
    #ifdef IZ
    { vec3 tr = tarak(u) * (1.0 - bz); a *= (1.0 + tr.x * 0.11 + tr.z * 0.055) * (1.0 - 0.30 * tr.y); }   // taranmış kum: diş çizgileri, geçiş sınırları, geçişten geçişe ton
    #endif
    a = mix(a, a * vec3(1.12, 0.97, 0.80), clamp((a2.r - 0.5) * 1.4, 0.0, 1.0)); a = mix(a, a * vec3(0.92, 0.96, 1.0), clamp((0.48 - a3.b) * 1.2, 0.0, 1.0));
    vec2 h = huc(u * vec2(1.15, 1.5)); float na = smoothstep(0.16, 0.10, h.x) * smoothstep(0.03, 0.09, h.x) * yak * smoothstep(0.42, 0.62, a2.b) * smoothstep(0.10, 0.45, t0.a); a *= 1.0 - 0.38 * na;
    float zs = clamp(vW.z, ${O.SPK.toFixed(1)}, ${O.SPG.toFixed(1)}); float ds = length(vec2(vW.x, vW.z - zs)) - ${O.SP.toFixed(1)};
    float dw = vW.z <= ${O.ZC.toFixed(1)} ? ${O.YAR.toFixed(1)} - abs(vW.x) : ${O.YAR.toFixed(1)} - length(vec2(vW.x, vW.z - ${O.ZC.toFixed(1)}));
    a *= mix(0.66, 1.0, smoothstep(0.0, 1.5, ds + (a1.g - 0.5) * 0.5)) * mix(0.70, 1.0, smoothstep(0.0, 1.8, dw + (a1.b - 0.5) * 0.5));
    float cz = smoothstep(0.30, 0.16, abs(vW.z - ${O.BITIS.toFixed(1)} + (a3.r - 0.5) * 0.1)) * step(${O.SP.toFixed(1)}, vW.x) * smoothstep(0.2, 0.55, ince.r + 0.2);
    a = mix(a, vec3(0.88, 0.86, 0.80), cz * 0.85);                         // bitiş çizgisi: kireç
    #ifdef IZ
    {                                                                      // yarışın bıraktığı izler
      float tx = texture(uIz, iu + vec2(0.13 * uIzAlan.z, 0.0)).r, tz = texture(uIz, iu + vec2(0.0, 0.13 * uIzAlan.w)).r;
      float kab = clamp(((tx - t0.r) * uGunes.x + (tz - t0.r) * uGunes.z) * 3.0, -1.0, 1.0);
      float oluk = smoothstep(0.10, 0.90, t0.r);
      a *= 1.0 - 0.17 * t0.a * smoothstep(0.2, 0.75, ince.r + a1.b * 0.5);       // nalların eşelediği kum: koyu, benekli
      a *= mix(vec3(1.0), vec3(0.50, 0.455, 0.41) * (1.0 + (a1.g - 0.5) * 0.3), oluk * 0.92);   // tekerlek oluğu: aynı kumun gölgede kalan dibi
      a *= 1.0 + kab * 0.42;                                                     // oluğun güneşe bakan kenarı açık, öteki gölgede
    }
    #endif
    n = normalize(n + vec3((a1.r - 0.5) * 0.22, 0.0, (ince.g - 0.5) * 0.22) * yak);
    f1 = a1; f1.r = mix(a1.r, a3.r, 0.5);
    return clamp(a, 0.0, 1.0);
  #elif defined(AT)
    // köşe rengi: r koyuluk (bacak, burun, yele), g dip gölgesi, b benek maskesi, a eğrilik (çukur < 0.5 < tümsek)
    // Kır don: koyu ağın içinde açık benekler (10 cm), sağrıya doğru koyulaşır; iri lekeler tonu oynatır. Doru ve yağızda benek yok, ton oynar.
    vec2 h = huc(vec2(vDur.z * 9.0 + vDur.x * 3.0, vDur.y * 9.0) + (f2.rg - 0.5) * 1.1);
    float ben = smoothstep(0.46, 0.10, h.x) * smoothstep(0.30, 0.62, f2.r + (f1.g - 0.5) * 0.3);            // yumuşak açık benek, öbek öbek
    float k = clamp(vC.r + (f1.r - 0.5) * 0.22 + (f2.g - 0.5) * 0.18, 0.0, 1.0);
    float ton = 1.0 + uBenek * vC.b * (ben * 0.25 - 0.08 - 0.20 * smoothstep(0.15, -0.85, vDur.z)) + (f2.b - 0.5) * 0.24 * (1.0 - 0.4 * uBenek);
    ton *= mix(0.80, 1.0, smoothstep(0.72, 1.42, vDur.y));                                                  // karın ve bacak üstü bir ton koyu
    a = mix(uRenk * ton, uRenk2, k) * mix(0.46, 1.0, vC.g) * (1.0 + (vC.a - 0.5) * 0.80);
    a = mix(a, vec3(0.020, 0.015, 0.012), smoothstep(0.45, 0.80, vC.b) * step(1.14, vDur.z) * step(1.5, vDur.y));      // göz: her donda koyu
  #else
    a = vC.rgb * uRenk;
  #endif
  #ifdef BLOK
  {
    vec2 u = vUv / uBlok.xy; float ss = floor(u.y); u.x += fract(ss * 0.5) + hash1(ss * 3.1) * 0.23 * uBlok.w; vec2 id = vec2(floor(u.x), ss); vec2 q = fract(u);
    vec2 e = min(q, 1.0 - q) * uBlok.xy; float d = min(e.x, e.y) + (f1.g - 0.5) * 0.02; float w = fwidth(vUv.y) + fwidth(vUv.x);
    float ciz = smoothstep(uBlok.z + w * 0.6, uBlok.z * 0.3, d) * clamp(1.6 - w * 7.0, 0.0, 1.0); float t = hash2(id);
    a *= (1.0 + (t - 0.5) * 0.22 * clamp(1.5 - w * 2.0, 0.0, 1.0)) * (1.0 - 0.42 * ciz);
  }
  #endif
  a *= 1.0 + (f1.r - 0.5) * uFircaGuc + (f2.g - 0.5) * uLekeGuc;
  a = mix(a, a * vec3(1.10, 0.98, 0.84), clamp((f2.r - 0.5) * 1.6 * uLekeGuc, 0.0, 1.0));
  a = mix(a, a * vec3(0.90, 0.98, 1.08), clamp((0.5 - f2.b) * 1.4 * uLekeGuc, 0.0, 1.0));
  #ifdef YAZI
  { float y = texture(uYazi, vUv).r; float y2 = texture(uYazi, vUv + vec2(0.0022, -0.0014)).r; a *= 1.0 - uYaziGuc * y + uYaziGuc * 0.7 * clamp(y2 - y, 0.0, 1.0); }
  #endif
  #ifdef KABARTMA
  { float y0 = texture(uYazi, vUv).r, y1 = texture(uYazi, vUv + vec2(0.004)).r; a *= 0.80 + 0.28 * y0 + 1.1 * (y0 - y1); }
  #endif
  #ifdef AMBLEM
  { float am = texture(uYazi, vUv).r; a = mix(a, vec3(0.82, 0.60, 0.21) * (0.8 + 0.4 * f1.r), am); }
  #endif
  #ifdef SU
  n = normalize(n + vec3(fir(vW.xz * 0.31 + uZaman * 0.03).r - 0.5, 0.0, fir(vW.zx * 0.27 - uZaman * 0.025).g - 0.5) * 0.7);
  #endif
  return clamp(a, 0.0, 1.0);
}
void main() {
  vec3 n = normalize(vN);
  #ifdef CIFT
  if (!gl_FrontFacing) n = -n;
  #endif
  vec3 f1; vec3 a = Albedo(n, f1);
  oRenk = vec4(Sisle(Aydinlat(a, n, f1)), 1.0);
  oNormal = vec4(n * 0.5 + 0.5, uCizgi);
}`;

/** Boyalı malzeme. tur: ['AT','DURUS','BLOK','YAZI','KABARTMA','AMBLEM','RUZGAR','KALABALIK','BAYRAK','ZEMIN','SU'] */
export function boya(o = {}) {
  const defines = {}; (o.tur || []).forEach(t => { defines[t] = 1; }); if (o.cift === true) defines.CIFT = 1;
  const uniforms = {
    ...G,
    uYazi: { value: o.yazi || null }, uRenk: { value: V3(...(o.renk || [1, 1, 1])) }, uRenk2: { value: V3(...(o.renk2 || [0.08, 0.07, 0.07])) }, uBenek: { value: o.benek ?? 1 },
    uBlok: { value: new THREE.Vector4(...(o.blok || [1.6, 0.7, 0.02, 1])) }, uParlak: { value: new THREE.Vector4(...(o.parlak || [0, 0, 0, 0])) },
    uFircaOlcek: { value: o.olcek ?? 0.35 }, uFircaGuc: { value: o.firca ?? 0.35 }, uLekeGuc: { value: o.leke ?? 0.35 }, uTarama: { value: o.tarama ?? 0.35 },
    uYaziGuc: { value: o.yaziGuc ?? 0.5 }, uCizgi: { value: o.cizgi ?? 1 }, uEsnek: { value: o.esnek ?? 1 },
  };
  if (o.iz) { defines.IZ = 1; uniforms.uIz = { value: o.iz.rt.texture }; uniforms.uIzAlan = { value: o.iz.alan }; }
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines, uniforms, vertexShader: VS, fragmentShader: FS, side: o.cift ? THREE.DoubleSide : THREE.FrontSide });
  m.name = o.ad || 'boya';
  return m;
}

/** Gökyüzü: sıcak, puslu sabah; fırça darbeli bulutlar. */
export function gokMalzeme() {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false,
    uniforms: { uFirca: G.uFirca, uGunes: G.uGunes, uZaman: G.uZaman, uTepe: { value: V3(1.50, 1.30, 0.96) }, uOrta: { value: V3(1.95, 1.50, 0.95) }, uUfuk: { value: V3(2.5, 1.85, 1.08) }, uGunesR: { value: V3(3.0, 2.3, 1.36) }, uBulut: { value: V3(1.35, 1.22, 1.05) } },
    vertexShader: /* glsl */`varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */`
layout(location = 0) out highp vec4 oRenk;
layout(location = 1) out highp vec4 oNormal;
uniform sampler2D uFirca; uniform vec3 uGunes; uniform float uZaman; uniform vec3 uTepe; uniform vec3 uOrta; uniform vec3 uUfuk; uniform vec3 uGunesR; uniform vec3 uBulut;
varying vec3 vD;
vec3 fir(vec2 u) { return texture(uFirca, u).rgb; }
void main() {
  vec3 d = normalize(vD); float y = max(d.y, 0.0); float s = clamp(dot(d, uGunes), 0.0, 1.0);
  vec2 u = d.xz / (y * 1.6 + 0.22);
  vec3 b1 = fir(u * 0.10 + uZaman * 0.0006), b2 = fir(u * vec2(0.23, 0.16) + 0.3 + uZaman * 0.001), b3 = fir(d.xz * 0.9 + y * 0.7);
  vec3 r = mix(uUfuk, uOrta, smoothstep(0.0, 0.20, y + (b3.r - 0.5) * 0.05)); r = mix(r, uTepe, smoothstep(0.12, 0.62, y + (b3.g - 0.5) * 0.12));
  float bl = smoothstep(0.46, 0.70, b1.g * 0.62 + b2.g * 0.38 + (b2.r - 0.5) * 0.18); float ic = smoothstep(0.50, 0.80, b1.g * 0.5 + b2.r * 0.5);
  vec3 bc = mix(mix(uOrta, uUfuk, 0.6) * 1.12, uBulut, ic * 0.75); bc += uGunesR * pow(s, 6.0) * 0.30 * (1.0 - ic * 0.6);
  r = mix(r, bc, bl * 0.80 * smoothstep(0.0, 0.10, y));
  r *= 1.0 + (b3.r - 0.5) * 0.10 + (b2.b - 0.5) * 0.07;
  r += uGunesR * (pow(s, 14.0) * 0.30 + pow(s, 220.0) * 0.7 + smoothstep(0.9988, 0.9993, s) * 1.4 * (1.0 - bl * 0.7));
  r = mix(r, uUfuk * 0.92, smoothstep(0.0, -0.05, d.y));
  oRenk = vec4(r, 1.0); oNormal = vec4(0.5, 0.5, 1.0, 0.0);
}`,
  });
}
