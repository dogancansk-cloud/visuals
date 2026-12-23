// Ağaçlar. Her ağacın yeri, türü, boyu ve yaşadığı yıllar data/agac.binz'de durur (istanbul-zaman-src/tools/zagac.py üretir).
// 1) Yakın: gövdesi, dalları, kat kat yaprak kümeleri olan sekiz tür (çınar / meşe, servi, fıstık çamı, çam, erguvan, meyve, maki, kavak) ve ormanlar için üç koruluk öbeği. Yalnız kameranın çevresinde çizilir.
// 2) Uzak: sayfa açılırken aynı modellerin beş ayrı bakış yüksekliğinden (üçüncüsü güneşin yüksekliği) resmi çekilir; uzaktaki her ağaç, kameraya dönük bu resimle (iki üçgen) çizilir. Gölgeler de bu resimden düşer.
// 3) Zaman: ağaç doğduğu yıl filizlenir, yaşlandıkça büyür; yerine yapı geldiği yıl devrilir. Yıl geri alınınca yeniden doğrulur. (gecis.js'teki olay dokusu)
import { ZAMAN } from './gorunum.js?v=2';

export const YARI = [5.4, 1.5, 4.8, 3.0, 2.7, 2.6, 1.9, 1.9, 8.6, 7.2, 6.4];                                  // tür → tepe yarıçapı (m), boy çarpanı 1 iken (zagac.py ile aynı)
const TUR = 11, CES = 2, SIRA = 5, YUK = [4, 22, 39.8, 62, 86], YOK = 32000;                           // resim atlası: tür × çeşit sütun, bakış yüksekliği satır

function rastgele(s) { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)), kar = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), cl = (v, a, b) => Math.min(b, Math.max(a, v));

// ---- yaprak dokusu: tarayıcıda bir kez boyanır. 2 × 2 göz: geniş yaprak, iğne, servi, çiçek. Yalnız açıklık ve saydamlık taşır; renk köşelerden gelir ----
function yaprakDoku(THREE) {
  const B = 256, c = document.createElement('canvas'); c.width = c.height = B * 2; const g = c.getContext('2d'), r = rastgele(7), gri = (v) => { const k = Math.round(cl(v, 0, 1) * 255); return `rgb(${k},${k},${k})`; };
  const goz = (i, f) => { g.save(); g.beginPath(); g.rect((i % 2) * B + 2, (i >> 1) * B + 2, B - 4, B - 4); g.clip(); g.translate((i % 2) * B + B / 2, (i >> 1) * B + B / 2); f(); g.restore(); };
  const yer = (R) => { const a = r() * 6.283, d = Math.sqrt(r()) * R * (0.82 + 0.18 * Math.sin(a * 3 + 1) + 0.1 * Math.sin(a * 7)); return [Math.cos(a) * d, Math.sin(a) * d, d / R, a]; };
  goz(0, () => { for (let k = 0; k < 420; k++) { const [x, y, d, a] = yer(112), l = 9 + r() * 9; g.save(); g.translate(x, y); g.rotate(a + (r() - 0.5) * 2.4); g.fillStyle = gri(0.42 + 0.4 * (k / 420) + r() * 0.2); g.beginPath(); g.ellipse(0, 0, l, l * 0.46, 0, 0, 6.3); g.fill(); g.restore(); } });
  goz(1, () => { g.lineCap = 'round'; for (let k = 0; k < 150; k++) { const [x, y, d, a] = yer(100), y0 = a + (r() - 0.5) * 1.2, v = 0.4 + 0.45 * (k / 150); for (let q = 0; q < 11; q++) { const b = y0 + (q - 5) * 0.2, l = 17 + r() * 14; g.strokeStyle = gri(v + r() * 0.18); g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke(); } } });
  goz(2, () => { g.lineCap = 'round'; for (let k = 0; k < 560; k++) { const y = 118 - 236 * r(), w = 88 * Math.sqrt(1 - Math.pow(y / 126, 2)), x = (r() * 2 - 1) * w, l = 14 + r() * 18; g.strokeStyle = gri(0.42 + 0.4 * (k / 560) + r() * 0.2); g.lineWidth = 4.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 9 + x * 0.05, y - l); g.stroke(); } });
  goz(3, () => { for (let k = 0; k < 26; k++) { const [x, y] = yer(70), a = Math.atan2(y, x) + (r() - 0.5); g.strokeStyle = gri(0.3); g.lineWidth = 3; g.beginPath(); g.moveTo(x * 0.3, y * 0.3); g.lineTo(x + Math.cos(a) * 34, y + Math.sin(a) * 34); g.stroke(); } for (let k = 0; k < 640; k++) { const [x, y] = yer(112); g.fillStyle = gri(0.5 + 0.35 * (k / 640) + r() * 0.2); g.beginPath(); g.arc(x, y, 3.6 + r() * 4.4, 0, 6.3); g.fill(); } });
  const d = g.getImageData(0, 0, B * 2, B * 2), p = d.data; for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 250) { const a = p[i + 3] / 255; for (let q = 0; q < 3; q++) p[i + q] = a > 0.02 ? p[i + q] : 128; }     // kenarda siyah hale kalmasın
  const t = new THREE.DataTexture(new Uint8Array(p.buffer.slice(0)), B * 2, B * 2, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; return t;
}

