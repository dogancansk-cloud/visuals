// İstanbul · zaman içinde gezilebilir 3B harita (MÖ 6500 – bugün). Düz ES modülleri, derleme yok. Motor, Efes zaman haritasından uyarlandı.
// Veri (data/): arazi.bin (çıplak arazi), kiyi.bin (kıyı anahtarları), kent.bin (dönem dönem yerleşim yoğunluğu), ev_*.bin (sıradan evler ve ömürleri),
// model_*.bin (İstanbul 3D v2'den alınan hazır anıt modelleri), kucuk.json (mahalle camileri, kiliseler), meta.json.
// Anıtlar tarayıcıda kurulur (yapi.js kalıpları + yapilar.js listesi); her yapının yıl yıl durumu "yas" satırlarından okunur.
import * as THREE from '../../efes/lib/three.module.min.js';
import { OrbitControls } from '../../efes/lib/OrbitControls.js';
import { makeKit, mergeKits } from './kit.js?v=3';
import { KUR, RENK } from './yapi2.js?v=2';
import { yapilar, TEKNE, AKARSU } from './yapilar.js?v=4';
import { DONEM, GRUP, KAYNAK, ALAN, YONTEM } from './veri.js?v=5';
import { gorunumKur, yumusatNormal, ZAMAN } from './gorunum.js?v=3';
import { yolKur } from './yol.js?v=1';
import { yolustKur } from './yolust.js?v=1';
import { agacKur } from './agac.js?v=2';
import { gecisKur } from './gecis.js?v=1';
import { al } from './ac.js?v=1';
import { installNotes } from './notes.js?v=1';

const Q = new URLSearchParams(location.search), $ = (id) => document.getElementById(id);
const PHONE = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
const M = (window.__izm = { __labels: [], __dirty: true });
const DV = '?v=5';
let DIL = Q.get('dil') || (() => { try { return localStorage.getItem('izm_dil'); } catch (e) { return null; } })() || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
const T_ = (o) => (o ? o[DIL] ?? o.tr : '');
const lin = (v) => Math.pow(v / 255, 2.2), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash2 = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function rnd(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const rad = (a) => (a * Math.PI) / 180;

// ---------- veri ----------
const [D, araziBuf, kiyiBuf, kentBuf, KUCUK, YK] = await Promise.all([fetch('./data/meta.json' + DV).then((r) => r.json()), ...['arazi', 'kiyi', 'kent'].map((f) => al(`./data/${f}.binz${DV}`)), fetch('./data/kucuk.json' + DV).then((r) => r.json()).catch(() => []), fetch('./data/yk.json' + DV).then((r) => r.json()).catch(() => ({ karo: [], liste: [] }))]);
const { x0: X0, z0: Z0, step: ST, nx: NX, nz: NZ } = D, NV = NX * NZ, X1 = X0 + (NX - 1) * ST, Z1 = Z0 + (NZ - 1) * ST;
const Tb = new Float32Array(NV); { const a = new Int16Array(araziBuf); for (let i = 0; i < NV; i++) Tb[i] = a[i] / 10; }
// kıyı: her benzersiz maske için kıyıya işaretli uzaklık (int8, bir öncekinden fark olarak saklı)
const KQ = []; { const src = new Int8Array(kiyiBuf); let prev = new Int8Array(NV); for (let k = 0; k < D.kiyiN; k++) { const q = new Int8Array(NV); for (let i = 0; i < NV; i++) q[i] = prev[i] + src[k * NV + i]; KQ.push(q); prev = q; } }
const KY = D.kiyiYil, KM = D.kiyiMaske, qd = (q) => { const v = q / 127; return Math.sign(v) * v * v * 1200; };
const QL = Float32Array.from({ length: 256 }, (_, i) => qd(i - 128)); let QA = KQ[0], QB = KQ[0];                                        // yürürlükteki iki kıyı anahtarı
const grid = (A, x, z) => { const fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * NX + i; return A[k] * (1 - u) * (1 - v) + A[k + 1] * u * (1 - v) + A[k + NX] * (1 - u) * v + A[k + NX + 1] * u * v; };
const kiyiAt = (yil) => { let i = 0; while (i + 2 < KY.length && KY[i + 1] <= yil) i++; return [i, clamp((yil - KY[i]) / (KY[i + 1] - KY[i]), 0, 1)]; };
const S = { yil: 565, donem: 6, capa: true, vurgu: true, sec: null, yuru: { on: false, x: 0, z: 0, yaw: 0, pitch: 0 }, oyna: false, ki: -1, kf: 0, ui: -1, uf: 0 };
const gridQ = (q, x, z) => { const fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * NX + i; return QL[q[k] + 128] * (1 - u) * (1 - v) + QL[q[k + 1] + 128] * u * (1 - v) + QL[q[k + NX] + 128] * (1 - u) * v + QL[q[k + NX + 1] + 128] * u * v; };
const Yb = (x, z) => grid(Tb, x, z), Dn = (x, z) => lerp(gridQ(QA, x, z), gridQ(QB, x, z), S.kf), Dk = (k) => lerp(QL[QA[k] + 128], QL[QB[k] + 128], S.kf);
const hOf = (d, tb) => (d <= 0 ? Math.max(-7, d * 0.035) - 0.06 : Math.min(tb, 0.18 + d * (0.2 + d * 0.0024)));
const Yc = (x, z) => hOf(Dn(x, z), Yb(x, z));
const sdYil = (yil, x, z) => { const [i, f] = kiyiAt(yil), a = KQ[KM[i]], b = KQ[KM[i + 1]], fx = clamp((x - X0) / ST, 0, NX - 1.001), fz = clamp((z - Z0) / ST, 0, NZ - 1.001), k = (fz | 0) * NX + (fx | 0); return lerp(qd(a[k]), qd(b[k]), f); };
// yerleşim yoğunluğu: çapa yıllarında 50 m ızgara → arazi düğümlerine
const CAPA = D.capa, KW = D.kentW, KH = D.kentH, KG = D.kentAdim, kent = new Uint8Array(kentBuf);
const kentDoldur = (out, ci) => { const o = ci * KW * KH; for (let j = 0, k = 0; j < NZ; j++) { const fz = Math.min(KH - 1.001, (j * ST) / KG), jz = fz | 0, v = fz - jz; for (let i = 0; i < NX; i++, k++) { const fx = Math.min(KW - 1.001, (i * ST) / KG), ix = fx | 0, u = fx - ix, p = o + jz * KW + ix; out[k] = kent[p] * (1 - u) * (1 - v) + kent[p + 1] * u * (1 - v) + kent[p + KW] * (1 - u) * v + kent[p + KW + 1] * u * v; } } };
const KENTO = [], kentOz = (ci) => { if (!KENTO[ci]) { const a = new Uint8Array(NV); kentDoldur(a, ci); KENTO[ci] = new THREE.BufferAttribute(a, 1, true); } return KENTO[ci]; };

// ---------- yapı tanımları ----------
const DEFS = yapilar(D), F0 = { ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 };
for (const d of DEFS) { if (d.dunya || d.kur === 'hazir') continue; d.ux = Math.cos(rad(d.a || 0)); d.uz = Math.sin(rad(d.a || 0)); }
{ // düzleme: büyük düz alanların (hipodrom, forumlar) altı tek kota getirilir
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz; let s = 0, n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { s += Yb(d.x + d.ux * a * L * 0.33 - d.uz * b * W * 0.33, d.z + d.uz * a * L * 0.33 + d.ux * b * W * 0.33); n++; } d.hedef = d.kot ?? s / n; }
  for (const d of DEFS) { if (!d.duz) continue; const [L, W] = d.duz, R = Math.hypot(L, W) / 2 + 50, i0 = Math.max(0, ((d.x - R - X0) / ST) | 0), i1 = Math.min(NX - 1, Math.ceil((d.x + R - X0) / ST)), j0 = Math.max(0, ((d.z - R - Z0) / ST) | 0), j1 = Math.min(NZ - 1, Math.ceil((d.z + R - Z0) / ST));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = X0 + i * ST - d.x, dz = Z0 + j * ST - d.z, u = dx * d.ux + dz * d.uz, v = -dx * d.uz + dz * d.ux, o = Math.max(Math.abs(u) - L / 2, Math.abs(v) - W / 2, 0), w = 1 - sstep(4, 34, o), k = j * NX + i; if (w > 0 && Tb[k] > 0.8) Tb[k] = lerp(Tb[k], Math.max(d.hedef, 1.2), w); } }
  for (const d of DEFS) if (!d.dunya && d.kur !== 'hazir') d.y0 = (d.hedef ?? d.kot ?? Yb(d.x, d.z)) + (d.dy || 0);
}
const Sl = new Float32Array(NV), N1 = new Float32Array(NV), N2 = new Float32Array(NV);       // eğim ve iki ölçekte gürültü (renk için)
{ const val = (i, j, s) => { const a = Math.floor(i / s), b = Math.floor(j / s), u = i / s - a, v = j / s - b, f = (t) => t * t * (3 - 2 * t); return lerp(lerp(hash2(a, b), hash2(a + 1, b), f(u)), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), f(u)), f(v)); };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i, l = Tb[k - (i > 0)], r = Tb[k + (i < NX - 1)], u = Tb[k - (j > 0 ? NX : 0)], d = Tb[k + (j < NZ - 1 ? NX : 0)]; Sl[k] = Math.hypot(r - l, d - u) / (2 * ST); N1[k] = val(i, j, 11) * 0.6 + val(i + 40, j + 17, 4) * 0.4; const wi = i + (val(i, j, 8) - 0.5) * 10, wj = j + (val(i + 91, j + 13, 8) - 0.5) * 10; N2[k] = hash2(Math.floor(wi / 4), Math.floor((wj + Math.floor(wi / 4) * 2.3) / 2.8)); } }

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance', preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight); $('app').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 15, 80000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.36, minDistance: 60, maxDistance: 30000, screenSpacePanning: false, zoomToCursor: true });
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }; controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const kDar = Math.min(1.7, Math.max(1, 0.62 / (innerWidth / innerHeight)));
const ACILIS = { t: [-900, 10, 1150], p: [-900 + 1700 * kDar, 3300 * kDar, 1150 + 4300 * kDar] };
controls.target.set(...ACILIS.t); camera.position.set(...ACILIS.p);
M.__renderer = renderer; M.__scene = scene; M.__camera = camera; M.__controls = controls;
const SAT = 1.08, CON = 1.06, SUN = new THREE.Vector3(-0.58, 0.64, 0.5).normalize();
const Z = gecisKur({ THREE, scene, PHONE }), G = gorunumKur({ THREE, SAT, CON, SUN, PHONE, ZU: Z.ZU }), vivid = G.vivid, GOK = G.gokKur(scene, camera);
scene.add(new THREE.HemisphereLight('#d6e6ff', '#c39c70', 1.0));
const sun = new THREE.DirectionalLight('#ffeccb', 3.0); sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
const fill = new THREE.DirectionalLight('#eef0ff', 1.05); fill.position.set(0.55, 0.32, -0.75); scene.add(fill);                     // gölgede kalan kuzey cepheler kararmasın
const SHADOW = Q.get('golge') !== '0';
if (SHADOW) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5; }
let shT = 0;
const shadowFit = () => { if (!SHADOW) return; const c = sun.shadow.camera, yuru = S.yuru.on, t = yuru ? camera.position : controls.target, d = yuru ? 300 : camera.position.distanceTo(controls.target), R = Math.min(2600, Math.max(180, d * 0.7));
  const tx = Math.round(t.x / 8) * 8, tz = Math.round(t.z / 8) * 8; c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); renderer.shadowMap.needsUpdate = true; M.__dirty = true; };
const shadowSoon = (ms = 160) => { if (SHADOW) shT = performance.now() + ms; };
const U = { kf: { value: 0 }, uf: { value: 0 } };          // gölgelendiricilerin ortak değerleri

// ---------- arazi: yükseklik ve renk gölgelendiricide (yıl çubuğu kayarken işlemci boş durur) ----------
const PAL = Object.fromEntries(Object.entries({ kum: [232, 214, 170], kumIslak: [204, 194, 156], dip: [40, 112, 138], tarla1: [202, 192, 122], tarla2: [176, 184, 108], tarla3: [210, 198, 138], maki1: [146, 166, 92], maki2: [106, 140, 74], orman: [80, 120, 62], kaya: [196, 180, 148], yuksek: [150, 160, 110], kent: [206, 190, 160], bostan: [134, 170, 76], koru: [92, 114, 62] }).map(([k, v]) => [k, v.map(lin)]));
const araziMat = (f) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = f; m.customProgramCacheKey = () => 'arazi-kiyi'; return m; };
const tGeo = new THREE.BufferGeometry();
{ const pos = new Float32Array(NV * 3), col = new Float32Array(NV * 3), nor = new Float32Array(NV * 3);
  for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) { pos[3 * k] = X0 + i * ST; pos[3 * k + 1] = Tb[k]; pos[3 * k + 2] = Z0 + j * ST;
    const l = Tb[k - (i > 0)], r = Tb[k + (i < NX - 1)], u = Tb[k - (j > 0 ? NX : 0)], d = Tb[k + (j < NZ - 1 ? NX : 0)], ax = l - r, az = u - d, ay = 2 * ST, n = 1 / Math.hypot(ax, ay, az); nor[3 * k] = ax * n; nor[3 * k + 1] = ay * n; nor[3 * k + 2] = az * n;
    const tb = Tb[k], n1 = N1[k], n2 = N2[k], s = Sl[k], ova = (1 - sstep(0.06, 0.2, s)) * (1 - sstep(60, 130, tb)), f = n2 < 0.3 ? PAL.tarla1 : n2 < 0.62 ? PAL.tarla2 : n2 < 0.85 ? PAL.tarla3 : PAL.bostan, kay = sstep(0.42, 0.8, s), orm = sstep(0.5, 0.72, n1) * sstep(0.05, 0.16, s);
    for (let q = 0; q < 3; q++) { const hl = lerp(lerp(lerp(PAL.maki1[q], PAL.maki2[q], n1), PAL.orman[q], orm), PAL.kaya[q], kay); col[3 * k + q] = lerp(hl, f[q], ova * 0.85) * (0.93 + n1 * 0.14); } }
  const idx = new Uint32Array((NX - 1) * (NZ - 1) * 6); for (let j = 0, q = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i, b = a + 1, c = a + NX, e = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = e; idx[q++] = b; idx[q++] = c; }
  tGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); tGeo.setAttribute('color', new THREE.BufferAttribute(col, 3)); tGeo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); tGeo.setIndex(new THREE.BufferAttribute(idx, 1));
  }
