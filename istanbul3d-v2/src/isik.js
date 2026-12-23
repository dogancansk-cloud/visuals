// Günün saati: güneşin yeri, ışık, gök, pus ve gece aydınlatması tek bir saatten hesaplanır.
//  - Güneşin yolu İstanbul enleminde (41°) bir eylül sonu gününe göredir: doğuş ≈ 06:50, batış ≈ 19:05. 15:30, haritanın açılış ışığıdır.
//  - Renkler güneşin yüksekliğine bağlı duraklardan (DURAK) ara değerle bulunur; son durak (38°) gündüz görünümüdür.
//  - Gece: uGece 0 → 1. Pencereler (src/cephe.js), anıtlar ve yollar (geceli) kendiliğinden yanar; ayrı ışık kaynağı yoktur, telefona ek yük binmez.
import { ISIK } from './atmosfer.js?v=20261223d';
const RAD = Math.PI / 180, FI = 41.02 * RAD, DEKL = 2.4 * RAD, OGLE = 12.95;
export const SAAT0 = 15.5, SAAT_MIN = 5, SAAT_MAX = 24;

// güneş yönü (x doğu, z güney, y yukarı) ve yüksekliği (derece)
export function gunes(saat) {
  const H = (saat - OGLE) * 15 * RAD, sy = Math.sin(FI) * Math.sin(DEKL) + Math.cos(FI) * Math.cos(DEKL) * Math.cos(H);
  const bati = Math.cos(DEKL) * Math.sin(H), guney = Math.sin(FI) * Math.cos(DEKL) * Math.cos(H) - Math.cos(FI) * Math.sin(DEKL);
  return { x: -bati, y: sy, z: guney, alt: Math.asin(sy) / RAD };
}
const h2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
// alt: güneş yüksekliği (°); ufuk/orta/tepe: gök (ekran uzayı); gI, gC: güneş; kI, kU, kA: gök ışığı (şiddet, üst, alt); d: dolgu; ay: ay ışığı
const DURAK = [
  { alt: -16, ufuk: [0.205, 0.180, 0.215], orta: [0.075, 0.092, 0.165], tepe: [0.024, 0.036, 0.085], glow: [0, 0, 0], glow2: [0, 0, 0], bulut: [0.105, 0.112, 0.165], disk: [0, 0, 0], gI: 0, gC: '#ff8a48', kI: 0.62, kU: '#6f7fae', kA: '#7a5a42', d: 0.05, ay: 0.80, gece: 1 },
  { alt: -8, ufuk: [0.235, 0.225, 0.330], orta: [0.130, 0.175, 0.340], tepe: [0.050, 0.085, 0.220], glow: [0.2, 0.08, 0.02], glow2: [0.16, 0.05, 0.0], bulut: [0.18, 0.18, 0.27], disk: [0, 0, 0], gI: 0, gC: '#ff8a48', kI: 0.66, kU: '#7688bd', kA: '#74574a', d: 0.07, ay: 0.42, gece: 0.92 },
  { alt: -3, ufuk: [0.560, 0.450, 0.500], orta: [0.370, 0.400, 0.580], tepe: [0.140, 0.215, 0.440], glow: [0.9, 0.40, 0.12], glow2: [0.36, 0.11, -0.05], bulut: [0.62, 0.43, 0.47], disk: [0, 0, 0], gI: 0, gC: '#ff8a48', kI: 0.80, kU: '#8c9bd2', kA: '#75605a', d: 0.10, ay: 0, gece: 0.5 },
  { alt: 1.2, ufuk: [0.850, 0.650, 0.540], orta: [0.610, 0.590, 0.670], tepe: [0.230, 0.350, 0.600], glow: [1.75, 0.72, 0.20], glow2: [0.24, 0.07, -0.07], bulut: [0.97, 0.70, 0.56], disk: [0.95, 0.62, 0.28], gI: 1.75, gC: '#ff9a55', kI: 0.90, kU: '#b3bae4', kA: '#8f7867', d: 0.16, ay: 0, gece: 0.10 },
  { alt: 8, ufuk: [0.880, 0.800, 0.730], orta: [0.610, 0.700, 0.810], tepe: [0.240, 0.430, 0.710], glow: [1.5, 0.95, 0.45], glow2: [0.10, 0.04, -0.02], bulut: [1.0, 0.88, 0.76], disk: [1.0, 0.86, 0.60], gI: 2.55, gC: '#ffc68a', kI: 0.96, kU: '#c0ceef', kA: '#9c8872', d: 0.20, ay: 0, gece: 0 },
  { alt: 20, ufuk: [0.830, 0.845, 0.870], orta: [0.530, 0.705, 0.890], tepe: [0.215, 0.445, 0.780], glow: [1.15, 0.88, 0.56], glow2: [0, 0, 0], bulut: [0.98, 0.955, 0.93], disk: [1.0, 0.94, 0.80], gI: 2.75, gC: '#ffe3bd', kI: 1.0, kU: '#bfd4fa', kA: '#a19078', d: 0.22, ay: 0, gece: 0 },
  { alt: 37, ufuk: [0.800, 0.855, 0.910], orta: [0.500, 0.710, 0.920], tepe: [0.210, 0.450, 0.800], glow: [1.0, 0.84, 0.60], glow2: [0, 0, 0], bulut: [0.97, 0.975, 0.98], disk: [1.0, 0.96, 0.86], gI: 2.75, gC: '#fff1dc', kI: 1.05, kU: '#bfd6ff', kA: '#a39680', d: 0.22, ay: 0, gece: 0 },
].map((k) => ({ ...k, gC: h2(k.gC), kU: h2(k.kU), kA: h2(k.kA) }));
function durak(alt) {
  if (alt <= DURAK[0].alt) return DURAK[0]; const n = DURAK.length; if (alt >= DURAK[n - 1].alt) return DURAK[n - 1];
  let i = 0; while (DURAK[i + 1].alt < alt) i++; const a = DURAK[i], b = DURAK[i + 1], t = (alt - a.alt) / (b.alt - a.alt), m = {};
  for (const k in a) m[k] = Array.isArray(a[k]) ? a[k].map((v, j) => v + (b[k][j] - v) * t) : a[k] + (b[k] - a[k]) * t;
  return m;
}
// ışığı yanan pencere oranı: akşam artar, gece yarısına doğru azalır, sabaha karşı çok az
const YANAN = [[5, 0.10], [6.5, 0.20], [7.5, 0.10], [17.5, 0.16], [19, 0.40], [20.5, 0.52], [22, 0.46], [23, 0.32], [24, 0.20]];
const yanan = (s) => { for (let i = 0; i < YANAN.length - 1; i++) if (s <= YANAN[i + 1][0]) { const [a, u] = YANAN[i], [b, v] = YANAN[i + 1]; return u + (v - u) * Math.max(0, (s - a) / (b - a)); } return 0.2; };

