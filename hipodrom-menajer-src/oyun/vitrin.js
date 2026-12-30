// Menülerin üç boyutlu yanı. Tek çizici kullanılır, tuvali sayfanın içinde gezer:
//  - portreler: at başı, arabacı, takım… şeffaf zeminde bir kez çekilir, saklanır, sayfadaki küçük tuvallere basılır
//  - canlı pencereler: kemerin içinde koşan takım (kemerden taşar), renk seçimindeki dört takım, atölyede dönen araba, at ve arabacı kartı, açılıştaki yarış
import * as THREE from 'three';
import { Ekipler } from './ekip.js';
import { yer, TUR } from './motor.js'; import { tasi } from './suru.js';
import { U } from '../harita/src/malzeme.js'; import { GUNLER as HAVA } from './hava.js';
import { clamp, lerp, yon, hash } from '../harita/src/ortak.js';

export const TEN = [[206, 150, 112], [188, 132, 94], [222, 170, 132], [168, 112, 78]];
const DER = 180 / Math.PI;
// Portre kadrajları. c: bakılan nokta, y: noktadan kameraya yön, h: görünen yükseklik (m), en/boy: çıkan resmin ölçüsü, gun: ışığın yönü [azimut, yükseklik]
const KADRAJ = {
  bas: { y: [-2.73, 0.38, 3.38], u: 4.36, h: 1.62, en: 340, boy: 632, gun: [-72, 36], R: 3 }, // bakılan nokta başa göre bulunur (basHedef)
  yarim: { c: [0.0, 1.9, -2.74], y: [1.88, 0.02, 3.01], u: 3.9, h: 1.02, en: 340, boy: 632, gun: [55, 28], R: 2.4 },
  zafer: { c: [-0.12, 1.94, -2.78], y: [2.32, -0.5, 4.88], u: 5.4, h: 2.5, en: 420, boy: 780, gun: [50, 26], R: 3 },
  takim: { c: [0.0, 1.2, 0.2], y: [-3.4, 0.35, 9.6], u: 10.2, h: 2.74, en: 440, boy: 626, gun: [-78, 40], R: 6 }, // telefonda renk seçimi: öndeki iki at ve arabacı
};
const ARA = 3.5; // renk seçiminde iki takım arası (m)
const STUDYO = { gR: '#ffefdb', gG: 3.7, hU: '#d3dff5', hA: '#c4aa8a', hG: 1.95, poz: 1.0 };

