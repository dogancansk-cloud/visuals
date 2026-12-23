// Araçların yüzeyi: boya, cam, lastik, far, plaka… hepsi tek gölgelendirici; aracın ölçüleri değer olarak verilir (her model için ayrı derleme yok).
// Köşe başına aMat = [pürüz, metal (camda: saydamlık), yüzey kodu, hareket kodu]; örnek başına canlı değerler:
//  aDyn  = [bayraklar, tekerlek açısı, direksiyon, aracın kimliği 0-1 (−1: içi boş)]
//  aBody = [burun dalması, yana yatma, çökme, kapı açıklığı / motosiklette sürücü yok]
//  aDent, aDent2 = [darbe yeri x, z, derinlik (m), tohum]
import * as THREE from 'three';
import { nightU } from '../world/night';
import { LITE, type Mat } from './carmodel';

/** bayraklar (toplanır): fren, sol/sağ sinyal, geri vites, tepe lambası A/B, kontak kapalı (park), tabela sönük */
export const FL = { brake: 1, left: 2, right: 4, rev: 8, beaconA: 16, beaconB: 32, off: 64, dim: 128 };
/** yüzey kodları (aMat.z) */
export const Z = { none: 0, paint: 1, head: 2, tail: 3, led: 4, decal: 5, blink: 6, rev: 7, stop3: 8, drl: 9, blue: 10, red: 11, amber: 12, litDecal: 13, taxi: 14, inner: 15 };
/** hareket kodları (aMat.w): 1 yuvada kesilir, 2/3 kapı kanadı (öne/arkaya kayar), 4 motosiklet sürücüsü; −1−n dönen tekerlek; 0,05–0,25 içerideki kişi */
export const W = { cut: 1, doorF: 2, doorR: 3, rider: 4 };
export const M: Record<string, Mat> = {
  paint: [0.24, 0.55, Z.paint, 0], body: [0.24, 0.55, Z.paint, 1], glass: [0.03, 0.42, 0, 0], tint: [0.03, 0.86, 0, 0], trim: [0.62, 0, 0, 0], trimCut: [0.62, 0, 0, 1], gloss: [0.12, 0, 0, 0], chrome: [0.1, 1, 0, 0], steel: [0.34, 0.9, 0, 0], tyre: [0.88, 0, 0, 0], rim: [0.32, 0.72, 0, 0], dark: [0.92, 0, 0, 0], cloth: [0.92, 0, 0, 0], soft: [0.72, 0, 0, 0],
  lens: [0.08, 0.15, 0, 0], head: [0.06, 0.3, Z.head, 0], drl: [0.1, 0, Z.drl, 0], tail: [0.08, 0.1, Z.tail, 0], blink: [0.1, 0.1, Z.blink, 0], rev: [0.1, 0.2, Z.rev, 0], stop3: [0.1, 0.1, Z.stop3, 0], led: [0.4, 0, Z.led, 0], decal: [0.42, 0, Z.decal, 0], litDecal: [0.85, 0, Z.litDecal, 0], blue: [0.08, 0.1, Z.blue, 0], red: [0.08, 0.1, Z.red, 0], amber: [0.08, 0.1, Z.amber, 0], taxi: [0.35, 0, Z.taxi, 0], inner: [0.9, 0, Z.inner, 0], busglass: [0.03, 0.34, Z.inner, 0],
};

// ---------- yazı ve desen sayfası: plakalar, hat tabelaları, araç üstü yazılar, ızgara dokusu ----------
const AT = 1024;
/** sayfadaki yerler: [u0, v0, u1, v1] (v aşağıdan yukarı) */
export const TILE: Record<string, [number, number, number, number]> = {};
const at = (n: string, x: number, y: number, w: number, h: number) => { const e = 1.5; TILE[n] = [(x + e) / AT, 1 - (y + h - e) / AT, (x + w - e) / AT, 1 - (y + e) / AT]; };
export const SIGNS = ['28T  BEŞİKTAŞ', '99A  EYÜPSULTAN', '37E  EMİNÖNÜ', '30D  ORTAKÖY', '25E  SARIYER', '32  KARAKÖY', '61B  TAKSİM', '12A  KADIKÖY'], DOLM = ['TAKSİM', 'BEŞİKTAŞ', 'KADIKÖY', 'AKSARAY', 'TOPKAPI', 'ÜSKÜDAR', 'BAKIRKÖY', 'ŞİŞLİ'];
{ const T: [string, number, number, number, number][] = [['taksi', 0, 512, 256, 64], ['polis', 256, 512, 256, 64], ['ambulans', 512, 512, 256, 64], ['112', 768, 512, 128, 64], ['155', 896, 512, 128, 64], ['itfaiye', 0, 576, 256, 64], ['okul', 256, 576, 256, 64], ['turizm', 512, 576, 256, 64], ['110', 768, 576, 128, 64], ['belediye', 896, 576, 128, 64],
  ['tour', 0, 640, 512, 96], ['kargo', 512, 640, 256, 96], ['kurye', 768, 640, 128, 96], ['nakliyat', 896, 640, 128, 96], ['mesh', 0, 736, 128, 128], ['perf', 128, 736, 128, 128], ['check', 256, 736, 256, 64], ['chev', 256, 800, 256, 64], ['ad1', 512, 736, 512, 128], ['ad2', 0, 864, 512, 128], ['ad3', 512, 864, 512, 128]];
  for (const [n, x, y, w, h] of T) at(n, x, y, w, h); }