// ---- tür modelleri (boy çarpanı 1) ----
function modelKur(THREE, tur) {
  const r = rastgele(40 + tur), P = [], N = [], C = [], UV = [], F = [], O = []; let I = [], ox = 0, oz = 0;
  const nokta = (p, n, c, u, v, f) => { P.push(...p); N.push(...n); C.push(...c); UV.push(u, v); F.push(f); O.push(ox, oz); return P.length / 3 - 1; };
  const bir = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); }, cap = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // kütük: noktalar arası daralan boru
  const boru = (Y, renk, ken = 6) => { let on = null; Y.forEach(([x, y, z, q], i) => { const a = Y[Math.max(0, i - 1)], b = Y[Math.min(Y.length - 1, i + 1)], t = bir([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), u = bir(cap(Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], t)), v = cap(t, u), h = [];
    for (let k = 0; k < ken; k++) { const w = (k / ken) * 6.2832, n = [0, 1, 2].map((e) => u[e] * Math.cos(w) + v[e] * Math.sin(w)); h.push(nokta([x + n[0] * q, y + n[1] * q, z + n[2] * q], n, renk.map((c) => c * (0.82 + 0.36 * r()) * (y < 0.5 ? 0.8 : 1)), 0, 0, 0)); }
    if (on) for (let k = 0; k < ken; k++) { const k2 = (k + 1) % ken; I.push(on[k], h[k], on[k2], on[k2], h[k], h[k2]); } on = h; }); };
  let tepe = [0, 6, 0], tepeR = [5, 5, 5], alt = 0, ust = 10;                                      // tepenin merkezi, yarı eksenleri, alt ve üst kotu
  const golgeli = (p, renk, ek = 1) => { const h = cl((p[1] - alt) / (ust - alt), 0, 1), d = cl(Math.hypot((p[0] - tepe[0]) / tepeR[0], (p[1] - tepe[1]) / tepeR[1], (p[2] - tepe[2]) / tepeR[2]), 0, 1.1); return renk.map((c) => c * ek * (0.62 + 0.36 * h + 0.26 * d * d)); };
  const disari = (p, o, w) => bir([0, 1, 2].map((e) => (w * (p[e] - o[e])) / 2 + ((1 - w) * (p[e] - tepe[e])) / tepeR[e] + (e === 1 ? 0.12 : 0)));
  // küme: koyu çekirdek (içi görünmesin) + çevresinde yaprak kartları
  const kume = (o, R, renk, goz, sayi, boy, cek = 0.74) => { const [a, b, c] = Array.isArray(R) ? R : [R, R, R];
    if (cek > 0) { const H = [], ns = 6, nl = 3; for (let j = 0; j <= nl; j++) { const f = (j / nl) * Math.PI, L = []; for (let i = 0; i < ns; i++) { const w = ((i + (j % 2) * 0.5) / ns) * 6.2832, k = cek * (0.88 + 0.24 * r()), n = [Math.sin(f) * Math.cos(w), Math.cos(f), Math.sin(f) * Math.sin(w)], p = [o[0] + n[0] * a * k, o[1] + n[1] * b * k, o[2] + n[2] * c * k]; L.push(nokta(p, disari(p, o, 0.6), golgeli(p, renk, 0.62), 0, 0, 0.5)); } H.push(L); }
      for (let j = 0; j < nl; j++) for (let i = 0; i < ns; i++) { const k = (i + 1) % ns, A = H[j][i], B = H[j][k], D = H[j + 1][i], E = H[j + 1][k]; if (j > 0) I.push(A, B, D); if (j < nl - 1) I.push(B, E, D); } }
    for (let i = 0; i < sayi; i++) { const y = 1 - (2 * (i + 0.5)) / sayi, w = i * 2.39996 + r() * 0.7, s = Math.sqrt(1 - y * y), n = [s * Math.cos(w), y, s * Math.sin(w)]; if (y < -0.72 && r() < 0.6) continue;
      const m = [o[0] + n[0] * a * 0.86, o[1] + n[1] * b * 0.86, o[2] + n[2] * c * 0.86], d = bir([n[0] + (r() - 0.5) * 0.7, n[1] + (r() - 0.5) * 0.7 + 0.12, n[2] + (r() - 0.5) * 0.7]); kart(m, d, o, boy * (0.82 + 0.4 * r()), boy * (0.82 + 0.4 * r()), renk, goz, r() * 6.28); } };
  const kart = (m, d, o, bx, by, renk, goz, don) => { let u = bir(cap(Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], d)), v = cap(d, u); const cs = Math.cos(don), sn = Math.sin(don), u2 = u.map((q, e) => q * cs + v[e] * sn), v2 = v.map((q, e) => q * cs - u[e] * sn), ton = 0.9 + 0.2 * r(), gx = goz % 2, gy = goz >> 1, id = [];
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 1, 2].map((e) => m[e] + (u2[e] * sx * bx) / 2 + (v2[e] * sy * by) / 2 - d[e] * 0.06 * bx * 1); id.push(nokta(p, disari(p, o, 0.45), golgeli(m, renk, ton), (gx + (sx > 0 ? 0.985 : 0.015)) / 2, (gy + (sy > 0 ? 0.015 : 0.985)) / 2, 1)); } I.push(id[0], id[1], id[2], id[0], id[2], id[3]); };
  const kab = lin('#8a7a66'), kabK = lin('#6b5644'), kabC = lin('#7d5b45');
  if (tur === 0) { const y1 = lin('#7b9a46'), y2 = lin('#688a3e'); tepe = [0, 9, 0]; tepeR = [5.4, 4.6, 5.4]; alt = 4.4; ust = 13.4;
    boru([[0, -3, 0, 0.72], [0, 0, 0, 0.66], [0.06, 1.2, 0, 0.48], [0.16, 3.4, 0.1, 0.4], [0.1, 6.2, 0.12, 0.28], [0, 9, 0, 0.12]], kab, 7);
    for (let i = 0; i < 6; i++) { const w = i * 1.047 + 0.3 + r() * 0.35, R = 2.9 + r() * 0.5, h = 6.7 + (i % 2) * 1.7 + r() * 0.5, o = [Math.cos(w) * R, h, Math.sin(w) * R]; boru([[0.12, 3.5 + (i % 3) * 0.6, 0.1, 0.2], [o[0] * 0.5, h - 2.0, o[2] * 0.5, 0.14], [o[0] * 0.92, h - 0.4, o[2] * 0.92, 0.06]], kab, 4); kume(o, [2.35, 2.0, 2.35], kar(y1, y2, r()), 0, 9, 2.7); }
    kume([0.2, 10.3, 0.1], [3.1, 2.5, 3.1], y1, 0, 13, 3.0); kume([0.1, 7.4, 0], [2.6, 1.9, 2.6], y2, 0, 5, 2.6);
  } else if (tur === 1) { const y = lin('#46623c'), H = 13; tepe = [0, 6.4, 0]; tepeR = [1.5, 6.6, 1.5]; alt = 0.5; ust = 13; boru([[0, -3, 0, 0.26], [0, 0, 0, 0.25], [0, 1.6, 0, 0.18]], kabK, 5);
    const pr = (t) => 1.32 * Math.pow(Math.sin(Math.PI * Math.pow(cl(t, 0, 1), 0.62)), 0.72), L = []; for (let j = 0; j <= 7; j++) { const t = j / 7, S = []; for (let i = 0; i < 6; i++) { const w = ((i + (j % 2) * 0.5) / 6) * 6.2832, q = Math.max(0.04, pr(t) * 0.82), p = [Math.cos(w) * q, 0.6 + t * (H - 0.9), Math.sin(w) * q]; S.push(nokta(p, disari(p, [0, p[1], 0], 0.7), golgeli(p, y, 0.66), 0, 0, 0.5)); } L.push(S); } for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const k = (i + 1) % 6; I.push(L[j][i], L[j + 1][i], L[j][k], L[j][k], L[j + 1][i], L[j + 1][k]); }
    for (let j = 0; j < 8; j++) { const t = (j + 0.55) / 8.3, n = j > 6 ? 3 : 5; for (let i = 0; i < n; i++) { const w = (i / n) * 6.2832 + j * 1.1 + r() * 0.5, q = pr(t) * 0.86, m = [Math.cos(w) * q, 0.6 + t * (H - 0.9), Math.sin(w) * q]; kart(m, bir([Math.cos(w), 0.16, Math.sin(w)]), [0, m[1], 0], 1.25 + 0.75 * pr(t), 2.9, y, 2, (r() - 0.5) * 0.16); } }
  } else if (tur === 2) { const y1 = lin('#6a8e48'), y2 = lin('#577a3e'); tepe = [0, 9.2, 0]; tepeR = [4.8, 2.3, 4.8]; alt = 7.6; ust = 11.4; boru([[0, -3, 0, 0.44], [0, 0, 0, 0.42], [0.25, 3, 0.1, 0.33], [0.1, 6.4, 0.2, 0.28], [0, 8.8, 0, 0.14]], kabC, 6);
    for (let i = 0; i < 7; i++) { const w = i * 0.8976 + r() * 0.3, R = 2.95 + r() * 0.35, o = [Math.cos(w) * R, 8.9 + r() * 0.5, Math.sin(w) * R]; boru([[0.1, 6.2 + (i % 3) * 0.5, 0.15, 0.14], [o[0] * 0.55, 7.7, o[2] * 0.55, 0.1], [o[0], 8.6, o[2], 0.05]], kabC, 4); kume(o, [1.85, 0.95, 1.85], kar(y1, y2, r()), 1, 8, 2.2); }
    kume([0.1, 10.1, 0], [2.5, 1.15, 2.5], y1, 1, 10, 2.5); kume([-0.3, 9.0, 0.3], [2.2, 0.8, 2.2], y2, 1, 4, 2.2);
  } else if (tur === 3) { const y1 = lin('#628650'), y2 = lin('#507245'); tepe = [0, 7.6, 0]; tepeR = [3.0, 5.6, 3.0]; alt = 2.4; ust = 13; boru([[0, -3, 0, 0.32], [0, 0, 0, 0.3], [0.12, 4, 0.05, 0.22], [-0.05, 8.5, 0, 0.13], [0, 12.4, 0, 0.04]], kabC, 5);
    for (let j = 0; j < 5; j++) { const h = 3.5 + j * 1.95, R = [1.75, 1.75, 1.35, 0.9, 0.3][j], n = [4, 4, 3, 2, 1][j]; for (let i = 0; i < n; i++) { const w = (i / n) * 6.2832 + j * 0.9 + r() * 0.5, o = [Math.cos(w) * R, h + (r() - 0.5) * 0.7, Math.sin(w) * R]; kume(o, [1.35 - j * 0.08, 0.85, 1.35 - j * 0.08], kar(y1, y2, r()), 1, j === 4 ? 6 : 5, 1.95 - j * 0.12); } }
  } else if (tur === 4) { const y1 = lin('#cd7bab'), y2 = lin('#ba6597'); tepe = [0, 3.7, 0]; tepeR = [2.7, 2.2, 2.7]; alt = 1.6; ust = 5.9; for (let i = 0; i < 3; i++) { const w = i * 2.1 + 0.4; boru([[Math.cos(w) * 0.12, -2, Math.sin(w) * 0.12, 0.14], [Math.cos(w) * 0.15, 0, Math.sin(w) * 0.15, 0.13], [Math.cos(w) * 0.6, 1.7, Math.sin(w) * 0.6, 0.09], [Math.cos(w) * 1.3, 3.4, Math.sin(w) * 1.3, 0.04]], kabK, 4); }
    for (let i = 0; i < 5; i++) { const w = i * 1.257 + r() * 0.4, R = 1.35, o = [Math.cos(w) * R, 3.1 + r() * 0.8, Math.sin(w) * R]; kume(o, [1.25, 1.05, 1.25], kar(y1, y2, r()), 3, 7, 1.7, 0.6); } kume([0, 4.6, 0], [1.4, 1.1, 1.4], y1, 3, 8, 1.8, 0.62);
  } else if (tur === 5) { const y1 = lin('#8ba05a'), y2 = lin('#778f50'); tepe = [0, 3.5, 0]; tepeR = [2.6, 2.1, 2.6]; alt = 1.5; ust = 5.6; boru([[0, -2, 0, 0.26], [0, 0, 0, 0.24], [0.12, 1.3, 0.06, 0.18], [0.05, 3, 0, 0.09]], kab, 5);
    for (let i = 0; i < 4; i++) { const w = i * 1.571 + r() * 0.5, R = 1.25, o = [Math.cos(w) * R, 2.9 + r() * 0.7, Math.sin(w) * R]; boru([[0.1, 1.2, 0.05, 0.1], [o[0] * 0.8, o[1] - 0.4, o[2] * 0.8, 0.04]], kab, 4); kume(o, [1.35, 1.1, 1.35], kar(y1, y2, r()), 0, 8, 1.7); } kume([0, 4.3, 0], [1.5, 1.15, 1.5], y1, 0, 9, 1.8);
  } else if (tur === 6) { const y1 = lin('#84974a'), y2 = lin('#6f8642'); tepe = [0, 0.7, 0]; tepeR = [1.9, 1.5, 1.9]; alt = -0.2; ust = 2.2; for (const [x, z, q, h] of [[-0.7, 0.2, 1.1, 0.75], [0.7, -0.35, 1.05, 0.65], [0.1, 0.75, 0.9, 0.55]]) kume([x, h, z], [q, q * 0.95, q], kar(y1, y2, r()), 0, 9, 1.35);
  } else if (tur === 7) { const y1 = lin('#86a452'), y2 = lin('#749347'); tepe = [0, 9.4, 0]; tepeR = [1.9, 7.6, 1.9]; alt = 2; ust = 17; boru([[0, -3, 0, 0.3], [0, 0, 0, 0.28], [0.08, 6, 0, 0.18], [0, 15.5, 0, 0.04]], kab, 5);
    for (let j = 0; j < 6; j++) { const h = 3.6 + j * 2.35, q = [1.25, 1.6, 1.65, 1.45, 1.15, 0.75][j]; kume([(r() - 0.5) * 0.5, h, (r() - 0.5) * 0.5], [q, 1.75, q], kar(y1, y2, r()), 0, 10, 1.85); }
  } else { // koruluk öbekleri: birkaç yalın ağaç bir arada; her biri kendi ayağından devrilir
    const uye = tur === 10 ? [[-3.6, 0.8], [0.4, -3.4], [3.5, 0.2], [0.6, 3.7], [-0.6, 0.3], [4.6, 3.6]] : tur === 8 ? [[-3.7, -1.9], [3.9, -2.4], [0.5, 4.1], [-0.6, -5.2]] : [[-2.9, -1.4], [2.7, -2.5], [0.9, 2.9], [-3.0, 3.6], [3.9, 1.8]];
    uye.forEach(([x, z], n) => { ox = x; oz = z; const b = 0.78 + 0.34 * r();
      if (tur === 8) { const y1 = lin('#7b9a46'), y2 = lin('#66883d'), H = 9.6 * b, R = 3.5 * b; tepe = [x, H * 0.66, z]; tepeR = [R * 1.2, H * 0.4, R * 1.2]; alt = H * 0.28; ust = H; boru([[x, -3, z, 0.3], [x, 0, z, 0.3], [x + 0.2, H * 0.6, z, 0.14]], kab, 4); const t0 = kar(y1, y2, r()); kume([x, H * 0.68, z], [R * 0.86, H * 0.27, R * 0.86], t0, 0, 11, 2.9 * b); for (let i = 0; i < 3; i++) { const w = i * 2.09 + n; kume([x + Math.cos(w) * R * 0.55, H * (0.5 + 0.06 * i), z + Math.sin(w) * R * 0.55], [R * 0.55, H * 0.17, R * 0.55], kar(t0, y2, 0.5), 0, 5, 2.4 * b, i ? 0 : 0.7); } }
      else if (tur === 9) { const y1 = lin('#628650'), y2 = lin('#507245'), H = 11.5 * b; tepe = [x, H * 0.62, z]; tepeR = [2.4 * b, H * 0.42, 2.4 * b]; alt = H * 0.2; ust = H; boru([[x, -3, z, 0.24], [x, 0, z, 0.24], [x, H * 0.95, z, 0.05]], kabC, 4); for (let i = 0; i < 4; i++) { const q = [1.9, 1.75, 1.3, 0.75][i] * b; kume([x + (r() - 0.5) * 0.7, H * (0.36 + i * 0.185), z + (r() - 0.5) * 0.7], [q, H * 0.105, q], kar(y1, y2, r()), 1, i === 3 ? 4 : 6, 2.2 * b - i * 0.15); } }
      else { const y1 = lin('#84974a'), y2 = lin('#6a803f'), q = (n % 3 === 1 ? 1.9 : 1.45) * b; tepe = [x, q * 0.6, z]; tepeR = [q, q, q]; alt = -0.3; ust = q * 1.6; kume([x, q * 0.62, z], [q, q * 0.86, q], kar(y1, y2, r()), 0, 10, 1.5 * b); } }); ox = oz = 0; }
  let yR = 0, y0 = 1e9, y1_ = -1e9; for (let i = 0; i < P.length; i += 3) { if (P[i + 1] < -0.01) continue; y0 = Math.min(y0, P[i + 1]); y1_ = Math.max(y1_, P[i + 1]); } const orta = (y1_ + Math.max(0, y0)) / 2; for (let i = 0; i < P.length; i += 3) if (P[i + 1] >= -0.01) yR = Math.max(yR, Math.hypot(P[i], P[i + 1] - orta, P[i + 2]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); g.setAttribute('aO', new THREE.Float32BufferAttribute(O, 2)); g.setIndex(I);
  return { g, orta, yR: yR * 1.03, ucgen: I.length / 3, renk: [0, 1, 2].map((e) => { let s = 0, n = 0; for (let i = 0; i < F.length; i++) if (F[i] > 0.9) { s += C[3 * i + e]; n++; } return (s / n) * 0.72; }) };
}

