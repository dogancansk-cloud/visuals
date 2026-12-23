// Efes · zaman içinde gezilebilir 3B harita. Düz ES modülleri, derleme yok.
// Veri: data/arazi.bin (yükseklik), data/kiyi.bin (11 ayrı yıl için kıyıya işaretli uzaklık), data/harita.json (surlar, bugünkü Selçuk).
// Yapılar tarayıcıda kurulur (yapi.js kalıpları + yapilar.js listesi); her yapının yıl yıl durumu "yas" satırlarından okunur.
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { makeKit, mergeKits } from './kit.js?v=1';
import { KUR, RENK } from './yapi.js?v=8';
import { yapilar, BOLGE, TEKNE, MEYDAN, YOL, NEKROPOL } from './yapilar.js?v=10';
import { DONEM, GRUP, KAYNAK, ALAN, OLAYLAR } from './veri.js?v=7';
import { cevreKur, ORMAN_YOG } from './cevre.js?v=3';
import { gorunumKur } from './gorunum.js?v=3';
import { sokakKur } from './sokak.js?v=1';
import { installNotes } from './notes.js?v=1';

const Q = new URLSearchParams(location.search), $ = (id) => document.getElementById(id);
const PHONE = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
const M = (window.__efes = { __labels: [], __dirty: true });
const DV = '?v=4';
let DIL = Q.get('dil') || (() => { try { return localStorage.getItem('efes_dil'); } catch (e) { return null; } })() || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
const T_ = (o) => (o ? o[DIL] ?? o.tr : '');
const lin = (v) => Math.pow(v / 255, 2.2), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash2 = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function rnd(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

// ---------- veri ----------
const [D, araziBuf, kiyiBuf, CV] = await Promise.all([fetch('./data/harita.json' + DV).then((r) => r.json()), fetch('./data/arazi.bin' + DV).then((r) => r.arrayBuffer()), fetch('./data/kiyi.bin' + DV).then((r) => r.arrayBuffer()), fetch('./data/cevre.json?v=1').then((r) => r.json())]);
const { x0: X0, z0: Z0, step: ST, nx: NX, nz: NZ } = D.meta, NV = NX * NZ, X1 = X0 + (NX - 1) * ST, Z1 = Z0 + (NZ - 1) * ST;
const Tb = new Float32Array(NV); { const a = new Int16Array(araziBuf); for (let i = 0; i < NV; i++) Tb[i] = a[i] / 10; }
const KY = D.kiyiYil, SD = KY.map((_, k) => { const q = new Int8Array(kiyiBuf, k * NV, NV), f = new Float32Array(NV); for (let i = 0; i < NV; i++) { const v = q[i] / 127; f[i] = Math.sign(v) * v * v * 1200; } return f; });
const Hc = new Float32Array(NV), Dc = new Float32Array(NV);            // o yılın arazi yüksekliği ve kıyıya uzaklığı
const grid = (A, x, z) => { const fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * NX + i; return A[k] * (1 - u) * (1 - v) + A[k + 1] * u * (1 - v) + A[k + NX] * (1 - u) * v + A[k + NX + 1] * u * v; };
const Yb = (x, z) => grid(Tb, x, z), Yc = (x, z) => grid(Hc, x, z), Dn = (x, z) => grid(Dc, x, z);
const kiyiAt = (yil) => { let i = 0; while (i + 2 < KY.length && KY[i + 1] <= yil) i++; return [i, clamp((yil - KY[i]) / (KY[i + 1] - KY[i]), 0, 1)]; };
const sdYil = (yil, x, z) => { const [i, f] = kiyiAt(yil); return lerp(grid(SD[i], x, z), grid(SD[i + 1], x, z), f); };

// ---------- yapı tanımları, arazi düzleme ----------
const DEFS = yapilar(D), F0 = { ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 };
const rad = (a) => (a * Math.PI) / 180;
const kapla = (d) => { const p = d.p || {}; switch (d.kur) { case 'tiyatro': return [p.r1 + 4, p.r1 + 4]; case 'stadyum': return [p.L / 2 + 8, p.W / 2 + p.d + 3]; case 'celsus': return [14, 13]; case 'kapi': return [(p.D || 3) / 2 + 2, p.W / 2 + 2]; case 'cesme': return [p.D / 2 + 2, p.W / 2 + 2]; case 'hadrian': return [7, 7]; case 'anit': return [(p.r || 5) + 2, (p.r || 5) + 2]; case 'stjean': return [62, 34]; case 'isabey': return [31, 32]; case 'koy': return [p.r, p.r]; case 'bazilika': return [p.L / 2 + (p.atrium || 0) + 4, p.W / 2 + 3]; default: return [(p.L || 12) / 2 + 3, (p.W || 12) / 2 + 3]; } };
for (const d of DEFS) { if (d.dunya) continue; d.ux = Math.cos(rad(d.a)); d.uz = Math.sin(rad(d.a)); }
{ // düzleme: büyük avlulu yapıların altı tek kota getirilir
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz; let s = 0, n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { s += Yb(d.x + d.ux * a * L * 0.33 - d.uz * b * W * 0.33, d.z + d.uz * a * L * 0.33 + d.ux * b * W * 0.33); n++; } d.hedef = s / n; }
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz, R = Math.hypot(L, W) / 2 + 50, i0 = Math.max(0, ((d.x - R - X0) / ST) | 0), i1 = Math.min(NX - 1, Math.ceil((d.x + R - X0) / ST)), j0 = Math.max(0, ((d.z - R - Z0) / ST) | 0), j1 = Math.min(NZ - 1, Math.ceil((d.z + R - Z0) / ST));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = X0 + i * ST - d.x, dz = Z0 + j * ST - d.z, u = dx * d.ux + dz * d.uz, v = -dx * d.uz + dz * d.ux, o = Math.max(Math.abs(u) - L / 2, Math.abs(v) - W / 2, 0), w = 1 - sstep(8, 46, o), k = j * NX + i; if (w > 0 && Tb[k] > 0.8) Tb[k] = lerp(Tb[k], Math.max(d.hedef, 1.2), w); } }
  for (const d of DEFS) { if (d.kes !== 'tiyatro') continue; const p = d.p, y0 = Yb(d.x + d.ux * p.r0, d.z + d.uz * p.r0); d.hedef = y0; const R = p.r1 + 40;         // tiyatro: yamaç oturma sıralarına göre oyulur
    for (let j = Math.max(0, ((d.z - R - Z0) / ST) | 0); j <= Math.min(NZ - 1, Math.ceil((d.z + R - Z0) / ST)); j++) for (let i = Math.max(0, ((d.x - R - X0) / ST) | 0); i <= Math.min(NX - 1, Math.ceil((d.x + R - X0) / ST)); i++) {
      const dx = X0 + i * ST - d.x, dz = Z0 + j * ST - d.z, u = dx * d.ux + dz * d.uz, v = -dx * d.uz + dz * d.ux, r = Math.hypot(u, v), k = j * NX + i;
      if (u > -2 && r < p.r1 + 20) Tb[k] = Math.min(Tb[k], y0 + 0.2); else if (r < p.r1 + 6) Tb[k] = Math.min(Tb[k], y0 + p.H * Math.pow(clamp((r - p.r0) / (p.r1 - p.r0), 0, 1), 1.12) - 0.8); } }
  for (const d of DEFS) if (!d.dunya) d.y0 = (d.hedef ?? Yb(d.x, d.z)) + (d.dy || 0);
}
const Sl = new Float32Array(NV), N1 = new Float32Array(NV), N2 = new Float32Array(NV);       // eğim ve iki ölçekte gürültü (renk için)
{ const val = (i, j, s) => { const a = Math.floor(i / s), b = Math.floor(j / s), u = i / s - a, v = j / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i, l = Tb[k - (i > 0)], r = Tb[k + (i < NX - 1)], u = Tb[k - (j > 0 ? NX : 0)], d = Tb[k + (j < NZ - 1 ? NX : 0)]; Sl[k] = Math.hypot(r - l, d - u) / (2 * ST); N1[k] = val(i, j, 9) * 0.6 + val(i + 40, j + 17, 3) * 0.4; const wi = i + (val(i, j, 7) - 0.5) * 9, wj = j + (val(i + 91, j + 13, 7) - 0.5) * 9; N2[k] = hash2(Math.floor(wi / 5), Math.floor((wj + Math.floor(wi / 5) * 2.3) / 3.4)); } }

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance', preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight); $('app').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9dcc8'); scene.fog = new THREE.Fog('#e9dcc8', 9000, 30000);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 15, 60000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.36, minDistance: 60, maxDistance: 26000, screenSpacePanning: false, zoomToCursor: true });
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }; controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const kDar = Math.min(1.7, Math.max(1, 0.62 / (innerWidth / innerHeight)));
const ACILIS = { t: [1560, 10, 380], p: [1560 - 1050 * kDar, 1500 * kDar, 380 + 2350 * kDar] };
controls.target.set(...ACILIS.t); camera.position.set(...ACILIS.p);
M.__renderer = renderer; M.__scene = scene; M.__camera = camera; M.__controls = controls;
const SAT = 1.12, CON = 1.06;
const SUN = new THREE.Vector3(-0.58, 0.64, 0.5).normalize(), G = gorunumKur({ THREE, SAT, CON, SUN, PHONE }), vivid = G.vivid, GOK = G.gokKur(scene, camera);
scene.add(new THREE.HemisphereLight('#d6e6ff', '#c79a66', 1.0));
const sun = new THREE.DirectionalLight('#ffeccb', 3.1); sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
const fill = new THREE.DirectionalLight('#ffeedd', 0.36); fill.position.set(0.6, 0.4, -0.5); scene.add(fill);
const SHADOW = Q.get('golge') !== '0';
if (SHADOW) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5; }
let shT = 0;
const shadowFit = () => { if (!SHADOW) return; const c = sun.shadow.camera, yuru = S.yuru.on, t = yuru ? camera.position : controls.target, d = yuru ? 300 : camera.position.distanceTo(controls.target), R = Math.min(2600, Math.max(180, d * 0.7));
  const tx = Math.round(t.x / 8) * 8, tz = Math.round(t.z / 8) * 8; c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; M.__dirty = true; };
const shadowSoon = (ms = 160) => { if (SHADOW) shT = performance.now() + ms; };

// ---------- durum ----------
const S = { yil: 150, donem: 7, capa: true, vurgu: true, sec: null, yuru: { on: false, x: 0, z: 0, yaw: 0, pitch: 0 }, oyna: false, kiyiKey: '' };

// ---------- arazi ----------
const tPos = new Float32Array(NV * 3), tCol = new Float32Array(NV * 3), tNor = new Float32Array(NV * 3);
{ for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) { tPos[3 * k] = X0 + i * ST; tPos[3 * k + 2] = Z0 + j * ST; } }
const tGeo = new THREE.BufferGeometry();
{ const idx = new Uint32Array((NX - 1) * (NZ - 1) * 6); for (let j = 0, q = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i, b = a + 1, c = a + NX, e = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = e; idx[q++] = b; idx[q++] = c; }
  tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3)); tGeo.setAttribute('normal', new THREE.BufferAttribute(tNor, 3)); tGeo.setIndex(new THREE.BufferAttribute(idx, 1)); }