// saati uygular. L: { sun, hemi, fill, scene, YON (THREE.Vector3; gölge ve ışık yönü), kat: { sun, hemi, fill } (adres satırı çarpanları) }
export function saatKur(THREE, L, saat) {
  const g = gunes(saat), d = durak(g.alt), set = (u, v) => u.value.set(v), S = THREE.SRGBColorSpace;
  const aydinlik = g.alt > -1.2;                                     // ışık güneşten mi, aydan mı gelir (ikisinin arasında şiddet sıfırdır)
  if (aydinlik) { const a = Math.max(g.alt, 3) * RAD, r = Math.hypot(g.x, g.z) || 1; L.YON.set((g.x / r) * Math.cos(a), Math.sin(a), (g.z / r) * Math.cos(a)); } else L.YON.set(ISIK.uAy.value[0], ISIK.uAy.value[1], ISIK.uAy.value[2]).normalize();
  set(ISIK.uGunes, [g.x, g.y, g.z]); set(ISIK.uYon, [L.YON.x, L.YON.y, L.YON.z]);
  for (const [u, k] of [['uUfuk', 'ufuk'], ['uOrta', 'orta'], ['uTepe', 'tepe'], ['uGlow', 'glow'], ['uGlow2', 'glow2'], ['uBulut', 'bulut'], ['uDisk', 'disk']]) set(ISIK[u], d[k]);
  const gI = aydinlik ? d.gI * Math.min(1, Math.max(0, (g.alt + 1.2) / 2.4)) : d.ay, k = gI / 2.75;
  set(ISIK.uYonR, aydinlik ? [k * (1.0 + 0.5 * (1 - d.gC[1])), k * (0.93 - 0.55 * (0.945 - d.gC[1])), k * (0.80 - 0.7 * (0.863 - d.gC[2]))] : [0.20 * d.ay, 0.25 * d.ay, 0.34 * d.ay]);
  ISIK.uGece.value = d.gece; ISIK.uLit.value = yanan(saat);
  L.sun.intensity = gI * L.kat.sun; if (aydinlik) L.sun.color.setRGB(...d.gC, S); else L.sun.color.set('#a9c2ff');
  L.hemi.intensity = d.kI * L.kat.hemi; L.hemi.color.setRGB(...d.kU, S); L.hemi.groundColor.setRGB(...d.kA, S);
  L.fill.intensity = d.d * L.kat.fill; L.fill.position.set(-L.YON.x, 0.38, -L.YON.z);
  L.scene.fog.color.setRGB(...d.ufuk, S); L.scene.background.setRGB(...d.ufuk, S);
  if (L.etek) { const e = Math.min(1, 0.10 + 0.38 * d.kI * (1 - 0.8 * d.gece) + 0.2 * (aydinlik ? gI : 0)); L.etek.color.setRGB(e, e, e); }      // harita eteği ışıktan etkilenmeyen malzemedir: elle karartılır
  return { alt: g.alt, gece: d.gece };
}

