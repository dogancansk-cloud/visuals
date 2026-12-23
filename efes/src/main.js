// Efes · zaman içinde gezilebilir 3B harita. Düz ES modülleri, derleme yok.
// Veri: data/arazi.bin (yükseklik), data/kiyi.bin (11 ayrı yıl için kıyıya işaretli uzaklık), data/harita.json (surlar, bugünkü Selçuk).
// Yapılar tarayıcıda kurulur (yapi.js kalıpları + yapilar.js listesi); her yapının yıl yıl durumu "yas" satırlarından okunur.
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { makeKit, mergeKits } from './kit.js?v=2';
import { KUR, RENK } from './yapi.js?v=12';
import './anitlar.js?v=4';
import { detayAyar } from './detay.js?v=3';
import { harabeKit } from './harabe.js?v=4';
import { yapilar, BOLGE, TEKNE, MEYDAN, YOL, NEKROPOL, PAZAR } from './yapilar.js?v=15';
import { YAMA, AYAK } from './arazi_yama.js?v=1';
import { DONEM, GRUP, KAYNAK, ALAN, OLAYLAR } from './veri.js?v=9';
import { cevreKur, ORMAN_YOG } from './cevre.js?v=6';
import { gorunumKur } from './gorunum.js?v=6';
import { bitkiKur } from './bitki.js?v=1';
import { pazarKur } from './pazar.js?v=3';
import { desteksizAt } from './destek.js?v=1';
import { yerKur } from './yer.js?v=1';
import { sokakKur, sade } from './sokak.js?v=5';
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
// yükseklik, arazi ağının üçgenleriyle birebir okunur (köşegen: i, j+1 – i+1, j); böylece hiçbir yapı ağdan taşmaz ya da altında kalmaz
const gridU = (A, x, z) => { const fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * NX + i; return u + v <= 1 ? A[k] + (A[k + 1] - A[k]) * u + (A[k + NX] - A[k]) * v : A[k + NX + 1] + (A[k + NX] - A[k + NX + 1]) * (1 - u) + (A[k + 1] - A[k + NX + 1]) * (1 - v); };
const Yb = (x, z) => gridU(Tb, x, z), Yc = (x, z) => gridU(Hc, x, z), Dn = (x, z) => grid(Dc, x, z);
// kıyıya yakın arazi: denizden yumuşak yükselir, tepe eteğinde daha dik
const kiyiY = (tb, d) => (d <= 0 ? Math.max(-7, d * 0.035) - 0.2 : Math.min(tb, 0.18 + d * (tb < 4 ? 0.2 : 0.2 + 0.6 * Math.min(1, (tb - 4) / 24))));
const kiyiAt = (yil) => { let i = 0; while (i + 2 < KY.length && KY[i + 1] <= yil) i++; return [i, clamp((yil - KY[i]) / (KY[i + 1] - KY[i]), 0, 1)]; };
const sdYil = (yil, x, z) => { const [i, f] = kiyiAt(yil); return lerp(grid(SD[i], x, z), grid(SD[i + 1], x, z), f); };

// ---------- yapı tanımları, arazi düzleme ----------
const DEFS = yapilar(D), F0 = { ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 };
const rad = (a) => (a * Math.PI) / 180;
const kapla = (d) => { const p = d.p || {}; switch (d.kur) { case 'tiyatro': return [p.r1 + 4, p.r1 + 4]; case 'stadyum': return [p.L / 2 + 8, p.W / 2 + p.d + 3]; case 'celsus': return [14, 13]; case 'kapi': return [(p.D || 3) / 2 + 2, p.W / 2 + 2]; case 'cesme': return [p.D / 2 + 2, p.W / 2 + 2]; case 'hadrian': return [7, 7]; case 'anit': return [(p.r || 5) + 2, (p.r || 5) + 2]; case 'stjean': return [60, 38, -33]; case 'muze': return [58, 27]; case 'golet': return [66, 33]; case 'meter': return [27, 9]; case 'anitHeykel': return [8, 8]; case 'deneyim': return [33, 18]; case 'isabey': return [31, 32]; case 'koy': return [p.r, p.r]; case 'bazilika': return [(p.L + (p.atrium || 0) + (p.narteks || 0)) / 2 + 4, p.W / 2 + 3, -((p.atrium || 0) + (p.narteks || 0)) / 2]; default: return [(p.L || 12) / 2 + 3, (p.W || 12) / 2 + 3]; } };
for (const d of DEFS) { if (d.dunya) continue; d.ux = Math.cos(rad(d.a)); d.uz = Math.sin(rad(d.a)); }
{ // düzleme: büyük avlulu yapıların altı tek kota getirilir
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz; let s = 0, n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { s += Yb(d.x + d.ux * a * L * 0.33 - d.uz * b * W * 0.33, d.z + d.uz * a * L * 0.33 + d.ux * b * W * 0.33); n++; } d.hedef = s / n; }
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz, R = Math.hypot(L, W) / 2 + 50, i0 = Math.max(0, ((d.x - R - X0) / ST) | 0), i1 = Math.min(NX - 1, Math.ceil((d.x + R - X0) / ST)), j0 = Math.max(0, ((d.z - R - Z0) / ST) | 0), j1 = Math.min(NZ - 1, Math.ceil((d.z + R - Z0) / ST));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = X0 + i * ST - d.x, dz = Z0 + j * ST - d.z, u = dx * d.ux + dz * d.uz, v = -dx * d.uz + dz * d.ux, o = Math.max(Math.abs(u) - L / 2, Math.abs(v) - W / 2, 0), w = 1 - sstep(8, 46, o), k = j * NX + i; if (w > 0 && Tb[k] > 0.8) Tb[k] = lerp(Tb[k], Math.max(d.hedef, 1.2), w); } }
  for (const d of DEFS) { if (d.kes !== 'tiyatro') continue; const p = d.p, y0 = Yb(d.x + d.ux * p.r0, d.z + d.uz * p.r0); d.hedef = y0; const R = p.r1 + 40;         // tiyatro: yamaç oturma sıralarına göre oyulur
    for (let j = Math.max(0, ((d.z - R - Z0) / ST) | 0); j <= Math.min(NZ - 1, Math.ceil((d.z + R - Z0) / ST)); j++) for (let i = Math.max(0, ((d.x - R - X0) / ST) | 0); i <= Math.min(NX - 1, Math.ceil((d.x + R - X0) / ST)); i++) {
      const dx = X0 + i * ST - d.x, dz = Z0 + j * ST - d.z, u = dx * d.ux + dz * d.uz, v = -dx * d.uz + dz * d.ux, r = Math.hypot(u, v), k = j * NX + i;
      if (u > -2 && r < p.r1 + 20) Tb[k] = Math.min(Tb[k], y0 + 0.2); else if (r < p.r1 + 6) Tb[k] = Math.min(Tb[k], y0 + p.H * Math.pow(clamp((r - p.r0) / (p.r1 - p.r0), 0, 1), 1.12) - 0.8); } }
  // tiyatronun altında arazi ağı sıraların arasından çıkmasın: 32 m'lik ağın köşeleri gerektiği kadar indirilir
  for (const d of DEFS) { if (d.kes !== 'tiyatro') continue; const p = d.p, aci = (p.aci * Math.PI) / 180; for (let it = 0; it < 14; it++) { let en = 0; for (let r = 0; r <= p.r1 - 1; r += 2.5) for (let a = -Math.PI; a < Math.PI; a += 2.5 / Math.max(4, r)) { if (r > p.r0 && Math.abs(a) > aci + 0.05) continue; const u = -r * Math.cos(a), v = r * Math.sin(a), x = d.x + d.ux * u - d.uz * v, z = d.z + d.uz * u + d.ux * v, ust = d.hedef + (r <= p.r0 ? 0 : p.H * Math.pow((r - p.r0) / (p.r1 - p.r0), 1.12)) - 0.35, f = Yb(x, z) - ust; if (f <= 0) continue; en = Math.max(en, f); const i = ((x - X0) / ST) | 0, j = ((z - Z0) / ST) | 0; for (const k of [j * NX + i, j * NX + i + 1, (j + 1) * NX + i, (j + 1) * NX + i + 1]) Tb[k] -= f * 0.55; } if (en < 0.05) break; } }
  for (const d of DEFS) if (!d.dunya) d.y0 = (d.hedef ?? Yb(d.x, d.z)) + (d.dy || 0);
  // yapı döşemelerinin altında kalan arazi köşeleri indirilir ki toprak zeminin üstüne çıkmasın (efes-src/tools/arazi_yama.mjs üretir; yapı yeri ya da kotu değişince yeniden çalıştırılır)
  M.__tbHam = Float32Array.from(Tb); if (Q.get('yama') !== '0') for (let i = 0; i < YAMA.length; i += 2) Tb[YAMA[i]] = Math.max(YAMA[i + 1], Math.min(0.2, Tb[YAMA[i]]));
}
// yolların surdan geçtiği yerlere kapı açılır (yol ile sur aynı dönemde varsa); yerleri yol çizgisinden, biçimleri temsilîdir
{ const son = (d) => { const L = d.yas; for (let i = L.length - 1; i > 0; i--) if (L[i][1] === 'g' || L[i][1] === 'y') return L[i][0]; return 9999; }, kes = (a, b, c, d) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = d[0] - c[0], y2 = d[1] - c[1], q = x1 * y2 - y1 * x2; if (Math.abs(q) < 1e-9) return null; const t = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / q, u = ((c[0] - a[0]) * y1 - (c[1] - a[1]) * x1) / q; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + x1 * t, a[1] + y1 * t] : null; }, ikili = (a) => { const g = []; for (let i = 0; i + 1 < a.length; i += 2) g.push([a[i], a[i + 1]]); return g; };
  const yollar = [...YOL.map((y) => ({ h: y.hat, w: y.w, y0: y.y0, y1: y.y1 })), ...DEFS.filter((d) => d.kur === 'cadde').map((d) => ({ h: d.p.hat, w: d.p.w, y0: d.yas[0][0], y1: son(d) })), ...D.yol.map((y) => ({ h: ikili(y.slice(1)), w: 9, bugun: 1 })), ...D.patika.map((y) => ({ h: ikili(y), w: 3, bugun: 1 }))], kapilar = DEFS.filter((d) => d.kur === 'kapi');
  for (const d of DEFS) { if (d.kur !== 'sur') continue; const a0 = d.yas[0][0], a1 = son(d), G = []; for (const k of kapilar) if (d.p.hat.some((h) => hatYakin(h, k.x, k.z) < 9)) G.push({ x: k.x, z: k.z, w: k.p.W + 1, bos: 1 });
    for (const y of yollar) { if (!y.bugun && (y.y0 >= a1 || y.y1 <= a0)) continue; for (const h0 of d.p.hat) { const h = d.p.kapali ? [...h0, h0[0]] : h0; for (let i = 0; i + 1 < h.length; i++) for (let j = 0; j + 1 < y.h.length; j++) { const n = kes(h[i], h[i + 1], y.h[j], y.h[j + 1]); if (n && !G.some((g) => !g.bugun === !y.bugun && Math.hypot(g.x - n[0], g.z - n[1]) < 26)) G.push({ x: n[0], z: n[1], w: Math.max(4.4, y.w + 1.4), bugun: y.bugun }); } } } d.p.gecit = G; } }