export class Vitrin {
  // seritle: sayfaya gömülü değilken tuvalin durduğu yer (#app)
  constructor({ D, E, K, R, M, PHONE, kap }) {
    Object.assign(this, { D, E, K, R, PHONE, kap }); this.r = D.renderer; this.tuv = this.r.domElement; this.kenar = this.r.getContext().getContextAttributes().antialias ? 1 : 2;
    // stüdyo: dünyadan ayrı, yalnız takımın olduğu küçük sahne
    const s = (this.s2 = new THREE.Scene()); s.fog = new THREE.FogExp2('#ffffff', 0); this.gun = new THREE.DirectionalLight(STUDYO.gR, STUDYO.gG); this.gun.castShadow = true; this.gun.shadow.mapSize.set(1024, 1024); this.gun.shadow.bias = -0.0004; this.gun.shadow.normalBias = 0.06; this.gun.shadow.autoUpdate = false; const hemi = new THREE.HemisphereLight(STUDYO.hU, STUDYO.hA, STUDYO.hG); this.dolu = new THREE.DirectionalLight(new THREE.Color(STUDYO.hU).multiplyScalar(0.45).add(new THREE.Color(STUDYO.hA).multiplyScalar(0.55)), STUDYO.hG * 0.62); s.add(this.gun, this.gun.target, hemi, this.dolu, this.dolu.target); { /* atölyede arabanın altındaki yumuşak gölge */ const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 4, 64, 64, 64); q.addColorStop(0, 'rgba(23,21,26,.62)'); q.addColorStop(0.55, 'rgba(23,21,26,.3)'); q.addColorStop(1, 'rgba(23,21,26,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); this.yer = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); this.yer.scale.set(2.5, 1, 2.3); this.yer.position.set(0, 0.012, -2.85); this.yer.visible = false; s.add(this.yer); }
    this.E2 = new Ekipler({ scene: s, M, PHONE: 0, EF: null, zemin: null }); this.c2 = new THREE.PerspectiveCamera(25, 1, 0.1, 60); this.B = new Map(); this.bNo = M.at.K.findIndex((k) => k[0] === 'Head'); { const l = Math.hypot(...KADRAJ.bas.y), n = KADRAJ.bas.y.map((v) => v / l), q = Math.hypot(n[2], n[0]), r = [n[2] / q, 0, -n[0] / q]; this.bEks = { n, r, u: [n[1] * r[2] - n[2] * r[1], n[2] * r[0] - n[0] * r[2], n[0] * r[1] - n[1] * r[0]] }; }
    // kemer maskesi: dünya çizildikten sonra kemerin dışını siler; takım sonra maskesiz bir daha çizilir ve çerçeveden taşar
    this.mU = { uK: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uR: { value: 20 }, uN: { value: 0 } };
    const mm = new THREE.ShaderMaterial({ uniforms: this.mU, depthTest: false, depthWrite: false, transparent: true, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.SrcAlphaFactor, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `uniform vec4 uK[4]; uniform float uR; uniform int uN;
      float kutu(vec2 p, vec2 b, vec4 r){ r.xy = p.x > 0.0 ? r.xy : r.zw; r.x = p.y > 0.0 ? r.x : r.y; vec2 q = abs(p) - b + r.x; return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x; }
      void main(){ float a = 0.0; for (int i = 0; i < 4; i++) { if (i >= uN) break; vec4 k = uK[i]; a = max(a, clamp(0.5 - kutu(gl_FragCoord.xy - k.xy, k.zw, vec4(k.z, uR, k.z, uR)), 0.0, 1.0)); } gl_FragColor = vec4(0.0, 0.0, 0.0, a); }` });
    this.mS = new THREE.Scene(); const mq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mm); mq.frustumCulled = false; this.mS.add(mq); this.mC = new THREE.Camera();
    for (const o of [...[E.at, E.sur, E.ar].flatMap((q) => q.duz.map((d) => d.m)), E.kay.m, E.dal, ...D.scene.children.filter((q) => q.isLight)]) o.layers.enable(1);
    // ışığın dünyadaki yönü takımla birlikte dönsün diye: azimut hangi yöne artıyor
    { const a = yon(0, 0), b = yon(90, 0); this.azY = a[2] * b[0] - a[0] * b[2] > 0 ? 1 : -1; }
    this.tip = 'yok'; this.el = null; this.ana = ''; /* dünya sahnesinde şu an ne kurulu */ this.or = this.orEn = Math.min(devicePixelRatio || 1, !PHONE ? 2 : this.kenar === 1 ? 2.2 : 3); this.t = 0; this.s = 40; this.v = 0; this.don = { a: 0, h: 0.35, v: 0 }; this.goz = new ResizeObserver(() => { this.olc = 1; }); addEventListener('resize', () => { this.olc = 1; if (!this.el && !this.K.kapali) { const a = this.ana; this.tam(); this.ana = a; } }); this.tam();
  }