const terrain = new THREE.Mesh(tGeo, G.arazi(vivid(new THREE.MeshLambertMaterial({ vertexColors: true })))); terrain.receiveShadow = true; terrain.frustumCulled = false; terrain.name = 'arazi'; scene.add(terrain);
const PAL = Object.fromEntries(Object.entries({ kum: [240, 218, 160], kumIslak: [206, 196, 160], dip: [58, 134, 158], saz: [142, 164, 92], tarla1: [206, 192, 122], tarla2: [168, 184, 108], tarla3: [220, 202, 140], maki1: [140, 166, 98], maki2: [100, 144, 84], kaya: [192, 180, 154], yuksek: [172, 166, 140], kent: [226, 208, 172], bataklik: [110, 152, 92], orman: [76, 122, 70] }).map(([k, v]) => [k, v.map(lin)]));
const kentW = new Float32Array(NV);                 // yerleşim dokusunun o yılki ağırlığı (renk için)
const bolgeV = BOLGE.map((b) => { const xs = b.poly.map((p) => p[0]), zs = b.poly.map((p) => p[1]), out = []; for (let j = Math.max(0, ((Math.min(...zs) - Z0) / ST) | 0); j <= Math.min(NZ - 1, Math.ceil((Math.max(...zs) - Z0) / ST)); j++) for (let i = Math.max(0, ((Math.min(...xs) - X0) / ST) | 0); i <= Math.min(NX - 1, Math.ceil((Math.max(...xs) - X0) / ST)); i++) if (icinde(b.poly, X0 + i * ST, Z0 + j * ST)) out.push(j * NX + i); return out; });
function icinde(P, x, z) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
const bolgeDolu = (b, yil) => (yil < b.t[0] || yil >= b.t[3] ? 0 : yil < b.t[1] ? (yil - b.t[0]) / (b.t[1] - b.t[0]) : yil < b.t[2] ? 1 : 1 - (yil - b.t[2]) / (b.t[3] - b.t[2]));
// orman örtüsü (0–1): tepelerde, kuzeye bakan yamaçlarda daha sık; kent çevresi ayrı işaretlenir (kent yaşarken seyrelir)
const OrV = new Float32Array(NV), kentYakin = new Uint8Array(NV);
{ const vn = (x, z, s) => { const a = Math.floor(x / s), b = Math.floor(z / s), u = x / s - a, v = z / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) { if (Tb[k] < 10) continue; const x = X0 + i * ST, z = Z0 + j * ST, gz = (Tb[k + (j < NZ - 1 ? NX : 0)] - Tb[k - (j > 0 ? NX : 0)]) / (2 * ST), m = vn(x, z, 520) * 0.55 + vn(x + 333, z - 91, 170) * 0.45;
    OrV[k] = sstep(0.34, 0.58, m) * clamp(0.64 + gz * 2.4, 0.32, 1) * (1 - sstep(0.6, 0.9, Sl[k])) * sstep(10, 22, Tb[k]); }
  const R = 11; BOLGE.forEach((b, q) => { if (b.tip !== 'roma') return; for (const k of bolgeV[q]) { const i0 = k % NX, j0 = (k / NX) | 0; for (let j = Math.max(0, j0 - R); j <= Math.min(NZ - 1, j0 + R); j++) for (let i = Math.max(0, i0 - R); i <= Math.min(NX - 1, i0 + R); i++) kentYakin[j * NX + i] = 1; } }); }
// kazılmış alan: bugün kuru toprak ve gezi zemini (Liman Caddesi, tiyatro önü, Ticaret Agorası, Kuretler, Devlet Agorası, Meryem Kilisesi)
const KAZI = [[[1190, 235], [1470, 330], [1590, 340], [1580, 470], [1500, 520], [1500, 650], [1650, 810], [1830, 890], [1870, 1060], [1690, 1070], [1540, 970], [1460, 850], [1370, 840], [1330, 700], [1190, 640], [1190, 500], [1250, 390], [1180, 350]], [[1120, -60], [1400, 10], [1390, 60], [1110, -10]], [[1700, -230], [1960, -170], [1950, -90], [1690, -150]]], kaziV = []; for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) if (KAZI.some((p) => icinde(p, X0 + i * ST, Z0 + j * ST))) kaziV.push(k);
function araziGuncelle(yil) {
  const [ki, kf] = kiyiAt(yil), key = ki + ':' + kf.toFixed(4), A = SD[ki], B = SD[ki + 1], kiyiDegisti = key !== S.kiyiKey; S.kiyiKey = key;
  const og0 = ORMAN_YOG[0](yil) * 0.6, og1 = ORMAN_YOG[1](yil) * 0.6;
  kentW.fill(0); BOLGE.forEach((b, q) => { const w = bolgeDolu(b, yil) * 0.75; if (w > 0) for (const k of bolgeV[q]) kentW[k] = Math.max(kentW[k], w); });
  if (yil >= 1897) { const w = sstep(1897, 1965, yil) * 0.8; for (const k of kaziV) kentW[k] = Math.max(kentW[k], w); }
  if (yil >= 1930) { const w = sstep(1930, 2010, yil) * 0.6; for (const k of selcukV) kentW[k] = Math.max(kentW[k], w); }
  for (let k = 0; k < NV; k++) {
    const d = A[k] + (B[k] - A[k]) * kf, tb = Tb[k]; Dc[k] = d;
    const h = d <= 0 ? Math.max(-7, d * 0.035) - 0.06 : Math.min(tb, 0.18 + d * 0.2); Hc[k] = h; tPos[3 * k + 1] = h;
    let c;
    if (d <= 0) { const t = Math.sqrt(clamp(-d / 240, 0, 1)); c = [lerp(PAL.kumIslak[0], PAL.dip[0], t), lerp(PAL.kumIslak[1], PAL.dip[1], t), lerp(PAL.kumIslak[2], PAL.dip[2], t)]; }
    else {
      const n1 = N1[k], n2 = N2[k], s = Sl[k], ova = 1 - sstep(4.5, 13, tb), f = n2 < 0.34 ? PAL.tarla1 : n2 < 0.7 ? PAL.tarla2 : PAL.tarla3, mar = (1 - sstep(60, 520, d)) * 0.85 * (yil < 1930 ? 1 : 0.5), kay = sstep(0.3, 0.75, s), yuk = sstep(220, 520, tb);
      c = [0, 0, 0];
      for (let q = 0; q < 3; q++) { const pl = lerp(f[q], PAL.bataklik[q], mar), hl = lerp(lerp(lerp(lerp(PAL.maki1[q], PAL.maki2[q], n1), PAL.kaya[q], kay), PAL.yuksek[q], yuk * 0.6), PAL.orman[q], OrV[k] * (kentYakin[k] ? og1 : og0)); let v = lerp(hl, pl, ova); if (d < 22 && tb < 8) v = lerp(PAL.kum[q], v, sstep(8, 22, d)); c[q] = lerp(v, PAL.kent[q], kentW[k]) * (0.93 + n1 * 0.14); }
    }
    if (d > 0 && kenarW[k] > 0) for (let q = 0; q < 3; q++) c[q] = lerp(c[q], DIS_RENK[q], kenarW[k]);
    tCol[3 * k] = c[0]; tCol[3 * k + 1] = c[1]; tCol[3 * k + 2] = c[2];
  }
  if (kiyiDegisti) { for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) { const l = Hc[k - (i > 0)], r = Hc[k + (i < NX - 1)], u = Hc[k - (j > 0 ? NX : 0)], d = Hc[k + (j < NZ - 1 ? NX : 0)], ax = l - r, az = u - d, ay = 2 * ST, n = 1 / Math.hypot(ax, ay, az); tNor[3 * k] = ax * n; tNor[3 * k + 1] = ay * n; tNor[3 * k + 2] = az * n; }
    tGeo.attributes.position.needsUpdate = true; tGeo.attributes.normal.needsUpdate = true; etekGuncelle(); disGuncelle(); akarsuGuncelle(); }
  tGeo.attributes.color.needsUpdate = true; return kiyiDegisti;
}
// deniz + maket eteği
const sea = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2).translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2), G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2ba6cc', transparent: true, opacity: 0.86 })))); sea.renderOrder = 2; sea.receiveShadow = true; scene.add(sea);
const kenar = []; for (let i = 0; i < NX; i++) kenar.push(i); for (let j = 1; j < NZ; j++) kenar.push(j * NX + NX - 1); for (let i = NX - 2; i >= 0; i--) kenar.push((NZ - 1) * NX + i); for (let j = NZ - 2; j > 0; j--) kenar.push(j * NX);
const eGeo = new THREE.BufferGeometry(), ePos = new Float32Array(kenar.length * 6), eCol = new Float32Array(kenar.length * 6);
{ const idx = []; for (let i = 0; i < kenar.length; i++) { const a = 2 * i, b = 2 * ((i + 1) % kenar.length); idx.push(a, a + 1, b, b, a + 1, b + 1); } eGeo.setIndex(idx); eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3)); eGeo.setAttribute('color', new THREE.BufferAttribute(eCol, 3));
  scene.add(new THREE.Mesh(eGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }))); }
function etekGuncelle() { kenar.forEach((k, i) => { const x = tPos[3 * k], z = tPos[3 * k + 2], y = Hc[k], su = y < 0; ePos.set([x, Math.max(y, 0), z, x, -90, z], 6 * i); const c = su ? [lin(84), lin(140), lin(160)] : DIS_RENK.map((v) => v * 0.8); eCol.set([c[0], c[1], c[2], c[0] * 0.7, c[1] * 0.7, c[2] * 0.7], 6 * i); }); eGeo.attributes.position.needsUpdate = true; eGeo.attributes.color.needsUpdate = true; }

// haritanın dışı: kıyı ve kara harita kenarında kesilmesin diye ufka kadar sürer (harita yine yalnız kendi sınırları içinde doğrudur)
const DIS_U = 70000, DIS_RENK = [0, 1, 2].map((q) => lerp(PAL.tarla2[q], PAL.maki1[q], 0.5)), kenarW = new Float32Array(NV);
for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) kenarW[k] = 0.85 * (1 - sstep(0, 14, Math.min(i, j, NX - 1 - i, NZ - 1 - j)));
{ const kara = new THREE.Mesh(new THREE.PlaneGeometry(2 * DIS_U, 2 * DIS_U).rotateX(-Math.PI / 2).translate(0, -1.2, 0), G.arazi(vivid(new THREE.MeshLambertMaterial({ color: new THREE.Color().setRGB(...DIS_RENK) })), { duz: true })); kara.frustumCulled = false; kara.renderOrder = -5; scene.add(kara); }
const disGeo = new THREE.BufferGeometry(); { const dis = new THREE.Mesh(disGeo, G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2a9cc2', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })))); dis.frustumCulled = false; scene.add(dis); }
function disGuncelle() { const P = [], ucgen = (a, b, c) => { if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; P.push(a[0], -0.25, a[1], b[0], -0.25, b[1], c[0], -0.25, c[1]); }, yelpaze = (m, ...v) => { for (let i = 0; i + 1 < v.length; i++) ucgen(m, v[i], v[i + 1]); };
  const seg = (n, f) => { const o = []; let a = -1; for (let q = 0; q <= n; q++) { const su = q < n && f(q) <= 0; if (su && a < 0) a = q; if (!su && a >= 0) { o.push([a, q - 1]); a = -1; } } return o; };
  const B = seg(NZ, (j) => Dc[j * NX]), D = seg(NZ, (j) => Dc[j * NX + NX - 1]), K = seg(NX, (i) => Dc[i]), Gn = seg(NX, (i) => Dc[(NZ - 1) * NX + i]), bk = B.find((q) => q[1] === NZ - 1), gk = Gn.find((q) => q[0] === 0);
  // açık deniz: batı kenarı ile güneybatı köşesi; kıyı çizgisi dışarıda kuzeybatıya ve güney-güneybatıya doğru uzaklaşır
  if (bk && gk) { const zW = Z0 + (bk[0] - 0.5) * ST, xS = X0 + (gk[1] + 0.5) * ST; yelpaze([X0, Z1], [X0, zW], [X0 - DIS_U, zW - 0.35 * DIS_U], [X0 - DIS_U, Z1 + DIS_U], [xS - 0.3 * DIS_U, Z1 + DIS_U], [xS, Z1]); }
  // kenara dayanan öteki sular (koy, göl): yarım elips biçiminde kapanır
  const kapat = (segs, atla, nokta) => segs.forEach((q) => { if (q === atla) return; const a = (q[1] - q[0] + 1) * ST / 2, m = (q[0] + q[1]) / 2 * ST, d = Math.min(a * 0.8, 1600), v = []; for (let t = 0; t <= 12; t++) v.push(nokta(m - a * Math.cos(Math.PI * t / 12), d * Math.sin(Math.PI * t / 12))); yelpaze(nokta(m, 0), ...v); });
  kapat(K, null, (u, w) => [X0 + u, Z0 - w]); kapat(Gn, bk && gk, (u, w) => [X0 + u, Z1 + w]); kapat(B, gk && bk, (u, w) => [X0 - w, Z0 + u]); kapat(D, null, (u, w) => [X1 + w, Z0 + u]);
  disGeo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); disGeo.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); }