function hatYakin(h, x, z) { let m = 1e9; for (let i = 0; i + 1 < h.length; i++) { const a = h[i], b = h[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); m = Math.min(m, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return m; }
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
const fill = new THREE.DirectionalLight('#ffe9cf', 0.72); fill.position.set(0.6, 0.4, -0.5); scene.add(fill);
const SHADOW = Q.get('golge') !== '0';
if (SHADOW) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5; }
let shT = 0;
const shadowFit = () => { if (!SHADOW) return; const c = sun.shadow.camera, yuru = S.yuru.on, t = yuru ? camera.position : controls.target, d = yuru ? 300 : camera.position.distanceTo(controls.target), R = Math.min(2600, Math.max(180, d * 0.7));
  const tx = Math.round(t.x / 8) * 8, tz = Math.round(t.z / 8) * 8; c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; M.__dirty = true; };
const shadowSoon = (ms = 160) => { if (SHADOW) shT = performance.now() + ms; };

// ---------- durum ----------
const S = { s: 7, yil: 150, donem: 7, capa: true, vurgu: true, sec: null, yuru: { on: false, x: 0, z: 0, yaw: 0, pitch: 0 }, oyna: false, kiyiKey: '' };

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
// yerleşim rengi çokgenin kenarında cetvelle kesilmesin: kenara yakın köşelerde düzensiz biçimde söner
const bolgeW = BOLGE.map((b, q) => { const h = [...b.poly, b.poly[0]], buyuk = b.tip === 'roma'; return Float32Array.from(bolgeV[q], (k) => clamp((hatYakin(h, X0 + (k % NX) * ST, Z0 + ((k / NX) | 0) * ST) + (N1[k] - 0.62) * (buyuk ? 60 : 110)) / (buyuk ? 34 : 60), 0, 1)); });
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
const degisen = new Uint8Array(NV);
// yıla bağlı olmayan ağırlıklar bir kez hesaplanır (renk döngüsü her karede çalışabilsin diye)
const wOva = new Float32Array(NV), wKay = new Float32Array(NV), wYuk = new Float32Array(NV), tepeR = new Float32Array(NV * 3), tarla = new Uint8Array(NV);
for (let k = 0; k < NV; k++) { const tb = Tb[k], s = Sl[k], n2 = N2[k]; wOva[k] = 1 - sstep(4.5, 13, tb); const kay = sstep(0.3, 0.75, s), yuk = sstep(220, 520, tb) * 0.6; tarla[k] = n2 < 0.34 ? 0 : n2 < 0.7 ? 1 : 2; for (let q = 0; q < 3; q++) tepeR[3 * k + q] = lerp(lerp(lerp(PAL.maki1[q], PAL.maki2[q], N1[k]), PAL.kaya[q], kay), PAL.yuksek[q], yuk); }
// rıhtım yaşarken (M.S. 10–600) kıyı rıhtımın dış yüzünden geçer: 32 m'lik ağın yakın köşeleri önünde suya iner, arkasında dolguya çıkar
const rhH = new Float32Array(NV).fill(NaN), rhK = (yil) => sstep(-15, 8, yil) * (1 - sstep(600, 700, yil));
{ const { hat, w } = DEFS.find((e) => e.id === 'rihtim').p, K = [], H = new Map(), al = (k) => { if (!H.has(k)) { const x = X0 + (k % NX) * ST, z = Z0 + ((k / NX) | 0) * ST; H.set(k, kiyiY(Tb[k], sdYil(150, x, z))); } return H.get(k); };
  for (let i = 0; i + 1 < hat.length; i++) { const a = hat[i], b = hat[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L; for (let t = 0; t <= L; t += 4) for (let q = 0; q < 5; q++) for (const s_ of [-1, 1]) { const o = s_ * (w / 2 + 0.4 + q * 4), x = a[0] + ux * t - uz * o, z = a[1] + uz * t + ux * o, fx = (x - X0) / ST, fz = (z - Z0) / ST, I = fx | 0, J = fz | 0, u = fx - I, v = fz - J, k = J * NX + I; K.push([u + v <= 1 ? [k, 1 - u - v, k + 1, u, k + NX, v] : [k + NX + 1, u + v - 1, k + NX, 1 - u, k + 1, 1 - v], s_]); } }
  for (let it = 0; it < 160; it++) for (const [e, s_] of K) { const y = al(e[0]) * e[1] + al(e[2]) * e[3] + al(e[4]) * e[5], f = s_ < 0 ? Math.max(0, y + 0.7) : Math.min(0, y - 0.55); if (!f) continue; const g = f / (e[1] ** 2 + e[3] ** 2 + e[5] ** 2); for (let q = 0; q < 6; q += 2) H.set(e[q], clamp(al(e[q]) - g * e[q + 1], -7, 3)); }
  // limanın iç kesimi: 565'e kadar taranıp açık tutulan havuz
  for (let k = 0; k < NV; k++) { if (H.has(k)) continue; const x = X0 + (k % NX) * ST, z = Z0 + ((k / NX) | 0) * ST; if (x < 560 || x > 1000 || z < -180 || z > 360) continue; const sd = sdYil(150, x, z); if (sd < -4 && hatYakin(hat, x, z) < 190) H.set(k, kiyiY(Tb[k], sd)); }
  for (const [k, h] of H) rhH[k] = h; }
let renkIz = '';
function araziGuncelle(yil) {
  const [ki, kf] = kiyiAt(yil), rk = rhK(yil), key = ki + ':' + kf.toFixed(4) + ':' + rk.toFixed(2), A = SD[ki], B = SD[ki + 1], kiyiDegisti = key !== S.kiyiKey; S.kiyiKey = key;
  const og0 = ORMAN_YOG[0](yil) * 0.6, og1 = ORMAN_YOG[1](yil) * 0.6, bw = BOLGE.map((b) => bolgeDolu(b, yil) * 0.75), kz = yil >= 1897 ? sstep(1897, 1965, yil) * 0.8 : 0, sz = yil >= 1930 ? sstep(1930, 2010, yil) * 0.6 : 0;
  const iz = [og0.toFixed(3), og1.toFixed(3), ...bw.map((w) => w.toFixed(2)), kz.toFixed(2), sz.toFixed(2), yil < 1930].join(); if (!kiyiDegisti && iz === renkIz) return false; renkIz = iz;
  kentW.fill(0); bw.forEach((w, q) => { if (w > 0) { const V = bolgeV[q], W = bolgeW[q]; for (let i = 0; i < V.length; i++) { const u = w * W[i]; if (kentW[V[i]] < u) kentW[V[i]] = u; } } }); if (kz) for (const k of kaziV) if (kentW[k] < kz) kentW[k] = kz; if (sz) for (const k of selcukV) if (kentW[k] < sz) kentW[k] = sz;
  const marK = 0.85 * (yil < 1930 ? 1 : 0.5), TR = [PAL.tarla1, PAL.tarla2, PAL.tarla3], or = PAL.orman, bt = PAL.bataklik, km = PAL.kum, ke = PAL.kent, ki_ = PAL.kumIslak, dp = PAL.dip; let ilk = NV, son = -1;
  for (let k = 0; k < NV; k++) {
    const rh = rk > 0 && rhH[k] === rhH[k], d0 = A[k] + (B[k] - A[k]) * kf, d = rh && rk > 0.5 ? (rhH[k] < -0.2 ? Math.min(d0, -12) : Math.max(d0, 14)) : d0, tb = Tb[k], k3 = 3 * k; Dc[k] = d; let r, g, b;
    if (kiyiDegisti) { let h = kiyiY(tb, d0); if (rh) h += (rhH[k] - h) * rk; if (h !== Hc[k]) { Hc[k] = h; tPos[k3 + 1] = h; degisen[k] = 1; if (k < ilk) ilk = k; son = k; } else degisen[k] = 0; }
    if (d <= 0) { const t = d < -240 ? 1 : Math.sqrt(-d / 240); r = ki_[0] + (dp[0] - ki_[0]) * t; g = ki_[1] + (dp[1] - ki_[1]) * t; b = ki_[2] + (dp[2] - ki_[2]) * t; }
    else { const o = OrV[k] * (kentYakin[k] ? og1 : og0), ov = wOva[k]; r = tepeR[k3]; g = tepeR[k3 + 1]; b = tepeR[k3 + 2]; r += (or[0] - r) * o; g += (or[1] - g) * o; b += (or[2] - b) * o;
      if (ov > 0) { const f = TR[tarla[k]], u = d < 60 ? 1 : d > 520 ? 0 : 1 - ((d - 60) / 460) * ((d - 60) / 460) * (3 - (2 * (d - 60)) / 460), m = u * marK; r += (f[0] + (bt[0] - f[0]) * m - r) * ov; g += (f[1] + (bt[1] - f[1]) * m - g) * ov; b += (f[2] + (bt[2] - f[2]) * m - b) * ov; }
      if (d < 22 && tb < 8) { const t = sstep(8, 22, d); r = km[0] + (r - km[0]) * t; g = km[1] + (g - km[1]) * t; b = km[2] + (b - km[2]) * t; }
      const w = kentW[k], n = 0.93 + N1[k] * 0.14; r = (r + (ke[0] - r) * w) * n; g = (g + (ke[1] - g) * w) * n; b = (b + (ke[2] - b) * w) * n;
      const kw = kenarW[k]; if (kw > 0) { r += (DIS_RENK[0] - r) * kw; g += (DIS_RENK[1] - g) * kw; b += (DIS_RENK[2] - b) * kw; } }
    tCol[k3] = r; tCol[k3 + 1] = g; tCol[k3 + 2] = b; }
  if (kiyiDegisti) { const j0 = Math.max(0, ((ilk / NX) | 0) - 1), j1 = Math.min(NZ - 1, ((son / NX) | 0) + 1);       // yüzey yönü yalnız yüksekliği değişen yerlerde
    for (let j = j0; j <= j1; j++) for (let i = 0, k = j * NX; i < NX; i++, k++) { const kl = k - (i > 0), kr = k + (i < NX - 1), ku = k - (j > 0 ? NX : 0), kd = k + (j < NZ - 1 ? NX : 0); if (!(degisen[k] | degisen[kl] | degisen[kr] | degisen[ku] | degisen[kd])) continue; const ax = Hc[kl] - Hc[kr], az = Hc[ku] - Hc[kd], ay = 2 * ST, n = 1 / Math.sqrt(ax * ax + ay * ay + az * az); tNor[3 * k] = ax * n; tNor[3 * k + 1] = ay * n; tNor[3 * k + 2] = az * n; }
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
// ---- akarsular: araziye tam oturan şerit (sokak.js parcala), iki yanında kıyı bandı; uçları incelir, bugünün binalarının altında kapalı akar; yol geçen yerde korkuluklu köprü ----
const akarsu = (() => { const birles = (L) => { const O = []; for (const g of L.map((g) => g.map((p) => p.slice()))) { const o = O.find((e) => Math.hypot(e[e.length - 1][0] - g[0][0], e[e.length - 1][1] - g[0][1]) < 45); if (o) o.push(...g); else O.push(g); } return O; };
  const yuvarla = (h) => h.flatMap((b, i, L) => { const a = L[i - 1], c = L[i + 1]; if (!a || !c) return [b]; const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, t = Math.min(40, la * 0.45, lc * 0.45), p = [b[0] + ((a[0] - b[0]) / la) * t, b[1] + ((a[1] - b[1]) / la) * t], q = [b[0] + ((c[0] - b[0]) / lc) * t, b[1] + ((c[1] - b[1]) / lc) * t]; return [0, 0.33, 0.67, 1].map((s_) => [(1 - s_) ** 2 * p[0] + 2 * s_ * (1 - s_) * b[0] + s_ * s_ * q[0], (1 - s_) ** 2 * p[1] + 2 * s_ * (1 - s_) * b[1] + s_ * s_ * q[1]]); });
  const kur = (g, w, y0) => { const h = boyla(sade(yuvarla(g), 0.45), 30).filter((p, i, L) => !i || Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) > 0.8), n = h.length; let s_ = [0]; for (let i = 1; i < n; i++) s_.push(s_[i - 1] + Math.hypot(h[i][0] - h[i - 1][0], h[i][1] - h[i - 1][1])); const T = s_[n - 1];
    const nr = h.map((p, i) => { const a = h[Math.max(0, i - 1)], b = h[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), wd = h.map((p, i) => w * (0.82 + 0.36 * hash2(Math.round(p[0] / 40), Math.round(p[1] / 40))) * Math.min(1, 0.12 + s_[i] / 90, 0.12 + (T - s_[i]) / 90)); return { h, nr, wd, w, y0, y1: 9999, kapali: null }; };
  const N = birles(D.nehir), ayni = (g) => N.some((n) => g.filter((p) => n.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 6)).length > g.length * 0.8);       // 1934'te düzeltilen ırmak yatağı iki kez çizilmesin
  return [...birles(D.dere).map((g) => ({ ...kur(g, g.length > 60 ? 14 : 6, -9999), y1: ayni(g) ? 1934 : 9999 })), ...N.map((g) => kur(g, 18, 1934))]; })();
const aGeo = new THREE.BufferGeometry(), aMesh = new THREE.Mesh(aGeo, G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2ba6cc', polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -1.5 })))), kGeo = new THREE.BufferGeometry(), kMesh = new THREE.Mesh(kGeo, vivid(new THREE.MeshLambertMaterial({ color: '#c0b088', polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })));
for (const m of [aMesh, kMesh]) { m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }
let akHazir = false, akGecit = null;
function akarsuGuncelle() { if (!akHazir) return; const kp = [];
  if (!akGecit) { akGecit = []; for (const r of akarsu) { r.kapali = r.h.map((p, i) => { const q = r.h[i + 1]; if (!q) return 1e9; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, S_ = YER.ara(YER.kutu((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (q[0] - p[0]) / l, (q[1] - p[1]) / l, l / 2, r.w * 0.35), 0, (e) => e.tip === 'bina' || e.tip === 'otopark'); return S_.reduce((m, e) => Math.min(m, e.y0), 1e9); });
      for (let i = 1; i < r.kapali.length; i++) { if (r.kapali[i] < 1e9 || r.kapali[i - 1] === 1e9) continue; let j = i; while (j < r.kapali.length && r.kapali[j] === 1e9) j++; if (j < r.kapali.length && j - i < 6) for (let q = i; q < j; q++) r.kapali[q] = Math.max(r.kapali[i - 1], r.kapali[j]); i = j; }      // iki bina arasında kalan kısa parça da kapalı akar
      for (const y of YOL.map((y) => ({ h: y.hat, w: y.w, y0: y.y0, y1: y.y1 }))) for (let j = 0; j + 1 < y.h.length; j++) { const c = y.h[j], e = y.h[j + 1]; for (let i = 0; i + 1 < r.h.length; i++) { const a = r.h[i], b = r.h[i + 1]; if (Math.max(a[0], b[0]) < Math.min(c[0], e[0]) || Math.min(a[0], b[0]) > Math.max(c[0], e[0]) || Math.max(a[1], b[1]) < Math.min(c[1], e[1]) || Math.min(a[1], b[1]) > Math.max(c[1], e[1])) continue; const x1 = b[0] - a[0], z1 = b[1] - a[1], x2 = e[0] - c[0], z2 = e[1] - c[1], q = x1 * z2 - z1 * x2; if (Math.abs(q) < 1e-6) continue; const t = ((c[0] - a[0]) * z2 - (c[1] - a[1]) * x2) / q, u = ((c[0] - a[0]) * z1 - (c[1] - a[1]) * x1) / q; if (t < 0 || t > 1 || u < 0 || u > 1) continue; const L = Math.hypot(x2, z2), sn = Math.abs(q) / (L * Math.hypot(x1, z1)); akGecit.push({ x: a[0] + x1 * t, z: a[1] + z1 * t, ux: x2 / L, uz: z2 / L, w: y.w, b: Math.min(40, r.wd[i] / Math.max(0.35, sn) + 5), y0: Math.max(y.y0, r.y0), y1: Math.min(y.y1, r.y1), r, i }); } } } }
  const N_ = [0, 0], par = [];
  for (const r of akarsu) { if (S.yil < r.y0 || S.yil >= r.y1) continue; for (let i = 0; i + 1 < r.h.length; i++) { const a = r.h[i], b = r.h[i + 1]; if (r.kapali[i] <= S.yil || a[0] < X0 + 4 || a[0] > X1 - 4 || a[1] < Z0 + 4 || a[1] > Z1 - 4 || b[0] < X0 + 4 || b[0] > X1 - 4 || b[1] < Z0 + 4 || b[1] > Z1 - 4 || Dn(a[0], a[1]) < 3 || Dn(b[0], b[1]) < 3) continue;
      const m = (r.ag ||= [])[i] || (r.ag[i] = [0, 1.2 + r.w * 0.22].map((e) => { const p = (g, n, w) => [g[0] + (n[0] * w) / 2, g[1] + (n[1] * w) / 2], A = r.wd[i] + e, B = r.wd[i + 1] + e, v = sokak.parcala([p(a, r.nr[i], -A), p(b, r.nr[i + 1], -B), p(b, r.nr[i + 1], B), p(a, r.nr[i], A)], [0, 0, 0], [0, 0, 0], [0, 0, 0]), o = new Float32Array((v.length / 5) * 2); for (let q = 0, k = 0; q < v.length; q += 5) { o[k++] = v[q]; o[k++] = v[q + 1]; } return o; })); par.push(m); N_[0] += m[0].length / 2; N_[1] += m[1].length / 2; } }
  for (const g of akGecit) { if (S.yil < g.y0 || S.yil >= g.y1 || g.r.kapali[g.i] <= S.yil || Dn(g.x, g.z) < 5) continue; for (const s_ of [-1, 1]) { const o = s_ * (g.w / 2 + 0.3), n = 4; for (let q = 0; q < n; q++) { const f = (t, e) => [g.x + g.ux * g.b * (t - 0.5) - g.uz * (o + e), g.z + g.uz * g.b * (t - 0.5) + g.ux * (o + e)], A = f(q / n, -0.3), B = f((q + 1) / n, -0.3), C_ = f((q + 1) / n, 0.3), E = f(q / n, 0.3), tA = Yc(...f(q / n, 0)) + 0.9, tB = Yc(...f((q + 1) / n, 0)) + 0.9, ym = Math.min(Yc(...A), Yc(...B)) - 1.4, dv = (P, Q_, tp, tq) => { const l = Math.hypot(Q_[0] - P[0], Q_[1] - P[1]) || 1; kp.push([[P[0], ym, P[1], Q_[0], ym, Q_[1], Q_[0], tq, Q_[1], P[0], ym, P[1], Q_[0], tq, Q_[1], P[0], tp, P[1]], [-(Q_[1] - P[1]) / l, 0, (Q_[0] - P[0]) / l]]); }; dv(B, A, tB, tA); dv(C_, B, tB, tB); dv(E, C_, tA, tB); dv(A, E, tA, tA); kp.push([[A[0], tA, A[1], C_[0], tB, C_[1], B[0], tB, B[1], A[0], tA, A[1], E[0], tA, E[1], C_[0], tB, C_[1]], [0, 1, 0]]); } } }
  [[aGeo, 0, 0.05], [kGeo, 1, 0.03]].forEach(([geo, w, dy]) => { const n = N_[w] + (w ? kp.length * 6 : 0), P = new Float32Array(n * 3), N3 = new Float32Array(n * 3); let k = 0; for (const m of par) { const v = m[w]; for (let q = 0; q < v.length; q += 2, k += 3) { P[k] = v[q]; P[k + 1] = sokak.Yt(v[q], v[q + 1]) + dy; P[k + 2] = v[q + 1]; N3[k + 1] = 1; } } if (w) for (const [v, nr] of kp) for (let q = 0; q < 18; q++) { P[k] = v[q]; N3[k++] = nr[q % 3]; }
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N3, 3)); geo.computeBoundingSphere(); }); }

// ---------- yapılar ----------
// Her yapının kendi malzemesi vardır (gölgelendirici ortaktır): vurgu rengi ve yapılma / yıkılma geçişi yapı yapı yürür
const VURGU = Object.fromEntries(Object.entries({ yeni: ['#2f8a3a', 0.3], deg: ['#b8860b', 0.45], yitik: ['#c0392b', 0.5], hayal: ['#c0392b', 0.6], ins: ['#c9a227', 0.22], sec: ['#2f6fd0', 0.45] }).map(([k, [r, g]]) => [k, { r: new THREE.Color(r), g }]));
const anitMat = (saydam = false) => G.anit(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, emissive: '#000', ...(saydam ? { transparent: true, opacity: 0, depthWrite: false } : {}) })));
const SEV = { t: 1, h: 0.7, r: 0.28, z: 0.07 }, yapiGrup = new THREE.Group(); scene.add(yapiGrup);
// bugünün yolları (4 m'lik hücreler): yıkık sur bunların üstüne binmez
let yolIz = null; const bugunYol = (x, z) => { if (!yolIz) { yolIz = new Set(); const iz = (a, w) => { for (let i = 0; i + 3 < a.length; i += 2) { const dx = a[i + 2] - a[i], dz = a[i + 3] - a[i + 1], n = Math.ceil(Math.hypot(dx, dz) / 3); for (let q = 0; q <= n; q++) for (let e = -w; e <= w; e += 3) for (let f = -w; f <= w; f += 3) yolIz.add(Math.floor((a[i] + (dx * q) / n + e) / 4) * 1e5 + Math.floor((a[i + 1] + (dz * q) / n + f) / 4)); } }; for (const y of D.yol) iz(y.slice(1), 6); for (const y of D.patika) iz(y, 3); } return yolIz.has(Math.floor(x / 4) * 1e5 + Math.floor(z / 4)); };
const ctx = { Y: Yb, az: PHONE, bugunYol, dolu: null };       // dolu(x, z, pay, kim): orada başka bir yapı ya da başka bir caddenin yolu var mı (sütun, revak, dükkân oraya konmaz)
class Yapi {
  constructor(d) { this.d = d; this.m = new Map(); this.parca = null; this.goster = null; this.eski = null; this.hayal = null; this.durum = null; this.t0 = -1e9; this.yon = 1; this.kip = 0; this.fg = 1; this.vur = null; this.vk = 0; this.vr = null; }
  kur() { if (this.parca) return; const d = this.d, F = d.dunya ? F0 : { ox: d.x, oz: d.z, ux: d.ux, uz: d.uz, y0: d.y0 }, parca = {}, a0 = d.dunya ? 0 : rad(d.a);
    const P = (tag, u = 0, v = 0, aci = 0) => { const a = a0 + rad(aci), k = makeKit({ ox: F.ox + F.ux * u - F.uz * v, oz: F.oz + F.uz * u + F.ux * v, ux: Math.cos(a), uz: Math.sin(a), y0: F.y0 }); (parca[tag] ||= []).push(k); return k; };
    KUR[d.kur](P, d.p, ctx); this.parca = parca; }
  yikik(s) {                           // yıkıntı: aynı kalıp bu kez harabe kitiyle kurulur (harabe.js)
    const d = this.d, F = d.dunya ? F0 : { ox: d.x, oz: d.z, ux: d.ux, uz: d.uz, y0: d.y0 }, a0 = d.dunya ? 0 : rad(d.a), L = [], son = [];
    const P = (tag, u = 0, v = 0, aci = 0) => { const a = a0 + rad(aci), Fk = { ox: F.ox + F.ux * u - F.uz * v, oz: F.oz + F.uz * u + F.ux * v, ux: Math.cos(a), uz: Math.sin(a), y0: F.y0 }, k = makeKit(Fk), lv = s.p && tag in s.p ? s.p[tag] : (s.l ?? SEV[s.s]); if (lv > 0) L.push(k); if (lv >= 1) return k;
      const h = harabeKit(k, Fk, { lv: Math.max(lv, 0.001), s: s.s, sut: s.sut, H: tag.startsWith('minare') ? 30 : d.H, duz: tag.startsWith('minare'), Y: Yb, hash2, dunya: !!d.dunya, kademe: tag === 'cavea', bugun: s.bugun, az: PHONE, yolda: s.bugun ? (x, z) => gezi.some((g) => hatYakin(g.yol, x, z) < g.w / 2 + 6.2) || otoparkta(x, z, 1.6) || (s.s === 'r' && lv <= 0.4 && patikada(x, z)) : null }); if (lv > 0) son.push(h); return h; };
    KUR[d.kur](P, d.p, ctx); for (const h of son) h.bitir(); return L; }
  ag(s, dt = 0) {                      // s: {s, l, p}  → Mesh (önbellekli); dt > 0: yakın plan ayrıntılı ağ
    if (!dt) this.kur(); const d = this.d, tam = s.s === 't' && !s.p && (s.l ?? 1) >= 1, key = (tam ? 'tam' : `${s.s}|${s.l ?? SEV[s.s]}|${s.p ? JSON.stringify(s.p) : ''}|${s.sut ?? ''}|${s.bugun ? 1 : 0}`) + (dt ? '|D' : ''); let m = this.m.get(key); if (m) return m;
    let geo; detayAyar(dt);
    try { if (tam && !dt) geo = mergeKits(THREE, Object.values(this.parca).flat()); else geo = mergeKits(THREE, this.yikik(tam ? { s: 't', l: 1 } : s)); if (!tam && s.s !== 'i') geo = desteksizAt(THREE, geo, Yb); } finally { detayAyar(0); }
    { const p = geo.attributes.position.array, n = p.length / 3, aT = new Float32Array(n); if (d.dunya) for (let i = 0; i < n; i++) aT[i] = Yb(p[3 * i], p[3 * i + 2]) - 1; else aT.fill(d.y0 - 1); geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1)); }
    m = new THREE.Mesh(geo, (this.mat ||= anitMat())); m.castShadow = m.receiveShadow = true; m.visible = false; m.userData.yapi = this; m.userData.key = key; yapiGrup.add(m); this.m.set(key, m); return m; }
}
const YAPI = DEFS.map((d) => new Yapi(d));
// bugünün gezi patikaları (1,5 m'lik hücreler): alçak kalıntıların taşı ve döşemesi patikanın üstüne gelmez
let patIz = null; const patikada = (x, z) => { if (!patIz) { patIz = new Set(); for (const a of D.patika) for (let i = 0; i + 3 < a.length; i += 2) { const dx = a[i + 2] - a[i], dz = a[i + 3] - a[i + 1], n = Math.ceil(Math.hypot(dx, dz) / 1.2) || 1; for (let q = 0; q <= n; q++) for (let e = -2; e <= 2; e++) for (let f = -2; f <= 2; f++) if (e * e + f * f < 6) patIz.add(Math.floor((a[i] + (dx * q) / n + e) / 1.5) * 1e5 + Math.floor((a[i + 1] + (dz * q) / n + f) / 1.5)); } } return patIz.has(Math.floor(x / 1.5) * 1e5 + Math.floor(z / 1.5)); };
const gezi = PAZAR.filter((p) => p.tip === 'hediye');      // bugünün gezi yolu ve hediyelikçileri: kalıntı parçası buraya konmaz
const durum = (d, yil) => { const L = d.yas; if (yil < L[0][0]) return null; let i = 0; while (i + 1 < L.length && L[i + 1][0] <= yil) i++; const [y, s, o] = L[i]; if (s === 'y' || s === 'g') return null; if (s === 'i') { const y1 = L[i + 1] ? L[i + 1][0] : y + 10; return { s: 'i', f: clamp((yil - y) / (y1 - y), 0.12, 1), hedef: L[i + 1] ? { s: L[i + 1][1], l: L[i + 1][2]?.l, p: L[i + 1][2]?.p, sut: L[i + 1][2]?.s } : { s: 't' } }; } return { s, l: o?.l, p: o?.p, sut: o?.s, bugun: y >= 1850 || (i === L.length - 1 && s !== 't') }; };
const sinif = (s) => (!s ? 0 : s.s === 'r' || s.s === 'z' ? 1 : 2);            // 0 yok, 1 harabe, 2 ayakta
let degisim = { yeni: new Set(), yitik: new Set() };
const boyu = (s) => (!s ? 0 : s.s === 'i' ? 0.5 : s.s === 't' && !s.p ? 1 : s.l ?? SEV[s.s]);       // ayakta kalan oran (geçişin yönü: artıyorsa yapılıyor, azalıyorsa yıkılıyor)
let saat = 0;                                                // saniye (kare döngüsü ilerletir)
// ani: geçişsiz (ilk açılış, denemeler). Akarken (S.capa = false) vurgu renkleri söner, dönemde durunca yeniden gelir.
function yapilariGuncelle(ani = false) {
  const yil = S.yil, onceki = S.capa && S.vurgu && !S.yuru.on && S.donem > 0 ? DONEM[S.donem - 1].yil : null; if (S.capa) degisim = { yeni: new Set(), yitik: new Set() };
  for (const y of YAPI) {
    const s = durum(y.d, yil), o = onceki !== null ? durum(y.d, onceki) : null; let vur = null, hayal = null;
    if (onceki !== null) { const a = sinif(o), b = sinif(s);
      if (b > a) { vur = 'yeni'; degisim.yeni.add(y.d.g); } else if (b < a) { if (b) vur = 'yitik'; else hayal = y.ag(o.s === 'i' ? o.hedef : o); degisim.yitik.add(y.d.g); } else if (s && o && b === 2 && (o.s !== s.s) && s.s === 'h') vur = 'deg'; }
    if (s && s.s === 'i') vur = 'ins'; if (S.sec && S.sec === y.d.g && !vur && !hayal) vur = 'sec';
    const m = s ? y.ag(s.s === 'i' ? s.hedef : s) : null, insa = s && s.s === 'i' ? s.f : null;
    if (y.dm && (m !== y.goster || insa !== null)) detayKapat(y);
    if (m !== y.goster) {                                      // geçiş: yeni biçim örülür / eskisi dökülür
      if (y.eski && y.eski !== m) y.eski.visible = false; const once = y.goster; y.eski = null;
      if (once) { if (ani || insa !== null) once.visible = false; else { y.eski = once; once.material = y.matE ||= anitMat(); once.castShadow = false; } }
      y.yon = boyu(s) >= boyu(y.durum) ? 1 : -1; y.t0 = ani || insa !== null ? -1e9 : saat; y.goster = m; if (m) { m.visible = true; m.material = y.mat; m.castShadow = true; } if (insa !== null) y.fg = ani ? insa : 0; }
    y.insa = insa; y.durum = s; if (m) m.castShadow = insa === null || insa > 0.7; if (y.dm) { m.visible = false; }
    if (y.hayal && y.hayal !== hayal) { y.hayal.visible = false; y.hayal = null; } if (hayal && hayal !== y.eski) { y.hayal = hayal; hayal.material = y.matH ||= anitMat(true); hayal.visible = true; hayal.castShadow = false; hayal.renderOrder = 3; y.hk = ani ? 1 : 0; } else if (hayal) y.hayalSonra = hayal;
    if (vur) { if (vur !== y.vr) { y.vr = vur; y.vk = 0; } } y.vur = vur; if (ani) y.vk = vur ? 1 : 0;
  }
  yapiTik(0);
}
// her karede: örülme / dökülme, vurgu ve hayal solması. Hareket sürüyorsa true.
const GECIS = 0.75;
function yapiTik(dt) { let canli = false; const yak = (a, b, h) => (Math.abs(b - a) < 0.004 ? b : a + (b - a) * (1 - Math.exp(-dt * h)));
  for (const y of YAPI) { const f = (saat - y.t0) / GECIS, g = y.goster, u = y.mat && y.mat.userData.u, H = y.d.H + (y.d.p && y.d.p.kuleH ? 5 : 2);
    if (f < 1) { canli = true; const e = f * f * (3 - 2 * f); if (g) { u.uKip.value = y.yon > 0 ? 1 : 3; u.uF.value = e; u.uH.value = H; } if (y.eski) { const w = y.eski.material.userData.u; w.uKip.value = y.yon > 0 ? 2 : 4; w.uF.value = e; w.uH.value = H; y.eski.visible = true; } }
    else { if (y.eski) { y.eski.visible = false; y.eski = null; } if (y.hayalSonra) { const h = y.hayalSonra; y.hayalSonra = null; if (S.capa && !g) { y.hayal = h; h.material = y.matH ||= anitMat(true); h.visible = true; h.castShadow = false; h.renderOrder = 3; y.hk = 0; } }
      if (g) { if (y.insa !== null && y.insa !== undefined) { if (Math.abs(y.fg - y.insa) > 0.003) { y.fg = yak(y.fg, y.insa, 9); canli = true; } u.uKip.value = 1; u.uF.value = y.fg; u.uH.value = H; } else u.uKip.value = 0; } }
    const hv = y.vur ? 1 : 0; if (y.vk !== hv) { y.vk = yak(y.vk, hv, hv ? 5 : 9); canli = true; } if (g && y.vr) { const v = VURGU[y.vr]; y.mat.emissive.copy(v.r); y.mat.emissiveIntensity = v.g * y.vk; }
    if (y.hayal) { const h1 = S.capa ? 1 : 0; if (y.hk !== h1) { y.hk = yak(y.hk ?? 0, h1, h1 ? 4 : 9); canli = true; } const v = VURGU.hayal; y.matH.emissive.copy(v.r); y.matH.emissiveIntensity = v.g; y.matH.opacity = 0.32 * y.hk; if (!h1 && y.hk === 0) { y.hayal.visible = false; y.hayal = null; } } }
  return canli; }

