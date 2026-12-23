// Pist dekoru: seyirci martılar ve kediler, tribünler, bayraklar, flamalar, ampul dizileri, lambalar, viraj okları, tabelalar, dev nazar ve simit.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Track, Textures } from './track';
import type { World } from './world/world';
import { F_BRIDGE, F_TUNNEL, F_SPIRAL } from './trackpath';
import { toon } from './characters';
import { TRAM, inTram } from './street';
import { critterGeos } from './critters';
import { NEW, lam, lamVC, own, paint, chunk } from './look';
import { bakeParts, signBoard } from './track';
import { lampPostGeo, lampMat, simitGeo } from './models';

const up = new THREE.Vector3(0, 1, 0);

export class Props {
  private crowdMats: THREE.Material[] = [];
  private uTime = { value: 0 }; readonly uPlayer = { value: new THREE.Vector3(1e5, 0, 1e5) };
  private bulbs: THREE.InstancedMesh | null = null;
  private flags: THREE.Mesh[] = [];
  constructor(private scene: THREE.Scene, private track: Track, private world: World, private tex: Textures, private mobile: boolean) {
    this.lamps();
    this.crowds();
    this.strings();
    this.chevrons();
    this.boards();
    this.flagsAndIcons();
  }

  /** pist kenarında (d>0 sağ) zemin noktası */
  private side(i: number, d: number) {
    const T = this.track.T; const x = T.x[i] - T.tz[i] * d, z = T.z[i] + T.tx[i] * d;
    return new THREE.Vector3(x, this.world.hAt(x, z), z);
  }

  /** yeni tarz: dökme demir çift fener, çiçek sepetleri üstünde */
  private ironLamps() {
    const T = this.track.T, at: THREE.Matrix4[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
    for (let i = 8, k = 0; i < T.n; i += 26, k++) { if (T.flags[i] & F_TUNNEL) continue; let sd = (i / 26) % 2 < 1 ? 1 : -1; const br = T.flags[i] & F_BRIDGE; if (sd === TRAM.side && inTram(i)) sd = -sd; const d = sd * (T.w[i] / 2 + (br ? 1.9 : 2.7)), p = br ? this.track.point(i * (this.track.L / T.n), d).setY(T.y[i] + T.bank[i] * d + 0.2) : this.side(i, d); e.set(Math.sin(k * 5.1) * 0.05, -Math.atan2(T.tz[i], T.tx[i]) + Math.PI / 2 * 0, Math.cos(k * 3.7) * 0.05); at.push(m.compose(p, q.setFromEuler(e), one).clone()); }
    const im = new THREE.InstancedMesh(lampPostGeo(), lampMat(), at.length), gl = new THREE.InstancedMesh(mergeGeometries([-1, 1].map((s) => new THREE.SphereGeometry(0.23, 9, 7).translate(0, 4.35, s)))!, new THREE.MeshBasicMaterial({ color: 0xffdc96 }), at.length); at.forEach((x, k) => { im.setMatrixAt(k, x); gl.setMatrixAt(k, x); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = gl.frustumCulled = false; this.scene.add(im, gl);
  }
  private lamps() {
    if (NEW) return this.ironLamps();
    const T = this.track.T, poles: THREE.Matrix4[] = [], heads: THREE.Matrix4[] = [], m = new THREE.Matrix4();
    for (let i = 8; i < T.n; i += 26) {
      if (T.flags[i] & F_TUNNEL) continue;
      let sd = (i / 26) % 2 < 1 ? 1 : -1; const br = T.flags[i] & F_BRIDGE; if (sd === TRAM.side && inTram(i)) sd = -sd;
      const d = sd * (T.w[i] / 2 + (br ? 1.4 : 2.6));
      const p = br ? this.track.point(i * (this.track.L / T.n), d).setY(T.y[i] + T.bank[i] * d + 1.0) : this.side(i, d);
      m.compose(p.clone().add(new THREE.Vector3(0, 3, 0)), new THREE.Quaternion(), new THREE.Vector3(1, 6, 1)); poles.push(m.clone());
      m.compose(p.clone().add(new THREE.Vector3(0, 6.2, 0)), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); heads.push(m.clone());
    }
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.15, 1, 6), new THREE.MeshLambertMaterial({ color: 0x2f6b4a }), poles.length);
    poles.forEach((mm, k) => pole.setMatrixAt(k, mm)); this.scene.add(pole);
    const hg = new THREE.SphereGeometry(0.42, 10, 8);
    const head = new THREE.InstancedMesh(hg, new THREE.MeshBasicMaterial({ color: 0xffe6a8 }), heads.length);
    heads.forEach((mm, k) => head.setMatrixAt(k, mm)); this.scene.add(head);
  }

  private crowdMaterial(color: number) {
    const m = new THREE.MeshLambertMaterial({ color });
    const cheerFx = (sh: { uniforms: Record<string, THREE.IUniform>; vertexShader: string }) => {
      sh.uniforms.uTime = this.uTime; sh.uniforms.uPlayer = this.uPlayer;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec3 uPlayer;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3].x * 0.71 + instanceMatrix[3].z * 1.31;\nfloat cheer = 1.0 - smoothstep(10.0, 34.0, distance(instanceMatrix[3].xz, uPlayer.xz));\ntransformed.y += abs(sin(uTime * (5.5 + cheer * 4.0) + ph)) * (0.22 + cheer * 0.55);\ntransformed.x += sin(uTime * 3.0 + ph) * 0.04;');
    };
    if (NEW) paint(m, { det: 'fur', scale: 0.8, mean: 0.5, amt: 0.6, obj: true, rim: 0.5 }, cheerFx as never); else m.onBeforeCompile = cheerFx as never;
    this.crowdMats.push(m); return m;
  }

