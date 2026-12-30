// Canlı yarış: motorun hesapladığını dünyaya çizer. Kapılar, arabalar, toz, izler, kazalar, görevliler, tribünün coşkusu; olayları sese ve ekrana iletir.
import * as THREE from 'three';
import { Yaris, yer, sd, kapiZ, TUR, YAY, A, KXM, S0, S1, PI, ADIM, donuste, CEK, BAS } from './motor.js';
import { clamp, lerp, sstep, hash, aciFark } from '../harita/src/ortak.js';
import { isikYama } from '../harita/src/malzeme.js';
void BAS;

// ---------- başlangıç kapılarının ahşap kanatları ----------
const KX = 176.35, KH = 1.92;
class Kapilar {
  constructor(scene) {
    const P = [], N = [], I = [], kutu = (x0, x1, y0, y1, d) => { const b = P.length / 3, z0 = -d / 2, z1 = d / 2, F = [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0]]]; F.forEach((f, k) => { for (let q = 0; q < 4; q++) { P.push(...f[q]); N.push(...f[4]); } const o = b + k * 4; I.push(o, o + 1, o + 2, o, o + 2, o + 3); }); };
    const ust = (x) => 3.45 + Math.sqrt(Math.max(0, KH * KH - (KH - x) * (KH - x))) - 0.06; // kemerin altına uyan tepe
    kutu(0, 0.13, 0.04, ust(0.08), 0.12); kutu(KH - 0.13, KH - 0.01, 0.04, ust(KH - 0.07), 0.12); for (let k = 1; k < 7; k++) { const x = (KH * k) / 7; kutu(x - 0.035, x + 0.035, 0.1, ust(x), 0.07); } for (const y of [0.12, 1.25, 2.4, 3.42]) kutu(0.05, KH - 0.05, y, y + 0.14, 0.1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); const m = new THREE.MeshLambertMaterial({ color: '#7a4a28' }); m.onBeforeCompile = (sh) => isikYama(sh); m.customProgramCacheKey = () => 'kapi'; this.m = new THREE.InstancedMesh(g, m, 24); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; scene.add(this.m); this.f = -1; this.koy(0);
  }
  koy(f) { if (Math.abs(f - this.f) < 1e-4) return; this.f = f; const M = new THREE.Matrix4(), q = new THREE.Quaternion(), E = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1); for (let k = 0; k < 12; k++) for (let y = 0; y < 2; y++) { const yon = y ? 1 : -1, z = kapiZ(k) + yon * KH, a = f * (1.78 + 0.1 * hash(k, y)); // kanat +x ekseninde uzanır; kapalıyken ortaya, açıkken sahaya bakar
    E.set(0, y ? PI / 2 + a : -PI / 2 - a, 0); p.set(KX, 0, z); M.compose(p, q.setFromEuler(E), s); this.m.setMatrixAt(k * 2 + y, M); } this.m.instanceMatrix.needsUpdate = true; }
}