/** plaka ve tabela: köşede karo içi konum yazar, hangisi olduğu aracın kimliğinden seçilir (renk mavi kanalı: 0,25 plaka · 0,5 otobüs tabelası · 0,75 dolmuş tabelası) */
let atlasTex: THREE.CanvasTexture | null = null;
export function atlas(): THREE.CanvasTexture {
  if (atlasTex) return atlasTex;
  const c = document.createElement('canvas'); c.width = c.height = AT; const g = c.getContext('2d')!; g.textAlign = 'center'; g.textBaseline = 'middle';
  let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, L = 'ABCDEFGHJKLMNPRSTUVYZ', ch = () => L[Math.floor(rnd() * L.length)];
  const fit = (t: string, x: number, y: number, w: number, px: number, font: string) => { g.font = `${font} ${px}px "Arial Narrow", Arial, sans-serif`; const k = Math.min(1, w / g.measureText(t).width); g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); };
  for (let i = 0; i < 64; i++) { // plakalar 128×32
    const x = (i % 8) * 128, y = Math.floor(i / 8) * 32, city = rnd() < 0.86 ? '34' : ['41', '16', '59', '06', '35', '54'][Math.floor(rnd() * 6)], n = rnd();
    const txt = i === 0 ? '34 IST 1453' : n < 0.45 ? `${city} ${ch()}${ch()}${ch()} ${10 + Math.floor(rnd() * 89)}${rnd() < 0.5 ? Math.floor(rnd() * 10) : ''}` : n < 0.8 ? `${city} ${ch()}${ch()} ${100 + Math.floor(rnd() * 9899)}` : `${city} ${ch()} ${1000 + Math.floor(rnd() * 8999)}`;
    g.fillStyle = '#f3f3ee'; g.fillRect(x, y, 128, 32); g.fillStyle = '#1b3f9c'; g.fillRect(x + 1, y + 1, 13, 30); g.fillStyle = '#fff'; fit('TR', x + 7.5, y + 24, 11, 9, 'bold'); g.fillStyle = '#121417'; fit(txt, x + 70, y + 17, 106, 26, 'bold'); g.strokeStyle = '#17191c'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, 126, 30);
  }
  // ışıklı hat tabelaları: üst yarı otobüs (512×64, noktalı kehribar), alt yarı dolmuş (256×32)
  for (let i = 0; i < 8; i++) {
    if (i < 6) { const x = (i % 2) * 512, y = 256 + Math.floor(i / 2) * 64; g.fillStyle = '#050505'; g.fillRect(x, y, 512, 64); g.fillStyle = '#ffa21a'; fit(SIGNS[i], x + 256, y + 34, 480, 52, 'bold'); g.fillStyle = 'rgba(0,0,0,0.55)'; for (let k = 0; k < 128; k++) g.fillRect(x + k * 4 + 3, y, 1, 64); for (let k = 0; k < 16; k++) g.fillRect(x, y + k * 4 + 3, 512, 1); }
    const x = (i % 4) * 256, y = 448 + Math.floor(i / 4) * 32; g.fillStyle = '#0a0a0c'; g.fillRect(x, y, 256, 32); g.fillStyle = '#ff5a36'; fit(DOLM[i], x + 128, y + 17, 236, 27, 'bold');
  }
  const word = (n: string, bg: string | null, fg: string, t: string, px: number, font = 'bold') => { const [u0, v0, u1, v1] = TILE[n], x = u0 * AT - 1.5, y = (1 - v1) * AT - 1.5, w = (u1 - u0) * AT + 3, h = (v1 - v0) * AT + 3; if (bg) { g.fillStyle = bg; g.fillRect(x, y, w, h); } else g.clearRect(x, y, w, h); g.fillStyle = fg; fit(t, x + w / 2, y + h / 2 + px * 0.05, w * 0.92, px, font); return [x, y, w, h]; };
  word('taksi', '#fff6d8', '#16181b', 'TAKSİ', 54); word('polis', null, '#ffffff', 'POLİS', 58); word('ambulans', null, '#c5161c', 'AMBULANS', 50); word('112', null, '#c5161c', '112', 60); word('155', null, '#ffffff', '155', 60); word('itfaiye', null, '#ffffff', 'İTFAİYE', 54); word('okul', '#f5c400', '#17181a', 'OKUL TAŞITI', 46); word('turizm', null, '#1f4e8c', 'TURİZM', 52); word('110', null, '#ffffff', '110', 60); word('belediye', null, '#f0f5f0', 'BELEDİYE', 40);
  word('tour', null, '#ffffff', 'İSTANBUL CITY TOUR', 74, 'italic bold'); word('kargo', null, '#ffffff', 'HIZLI KARGO', 62, 'italic bold'); word('kurye', null, '#ffffff', 'KURYE', 58, 'italic bold'); word('nakliyat', null, '#2a4c86', 'NAKLİYAT', 50);
  { const [x, y, w, h] = word('mesh', '#060607', '#000', '', 1); g.strokeStyle = '#3a3c40'; g.lineWidth = 2.2; const s = 9; for (let j = -1; j < h / (s * 1.5) + 1; j++) for (let i = -1; i < w / (s * 1.732) + 1; i++) { const cx = x + (i + (j % 2 ? 0.5 : 0)) * s * 1.732, cy = y + j * s * 1.5; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + 0.5236; g.lineTo(cx + Math.cos(a) * s * 0.92, cy + Math.sin(a) * s * 0.92); } g.closePath(); g.stroke(); g.restore(); } }
  { const [x, y, w, h] = word('perf', '#8d9094', '#000', '', 1); g.fillStyle = '#26282b'; for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(x + (i + 0.5 + (j % 2) * 0.5) * (w / 12), y + (j + 0.5) * (h / 12), 3, 0, 7); g.fill(); } }
  { const [x, y, w, h] = word('check', '#f2c200', '#000', '', 1); g.fillStyle = '#141414'; for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) if ((i + j) % 2) g.fillRect(x + i * w / 8, y + j * h / 2, w / 8, h / 2); }
  { const [x, y, w, h] = word('chev', '#e8e33a', '#000', '', 1); g.fillStyle = '#c5161c'; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = -2; i < 8; i++) { g.beginPath(); g.moveTo(x + i * 44, y + h); g.lineTo(x + i * 44 + 64, y); g.lineTo(x + i * 44 + 86, y); g.lineTo(x + i * 44 + 22, y + h); g.fill(); } g.restore(); }
  // otobüs yan reklamları (uydurma markalar)
  const ad = (n: string, a: string, b: string, t1: string, t2: string, fg = '#fff') => { const [x, y, w, h] = word(n, a, '#000', '', 1), gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = fg; fit(t1, x + w * 0.4, y + h * 0.4, w * 0.72, 58, 'bold'); fit(t2, x + w * 0.4, y + h * 0.78, w * 0.72, 26, 'normal'); g.beginPath(); g.arc(x + w * 0.88, y + h * 0.5, h * 0.34, 0, 7); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill(); g.fillStyle = b; g.beginPath(); g.arc(x + w * 0.88, y + h * 0.5, h * 0.2, 0, 7); g.fill(); };
  ad('ad1', '#0f5a4a', '#0a2f45', 'BOĞAZ KAHVE', 'güne İstanbul gibi başla'); ad('ad2', '#8c1f2f', '#3a0f2a', 'GALATA TİYATROSU', 'yeni sezon başladı'); ad('ad3', '#1c3f86', '#1d7fb0', 'HALİÇ MARKET', 'her gün taze, her gün yakın');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; atlasTex = t; return t;
}

