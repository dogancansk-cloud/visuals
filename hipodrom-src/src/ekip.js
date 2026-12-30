import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { boya } from './boya.js';
import { F, aci } from './fizik.js';
import { TY } from './enkaz.js';
import { DORTLU } from './dortlu.js';

// Bir ekip: dört at (ortadaki ikisi boyundurukta, dıştakiler çeki kayışında), araba, sürücü, dizginler.
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), EX = V(1, 0, 0), EZ = V(0, 0, 1), KIM = new THREE.Quaternion();
const _a = V(), _b = V(), _c = V(), _d = V(), _q = new THREE.Quaternion();
const yumus = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

export const TAKIMLAR = [
  { ad: 'kirmizi', renk: [0.32, 0.064, 0.050], at: [[0.455, 0.455, 0.48], [0.105, 0.10, 0.108], 1], yele: [1.55, 1.5, 1.6] },    // demir kırı atlar
  { ad: 'mavi', renk: [0.068, 0.132, 0.30], at: [[0.215, 0.102, 0.055], [0.042, 0.033, 0.03], 0], yele: [0.75, 0.62, 0.58] },   // doru: kızıl kahve gövde, kara yele ve bacak
  { ad: 'yesil', renk: [0.085, 0.195, 0.096], at: [[0.118, 0.074, 0.049], [0.04, 0.033, 0.03], 0], yele: [0.7, 0.62, 0.6] },     // yağız
  { ad: 'beyaz', renk: [0.70, 0.66, 0.555], at: [[0.585, 0.57, 0.525], [0.27, 0.255, 0.24], 0.5], yele: [6.4, 6.1, 5.8] },      // kır (açık)
];
const AT_X = [1.35, 0.45, -0.45, -1.35], AT_Z = [-0.14, 0, 0, -0.14], AT_FAZ = [0.0, 0.33, 0.61, 0.17];

export function ortakMalzeme() {
  return {
    kosum: boya({ ad: 'kosum', tur: ['DURUS', 'KISI'], olcek: 2.4, firca: 0.3, leke: 0.3, tarama: 0.15, parlak: [0.26, 0.19, 0.08, 16] }),
    kasa: boya({ ad: 'kasa', tur: ['DURUS', 'KISI'], olcek: 1.8, firca: 0.4, leke: 0.36, tarama: 0.2, parlak: [0.20, 0.15, 0.06, 14] }),
    deri: boya({ ad: 'deri', tur: ['DURUS', 'KISI'], olcek: 2.6, firca: 0.3, leke: 0.3, tarama: 0.15 }),
    kayis: boya({ ad: 'kayis', cift: true, renk: [0.20, 0.135, 0.085], olcek: 3, firca: 0.2, leke: 0.2, tarama: 0, cizgi: 0.16 }),
  };
}
function takimMalzeme(t) {
  const [renk, renk2, benek] = t.at;
  return {
    govde: boya({ ad: 'at_' + t.ad, tur: ['AT', 'DURUS', 'KISI'], renk, renk2, benek, olcek: 1.3, firca: 0.26, leke: 0.24, tarama: 0.14 }),
    sac: boya({ ad: 'yele_' + t.ad, tur: ['RUZGAR', 'DURUS', 'KISI'], cift: true, renk: t.yele, olcek: 2.0, firca: 0.4, leke: 0.3, tarama: 0.1, esnek: 0.45, cizgi: 0.5 }),
    takim: boya({ ad: 'kasa_' + t.ad, tur: ['DURUS', 'KISI'], cift: true, renk: t.renk, olcek: 1.6, firca: 0.36, leke: 0.36, tarama: 0.2 }),
    tunik: boya({ ad: 'tunik_' + t.ad, tur: ['RUZGAR', 'DURUS', 'KISI'], renk: t.renk, olcek: 2.2, firca: 0.36, leke: 0.3, tarama: 0.18, esnek: 0.6 }),
  };
}