const TEMPO_ON = { dinlen: 0.05, normal: 0.42, zorla: 1 };
export class CanliYaris {
  constructor({ D, E, PHONE, olay }) { this.D = D; this.E = E; this.PHONE = PHONE; this.olay = olay || (() => {}); this.kapi = new Kapilar(D.scene); this.t = 0; this.hiz = 1; this.y = null; this.k = []; this.cos = 0.2; this.cosEk = 0; this.cosX = 0; this.cosZ = 0; this.yer_ = [0, 0, 0]; this.durum = 'yok'; this.ekipT = [0, 1, 2].map(() => ({ on: 0 })); this.dolu = -1; }
  // o: motorun girdisi + {don, ten} (her ekipte), dolu: tribün, benim: [sıra no]
  kur(o) {
    const { D, E } = this; this.o = o; this.y = new Yaris(o); this.oi = 0; this.acc = 0; this.benim = o.benim || []; const dolu = o.dolu ?? 1; D.kalabalik(dolu); this.dolu = dolu; this.gorevliKur(); D.pist.temizle(); D.A.turSay(0); this.turG = 0; this.kapi.koy(0); this.kapiT = -1; this.durum = 'hazir'; this.agT = 0; this.agirK = 1;
    E.kur(o.ekip.map((e) => ({ takim: e.takim, don: e.don, ton: e.ton, ten: e.ten }))); this.k = this.y.L.map((a) => ({ i: a.i, a, x: 0, z: 0, th: 0, v: 0, s: a.s, d: a.d, s0: a.s, d0: a.d, v0: 0, vd0: 0, yan: 0, kir: 0.04, ter: 0, ofT: 0, sars: 0, bakT: 0, bak: 0, toz: 0, iz: null, seT: 0 })); this.cos = 0.25; this.cosEk = 0; this.konumla(0, 1); for (const e of E.L) E.sifirla(e.i);
  }
  // kaza yerine koşacak üç takım görevli önceden hazır bekler
  gorevliKur() { this.ekipT = [0, 1, 2].map(() => ({ on: 0 })); const c = [0, 0, 0]; this.ekipT.forEach((T, n) => { for (let q = 0; q < 4; q++) this.D.ctx.yeni('isci', { x: 0, z: 0, klip: 'bak', s: 0.2 + q * 0.2, fn: (t, G) => { if (!T.on) { G.gor = 0; return; } const u = t - T.t0, [wx, wz] = T.w, [kx, kz] = T.k(), oy = Math.atan2(kx - wx, kz - wz), sx = Math.cos(oy), sz = -Math.sin(oy), yan = (q - 1.5) * 1.15, ar = 1.5 + (q % 2) * 0.5, X = wx + sx * yan * 1.4, Z = wz + sz * yan * 1.4; let hx, hz; if (u < 2 + q * 0.4) { G.x = X; G.z = Z; G.klip = 'bak'; G.yaw = oy; return; } const kos = clamp((u - 2 - q * 0.4) / 8, 0, 1); hx = kx - Math.sin(oy) * ar + sx * yan; hz = kz - Math.cos(oy) * ar + sz * yan; if (u < CEK[0]) { G.x = lerp(X, hx, kos); G.z = lerp(Z, hz, kos); G.yaw = kos < 1 ? oy : oy; G.klip = kos < 1 ? 'kos' : 'egil'; } else if (u < CEK[1]) { G.x = hx; G.z = hz; G.yaw = oy + PI; G.klip = 'cekYuru'; G.hiz = 1.4; } else { const g = clamp((u - CEK[1]) / 5, 0, 1); G.x = lerp(hx, X, g); G.z = lerp(hz, Z, g); G.yaw = oy + (g < 1 ? PI : 0); G.klip = g < 1 ? 'yuru' : 'bak'; } void n; void c; } }); }); }
  // aksiyon kamerası anı ağırlaştırır: k hız payı, sn süre
  agirla(k, sn) { this.agH = k; this.agT = sn; }
  basla() { this.y.basla(); this.durum = 'kos'; this.kapiT = this.t; }