  private crowds() {
    const T = this.track.T, L = this.track.L;
    // seyirci geometrileri (≈1 m)
    const { gull, beak, wing, gullEyes, cat, catWhite, catEyes } = critterGeos();
    const spots: { p: THREE.Vector3; yaw: number; kind: number }[] = [];
    const facing = (p: THREE.Vector3, i: number) => Math.atan2(T.z[i] - p.z, T.x[i] - p.x);
    // tribünler: start düzlüğünde (deniz tarafı) ve sıçrama inişinde
    const stands: [number, number, number][] = [[1255, 60, 1], [20, 60, 1], [770, 40, -1], [1205, 25, 1]];
    const standGeo: THREE.BufferGeometry[] = [];
    for (const [s0, len, sd] of stands) {
      for (let s = s0; s < s0 + len; s += 1.4) {
        const i = this.track.idxOf(s % L);
        for (let row = 0; row < 3; row++) {
          const d = sd * (T.w[i] / 2 + 3.2 + row * 1.5), p = this.side(i, d); p.y += 0.6 + row * 0.9;
          spots.push({ p, yaw: facing(p, i), kind: (Math.floor(s * 3) + row) % 3 });
        }
      }
      // tribün basamakları
      for (let row = 0; row < 3; row++) {
        const i0 = this.track.idxOf(s0 % L), i1 = this.track.idxOf((s0 + len) % L);
        const a = this.side(i0, sd * (T.w[i0] / 2 + 3.2 + row * 1.5)), b = this.side(i1, sd * (T.w[i1] / 2 + 3.2 + row * 1.5));
        const mid = a.clone().add(b).multiplyScalar(0.5), L2 = a.distanceTo(b);
        const g = new THREE.BoxGeometry(L2, 0.6 + row * 0.9 + 1.5, 1.5); g.translate(0, (0.6 + row * 0.9) / 2 - 0.75, 0);
        g.rotateY(-Math.atan2(b.z - a.z, b.x - a.x)); g.translate(mid.x, mid.y, mid.z); standGeo.push(g);
      }
    }
    // kule meydanı ve pist boyunca küçük gruplar
    const tw = T.tower;
    for (let k = 0; k < (this.mobile ? 50 : 90); k++) {
      const a = (k / 90) * Math.PI * 2 * 3.1, r = 36 + (k % 4) * 1.6, x = tw.x + Math.cos(a) * r, z = tw.z + Math.sin(a) * r;
      const p = new THREE.Vector3(x, this.world.hAt(x, z), z); spots.push({ p, yaw: Math.atan2(tw.z - z, tw.x - x), kind: k % 3 });
    }
    for (let i = 30; i < T.n; i += 57) {
      if (T.flags[i] & (F_BRIDGE | F_TUNNEL)) continue;
      const sd = (i / 57) % 2 < 1 ? -1 : 1; if (sd === TRAM.side && inTram(i, 10)) continue;
      for (let k = 0; k < 6; k++) { const p = this.side((i + k * 2) % T.n, sd * (T.w[i] / 2 + 3 + (k % 2) * 1.3)); spots.push({ p, yaw: facing(p, i), kind: k % 3 }); }
    }
    const kinds = [{ g: gull, c: 0xffffff }, { g: cat, c: 0xff9a3c }, { g: cat, c: 0xa7a3a0 }];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion();
    kinds.forEach((K, ki) => {
      const list = spots.filter((s) => s.kind === ki);
      const meshes = [new THREE.InstancedMesh(K.g, this.crowdMaterial(K.c), list.length)];
      if (ki === 0) { meshes.push(new THREE.InstancedMesh(beak, this.crowdMaterial(0xffb300), list.length)); meshes.push(new THREE.InstancedMesh(wing, this.crowdMaterial(0xaab6c6), list.length)); meshes.push(new THREE.InstancedMesh(gullEyes, this.crowdMaterial(0x1f1a26), list.length)); }
      else { meshes.push(new THREE.InstancedMesh(catWhite, this.crowdMaterial(0xfff6e8), list.length)); meshes.push(new THREE.InstancedMesh(catEyes, this.crowdMaterial(0x1f1a26), list.length)); }
      list.forEach((s, k) => { q.setFromAxisAngle(up, -s.yaw); m.compose(s.p, q, new THREE.Vector3(1, 1, 1)); for (const me of meshes) me.setMatrixAt(k, m); });
      for (const me of meshes) { me.castShadow = !this.mobile; this.scene.add(me); }
    });
    if (standGeo.length) { const sm = new THREE.Mesh(mergeGeometries(standGeo), NEW ? own('wood', 0.5, 0xbcd4ff) : new THREE.MeshLambertMaterial({ color: 0x3f6fd6 })); sm.castShadow = true; sm.receiveShadow = true; this.scene.add(sm); }
  }