// ---------- akarsular ----------
// çoklu çizgi boyunca kesintisiz şerit üçgenleri: yOf(x,z) yükseklik, gec(x,z) false ise o parça atlanır
function seritUcgen(pos, g, w, yOf, gec = null) { const n = g.length, L = [], R_ = [];
  for (let i = 0; i < n; i++) { const a = g[Math.max(0, i - 1)], b = g[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = (-dz / l) * w / 2, nz = (dx / l) * w / 2, y = yOf(g[i][0], g[i][1]); L.push([g[i][0] + nx, y, g[i][1] + nz]); R_.push([g[i][0] - nx, y, g[i][1] - nz]); }
  for (let i = 0; i + 1 < n; i++) { const a = g[i], b = g[i + 1]; if (a[0] < X0 || a[0] > X1 || a[1] < Z0 || a[1] > Z1 || b[0] < X0 || b[0] > X1 || b[1] < Z0 || b[1] > Z1) continue; if (gec && (!gec(a[0], a[1]) || !gec(b[0], b[1]))) continue; pos.push(...L[i], ...L[i + 1], ...R_[i + 1], ...L[i], ...R_[i + 1], ...R_[i]); } }
const boyla = (P, adim) => { const out = [P[0]]; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / adim)); for (let q = 1; q <= n; q++) out.push([lerp(a[0], b[0], q / n), lerp(a[1], b[1], q / n)]); } return out; };
const akarsu = [...D.dere.map((g) => ({ g: boyla(g, 24), w: g.length > 40 ? 16 : 6, y0: -9999 })), ...D.nehir.map((g) => ({ g: boyla(g, 24), w: 18, y0: 1934 }))];
const aGeo = new THREE.BufferGeometry(), aMesh = new THREE.Mesh(aGeo, G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2ba6cc', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })))); aMesh.receiveShadow = true; aMesh.frustumCulled = false; scene.add(aMesh);
function akarsuGuncelle() { const pos = []; for (const r of akarsu) { if (S.yil < r.y0) continue; seritUcgen(pos, r.g, r.w, (x, z) => Yc(x, z) + 0.3, (x, z) => Dn(x, z) > 4); }
  aGeo.deleteAttribute('normal'); aGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); aGeo.computeVertexNormals(); aGeo.computeBoundingSphere(); }

// ---------- yapılar ----------
const MAT = {}; for (const [k, o] of Object.entries({ n: {}, yeni: { emissive: '#2f8a3a', emissiveIntensity: 0.3 }, deg: { emissive: '#b8860b', emissiveIntensity: 0.45 }, yitik: { emissive: '#c0392b', emissiveIntensity: 0.5 }, hayal: { emissive: '#c0392b', emissiveIntensity: 0.6, transparent: true, opacity: 0.32, depthWrite: false }, ins: { emissive: '#c9a227', emissiveIntensity: 0.25 }, sec: { emissive: '#2f6fd0', emissiveIntensity: 0.45 } })) MAT[k] = G.tas(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, ...o })));
renderer.localClippingEnabled = true;
const insMat = new Map(), insMatOf = (id) => { let m = insMat.get(id); if (!m) { m = G.tas(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, emissive: '#c9a227', emissiveIntensity: 0.22, clipShadows: true, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, -1, 0), 0)] }))); insMat.set(id, m); } return m; };
const SEV = { t: 1, h: 0.7, r: 0.28, z: 0.07 }, yapiGrup = new THREE.Group(); scene.add(yapiGrup);
const ctx = { Y: Yb };
class Yapi {
  constructor(d) { this.d = d; this.m = new Map(); this.parca = null; this.goster = null; }
  kur() { if (this.parca) return; const d = this.d, F = d.dunya ? F0 : { ox: d.x, oz: d.z, ux: d.ux, uz: d.uz, y0: d.y0 }, parca = {}, a0 = d.dunya ? 0 : rad(d.a);
    const P = (tag, u = 0, v = 0, aci = 0) => { const a = a0 + rad(aci), k = makeKit({ ox: F.ox + F.ux * u - F.uz * v, oz: F.oz + F.uz * u + F.ux * v, ux: Math.cos(a), uz: Math.sin(a), y0: F.y0 }); (parca[tag] ||= []).push(k); return k; };
    KUR[d.kur](P, d.p, ctx); this.parca = parca; }
  ag(s) {                              // s: {s, l, p}  → Mesh (önbellekli)
    this.kur(); const d = this.d, tam = s.s === 't' && !s.p && (s.l ?? 1) >= 1, key = tam ? 'tam' : `${s.s}|${s.l ?? SEV[s.s]}|${s.p ? JSON.stringify(s.p) : ''}`; let m = this.m.get(key); if (m) return m;
    let geo;
    if (tam) geo = mergeKits(THREE, Object.values(this.parca).flat());
    else { const pos = [], col = [], yip = s.s === 't' ? 0 : s.s === 'h' ? 0.1 : s.s === 'r' ? 0.22 : 0.34, G = [lin(176), lin(166), lin(146)];
      for (const [tag, kits] of Object.entries(this.parca)) { const lv = s.p && tag in s.p ? s.p[tag] : (s.l ?? SEV[s.s]); if (lv <= 0) continue;
        for (const k of kits) { const p = k.pos, c = k.col; for (let i = 0; i < p.length; i += 9) {
          const cr = lerp(c[i], G[0], yip), cg = lerp(c[i + 1], G[1], yip), cb = lerp(c[i + 2], G[2], yip);
          if (lv >= 1) { for (let q = 0; q < 9; q++) pos.push(p[i + q]); col.push(cr, cg, cb, cr, cg, cb, cr, cg, cb); continue; }
          const cx = (p[i] + p[i + 3] + p[i + 6]) / 3, cz = (p[i + 2] + p[i + 5] + p[i + 8]) / 3, taban = d.dunya ? Yb(cx, cz) : d.y0, yc = taban + Math.max(0.4, d.H * lv * (0.5 + 1.0 * hash2(Math.floor(cx / 3.4), Math.floor(cz / 3.4))));
          const V = [[p[i], p[i + 1], p[i + 2]], [p[i + 3], p[i + 4], p[i + 5]], [p[i + 6], p[i + 7], p[i + 8]]], out = [];
          for (let q = 0; q < 3; q++) { const a = V[q], b = V[(q + 1) % 3], ia = a[1] <= yc, ib = b[1] <= yc; if (ia) out.push(a); if (ia !== ib) { const t = (yc - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, yc, a[2] + (b[2] - a[2]) * t]); } }
          for (let q = 1; q + 1 < out.length; q++) { pos.push(...out[0], ...out[q], ...out[q + 1]); col.push(cr, cg, cb, cr, cg, cb, cr, cg, cb); } } } }
      geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); geo.computeBoundingSphere(); }
    m = new THREE.Mesh(geo, MAT.n); m.castShadow = m.receiveShadow = true; m.visible = false; m.userData.yapi = this; yapiGrup.add(m); this.m.set(key, m); return m; }
}
const YAPI = DEFS.map((d) => new Yapi(d));
const durum = (d, yil) => { const L = d.yas; if (yil < L[0][0]) return null; let i = 0; while (i + 1 < L.length && L[i + 1][0] <= yil) i++; const [y, s, o] = L[i]; if (s === 'y' || s === 'g') return null; if (s === 'i') { const y1 = L[i + 1] ? L[i + 1][0] : y + 10; return { s: 'i', f: clamp((yil - y) / (y1 - y), 0.02, 1), hedef: L[i + 1] ? { s: L[i + 1][1], l: L[i + 1][2]?.l, p: L[i + 1][2]?.p } : { s: 't' } }; } return { s, l: o?.l, p: o?.p }; };
const sinif = (s) => (!s ? 0 : s.s === 'r' || s.s === 'z' ? 1 : 2);            // 0 yok, 1 harabe, 2 ayakta
let degisim = { yeni: new Set(), yitik: new Set() };
function yapilariGuncelle() {
  const yil = S.yil, onceki = S.capa && S.vurgu && !S.yuru.on && S.donem > 0 ? DONEM[S.donem - 1].yil : null; degisim = { yeni: new Set(), yitik: new Set() };
  for (const y of YAPI) {
    for (const m of y.m.values()) m.visible = false;
    const s = durum(y.d, yil), o = onceki !== null ? durum(y.d, onceki) : null; let mat = MAT.n;
    if (onceki !== null) { const a = sinif(o), b = sinif(s);
      if (b > a) { mat = MAT.yeni; degisim.yeni.add(y.d.g); } else if (b < a) { mat = b ? MAT.yitik : MAT.hayal; degisim.yitik.add(y.d.g); } else if (s && o && b === 2 && (o.s !== s.s) && s.s === 'h') mat = MAT.deg; }
    if (s && s.s === 'i') mat = MAT.ins;
    if (S.sec && S.sec === y.d.g && mat === MAT.n) mat = MAT.sec;
    let m = null;
    if (s) { m = y.ag(s.s === 'i' ? s.hedef : s); m.scale.y = 1; m.position.y = 0; if (s.s === 'i') { if (y.d.dunya) { m.scale.y = s.f; } else { mat = insMatOf(y.d.id); mat.clippingPlanes[0].constant = y.d.y0 - 1 + (y.d.H + 2) * s.f; } } }
    else if (mat === MAT.hayal && o) { m = y.ag(o.s === 'i' ? o.hedef : o); m.scale.y = 1; m.position.y = 0; }
    if (m) { m.material = mat; m.visible = true; m.castShadow = mat !== MAT.hayal; m.renderOrder = mat === MAT.hayal ? 3 : 0; } y.goster = m;
  }
}