  adim(dt) { // dt: gerçek saniye
    const { D, E, y } = this; if (!y) return; { // baş başa bitişte çizgiye son metrelerde zaman ağırlaşır
      const a = y.siraL[0], b = y.siraL[1], u = y.son - (a ? a.s : 0), v = this.hiz === 1 && !this.o.talim && this.benim.length && y.basladi && a && b && b.durum === 'kos' && u < 15 && a.s - b.s < 7 && !y.bitenler.length ? 0.38 : 1; this.yavas = (this.yavas ?? 1) + (v - (this.yavas ?? 1)) * (1 - Math.exp(-dt * (v < 1 ? 7 : 3))); }
    { const h = this.agT > 0 && this.hiz === 1 ? this.agH : 1; if (this.agT > 0) this.agT -= dt; this.agirK = (this.agirK ?? 1) + (h - (this.agirK ?? 1)) * (1 - Math.exp(-dt * (h < 1 ? 14 : 3.2))); if (this.agirK > 0.995) this.agirK = 1; }
    const ds = this.durum === 'kos' || this.durum === 'bitti' ? dt * this.hiz * this.yavas * this.agirK : dt; this.t += ds;
    if (this.kapiT >= 0) this.kapi.koy(sstep(0, 0.55, this.t - this.kapiT));
    if (y.basladi && !(y.bitti && y.t - y.bitisT > 40)) { this.acc += ds; let n = 0; while (this.acc >= ADIM && n++ < 24) { for (const q of this.k) { const a = q.a; q.s0 = a.s; q.d0 = a.d; q.v0 = a.v; q.vd0 = a.vd; } y.adim(); this.acc -= ADIM; } if (n >= 24) this.acc = 0; while (this.oi < y.olay.length) this.isle(y.olay[this.oi++]); }
    this.konumla(ds, clamp(this.acc / ADIM, 0, 1), dt); this.coskuAdim(dt);
    const onde = y.siraL[0], tg = y.basladi ? clamp(Math.max(...y.L.map((a) => a.tur)), 0, 7) : 0; void onde; this.turG += clamp(tg - this.turG, 0, ds * 0.9); D.A.turSay(this.turG * (7 / Math.max(1, y.turlar)));
    D.adim(dt, this.t); E.adim(Math.min(ds, dt * 2.2), D.cam, dt); this.tozIz(ds); D.pist.yaz();
  }
  konumla(ds, f, dt = 0.016) {
    const { E, k } = this, c = this.yer_; for (const q of k) { const a = q.a, e = E.L[q.i]; if (a.durum === 'kaza') { q.v = 0; if (e.kaza) { q.x = e.kaza.x; q.z = e.kaza.z; } continue; } const s = lerp(q.s0, a.s, f), d = lerp(q.d0, a.d, f), v = lerp(q.v0, a.v, f), vd = lerp(q.vd0, a.vd, f); yer(s, d, a.kz, c); const th = c[2] - (v > 0.5 ? Math.atan2(vd, Math.max(v, 3)) : 0);
      if (ds > 0 && v > 1) { const w = clamp((aciFark(q.th, th) / ds) * v, -11, 11); q.yan += (w - q.yan) * (1 - Math.exp(-ds * 6)); } else q.yan *= 0.9; q.x = c[0]; q.z = c[1]; q.th = th; q.v = v; q.s = s; q.d = d;
      const yor = clamp(1 - a.E / 34, 0, 1), il = clamp(a.s / this.y.son, 0, 1), birinci = this.y.bitenler[0] === q.i; q.kir = clamp(0.04 + il * 0.6 + (a.sira > 4 ? 0.1 : 0), 0, 0.8); q.ter = clamp((100 - a.E) * 0.0085 + il * 0.2, 0, 0.95); if (q.ofT > 0) q.ofT -= dt; q.sars *= Math.exp(-dt * 3); if (q.seT > 0) q.seT -= dt;
      // yan bakış: yakınındaki rakibe
      if ((q.bakT -= dt) < 0) { q.bakT = 1.2 + hash(q.i, Math.floor(this.t)) * 3.4; let b = 0; for (const o of k) { if (o === q || o.a.durum !== 'kos') continue; const u = o.a.s - a.s; if (u > -13 && u < 5 && Math.abs(o.a.d - a.d) < 9 && hash(q.i + 3, Math.floor(this.t * 1.7)) < 0.6) b = (o.a.d < a.d ? 1 : -1) * (u < -4 ? 1.7 : 0.9); } q.bak = b; if (b) q.bakT = 0.9; }
      E.ver(q.i, { x: q.x, z: q.z, th, v, yan: q.yan, kir: q.kir, ter: q.ter, yor, on: a.durum === 'bitti' ? 0.1 : TEMPO_ON[a.gT || 'normal'] * (a.s > this.y.son - 300 ? 1.15 : 1), cek: clamp((-a.a - 1.1) / 4.5, 0, 1) * (v > 4 ? 1 : 0), bakis: q.bak, ofke: q.ofT > 0 ? 1 : 0, zafer: birinci && this.y.t > (a.bitT || 0) + 4.5 ? 1 : 0, sevinc: birinci && this.y.t <= (a.bitT || 0) + 4.5 ? 1 : q.seT > 0 ? 1 : 0, sars: q.sars, gev: a.gevsek > 0.35 ? a.gevsek : 0, gor: 1, dinlen: a.durum === 'bitti' && v < 0.3 ? 1 : 0 }); }
  }
  // ---------- olaylar ----------
  isle(o) {
    const { E, k } = this, q = o.i >= 0 ? k[o.i] : null; let ek = {};
    if (o.tip === 'kamci') E.kamci(o.i); else if (o.tip === 'temas') { q.sars = 1; k[o.j].sars = 1; k[o.j].ofT = 1.9; this.cosku(0.22, q.x, q.z); } else if (o.tip === 'gecis') this.cosku(0.1 + (o.yer < 4 ? 0.14 : 0), q.x, q.z); else if (o.tip === 'siyirma') { q.sars = 1.3; for (let n = 0; n < 7; n++) E.parca({ x: q.x, y: 0.5, z: q.z, vx: (Math.random() - 0.5) * 5 + Math.sin(q.th) * q.v * 0.6, vy: 2 + Math.random() * 3, vz: (Math.random() - 0.5) * 5 + Math.cos(q.th) * q.v * 0.6, s: [0.03, 0.03, 0.12 + Math.random() * 0.25], r: [138, 100, 66] }); this.cosku(0.28, q.x, q.z); } else if (o.tip === 'savrulma') { q.sars = 0.8; this.cosku(0.15, q.x, q.z); }
    else if (o.tip === 'kaza') { this.kazaCiz(o, q); this.cosku(0.95, q.x, q.z); } else if (o.tip === 'sontur') this.cosku(0.4, 0, 0); else if (o.tip === 'bitis') this.cosku(o.yer === 1 ? 1.3 : 0.35, q.x, q.z); else if (o.tip === 'son') this.durum = 'bitti'; else if (o.tip === 'basla') this.cosku(0.8, 60, -20);
    this.olay(o, q, ek);
  }
  cosku(v, x, z) { this.cosEk = Math.min(1.5, Math.max(this.cosEk, v) + v * 0.12); this.cosX = x; this.cosZ = z; }
  coskuAdim(dt) { const y = this.y; let g = 0.12; if (y.basladi && !this.o.talim) { const il = clamp(y.siraL[0].s / y.son, 0, 1), L = y.siraL.filter((a) => a.durum === 'kos'), yakin = L[1] ? clamp(1 - (L[0].s - L[1].s) / 26, 0, 1) : 0; g = 0.2 + 0.16 * il + 0.14 * yakin + 0.28 * sstep(0.86, 0.99, il); if (y.bitenler.length) g = 0.72 - 0.4 * sstep(8, 30, y.t - y.L[y.bitenler[0]].bitT); } this.cosEk *= Math.exp(-dt * 0.42); this.cos += (g - this.cos) * (1 - Math.exp(-dt * 1.2)); this.D.TR.cos(clamp(this.cos + this.cosEk * 0.34, 0, 1), clamp(this.cosEk, 0, 1), this.cosX, this.cosZ, 90); this.ses = clamp(this.cos + this.cosEk * 0.75, 0, 1.4); }
  kazaCiz(o, q) {
    const { E, D } = this, r = hash(o.i, Math.floor(o.t)), sol = o.neden === 'direk' || o.neden === 'teker', n = r < 0.3 ? 2 : r < 0.72 ? 1 : 0, ds = n ? [Math.floor(hash(o.i, 7 + o.t) * 4), Math.floor(hash(o.i, 9 + o.t) * 4)].slice(0, n) : [], K = this.y.kazalar[this.y.kazalar.length - 1], b = {}, yv = [0, 0, 0];
    const hedef = (x, z) => { const [s, d] = sd(x, z); yer(s, d, -d, yv); return yv[2] - clamp((36.3 - d) * 0.05, -0.3, 0.32); }, disari = (x, z, D_ = 38.6) => { const [s, d] = sd(x, z); void d; yer(s, D_, 0, yv); return [yv[0], yv[1]]; };
    E.kazaBasla(o.i, { yon: sol ? 1 : -1, don: sol ? 1 : -0.7, dusen: ds, v: o.v, agir: r < 0.35, hedef, git: (x, z) => disari(x, z, 38.2) }); const e = E.L[o.i].kaza, T = this.ekipT.find((t) => !t.on) || this.ekipT[0]; const son = disari(e.x + Math.sin(e.psi) * 12, e.z + Math.cos(e.psi) * 12, 36.9); e.cek = { t0: CEK[0], t1: CEK[1], x: son[0], z: son[1] }; T.on = 1; T.t0 = this.t; T.w = disari(e.x + Math.sin(e.psi) * 12, e.z + Math.cos(e.psi) * 12, 39.2); T.k = () => [e.x, e.z]; T.e = e; void K; void b; void D;
  }
  // ---------- toz ve izler ----------
  tozIz(ds) {
    const { D, E, PHONE, k } = this, EF = D.EF, P = D.pist, cp = D.cam.position; if (ds <= 0) return;
    for (const q of k) { const e = E.L[q.i], a = q.a; if (a.durum === 'kaza') { q.iz = null; continue; } const psi = e.pc ?? q.th, cx = Math.cos(psi), sx = Math.sin(psi), kay = Math.abs(e.kay || 0) > 0.06 ? 1 : 0; const L = [e.ax + cx * 0.8, e.az - sx * 0.8, e.ax - cx * 0.8, e.az + sx * 0.8]; if (q.iz && q.v > 0.5) { const m = Math.hypot(L[0] - q.iz[0], L[1] - q.iz[1]); if (m > 0.6) { if (m < 9) { P.cizgi(q.iz[0], q.iz[1], L[0], L[1], kay ? 0.17 : 0.1, 0.34 + 0.25 * kay, kay ? 2 : 0); P.cizgi(q.iz[2], q.iz[3], L[2], L[3], kay ? 0.17 : 0.1, 0.34 + 0.25 * kay, kay ? 2 : 0); } q.iz = L; } } else q.iz = L;
      if (q.v < 3) continue; const uz = Math.hypot(q.x - cp.x, cp.y, q.z - cp.z), lim = PHONE ? 120 : 320; if (uz > lim) continue; const TZ = D.toz, r = Math.random, hz = Math.min(1.15, q.v / 16), yk = 1 + 1.3 * Math.min(1, Math.abs(q.yan) / 7) + kay, u1 = uz < 70 ? 1 : 0.5;
      // tekerlerin ardı: iki yanda kabaran bulut
      q.toz += hz * ds * (PHONE ? 9 : 24) * yk * u1; let n = Math.min(Math.floor(q.toz), PHONE ? 2 : 7); q.toz -= Math.floor(q.toz); while (n-- > 0) { const w = (r() < 0.5 ? 0.82 : -0.82) + (r() - 0.5) * 0.3, u = -0.35 - r() * 0.7, dy = q.yan * -0.16, b = 0.8 + r() * 0.5; TZ.sac(e.ax + sx * u + cx * w, 0.18 + r() * 0.15, e.az + cx * u - sx * w, sx * q.v * 0.30 + cx * dy + (r() - 0.5) * 1.5, 0.7 + r() * 1.3, cx * q.v * 0.30 - sx * dy + (r() - 0.5) * 1.5, 1.5 + r() * 1.6, 0.6 * b, (3.8 + 2.6 * r()) * b, 0.36 + 0.12 * hz, 0.92 + 0.2 * r()); }
      // geride asılı kalan ince pus
      q.pus = (q.pus || 0) + hz * ds * (PHONE ? 0.8 : 2.2) * u1; if (q.pus > 1) { q.pus -= 1; TZ.sac(e.ax - sx * 1.6 + (r() - 0.5) * 2, 0.7 + r() * 0.5, e.az - cx * 1.6 + (r() - 0.5) * 2, sx * q.v * 0.12, 0.25 + r() * 0.3, cx * q.v * 0.12, 5 + r() * 3.5, 2.2, 7.5 + r() * 3, 0.10, 1.05, 1.0, -0.004); } }
    // nalın vurduğu yer: iz, küçük toz patlaması, sıçrayan topaklar
    for (const o of E.olay) { const q = k[o[3]], d2 = o[4]; if (!q) continue; if (d2 < (PHONE ? 1600 : 6400)) P.damga(o[0], o[1], q.th, 0.2, 0.17, 0.5, 1); if (d2 > (PHONE ? 700 : 3600) || q.v < 3) continue; const r = Math.random, s = Math.sin(q.th), c = Math.cos(q.th), v = q.v; if (r() < (PHONE ? 0.4 : 0.85)) D.toz.sac(o[0], 0.10, o[1], s * v * 0.10 + (r() - 0.5) * 0.9, 0.5 + r() * 0.8, c * v * 0.10 + (r() - 0.5) * 0.9, 0.7 + r() * 0.5, 0.24, 1.15 + r() * 0.6, 0.38, 0.95 + 0.15 * r(), 2.2); if (d2 < (PHONE ? 200 : 900) && v > 6) for (let m = 0; m < (PHONE ? 1 : 3); m++) D.toz.topak(o[0], 0.05, o[1], s * v * (-0.02 + 0.22 * r()) + (r() - 0.5) * 2.2, 1.8 + r() * 3.2, c * v * (-0.02 + 0.22 * r()) + (r() - 0.5) * 2.2, 0.035 + 0.055 * r()); }
  }
  // öne geçen, seçilen… kameraların kullandığı bilgiler
  onde() { return this.y.siraL.find((a) => a.durum !== 'kaza') || this.y.siraL[0]; }
  durdu() { return this.y && this.y.bitti; }
}
export { TUR, YAY, A, KXM, S0, S1, donuste };