// ---------- yakın plan: kameraya yakın yapılar ayrıntılı ağla çizilir (anitlar.js, detay.js) ----------
// Her karede en çok bir yapı kurulur; zaman akarken kurulmaz. Uzaklaşınca sade ağa dönülür, uzun süre kullanılmayan ayrıntılı ağ bellekten atılır.
const LOD = PHONE ? { dt: 1, ac: 170, kapa: 230, en: 7, sakla: 10 } : { dt: 2, ac: 430, kapa: 540, en: 26, sakla: 44 }, LOD_YOK = new Set(['koy', 'golet', 'rihtim']); if (Q.get('detay') === '0') LOD.ac = LOD.kapa = 0;
let lodSon = -1, lodSira = [], lodKam = new THREE.Vector3(1e9, 0, 0); const lodSakli = [];
function detayKapat(y) { if (!y.dm) return; y.dm.visible = false; y.dm = null; if (y.goster) y.goster.visible = true; }
const uzaklik = (y) => { const d = y.d, c = camera.position; if (d.dunya) { const H = Array.isArray(d.p.hat[0][0]) ? d.p.hat : [d.p.hat]; let m = 1e9; for (const h of H) m = Math.min(m, hatYakin(h, c.x, c.z)); return Math.hypot(m, c.y - Yb(clamp(c.x, X0, X1), clamp(c.z, Z0, Z1))); } const [a, b, o = 0] = (y.kp ||= kapla(d)), dx = c.x - d.x, dz = c.z - d.z, u = Math.max(0, Math.abs(dx * d.ux + dz * d.uz - o) - a), v = Math.max(0, Math.abs(-dx * d.uz + dz * d.ux) - b), h = Math.max(0, c.y - d.y0 - d.H); return Math.hypot(u, v, h); };
function lodGuncelle(zorla = false) { if (!LOD.ac || gez || S.oyna) return; const kam = camera.position; if (!zorla && lodSira.length === 0 && saat - lodSon < 0.35) return;
  if (zorla || saat - lodSon >= 0.35) { lodSon = saat; const k = S.yuru.on ? 0.62 : 1, L = []; for (const y of YAPI) { if (!y.goster || LOD_YOK.has(y.d.kur) || (y.insa !== null && y.insa !== undefined)) { if (y.dm) detayKapat(y); continue; } const u = uzaklik(y); if (u < (y.dm ? LOD.kapa : LOD.ac) * k) L.push([u, y]); else if (y.dm) { detayKapat(y); M.__dirty = true; } }
    L.sort((a, b) => a[0] - b[0]); L.slice(LOD.en).forEach(([, y]) => { if (y.dm) { detayKapat(y); M.__dirty = true; } }); lodSira = L.slice(0, LOD.en).filter(([, y]) => !y.dm).map(([, y]) => y); }
  while (lodSira.length) { const y = lodSira.shift(), s = y.durum; if (!s || !y.goster || y.dm || y.eski || s.s === 'i') continue; const m = y.ag(s, LOD.dt); m.material = y.mat; m.castShadow = y.goster.castShadow; y.goster.visible = false; m.visible = true; y.dm = m; const q = lodSakli.indexOf(m); if (q >= 0) lodSakli.splice(q, 1); lodSakli.push(m); M.__dirty = true; shadowSoon(120);
    for (let i = 0; lodSakli.length > LOD.sakla && i < lodSakli.length; ) { const e = lodSakli[i]; if (e.visible) { i++; continue; } lodSakli.splice(i, 1); e.userData.yapi.m.delete(e.userData.key); yapiGrup.remove(e); e.geometry.dispose(); }
    if (!zorla) break; } }

