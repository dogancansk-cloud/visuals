// İstanbul 3D v2: sıfırdan, okunabilir motor. Veri: data/ (tools/build_data.py üretir).
import * as THREE from '../lib/three.module.min.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { buildSelimiye, SELIM } from './selimiye.js?v=20261224e';
import { buildStadyum, STAD } from './stadyum.js?v=20261224e';
import { buildCiragan, CIR } from './ciragan.js?v=20261224e';
import { buildSirkeci, SIRK } from './sirkeci.js?v=20261224e';
import { buildPatrikhane, PATR } from './patrikhane.js?v=20261224e';
import { buildSurlar } from './surlar.js?v=20261224e';
import { buildIhlamur, buildPazar, IHL, PAZAR } from './ihlamur.js?v=20261224e';
import { buildFenerbahce, FB } from './fenerbahce.js?v=20261224e';
import { buildAKM, AKM } from './taksim.js?v=20261224e';
import { buildIskele, ISK } from './besiktas.js?v=20261224e';
import { buildSultanahmet, buildMuzeler, SULT, MUZE } from './sultanahmet.js?v=20261224e';
import { agacKit } from './agaclar.js?v=20261224e';
import { pusKur, gokKur, denizMat, HAZE, ISIK } from './atmosfer.js?v=20261224e';
import { arayuzKur } from './arayuz.js?v=20261224e';
import { tasDoku } from './tas.js?v=20261224e';
import { saatKur, geceli, SAAT0, SAAT_MIN, SAAT_MAX } from './isik.js?v=20261224e';
import { cepheKur } from './cephe.js?v=20261224e';
import { denizSor, kiyiOku, rihtimKur } from './kiyi.js?v=20261224e';
import { buildBogaz } from './kopru.js?v=20261224e';
import { buildBeyoglu1, buildBeyoglu2, buildBeyoglu3, BEY1, BEY2, BEY3 } from './beyoglu.js?v=20261224e';
const Q = new URLSearchParams(location.search);
const PHONE = innerWidth < 700 || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820);
const NEAR = PHONE ? 1300 : 2200;        // bu mesafeden yakın parçalar tam ayrıntı (çatılar, küçük binalar)
const $ = (id) => document.getElementById(id);
const M = (window.__map2 = { __labels: [], __dirty: true, __mobile: PHONE });
const DV = '?v=20261224e';                  // veri sürümü: data/ değişince artır ki tarayıcı eski dosyayı kullanmasın