const KQO = KQ.map((q) => new THREE.BufferAttribute(q, 1, true));                                                                          // kıyı anahtarları bir kez yüklenir, yıl değişince yalnız bağlanır
for (const n of ['dA', 'dB']) tGeo.setAttribute(n, KQO[0]); for (const n of ['uA', 'uB']) tGeo.setAttribute(n, kentOz(0));
let AG = null; const ORMAN0 = new THREE.BufferAttribute(new Uint8Array(NV), 1, true), ormanBagla = () => { tGeo.setAttribute('oA', AG?.siklik(S.ui) || ORMAN0); tGeo.setAttribute('oB', AG?.siklik(S.ui + 1) || ORMAN0); }; for (const n of ['oA', 'oB']) tGeo.setAttribute(n, ORMAN0);      // ağaç sıklığı (agac.js)
const YL = (M.YL = yolKur({ THREE, renderer, camera, ZU: Z.ZU, oran: Z.oran, al, PHONE, X0, Z0, X1, Z1, S, url: './data/yol.binz' + DV, zemin: () => (S.yuru.on ? Math.max(0, Yc(camera.position.x, camera.position.z)) : Math.max(0, Yc(controls.target.x, controls.target.z))), isaret: () => { M.__dirty = true; }, ort: () => ortKare }));      // yollar (yol.js): araziye boyanır
const DIS_U = 90000, DIS_RENK = [0, 1, 2].map((q) => lerp(PAL.tarla2[q], PAL.maki2[q], 0.6));
const terrain = new THREE.Mesh(tGeo, G.arazi(vivid(araziMat((sh) => {
  Object.assign(sh.uniforms, { uKf: U.kf, uUf: U.uf, uKent: { value: new THREE.Vector3(...PAL.kent) }, uKum: { value: new THREE.Vector3(...PAL.kum) }, uIslak: { value: new THREE.Vector3(...PAL.kumIslak) }, uDip: { value: new THREE.Vector3(...PAL.dip) }, uKoru: { value: new THREE.Vector3(...PAL.koru) }, uDis: { value: new THREE.Vector3(...DIS_RENK) }, uSin: { value: new THREE.Vector4(X0, Z0, X1, Z1) } });
  sh.vertexShader = 'attribute float dA; attribute float dB; attribute float uA; attribute float uB; attribute float oA; attribute float oB; uniform vec3 uKoru; uniform float uKf; uniform float uUf; uniform vec3 uKent; uniform vec3 uKum; uniform vec3 uIslak; uniform vec3 uDip; uniform vec3 uDis; uniform vec4 uSin; float q3(float v){ return v * v * v * 1200.0; }\n' + sh.vertexShader
    .replace('#include <color_vertex>', `#include <color_vertex>
      float zD = mix(q3(dA), q3(dB), uKf); float zU = clamp(mix(uA, uB, uUf), 0.0, 1.0);
      if (zD <= 0.0) { vColor.rgb = mix(uIslak, uDip, sqrt(clamp(-zD / 240.0, 0.0, 1.0))); }
      else { vec3 zc = mix(vColor.rgb, uKent * (0.94 + 0.12 * fract(position.x * 0.013 + position.z * 0.017)), zU * 0.86); zc = mix(zc, uKoru * (0.92 + 0.16 * fract(position.x * 0.017 + position.z * 0.011)), clamp(mix(oA, oB, uUf), 0.0, 1.0) * 0.72); if (zD < 22.0 && position.y < 8.0) zc = mix(uKum, zc, smoothstep(8.0, 22.0, zD)); vec2 kn = min(position.xz - uSin.xy, uSin.zw - position.xz); vColor.rgb = mix(uDis, zc, smoothstep(0.0, 420.0, min(kn.x, kn.y)) * 0.88 + 0.12); }`)
    .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(vec3(0.0, 1.0, 0.0), normal, smoothstep(0.0, 40.0, zD)));')
    .replace('#include <begin_vertex>', 'vec3 transformed = vec3(position); transformed.y = zD <= 0.0 ? max(-7.0, zD * 0.035) - 0.06 : min(position.y, 0.18 + zD * (0.2 + zD * 0.0024));');
})), { yol: YL.Uy })); terrain.receiveShadow = true; terrain.frustumCulled = false; terrain.name = 'arazi'; scene.add(terrain);
function araziGuncelle(yil) {
  const [ki, kf] = kiyiAt(yil); let degisti = false;
  if (ki !== S.ki) { S.ki = ki; QA = KQ[KM[ki]]; QB = KQ[KM[ki + 1]]; tGeo.setAttribute('dA', KQO[KM[ki]]); tGeo.setAttribute('dB', KQO[KM[ki + 1]]); degisti = true; }
  if (kf !== S.kf) degisti = true; S.kf = kf; U.kf.value = kf;
  let ui = 0; while (ui + 2 < CAPA.length && CAPA[ui + 1] <= yil) ui++; const uf = clamp((yil - CAPA[ui]) / (CAPA[ui + 1] - CAPA[ui]), 0, 1);
  if (ui !== S.ui) { S.ui = ui; tGeo.setAttribute('uA', kentOz(ui)); tGeo.setAttribute('uB', kentOz(ui + 1)); ormanBagla(); }
  S.uf = uf; U.uf.value = uf; if (degisti) { etekGuncelle(); disKirli = true; } return degisti;
}
// deniz + maket eteği
const sea = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2).translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2), G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2fa3c8', transparent: true, opacity: 0.86 })))); sea.renderOrder = 2; sea.receiveShadow = true; scene.add(sea);
const kenar = []; for (let i = 0; i < NX; i++) kenar.push(i); for (let j = 1; j < NZ; j++) kenar.push(j * NX + NX - 1); for (let i = NX - 2; i >= 0; i--) kenar.push((NZ - 1) * NX + i); for (let j = NZ - 2; j > 0; j--) kenar.push(j * NX);
const eGeo = new THREE.BufferGeometry(), ePos = new Float32Array(kenar.length * 6), eCol = new Float32Array(kenar.length * 6);
{ const idx = []; for (let i = 0; i < kenar.length; i++) { const a = 2 * i, b = 2 * ((i + 1) % kenar.length); idx.push(a, a + 1, b, b, a + 1, b + 1); } eGeo.setIndex(idx); eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3)); eGeo.setAttribute('color', new THREE.BufferAttribute(eCol, 3));
  const em = new THREE.Mesh(eGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); em.frustumCulled = false; scene.add(em); }
function etekGuncelle() { kenar.forEach((k, i) => { const x = X0 + (k % NX) * ST, z = Z0 + ((k / NX) | 0) * ST, y = hOf(Dk(k), Tb[k]), su = y < 0; ePos.set([x, Math.max(y, 0), z, x, -90, z], 6 * i); const c = su ? [lin(84), lin(140), lin(160)] : DIS_RENK.map((v) => v * 0.8); eCol.set([c[0], c[1], c[2], c[0] * 0.7, c[1] * 0.7, c[2] * 0.7], 6 * i); }); eGeo.attributes.position.needsUpdate = true; eGeo.attributes.color.needsUpdate = true; }

// haritanın dışı: kara, Marmara ve Boğaz harita kenarında kesilmesin diye ufka kadar sürer (yalnız görüntü; harita kendi sınırları içinde doğrudur)
{ const kara = new THREE.Mesh(new THREE.PlaneGeometry(2 * DIS_U, 2 * DIS_U).rotateX(-Math.PI / 2).translate(0, -1.4, 0), G.arazi(vivid(new THREE.MeshLambertMaterial({ color: new THREE.Color().setRGB(...DIS_RENK) })), { duz: true })); kara.frustumCulled = false; kara.renderOrder = -5; scene.add(kara); }
const disGeo = new THREE.BufferGeometry(); let disKirli = true; { const dis = new THREE.Mesh(disGeo, G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2a96ba', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })))); dis.frustumCulled = false; scene.add(dis); }
function disGuncelle() { disKirli = false; const P = [], ucgen = (a, b, c) => { if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; P.push(a[0], -0.3, a[1], b[0], -0.3, b[1], c[0], -0.3, c[1]); }, yelpaze = (m, ...v) => { for (let i = 0; i + 1 < v.length; i++) ucgen(m, v[i], v[i + 1]); };
  const seg = (n, f) => { const o = []; let a = -1; for (let q = 0; q <= n; q++) { const su = q < n && f(q) <= 0; if (su && a < 0) a = q; if (!su && a >= 0) { o.push([a, q - 1]); a = -1; } } return o; };
  const B = seg(NZ, (j) => Dk(j * NX)), D_ = seg(NZ, (j) => Dk(j * NX + NX - 1)), K = seg(NX, (i) => Dk(i)), Gn = seg(NX, (i) => Dk((NZ - 1) * NX + i)), bk = B.find((q) => q[1] === NZ - 1), gk = Gn.find((q) => q[0] === 0), dk = D_.find((q) => q[1] === NZ - 1), gs = Gn.find((q) => q[1] === NX - 1);
  // Marmara: batı kenarındaki kıyıdan güney kenarındaki son su noktasına; dışarıda Trakya kıyısı batıya, Anadolu kıyısı güneydoğuya uzaklaşır
  if (bk && gk) { const zW = Z0 + (bk[0] - 0.5) * ST, xS = X0 + (gk[1] + 0.5) * ST, tam = gs === gk && dk; yelpaze([X0, Z1], [X0, zW], [X0 - 0.3 * DIS_U, zW + 0.02 * DIS_U], [X0 - DIS_U, zW - 0.05 * DIS_U], [X0 - DIS_U, Z1 + DIS_U], [xS + 0.5 * DIS_U, Z1 + 0.62 * DIS_U], [xS, Z1]); if (tam) { const zD = Z0 + (dk[0] - 0.5) * ST; yelpaze([X1, Z1], [X1, zD], [X1 + 0.5 * DIS_U, Z1 + 0.62 * DIS_U]); } }
  // Boğaz: kuzey kenarındaki en geniş su, kıvrılarak Karadeniz'e; öteki kenar suları (koylar) yarım elipsle kapanır
  const bog = K.slice().sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
  if (bog && bog[1] - bog[0] > 12) { const a0 = X0 + (bog[0] - 0.5) * ST, a1 = X0 + (bog[1] + 0.5) * ST, m = (a0 + a1) / 2, L = [[m, Z0, (a1 - a0) / 2]]; for (const [dx, dz, w] of [[500, -1500, 620], [250, -3200, 700], [1500, -5200, 900], [2600, -7600, 800], [2300, -9800, 1000], [4600, -12600, 1100], [6400, -16000, 1300], [8600, -20500, 1700]]) L.push([m + dx, Z0 + dz, w]); for (let i = 0; i + 1 < L.length; i++) { const [x0, z0, w0] = L[i], [x1, z1, w1] = L[i + 1]; ucgen([x0 - w0, z0], [x0 + w0, z0], [x1 + w1, z1]); ucgen([x0 - w0, z0], [x1 + w1, z1], [x1 - w1, z1]); } const [xe, ze] = L.at(-1); yelpaze([xe, ze - 20], [xe - 1700, ze], [xe - DIS_U, ze - 9000], [xe - DIS_U, ze - DIS_U], [xe + DIS_U, ze - DIS_U], [xe + DIS_U, ze - 9000], [xe + 1700, ze]); }
  const kapat = (segs, atla, nokta) => segs.forEach((q) => { if (atla.includes(q)) return; const a = (q[1] - q[0] + 1) * ST / 2, m = (q[0] + q[1]) / 2 * ST, d = Math.min(a * 0.8, 1600), v = []; for (let t = 0; t <= 12; t++) v.push(nokta(m - a * Math.cos(Math.PI * t / 12), d * Math.sin(Math.PI * t / 12))); yelpaze(nokta(m, 0), ...v); });
  kapat(K, [bog && bog[1] - bog[0] > 12 ? bog : null], (u, w) => [X0 + u, Z0 - w]); kapat(Gn, [gk], (u, w) => [X0 + u, Z1 + w]); kapat(B, [bk], (u, w) => [X0 - w, Z0 + u]); kapat(D_, [gs === gk ? dk : null], (u, w) => [X1 + w, Z0 + u]);
  disGeo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); disGeo.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); }

