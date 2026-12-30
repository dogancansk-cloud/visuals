import { O, spinaUzak, duvarUzak, ilerleme, nokta } from './olcu.js';

// Sürüş ve çarpışma fiziği (çizimden bağımsız; Node'da da çalışır).
// Atlar çekici, araba römork: (x,z) boyunduruğun yerdeki izdüşümü, th atların baktığı yön, psi arabanın yönü.
// Yön açısı: ileri = (sin th, cos th), sol = (cos th, -sin th). th artarsa sola dönülür.
// Çarpışmada her ekip iki kutudur: atlar (ağır) ve araba (hafif; yanlarında tekerler). Kutular birbirine, duvara, metaya ve enkaza
// değince itki alışverişi yapar; teker hasar biriktirir, kırılınca ya da araba devrilince enkaz.js devralır (katı cisim).
export const F = {
  L: 2.78,            // boyunduruk – dingil arası
  VMAX: 16.5, A0: 4.6, FREN: 7.0,
  R0: 1.25, AH0: 8.0, AH2: 6.6,   // atların dönüş hızı sınırı (rad/sn); isteyebilecekleri en büyük yanal ivme (yavaşken: hafif savrulur; hızlıyken: tutunma sınırının altında)
  GRIP: 6.8, GRIPK: 0.9, GRIPU: 8.45,   // tekerin kumda tutunması; kaydıkça kuma gömülüp artar (üst sınır: tek başına kayma devirmez)
  IZ: 0.8, CG: 0.9, K2: 1.15, DEVRIL: 0.74, G: 9.81,   // yarım iz, ağırlık merkezi, dönme ataleti, devrilme açısı
  AB: 1.45, AE: 1.72, AK: 0.10,   // at kutusu: yarı boy, yarı en, merkezin boyunduruğun gerisindeki payı
  KB: 0.60, KE: 0.98, KO: 0.10, TEKER: 0.60,   // araba kutusu: yarı boy, yarı en, merkezin dingilin önündeki payı; |yan| > TEKER ise teker bölgesi
  MA: 1900, MK: 150,              // kütleler: dört at, araba + sürücü
  E: 0.22, MU: 0.5, BASKI: 26000, // sekme, sürtünme, sıkışmanın bastırma kuvveti (N/m)
  KR: 0.34,                       // arabaya yandan gelen hız değişiminin yuvarlanmaya katkısı
  HASAR: 0.05, OGUT: 0.02, META: 2.2,   // teker hasarı: darbe başına (m/sn), sürtünürken (m), metada çarpan
  TOKEZ: 2.3, DUS: 5.0, CAK: 7.0,        // atlar: tökezleme ve düşme eşikleri (m/sn hız değişimi), duvara dik giriş
  NEFES: 0.105, DOLUM: 0.11, ESIK: 0.52, YORGUN: 10.4, DINC: 0.30,      // YORGUN: yorgun atın en yüksek hızı; DINC: yorgunluğun geçtiği nefes
};
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const aci = a => { a = (a + Math.PI) % (2 * Math.PI); return (a < 0 ? a + 2 * Math.PI : a) - Math.PI; };
const yanalSinir = v => F.AH0 - (F.AH0 - F.AH2) * clamp((v - 9.5) / 3.5, 0, 1);
export const donmeSiniri = (v, k = 1) => Math.min(F.R0, yanalSinir(v) / Math.max(v, 1)) * k * Math.min(1, v / 2.5);      // k: dörtlünün dönüş huyu
export const HUY = { hiz: 1, esik: F.ESIK, harca: 1, dolum: 1, don: 1, kuv: 1 };      // ortalama dörtlü (dortlu.js)
const N = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } }, PT = { x: 0, z: 0, set(x, y, z) { this.x = x; this.z = z; } };

