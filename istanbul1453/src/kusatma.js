// İstanbul 1453: kuşatma katmanı (Nisan – Mayıs 1453) ve gemiler. Çadırlar data/tents.bin; yerler city.json → places (s = 1).
// Dönen kayıt: { mesh, peace?: yalnız kuşatma öncesinde, both?: her iki görünümde }. Sayılar ve tek tek yerler temsilîdir.
import { makeKit } from './kit.js?v=20261223a';
const RAD = Math.PI / 180;
export function buildKusatma(THREE, C, ground, tents, vivid, lmMat) {
  const out = [], P = Object.fromEntries(C.places.map((p) => [p.id, p]));
  const kit = (x, z, r, y0) => { const F = { ox: x, oz: z, ux: Math.cos(r * RAD), uz: Math.sin(r * RAD), y0: y0 ?? Math.max(0, ground(x, z)) }, k = makeKit(F); k.F = F; return k; };
  const world = makeKit({ ox: 0, oz: 0, ux: 1, uz: 0, y0: 0 });       // dünya koordinatında çizim
  const mesh = (k, name) => { const g = k.geometry(THREE); g.computeVertexNormals(); const m = new THREE.Mesh(g, lmMat); m.name = name; return m; };
  const cone = (k, uc, vc, r, y, h, col, seg = 8, col2 = null) => { for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg, m = (a + b) / 2; k.tri([uc + r * Math.cos(a), y, vc + r * Math.sin(a)], [uc + r * Math.cos(b), y, vc + r * Math.sin(b)], [uc, y + h, vc], col2 && i % 2 ? col2 : col, [Math.cos(m), 0.6, Math.sin(m)]); } };
  const sea = (x, z) => ground(x, z) < -1.2;

  // ---- gemi: kadırga (Osmanlı) ya da yuvarlak tekne (Latin / Bizans). +u pruva
  function gemi(k, type, tint = 0) {
    const WOOD = k.K(126, 92, 62), DECK = k.K(188, 160, 118), DARK = k.K(74, 56, 42), SAIL = k.K(236, 226, 200), RED = k.K(170, 52, 44), GRN = k.K(52, 110, 78);
    const L = type === 'latin' ? 30 : type === 'tekne' ? 15 : 34, w = type === 'latin' ? 8.5 : type === 'tekne' ? 4.2 : 5.2, h = type === 'latin' ? 4.6 : type === 'tekne' ? 1.6 : 2.3;
    k.prism([[-L / 2, -w * 0.3], [-L / 2 + 3, -w / 2], [L / 2 - 6, -w / 2], [L / 2, 0], [L / 2 - 6, w / 2], [-L / 2 + 3, w / 2], [-L / 2, w * 0.3]], -1.5, h, DECK, type === 'latin' ? DARK : WOOD);
    if (type === 'latin') { k.box(-L / 2, -L / 2 + 8, h, h + 3.2, -w * 0.42, w * 0.42, WOOD, 'b'); k.box(L / 2 - 10, L / 2 - 5, h, h + 2, -w * 0.36, w * 0.36, WOOD, 'b'); k.box(-0.3, 0.3, h, h + 19, -0.3, 0.3, DARK, 'b'); k.box(-0.2, 0.2, h + 13, h + 13.5, -8, 8, DARK, ''); k.quad([0.25, h + 13, -7.5], [0.25, h + 13, 7.5], [0.25, h + 11.2, 7], [0.25, h + 11.2, -7], SAIL, [1, 0, 0]); k.box(-9.2, -8.8, h + 3, h + 13, -0.2, 0.2, DARK, 'b'); k.box(-0.9, 0.9, h + 19, h + 20.4, -0.9, 0.9, DARK, ''); }
    else { k.box(-L / 2, -L / 2 + 5, h, h + 1.5, -w * 0.4, w * 0.4, tint ? RED : GRN, 'b'); k.box(-0.22, 0.22, h, h + 11, -0.22, 0.22, DARK, 'b'); k.quad([-7, h + 6.2, 0], [7, h + 12, 0], [7.4, h + 11.6, 0.5], [-6.6, h + 5.8, 0.5], SAIL, [0, 0, 1]); if (type !== 'tekne') for (const s of [-1, 1]) k.quad([-L / 2 + 6, h * 0.6, s * w / 2], [L / 2 - 9, h * 0.6, s * w / 2], [L / 2 - 9, -0.6, s * (w / 2 + 4.6)], [-L / 2 + 6, -0.6, s * (w / 2 + 4.6)], DARK, [0, 1, s]); }
  }
  const filo = (spots, type, name) => { const kits = []; spots.forEach(([x, z, r], i) => { if (!sea(x, z)) return; const k = kit(x, z, r, 0); gemi(k, type, i % 3 === 0); kits.push(k); }); if (!kits.length) return null; const pos = [], col = []; for (const k of kits) { for (const v of k.pos) pos.push(v); for (const v of k.col) col.push(v); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); g.computeVertexNormals(); g.computeBoundingSphere(); const m = new THREE.Mesh(g, lmMat); m.name = name; return m; };
  const grid = (p, su, sv, cols) => { const a = p.r * RAD, c = Math.cos(a), s = Math.sin(a), res = []; for (let i = 0; res.length < p.p.n && i < p.p.n * 4; i++) { const u = ((i % cols) - (cols - 1) / 2) * su + ((Math.floor(i / cols) % 2) * su) / 2, v = (Math.floor(i / cols) - 2) * sv, x = p.x + c * u - s * v, z = p.z + s * u + c * v; if (sea(x, z) && sea(x + 14, z) && sea(x - 14, z) && sea(x, z + 14) && sea(x, z - 14)) res.push([x, z, p.r + ((i * 7) % 5) - 2]); } return res; };

  // ---- çadırlar ----
  {
    const n = tents.length / 4, g = new THREE.ConeGeometry(3.3, 3.8, 6, 1, true); g.translate(0, 1.9, 0);
    const im = new THREE.InstancedMesh(g, vivid(new THREE.MeshLambertMaterial({ flatShading: true, side: THREE.DoubleSide })), n), d = new THREE.Object3D(), col = new THREE.Color(), K = [[0.93, 0.89, 0.78], [0.72, 0.2, 0.17], [0.25, 0.5, 0.36], [0.27, 0.4, 0.62]];
    for (let i = 0; i < n; i++) { const x = tents[4 * i] / 2, z = tents[4 * i + 1] / 2, s = tents[4 * i + 2] / 100, c = K[tents[4 * i + 3]] || K[0], f = 0.9 + ((i * 13) % 20) / 100; d.position.set(x, ground(x, z), z); d.scale.set(s, s, s); d.rotation.y = i; d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, col.setRGB(c[0] * f, c[1] * f, c[2] * f)); }
    im.computeBoundingSphere(); im.name = 'cadirlar'; out.push({ mesh: im });
  }
  // ---- otağ ----
  {
    const p = P.otag, k = kit(p.x, p.z, 0), RED = k.K(176, 44, 38), GOLD = k.K(216, 176, 72), WOOD = k.K(124, 88, 58);
    k.cyl(0, 0, 9, -2, 4.2, RED, 12, null, GOLD); cone(k, 0, 0, 9.6, 4.2, 7.5, RED, 12, GOLD); k.box(-0.2, 0.2, 11.7, 16, -0.2, 0.2, WOOD, 'b'); k.box(-0.5, 0.5, 16, 16.9, -0.5, 0.5, GOLD, '');
    for (const [u, v] of [[18, 10], [18, -10], [-16, 12], [-16, -12]]) { k.cyl(u, v, 5, -2, 2.8, RED, 8, null, GOLD); cone(k, u, v, 5.4, 2.8, 4.4, GOLD, 8, RED); }
    for (const [ua, ub, va, vb] of [[-34, 34, -30, -29.6], [-34, 34, 29.6, 30], [-34, -33.6, -30, 30], [33.6, 34, -30, -6], [33.6, 34, 6, 30]]) k.box(ua, ub, -3, 2.4, va, vb, RED, 'b');
    for (const v of [-4, 4]) { k.box(36, 36.3, -2, 9, v - 0.15, v + 0.15, WOOD, 'b'); k.box(36.3, 39, 6.8, 8.8, v - 0.05, v + 0.05, RED, ''); }
    out.push({ mesh: mesh(k, 'otag') });
  }
  // ---- toplar ve siperler ----
  {
    const kits = [];
    for (const p of C.places) {
      if (p.t !== 'batarya') continue;
      const k = kit(p.x, p.z, p.r), BR = k.K(96, 84, 60), WOOD = k.K(120, 86, 56), EARTH = k.K(150, 124, 88), n = p.p.n || 3, big = p.p.big;
      for (let i = 0; i < n; i++) { const v = (i - (n - 1) / 2) * 13, L = big && i === 0 ? 8.2 : 4.6, r = big && i === 0 ? 0.75 : 0.42; k.box(-L / 2 - 1, L / 2, -1, 0.7, v - r - 0.5, v + r + 0.5, WOOD, 'b'); k.box(-L / 2, L / 2 + 0.8, 0.7, 0.7 + 2 * r, v - r, v + r, BR, 'b'); k.box(L / 2 + 2.5, L / 2 + 3.7, -2, 2.6, v - 5.5, v - 1.8, EARTH, 'b'); k.box(L / 2 + 2.5, L / 2 + 3.7, -2, 2.6, v + 1.8, v + 5.5, EARTH, 'b'); for (let j = 0; j < 4; j++) k.box(-L / 2 - 5 - (j % 2) * 1.1, -L / 2 - 4, -1, 0.55 + Math.floor(j / 2) * 0.5, v - 1.2 + (j % 2) * 1.2, v - 0.1 + (j % 2) * 1.2, k.K(200, 196, 186), 'b'); }
      kits.push(k);
    }
    for (const k of kits) out.push({ mesh: mesh(k, 'batarya') });
    // hendek önündeki siper / şarampol hattı
    const W = world, EARTH = W.K(146, 120, 86), WOOD = W.K(118, 86, 56), L = C.palisade;
    for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 16)); for (let j = 0; j < n; j++) { if ((i * 7 + j) % 9 === 0) continue; const x0 = a[0] + ((b[0] - a[0]) * j) / n, z0 = a[1] + ((b[1] - a[1]) * j) / n, x1 = a[0] + ((b[0] - a[0]) * (j + 0.86)) / n, z1 = a[1] + ((b[1] - a[1]) * (j + 0.86)) / n, g0 = ground(x0, z0), g1 = ground(x1, z1), nx = (-(z1 - z0) / (len / n)) * 1.6, nz = ((x1 - x0) / (len / n)) * 1.6;
      W.quad([x0 - nx, g0 - 0.5, z0 - nz], [x1 - nx, g1 - 0.5, z1 - nz], [x1, g1 + 1.7, z1], [x0, g0 + 1.7, z0], EARTH, [-nx, 1, -nz]); W.quad([x0 + nx, g0 - 0.5, z0 + nz], [x1 + nx, g1 - 0.5, z1 + nz], [x1, g1 + 1.7, z1], [x0, g0 + 1.7, z0], EARTH, [nx, 1, nz]); W.quad([x0 + nx * 0.2, g0 + 1.2, z0 + nz * 0.2], [x1 + nx * 0.2, g1 + 1.2, z1 + nz * 0.2], [x1 + nx * 0.2, g1 + 3, z1 + nz * 0.2], [x0 + nx * 0.2, g0 + 3, z0 + nz * 0.2], WOOD, [nx, 0, nz]); } }
    // kızak yolu: yağlı kalaslar + üstünde çekilen gemiler
    const Kz = C.kizak, TR = W.K(150, 112, 74), LOG = W.K(104, 76, 50);
    let acc = 0; const cum = [0]; for (let i = 0; i < Kz.length - 1; i++) { acc += Math.hypot(Kz[i + 1][0] - Kz[i][0], Kz[i + 1][1] - Kz[i][1]); cum.push(acc); }
    const at = (s) => { let i = 0; while (i < Kz.length - 2 && cum[i + 1] < s) i++; const t = (s - cum[i]) / (cum[i + 1] - cum[i] || 1), x = Kz[i][0] + (Kz[i + 1][0] - Kz[i][0]) * t, z = Kz[i][1] + (Kz[i + 1][1] - Kz[i][1]) * t, len = cum[i + 1] - cum[i] || 1; return { x, z, dx: (Kz[i + 1][0] - Kz[i][0]) / len, dz: (Kz[i + 1][1] - Kz[i][1]) / len }; };
    for (let s = 0; s < acc - 7; s += 7) { const a = at(s), b = at(s + 7), ga = ground(a.x, a.z) + 0.25, gb = ground(b.x, b.z) + 0.25; for (const o of [-2.2, 2.2]) W.quad([a.x - a.dz * (o - 0.5), ga, a.z + a.dx * (o - 0.5)], [a.x - a.dz * (o + 0.5), ga, a.z + a.dx * (o + 0.5)], [b.x - b.dz * (o + 0.5), gb, b.z + b.dx * (o + 0.5)], [b.x - b.dz * (o - 0.5), gb, b.z + b.dx * (o - 0.5)], TR, [0, 1, 0]); W.quad([a.x + a.dz * 3.4, ga + 0.25, a.z - a.dx * 3.4], [a.x - a.dz * 3.4, ga + 0.25, a.z + a.dx * 3.4], [a.x - a.dz * 3.4 + a.dx * 0.7, ga + 0.25, a.z + a.dx * 3.4 + a.dz * 0.7], [a.x + a.dz * 3.4 + a.dx * 0.7, ga + 0.25, a.z - a.dx * 3.4 + a.dz * 0.7], LOG, [0, 1, 0]); }
    out.push({ mesh: mesh(W, 'siper-kizak') });
    const ks = []; for (const f of [0.1, 0.27, 0.44, 0.6, 0.76, 0.9]) { const a = at(acc * f), k = kit(a.x, a.z, Math.atan2(a.dz, a.dx) / RAD, ground(a.x, a.z) + 1.9); gemi(k, 'kadirga', 1); ks.push(k); }
    for (const k of ks) out.push({ mesh: mesh(k, 'karadan-gemi') });
  }
  // ---- Haliç köprüsü (fıçılar üstünde) ----
  {
    const p = P.kopru, len = Math.hypot(p.p.x2 - p.x, p.p.z2 - p.z), r = Math.atan2(p.p.z2 - p.z, p.p.x2 - p.x) / RAD, k = kit(p.x, p.z, r, 0), WOOD = k.K(150, 114, 76), BAR = k.K(104, 78, 54), dx = (p.p.x2 - p.x) / len, dz = (p.p.z2 - p.z) / len;
    for (let u = 0; u < len; u += 9) { if (ground(p.x + dx * (u + 4), p.z + dz * (u + 4)) > 0.9) continue; k.box(u, u + 9, 0.9, 1.3, -4, 4, WOOD, ''); for (const v of [-3, 0, 3]) k.box(u + 1.5, u + 7.5, -0.6, 0.9, v - 0.9, v + 0.9, BAR, 'b'); }
    out.push({ mesh: mesh(k, 'kopru') });
  }
  // ---- zincir (her iki görünümde) ----
  {
    const p = P.zincir, len = Math.hypot(p.p.x2 - p.x, p.p.z2 - p.z), r = Math.atan2(p.p.z2 - p.z, p.p.x2 - p.x) / RAD, k = kit(p.x, p.z, r, 0), LOG = k.K(112, 82, 54), IRON = k.K(54, 52, 54);
    k.box(0, len, 0.25, 0.6, -0.22, 0.22, IRON, ''); for (let u = 6; u < len - 4; u += 11) k.box(u, u + 6.5, -0.5, 0.75, -0.9, 0.9, LOG, 'b');
    out.push({ mesh: mesh(k, 'zincir'), both: true });
  }
  // ---- donanmalar ----
  out.push({ mesh: filo(grid(P.osmanlidonanma, 46, 26, 10), 'kadirga', 'osmanli-donanma') });
  out.push({ mesh: filo(grid(P.halicdonanma, 44, 24, 7), 'kadirga', 'halic-donanma') });
  { const z = P.zincir, len = Math.hypot(z.p.x2 - z.x, z.p.z2 - z.z), dx = (z.p.x2 - z.x) / len, dz = (z.p.z2 - z.z) / len, sp = []; for (let i = 0; i < 10; i++) { const u = 60 + i * ((len - 120) / 9); sp.push([z.x + dx * u - 46, z.z + dz * u + 4, Math.atan2(dz, dx) / RAD + 90 + (i % 2) * 6]); } out.push({ mesh: filo(sp, 'latin', 'savunma-gemileri') }); }
  // ---- kuşatma öncesi: limanlardaki ticaret gemileri ve tekneler ----
  {
    const sp = [], sm = [], off = (L, d, every, list, rot) => { for (let i = 1; i < L.length - 1; i += every) { const a = L[i - 1], b = L[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / len, nz = (b[0] - a[0]) / len; for (const s of [1, -1]) { const x = L[i][0] + nx * d * s, z = L[i][1] + nz * d * s; if (sea(x, z) && sea(x + nx * 30 * s, z + nz * 30 * s)) { list.push([x, z, Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD + rot + (i % 3) * 8]); break; } } } };
    off(C.walls.gh.slice(3, 22), 95, 2, sp, 0); off(C.walls.galS, 70, 1, sp, 0); off(C.walls.gh.slice(3, 30), 62, 1, sm, 20); off(C.walls.marmara.slice(8, 44), 60, 3, sm, 10);
    sp.push([-1310, 2225, 10], [-1260, 2190, 95], [900, 300, -50], [1500, 2700, 20], [2600, -900, 40], [-200, 3300, 5], [3900, -3300, 60], [3000, -420, 100], [1900, -1300, 30]);
    out.push({ mesh: filo(sp, 'latin', 'ticaret-gemileri'), peace: true }); out.push({ mesh: filo(sm, 'tekne', 'tekneler'), both: true });
  }
  return out.filter((o) => o.mesh);
}