// ---------- akarsular (üstü kapatılana kadar) ----------
function seritUcgen(pos, g, w, yOf, gec = null) { const n = g.length, L = [], R_ = [];
  for (let i = 0; i < n; i++) { const a = g[Math.max(0, i - 1)], b = g[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = (-dz / l) * w / 2, nz = (dx / l) * w / 2, y = yOf(g[i][0], g[i][1]); L.push([g[i][0] + nx, y, g[i][1] + nz]); R_.push([g[i][0] - nx, y, g[i][1] - nz]); }
  for (let i = 0; i + 1 < n; i++) { const a = g[i], b = g[i + 1]; if (a[0] < X0 || a[0] > X1 || a[1] < Z0 || a[1] > Z1 || b[0] < X0 || b[0] > X1 || b[1] < Z0 || b[1] > Z1) continue; if (gec && (!gec(a[0], a[1]) || !gec(b[0], b[1]))) continue; pos.push(...L[i], ...L[i + 1], ...R_[i + 1], ...L[i], ...R_[i + 1], ...R_[i]); } }
const boyla = (P, adim) => { const out = [P[0]]; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / adim)); for (let q = 1; q <= n; q++) out.push([lerp(a[0], b[0], q / n), lerp(a[1], b[1], q / n)]); } return out; };
const akarsu = AKARSU.map((r) => ({ ...r, g: boyla(r.g, 24) }));
const aGeo = new THREE.BufferGeometry(), aMesh = new THREE.Mesh(aGeo, G.su(vivid(new THREE.MeshLambertMaterial({ color: '#2fa3c8', polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })))); aMesh.receiveShadow = true; aMesh.frustumCulled = false; scene.add(aMesh);
let akarsuKey = '';
function akarsuGuncelle() { const key = akarsu.map((r) => (S.yil >= r.y0 && S.yil < r.y1 ? 1 : 0)).join('') + S.ki + ':' + S.kf.toFixed(2); if (key === akarsuKey) return; akarsuKey = key; const pos = [];
  for (const r of akarsu) { if (S.yil < r.y0 || S.yil >= r.y1) continue; seritUcgen(pos, r.g, r.w, (x, z) => Yc(x, z) + 0.35, (x, z) => Dn(x, z) > 3); }
  aGeo.deleteAttribute('normal'); aGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); aGeo.computeVertexNormals(); aGeo.computeBoundingSphere(); }

// ---------- sıradan evler: üç takım (Bizans, Osmanlı, 19. yy sonrası), karo karo; biçim, cephe ve ömür gölgelendiricide (gorunum.js) ----------
// Renkler döneme göre: Bizans sıva / tuğla, Osmanlı ahşabı (aşı boyası, sarı aşı, doğal ahşap, krem, gül, yeşil-gri), 19.–21. yy sıvaları.
const RNK = (o, L) => { const a = o.map((c) => [...c]); for (const [k, c] of Object.entries(L)) a[k] = c; return a; };
const DUVAR = { biz: RNK(D.duvar, { 0: [222, 190, 146], 1: [232, 210, 176], 2: [236, 226, 206], 3: [200, 146, 118], 4: [200, 188, 164], 5: [208, 166, 126] }),
  osm: RNK(D.duvar, { 6: [184, 142, 102], 7: [220, 174, 98], 8: [170, 82, 64], 9: [238, 222, 190], 10: [140, 118, 100], 11: [216, 158, 142], 13: [142, 166, 154] }),
  mod: RNK(D.duvar, { 16: [242, 230, 206], 17: [236, 212, 164], 18: [246, 240, 228], 19: [230, 188, 154], 20: [226, 221, 213], 21: [236, 206, 192], 22: [212, 204, 174], 23: [238, 224, 188], 24: [192, 206, 211], 25: [206, 152, 132], 26: [214, 194, 162], 27: [176, 192, 178] }) };
const CATI = { biz: RNK(D.cati, { 0: [192, 118, 86], 1: [172, 100, 74], 2: [206, 144, 108] }), osm: RNK(D.cati, { 0: [184, 106, 80], 1: [160, 92, 72], 2: [198, 130, 98] }),
  mod: RNK(D.cati, { 6: [184, 100, 76], 7: [166, 88, 68], 8: [194, 118, 90], 9: [152, 84, 68], 10: [198, 136, 104], 11: [176, 96, 74], 13: [196, 188, 174], 14: [186, 180, 168], 15: [206, 198, 184], 16: [178, 174, 164] }) };
const EV_O = { biz: { kirma: 0.25, sacak: 0.28, egim: 0.24, ek: 'kanat', baca: 0 }, osm: { kirma: 0.8, sacak: 0.75, egim: 0.2, ek: 'baca', baca: 0.7 }, mod: { kirma: 0.62, sacak: 0.35, egim: 0.22, ek: 'baca', baca: 0.45 } };
const pal3 = (L) => L.map((c) => new THREE.Vector3(lin(c[0]), lin(c[1]), lin(c[2])));
// geometri kalıpları: aK = (tür, –, yüz); yakın: bütün ayrıntı, orta: duvar + çatı, uzak: yalnız çatı
const evKalip = (ad, d) => { const P = [], Kk = [], q = (a, b, c, e, t, f) => { for (const v of [a, b, c, a, c, e]) { P.push(...v); Kk.push(t, 0, f); } }, t3 = (a, b, c, t, f) => { for (const v of [a, b, c]) { P.push(...v); Kk.push(t, 0, f); } }, h = 0.5;
  q([-h, 1, -h], [-h, 2, 0], [h, 2, 0], [h, 1, -h], 1, 0); q([-h, 1, h], [h, 1, h], [h, 2, 0], [-h, 2, 0], 1, 1); t3([-h, 1, h], [-h, 2, 0], [-h, 1, -h], 2, 2); t3([h, 1, -h], [h, 2, 0], [h, 1, h], 2, 3);
  const dv = (t, y0, y1) => { q([-h, y0, -h], [-h, y1, -h], [h, y1, -h], [h, y0, -h], t, 0); q([h, y0, h], [h, y1, h], [-h, y1, h], [-h, y0, h], t, 1); q([-h, y0, h], [-h, y1, h], [-h, y1, -h], [-h, y0, -h], t, 2); q([h, y0, -h], [h, y1, -h], [h, y1, h], [h, y0, h], t, 3); };
  if (d > 0) dv(0, 0, 1); if (d > 1) { if (ad === 'osm') { dv(4, 0, 1); q([-h, 0, -h], [h, 0, -h], [h, 1, -h], [-h, 1, -h], 5, 0); q([-h, 0, h], [-h, 1, h], [h, 1, h], [h, 0, h], 5, 1); } dv(3, 0, 1); q([-h, 1, -h], [-h, 1, h], [h, 1, h], [h, 1, -h], 3, 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(Kk, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(1), 3)); return g; };
const TW = 975, TD = 914, KARO_Y = PHONE ? 1300 : 2300, KARO_0 = PHONE ? 420 : 900;
const YANGIN_YIL = new Set([465, 532, 1203, 1204, 1660, 1756, 1782, 1865, 1870, 1912, 1918]), yangin = new Map();      // yangın yılı → yanan evlerden örnek yerler (duman için)
const TAKIM = [{ ad: 'biz', y0: -700, y1: 1525 }, { ad: 'osm', y0: 1452, y1: 2000 }, { ad: 'mod', y0: 1840, y1: 99999 }].map((T) => { const o = EV_O[T.ad], uni = { uDuvar: { value: pal3(DUVAR[T.ad]) }, uCati: { value: pal3(CATI[T.ad]) } }, mk = (cumba) => G.ev(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), T.ad, { ...o, cumba }, uni);
  const cu = T.ad === 'osm'; return { ...T, karo: [], hazir: false, istendi: false, mat: [mk(false), mk(false), mk(cu)], golge: [null, G.evGolge({ ...o, cumba: false }), G.evGolge({ ...o, cumba: cu })], kalip: [0, 1, 2].map((d) => evKalip(T.ad, d)) }; });
for (const T of TAKIM) { T.mat[1] = T.mat[0]; if (T.ad !== 'osm') T.mat[2] = T.mat[0]; }
const nefes = () => new Promise((r) => setTimeout(r, 0));                                       // uzun işi bölüp ekrana soluk aldır
async function takimYukle(T) {
  if (T.istendi) return T.istendi; return (T.istendi = (async () => {
  const buf = await al(`./data/ev_${T.ad}.binz${DV}`), dv = new DataView(buf), REC = 26, n = buf.byteLength / REC, grup = new Map(); let t0 = performance.now();
  for (let i = 0; i < n; i++) { const o = i * REC, x = X0 + dv.getUint16(o, true) / 4, z = Z0 + dv.getUint16(o + 2, true) / 4, k = Math.floor((z - Z0) / TD) * 16 + Math.floor((x - X0) / TW); (grup.get(k) || grup.set(k, []).get(k)).push(i); }
  for (const [k, L] of grup) { if (performance.now() - t0 > 9) { await nefes(); t0 = performance.now(); }
    const m = L.length, A = new Float32Array(m * 4), B = new Float32Array(m * 4), Lf = new Float32Array(m * 4), L2 = new Float32Array(m * 2); let hmax = 0;
    L.forEach((i, j) => { const o = i * REC, x = X0 + dv.getUint16(o, true) / 4, z = Z0 + dv.getUint16(o + 2, true) / 4, h = dv.getUint16(o + 8, true) / 10, wall = dv.getUint8(o + 11), roof = dv.getUint8(o + 12); let w = dv.getUint16(o + 4, true) / 10, d = dv.getUint16(o + 6, true) / 10, a = (dv.getUint8(o + 10) / 255.999) * Math.PI;
      if (d > w * 1.05) { [w, d] = [d, w]; a += Math.PI / 2; }                                    // mahya uzun kenar boyunca
      const ca = Math.cos(a), sa = Math.sin(a), yc = Yb(x, z); let y0 = yc, y1 = yc; for (const [p, r] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { const yy = Yb(x + p * w * ca - r * d * sa, z + p * w * sa + r * d * ca); if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
      const alt = y0 - 0.7, ust = Math.min(Math.max(yc + h, y1 + 2.3), y0 + h + 7); hmax = Math.max(hmax, ust - alt);
      for (let q = 0; q < 4; q++) Lf[4 * j + q] = dv.getInt16(o + 14 + 2 * q, true); L2[2 * j] = dv.getInt16(o + 22, true); L2[2 * j + 1] = dv.getInt16(o + 24, true);
      const f1 = YANGIN_YIL.has(Lf[4 * j + 1]), f2 = YANGIN_YIL.has(Lf[4 * j + 3]); for (const [f, y] of [[f1, Lf[4 * j + 1]], [f2, Lf[4 * j + 3]]]) if (f && hash2(i, y) < 0.09) (yangin.get(y) || yangin.set(y, []).get(y)).push([x, yc + h * 0.6, z]);
      A.set([x, alt, z, a], 4 * j); B.set([w, ust - alt, d, wall + 64 * (roof & 63) + 4096 * (roof >> 7) + (f1 ? 8192 : 0) + (f2 ? 16384 : 0)], 4 * j); });
    const kx = k % 16, kz = (k / 16) | 0, cx = X0 + (kx + 0.5) * TW, cz = Z0 + (kz + 0.5) * TD, cy = Yb(cx, cz), sph = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), Math.hypot(TW, TD) / 2 + 60 + hmax);
    const iAa = new THREE.InstancedBufferAttribute(A, 4), iBa = new THREE.InstancedBufferAttribute(B, 4), iLa = new THREE.InstancedBufferAttribute(Lf, 4), iL2a = new THREE.InstancedBufferAttribute(L2, 2);
    const kad = [0, 1, 2].map((d) => { const base = T.kalip[d], g = new THREE.InstancedBufferGeometry(); for (const [q, v] of Object.entries(base.attributes)) g.setAttribute(q, v); g.setAttribute('iA', iAa); g.setAttribute('iB', iBa); g.setAttribute('iL', iLa); g.setAttribute('iL2', iL2a); g.instanceCount = m; g.boundingSphere = sph;
      const me = new THREE.Mesh(g, T.mat[d]); me.castShadow = d > 0; me.receiveShadow = true; if (d > 0) me.customDepthMaterial = T.golge[d]; me.visible = false; scene.add(me); return me; });
    T.karo.push({ cx, cz, kad, n: m }); }
  T.hazir = true; T.n = n; evGorunum(); shadowSoon(80); M.__dirty = true; })()); }
function evGorunum() { const p = S.yuru.on ? camera.position : controls.target, dk = S.yuru.on ? 0 : camera.position.distanceTo(controls.target), R = KARO_Y + dk * 0.25, R0 = dk < 1500 ? KARO_0 : 0, W2 = TW / 2, D2 = TD / 2;
  for (const T of TAKIM) { const acik = S.yil >= T.y0 && S.yil < T.y1 || (!Z.oturdu && Z.oran(T.y0) > 0 && Z.oran(T.y1) < 1); if (acik && !T.istendi) takimYukle(T);
    for (const k of T.karo) { const dx = Math.max(0, Math.abs(k.cx - p.x) - W2), dz = Math.max(0, Math.abs(k.cz - p.z) - D2), d = Math.hypot(dx, dz), l = !acik ? -1 : d < R0 ? 2 : d < R ? 1 : 0; for (let q = 0; q < 3; q++) k.kad[q].visible = q === l; } } }