// ---------- yerleşim dokusu (sıradan evler) ----------
// kapı ve pencere düzeni (gorunum.js): ara = pencere aralığı, pw × ph = pencere, py = saçaktan aşağı, sik = boş bırakılan oran, kat2 = alt katta da pencere
const EVG = { kerpic: { ara: 5, pw: 0.4, ph: 0.45, py: 1.0, sik: 0.7, duz: true, delik: '0.07, 0.05, 0.04' }, ege: { ara: 4.6, pw: 0.45, ph: 0.5, py: 1.1, sik: 0.6, delik: '0.07, 0.055, 0.045' }, roma: { ara: 4.4, pw: 0.5, ph: 0.62, py: 1.25, sik: 0.5, delik: '0.07, 0.055, 0.045' }, bizans: { ara: 3.4, pw: 0.5, ph: 0.8, py: 1.3, sik: 0.4, delik: '0.07, 0.06, 0.05' }, turk: { ara: 2.7, pw: 0.7, ph: 1.05, py: 1.45, sik: 0.2, kat2: true, delik: '0.09, 0.075, 0.07' } };
const EVTIP = { kerpic: { cu: 11, cv: 10, w: [6, 9], h: [2.6, 3.4], duvar: RENK.kerpic, cati: RENK.toprak, duz: true }, ege: { cu: 12, cv: 11, w: [6, 9], h: [2.8, 3.8], duvar: [206, 190, 160], cati: [186, 122, 88] }, roma: { cu: 17, cv: 15, w: [10, 14], h: [4.2, 7.5], duvar: [226, 212, 186], cati: RENK.kiremit }, bizans: { cu: 12, cv: 11, w: [6, 9], h: [3, 5], duvar: [208, 190, 164], cati: RENK.kiremit2 }, turk: { cu: 14, cv: 13, w: [7, 10], h: [3.4, 5.6], duvar: [236, 230, 216], cati: RENK.kiremit } };
// engel kutusu: yapının geometriden ölçülmüş ayak izi (arazi_yama.js AYAK) + 2,5 m; k = [yarım u, yarım v, orta u, orta v]
const ayakIzi = (d, pay = 0) => { const a = AYAK[d.id]; if (!a) { const k = kapla(d); return [k[0] - 2 + pay, k[1] - 2 + pay, k[2] || 0, 0]; } return [(a[1] - a[0]) / 2 + pay, (a[3] - a[2]) / 2 + pay, (a[0] + a[1]) / 2, (a[2] + a[3]) / 2]; };
const bitisYil = (d) => { const L = d.yas[d.yas.length - 1]; return L[1] === 'y' || L[1] === 'g' ? L[0] : 9999; };
const engel = DEFS.filter((d) => !d.dunya && d.kur !== 'koy').map((d) => ({ d, k: ayakIzi(d, 2.5) })), engelHat = DEFS.filter((d) => d.dunya && d.kur !== 'sur' && d.p.hat).flatMap((d) => (Array.isArray(d.p.hat[0][0]) ? d.p.hat : [d.p.hat]).map((h) => ({ h, w: (d.p.w || 6) / 2 + (d.p.cati ? 11.5 : 7) })));
const evHat = [...YOL.map((y) => ({ h: y.hat, w: y.w / 2 + 8, y0: y.y0, y1: y.y1 })), ...D.surHel.map((h) => ({ h, w: 11, y0: -292, y1: 700 })), ...NEKROPOL.map((n) => ({ h: n.hat, w: n.yan[1] + 12, y0: n.y0, y1: n.y1 }))];
// noktanın çoklu çizgiye uzaklığı; r verilirse çizginin kutusuna r'den uzak noktalar hesaplanmadan elenir
const hatUzak = (h, x, z, r = 1e9) => { let k = h.kt; if (!k) { k = h.kt = [1e9, -1e9, 1e9, -1e9]; for (const p of h) { if (p[0] < k[0]) k[0] = p[0]; if (p[0] > k[1]) k[1] = p[0]; if (p[1] < k[2]) k[2] = p[1]; if (p[1] > k[3]) k[3] = p[1]; } } if (x < k[0] - r || x > k[1] + r || z < k[2] - r || z > k[3] + r) return 1e9;
  let m = 1e18; for (let i = 0; i + 1 < h.length; i++) { const a = h[i], b = h[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], px = x - a[0], pz = z - a[1]; let t = (px * dx + pz * dz) / (dx * dx + dz * dz || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = px - dx * t, ez = pz - dz * t, u = ex * ex + ez * ez; if (u < m) m = u; } return Math.sqrt(m); };
const YER = yerKur(); M.__yer = YER;
const sokak = sokakKur({ THREE, scene, G, vivid, lin, Yb, sdYil, Dn, Hc, NX, NZ, X0, Z0, ST, clamp });
const evler = {};                         // tip → {mesh, list:[{m:Matrix4, d, o}]}
{ const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), sc = new THREE.Vector3();
  // İki ayrı doku var:
  //  · Planlı kent (tip 'roma'): Groh 2006'nın ölçtüğü sokak ızgarası. Yapı adası 43,8 × 104,7 m (liman ovasında 136 m), kuzey-güney sokaklar 3 m,
  //    doğu-batı sokaklar 5 m, ızgara kuzeyden 14-15° doğuya dönük. Her ada 2 sıra × 5-6 parsel (≈ 21 m); parsellerde bitişik, avlulu evler.
  //  · Öteki bütün yerleşimler: plansız. Dolambaçlı sokaklar boyunca, her biri ayrı yöne bakan, yer yer bitişik evler.
  const IZG = { u0: 1604, v0: 293.5, bu: 43.8, bv: 104.7, su: 3, sv: 5 };
  const vnoise = (x, z, s) => { const a = Math.floor(x / s), b = Math.floor(z / s), u = x / s - a, v = z / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  const KOSE = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  // o yıl arazi ağının gerçek yüksekliği (kıyıya yakın köşeler ayrı ayrı iner; ev havada kalmasın)
  const agY = (x, z, yil) => { const fx = (x - X0) / ST, fz = (z - Z0) / ST, I = fx | 0, J = fz | 0, u = fx - I, v = fz - J, k = J * NX + I, h = (n) => { const y = kiyiY(Tb[n], sdYil(yil, X0 + (n % NX) * ST, Z0 + ((n / NX) | 0) * ST)); return rhH[n] === rhH[n] && yil > -300 ? Math.min(y, rhH[n]) : y; }; return u + v <= 1 ? h(k) * (1 - u - v) + h(k + 1) * u + h(k + NX) * v : h(k + NX + 1) * (u + v - 1) + h(k + NX) * (1 - u) + h(k + 1) * (1 - v); };
  // Bir ev kanadı: a yönünde w uzunluğunda (mahya bu yönde), dd derinliğinde; yamaçta alt köşeye kadar iner.
  const kanat = (L, x, z, a, w, dd, h, d, o, c) => { const ca = Math.cos(a), sa = Math.sin(a), yc = Yb(x, z); let y0 = yc, y1 = yc, yk = yc;
    for (const [p, r] of KOSE) { const px = x + p * w * ca - r * dd * sa, pz = z + p * w * sa + r * dd * ca, yy = Yb(px, pz); if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; yk = Math.min(yk, kiyiY(yy, sdYil(d, px, pz)), yy < 40 ? Math.min(agY(px, pz, d), agY(px, pz, Math.min(o, d + 160)), agY(px, pz, Math.min(o, d + 420))) : 1e9); }
    if (y1 - y0 > 4 && w > 8) { for (const e of [-1, 1]) kanat(L, x + (e * w * ca) / 4, z + (e * w * sa) / 4, a, w / 2 + 0.15, dd, h, d, o, c); return; }       // uzun kanat yamaçta basamak basamak
    const alt = Math.min(y0 - 0.7, yk - 1 - (yc - yk) * 0.8), ust = Math.min(Math.max(yc + h, y1 + 2.3), y0 + h + 6.5);
    q.setFromAxisAngle(up, -a); m4.compose(v3.set(x, alt, z), q, sc.set(w, ust - alt, dd)); L.push({ m: m4.clone(), d, o, c, p: parsel }); };
  const PARS = []; let parsel = 0;   // parsel (ev) numarası: aynı evin kanatları aynı numarayı taşır (sayım için)
  const uygun = (b, x, z, r, onceki, d0 = b.t[0]) => { const k = clamp(((z - Z0) / ST) | 0, 0, NZ - 1) * NX + clamp(((x - X0) / ST) | 0, 0, NX - 1); if (Sl[k] > 0.5 || (b.ymax !== undefined && Yb(x, z) > b.ymax)) return false;
    if (sdYil(d0, x, z) < 8 + r || sdYil(b.t[2], x, z) < 8 + r) return false;
    for (const e of engel) { const dx = x - e.d.x, dz = z - e.d.z, eu = dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0), ev = -dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0); if (Math.abs(eu) < e.k[0] + r + 3 && Math.abs(ev) < e.k[1] + r + 3 && durumAralik(e.d, b.t[0], b.t[3])) return false; }
    if (MEYDAN.some((m) => icinde(m, x, z))) return false;
    for (const e of engelHat) if (hatUzak(e.h, x, z, e.w - 6 + r) < e.w - 6 + r) return false;
    for (const e of evHat) if (e.y1 > b.t[0] && e.y0 < b.t[3] && hatUzak(e.h, x, z, e.w - 6 + r) < e.w - 6 + r) return false;
    if (onceki) for (const o of onceki) if (icinde(o, x, z)) return false;
    return true; };
  // uzun kanadın uçları da yola ya da caddeye değmesin
  const yolUstu = (b, x, z, ux, uz, hw, hd) => [-1, -0.5, 0.5, 1].some((e) => { const px = x + ux * e * (hw - hd), pz = z + uz * e * (hw - hd); return engelHat.some((h) => hatUzak(h.h, px, pz, h.w - 6 + hd) < h.w - 6 + hd) || evHat.some((h) => h.y1 > b.t[0] && h.y0 < b.t[3] && hatUzak(h.h, px, pz, h.w - 6 + hd) < h.w - 6 + hd); });
  // Roma kentinin aşağı bölümü denizden kazanıldı: ev, yeri karaya dönmeden kurulmaz
  const cadHat = DEFS.filter((d) => d.kur === 'cadde').map((d) => ({ h: d.p.hat, w: d.p.w / 2 + (d.p.cati ? 5.2 : 0.4), y0: d.yas[0][0], y1: bitisYil(d) }));
  const surHat = D.surHel, sokGec = (b, x, z, d) => { const k = clamp(((z - Z0) / ST) | 0, 0, NZ - 1) * NX + clamp(((x - X0) / ST) | 0, 0, NX - 1); if (Sl[k] > 0.55 || sdYil(d, x, z) < 5) return false;
    for (const e of engel) { const dx = x - e.d.x, dz = z - e.d.z, eu = dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0), ev = -dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0); if (Math.abs(eu) < e.k[0] - 1.9 && Math.abs(ev) < e.k[1] - 1.9 && durumAralik(e.d, b.t[0], b.t[3])) return false; }
    for (const e of cadHat) if (e.y0 < b.t[3] && e.y1 > b.t[0] && hatUzak(e.h, x, z, e.w) < e.w) return false;
    return !(b.tip === 'roma' && surHat.some((h) => hatUzak(h, x, z, 4) < 4)); };
  // kentin dış kenarı düz çizgi olmasın: komşu mahalle bulunmayan yanlarda evler düzensiz biter
  const romaKent = BOLGE.filter((b) => b.tip === 'roma').map((b) => b.poly), sacakta = (x, z) => { const ro = 4 + 46 * vnoise(x + 900, z - 400, 85); for (let q = 0; q < 8; q++) { const u = x + ro * Math.cos(q * 0.785), v = z + ro * Math.sin(q * 0.785); if (!romaKent.some((p) => icinde(p, u, v))) return true; } return false; };
  const karaYil = (b, x, z, r, d) => { for (let y = d; y <= b.t[1] + 90; y += 10) if (sdYil(y, x, z) >= 8 + r) return y; return null; };
  // sonradan yapılan sur ya da yapı, altında kalan evi o yıl kaldırır (null: ev hiç kurulamaz)
  const surlar = DEFS.filter((d) => d.kur === 'sur').flatMap((d) => d.p.hat.map((h) => ({ h: d.p.kapali ? [...h, h[0]] : h, w: d.p.w / 2 + 1.6, y0: d.yas[0][0], y1: d.yas[d.yas.length - 1][1] === 'y' ? d.yas[d.yas.length - 1][0] : 9999 })));
  const surVar = (x, z, pay, d, o) => surlar.some((w) => w.y1 > d && w.y0 < o && hatUzak(w.h, x, z, w.w + pay) < w.w + pay);
  const surKes = (x, z, r, d, o) => { for (const w of surlar) { if (w.y1 <= d || w.y0 >= o || hatUzak(w.h, x, z) > w.w + r) continue; if (w.y0 <= d + 20) return null; o = Math.min(o, w.y0); } return o; };
  const omurYil = (b, uz) => [b.t[0] + (b.t[1] - b.t[0]) * Math.pow(uz, 0.8), b.t[3] - (b.t[3] - b.t[2]) * uz];

  // ---- planlı kent: yapı adaları ve avlulu evler ----
  const planli = (b, bi, L, onceki, oncekiB) => { const g = { ...IZG, ...(b.izg || {}) }, tip = EVTIP[b.tip], a = rad(b.a), ca = Math.cos(a), sa = Math.sin(a);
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
          if (KOSE.some(([p, q]) => { const uu = cu + p * (2 * hu + 7), vv = cv + q * (2 * hv + 7), px = uu * ca - vv * sa, pz = uu * sa + vv * ca; return onceki.some((o, oi) => (oncekiB[oi].izg?.bv || 0) !== (b.izg?.bv || 0) && icinde(o, px, pz)); })) continue;       // ızgarası farklı komşu mahalleye taşmaz
          const uz = clamp(Math.hypot(x - b.oz[0], z - b.oz[1]) / rmax + (r1 - 0.5) * 0.3, 0, 1); if (r2 > clamp((b.sik + 0.32 - (b.dus ?? 0.45) * uz) * adaK, 0.08, 0.97)) continue;
          let [d, o] = omurYil(b, uz); const l0 = L.length; d = karaYil(b, x, z, 9, d); if (d === null || sacakta(x, z)) continue; parsel++;
          const renk = 0.86 + r3 * 0.24, t = Math.min(lerp(5.6, 7.4, r4), hu * 0.62, hv * 0.62), h0 = lerp(tip.h[0], tip.h[1], r5); let hs = 0;
          const hh = () => h0 + (hash2(i * 31 + k * 7 + c, j * 17 + hs++) - 0.5) * 1.7 + (hash2(i + k * 13 + c * 5, j * 3 + hs) < 0.18 ? 2.6 : 0);
          const W = (uc, vc, lu, lv) => { const wx = uc * ca - vc * sa, wz = uc * sa + vc * ca, uzun = lu >= lv, w = uzun ? lu : lv, dd = uzun ? lv : lu; if (w < 3 || dd < 3 || !uygun(b, wx, wz, Math.min(w / 2, dd / 2 + 3), null, d) || (w > 9 && yolUstu(b, wx, wz, uzun ? ca : -sa, uzun ? sa : ca, w / 2, dd / 2))) return; const o2 = surKes(wx, wz, Math.min(w / 2, dd / 2 + 3), d, o); if (o2 === null) return; kanat(L, wx, wz, uzun ? a : a + Math.PI / 2, w, dd, hh(), d, o2, renk * (0.96 + 0.08 * hash2(hs, i + j))); };
          const K = () => W(cu, cv - hv + t / 2, 2 * hu, t), G = () => W(cu, cv + hv - t / 2, 2 * hu, t), Bt = (v0k = t, v1k = t) => W(cu - hu + t / 2, cv + (v0k - v1k) / 2, t, 2 * hv - v0k - v1k), Dg = (v0k = t, v1k = t) => W(cu + hu - t / 2, cv + (v0k - v1k) / 2, t, 2 * hv - v0k - v1k);
          if (birles || r6 < 0.42) { K(); G(); Bt(); Dg(); }                                         // dört kanatlı avlulu ev (peristil)
          else if (r6 < 0.62) { const yok = (r7 * 4) | 0; if (yok !== 0) K(); if (yok !== 1) G(); if (yok !== 2) Bt(yok === 0 ? 0 : t, yok === 1 ? 0 : t); if (yok !== 3) Dg(yok === 0 ? 0 : t, yok === 1 ? 0 : t); }   // U biçimli
          else if (r6 < 0.78) { const kz = r7 < 0.5, bt = r8 < 0.5; if (kz) K(); else G(); (bt ? Bt : Dg)(kz ? t : 0, kz ? 0 : t); }                                 // L biçimli
          else if (r6 < 0.9) { for (let p = 0; p < 4; p++) { if (hash2(i * 5 + k + p * 3, j * 11 + c) > 0.82) continue; const su2 = p % 2 ? 1 : -1, sv2 = p < 2 ? -1 : 1, f = 0.72 + 0.26 * hash2(i + p, j * 7 + k + c); W(cu + (su2 * hu) / 2, cv + sv2 * (hv - (hv * f) / 2), hu - 0.5, hv * f); } }   // dört küçük ev
          else { const t2 = Math.min(lerp(6.5, 8.5, r7), hv * 0.6), ust = r8 < 0.5 ? -1 : 1; W(cu, cv + ust * (hv - t2 / 2), 2 * hu, t2); W(cu + (r9 < 0.5 ? -1 : 1) * hu * 0.3, cv + ust * (hv - t2 * 1.5), 2 * hu * 0.7, t2); }    // çift sıra + bahçe
          if (L.length > l0) { sokak.parsel(g, a, i, j, k, c, birles, nr, d, o, (px, pz) => sokGec(b, px, pz, d), parsel); PARS.push({ p: parsel, x, z, d, o }); if (sokGec(b, x, z, d) && Yb(x, z) > 1) sokak.avluEkle({ x, z, a }, hu, hv, d, o, r6 < 0.42 ? r9 * 0.6 : 0.3 + r9 * 0.7, parsel); }
        } } } };

  // ---- plansız yerleşim: dolambaçlı sokaklar boyunca düzensiz evler ----
  const organik = (b, bi, L, onceki, oncekiB) => { const tip = EVTIP[b.tip], R = rnd(bi * 13 + 5); R();
    const xs = b.poly.map((p) => p[0]), zs = b.poly.map((p) => p[1]), xa = Math.min(...xs), xb = Math.max(...xs), za = Math.min(...zs), zb = Math.max(...zs), rmax = Math.max(...b.poly.map((p) => Math.hypot(p[0] - b.oz[0], p[1] - b.oz[1])));
    let alan = 0; for (let i = 0, j = b.poly.length - 1; i < b.poly.length; j = i++) alan += b.poly[j][0] * b.poly[i][1] - b.poly[i][0] * b.poly[j][1]; alan = Math.abs(alan) / 2;
    // sokaklar: merkezden dışa kıvrılarak giden kollar ve yan dallar
    const sokak_ = [], kol = (x, z, yon, n, dal) => { const h = [[x, z]]; for (let s = 0; s < n; s++) { yon += (R() - 0.5) * 0.75; x += Math.cos(yon) * 20; z += Math.sin(yon) * 20; if (s > 0 && !icinde(b.poly, x, z)) break; h.push([x, z]); if (dal && s > 0 && R() < 0.34) kol(x, z, yon + (R() < 0.5 ? 1 : -1) * (1.0 + R() * 0.8), 2 + ((R() * 6) | 0), false); } if (h.length > 1) sokak_.push(h); };
    const nk = 4 + ((R() * 3) | 0), y0 = R() * 6.283; for (let i = 0; i < nk; i++) kol(b.oz[0], b.oz[1], y0 + ((i + (R() - 0.5) * 0.6) * 6.283) / nk, Math.ceil(rmax / 20) + 2, true);
    const yakin = (x, z) => { let m = 1e9, yon = 0; for (const h of sokak_) for (let i = 0; i + 1 < h.length; i++) { const p = h[i], r = h[i + 1], dx = r[0] - p[0], dz = r[1] - p[1], t = clamp(((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz), 0, 1), u = Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t); if (u < m) { m = u; yon = Math.atan2(dz, dx); } } return [m, yon]; };
    const evYakin = (x, z, r) => { for (let i = Math.floor((x - r) / 16); i <= Math.floor((x + r) / 16); i++) for (let j = Math.floor((z - r) / 16); j <= Math.floor((z + r) / 16); j++) for (const e of H.get(i * 100003 + j) || []) if (Math.hypot(e.x - x, e.z - z) < r + e.r) return true; return false; };
    const HC = 16, H = new Map(), koy = (e) => { const k = Math.floor(e.x / HC) * 100003 + Math.floor(e.z / HC); (H.get(k) || H.set(k, []).get(k)).push(e); };
    const genYol = b.dok ? 4.6 : b.tip === 'turk' ? 4.4 : 3.8, yolaTasar = (x, z, a, w, dd) => { const [m, y] = yakin(x, z), f = Math.abs(Math.sin(a - y)), g = Math.abs(Math.cos(a - y)); return m < genYol / 2 + (f * w + g * dd) / 2 + 0.3; };
    const izgaraYakin = (x, z, r) => b.dok && oncekiB.some((o) => o.tip === 'roma' && !o.dok && (icinde(o.poly, x, z) || [0, 1, 2, 3, 4, 5, 6, 7].some((q_) => icinde(o.poly, x + r * Math.cos(q_ * 0.785), z + r * Math.sin(q_ * 0.785)))));
    const cakis = (x, z, r, haric) => { const i0 = Math.floor(x / HC), j0 = Math.floor(z / HC); for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const l = H.get(i * 100003 + j); if (l) for (const e of l) if (e !== haric && Math.hypot(e.x - x, e.z - z) < e.r + r) return true; } return false; };
    const hedef = Math.round((alan / (tip.cu * tip.cv)) * b.sik * 0.8); let n = 0;
    for (let dene = 0; dene < hedef * 60 && n < hedef; dene++) { const x = lerp(xa, xb, R()), z = lerp(za, zb, R()), r1 = R(), r2 = R(), r3 = R(), r4 = R(), r5 = R(), r6 = R(), r7 = R(), r8 = R(), r9 = R(), r10 = R(), r11 = R();
      if (!icinde(b.poly, x, z)) continue; const [ds, ys] = yakin(x, z), kume = vnoise(x + bi * 517, z - bi * 211, 70);
      if (ds < 2.6 || r1 > (ds < 24 ? 0.5 + 0.5 * kume : 0.03 + 0.3 * kume * kume)) continue;                 // sokak boş kalır; evler sokağa yakın kümelenir
      const w = lerp(tip.w[0], tip.w[1], r2) * 1.06, dd = w * (0.58 + r3 * 0.36), h = lerp(tip.h[0], tip.h[1], r4), r = 0.4 * Math.hypot(w, dd) + 0.6;
      if (cakis(x, z, r) || izgaraYakin(x, z, r + 10) || (b.dok && sacakta(x, z))) continue; const kd = b.dok ? karaYil(b, x, z, r, b.t[0]) : b.t[0]; if (kd === null || !uygun(b, x, z, r * 0.75, onceki, kd)) continue; parsel++;
      const gx = Yb(x + 6, z) - Yb(x - 6, z), gz = Yb(x, z + 6) - Yb(x, z - 6);
      let yon = (ds < 26 ? ys : Math.hypot(gx, gz) > 1.1 ? Math.atan2(gz, gx) + Math.PI / 2 : vnoise(x - bi * 97, z + bi * 311, 110) * 6.283) + (r5 - 0.5) * 0.5 + (r6 < 0.22 ? Math.PI / 2 : 0);
      if (yolaTasar(x, z, yon, w, dd)) continue;
      const cy = Math.cos(yon), sy = Math.sin(yon), uz = clamp(Math.hypot(x - b.oz[0], z - b.oz[1]) / rmax + (r7 - 0.5) * 0.3, 0, 1), [d1, o_] = omurYil(b, uz), d = Math.max(d1, kd), o = surKes(x, z, r, d, o_), renk = 0.86 + r8 * 0.24, ev = { x, z, r };
      if (o === null) continue; kanat(L, x, z, yon, w, dd, h, d, o, renk); koy(ev); n++;
      if (r9 < 0.4) { const aw = w * (0.42 + r10 * 0.2), ad = dd * (0.6 + r11 * 0.35), lu = ((r10 < 0.5 ? -1 : 1) * (w - aw)) / 2, lv = ((r11 < 0.5 ? -1 : 1) * (dd + ad) * 0.48), ax = x + lu * cy - lv * sy, az = z + lu * sy + lv * cy, ar = 0.4 * Math.hypot(aw, ad);       // ek kanat (L biçimi)
        if (!cakis(ax, az, ar, ev) && !yolaTasar(ax, az, yon, aw, ad) && uygun(b, ax, az, ar * 0.75, onceki, d) && surKes(ax, az, ar, d, o) === o) { const uzun = aw >= ad; kanat(L, ax, az, uzun ? yon : yon + Math.PI / 2, uzun ? aw : ad, uzun ? ad : aw, h * (0.7 + 0.2 * r5), d, o, renk * 0.97); koy({ x: ax, z: az, r: ar }); } }
      if (R() < 0.32) { const w2 = w * (0.75 + R() * 0.4), d2 = dd * (0.8 + R() * 0.3), yn = (R() < 0.5 ? -1 : 1), kay = (R() - 0.5) * 2.4, bx = x + yn * ((w + w2) / 2) * cy - kay * sy, bz = z + yn * ((w + w2) / 2) * sy + kay * cy, br = 0.4 * Math.hypot(w2, d2) + 0.4;   // bitişik komşu
        if (icinde(b.poly, bx, bz) && !cakis(bx, bz, br * 0.9, ev) && !yolaTasar(bx, bz, yon, w2, d2) && !izgaraYakin(bx, bz, br + 8) && uygun(b, bx, bz, br * 0.75, onceki, d) && surKes(bx, bz, br, d, o) === o) { parsel++; kanat(L, bx, bz, yon + (R() - 0.5) * 0.14, w2, d2, lerp(tip.h[0], tip.h[1], R()), d, o, 0.86 + R() * 0.24); koy({ x: bx, z: bz, r: br }); n++; } } }
    const tur = b.tip === 'turk' || b.tip === 'bizans' ? 'kaldirim' : 'toprak', gen = b.dok ? 4.6 : b.tip === 'turk' ? 4.4 : 3.8;            // yol, yakınında ev varsa çizilir
    // yol merkezden son eve kadar kesintisiz uzanır; yalnız yapı, sur, su ya da ızgaralı kent önünde kesilir. Kopuk kalan kısa parça çizilmez
    for (const h of sokak_) { const P = boyla(h, 10); let son_ = -1; P.forEach((p, i) => { if (evYakin(p[0], p[1], 22)) son_ = i; }); let par = [], ilk = true; const bit = () => { if (par.length > (ilk ? 2 : 5)) { for (let s = 0; s + 1 < par.length; s += 5) { const pp = par.slice(s, s + 6), m = pp[pp.length >> 1], uz = clamp(Math.hypot(m[0] - b.oz[0], m[1] - b.oz[1]) / rmax, 0, 1), [d, o] = omurYil(b, uz), kd = b.dok ? karaYil(b, m[0], m[1], 4, b.t[0]) : b.t[0]; if (kd !== null) sokak.yolEkle(pp, gen, Math.max(d, kd), o, tur); } } par = []; ilk = false; };
      for (let i = 0; i <= son_; i++) { const p = P[i]; if (icinde(b.poly, p[0], p[1]) && sokGec(b, p[0], p[1], b.t[1]) && !surVar(p[0], p[1], 2.4, b.t[0], b.t[3]) && !izgaraYakin(p[0], p[1], 9)) par.push(p); else bit(); } bit(); } };

  BOLGE.forEach((b, bi) => { const L = (evler[b.tip] ||= { list: [] }).list, oncekiB = BOLGE.slice(0, bi).filter((o) => Math.min(o.t[3], b.t[3]) - Math.max(o.t[0], b.t[0]) > 50), onceki = oncekiB.map((o) => o.poly);
    (b.tip === 'roma' && !b.dok ? planli : organik)(b, bi, L, onceki, oncekiB); });
  // ---- son denetim: yer dizini (yer.js). Hiçbir ev yapının, caddenin, surun ya da yolun üstüne taşmaz: taşan kanat kısaltılır, olmuyorsa kaldırılır ----
  for (const d of DEFS) { const y0 = d.yas[0][0], y1 = bitisYil(d), p = d.p; if (d.kur === 'koy') { YER.ekle(YER.kutu(d.x, d.z, d.ux, d.uz, p.r * 0.94, p.r * 0.94, y0, y1, 'yapi', d.id)); continue; } if (d.kur === 'golet') continue; if (!d.dunya) { const k = ayakIzi(d); YER.ekle(YER.kutu(d.x + d.ux * k[2] - d.uz * k[3], d.z + d.uz * k[2] + d.ux * k[3], d.ux, d.uz, k[0], k[1], y0, y1, 'yapi', d.id)); continue; }
    for (const h0 of Array.isArray(p.hat[0][0]) ? p.hat : [p.hat]) { const h = p.kapali ? [...h0, h0[0]] : h0; YER.hat(h, d.kur === 'sur' ? p.w + (p.kuleAra === 0 ? 1.2 : 8) : d.kur === 'cadde' ? (p.w || 8) + (p.sutun === 0 ? 1 : p.cati ? 12.5 : 5) : (p.w || 6) + 1, y0, y1, d.kur === 'sur' ? 'sur' : d.kur === 'cadde' ? 'cadde' : 'yapi', d.id); }
    for (const h of p.ek || []) YER.hat(h, p.w + 2.4, y0, (d.yas.find((y) => y[1] !== 'i' && y[1] !== 't') || [y1])[0], 'sur', d.id); }
  { const cad = DEFS.filter((d) => d.kur === 'cadde'); ctx.dolu = (x, z, pay, kim) => YER.ara(YER.kutu(x, z, 1, 0, pay, pay), 0, (e) => e.tip === 'yapi' && e.kim !== kim && e.kim !== 'rihtim').length > 0 || cad.some((d) => d.p.hat !== kim && hatUzak(d.p.hat, x, z, d.p.w / 2 + pay) < d.p.w / 2 + pay); }
  for (const y of YOL) YER.hat(y.hat, y.w + 0.6, y.y0, y.y1, 'yol', '');
  { // tek başına kalmış parseller (çevresinde üçten az komşu): sokağı bir yere varmayan evler ayıklanır
    const yok = new Set(), K = new Map(), kk = (x, z) => Math.floor(x / 60) * 100003 + Math.floor(z / 60); for (const e of PARS) { const a = kk(e.x, e.z); (K.get(a) || K.set(a, []).get(a)).push(e); } for (const e of PARS) { let n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const f of K.get(kk(e.x + a * 60, e.z + b * 60)) || []) if (f !== e && Math.hypot(f.x - e.x, f.z - e.z) < 58) n++; if (n < 4) yok.add(e.p); }
    if (evler.roma) evler.roma.list = evler.roma.list.filter((e) => !yok.has(e.p)); sokak.ayikla(yok); }
  for (const e of sokak.hucre.values()) YER.hat(e.P, e.w, e.d, e.o, 'izgara', ''); for (const e of sokak.hat) YER.hat(e.h, e.w - 0.3, e.d, e.o, 'sokak', '');
  { const say = { kisa: 0, yok: 0, yil: 0 }; M.__evDenet = say; for (const E of Object.values(evler)) E.list = E.list.filter((e) => { const m = e.m.elements, W = Math.hypot(m[0], m[2]), D_ = Math.hypot(m[8], m[10]), al = m[13], H_ = m[5], ux = m[0] / W, uz = m[2] / W, K = YER.kutu(m[12], m[14], ux, uz, W * 0.53, D_ * 0.53, e.d, e.o, 'ev', ''); let deg = false;
    for (let tur = 0; tur < 5; tur++) { const S = YER.ara(K); if (!S.length) { if (deg) { say.kisa++; const w = K.hu / 0.53, dd = K.hv / 0.53; e.m.copy(m4.compose(v3.set(K.x, al, K.z), q.setFromAxisAngle(up, -Math.atan2(uz, ux)), sc.set(w, H_, dd))); } e.o = K.y1; return true; }
      const c = S[0]; if (c.y0 > K.y0 + 15) { K.y1 = c.y0; say.yil++; continue; }                       // yapı sonradan yapıldıysa ev o yıl kalkar
      let en = null; for (const [yon, uzun] of [[1, 1], [-1, 1], [1, 0], [-1, 0]]) { const t = uzun ? K.hu : K.hv; for (let k = 0.3; k < t * (uzun ? 1.1 : 0.7); k += 0.3) { const hu = uzun ? K.hu - k / 2 : K.hu, hv = uzun ? K.hv : K.hv - k / 2, s = (-yon * k) / 2, y2 = YER.kutu(K.x + (uzun ? ux : -uz) * s, K.z + (uzun ? uz : ux) * s, ux, uz, hu, hv, K.y0, K.y1, 'ev', ''); if (!YER.kesisir(y2, c)) { const kay = k / t; if (Math.min(hu, hv) > 1.7 && (!en || kay < en[0])) en = [kay, y2]; break; } } }
      if (!en) break; Object.assign(K, en[1]); deg = true; } say.yok++; return false; }); }
  for (const E of Object.values(evler)) for (const e of E.list) { const m = e.m.elements, W = Math.hypot(m[0], m[2]), D_ = Math.hypot(m[8], m[10]); YER.ekle(YER.kutu(m[12], m[14], m[0] / W, m[2] / W, W * 0.54, D_ * 0.54, e.d, e.o, 'ev', '')); }
  for (const [tn, E] of Object.entries(evler)) { const t = EVTIP[tn], k = makeKit(F0), cW = k.K(...t.duvar), cR = k.K(...t.cati);
    k.box(-0.5, 0.5, 0, 1, -0.5, 0.5, cW, 'bt'); if (t.duz) { k.box(-0.54, 0.54, 1, 1.07, -0.54, 0.54, cR, 'b'); } else { k.quad([-0.56, 1, -0.56], [0.56, 1, -0.56], [0.56, 1.3, 0], [-0.56, 1.3, 0], cR, [0, 1, -1]); k.quad([-0.56, 1, 0.56], [0.56, 1, 0.56], [0.56, 1.3, 0], [-0.56, 1.3, 0], cR, [0, 1, 1]); k.tri([-0.5, 1, -0.5], [-0.5, 1, 0.5], [-0.5, 1.3, 0], cW, [-1, 0, 0]); k.tri([0.5, 1, -0.5], [0.5, 1, 0.5], [0.5, 1.3, 0], cW, [1, 0, 0]); }
    E.mesh = new THREE.InstancedMesh(k.geometry(THREE), G.ev(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, shadowSide: THREE.BackSide })), tn, EVG[tn]), E.list.length); E.mesh.castShadow = E.mesh.receiveShadow = true; E.mesh.frustumCulled = false; for (let i = 0; i < E.list.length; i++) E.mesh.setColorAt(i, new THREE.Color(1, 1, 1)); E.mesh.count = 0; scene.add(E.mesh); E.list.sort((p, q2) => p.d - q2.d); E.mesh.geometry.setAttribute('aOmur', new THREE.InstancedBufferAttribute(new Float32Array(E.list.length * 4), 4)); for (const e of E.list) { const m = e.m.elements; e.g1 = Yb(m[12] + m[8] / 2, m[14] + m[10] / 2) - m[13]; e.g2 = Yb(m[12] - m[8] / 2, m[14] - m[10] / 2) - m[13]; } E.sinir = [...new Set(E.list.flatMap((e) => [e.d, e.o]))].sort((a, b) => a - b); E.dilim = -1; } }
