import { O } from './olcu.js';
import { F } from './fizik.js';

// Enkaz: kaza anında araba, tekerler, tahtalar ve sürücü katı cisme dönüşür (Rapier). Pistte kalır, çarpılınca yer değiştirir.
// Çizimden bağımsızdır; Node'da da çalışır. Ekip çizimi parçaların yerini buradan okur.
const TY = 0.78, TK = [0.55, 0.30, 0.55];        // araba kasası: merkez yüksekliği, yarı ölçüler
const qY = (a, o) => { o.x = 0; o.y = Math.sin(a / 2); o.z = 0; o.w = Math.cos(a / 2); return o; };
const qCarp = (a, b, o) => { const x = a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, y = a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x, z = a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w, w = a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z; o.x = x; o.y = y; o.z = z; o.w = w; return o; };
const dondur = (q, v, o) => { const { x, y, z, w } = q, tx = 2 * (y * v.z - z * v.y), ty = 2 * (z * v.x - x * v.z), tz = 2 * (x * v.y - y * v.x); o.x = v.x + w * tx + (y * tz - z * ty); o.y = v.y + w * ty + (z * tx - x * tz); o.z = v.z + w * tz + (x * ty - y * tx); return o; };

export class Enkaz {
  constructor(R, tohum = 1) {
    this.R = R; this.w = new R.World({ x: 0, y: -9.81, z: 0 }); this.w.timestep = 1 / 120; this.parca = []; this.engel = []; this.birim = {}; this.tohum = tohum * 9301 + 49297;
    const w = this.w, sabit = (c) => w.createCollider(c.setFriction(0.9).setRestitution(0.05));
    sabit(R.ColliderDesc.cuboid(400, 1, 400).setTranslation(0, -1, 0));                                                      // kum
    sabit(R.ColliderDesc.cuboid(O.SP, 1.2, (O.SPG - O.SPK) / 2).setTranslation(0, 1.2, (O.SPG + O.SPK) / 2));                  // spina
    for (const z of [O.SPK, O.SPG]) sabit(R.ColliderDesc.cylinder(2.6, O.SP).setTranslation(0, 2.6, z));                       // metaların oturduğu yarım daireler
    for (const s of [-1, 1]) sabit(R.ColliderDesc.cuboid(1, 2, (O.ZC - O.ZK) / 2).setTranslation(s * (O.YAR + 1), 2, (O.ZC + O.ZK) / 2));     // podyum duvarları
    sabit(R.ColliderDesc.cuboid(O.YAR + 2, 3, 1).setTranslation(0, 3, O.ZK - 1));                                              // carceres
    for (let i = 0; i < 24; i++) { const a = Math.PI * (i + 0.5) / 24, r = O.YAR + 1; sabit(R.ColliderDesc.cuboid(1, 2, 2.9).setTranslation(Math.cos(a) * r, 2, O.ZC + Math.sin(a) * r).setRotation(qY(Math.PI / 2 - a + Math.PI / 2, {}))); }   // Sfendon yayı
  }
  rast() { this.tohum = (this.tohum * 1103515245 + 12345) % 2147483648; return this.tohum / 2147483648; }
  cisim(tip, i, x, y, z, q, v, wv, o = {}) {
    const R = this.R, d = R.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation(q).setLinvel(v.x, v.y, v.z).setAngvel(wv).setLinearDamping(o.sonum ?? 0.05).setAngularDamping(o.donSonum ?? 0.25).setCcdEnabled(!!o.ccd);
    const body = this.w.createRigidBody(d), p = { tip, i, body, t: 0, yan: o.yan ?? 0, r: o.r ?? 0.5, buyuk: !!o.buyuk, olcu: o.olcu || null, vur: 0, vy: 0 };
    this.parca.push(p); return p;
  }
  /** Kaza yapan birim için parçaları üretir (b.kaza fizik.js'ten gelir). */
  kaza(b) {
    const R = this.R, k = b.kaza, r = () => this.rast(), sp = Math.sin(k.psi), cp = Math.cos(k.psi), f = { x: sp, y: 0, z: cp }, l = { x: cp, y: 0, z: -sp };
    const q = qCarp(qY(k.psi, {}), { x: 0, y: 0, z: Math.sin(k.fi / 2), w: Math.cos(k.fi / 2) }, {}), U = this.birim[b.i] = { govde: null, teker: [null, null], tahta: [], surucu: null, ip: null, capa: null, ipT: 0 };
    let vy = 1.2 + Math.abs(k.om) * 0.5, rol = 0, yaw = k.donus || 0, pit = 0, hk = 0.9;
    if (k.tur === 'devrildi') rol = k.yon * Math.max(Math.abs(k.om), 2.6 + k.hiz0 * 0.12);
    else if (k.tur === 'teker') { rol = k.yon * 3.2; yaw += -k.yon * 2.4; vy = 0.6; }
    else if (k.tur === 'cakildi' || k.tur === 'enkaz' || k.tur === 'atdustu') { pit = 3.6 + k.hiz0 * 0.12; vy = 3.2 + k.hiz0 * 0.1; hk = 0.75; rol = (r() - 0.5) * 3; }
    else { rol = (r() - 0.5) * 5; pit = (r() - 0.3) * 4; vy = 2.5; yaw += (r() - 0.5) * 4; }
    const v = { x: k.vx * hk, y: vy, z: k.vz * hk }, wv = { x: f.x * rol + l.x * pit, y: yaw, z: f.z * rol + l.z * pit };
    // kasa (takılı tekerlerle birlikte tek cisim)
    const g = this.cisim('govde', b.i, k.x, TY + (k.hop || 0) + 0.05, k.z, q, v, wv, { r: 0.95, buyuk: true, ccd: true, donSonum: 0.35 }); U.govde = g;
    this.w.createCollider(R.ColliderDesc.cuboid(TK[0], TK[1], TK[2]).setDensity(70).setFriction(0.75).setRestitution(0.12), g.body);
    this.w.createCollider(R.ColliderDesc.cuboid(0.05, 0.05, 1.15).setTranslation(0, -0.12, 1.55).setDensity(60).setFriction(0.7), g.body);      // ok
    this.w.createCollider(R.ColliderDesc.cuboid(0.42, 0.05, 0.05).setTranslation(0, -0.10, 2.66).setDensity(1100).setFriction(0.8), g.body);    // boyunduruk: ağırlığıyla oku yere indirir
    const kop = [k.kopuk === 0 || k.parcala, k.kopuk === 1 || k.parcala], qz = { x: 0, y: 0, z: Math.SQRT1_2, w: Math.SQRT1_2 }, tmp = {};
    for (let s = 0; s < 2; s++) {
      const lx = s === 0 ? F.IZ : -F.IZ;
      if (!kop[s]) { this.w.createCollider(R.ColliderDesc.cylinder(0.04, 0.5).setTranslation(lx, 0.5 - TY, 0).setRotation(qz).setDensity(180).setFriction(0.8).setRestitution(0.15), g.body); continue; }
      const p = dondur(q, { x: lx * 1.05, y: 0.5 - TY, z: 0 }, tmp), dis = s === 0 ? 1 : -1, hz = Math.hypot(k.vx, k.vz), sp2 = 0.85 + r() * 0.3;
      const t = this.cisim('teker', b.i, k.x + p.x, Math.max(0.52, TY + p.y), k.z + p.z, q, { x: k.vx * sp2 + l.x * dis * (1.5 + r() * 2.5), y: 1.5 + r() * 2.5, z: k.vz * sp2 + l.z * dis * (1.5 + r() * 2.5) },
        { x: l.x * hz / 0.5, y: (r() - 0.5) * 2, z: l.z * hz / 0.5 }, { yan: s, r: 0.52, ccd: true, sonum: 0.28, donSonum: 0.30 });
      this.w.createCollider(R.ColliderDesc.cylinder(0.045, 0.5).setRotation(qz).setDensity(260).setFriction(0.85).setRestitution(0.25), t.body); U.teker[s] = t;
    }
    // kırılan tahtalar
    const nt = k.parcala ? 6 : k.tur === 'teker' ? 2 : 3;
    for (let n = 0; n < nt; n++) {
      const o = [0.28 + r() * 0.3, 0.02, 0.05 + r() * 0.05], a = r() * 6.28;
      const t = this.cisim('tahta', b.i, k.x + (r() - 0.5) * 0.8, 0.6 + r() * 0.5, k.z + (r() - 0.5) * 0.8, qY(a, {}), { x: k.vx * (0.5 + r() * 0.5) + (r() - 0.5) * 6, y: 2 + r() * 4, z: k.vz * (0.5 + r() * 0.5) + (r() - 0.5) * 6 },
        { x: (r() - 0.5) * 20, y: (r() - 0.5) * 20, z: (r() - 0.5) * 20 }, { r: 0.3, olcu: o, donSonum: 0.6 });
      this.w.createCollider(R.ColliderDesc.cuboid(o[0], o[1], o[2]).setDensity(500).setFriction(0.8).setRestitution(0.2), t.body); U.tahta.push(t);
    }
    // sürücü: fırlar; atlar boşta kaçıyorsa beline dolalı dizginlerle bir süre sürüklenir
    const yanV = k.tur === 'devrildi' || k.tur === 'teker' ? -k.yon * 2.4 : (r() - 0.5) * 2, ileriV = pit > 0 ? 2.5 : 0;
    const s = this.cisim('surucu', b.i, k.x + f.x * 0.05, 1.5 + (k.hop || 0), k.z + f.z * 0.05, q, { x: k.vx * 0.92 + l.x * yanV + f.x * ileriV, y: 3.0 + (pit > 0 ? 1.5 : 0), z: k.vz * 0.92 + l.z * yanV + f.z * ileriV },
      { x: l.x * (2 + r() * 3) + f.x * rol * 0.5, y: (r() - 0.5) * 3, z: l.z * (2 + r() * 3) + f.z * rol * 0.5 }, { r: 0.45, sonum: 0.15, donSonum: 0.9, ccd: true });
    this.w.createCollider(R.ColliderDesc.capsule(0.52, 0.21).setDensity(140).setFriction(0.95).setRestitution(0.05), s.body); U.surucu = s;
    if (b.at === 'bosta' && k.hiz0 > 6 && r() < 0.6) {
      U.capa = this.w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(b.x - Math.sin(b.th) * 1.3, 1.0, b.z - Math.cos(b.th) * 1.3));
      U.ip = this.w.createImpulseJoint(R.JointData.rope(3.4, { x: 0, y: 0, z: 0 }, { x: 0, y: 0.1, z: 0 }), U.capa, s.body, true); U.ipT = 2.2 + r() * 2.6;
    }
    k.yeni = false;
  }
  /** Bir fizik adımı. B: birimler (dizgin çapası ve enkaz yeri için). */
  adim(B, dt) {
    if (!this.parca.length) { this.engel.length = 0; return; }
    for (const b of B) {
      const U = this.birim[b.i]; if (!U) continue;
      if (U.ip) {
        U.ipT -= dt; U.capa.setNextKinematicTranslation({ x: b.x - Math.sin(b.th) * 1.3, y: 1.0, z: b.z - Math.cos(b.th) * 1.3 });
        if (U.ipT <= 0 || b.v < 2.5) { this.w.removeImpulseJoint(U.ip, true); this.w.removeRigidBody(U.capa); U.ip = null; U.capa = null; }      // dizgini keser
      }
    }
    this.w.timestep = dt; this.w.step();
    const E = this.engel; E.length = 0;
    for (const p of this.parca) {
      p.t += dt; const t = p.body.translation(), v = p.body.linvel();
      if (!(t.y > -5 && t.y < 60) || Math.abs(t.x) > 80 || t.z < O.ZK - 30 || t.z > O.ZC + 80) { p.body.setTranslation({ x: Math.max(-38, Math.min(38, t.x || 0)), y: 0.5, z: Math.max(O.ZK + 3, Math.min(O.ZC + 30, t.z || 0)) }, true); p.body.setLinvel({ x: 0, y: 0, z: 0 }, true); continue; }
      // yere/duvara vuruş (ses için): düşey hızın ani değişimi
      if (p.vy < -2.2 && v.y > p.vy + 2.0) p.vur = -p.vy; p.vy = v.y;
      if (p.tip === 'tahta' && p.t > 2.5) continue;                       // yere yatmış tahta engel sayılmaz
      if (t.y > 1.9) continue;                                            // havadaki parça
      E.push({ i: p.i, t: p.t, tip: p.tip, x: t.x, z: t.z, r: p.r, m: p.body.mass(), vx: v.x, vz: v.z, buyuk: p.buyuk, body: p.body, itki: (jx, jy, jz) => p.body.applyImpulse({ x: jx, y: jy, z: jz }, true) });
    }
    for (const b of B) { const U = this.birim[b.i]; if (U && U.govde && b.kaza) { const t = U.govde.body.translation(); b.kaza.x = t.x; b.kaza.z = t.z; } }
  }
  temizle() { for (const p of this.parca) this.w.removeRigidBody(p.body); for (const i in this.birim) { const U = this.birim[i]; if (U.capa) this.w.removeRigidBody(U.capa); } this.parca.length = 0; this.engel.length = 0; this.birim = {}; }
}
export { TY, TK };