  // ---------- tuvalin yeri ----------
  // bütün ekran (yarış)
  tam() { const { r, tuv } = this; if (this.el) this.goz.unobserve(this.el); this.el = null; this.tip = 'yok'; this.ana = ''; this.K.kapali = 0; if (tuv.parentNode !== this.kap) this.kap.append(tuv); tuv.classList.remove('gom'); tuv.style.visibility = ''; r.setPixelRatio(this.orTam || Math.min(devicePixelRatio || 1, 2)); r.setSize(innerWidth, innerHeight); this.D.cam.clearViewOffset(); this.D.cam.aspect = innerWidth / innerHeight; this.D.cam.updateProjectionMatrix(); this.D.HV.gun.shadow.needsUpdate = true; }
  // sayfadaki bir kutunun içi. tip: baslik | takim | merkez | atolye | at | sur
  ac(tip, el, veri = {}) {
    const ayni = this.tip === tip && this.anahtar === (veri.k || ''); this.veri = veri; this.anahtar = veri.k || ''; if (this.el !== el) { if (this.el) this.goz.unobserve(this.el); this.el = el; this.goz.observe(el); this.olc = 1; } if (this.tuv.parentNode !== el) { el.append(this.tuv); this.tuv.classList.add('gom'); this.tuv.style.width = this.tuv.style.height = ''; } this.K.kapali = 1; this.tuv.style.visibility = ''; this.tip = tip; if (ayni) return; const dunya = tip === 'baslik' || tip === 'takim' || tip === 'merkez', ad = tip + this.anahtar; if (!dunya || this.ana !== ad) this[tip + 'Kur'](veri); if (dunya) this.ana = ad; this.ilk = 1; }
  // canlı pencere yok: tuval kenara çekilir, çizim durur
  kapat() { this.K.kapali = 1; if (this.tip === 'yok' && this.tuv.parentNode === this.kap && this.tuv.style.visibility === 'hidden') return; if (this.el) this.goz.unobserve(this.el); this.el = null; this.tip = 'yok'; this.tuv.style.visibility = 'hidden'; if (this.tuv.parentNode !== this.kap) this.kap.append(this.tuv); }
  olcuTazele() { if (this.olc && this.tip !== 'yok') this.olcu(); }
  // kutunun ve içindeki kemerlerin ölçüsü (geçiş hareketleri ölçüyü bozmasın diye offset ile)
  olcu() { const { el, r, or, D } = this, w = Math.max(2, el.clientWidth), h = Math.max(2, el.clientHeight); this.olc = 0; this.w = w; this.h = h; r.setPixelRatio(or); r.setSize(w, h, false); this.kemOlc(); D.cam.aspect = w / h; this.c2.aspect = w / h; this.ilk = 1; }
  kemOlc() { const { el, or, h } = this, L = [...el.parentNode.querySelectorAll('[data-kemer]')]; this.mU.uN.value = Math.min(4, L.length); this.kem = L.map((k) => ({ x: k.offsetLeft - el.offsetLeft, y: k.offsetTop - el.offsetTop, w: k.offsetWidth, h: k.offsetHeight })); this.kem.slice(0, 4).forEach((k, i) => this.mU.uK.value[i].set((k.x + k.w / 2) * or, (h - k.y - k.h / 2) * or, (k.w / 2) * or, (k.h / 2) * or)); this.mU.uR.value = (parseFloat(L[0] && getComputedStyle(L[0]).borderBottomLeftRadius) || 20) * or; }

  // ---------- her kare ----------
  adim(dt) {
    this.t += dt; if (this.tip === 'yok') return; if (this.olc) this.olcu(); const f = this[this.tip + 'Adim']; if (f) f.call(this, dt); this.ilk = 0; }
  ciz() {
    const { r, D } = this; if (this.tip === 'yok' || !this.w) return; if (this.tip === 'atolye' || this.tip === 'at' || this.tip === 'sur') { this.studyoCiz(); return; } D.HV.gun.layers.enable(1); r.setClearColor(0x000000, 0); r.render(D.scene, D.cam); if (!this.mU.uN.value || this.tip === 'baslik') return;
    r.autoClear = false; r.render(this.mS, this.mC); r.clearDepth(); const g = D.HV.gun.shadow.needsUpdate; D.HV.gun.shadow.needsUpdate = false; D.cam.layers.set(1); r.render(D.scene, D.cam); D.cam.layers.set(0); D.HV.gun.shadow.needsUpdate = g; r.autoClear = true; }