// ---------- yerleşim dokusu (sıradan evler) ----------
// kapı ve pencere düzeni (gorunum.js): ara = pencere aralığı, pw × ph = pencere, py = saçaktan aşağı, sik = boş bırakılan oran, kat2 = alt katta da pencere
const EVG = { kerpic: { ara: 5, pw: 0.4, ph: 0.45, py: 1.0, sik: 0.7, duz: true, delik: '0.07, 0.05, 0.04' }, ege: { ara: 4.6, pw: 0.45, ph: 0.5, py: 1.1, sik: 0.6, delik: '0.07, 0.055, 0.045' }, roma: { ara: 4.4, pw: 0.5, ph: 0.62, py: 1.25, sik: 0.5, delik: '0.07, 0.055, 0.045' }, bizans: { ara: 3.4, pw: 0.5, ph: 0.8, py: 1.3, sik: 0.4, delik: '0.07, 0.06, 0.05' }, turk: { ara: 2.7, pw: 0.7, ph: 1.05, py: 1.45, sik: 0.2, kat2: true, delik: '0.09, 0.075, 0.07' } };
const EVTIP = { kerpic: { cu: 11, cv: 10, w: [6, 9], h: [2.6, 3.4], duvar: RENK.kerpic, cati: RENK.toprak, duz: true }, ege: { cu: 12, cv: 11, w: [6, 9], h: [2.8, 3.8], duvar: [206, 190, 160], cati: [186, 122, 88] }, roma: { cu: 17, cv: 15, w: [10, 14], h: [4.2, 7.5], duvar: [226, 212, 186], cati: RENK.kiremit }, bizans: { cu: 12, cv: 11, w: [6, 9], h: [3, 5], duvar: [208, 190, 164], cati: RENK.kiremit2 }, turk: { cu: 14, cv: 13, w: [7, 10], h: [3.4, 5.6], duvar: [236, 230, 216], cati: RENK.kiremit } };
const engel = DEFS.filter((d) => !d.dunya && d.kur !== 'koy').map((d) => ({ d, k: kapla(d) })), engelHat = DEFS.filter((d) => d.dunya && d.kur !== 'sur' && d.p.hat).flatMap((d) => (Array.isArray(d.p.hat[0][0]) ? d.p.hat : [d.p.hat]).map((h) => ({ h, w: (d.p.w || 6) / 2 + 7 })));
const evHat = [...YOL.map((y) => ({ h: y.hat, w: y.w / 2 + 8, y0: y.y0, y1: y.y1 })), ...D.surHel.map((h) => ({ h, w: 11, y0: -292, y1: 700 })), ...NEKROPOL.map((n) => ({ h: n.hat, w: n.yan[1] + 12, y0: n.y0, y1: n.y1 }))];
const hatUzak = (h, x, z) => { let m = 1e9; for (let i = 0; i + 1 < h.length; i++) { const a = h[i], b = h[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); m = Math.min(m, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return m; };
const sokak = sokakKur({ THREE, scene, G, vivid, lin, Yb, Dn, Hc, NX, NZ, X0, Z0, ST, clamp });
const evler = {};                         // tip → {mesh, list:[{m:Matrix4, d, o}]}
{ const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), sc = new THREE.Vector3();
  // İki ayrı doku var:
  //  · Planlı kent (tip 'roma'): Groh 2006'nın ölçtüğü sokak ızgarası. Yapı adası 43,8 × 104,7 m (liman ovasında 136 m), kuzey-güney sokaklar 3 m,
  //    doğu-batı sokaklar 5 m, ızgara kuzeyden 14-15° doğuya dönük. Her ada 2 sıra × 5-6 parsel (≈ 21 m); parsellerde bitişik, avlulu evler.
  //  · Öteki bütün yerleşimler: plansız. Dolambaçlı sokaklar boyunca, her biri ayrı yöne bakan, yer yer bitişik evler.
  const IZG = { u0: 1604, v0: 293.5, bu: 43.8, bv: 104.7, su: 3, sv: 5 };
  const vnoise = (x, z, s) => { const a = Math.floor(x / s), b = Math.floor(z / s), u = x / s - a, v = z / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  const KOSE = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  // Bir ev kanadı: a yönünde w uzunluğunda (mahya bu yönde), dd derinliğinde; yamaçta alt köşeye kadar iner.
  const kanat = (L, x, z, a, w, dd, h, d, o, c) => { const ca = Math.cos(a), sa = Math.sin(a), yc = Yb(x, z); let y0 = yc, y1 = yc;
    for (const [p, r] of KOSE) { const yy = Yb(x + p * w * ca - r * dd * sa, z + p * w * sa + r * dd * ca); if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
    const alt = y0 - 0.7, ust = Math.min(Math.max(yc + h, y1 + 2.3), y0 + h + 6.5);
    q.setFromAxisAngle(up, -a); m4.compose(v3.set(x, alt, z), q, sc.set(w, ust - alt, dd)); L.push({ m: m4.clone(), d, o, c, p: parsel }); };
  let parsel = 0;   // parsel (ev) numarası: aynı evin kanatları aynı numarayı taşır (sayım için)
  const uygun = (b, x, z, r, onceki, d0 = b.t[0]) => { const k = clamp(((z - Z0) / ST) | 0, 0, NZ - 1) * NX + clamp(((x - X0) / ST) | 0, 0, NX - 1); if (Sl[k] > 0.5 || (b.ymax !== undefined && Yb(x, z) > b.ymax)) return false;
    if (sdYil(d0, x, z) < 8 + r || sdYil(b.t[2], x, z) < 8 + r) return false;
    for (const e of engel) { if (durumAralik(e.d, b.t[0], b.t[3]) === false) continue; const dx = x - e.d.x, dz = z - e.d.z, eu = dx * e.d.ux + dz * e.d.uz, ev = -dx * e.d.uz + dz * e.d.ux; if (Math.abs(eu) < e.k[0] + r + 3 && Math.abs(ev) < e.k[1] + r + 3) return false; }
    if (MEYDAN.some((m) => icinde(m, x, z))) return false;
    for (const e of engelHat) if (hatUzak(e.h, x, z) < e.w - 6 + r) return false;
    for (const e of evHat) if (e.y1 > b.t[0] && e.y0 < b.t[3] && hatUzak(e.h, x, z) < e.w - 6 + r) return false;
    if (onceki) for (const o of onceki) if (icinde(o, x, z)) return false;
    return true; };
  // Roma kentinin aşağı bölümü denizden kazanıldı: ev, yeri karaya dönmeden kurulmaz
  const surHat = D.surHel, sokGec = (b, x, z, d) => { const k = clamp(((z - Z0) / ST) | 0, 0, NZ - 1) * NX + clamp(((x - X0) / ST) | 0, 0, NX - 1); if (Sl[k] > 0.55 || sdYil(d, x, z) < 5) return false;
    for (const e of engel) { if (durumAralik(e.d, b.t[0], b.t[3]) === false) continue; const dx = x - e.d.x, dz = z - e.d.z, eu = dx * e.d.ux + dz * e.d.uz, ev = -dx * e.d.uz + dz * e.d.ux; if (Math.abs(eu) < e.k[0] + 1 && Math.abs(ev) < e.k[1] + 1) return false; }
    return !(b.tip === 'roma' && surHat.some((h) => hatUzak(h, x, z) < 4)); };
  // kentin dış kenarı düz çizgi olmasın: komşu mahalle bulunmayan yanlarda evler düzensiz biter
  const romaKent = BOLGE.filter((b) => b.tip === 'roma').map((b) => b.poly), sacakta = (x, z) => { const ro = 4 + 46 * vnoise(x + 900, z - 400, 85); for (let q = 0; q < 8; q++) { const u = x + ro * Math.cos(q * 0.785), v = z + ro * Math.sin(q * 0.785); if (!romaKent.some((p) => icinde(p, u, v))) return true; } return false; };
  const karaYil = (b, x, z, r, d) => { for (let y = d; y <= b.t[1] + 90; y += 10) if (sdYil(y, x, z) >= 8 + r) return y; return null; };
  const omurYil = (b, uz) => [b.t[0] + (b.t[1] - b.t[0]) * Math.pow(uz, 0.8), b.t[3] - (b.t[3] - b.t[2]) * uz];

  // ---- planlı kent: yapı adaları ve avlulu evler ----
  const planli = (b, bi, L, onceki) => { const g = { ...IZG, ...(b.izg || {}) }, tip = EVTIP[b.tip], a = rad(b.a), ca = Math.cos(a), sa = Math.sin(a);
    const uv = b.poly.map(([x, z]) => [x * ca + z * sa, -x * sa + z * ca]), U0 = Math.min(...uv.map((p) => p[0])), U1 = Math.max(...uv.map((p) => p[0])), V0 = Math.min(...uv.map((p) => p[1])), V1 = Math.max(...uv.map((p) => p[1])), rmax = Math.max(...b.poly.map((p) => Math.hypot(p[0] - b.oz[0], p[1] - b.oz[1])));
    const pu = g.bu + g.su, pv = g.bv + g.sv, nr = Math.round(g.bv / 21);
    for (let i = Math.floor((U0 - g.u0) / pu); g.u0 + i * pu < U1; i++) for (let j = Math.floor((V0 - g.v0) / pv); g.v0 + j * pv < V1; j++) {
      const R = rnd(((i + 700) * 1013 + (j + 700) * 7919 + Math.round(g.bv) * 31) % 99991 + 1); R(); R();
      const ub = g.u0 + g.su / 2 + i * pu, vb = g.v0 + g.sv / 2 + j * pv, bol = g.bu * (0.45 + 0.1 * R()), ag = []; let top = 0; for (let k = 0; k < nr; k++) { ag.push(0.8 + 0.4 * R()); top += ag[k]; }
      const adaK = 0.72 + 0.42 * R(); let v = vb;
      for (let k = 0; k < nr; k++) { const dv = (g.bv * ag[k]) / top, v0 = v, birles = R() < 0.14; v += dv;
        for (let c = 0; c < 2; c++) { const r1 = R(), r2 = R(), r3 = R(), r4 = R(), r5 = R(), r6 = R(), r7 = R(), r8 = R(), r9 = R(), r10 = R(); if (birles && c === 1) continue;
          const pu0 = birles || c === 0 ? ub : ub + bol, pu1 = birles || c === 1 ? ub + g.bu : ub + bol, cu = (pu0 + pu1) / 2, cv = v0 + dv / 2, hu = (pu1 - pu0) / 2 - 0.3, hv = dv / 2 - 0.3, x = cu * ca - cv * sa, z = cu * sa + cv * ca;
          if (!icinde(b.poly, x, z) || onceki.some((o) => icinde(o, x, z))) continue;
          const uz = clamp(Math.hypot(x - b.oz[0], z - b.oz[1]) / rmax + (r1 - 0.5) * 0.3, 0, 1); if (r2 > clamp((b.sik + 0.32 - (b.dus ?? 0.45) * uz) * adaK, 0.08, 0.97)) continue;
          let [d, o] = omurYil(b, uz); const l0 = L.length; d = karaYil(b, x, z, 9, d); if (d === null || sacakta(x, z)) continue; parsel++;
          const renk = 0.86 + r3 * 0.24, t = Math.min(lerp(5.6, 7.4, r4), hu * 0.62, hv * 0.62), h0 = lerp(tip.h[0], tip.h[1], r5); let hs = 0;
          const hh = () => h0 + (hash2(i * 31 + k * 7 + c, j * 17 + hs++) - 0.5) * 1.7 + (hash2(i + k * 13 + c * 5, j * 3 + hs) < 0.18 ? 2.6 : 0);
          const W = (uc, vc, lu, lv) => { const wx = uc * ca - vc * sa, wz = uc * sa + vc * ca, uzun = lu >= lv, w = uzun ? lu : lv, dd = uzun ? lv : lu; if (w < 3 || dd < 3 || !uygun(b, wx, wz, Math.min(w / 2, dd / 2 + 3), null, d)) return; kanat(L, wx, wz, uzun ? a : a + Math.PI / 2, w, dd, hh(), d, o, renk * (0.96 + 0.08 * hash2(hs, i + j))); };
          const K = () => W(cu, cv - hv + t / 2, 2 * hu, t), G = () => W(cu, cv + hv - t / 2, 2 * hu, t), Bt = (v0k = t, v1k = t) => W(cu - hu + t / 2, cv + (v0k - v1k) / 2, t, 2 * hv - v0k - v1k), Dg = (v0k = t, v1k = t) => W(cu + hu - t / 2, cv + (v0k - v1k) / 2, t, 2 * hv - v0k - v1k);
          if (birles || r6 < 0.42) { K(); G(); Bt(); Dg(); }                                         // dört kanatlı avlulu ev (peristil)
          else if (r6 < 0.62) { const yok = (r7 * 4) | 0; if (yok !== 0) K(); if (yok !== 1) G(); if (yok !== 2) Bt(yok === 0 ? 0 : t, yok === 1 ? 0 : t); if (yok !== 3) Dg(yok === 0 ? 0 : t, yok === 1 ? 0 : t); }   // U biçimli
          else if (r6 < 0.78) { const kz = r7 < 0.5, bt = r8 < 0.5; if (kz) K(); else G(); (bt ? Bt : Dg)(kz ? t : 0, kz ? 0 : t); }                                 // L biçimli
          else if (r6 < 0.9) { for (let p = 0; p < 4; p++) { if (hash2(i * 5 + k + p * 3, j * 11 + c) > 0.82) continue; const su2 = p % 2 ? 1 : -1, sv2 = p < 2 ? -1 : 1, f = 0.72 + 0.26 * hash2(i + p, j * 7 + k + c); W(cu + (su2 * hu) / 2, cv + sv2 * (hv - (hv * f) / 2), hu - 0.5, hv * f); } }   // dört küçük ev
          else { const t2 = Math.min(lerp(6.5, 8.5, r7), hv * 0.6), ust = r8 < 0.5 ? -1 : 1; W(cu, cv + ust * (hv - t2 / 2), 2 * hu, t2); W(cu + (r9 < 0.5 ? -1 : 1) * hu * 0.3, cv + ust * (hv - t2 * 1.5), 2 * hu * 0.7, t2); }    // çift sıra + bahçe
          if (L.length > l0) { sokak.parsel(g, a, i, j, k, c, birles, nr, d, o, (px, pz) => sokGec(b, px, pz, d)); if (sokGec(b, x, z, d) && Yb(x, z) > 1) sokak.avluEkle({ x, z, a }, hu, hv, d, o, r6 < 0.42 ? r9 * 0.6 : 0.3 + r9 * 0.7); }
        } } } };

  // ---- plansız yerleşim: dolambaçlı sokaklar boyunca düzensiz evler ----
  const organik = (b, bi, L, onceki) => { const tip = EVTIP[b.tip], R = rnd(bi * 13 + 5); R();
    const xs = b.poly.map((p) => p[0]), zs = b.poly.map((p) => p[1]), xa = Math.min(...xs), xb = Math.max(...xs), za = Math.min(...zs), zb = Math.max(...zs), rmax = Math.max(...b.poly.map((p) => Math.hypot(p[0] - b.oz[0], p[1] - b.oz[1])));
    let alan = 0; for (let i = 0, j = b.poly.length - 1; i < b.poly.length; j = i++) alan += b.poly[j][0] * b.poly[i][1] - b.poly[i][0] * b.poly[j][1]; alan = Math.abs(alan) / 2;
    // sokaklar: merkezden dışa kıvrılarak giden kollar ve yan dallar
    const sokak_ = [], kol = (x, z, yon, n, dal) => { const h = [[x, z]]; for (let s = 0; s < n; s++) { yon += (R() - 0.5) * 0.75; x += Math.cos(yon) * 20; z += Math.sin(yon) * 20; if (s > 0 && !icinde(b.poly, x, z)) break; h.push([x, z]); if (dal && s > 0 && R() < 0.34) kol(x, z, yon + (R() < 0.5 ? 1 : -1) * (1.0 + R() * 0.8), 2 + ((R() * 6) | 0), false); } if (h.length > 1) sokak_.push(h); };
    const nk = 4 + ((R() * 3) | 0), y0 = R() * 6.283; for (let i = 0; i < nk; i++) kol(b.oz[0], b.oz[1], y0 + ((i + (R() - 0.5) * 0.6) * 6.283) / nk, Math.ceil(rmax / 20) + 2, true);
    const yakin = (x, z) => { let m = 1e9, yon = 0; for (const h of sokak_) for (let i = 0; i + 1 < h.length; i++) { const p = h[i], r = h[i + 1], dx = r[0] - p[0], dz = r[1] - p[1], t = clamp(((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz), 0, 1), u = Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t); if (u < m) { m = u; yon = Math.atan2(dz, dx); } } return [m, yon]; };
    const evYakin = (x, z, r) => { for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++) for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) for (const e of H.get(i * 100003 + j) || []) if (Math.hypot(e.x - x, e.z - z) < r + e.r) return true; return false; };
    const HC = 16, H = new Map(), koy = (e) => { const k = Math.floor(e.x / HC) * 100003 + Math.floor(e.z / HC); (H.get(k) || H.set(k, []).get(k)).push(e); };
    const cakis = (x, z, r, haric) => { const i0 = Math.floor(x / HC), j0 = Math.floor(z / HC); for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const l = H.get(i * 100003 + j); if (l) for (const e of l) if (e !== haric && Math.hypot(e.x - x, e.z - z) < e.r + r) return true; } return false; };
    const hedef = Math.round((alan / (tip.cu * tip.cv)) * b.sik * 0.8); let n = 0;
    for (let dene = 0; dene < hedef * 60 && n < hedef; dene++) { const x = lerp(xa, xb, R()), z = lerp(za, zb, R()), r1 = R(), r2 = R(), r3 = R(), r4 = R(), r5 = R(), r6 = R(), r7 = R(), r8 = R(), r9 = R(), r10 = R(), r11 = R();
      if (!icinde(b.poly, x, z)) continue; const [ds, ys] = yakin(x, z), kume = vnoise(x + bi * 517, z - bi * 211, 70);
      if (ds < 3.4 || r1 > (ds < 24 ? 0.5 + 0.5 * kume : 0.03 + 0.3 * kume * kume)) continue;                 // sokak boş kalır; evler sokağa yakın kümelenir
      const w = lerp(tip.w[0], tip.w[1], r2) * 1.06, dd = w * (0.58 + r3 * 0.36), h = lerp(tip.h[0], tip.h[1], r4), r = 0.4 * Math.hypot(w, dd) + 0.6;
      if (cakis(x, z, r) || (b.dok && sacakta(x, z))) continue; const kd = b.dok ? karaYil(b, x, z, r, b.t[0]) : b.t[0]; if (kd === null || !uygun(b, x, z, r * 0.75, onceki, kd)) continue; parsel++;
      const gx = Yb(x + 6, z) - Yb(x - 6, z), gz = Yb(x, z + 6) - Yb(x, z - 6);
      let yon = (ds < 26 ? ys : Math.hypot(gx, gz) > 1.1 ? Math.atan2(gz, gx) + Math.PI / 2 : vnoise(x - bi * 97, z + bi * 311, 110) * 6.283) + (r5 - 0.5) * 0.5 + (r6 < 0.22 ? Math.PI / 2 : 0);
      const cy = Math.cos(yon), sy = Math.sin(yon), uz = clamp(Math.hypot(x - b.oz[0], z - b.oz[1]) / rmax + (r7 - 0.5) * 0.3, 0, 1), [d1, o] = omurYil(b, uz), d = Math.max(d1, kd), renk = 0.86 + r8 * 0.24, ev = { x, z, r };
      kanat(L, x, z, yon, w, dd, h, d, o, renk); koy(ev); n++;
      if (r9 < 0.4) { const aw = w * (0.42 + r10 * 0.2), ad = dd * (0.6 + r11 * 0.35), lu = ((r10 < 0.5 ? -1 : 1) * (w - aw)) / 2, lv = ((r11 < 0.5 ? -1 : 1) * (dd + ad) * 0.48), ax = x + lu * cy - lv * sy, az = z + lu * sy + lv * cy, ar = 0.4 * Math.hypot(aw, ad);       // ek kanat (L biçimi)
        if (!cakis(ax, az, ar, ev) && uygun(b, ax, az, ar * 0.75, onceki, d)) { const uzun = aw >= ad; kanat(L, ax, az, uzun ? yon : yon + Math.PI / 2, uzun ? aw : ad, uzun ? ad : aw, h * (0.7 + 0.2 * r5), d, o, renk * 0.97); koy({ x: ax, z: az, r: ar }); } }
      if (R() < 0.32) { const w2 = w * (0.75 + R() * 0.4), d2 = dd * (0.8 + R() * 0.3), yn = (R() < 0.5 ? -1 : 1), kay = (R() - 0.5) * 2.4, bx = x + yn * ((w + w2) / 2) * cy - kay * sy, bz = z + yn * ((w + w2) / 2) * sy + kay * cy, br = 0.4 * Math.hypot(w2, d2) + 0.4;   // bitişik komşu
        if (icinde(b.poly, bx, bz) && !cakis(bx, bz, br * 0.9, ev) && uygun(b, bx, bz, br * 0.75, onceki, d)) { parsel++; kanat(L, bx, bz, yon + (R() - 0.5) * 0.14, w2, d2, lerp(tip.h[0], tip.h[1], R()), d, o, 0.86 + R() * 0.24); koy({ x: bx, z: bz, r: br }); n++; } } }
    const tur = b.tip === 'turk' || b.tip === 'bizans' ? 'kaldirim' : 'toprak', gen = b.dok ? 4.6 : b.tip === 'turk' ? 4.4 : 3.8;            // yol, yakınında ev varsa çizilir
    for (const h of sokak_) { const P = boyla(h, 10); let par = []; const bit = () => { if (par.length > 1) { const m = par[par.length >> 1], uz = clamp(Math.hypot(m[0] - b.oz[0], m[1] - b.oz[1]) / rmax, 0, 1), [d, o] = omurYil(b, uz), kd = b.dok ? karaYil(b, m[0], m[1], 4, b.t[0]) : b.t[0]; if (kd !== null) sokak.yolEkle(par, gen, Math.max(d, kd), o, tur); } par = []; };
      for (const p of P) { if (icinde(b.poly, p[0], p[1]) && evYakin(p[0], p[1], 20) && sokGec(b, p[0], p[1], b.t[1])) { par.push(p); if (par.length > 5) { const son = par[par.length - 1]; bit(); par.push(son); } } else bit(); } bit(); } };

  BOLGE.forEach((b, bi) => { const L = (evler[b.tip] ||= { list: [] }).list, onceki = BOLGE.slice(0, bi).filter((o) => Math.min(o.t[3], b.t[3]) - Math.max(o.t[0], b.t[0]) > 50).map((o) => o.poly);
    (b.tip === 'roma' && !b.dok ? planli : organik)(b, bi, L, onceki); });
  for (const [tn, E] of Object.entries(evler)) { const t = EVTIP[tn], k = makeKit(F0), cW = k.K(...t.duvar), cR = k.K(...t.cati);
    k.box(-0.5, 0.5, 0, 1, -0.5, 0.5, cW, 'bt'); if (t.duz) { k.box(-0.54, 0.54, 1, 1.07, -0.54, 0.54, cR, 'b'); } else { k.quad([-0.56, 1, -0.56], [0.56, 1, -0.56], [0.56, 1.3, 0], [-0.56, 1.3, 0], cR, [0, 1, -1]); k.quad([-0.56, 1, 0.56], [0.56, 1, 0.56], [0.56, 1.3, 0], [-0.56, 1.3, 0], cR, [0, 1, 1]); k.tri([-0.5, 1, -0.5], [-0.5, 1, 0.5], [-0.5, 1.3, 0], cW, [-1, 0, 0]); k.tri([0.5, 1, -0.5], [0.5, 1, 0.5], [0.5, 1.3, 0], cW, [1, 0, 0]); }
    E.mesh = new THREE.InstancedMesh(k.geometry(THREE), G.ev(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), tn, EVG[tn]), E.list.length); E.mesh.castShadow = E.mesh.receiveShadow = true; E.mesh.frustumCulled = false; for (let i = 0; i < E.list.length; i++) E.mesh.setColorAt(i, new THREE.Color(1, 1, 1)); E.mesh.count = 0; scene.add(E.mesh); E.list.sort((p, q2) => p.d - q2.d); } }
