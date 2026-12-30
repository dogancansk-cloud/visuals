import { O, spinaUzak, duvarUzak, ilerleme } from './olcu.js';

// Sürüş fiziği (çizimden bağımsız; Node'da da çalışır).
// Atlar çekici, araba römork: (x,z) boyunduruğun yerdeki izdüşümü, th atların baktığı yön, psi arabanın yönü.
// Yön açısı: ileri = (sin th, cos th), sol = (cos th, -sin th). th artarsa sola dönülür.
export const F = {
  L: 2.78,            // boyunduruk – dingil arası
  VMAX: 16.5, A0: 4.6, FREN: 7.0,
  R0: 1.25, AH0: 8.0, AH2: 6.6,   // atların dönüş hızı sınırı (rad/sn); isteyebilecekleri en büyük yanal ivme (yavaşken: hafif savrulur; hızlıyken: tutunma sınırının altında)
  GRIP: 6.8, GRIPK: 0.9,   // tekerin kumda tutunması; kaydıkça kuma gömülüp artar
  IZ: 0.8, CG: 0.9, K2: 1.15, DEVRIL: 0.74, G: 9.81,   // yarım iz, ağırlık merkezi, dönme ataleti, devrilme açısı
  RB: 1.75, RA: 1.05, BK: 0.15,   // çarpışma daireleri: atlar (boyunduruğun BK gerisinde), araba (dingilde)
  NEFES: 0.105, DOLUM: 0.11, ESIK: 0.52, YORGUN: 12.0,
};
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const aci = a => { a = (a + Math.PI) % (2 * Math.PI); return (a < 0 ? a + 2 * Math.PI : a) - Math.PI; };
const yanalSinir = v => F.AH0 - (F.AH0 - F.AH2) * clamp((v - 9.5) / 3.5, 0, 1);
export const donmeSiniri = v => Math.min(F.R0, yanalSinir(v) / Math.max(v, 1)) * Math.min(1, v / 2.5);
const N = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } };

export function birimYap(i, x, z, o = {}) {
  return { i, x, z, th: 0, psi: 0, v: 0, u: 0, fi: 0, om: 0, dir: 0, nefes: 1, yorgun: false, kamci: 0, kamciBekle: 0, guc: o.guc ?? 1, durum: 'yaris', s: ilerleme(x, z), sure: 0,
    yan: 0, donus: 0, surt: 0, olay: [], kaza: null, ax: x, az: z - F.L };
}
/** g: { gaz 0..1, fren 0..1, don -1..1 (+ sol), kamci } */
export function adim(b, g, dt) {
  if (b.durum === 'kaza') return kazaAdim(b, dt);
  const hd = clamp(g.don, -1, 1), hiz = Math.abs(hd) > Math.abs(b.dir) && hd * b.dir >= 0 ? 3.4 - 1.3 * clamp((b.v - 10) / 5, 0, 1) : 5.5;      // hızlıyken dümen daha yavaş açılır
  b.dir += clamp(hd - b.dir, -hiz * dt, hiz * dt);
  // nefes: hızlı koşu tüketir, yavaşlayınca dolar
  const yuk = Math.pow(b.v / F.VMAX, 3);
  b.nefes += (yuk > F.ESIK ? -F.NEFES * (yuk - F.ESIK) : F.DOLUM * (F.ESIK - yuk)) * dt;
  if (g.kamci && b.kamciBekle <= 0 && !b.yorgun && b.durum === 'yaris' && b.v > 1) { b.kamci = 1.3; b.kamciBekle = 0.9; b.nefes -= 0.06; b.olay.push('kamci'); }
  b.kamci = Math.max(0, b.kamci - dt); b.kamciBekle = Math.max(0, b.kamciBekle - dt);
  b.nefes = clamp(b.nefes, 0, 1); if (b.nefes <= 0) { if (!b.yorgun) b.olay.push('yorgun'); b.yorgun = true; } else if (b.yorgun && b.nefes >= 0.22) b.yorgun = false;
  const tepe = (b.yorgun ? F.YORGUN : F.VMAX * b.guc) + (b.kamci > 0 ? 1.5 : 0);
  let a;
  if (g.fren > 0) a = -F.FREN * g.fren;
  else if (g.gaz > 0) a = F.A0 * b.guc * (b.kamci > 0 ? 1.6 : 1) * g.gaz * Math.max(-0.5, 1 - Math.pow(b.v / tepe, 1.6));
  else a = -(0.9 + 0.03 * b.v);
  // atlar döner
  const r = b.dir * donmeSiniri(b.v); b.th += r * dt; b.donus = r;
  // araba römork gibi izler. u: dingilin yana kayma hızı (araba eksenine göre, + sola). Gereken yanal ivme tutunmayı aşarsa
  // teker kayar: arabanın arkası dışa savrulur, burnu viraja döner.
  const del = aci(b.th - b.psi), sd = Math.sin(del), vl = b.v * Math.cos(del), ist = b.v * sd / F.L * vl, tut = F.GRIP + F.GRIPK * Math.abs(b.u);
  let kuvvet;
  if (b.u === 0 && Math.abs(ist) <= tut) kuvvet = ist;
  else {
    kuvvet = (b.u !== 0 ? -Math.sign(b.u) : Math.sign(ist)) * tut;
    const u1 = b.u + (kuvvet - (b.v * sd - b.u) / F.L * vl) * dt;
    b.u = b.u !== 0 && u1 * b.u <= 0 && Math.abs(ist) <= F.GRIP ? 0 : u1;
  }
  b.psi += (b.v * sd - b.u) / F.L * dt;
  const d2 = aci(b.th - b.psi); if (Math.abs(d2) > 1.1) { b.psi = b.th - Math.sign(d2) * 1.1; b.u *= 0.6; }
  a -= 0.4 * Math.abs(b.u) + 0.10 * Math.abs(r) * b.v + b.surt; b.surt = 0;
  b.v = Math.max(0, b.v + a * dt);
  b.x += Math.sin(b.th) * b.v * dt; b.z += Math.cos(b.th) * b.v * dt;
  // yuvarlanma: dış tekerin üstünde devrilme (fi > 0 sağa)
  const etki = kuvvet; b.yan = etki;
  const yon = b.fi !== 0 ? Math.sign(b.fi) : b.om !== 0 ? Math.sign(b.om) : Math.sign(etki);
  if (yon !== 0) {
    let A = b.fi * yon, W = b.om * yon;
    const tork = yon * etki * (F.CG * Math.cos(A) + F.IZ * Math.sin(A)) - F.G * (F.IZ * Math.cos(A) - F.CG * Math.sin(A));
    if (A > 0 || W > 0 || tork > 0) {
      W += tork / F.K2 * dt; W *= 1 - 0.5 * dt; A += W * dt;
      if (A <= 0) { if (W < -1.0) b.olay.push('teker'); A = 0; W = 0; }
      b.fi = A * yon; b.om = W * yon;
      if (A > F.DEVRIL) devir(b, 'devrildi');
    }
  }
  b.ax = b.x - F.L * Math.sin(b.psi); b.az = b.z - F.L * Math.cos(b.psi);
  b.s = ilerleme(b.x, b.z);
}
/** Kaza: araba devrilir ve sürüklenip durur; atlar boşta koşup yavaşlar. */
export function devir(b, tur) {
  if (b.durum === 'kaza') return;
  const yon = b.fi !== 0 ? Math.sign(b.fi) : b.om !== 0 ? Math.sign(b.om) : (b.donus >= 0 ? 1 : -1);
  b.durum = 'kaza'; b.olay.push('kaza');
  b.kaza = { t: 0, tur, yon, x: b.ax, z: b.az, vx: Math.sin(b.psi) * b.v * 0.85, vz: Math.cos(b.psi) * b.v * 0.85, psi: b.psi, psiHiz: (b.donus + yon * -0.8) * 1.2, fi: b.fi, fiHiz: yon * Math.max(Math.abs(b.om), 2.6 + b.v * 0.12), hiz0: b.v };
}
function kazaAdim(b, dt) {
  const k = b.kaza; k.t += dt;
  const hv = Math.hypot(k.vx, k.vz), yv = Math.max(0, hv - 8.5 * dt), o = hv > 1e-4 ? yv / hv : 0; k.vx *= o; k.vz *= o; k.x += k.vx * dt; k.z += k.vz * dt;
  k.psi += k.psiHiz * dt; k.psiHiz *= Math.exp(-dt * 1.6);
  const son = k.yon * (Math.PI / 2 + 0.12); k.fi += k.fiHiz * dt; if (k.fi * k.yon >= son * k.yon) { k.fi = son; k.fiHiz = 0; }
  let d = spinaUzak(k.x, k.z, N) - 1.2; if (d < 0) { k.x -= N.x * d; k.z -= N.z * d; k.vx *= 0.3; k.vz *= 0.3; }
  d = duvarUzak(k.x, k.z, N) - 1.2; if (d < 0) { k.x -= N.x * d; k.z -= N.z * d; k.vx *= 0.3; k.vz *= 0.3; }
  b.ax = k.x; b.az = k.z;
  // boştaki atlar: pist boyunca koşup yavaşlar
  b.kamci = 0; b.u = 0; b.fi = 0; b.om = 0;
  const hedef = b.z > O.SPG ? Math.atan2(b.z - O.SPG, -b.x) : (b.x < 0 ? 0 : Math.PI), fark = aci((b.z > O.SPG ? hedef : hedef) - b.th);
  b.th += clamp(fark, -0.9 * dt, 0.9 * dt);
  b.v = Math.max(0, b.v - (k.t < 0.8 ? 0.5 : 3.2) * dt);
  b.x += Math.sin(b.th) * b.v * dt; b.z += Math.cos(b.th) * b.v * dt;
  d = spinaUzak(b.x, b.z, N) - F.RB; if (d < 0) { b.x -= N.x * d; b.z -= N.z * d; }
  d = duvarUzak(b.x, b.z, N) - F.RB; if (d < 0) { b.x -= N.x * d; b.z -= N.z * d; }
  b.psi = b.th; b.s = ilerleme(b.x, b.z);
}