// ---------- yapılar ----------
const tasMat = (o = {}) => G.tas(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o })));
const VURGU = { yeni: ['#3fa04c', 0.42], deg: ['#c98f12', 0.5], yitik: ['#c0392b', 0.5] };       // dönem değişince parlar, sonra hafif bir tona iner
const MAT = {}; for (const [k, o] of Object.entries({ n: {}, yeni: { emissive: VURGU.yeni[0] }, deg: { emissive: VURGU.deg[0] }, yitik: { emissive: VURGU.yitik[0] }, hayal: { emissive: '#c0392b', emissiveIntensity: 0.6, transparent: true, opacity: 0.0, depthWrite: false }, sec: { emissive: '#2f6fd0', emissiveIntensity: 0.4 } })) MAT[k] = tasMat(o);
const SEV = { t: 1, h: 0.7, r: 0.28, z: 0.07 }, yapiGrup = new THREE.Group(); scene.add(yapiGrup);
const ctx = { Y: Yb };
// hazır modeller (İstanbul 3D v2'den kesildi): paket dosyaları gerektikçe iner
const PAKET = {}, MODEL = D.model || {};
function paketIste(pk) { if (PAKET[pk]) return PAKET[pk]; const P = (PAKET[pk] = { buf: null }); P.soz = al(`./data/model_${pk}.binz${DV}`).then((b) => { P.buf = b; yapilariGuncelle(true); shadowSoon(60); M.__dirty = true; }).catch((e) => console.warn('model', pk, e)); return P; }
function modelParca(d) {            // → {etiket: [{pos, col}]} ya da null (paket henüz inmedi)
  const m = MODEL[d.p.m]; if (!m) { console.warn('model yok', d.p.m); return {}; } const P = paketIste(m.pk); if (!P.buf) return null;
  const V = new Int16Array(P.buf, m.o, m.nv * 3), C = new Uint8Array(P.buf, m.o + m.nv * 6, m.nv * 3), Nr = new Int8Array(P.buf, m.o + m.nv * 9, m.nv * 3), io = m.o + m.nv * 12, I = m.nv < 65536 ? new Uint16Array(P.buf, io, m.nt * 3) : new Uint32Array(P.buf, io, m.nt * 3), out = {}, LIN = modelParca.L || (modelParca.L = Float32Array.from({ length: 256 }, (_, i) => lin(i)));
  for (const [tag, t0, t1] of m.parca) { const n = (t1 - t0) * 9, pos = new Float32Array(n), col = new Float32Array(n), nor = new Int8Array(n); for (let t = t0, q = 0; t < t1; t++) for (let c = 0; c < 3; c++, q += 3) { const v = I[3 * t + c]; pos[q] = m.x + V[3 * v] * 0.05; pos[q + 1] = m.y + V[3 * v + 1] * 0.05; pos[q + 2] = m.z + V[3 * v + 2] * 0.05; col[q] = LIN[C[3 * v]]; col[q + 1] = LIN[C[3 * v + 1]]; col[q + 2] = LIN[C[3 * v + 2]]; nor[q] = Nr[3 * v]; nor[q + 1] = Nr[3 * v + 1]; nor[q + 2] = Nr[3 * v + 2]; } (out[tag] ||= []).push({ pos, col, nor }); }
  return out; }
function modelGeo(d) {              // bütün model, dizinli (köşeler paylaşılır): 'tam' hâl bunu kullanır
  const m = MODEL[d.p.m]; if (!m) return null; const P = paketIste(m.pk); if (!P.buf) return null;
  const V = new Int16Array(P.buf, m.o, m.nv * 3), C = new Uint8Array(P.buf, m.o + m.nv * 6, m.nv * 3), io = m.o + m.nv * 12, LIN = modelParca.L || (modelParca.L = Float32Array.from({ length: 256 }, (_, i) => lin(i)));
  const pos = new Float32Array(m.nv * 3), col = new Float32Array(m.nv * 3); for (let i = 0; i < m.nv * 3; i += 3) { pos[i] = m.x + V[i] * 0.05; pos[i + 1] = m.y + V[i + 1] * 0.05; pos[i + 2] = m.z + V[i + 2] * 0.05; col[i] = LIN[C[i]]; col[i + 1] = LIN[C[i + 1]]; col[i + 2] = LIN[C[i + 2]]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(P.buf, m.o + m.nv * 9, m.nv * 3), 3, true)); g.setIndex(new THREE.BufferAttribute(m.nv < 65536 ? new Uint16Array(P.buf, io, m.nt * 3) : new Uint32Array(P.buf, io, m.nt * 3), 1)); g.computeBoundingSphere(); return g; }
for (const d of DEFS) if (d.kur === 'hazir') { const m = MODEL[d.p.m]; if (m) { d.x = m.cx; d.z = m.cz; d.y0 = m.y0; d.H = d.H ?? m.H; d.hazirYari = m.r; } else { d.x = d.x ?? 0; d.z = d.z ?? 0; d.y0 = 0; d.H = d.H ?? 10; } }
class Yapi {
  constructor(d) { this.d = d; this.m = new Map(); this.parca = null; this.goster = null; this.ana = null; this.giden = null; this.hayal = null; this.mat = MAT.n; }
  kur() { if (this.parca) return true; const d = this.d;
    if (d.kur === 'hazir') { const p = modelParca(d); if (!p) return false; this.parca = p; return true; }
    const F = d.dunya ? F0 : { ox: d.x, oz: d.z, ux: d.ux, uz: d.uz, y0: d.y0 }, parca = {}, a0 = d.dunya ? 0 : rad(d.a || 0);
    const P = (tag, u = 0, v = 0, aci = 0) => { const a = a0 + rad(aci), k = makeKit({ ox: F.ox + F.ux * u - F.uz * v, oz: F.oz + F.uz * u + F.ux * v, ux: Math.cos(a), uz: Math.sin(a), y0: F.y0 }); (parca[tag] ||= []).push(k); return k; };
    try { KUR[d.kur](P, d.p || {}, { ...ctx, d, F }); } catch (e) { console.warn('yapı kurulamadı', d.id, e); } for (const L of Object.values(parca)) for (const k of L) k.nor = yumusatNormal(k.pos, k.yum); this.parca = parca; return true; }
  ag(s) {                              // s: {s, l, p}  → Mesh (önbellekli)
    const d = this.d, tam = s.s === 't' && !s.p && (s.l ?? 1) >= 1, key = tam ? 'tam' : `${s.s}|${s.l ?? SEV[s.s]}|${s.p ? JSON.stringify(s.p) : ''}`; let m = this.m.get(key); if (m) return m;
    let geo; const yer = d.dunya || (d.kur === 'hazir' && (d.hazirYari || 0) > 130);             // uzun ya da yamaca yayılan yapıda taban, araziyi izler
    if (tam && d.kur === 'hazir') { geo = modelGeo(d); if (!geo) return null; }
    else if (!this.kur()) return null;
    else { const pos = [], col = [], nor = [], yip = s.s === 't' ? 0 : s.s === 'h' ? 0.1 : s.s === 'r' ? 0.22 : 0.34, G_ = [lin(176), lin(166), lin(146)], yr = d.dunya || d.kur === 'hazir';
      for (const [tag, kits] of Object.entries(this.parca)) { const lv = s.p && tag in s.p ? s.p[tag] : tam ? 1 : (s.l ?? SEV[s.s]); if (lv <= 0) continue;
        for (const k of kits) { const p = k.pos, c = k.col, nn = k.nor; for (let i = 0; i < p.length; i += 9) {
          const cr = lerp(c[i], G_[0], yip), cg = lerp(c[i + 1], G_[1], yip), cb = lerp(c[i + 2], G_[2], yip);
          if (lv >= 1) { for (let q = 0; q < 9; q++) { pos.push(p[i + q]); nor.push(nn[i + q]); } col.push(cr, cg, cb, cr, cg, cb, cr, cg, cb); continue; }
          const cx = (p[i] + p[i + 3] + p[i + 6]) / 3, cz = (p[i + 2] + p[i + 5] + p[i + 8]) / 3, taban = yr ? Yb(cx, cz) : d.y0, yc = taban + Math.max(0.4, d.H * lv * (0.5 + 1.0 * hash2(Math.floor(cx / 3.4), Math.floor(cz / 3.4))));
          const V = [0, 3, 6].map((o) => [p[i + o], p[i + o + 1], p[i + o + 2], nn[i + o], nn[i + o + 1], nn[i + o + 2]]), out = [];
          for (let q = 0; q < 3; q++) { const a = V[q], b = V[(q + 1) % 3], ia = a[1] <= yc, ib = b[1] <= yc; if (ia) out.push(a); if (ia !== ib) { const t = (yc - a[1]) / (b[1] - a[1]); out.push(a.map((v, w) => (w === 1 ? yc : v + (b[w] - v) * t))); } }
          for (let q = 1; q + 1 < out.length; q++) { for (const v of [out[0], out[q], out[q + 1]]) { pos.push(v[0], v[1], v[2]); nor.push(v[3], v[4], v[5]); } col.push(cr, cg, cb, cr, cg, cb, cr, cg, cb); } } } }
      geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(nor), 3, true)); geo.computeBoundingSphere(); }
    { const p = geo.attributes.position.array, n = p.length / 3, a = new Float32Array(n); let b = 1; for (let i = 0; i < n; i++) { a[i] = yer ? Yb(p[3 * i], p[3 * i + 2]) : d.y0; const h = p[3 * i + 1] - a[i]; if (h > b) b = h; } geo.setAttribute('aYer', new THREE.BufferAttribute(a, 1)); geo.userData = { boy: b }; }
    m = new THREE.Mesh(geo, MAT.n); m.castShadow = m.receiveShadow = true; m.visible = false; m.userData.yapi = this; yapiGrup.add(m); this.m.set(key, m); return m; }
  kesMat(n) { return (this.km ||= [])[n] ||= (() => { const KU = { uKes: { value: 1 }, uBoy: { value: 10 }, uDal: { value: 0 }, uIsik: { value: new THREE.Vector3() } }; return { KU, m: G.kes(tasMat(), KU), g: G.kesGolge(KU) }; })(); }
  giydir(k, n) {                       // katman: {mesh, kes 0…1, hedef, ins}; kes < 1 ise kesit malzemesi
    const m = k.mesh; m.visible = true; m.castShadow = true; m.renderOrder = 0; if (k.kes >= 1 && !k.ins) { m.material = n ? MAT.n : this.mat; m.customDepthMaterial = undefined; return; }
    const q = this.kesMat(n), f = k.kes; q.KU.uKes.value = k.ins || n ? f : f * f * (3 - 2 * f); q.KU.uBoy.value = m.geometry.userData.boy; q.KU.uDal.value = this.d.dunya ? 0.7 : 0; if (n) q.KU.uIsik.value.set(0.22, 0.16, 0.1); else { const p = k.ins && Math.abs((k.hedef ?? f) - f) < 0.004 ? 0.07 : 1; q.KU.uIsik.value.set(p, 0.56 * p, 0.16 * p); } m.material = q.m; m.customDepthMaterial = q.g; }
}
const YAPI = DEFS.map((d) => new Yapi(d));
const durum = (d, yil) => { const L = d.yas; if (yil < L[0][0]) return null; let i = 0; while (i + 1 < L.length && L[i + 1][0] <= yil) i++; const [y, s, o] = L[i]; if (s === 'y' || s === 'g') return null; if (s === 'i') { const y1 = L[i + 1] ? L[i + 1][0] : y + 10; return { s: 'i', f: clamp((yil - y) / (y1 - y), 0.02, 1), hedef: L[i + 1] ? { s: L[i + 1][1], l: L[i + 1][2]?.l, p: L[i + 1][2]?.p } : { s: 't' } }; } return { s, l: o?.l, p: o?.p }; };
const sinif = (s) => (!s ? 0 : s.s === 'r' || s.s === 'z' ? 1 : 2);            // 0 yok, 1 harabe, 2 ayakta
let degisim = { yeni: new Set(), yitik: new Set() };
const hareketli = new Set();                                                      // yükselen / çöken yapılar
const YUKSEL = 1.7;                                                               // bir anıtın yükselme süresi (sn)
const sonOlay = (d, yil) => { let y = null; for (const r of d.yas) if (r[0] <= yil) y = r[0]; return y; };
function toz(y, k) {                                                              // çöken yapının dibinden toz; yangın yılıysa duman ve alev
  if (S.yon < 0) return; const g = k.mesh.geometry, p = g.attributes.position, a = g.attributes.aYer, r = g.boundingSphere.radius, boy = clamp(g.userData.boy * 0.9, 7, 34), n = clamp(Math.round(r / 5), 7, PHONE ? 18 : 40), yy = sonOlay(y.d, S.yil), ates = YANGIN_YIL.has(yy) || yy === 404;
  for (let q = 0; q < n; q++) { const i = (Math.random() * p.count) | 0, X = p.getX(i), Z_ = p.getZ(i), h = a.getX(i); Z.sac(X, h, Z_, boy * (0.7 + 0.6 * Math.random()), 0, 1.5 + Math.random(), Math.random() * 0.5); if (ates) { Z.sac(X, h + boy * 0.3, Z_, boy * 0.8, 2, 0.9 + Math.random() * 0.6, Math.random() * 0.6); Z.sac(X, h + boy * 0.4, Z_, boy * 1.3, 1, 2.6 + Math.random() * 1.4, Math.random() * 0.8); } } }