/** ortak canlı değerler: ıslaklık ve zaman (ana döngü doldurur) */
export const carU = { uWet: { value: 0 }, uTime: { value: 0 } };
/** aracın ölçüleri: dingil yerleri, tekerlek ve yuva yarıçapı, yuvanın oyulduğu genişlik, direksiyonda dönme ekseni; yarı boy, yarı en */
export interface Dim { z: number[]; r: number; arch: number; x: number; pivot?: number; hl: number; hw: number }
export function dimUniforms(d: Dim) {
  return { uAx: { value: new THREE.Vector4(d.z[0] ?? -999, d.z[1] ?? -999, d.z[2] ?? -999, d.z.length) }, uAx2: { value: new THREE.Vector4(d.r, d.arch, d.x, d.pivot ?? d.x + 0.24) }, uDim: { value: new THREE.Vector2(d.hl, d.hw) } };
}
export interface CarMatOpts { glass?: boolean; solid?: boolean; drops?: boolean; rain?: boolean }
const VHEAD = `
attribute vec4 aMat; varying vec4 vMat; varying vec3 vObj; varying vec4 vFlg; varying vec4 vX; varying vec2 vDuv;
uniform vec4 uAx; uniform vec4 uAx2; uniform vec2 uDim;
#ifdef USE_INSTANCING
attribute vec4 aDyn; attribute vec4 aBody; attribute vec4 aDent; attribute vec4 aDent2;
#else
uniform vec4 aDyn; uniform vec4 aBody; attribute vec2 aHero; /* köşe başına hasar, ön cam işareti */ varying float vWs;
#endif
float bit(float f, float k){ return mod(floor(f / k), 2.0); }
float wzA(int i){ return i == 0 ? uAx.x : i == 1 ? uAx.y : uAx.z; }
float vh(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
vec3 wheelTurn(vec3 v, bool dir){ int wi = int(-aMat.w - 0.5); vec3 c = dir ? vec3(0.0) : vec3(0.0, uAx2.x, wzA(wi)); v -= c;
  float s = sin(aDyn.y), k = cos(aDyn.y); v.yz = vec2(v.y * k - v.z * s, v.y * s + v.z * k);
  if (wi == 0 && aDyn.z != 0.0) { float px = dir ? 0.0 : (abs(position.x) < 0.2 ? 0.0 : sign(position.x) * uAx2.w); float a = -aDyn.z; s = sin(a); k = cos(a); v.x -= px; v.xz = vec2(v.x * k + v.z * s, -v.x * s + v.z * k); v.x += px; }
  return v + c; }
vec3 sway(vec3 v){ return vec3(v.x - aBody.y * v.y, v.y + aBody.y * v.x - aBody.x * v.z, v.z + aBody.x * v.y); }
#ifdef USE_INSTANCING
/* darbe: temas yerinin çevresindeki köşeler içeri göçer, kıvrılır */
vec3 crush(vec3 p, vec4 d, inout float amt){ if (d.z < 0.004) return p; vec2 e = p.xz - d.xy; float R = 0.42 + d.z * 3.4, k = 1.0 - dot(e, e) / (R * R); if (k <= 0.0) return p; k *= k;
  vec2 q = d.xy / uDim.yx, n = sign(q) * pow(abs(q), vec2(6.0)); n = -n / max(1e-4, length(n)); float w = 0.92 + 0.22 * sin(p.x * 8.0 + d.w) * cos(p.y * 9.0 + p.z * 7.0 + d.w), hi = smoothstep(0.95, 1.3, p.y); float sink = aMat.w > 0.5 && aMat.w < 1.5 ? 0.028 * min(1.0, d.z * 9.0) * k * (1.0 - smoothstep(0.7, 0.9, p.y)) : 0.0; /* gövde sacı, üstündeki far ve ızgaradan biraz daha içeride kalır */
  p.xz += n * (d.z * k * w * (1.0 - 0.6 * hi) + sink); p.y += d.z * k * (0.25 + 0.75 * sin(p.x * 6.0 + p.z * 11.0 + d.w)) * 0.42 * smoothstep(0.55, 0.9, p.y) * (1.0 - hi); amt = max(amt, k * min(1.0, d.z * 7.0)); return p; }
#endif
`;
const VBEGIN = `#include <begin_vertex>
  vFlg = vec4(bit(aDyn.x, 1.0), bit(aDyn.x, position.x > 0.0 ? 2.0 : 4.0), bit(aDyn.x, 8.0), bit(aDyn.x, 16.0) + 2.0 * bit(aDyn.x, 32.0)); vX = vec4(bit(aDyn.x, 64.0), bit(aDyn.x, 128.0), 0.0, aDyn.w); vObj = position; vMat = aMat; vDuv = color.rg;
  if ((aMat.z > 4.5 && aMat.z < 5.5 || aMat.z > 12.5 && aMat.z < 13.5) && color.b > 0.1) { float id = abs(aDyn.w); if (color.b < 0.4) { float k = id == 0.0 ? 0.0 : 1.0 + floor(fract(id * 5.31) * 63.0); vDuv = vec2((mod(k, 8.0) + color.r) / 8.0, 1.0 - (floor(k / 8.0) + 1.0 - color.g) / 32.0); } else if (color.b < 0.6) { float k = floor(fract(id * 3.7) * 6.0); vDuv = vec2((mod(k, 2.0) + color.r) * 0.5, 0.75 - (floor(k / 2.0) + 1.0 - color.g) / 16.0); } else { float k = floor(fract(id * 3.7) * 8.0); vDuv = vec2((mod(k, 4.0) + color.r) * 0.25, 0.5625 - (floor(k / 4.0) + 1.0 - color.g) / 32.0); } }
  if (aMat.w < -0.5) transformed = wheelTurn(transformed, false);
  else {
    if (aMat.w > 0.02 && aMat.w < 0.3) { float pk = floor(aMat.w * 20.0 + 0.5), who = pk < 3.5 ? floor(aDyn.w * 3.0) + 1.0 : 4.0 + floor(fract(aDyn.w * 7.3) * 5.0); if (pk != who || aDyn.w < 0.0) transformed = vec3(0.0, 0.5, 0.0); }
    else if (aMat.w > 1.5) { if (aMat.w < 3.5) { transformed.z += (aMat.w < 2.5 ? 0.53 : -0.53) * aBody.w; transformed.x += sign(position.x) * 0.055 * min(1.0, aBody.w * 5.0); } else if (aBody.w > 0.5) transformed = vec3(0.0, 0.5, 0.0); }
#ifdef USE_INSTANCING
    float cr = 0.0; transformed = crush(transformed, aDent, cr); transformed = crush(transformed, aDent2, cr); vX.z = cr;
#else
    vX.z = aHero.x; vWs = aHero.y;
#endif
    transformed = sway(transformed); transformed.y += aBody.z;
  }`;