MEYDAN.forEach((m) => sokak.meydanEkle(m, -30, 640)); M.__sokak = sokak;
function durumAralik(d, a, b) { const L = d.yas; return !(L[L.length - 1][0] < a && ['y', 'g'].includes(L[L.length - 1][1])) && L[0][0] < b; }
function evleriGuncelle() { const c = new THREE.Color(); for (const E of Object.values(evler)) { let n = 0; for (const e of E.list) { if (e.d > S.yil) break; if (e.o <= S.yil) continue; E.mesh.setMatrixAt(n, e.m); E.mesh.setColorAt(n, c.setScalar(e.c)); n++; } E.mesh.count = n; E.mesh.instanceMatrix.needsUpdate = true; if (E.mesh.instanceColor) E.mesh.instanceColor.needsUpdate = true; } }

// ---------- bugünkü Selçuk: binalar, yollar, demiryolu ----------
const selcukV = []; let binaMesh, binaYil = [];
{ const B = D.bina.map((b) => { let cx = 0, cz = 0; const n = (b.length - 2) / 2; for (let i = 0; i < n; i++) { cx += b[2 + 2 * i]; cz += b[3 + 2 * i]; } cx /= n; cz /= n; const r = hash2(Math.round(cx), Math.round(cz)), uz = Math.hypot(cx - 3900, cz + 480); return { b, cx, cz, n, yil: b[1] ? 1960 : Math.round(1925 + clamp(uz / 1500, 0, 1) * 60 + r * 28) }; }).sort((p, q) => p.yil - q.yil);
  const k = makeKit(F0), duv = [[236, 230, 220], [226, 214, 196], [240, 236, 228], [214, 206, 192]].map((c) => k.K(...c)), cat = [k.K(...RENK.kiremit), k.K(...RENK.kiremit2), k.K(196, 192, 186)];
  const isaret = new Uint8Array(NV);
  for (const e of B) { const P = []; for (let i = 0; i < e.n; i++) P.push([e.b[2 + 2 * i], e.b[3 + 2 * i]]); const y = Yb(e.cx, e.cz), h = e.b[0], r = hash2(Math.round(e.cx * 3), Math.round(e.cz * 3)), alan = Math.abs(k.area2(P)) / 2;
    try { k.slab(P, y - 2.5, y + h, duv[(r * 4) | 0], [], alan > 420 ? cat[2] : cat[r < 0.6 ? 0 : 1]); if (e.b[1]) { k.cyl(e.cx, e.cz, Math.sqrt(alan) * 0.3, y + h, y + h + 1, duv[2], 8); k.dome(e.cx, e.cz, Math.sqrt(alan) * 0.32, y + h + 1, k.K(...RENK.kursun), 8, 3, 0.7); } } catch (err) { /* bozuk çokgen */ }
    binaYil.push([e.yil, k.pos.length / 3]); const gi = clamp(Math.round((e.cz - Z0) / ST), 0, NZ - 1) * NX + clamp(Math.round((e.cx - X0) / ST), 0, NX - 1); if (!isaret[gi]) { isaret[gi] = 1; selcukV.push(gi); } }
  binaMesh = new THREE.Mesh(k.geometry(THREE), G.bina(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })))); binaMesh.castShadow = binaMesh.receiveShadow = true; binaMesh.frustumCulled = false; scene.add(binaMesh); }