  // ---------- açılış: canlı yarış kemerin içinde (kamerayı yayın yönetmeni sürer) ----------
  baslikKur() { /* */ }
  // ---------- renk seçimi: dört takım yan yana, her biri kendi kemerinde ----------
  takimKur() { const { D, E, R } = this, D4 = [['doru', 'doru', 'koyudoru', 'doru'], ['kir', 'demirkir', 'kir', 'beyaz'], ['yagiz', 'karayagiz', 'yagiz', 'koyudoru'], ['izabella', 'kula', 'kula', 'izabella']]; R.y = null; R.kapi.koy(0); D.kalabalik(1); D.pist.temizle(); E.kur(['mavi', 'yesil', 'kirmizi', 'beyaz'].map((t, i) => ({ takim: t, don: D4[i], ten: TEN[i] }))); D.HV.sec('ikindi', true); }
  takimAdim(dt) {
    const { D, E, w, h } = this, sec = this.veri.sec ?? -1; if (this._sec !== sec) { this._sec = sec; this.tDeg = this.t; } if (this.t - (this.tDeg || 0) < 0.7) this.kemOlc(); const kem = this.kem; for (let i = 0; i < 4; i++) E.ver(i, { x: 59.5, z: -15.25 - i * ARA, th: Math.PI / 2, v: 0, yan: 0, kir: 0.05, ter: 0, yor: 0, on: 0, cek: 0, bakis: 0, ofke: 0, zafer: i === sec ? 1 : 0, sevinc: 0, sars: 0, gev: 0, gor: 1, dinlen: 0 });
    // kemerler eşit aralıklı: iki kemer arası dünyada ARA metre
    const c = D.cam, u = 13, ara = kem.length > 1 ? kem[1].x - kem[0].x : w / 4, pxm = ara / ARA, fov = 2 * Math.atan(h / 2 / pxm / u) * DER, k0 = kem[0] || { x: 0, y: 0, w: w / 4, h }, z0 = -15.25, zc = z0 - ((w / 2 - (k0.x + k0.w / 2)) / ara) * ARA, alt = (h / 2 - (k0.y + k0.h)) / pxm; /* kemerin alt çizgisi kumda 0,35 m öne düşer */
    c.fov = fov; c.position.set(60 + u, 1.9, zc); c.up.set(0, 1, 0); const by = 0.07 - alt; c.lookAt(60, by, zc); c.updateProjectionMatrix(); c.updateMatrixWorld(); D.adim(dt, this.t); E.adim(dt, c, dt); D.pist.yaz(); D.golge({ x: 58, y: 0, z: -20.4 }, 15); }

