// Uzak şehir: yakın binaların bittiği yerden ufka kadar İstanbul. İki parça:
//  · bütün binalar, bina başına tek sade kütle (yönlü dikdörtgen, kırma çatı, haritanın duvar ve çatı rengi): ekran kartı 14 köşelik tek kalıbı her bina için yerine koyar (bina başına 20 bayt)
//  · kaba arazi: haritanın tamamı 50 m'lik ağla, kenarlarında ufka doğru alçalan tepelerle
// Yakındaki ayrıntılı parçaların kapladığı yerde ikisi de çizilmez (köşe hesabında gizlenir). Gece uzaktaki pencereler ışık noktaları olarak yanar.
import * as THREE from 'three';
import { facadeUniforms } from './buildings';
import type { UzakKaro } from './buildings.worker';
import { birak } from './packed';
import { type Ground, KIND_PARK, KIND_PLAZA, KIND_WATER } from './ground';

const V = [-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, -1, 1, 1, -1, 3, -1, 1, 3, -1, 1, 3, 1, -1, 3, 1, -1, 2, 0, 1, 2, 0]; // y: 0 taban · 1 saçak (duvar) · 3 saçak (çatı) · 2 mahya
const I: number[] = []; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; I.push(i, i + 4, j + 4, i, j + 4, j); } I.push(8, 13, 9, 8, 12, 13, 10, 12, 11, 10, 13, 12, 11, 12, 8, 9, 13, 10);