const serit = (hatlar, wOf, renk, dy = 0.25) => { const pos = []; for (const h of hatlar) seritUcgen(pos, boyla(h.g, 22), wOf(h), (x, z) => Yb(x, z) + dy);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, vivid(new THREE.MeshLambertMaterial({ color: renk, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }))); m.receiveShadow = true; m.visible = false; scene.add(m); return m; };
const cift = (a) => { const g = []; for (let i = 0; i + 1 < a.length; i += 2) g.push([a[i], a[i + 1]]); return g; };
for (const y of D.yol) sokak.yeniYol(boyla(cift(y.slice(1)), 40), y[0] === 3 ? 10 : y[0] === 2 ? 6.5 : 4.6, y[0] >= 2 ? 1955 : 1975, 'asfalt', y[0] >= 2 ? [150, 149, 146] : [176, 172, 164]);
for (const p of D.patika) sokak.yeniYol(boyla(cift(p), 40), 3, 1960, 'toprak', [222, 206, 170]);
for (const y of YOL) sokak.kirYolu(boyla(y.hat, 30), y.w, y.y0, y.y1, y.tip === 'tas' ? 'tas' : 'toprak');
for (const d of DEFS) if (d.kur === 'cadde') sokak.caddeEkle(boyla(d.p.hat, 30), d.p.w, d.id === 'damianus' ? 0 : d.p.sutun === 0 ? 1.2 : d.p.cati ? 4.4 : 2.6, (yil) => !!durum(d, yil));
const ray = serit(D.ray.map((r) => ({ g: cift(r) })), () => 3.4, '#5b5148', 0.35), pist = serit(D.pist.map((g) => ({ g })), () => 28, '#77777a', 0.3);

// ---------- çevre: ağaçlar, kent dışı yollar, mezarlar, otoparklar (cevre.js) ----------
const selcukMask = new Uint8Array(NV); for (const k of selcukV) selcukMask[k] = 1;
const cevre = cevreKur({ THREE, scene, makeKit, F0, vivid, agacMat: (m) => G.agac(vivid(m)), tasMat: (m) => G.tas(vivid(m)), lin, Yb, Yc, Dn, sdYil, KY, Tb, Sl, OrV, kentYakin, selcukMask, NX, NZ, X0, Z0, X1, Z1, ST, hash2, rnd, lerp, clamp, sstep, icinde, D, CV, BOLGE, bolgeDolu, engel, engelHat, hatUzak, PHONE, YOL, NEKROPOL, seritUcgen, boyla });
M.__cevre = cevre;

// ---------- tekneler ----------
let tekneMesh;
{ const k = makeKit(F0), h = k.K(120, 84, 56), s = k.K(238, 228, 204), d = k.K(96, 66, 44);
  k.quad([-0.5, 0, 0], [0.3, 0, -0.16], [0.3, 0.13, -0.2], [-0.5, 0.2, 0], h, [0, 0.2, -1]); k.quad([-0.5, 0, 0], [0.3, 0, 0.16], [0.3, 0.13, 0.2], [-0.5, 0.2, 0], h, [0, 0.2, 1]); k.quad([0.3, 0, -0.16], [0.5, 0.05, 0], [0.5, 0.22, 0], [0.3, 0.13, -0.2], h, [1, 0.2, -1]); k.quad([0.3, 0, 0.16], [0.5, 0.05, 0], [0.5, 0.22, 0], [0.3, 0.13, 0.2], h, [1, 0.2, 1]);
  k.quad([-0.5, 0.2, 0], [0.3, 0.13, -0.2], [0.5, 0.22, 0], [0.3, 0.13, 0.2], d, [0, 1, 0]); k.box(-0.012, 0.012, 0.1, 0.62, -0.012, 0.012, d, 'b'); k.quad([0, 0.22, -0.2], [0, 0.22, 0.2], [0, 0.56, 0.17], [0, 0.56, -0.17], s, [1, 0, 0]);
  tekneMesh = new THREE.InstancedMesh(k.geometry(THREE), vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), TEKNE.length); tekneMesh.castShadow = true; tekneMesh.frustumCulled = false; scene.add(tekneMesh); }
function tekneGuncelle() { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0); let n = 0; for (const [x, z, a, y0, y1, L] of TEKNE) { if (S.yil < y0 || S.yil >= y1 || Dn(x, z) > -6) continue; q.setFromAxisAngle(up, -rad(a)); tekneMesh.setMatrixAt(n++, m4.compose(new THREE.Vector3(x, -0.25, z), q, new THREE.Vector3(L, L, L))); } tekneMesh.count = n; tekneMesh.instanceMatrix.needsUpdate = true; }

// ---------- etiketler ----------
const labBox = $('labels'), labels = [];
const grupYapi = {}; for (const y of YAPI) (grupYapi[y.d.g] ||= []).push(y);
for (const [id, g] of Object.entries(GRUP)) { const ys = grupYapi[id]; if (!ys) continue; const ana = ys.find((y) => !y.d.dunya) || ys[0], d = ana.d; let p;
  if (d.dunya) { const h = Array.isArray(d.p.hat[0][0]) ? d.p.hat[0] : d.p.hat, c = h[(h.length / 2) | 0]; p = new THREE.Vector3(c[0], Yb(c[0], c[1]) + d.H + 4, c[1]); } else p = new THREE.Vector3(d.x, d.y0 + d.H + 3, d.z);
  const el = document.createElement('div'); el.className = 'lab on' + g.on; el.dataset.g = id; labBox.appendChild(el); labels.push({ el, p, g: id, on: g.on, _s: 0 }); }
for (const a of ALAN) { const el = document.createElement('div'); el.className = 'lab area'; labBox.appendChild(el); labels.push({ el, p: new THREE.Vector3(a[2], Math.max(Yb(a[2], a[3]), 0) + 30, a[3]), area: a, on: 1, _s: 0 }); }
M.__labels = labels;
const metinYaz = () => { for (const l of labels) l.el.textContent = l.area ? (DIL === 'tr' ? l.area[0] : l.area[1]) : T_(GRUP[l.g].ad).replace(/ \(.*\)$/, ''); };
const grupGorunur = (id) => grupYapi[id].some((y) => y.goster && y.goster.material !== MAT.hayal);
const v4 = new THREE.Vector3();
function etiketGuncelle() {
  const W = innerWidth, H = innerHeight, yuru = S.yuru.on, dKam = yuru ? 0 : camera.position.distanceTo(controls.target), dolu = [];
  const sira = labels.map((l) => { let gor = l.area ? S.yil >= l.area[4] && S.yil < l.area[5] : grupGorunur(l.g); const dz = camera.position.distanceTo(l.p); if (gor && !l.area) gor = yuru ? dz < 450 : dKam > 5200 ? !!GRUP[l.g].uzak : l.on === 1 ? true : l.on === 2 ? dKam < 3600 : dKam < 1500; if (gor && l.area && l.area[6] === 1 && dKam < 5200) gor = false; if (gor && l.area && l.area[6] === 2 && dKam > 3400) gor = false; if (gor && l.area && yuru) gor = false; return { l, gor, dz }; }).sort((a, b) => a.l.on - b.l.on || a.dz - b.dz);
  for (const { l, gor } of sira) { let s = 0; if (gor) { v4.copy(l.p).project(camera); if (v4.z < 1 && v4.z > -1 && Math.abs(v4.x) < 1.05 && Math.abs(v4.y) < 1.05) { const x = (v4.x * 0.5 + 0.5) * W, y = (-v4.y * 0.5 + 0.5) * H, w = l.el.textContent.length * 6.4 + 18, r = [x - w / 2, y - 24, x + w / 2, y + 2];
      if (S.sec === l.g || !dolu.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) { dolu.push(r); l.el.style.left = x.toFixed(1) + 'px'; l.el.style.top = y.toFixed(1) + 'px'; l.el.style.transform = 'translate(-50%,-100%)'; s = 1; } } }
    if (s !== l._s) { l._s = s; l.el.style.display = s ? 'block' : 'none'; } if (s) l.el.classList.toggle('sec', S.sec === l.g); }
}
labBox.addEventListener('click', (e) => { const g = e.target.dataset && e.target.dataset.g; if (g) sec(g, true); });

// ---------- zaman ----------
const yilYazi = (y) => { const r = Math.round(y); return r < 0 ? (DIL === 'tr' ? `MÖ ${-r}` : `${-r} BC`) : r >= 1900 ? String(r) : DIL === 'tr' ? `MS ${r}` : `AD ${r}`; };
const sTOy = (s) => { const i = clamp(Math.floor(s), 0, DONEM.length - 2), f = s - i; return lerp(DONEM[i].yil, DONEM[i + 1].yil, f); };
const yTOs = (y) => { let i = 0; while (i + 2 < DONEM.length && DONEM[i + 1].yil <= y) i++; return i + clamp((y - DONEM[i].yil) / (DONEM[i + 1].yil - DONEM[i].yil), 0, 1); };
function yilAyarla(yil, capa = null) {
  S.yil = yil; S.capa = capa !== null; if (capa !== null) S.donem = capa; else { let i = 0; while (i + 1 < DONEM.length && DONEM[i + 1].yil <= yil) i++; S.donem = i; }
  const kiyiDegisti = araziGuncelle(yil); yapilariGuncelle(); evleriGuncelle(); sokak.guncelle(yil, kiyiDegisti); tekneGuncelle(); cevre.guncelle(yil, kiyiDegisti);
  { let n = 0; for (const [y, c] of binaYil) { if (y > yil) break; n = c; } binaMesh.geometry.setDrawRange(0, n); binaMesh.visible = n > 0; }
  ray.visible = yil >= 1862; pist.visible = yil >= 1995;
  if (S.yil >= 1934 !== akarsuGuncelle._son) { akarsuGuncelle._son = S.yil >= 1934; akarsuGuncelle(); }
  arayuzGuncelle(); shadowSoon(60); M.__dirty = true;
}

