// Çarpışma efektleri: kopan parçalar (boya rengi sac, plastik, cam kırığı), kıvılcım. İkisi de sabit boyutlu halka tampondur.
import * as THREE from 'three';
import { lightAdd } from '../world/night';

const ND = 90, NS = 140;
export class CrashFx {
  readonly group = new THREE.Group();
  private mesh: THREE.InstancedMesh; private p = new Float32Array(ND * 3); private v = new Float32Array(ND * 3); private sz = new Float32Array(ND * 3);
  private ax = new Float32Array(ND * 3); private ang = new Float32Array(ND); private spin = new Float32Array(ND); private life = new Float32Array(ND).fill(-1); private head = 0; private live = 0;
  private sp = new Float32Array(NS * 3); private sv = new Float32Array(NS * 3); private sc = new Float32Array(NS * 3); private sl = new Float32Array(NS).fill(-1); private sh = 0; private sparks: THREE.Points; private sLive = 0;
  private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(); private A = new THREE.Vector3(); private C = new THREE.Color();
  /** groundY: parçaların düşeceği zemin yüksekliği */
  constructor(private groundY: (x: number, z: number) => number) {
    { const g = new THREE.BoxGeometry(1, 1, 1, 3, 1, 3), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); q.setXYZ(i, x * (0.72 + 0.4 * Math.abs(Math.sin(z * 9.1 + 1))), q.getY(i) + Math.sin(x * 4.2) * 1.4 + Math.cos(z * 5.3 + x * 3) * 0.9, z * (0.7 + 0.42 * Math.abs(Math.cos(x * 7.7)))); } g.computeVertexNormals(); this.mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.35, side: THREE.DoubleSide }), ND); } // yırtık, bükülmüş sac parçası
    this.mesh.frustumCulled = false; this.mesh.visible = false; // parçalar gezer: sabit kutuya göre elenmesin; ortada parça yokken hiç çizilmez
    const Z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < ND; i++) { this.mesh.setMatrixAt(i, Z); this.mesh.setColorAt(i, this.C.set(0x888888)); }
    this.group.add(this.mesh);
    const cv = document.createElement('canvas'); cv.width = cv.height = 32; const c = cv.getContext('2d')!; const gr = c.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,220,150,0.8)'); gr.addColorStop(1, 'rgba(255,160,40,0)'); c.fillStyle = gr; c.fillRect(0, 0, 32, 32);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.sp, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.sc, 3));
    for (let i = 0; i < NS; i++) this.sp[i * 3 + 1] = -999;
    this.sparks = new THREE.Points(g, lightAdd(new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: 0.3, sizeAttenuation: true, transparent: true, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    this.sparks.frustumCulled = false; this.sparks.visible = false; this.sparks.renderOrder = 7; this.group.add(this.sparks);
  }
  /** tek parça: konum, hız, boyut (m), renk */
  piece(x: number, y: number, z: number, vx: number, vy: number, vz: number, sx: number, sy: number, sz: number, color: THREE.ColorRepresentation, life = 5) {
    const i = this.head; this.head = (this.head + 1) % ND; const o = i * 3;
    this.p[o] = x; this.p[o + 1] = y; this.p[o + 2] = z; this.v[o] = vx; this.v[o + 1] = vy; this.v[o + 2] = vz; this.sz[o] = sx; this.sz[o + 1] = sy; this.sz[o + 2] = sz;
    const a = Math.random() * 6.283, b = Math.random() * 2 - 1, s = Math.sqrt(1 - b * b); this.ax[o] = Math.cos(a) * s; this.ax[o + 1] = b; this.ax[o + 2] = Math.sin(a) * s;
    this.ang[i] = Math.random() * 6; this.spin[i] = 4 + Math.random() * 14; this.life[i] = life + Math.random(); this.mesh.setColorAt(i, this.C.set(color)); if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true; this.live = 1;
  }
  // büyük parçalar: tampon, jant kapağı, ayna. Havada döner, yerde sürüklenip kalır (en çok 10 tane; en eskisi kaybolur)
  private bigs: { m: THREE.Mesh; v: THREE.Vector3; w: THREE.Vector3; rest: number; h: number }[] = []; private geos: Record<string, THREE.BufferGeometry> | null = null; private mats = new Map<string, THREE.MeshStandardMaterial>();
  part(kind: 'bumper' | 'hub' | 'mirror', x: number, y: number, z: number, vx: number, vy: number, vz: number, yaw: number, color: THREE.ColorRepresentation) {
    if (!this.geos) { // tampon: üstten kavisli, kesiti kıvrık levha
      const b = new THREE.PlaneGeometry(1.66, 0.3, 20, 5), q = b.attributes.position; for (let i = 0; i < q.count; i++) { const u = q.getX(i) / 0.83, t = q.getY(i) / 0.15; q.setXYZ(i, u * 0.83, t * 0.15, 0.1 * (1 - t * t) - 0.3 * Math.pow(Math.abs(u), 3.2) + Math.sin(u * 9) * 0.012); } b.computeVertexNormals();
      this.geos = { bumper: b, hub: new THREE.LatheGeometry([[0, 0.03], [0.1, 0.026], [0.19, 0.012], [0.205, 0]].map(([a, h]) => new THREE.Vector2(a, h)), 22), mirror: new THREE.SphereGeometry(0.1, 12, 8).scale(1, 0.62, 0.6) };
    }
    const key = String(new THREE.Color(color).getHex()); let mt = this.mats.get(key); if (!mt) this.mats.set(key, (mt = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: kind === 'hub' ? 0.8 : 0.3, side: THREE.DoubleSide }))); if (this.mats.size > 30) this.mats.delete(this.mats.keys().next().value as string);
    const m = new THREE.Mesh(this.geos[kind], mt); m.position.set(x, y, z); m.rotation.set(0, yaw, 0); m.castShadow = true; this.group.add(m); this.bigs.push({ m, v: new THREE.Vector3(vx, vy, vz), w: new THREE.Vector3((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4), rest: 0, h: kind === 'bumper' ? 0.07 : 0.03 }); if (this.bigs.length > 10) this.group.remove(this.bigs.shift()!.m);
  }
  /** çarpma: (nx, nz) parçaların savrulacağı ana yön; power 0-1; paint: gövde rengi; glass: cam kırığı da saçılsın */
  burst(x: number, y: number, z: number, nx: number, nz: number, power: number, paint: THREE.ColorRepresentation, glass: boolean) {
    const n = Math.round(2 + power * 9), sp = 2 + power * 7;
    for (let i = 0; i < n; i++) {
      const a = Math.atan2(nx, nz) + (Math.random() - 0.5) * 2.2, v = sp * (0.35 + Math.random() * 0.8), kind = Math.random();
      const big = kind < 0.3;
      this.piece(x + (Math.random() - 0.5) * 0.5, y + Math.random() * 0.4, z + (Math.random() - 0.5) * 0.5, Math.sin(a) * v, 1.5 + Math.random() * (2 + power * 3), Math.cos(a) * v,
        big ? 0.16 + Math.random() * 0.2 : 0.05 + Math.random() * 0.07, big ? 0.015 : 0.03 + Math.random() * 0.04, big ? 0.1 + Math.random() * 0.14 : 0.05 + Math.random() * 0.06, big ? paint : kind < 0.65 ? 0x141517 : 0xc9cdd2);
    }
    if (glass) for (let i = 0; i < 12 + power * 10; i++) { const a = Math.atan2(nx, nz) + (Math.random() - 0.5) * 3, v = 1.5 + Math.random() * 5; this.piece(x + (Math.random() - 0.5) * 0.8, y + 0.3 + Math.random() * 0.5, z + (Math.random() - 0.5) * 0.8, Math.sin(a) * v, 1 + Math.random() * 3, Math.cos(a) * v, 0.035, 0.035, 0.035, 0xb9d6dc, 4); }
    this.spark(x, y, z, nx, nz, Math.round(6 + power * 22), 3 + power * 6);
  }
  /** kıvılcım demeti: (dx, dz) yönünde n tane */
  spark(x: number, y: number, z: number, dx: number, dz: number, n: number, speed = 5) {
    for (let k = 0; k < n; k++) {
      const i = this.sh; this.sh = (this.sh + 1) % NS; const o = i * 3, a = Math.atan2(dx, dz) + (Math.random() - 0.5) * 1.6, v = speed * (0.3 + Math.random());
      this.sp[o] = x + (Math.random() - 0.5) * 0.2; this.sp[o + 1] = y + (Math.random() - 0.5) * 0.3; this.sp[o + 2] = z + (Math.random() - 0.5) * 0.2;
      this.sv[o] = Math.sin(a) * v; this.sv[o + 1] = 0.5 + Math.random() * 3; this.sv[o + 2] = Math.cos(a) * v; this.sl[i] = 0.25 + Math.random() * 0.4;
    }
    this.sLive = 1;
  }
  update(dt: number) {
    for (const b of this.bigs) {
      if (b.rest > 1) continue; const p = b.m.position; b.v.y -= 9.81 * dt; p.addScaledVector(b.v, dt); b.m.rotation.x += b.w.x * dt; b.m.rotation.y += b.w.y * dt; b.m.rotation.z += b.w.z * dt; const g = this.groundY(p.x, p.z) + b.h;
      if (p.y < g) { p.y = g; b.v.y = b.v.y < -1.4 ? b.v.y * -0.3 : 0; const f = Math.max(0, 1 - dt * 3.4); b.v.x *= f; b.v.z *= f; b.w.multiplyScalar(Math.max(0, 1 - dt * 7)); const flat = (a: number, t: number) => a + (t - a) * Math.min(1, dt * 7), R = b.m.rotation, lie = b.m.geometry === this.geos!.bumper ? Math.PI / 2 : 0; R.x = flat(R.x, Math.round((R.x - lie) / Math.PI) * Math.PI + lie); R.z = flat(R.z, Math.round(R.z / Math.PI) * Math.PI); if (Math.hypot(b.v.x, b.v.z) < 0.08) b.rest += dt; }
    }
    this.mesh.visible = this.live > 0; this.sparks.visible = this.sLive > 0;
    if (this.live) {
      let any = 0; const Z = this.M;
      for (let i = 0; i < ND; i++) {
        if (this.life[i] < 0) continue; const o = i * 3; this.life[i] -= dt;
        if (this.life[i] < 0) { Z.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, Z); any = 1; continue; }
        any = 1; this.v[o + 1] -= 9.81 * dt; this.p[o] += this.v[o] * dt; this.p[o + 1] += this.v[o + 1] * dt; this.p[o + 2] += this.v[o + 2] * dt;
        const g = this.groundY(this.p[o], this.p[o + 2]) + 0.03;
        if (this.p[o + 1] < g) { this.p[o + 1] = g; if (this.v[o + 1] < -1.2) { this.v[o + 1] *= -0.32; this.spin[i] *= 0.6; } else { this.v[o + 1] = 0; this.spin[i] *= Math.max(0, 1 - dt * 6); } const f = Math.max(0, 1 - dt * 5); this.v[o] *= f; this.v[o + 2] *= f; }
        this.ang[i] += this.spin[i] * dt; const k = Math.min(1, this.life[i] / 0.5);
        this.q.setFromAxisAngle(this.A.set(this.ax[o], this.ax[o + 1], this.ax[o + 2]), this.ang[i]); this.P.set(this.p[o], this.p[o + 1], this.p[o + 2]); this.S.set(this.sz[o] * k, this.sz[o + 1] * k, this.sz[o + 2] * k);
        Z.compose(this.P, this.q, this.S); this.mesh.setMatrixAt(i, Z);
      }
      this.mesh.instanceMatrix.needsUpdate = true; this.live = any;
    }
    if (this.sLive) {
      let any = 0;
      for (let i = 0; i < NS; i++) {
        if (this.sl[i] < 0) continue; const o = i * 3; this.sl[i] -= dt;
        if (this.sl[i] < 0) { this.sp[o + 1] = -999; this.sc[o] = this.sc[o + 1] = this.sc[o + 2] = 0; any = 1; continue; }
        any = 1; this.sv[o + 1] -= 9.81 * dt; this.sp[o] += this.sv[o] * dt; this.sp[o + 1] += this.sv[o + 1] * dt; this.sp[o + 2] += this.sv[o + 2] * dt;
        const k = Math.min(1, this.sl[i] / 0.25); this.sc[o] = k; this.sc[o + 1] = 0.75 * k; this.sc[o + 2] = 0.35 * k;
      }
      this.sparks.geometry.attributes.position.needsUpdate = true; this.sparks.geometry.attributes.color.needsUpdate = true; this.sLive = any;
    }
  }
}