MEYDAN.forEach((m, i) => { sokak.meydanEkle(m, -30, 640); if ([1, 3, 4].includes(i)) sokak.meydanEkle(m, i === 1 ? 1904 : 1958, 9999); }); M.__sokak = sokak;      // kazılmış meydan döşemeleri bugün de görünür
function durumAralik(d, a, b) { const L = d.yas; return !(L[L.length - 1][0] < a && ['y', 'g'].includes(L[L.length - 1][1])) && L[0][0] < b; }
// o yıl var olan evler çizim listesine yazılır (liste yalnız bir evin doğum ya da bitiş yılı geçilince değişir); yükselme ve inme gölgelendiricide
function evleriGuncelle() { for (const E of Object.values(evler)) { let a = 0, b = E.sinir.length; while (a < b) { const m = (a + b) >> 1; if (E.sinir[m] <= S.yil) a = m + 1; else b = m; } if (a === E.dilim) continue; E.dilim = a; const M_ = E.mesh.instanceMatrix.array, C = E.mesh.instanceColor.array, O = E.mesh.geometry.attributes.aOmur.array; let n = 0; for (const e of E.list) { if (e.d > S.yil) break; if (e.o <= S.yil) continue; M_.set(e.m.elements, n * 16); C[3 * n] = C[3 * n + 1] = C[3 * n + 2] = e.c; O[4 * n] = e.d; O[4 * n + 1] = e.o; O[4 * n + 2] = e.g1; O[4 * n + 3] = e.g2; n++; } E.mesh.count = n; E.mesh.instanceMatrix.needsUpdate = E.mesh.instanceColor.needsUpdate = E.mesh.geometry.attributes.aOmur.needsUpdate = true; } }