  // ---------- karargâh: kendi birinci araban pistte koşar, kamera yanında gider ----------
  merkezKur({ ekip, hava, dolu = 1 }) { const { D, E, R } = this; R.y = null; R.kapi.koy(0); D.kalabalik(dolu); D.pist.temizle(); D.A.turSay(0); E.kur(ekip); this.hava = HAVA[hava] || HAVA.yaz; this.s = 70; this.v = 12.5; }
  merkezAdim(dt) {
    const { D, E, w, h, kem } = this, c3 = [0, 0, 0], m = this.s % TUR, don = (m > 296 && m < 350) || m > 640, d = 22, v = (this.v += clamp((don ? 9.4 : 12.8) - this.v, -5 * dt, 3 * dt)); this.s += v * dt * (don ? 14 / d : 1); yer(this.s, d, 0, c3); const th = c3[2], sy = Math.sin(th), cy = Math.cos(th);
    E.ver(0, { x: c3[0], z: c3[1], th, v, yan: don ? (v * v) / d : 0, kir: 0.12, ter: 0.2, yor: 0.1, on: 0.45, cek: 0, bakis: 0, ofke: 0, zafer: 0, sevinc: 0, sars: 0, gev: 0, gor: 1, dinlen: 0 }); for (let i = 1; i < E.L.length; i++) E.L[i].gor = 0;
    // k: takımın kendi eksenlerinde kamera (x: sola, z: ileri), b: bakılan nokta, en: takımın görünen eni (m)
    const dik = h > w * 0.92, k = dik ? { p: [-3.4, 1.15, 8.4], b: [-0.05, 1.18, -0.4], en: 4.3, alt: 0.1 } : { p: [-7.4, 1.05, 4.6], b: [0.1, 1.05, -0.95], en: 6.5, alt: 0.12 }, X = (q, o) => c3[0] + cy * q[0] + sy * q[2] + (o || 0), Zz = (q) => c3[1] - sy * q[0] + cy * q[2], c = D.cam, uz = Math.hypot(k.p[0] - k.b[0], k.p[1] - k.b[1], k.p[2] - k.b[2]);
    { /* toz: tekerlerin ve nalların ardında */ const e = E.L[0], r = Math.random, T = D.toz, ps = e.pc ?? th, sp = Math.sin(ps), cp = Math.cos(ps); if (r() < dt * 26) { const w = r() < 0.5 ? 0.82 : -0.82, u_ = -0.4 - r() * 0.6; T.sac(e.ax + sp * u_ + cp * w, 0.18, e.az + cp * u_ - sp * w, sp * v * 0.3 + r() - 0.5, 0.6 + r(), cp * v * 0.3 + r() - 0.5, 1.4 + r() * 1.2, 0.5, 2.6 + r(), 0.3, 1); } for (const o of E.olay) if (r() < 0.7) T.sac(o[0], 0.1, o[1], sp * v * 0.1 + r() - 0.5, 0.5 + r() * 0.6, cp * v * 0.1 + r() - 0.5, 0.7 + r() * 0.4, 0.22, 1.2, 0.34, 1, 2.2); }
    // takım kutunun enini doldurur; dünyanın ufku kemerin üst yarısına düşer
    const fovY = 2 * Math.atan(((k.en / w) * h) / 2 / uz) * DER; c.fov = fovY; c.position.set(X(k.p), k.p[1] + 0.02 * Math.sin(this.t * 7.3) + 0.012 * Math.sin(this.t * 11.9), Zz(k.p)); c.up.set(0, 1, 0); c.lookAt(X(k.b), k.b[1], Zz(k.b)); const kay = kem[0] ? (kem[0].y + kem[0].h - h * 0.5) - (0.5 * h * (k.b[1] - k.alt)) / Math.tan((fovY / 2) / DER) / uz : 0; c.setViewOffset(w, h, 0, -kay, w, h); c.updateProjectionMatrix(); c.updateMatrixWorld();
    // güneş takımla döner: hep kameranın arkasından ve yandan vursun
    const H = this.hava; D.HV.sec({ ...H, hG: H.hG * 1.38, gun: [(dik ? -62 : -84) + this.azY * th * DER, Math.max(24, H.gun[1])] }, true); D.adim(dt, this.t); E.adim(dt, c, dt); D.pist.yaz(); D.golge({ x: c3[0] - sy, y: 0, z: c3[1] - cy }, 13); }