const HAL = `
attribute vec4 iK; attribute vec4 iL; attribute float iT;
${ZAMAN}
float aYas(float y){ y = max(y, 0.0); return (0.26 + 0.74 * (1.0 - exp(-y / 26.0))) * (1.0 + 0.16 * (1.0 - exp(-y / 250.0)) + 0.2 * (1.0 - exp(-y / 3000.0))); }
// x: boy çarpanı (0 yok), y: devrilme oranı
vec2 agacHal(){ float r = fract(iT * 7.31);
  if (uDur > 0.5) { if (uYil >= iL.x && uYil < iL.y) return vec2(aYas(uYil - iL.x), 0.0); if (uYil >= iL.z && uYil < iL.w) return vec2(aYas(uYil - iL.z), 0.0); return vec2(0.0); }
  float g = zE(iL.z, r), k; if (g > 0.0) { k = zE(iL.w, r); g *= aYas(uYil - iL.z); } else { g = zE(iL.x, r) * aYas(min(uYil, iL.y) - iL.x); k = zE(iL.y, r); }
  return k > 0.999 ? vec2(0.0) : vec2(g * (1.0 - smoothstep(0.6, 1.0, k)), k); }
vec3 agacTon(){ float a = fract(iT * 3.17), b = fract(iT * 11.9); return mix(vec3(0.86, 0.95, 0.84), vec3(1.16, 1.05, 0.92), a) * (0.84 + 0.32 * b); }
`;