function atKur(K, mal, ortak, ayrinti) {
  const kok = SkeletonUtils.clone(K.at.scene); let isk = null;
  kok.traverse(o => {
    if (!o.isSkinnedMesh) return; o.frustumCulled = false; isk = o.skeleton;
    if (o.name === 'AtGovde') { o.material = mal.govde; o.visible = ayrinti; o.castShadow = ayrinti; }
    else if (o.name === 'AtGovde_1') { o.material = mal.govde; o.visible = !ayrinti; o.castShadow = !ayrinti; }
    else if (o.name === 'AtKosum') { o.material = ortak.kosum; o.visible = ayrinti; } else if (o.name === 'AtKosum_1') { o.material = ortak.kosum; o.visible = !ayrinti; }
    else if (o.name === 'AtSac') o.material = mal.sac;
  });
  const mikser = new THREE.AnimationMixer(kok), h = {};
  for (const c of K.at.animations) { h[c.name] = mikser.clipAction(c); if (c.name === 'Dusme' || c.name === 'Sicra') { h[c.name].setLoop(THREE.LoopOnce, 1); h[c.name].clampWhenFinished = c.name === 'Dusme'; } else h[c.name].play(); h[c.name].setEffectiveWeight(0); }
  const kemik = ad => isk.bones.find(b => b.name === ad), yerel = (b, x, y, z) => V(x, y, z).applyMatrix4(isk.boneInverses[isk.bones.indexOf(b)]);
  const bas = kemik('Head'), govde = kemik('Torso2');
  return { kok, mikser, h, bas, govde, gemL: yerel(bas, 0.088, 1.565, 1.555), gemR: yerel(bas, -0.088, 1.565, 1.555), kolanL: yerel(govde, 0.405, 1.08, 0.36), kolanR: yerel(govde, -0.405, 1.08, 0.36),
    ayak: ['FFL', 'FFR', 'FFBL', 'FFBR'].map(kemik), havada: [true, true, true, true], sure: K.at.animations.find(c => c.name === 'Dortnala').duration };
}