  // ---------- stüdyo pencereleri ----------
  studyoCiz() { if (this.tip !== 'atolye') this.yer.visible = false; const { r, gun } = this, p = r.toneMappingExposure, g = U.uGece.value; r.toneMappingExposure = STUDYO.poz; U.uGece.value = 0; gun.shadow.needsUpdate = true; r.setClearColor(0x000000, 0); r.render(this.s2, this.c2); r.toneMappingExposure = p; U.uGece.value = g; }
  isik([az, yk], c, R) { const v = new THREE.Vector3(...yon(az, yk)).normalize(), S = this.gun.shadow.camera; this.gun.target.position.set(...c); this.gun.position.copy(this.gun.target.position).addScaledVector(v, R * 2 + 6); Object.assign(S, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: R * 4 + 14 }); S.updateProjectionMatrix(); this.gun.target.updateMatrixWorld(); this.dolu.position.set(-v.x, 0.55, -v.z).multiplyScalar(20); }
  bak(k, X = 0, oran = k.en / k.boy) { const c = this.c2, l = Math.hypot(...k.y), h = k.h; c.aspect = oran; c.fov = 2 * Math.atan(h / 2 / k.u) * DER; c.clearViewOffset(); c.position.set(X + k.c[0] + (k.y[0] / l) * k.u, k.c[1] + (k.y[1] / l) * k.u, k.c[2] + (k.y[2] / l) * k.u); c.up.set(0, 1, 0); c.lookAt(X + k.c[0], k.c[1], k.c[2]); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.isik(k.gun, [X + k.c[0], k.c[1], k.c[2]], k.R); }
  dur(i, o = {}) { this.E2.ver(i, { x: 0, z: 0, th: 0, v: 0, yan: 0, kir: 0, ter: 0, yor: 0, on: 0, cek: 0, bakis: 0, ofke: 0, zafer: 0, sevinc: 0, sars: 0, gev: 0, gor: 1, dinlen: 0, ...o }); }
  // at portresinde bakılan nokta: ağız ucu kadrajın sağına (sx), kulak tepesi üstüne (sy) otursun. k: at yuvası, en/boy: görünen alan (m)
  basHedef(k, en, boy, sx = 0.37, sy = 0.425) { const { n, r, u } = this.bEks, A = this.E2.at, h = A.satir(k) + this.bNo * 12, a = tasi(A.D, h, 0, 1.68, 1.625), t = tasi(A.D, h, 0, 2.27, 1.22), nk = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], x = nk(a, r) - sx * en, y = Math.max(nk(t, u), 2.0) - sy * boy, z = (nk(a, n) + nk(t, n)) / 2; return [0, 1, 2].map((i) => r[i] * x + u[i] * y + n[i] * z); }
  // görünecekleri seç: at (yuva listesi), sur, ar, kay, dal
  sec(o) { const E = this.E2; E.at.K.forEach((q, k) => { q.gor = o.at && o.at.includes(k) ? 1 : 0; q.d2 = 0; }); E.sur.K.forEach((q, k) => { q.gor = o.sur === k ? 1 : 0; q.d2 = 0; }); E.ar.K.forEach((q, k) => { q.gor = o.ar === k ? 1 : 0; q.d2 = 0; }); if (!o.kay) E.kay.m.visible = false; if (!o.dal) E.dal.visible = false; E.at.yolla(); E.sur.yolla(); E.ar.yolla(); }
  oyna(sn, dt = 0.12) { const c = this.c2; c.clearViewOffset(); c.fov = 60; c.aspect = 1; c.position.set(0, 3, 16); c.lookAt(0, 1, -1); c.updateProjectionMatrix(); c.updateMatrixWorld(); for (let t = 0; t < sn; t += dt) this.E2.adim(dt, c, dt); }

  atolyeKur({ takim, kir, ten }) { this.E2.kur([{ takim, don: ['doru', 'doru', 'doru', 'doru'], ten: ten || TEN[0] }]); this.dur(0, { kir }); this.oyna(0.3); this.don.v = 0; }
  atolyeAdim(dt) { const q = this.don; q.a += (this.tut ? 0 : 0.34 * dt) + q.v * dt; q.v *= Math.exp(-dt * 2.4); this.dur(0, { kir: this.veri.kir || 0 }); const c = this.c2, C = [0, 0.6, -1.72], u = 7, w = this.w, h = this.h, y = clamp(q.h, 0.05, 0.9); c.aspect = w / h; c.fov = 2 * Math.atan(Math.max(1.0, (2.2 * h) / w) / u) * DER; c.clearViewOffset(); const cx = C[0] + Math.sin(q.a) * u * Math.cos(y), cz = C[2] + Math.cos(q.a) * u * Math.cos(y); c.position.set(cx, C[1] + u * Math.sin(y), cz); c.up.set(0, 1, 0); c.lookAt(...C); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.E2.adim(dt, c, dt); this.isik([this.azY * (q.a * DER) - 52, 42], C, 3); this.sec({ ar: 0 }); this.yer.visible = true; }

  atKur(o) { this.E2.kur([{ takim: o.takim, don: [o.don, 'doru', 'doru', 'doru'], ton: [o.ton, 1, 2, 3], yorJ: [o.yor, 0, 0, 0], ten: TEN[0] }]); this.dur(0); this.oyna(1.2 + 2 * hash(o.ton, 5)); }
  atAdim(dt) { this.dur(0); this.oynaBir(dt); const h = Math.max(1.3, (0.9 * this.h) / this.w), c = this.basHedef(0, (h * this.w) / this.h, h, 0.34, 0.4), q = this.hdf && !this.ilk ? 1 - Math.exp(-dt * 1.6) : 1; this.hdf = q === 1 ? c : this.hdf.map((v, i) => v + (c[i] - v) * q); this.bak({ ...KADRAJ.bas, h, c: this.hdf }, 0, this.w / this.h); this.sec({ at: [0] }); }
  surKur(o) { this.E2.kur([{ takim: o.takim, don: ['doru', 'doru', 'doru', 'doru'], ten: TEN[o.ten || 0] }]); this.dur(0, { zafer: o.zafer || 0 }); this.oyna(1 + 2 * hash(o.ten || 0, 7)); }
  surAdim(dt) { this.dur(0, { zafer: this.veri.zafer || 0 }); this.oynaBir(dt); const k = KADRAJ.yarim, h = this.veri.zafer ? Math.max(2.09, (1.9 * this.h) / this.w) : Math.max(0.86, (0.66 * this.h) / this.w); this.bak({ ...k, h, c: [k.c[0], (this.veri.zafer ? 3.34 : 2.42) - h / 2, k.c[2]] }, 0, this.w / this.h); this.sec({ sur: 0, dal: this.veri.zafer }); }
  oynaBir(dt) { const c = this.c2; c.clearViewOffset(); c.fov = 60; c.aspect = 1; c.position.set(0, 3, 16); c.lookAt(0, 1, -1); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.E2.adim(dt, c, dt); }

  // ---------- portreler ----------
  // sayfadaki boş tuvalleri doldurur: <canvas data-p='{"tip":"bas",…}'>. Aynı istek bir daha çekilmez
  doldur(kok) {
    const L = [...kok.querySelectorAll('canvas[data-p]')].filter((c) => c._p !== c.dataset.p), yeni = new Map(); for (const c of L) if (!this.B.has(c.dataset.p)) yeni.set(c.dataset.p, JSON.parse(c.dataset.p)); if (yeni.size) this.cek(yeni); for (const c of L) { const b = this.B.get(c.dataset.p); if (!b) continue; if (c.width !== b.width || c.height !== b.height) { c.width = b.width; c.height = b.height; } else c.getContext('2d').clearRect(0, 0, c.width, c.height); c.getContext('2d').drawImage(b, 0, 0); c._p = c.dataset.p; c.classList.add('dolu'); } return L.length; }
  // istekler sekiz takımlık dilimlere dizilir: atlar dörderli yuvalara, arabacılar takım başına bir
  cek(istek) {
    const DL = []; const yuva = (f) => { let d = DL.find((q) => q.Y.some(f) || q.Y.length < 8); if (!d) DL.push((d = { Y: [], C: [] })); let i = d.Y.findIndex(f); if (i < 0) { d.Y.push({ don: [], ton: [], yorJ: [] }); i = d.Y.length - 1; } return [d, i]; };
    for (const [k, o] of istek) { if (o.tip === 'bas') { const [d, i] = yuva((y) => y.takim === o.takim && y.don.length < 4 && !y.v), y = d.Y[i]; y.takim = o.takim; y.don.push(o.don); y.ton.push(o.ton); y.yorJ.push(o.yor || 0); d.C.push({ k, o, i, j: y.don.length - 1 }); } else if (o.tip === 'takim') { const [d, i] = yuva(() => false), y = d.Y[i]; Object.assign(y, { takim: o.takim, don: o.don, ton: [1, 2, 3, 4], yorJ: null, ten: TEN[o.ten || 0], v: 14.5 }); d.C.push({ k, o, i, j: 0 }); } else { const [d, i] = yuva((y) => y.takim === o.takim && y.ten === undefined && !y.v && !o.zafer && !y.zafer), y = d.Y[i]; y.takim = o.takim; y.ten = TEN[o.ten || 0]; y.zafer = o.tip === 'zafer' ? 1 : 0; d.C.push({ k, o, i, j: 0 }); } }
    const { r } = this, E = this.E2, canli = this.tip, ks = this.kenar, or = r.getPixelRatio(), bw = this.tuv.width, bh = this.tuv.height, poz = r.toneMappingExposure, g = U.uGece.value; r.setPixelRatio(1); r.toneMappingExposure = STUDYO.poz; U.uGece.value = 0; r.setClearColor(0x000000, 0);
    this.yer.visible = false; for (const d of DL) {
      for (const y of d.Y) { while (y.don.length < 4) { y.don.push('doru'); if (y.ton) y.ton.push(0); if (y.yorJ) y.yorJ.push(0); } y.ten ||= TEN[0]; } E.kur(d.Y); d.Y.forEach((y, i) => { this.dur(i, { v: y.v || 0, on: y.v ? 0.8 : 0, zafer: y.zafer || 0 }); if (y.yorJ === null) E.L[i].o.yorJ = undefined; }); this.oyna(1.6);
      for (const c of d.C) { const K = KADRAJ[c.o.tip], w = K.en * ks, h = K.boy * ks; if (this.tuv.width !== w || this.tuv.height !== h) r.setSize(w, h, false); if (c.o.tip === 'takim') { /* dizgin ve kamçı da görünsün: yalnız bu takımla bir adım */ d.Y.forEach((y, i) => { E.L[i].gor = i === c.i ? 1 : 0; }); this.bak(K); E.adim(0.0001, this.c2, 0.0001); d.Y.forEach((y, i) => { E.L[i].gor = 1; }); this.sec({ at: [0, 1, 2, 3].map((j) => c.i * 4 + j), sur: c.i, ar: c.i, kay: 1 }); } else { if (c.o.tip === 'zafer') { d.Y.forEach((y, i) => { E.L[i].gor = i === c.i ? 1 : 0; }); this.oyna(0.12); d.Y.forEach((y, i) => { E.L[i].gor = 1; }); } this.bak(c.o.tip === 'bas' ? { ...K, c: this.basHedef(c.i * 4 + c.j, (K.h * K.en) / K.boy, K.h) } : K, 0); this.sec(c.o.tip === 'bas' ? { at: [c.i * 4 + c.j] } : { sur: c.i, dal: c.o.tip === 'zafer' }); } this.gun.shadow.needsUpdate = true; r.render(this.s2, this.c2); const b = document.createElement('canvas'); b.width = K.en; b.height = K.boy; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(this.tuv, 0, 0, K.en, K.boy); this.B.set(c.k, b); }
    }
    r.toneMappingExposure = poz; U.uGece.value = g; r.setPixelRatio(or); r.setSize(Math.round(bw / or), Math.round(bh / or), false); if (this.B.size > 160) for (const k of [...this.B.keys()].slice(0, 60)) this.B.delete(k); if (['atolye', 'at', 'sur'].includes(canli)) { this[canli + 'Kur'](this.veri); } this.olc = this.el ? 1 : 0; }
}
void lerp;