export function birimYap(i, x, z, o = {}) {
  const th = o.th ?? 0;
  return { i, x, z, th, psi: th, v: 0, u: 0, fi: 0, om: 0, dir: 0, nefes: 1, yorgun: false, yorulma: 0, turT: 0, enTur: 0, kamci: 0, kamciBekle: 0, guc: o.guc ?? 1, k: o.k || HUY, takim: o.takim ?? i % 4, dortlu: o.dortlu ?? 0, durum: 'bekle', s: ilerleme(x, z), tur: 0, P: 0, sure: 0,
    yan: 0, donus: 0, surt: 0, olay: [], vurus: [], kaza: null, ax: x - F.L * Math.sin(th), az: z - F.L * Math.cos(th),
    teker: [1, 1], kasa: 1, tokez: 0, hop: 0, hopV: 0, kay: 0, at: 'kosum', atT: 0, sicra: 0, sonTemas: '', sonTemasT: 9, yv: 0 };
}
/** g: { gaz 0..1, fren 0..1, don -1..1 (+ sol), kamci } */
export function adim(b, g, dt) {
  b.kay = Math.max(0, b.kay - dt * 5); if (b.sicra > 0) b.sicra -= dt; b.sonTemasT += dt;
  if (b.durum === 'kaza') return bostaAdim(b, dt);
  if (b.durum === 'bekle') { b.s = ilerleme(b.x, b.z); return; }
  let gaz = g.gaz, fren = g.fren, don = g.don; const K = b.k;
  if (b.tokez > 0) { b.tokez -= dt; gaz = 0; don *= 0.35; }
  const hd = clamp(don, -1, 1), hiz = Math.abs(hd) > Math.abs(b.dir) && hd * b.dir >= 0 ? 3.4 - 1.3 * clamp((b.v - 10) / 5, 0, 1) : 5.5;      // hızlıyken dümen daha yavaş açılır
  b.dir += clamp(hd - b.dir, -hiz * dt, hiz * dt);
  // nefes: hızlı koşu tüketir, yavaşlayınca dolar
  const yuk = Math.pow(b.v / (F.VMAX * K.hiz), 3);
  b.nefes += (yuk > K.esik ? -F.NEFES * K.harca * (yuk - K.esik) : F.DOLUM * K.dolum * (K.esik - yuk)) * dt;
  if (g.kamci && b.kamciBekle <= 0 && !b.yorgun && b.durum === 'yaris' && b.v > 1 && b.tokez <= 0) { b.kamci = 1.3; b.kamciBekle = 0.9; b.nefes -= 0.06; b.olay.push('kamci'); }
  b.kamci = Math.max(0, b.kamci - dt); b.kamciBekle = Math.max(0, b.kamciBekle - dt);
  b.nefes = clamp(b.nefes, 0, 1); if (b.nefes <= 0) { if (!b.yorgun) { b.olay.push('yorgun'); b.yorulma++; } b.yorgun = true; } else if (b.yorgun && b.nefes >= F.DINC) b.yorgun = false;
  // hasarlı teker yalpalar: sürtünür ve arabayı o yana çeker
  const bL = Math.max(0, 0.55 - b.teker[0]), bR = Math.max(0, 0.55 - b.teker[1]), bozuk = bL + bR;
  const tepe = (b.yorgun ? F.YORGUN : F.VMAX * b.guc) * K.hiz + (b.kamci > 0 ? 1.5 : 0) - bozuk * 3.5;
  let a;
  if (fren > 0) a = -F.FREN * fren;
  else if (gaz > 0) a = F.A0 * K.kuv * b.guc * (b.kamci > 0 ? 1.6 : 1) * gaz * Math.max(-0.5, 1 - Math.pow(b.v / tepe, 1.6));
  else a = -(0.9 + 0.03 * b.v);
  if (b.tokez > 0) a -= 3.0;
  // atlar döner
  const r = b.dir * donmeSiniri(b.v, K.don) + (bL - bR) * 0.22 * Math.min(1, b.v / 6); b.th += r * dt; b.donus = r;
  // araba römork gibi izler. u: dingilin yana kayma hızı (araba eksenine göre, + sola). Gereken yanal ivme tutunmayı aşarsa
  // teker kayar: arabanın arkası dışa savrulur, burnu viraja döner. Havadayken (sıçrama) tutunma azalır.
  const del = aci(b.th - b.psi), sd = Math.sin(del), vl = b.v * Math.cos(del), ist = b.v * sd / F.L * vl, tutK = Math.max(1, K.don), tut = (Math.min(F.GRIPU * Math.min(tutK, 1.018), F.GRIP * tutK + F.GRIPK * Math.abs(b.u)) + Math.max(0, Math.abs(b.u) - 3.6) * 0.55) * (b.hop > 0.04 ? 0.25 : 1);      // çok hızlı yana kayan teker kuma saplanır: devirir
  let kuvvet;
  if (b.u === 0 && Math.abs(ist) <= tut) kuvvet = ist;
  else {
    kuvvet = (b.u !== 0 ? -Math.sign(b.u) : Math.sign(ist)) * tut;
    const u1 = b.u + (kuvvet - (b.v * sd - b.u) / F.L * vl) * dt;
    b.u = b.u !== 0 && u1 * b.u <= 0 && Math.abs(ist) <= F.GRIP * tutK ? 0 : u1;
  }
  b.psi += (b.v * sd - b.u) / F.L * dt;
  const d2 = aci(b.th - b.psi);
  if (Math.abs(d2) > 1.0) { if (b.v > 5.5) { kazaYap(b, 'devrildi', { yon: d2 > 0 ? 1 : -1, neden: b.sonTemasT < 1.5 ? b.sonTemas + ' makas' : 'makas' }); return; } b.psi = b.th - Math.sign(d2) * 1.0; b.u *= 0.6; }      // araba atlara göre yan döndü: ok kırılır
  a -= 0.4 * Math.abs(b.u) + 0.10 * Math.abs(r) * b.v + b.surt + bozuk * 2.4; b.surt = 0;
  b.v = Math.max(0, b.v + a * dt);
  b.x += Math.sin(b.th) * b.v * dt; b.z += Math.cos(b.th) * b.v * dt;
  // yandan itilen atlar dönmez, yana kayar; itilme çabuk söner
  if (b.yv !== 0) { b.x += Math.cos(b.th) * b.yv * dt; b.z -= Math.sin(b.th) * b.yv * dt; b.th += b.yv / Math.max(b.v, 8) * dt * 1.2; b.yv *= Math.exp(-dt * 4.5); if (Math.abs(b.yv) < 0.02) b.yv = 0; }
  // sıçrama (enkaza ya da rakibin tekerine binen teker)
  if (b.hop > 0 || b.hopV > 0) { b.hopV -= 22 * dt; b.hop += b.hopV * dt; if (b.hop <= 0) { if (b.hopV < -2.0) b.vurus.push(['inis', -b.hopV * 0.6, b.ax, b.az]); b.hop = 0; b.hopV = 0; } }
  // yuvarlanma: dış tekerin üstünde devrilme (fi > 0 sağa)
  const etki = kuvvet; b.yan = etki;
  const yon = b.fi !== 0 ? Math.sign(b.fi) : b.om !== 0 ? Math.sign(b.om) : Math.sign(etki);
  if (yon !== 0) {
    let A = b.fi * yon, W = b.om * yon;
    const tork = yon * etki * (F.CG * Math.cos(A) + F.IZ * Math.sin(A)) - F.G * (F.IZ * Math.cos(A) - F.CG * Math.sin(A));
    if (A > 0 || W > 0 || tork > 0) {
      W += tork / F.K2 * dt; W *= 1 - 0.5 * dt; A += W * dt;
      if (A <= 0) { if (W < -1.0) b.vurus.push(['inis', -W * 0.8, b.ax, b.az]); A = 0; W = 0; }
      b.fi = A * yon; b.om = W * yon;
      if (A > F.DEVRIL) kazaYap(b, 'devrildi');
    }
  }
  b.ax = b.x - F.L * Math.sin(b.psi); b.az = b.z - F.L * Math.cos(b.psi);
  b.s = ilerleme(b.x, b.z);
}
/** Kaza: araba enkaza döner (katı cisim olarak enkaz.js sürdürür); atlar ya boşta koşar ya da düşer.
 *  tur: devrildi | teker (teker koptu) | cakildi (atlar duvara) | enkaz (atlar enkaza) | atdustu (atlara çarpıldı) | ezildi (kasa parçalandı) */