// ---------- bugünkü Selçuk: binalar, yollar, demiryolu ----------
function cift(a) { const g = []; for (let i = 0; i + 1 < a.length; i += 2) g.push([a[i], a[i + 1]]); return g; }
const selcukV = []; let binaMesh, binaYil = [];
{ const ayri = DEFS.filter((d) => ['muze', 'deneyim'].includes(d.kur)), B = D.bina.filter((b) => { let x = 0, z = 0; const n = (b.length - 2) / 2; for (let i = 0; i < n; i++) { x += b[2 + 2 * i] / n; z += b[3 + 2 * i] / n; } return !ayri.some((d) => Math.hypot(d.x - x, d.z - z) < 16) && !engel.some((e) => { const q = durum(e.d, 2026); if (!q) return false; const dx = x - e.d.x, dz = z - e.d.z, K = e.d.kur === 'kubbeli' ? 2 : 0; return Math.abs(dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0)) < e.k[0] + K && Math.abs(-dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0)) < e.k[1] + K; }); }).map((b) => { let cx = 0, cz = 0; const n = (b.length - 2) / 2; for (let i = 0; i < n; i++) { cx += b[2 + 2 * i]; cz += b[3 + 2 * i]; } cx /= n; cz /= n; const r = hash2(Math.round(cx), Math.round(cz)), uz = Math.hypot(cx - 3900, cz + 480); return { b, cx, cz, n, yil: b[1] ? 1960 : Math.round(1925 + clamp(uz / 1500, 0, 1) * 60 + r * 28) }; });
  B.push(...bosSokak(B)); B.sort((p, q) => p.yil - q.yil);
  const k = makeKit(F0), duv = [[236, 230, 220], [226, 214, 196], [240, 236, 228], [214, 206, 192]].map((c) => k.K(...c)), cat = [k.K(...RENK.kiremit), k.K(...RENK.kiremit2), k.K(196, 192, 186)];
  const isaret = new Uint8Array(NV);
  for (const e of B) { const P = []; for (let i = 0; i < e.n; i++) P.push([e.b[2 + 2 * i], e.b[3 + 2 * i]]); { let L = 0, ux = 1, uz = 0; P.forEach((p, i) => { const q = P[(i + 1) % e.n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > L) { L = l; ux = (q[0] - p[0]) / l; uz = (q[1] - p[1]) / l; } }); const U = P.map((p) => p[0] * ux + p[1] * uz), V = P.map((p) => -p[0] * uz + p[1] * ux), u0 = Math.min(...U), u1 = Math.max(...U), v0 = Math.min(...V), v1 = Math.max(...V), cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; YER.ekle(YER.kutu(cu * ux - cv * uz, cu * uz + cv * ux, ux, uz, (u1 - u0) / 2, (v1 - v0) / 2, e.yil, 9999, 'bina', '')); }
    const yAlt = Math.min(...P.map((p) => Yb(p[0], p[1]))) - 1, y = Math.max(Yb(e.cx, e.cz), Math.max(...P.map((p) => Yb(p[0], p[1]))) - 1.6), h = e.b[0], r = hash2(Math.round(e.cx * 3), Math.round(e.cz * 3)), alan = Math.abs(k.area2(P)) / 2;
    const kir = alan < 420 && (e.n === 4 || e.kir) ? kirmaCati(k, P, y + h, cat[r < 0.6 ? 0 : 1]) : false;
    try { for (const f of k.edges(P)) k.wq(f, 0, f.L, yAlt, y + h, 0, duv[(r * 4) | 0]); if (!kir) k.cap(P, y + h, alan > 420 ? cat[2] : cat[r < 0.6 ? 0 : 1]); if (e.b[1]) { k.cyl(e.cx, e.cz, Math.sqrt(alan) * 0.3, y + h, y + h + 1, duv[2], 8); k.dome(e.cx, e.cz, Math.sqrt(alan) * 0.32, y + h + 1, k.K(...RENK.kursun), 8, 3, 0.7); } } catch (err) { /* bozuk çokgen */ }
    binaYil.push([e.yil, k.pos.length / 3, h + 3.5 + (e.b[1] ? 5 : 0)]); const gi = clamp(Math.round((e.cz - Z0) / ST), 0, NZ - 1) * NX + clamp(Math.round((e.cx - X0) / ST), 0, NX - 1); if (!isaret[gi]) { isaret[gi] = 1; selcukV.push(gi); } }
  const bGeo = k.geometry(THREE), aEv = new Float32Array((k.pos.length / 3) * 2); { let q = 0; for (const [y, son_, hh] of binaYil) for (; q < son_; q++) { aEv[2 * q] = y; aEv[2 * q + 1] = hh; } bGeo.setAttribute('aEv', new THREE.BufferAttribute(aEv, 2)); }
  binaMesh = new THREE.Mesh(bGeo, G.yukselen(G.bina(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }))))); binaMesh.castShadow = binaMesh.receiveShadow = true; binaMesh.frustumCulled = false; scene.add(binaMesh); }
// dört köşeli evin kırma kiremit çatısı (kısa kenarlardan içeri çekilmiş mahya)
function kirmaCati(k, P, y, c) { if (P.length !== 4) return false; const L = P.map((p, i) => Math.hypot(P[(i + 1) % 4][0] - p[0], P[(i + 1) % 4][1] - p[1])), i0 = L[0] + L[2] >= L[1] + L[3] ? 0 : 1, Q = [0, 1, 2, 3].map((i) => P[(i + i0) % 4]), w = (L[(i0 + 1) % 4] + L[(i0 + 3) % 4]) / 2, u = (L[i0] + L[(i0 + 2) % 4]) / 2, o = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], m1 = o(Q[0], Q[3], 0.5), m2 = o(Q[1], Q[2], 0.5), t = Math.min(0.49, (w * 0.5) / u), A = o(m1, m2, t), B = o(m1, m2, 1 - t), r = Math.min(2.6, w * 0.2), cx = (m1[0] + m2[0]) / 2, cz = (m1[1] + m2[1]) / 2, D_ = Q.map((q) => [q[0] + Math.sign(q[0] - cx) * 0.35, y - 0.05, q[1] + Math.sign(q[1] - cz) * 0.35]), a = [A[0], y + r, A[1]], b = [B[0], y + r, B[1]], up = [0, 1, 0];
  k.quad(D_[0], D_[1], b, a, c, up); k.quad(D_[2], D_[3], a, b, c, up); k.tri(D_[1], D_[2], b, c, up); k.tri(D_[3], D_[0], a, c, up); return true; }
// OpenStreetMap'te Selçuk'un batısında ve güneyinde sokaklar var, evlerin çoğu çizilmemiş: boş sokak boylarına temsilî evler konur
function bosSokak(B) { const C = 20, dolu = new Map(), koy = (x, z, r) => { for (let i = Math.floor((x - r) / C); i <= Math.floor((x + r) / C); i++) for (let j = Math.floor((z - r) / C); j <= Math.floor((z + r) / C); j++) { const k = i * 1e5 + j; (dolu.get(k) || dolu.set(k, []).get(k)).push([x, z, r]); } }, bos = (x, z, r) => { for (let i = Math.floor((x - r) / C); i <= Math.floor((x + r) / C); i++) for (let j = Math.floor((z - r) / C); j <= Math.floor((z + r) / C); j++) for (const [a, b, q] of dolu.get(i * 1e5 + j) || []) if (Math.hypot(a - x, b - z) < q + r) return false; return true; };
  for (const e of B) { for (let i = 0; i < e.n; i++) { const a = [e.b[2 + 2 * i], e.b[3 + 2 * i]], c = [e.b[2 + 2 * ((i + 1) % e.n)], e.b[3 + 2 * ((i + 1) % e.n)]], n = Math.max(1, Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / 8)); for (let q = 0; q < n; q++) koy(a[0] + ((c[0] - a[0]) * q) / n, a[1] + ((c[1] - a[1]) * q) / n, 5); } koy(e.cx, e.cz, 6); }
  const kent = [[3440, -470], [3560, -770], [3700, -640], [3860, -700], [3930, -1080], [4120, -1290], [4420, -1180], [4560, -700], [4760, -300], [4900, 200], [4700, 620], [4250, 700], [3800, 560], [3520, 300], [3420, 40], [3400, -260]], yesil = [...CV.orman, ...CV.bahce, ...CV.mezar, ...CV.otopark.map((o) => o.g)], yollar = D.yol.map((y) => ({ t: y[0], h: cift(y.slice(1)) })), out = [];
  const yolda = (x, z, r, ben) => yollar.some((y) => { const w = (y.t === 3 ? 6 : 3.4) + r; for (let i = 0; i + 1 < y.h.length; i++) { const a = y.h[i], b = y.h[i + 1]; if (Math.min(a[0], b[0]) - w > x || Math.max(a[0], b[0]) + w < x || Math.min(a[1], b[1]) - w > z || Math.max(a[1], b[1]) + w < z) continue; const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < w) return true; } return false; });
  const rayH = D.ray.map(cift), anit = [...engel.filter((e) => !['anit'].includes(e.d.kur) || e.d.x > 3300), ...[]];
  for (const y of yollar) { if (y.t !== 1) continue; for (let i = 0; i + 1 < y.h.length; i++) { const a = y.h[i], b = y.h[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 9) continue; const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
      for (const s of [-1, 1]) for (let t = 7 + 4 * hash2(Math.round(a[0]) + s, Math.round(a[1])); t < L - 5;) { const h1 = hash2(Math.round(a[0] + ux * t) * 3 + s, Math.round(a[1] + uz * t)), h2 = hash2(Math.round(a[0] + ux * t), Math.round(a[1] + uz * t) * 5 + s), h3 = hash2(Math.round(a[1] + t), Math.round(a[0]) + s * 7), w = 9 + 6 * h1, dd = 8.5 + 4.5 * h2, of = 2.6 + 1.6 + 2.2 * h3 + dd / 2, x = a[0] + ux * (t + w / 2 - 5) - uz * s * of, z = a[1] + uz * (t + w / 2 - 5) + ux * s * of, r = Math.min(w, dd) / 2; t += w + 2 + 4.5 * h3;
        if (h3 > 0.86 || !icinde(kent, x, z) || Yb(x, z) < 1 || Math.abs(Yb(x + 8, z) - Yb(x - 8, z)) + Math.abs(Yb(x, z + 8) - Yb(x, z - 8)) > 5 || !bos(x, z, r + 0.5) || yolda(x, z, r - 0.4) || yesil.some((q) => icinde(q, x, z)) || rayH.some((g) => hatUzak(g, x, z, r + 7) < r + 7)) continue;
        if (anit.some((e) => { const dx = x - e.d.x, dz = z - e.d.z; return Math.abs(dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0)) < e.k[0] + r + 5 && Math.abs(-dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0)) < e.k[1] + r + 5; }) || surHatYakin(x, z, r + 5) || DEFS.some((q) => q.kur === 'kemer' && hatUzak(q.p.hat[0], x, z, r + 5) < r + 5)) continue;
        const b_ = [5.4 + (h2 < 0.45 ? 0 : h2 < 0.85 ? 2.9 : 5.8), 0]; for (const [p, q] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) b_.push(x + ux * p * w - uz * q * dd, z + uz * p * w + ux * q * dd); koy(x, z, r + 1.4); out.push({ b: b_, cx: x, cz: z, n: 4, yil: Math.round(1950 + clamp(Math.hypot(x - 3900, z + 480) / 1500, 0, 1) * 36 + h1 * 26) }); } } }
  M.__temsili = out.length; return out; }
function surHatYakin(x, z, r) { return DEFS.some((d) => d.kur === 'sur' && d.d !== 0 && ['kale_dis', 'kale_ic'].includes(d.id) && d.p.hat.some((h) => hatUzak(h, x, z, r) < r)); }
const serit = (hatlar, wOf, renk, dy = 0.25) => { const pos = []; for (const h of hatlar) seritUcgen(pos, boyla(h.g, 22), wOf(h), (x, z) => Yb(x, z) + dy);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, vivid(new THREE.MeshLambertMaterial({ color: renk, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }))); m.receiveShadow = true; m.visible = false; scene.add(m); return m; };
for (const y of D.yol) sokak.yeniYol(boyla(cift(y.slice(1)), 40), y[0] === 3 ? 10 : y[0] === 2 ? 6.5 : 4.6, y[0] >= 2 ? 1955 : 1975, 'asfalt', y[0] >= 2 ? [150, 149, 146] : [176, 172, 164]);
const otoparkDisi = (h) => { const P = boyla(h, 3), O = []; let c = null; for (const p of P) if (CV.otopark.some((o) => icinde(o.g, p[0], p[1]))) c = null; else { if (!c) O.push((c = [])); c.push(p); } return O.filter((q) => q.length > 2); };
for (const p of D.patika) for (const h of otoparkDisi(cift(p))) sokak.yeniYol(h, 3, 1960, 'toprak', [222, 206, 170]);
sokak.yeniYol([[3753.5, -420.5], [3776, -398], [3772, -352]], 4.5, 1964, 'kaldirim', [206, 196, 176]);        // müzenin ön yolu
for (const o of CV.otopark) sokak.yeniAlan(o.g, 1975, [128, 127, 124]);
for (const r of akarsu) YER.hat(r.h, r.w + 3, r.y0, r.y1, 'dere', '');
for (const y of D.yol) YER.hat(cift(y.slice(1)), y[0] === 3 ? 10 : y[0] === 2 ? 6.5 : 4.6, y[0] >= 2 ? 1955 : 1975, 9999, 'asfalt', ''); for (const p of D.patika) YER.hat(cift(p), 2.6, 1960, 9999, 'patika', ''); for (const r_ of D.ray) YER.hat(cift(r_), 5, 1862, 9999, 'ray', '');
const opK = CV.otopark.map((o) => [Math.min(...o.g.map((p) => p[0])), Math.max(...o.g.map((p) => p[0])), Math.min(...o.g.map((p) => p[1])), Math.max(...o.g.map((p) => p[1]))]), otoparkta = (x, z, pay = 0) => CV.otopark.some((o, n) => x > opK[n][0] - pay && x < opK[n][1] + pay && z > opK[n][2] - pay && z < opK[n][3] + pay && (icinde(o.g, x, z) || (pay && [0, 1, 2, 3, 4, 5, 6, 7].some((i) => icinde(o.g, x + pay * Math.cos(i * 0.785), z + pay * Math.sin(i * 0.785))))));
for (const y of YOL) sokak.kirYolu(boyla(y.hat, 30), y.w, y.y0, y.y1, y.tip === 'tas' ? 'tas' : 'toprak');
for (const d of DEFS) if (d.kur === 'cadde') sokak.caddeEkle(boyla(d.p.hat, 30), d.p.w, d.id === 'damianus' ? 0 : d.p.sutun === 0 ? 1.2 : d.p.cati ? 4.4 : 2.6, (yil) => !!durum(d, yil));
const ray = serit(D.ray.map((r) => ({ g: cift(r) })), () => 3.4, '#5b5148', 0.35), pist = serit(D.pist.map((g) => ({ g })), () => 28, '#77777a', 0.3);

// ---------- çevre: ağaçlar, kent dışı yollar, mezarlar, otoparklar (cevre.js) ----------
// ---- pazar yerleri (pazar.js): tezgâh yer dizinine (yer.js) sorarak yerleşir; yolun, evin, yapının, ağacın üstüne konmaz ----
{ const d = DEFS.find((e) => e.id === 'tetragonos'); YER.ekle(YER.kutu(d.x, d.z, d.ux, d.uz, 6.5, 4.6, -260, 640, 'yapi', 'saat')); }      // agoranın ortasındaki su ve güneş saati
const pazar = pazarKur({ THREE, scene, makeKit, F0, vivid, PAZAR, rnd, lerp, icinde, PHONE, YER, sokaklar: sokak.hat, otoparkta, kuru: (x, z) => Dn(x, z) > 4,
  yer: (x, z, tip, yapi) => { if (tip === 'rihtim') return 1.42; if (yapi) { const d = DEFS.find((e) => e.id === yapi); return d.y0 + 0.2; } return Math.min(Yc(x, z), Yc(x + 1.2, z), Yc(x - 1.2, z), Yc(x, z + 1.2), Yc(x, z - 1.2)) + 0.04; } });