export class UzakSehir {
  readonly group = new THREE.Group();
  /** x, z: oyuncunun yeri (yakın parçalar buna göre seçilir) · z: yakın binaların, w: yakın zeminin uzaklığı */
  private merkez = { value: new THREE.Vector4(0, 0, 1e6, 1e6) };
  /** haritanın sınırı (x0, z0, x1, z1): dışında ayrıntılı parça yok, oradaki tepeler ve evler yakında da çizilir */
  private sinir = { value: new THREE.Vector4() };
  private karo: { m: THREE.Mesh<THREE.InstancedBufferGeometry>; n: number; x: number; z: number; serbest: boolean }[] = []; private mat: THREE.MeshStandardMaterial;
  /** asya: haritanın doğu kenarının ötesinde Boğaz'ın karşı yakası, [z, kıyının x'i] (meta.json; aynı çizgi ve tepe biçimi tools/prep.mjs'te) */
  constructor(private G: Ground, private small: boolean, private menzil: number, private dolu: { d: Uint8Array; tex: THREE.Texture; k: THREE.Vector4; nx: number; nz: number }, private asya: [number, number][] = []) {
    this.group.name = 'uzak'; this.sinir.value.set(G.g.x0, G.g.z0, G.g.x0 + (G.g.nx - 1) * G.g.step, G.g.z0 + (G.g.nz - 1) * G.g.step); const U = { tKaro: { value: dolu.tex }, uKaro: { value: dolu.k }, uNight: facadeUniforms.uNight, uLit: facadeUniforms.uLit };
    this.mat = new THREE.MeshStandardMaterial({ roughness: 0.92, flatShading: true });
    this.mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aK; attribute vec4 aB; attribute vec4 aD; attribute vec4 aC; uniform sampler2D tKaro; uniform vec4 uKaro; varying vec3 vRnk; varying vec4 vUz;')
        .replace('#include <begin_vertex>', `float lv = position.y; vec2 hl = aB.xy * aB.xy * 0.00230681; bool mah = lv > 1.5 && lv < 2.5; vec2 q = mah ? vec2(position.x * max(hl.x - hl.y, 0.0), 0.0) : position.xz * hl; float an = aB.z * 0.012271846, ca = cos(an), sa = sin(an);
          vec3 transformed = vec3(aK.x * 0.03125 + q.x * ca - q.y * sa, aK.z * 0.01 + (lv < 0.5 ? -4.0 : aK.w * 0.01 + (mah ? aB.w * 0.05 : 0.0)), aK.y * 0.03125 + q.x * sa + q.y * ca);
          { float gz = floor(aC.a * 255.0 + 0.5); if (gz < 16.0 && texture2D(tKaro, ((modelMatrix[3].xz - 500.0) / 250.0 + vec2(mod(gz, 4.0), floor(gz / 4.0)) + 0.5 - uKaro.xy) * uKaro.zw).r > 0.5) transformed = vec3(0.0, -400.0, 0.0); } // ayrıntılısı yüklü
          vRnk = lv > 1.5 ? aC.rgb : aD.rgb * (lv < 0.5 ? 0.78 : 1.0); vUz = vec4(transformed + modelMatrix[3].xyz, lv > 1.5 ? -1.0 : aC.a);`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uLit; varying vec3 vRnk; varying vec4 vUz;')
        .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = vRnk;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (uNight > 0.01 && vUz.w > -0.01) { vec3 gn = normalize(cross(dFdx(vUz.xyz), dFdy(vUz.xyz))); // gece: pencere noktaları; uzaklaştıkça göz büyür, titremez
            vec2 u = vec2(dot(vUz.xz, normalize(vec2(-gn.z, gn.x) + 1e-5)), vUz.y), uw = fwidth(u); float um = max(uw.x, uw.y), ko = um < 1.6 ? 1.0 : um < 4.0 ? 2.5 : 6.0; vec2 ug = u / (vec2(3.4, 3.1) * ko), ui = floor(ug), uf = abs(ug - ui - 0.5);
            float ur = fract(sin(dot(mod(ui, 512.0), vec2(12.9898, 78.233)) + floor(gn.x * 7.0) * 3.7) * 43758.5453), us = smoothstep(0.42, 0.24, max(uf.x, uf.y));
            totalEmissiveRadiance += mix(vec3(1.0, 0.56, 0.23), vec3(1.0, 0.82, 0.58), fract(ur * 91.7)) * (uNight * 1.15 * us * step(ur, uLit * 0.5) * (0.5 + fract(ur * 37.3))) + vRnk * vec3(1.0, 0.62, 0.32) * 0.07 * uNight; }`);
    };
    this.mat.customProgramCacheKey = () => 'uzaksehir3';
    this.group.add(this.arazi(G));
  }
  /** karşı yakada karanın yüksekliği; denizde null */
  private karsi(x: number, z: number): number | null {
    const A = this.asya; if (A.length < 2 || z > A[0][0] || z < A[A.length - 1][0]) return null; let k = 1; while (z < A[k][0]) k++;
    const t = x - (A[k - 1][1] + ((A[k][1] - A[k - 1][1]) * (z - A[k - 1][0])) / (A[k][0] - A[k - 1][0])); return t < 8 ? null : 2 + 116 * (1 - Math.exp(-Math.max(0, t - 25) / 330)) * (0.86 + 0.14 * Math.sin(z / 310 + x / 700));
  }
  /** karşı yaka: kıyıda yalılar, yamaçta mahalle ve koruluk (veride bina yok; yalnız uzaktan görünür). Ağaç da aynı kalıpla: duvarsız, dik çatılı yeşil öbek */
  private karsiYaka(): UzakKaro[] {
    const A = this.asya; if (A.length < 2) return []; const X1 = this.sinir.value.z, T = new Map<string, number[][]>(); let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647), by = (v: number) => Math.round(Math.min(1, v) * 255), l8 = (v: number) => Math.min(255, Math.round(Math.sqrt((v * 65025) / 300)));
    const DU = [[0.52, 0.45, 0.35], [0.55, 0.5, 0.42], [0.42, 0.2, 0.12], [0.5, 0.36, 0.22], [0.58, 0.56, 0.52]], CA = [[0.36, 0.13, 0.07], [0.3, 0.11, 0.06], [0.4, 0.17, 0.09]], AG = [[0.045, 0.078, 0.028], [0.06, 0.092, 0.032], [0.034, 0.06, 0.026], [0.07, 0.085, 0.03], [0.11, 0.075, 0.03]];
    const koy = (x: number, z: number, y: number, h: number, boy: number, en: number, an: number, cati: number, d: number[], c: number[]) => { const X = Math.floor(x / 1000), Z = Math.floor(z / 1000), key = `${X}_${Z}`; let t = T.get(key); if (!t) T.set(key, (t = []));
      t.push([Math.round((x - X * 1000 - 500) * 32), Math.round((z - Z * 1000 - 500) * 32), Math.round(y * 100), Math.round(h * 100), l8(boy), l8(en), Math.round((((an % Math.PI) + Math.PI) % Math.PI) * (256 / Math.PI)) & 255, Math.min(255, Math.round(cati * 20)), by(d[0]), by(d[1]), by(d[2]), Math.floor(rnd() * 255), by(c[0]), by(c[1]), by(c[2]), 255]); }; // 255: parçası yok, hep görünür
    for (let q = 0; q < A.length - 1; q++) { const [z0, x0] = A[q], [z1, x1] = A[q + 1], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, yon = Math.sign(-tz || 1); if (z0 < -11000) break; // kıyı boyunca
      const yer = (s: number, ic: number): [number, number, number | null, number] => { const x = x0 + tx * s - tz * ic * yon, z = z0 + tz * s + tx * ic * yon; const k = x > X1 - 230 ? this.karsi(x, z) : null; return [x, z, k === null || x > X1 ? k : this.G.kindAt(x, z) === KIND_WATER ? null : this.G.H(x, z), Math.sin(x / 210 + z / 340) + Math.sin(z / 170)]; }; /* haritanın son 250 m'sinde arazi var, bina yok */ // sonuncusu: mahalle (+) mi koru (−) mu
      for (let s = 0; s < L; s += 2.4) { const kiyi = rnd() < 0.11, [x, z, y, m] = yer(s, kiyi ? 16 + rnd() * 11 : 42 + rnd() ** 1.5 * 900); if (y === null || (!kiyi && rnd() > (m + 0.9) / 1.5)) continue; const en = 8 + rnd() * 5; koy(x, z, y - 1, 7.5 + rnd() * (kiyi ? 4 : 8), en + 1 + rnd() * 7, en, Math.atan2(tz, tx) + (kiyi ? Math.PI / 2 : rnd() * 3.1), en * 0.26, DU[Math.floor(rnd() * DU.length)], CA[Math.floor(rnd() * CA.length)]); }
      for (let s = 0; s < L; s += 0.8) { const [x, z, y, m] = yer(s, 30 + rnd() ** 1.3 * 900); if (y === null || rnd() > 0.12 + 0.88 * (0.7 - m)) continue; const en = 6 + rnd() * 5; koy(x, z, y - 0.6, 0, en, en, rnd() * 3.1, en * (0.8 + rnd() * 0.35), AG[0], AG[Math.floor(rnd() ** 1.4 * AG.length)]); } }
    return [...T].map(([key, L]) => { const [X, Z] = key.split('_').map(Number), n = L.length, k = new Int16Array(n * 4), b = new Uint8Array(n * 4), d = new Uint8Array(n * 4), c = new Uint8Array(n * 4); let top = 0; L.sort(() => rnd() - 0.5); L.forEach((q, i) => { for (let j = 0; j < 4; j++) { k[i * 4 + j] = q[j]; b[i * 4 + j] = q[4 + j]; d[i * 4 + j] = q[8 + j]; c[i * 4 + j] = q[12 + j]; } top = Math.max(top, (q[2] + q[3]) / 100 + 12); }); return { x: X * 1000 + 500, z: Z * 1000 + 500, n, top, k, b, d, c }; });
  }
  /** kaba arazi: harita 50 m'lik ağ; dışında 6 km boyunca kenar yüksekliği alçalarak sürer (deniz tarafı deniz kalır) */
  private arazi(G: Ground) {
    const g = G.g, st = this.small ? 80 : 50, X1 = g.x0 + (g.nx - 1) * g.step, Z1 = g.z0 + (g.nz - 1) * g.step, eks = (a: number, b: number) => { const o: number[] = []; for (const d of [6500, 5000, 3800, 2900, 2200, 1600, 1100, 700, 400, 180]) o.push(a - d); const n = Math.round((b - a) / st); for (let i = 0; i <= n; i++) o.push(a + ((b - a) * i) / n); for (const d of [180, 400, 700, 1100, 1600, 2200, 2900, 3800, 5000, 6500]) o.push(b + d); return o; };
    const dogu = (l: number[]) => (this.asya.length ? [...l.filter((v) => v <= X1), ...(this.small ? [120, 260, 420, 580, 740, 900, 1100, 1400, 1800, 2400, 3300, 4600, 6500] : [70, 150, 230, 310, 390, 470, 550, 630, 710, 790, 870, 960, 1080, 1250, 1500, 1900, 2500, 3500, 4800, 6500]).map((d) => X1 + d)] : l); // karşı kıyının geçtiği yerde sık sütun
    const xs = dogu(eks(g.x0, X1)), zs = eks(g.z0, Z1), nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Uint8Array(nx * nz * 4), hs = (a: number, b: number) => { const r = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return r - Math.floor(r); };
    const R = { land: [0.235, 0.215, 0.185], park: [0.112, 0.148, 0.058], plaza: [0.30, 0.285, 0.26], orman: [0.075, 0.105, 0.045], su: [0.05, 0.1, 0.12] };
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = xs[i], z = zs[j], cx = Math.min(X1, Math.max(g.x0, x)), cz = Math.min(Z1, Math.max(g.z0, z)), d = Math.hypot(x - cx, z - cz), o = j * nx + i; let y: number, c: number[];
      if (d < 1) { // ağ gözünün ortalaması (tek örnek dik yamaçta sivri uç yapar)
        y = 0; let k = 0, su = 0, pk = 0, pl = 0; for (const a of [-0.33, 0, 0.33]) for (const b of [-0.33, 0, 0.33]) { y += G.H(x + a * st, z + b * st); const q = G.kindAt(cx + a * st, cz + b * st); k++; if (q === KIND_WATER) su++; else if (q === KIND_PARK) pk++; else if (q === KIND_PLAZA) pl++; } y /= k;
        const la = k - su - pk - pl; c = [0, 1, 2].map((q) => (R.land[q] * la + R.park[q] * pk + R.plaza[q] * pl + R.su[q] * su) / k); if (su > k / 2) y = Math.min(y, -2.5); y -= 1.6;
      } else if (x > X1 && z < -3900 && this.asya.length) { const h = this.karsi(x, z), s = hs(Math.floor(x / 260), Math.floor(z / 260)); y = h === null ? -6 : h - 1.6; c = h === null ? R.su : [0, 1, 2].map((q) => R.orman[q] * (1 - s * 0.45) + R.park[q] * s * 0.45);
      } else { const y0 = G.H(cx, cz), su = G.kindAt(cx, cz) === KIND_WATER, t = Math.min(1, d / 6500); y = su ? -6 : y0 * (1 - 0.35 * t) + 38 * Math.sin(x / 830 + z / 1270) * Math.sin(z / 940) * Math.min(1, d / 900) - 2; const s = hs(Math.floor(x / 700), Math.floor(z / 700)); c = su ? R.su : [0, 1, 2].map((q) => R.orman[q] * (1 - s * 0.6) + R.land[q] * s * 0.6); if (!su) y = Math.max(y, 6); }
      pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z; const v = 0.88 + 0.24 * hs(i, j); for (let q = 0; q < 3; q++) col[o * 4 + q] = Math.min(255, c[q] * v * 255); col[o * 4 + 3] = 255;
    }
    const ix = new Uint32Array((nx - 1) * (nz - 1) * 6); let k = 0; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; ix[k++] = a; ix[k++] = a + nx; ix[k++] = a + 1; ix[k++] = a + 1; ix[k++] = a + nx; ix[k++] = a + nx + 1; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 4, true)); geo.setIndex(new THREE.BufferAttribute(ix, 1)); geo.computeVertexNormals(); birak(geo);
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }); m.onBeforeCompile = (sh) => { sh.uniforms.uMrk = this.merkez; sh.uniforms.uSnr = this.sinir; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uMrk; uniform vec4 uSnr;').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y -= 90.0 * (1.0 - smoothstep(uMrk.w - 330.0, uMrk.w - 260.0, distance(position.xz, uMrk.xy))) * step(uSnr.x + 1.0, position.x) * step(position.x, uSnr.z - 1.0) * step(uSnr.y + 1.0, position.z) * step(position.z, uSnr.w - 1.0);'); }; m.customProgramCacheKey = () => 'uzakarazi2';
    const t = new THREE.Mesh(geo, m); t.matrixAutoUpdate = false; t.frustumCulled = false; t.name = 'uzakarazi'; return t;
  }
  /** işçinin hesapladığı karolar */
  kur(L: UzakKaro[]) {
    const kp = new THREE.Float32BufferAttribute(V, 3), ix = new THREE.BufferAttribute(new Uint16Array(I), 1);
    for (const [q, serbest] of [...L.map((q): [UzakKaro, boolean] => [q, false]), ...this.karsiYaka().map((q): [UzakKaro, boolean] => [q, true])]) {
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', kp); g.setIndex(ix); g.setAttribute('aK', new THREE.InstancedBufferAttribute(q.k, 4)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(q.b, 4)); g.setAttribute('aD', new THREE.InstancedBufferAttribute(q.d, 4, true)); g.setAttribute('aC', new THREE.InstancedBufferAttribute(q.c, 4, true)); g.instanceCount = 0;
      g.boundingBox = new THREE.Box3(); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, q.top / 2, 0), 740 + q.top / 2); birak(g); const m = new THREE.Mesh(g, this.mat); m.position.set(q.x, 0, q.z); m.matrixAutoUpdate = false; m.updateMatrix(); m.updateMatrixWorld(); m.receiveShadow = true; m.visible = false; this.group.add(m); this.karo.push({ m, n: q.n, x: q.x, z: q.z, serbest });
    }
  }
  /** karonun ayrıntılısı yüklenmemiş parçası var mı */
  private eksik(k: { x: number; z: number }) { const D = this.dolu, a = (k.x - 500) / 250 - D.k.x, b = (k.z - 500) / 250 - D.k.y; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = a + i, z = b + j; if (x >= 0 && z >= 0 && x < D.nx && z < D.nz && !D.d[x + z * D.nx]) return true; } return false; }
  /** zemin: ayrıntılı zeminin uzaklığı; gorus: pusun izin verdiği en uzak nokta */
  update(px: number, pz: number, zemin: number, gorus: number) {
    this.merkez.value.set(px, pz, 0, zemin); const R = Math.min(this.menzil, gorus);
    for (const k of this.karo) { const dx = Math.abs(k.x - px), dz = Math.abs(k.z - pz), en = Math.hypot(Math.max(0, dx - 500), Math.max(0, dz - 500));
      const v = en < R && (k.serbest || this.eksik(k)); k.m.visible = v; if (v) { const t = Math.max(0, en - 1700) / 4000; k.m.geometry.instanceCount = Math.max(1, Math.round(k.n * Math.max(this.small ? 0.15 : 0.26, 1 - t * (this.small ? 1.6 : 0.95)))); /* uzaktaki karoda önce büyük yapılar: küçükler zaten bir iki piksel */ } }
  }
}