// ---------- arayüz ----------
const ui = { kart: $('kart'), cips: $('cips'), sl: $('hour'), yt: $('hourtxt'), bilgi: $('bilgi') };
DONEM.forEach((d, i) => { const b = document.createElement('button'); b.className = 'cip'; b.dataset.i = i; b.onclick = () => donemeGit(i); ui.cips.appendChild(b); });
ui.sl.max = DONEM.length - 1; ui.sl.step = 0.002;
ui.sl.addEventListener('input', () => { S.oyna = false; const s = parseFloat(ui.sl.value), i = Math.round(s); if (Math.abs(s - i) < 0.012) yilAyarla(DONEM[i].yil, i); else yilAyarla(sTOy(s)); });
function donemeGit(i) { i = clamp(i, 0, DONEM.length - 1); S.oyna = false; ui.sl.value = i; yilAyarla(DONEM[i].yil, i); const c = ui.cips.children[i]; if (c && c.scrollIntoView) c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
const adlar = (set) => [...set].filter((g) => GRUP[g]).map((g) => `<button class="yb" data-g="${g}">${T_(GRUP[g].ad).replace(/ \(.*\)$/, '')}</button>`).join('');
function arayuzGuncelle() {
  const d = DONEM[S.donem]; ui.yt.textContent = yilYazi(S.yil); balonYaz(); if (document.activeElement !== ui.sl) ui.sl.value = S.capa ? S.donem : yTOs(S.yil);
  [...ui.cips.children].forEach((c, i) => { c.classList.toggle('on', i === S.donem); c.classList.toggle('tam', i === S.donem && S.capa); });
  $('k-no').textContent = `${String(S.donem + 1).padStart(2, '0')} / ${DONEM.length}`; $('k-yil').textContent = S.capa ? yilYazi(d.yil) : yilYazi(S.yil); $('k-ad').textContent = T_(d.ad); $('k-alt').textContent = T_(d.alt); $('k-metin').textContent = T_(d.metin);
  $('k-olay').innerHTML = d.olay.map((o) => `<li><b>${DIL === 'tr' ? o[0] : trYil(o[0])}</b> ${DIL === 'tr' ? o[1] : o[2]}</li>`).join('');
  const y = adlar(degisim.yeni), k = adlar(new Set([...degisim.yitik].filter((g) => !degisim.yeni.has(g))));
  $('k-deg').innerHTML = S.capa && S.vurgu && S.donem > 0 ? `${y ? `<div class="dg yeni"><span>${DIL === 'tr' ? 'Bu dönemde eklenen' : 'Added in this period'}</span>${y}</div>` : ''}${k ? `<div class="dg yitik"><span>${DIL === 'tr' ? 'Yıkılan / terk edilen' : 'Destroyed / abandoned'}</span>${k}</div>` : ''}` : '';
  if (S.sec) bilgiYaz();
}
// zaman çubuğu: olay işaretleri ve yaklaşınca açılan balon
{ const t = $('tikler'); for (const o of OLAYLAR) { const i = document.createElement('i'); i.style.left = ((yTOs(o[0]) / (DONEM.length - 1)) * 100).toFixed(2) + '%'; t.appendChild(i); } }
function balonYaz() { const b = $('balon'), s = S.capa ? S.donem : yTOs(S.yil); let en = null, ed = 0.045; if (!S.capa) for (const o of OLAYLAR) { const u = Math.abs(yTOs(o[0]) - s); if (u < ed) { ed = u; en = o; } }
  if (!en) { b.hidden = true; return; } b.hidden = false; b.innerHTML = `<b>${yilYazi(en[0])}</b>${DIL === 'tr' ? en[1] : en[2]}`; const W = $('cubuk').clientWidth, w = b.offsetWidth, x = 9 + (W - 18) * (yTOs(en[0]) / (DONEM.length - 1)); b.style.left = clamp(x - w / 2, 0, Math.max(0, W - w)) + 'px'; }
// Türkçe yıl kalıplarını İngilizceye çevirir (olay satırlarının ilk sütunu)
function trYil(s) { const ord = (n) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'), yy = (m) => m.split('–').map((q) => ord(parseInt(q))).join('–');
  return s.replace(/(MÖ|MS) ([\d.–]+?)\.? binyıl( başı| sonu)?/g, (_, e, n, k) => `${k === ' başı' ? 'early ' : k === ' sonu' ? 'late ' : ''}${yy(n.replace(/\./g, ''))} millennium ${e === 'MÖ' ? 'BC' : 'AD'}`)
    .replace(/(MÖ |MS )?(\d+)\.(?:–(\d+)\.)? yy(’a kadar)?( başı| sonu| ortası| 2\. yarısı)?(?: \(\?\))?/g, (m, e, a, b, kad, k) => `${kad ? 'until the ' : ''}${k === ' başı' ? 'early ' : k === ' sonu' ? 'late ' : k === ' ortası' ? 'mid-' : k === ' 2. yarısı' ? 'later ' : ''}${ord(+a)}${b ? '–' + ord(+b) : ''} c.${e === 'MÖ ' ? ' BC' : e === 'MS ' ? ' AD' : ''}${m.endsWith('(?)') ? ' (?)' : ''}`)
    .replace(/MÖ ([\d–\/]+)(’ten sonra|’den önce)?( dolayı)?/g, (_, n, k, d) => `${d ? 'c. ' : ''}${k === '’ten sonra' ? 'after ' : k === '’den önce' ? 'before ' : ''}${n} BC`).replace(/MS ([\d–\/]+)(’ten sonra|’den önce)?( dolayı)?/g, (_, n, k, d) => `${d ? 'c. ' : ''}${k === '’ten sonra' ? 'after ' : k === '’den önce' ? 'before ' : ''}AD ${n}`)
    .replace(/^(\d{3,4})(?:–(\d{3,4}))? dolayı$/, 'c. $1').replace(/(\d{4})’l[ae]r/g, '$1s').replace(/(\d+)’lar/g, '$1s').replace('Temmuz', 'July').replace(' dolayı', ' (c.)'); }
$('kart').addEventListener('click', (e) => { const g = e.target.dataset && e.target.dataset.g; if (g) sec(g, true); });
$('k-kat').onclick = () => { const k = $('kart').classList.toggle('kapali'); $('k-kat').setAttribute('aria-expanded', String(!k)); };
$('b-once').onclick = () => donemeGit(S.capa ? S.donem - 1 : S.donem); $('b-sonra').onclick = () => donemeGit(S.donem + 1);
$('b-oyna').onclick = () => { S.oyna = !S.oyna; if (S.oyna && S.yil >= 2025) { ui.sl.value = 0; yilAyarla(DONEM[0].yil, 0); } $('b-oyna').textContent = S.oyna ? '❚❚' : '▶'; };
$('b-vurgu').onclick = () => { S.vurgu = !S.vurgu; $('b-vurgu').classList.toggle('on', S.vurgu); yilAyarla(S.yil, S.capa ? S.donem : null); };
$('b-dil').onclick = () => { DIL = DIL === 'tr' ? 'en' : 'tr'; try { localStorage.setItem('efes_dil', DIL); } catch (e) { /* yok */ } dilYaz(); };
function dilYaz() { document.documentElement.lang = DIL; $('b-dil').textContent = DIL === 'tr' ? 'EN' : 'TR'; [...ui.cips.children].forEach((c, i) => { c.innerHTML = `<b>${yilYazi(DONEM[i].yil)}</b><span>${T_(DONEM[i].ad)}</span>`; });
  for (const el of document.querySelectorAll('[data-tr]')) el.textContent = el.dataset[DIL]; metinYaz(); arayuzGuncelle(); M.__dirty = true; }
// bilgi kartı
const KES = { k: { tr: 'Kaynakla doğrulandı', en: 'Checked against sources' }, y: { tr: 'Yaklaşık tarih', en: 'Approximate dating' }, t: { tr: 'Tartışmalı', en: 'Disputed' } };
const DUR = { i: { tr: 'yapım hâlinde', en: 'under construction' }, t: { tr: 'ayakta', en: 'standing' }, h: { tr: 'hasarlı', en: 'damaged' }, r: { tr: 'harabe', en: 'in ruins' }, z: { tr: 'yalnız temelleri', en: 'foundations only' }, yok: { tr: 'yok / toprak altında', en: 'not there / buried' } };
function bilgiYaz() { const g = GRUP[S.sec]; if (!g) return; const ys = grupYapi[S.sec], en = ys.map((y) => durum(y.d, S.yil)).filter(Boolean)[0];   // grubun ana yapısı: listede ilk sıradaki, o yıl var olan
  ui.bilgi.innerHTML = `<button class="kapat" id="bl-kapat" aria-label="kapat">✕</button><div class="tur">${T_(g.tur)}</div><h2>${T_(g.ad)}</h2>
  <div class="durum"><b>${yilYazi(S.yil)}</b> · ${T_(DUR[en ? en.s : 'yok'])}</div><p>${T_(g.ozet)}</p>
  ${g.olay.length ? `<ul class="olay">${g.olay.map((o) => `<li><b>${DIL === 'tr' ? o[0] : trYil(o[0])}</b> ${DIL === 'tr' ? o[1] : o[2]}</li>`).join('')}</ul>` : ''}
  <div class="kes k-${g.kes}">${T_(KES[g.kes])}</div><div class="kay">${DIL === 'tr' ? 'Kaynak' : 'Sources'}: ${g.kay.map((k) => (KAYNAK[k].url ? `<a href="${KAYNAK[k].url}" target="_blank" rel="noopener">${kisaKaynak(k)}</a>` : kisaKaynak(k))).join(' · ')}</div>`;
  ui.bilgi.hidden = false; $('bl-kapat').onclick = () => sec(null); }
const kisaKaynak = (k) => ({ oeai: 'ÖAI', scherrer: 'Scherrer 2007', groh: 'Groh 2006', kraft07: 'Kraft vd. 2007', kraft11: 'Kraft vd. 2011', stock13: 'Stock vd. 2013', tdv: 'TDV İslâm Ans.', wiki: 'Wikipedia', genel: DIL === 'tr' ? 'genel yayınlar' : 'general literature', osm: 'OpenStreetMap', dem: 'Copernicus DEM' }[k]);
function sec(g, uc = false) { S.sec = g; if (!g) { ui.bilgi.hidden = true; } else { bilgiYaz(); if (uc) { const l = labels.find((q) => q.g === g); if (l) ucGit(l.p, PHONE ? 520 : 420); } } yapilariGuncelle(); M.__dirty = true; }
// kaynaklar
$('b-yer').onclick = () => { const k = $('kaynak'), ad = (g) => T_(GRUP[g].ad), L = Object.keys(GRUP).filter((g) => grupYapi[g]).sort((a, b) => ad(a).replace(/^[“"]/, '').localeCompare(ad(b).replace(/^[“"]/, ''), DIL));
  const ilk = (g) => { const y = grupYapi[g][0].d.yas, t = y.find((r) => r[1] === 't') || y[0]; return t[0] + 1; };
  k.hidden = false; $('ky-ic').innerHTML = `<button class="kapat" id="ky-kapat">✕</button><h2>${DIL === 'tr' ? 'Yerler' : 'Places'} <small style="font:500 12px system-ui;color:#7a6c5c">${L.length} · ${yilYazi(S.yil)}</small></h2><input id="yer-ara" type="search" placeholder="${DIL === 'tr' ? 'Ara…' : 'Search…'}" autocomplete="off">
  <div id="yer-liste">${L.map((g) => { const var_ = grupGorunur(g), en = var_ ? grupYapi[g].map((y) => durum(y.d, S.yil)).filter(Boolean)[0] : null; return `<button class="yr${var_ ? '' : ' yok'}" data-g="${g}"><b>${ad(g)}</b><span>${T_(GRUP[g].tur)}</span><i>${var_ ? T_(DUR[en ? en.s : 't']) : (DIL === 'tr' ? 'bu yılda yok → ' : 'not in this year → ') + yilYazi(ilk(g))}</i></button>`; }).join('')}</div>`;
  $('ky-kapat').onclick = () => { k.hidden = true; };
  $('yer-ara').oninput = (e) => { const q = e.target.value.toLocaleLowerCase(DIL); for (const b of $('yer-liste').children) b.style.display = b.textContent.toLocaleLowerCase(DIL).includes(q) ? '' : 'none'; };
  $('yer-liste').onclick = (e) => { const b = e.target.closest('.yr'); if (!b) return; const g = b.dataset.g; k.hidden = true; if (!grupGorunur(g)) { const y = ilk(g); S.oyna = false; ui.sl.value = yTOs(y); yilAyarla(y); } sec(g, true); }; };
