// Yaşayan dünya: sokak üstünden geçen küçük kuş sürüleri (karga, sığırcık), dökülen sonbahar yaprakları,
// yağmurda yere düşen damlaların sıçraması ve gökyüzünde iz bırakarak geçen yolcu uçağı.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Ground } from './ground';
import { daylit } from './night';

const paint = (g: THREE.BufferGeometry, hex: string) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.deleteAttribute('normal'); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };

// ---------- küçük kuş sürüleri ----------
interface Flock { st: 0 | 1; t: number; dur: number; a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; big: boolean }
/** bir ağaçtan ya da çatıdan kalkıp sokağın üstünden karşıya geçen sürüler; kuşlar kanat çırpar, sürü dalgalanır */
export class BirdFlocks {
  readonly mesh: THREE.InstancedMesh; private uTime = { value: 0 };
  private flocks: Flock[] = []; private birds: { ox: number; oy: number; oz: number; ph: number }[] = []; private per: number;
  /** bir sürü havalandı (ses için): uzaklık, karga mı */
  onLaunch: ((dist: number, crow: boolean) => void) | null = null;
  constructor(private G: Ground, count: number, nFlocks = 3) {
    const wing = (s: number) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0.03 * s, 0, 0.07, 0.24 * s, 0, 0.03, 0.03 * s, 0, -0.07, 0.24 * s, 0, 0.03, 0.42 * s, 0, -0.05, 0.03 * s, 0, -0.07], 3)); return paint(g, '#1b1b1d'); };
    const geo = mergeGeometries([paint(new THREE.SphereGeometry(1, 5, 4).scale(0.045, 0.045, 0.13), '#222224'), paint(new THREE.ConeGeometry(0.035, 0.12, 4).rotateX(-Math.PI / 2).translate(0, 0, -0.17), '#1a1a1c'), wing(1), wing(-1)])!;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true, roughness: 0.75 });
    mat.onBeforeCompile = (sh) => { sh.uniforms.uTime = this.uTime; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float fl = sin(uTime * 13.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3);\n transformed.y += abs(position.x) * fl * 0.75;\n#endif'); };
    this.mesh = new THREE.InstancedMesh(geo, mat, count); this.mesh.count = 0; this.mesh.frustumCulled = false;
    this.per = Math.floor(count / nFlocks);
    for (let f = 0; f < nFlocks; f++) this.flocks.push({ st: 0, t: 2 + f * 5 + Math.random() * 6, dur: 10, a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), big: f % 2 === 0 });
    for (let i = 0; i < count; i++) this.birds.push({ ox: (Math.random() - 0.5) * 2, oy: (Math.random() - 0.5) * 2, oz: Math.random() * 2 - 1, ph: Math.random() * 6.28 });
  }
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private T = new THREE.Vector3(); private S = new THREE.Vector3();
  update(dt: number, t: number, car: { x: number; z: number; fwd: [number, number] }, night: number, rain: number) {
    this.uTime.value = t; let n = 0;
    const [fx, fz] = car.fwd, rx = fz, rz = -fx;
    this.flocks.forEach((f, fi) => {
      f.t -= dt;
      if (f.st === 0) {
        if (f.t > 0 || night > 0.55 || rain > 0.5) return;
        // arabanın önünden, bir yandan öbür yana
        const side = Math.random() < 0.5 ? -1 : 1, d0 = 15 + Math.random() * 80, d1 = 30 + Math.random() * 110, l0 = 28 + Math.random() * 45, l1 = 30 + Math.random() * 60;
        f.a.set(car.x + fx * d0 + rx * side * l0, 0, car.z + fz * d0 + rz * side * l0); f.b.set(car.x + fx * d1 - rx * side * l1, 0, car.z + fz * d1 - rz * side * l1);
        f.a.y = this.G.H(f.a.x, f.a.z) + 7 + Math.random() * 9; f.b.y = this.G.H(f.b.x, f.b.z) + 8 + Math.random() * 12;
        f.c.copy(f.a).lerp(f.b, 0.4 + Math.random() * 0.2); f.c.y = Math.max(f.a.y, f.b.y) + 5 + Math.random() * 12; f.c.x += (Math.random() - 0.5) * 30; f.c.z += (Math.random() - 0.5) * 30;
        f.dur = f.a.distanceTo(f.b) / (f.big ? 9 : 12) + 2; f.t = f.dur; f.st = 1;
        this.onLaunch?.(Math.hypot(f.a.x - car.x, f.a.z - car.z), f.big);
        return;
      }
      if (f.t <= 0) { f.st = 0; f.t = 6 + Math.random() * 16; return; }
      const u0 = 1 - f.t / f.dur, spread = f.big ? 3.2 : 2.2, sc = f.big ? 1.35 : 0.8;
      for (let k = 0; k < this.per; k++) {
        const b = this.birds[fi * this.per + k], u = Math.min(1, Math.max(0, u0 - 0.035 * (b.oz + 1))), w = 1 - u; // arkadakiler gecikmeli: sürü uzar
        this.P.set(w * w * f.a.x + 2 * w * u * f.c.x + u * u * f.b.x, w * w * f.a.y + 2 * w * u * f.c.y + u * u * f.b.y, w * w * f.a.z + 2 * w * u * f.c.z + u * u * f.b.z);
        this.T.set(2 * w * (f.c.x - f.a.x) + 2 * u * (f.b.x - f.c.x), 2 * w * (f.c.y - f.a.y) + 2 * u * (f.b.y - f.c.y), 2 * w * (f.c.z - f.a.z) + 2 * u * (f.b.z - f.c.z));
        const open = Math.min(1, u * 6, (1 - u) * 6), wob = Math.sin(t * 1.3 + b.ph) * 0.6;
        this.P.x += (b.ox * spread + wob) * open; this.P.y += (b.oy * spread * 0.5 + Math.sin(t * 2.1 + b.ph * 1.7) * 0.35) * open; this.P.z += (b.oz * spread + Math.cos(t * 1.1 + b.ph) * 0.6) * open;
        if (u <= 0 || u >= 1) continue;
        this.e.set(-Math.atan2(this.T.y, Math.hypot(this.T.x, this.T.z)), Math.atan2(this.T.x, this.T.z), Math.sin(t * 1.7 + b.ph) * 0.25, 'YXZ'); this.q.setFromEuler(this.e);
        this.M.compose(this.P, this.q, this.S.setScalar(sc)); this.mesh.setMatrixAt(n++, this.M);
      }
    });
    this.mesh.count = n; if (n) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------- dökülen yapraklar ----------
/** rüzgârla savrulup yere inen sonbahar yaprakları: arabanın çevresinde, ağaçların olduğu yerde belirir; yerde bir süre sürüklenir */
export class Leaves {
  readonly mesh: THREE.InstancedMesh; private L: { x: number; y: number; z: number; g: number; vx: number; vz: number; ph: number; sp: number; life: number; k: number }[] = [];
  /** yakında ağaç var mı (yoksa yaprak dökülmez) */
  hasTree: ((x: number, z: number) => boolean) | null = null;
  /** top: yerin (ya da üstünde olunan güvertenin) yüksekliği */
  constructor(private top: (x: number, z: number) => number, count: number) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.07, 0, 0, 0, 0, 0.045, 0.07, 0, 0, -0.07, 0, 0, 0.07, 0, 0, 0, 0, -0.045], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 }), count); this.mesh.count = 0; this.mesh.frustumCulled = false;
    const C = ['#b9862c', '#a55f24', '#c9a23a', '#8a4a20', '#7d8a34', '#d0b050'].map((h) => new THREE.Color(h));
    for (let i = 0; i < count; i++) { this.L.push({ x: 0, y: -99, z: 0, g: 0, vx: 0, vz: 0, ph: Math.random() * 6.28, sp: 2 + Math.random() * 4, life: Math.random() * 3, k: 0 }); this.mesh.setColorAt(i, C[i % C.length]); }
  }
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1);
  /** wind: rüzgâr şiddeti (0-1), wx, wz: yönü */
  update(dt: number, t: number, cam: THREE.Vector3, car: { x: number; z: number; fwd: [number, number]; speed: number }, wind: number, wx: number, wz: number, day = 1) {
    let n = 0; const gust = 0.5 + 0.5 * Math.sin(t * 0.37) * Math.sin(t * 0.13 + 1.7), w = (0.6 + 2.6 * wind) * (0.4 + gust);
    for (const l of this.L) {
      l.life -= dt;
      if (l.life <= 0 || Math.abs(l.x - car.x) > 60 || Math.abs(l.z - car.z) > 60) { // yeni yaprak: çoğu ilerideki bir ağacın altında, havada
        const a = Math.random() * 6.28, r = 6 + Math.random() * 40, x = car.x + car.fwd[0] * 18 + Math.cos(a) * r, z = car.z + car.fwd[1] * 18 + Math.sin(a) * r;
        if (this.hasTree && !this.hasTree(x, z)) { l.life = 0.3 + Math.random(); l.y = -99; continue; }
        l.x = x; l.z = z; l.g = this.top(x, z) + 0.03; l.y = l.g + 2.5 + Math.random() * 5; l.life = 9 + Math.random() * 9; l.vx = l.vz = 0; l.k = 0;
      }
      if (l.y < -50) continue;
      const air = l.y > l.g + 0.02;
      if (air) { // süzülerek iner: sağa sola salınır, döner
        l.y = Math.max(l.g, l.y - (0.55 + 0.25 * Math.sin(t * 2 + l.ph)) * dt); l.x += (wx * w + Math.sin(t * 1.6 + l.ph) * 0.5) * dt; l.z += (wz * w + Math.cos(t * 1.3 + l.ph) * 0.5) * dt;
        this.e.set(t * l.sp * 0.5 + l.ph, t * l.sp * 0.3, Math.sin(t * 2 + l.ph) * 0.9);
        if (l.y <= l.g + 0.02) l.g = this.top(l.x, l.z) + 0.03;
      } else { // yerde: rüzgârın esintisiyle ve geçen arabanın ardından sürüklenir
        const dx = l.x - car.x, dz = l.z - car.z, d2 = dx * dx + dz * dz;
        if (d2 < 16 && car.speed > 6) { const k = (car.speed / 25) * (1 - d2 / 16); l.vx += (car.fwd[0] * 5 + dx * 0.8) * k * dt * 6; l.vz += (car.fwd[1] * 5 + dz * 0.8) * k * dt * 6; l.k = 1; }
        const push = Math.max(0, gust - 0.55) * wind * 6; l.vx += wx * push * dt; l.vz += wz * push * dt; l.vx *= 1 - Math.min(1, dt * 2.2); l.vz *= 1 - Math.min(1, dt * 2.2);
        const v = Math.hypot(l.vx, l.vz); if (v > 0.05) { l.x += l.vx * dt; l.z += l.vz * dt; l.g = this.top(l.x, l.z) + 0.03; l.ph += v * dt * 4; }
        l.y = l.g + (v > 0.6 ? Math.abs(Math.sin(l.ph * 2)) * 0.12 * Math.min(1, v) : 0);
        this.e.set(v > 0.6 ? l.ph * 2 : 0.05, l.ph, 0);
      }
      { const d2 = (l.x - cam.x) ** 2 + (l.z - cam.z) ** 2; if (d2 > 55 * 55 || d2 + (l.y - cam.y) ** 2 < 20) continue; } /* 4,5 m'den yakın yaprak çizilmez: ekranda sarı baklava gibi belirip kayboluyordu */ // kameranın burnunda kocaman görünmesin
      this.q.setFromEuler(this.e); this.P.set(l.x, l.y, l.z); this.M.compose(this.P, this.q, this.S.setScalar(Math.min(1, l.life * 2)));
      this.mesh.setMatrixAt(n, this.M); n++;
    }
    this.mesh.count = n; if (n) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------- yağmur damlalarının sıçraması ----------
/** yere düşen damlalar: kameranın önündeki zeminde açılıp sönen halkalar */
export class Splashes {
  readonly mesh: THREE.InstancedMesh; private S: { x: number; y: number; z: number; t: number }[] = []; private uT: THREE.InstancedBufferAttribute;
  /** top: yerin (ya da köprü güvertesinin) yüksekliği */
  constructor(private top: (x: number, z: number) => number, count: number) {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.uT = new THREE.InstancedBufferAttribute(new Float32Array(count), 1); this.uT.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aT', this.uT);
    const m = daylit(new THREE.MeshBasicMaterial({ color: 0xc8d4e0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), 0.2);
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aT; varying float vT; varying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vT = aT; vQ = position.xz * 2.0; transformed.xz *= 0.05 + aT * 0.17;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT; varying vec2 vQ;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\n { float r = length(vQ); gl_FragColor.a = (smoothstep(0.55, 0.8, r) * (1.0 - smoothstep(0.85, 1.0, r)) + (1.0 - smoothstep(0.0, 0.3, r)) * (1.0 - vT) * 0.8) * (1.0 - vT) * 0.3; }');
    };
    this.mesh = new THREE.InstancedMesh(g, m, count); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
    for (let i = 0; i < count; i++) this.S.push({ x: 0, y: 0, z: 0, t: Math.random() });
  }
  private M = new THREE.Matrix4();
  update(dt: number, cam: THREE.Vector3, fwd: [number, number], rain: number) {
    this.mesh.visible = rain > 0.08; if (!this.mesh.visible) return;
    const act = Math.floor(this.S.length * Math.min(1, rain)); let n = 0; const a = this.uT.array as Float32Array;
    for (let i = 0; i < act; i++) {
      const s = this.S[i]; s.t += dt * 3.2;
      if (s.t >= 1) { const d = 2 + Math.pow(Math.random(), 1.6) * 26, l = (Math.random() - 0.5) * (6 + d * 1.1); s.x = cam.x + fwd[0] * d + fwd[1] * l; s.z = cam.z + fwd[1] * d - fwd[0] * l; s.y = this.top(s.x, s.z) + 0.03; s.t = 0; }
      this.M.makeTranslation(s.x, s.y, s.z); this.mesh.setMatrixAt(n, this.M); a[n] = s.t; n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; this.uT.needsUpdate = true;
  }
}

// ---------- gökyüzünde uçak ----------
/** yüksekten geçen yolcu uçağı: arkasında beyaz iz, gece yanıp sönen ışıklar */
export class Airliner {
  readonly group = new THREE.Group(); private body: THREE.Mesh; private trail: THREE.Mesh; private light: THREE.Mesh; private t = 20; private dir = new THREE.Vector3(1, 0, 0); private on = false; private tm = 0;
  constructor() {
    const g = mergeGeometries([new THREE.CylinderGeometry(2.6, 2.6, 46, 8).rotateX(Math.PI / 2), new THREE.BoxGeometry(46, 0.8, 7).translate(0, -0.5, 2), new THREE.BoxGeometry(16, 0.6, 4).translate(0, 0.5, -21), new THREE.BoxGeometry(0.6, 8, 5).translate(0, 4, -21)])!;
    this.body = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xe9edf2, fog: false }));
    const tg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5); // z: 0 (uçak) → -1 (izin sonu)
    const tm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uA: { value: 1 } },
      vertexShader: 'varying vec2 vP; void main(){ vP = vec2(position.x, -position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uA; varying vec2 vP; void main(){ float w = 1.0 - smoothstep(0.1 + vP.y * 0.3, 0.5, abs(vP.x)); gl_FragColor = vec4(vec3(1.0), w * (1.0 - vP.y) * smoothstep(0.0, 0.03, vP.y) * 0.6 * uA); }' });
    tm.userData.sahne = 1; this.trail = new THREE.Mesh(tg, tm); this.trail.scale.set(26, 1, 2600);
    this.light = new THREE.Mesh(new THREE.SphereGeometry(7, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false }));
    this.group.add(this.body, this.trail, this.light); this.group.visible = false;
    for (const m of [this.body, this.trail, this.light]) { m.frustumCulled = false; m.renderOrder = -5; }
  }
  update(dt: number, cam: THREE.Vector3, night: number, cover: number) {
    this.t -= dt; this.tm += dt;
    if (!this.on) {
      if (this.t > 0) return;
      const a = Math.random() * 6.28, side = a + Math.PI / 2 + (Math.random() - 0.5); this.dir.set(Math.cos(a), 0, Math.sin(a));
      const off = 900 + Math.random() * 2200; this.group.position.set(cam.x - this.dir.x * 4200 + Math.cos(side) * off, 2300 + Math.random() * 900, cam.z - this.dir.z * 4200 + Math.sin(side) * off);
      this.group.rotation.y = Math.atan2(this.dir.x, this.dir.z); this.on = true; this.t = 46;
    }
    this.group.position.addScaledVector(this.dir, 190 * dt);
    this.group.visible = cover < 0.6;
    (this.trail.material as THREE.ShaderMaterial).uniforms.uA.value = (1 - night) * Math.min(1, (46 - this.t) / 6);
    this.body.visible = night < 0.6; this.light.visible = night > 0.3 && this.tm % 1.2 < 0.25;
    if (this.t <= 0) { this.on = false; this.group.visible = false; this.t = 50 + Math.random() * 110; }
  }
}