function katAyarla(y, s, m, anlik) {
  const ins = !!s && s.s === 'i', hed = ins ? s.f : 1, st = ins ? s.hedef : s, l = !st ? 0 : st.s === 't' ? (st.l ?? 1) : (st.l ?? SEV[st.s]), e = y.ana, sak = (k) => { if (k) k.mesh.visible = false; };
  const yeni = (kes) => ({ mesh: m, kes, hedef: hed, ins, l, p: st.p || {} });
  if (anlik) { sak(e); sak(y.giden); y.giden = null; y.ana = m ? yeni(hed) : null; if (m) y.giydir(y.ana, 0); hareketli.delete(y); y.goster = m; return; }
  if (m && e && e.mesh === m) { if (e.hedef !== hed || e.ins !== ins) { e.hedef = hed; e.ins = ins; hareketli.add(y); } return; }
  if (!m && !e) return;
  const g = y.giden; if (g) { y.giden = null; if (m && g.mesh === m) { sak(e); y.ana = yeni(Math.min(g.kes, 1)); y.goster = m; hareketli.add(y); return; } sak(g); }
  if (!m) { y.giden = { ...e, hedef: 0, hiz: 0.12 }; y.ana = null; toz(y, e); }
  else if (!e) y.ana = yeni(0);
  else { const ek = Object.keys(e.p).some((q) => !(q in y.dz(st.p))), ay = Object.keys(y.dz(st.p)).some((q) => !(q in e.p)), az = l < e.l - 0.001;
    if (az || (ay && !ek && l <= e.l)) { y.ana = yeni(hed); y.giden = { ...e, hedef: az ? l : 0, hiz: 0.12 }; if (az) toz(y, e); }
    else { y.ana = yeni(ek ? 0 : Math.min(e.l * e.kes, hed) * (l > 0 ? 1 : 0)); y.giden = { ...e, hedef: e.kes, bekle: true }; } }
  y.goster = y.ana ? m : null; hareketli.add(y); }
Yapi.prototype.dz = (p) => p || {};
function yapiAdim(dt) { if (!hareketli.size) return false;
  for (const y of hareketli) { let bitti = true; const a = y.ana, g = y.giden;
    if (a) { if (a.kes !== a.hedef) { const d = dt / YUKSEL; a.kes = a.kes < a.hedef ? Math.min(a.hedef, a.kes + d) : Math.max(a.hedef, a.kes - d); if (a.kes !== a.hedef) bitti = false; } y.giydir(a, 0); }
    if (g) { if (g.bekle) { if (bitti) { g.mesh.visible = false; y.giden = null; } else y.giydir(g, 1); } else { g.hiz += dt * 1.5; g.kes = Math.max(g.hedef, g.kes - g.hiz * dt); if (g.kes <= g.hedef) { g.mesh.visible = false; y.giden = null; if (a) y.giydir(a, 0); } else { bitti = false; y.giydir(g, 1); } } }
    if (bitti) hareketli.delete(y); }
  return true; }
function yapilariGuncelle(anlik = false) {
  const yil = S.yil, onceki = S.capa && S.vurgu && !S.yuru.on && S.donem > 0 ? DONEM[S.donem - 1].yil : null; degisim = { yeni: new Set(), yitik: new Set() };
  for (const y of YAPI) {
    const s = durum(y.d, yil), o = onceki !== null ? durum(y.d, onceki) : null; let mat = MAT.n; if (y.hayal) { y.hayal.visible = false; y.hayal = null; if (y.ana) y.giydir(y.ana, 0); }
    if (onceki !== null) { const a = sinif(o), b = sinif(s);
      if (b > a) { if (!y.d.yeniSessiz) { mat = MAT.yeni; degisim.yeni.add(y.d.g); } } else if (b < a) { mat = y.d.sessiz === 2 ? MAT.n : b ? MAT.yitik : MAT.hayal; if (!y.d.sessiz) degisim.yitik.add(y.d.g); } else if (s && o && b === 2 && (o.s !== s.s) && s.s === 'h') mat = MAT.deg; }
    if (S.sec && S.sec === y.d.g) mat = mat === MAT.hayal ? mat : MAT.sec;
    y.mat = mat === MAT.hayal ? MAT.n : mat; let m = s ? y.ag(s.s === 'i' ? s.hedef : s) : null; if (s && !m) { y.eksik = true; continue; }                   // model paketi henüz inmedi
    katAyarla(y, s, m, anlik || y.eksik); y.eksik = false; if (y.ana && !hareketli.has(y)) y.giydir(y.ana, 0);
    if (mat === MAT.hayal && o && !y.ana) { const h = y.ag(o.s === 'i' ? o.hedef : o); if (h) { y.hayalAday = h; } } else y.hayalAday = null;
    if (y.m.size > 2) for (const [k, mm] of y.m) if (mm !== m && k !== 'tam' && !(y.giden && y.giden.mesh === mm) && mm !== y.hayalAday && mm.geometry.attributes.position.count > 40000) { yapiGrup.remove(mm); mm.geometry.dispose(); y.m.delete(k); }
  }
}
// dönem durağında: eklenen / yıkılan yapıların rengi önce parlar, sonra hafifler; yıkılmış yapının kırmızı hayali yavaşça belirir
let vurguT = 99;
function vurguAdim(dt) { if (vurguT > 5) return false; vurguT += dt; const f = 0.26 + 0.74 * Math.exp(-Math.max(0, vurguT - 0.5) / 1.3) * Math.min(1, vurguT / 0.35); for (const [k, [, g]] of Object.entries(VURGU)) MAT[k].emissiveIntensity = g * f;
  if (S.capa && !hareketli.size) { MAT.hayal.opacity = 0.26 * sstep(0, 1.2, vurguT - 0.4); for (const y of YAPI) if (y.hayalAday && !y.hayal && !y.ana && !y.giden) { const h = (y.hayal = y.hayalAday); h.material = MAT.hayal; h.customDepthMaterial = undefined; h.visible = true; h.castShadow = false; h.renderOrder = 3; } } return true; }

// ---------- küçük yapılar: mahalle camileri, kiliseler, hamamlar (tek ağ; ömür gölgelendiricide) ----------
const kucukMat = G.kucuk(tasMat()), kucukDepth = G.kucukGolge();
const KUCUKL = [];                                   // seçim için: {ad, x, z, y, r, y0, y1, tur, not}
{ const grup = new Map();
  for (const e of KUCUK) { const [tur, x, z, a, w, y0, y1, ad, ks] = e, k = Math.floor((z - Z0) / 3500) * 8 + Math.floor((x - X0) / 3700), yy = Yb(x, z), F = { ox: x, oz: z, ux: Math.cos(rad(a)), uz: Math.sin(rad(a)), y0: yy }, kit = makeKit(F);
    try { KUR.kucuk(() => kit, { tur, w, tohum: Math.round(x * 7 + z * 13) }, ctx); } catch (er) { console.warn('küçük yapı', ad, er); continue; }
    const G_ = grup.get(k) || grup.set(k, { pos: [], col: [], nor: [], life: [], tab: [] }).get(k), nv = kit.pos.length / 3, nor = yumusatNormal(kit.pos, kit.yum), hr = hash2(Math.round(x), Math.round(z)) * 0.8; for (let i = 0; i < kit.pos.length; i++) { G_.pos.push(kit.pos[i]); G_.col.push(kit.col[i]); G_.nor.push(nor[i]); } for (let i = 0; i < nv; i++) { G_.life.push(y0, y1); G_.tab.push(yy, hr); }
    KUCUKL.push({ ad, x, z, y: yy, r: w * 0.8 + 4, y0, y1, tur, ks, kalip: 1 }); }
  for (const q of grup.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(q.col, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(q.nor), 3, true)); g.setAttribute('zL', new THREE.Float32BufferAttribute(q.life, 2)); g.setAttribute('zT', new THREE.Float32BufferAttribute(q.tab, 2)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, kucukMat); m.customDepthMaterial = kucukDepth; m.castShadow = m.receiveShadow = true; scene.add(m); } }

// v2 haritasından alınan yapılar (medrese, han, hamam, saray, kışla, 19.–21. yy yapıları): tek dosya, karolara bölünmüş; köşe başına yapım yılı
const ykMat = G.kucuk(tasMat(), true);
const YKM = []; let ykIstendi = false;
for (const [ad, x, z, r, yt, y0, y1, ks] of YK.liste) { const g = Yb(x, z); KUCUKL.push({ ad, x, z, y: (g + yt) / 2 - 5, r: Math.max(r * 0.8, (yt - g) * 0.45), y0, y1, tur: /cami|mescid|mescit/i.test(ad) ? 'D' : /kilise|katedral|ayazma|surp |aya /i.test(ad) ? 'B' : 'Y', ks }); }
function ykYukle() { if (ykIstendi || !YK.karo.length) return; ykIstendi = true;
  al(`./data/yk.binz${DV}`).then(async (buf) => { let t0 = performance.now(); for (const k of YK.karo) { const g = new THREE.BufferGeometry(), po = k.o, lo = po + k.nv * 6, co = lo + k.nv * 4, no = co + k.nv * 4, io = no + k.nv * 4 + ((4 - ((no + k.nv * 4) % 4)) % 4), pa = new Int16Array(buf, po, k.nv * 3), la = new Int16Array(buf, lo, k.nv * 2), zt = new Float32Array(k.nv * 2);
      for (let i = 0; i < k.nv; i++) { zt[2 * i] = (Yb(k.x + pa[3 * i] * 0.05, k.z + pa[3 * i + 2] * 0.05) - k.y) / 0.05; zt[2 * i + 1] = hash2(la[2 * i], 3) * 0.7; } if (performance.now() - t0 > 9) { await nefes(); t0 = performance.now(); }
      g.setAttribute('zT', new THREE.BufferAttribute(zt, 2)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, no, k.nv * 4), 4, true));
      g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(buf, po, k.nv * 3), 3)); g.setAttribute('zL', new THREE.BufferAttribute(new Int16Array(buf, lo, k.nv * 2), 2)); g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(buf, co, k.nv * 4), 4, true));
      g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, io, k.nt * 3), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), (k.r + 5) / 0.05);
      const m = new THREE.Mesh(g, ykMat); m.position.set(k.x, k.y, k.z); m.scale.setScalar(0.05); m.customDepthMaterial = kucukDepth; m.castShadow = m.receiveShadow = true; m.visible = S.yil >= k.y0; m.userData.y0 = k.y0; scene.add(m); YKM.push(m); }
    shadowSoon(60); M.__dirty = true; }).catch((e) => { ykIstendi = false; console.warn('yk', e); }); }
const ykGuncelle = () => { if (!ykIstendi && YK.karo.length && S.yil >= YK.karo.reduce((a, k) => Math.min(a, k.y0), 1e9) - 60) ykYukle(); for (const m of YKM) m.visible = S.yil >= m.userData.y0 || (!Z.oturdu && Z.oran(m.userData.y0) > 0); };

// ---------- yüksek yollar: viyadükler, köprülü kavşaklar, rampalar (yolust.js) ----------
const YU = (M.YU = yolustKur({ THREE, G, ZAMAN, scene, al, url: './data/yolust.binz' + DV, X0, Z0, yer: (x, z) => hOf(sdYil(1990, x, z), Yb(x, z)), ZU: Z.ZU, golge: () => { shadowSoon(40); M.__dirty = true; } }));
const yuGuncelle = () => YU.guncelle(S.yil, Z.oturdu, Z.oran);

// ---------- tekneler ----------
let tekneMesh;
{ const k = makeKit(F0), h = k.K(120, 84, 56), s = k.K(238, 228, 204), d = k.K(96, 66, 44);
  k.quad([-0.5, 0, 0], [0.3, 0, -0.16], [0.3, 0.13, -0.2], [-0.5, 0.2, 0], h, [0, 0.2, -1]); k.quad([-0.5, 0, 0], [0.3, 0, 0.16], [0.3, 0.13, 0.2], [-0.5, 0.2, 0], h, [0, 0.2, 1]); k.quad([0.3, 0, -0.16], [0.5, 0.05, 0], [0.5, 0.22, 0], [0.3, 0.13, -0.2], h, [1, 0.2, -1]); k.quad([0.3, 0, 0.16], [0.5, 0.05, 0], [0.5, 0.22, 0], [0.3, 0.13, 0.2], h, [1, 0.2, 1]);
  k.quad([-0.5, 0.2, 0], [0.3, 0.13, -0.2], [0.5, 0.22, 0], [0.3, 0.13, 0.2], d, [0, 1, 0]); k.box(-0.012, 0.012, 0.1, 0.62, -0.012, 0.012, d, 'b'); k.quad([0, 0.22, -0.2], [0, 0.22, 0.2], [0, 0.56, 0.17], [0, 0.56, -0.17], s, [1, 0, 0]);
  tekneMesh = new THREE.InstancedMesh(k.geometry(THREE), vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), TEKNE.length); tekneMesh.castShadow = true; tekneMesh.frustumCulled = false; scene.add(tekneMesh); }