export function agacKur({ THREE, scene, camera, renderer, G, ZU, al, PHONE, SUN, X0, Z0, NX, NZ, ST, TW, TD, Yb, Yc, enAlt, CAPA, S, isaret, golgeSoon, url }) {
  const MS = renderer.getContext().getContextAttributes().antialias, doku = yaprakDoku(THREE), MODEL = Array.from({ length: TUR }, (_, t) => modelKur(THREE, t));

  // ---- resim atlası: her tür × 2 dönüş × 5 bakış yüksekliği; biri renk + saydamlık, biri yön ----
  const HZ = PHONE ? 96 : 128, AW = TUR * CES * HZ, AH = SIRA * HZ, hedef = () => new THREE.WebGLRenderTarget(AW, AH, { samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
  const rtR = hedef(), rtN = hedef();
  function atlasCek() {                                                              // bütün gözler tek sahnede, tek çekimde (çok örneklemeli hedef parça parça doldurulmaz)
    const s = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, TUR * CES, SIRA, 0, 0.1, 20); cam.position.z = 6; cam.updateMatrixWorld(); const kare = new THREE.PlaneGeometry(1, 1), at = [];
    const mk = (yon) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending, uniforms: { uYap: { value: doku } },
      vertexShader: 'attribute float aF; attribute vec3 color; varying vec2 vU; varying vec3 vC; varying vec3 vN; varying float vF; varying float vY; void main(){ vU = uv; vC = color; vF = aF; vY = position.y; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D uYap; varying vec2 vU; varying vec3 vC; varying vec3 vN; varying float vF; varying float vY; void main(){ if (vY < -0.05) discard; vec3 c = vC; if (vF > 0.9) { vec4 t = texture2D(uYap, vU); if (t.a < 0.42) discard; c *= 0.55 + 0.75 * t.r; } gl_FragColor = vec4(${yon ? 'normalize(vN) * 0.5 + 0.5' : 'sqrt(c)'}, 1.0); }` });
    for (let t = 0; t < TUR; t++) for (let c = 0; c < CES; c++) for (let k = 0; k < SIRA; k++) { const M = MODEL[t], me = new THREE.Mesh(M.g), q = 0.5 / (M.yR * 1.07); me.matrixAutoUpdate = false; me.frustumCulled = false;
      me.matrix.makeTranslation(t * CES + c + 0.5, k + 0.5, 0).multiply(new THREE.Matrix4().makeScale(q, q, q)).multiply(new THREE.Matrix4().makeRotationX((YUK[k] * Math.PI) / 180)).multiply(new THREE.Matrix4().makeTranslation(0, -M.orta, 0)).multiply(new THREE.Matrix4().makeRotationY(c * 2.3)); s.add(me); at.push(me);
      const z = new THREE.Mesh(kare, new THREE.ShaderMaterial({ blending: THREE.NoBlending, uniforms: { uR: { value: new THREE.Vector4() } }, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec4 uR; void main(){ gl_FragColor = uR; }' })); z.position.set(t * CES + c + 0.5, k + 0.5, -5); z.userData.r = M.renk.map((v) => Math.sqrt(v)); s.add(z); at.push(z); }
    const eskiRT = renderer.getRenderTarget(), eskiG = renderer.shadowMap.autoUpdate, ng = renderer.shadowMap.needsUpdate; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false;
    for (const [rt, yon] of [[rtR, false], [rtN, true]]) { const m = mk(yon); for (const o of at) if (o.userData.r) o.material.uniforms.uR.value.set(...(yon ? [0.5, 0.75, 0.75] : o.userData.r), 0); else o.material = m; renderer.setRenderTarget(rt); renderer.render(s, cam); m.dispose(); }
    renderer.setRenderTarget(eskiRT); renderer.shadowMap.autoUpdate = eskiG; renderer.shadowMap.needsUpdate = ng; for (const o of at) if (o.userData.r) o.material.dispose(); kare.dispose(); }
  atlasCek(); renderer.domElement.addEventListener('webglcontextrestored', () => { atlasCek(); isaret(); });

  // ---- malzemeler ----
  const UA = { uYap: { value: doku }, uRes: { value: rtR.texture }, uYon: { value: rtN.texture }, uKam: { value: new THREE.Vector4(0, 0, 0, 0) }, uSun: { value: SUN.clone() }, uOlc: { value: MODEL.map((m) => new THREE.Vector2(m.orta, m.yR * 1.07)) } };
  const kaplama = (m) => { if (!MS) return m; m.alphaToCoverage = true; Object.assign(m, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }); return m; }, kes = (a) => (MS ? `float ${a}w = max(fwidth(${a}), 0.02); ${a} = clamp((${a} - uEs) / ${a}w + 0.5, 0.0, 1.0); if (${a} < 0.04) discard; diffuseColor.a = ${a};` : `if (${a} < uEs) discard;`);
  const yakinMat = G.vivid(kaplama(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); G.yama(yakinMat, 'agac-yakin', (sh) => { G.dunya(sh); Object.assign(sh.uniforms, ZU, UA);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute float aF; attribute vec2 aO; attribute vec2 iE; varying vec2 vYu; varying float vYf; ${HAL}
      vec2 agacYon(vec2 q){ float a = iT * 40.0, c = cos(a), s = sin(a); return vec2(q.x * c - q.y * s, q.x * s + q.y * c); }
      vec3 agacDon(vec3 q, float k){ q.xz = agacYon(q.xz); if (k > 0.0) { float g = 1.52 * k * k, w = iT * 90.0 + aO.x * 1.3; vec3 e = vec3(cos(w), 0.0, sin(w)); q = q * cos(g) + cross(e, q) * sin(g) + e * dot(e, q) * (1.0 - cos(g)); } return q; }`)
      .replace('#include <beginnormal_vertex>', 'vec2 hal_ = agacHal(); vec3 objectNormal = agacDon(normal, hal_.y);')
      .replace('#include <color_vertex>', '#include <color_vertex>\nif (aF > 0.4) vColor.rgb *= agacTon(); vYu = uv; vYf = aF;')
      .replace('#include <begin_vertex>', 'float en_ = 0.9 + 0.2 * fract(iT * 5.7); vec3 transformed = hal_.x < 0.004 ? vec3(0.0, -9000.0, 0.0) : iK.xyz + agacDon((position - vec3(aO.x, 0.0, aO.y)) * vec3(en_, 1.0, en_), hal_.y) * iK.w * hal_.x; if (hal_.x >= 0.004) { vec2 oy_ = agacYon(aO) * iK.w * min(1.0, hal_.x); transformed += vec3(oy_.x, dot(oy_, iE), oy_.y); }');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uYap; varying vec2 vYu; varying float vYf; const float uEs = 0.42;')
      .replace('#include <color_fragment>', `#include <color_fragment>\nif (vYf > 0.9) { vec2 dx = dFdx(vYu) * 512.0, dy = dFdy(vYu) * 512.0; float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy)))); vec4 yp = texture2D(uYap, vYu); float al_ = yp.a * (1.0 + lod * 0.22); ${kes('al_')} diffuseColor.rgb *= 0.55 + 0.75 * yp.r; } else if (vYf < 0.1) diffuseColor.rgb *= 0.8 + 0.4 * en(vec2(vWp.x * 9.0 + vWp.z * 9.0, vWp.y * 2.2)); diffuseColor.rgb *= bulut(vWp.xz);`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (vYf > 0.4) normal = normalize(vNormal);'); });
  // uzak: kameraya (gölgede güneşe) dönük resim
  // (gölge haritasının eşiği ışın boyunca yaklaşık 3,6 m: levha, ağacın ayağı bu eşikte kalacak kadar kaydırılır; yoksa gövdenin gölgesi düşmez)
  const LEVHA = (gunes) => `varying vec4 vHu; varying float vHr; varying vec3 vHs; varying vec3 vHk; varying vec3 vHb; uniform vec4 uKam; uniform vec3 uSun; uniform vec2 uOlc[${TUR}]; ${HAL}
    vec3 levha(vec2 kose){ vec2 hal = agacHal(); float t = floor(iT + 0.0001), rs = fract(iT * 5.3); vec2 o = uOlc[int(t)]; float sz = iK.w * hal.x; if (t > 7.5) { sz *= 1.0 - smoothstep(0.0, 1.0, hal.y); hal.y = 0.0; } vec3 yok = vec3(0.0, -9000.0, 0.0); if (sz < 0.004) return yok;
      ${gunes ? '' : 'if (distance(iK.xyz, uKam.xyz) < uKam.w) return yok;'}
      vec3 m = iK.xyz + vec3(0.0, o.x * sz * (1.0 - hal.y * hal.y * 0.85), 0.0), F = ${gunes ? 'uSun' : 'normalize(cameraPosition - m)'}, R = normalize(vec3(F.z, 0.0, -F.x) + vec3(1e-5, 0.0, 0.0)), Y = cross(F, R); float e = degrees(asin(clamp(F.y, 0.0, 1.0)));
      float s = ${YUK.slice(0, -1).map((a, q) => (q === SIRA - 2 ? '' : `e < ${YUK[q + 1].toFixed(1)} ? `) + `${q}.0 + clamp((e - ${a.toFixed(1)}) / ${(YUK[q + 1] - a).toFixed(1)}, 0.0, 1.0)` + (q === SIRA - 2 ? '' : ' : ')).join('')}, s0 = min(floor(s), ${SIRA - 2}.0); vHr = smoothstep(0.25, 0.75, s - s0);
      vec2 hz = vec2(t * 2.0 + step(0.5, fract(iT * 17.0)), s0), ku = kose * 0.985; if (fract(iT * 23.0) > 0.5) ku.x = -ku.x; vHu = vec4((hz + ku * 0.5 + 0.5) / vec2(${TUR * CES}.0, ${SIRA}.0), kose); if (fract(iT * 23.0) > 0.5) vHs = (viewMatrix * vec4(-R, 0.0)).xyz; else vHs = (viewMatrix * vec4(R, 0.0)).xyz; vHk = (viewMatrix * vec4(Y, 0.0)).xyz; vHb = (viewMatrix * vec4(F, 0.0)).xyz;
      if (hal.y > 0.0) { float g = 1.45 * hal.y * hal.y * (rs > 0.5 ? 1.0 : -1.0); vec2 k2 = vec2(kose.x * cos(g) - kose.y * sin(g), kose.x * sin(g) + kose.y * cos(g)); kose = k2; }
      return m + (R * kose.x + Y * kose.y) * o.y * sz${gunes ? ' + uSun * (3.75 - o.x * sz * uSun.y)' : ''}; }`;
  const LEVHA_F = `uniform sampler2D uRes; uniform sampler2D uYon; varying vec4 vHu; varying float vHr; varying vec3 vHs; varying vec3 vHk; varying vec3 vHb;`, IKI = (d) => `mix(texture2D(${d}, vHu.xy), texture2D(${d}, vHu.xy + vec2(0.0, ${1 / SIRA})), vHr)`;
  const uzakMat = G.vivid(kaplama(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }))); G.yama(uzakMat, 'agac-uzak', (sh) => { G.dunya(sh); Object.assign(sh.uniforms, ZU, UA);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vTon; ${LEVHA(false)}`).replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);').replace('#include <begin_vertex>', 'vec3 transformed = levha(position.xy); vTon = agacTon();');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vTon; ${LEVHA_F}`)
      .replace('#include <color_fragment>', `vec4 rs_ = ${IKI('uRes')}; vec2 dx = dFdx(vHu.xy) * vec2(${AW}.0, ${AH}.0), dy = dFdy(vHu.xy) * vec2(${AW}.0, ${AH}.0); float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy)))); float uEs = mix(0.5, 0.3, min(1.0, lod / 4.0)), al_ = rs_.a; ${kes('al_')} diffuseColor.rgb = rs_.rgb * rs_.rgb * vTon * bulut(vWp.xz);`)
      .replace('#include <normal_fragment_begin>', `vec3 yn_ = ${IKI('uYon')}.xyz * 2.0 - 1.0; vec3 normal = normalize(vHs * yn_.x + vHk * yn_.y + vHb * yn_.z); vec3 nonPerturbedNormal = normal;`); });
  const uzakGolge = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); uzakGolge.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, ZU, UA); sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${LEVHA(true)}`).replace('#include <begin_vertex>', 'vec3 transformed = levha(position.xy);'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${LEVHA_F}`).replace('#include <clipping_planes_fragment>', `if ((${IKI('uRes')}).a < 0.45) discard;`); }; uzakGolge.customProgramCacheKey = () => 'agac-golge';

  // ---- veri ----
  const D = { n: 0, hazir: false }, grup = new THREE.Group(); grup.name = 'agac'; scene.add(grup); let karolar = [];
  const nefes = () => new Promise((r) => setTimeout(r, 0));
  async function yukle() {
    const buf = await al(url), n = buf.byteLength / 14, xq = new Uint16Array(buf, 0, n), zq = new Uint16Array(buf, 2 * n, n), Lq = [0, 1, 2, 3].map((j) => new Int16Array(buf, (4 + 2 * j) * n, n)), tq = new Uint8Array(buf, 12 * n, n), sq = new Uint8Array(buf, 13 * n, n);
    const K = new Float32Array(4 * n), L = new Int16Array(4 * n), T = new Float32Array(n), no = new Int32Array(n), r = rastgele(3), PAY = PHONE ? 0.6 : 1; let m = 0, t0 = performance.now(), i = 0; const bl = new Map();
    while (i < n) { const k = Math.floor((Z0 + zq[i] / 4 - Z0) / TD) * 16 + Math.floor(xq[i] / 4 / TW); let j = i; while (j < n && Math.floor(zq[j] / 4 / TD) * 16 + Math.floor(xq[j] / 4 / TW) === k) j++;
      const s = i + Math.ceil((j - i) * PAY), bas = m; let y0 = 1e9, y1 = -1e9;
      for (let q = i; q < s; q++, m++) { const x = X0 + xq[q] / 4, z = Z0 + zq[q] / 4, y = enAlt(x, z, Lq[0][q], Lq[1][q], Lq[2][q], Lq[3][q]) - 0.1; K[4 * m] = x; K[4 * m + 1] = y; K[4 * m + 2] = z; K[4 * m + 3] = sq[q] / 100; for (let e = 0; e < 4; e++) L[4 * m + e] = Lq[e][q]; T[m] = tq[q] + 0.02 + 0.96 * r(); if (y < y0) y0 = y; if (y > y1) y1 = y; }
      karolar.push({ x0: X0 + (k % 16) * TW, z0: Z0 + ((k / 16) | 0) * TD, y0, y1, bas, son: m }); i = j; if (performance.now() - t0 > 8) { await nefes(); t0 = performance.now(); } }
    D.n = m; D.K = K.subarray(0, 4 * m); D.L = L.subarray(0, 4 * m); D.T = T.subarray(0, m);
    // uzak çizim: üç sıra karo bir arada (ekran dışındakiler çizilmesin)
    const kare_ = new THREE.BufferGeometry(); kare_.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); kare_.setIndex([0, 1, 2, 0, 2, 3]);
    for (let a = 0; a < karolar.length;) { let b = a; while (b < karolar.length && b - a < 3 && karolar[b].z0 === karolar[a].z0) b++; const p = karolar[a].bas, q = karolar[b - 1].son, g = new THREE.InstancedBufferGeometry(); g.index = kare_.index; g.setAttribute('position', kare_.attributes.position); g.setAttribute('normal', kare_.attributes.position); g.setAttribute('iK', new THREE.InstancedBufferAttribute(D.K.subarray(4 * p, 4 * q), 4)); g.setAttribute('iL', new THREE.InstancedBufferAttribute(D.L.subarray(4 * p, 4 * q), 4)); g.setAttribute('iT', new THREE.InstancedBufferAttribute(D.T.subarray(p, q), 1)); g.instanceCount = q - p;
      const c = karolar[a], e = karolar[b - 1], y0 = Math.min(...karolar.slice(a, b).map((v) => v.y0)), y1 = Math.max(...karolar.slice(a, b).map((v) => v.y1)) + 30; g.boundingSphere = new THREE.Sphere(new THREE.Vector3((c.x0 + e.x0 + TW) / 2, (y0 + y1) / 2, c.z0 + TD / 2), Math.hypot(e.x0 + TW - c.x0, TD, y1 - y0) / 2 + 20);
      const me = new THREE.Mesh(g, uzakMat); me.customDepthMaterial = uzakGolge; me.castShadow = true; me.receiveShadow = true; me.name = 'agac-uzak'; grup.add(me); a = b; }
    // yakın çizim: tür başına bir küme; içi kameranın çevresindeki ağaçlarla doldurulur
    for (let t = 0; t < TUR; t++) { const g = new THREE.InstancedBufferGeometry(), M = MODEL[t]; for (const [k, v] of Object.entries(M.g.attributes)) g.setAttribute(k, v); g.index = M.g.index; const oz = (A, k) => new THREE.InstancedBufferAttribute(A, k).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iK', oz(new Float32Array(4 * EN), 4)); g.setAttribute('iL', oz(new Int16Array(4 * EN), 4)); g.setAttribute('iT', oz(new Float32Array(EN), 1)); g.setAttribute('iE', oz(new Float32Array(2 * EN), 2)); g.instanceCount = 0; const me = new THREE.Mesh(g, yakinMat); me.frustumCulled = false; me.receiveShadow = true; me.visible = false; me.name = 'agac-yakin'; grup.add(me); YAKIN.push(me); }
    D.hazir = true; doldur(true); isaret(); golgeSoon(60); return D.n;
  }

  // ---- yakın liste: R'den yakın olup bu yıllarda yaşayan ağaçlar; sayı sınırını aşarsa R daralır ----
  const EN = PHONE ? 900 : 3600, RY = PHONE ? 190 : 430, YAKIN = [], son = new THREE.Vector3(1e9, 0, 0); let sonDonem = -9, sonKiyi = '', aday = new Int32Array(4096), uzk = new Float32Array(4096);
  const donemI = (y) => { let i = 0; while (i + 1 < CAPA.length && CAPA[i + 1] <= y) i++; return i; };
  function doldur(zorla) {
    if (!D.hazir) return false; const c = camera.position, di = donemI(S.yil), kiyi = S.ki + ':' + S.kf; if (!zorla && di === sonDonem && kiyi === sonKiyi && c.distanceTo(son) < RY * 0.1) return false; sonDonem = di; sonKiyi = kiyi; son.copy(c);
    const y0 = CAPA[Math.max(0, di - 1)], y1 = CAPA[Math.min(CAPA.length - 1, di + 2)] + 1; let m = 0, R = RY;
    for (const k of karolar) { const dx = Math.max(k.x0 - c.x, 0, c.x - k.x0 - TW), dz = Math.max(k.z0 - c.z, 0, c.z - k.z0 - TD), dy = Math.max(k.y0 - c.y, 0, c.y - k.y1); if (dx * dx + dz * dz + dy * dy > R * R) continue;
      for (let i = k.bas; i < k.son; i++) { const q = 4 * i, ax = D.K[q] - c.x, ay = D.K[q + 1] - c.y, az = D.K[q + 2] - c.z, d = ax * ax + ay * ay + az * az; if (d > R * R) continue; if (!((D.L[q] <= y1 && D.L[q + 1] > y0) || (D.L[q + 2] <= y1 && D.L[q + 3] > y0))) continue; if (m >= aday.length) { const a2 = new Int32Array(m * 2), u2 = new Float32Array(m * 2); a2.set(aday); u2.set(uzk); aday = a2; uzk = u2; } aday[m] = i; uzk[m++] = Math.sqrt(d); } }
    if (m > EN) { const s = Float32Array.from(uzk.subarray(0, m)).sort(); R = s[EN]; }
    const say = new Int32Array(TUR); for (let j = 0; j < m; j++) { if (uzk[j] >= R) continue; const i = aday[j], t = D.T[i] | 0, g = YAKIN[t].geometry, w = say[t]++, K = g.attributes.iK.array, L = g.attributes.iL.array; for (let e = 0; e < 4; e++) { K[4 * w + e] = D.K[4 * i + e]; L[4 * w + e] = D.L[4 * i + e]; } K[4 * w + 1] = Math.max(D.K[4 * i + 1], Yc(K[4 * w], K[4 * w + 2]) - 0.1); g.attributes.iT.array[w] = D.T[i]; if (t > 7) { const x = K[4 * w], z = K[4 * w + 2], E = g.attributes.iE.array; E[2 * w] = (Yc(x + 6, z) - Yc(x - 6, z)) / 12; E[2 * w + 1] = (Yc(x, z + 6) - Yc(x, z - 6)) / 12; } }
    for (let t = 0; t < TUR; t++) { const me = YAKIN[t], g = me.geometry, w = say[t]; me.visible = w > 0; g.instanceCount = w; if (!w) continue; for (const [k, b] of [['iK', 4], ['iL', 4], ['iT', 1], ['iE', 2]]) { const a = g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, w * b); a.needsUpdate = true; } }
    UA.uKam.value.set(c.x, c.y, c.z, R); D.R = R; D.yakin = say; return true;
  }

  // ---- ağaç altı: arazi, ağaçların sıklığı kadar koyulaşır (çapa yılına göre; aradaki yıllar gölgelendiricide karışır) ----
  const SIK = []; const siklik = (ci) => { if (!D.hazir) return null; if (SIK[ci]) return SIK[ci]; const y = CAPA[ci], A = new Float32Array(NX * NZ), T = new Float32Array(NX * NZ), out = new Uint8Array(NX * NZ), pay = PHONE ? 1 / 0.6 : 1;
    for (let i = 0; i < D.n; i++) { const q = 4 * i, b = D.L[q] <= y && y < D.L[q + 1] ? D.L[q] : D.L[q + 2] <= y && y < D.L[q + 3] ? D.L[q + 2] : YOK; if (b === YOK) continue; const t = D.T[i] | 0, yas = y - b, r = YARI[t] * D.K[q + 3] * (0.26 + 0.74 * (1 - Math.exp(-yas / 26))) * 1.15, a = ((3.14 * r * r) / (ST * ST)) * pay, fx = (D.K[q] - X0) / ST, fz = (D.K[q + 2] - Z0) / ST, ix = cl(fx | 0, 0, NX - 2), iz = cl(fz | 0, 0, NZ - 2), u = fx - ix, v = fz - iz, k = iz * NX + ix; A[k] += a * (1 - u) * (1 - v); A[k + 1] += a * u * (1 - v); A[k + NX] += a * (1 - u) * v; A[k + NX + 1] += a * u * v; }
    for (let j = 1; j < NZ - 1; j++) for (let i = 1; i < NX - 1; i++) { const k = j * NX + i; T[k] = A[k] * 0.36 + (A[k - 1] + A[k + 1] + A[k - NX] + A[k + NX]) * 0.11 + (A[k - NX - 1] + A[k - NX + 1] + A[k + NX - 1] + A[k + NX + 1]) * 0.05; }
    for (let k = 0; k < out.length; k++) out[k] = Math.round(255 * (1 - Math.exp(-T[k] * 1.5))); return (SIK[ci] = new THREE.BufferAttribute(out, 1, true)); };
  return { yukle, doldur, siklik, D, MODEL, YAKIN, UA, rtR, rtN, grup, yakinMat, uzakMat };
}