/** Duvarlar (spina, podyum) ve birimler arası çarpışmalar. */
export function carpis(B, dt) {
  for (const b of B) {
    if (b.temas > 0 && b.durum === 'kaza') b.temas -= dt;
    if (b.durum === 'kaza') continue;
    const st = Math.sin(b.th), ct = Math.cos(b.th);
    for (const dis of [0, 1]) {
      // atlar
      const hx = b.x - st * F.BK, hz = b.z - ct * F.BK; let d = (dis ? duvarUzak(hx, hz, N) : spinaUzak(hx, hz, N)) - F.RB;
      if (d < 0) {
        const vn = b.v * (st * N.x + ct * N.z);
        b.x -= N.x * d; b.z -= N.z * d;
        if (vn < -7.0) { b.v *= 0.25; b.olay.push('carpma'); devir(b, 'cakildi'); break; }
        if (vn < 0) {                                   // duvar boyunca kay: yönü duvara teğet çevir, hız kes
          const fx = st - N.x * (st * N.x + ct * N.z), fz = ct - N.z * (st * N.x + ct * N.z), hedef = Math.atan2(fx, fz);
          b.th += clamp(aci(hedef - b.th), -3.0 * dt, 3.0 * dt); b.v = Math.max(0, b.v + vn * 0.5 * Math.min(1, dt * 12)); b.surt += 2.5;
          if (vn < -1.2) b.olay.push('surtme');
        }
      }
      // araba
      const ax = b.x - F.L * Math.sin(b.psi), az = b.z - F.L * Math.cos(b.psi); d = (dis ? duvarUzak(ax, az, N) : spinaUzak(ax, az, N)) - F.RA;
      if (d < 0) {
        const sp = Math.sin(b.psi), cp = Math.cos(b.psi), yan = N.x * cp - N.z * sp, vn = b.v * (sp * N.x + cp * N.z) - Math.abs(b.u) * 0.7;
        const nx = ax - N.x * d, nz = az - N.z * d; b.psi = Math.atan2(b.x - nx, b.z - nz); b.x -= N.x * d * 0.3; b.z -= N.z * d * 0.3;
        if (!b.degdi || b.degdi <= 0) { const it = Math.min(3.4, 0.5 * Math.abs(Math.min(vn, 0)) + 0.085 * b.v); if (b.v > 3) { b.om -= Math.sign(yan || 1) * it; b.olay.push('teker'); } b.v *= 0.93; }
        b.degdi = 0.35; b.u *= -0.3; b.surt += 3.0;
      }
    }
    if (b.degdi > 0) b.degdi -= dt;
    if (b.temas > 0) b.temas -= dt;
  }
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) cift(B[i], B[j], dt);
}
const _c = [{}, {}, {}, {}];
function daireler(b, o) {      // 0: atlar, 1: araba (kazada: enkaz ve boşta atlar)
  const k = b.durum === 'kaza';
  o[0].x = b.x - Math.sin(b.th) * F.BK; o[0].z = b.z - Math.cos(b.th) * F.BK; o[0].r = k ? 0 : F.RB; o[0].ya = b.th;
  o[1].x = b.ax; o[1].z = b.az; o[1].r = k ? 1.3 : F.RA; o[1].ya = k ? b.kaza.psi : b.psi;
}
function it(b, kisim, nx, nz, m) {          // birimi (nx,nz) yönünde m kadar it
  if (b.durum === 'kaza') { if (kisim === 1) { b.kaza.x += nx * m; b.kaza.z += nz * m; b.ax = b.kaza.x; b.az = b.kaza.z; } return; }
  if (kisim === 0) { b.x += nx * m; b.z += nz * m; }
  else { const ax = b.ax + nx * m, az = b.az + nz * m; b.psi = Math.atan2(b.x - ax, b.z - az); b.x += nx * m * 0.35; b.z += nz * m * 0.35; }
  b.ax = b.x - F.L * Math.sin(b.psi); b.az = b.z - F.L * Math.cos(b.psi);
}
function cift(a, b, dt) {
  if (a.durum === 'kaza' && b.durum === 'kaza') return;
  if (Math.abs(a.x - b.x) + Math.abs(a.z - b.z) > 14) return;
  const A = _c.slice(0, 2), Bd = _c.slice(2, 4);
  for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++) {
    daireler(a, A); daireler(b, Bd);
    const ca = A[p], cb = Bd[q]; if (!ca.r || !cb.r) continue;
    let nx = ca.x - cb.x, nz = ca.z - cb.z; const u = Math.hypot(nx, nz), g = ca.r + cb.r - u; if (g <= 0 || u < 1e-5) continue;
    nx /= u; nz /= u;
    const sa = a.durum === 'kaza' ? 0 : 1, sb = b.durum === 'kaza' ? 0 : 1, top = sa + sb || 1;
    const va = a.durum === 'kaza' ? 0 : a.v, vb = b.durum === 'kaza' ? 0 : b.v;
    const fa = Math.sin(ca.ya) * nx + Math.cos(ca.ya) * nz, fb = Math.sin(cb.ya) * nx + Math.cos(cb.ya) * nz, yak = vb * fb - va * fa;      // > 0: yaklaşıyorlar
    it(a, p, nx, nz, g * (a.durum === 'kaza' ? 0.15 : sb ? 0.5 : 0.85)); it(b, q, -nx, -nz, g * (b.durum === 'kaza' ? 0.15 : sa ? 0.5 : 0.85));
    if (yak <= 0.2) continue;
    const J = yak * 0.6;
    for (const [w, c, f, kisim, s, diger] of [[a, ca, fa, p, 1, b], [b, cb, fb, q, -1, a]]) {
      if (w.durum === 'kaza') continue;
      const enkaz = diger.durum === 'kaza';
      w.v = Math.max(0, w.v + s * J * f * (enkaz ? 1.6 : 1));                                       // arkadan vuran yavaşlar, öndeki itilir
      const yan = s * (nx * Math.cos(c.ya) - nz * Math.sin(c.ya));                                  // itilme yönünün sola bileşeni
      if (kisim === 0) w.th += clamp(yan * J * 0.05, -0.12, 0.12);
      if (!(w.temas > 0)) {
        if (kisim === 1) { w.om -= Math.sign(yan || 1) * Math.min(3.0, 0.55 * J + 0.5 + (enkaz ? 1.2 : 0)); w.olay.push('teker'); }
        else if (enkaz && w.v > 7) { w.olay.push('carpma'); devir(w, 'enkaz'); }
        else w.olay.push('surtme');
      }
      w.temas = 0.4;
    }
  }
}