function tekneGuncelle() { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0); let n = 0; for (const [x, z, a, y0, y1, L] of TEKNE) { const f = Z.oturdu ? (S.yil >= y0 && S.yil < y1 ? 1 : 0) : Z.oran(y0) * (1 - Z.oran(y1)); if (f < 0.01 || Dn(x, z) > -6) continue; const b = L * f * (2 - f); q.setFromAxisAngle(up, -rad(a)); tekneMesh.setMatrixAt(n++, m4.compose(new THREE.Vector3(x, -0.25, z), q, new THREE.Vector3(b, b, b))); } tekneMesh.count = n; tekneMesh.instanceMatrix.needsUpdate = true; }

// ---------- etiketler ----------
const labBox = $('labels'), labels = [];
const grupYapi = {}; for (const y of YAPI) (grupYapi[y.d.g] ||= []).push(y);
for (const [id, g] of Object.entries(GRUP)) { const ys = grupYapi[id]; if (!ys) continue; const ana = ys.find((y) => !y.d.dunya) || ys[0], d = ana.d; let p;
  if (g.yer) p = new THREE.Vector3(g.yer[0], Yb(g.yer[0], g.yer[1]) + (g.yer[2] ?? 20), g.yer[1]);
  else if (d.dunya) { const h0 = d.p.hat, h = Array.isArray(h0[0][0]) ? h0[0] : h0, c = h[(h.length / 2) | 0]; p = new THREE.Vector3(c[0], Yb(c[0], c[1]) + (d.H || 10) + 4, c[1]); } else p = new THREE.Vector3(d.x, d.y0 + (d.H || 10) + 3, d.z);
  const el = document.createElement('div'); el.className = 'lab on' + g.on; el.dataset.g = id; labBox.appendChild(el); labels.push({ el, p, g: id, on: g.on, _s: 0 }); }
for (const a of ALAN) { const el = document.createElement('div'); el.className = 'lab area' + (a[7] ? ' su' : ''); labBox.appendChild(el); labels.push({ el, p: new THREE.Vector3(a[2], Math.max(Yb(a[2], a[3]), 0) + 30, a[3]), area: a, on: 1, _s: 0 }); }
// Hipodrom / At Meydanı: tıklayınca o yılın meydanını gösteren ayrı sayfa açılır (../hipodrom-sahne/); oradaki geri düğmesi bu yıla döner
const hipodromAc = () => { const y = Math.round(S.yil); try { window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: 'istanbul-zaman-hipodrom', title: 'Zaman haritası: Hipodrom sayfası', event: true }); } catch (e) { /* yok */ } location.href = `../hipodrom-sahne/?yil=${y}&zaman=${y}&dil=${DIL}`; };
// 1609’dan sonra Hipodrom yapısı haritada yok: meydanın kendi etiketi
const hipEt = { el: document.createElement('div'), p: new THREE.Vector3(-320, Yb(-320, 1978) + 16, 1978), hip: 1, on: 1, _s: 0 }; hipEt.el.className = 'lab on1 git'; hipEt.el.dataset.g = 'hipodrom'; labBox.appendChild(hipEt.el); labels.push(hipEt);
{ const l = labels.find((q) => q.g === 'hipodrom'); if (l) l.el.classList.add('git'); }
const hipYaz = () => { hipEt.el.textContent = (S.yil < 1913 ? 'At Meydanı' : DIL === 'tr' ? 'Sultanahmet Meydanı' : 'Sultanahmet Square') + ' ›'; };
// yerdeki nokta eski pistin üstünde mi (dünya koordinatı)
const hipodromda = (x, z) => { const a = x + 302.5, b = z - 1943.05, u = a * 0.63041549 - b * 0.77625789, v = a * 0.77625789 + b * 0.63041549; return Math.abs(v) < 44 && u > -238 && u < 206; };
M.__labels = labels;
const kisaAd = (g) => T_(GRUP[g].kisa || GRUP[g].ad).replace(/ \(.*\)$/, '');
const metinYaz = () => { for (const l of labels) if (!l.hip) l.el.textContent = l.area ? (DIL === 'tr' ? l.area[0] : l.area[1]) : kisaAd(l.g) + (l.g === 'hipodrom' ? ' ›' : ''); hipYaz(); };
const grupGorunur = (id) => grupYapi[id].some((y) => y.ana);
const v4 = new THREE.Vector3();
function etiketGuncelle() {
  const W = innerWidth, H = innerHeight, yuru = S.yuru.on, dKam = yuru ? 0 : camera.position.distanceTo(controls.target), dolu = [];
  const sira = labels.map((l) => { let gor = l.hip ? S.yil >= 1609 : l.area ? S.yil >= l.area[4] && S.yil < l.area[5] : grupGorunur(l.g); const dz = camera.position.distanceTo(l.p); if (gor && !l.area) gor = yuru ? dz < 500 : l.hip ? dKam < 7000 : dKam > 7000 ? !!GRUP[l.g].uzak : l.on === 1 ? dKam < 16000 : l.on === 2 ? dKam < 4200 : dKam < 1700; if (gor && l.area && l.area[6] && dKam < l.area[6]) gor = false; if (gor && l.area && yuru) gor = false; return { l, gor, dz }; }).sort((a, b) => a.l.on - b.l.on || a.dz - b.dz);
  for (const { l, gor } of sira) { let s = 0; if (gor) { v4.copy(l.p).project(camera); if (v4.z < 1 && v4.z > -1 && Math.abs(v4.x) < 1.05 && Math.abs(v4.y) < 1.05) { const x = (v4.x * 0.5 + 0.5) * W, y = (-v4.y * 0.5 + 0.5) * H, w = l.el.textContent.length * 6.4 + 18, r = [x - w / 2, y - 24, x + w / 2, y + 2];
      if (S.sec === l.g || !dolu.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) { dolu.push(r); l.el.style.left = x.toFixed(1) + 'px'; l.el.style.top = y.toFixed(1) + 'px'; l.el.style.transform = 'translate(-50%,-100%)'; s = 1; } } }
    if (s !== l._s) { l._s = s; l.el.classList.toggle('acik', !!s); } if (s) l.el.classList.toggle('sec', S.sec === l.g); }
}
labBox.addEventListener('click', (e) => { const g = e.target.dataset && e.target.dataset.g; if (g === 'hipodrom') hipodromAc(); else if (g) sec(g, true); });

// ---------- zaman ----------
const yilYazi = (y) => { const r = Math.round(y); return r < 0 ? (DIL === 'tr' ? `MÖ ${-r}` : `${-r} BC`) : r >= 1000 ? String(r) : DIL === 'tr' ? `MS ${r}` : `AD ${r}`; };
const sTOy = (s) => { const i = clamp(Math.floor(s), 0, DONEM.length - 2), f = s - i; return lerp(DONEM[i].yil, DONEM[i + 1].yil, f); };
const yTOs = (y) => { let i = 0; while (i + 2 < DONEM.length && DONEM[i + 1].yil <= y) i++; return i + clamp((y - DONEM[i].yil) / (DONEM[i + 1].yil - DONEM[i].yil), 0, 1); };
const donemOf = (yil) => { let i = 0; while (i + 1 < DONEM.length && DONEM[i + 1].yil <= yil) i++; return i; };
// yılı haritaya uygular. anlik: geçişsiz (açılış, denetim); değilse yapılar yükselir / çöker, o aralıkta yangın varsa duman çıkar
function yilUygula(yil, capa, anlik) {
  const once = S.yil; S.yon = yil >= once ? 1 : -1; S.yil = yil; S.capa = capa !== null; S.donem = capa !== null ? capa : donemOf(yil); if (anlik) { Z.oturt(yil); Z.sil(); }
  araziGuncelle(yil); akarsuGuncelle(); yapilariGuncelle(anlik); evGorunum(); tekneGuncelle(); ykGuncelle(); yuGuncelle(); if (S.capa) vurguT = 0; else for (const k of Object.keys(VURGU)) MAT[k].emissiveIntensity = 0;
  if (!anlik && yil > once) for (const [y, L] of yangin) if (y > once && y <= yil) { const pay = Math.min(1, (PHONE ? 110 : 340) / L.length); for (const [x, h, z] of L) if (Math.random() < pay) { const g = Math.random() * 1.1; Z.sac(x, h, z, 18 + Math.random() * 16, 2, 0.9 + Math.random() * 0.8, g); Z.sac(x, h + 8, z, 44 + Math.random() * 56, 1, 3 + Math.random() * 2.2, g + 0.15); } }
  M.__dirty = true;
}
function yilAyarla(yil, capa = null) { TZ.mod = 'dur'; TZ.s = capa !== null ? capa : yTOs(yil); hareket = 0; yilUygula(yil, capa, true); if (capa !== null) vurguT = 5; vurguAdim(0.01); arayuzGuncelle(); shadowSoon(60); }
// çubuğun kendisi: hedefe yumuşakça süzülür. mod: dur | git (dönem düğmesi) | suruk (elle) | film (▶: süzül, dönemde bekle, süzül)
const SADE = Q.get('anim') === '0' || matchMedia('(prefers-reduced-motion: reduce)').matches, TZ = { mod: 'dur', s: 6, s0: 6, s1: 6, t: 0, sure: 1, bekle: 0, basili: false };
let hareket = 0;                                                                  // 0…1: ışık, bulut ve sayaç bununla açılıp kapanır
const yumusak = (f) => f * f * f * (f * (f * 6 - 15) + 10);
const hedefDonem = () => (TZ.mod === 'git' || (TZ.mod === 'film' && TZ.bekle <= 0) ? Math.round(TZ.s1) : S.donem);
function zamanAdim(dt) {
  const z = TZ; if (z.mod === 'dur') return false; const s0 = z.s; let dur = false;
  if (z.mod === 'suruk') { z.s += (z.s1 - z.s) * (1 - Math.exp(-dt / 0.15)); if (Math.abs(z.s1 - z.s) < 0.0008) { z.s = z.s1; dur = true; } }
  else if (z.mod === 'film' && z.bekle > 0) { z.bekle -= dt; if (z.bekle > 0) return false; const n = Math.floor(z.s + 1e-4) + 1; if (n > DONEM.length - 1) { filmDur(); return false; } Object.assign(z, { s0: z.s, s1: n, t: 0, sure: 3.4 }); kartYaz(); return false; }
  else { z.t += dt; const f = clamp(z.t / z.sure, 0, 1); z.s = f >= 1 ? z.s1 : lerp(z.s0, z.s1, yumusak(f)); dur = f >= 1; }
  const i = Math.round(z.s), tam = dur && Math.abs(z.s - i) < 0.012; if (z.s === s0 && !dur) return false;
  if (dur) { if (tam) z.s = i; if (z.mod === 'film') { if (i >= DONEM.length - 1) filmDur(); else z.bekle = 2.1; } else z.mod = 'dur'; }
  if (z.s !== s0 || dur) yilUygula(tam ? DONEM[i].yil : sTOy(z.s), tam ? i : null, false);
  if (dur) arayuzGuncelle(); else yilYaz(); return true;
}
function filmDur() { S.oyna = false; TZ.mod = 'dur'; TZ.bekle = 0; $('b-oyna').textContent = '▶'; }

// ---------- arayüz ----------
const ui = { kart: $('kart'), cips: $('cips'), sl: $('hour'), yt: $('hourtxt'), bilgi: $('bilgi') };
DONEM.forEach((d, i) => { const b = document.createElement('button'); b.className = 'cip'; b.dataset.i = i; b.onclick = () => donemeGit(i); ui.cips.appendChild(b); });
ui.sl.max = DONEM.length - 1; ui.sl.step = 0.002;
ui.sl.addEventListener('input', () => { if (S.oyna) filmDur(); let s = parseFloat(ui.sl.value); const i = Math.round(s); if (Math.abs(s - i) < 0.03) s = i; if (SADE) { if (s === i) yilAyarla(DONEM[i].yil, i); else yilAyarla(sTOy(s)); return; } TZ.mod = 'suruk'; TZ.s1 = s; });
function donemeGit(i, anlik = false) { i = clamp(i, 0, DONEM.length - 1); if (S.oyna) filmDur(); if (SADE || anlik) { ui.sl.value = i; yilAyarla(DONEM[i].yil, i); } else { const d = Math.abs(i - TZ.s); Object.assign(TZ, { mod: 'git', s0: TZ.s, s1: i, t: 0, sure: d < 0.01 ? 0.05 : Math.min(5.5, 1.7 + 0.5 * Math.pow(d, 0.85)) }); kartYaz(); }
  const c = ui.cips.children[i]; if (c) ui.cips.scrollTo({ left: c.offsetLeft - ui.cips.clientWidth / 2 + c.clientWidth / 2, behavior: 'smooth' }); }