const FHEAD = `
varying vec4 vMat; varying vec3 vObj; varying vec4 vFlg; varying vec4 vX; varying vec2 vDuv; uniform float uNight; uniform float uWet; uniform float uTime; uniform sampler2D uAtlas; uniform vec4 uAx; uniform vec4 uAx2;
#ifdef HERO
uniform float uDirt; uniform vec4 uWp; varying float vWs;
#endif
float ch(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float cn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(ch(i), ch(i + vec2(1, 0)), f.x), mix(ch(i + vec2(0, 1)), ch(i + vec2(1, 1)), f.x), f.y); }
/* kırık cam: çatlak ağı */
float crack(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9.0, b = 9.0; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)); vec2 o = vec2(ch(i + g), ch(i + g + 17.0)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return 1.0 - smoothstep(0.02, 0.11, b - a); }
`;
/** sokağın yansıması: gökyüzü yansıması yalnız gökten gelir; ufkun altı yol, biraz üstü bina cepheleri olmalı */
const STREET = `#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  { vec3 rw = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); float az = atan(rw.x, rw.z) * 3.2 + (vWX.x + vWX.y) * 0.045, top = 0.2 + 0.26 * cn(vec2(floor(az * 1.7), 3.0)), soft = 0.02 + 0.5 * material.roughness;
    vec3 nw = inverseTransformDirection(normal, viewMatrix); float sideK = 1.0 - smoothstep(0.1, 0.75, nw.y); iblIrradiance *= mix(1.0, mix(0.42, 1.0, smoothstep(0.05, 1.25, vObj.y)), sideK); /* yan yüzlerin altı yola yakın: daha az gök görür */
    vec3 amb = iblIrradiance * 0.3183; float win = step(0.5, fract(az * 3.0));
    vec3 wall = amb * mix(vec3(1.05, 0.95, 0.82), vec3(0.6, 0.6, 0.6), cn(vec2(floor(az * 1.7), 9.0))) * (1.0 - 0.3 * win * (1.0 - smoothstep(0.1, 0.4, material.roughness))) * (0.75 + 0.5 * cn(vec2(az * 0.6, 1.0)));
    vec3 road = amb * vec3(0.26, 0.26, 0.27); float b = 1.0 - smoothstep(top - soft, top + soft, rw.y); vec3 st = mix(wall, road, 1.0 - smoothstep(-soft, soft, rw.y));
    radiance = mix(radiance, st, b * 0.92);
  #ifdef USE_CLEARCOAT
    clearcoatRadiance = mix(clearcoatRadiance * 1.25, st * 1.35, b * 0.92);
  #endif
  }
#endif`;
/** tek araçta (oyuncu) canlı değerler; uWp: silecek evresi (0-2), çalışıyor mu, yağmur, ortam parlaklığı */
export interface Live { aDyn: { value: THREE.Vector4 }; aBody: { value: THREE.Vector4 }; uDirt: { value: number }; uWp: { value: THREE.Vector4 } }
/** araç malzemesine ortak davranışı ekler */
export function carPatch<T extends THREE.MeshStandardMaterial>(m: T, d: Dim, o: CarMatOpts = {}, inst = true): T & { live: Live } {
  m.side = THREE.DoubleSide; m.shadowSide = THREE.DoubleSide;
  const U = dimUniforms(d), live: Live = { aDyn: { value: new THREE.Vector4(0, 0, 0, 0.3) }, aBody: { value: new THREE.Vector4() }, uDirt: { value: 0.1 }, uWp: { value: new THREE.Vector4(0, 0, 0, 1) } }; if (!inst) m.defines = { ...m.defines, HERO: '' };
  const lite = LITE.on, solid = o.solid || (lite && !o.glass), key = `car3|${o.glass ? 'g' : ''}${solid ? 's' : ''}${o.drops ? 'd' : ''}${o.rain ? 'r' : ''}${lite ? 'l' : ''}${m.type}`;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, { uNight: nightU, uWet: carU.uWet, uTime: carU.uTime, uAtlas: { value: atlas() } }); if (!inst) Object.assign(sh.uniforms, live);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWX;' + VHEAD)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n if (aMat.w < -0.5) objectNormal = wheelTurn(objectNormal, true); else objectNormal = sway(objectNormal);')
      .replace('#include <begin_vertex>', VBEGIN)
      .replace('#include <color_vertex>', 'vColor = color;\n#ifdef USE_INSTANCING_COLOR\n vColor *= mix(vec3(1.0), instanceColor.xyz, aMat.z > 0.5 && aMat.z < 1.5 ? 1.0 : 0.0);\n#endif\n if (aMat.w > 3.5 && aMat.z < 0.5 && aMat.x > 0.5 && position.y > 0.82 && max(color.r, color.b) < 0.06) { float jk = fract(abs(aDyn.w) * 9.7); vColor = jk < 0.3 ? vColor : jk < 0.5 ? vec3(0.03, 0.05, 0.1) : jk < 0.65 ? vec3(0.16, 0.02, 0.02) : jk < 0.8 ? vec3(0.09, 0.1, 0.05) : vec3(0.17, 0.17, 0.18); }')
      .replace('#include <project_vertex>', '#include <project_vertex>\n { vec4 wq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq;\n#endif\n vWX = (modelMatrix * wq).xz; }');
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWX;' + FHEAD);
    f = f.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (vMat.w > 0.5 && vMat.w < 1.5 && abs(vObj.x) > uAx2.z) { float a2 = uAx2.y * uAx2.y; vec2 dA = vec2(vObj.z - uAx.x, vObj.y - uAx2.x); if (dot(dA, dA) < a2) discard; dA.x = vObj.z - uAx.y; if (dot(dA, dA) < a2) discard; dA.x = vObj.z - uAx.z; if (dot(dA, dA) < a2) discard; }`);
    f = f.replace('#include <color_fragment>', `#include <color_fragment>
      bool isGlass = vMat.x < 0.045, isPaint = vMat.z > 0.5 && vMat.z < 1.5; float hurt = vX.z, broke = 0.0, dirt = 0.0, lampOff = smoothstep(0.3, 0.45, hurt), rough = vMat.x, metal = isGlass ? 0.0 : vMat.y; vec3 glow = vec3(0.0); float code = vMat.z;
      if (code > 4.5 && code < 5.5 || code > 12.5 && code < 13.5) { vec4 tx = texture2D(uAtlas, vDuv); if (tx.a < 0.5) discard; diffuseColor.rgb = tx.rgb; if (code > 12.0) diffuseColor.rgb *= 0.35; if (code > 12.0) glow = tx.rgb * (0.9 + 1.4 * uNight) * (1.0 - vX.x) * (1.0 - 0.9 * vX.y); }
      if (isPaint) {
        /* sokağın tozu: alt kısımda ve tekerleklerin ardında; her araçta farklı */
        #ifdef HERO
        float dk = uDirt;
        #else
        float dk = fract(abs(vX.w) * 17.31); dk = 0.12 + 0.88 * dk * dk;
        #endif
        float low = 1.0 - smoothstep(0.25, 0.85, vObj.y); dirt = dk * low * (0.35 + 0.65 * cn(vObj.zy * vec2(7.0, 11.0) + vObj.x * 3.0)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.175, 0.14), dirt * 0.62 * (1.0 - 0.5 * uWet)); rough = mix(rough, 0.75, dirt * 0.8 * (1.0 - uWet)); metal *= 1.0 - dirt;
        if (hurt > 0.02) { vec2 sq = vec2(vObj.z + vObj.x * 0.8, vObj.y); float lo = cn(sq * vec2(5.0, 9.0) + 2.0), fine = cn(sq * vec2(7.0, 85.0)) * 0.6 + cn(sq * vec2(19.0, 190.0)) * 0.4; /* boya sürtünme yönünde çizgi çizgi kalkar: önce astar, sonra çıplak sac */
          float sc = smoothstep(0.6, 0.74, hurt * (0.3 + 0.5 * lo + 0.62 * fine)), bare = smoothstep(0.5, 0.75, fine * lo * 1.7); diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - 0.3 * hurt), mix(vec3(0.075, 0.073, 0.07), vec3(0.2, 0.2, 0.21), bare), sc * 0.92); rough = mix(rough, mix(0.7, 0.4, bare), max(sc, hurt * 0.35)); metal = mix(metal, 0.55 * bare, sc); }
      }
      if (isGlass) {
        if (hurt > 0.12) { float c = crack(vObj.zy * 13.0 + vObj.x * 11.0); broke = smoothstep(0.12, 0.4, hurt) * (0.25 + 0.75 * c); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.68, 0.68), broke); rough = mix(rough, 0.5, broke); }
        diffuseColor.a = ${solid ? '1.0' : o.glass ? 'mix(vMat.y, 0.9, broke)' : 'vMat.y > 0.6 ? 0.95 : 0.7'};
      }
      if (!gl_FrontFacing) diffuseColor.rgb = isGlass ? vec3(0.02) : vObj.y > 1.0 ? vec3(0.09, 0.088, 0.083) : vec3(0.022, 0.022, 0.024);
      { float N = step(0.3, uNight), on = (1.0 - lampOff) * (1.0 - vX.x), bl = mod(vFlg.w, 2.0), rd = step(1.5, vFlg.w);
        if (code > 1.5 && code < 2.5) glow = vec3(1.0, 0.95, 0.84) * (0.06 + 6.0 * N) * on; else if (code > 2.5 && code < 3.5) glow = vec3(1.0, 0.05, 0.025) * (0.05 + 1.3 * N + 4.5 * vFlg.x) * on; else if (code > 3.5 && code < 4.5) glow = vec3(1.0, 0.42, 0.05) * (1.1 + 1.2 * N) * on;
        else if (code > 5.5 && code < 6.5) glow = vec3(1.0, 0.36, 0.02) * 5.0 * vFlg.y * (1.0 - lampOff); else if (code > 6.5 && code < 7.5) glow = vec3(1.0, 0.97, 0.92) * 3.2 * vFlg.z * on; else if (code > 7.5 && code < 8.5) glow = vec3(1.0, 0.05, 0.025) * 4.5 * vFlg.x * on; else if (code > 8.5 && code < 9.5) glow = vec3(0.9, 0.95, 1.0) * (1.5 + 1.4 * N) * on;
        else if (code > 9.5 && code < 10.5) glow = vec3(0.08, 0.28, 1.0) * (0.05 + 7.0 * bl); else if (code > 10.5 && code < 11.5) glow = vec3(1.0, 0.06, 0.04) * (0.05 + 7.0 * rd); else if (code > 11.5 && code < 12.5) glow = vec3(1.0, 0.5, 0.05) * (0.05 + 6.0 * bl); else if (code > 14.5) glow = (isGlass ? (diffuseColor.a > 0.99 ? vec3(0.5, 0.42, 0.3) : vec3(0.0)) : diffuseColor.rgb * 1.7) * N * (1.0 - vX.x); else if (code > 13.5) glow = diffuseColor.rgb * (0.15 + 1.7 * N) * (1.0 - vX.y) * on;
        ${solid && !o.glass ? 'if (isGlass && gl_FrontFacing) { float gh = smoothstep(uAx2.x * 2.4, uAx2.x * 4.6, vObj.y); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.045, 0.05, 0.055), vec3(0.2, 0.225, 0.25), gh * gh), 1.0 - broke); metal = 0.6; } /* sade cam: üstü gökyüzünü yansıtır */' : ''}
        if (code > 1.5 && (code < 4.5 || code > 5.5 && code < 12.5) && lampOff > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02), lampOff); }`);
    f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = gl_FrontFacing ? rough : 0.9;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = gl_FrontFacing ? metal : 0.0;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if (hurt > 0.03 && !isGlass) { vec3 fdx = dFdx(vViewPosition), fdy = dFdy(vViewPosition); vec3 fn = normalize(cross(fdx, fdy)); normal = normalize(mix(normal, fn, min(0.85, hurt * 1.4))); }
      ${o.drops ? `if (uWet > 0.15 && (isPaint || isGlass) && gl_FrontFacing) { /* yağmur damlaları */
        vec3 an = abs(vObj); vec2 dq = (abs(normal.y) > 0.55 ? vObj.xz : abs(vObj.x) > 0.6 ? vObj.zy : vObj.xy) * 46.0, di = floor(dq), df = fract(dq) - 0.5; float fw = length(fwidth(dq)); vec2 dc = (vec2(ch(di), ch(di + 7.0)) - 0.5) * 0.6, dd = df - dc; float dr = 0.1 + 0.26 * ch(di + 3.0), dl = length(dd);
        if (dl < dr && fw < 0.42) { vec2 g = dd / dr; normal = normalize(normal + vec3(g.x, g.y, 0.0) * 0.75 * (1.0 - fw * 2.3) * min(1.0, uWet * 1.4)); } }` : ''}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += glow;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\n material.clearcoat *= isPaint && gl_FrontFacing ? 1.0 - max(dirt, min(1.0, hurt * 1.5)) : 0.0;\n#endif')
      .replace('#include <lights_fragment_maps>', STREET);
    if (o.glass) f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n if (!gl_FrontFacing) gl_FragColor = vec4(gl_FragColor.rgb * broke * 0.5, broke * 0.5);' + (o.rain ? RAIN : ''));
    sh.fragmentShader = f;
  };
  m.customProgramCacheKey = () => key + (inst ? 'i' : '');
  return Object.assign(m, { live });
}
/** camda yağmur: damlalar birikir, ön camda silecek geçtikçe temizlenir (sürücü gözünden de görünür) */
const RAIN = `
 if (uWp.z > 0.02) { bool ws = vWs > 0.5; vec2 q = ws ? vec2(vObj.x, (1.2 - vObj.z) * 1.12) : abs(vObj.x) > 0.55 ? vObj.zy : vObj.xy; float amt = uWp.z;
  if (ws && uWp.y > 0.5) for (int i = 0; i < 2; i++) { vec2 e = q - vec2(i == 0 ? 0.6 : -0.06, 0.03); float r = length(e), th = (atan(e.y, -e.x) - 0.06) / 1.62; if (r > 0.1 && r < 0.62 && th > 0.0 && th < 1.0) { float u = acos(1.0 - 2.0 * th) * 0.31831, a = uWp.x - (2.0 - u); if (a < 0.0) a = uWp.x - u; if (a < 0.0) a = uWp.x + u; amt = min(amt, uWp.z * a * 0.3); } }
  float al = 0.0; vec3 co = vec3(0.0); for (int l = 0; l < 2; l++) { float sc = l == 0 ? 46.0 : 90.0; vec2 p = q * sc + float(l) * 7.3, id = floor(p); float t0 = floor(uTime * 0.7 + ch(id + 5.0) * 9.0); float h = ch(id + t0 * 3.7); if (h > amt * (l == 0 ? 0.2 : 0.4)) continue; vec2 c = (vec2(ch(id + 1.7 + t0), ch(id + 9.1 + t0)) - 0.5) * 0.5, d = fract(p) - 0.5 - c; float rr = 0.14 + 0.2 * ch(id + 3.3), dl = length(d) / rr; if (dl > 1.0) continue; float k = 1.0 - smoothstep(0.75, 1.0, dl); al = max(al, k * 0.4); co = mix(vec3(0.16, 0.18, 0.2), vec3(0.85, 0.9, 0.95), smoothstep(-0.7, 0.8, -d.y / rr)) * uWp.w; }
  gl_FragColor = vec4(gl_FragColor.rgb * (1.0 - al) + co * al, gl_FragColor.a * (1.0 - al) + al); }`;
/** trafik aracı malzemesi. best: yakındaki araçta boyanın üstünde cila katı */
export function bodyMaterial(d: Dim, best = false, inst = true, solid = false) {
  return carPatch(best ? new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.04 }) : new THREE.MeshStandardMaterial({ vertexColors: true, alphaToCoverage: !solid && !LITE.on && inst }), d, { solid, drops: best && !LITE.on }, inst);
}
/** gerçekten saydam cam (yakındaki araçlar) */
export function paneMaterial(d: Dim, inst = true, rain = false) {
  return carPatch(new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1.1, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false }), d, { glass: true, drops: !LITE.on, rain }, inst);
}