// Gece aydınlatması: malzemenin kendi rengi, ışık rengiyle çarpılıp eklenir. Dik yüzler (cephe, minare) çok, yatay yüzler az aydınlanır.
//   tip 'anit': projektörle aydınlatılmış yapı; 'yol': sokak lambası öbekleri; 'uzak': uzaktaki sıradan binalarda pencere noktaları
export function geceli(m, tip, { k = 1, c = [1.0, 0.64, 0.34] } = {}) {
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey === THREE_KEY(m) ? '' : m.customProgramCacheKey.call(m), C = `vec3( ${c.map((v) => v.toFixed(3)).join(', ')} )`;
  const GL = {
    anit: `if ( uGece > 0.004 ) { vec3 gn = inverseTransformDirection( normal, viewMatrix ); totalEmissiveRadiance += diffuseColor.rgb * ${C} * ( uGece * ${k.toFixed(2)} * clamp( 0.66 - 0.56 * gn.y + 0.22 * dot( gn.xz, vec2( 0.55, 0.83 ) ), 0.06, 1.1 ) * ( 1.0 - 0.85 * smoothstep( 1.12, 1.6, diffuseColor.g / max( max( diffuseColor.r, diffuseColor.b ), 0.01 ) ) ) ); }`,
    yol: `if ( uGece > 0.004 ) { vec2 q = vFogWorld.xz / 31.0, qi = floor( q ), qf = q - qi - 0.5; vec2 qo = fract( sin( vec2( dot( qi, vec2( 127.1, 311.7 ) ), dot( qi, vec2( 269.5, 183.3 ) ) ) ) * 43758.5453 ) * 0.44 - 0.22; float qw = length( fwidth( q ) ); totalEmissiveRadiance += diffuseColor.rgb * ( 0.15 / max( diffuseColor.g, 0.15 ) ) * ${C} * ( uGece * ${k.toFixed(2)} * mix( 0.35 + 2.6 * exp( - dot( qf - qo, qf - qo ) * 15.0 ), 0.88, smoothstep( 0.3, 0.9, qw ) ) ); }`,
    uzak: `if ( uGece > 0.004 ) { vec3 gn = normalize( cross( dFdx( vFogWorld ), dFdy( vFogWorld ) ) ); if ( abs( gn.y ) < 0.6 ) {
		vec2 u = vec2( dot( vFogWorld.xz, normalize( vec2( - gn.z, gn.x ) ) ), vFogWorld.y ), uw = fwidth( u ); float um = max( uw.x, uw.y ), ko = um < 1.6 ? 1.0 : um < 4.0 ? 2.5 : 6.0; vec2 ug = u / ( vec2( 3.4, 3.1 ) * ko ), ui = floor( ug ), uf = abs( ug - ui - 0.5 );
		float ur = fract( sin( dot( ui, vec2( 12.9898, 78.233 ) ) + floor( gn.x * 7.0 ) * 3.7 ) * 43758.5453 ), us = smoothstep( 0.42, 0.24, max( uf.x, uf.y ) );
		totalEmissiveRadiance += mix( vec3( 1.0, 0.60, 0.27 ), vec3( 1.0, 0.86, 0.64 ), fract( ur * 91.7 ) ) * ( uGece * ${k.toFixed(2)} * us * step( ur, uLit * 0.46 ) * ( 0.5 + fract( ur * 37.3 ) ) ) + diffuseColor.rgb * vec3( 1.0, 0.62, 0.32 ) * 0.055 * uGece; } }`,
  }[tip];
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); sh.uniforms.uGece = ISIK.uGece; sh.uniforms.uLit = ISIK.uLit;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGece, uLit;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + GL);
  };
  m.customProgramCacheKey = () => `${key}|gece-${tip}-${k}-${c.join()}`;
  return m;
}
const THREE_KEY = (m) => Object.getPrototypeOf(Object.getPrototypeOf(m)).customProgramCacheKey;      // üç'ün kendi anahtarı (malzemeye özel anahtar verilmemişse)