const adlar = (set) => [...set].filter((g) => GRUP[g]).map((g) => `<button class="yb" data-g="${g}">${kisaAd(g)}</button>`).join('');
// geçiş sürerken her karede yalnız yıl yazılır; kart metni dönem değişince
const yaz = (el, t) => { if (el.__t !== t) { el.__t = t; el.textContent = t; } };
function yilYaz() { const y = yilYazi(S.yil); yaz(ui.yt, y); yaz($('k-yil'), S.capa ? yilYazi(DONEM[S.donem].yil) : y); yaz($('b-yil'), y); if (TZ.mod !== 'suruk') ui.sl.value = TZ.s; if (hedefDonem() !== yilYaz.d) kartYaz(); }
function kartYaz() { const n = (yilYaz.d = hedefDonem()), d = DONEM[n], durak = S.capa && n === S.donem;
  [...ui.cips.children].forEach((c, i) => { c.classList.toggle('on', i === n); c.classList.toggle('tam', i === n && (durak || TZ.mod === 'git' || TZ.mod === 'film')); });
  yaz($('k-no'), `${String(n + 1).padStart(2, '0')} / ${DONEM.length}`); yaz($('k-ad'), T_(d.ad)); yaz($('k-alt'), T_(d.alt)); yaz($('k-metin'), T_(d.metin)); yaz($('b-ad'), T_(d.ad));
  const ol = d.olay.map((o) => `<li><b>${DIL === 'tr' ? o[0] : o[3] || o[0]}</b> ${DIL === 'tr' ? o[1] : o[2]}</li>`).join(''); if ($('k-olay').__h !== ol) { $('k-olay').__h = ol; $('k-olay').innerHTML = ol; const g = $('k-govde'); g.scrollTop = 0; g.classList.remove('gir'); void g.offsetWidth; g.classList.add('gir'); }
  const y = durak ? adlar(degisim.yeni) : '', k = durak ? adlar(new Set([...degisim.yitik].filter((g) => !degisim.yeni.has(g)))) : '';
  const dg = durak && S.vurgu && S.donem > 0 ? `${y ? `<div class="dg yeni"><span>${DIL === 'tr' ? 'Bu dönemde eklenen' : 'Added in this period'}</span>${y}</div>` : ''}${k ? `<div class="dg yitik"><span>${DIL === 'tr' ? 'Yıkılan / terk edilen' : 'Destroyed / abandoned'}</span>${k}</div>` : ''}` : ''; if ($('k-deg').__h !== dg) { $('k-deg').__h = dg; $('k-deg').innerHTML = dg; }
}
function arayuzGuncelle() { kartYaz(); yilYaz(); hipYaz(); for (const l of labels) if (l.g) { l.el.classList.toggle('yeni', S.capa && S.vurgu && degisim.yeni.has(l.g)); l.el.classList.toggle('yitik', S.capa && S.vurgu && !degisim.yeni.has(l.g) && degisim.yitik.has(l.g)); } if (S.sec) bilgiYaz(); }
$('kart').addEventListener('click', (e) => { const g = e.target.dataset && e.target.dataset.g; if (g) sec(g, true); });
$('k-kat').onclick = () => { const k = $('kart').classList.toggle('kapali'); $('k-kat').setAttribute('aria-expanded', String(!k)); };
const onceki = () => (TZ.mod === 'git' ? Math.round(TZ.s1) - 1 : S.capa ? S.donem - 1 : S.donem), sonraki = () => (TZ.mod === 'git' ? Math.round(TZ.s1) : S.donem) + 1;
$('b-once').onclick = () => donemeGit(onceki()); $('b-sonra').onclick = () => donemeGit(sonraki());
$('b-oyna').onclick = () => { if (S.oyna) { filmDur(); if (!S.capa) donemeGit(Math.round(TZ.s)); return; } if (S.yil >= 2025) yilAyarla(DONEM[0].yil, 0); S.oyna = true; $('b-oyna').textContent = '❚❚'; TZ.mod = 'film'; TZ.bekle = 0.35; };
$('b-vurgu').onclick = () => { S.vurgu = !S.vurgu; $('b-vurgu').classList.toggle('on', S.vurgu); yapilariGuncelle(); vurguT = 0; arayuzGuncelle(); M.__dirty = true; };
$('b-dil').onclick = () => { DIL = DIL === 'tr' ? 'en' : 'tr'; try { localStorage.setItem('izm_dil', DIL); } catch (e) { /* yok */ } dilYaz(); };
function dilYaz() { document.documentElement.lang = DIL; $('b-dil').textContent = DIL === 'tr' ? 'EN' : 'TR'; [...ui.cips.children].forEach((c, i) => { c.innerHTML = `<b>${yilYazi(DONEM[i].yil)}</b><span>${T_(DONEM[i].ad)}</span>`; });
  for (const el of document.querySelectorAll('[data-tr]')) el.textContent = el.dataset[DIL]; metinYaz(); arayuzGuncelle(); M.__dirty = true; }
// bilgi kartı
const KES = { k: { tr: 'Yerleşik tarih (genel yayınlar)', en: 'Well-established date (general literature)' }, y: { tr: 'Yaklaşık tarih / biçim', en: 'Approximate date / form' }, t: { tr: 'Tartışmalı ya da tahmini', en: 'Disputed or conjectural' } };
const DUR = { i: { tr: 'yapım hâlinde', en: 'under construction' }, t: { tr: 'ayakta', en: 'standing' }, h: { tr: 'hasarlı', en: 'damaged' }, r: { tr: 'harabe', en: 'in ruins' }, z: { tr: 'yalnız temelleri', en: 'foundations only' }, yok: { tr: 'yok / toprak altında', en: 'not there / buried' } };
const olayHtml = (L) => (L && L.length ? `<ul class="olay">${L.map((o) => `<li><b>${DIL === 'tr' ? o[0] : o[3] || o[0]}</b> ${DIL === 'tr' ? o[1] : o[2]}</li>`).join('')}</ul>` : '');
function bilgiYaz() {
  if (typeof S.sec === 'object') { const e = S.sec, var_ = S.yil >= e.y0 && S.yil < e.y1, tr = DIL === 'tr';           // küçük yapı: ad + yapım yılı
    const yy = yilYazi(e.y0), yil = e.ks === 0 ? (tr ? `Yapım: <b>${yy}</b>.` : `Built: <b>${yy}</b>.`) : e.ks === 1 ? (tr ? `Yapım: <b>${yy}</b> dolayı.` : `Built around <b>${yy}</b>.`) : (tr ? `Bu haritada <b>${yy}</b> dolayında beliriyor: yapım yılı kaynaktan alınmadı, semtin yerleşim dönemine göre tahmin edildi.` : `Appears on this map around <b>${yy}</b>: the building date was not taken from a source but estimated from when the district was settled.`);
    const bicim = e.kalip ? (tr ? ' Yeri bugünkü yapıdan; biçimi genel bir kalıp.' : ' Position from the present building; the form is a generic template.') : (tr ? ' Biçimi bugünkü hâli (İstanbul 3D haritasından).' : ' Shown in its present form (from the Istanbul 3D map).');
    ui.bilgi.innerHTML = `<button class="kapat" id="bl-kapat" aria-label="kapat">✕</button><div class="tur">${T_(KTUR[e.tur] || KTUR.M)}</div><h2>${e.ad}</h2><div class="durum"><b>${yilYazi(S.yil)}</b> · ${T_(DUR[var_ ? 't' : 'yok'])}</div>
    <p>${yil}${bicim}</p><div class="kes k-${e.ks === 0 ? 'k' : 'y'}">${e.ks === 0 ? (tr ? 'Bilinen tarih (tek tek doğrulanmadı)' : 'Known date (not individually verified)') : tr ? (e.ks === 1 ? 'Yaklaşık tarih' : 'Tahmini tarih') : e.ks === 1 ? 'Approximate date' : 'Estimated date'}</div>`;
    ui.bilgi.hidden = false; $('bl-kapat').onclick = () => sec(null); return; }
  const g = GRUP[S.sec]; if (!g) return; const ys = grupYapi[S.sec], en = ys.map((y) => durum(y.d, S.yil)).filter(Boolean)[0];   // grubun ana yapısı: listede ilk sıradaki, o yıl var olan
  ui.bilgi.innerHTML = `<button class="kapat" id="bl-kapat" aria-label="kapat">✕</button><div class="tur">${T_(g.tur)}</div><h2>${T_(g.ad)}</h2>
  <div class="durum"><b>${yilYazi(S.yil)}</b> · ${T_(DUR[en ? en.s : 'yok'])}</div><p>${T_(g.ozet)}</p>${S.sec === 'hipodrom' ? `<button class="hipgit" id="bl-hip">${DIL === 'tr' ? 'Meydanın o yılki hâlini aç' : 'Open the square in that year'} ›</button>` : ''}${olayHtml(g.olay)}
  <div class="kes k-${g.kes}">${T_(KES[g.kes])}</div><div class="kay">${DIL === 'tr' ? 'Kaynak' : 'Sources'}: ${(g.kay || ['genel']).map((k) => (KAYNAK[k].url ? `<a href="${KAYNAK[k].url}" target="_blank" rel="noopener">${T_(KAYNAK[k].kisa)}</a>` : T_(KAYNAK[k].kisa))).join(' · ')}</div>`;
  ui.bilgi.hidden = false; $('bl-kapat').onclick = () => sec(null); if ($('bl-hip')) $('bl-hip').onclick = hipodromAc; }