M.__pazar = pazar;
const selcukMask = new Uint8Array(NV); for (const k of selcukV) selcukMask[k] = 1;
const bitki = Q.get('detay') === '0' ? null : bitkiKur({ THREE, scene, G, vivid, PHONE, rnd, lerp, clamp }), cevre = cevreKur({ bitki, YER, otoparkta, U: G.U, gizleDerin: G.gizle(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })), THREE, scene, makeKit, F0, vivid, agacMat: (m) => G.gizle(G.buyu(G.agac(vivid(m)))), tasMat: (m) => G.buyu(G.tas(vivid(m))), lin, Yb, Yc, Dn, sdYil, KY, Tb, Sl, OrV, kentYakin, selcukMask, NX, NZ, X0, Z0, X1, Z1, ST, hash2, rnd, lerp, clamp, sstep, icinde, D, CV, BOLGE, bolgeDolu, engel, engelHat, surHat: DEFS.filter((d) => d.kur === 'sur' && d.id !== 'apasa_sur').flatMap((d) => d.p.hat.map((h) => ({ h: d.p.kapali ? [...h, h[0]] : h, w: d.p.w / 2 + 3 }))), hatUzak, PHONE, YOL, NEKROPOL, seritUcgen, boyla });
M.__cevre = cevre;
// ---- ayak ucu örtüsü: hangi noktada ot, çalı, taş olur (yol, yapı, ev ve su üstüne konmaz) ----
let ortuK = [1e9, 1e9, 1e9, NaN], ortuEv = 0, yolIz2 = null; const yolVar = (x, z) => { if (!yolIz2) { yolIz2 = new Map(); for (const y of YOL) for (const [a, b] of [...boyla(y.hat, 3)].map((p, i, L) => [p, L[i + 1]]).filter((q) => q[1])) for (let e = -y.w / 2 - 1; e <= y.w / 2 + 1; e += 2) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = Math.floor((a[0] - ((b[1] - a[1]) / l) * e) / 3) * 1e5 + Math.floor((a[1] + ((b[0] - a[0]) / l) * e) / 3), o = yolIz2.get(k); if (!o) yolIz2.set(k, [y.y0, y.y1]); else { o[0] = Math.min(o[0], y.y0); o[1] = Math.max(o[1], y.y1); } } } const o = yolIz2.get(Math.floor(x / 3) * 1e5 + Math.floor(z / 3)); return o && S.yil >= o[0] && S.yil < o[1]; };
const ORTUSUZ = new Set(['izgara', 'sokak', 'cadde', 'asfalt', 'patika', 'tezgah', 'bina', 'ray', 'dere']);        // ot bitmeyen yerler
function ortuGuncelle(zorla) { if (!bitki) return; const c = camera.position, zy = c.y - Math.max(0, Yc(clamp(c.x, X0, X1), clamp(c.z, Z0, Z1))), on = S.yuru.on || zy < 60; if (!zorla && Math.hypot(c.x - ortuK[0], c.z - ortuK[1]) < (S.yuru.on ? 6 : 14) && on === ortuK[2] && S.yil === ortuK[3]) return; ortuK = [c.x, c.z, on, S.yil]; if (!on) { bitki.ortu(c.x, c.z, 1e4, hash2, () => null); M.__dirty = true; return; }
  if (!evIz || Math.abs(S.yil - evIzYil) > 2) evIzKur(); const Bd = BOLGE.filter((b) => bolgeDolu(b, S.yil) > 0.12), bugun = S.yil >= 1950, yk = engel.filter((e) => { const s = durum(e.d, S.yil); return s && Math.hypot(e.d.x - c.x, e.d.z - c.z) < 420 ? ((e.har = s.s === 'r' || s.s === 'z'), true) : false; }), yh = engelHat.filter((e) => hatUzak(e.h, c.x, c.z, 90) < 90);
  bitki.ortu(c.x, c.z, zy, hash2, (x, z) => { if (x < X0 + 5 || x > X1 - 5 || z < Z0 + 5 || z > Z1 - 5 || Dn(x, z) < 6) return null; let kent = 0; for (const b of Bd) if (icinde(b.poly, x, z)) { kent = 1; break; } if (bugunYol(x, z) && bugun) return null; if (yolVar(x, z) || evIcinde(x, z, 0.5) || YER.ara(YER.kutu(x, z, 1, 0, 0.35, 0.35, S.yil, S.yil + 0.5), 0, (e) => ORTUSUZ.has(e.tip)).length || (S.yil >= 1975 && otoparkta(x, z))) return null; for (const e of yh) if (hatUzak(e.h, x, z, e.w - 2.5) < e.w - 2.5) return null;
    let har = 0; for (const e of yk) { const dx = x - e.d.x, dz = z - e.d.z, u = Math.abs(dx * e.d.ux + dz * e.d.uz - (e.k[2] || 0)) - e.k[0], v = Math.abs(-dx * e.d.uz + dz * e.d.ux - (e.k[3] || 0)) - e.k[1]; if (u < 0 && v < 0) { if (!e.har) return null; har = 1; } else if (u < 9 && v < 9 && e.har) har = Math.max(har, 0.5); }
    if (kent) return hash2(Math.round(x), Math.round(z)) < 0.12 ? { ot: 0.3, cali: 0, cicek: 0, tas: 0.05, kuru: 0.6, y: Yc(x, z) } : null; const n = 0.5 + 0.5 * Math.sin(x * 0.05 + 2 * Math.sin(z * 0.037)) * Math.cos(z * 0.043), yuk = Yb(x, z) > 11; return { ot: har === 1 ? 0.3 : 0.62, cali: har ? 0.015 : yuk ? 0.05 : 0.015, cicek: 0.02 + 0.09 * n * n, tas: har ? 0.1 : yuk ? 0.05 : 0.015, kuru: bugun ? 0.45 + 0.45 * n : 0.25 + 0.5 * n, y: Yc(x, z) }; }); M.__dirty = true; }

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
const grupGorunur = (id) => grupYapi[id].some((y) => y.goster);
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
// hafif güncelleme: harita o yıla getirilir (akarken her karede). ani: geçişsiz
let sonArazi = -1e9;
function haritaGuncelle(ani, son = true) { const yil = S.yil; G.U.yil.value = yil; let kiyi = false;
  if (son || ani || saat - sonArazi > (PHONE ? 0.085 : 0.03)) { sonArazi = saat; kiyi = araziGuncelle(yil); }
  yapilariGuncelle(ani); evleriGuncelle(); sokak.guncelle(yil, kiyi); tekneGuncelle(); cevre.guncelle(yil, kiyi, saat, ani); pazar.guncelle(yil);
  { let n = 0; for (const [y, c] of binaYil) { if (y > yil) break; n = c; } binaMesh.geometry.setDrawRange(0, n); binaMesh.visible = n > 0; }
  ray.visible = yil >= 1862; pist.visible = yil >= 1995;
  { const iz = [yil >= 1934, ...(akGecit || []).map((g) => yil >= g.y0 && yil < g.y1)].join('') + (yil >= 1955 ? Math.floor(yil / 5) : ''); if (iz !== akarsuGuncelle._son || !akHazir) { akHazir = true; akarsuGuncelle._son = iz; akarsuGuncelle(); } }
  yakinZorla = true; M.__dirty = true; }
const donemBul = (yil) => { let i = 0; while (i + 1 < DONEM.length && DONEM[i + 1].yil <= yil) i++; return i; };
// kesin yıl: harita ve bütün yazılar. ani verilmezse geçişler sürer
function yilAyarla(yil, capa = null, ani = true) {
  S.yil = yil; S.capa = capa !== null; S.donem = capa !== null ? capa : donemBul(yil); S.s = capa !== null ? capa : yTOs(yil); if (ani) { gez = null; S.oyna = false; G.U.pay.value = 0.001; hiz = 0; sonYil = yil; }
  haritaGuncelle(ani); arayuzGuncelle(); shadowSoon(60); M.__dirty = true;
}
// ---- zamanda yolculuk: düğmeyle dönem değişince ya da çubuk çekilince yıllar akar; yapılar örülür / dökülür, evler yükselir, kıyı kayar ----
let gez = null, hiz = 0, sonYil = 0, sonGolge = 0;       // hiz: yıl / saniye (yumuşatılmış)
function zamanaGit(s1, capa = null) { S.oyna = false; $('b-oyna').textContent = '▶'; const s0 = S.s, u = Math.abs(s1 - s0); if (AZ_HAREKET || u < 1e-4) { yilAyarla(capa !== null ? DONEM[capa].yil : sTOy(s1), capa); return; } gez = { s0, s1, t0: saat, ms: clamp(0.75 + u * 0.55, 0.9, 3.2), capa }; akisBasla(); }
function cubukla(s1) { S.oyna = false; $('b-oyna').textContent = '▶'; const i = Math.round(s1), capa = Math.abs(s1 - i) < 0.012 ? i : null; if (AZ_HAREKET) { yilAyarla(capa !== null ? DONEM[capa].yil : sTOy(s1), capa); return; } gez = { izle: true, s1: capa !== null ? capa : s1, capa }; akisBasla(); }
function akisBasla() { S.capa = false; $('k-deg').innerHTML = ''; M.__dirty = true; }
const AZ_HAREKET = matchMedia('(prefers-reduced-motion: reduce)').matches;
function zamanAdim(dt) {
  if (S.oyna) { S.s = Math.min(DONEM.length - 1, S.s + dt * 0.22); if (S.s >= DONEM.length - 1) { S.oyna = false; $('b-oyna').textContent = '▶'; yilAyarla(DONEM[DONEM.length - 1].yil, DONEM.length - 1, false); } else akis(sTOy(S.s)); }
  else if (gez) { let bitti; if (gez.izle) { S.s += (gez.s1 - S.s) * (1 - Math.exp(-dt * 11)); bitti = Math.abs(gez.s1 - S.s) < 0.0025; } else { const f = clamp((saat - gez.t0) / gez.ms, 0, 1), e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2; S.s = lerp(gez.s0, gez.s1, e); bitti = f >= 1; }
    if (bitti) { const g = gez; gez = null; S.s = g.s1; yilAyarla(g.capa !== null ? DONEM[g.capa].yil : sTOy(g.s1), g.capa, false); if (g.sonra) g.sonra(); } else akis(sTOy(S.s)); }
  // evlerin yükselme payı hıza bağlıdır: hızlı akışta uzun, durunca sıfır (yarım kalan ev tamamlanır)
  const h = dt > 0 ? Math.abs(S.yil - sonYil) / dt : 0; sonYil = S.yil; hiz += (h - hiz) * (1 - Math.exp(-dt * (h > hiz ? 14 : 7))); if (hiz < 0.02) hiz = 0; const pay = Math.max(0.001, hiz * 0.4); if (pay !== G.U.pay.value) { G.U.pay.value = pay; M.__dirty = true; }
  if ((S.oyna || gez) && !PHONE && saat - sonGolge > 0.28) { sonGolge = saat; if (SHADOW) shadowFit(); }
}
function akis(yil) { S.yil = yil; S.capa = false; const dn = donemBul(yil), yeniDonem = dn !== S.donem; S.donem = dn; haritaGuncelle(false, false); akisYazi(yeniDonem); }