export function kazaYap(b, tur, o = {}) {
  if (b.durum === 'kaza' || b.durum === 'bekle') return;
  const yon = o.yon ?? (b.fi !== 0 ? Math.sign(b.fi) : b.om !== 0 ? Math.sign(b.om) : (b.donus >= 0 ? 1 : -1));
  const del = aci(b.th - b.psi), vl = b.v * Math.cos(del), sp = Math.sin(b.psi), cp = Math.cos(b.psi);
  b.kaza = { t: 0, tur, yon, hiz0: b.v, psi: b.psi, fi: b.fi, om: b.om, donus: b.donus, hop: b.hop, x: b.ax, z: b.az, vx: sp * vl + cp * b.u, vz: cp * vl - sp * b.u,
    kopuk: o.teker ?? -1, parcala: !!o.parcala || b.v > 14.5 && tur !== 'devrildi', bitti: b.durum === 'bitti', yeni: true,
    neden: o.neden || (b.sonTemasT < 1.2 ? b.sonTemas : 'savrulma'), s: b.s };
  b.at = tur === 'cakildi' || tur === 'enkaz' || tur === 'atdustu' ? 'dustu' : 'bosta'; b.atT = 0;
  if (b.at === 'dustu') b.v *= 0.55;
  b.durum = 'kaza'; b.olay.push('kaza'); b.kamci = 0; b.u = 0; b.fi = 0; b.om = 0; b.hop = 0; b.hopV = 0; b.tokez = 0; b.yv = 0;
}
/** Kazadan sonra atlar: düşenler kayıp durur, bir süre sonra kalkar; boşta kalanlar pist boyunca koşup dış duvarın dibinde durur. */
function bostaAdim(b, dt) {
  const k = b.kaza; k.t += dt; b.atT += dt;
  if (b.at === 'dustu') { b.v = Math.max(0, b.v - 12 * dt); if (b.atT > 9 && b.v === 0) { b.at = 'bosta'; b.atT = 6; } }      // kalkar, yürüyerek kenara çekilir
  else if (b.at === 'bosta') {
    // pist boyunca koşar, yavaşlar, dış duvarın dibine çekilip durur (yarış çizgisinin dışında)
    const viraj = b.s > O.SN - 20 && b.s < O.SW + 10 || b.s > O.SS - 20 && b.s < O.SE + 10, u = spinaUzak(b.x, b.z);
    nokta(b.s + 9 * (viraj ? O.RY / (O.SP + u) : 1), 33.2, PT); const hedef = Math.atan2(PT.x - b.x, PT.z - b.z);
    b.th += clamp(aci(hedef - b.th), -1.0 * dt, 1.0 * dt);
    const yerinde = u > 31.2 && !viraj && b.atT > 5 || b.atT > 60;
    if (yerinde) { b.v = Math.max(0, b.v - 3 * dt); if (b.v === 0) { b.at = 'durdu'; b.atT = 0; } }
    else if (b.v > 3.2) b.v = Math.max(3.2, b.v - (b.atT < 1.5 ? 0.8 : 2.2) * dt); else b.v = Math.min(3.2, b.v + 1.6 * dt);
  } else b.v = 0;
  b.x += Math.sin(b.th) * b.v * dt; b.z += Math.cos(b.th) * b.v * dt;
  let d = spinaUzak(b.x, b.z, N) - F.AE; if (d < 0) { b.x -= N.x * d; b.z -= N.z * d; }
  d = duvarUzak(b.x, b.z, N) - F.AE; if (d < 0) { b.x -= N.x * d; b.z -= N.z * d; }
  b.psi = b.th; b.s = ilerleme(b.x, b.z); b.ax = k.x; b.az = k.z; b.donus = 0;
}