// ---------- bayrak direkleri ----------
/** anıtların yanında dalgalanan bayraklar. Konumlar: [x, y, z, yaw]; time: rüzgâr saati (ağaçlarla ortak) */
export function flagPoles(spots: number[][], time: { value: number }) {
  const grp = new THREE.Group(); if (!spots.length) return grp;
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 256; const g = cv.getContext('2d')!;
  g.fillStyle = '#e30a17'; g.fillRect(0, 0, 384, 256); g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 64, 0, 6.2832); g.fill();
  g.fillStyle = '#e30a17'; g.beginPath(); g.arc(144, 128, 51.2, 0, 6.2832); g.fill(); g.fillStyle = '#fff'; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5 + Math.PI / 10 * 3, r = i % 2 ? 12.2 : 32; g.lineTo(197 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fill();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const poles: THREE.BufferGeometry[] = [], flags: THREE.BufferGeometry[] = [];
  for (const [x, y, z, yaw] of spots) {
    poles.push(new THREE.CylinderGeometry(0.05, 0.08, 10, 6).translate(x, y + 5, z), new THREE.SphereGeometry(0.11, 6, 5).translate(x, y + 10.05, z));
    flags.push(new THREE.PlaneGeometry(2.7, 1.8, 12, 4).translate(1.35, 0, 0).rotateY(yaw).translate(x, y + 9, z));
  }
  const pm = new THREE.Mesh(mergeGeometries(poles)!, new THREE.MeshStandardMaterial({ color: 0xb9bcc0, roughness: 0.34, metalness: 0.75 })); pm.castShadow = true; grp.add(pm);
  const fm = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.82 });
  fm.onBeforeCompile = (sh) => { sh.uniforms.uTime = time; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n { float k = uv.x, ph = uTime * 4.2 - k * 7.0 + position.x * 0.3; transformed += normal * sin(ph) * 0.16 * k; transformed.y += (sin(ph * 0.7 + 1.0) * 0.06 - 0.12 * k) * k; }'); };
  const f = new THREE.Mesh(mergeGeometries(flags)!, fm); f.castShadow = true; grp.add(f);
  return grp;
}