  /** pistin üstünden geçen ampul dizileri ve flamalar */
  private strings() {
    const T = this.track.T, at = [60, 180, 300, 400, 790, 880, 980, 1080, 1240, 1300];
    const bulbs: THREE.Matrix4[] = [], tris: THREE.BufferGeometry[] = [], wires: number[] = [], posts: THREE.Matrix4[] = [], m = new THREE.Matrix4();
    const cols = [0xea5a5a, 0xf7f6ff, 0x3f6fd6, 0xf2c94c];
    at.forEach((s, n) => {
      const i = this.track.idxOf(s); if (T.flags[i] & (F_BRIDGE | F_TUNNEL)) return;
      const w = T.w[i] / 2 + 2.4, a = this.side(i, -w), b = this.side(i, w), top = Math.max(a.y, b.y) + 7.5;
      for (const p of [a, b]) { m.compose(new THREE.Vector3(p.x, (p.y + top) / 2, p.z), new THREE.Quaternion(), new THREE.Vector3(1, top - p.y, 1)); posts.push(m.clone()); }
      const bulb = n % 2 === 0;
      const K = 22;
      for (let k = 0; k <= K; k++) {
        const t = k / K, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = top - Math.sin(t * Math.PI) * 1.6;
        if (k < K) { const t2 = (k + 1) / K; wires.push(x, y, z, a.x + (b.x - a.x) * t2, top - Math.sin(t2 * Math.PI) * 1.6, a.z + (b.z - a.z) * t2); }
        if (bulb) { m.makeTranslation(x, y - 0.2, z); bulbs.push(m.clone()); }
        else if (k < K) {
          const tri = new THREE.BufferGeometry(), ax = (b.x - a.x) / K * 0.45, az = (b.z - a.z) / K * 0.45, c = new THREE.Color(cols[k % 4]);
          tri.setAttribute('position', new THREE.Float32BufferAttribute([x - ax, y, z - az, x + ax, y, z + az, x, y - 0.9, z], 3));
          tri.setAttribute('color', new THREE.Float32BufferAttribute([c.r, c.g, c.b, c.r, c.g, c.b, c.r, c.g, c.b], 3)); tris.push(tri);
        }
      }
    });
    const pm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.12, 1, 6), NEW ? lam(0x8a5230, { det: 'wood', scale: 0.8, amt: 0.6 }) : new THREE.MeshLambertMaterial({ color: 0x2c3566 }), posts.length);
    posts.forEach((mm, k) => pm.setMatrixAt(k, mm)); this.scene.add(pm);
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
    this.scene.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x1d2550 })));
    if (tris.length) this.scene.add(new THREE.Mesh(mergeGeometries(tris), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe2a0 }), bulbs.length);
    bulbs.forEach((mm, k) => this.bulbs!.setMatrixAt(k, mm)); this.scene.add(this.bulbs);
  }

  /** keskin virajların dışında ok tabelaları */
  /** yeni tarz: ahşap direkli, sarı boyalı ok tahtaları */
  private woodArrows() {
    const T = this.track.T, at: THREE.Matrix4[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1); let last = -99;
    for (let i = 0; i < T.n; i += 3) {
      if (T.flags[i] & (F_SPIRAL | F_TUNNEL | F_BRIDGE) || i - last < 40) continue; const a = (i - 10 + T.n) % T.n, b = (i + 10) % T.n; let turn = Math.atan2(T.tz[b], T.tx[b]) - Math.atan2(T.tz[a], T.tx[a]); turn = Math.atan2(Math.sin(turn), Math.cos(turn)); if (Math.abs(turn) < 0.55) continue; last = i; const out = turn > 0 ? -1 : 1;
      for (let k = -1; k <= 1; k++) { const j = (i + k * 7 + T.n) % T.n, p = this.side(j, out * (T.w[j] / 2 + 2.1)); e.set(0, -Math.atan2(T.tz[j], T.tx[j]) + (turn > 0 ? Math.PI : 0), Math.sin(j * 1.3) * 0.08); at.push(m.compose(p, q.setFromEuler(e), one).clone()); }
    }
    const sh = new THREE.Shape(); for (const [n, [x, y]] of ([[-1.35, -0.62], [0.55, -0.62], [1.4, 0], [0.55, 0.62], [-1.35, 0.62], [-0.65, 0]] as const).entries()) n ? sh.lineTo(x, y) : sh.moveTo(x, y); const board = (k: number, d: number) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1 }); g.scale(k, k, 1); g.translate(0, 2.15, -d / 2); return g; };
    const ch = (x: number) => { const s = new THREE.Shape(); [[-0.5, -0.42], [-0.18, -0.42], [0.2, 0], [-0.18, 0.42], [-0.5, 0.42], [-0.12, 0]].forEach(([a, b], n) => (n ? s.lineTo(a, b) : s.moveTo(a, b))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: false }); g.translate(x, 2.15, -0.18); return g; };
    const g = bakeParts([[board(1.12, 0.12), 0x7a4022], [board(0.98, 0.22), 0xffb81e], [ch(-0.1), 0xc8281e], [ch(0.62), 0xc8281e], [chunk(0.24, 2.6, 0.24, 0.05, 0.03, 3).translate(-0.6, 0.9, 0), 0x9a5a34], [chunk(0.24, 2.6, 0.24, 0.05, 0.03, 4).translate(0.35, 0.9, 0), 0x9a5a34]], { ground: 0, k: 0.4 });
    const im = new THREE.InstancedMesh(g, lamVC({ det: 'wood', scale: 0.7, amt: 0.6 }), at.length); at.forEach((x, k) => im.setMatrixAt(k, x)); im.castShadow = true; this.scene.add(im);
  }
  private chevrons() {
    if (NEW) return this.woodArrows();
    const T = this.track.T, tex = this.tex.make(256, 128, (c, w, h) => {
      c.fillStyle = '#1d2550'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c94c';
      for (let k = 0; k < 3; k++) { c.beginPath(); const x = 40 + k * 70; c.moveTo(x, 20); c.lineTo(x + 40, 64); c.lineTo(x, 108); c.lineTo(x + 22, 108); c.lineTo(x + 62, 64); c.lineTo(x + 22, 20); c.fill(); }
    });
    const geos: THREE.BufferGeometry[] = [], mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    let last = -99;
    for (let i = 0; i < T.n; i += 3) {
      if (T.flags[i] & (F_SPIRAL | F_TUNNEL | F_BRIDGE) || i - last < 40) continue;
      const a = (i - 10 + T.n) % T.n, b = (i + 10) % T.n;
      let turn = Math.atan2(T.tz[b], T.tx[b]) - Math.atan2(T.tz[a], T.tx[a]); turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      if (Math.abs(turn) < 0.55) continue;
      last = i;
      const out = turn > 0 ? -1 : 1; // sağa dönüşte dış taraf sol
      for (let k = -1; k <= 1; k++) {
        const j = (i + k * 7 + T.n) % T.n, p = this.side(j, out * (T.w[j] / 2 + 1.9));
        const g = new THREE.PlaneGeometry(2.6, 1.3); g.translate(0, 1.5, 0);
        // tabela yüzü pistin yönüne baksın
        g.rotateY(-Math.atan2(T.tz[j], T.tx[j]) + (turn > 0 ? Math.PI : 0));
        g.translate(p.x, p.y, p.z); geos.push(g);
      }
    }
    if (geos.length) this.scene.add(new THREE.Mesh(mergeGeometries(geos), mat));
  }

  /** bariyer tabelaları: semt adları ve İstanbul "sponsorları" */
  private boards() {
    const T = this.track.T, words: [number, string, string, string][] = [
      [40, 'KARAKÖY', '#1d2550', '#ffffff'], [140, 'SİMİT 5₺', '#e8534a', '#ffffff'], [260, 'YÜKSEK KALDIRIM', '#3f6fd6', '#ffffff'], [420, 'GALATA', '#1d2550', '#f2c94c'],
      [800, 'ÇAY OCAĞI', '#c8662d', '#ffffff'], [900, 'ŞİŞHANE', '#3f6fd6', '#ffffff'], [1020, 'VAPUR İSKELESİ', '#1d2550', '#ffffff'], [1250, 'BOSPHORUS DRIFT', '#e8534a', '#ffffff'],
    ];
    for (const [s, text, bg, fg] of words) {
      const i = this.track.idxOf(s); if (T.flags[i] & F_BRIDGE) continue;
      for (const sd of [-1, 1]) {
        if (NEW) { // ahşap ayaklı, çerçeveli pano
          const w = text.length > 9 ? 9 : 6.5, p = this.side(i, sd * (T.w[i] / 2 + 2.3)), g = signBoard(this.tex, text, w, 1.5, bg === '#1d2550' ? '#1f3f8a' : bg, fg === '#ffffff' ? '#fff3d6' : '#ffd23a', true); const legs = new THREE.Mesh(bakeParts([-1, 1].flatMap((s) => [[chunk(0.3, 2.9, 0.3, 0.06, 0.04, s + 5).translate(s * w * 0.5, -1.0, 0), 0x9a5a34], [chunk(0.42, 0.24, 0.42, 0.05, 0.02, s + 8).translate(s * w * 0.5, 0.98, 0), 0xffc02a]] as [THREE.BufferGeometry, number][]), { k: 0.3 }), lamVC({ det: 'wood', scale: 0.7, amt: 0.6 })); legs.castShadow = true; g.add(legs);
          g.position.set(p.x, Math.max(p.y, T.y[i]) + 2.25, p.z); g.rotation.set(0, -Math.atan2(T.tz[i], T.tx[i]) + (sd > 0 ? Math.PI : 0), Math.sin(s) * 0.045); this.scene.add(g); continue;
        }
        const p = this.side(i, sd * (T.w[i] / 2 + 1.75));
        const me = new THREE.Mesh(new THREE.PlaneGeometry(text.length > 9 ? 9 : 6.5, 1.3), new THREE.MeshBasicMaterial({ map: this.tex.sign(text, bg, fg), transparent: true, side: THREE.DoubleSide }));
        me.position.set(p.x, Math.max(p.y, T.y[i]) + 1.75, p.z); me.rotation.y = -Math.atan2(T.tz[i], T.tx[i]) + (sd > 0 ? Math.PI : 0); // yazılı yüz her iki yanda da piste bakar (sağdaki tabela ters okunmasın)
        this.scene.add(me);
      }
    }
  }

  private flagsAndIcons() {
    const T = this.track.T;
    // Türk bayrakları
    const flagTex = this.tex.make(192, 128, (c, w, h) => {
      c.fillStyle = '#e30a17'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff';
      c.beginPath(); c.arc(72, 64, 32, 0, 7); c.fill(); c.fillStyle = '#e30a17'; c.beginPath(); c.arc(80, 64, 26, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 6 : 15, a = (k / 10) * Math.PI * 2 - Math.PI / 2; c.lineTo(118 + Math.cos(a) * r, 64 + Math.sin(a) * r); } c.fill();
    });
    const fm = new THREE.MeshLambertMaterial({ map: flagTex, side: THREE.DoubleSide });
    fm.onBeforeCompile = (sh) => { sh.uniforms.uTime = this.uTime; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wv = position.x / 2.4; transformed.z += sin(position.x * 2.6 - uTime * 7.0 + modelMatrix[3].x) * 0.22 * wv; transformed.y += sin(position.x * 1.7 - uTime * 5.0) * 0.06 * wv;'); };
    const poleM = lam(NEW ? 0xffe9c0 : 0xe9e8f2, { det: 'noise', scale: 0.5 });
    for (const s of [10, 25, 1290, 1310, 470, 760]) {
      const i = this.track.idxOf(s);
      for (const sd of [-1, 1]) {
        if (T.flags[i] & F_BRIDGE) continue;
        const p = this.side(i, sd * (T.w[i] / 2 + 3.5));
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 8, 6), poleM); pole.position.copy(p).add(new THREE.Vector3(0, 4, 0)); this.scene.add(pole);
        const g = new THREE.PlaneGeometry(2.4, 1.6, 8, 1); g.translate(1.2, 0, 0);
        const f = new THREE.Mesh(g, fm); f.position.copy(p).add(new THREE.Vector3(0, 7.1, 0)); f.rotation.y = -Math.atan2(-0.6, 0.8); this.scene.add(f);
      }
    }
    // dev nazar boncuğu (başlangıç kemerinin üstünde) ve dev simit (kule meydanında)
    const eye = new THREE.Group();
    for (const [r, c, z] of [[2.4, 0x2f6fb3, 0], [1.65, 0xffffff, 0.06], [1.05, 0x7ec0f0, 0.12], [0.55, 0x191e2d, 0.18]] as const) {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 32), toon(c)); d.rotation.x = Math.PI / 2; d.position.z = z; eye.add(d);
      const d2 = d.clone(); d2.position.z = -z; eye.add(d2);
    }
    const s0 = this.track.point(0, 0);
    eye.position.set(s0.x, s0.y + 10.6, s0.z); eye.rotation.y = -Math.atan2(T.tz[0], T.tx[0]) + Math.PI / 2;
    this.scene.add(eye); this.flags.push(eye as unknown as THREE.Mesh);
    if (NEW) { const tw = T.tower, s = new THREE.Mesh(simitGeo(), paint(new THREE.MeshLambertMaterial({ vertexColors: true }), { det: 'noise', scale: 2.2, obj: true, rim: 0.4 })); s.scale.setScalar(9.4); s.position.set(tw.x + 40, tw.y0 + 3.7, tw.z + 18); s.rotation.set(0.2, 0.6, 0); s.castShadow = true; this.scene.add(s); return; }
    const simit = new THREE.Mesh(new THREE.TorusGeometry(3.2, 1.25, 16, 32), toon(0xd88f45));
    const tw = T.tower; simit.position.set(tw.x + 40, tw.y0 + 3.5, tw.z + 18); simit.rotation.set(0.2, 0.6, 0); simit.castShadow = true; this.scene.add(simit);
    const sesame = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 5, 4), toon(0xfff3d6), 70), m = new THREE.Matrix4();
    for (let k = 0; k < 70; k++) { const a = (k / 70) * Math.PI * 2 * 7.3, b = (k % 9) / 9 * Math.PI - Math.PI * 0.1; m.makeTranslation(Math.cos(a) * (3.2 + Math.cos(b) * 1.25), Math.sin(b) * 1.25, Math.sin(a) * (3.2 + Math.cos(b) * 1.25)); sesame.setMatrixAt(k, m); }
    simit.add(sesame);
    void up;
  }

  update(dt: number, time: number) {
    this.uTime.value = time;
    for (const f of this.flags) if ((f as THREE.Object3D).type === 'Group') f.rotation.y += dt * 0.6;
    void this.bulbs;
  }
}