function surucuKur(K, mal, ortak) {
  const kok = SkeletonUtils.clone(K.surucu.scene), k = {}, sira = [];
  kok.traverse(o => { if (o.isSkinnedMesh) { o.frustumCulled = false; o.castShadow = true; o.material = o.name === 'SurucuTunik' ? mal.tunik : ortak.deri; } });
  kok.updateMatrixWorld(true);
  kok.traverse(o => {
    if (!o.isBone) return;
    const e = o.parent.isBone ? k[o.parent.name] : null, ust = new THREE.Quaternion(); o.parent.getWorldQuaternion(ust);
    k[o.name] = { b: o, e, ust, rest: o.getWorldQuaternion(new THREE.Quaternion()), p: o.getWorldPosition(V()), D: new THREE.Quaternion(), W: new THREE.Quaternion(), y0: o.position.clone(), ayar: false, yon: null };
    sira.push(k[o.name]);
  });
  const yon = (a, b) => k[b].p.clone().sub(k[a].p).normalize();
  for (const s of ['L', 'R']) { k['UstKol' + s].yon = yon('UstKol' + s, 'OnKol' + s); k['OnKol' + s].yon = yon('OnKol' + s, 'El' + s); k['El' + s].yon = yon('El' + s, 'Parmak' + s); k['Parmak' + s].yon = k['El' + s].yon.clone(); k['Uyluk' + s].yon = yon('Uyluk' + s, 'Baldir' + s); k['Baldir' + s].yon = yon('Baldir' + s, 'Ayak' + s); }
  return { kok, k, sira };
}
// Duruş: her kemiğe model uzayında dönme verilir (D); verilmeyen kemik üstündekini izler.
function pozUygula(S) {
  for (const k of S.sira) {
    if (!k.ayar) k.D.copy(k.e ? k.e.D : KIM);
    k.W.copy(k.D).multiply(k.rest); k.b.quaternion.copy(k.e ? k.e.W : k.ust).invert().multiply(k.W); k.ayar = false;
  }
}
const yonel = (k, x, y, z) => { k.D.setFromUnitVectors(k.yon, _a.set(x, y, z).normalize()); k.ayar = true; };
const govde = (k, ex, ez) => { _q.setFromAxisAngle(EZ, ez); k.D.setFromAxisAngle(EX, ex).premultiply(_q); k.ayar = true; };
/** Sürüş duruşu. p: egil (-1..1, + sola yatar), on (0..1 öne eğilme), kamci (0..1, yoksa -1), zip (sarsıntı, m) */
function surusPozu(S, p) {
  const k = S.k, e = p.egil, on = p.on;
  govde(k.Kalca, 0.06 + 0.05 * on, -e * 0.22); k.Kalca.b.position.copy(k.Kalca.y0); k.Kalca.b.position.y -= 0.07 + 0.02 * on - p.zip;
  govde(k.Bel, 0.14 + 0.10 * on, -e * 0.34); govde(k.Gogus, 0.24 + 0.14 * on, -e * 0.42); govde(k.Boyun, 0.14 + 0.08 * on, -e * 0.30); govde(k.Kafa, -0.02, -e * 0.15);
  for (const [s, i] of [['L', 1], ['R', -1]]) {
    yonel(k['Uyluk' + s], i * 0.10 + e * 0.05, -0.90, 0.42); yonel(k['Baldir' + s], i * 0.02, -0.93, -0.36); k['Ayak' + s].D.identity(); k['Ayak' + s].ayar = true;
    const cek = i * e * 0.5;                                                         // sola dönerken sol el dizgini çeker
    let ux = i * 0.20, uy = -0.66 - cek * 0.1, uz = 0.72 - cek * 0.5, ox = -i * 0.10, oy = 0.06, oz = 0.99 - Math.max(0, cek) * 0.3;
    if (s === 'R' && p.kamci >= 0) {                                                 // kamçı: kolu kaldır, öne savur, topla
      const t = p.kamci, w1 = yumus(0, 0.26, t) * (1 - yumus(0.30, 0.48, t)), w2 = yumus(0.30, 0.48, t) * (1 - yumus(0.55, 1, t)), w0 = 1 - w1 - w2;
      ux = ux * w0 - 0.30 * w1 - 0.28 * w2; uy = uy * w0 + 0.35 * w1 - 0.20 * w2; uz = uz * w0 - 0.35 * w1 + 0.90 * w2;
      ox = ox * w0 - 0.15 * w1 - 0.12 * w2; oy = oy * w0 + 0.90 * w1 - 0.35 * w2; oz = oz * w0 - 0.30 * w1 + 0.93 * w2;
    }
    yonel(k['UstKol' + s], ux, uy, uz); yonel(k['OnKol' + s], ox, oy, oz); yonel(k['El' + s], ox, oy - 0.08, oz); yonel(k['Parmak' + s], -i * 0.30, -0.80, -0.35);   // parmaklar dizgini kavrar
  }
  pozUygula(S);
}
function dusmePozu(S) {
  const k = S.k; govde(k.Kalca, -0.2, 0); govde(k.Gogus, -0.35, 0.1);
  for (const [s, i] of [['L', 1], ['R', -1]]) { yonel(k['UstKol' + s], i * 0.8, 0.55, 0.2); yonel(k['OnKol' + s], i * 0.5, 0.8, 0.3); yonel(k['Uyluk' + s], i * 0.28, -0.9, 0.35); yonel(k['Baldir' + s], i * 0.1, -0.7, -0.6); }
  pozUygula(S);
}