$('b-kaynak').onclick = () => { const k = $('kaynak'); k.hidden = false; $('ky-ic').innerHTML = `<button class="kapat" id="ky-kapat">✕</button><h2>${DIL === 'tr' ? 'Kaynaklar ve yöntem' : 'Sources and method'}</h2>
  <p>${DIL === 'tr' ? 'Bu harita bir yeniden canlandırmadır. Yapıların yerleri ve taban ölçüleri bugünkü kalıntılardan alındı; yükseklikler, cephe düzenleri ve sıradan evler şematiktir. Helenistik ve Roma kentinde evler, kazı ve jeofizikle saptanan sokak ızgarasına (43,8 × 104,7 m’lik yapı adaları) göre dizildi; tek tek evlerin planı temsilîdir. Öteki dönemlerin yerleşimleri plansız köy ve kasaba dokusu olarak canlandırıldı. Kıyı çizgisi on bir ayrı yıl için yayımlanmış jeoarkeoloji haritalarına göre çizildi, aradaki yıllar bunların arasında yumuşak geçişle hesaplanır; delta önünün tam biçimi tahmindir. Her yapının kartında tarihin ne kadar güvenilir olduğu yazar.' : 'This map is a reconstruction. Building positions and footprints come from the surviving remains; heights, façade layouts and ordinary houses are schematic. In the Hellenistic and Roman city the houses follow the street grid established by excavation and geophysics (blocks of 43.8 × 104.7 m); individual house plans are representative. Settlements of other periods are shown as unplanned village and town fabric. The coastline was drawn for eleven separate years from published geoarchaeological maps and is interpolated smoothly in between; the exact shape of the delta front is conjectural. Each building card states how reliable its dating is.'}</p>
  <ul>${Object.values(KAYNAK).map((s) => `<li>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.ad}</a>` : s.ad}</li>`).join('')}</ul>`; $('ky-kapat').onclick = () => { k.hidden = true; }; };

// ---------- kamera: uçuş, seçim, yürüyüş ----------
let ucus = null;
function ucGit(p, uzak) { const t0 = controls.target.clone(), c0 = camera.position.clone(), yon = c0.clone().sub(t0); yon.y = Math.max(yon.y, yon.length() * 0.45); yon.setLength(uzak); const t1 = new THREE.Vector3(p.x, Math.max(0, p.y - 12), p.z); ucus = { t0, c0, t1, c1: t1.clone().add(yon), s: performance.now(), ms: 900 }; }
const ray3 = new THREE.Raycaster(), fare = new THREE.Vector2(); let bas = null;
renderer.domElement.addEventListener('pointerdown', (e) => { bas = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', (e) => { if (!bas || Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 7 || performance.now() - bas.t > 450) return; fare.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray3.setFromCamera(fare, camera);
  const hit = ray3.intersectObjects(YAPI.map((y) => y.goster).filter(Boolean), false)[0]; if (hit) sec(hit.object.userData.yapi.d.g); else if (S.sec) sec(null); });
// yürüyüş
const Yw = S.yuru, tus = {}, joy = { x: 0, y: 0, id: null };
addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; tus[e.code] = true; if (Yw.on) M.__dirty = true; if (e.code === 'ArrowRight' && !Yw.on) donemeGit(S.donem + 1); if (e.code === 'ArrowLeft' && !Yw.on) donemeGit(S.capa ? S.donem - 1 : S.donem); if (e.code === 'Escape' && Yw.on) yuruKapat(); });
addEventListener('keyup', (e) => { tus[e.code] = false; });
function yuruAc() { const t = controls.target; Yw.on = true; Yw.x = clamp(t.x, X0 + 50, X1 - 50); Yw.z = clamp(t.z, Z0 + 50, Z1 - 50);
  evIzKur(); for (let q = 0, x0 = Yw.x, z0 = Yw.z; q < 400 && evIcinde(Yw.x, Yw.z, 1.5); q++) { const ro = 1.6 * Math.sqrt(q + 1); Yw.x = x0 + ro * Math.cos(q * 2.4); Yw.z = z0 + ro * Math.sin(q * 2.4); }   // evin içinde başlamasın: en yakın açık yere
  Yw.yaw = Math.atan2(t.x - camera.position.x, -(t.z - camera.position.z)); Yw.pitch = -0.04; controls.enabled = false; camera.near = 0.5; camera.far = 40000; camera.fov = 62; camera.updateProjectionMatrix(); document.body.classList.add('yuru'); yapilariGuncelle(); shadowSoon(10); M.__dirty = true; }
function yuruKapat() { Yw.on = false; controls.enabled = true; camera.near = 15; camera.far = 60000; camera.fov = 38; camera.updateProjectionMatrix(); const y = Math.max(0, Yc(Yw.x, Yw.z)); controls.target.set(Yw.x + Math.sin(Yw.yaw) * 60, y, Yw.z - Math.cos(Yw.yaw) * 60); camera.position.set(Yw.x - Math.sin(Yw.yaw) * 260, y + 260, Yw.z + Math.cos(Yw.yaw) * 260); document.body.classList.remove('yuru'); yapilariGuncelle(); shadowSoon(10); M.__dirty = true; }
$('b-yuru').onclick = () => (Yw.on ? yuruKapat() : yuruAc()); $('b-cik').onclick = yuruKapat;
{ const j = $('joy'), kn = $('joy-k'); const set = (e) => { const r = j.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), L = Math.max(1, Math.hypot(dx, dy)); joy.x = dx / L; joy.y = dy / L; kn.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; M.__dirty = true; };
  j.addEventListener('pointerdown', (e) => { joy.id = e.pointerId; j.setPointerCapture(e.pointerId); set(e); e.stopPropagation(); }); j.addEventListener('pointermove', (e) => { if (joy.id === e.pointerId) set(e); });
  const bit = (e) => { if (joy.id === e.pointerId) { joy.id = null; joy.x = joy.y = 0; kn.style.transform = ''; } }; j.addEventListener('pointerup', bit); j.addEventListener('pointercancel', bit);
  let bak = null; const el = renderer.domElement; el.addEventListener('pointerdown', (e) => { if (Yw.on) bak = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  el.addEventListener('pointermove', (e) => { if (Yw.on && bak && bak.id === e.pointerId) { Yw.yaw -= (e.clientX - bak.x) * 0.0042; Yw.pitch = clamp(Yw.pitch + (e.clientY - bak.y) * 0.0034, -1.1, 1.2); bak.x = e.clientX; bak.y = e.clientY; M.__dirty = true; } });
  const birak = (e) => { if (bak && bak.id === e.pointerId) bak = null; }; el.addEventListener('pointerup', birak); el.addEventListener('pointercancel', birak); }
// yürüyüşte çarpışma: sıradan evler taban dikdörtgeniyle, anıtlar bel hizasından atılan ışınla (kapıdan, sütun arasından geçilir)
const rcY = new THREE.Raycaster(), vO = new THREE.Vector3(), vD = new THREE.Vector3(); let evIz = null, evIzYil = NaN, anitMesh = [];
function evIzKur() { evIz = new Map(); evIzYil = S.yil; const C = 24; for (const E of Object.values(evler)) for (const e of E.list) { if (e.d > S.yil) break; if (e.o <= S.yil) continue; const m = e.m.elements, w = Math.hypot(m[0], m[2]), dd = Math.hypot(m[8], m[10]), r = { x: m[12], z: m[14], ux: m[0] / w, uz: m[2] / w, hw: w / 2, hd: dd / 2 }, R = Math.hypot(r.hw, r.hd) + 1;
    for (let i = Math.floor((r.x - R) / C); i <= Math.floor((r.x + R) / C); i++) for (let j = Math.floor((r.z - R) / C); j <= Math.floor((r.z + R) / C); j++) { const k = i * 100003 + j; (evIz.get(k) || evIz.set(k, []).get(k)).push(r); } } }
const evIcinde = (x, z, pay) => { const l = evIz.get(Math.floor(x / 24) * 100003 + Math.floor(z / 24)); if (!l) return false; for (const r of l) { const dx = x - r.x, dz = z - r.z; if (Math.abs(dx * r.ux + dz * r.uz) < r.hw + pay && Math.abs(-dx * r.uz + dz * r.ux) < r.hd + pay) return true; } return false; };
function carp(x, z, dx, dz) { if (!evIz || Math.abs(S.yil - evIzYil) > 2) evIzKur(); const icte = evIcinde(x, z, 0.1);
  const serbest = (nx, nz) => { if (!icte && evIcinde(nx, nz, 0.45)) return false; const l = Math.hypot(nx - x, nz - z); if (l < 1e-5) return true;
    vO.set(x, Math.max(Yc(x, z), 0) + 1.0, z); vD.set((nx - x) / l, 0, (nz - z) / l); rcY.set(vO, vD); rcY.far = l + 0.7; const h = rcY.intersectObjects(anitMesh, false)[0]; return !h || h.distance < 0.12; };
  return serbest(x + dx, z + dz) ? [dx, dz] : serbest(x + dx, z) ? [dx, 0] : serbest(x, z + dz) ? [0, dz] : [0, 0]; }
function yuruAdim(dt) { const ileri = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - joy.y, yan = (tus.KeyD ? 1 : 0) - (tus.KeyA ? 1 : 0) + joy.x, don = (tus.ArrowRight ? 1 : 0) - (tus.ArrowLeft ? 1 : 0), hiz = (tus.ShiftLeft || tus.ShiftRight ? 26 : 7) * dt;
  if (don) Yw.yaw += don * dt * 1.6; if (ileri || yan) { anitMesh = YAPI.map((y) => y.goster).filter((m) => m && m.visible && m.isMesh); const [dx, dz] = carp(Yw.x, Yw.z, (Math.sin(Yw.yaw) * ileri + Math.cos(Yw.yaw) * yan) * hiz, (-Math.cos(Yw.yaw) * ileri + Math.sin(Yw.yaw) * yan) * hiz); Yw.x = clamp(Yw.x + dx, X0 + 20, X1 - 20); Yw.z = clamp(Yw.z + dz, Z0 + 20, Z1 - 20); }
  const y = Math.max(Yc(Yw.x, Yw.z), 0) + 1.7; camera.position.set(Yw.x, y, Yw.z); camera.lookAt(Yw.x + Math.sin(Yw.yaw) * Math.cos(Yw.pitch), y + Math.sin(Yw.pitch), Yw.z - Math.cos(Yw.yaw) * Math.cos(Yw.pitch)); if (ileri || yan || don) { M.__dirty = true; shadowSoon(400); } }
$('b-ev').onclick = () => { if (Yw.on) yuruKapat(); ucus = { t0: controls.target.clone(), c0: camera.position.clone(), t1: new THREE.Vector3(...ACILIS.t), c1: new THREE.Vector3(...ACILIS.p), s: performance.now(), ms: 900 }; };

// ---------- döngü ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); M.__dirty = true; });
let son = performance.now(), sonSu = 0; const SU_ANIM = !PHONE && Q.get('su') !== '0';
function kare(t) {
  requestAnimationFrame(kare); const dt = Math.min(0.1, (t - son) / 1000); son = t;
  if (S.oyna) { const s = Math.min(DONEM.length - 1, parseFloat(ui.sl.value) + dt * 0.22); ui.sl.value = s; const i = Math.round(s); if (s >= DONEM.length - 1) { S.oyna = false; $('b-oyna').textContent = '▶'; yilAyarla(DONEM[i].yil, i); } else yilAyarla(sTOy(s)); }
  if (ucus) { const f = clamp((t - ucus.s) / ucus.ms, 0, 1), e = f * f * (3 - 2 * f); controls.target.lerpVectors(ucus.t0, ucus.t1, e); camera.position.lerpVectors(ucus.c0, ucus.c1, e); if (f >= 1) ucus = null; M.__dirty = true; shadowSoon(); }
  if (Yw.on) yuruAdim(dt); else controls.update();
  if (shT && t > shT) { shT = 0; shadowFit(); }
  if (SU_ANIM && t - sonSu > 55) { sonSu = t; G.U.t.value = t / 1000; M.__dirty = true; }
  if (!M.__dirty) return; M.__dirty = false; GOK.izle();
  if (!Yw.on) { const y = Yc(camera.position.x, camera.position.z) + 12; if (camera.position.y < y) camera.position.y = y; }
  renderer.render(scene, camera); etiketGuncelle();
}
// ---------- başlangıç ----------
installNotes(M, $('bar'));
if (PHONE) $('kart').classList.add('kapali');
dilYaz();
{ const y = parseFloat(Q.get('yil')); if (isFinite(y)) { ui.sl.value = yTOs(y); yilAyarla(y); } else { const h = parseFloat(Q.get('hour')); if (isFinite(h)) { ui.sl.value = h; const i = Math.round(h); if (Math.abs(h - i) < 0.012) yilAyarla(DONEM[i].yil, i); else yilAyarla(sTOy(h)); } else donemeGit(7); } }
{ const c = (Q.get('cam') || '').split(',').map(Number); if (c.length === 6 && c.every(isFinite)) { camera.position.set(c[0], c[1], c[2]); controls.target.set(c[3], c[4], c[5]); } }
shadowFit(); $('load').remove(); M.__ready = true; M.__evler = evler; M.yilAyarla = yilAyarla; M.donemeGit = donemeGit; M.S = S; M.sec = sec; M.yuruAc = yuruAc; M.yuruKapat = yuruKapat;
M.__yuruSim = (x, z, yaw, n, adim = 0.5) => { anitMesh = YAPI.map((y) => y.goster).filter((m) => m && m.visible && m.isMesh); for (let i = 0; i < n; i++) { const [dx, dz] = carp(x, z, Math.sin(yaw) * adim, -Math.cos(yaw) * adim); x += dx; z += dz; } return [x, z]; };
requestAnimationFrame(kare);