const meta = await (await fetch('./data/meta.json' + DV)).json();
// Kuzey şeridi (meta.north, Levent'e kadar): arazi satırları eski arazinin kuzeyine eklenir. Bölge numaraları eski kökene (meta.z0) göre kalır;
// kuzey bölgelerinin satır numarası eksidir (b_3_-1.bin). Arazi ızgarasının kendi kökeni TZ0, satır sayısı TNZ'dir.
const NORTH = meta.north || null;
const [terrainOld, terrainN, kiyiBuf] = await Promise.all([fetch('./data/terrain.bin' + DV).then((r) => r.arrayBuffer()), NORTH ? fetch('./data/terrain_n.bin' + DV).then((r) => r.arrayBuffer()) : null, fetch('./data/kiyi.bin' + DV).then((r) => r.arrayBuffer())]);
const NN = NORTH ? NORTH.nz : 0, TZ0 = NORTH ? NORTH.z0 : meta.z0, TNZ = meta.nz + NN;
let detail_ = null;       // zemin ayrıntı dokusu; cepheler de kullanır
const T = new Int16Array(meta.nx * TNZ); if (NORTH) T.set(new Int16Array(terrainN), 0); T.set(new Int16Array(terrainOld), meta.nx * NN);
// Kıyı (src/kiyi.js): su(x, z) noktanın suda olup olmadığını tam kıyı çizgisinden söyler; ground() kıyı hücrelerinde rıhtım kotunu (1,1 m) verir. "Su mu?" sorusu araziye değil su()'ya sorulur.
const su = denizSor(meta.sea), KIYI = kiyiOku(kiyiBuf, { x0: meta.x0, tz0: TZ0, nx: meta.nx, step: meta.step }), KARA = new Uint8Array((meta.nx - 1) * (TNZ - 1));      // KARA: bütünüyle kara olan hücreler
for (let j = 0, k = 0; j < TNZ - 1; j++) for (let i = 0; i < meta.nx - 1; i++, k++) { const a = j * meta.nx + i; const q = (T[a] >= 0) + (T[a + 1] >= 0) + (T[a + meta.nx] >= 0) + (T[a + meta.nx + 1] >= 0); KARA[k] = q && !KIYI.hucre.has(k) && (q === 4 || !su(meta.x0 + (i + 0.5) * meta.step, TZ0 + (j + 0.5) * meta.step)) ? 1 : 0; }
for (let k = 0; k < T.length; k++) if (T[k] === -29) T[k] = 11;
function ground(x, z) {
  const fx = (x - meta.x0) / meta.step, fz = (z - TZ0) / meta.step;
  const i = Math.max(0, Math.min(meta.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(TNZ - 2, Math.floor(fz)));
  const u = Math.max(0, Math.min(1, fx - i)), v = Math.max(0, Math.min(1, fz - j));
  const a = T[j * meta.nx + i] / 10, b = T[j * meta.nx + i + 1] / 10, c = T[(j + 1) * meta.nx + i] / 10, d = T[(j + 1) * meta.nx + i + 1] / 10;
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: !PHONE || devicePixelRatio < 2.5, powerPreference: 'high-performance' });
M.__renderer = renderer;
renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
$('app').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color().setRGB(HAZE[0], HAZE[1], HAZE[2], THREE.SRGBColorSpace);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 20, 40000);
const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.3, minDistance: 120, maxDistance: 22000, screenSpacePanning: false, zoomToCursor: true });
// harita gibi: tek parmak / sol tuş gezdirir, iki parmak / sağ tuş açıyı ve yakınlığı değiştirir
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
const start = (Q.get('cam') || '').split(',').map(Number);
if (start.length === 6 && start.every(isFinite)) { camera.position.set(start[0], start[1], start[2]); controls.target.set(start[3], start[4], start[5]); }
else { const k = Math.min(1.6, Math.max(1, 0.593 / (innerWidth / innerHeight))); controls.target.set(-75, 35, 1820); camera.position.set(-75 + 207 * k, 35 + 869 * k, 1820 + 756 * k); }     // açılış: Sultanahmet – Ayasofya (dar ekranda biraz geriden, ikisi de sığsın)
// Açılış önceliği: önce açılış görünümünün çevresi (FIRST_R) yüklenir; yükleme yazısı o bitince kalkar, geri kalan arkadan gelir.
const FIRST_R = 1400, FIRST = { x: controls.target.x, z: controls.target.z };
// Renk ayarı: bütün malzemelerde doygunluk ve kontrast çarpanı. Gerçekçi görünümde ikisi de 1 (dokunulmaz); ?sat=1.35&con=1.08 eski canlı görünümü verir.
const SAT = parseFloat(Q.get('sat') || '1'), CON = parseFloat(Q.get('con') || '1');
const vivid = (m) => { if (SAT === 1 && CON === 1) return m; m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', `float vL = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(vL), gl_FragColor.rgb, ${SAT.toFixed(3)})); gl_FragColor.rgb = max(vec3(0.0), (gl_FragColor.rgb - 0.18) * ${CON.toFixed(3)} + 0.18);\n#include <tonemapping_fragment>`); }; return m; };
// Güneş + gölge: gökten az dolgu ışığı, güçlü ve sıcak bir güneş; gölge haritası yalnız kamera durunca yenilenir (?shadow=0 kapatır)
// Gerçekçi ışık: sıcak beyaz güneş + mavimsi gök ışığı (gölgeler mavimsi kalır); ton eşleme parlak yüzeyleri yumuşatır. ?tm=neutral|aces|agx|none, ?exp=1.0
const TM = { none: THREE.NoToneMapping, aces: THREE.ACESFilmicToneMapping, agx: THREE.AgXToneMapping, neutral: THREE.NeutralToneMapping }[Q.get('tm') || 'neutral'];
renderer.toneMapping = TM; renderer.toneMappingExposure = parseFloat(Q.get('exp') || '1');
const hemi = new THREE.HemisphereLight('#bfd6ff', '#a39680', parseFloat(Q.get('hemi') || '1.05')); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff1dc', parseFloat(Q.get('sun') || '2.75')), SUN = new THREE.Vector3(-0.62, 0.62, 0.48).normalize();      // SUN: ışığın yönü; saat değişince saatKur yeniler
pusKur(THREE, scene, { density: parseFloat(Q.get('fog') || '0.00009') }); const sky = gokKur(THREE, scene, { clouds: Q.get('cloud') !== '0', phone: PHONE });
sun.position.copy(SUN); scene.add(sun); scene.add(sun.target);
// dolgu ışığı: güneşin karşı yönünden, gölgesiz. Gölgede kalan cepheler (kuzey ve doğu yüzleri) kapkara gri kalmasın diye.
const fill = new THREE.DirectionalLight('#e6ecf4', parseFloat(Q.get('fill') || '0.22')); fill.position.set(0.62, 0.38, -0.48); scene.add(fill);
// Günün saati (src/isik.js): açılış 15:30; ?saat=20.5 ile başka saatte açılır. Işık, gök, deniz, pus ve gece aydınlatması tek yerden değişir.
const LIGHTS = { sun, hemi, fill, scene, YON: SUN, kat: { sun: sun.intensity / 2.75, hemi: hemi.intensity / 1.05, fill: fill.intensity / 0.22 } };
M.__saat = Math.min(SAAT_MAX, Math.max(SAAT_MIN, parseFloat(Q.get('saat') || Q.get('hour')) || SAAT0)); saatKur(THREE, LIGHTS, M.__saat);
M.__setSaat = (h) => { M.__saat = h; const r = saatKur(THREE, LIGHTS, h); M.__dirty = true; shadowSoon(60); return r; };
const SHADOW = Q.get('shadow') !== '0';
if (SHADOW) {
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true; sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
}
let shT = 0, shKey = '';
const shadowFit = () => {
  if (!SHADOW) return;
  const d = camera.position.distanceTo(controls.target), S = Math.min(2600, Math.max(260, d * 0.75)), c = sun.shadow.camera;
  const tx = Math.round(controls.target.x / 8) * 8, tz = Math.round(controls.target.z / 8) * 8;
  c.left = -S; c.right = S; c.top = S; c.bottom = -S; c.near = 100; c.far = 9000; c.updateProjectionMatrix();
  sun.target.position.set(tx, 0, tz); sun.position.set(tx, 0, tz).addScaledVector(SUN, 4500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  renderer.shadowMap.needsUpdate = true; M.__dirty = true;
};
const shadowSoon = (ms = 180) => { if (SHADOW) shT = performance.now() + ms; };
M.__shadowFit = shadowFit; M.__sun = sun;

// ---------- arazi ----------
// Arazi 1,6 km'lik karolara bölünür: ekranda olmayan karolar çizilmez (tek parça ağ, bir ucu görününce tamamı çiziliyordu).
// Işık yönleri bütün ızgaradan bir kez hesaplanır, karo kenarında iz kalmaz. Kuzey şeridinin zemin dokusu ayrıdır (ground_n).
{
  const { nx, step, x0, w, d } = meta, nz = TNZ, pos = new Float32Array(nx * nz * 3), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) { pos[3 * k] = x0 + i * step; pos[3 * k + 1] = T[k] < 0 ? 1.1 : T[k] / 10; pos[3 * k + 2] = TZ0 + j * step; }
  for (let j = 0, q = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, e = c + 1; idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = e; idx[q++] = b; idx[q++] = c; }
  const all = new THREE.BufferGeometry(); all.setAttribute('position', new THREE.BufferAttribute(pos, 3)); all.setIndex(new THREE.BufferAttribute(idx, 1)); all.computeVertexNormals();
  const nor = all.attributes.normal.array, load = (f) => { const t = new THREE.TextureLoader().load(f, () => { M.__dirty = true; }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; return t; };
  // zemin ayrıntısı: doku 3 m/piksel olduğu için yakından düz ve bulanık durur; küçük, kendini yineleyen bir gürültü dokusu iki ölçekte (43 m ve 7 m)
  // parlaklığı oynatır (yeşil alanda daha çok). Uzakta kendiliğinden ortalamaya döner. Telefonda tek ölçek.
  const DET = 256, dd = new Uint8Array(DET * DET * 4), blur = (a, r) => { const o = new Float32Array(a.length); for (let p = 0; p < 2; p++) { for (let y = 0; y < DET; y++) for (let x = 0; x < DET; x++) { let v = 0; for (let k = -r; k <= r; k++) v += p ? a[((y + k + DET) % DET) * DET + x] : a[y * DET + ((x + k + DET) % DET)]; o[y * DET + x] = v / (2 * r + 1); } a.set(o); } return a; };
  { let sd = 12345; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296), mk = (r) => { const a = blur(Float32Array.from({ length: DET * DET }, rnd), r); let mn = 1, mx = 0; for (const v of a) { mn = Math.min(mn, v); mx = Math.max(mx, v); } return a.map((v) => (v - mn) / (mx - mn)); }, A = mk(3), B = mk(1); for (let i = 0; i < DET * DET; i++) { dd[4 * i] = A[i] * 255; dd[4 * i + 1] = B[i] * 255; dd[4 * i + 3] = 255; } }
  const detTex = new THREE.DataTexture(dd, DET, DET, THREE.RGBAFormat); detTex.wrapS = detTex.wrapT = THREE.RepeatWrapping; detTex.generateMipmaps = true; detTex.minFilter = THREE.LinearMipmapLinearFilter; detTex.magFilter = THREE.LinearFilter; detTex.anisotropy = PHONE ? 2 : 4; detTex.needsUpdate = true;
  detail_ = detTex; const detail = (m) => { const prev = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.uniforms.uDet = { value: detTex }; sh.uniforms.uGece = ISIK.uGece;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDet; uniform float uGece;').replace('#include <map_fragment>', `#include <map_fragment>
  { float dg = clamp((diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 0.02) - 1.04) * 4.0, 0.0, 1.0);
    float dn = (texture2D(uDet, vFogWorld.xz / 43.0).r - 0.5) * (0.16 + 0.22 * dg)${PHONE ? '' : ' + (texture2D(uDet, vFogWorld.xz / 7.3 + 0.37).g - 0.5) * (0.12 + 0.2 * dg)'};
    diffuseColor.rgb *= 1.0 + dn; totalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.62, 0.32 ) * ( uGece * 0.11 * ( 1.0 - dg ) ); }`); }; m.customProgramCacheKey = () => 'zemin'; return m; };
  const matOld = detail(vivid(new THREE.MeshLambertMaterial({ map: load((PHONE ? './data/ground_s.jpg' : './data/ground.jpg') + DV) }))), matN = NORTH ? detail(vivid(new THREE.MeshLambertMaterial({ map: load((PHONE ? './data/ground_n_s.jpg' : './data/ground_n.jpg') + DV) }))) : null;
  const TS = 64; let nt = 0;
  // blok: [ilk satır, son satır, malzeme, dokunun v'si]; dikiş satırı (j = NN) iki blokta da vardır, dokuları ayrı olduğu için
  for (const [ja, jb, mat, vOf] of [[0, NN, matN, (j) => 1 - (j * step) / (NORTH ? NORTH.d : 1)], [NN, nz - 1, matOld, (j) => 1 - ((j - NN) * step) / d]]) {
    for (let j0 = ja; j0 < jb; j0 += TS) for (let i0 = 0; i0 < nx - 1; i0 += TS) {
      const cw = Math.min(TS, nx - 1 - i0), chh = Math.min(TS, jb - j0), n0 = (cw + 1) * (chh + 1), ky = [], ek = new Map(); let nk = 0;
      // deniz hücreleri çizilmez; kıyı hücreleri gerçek kıyı çizgisinden kesilmiş üçgenlerle gelir (köşeleri karonun ızgara köşelerinin arkasına eklenir)
      for (let j = 0; j < chh; j++) for (let i = 0; i < cw; i++) { const c = (j0 + j) * (nx - 1) + i0 + i; if (KARA[c]) nk++; else for (const t of KIYI.hucre.get(c) || []) for (const q of [0, 2, 1]) { const v = KIYI.tri[3 * t + q]; if (!ek.has(v)) ek.set(v, n0 + ek.size); ky.push(ek.get(v)); } }
      if (!nk && !ky.length) continue;
      const n = n0 + ek.size, p = new Float32Array(n * 3), nn = new Float32Array(n * 3), uv = new Float32Array(n * 2), ix = new Uint16Array(nk * 6 + ky.length);
      for (let j = 0, k = 0; j <= chh; j++) for (let i = 0; i <= cw; i++, k++) { const s = (j0 + j) * nx + i0 + i; p.set(pos.subarray(3 * s, 3 * s + 3), 3 * k); nn.set(nor.subarray(3 * s, 3 * s + 3), 3 * k); uv[2 * k] = ((i0 + i) * step) / w; uv[2 * k + 1] = vOf(j0 + j); }
      for (const [v, k] of ek) { const x = KIYI.x[v], z = KIYI.z[v], fi = Math.min(cw - 1e-4, Math.max(0, (x - x0) / step - i0)), fj = Math.min(chh - 1e-4, Math.max(0, (z - TZ0) / step - j0)), i = Math.floor(fi), j = Math.floor(fj), u = fi - i, w2 = fj - j, s = (j0 + j) * nx + i0 + i; p[3 * k] = x; p[3 * k + 1] = ground(x, z); p[3 * k + 2] = z; for (let q = 0; q < 3; q++) nn[3 * k + q] = (nor[3 * s + q] * (1 - u) + nor[3 * (s + 1) + q] * u) * (1 - w2) + (nor[3 * (s + nx) + q] * (1 - u) + nor[3 * (s + nx + 1) + q] * u) * w2; uv[2 * k] = (x - x0) / w; uv[2 * k + 1] = vOf((z - TZ0) / step); }
      let q = 0; for (let j = 0; j < chh; j++) for (let i = 0; i < cw; i++) { if (!KARA[(j0 + j) * (nx - 1) + i0 + i]) continue; const a = j * (cw + 1) + i, b = a + 1, c = a + cw + 1, e = c + 1; ix[q++] = a; ix[q++] = c; ix[q++] = b; ix[q++] = e; ix[q++] = b; ix[q++] = c; }
      ix.set(ky, q);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat); mesh.name = 'terrain'; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; scene.add(mesh); nt++;
    }
  }
  all.dispose(); M.__terrainTiles = nt;
}
// ---------- kenar eteği: harita boşlukta bitmesin, maket tabanı gibi dursun ----------
{
  const { nx, step, x0 } = meta, nz = TNZ, z0 = TZ0, pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2), BASE = -70;
  const X1 = x0 + (nx - 1) * step, Z1 = z0 + (nz - 1) * step, ek = meta.ek || [], ekZ = ek.length ? ek[ek.length - 1][1] : -1e9, ring = [], P = [];      // ek: denizin doğu kenarından taşan çıkıntısı (Rumeli Hisarı önü)
  for (let i = 0; i < nx; i++) ring.push([x0 + i * step, z0]); for (const p of ek) ring.push([p[0], p[1], true]); for (let j = 1; j < nz; j++) if (z0 + j * step > ekZ) ring.push([X1, z0 + j * step]); for (let i = nx - 2; i >= 0; i--) ring.push([x0 + i * step, Z1]); for (let j = nz - 2; j > 0; j--) ring.push([x0, z0 + j * step]);
  const nok = (x, z, e) => { const d = e || su(Math.min(X1 - 0.6, Math.max(x0 + 0.6, x)), Math.min(Z1 - 0.6, Math.max(z0 + 0.6, z))); return [x, d ? 0.25 : Math.max(1.1, ground(x, z)), z, d]; };
  ring.forEach((p, k) => {         // kıyı çizgisinin haritanın kenarını kestiği yerde etek dik iner
    const a = nok(...p), b = nok(...ring[(k + 1) % ring.length]); P.push(a); if (a[3] === b[3]) return;
    let u = 0, v = 1; for (let q = 0; q < 7; q++) { const m = (u + v) / 2; if (nok(a[0] + (b[0] - a[0]) * m, a[2] + (b[2] - a[2]) * m)[3] === a[3]) u = m; else v = m; } for (const t of [u, v]) P.push(nok(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t));
  });
  for (let k = 0; k < P.length; k++) {
    const a = P[k], b = P[(k + 1) % P.length], c = a[3] && b[3] ? [96, 148, 152] : [168, 132, 92], c2 = a[3] && b[3] ? [58, 98, 108] : [112, 86, 60];
    for (const v of [[a[0], a[1], a[2], c], [a[0], BASE, a[2], c2], [b[0], b[1], b[2], c], [b[0], b[1], b[2], c], [a[0], BASE, a[2], c2], [b[0], BASE, b[2], c2]]) { pos.push(v[0], v[1], v[2]); col.push(lin(v[3][0]), lin(v[3][1]), lin(v[3][2])); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeVertexNormals();
  const skm = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }); skm.defines = { FOG_FRAG: 1 }; LIGHTS.etek = skm; saatKur(THREE, LIGHTS, M.__saat);      // etek üçgenleri kilometrelerce uzun: pus piksel başına
  const sk = new THREE.Mesh(g, skm); sk.name = 'skirt'; scene.add(sk);
}
// ---------- deniz ----------
{
  const pos = [], idx = [];
  for (const poly of meta.seaMesh) {      // karanın altına 6 m taşan ağ: duvar dibinde boşluk kalmaz
    const rings = poly.map((r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new THREE.Vector2(r[i], r[i + 1])); return a; });
    const tris = THREE.ShapeUtils.triangulateShape(rings[0], rings.slice(1)), all = rings.flat(), s = pos.length / 3;
    for (const v of all) pos.push(v.x, 0.25, v.y);
    for (const t of tris) idx.push(s + t[0], s + t[1], s + t[2]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const shore = new THREE.TextureLoader().load('./data/sea_d.png' + DV, () => { M.__dirty = true; }); shore.colorSpace = THREE.NoColorSpace; shore.minFilter = shore.magFilter = THREE.LinearFilter; shore.generateMipmaps = false;
  const seaMat = denizMat(THREE, { phone: PHONE, shoreTex: shore, rect: meta.seaRect }); M.__seaU = seaMat.userData.U;
  const sea = new THREE.Mesh(g, seaMat); sea.name = 'sea'; sea.receiveShadow = true; scene.add(sea);
}
// ---------- ağaçlar: biçimler ve türler src/agaclar.js'te, yerleri ve türleri tools/trees_patch.py ile düzenlenir ----------
// Ağaçlar 1 km'lik öbeklere ayrılır. Her öbeğin iki hâli var: yakın (gövdeli, türe göre üç biçim) ve uzak (gövdesiz, 8 üçgenlik tek biçim).
// Kameraya TREE_NEAR'dan yakın öbekler ayrıntılı, ötekiler sade çizilir; ekranda olmayan öbek hiç çizilmez. Telefonda iki ağaçtan biri alınır.
const TREE_NEAR = PHONE ? 650 : 1200, groves = (M.__groves = []);
{
  const A = agacKit(THREE, vivid), m4 = new THREE.Matrix4(), stepN = PHONE ? 2 : 1;
  const add = (a) => {      // a: [x, y, z, ölçek + tür] dörtlüleri; biçim ve renk ağacın dosyadaki sırasına bağlıdır
    const B = new Map(), N = Math.floor(a.length / 4), mk = (geo, L, fn) => { const im = new THREE.InstancedMesh(geo, A.mat, L.length); L.forEach((t, i) => { const q = t * 4, ci = Math.floor(t / stepN); im.setMatrixAt(i, fn(m4, ci, a[q], a[q + 1], a[q + 2], a[q + 3])); im.setColorAt(i, A.color(ci, a[q + 3])); }); im.name = 'trees'; im.castShadow = true; im.visible = false; im.computeBoundingSphere(); scene.add(im); return im; };
    for (let t = 0; t < N; t += stepN) { const k = Math.floor((a[4 * t] - meta.x0) / 1000) + '_' + Math.floor((a[4 * t + 2] - TZ0) / 1000); let L = B.get(k); if (!L) B.set(k, (L = [])); L.push(t); }
    for (const L of B.values()) {
      const far = mk(A.far, L, A.placeFar), near = [0, 1, 2].map((g) => L.filter((t) => A.TUR[A.tur(a[4 * t + 3])].g === g)).map((Lg, g) => (Lg.length ? mk(A.geo[g], Lg, A.place) : null)).filter(Boolean), s = far.boundingSphere;
      groves.push({ far, near, x: s.center.x, y: s.center.y, z: s.center.z, r: s.radius }); M.__treeCount = (M.__treeCount || 0) + L.length;
    }
    M.__dirty = true; shadowSoon(400);
  };
  const loadTrees = (f) => fetch(f + DV).then((r) => r.arrayBuffer()).then((buf) => add(new Float32Array(buf)));
  loadTrees('./data/trees.bin'); if (NORTH) loadTrees('./data/trees_n.bin');
}
// öbeklerin görünürlüğü: ağaçlar 4,2 km'den uzaktan bakınca çizilmez; yakın / uzak hâl kameraya uzaklığa göre seçilir
const treeLod = (on) => { for (const G of groves) { const nr = on && Math.hypot(G.x - camera.position.x, G.y - camera.position.y, G.z - camera.position.z) - G.r < TREE_NEAR, fr = on && !nr; if (G.far.visible !== fr) { G.far.visible = fr; M.__dirty = true; } for (const im of G.near) if (im.visible !== nr) { im.visible = nr; M.__dirty = true; } } };

// ---------- binalar ve yollar: işçi + parça yöneticisi ----------
const worker = new Worker(new URL('./worker.js?v=20261224e', import.meta.url));
worker.postMessage({ t: 'init', meta: { ...meta, tz0: TZ0, tnz: TNZ }, terrain: T.buffer.slice(0) });
const bmat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'uzak', { k: 2.3 });
const bmatW = cepheKur(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), detail_, PHONE);       // yakın parçalar: pencere, kapı, sıva, kiremit gölgelendiricide (src/cephe.js)
const rmat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), 'yol', { k: 1.9 });
const umat = geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), 'yol', { k: 1.9 });
const chunks = new Map();   // key -> {x,z,top,mesh,lod,want,pending}
const roads2 = [], ROAD_FAR = PHONE ? 7000 : 11000;     // sokak ağları (bölge başına bir tane): kameraya bundan uzak olan çizilmez; ana yollar hep çizilir
let busy = 0, regionsLeft = meta.regions.length; const stats = (M.__stats = { chunks: 0, tris: 0, builds: 0 });
const mk = (m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(m.col, 3, true)); if (m.wd) g.setAttribute('wd', new THREE.BufferAttribute(m.wd, 4)); g.setIndex(new THREE.BufferAttribute(m.idx, 1)); g.computeBoundingSphere(); return g; };
worker.onmessage = (e) => {
  const m = e.data;
  if (m.t === 'region') { for (const c of m.chunks) { const o = chunks.get(c.key); if (o) { o.top = Math.max(o.top, c.top); o.lod = -1; } else chunks.set(c.key, { ...c, mesh: null, lod: -1, pending: false }); } regionsLeft--; firstRegions.delete(m.key); progress(); schedule(); }
  else if (m.t === 'chunk') {
    busy--; const c = chunks.get(m.key); if (!c) return; c.pending = false;
    if (c.mesh) { stats.tris -= c.mesh.geometry.index.count / 3; scene.remove(c.mesh); c.mesh.geometry.dispose(); }
    c.mesh = new THREE.Mesh(mk(m), m.wd ? bmatW : bmat); c.mesh.name = 'b'; c.lod = m.lite ? 0 : 1; c.mesh.castShadow = c.mesh.receiveShadow = true; scene.add(c.mesh); shadowSoon(400);
    stats.tris += m.idx.length / 3; stats.builds++; M.__dirty = true; progress(); schedule();
  } else if (m.t === 'ust' && m.idx.length) {      // viyadükler, köprülü kavşaklar, yaya üst geçitleri (data/ust.bin)
    const r = new THREE.Mesh(mk(m), m.yol ? rmat : umat); r.name = 'ust'; r.castShadow = !m.yol; r.receiveShadow = true; scene.add(r); shadowSoon(400); stats.tris += m.idx.length / 3; M.__dirty = true;
    if (m.ince) { const s = r.geometry.boundingSphere.center; lmTiles.push({ mesh: r, x: s.x, z: s.z, far: PHONE ? 2000 : 3600 }); }
  } else if (m.t === 'roads' && m.idx.length) {
    const r = new THREE.Mesh(mk(m), rmat); r.name = 'roads'; r.receiveShadow = true; scene.add(r); M.__dirty = true;
    if (m.minor) { const [a, b] = m.key.split('_').map(Number); r.name = 'roads2'; roads2.push({ mesh: r, x: meta.x0 + (a + 0.5) * meta.reg, z: meta.z0 + (b + 0.5) * meta.reg }); }
  }
};
const byDist = (keys, f) => keys.map((k) => { const [a, b] = k.split('_').map(Number); return [k, Math.hypot(meta.x0 + (a + 0.5) * f - controls.target.x, meta.z0 + (b + 0.5) * f - controls.target.z)]; }).sort((p, q) => p[1] - q[1]).map((p) => p[0]);
(async () => { for (const k of byDist(meta.regions, meta.reg)) { const buf = await (await fetch(`./data/b_${k}.bin${DV}`)).arrayBuffer(); worker.postMessage({ t: 'region', key: k, buf }, [buf]); } })();
fetch('./data/ust.bin' + DV).then((r) => r.arrayBuffer()).then((buf) => worker.postMessage({ t: 'ust', buf }, [buf]));
(async () => { for (const k of byDist(meta.roadRegions, meta.reg)) { const buf = await (await fetch(`./data/r_${k}.bin${DV}`)).arrayBuffer(); worker.postMessage({ t: 'roads', key: k, buf }, [buf]); } })();
const firstRegions = new Set(meta.regions.filter((k) => { const [a, b] = k.split('_').map(Number), x0 = meta.x0 + a * meta.reg, z0 = meta.z0 + b * meta.reg;
  return Math.hypot(Math.max(x0 - FIRST.x, 0, FIRST.x - x0 - meta.reg), Math.max(z0 - FIRST.z, 0, FIRST.z - z0 - meta.reg)) < FIRST_R + 300; }));
const nearFirst = (x, z) => Math.hypot(x - FIRST.x, z - FIRST.z) < FIRST_R;
function schedule() {
  if (busy >= 2) return;
  const t = controls.target, cand = [];
  for (const [key, c] of chunks) {
    if (c.pending) continue;
    const d = Math.hypot(c.x - t.x, c.z - t.z), dc = Math.hypot(c.x - camera.position.x, c.z - camera.position.z), near = Math.min(d, dc);
    const want = near < NEAR ? 1 : near > NEAR * 1.25 ? 0 : c.lod < 0 ? 0 : c.lod;       // eşik çevresinde gidip gelmesin
    if (want !== c.lod) cand.push([c.lod < 0 ? near * 0.5 : near, key, want]);
  }
  cand.sort((a, b) => a[0] - b[0]);
  for (const [, key, want] of cand) { if (busy >= 2) break; busy++; chunks.get(key).pending = true; worker.postMessage({ t: 'build', key, lite: want === 0 }); }
}
function progress() {
  let done = 0; for (const c of chunks.values()) if (c.mesh) done++;
  stats.chunks = done; if (regionsLeft === 0 && done >= chunks.size) M.__ready = true;
  const el = $('load'); if (!el) return;
  let need = 0, have = 0; for (const c of chunks.values()) if (nearFirst(c.x, c.z)) { need++; if (c.mesh) have++; }
  const lmNeed = M.__lmIndex ? lmQueue.filter((t) => nearFirst(t[2], t[3])).length + lmBusy : 9;
  if (!firstRegions.size && have >= need && lmNeed === 0) { el.remove(); M.__first = true; M.__firstMs = Math.round(performance.now()); lmPump(); yapiStart(); }
  else el.textContent = `Şehir yükleniyor… ${Math.min(99, Math.round(((have + (M.__lmIndex ? 6 - Math.min(6, lmNeed) : 0)) / Math.max(1, need + firstRegions.size * 20 + 6)) * 100))}%`;
}

// ---------- simge yapılar: eski haritadan pişirilmiş modeller (data/lm, tools/bake_landmarks) ----------
const lmMat = tasDoku(geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 1.0 }), detail_, PHONE), surMat = tasDoku(geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 0.42 }), detail_, PHONE);      // gece aydınlatılmış anıtlar; surlar daha loş
const lmMat2 = tasDoku(geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), 'anit', { k: 1.0 }), detail_, PHONE);   // sürüş oyunundan aktarılan modeller (karo no >= 400): yüz yönleri karışık, iki yüzlü çizilir
const lmTiles = (M.__lm = []);
const LM_FAR = PHONE ? 4500 : 9000;      // bundan uzaktaki karolar çizilmez
// Karolar gerektikçe yüklenir: kameraya en yakın olan önce, görüş uzaklığının dışındakiler oraya gidilince (telefonda veri ve bellek az harcanır).
const lmQueue = []; let lmBusy = 0;
async function lmLoad(t) {
  lmBusy++;
  try {
    const buf = await (await fetch(`./data/lm/lm_${t[0]}_${t[1]}.bin${DV}`)).arrayBuffer(), dv = new DataView(buf);
    const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true), ox = dv.getFloat32(8, true), oz = dv.getFloat32(12, true);
    let o = 16; const pos = new Uint16Array(buf, o, nv * 3); o += nv * 6; const col = new Uint8Array(buf, o, nv * 3); o += nv * 3; o += (4 - (o % 4)) % 4;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(nv < 65536 ? new Uint16Array(buf, o, ni) : new Uint32Array(buf, o, ni), 1));
    const mesh = new THREE.Mesh(g, lmMat2); mesh.scale.setScalar(t[0] === 960 ? 0.02 : 0.05); mesh.position.set(ox, -60, oz); mesh.name = 'lm'; mesh.updateMatrixWorld(); g.computeBoundingSphere();
    mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); shadowSoon(400); lmTiles.push({ mesh, x: t[2], z: t[3], far: t[5] ? (PHONE ? t[5] * 0.6 : t[5]) : undefined }); stats.tris += ni / 3; M.__dirty = true;
  } catch (e) { console.warn('lm', t, e); }
  lmBusy--; lmPump(); progress();
}
function lmPump() {
  if (!M.__lmIndex) return;
  while (lmBusy < 3) {
    let bi = -1, bd = M.__first ? LM_FAR + camera.position.y + 900 : FIRST_R;      // açılışta yalnız açılış görünümünün çevresi
    for (let k = 0; k < lmQueue.length; k++) { const t = lmQueue[k], d = M.__first ? Math.hypot(t[2] - camera.position.x, t[3] - camera.position.z) : Math.hypot(t[2] - FIRST.x, t[3] - FIRST.z); if (d < bd && !(t[5] && d > t[5] * (PHONE ? 0.6 : 1) + 300)) { bd = d; bi = k; } }      // t[5]: ayrıntılı karo (İstiklal), yalnız yakınına gelince yüklenir
    if (bi < 0) break;
    lmLoad(lmQueue.splice(bi, 1)[0]);
  }
  M.__lmReady = lmBusy === 0;
}
// Sonradan eklenen elle modeller (src/yapilar.js): kod ve taban çizgileri açılıştan sonra gelir; kameraya en yakın olan önce, her seferinde bir tane kurulur (takılma olmasın)
let yapiQ = null, yapiD = null;
function yapiStart() {
  if (yapiQ) return; yapiQ = [];
  Promise.all([import('./yapilar.js?v=20261224e'), fetch('./data/yapi.json' + DV).then((r) => r.json())]).then(([m, d]) => { yapiD = d; yapiQ = m.LISTE.map((e) => ({ ...e, x: e.x ?? d[e.id]?.ox, z: e.z ?? d[e.id]?.oz })).filter((e) => e.x !== undefined); M.__yapi = 0; M.__yapiLeft = yapiQ.length; }).catch((e) => console.warn('yapilar', e));
}
function yapiPump() {
  if (!yapiQ || !yapiQ.length) return; let bi = -1, bd = LM_FAR + camera.position.y + 900;
  yapiQ.forEach((e, i) => { const d = Math.hypot(e.x - camera.position.x, e.z - camera.position.z); if (d < bd) { bd = d; bi = i; } });
  M.__yapiIdle = bi < 0; if (bi < 0) return; const e = yapiQ.splice(bi, 1)[0]; M.__yapiLeft = yapiQ.length;
  try { const m = new THREE.Mesh(e.build(THREE, yapiD, ground), lmMat); m.name = 'y-' + e.ad; m.castShadow = m.receiveShadow = true; scene.add(m); lmTiles.push({ mesh: m, x: e.x, z: e.z, far: e.far ? (PHONE ? e.far * 0.6 : e.far) : undefined }); stats.tris += m.geometry.attributes.position.count / 3; M.__yapi++; M.__dirty = true; shadowSoon(400); } catch (x) { console.warn('yapi', e.ad, x); }
}
fetch('./data/lm/index.json' + DV).then((r) => r.json()).then((ix) => { lmQueue.push(...ix.tiles, ...(ix.extra || [])); M.__lmIndex = true; lmPump(); }).catch((e) => console.warn('lm index', e));

// ---------- Selimiye Kışlası: elle modellenir (src/selimiye.js) ----------
{
  const m = new THREE.Mesh(buildSelimiye(THREE), lmMat); m.name = 'selimiye'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: SELIM.ox, z: SELIM.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__selim = m;
}
// ---------- Beşiktaş Stadyumu: elle modellenir (src/stadyum.js) ----------
{
  const m = new THREE.Mesh(buildStadyum(THREE), lmMat); m.name = 'stadyum'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: STAD.ox, z: STAD.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__stad = m;
}
// ---------- Çırağan Sarayı: elle modellenir (src/ciragan.js) ----------
{
  const m = new THREE.Mesh(buildCiragan(THREE), lmMat); m.name = 'ciragan'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: CIR.ox, z: CIR.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__cir = m;
}
// ---------- Sirkeci Garı: elle modellenir (src/sirkeci.js) ----------
{
  const m = new THREE.Mesh(buildSirkeci(THREE), lmMat); m.name = 'sirkeci'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: SIRK.ox, z: SIRK.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__sirk = m;
}
// ---------- Fener Rum Patrikhanesi (Aya Yorgi): elle modellenir (src/patrikhane.js) ----------
{
  const m = new THREE.Mesh(buildPatrikhane(THREE), lmMat); m.name = 'patrikhane'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: PATR.ox, z: PATR.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__patr = m;
}
// ---------- Ihlamur Kasrı (Merasim + Maiyet köşkleri, havuz) ve pazar alanı / otopark: elle modellenir (src/ihlamur.js) ----------
{
  const m = new THREE.Mesh(buildIhlamur(THREE), lmMat); m.name = 'ihlamur'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: IHL.ox, z: IHL.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__ihl = m;
  const p = new THREE.Mesh(buildPazar(THREE, ground), lmMat); p.name = 'pazar'; p.castShadow = p.receiveShadow = true;
  scene.add(p); lmTiles.push({ mesh: p, x: PAZAR.ox, z: PAZAR.oz, far: PHONE ? 2600 : 5000 }); stats.tris += p.geometry.attributes.position.count / 3; M.__pazar = p;
}
// ---------- Fenerbahçe Şükrü Saracoğlu Stadyumu: elle modellenir (src/fenerbahce.js) ----------
{
  const m = new THREE.Mesh(buildFenerbahce(THREE), lmMat); m.name = 'fenerbahce'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: FB.ox, z: FB.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__fb = m;
}
// ---------- Atatürk Kültür Merkezi (Taksim): elle modellenir (src/taksim.js) ----------
{
  const m = new THREE.Mesh(buildAKM(THREE), lmMat); m.name = 'akm'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: AKM.ox + 50, z: AKM.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__akm = m;
}
// ---------- Beşiktaş İskelesi: elle modellenir (src/besiktas.js) ----------
{
  const m = new THREE.Mesh(buildIskele(THREE), lmMat); m.name = 'iskele'; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: ISK.ox, z: ISK.oz }); stats.tris += m.geometry.attributes.position.count / 3; M.__isk = m;
}
// ---------- Sultanahmet: Bab-ı Hümayun, Hünkâr Kasrı, Soğukçeşme Kapısı, Aya İrini; Arkeoloji Müzeleri (src/sultanahmet.js) ----------
// Beyoğlu: Galatasaray Lisesi, Odakule, Pera House; Pera Palas, Osmanlı Bankası, Mevlevihane; Alman Konsolosluğu, Taksim Maksemi (src/beyoglu.js)
for (const [build, c, name] of [[buildSultanahmet, SULT, 'sultanahmet'], [buildMuzeler, MUZE, 'muzeler'], [buildBeyoglu1, BEY1, 'beyoglu1'], [buildBeyoglu2, BEY2, 'beyoglu2'], [buildBeyoglu3, BEY3, 'beyoglu3']]) {
  const m = new THREE.Mesh(build(THREE), lmMat); m.name = name; m.castShadow = m.receiveShadow = true;
  scene.add(m); lmTiles.push({ mesh: m, x: c.ox, z: c.oz }); stats.tris += m.geometry.attributes.position.count / 3;
}
// ---------- Kara ve deniz surları: veriden işlemsel kurulur (src/surlar.js); dendanlar yalnız yakından çizilir ----------
fetch('./data/walls.json' + DV).then((r) => r.json()).then((W) => {
  let n = 0;
  for (const c of buildSurlar(THREE, W, ground)) {
    if (c.base) { const m = new THREE.Mesh(c.base, surMat); m.name = 'sur'; m.castShadow = m.receiveShadow = true; scene.add(m); lmTiles.push({ mesh: m, x: c.x, z: c.z }); n += c.base.attributes.position.count / 3; }
    if (c.detail) { const m = new THREE.Mesh(c.detail, surMat); m.name = 'sur-d'; m.receiveShadow = true; m.visible = false; scene.add(m); lmTiles.push({ mesh: m, x: c.x, z: c.z, far: PHONE ? 1700 : 3200 }); n += c.detail.attributes.position.count / 3; }
  }
  stats.tris += n; M.__sur = n; shadowSoon(400); M.__dirty = true;
}).catch((e) => console.warn('surlar', e));

// ---------- Rıhtım duvarı ve taş kaplama şeridi (src/kiyi.js) ----------
for (const r of rihtimKur(THREE, KIYI, ground, PHONE)) { const m = new THREE.Mesh(r.g, surMat); m.name = 'rihtim'; m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m); lmTiles.push({ mesh: m, x: r.x, z: r.z, far: PHONE ? 5000 : 9000 }); stats.tris += r.g.attributes.position.count / 3; }

// ---------- Boğaz Köprüsü ve FSM'nin haritadaki ucu (src/kopru.js) ----------
{
  const br = new THREE.Mesh(buildBogaz(THREE, ground), geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })), 'anit', { k: 1.7, c: [1.0, 0.14, 0.36] })); br.name = 'bosphorus-bridge'; br.castShadow = br.receiveShadow = true; scene.add(br); M.__bridge = br;
}

// Haliç köprülerinin yol yüzeyi: karadaki yollarla aynı malzeme
function kopruYolu(P, C) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(C), 3)); const m = new THREE.Mesh(g, umat); m.name = 'ust'; m.castShadow = m.receiveShadow = true; scene.add(m); stats.tris += P.length / 9; }
// ---------- Galata Köprüsü: iki katlı, ortası açılır kapanır (1994) ----------
{
  const S = [-600, 587], N = [-376, 178], len0 = Math.hypot(N[0] - S[0], N[1] - S[1]), ux = (N[0] - S[0]) / len0, uz = (N[1] - S[1]) / len0, nx = -uz, nz = ux;
  const pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2), YUZ = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
  const yolP = [], yolC = [], ekle = (v, c, P = pos, C = col) => { for (const f of YUZ) for (const i of [0, 1, 2, 0, 2, 3]) { P.push(...v[f[i]]); C.push(lin(c[0]), lin(c[1]), lin(c[2])); } };      // yolP: üst yüzey (gece sokak lambası öbekleriyle aydınlanır)
  const box = (cx, cy, cz, ax, az, hl, hw, hh, c) => {
    const bx = -az, bz = ax, v = [];
    for (const sy of [-1, 1]) for (const sw of [-1, 1]) for (const sl of [-1, 1]) v.push([cx + ax * hl * sl + bx * hw * sw, cy + hh * sy, cz + az * hl * sl + bz * hw * sw]);
    ekle(v, c);
  };
  // Tabliye karadaki yolların bittiği yerde başlar ve biter (tools/kopru_el.json); w0, w1: suyun başladığı ve bittiği yer
  const at = (d, off = 0) => [S[0] + ux * d + nx * off, S[1] + uz * d + nz * off];
  const a0 = -11.4, a1 = 477.7, L = a1 - a0, mid = (a0 + a1) / 2; let w0 = 0, w1 = len0;
  for (let d = a0; d < mid; d += 1) if (su(...at(d))) { w0 = d; break; }
  for (let d = a1; d > mid; d -= 1) if (su(...at(d))) { w1 = d; break; }
  const sm = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const y0 = ground(...at(a0)) + 0.1, y1 = ground(...at(a1)) + 0.1, UST = 6.3;             // uçta meydanla aynı kotta, ortada sudan 6,3 m yukarıda
  const deckY = (d) => { const t = (d - a0) / L; return t < 0.5 ? y0 + (UST - y0) * sm(0, 0.2, t) : y1 + (UST - y1) * sm(1, 0.8, t); };
  // eğimi izleyen parça: d0…d1 boyunca, tabliye kotuna göre lo…hi
  const pri = (d0, d1, off, hw, lo, hi, c) => { const v = []; for (const h of [lo, hi]) for (const sw of [-1, 1]) for (const d of [d0, d1]) { const [x, z] = at(d, off + hw * sw); v.push([x, deckY(d) + h, z]); } if (hi < 0.3 && hi > 0) ekle(v, c, yolP, yolC); else ekle(v, c); };
  const CONC = [176, 172, 164], ASPH = [94, 96, 102], CIZ = [214, 212, 204], TRAM = [150, 140, 126], WALK = [206, 198, 182], RAIL = [70, 104, 130], PIER = [150, 146, 140], SHOP = [226, 214, 190], GLASS = [70, 86, 96], TOWER = [196, 190, 178], ROOF = [86, 100, 112];
  const AWN = [[196, 60, 44], [226, 150, 40], [40, 110, 150], [236, 226, 204], [150, 60, 50], [60, 130, 90]];
  const HW = 21, n = Math.round(L / 10);
  for (let i = 0; i < n; i++) {
    const d0 = a0 + i * L / n, d1 = d0 + L / n, d = (d0 + d1) / 2, hl = (d1 - d0) / 2, y = deckY(d), [x, z] = at(d), op = Math.abs(d - mid) < 40;      // op: açılır orta bölüm
    pri(d0, d1, 0, HW, op ? -1.25 : -1.4, op ? -0.15 : 0, CONC);
    for (const [off, hw, c] of [[0, 4, TRAM], [-9, 5, ASPH], [9, 5, ASPH], [-17.5, 3.5, WALK], [17.5, 3.5, WALK]]) pri(d0, d1, off, hw, -0.16, 0.16, c);
    for (const off of [-9, 9]) pri(d0, d0 + 4, off, 0.1, 0.1, 0.18, CIZ);
    if (d > w0 - 6 && d < w1 + 6) for (const off of [-HW + 0.2, HW - 0.2]) pri(d0, d1, off, 0.12, 0.1, 1.25, RAIL);
    if (d < w0 || d > w1) continue;
    if (i % 2 === 0 && !op) box(x, (y - 1.4 - 3) / 2, z, nx, nz, HW - 3, 1.1, (y - 1.4 + 3) / 2, PIER);   // ayak duvarı
    // alt kat: iki yanda lokantalar, orta açıklıkta yok
    if (!op && y > 5.4) for (const sgn of [-1, 1]) {
      const [fx, fz] = at(d, sgn * 17); box(fx, 1.5, fz, ux, uz, hl, 7.5, 0.3, WALK);                           // alt kat döşemesi + yürüme yolu
      const ys = Math.min(deckY(d0), deckY(d1)) - 1.4, [sx, sz] = at(d, sgn * 13.5); box(sx, (1.8 + ys) / 2, sz, ux, uz, hl - 0.25, 3.6, (ys - 1.8) / 2, SHOP);   // dükkân gövdesi
      const [gx, gz] = at(d, sgn * 17.2); box(gx, 3.0, gz, ux, uz, hl - 0.8, 0.12, 0.9, GLASS);                    // vitrin
      const [wx, wz] = at(d, sgn * 18.6); box(wx, ys - 0.35, wz, ux, uz, hl - 0.4, 1.5, 0.12, AWN[(i * 5 + (sgn > 0 ? 2 : 0)) % AWN.length]);   // tente
      const [rx, rz] = at(d, sgn * 24.3); box(rx, 2.3, rz, ux, uz, hl, 0.1, 0.5, RAIL);
    }
  }
  // orta açıklığın dört köşesinde kuleler
  for (const dd of [-42, 42]) for (const sgn of [-1, 1]) {
    const [x, z] = at(mid + dd, sgn * (HW + 1.5)), y = deckY(mid + dd);
    box(x, (y + 8 - 3) / 2, z, ux, uz, 3.4, 3.4, (y + 8 + 3) / 2, TOWER); box(x, y + 5.2, z, ux, uz, 3.5, 3.5, 0.9, GLASS); box(x, y + 8.5, z, ux, uz, 4.1, 4.1, 0.5, ROOF); box(x, y + 11.5, z, ux, uz, 0.15, 0.15, 2.6, RAIL);
    const [px, pz] = at(mid + dd); box(px, (y - 1.2 - 3) / 2, pz, nx, nz, HW, 2.4, (y - 1.2 + 3) / 2, PIER);       // açıklık ayağı
  }
  // kıyı ayakları: rıhtımdan tabliyenin altına
  for (const [d, e] of [[w0, -1], [w1, 1]]) { const [x, z] = at(d + e * 3), y = Math.min(deckY(d), deckY(d + e * 9)) - 0.2; box(x, (y - 3) / 2, z, nx, nz, HW - 0.3, 6, (y + 3) / 2, PIER); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  const gb = new THREE.Mesh(g, geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 1.1 })); gb.name = 'galata-bridge'; gb.castShadow = gb.receiveShadow = true; scene.add(gb); M.__galata = gb; kopruYolu(yolP, yolC); stats.tris += pos.length / 9;
}

// ---------- Atatürk (Unkapanı) Köprüsü: dubalar üstünde yüzen çelik köprü (1940), ortada tekne geçidi için hafif kambur ----------
{
  const A = [-948.5, -210], B = [-1381.5, 55.5], len0 = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / len0, uz = (B[1] - A[1]) / len0, nx = -uz, nz = ux;
  const pos = [], col = [], lin = (v) => Math.pow(v / 255, 2.2);
  const yolP = [], yolC = [], put = (p, c, P, C) => { P.push(p[0], p[1], p[2]); C.push(lin(c[0]), lin(c[1]), lin(c[2])); };
  const quad = (a, b, c, d, k, n, P = pos, C = col) => {            // n: yüzün bakacağı yön; sarım ona göre çevrilir
    const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2];
    const f = (y1 * z2 - z1 * y2) * n[0] + (z1 * x2 - x1 * z2) * n[1] + (x1 * y2 - y1 * x2) * n[2] < 0;
    for (const p of f ? [a, c, b, a, d, c] : [a, b, c, a, c, d]) put(p, k, P, C);
  };
  const box = (cx, cy, cz, ax, az, hl, hw, hh, c) => {
    const bx = -az, bz = ax, v = [];
    for (const sy of [-1, 1]) for (const sw of [-1, 1]) for (const sl of [-1, 1]) v.push([cx + ax * hl * sl + bx * hw * sw, cy + hh * sy, cz + az * hl * sl + bz * hw * sw]);
    const m = [cx, cy, cz];
    for (const f of [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]) { const q = f.map((i) => v[i]), e = [0, 1, 2].map((k) => (q[0][k] + q[1][k] + q[2][k] + q[3][k]) / 4 - m[k]); quad(q[0], q[1], q[2], q[3], c, e); }
  };
  // Tabliye bağlantı yollarının (data/ust.bin) bittiği yerde, onların kotunda başlar ve biter; w0, w1: suyun başladığı ve bittiği yer
  const a0 = -0.5, a1 = len0 + 0.5; let w0 = 0, w1 = len0;
  for (let d = 0; d < len0; d += 1) if (su(A[0] + ux * d, A[1] + uz * d)) { w0 = d; break; }
  for (let d = len0; d > 0; d -= 1) if (su(A[0] + ux * d, A[1] + uz * d)) { w1 = d; break; }
  const L = a1 - a0, mid = (a0 + a1) / 2, at = (d, off = 0) => [A[0] + ux * d + nx * off, A[1] + uz * d + nz * off];
  const sm = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const yA = 3.43, yB = 1.78, FLAT = 4.3, HUMP = 2.3;
  const deckY = (d) => { const e = d - a0 < L / 2 ? yA + (FLAT - yA) * sm(0, 48, d - a0) : yB + (FLAT - yB) * sm(0, 48, a1 - d); return Math.max(e + HUMP * (1 - sm(20, 72, Math.abs(d - mid))), ground(...at(d)) + 0.3); };
  const STEEL = [158, 176, 168], GIRD = [118, 134, 130], RAIL = [104, 168, 146], ASPH = [94, 96, 102], WALK = [208, 200, 184], LINE = [236, 232, 218], HULL = [140, 148, 156], RUST = [176, 88, 60], CONC = [182, 178, 170], POST = [84, 94, 98];
  const HW = 12.5, RW = 8.6, n = Math.round(L / 9.5), UP = [0, 1, 0], st = [];
  for (let i = 0; i <= n; i++) { const d = a0 + i * L / n; st.push({ d, y: deckY(d) }); }
  const P = (s, off, dy) => { const [x, z] = at(s.d, off); return [x, s.y + dy, z]; };
  for (let i = 0; i < n; i++) {
    const a = st[i], b = st[i + 1], gap = Math.abs((a.d + b.d) / 2 - mid) < 26, dp = gap ? 3.0 : 2.2;
    const top = (o0, o1, dy, k) => quad(P(a, o0, dy), P(b, o0, dy), P(b, o1, dy), P(a, o1, dy), k, UP, yolP, yolC);
    const side = (off, y0, y1, k, sg) => quad(P(a, off, y0), P(b, off, y0), P(b, off, y1), P(a, off, y1), k, [nx * sg, 0, nz * sg]);
    top(-HW, -RW, 0.22, WALK); top(RW, HW, 0.22, WALK); top(-RW, -0.22, 0.05, ASPH); top(0.22, RW, 0.05, ASPH); top(-0.22, 0.22, 0.05, i % 2 ? ASPH : LINE);
    quad(P(a, -HW, -0.9), P(b, -HW, -0.9), P(b, HW, -0.9), P(a, HW, -0.9), GIRD, [0, -1, 0]);
    for (const sg of [-1, 1]) { side(sg * HW, -dp, 0.22, STEEL, sg); side(sg * HW, -dp, -0.9, GIRD, -sg); side(sg * (HW - 0.3), 0.22, 1.3, RAIL, sg); side(sg * (HW - 0.3), 0.22, 1.3, RAIL, -sg); side(sg * RW, 0.05, 0.22, WALK, -sg); }
    if (i % 4 === 2) for (const sg of [-1, 1]) { const [x, z] = at(a.d, sg * (HW - 0.8)), [hx, hz] = at(a.d, sg * (HW - 1.9)); box(x, a.y + 2.9, z, ux, uz, 0.11, 0.11, 2.7, POST); box(hx, a.y + 5.55, hz, nx, nz, 1.2, 0.16, 0.09, POST); }
  }
  // dubalar: köprü eksenine dik, iki yandan taşan çelik sandıklar; ortadaki tekne geçidinde yok
  const np = Math.max(2, Math.round((L - 70) / 19));
  for (let i = 0; i < np; i++) {
    const d = a0 + 35 + (L - 70) * i / (np - 1), [x, z] = at(d), y = deckY(d);
    if (Math.abs(d - mid) < 22 || !su(x, z)) continue;
    box(x, -0.35, z, ux, uz, 4.6, HW + 3.6, 0.85, RUST); box(x, 1.1, z, ux, uz, 4.6, HW + 3.6, 0.6, HULL);
    box(x, (1.7 + y - 0.9) / 2, z, ux, uz, 2.8, HW - 1.6, (y - 0.9 - 1.7) / 2, GIRD);
  }
  for (const [d, e] of [[w0, a0], [w1, a1]]) { const [x, z] = at((d + e) / 2), y = Math.min(deckY(d), deckY(e)) - 0.95; box(x, (y - 3) / 2, z, ux, uz, Math.abs(d - e) / 2 + 3, HW - 0.4, (y + 3) / 2, CONC); }   // kıyı ayakları
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
  const ab = new THREE.Mesh(g, geceli(vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), 'anit', { k: 0.9 })); ab.name = 'ataturk-bridge'; ab.castShadow = ab.receiveShadow = true; scene.add(ab); M.__ataturk = ab; kopruYolu(yolP, yolC);
  stats.tris += pos.length / 9;
}

// ---------- yer adları (tür: 0 yapı, 1 semt, 2 ayrıntı: yalnız yakından ve öbürlerinden sonra) ----------
const arayuz = arayuzKur(M, $('bar')), labels = [], labBox = document.createElement('div'); labBox.id = 'labels'; document.body.appendChild(labBox);
fetch('./data/labels.json' + DV).then((r) => r.json()).then((L) => {
  for (const [name, x, z, tip] of L) { const area = tip === 1, el = document.createElement('div'); el.className = 'lab' + (area ? ' area' : ''); el.textContent = name; labBox.appendChild(el); labels.push({ el, area, yakin: tip === 2, p: new THREE.Vector3(x, Math.max(0, ground(x, z)) + (area ? 20 : 48), z), w: name.length * 6.6 + 14, on: false }); }
  M.__labels = labels; M.__dirty = true; arayuz.yerler(L);
}).catch(() => {});
const lv = new THREE.Vector3();
const drawLabels = () => {
  const W = innerWidth, H = innerHeight, placed = [], cand = [];
  for (const l of labels) {
    lv.copy(l.p).project(camera); const d = camera.position.distanceTo(l.p);
    const ok = lv.z < 1 && lv.z > -1 && Math.abs(lv.x) < 1.05 && Math.abs(lv.y) < 1.05 && (l.sec ? d < 9000 : l.area ? d > 1500 && d < 14000 : d < (l.yakin ? 1300 : PHONE ? 4200 : 6500));
    if (ok) cand.push([l.sec ? 0 : d * (l.area ? 0.5 : l.yakin ? 1.5 : 1), l, (lv.x * 0.5 + 0.5) * W, (-lv.y * 0.5 + 0.5) * H]); else if (l.on) { l.on = false; l.el.style.display = 'none'; }
  }
  cand.sort((a, b) => a[0] - b[0]);
  for (const [, l, x, y0] of cand) {
    const y = l.sec ? Math.max(y0, 78) : y0, hit = y < 52 || placed.some((q) => Math.abs(q[0] - x) < (q[2] + l.w) / 2 + 4 && Math.abs(q[1] - y) < 20);
    if (hit) { if (l.on) { l.on = false; l.el.style.display = 'none'; } continue; }
    placed.push([x, y, l.w]); if (!l.on) { l.on = true; l.el.style.display = 'block'; }
    l.el.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
};

// ---------- yere uçma: yer listesinden seçilen yere kamera yay çizerek gider; haritaya dokununca durur ----------
let ucus = null;
M.__git = (y, sure) => {
  const g = Math.max(0, ground(y.x, y.z)), k = innerWidth < innerHeight ? 1.25 : 1, e = Math.max(y.yuk, 16) * Math.PI / 180, a = y.yon * Math.PI / 180, d = y.uz * k, t1 = new THREE.Vector3(y.x, g, y.z);
  const p1 = new THREE.Vector3(y.x + Math.sin(a) * Math.cos(e) * d, g + Math.sin(e) * d + 12, y.z - Math.cos(a) * Math.cos(e) * d), p0 = camera.position.clone(), t0 = controls.target.clone(), yol = p0.distanceTo(p1);
  for (const l of labels) { l.sec = l.el.textContent === y.ad; l.el.classList.toggle('sec', l.sec); }
  ucus = { p0, p1, t0, t1, yay: Math.min(1600, yol * 0.16), b: performance.now(), s: sure ?? Math.min(3200, 900 + yol * 0.45) };
};
const ucusAdim = (now) => {
  const u = ucus, t = Math.min(1, (now - u.b) / u.s), k = t * t * t * (t * (6 * t - 15) + 10);
  camera.position.lerpVectors(u.p0, u.p1, k); camera.position.y += u.yay * Math.sin(Math.PI * k); controls.target.lerpVectors(u.t0, u.t1, k); if (t >= 1) ucus = null; M.__dirty = true; shadowSoon(120);
};
for (const ev of ['pointerdown', 'wheel']) renderer.domElement.addEventListener(ev, () => { ucus = null; }, { passive: true });

// ---------- döngü: yalnız bir şey değişince çiz ----------
controls.addEventListener('change', () => { M.__dirty = true; shadowSoon(); });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); M.__dirty = true; });
let lastSched = 0, frames = 0, sonCiz = 0, dokundu = false; controls.addEventListener('start', () => { dokundu = true; });
function loop(now) {
  requestAnimationFrame(loop);
  if (ucus) ucusAdim(now);
  controls.update();
  const t = controls.target, g = ground(t.x, t.z); if (Math.abs(t.y - Math.max(0, g)) > 0.5) t.y += (Math.max(0, g) - t.y) * 0.2;
  const minY = Math.max(0, ground(camera.position.x, camera.position.z)) + 25; if (camera.position.y < minY) camera.position.y = minY;
  if (shT && now > shT) { shT = 0; shadowFit(); }
  if (now - lastSched > 250) { lastSched = now; schedule(); lmPump(); yapiPump(); for (const L of lmTiles) { const v = L.far ? Math.hypot(L.x - camera.position.x, L.z - camera.position.z, camera.position.y) < L.far : Math.hypot(L.x - camera.position.x, L.z - camera.position.z) < LM_FAR + camera.position.y; if (L.mesh.visible !== v) { L.mesh.visible = v; M.__dirty = true; } } for (const L of roads2) { const v = Math.hypot(L.x - camera.position.x, L.z - camera.position.z, camera.position.y) < ROAD_FAR + 1400; if (L.mesh.visible !== v) { L.mesh.visible = v; M.__dirty = true; } } treeLod(camera.position.distanceTo(t) < 4200); }
  if (!M.__dirty) return;
  if (!M.__first && !dokundu && sonCiz && now - sonCiz < 450) return; sonCiz = now;       // açılışta her gelen parça için yeniden çizilmez (yükleme hızlansın); dokununca hemen çizilir
  M.__dirty = false; sky.position.copy(camera.position); sky.updateMatrix(); if (M.__seaU) M.__seaU.uTime.value = (now / 1000) % 3600; renderer.render(scene, camera); drawLabels(); M.__frames = ++frames;
}
Object.assign(M, { __scene: scene, __camera: camera, __controls: controls, __renderer: renderer, __ground: ground, __su: su, __meta: meta, __chunks: chunks });
requestAnimationFrame(loop);

// ---------- hata bildir ----------
import('./notes.js?v=20261224e').then((n) => n.installNotes(M, $('bar'))).catch((e) => console.warn('notes', e));