// ---------- arayüz ----------
const ui = { kart: $('kart'), cips: $('cips'), sl: $('hour'), yt: $('hourtxt'), bilgi: $('bilgi') };
DONEM.forEach((d, i) => { const b = document.createElement('button'); b.className = 'cip'; b.dataset.i = i; b.onclick = () => donemeGit(i); ui.cips.appendChild(b); });
ui.sl.max = DONEM.length - 1; ui.sl.step = 0.002;
ui.sl.addEventListener('input', () => cubukla(parseFloat(ui.sl.value)));
function donemeGit(i, ani = false) { i = clamp(i, 0, DONEM.length - 1); if (ani) { ui.sl.value = i; yilAyarla(DONEM[i].yil, i); } else zamanaGit(i, i); cipGoster(i); }
function cipGoster(i) { const c = ui.cips.children[i]; if (c && c.scrollIntoView) c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
// akarken yalnız yıl, çubuk ve olay balonu yazılır; dönem kartı dönem değişince
function akisYazi(yeniDonem) { ui.yt.textContent = yilYazi(S.yil); if (!(gez && gez.izle)) ui.sl.value = S.s; $('k-yil').textContent = yilYazi(S.yil); if (yeniDonem) arayuzGuncelle(); else balonYaz(); }
const adlar = (set) => [...set].filter((g) => GRUP[g]).map((g) => `<button class="yb" data-g="${g}">${T_(GRUP[g].ad).replace(/ \(.*\)$/, '')}</button>`).join('');
function arayuzGuncelle() {
  const d = DONEM[S.donem]; ui.yt.textContent = yilYazi(S.yil); balonYaz(); if (!(gez && gez.izle)) ui.sl.value = S.s;
  [...ui.cips.children].forEach((c, i) => { c.classList.toggle('on', i === S.donem); c.classList.toggle('tam', i === S.donem && S.capa); });
  $('k-no').textContent = `${String(S.donem + 1).padStart(2, '0')} / ${DONEM.length}`; $('k-yil').textContent = S.capa ? yilYazi(d.yil) : yilYazi(S.yil); $('k-ad').textContent = T_(d.ad); $('k-alt').textContent = T_(d.alt); $('k-metin').textContent = T_(d.metin);
  $('k-olay').innerHTML = d.olay.map((o) => `<li><b>${DIL === 'tr' ? o[0] : trYil(o[0])}</b> ${DIL === 'tr' ? o[1] : o[2]}</li>`).join('');
  const y = adlar(degisim.yeni), k = adlar(new Set([...degisim.yitik].filter((g) => !degisim.yeni.has(g))));
  $('k-deg').innerHTML = S.capa && S.vurgu && S.donem > 0 ? `${y ? `<div class="dg yeni"><span>${DIL === 'tr' ? 'Bu dönemde eklenen' : 'Added in this period'}</span>${y}</div>` : ''}${k ? `<div class="dg yitik"><span>${DIL === 'tr' ? 'Yıkılan / terk edilen' : 'Destroyed / abandoned'}</span>${k}</div>` : ''}` : '';
  if (S.sec) bilgiYaz();
}
// zaman çubuğu: olay işaretleri ve yaklaşınca açılan balon
{ const t = $('tikler'); for (const o of OLAYLAR) { const i = document.createElement('i'); i.style.left = ((yTOs(o[0]) / (DONEM.length - 1)) * 100).toFixed(2) + '%'; t.appendChild(i); } }
function balonYaz() { const b = $('balon'), s = S.s; let en = null, ed = 0.045; if (!S.capa) for (const o of OLAYLAR) { const u = Math.abs(yTOs(o[0]) - s); if (u < ed) { ed = u; en = o; } }
  if (!en) { b.hidden = true; return; } b.hidden = false; b.innerHTML = `<b>${yilYazi(en[0])}</b>${DIL === 'tr' ? en[1] : en[2]}`; const W = $('cubuk').clientWidth, w = b.offsetWidth, x = 9 + (W - 18) * (yTOs(en[0]) / (DONEM.length - 1)); b.style.left = clamp(x - w / 2, 0, Math.max(0, W - w)) + 'px'; }
// Türkçe yıl kalıplarını İngilizceye çevirir (olay satırlarının ilk sütunu)
function trYil(s) { const ord = (n) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'), yy = (m) => m.split('–').map((q) => ord(parseInt(q))).join('–');
  return s.replace(/(MÖ|MS) ([\d.–]+?)\.? binyıl( başı| sonu)?/g, (_, e, n, k) => `${k === ' başı' ? 'early ' : k === ' sonu' ? 'late ' : ''}${yy(n.replace(/\./g, ''))} millennium ${e === 'MÖ' ? 'BC' : 'AD'}`)
    .replace(/(MÖ |MS )?(\d+)\.(?:–(\d+)\.)? yy(’a kadar)?( başı| sonu| ortası| 2\. yarısı)?(?: \(\?\))?/g, (m, e, a, b, kad, k) => `${kad ? 'until the ' : ''}${k === ' başı' ? 'early ' : k === ' sonu' ? 'late ' : k === ' ortası' ? 'mid-' : k === ' 2. yarısı' ? 'later ' : ''}${ord(+a)}${b ? '–' + ord(+b) : ''} c.${e === 'MÖ ' ? ' BC' : e === 'MS ' ? ' AD' : ''}${m.endsWith('(?)') ? ' (?)' : ''}`)
    .replace(/MÖ ([\d–\/]+)(’ten sonra|’den önce)?( dolayı)?/g, (_, n, k, d) => `${d ? 'c. ' : ''}${k === '’ten sonra' ? 'after ' : k === '’den önce' ? 'before ' : ''}${n} BC`).replace(/MS ([\d–\/]+)(’ten sonra|’den önce)?( dolayı)?/g, (_, n, k, d) => `${d ? 'c. ' : ''}${k === '’ten sonra' ? 'after ' : k === '’den önce' ? 'before ' : ''}AD ${n}`)
    .replace(/^(\d{3,4})(?:–(\d{3,4}))? dolayı$/, 'c. $1').replace(/(\d{4})’l[ae]r/g, '$1s').replace(/(\d+)’lar/g, '$1s').replace('Temmuz', 'July').replace(' dolayı', ' (c.)'); }
$('kart').addEventListener('click', (e) => { const g = e.target.dataset && e.target.dataset.g; if (g) sec(g, true); });
$('k-kat').onclick = () => { const k = $('kart').classList.toggle('kapali'); $('k-kat').setAttribute('aria-expanded', String(!k)); };
// akış sürerken yeniden basılırsa bir sonraki döneme geçer
const hedefDonem = () => (gez && gez.capa !== null ? gez.capa : null), geri = () => { const h = hedefDonem(); donemeGit(h !== null ? h - 1 : S.capa ? S.donem - 1 : S.donem); }, ileri = () => { const h = hedefDonem(); donemeGit((h !== null ? h : S.donem) + 1); };
$('b-once').onclick = geri; $('b-sonra').onclick = ileri;
$('b-oyna').onclick = () => { const o = !S.oyna; if (o && S.yil >= 2025) yilAyarla(DONEM[0].yil, 0); gez = null; S.oyna = o; $('b-oyna').textContent = S.oyna ? '❚❚' : '▶'; };
$('b-vurgu').onclick = () => { S.vurgu = !S.vurgu; $('b-vurgu').classList.toggle('on', S.vurgu); yilAyarla(S.yil, S.capa ? S.donem : null, false); };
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
const kisaKaynak = (k) => ({ oeai_erken: 'ÖAW Panayırdağ', meter_yay: 'Kerschner (FWF)', prytaneion_yay: 'Steskal 2010', agora_yay: 'Ancient History Sites', tiyatro_yay: 'Ancient Theatre Archive', celsus_yay: 'Duke Üniv.', traian_yay: 'Judaism and Rome', odeon_yay: 'Bier, FiE IX/5', oktogon_yay: 'Plattner', artemis_yay: 'ÖAW (Artemision)', tdv_isabey: 'TDV İslâm Ans.', foto: DIL === 'tr' ? 'kendi fotoğraflarım' : 'own photographs', oeai: 'ÖAI', scherrer: 'Scherrer 2007', groh: 'Groh 2006', kraft07: 'Kraft vd. 2007', kraft11: 'Kraft vd. 2011', stock13: 'Stock vd. 2013', tdv: 'TDV İslâm Ans.', wiki: 'Wikipedia', genel: DIL === 'tr' ? 'genel yayınlar' : 'general literature', osm: 'OpenStreetMap', dem: 'Copernicus DEM' }[k] || KAYNAK[k].kisa || KAYNAK[k].ad.replace(/^[A-ZÇĞİÖŞÜ]\. (?:[A-ZÇĞİÖŞÜ]\. )?/, '').split(/ – |, “|: | \(/)[0]);
function sec(g, uc = false) { S.sec = g; if (!g) { ui.bilgi.hidden = true; } else { bilgiYaz(); if (uc) { const l = labels.find((q) => q.g === g); if (l) ucGit(l.p, PHONE ? 520 : 420); } } yapilariGuncelle(); M.__dirty = true; }
// kaynaklar
$('b-yer').onclick = () => { const k = $('kaynak'), ad = (g) => T_(GRUP[g].ad), L = Object.keys(GRUP).filter((g) => grupYapi[g]).sort((a, b) => ad(a).replace(/^[“"]/, '').localeCompare(ad(b).replace(/^[“"]/, ''), DIL));
  const ilk = (g) => { const y = grupYapi[g][0].d.yas, t = y.find((r) => r[1] === 't') || y[0]; return t[0] + 1; };
  k.hidden = false; $('ky-ic').innerHTML = `<button class="kapat" id="ky-kapat">✕</button><h2>${DIL === 'tr' ? 'Yerler' : 'Places'} <small style="font:500 12px system-ui;color:#7a6c5c">${L.length} · ${yilYazi(S.yil)}</small></h2><input id="yer-ara" type="search" placeholder="${DIL === 'tr' ? 'Ara…' : 'Search…'}" autocomplete="off">
  <div id="yer-liste">${L.map((g) => { const var_ = grupGorunur(g), en = var_ ? grupYapi[g].map((y) => durum(y.d, S.yil)).filter(Boolean)[0] : null; return `<button class="yr${var_ ? '' : ' yok'}" data-g="${g}"><b>${ad(g)}</b><span>${T_(GRUP[g].tur)}</span><i>${var_ ? T_(DUR[en ? en.s : 't']) : (DIL === 'tr' ? 'bu yılda yok → ' : 'not in this year → ') + yilYazi(ilk(g))}</i></button>`; }).join('')}</div>`;
  $('ky-kapat').onclick = () => { k.hidden = true; };
  $('yer-ara').oninput = (e) => { const q = e.target.value.toLocaleLowerCase(DIL); for (const b of $('yer-liste').children) b.style.display = b.textContent.toLocaleLowerCase(DIL).includes(q) ? '' : 'none'; };
  $('yer-liste').onclick = (e) => { const b = e.target.closest('.yr'); if (!b) return; const g = b.dataset.g; k.hidden = true; if (!grupGorunur(g)) { zamanaGit(yTOs(ilk(g))); } sec(g, true); }; };
$('b-kaynak').onclick = () => { const k = $('kaynak'); k.hidden = false; $('ky-ic').innerHTML = `<button class="kapat" id="ky-kapat">✕</button><h2>${DIL === 'tr' ? 'Kaynaklar ve yöntem' : 'Sources and method'}</h2>
  <p>${DIL === 'tr' ? 'Bu harita bir yeniden canlandırmadır. Yapıların yerleri ve taban ölçüleri bugünkü kalıntılardan alındı. Büyük anıtların cepheleri yayımlanmış ölçülere ve fotoğraflara göre modellendi; ölçüsü yayımlanmamış yükseklikler, öteki cepheler ve sıradan evler şematiktir. Kalıntıların hangi taşının nerede durduğu, pazar tezgâhlarının ve ağaçların tek tek yerleri temsilîdir. Bugünkü Selçuk’ta haritası çizilmemiş sokaklara temsilî evler kondu. Helenistik ve Roma kentinde evler, kazı ve jeofizikle saptanan sokak ızgarasına (43,8 × 104,7 m’lik yapı adaları) göre dizildi; tek tek evlerin planı temsilîdir. Öteki dönemlerin yerleşimleri plansız köy ve kasaba dokusu olarak canlandırıldı. Kıyı çizgisi on bir ayrı yıl için yayımlanmış jeoarkeoloji haritalarına göre çizildi, aradaki yıllar bunların arasında yumuşak geçişle hesaplanır; delta önünün tam biçimi tahmindir. Her yapının kartında tarihin ne kadar güvenilir olduğu yazar.' : 'This map is a reconstruction. Building positions and footprints come from the surviving remains. The façades of the major monuments follow published measurements and photographs; unpublished heights, other façades and ordinary houses are schematic. The exact stones left standing in the ruins, and the positions of individual market stalls and trees, are representative. In present-day Selçuk, representative houses were added along streets whose buildings are not mapped. In the Hellenistic and Roman city the houses follow the street grid established by excavation and geophysics (blocks of 43.8 × 104.7 m); individual house plans are representative. Settlements of other periods are shown as unplanned village and town fabric. The coastline was drawn for eleven separate years from published geoarchaeological maps and is interpolated smoothly in between; the exact shape of the delta front is conjectural. Each building card states how reliable its dating is.'}</p>
  <ul>${Object.values(KAYNAK).map((s) => `<li>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.ad}</a>` : s.ad}</li>`).join('')}</ul>`; $('ky-kapat').onclick = () => { k.hidden = true; }; };

// ---------- kamera: uçuş, seçim, yürüyüş ----------
let ucus = null;
function ucGit(p, uzak) { const t0 = controls.target.clone(), c0 = camera.position.clone(), yon = c0.clone().sub(t0); yon.y = Math.max(yon.y, yon.length() * 0.45); yon.setLength(uzak); const t1 = new THREE.Vector3(p.x, Math.max(0, p.y - 12), p.z); ucus = { t0, c0, t1, c1: t1.clone().add(yon), s: performance.now(), ms: 900 }; }
const ray3 = new THREE.Raycaster(), fare = new THREE.Vector2(); let bas = null;
renderer.domElement.addEventListener('pointerdown', (e) => { bas = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', (e) => { if (!bas || Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 7 || performance.now() - bas.t > 450) return; fare.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray3.setFromCamera(fare, camera);
  const hit = ray3.intersectObjects(YAPI.flatMap((y) => [y.dm || y.goster, y.hayal]).filter((m) => m && m.visible), false)[0]; if (hit) sec(hit.object.userData.yapi.d.g); else if (S.sec) sec(null); });
// yürüyüş
const Yw = S.yuru, tus = {}, joy = { x: 0, y: 0, id: null };
addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; tus[e.code] = true; if (Yw.on) M.__dirty = true; if (e.code === 'ArrowRight' && !Yw.on) ileri(); if (e.code === 'ArrowLeft' && !Yw.on) geri(); if (e.code === 'Escape' && Yw.on) yuruKapat(); });
addEventListener('keyup', (e) => { tus[e.code] = false; });
function yuruAc() { const t = controls.target; Yw.on = true; ayak = null; Yw.x = clamp(t.x, X0 + 50, X1 - 50); Yw.z = clamp(t.z, Z0 + 50, Z1 - 50);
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
// basılan yer: toprak ya da üstündeki döşeme, basamak, rıhtım (ayak hizasından en çok 1,2 m yüksek olana çıkılır)
let ayak = null, ayakYil = NaN; const anitTopla = () => { anitMesh = YAPI.map((y) => y.dm || y.goster).filter((m) => m && m.visible && m.isMesh); };
const zeminBul = (x, z, ust) => { const b = Math.max(Yc(x, z), 0); vO.set(x, ust, z); vD.set(0, -1, 0); rcY.set(vO, vD); rcY.far = Math.max(0.2, ust - b + 0.3); for (const h of rcY.intersectObjects(anitMesh, false)) if (h.face && Math.abs(h.face.normal.y) > 0.6 && h.point.y > b - 0.05) return h.point.y; return b; };
function carp(x, z, dx, dz) { if (!evIz || Math.abs(S.yil - evIzYil) > 2) evIzKur(); const icte = evIcinde(x, z, 0.1);
  const serbest = (nx, nz) => { if (!icte && evIcinde(nx, nz, 0.45)) return false; const l = Math.hypot(nx - x, nz - z); if (l < 1e-5) return true;
    vO.set(x, (ayak ?? Math.max(Yc(x, z), 0)) + 1.0, z); vD.set((nx - x) / l, 0, (nz - z) / l); rcY.set(vO, vD); rcY.far = l + 0.7; const h = rcY.intersectObjects(anitMesh, false)[0]; return !h || h.distance < 0.12; };
  return serbest(x + dx, z + dz) ? [dx, dz] : serbest(x + dx, z) ? [dx, 0] : serbest(x, z + dz) ? [0, dz] : [0, 0]; }
function yuruAdim(dt) { const ileri = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - joy.y, yan = (tus.KeyD ? 1 : 0) - (tus.KeyA ? 1 : 0) + joy.x, don = (tus.ArrowRight ? 1 : 0) - (tus.ArrowLeft ? 1 : 0), hiz = (tus.ShiftLeft || tus.ShiftRight ? 26 : 7) * dt;
  if (don) Yw.yaw += don * dt * 1.6; if (ileri || yan) { anitTopla(); const [dx, dz] = carp(Yw.x, Yw.z, (Math.sin(Yw.yaw) * ileri + Math.cos(Yw.yaw) * yan) * hiz, (-Math.cos(Yw.yaw) * ileri + Math.sin(Yw.yaw) * yan) * hiz); Yw.x = clamp(Yw.x + dx, X0 + 20, X1 - 20); Yw.z = clamp(Yw.z + dz, Z0 + 20, Z1 - 20); }
  if (S.yil !== ayakYil) { ayakYil = S.yil; ayak = null; }
  if (ayak === null || ileri || yan || Yw.x !== Yw.ax || Yw.z !== Yw.az || Math.abs(Yw.hy - ayak) > 0.004) { const uzak = ayak === null || Math.hypot(Yw.x - Yw.ax, Yw.z - Yw.az) > 6; if (uzak) anitTopla(); Yw.hy = zeminBul(Yw.x, Yw.z, uzak ? Math.max(Yc(Yw.x, Yw.z), 0) + 2.4 : ayak + 1.2); ayak = uzak || Math.abs(Yw.hy - ayak) > 4 ? Yw.hy : ayak + (Yw.hy - ayak) * Math.min(1, dt * 9); Yw.ax = Yw.x; Yw.az = Yw.z; M.__dirty = true; }
  const y = ayak + 1.7; camera.position.set(Yw.x, y, Yw.z); camera.lookAt(Yw.x + Math.sin(Yw.yaw) * Math.cos(Yw.pitch), y + Math.sin(Yw.pitch), Yw.z - Math.cos(Yw.yaw) * Math.cos(Yw.pitch)); if (ileri || yan || don) { M.__dirty = true; shadowSoon(400); } }
$('b-ev').onclick = () => { if (Yw.on) yuruKapat(); ucus = { t0: controls.target.clone(), c0: camera.position.clone(), t1: new THREE.Vector3(...ACILIS.t), c1: new THREE.Vector3(...ACILIS.p), s: performance.now(), ms: 900 }; };

// ---------- döngü ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); M.__dirty = true; });
let son = performance.now(), sonSu = 0; const SU_ANIM = !PHONE && Q.get('su') !== '0';
// zamanın bir adımı (denemelerde elle de çağrılır)
function adimla(dt) { saat += dt; G.U.saat.value = saat; zamanAdim(dt); if (yapiTik(dt)) M.__dirty = true; if (cevre.tik(saat)) M.__dirty = true; lodGuncelle(); if (!gez && !S.oyna) { if (cevre.yakin(camera.position.x, camera.position.y - Math.max(0, Yc(clamp(camera.position.x, X0, X1), clamp(camera.position.z, Z0, Z1))), camera.position.z, yakinZorla)) M.__dirty = true; ortuGuncelle(yakinZorla); yakinZorla = false; } }
let yakinZorla = true;
M.__adim = adimla; M.__lod = () => { lodGuncelle(true); return YAPI.filter((y) => y.dm).map((y) => [y.d.id, y.dm.geometry.attributes.position.count / 3]); }; M.__pay = () => +G.U.pay.value.toFixed(3); M.__ciz = () => { GOK.izle(); renderer.render(scene, camera); etiketGuncelle(); M.__dirty = false; };
function kare(t) {
  requestAnimationFrame(kare); const gd = (t - son) / 1000, dt = Math.min(0.1, gd); son = t;
if (!M.__elle) adimla(Math.min(0.25, gd));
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
{ const y = parseFloat(Q.get('yil')); if (isFinite(y)) yilAyarla(y); else { const h = parseFloat(Q.get('hour')); if (isFinite(h)) { const i = Math.round(h); if (Math.abs(h - i) < 0.012) yilAyarla(DONEM[i].yil, i); else yilAyarla(sTOy(h)); } else donemeGit(7, true); } }
{ const c = (Q.get('cam') || '').split(',').map(Number); if (c.length === 6 && c.every(isFinite)) { camera.position.set(c[0], c[1], c[2]); controls.target.set(c[3], c[4], c[5]); } }
shadowFit(); $('load').remove(); M.__ready = true; M.__evler = evler; M.yilAyarla = yilAyarla; M.donemeGit = donemeGit; M.S = S; M.sec = sec; M.yuruAc = yuruAc; M.yuruKapat = yuruKapat;
M.__ic = { akarsu, get akGecit() { return akGecit; }, araziGuncelle, yapilariGuncelle, evleriGuncelle, sokak, cevre, arayuzGuncelle, tekneGuncelle, THREE, YAPI, DEFS, Yb, Yc, Dn, Hc, sdYil, durum, durumAralik, kapla, engel, engelHat, YOL, MEYDAN, BOLGE, NEKROPOL, DONEM, D, X0, Z0, ST, NX, NZ, icinde, hatUzak };
M.__yuruSim = (x, z, yaw, n, adim = 0.5) => { anitTopla(); ayak = zeminBul(x, z, Math.max(Yc(x, z), 0) + 2.4); for (let i = 0; i < n; i++) { const [dx, dz] = carp(x, z, Math.sin(yaw) * adim, -Math.cos(yaw) * adim); x += dx; z += dz; ayak = zeminBul(x, z, ayak + 1.2); } const y = ayak; ayak = null; return [x, z, y]; };
requestAnimationFrame(kare);
// boş zamanlarda öteki yılların yapıları önceden kurulur (geçiş sırasında takılma olmasın); telefonda yalnız komşu dönemler
{ const kuyruk = () => { const L = [], s0 = S.s; for (const y of YAPI) { const Y_ = y.d.yas; for (let i = 0; i < Y_.length; i++) { if (['i', 'y', 'g'].includes(Y_[i][1])) continue; const son_ = Y_[i + 1] ? Y_[i + 1][0] : 2026, u = Math.max(0, yTOs(Y_[i][0]) - s0, s0 - yTOs(son_)); if (!PHONE || u < 1.6) L.push([u, y, Y_[i][0]]); } } return L.sort((a, b) => a[0] - b[0]); };
  let L = null, donem = -1; const isi = (bos) => { if (gez || S.oyna) return void setTimeout(sira, 900); if (!L || (PHONE && donem !== S.donem)) { L = kuyruk(); donem = S.donem; } const t = performance.now(); while (L.length && performance.now() - t < Math.min(9, bos && bos.timeRemaining ? Math.max(3, bos.timeRemaining()) : 6)) { const [, y, yy] = L.shift(), d_ = durum(y.d, yy); if (d_) y.ag(d_); } setTimeout(sira, L.length ? 40 : 2500); }, sira = () => (window.requestIdleCallback ? requestIdleCallback(isi, { timeout: 1500 }) : isi()); setTimeout(sira, 1200); }