// ---------- çarpışma ----------
const _A = [{}, {}], _K = [{}, {}], _c = { nx: 0, nz: 0, g: 0, px: 0, pz: 0 }, _r = { j: 0, jt: 0, vn: 0, vt: 0 }, DUNYA = { me: Infinity, vx: 0, vz: 0, b: null, k: -1 }, _e = { me: 1, vx: 0, vz: 0, b: null, k: 2 };
function atKutu(b, o) {
  const s = Math.sin(b.th), c = Math.cos(b.th); o.fx = s; o.fz = c; o.cx = b.x - s * F.AK; o.cz = b.z - c * F.AK; o.hl = F.AB; o.hw = F.AE; o.vx = s * b.v + c * (b.yv || 0); o.vz = c * b.v - s * (b.yv || 0); o.b = b; o.k = 0;
  o.agir = b.durum === 'kaza' && b.at !== 'bosta'; return o;
}
function arKutu(b, o) {
  const s = Math.sin(b.psi), c = Math.cos(b.psi), vl = b.v * Math.cos(aci(b.th - b.psi));
  o.fx = s; o.fz = c; o.cx = b.ax + s * F.KO; o.cz = b.az + c * F.KO; o.hl = F.KB; o.hw = F.KE; o.vx = s * vl + c * b.u; o.vz = c * vl - s * b.u; o.b = b; o.k = 1; o.agir = false; return o;
}
const yaricap = (K, ax, az) => K.hl * Math.abs(K.fx * ax + K.fz * az) + K.hw * Math.abs(K.fz * ax - K.fx * az);
/** İki kutu iç içe mi: değme yönü (Q'dan P'ye), derinlik, değme noktası. */
function sat(P, Q, c) {
  let en = 1e9, nx = 0, nz = 0; const dx = P.cx - Q.cx, dz = P.cz - Q.cz;
  for (let k = 0; k < 4; k++) {
    const ax = k === 0 ? P.fx : k === 1 ? P.fz : k === 2 ? Q.fx : Q.fz, az = k === 0 ? P.fz : k === 1 ? -P.fx : k === 2 ? Q.fz : -Q.fx;
    const d = dx * ax + dz * az, ov = yaricap(P, ax, az) + yaricap(Q, ax, az) - Math.abs(d); if (ov <= 0) return false;
    if (ov < en) { en = ov; const sg = d >= 0 ? 1 : -1; nx = ax * sg; nz = az * sg; }
  }
  const tx = -nz, tz = nx, pP = P.cx * tx + P.cz * tz, eP = yaricap(P, tx, tz), pQ = Q.cx * tx + Q.cz * tz, eQ = yaricap(Q, tx, tz);
  const tm = (Math.max(pP - eP, pQ - eQ) + Math.min(pP + eP, pQ + eQ)) / 2, nm = (P.cx * nx + P.cz * nz - yaricap(P, nx, nz) + Q.cx * nx + Q.cz * nz + yaricap(Q, nx, nz)) / 2;
  c.nx = nx; c.nz = nz; c.g = en; c.px = nx * nm + tx * tm; c.pz = nz * nm + tz * tm; return true;
}
/** Daire (enkaz parçası) ile kutu: değme yönü parçadan kutuya. */
function daireKutu(K, x, z, r, c) {
  const dx = x - K.cx, dz = z - K.cz, lo = clamp(dx * K.fx + dz * K.fz, -K.hl, K.hl), la = clamp(dx * K.fz - dz * K.fx, -K.hw, K.hw);
  const qx = K.cx + K.fx * lo + K.fz * la, qz = K.cz + K.fz * lo - K.fx * la; let nx = qx - x, nz = qz - z; const u = Math.hypot(nx, nz);
  if (u >= r) return false;
  if (u < 1e-4) { nx = K.cx - x; nz = K.cz - z; const w = Math.hypot(nx, nz) || 1; nx /= w; nz /= w; } else { nx /= u; nz /= u; }
  c.nx = nx; c.nz = nz; c.g = r - u; c.px = qx; c.pz = qz; return true;
}
function etkinKutle(K, nx, nz) { const ma = F.MA * K.b.k.kuv; if (K.k === 0) return K.agir ? 6 * F.MA : ma + F.MK; const lon = nx * K.fx + nz * K.fz; return F.MK + ma * 0.55 * lon * lon; }
function itme(K, nx, nz, m) {
  const b = K.b; if (!b || m === 0) return;
  if (K.k === 0) { if (K.agir) return; b.x += nx * m; b.z += nz * m; if (b.durum !== 'kaza') { b.ax += nx * m; b.az += nz * m; } }
  else {
    const lat = nx * K.fz - nz * K.fx, lon = nx * K.fx + nz * K.fz;
    b.psi -= lat * m / F.L; b.x += K.fx * lon * m * 0.6; b.z += K.fz * lon * m * 0.6;
    b.ax = b.x - F.L * Math.sin(b.psi); b.az = b.z - F.L * Math.cos(b.psi);
  }
}
function itki(K, jx, jz) {
  const b = K.b; if (!b) return;
  if (K.k === 0) {
    if (K.agir) return;
    const dvx = jx / K.me, dvz = jz / K.me, lon = dvx * K.fx + dvz * K.fz, lat = dvx * K.fz - dvz * K.fx;
    b.v = Math.max(0, b.v + lon); b.yv = clamp((b.yv || 0) + lat, -4.5, 4.5);
  } else {
    const dvx = jx / K.me, dvz = jz / K.me, lon = dvx * K.fx + dvz * K.fz, lat = dvx * K.fz - dvz * K.fx;
    b.u = clamp(b.u + lat, -9, 9); b.v = Math.max(0, b.v + lon); b.om += F.KR * lat * (K.yum || 1);
  }
}
/** İtki alışverişi: yer düzeltme, sekme, sürtünme. P ve Q kutu (ya da Q = DUNYA / enkaz parçası). */
function coz(P, Q, c, dt) {
  P.me = etkinKutle(P, c.nx, c.nz); if (Q.k >= 0 && Q.k < 2) Q.me = etkinKutle(Q, c.nx, c.nz);
  const wP = 1 / P.me, wQ = Q.me === Infinity ? 0 : 1 / Q.me, w = wP + wQ;
  itme(P, c.nx, c.nz, c.g * 0.85 * wP / w); if (wQ && Q.k < 2) itme(Q, -c.nx, -c.nz, c.g * 0.85 * wQ / w);
  const rvx = P.vx - Q.vx, rvz = P.vz - Q.vz, vn = rvx * c.nx + rvz * c.nz;
  let tx = -c.nz, tz = c.nx, vt = rvx * tx + rvz * tz; if (vt < 0) { tx = -tx; tz = -tz; vt = -vt; }
  const j = vn < 0 ? -(1 + (vn < -1 ? F.E : 0)) * vn / w : 0, jt = Math.min(F.MU * (j + Math.min(c.g, 0.25) * F.BASKI * dt), vt / w);
  const jx = c.nx * j - tx * jt, jz = c.nz * j - tz * jt;
  itki(P, jx, jz); if (Q.k < 2) itki(Q, -jx, -jz);
  _r.j = j; _r.jt = jt; _r.vn = vn; _r.vt = vt; _r.jx = jx; _r.jz = jz; return _r;
}
/** Değmenin sonucu: hasar, tökezleme, sıçrama, ses/toz için vuruş kaydı. karsi: 'at' | 'araba' | 'teker' | 'duvar' | 'meta' | 'enkaz' | 'yatan' */
function sonuc(K, karsi, c, r, dt) {
  const b = K.b; if (!b || b.durum === 'kaza') return;
  const sert = r.j / K.me;                                   // bu parçanın hız değişimi (m/sn)
  if (sert > 0.3 || r.jt > 0) { b.sonTemas = karsi + (K.k ? '>araba' : '>at'); b.sonTemasT = 0; }
  if (K.k === 0) {
    if (sert > 0.5) b.vurus.push(['at', sert, c.px, c.pz]);
    const dy = b.k.kuv;                                       // güçlü dörtlü sarsıntıya dayanır
    if (sert > F.DUS * dy || (karsi === 'yatan' || karsi === 'enkaz') && sert > 2.6 * dy) kazaYap(b, karsi === 'at' || karsi === 'araba' || karsi === 'teker' ? 'atdustu' : 'enkaz', { neden: karsi + ' ' + sert.toFixed(1) });
    else if (sert > F.TOKEZ * dy || karsi === 'enkaz' && sert > 0.8 * dy) { if (b.tokez <= 0) b.olay.push('tokezle'); b.tokez = 0.75; }
    else if (karsi === 'enkaz' && b.sicra <= 0) b.sicra = 0.9;
    return;
  }
  const lat = (c.px - K.cx) * K.fz - (c.pz - K.cz) * K.fx, tekerde = Math.abs(lat) > F.TEKER, ix = lat > 0 ? 0 : 1;
  // hasar: sert darbe (0,7 m/sn üstü) ve sürtünerek öğütme (duvar, meta, rakip teker; atın böğrü tekeri pek yemez)
  const kat = karsi === 'meta' ? F.META : karsi === 'teker' ? 1.5 : karsi === 'enkaz' ? 0.8 : 1, hasar = (Math.max(0, sert - 0.7) * F.HASAR + r.vt * dt * F.OGUT * (r.jt > 0 ? 1 : 0) * (karsi === 'at' ? 0.15 : 1)) * kat;
  b.kay = Math.max(b.kay, Math.min(1, r.vt / 9) * (r.jt > 0 ? 1 : 0));
  if (sert > 0.45) b.vurus.push([karsi === 'at' || karsi === 'araba' ? 'araba' : karsi, sert, c.px, c.pz]);
  if (sert > 2.4 || karsi === 'enkaz' && sert > 1.0) b.hopV = Math.max(b.hopV, Math.min(4.2, 1.2 + sert * 0.45));
  if (tekerde) {
    if (karsi === 'teker' || karsi === 'enkaz') b.om += (ix === 0 ? 1 : -1) * (Math.min(1.5, Math.max(0, sert - 0.8) * 0.3) + (karsi === 'teker' ? r.vt * 0.55 * dt : 0));      // teker rakibin tekerine / enkaza biner
    b.teker[ix] -= hasar;
    if (b.teker[ix] <= 0) { b.teker[ix] = 0; b.olay.push('tekerKoptu'); kazaYap(b, 'teker', { teker: ix, yon: ix === 0 ? -1 : 1, neden: karsi + ' ' + sert.toFixed(1) }); }
  } else {
    if (sert > 1.0) b.kasa -= (sert - 1.0) * 0.05 * kat;
    if (b.kasa <= 0) kazaYap(b, 'ezildi', { parcala: true, neden: karsi + ' ' + sert.toFixed(1) });
  }
}
const KS = [1, 1, 1, -1, -1, -1, -1, 1];
function koseBul(K, fn, c) {          // kutunun duvara en çok giren köşesi
  let en = 0, bul = false;
  for (let i = 0; i < 8; i += 2) {
    const x = K.cx + K.fx * K.hl * KS[i] + K.fz * K.hw * KS[i + 1], z = K.cz + K.fz * K.hl * KS[i] - K.fx * K.hw * KS[i + 1], d = fn(x, z, N);
    if (d < en) { en = d; c.nx = N.x; c.nz = N.z; c.g = -d; c.px = x; c.pz = z; bul = true; }
  }
  return bul;
}
/** Duvarlar (spina, metalar, podyum), ekipler ve enkaz parçaları arasındaki bütün değmeler. engeller: enkaz.js'in parça listesi. */
export function temas(B, engeller, dt) {
  for (const b of B) {
    if (b.durum === 'kaza' || b.durum === 'bekle') continue;
    for (const fn of [spinaUzak, duvarUzak]) {
      // atlar: duvara dik girerse çakılır; yandan değerse duvar boyunca kayar
      const A = atKutu(b, _A[0]);
      if (koseBul(A, fn, _c)) {
        const vn = b.v * (A.fx * _c.nx + A.fz * _c.nz);
        b.x += _c.nx * _c.g; b.z += _c.nz * _c.g;
        if (vn < -F.CAK) { b.vurus.push(['duvar', -vn, _c.px, _c.pz]); kazaYap(b, 'cakildi', { neden: (fn === spinaUzak ? 'spina ' : 'duvar ') + (-vn).toFixed(1) }); break; }
        if (vn < 0) {
          const dn = A.fx * _c.nx + A.fz * _c.nz, hedef = Math.atan2(A.fx - _c.nx * dn, A.fz - _c.nz * dn);
          b.th += clamp(aci(hedef - b.th), -3.0 * dt, 3.0 * dt); b.v = Math.max(0, b.v + vn * 0.5 * Math.min(1, dt * 12)); b.surt += 2.5; b.kay = Math.max(b.kay, Math.min(1, b.v / 12) * 0.6);
          if (vn < -1.2) b.vurus.push(['at', -vn * 0.6, _c.px, _c.pz]);
        }
        b.ax = b.x - F.L * Math.sin(b.psi); b.az = b.z - F.L * Math.cos(b.psi);
      }
      // araba: teker duvara / metaya sürter
      const K = arKutu(b, _K[0]);
      if (koseBul(K, fn, _c)) {
        const meta = fn === spinaUzak && (_c.pz < O.SPK || _c.pz > O.SPG); K.yum = 1;
        sonuc(K, meta ? 'meta' : 'duvar', _c, coz(K, DUNYA, _c, dt), dt); b.surt += 1.5;
        if (b.durum === 'kaza') break;
      }
    }
  }
  // ekip – ekip
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    const a = B[i], b = B[j];
    if (a.durum === 'bekle' || b.durum === 'bekle') continue;
    const ka = a.durum === 'kaza', kb = b.durum === 'kaza'; if (ka && kb) continue;
    if (Math.abs(a.x - b.x) + Math.abs(a.z - b.z) > 16) continue;
    for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++) {
      if (a.durum === 'kaza' && p === 1 || b.durum === 'kaza' && q === 1) continue;       // enkaz arabaları parça listesinden gelir
      if (a.durum === 'kaza' && b.durum === 'kaza') continue;
      const P = p === 0 ? atKutu(a, _A[0]) : arKutu(a, _K[0]), Q = q === 0 ? atKutu(b, _A[1]) : arKutu(b, _K[1]);
      if (!sat(P, Q, _c)) continue;
      const latP = (_c.px - P.cx) * P.fz - (_c.pz - P.cz) * P.fx, latQ = (_c.px - Q.cx) * Q.fz - (_c.pz - Q.cz) * Q.fx;
      P.yum = q === 0 ? 0.45 : 1; Q.yum = p === 0 ? 0.45 : 1;                              // atın gövdesi yumuşak iter
      const tP = p === 1 && Math.abs(latP) > F.TEKER, tQ = q === 1 && Math.abs(latQ) > F.TEKER, r = coz(P, Q, _c, dt);
      if (tP && tQ) r.vt = Math.max(r.vt, 0.3 * (a.v + b.v) / 2);                         // dönen iki teker birbirini öğütür
      const j = r.j, jt = r.jt, vt = r.vt, vn = r.vn;
      sonuc(P, Q.agir ? 'yatan' : q === 0 ? 'at' : tQ && tP ? 'teker' : 'araba', _c, r, dt);
      _r.j = j; _r.jt = jt; _r.vt = vt; _r.vn = vn; _c.nx = -_c.nx; _c.nz = -_c.nz;
      sonuc(Q, P.agir ? 'yatan' : p === 0 ? 'at' : tQ && tP ? 'teker' : 'araba', _c, _r, dt);
    }
  }
  // ekip – enkaz parçaları
  if (engeller) for (const b of B) {
    if (b.durum === 'kaza' || b.durum === 'bekle') continue;
    for (const e of engeller) {
      if (e.i === b.i && e.t < 1.2 || e.tip === 'surucu') continue;
      if (Math.abs(e.x - b.x) + Math.abs(e.z - b.z) > 9) continue;
      for (let p = 0; p < 2; p++) {
        if (p === 0 && !e.buyuk && e.tip !== 'teker') continue;                           // atlar küçük tahtaların üstünden geçer
        const P = p === 0 ? atKutu(b, _A[0]) : arKutu(b, _K[0]);
        if (!daireKutu(P, e.x, e.z, e.r, _c)) continue;
        _e.me = e.m; _e.vx = e.vx; _e.vz = e.vz; P.yum = 1; const r = coz(P, _e, _c, dt);
        if (e.body) e.itki(-r.jx, Math.min(e.m * 2.5, r.j * 0.3), -r.jz);
        sonuc(P, e.buyuk ? (p === 0 ? 'yatan' : 'enkaz') : 'enkaz', _c, r, dt);
        if (b.durum === 'kaza') break;
      }
      if (b.durum === 'kaza') break;
    }
  }
}