const KS = 10, TAHTA = new THREE.BoxGeometry(1, 1, 1); TAHTA.setAttribute('aRenk', new THREE.BufferAttribute(new Float32Array(24 * 4).map((_, i) => [0.40, 0.26, 0.15, 1][i % 4]), 4));
/** Dizgin, çeki kayışı ve kamçı: iki nokta arasında sarkan, kameraya dönük şeritler. */
class Kayis {
  constructor(n, mal) {
    const nv = n * (KS + 1) * 2, P = new Float32Array(nv * 3), Nn = new Float32Array(nv * 3), C = new Float32Array(nv * 4).fill(1), I = [];
    for (let i = 0; i < nv; i++) Nn[i * 3 + 1] = 1;
    for (let k = 0; k < n; k++) for (let j = 0; j < KS; j++) { const a = (k * (KS + 1) + j) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(), pa = new THREE.BufferAttribute(P, 3); pa.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', pa); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setAttribute('aRenk', new THREE.BufferAttribute(C, 4)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2)); g.setIndex(I);
    this.P = P; this.g = g; this.ag = new THREE.Mesh(g, mal); this.ag.frustumCulled = false; this.k = 0;
  }
  koy(a, b, sark, en, kam) {
    const P = this.P; let o = this.k++ * (KS + 1) * 6;
    for (let j = 0; j <= KS; j++) {
      const t = j / KS, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t - sark * 4 * t * (1 - t), z = a.z + (b.z - a.z) * t;
      _c.set(b.x - a.x, b.y - a.y - sark * 4 * (1 - 2 * t), b.z - a.z); _d.set(kam.x - x, kam.y - y, kam.z - z); _c.cross(_d).normalize().multiplyScalar(en / 2);
      P[o++] = x + _c.x; P[o++] = y + _c.y; P[o++] = z + _c.z; P[o++] = x - _c.x; P[o++] = y - _c.y; P[o++] = z - _c.z;
    }
  }
  bitir() { this.P.fill(0, this.k * (KS + 1) * 6); this.k = 0; this.g.attributes.position.needsUpdate = true; }
}

export class Ekip {
  constructor(K, i, ortak, oyuncu) {
    const t0 = TAKIMLAR[i % 4], kt = i >= 4 ? 0.8 : 1, t = { ...t0, at: [t0.at[0].map(v => v * kt), t0.at[1].map(v => v * kt), t0.at[2]] }; this.t = t; this.i = i; this.mal = takimMalzeme(t);      // takımın ikinci arabasının atları bir ton koyu
    this.kok = new THREE.Group(); this.atlar = new THREE.Group(); this.araba = new THREE.Group(); this.yalpa = new THREE.Group(); this.ic = new THREE.Group();
    this.kok.add(this.atlar, this.araba); this.araba.add(this.yalpa); this.yalpa.add(this.ic);
    this.at = AT_X.map((x, j) => { const a = atKur(K, this.mal, ortak, oyuncu); a.kok.position.set(x, 0, -0.446 + AT_Z[j]); a.h.Dortnala.time = AT_FAZ[j] * a.sure; a.h.Yuru.time = AT_FAZ[j] * 1.2; a.h.Dur.time = j * 0.8; this.atlar.add(a.kok); return a; });
    const ar = K.araba.scene.clone(true);
    ar.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.name === 'KasaTakim' ? this.mal.takim : ortak.kasa; } });
    this.tekerL = ar.getObjectByName('TekerL'); this.tekerR = ar.getObjectByName('TekerR'); this.ic.add(ar); this.model = ar;
    this.ev = { model: [ar.position.clone(), ar.quaternion.clone()], teker: [this.tekerL, this.tekerR].map(t => [t.position.clone(), t.quaternion.clone(), t.parent]) };
    // kazada parçaları taşıyan boş düğümler (konumları katı cisimlerden gelir) ve kırık tahtalar
    this.gG = new THREE.Group(); this.sG = new THREE.Group(); this.tG = [new THREE.Group(), new THREE.Group()]; this.kok.add(this.gG, this.sG, this.tG[0], this.tG[1]);
    this.tahta = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(TAHTA, ortak.kasa); m.visible = false; m.castShadow = true; this.kok.add(m); return m; });
    this.surucu = surucuKur(K, this.mal, ortak); this.surucu.kok.position.set(0, 0.575, 0.03); this.ic.add(this.surucu.kok);
    this.kayis = new Kayis(12, ortak.kayis); this.kok.add(this.kayis.ag);
    this.nal = []; this.psi0 = 0; this.kamciT = -1; this.uc = V(); this.kz = null; this.zip = 0; this.egil = 0; this.dusW = 0; this.dusBas = false; this.sicW = 0;
  }
  /** Takımın rengini (0..3) ve dörtlünün donunu giydirir; yarıştan yarışa değişir. ton: aynı dörtlüyü koşan ikinci ekibin atları biraz koyudur. */
  giydir(takim, dortlu, ton = 1) {
    const r = TAKIMLAR[takim].renk, d = DORTLU[dortlu].don, m = this.mal, koy = (u, v, k = 1) => u.value.set(v[0] * k, v[1] * k, v[2] * k);
    koy(m.takim.uniforms.uRenk, r); koy(m.tunik.uniforms.uRenk, r); koy(m.govde.uniforms.uRenk, d.g, ton); koy(m.govde.uniforms.uRenk2, d.k, ton); m.govde.uniforms.uBenek.value = d.b; koy(m.sac.uniforms.uRenk, d.y, ton);
  }
  /** b: fizik birimi. kam: kamera konumu. */
  guncelle(b, dt, kam, zaman, E) {
    const hz = Math.min(1, b.v / F.VMAX), kaza = b.durum === 'kaza', dustu = b.at === 'dustu';
    this.atlar.position.set(b.x, 0, b.z); this.atlar.rotation.y = b.th;
    // at yürüyüşü: dur → yürü → dörtnal
    const fK = yumus(2.2, 5.5, b.v), fY = yumus(0.15, 1.2, b.v) * (1 - fK), fD = 1 - fK - fY, frek = 1.55 + 0.95 * hz, yat = THREE.MathUtils.clamp(-b.donus * b.v * 0.012, -0.14, 0.14);
    // düşme: dört at da yan yatar (biraz ayrı anlarda, ayrı yönlere); kalkınca yürüyüşe döner. Sıçrama: enkazın üstünden atlar.
    if (dustu && !this.dusBas) { this.dusBas = true; this.at.forEach((a, j) => { a.h.Dusme.reset().play(); a.h.Dusme.time = 0; a.h.Dusme.setEffectiveTimeScale(0.75 + 0.6 * ((j * 7 + this.i * 3) % 4) / 4); a.kok.rotation.y = (((j * 5 + this.i) % 5) - 2) * 0.3; a.kok.scale.x = (j + this.i) % 2 ? -1 : 1; a.dz = (((j * 3 + this.i * 2) % 4) - 1.5) * 0.42; }); }
    this.dusW += ((dustu ? 1 : 0) - this.dusW) * (1 - Math.exp(-dt * (dustu ? 14 : 1.1)));
    if (!dustu && this.dusBas && this.dusW < 0.02) { this.dusBas = false; for (const a of this.at) { a.h.Dusme.stop(); a.kok.rotation.y = 0; a.kok.scale.x = 1; a.dz = 0; } }
    if (this.dusBas) this.at.forEach((a, j) => { a.kok.position.z = -0.446 + AT_Z[j] + (a.dz || 0) * this.dusW; });
    const sic = b.sicra > 0.02 && !kaza; if (sic && this.sicW === 0) for (const a of this.at) a.h.Sicra.reset().play();
    this.sicW = sic ? Math.min(1, this.sicW + dt * 8) : Math.max(0, this.sicW - dt * 6);
    const kalan = (1 - this.dusW) * (1 - this.sicW * 0.85);
    for (const a of this.at) {
      a.h.Dortnala.setEffectiveWeight(fK * kalan); a.h.Yuru.setEffectiveWeight(fY * kalan); a.h.Dur.setEffectiveWeight(fD * kalan); a.h.Dusme.setEffectiveWeight(this.dusW); a.h.Sicra.setEffectiveWeight(this.sicW * 0.85 * (1 - this.dusW));
      a.h.Dortnala.setEffectiveTimeScale(frek * a.sure); a.h.Yuru.setEffectiveTimeScale(0.7 + b.v * 0.4); a.mikser.update(dt); a.kok.rotation.z = yat;
    }
    this.atlar.rotation.x = b.tokez > 0 ? Math.sin(Math.min(1, b.tokez / 0.75) * Math.PI) * 0.09 : 0;                  // tökezleme: öne kapanır
    if (b.olay.includes('kamci')) this.kamciT = 0;
    if (this.kamciT >= 0) { this.kamciT += dt / 0.55; if (this.kamciT >= 1) this.kamciT = -1; }
    if (!kaza) {
      this.araba.position.set(b.ax, 0, b.az); this.araba.rotation.y = b.psi;
      const s = b.fi >= 0 ? -1 : 1; this.yalpa.position.set(s * F.IZ, 0, 0); this.yalpa.rotation.z = b.fi; this.ic.position.set(-s * F.IZ, 0, 0);
      // araba yaysızdır: kumda tıkırdar, atların adımıyla hafifçe yaylanır (kayarken daha çok)
      const sars = hz * (0.017 + 0.035 * Math.min(1, Math.abs(b.u) / 3)), zt = zaman + this.i * 3.7; this.zip = Math.sin(zt * 23) * sars + Math.sin(zt * 37.1 + 1.3) * sars * 0.6 + Math.sin(zt * 15.7 + 0.4) * sars * 0.8;
      this.ic.position.y = Math.abs(this.zip) * 1.1 + 0.012 * hz * (1 + Math.sin(zt * 16.3)) + b.hop; this.ic.rotation.x = this.zip * 0.75 - b.hopV * 0.03; this.ic.rotation.z = Math.sin(zt * 19.3 + 2) * sars * 0.5;
      // hasarlı teker yalpalar
      this.tekerL.rotation.z = b.teker[0] < 0.55 ? Math.sin(this.tekerL.rotation.x) * (0.55 - b.teker[0]) * 0.32 : 0; this.tekerR.rotation.z = b.teker[1] < 0.55 ? Math.sin(this.tekerR.rotation.x) * (0.55 - b.teker[1]) * 0.32 : 0;
      const psiH = dt > 0 ? aci(b.psi - this.psi0) / dt : 0, vl = b.v * Math.cos(aci(b.th - b.psi)); this.psi0 = b.psi;
      this.tekerL.rotation.x += (vl - psiH * F.IZ) * dt / 0.5; this.tekerR.rotation.x += (vl + psiH * F.IZ) * dt / 0.5;
      this.egil += (THREE.MathUtils.clamp(b.dir * 0.6 + b.yan * 0.06, -1, 1) - this.egil) * (1 - Math.exp(-dt * 6));
      surusPozu(this.surucu, { egil: this.egil, on: 0.3 + 0.7 * hz, kamci: this.kamciT, zip: this.zip * 0.5 });
    } else this.kazaGuncelle(b, dt, E, kam);
    this.kok.updateMatrixWorld(true);
    // nal vuruşları (toz ve ses için)
    this.nal.length = 0;
    if (b.v > 1.5) for (const a of this.at) for (let j = 0; j < 4; j++) { const m = a.ayak[j].matrixWorld.elements, y = m[13], hv = y > 0.17; if (!hv && a.havada[j]) this.nal.push(m[12], m[14]); a.havada[j] = hv; }
    // dizginler, çeki kayışları, kamçı
    const ky = this.kayis; if (!kaza) ky.ag.visible = true;
    if (!kaza) {
      const S = this.surucu.k, eL = S.ElL.b.getWorldPosition(_a).clone(), eR = S.ElR.b.getWorldPosition(_a).clone();
      this.at.forEach((a, j) => {
        const el = j < 2 ? eL : eR, sark = 0.10 + 0.10 * (1 - hz);
        ky.koy(_a.copy(a.gemL).applyMatrix4(a.bas.matrixWorld), el, sark, 0.017, kam); ky.koy(_b.copy(a.gemR).applyMatrix4(a.bas.matrixWorld), el, sark, 0.017, kam);
        if (j === 0 || j === 3) ky.koy(_a.copy(j === 0 ? a.kolanR : a.kolanL).applyMatrix4(a.govde.matrixWorld), _b.set(j === 0 ? 0.42 : -0.42, 0.66, 0.50).applyMatrix4(this.ic.matrixWorld), 0.05, 0.030, kam);      // yedek atın tek çeki kayışı: iç yandan, kolandan arabaya
      });
      // kamçı: sağ elden yukarı-öne sap, ucunda gecikmeyle izleyen kayış
      S.ParmakR.b.getWorldPosition(_b); _c.copy(_b).sub(eR).normalize(); const sapUc = _d.copy(_b).addScaledVector(_c, 0.55).clone();
      const hedef = _a.copy(sapUc).addScaledVector(_c, 0.5); hedef.y -= 0.35; _c.set(-Math.sin(b.psi), 0, -Math.cos(b.psi)); hedef.addScaledVector(_c, 0.5 * hz);
      if (this.uc.lengthSq() === 0) this.uc.copy(hedef); this.uc.lerp(hedef, 1 - Math.exp(-dt * 14));
      ky.koy(_b, sapUc, 0, 0.022, kam); ky.koy(sapUc, this.uc, 0.06, 0.012, kam);
      ky.bitir();
    }
  }
  sifirla() {
    const S = this.surucu;
    if (this.kz) {
      this.ic.add(this.model); this.model.position.copy(this.ev.model[0]); this.model.quaternion.copy(this.ev.model[1]); this.model.scale.set(1, 1, 1);
      [this.tekerL, this.tekerR].forEach((t, s) => { this.ev.teker[s][2].add(t); t.position.copy(this.ev.teker[s][0]); t.quaternion.copy(this.ev.teker[s][1]); t.scale.set(1, 1, 1); });
      this.ic.add(S.kok); S.kok.position.set(0, 0.575, 0.03); S.kok.quaternion.identity(); S.kok.scale.set(1, 1, 1); this.tahta.forEach(t => { t.visible = false; }); this.kz = null;
    }
    this.uc.set(0, 0, 0); this.kamciT = -1; this.psi0 = 0; this.egil = 0; this.ic.rotation.set(0, 0, 0); this.dusW = 0; this.dusBas = false; this.atlar.rotation.x = 0;
    this.at.forEach((a, j) => { a.h.Dusme.stop(); a.h.Dusme.setEffectiveWeight(0); a.kok.rotation.y = 0; a.kok.scale.x = 1; a.dz = 0; a.kok.position.z = -0.446 + AT_Z[j]; });
  }
  /** Tekerlerin yere değdiği noktalar: [xL, zL, xR, zR] */
  tekerYer(b, o) { const c = Math.cos(b.psi) * F.IZ, s = Math.sin(b.psi) * F.IZ; o[0] = b.ax + c; o[1] = b.az - s; o[2] = b.ax - c; o[3] = b.az + s; return o; }
  /** Kazada araba, tekerler, tahtalar ve sürücü enkaz.js'teki katı cisimleri izler. */
  kazaGuncelle(b, dt, E, kam) {
    const S = this.surucu, U = E && E.birim[b.i]; if (!U || !U.govde) return;
    const koy = (g, body) => { const t = body.translation(), r = body.rotation(); g.position.set(t.x, t.y, t.z); g.quaternion.set(r.x, r.y, r.z, r.w); };
    if (!this.kz) {
      this.kok.updateMatrixWorld(true); this.kz = { t: 0 };
      koy(this.gG, U.govde.body); this.gG.updateMatrixWorld(true); this.gG.attach(this.model);
      [this.tekerL, this.tekerR].forEach((t, s) => { if (U.teker[s]) { koy(this.tG[s], U.teker[s].body); this.tG[s].updateMatrixWorld(true); this.tG[s].attach(t); } });
      koy(this.sG, U.surucu.body); this.sG.updateMatrixWorld(true); this.sG.attach(S.kok); S.kok.position.set(0, -0.92, 0); S.kok.quaternion.identity();
      U.tahta.forEach((p, n) => { const m = this.tahta[n]; if (m) { m.visible = true; m.scale.set(p.olcu[0] * 2, p.olcu[1] * 2, p.olcu[2] * 2); } });
    }
    this.kz.t += dt;
    koy(this.gG, U.govde.body); for (let s = 0; s < 2; s++) if (U.teker[s]) koy(this.tG[s], U.teker[s].body);
    U.tahta.forEach((p, n) => { if (this.tahta[n]) koy(this.tahta[n], p.body); });
    koy(this.sG, U.surucu.body);
    // sürücü: havadayken çırpınır, yerde uzanır
    const v = U.surucu.body.linvel(), hz = Math.hypot(v.x, v.y, v.z), k = S.k, c = Math.min(1, hz / 5), ft = this.kz.t * 9 + this.i;
    govde(k.Kalca, -0.15 * c, 0); govde(k.Gogus, -0.3 * c + 0.1, 0.1 * Math.sin(ft));
    for (const [s, i] of [['L', 1], ['R', -1]]) {
      yonel(k['UstKol' + s], i * (0.9 - 0.3 * c), 0.25 + 0.5 * c * Math.sin(ft + i), 0.2 * c); yonel(k['OnKol' + s], i * 0.6, 0.5 + 0.4 * c * Math.sin(ft * 1.3 + i * 2), 0.3);
      yonel(k['Uyluk' + s], i * 0.22, -0.95, 0.25 * c * Math.sin(ft * 0.8 + i)); yonel(k['Baldir' + s], i * 0.1, -0.85, -0.45 * c - 0.1);
    }
    pozUygula(S);
    // beline dolalı dizgin: atlar sürüklerken gergin
    const ky = this.kayis; ky.ag.visible = !!U.ip;
    if (U.ip) { const t = U.surucu.body.translation(); ky.koy(_a.set(b.x - Math.sin(b.th) * 1.3, 1.05, b.z - Math.cos(b.th) * 1.3), _b.set(t.x, t.y + 0.1, t.z), 0.05, 0.035, kam); ky.bitir(); }
  }
}