const KTUR = { M: { tr: 'Mahalle camisi / mescit', en: 'Neighbourhood mosque' }, D: { tr: 'Cami', en: 'Mosque' }, B: { tr: 'Kilise', en: 'Church' }, S: { tr: 'Sinagog', en: 'Synagogue' }, Y: { tr: 'Yapı', en: 'Building' } };
function sec(g, uc = false) { S.sec = g; if (!g) { ui.bilgi.hidden = true; } else { bilgiYaz(); if (uc && typeof g === 'string') { const l = labels.find((q) => q.g === g); if (l) ucGit(l.p, PHONE ? 620 : 520); } } yapilariGuncelle(); if (S.capa) vurguT = Math.max(vurguT, 2.5) > 5 ? 4 : vurguT; M.__dirty = true; }
// kaynaklar
$('b-kaynak').onclick = () => { const k = $('kaynak'); k.hidden = false; $('ky-ic').innerHTML = `<button class="kapat" id="ky-kapat">✕</button><h2>${DIL === 'tr' ? 'Kaynaklar ve yöntem' : 'Sources and method'}</h2>${T_(YONTEM)}
  <ul>${Object.values(KAYNAK).map((s) => `<li>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${T_(s.ad)}</a>` : T_(s.ad)}</li>`).join('')}</ul>`; $('ky-kapat').onclick = () => { k.hidden = true; }; };

// ---------- kamera: uçuş, seçim, yürüyüş ----------
let ucus = null;
function ucGit(p, uzak) { const t0 = controls.target.clone(), c0 = camera.position.clone(), yon = c0.clone().sub(t0); yon.y = Math.max(yon.y, yon.length() * 0.45); yon.setLength(uzak); const t1 = new THREE.Vector3(p.x, Math.max(0, p.y - 12), p.z); ucus = { t0, c0, t1, c1: t1.clone().add(yon), s: performance.now(), ms: 900 }; }
const ray3 = new THREE.Raycaster(), fare = new THREE.Vector2(); let bas = null;
renderer.domElement.addEventListener('pointerdown', (e) => { bas = { x: e.clientX, y: e.clientY, t: performance.now() }; });
renderer.domElement.addEventListener('pointerup', (e) => { if (!bas || Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 7 || performance.now() - bas.t > 450) return; fare.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray3.setFromCamera(fare, camera);
  const hit = ray3.intersectObjects(YAPI.map((y) => y.goster).filter(Boolean), false)[0];
  // küçük yapılar: ışının yakınından geçtiği, o yıl var olan en yakın yapı
  let ek = null, ed = hit ? hit.distance : 1e9; const o = ray3.ray.origin, dr = ray3.ray.direction;
  for (const k of KUCUKL) { if (S.yil < k.y0 || S.yil >= k.y1) continue; const px = k.x - o.x, py = k.y + 5 - o.y, pz = k.z - o.z, t = px * dr.x + py * dr.y + pz * dr.z; if (t < 0 || t > ed) continue; const dd = Math.hypot(px - dr.x * t, py - dr.y * t, pz - dr.z * t); if (dd < k.r) { ed = t; ek = k; } }
  const yg = hit && hit.object.userData.yapi.d.g;
  if (ek) sec(ek); else if (yg === 'hipodrom') hipodromAc(); else if (yg) sec(yg);
  else { const y0 = Yb(-320, 1978) + 1, t = dr.y < -0.02 ? (y0 - o.y) / dr.y : 0; if (S.yil >= 203 && t > 0 && t < 2600 && hipodromda(o.x + dr.x * t, o.z + dr.z * t)) hipodromAc(); else if (S.sec) sec(null); } });
// yürüyüş
const Yw = S.yuru, tus = {}, joy = { x: 0, y: 0, id: null };
addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; tus[e.code] = true; if (Yw.on) M.__dirty = true; if (e.code === 'ArrowRight' && !Yw.on) donemeGit(sonraki()); if (e.code === 'ArrowLeft' && !Yw.on) donemeGit(onceki()); if (e.code === 'Escape' && Yw.on) yuruKapat(); });
addEventListener('keyup', (e) => { tus[e.code] = false; });
function yuruAc() { const t = controls.target; Yw.on = true; Yw.x = clamp(t.x, X0 + 50, X1 - 50); Yw.z = clamp(t.z, Z0 + 50, Z1 - 50); Yw.yaw = Math.atan2(t.x - camera.position.x, -(t.z - camera.position.z)); Yw.pitch = -0.04; controls.enabled = false; camera.near = 0.5; camera.far = 50000; camera.fov = 62; camera.updateProjectionMatrix(); document.body.classList.add('yuru'); yuruAdim(0); yuruSon = [Yw.x, Yw.z]; yapilariGuncelle(); evGorunum(); shadowSoon(10); M.__dirty = true; }
function yuruKapat() { Yw.on = false; controls.enabled = true; camera.near = 15; camera.far = 80000; camera.fov = 38; camera.updateProjectionMatrix(); const y = Math.max(0, Yc(Yw.x, Yw.z)); controls.target.set(Yw.x + Math.sin(Yw.yaw) * 60, y, Yw.z - Math.cos(Yw.yaw) * 60); camera.position.set(Yw.x - Math.sin(Yw.yaw) * 260, y + 260, Yw.z + Math.cos(Yw.yaw) * 260); document.body.classList.remove('yuru'); yapilariGuncelle(); evGorunum(); shadowSoon(10); M.__dirty = true; }
$('b-yuru').onclick = () => (Yw.on ? yuruKapat() : yuruAc()); $('b-cik').onclick = yuruKapat;
{ const j = $('joy'), kn = $('joy-k'); const set = (e) => { const r = j.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), L = Math.max(1, Math.hypot(dx, dy)); joy.x = dx / L; joy.y = dy / L; kn.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; M.__dirty = true; };
  j.addEventListener('pointerdown', (e) => { joy.id = e.pointerId; j.setPointerCapture(e.pointerId); set(e); e.stopPropagation(); }); j.addEventListener('pointermove', (e) => { if (joy.id === e.pointerId) set(e); });
  const bit = (e) => { if (joy.id === e.pointerId) { joy.id = null; joy.x = joy.y = 0; kn.style.transform = ''; } }; j.addEventListener('pointerup', bit); j.addEventListener('pointercancel', bit);
  let bak = null; const el = renderer.domElement; el.addEventListener('pointerdown', (e) => { if (Yw.on) bak = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  el.addEventListener('pointermove', (e) => { if (Yw.on && bak && bak.id === e.pointerId) { Yw.yaw -= (e.clientX - bak.x) * 0.0042; Yw.pitch = clamp(Yw.pitch + (e.clientY - bak.y) * 0.0034, -1.1, 1.2); bak.x = e.clientX; bak.y = e.clientY; M.__dirty = true; } });
  const birak = (e) => { if (bak && bak.id === e.pointerId) bak = null; }; el.addEventListener('pointerup', birak); el.addEventListener('pointercancel', birak); }
let yuruSon = [0, 0];
function yuruAdim(dt) { const ileri = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - joy.y, yan = (tus.KeyD ? 1 : 0) - (tus.KeyA ? 1 : 0) + joy.x, don = (tus.ArrowRight ? 1 : 0) - (tus.ArrowLeft ? 1 : 0), hiz = (tus.ShiftLeft || tus.ShiftRight ? 30 : 8) * dt;
  if (don) Yw.yaw += don * dt * 1.6; if (ileri || yan) { Yw.x = clamp(Yw.x + (Math.sin(Yw.yaw) * ileri + Math.cos(Yw.yaw) * yan) * hiz, X0 + 20, X1 - 20); Yw.z = clamp(Yw.z + (-Math.cos(Yw.yaw) * ileri + Math.sin(Yw.yaw) * yan) * hiz, Z0 + 20, Z1 - 20); }
  const y = Math.max(Yc(Yw.x, Yw.z), 0) + 1.7; camera.position.set(Yw.x, y, Yw.z); camera.lookAt(Yw.x + Math.sin(Yw.yaw) * Math.cos(Yw.pitch), y + Math.sin(Yw.pitch), Yw.z - Math.cos(Yw.yaw) * Math.cos(Yw.pitch)); if (ileri || yan || don) { M.__dirty = true; shadowSoon(400); if (Math.hypot(Yw.x - yuruSon[0], Yw.z - yuruSon[1]) > 150) { yuruSon = [Yw.x, Yw.z]; evGorunum(); } } }
$('b-ev').onclick = () => { if (Yw.on) yuruKapat(); ucus = { t0: controls.target.clone(), c0: camera.position.clone(), t1: new THREE.Vector3(...ACILIS.t), c1: new THREE.Vector3(...ACILIS.p), s: performance.now(), ms: 900 }; };

// ---------- döngü ----------
let evT = 0;
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); evT = performance.now() + 120; });
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); M.__dirty = true; });
let son = performance.now(), golgeT = 0, etiketT = 0, ortKare = 16; const SICAK = new THREE.Color('#ffd28a'), GUNES = new THREE.Color('#ffeccb'), sahne = $('sahne'), perde = $('perde');
function gecisAdim(dt, t) {                                                        // zaman geçişinin bütün hareketi; sürüyorsa true
  const z = zamanAdim(dt), yol = TZ.mod === 'git' || (TZ.mod === 'film' && TZ.bekle <= 0) || (TZ.mod === 'suruk' && z), e = Z.adim(S.yil, dt, yol), a = yapiAdim(dt), p = Z.parcacikAdim(dt, renderer.domElement.height / (2 * Math.tan(rad(camera.fov) / 2)));
  const hd = yol ? 1 : 0, h0 = hareket; hareket += (hd - hareket) * (1 - Math.exp(-dt / (hd ? 0.3 : 0.55))); if (hareket < 0.004 && !hd) hareket = 0;
  if (hareket > 0 || h0 > 0) { G.U.bul.value.x += dt * hareket * 0.34; G.U.bul.value.y += dt * hareket * 0.12; G.U.bulG.value = 0.16 + 0.15 * hareket; sun.color.lerpColors(GUNES, SICAK, hareket * 0.55); G.U.t.value += dt * (0.4 + hareket * 2.2); perde.style.opacity = (hareket * 0.55).toFixed(3); }
  const son_ = !(e || a || p) && hareket === 0, v = son_ || !yol ? vurguAdim(dt) : false; sahne.classList.toggle('acik', yol || (TZ.mod === 'film' && TZ.bekle > 0.9) || hareket > 0.45);
  if ((e || a) && SHADOW && t > golgeT) { golgeT = t + Math.max(PHONE ? 240 : 100, ortKare * 3.5); renderer.shadowMap.needsUpdate = true; bitGolge = true; } else if (!e && !a && bitGolge) { bitGolge = false; tekneGuncelle(); evGorunum(); ykGuncelle(); yuGuncelle(); shadowSoon(30); }
  if (e) tekneGuncelle(); return e || a || p || v || hareket > 0; }
let bitGolge = false;
function kare(t) {
  requestAnimationFrame(kare); const ham = t - son, dt = Math.min(0.05, ham / 1000); son = t; if (ham < 200) ortKare += (ham - ortKare) * 0.08;
  const akis = M.__dondur ? M.__akis : gecisAdim(dt, t); if (akis) M.__dirty = true; isitAdim(akis);
  if (ucus) { const f = clamp((t - ucus.s) / ucus.ms, 0, 1), e = f * f * (3 - 2 * f); controls.target.lerpVectors(ucus.t0, ucus.t1, e); camera.position.lerpVectors(ucus.c0, ucus.c1, e); if (f >= 1) ucus = null; M.__dirty = true; shadowSoon(); evT = t + 60; }
  if (Yw.on) yuruAdim(dt); else controls.update();
  if (evT && t > evT) { evT = 0; evGorunum(); M.__dirty = true; }
  if (shT && t > shT) { shT = 0; shadowFit(); }
  if (!M.__dirty) return; M.__dirty = false; AG?.doldur(); if (disKirli && !akis) disGuncelle(); GOK.izle();
  if (!Yw.on) { const y = Yc(camera.position.x, camera.position.z) + 12; if (camera.position.y < y) camera.position.y = y; }
  YL.hazirla(akis); renderer.render(scene, camera); if (!akis || t > etiketT || ucus) { etiketT = t + 130; etiketGuncelle(); }
}
// ısınma: her anıtın her hâli ve ekran kartı programları boş anlarda önceden hazırlanır; yıl çubuğu ilk kez oynarken takılmasın
let isiIs = null, isiGpu = [];
function* isiListe() { for (const T of TAKIM) for (const k of T.karo) yield k.kad[0]; for (const y of YAPI) for (const [yy, s, o] of y.d.yas) { if (s === 'y' || s === 'i') continue; const m = MODEL[y.d.p?.m]; if (m && m.nt > 14000 && !(s === 't' && !o)) continue; const g = y.ag({ s, l: o?.l, p: o?.p }); if (g && !g.userData.isi) yield g; } for (const m of YKM) yield m; for (const q of YU.L) yield q.m; }
function isitAdim(akis) { for (const [m, v, f] of isiGpu) { m.visible = v; m.frustumCulled = f; m.geometry.setDrawRange(0, Infinity); } isiGpu = []; if (akis || !isiIs || Yw.on) return; const t0 = performance.now(); let n = 0;
  while (performance.now() - t0 < 5 && n < 6) { const q = isiIs.next(); if (q.done) { isiIs = null; renderer.compileAsync?.(scene, camera).catch(() => {}); return; } const m = q.value; n++; if (m.userData.isi || m.visible) continue; m.userData.isi = true; isiGpu.push([m, m.visible, m.frustumCulled]); m.visible = true; m.frustumCulled = false; m.geometry.setDrawRange(0, 0); }
  if (isiGpu.length) M.__dirty = true; }
// ---------- başlangıç ----------
installNotes(M, $('bar'));
if (PHONE) $('kart').classList.add('kapali');
dilYaz();
{ const y = parseFloat(Q.get('yil')); if (isFinite(y)) { ui.sl.value = yTOs(y); yilAyarla(y); } else { const h = parseFloat(Q.get('hour')); if (isFinite(h)) { ui.sl.value = h; const i = Math.round(h); if (Math.abs(h - i) < 0.012) yilAyarla(DONEM[i].yil, i); else yilAyarla(sTOy(h)); } else donemeGit(D.acilisDonem ?? 6, true); } }
{ const c = (Q.get('cam') || '').split(',').map(Number); if (c.length === 6 && c.every(isFinite)) { camera.position.set(c[0], c[1], c[2]); controls.target.set(c[3], c[4], c[5]); } }
evGorunum(); shadowFit(); $('load').remove(); M.__ready = true; M.yilAyarla = yilAyarla; M.donemeGit = donemeGit; M.S = S; M.sec = sec; M.yuruAc = yuruAc; M.yuruKapat = yuruKapat; M.TAKIM = TAKIM; M.YAPI = YAPI; M.Yb = Yb; M.KUCUKL = KUCUKL; M.TZ = TZ; M.Z = Z; M.hareketli = hareketli; M.adimla = (dt) => { M.__akis = gecisAdim(dt, performance.now()); M.__dirty = true; return M.__akis; };
requestAnimationFrame(kare);
YL.yukle().then(() => { M.__yol = true; }).catch((e) => { console.warn('yollar yüklenemedi', e); M.__yol = true; });
// ağaçlar ilk görüntüden sonra gelir. Kıyıya yakın ağacın ayağı, yaşadığı yıllardaki en alçak zemine basar
{ const KQE = new Int8Array(NV).fill(127); for (const q of KQ) for (let i = 0; i < NV; i++) if (q[i] < KQE[i]) KQE[i] = q[i];
  const enAlt = (x, z, b1, d1, b2, d2) => { const tb = Yb(x, z), k = Math.round((z - Z0) / ST) * NX + Math.round((x - X0) / ST); if (tb < 0.8 || qd(KQE[k]) > 90) return tb; let y = tb; for (let i = 0; i < KY.length; i++) { const a = KY[Math.max(0, i - 1)], b = KY[Math.min(KY.length - 1, i + 1)]; if (!((b1 < b && d1 > a) || (b2 < b && d2 > a))) continue; const d = gridQ(KQ[KM[i]], x, z); if (d > 3) y = Math.min(y, hOf(d, tb)); } return y; };
  setTimeout(() => { AG = M.AG = agacKur({ THREE, scene, camera, renderer, G, ZU: Z.ZU, al, PHONE, SUN, X0, Z0, NX, NZ, ST, TW, TD, Yb, Yc, enAlt, CAPA, S, isaret: () => { M.__dirty = true; }, golgeSoon: shadowSoon, url: './data/agac.binz' + DV }); AG.yukle().then(() => { ormanBagla(); M.__dirty = true; M.__agac = true; }).catch((e) => { console.warn('ağaçlar yüklenemedi', e); AG = null; M.__agac = true; }); }, 60); }
// öteki ev takımları arkadan iner (yıl çubuğu oraya gelince beklemesin)
setTimeout(() => { let p = Promise.resolve(); for (const T of TAKIM) p = p.then(() => takimYukle(T)).catch(() => {}); p.then(() => { ykYukle(); return Promise.all([...new Set(Object.values(MODEL).map((m) => m.pk))].map((pk) => paketIste(pk).soz)); }).then(() => { isiIs = isiListe(); }); }, 2500);
