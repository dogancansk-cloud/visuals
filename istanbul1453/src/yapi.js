// İstanbul 1453: anıt yapılar. Her yer data/city.json → places kaydından (tools/places1453.py) kurulur; ölçüler sadeleştirilmiş ve yaklaşıktır.
// Çerçeve: +u yapının ekseni (kiliselerde apsis yönü), v ona dik; y0 = merkezdeki zemin. Gövdeler zeminin 7 m altından başlar (yamaçta havada kalmasın).
import { makeKit } from './kit.js?v=20261222a';
const RAD = Math.PI / 180;
export function buildYapilar(THREE, C, ground) {
  const out = [];
  const rnd = (i) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
  const frame = (p, r = p.r) => ({ ox: p.x, oz: p.z, ux: Math.cos(r * RAD), uz: Math.sin(r * RAD), y0: Math.max(0.4, ground(p.x, p.z)) });
  const cone = (k, uc, vc, r, y, h, col, seg = 10) => { for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg, m = (a + b) / 2; k.tri([uc + r * Math.cos(a), y, vc + r * Math.sin(a)], [uc + r * Math.cos(b), y, vc + r * Math.sin(b)], [uc, y + h, vc], col, [Math.cos(m), 0.6, Math.sin(m)]); } };
  const gableU = (k, u0, u1, v0, v1, y, rise, kr, kw) => { const m = (v0 + v1) / 2; k.quad([u0, y, v0], [u1, y, v0], [u1, y + rise, m], [u0, y + rise, m], kr, [0, 1, -1]); k.quad([u0, y, v1], [u1, y, v1], [u1, y + rise, m], [u0, y + rise, m], kr, [0, 1, 1]); k.tri([u0, y, v0], [u0, y, v1], [u0, y + rise, m], kw, [-1, 0, 0]); k.tri([u1, y, v0], [u1, y, v1], [u1, y + rise, m], kw, [1, 0, 0]); };
  const gableV = (k, u0, u1, v0, v1, y, rise, kr, kw) => { const m = (u0 + u1) / 2; k.quad([u0, y, v0], [u0, y, v1], [m, y + rise, v1], [m, y + rise, v0], kr, [-1, 1, 0]); k.quad([u1, y, v0], [u1, y, v1], [m, y + rise, v1], [m, y + rise, v0], kr, [1, 1, 0]); k.tri([u0, y, v0], [u1, y, v0], [m, y + rise, v0], kw, [0, 0, -1]); k.tri([u0, y, v1], [u1, y, v1], [m, y + rise, v1], kw, [0, 0, 1]); };
  const lean = (k, u0, u1, v0, v1, yLow, yHigh, kr) => k.quad([u0, yLow, v0], [u1, yLow, v0], [u1, yHigh, v1], [u0, yHigh, v1], kr, [0, 1, v0 < v1 ? -1 : 1]);      // v0 alçak kenar, v1 yüksek kenar
  const B = -7;
  const pal = (k) => ({ WALL: k.K(206, 158, 126), WALL2: k.K(214, 176, 150), STONE: k.K(222, 212, 192), MARBLE: k.K(234, 230, 218), TILE: k.K(178, 92, 62), LEAD: k.K(124, 134, 148), DARK: k.K(58, 48, 42), RUIN: k.K(188, 176, 156), GOLD: k.K(214, 174, 70), PORPH: k.K(118, 50, 62), BRONZE: k.K(74, 112, 96), WOOD: k.K(124, 88, 58), GREY: k.K(190, 184, 172), GRAN: k.K(198, 152, 134) });
  const domed = (k, c, uc, vc, r, y, drum, roof = c.LEAD, seg = 10) => { k.cyl(uc, vc, r, y, y + drum, c.WALL, seg, null, c.DARK); k.cyl(uc, vc, r * 1.06, y + drum, y + drum + 0.35, c.STONE, seg, roof); k.dome(uc, vc, r * 1.02, y + drum + 0.35, roof, seg, 3, 0.82); };
  const apse = (k, c, u, v, r, h, roof) => { k.cyl(u, v, r, B, h, c.WALL, 8); cone(k, u, v, r * 1.05, h, r * 0.55, roof, 8); };

  // ---- kilise (haç planlı / bazilika / beş kubbeli haç / yan yana üçlü / sekizgen) ----
  function kilise(k, p, uo = 0, vo = 0) {
    const c = pal(k), q = p.p, w = q.w, d = q.d, h = q.h, r = q.dome || 0, u0 = uo - d / 2, u1 = uo + d / 2, v0 = vo - w / 2, v1 = vo + w / 2, ruin = q.ruin || 0, roof = q.plan === 'bazilika' && !q.dome ? c.TILE : c.LEAD;
    if (ruin > 0.5) {                                             // yıkıntı: çatısız, kırık duvarlar
      const hh = h, t = 1.4, segs = 6;
      for (let i = 0; i < segs; i++) { const a = u0 + (d / segs) * i, b = a + d / segs - (rnd(i + p.x) < 0.3 ? 3 : 0); k.box(a, b, B, hh * (0.25 + rnd(i * 3 + p.z) * (1.4 - ruin)), v0, v0 + t, c.RUIN, 'b'); k.box(a, b, B, hh * (0.25 + rnd(i * 7 + p.x) * (1.4 - ruin)), v1 - t, v1, c.RUIN, 'b'); }
      k.box(u1 - t, u1, B, hh * 0.8, v0, v1, c.RUIN, 'b'); k.box(u0, u0 + t, B, hh * 0.45, v0, v0 + w * 0.4, c.RUIN, 'b'); k.cyl(u1, vo, w * 0.16, B, hh * 0.9, c.RUIN, 8);
      for (let i = 0; i < 5; i++) k.cyl(u0 + d * (0.2 + 0.15 * i), vo + (i % 2 ? 1 : -1) * w * 0.2, 0.7, B, 2 + rnd(i + p.z) * 5, c.MARBLE, 6, c.MARBLE);
      return;
    }
    if (q.plan === 'bazilika') {
      const nv = w * 0.27;
      k.box(u0, u1, B, h, vo - nv, vo + nv, c.WALL, 'b'); gableU(k, u0 - 0.5, u1 + 0.5, vo - nv - 0.5, vo + nv + 0.5, h, nv * 0.55, roof, c.WALL);
      k.box(u0, u1, B, h * 0.58, v0, vo - nv, c.WALL, 'bst'); k.box(u0, u1, B, h * 0.58, vo + nv, v1, c.WALL, 'bnt'); lean(k, u0, u1, v0 - 0.4, vo - nv, h * 0.58, h * 0.78, roof); lean(k, u0, u1, v1 + 0.4, vo + nv, h * 0.58, h * 0.78, roof);
      for (let i = 0; i < Math.floor(d / 5); i++) for (const s of [-1, 1]) k.box(u0 + 2.5 + i * 5, u0 + 3.9 + i * 5, h * 0.8, h * 0.94, vo + s * (nv + 0.12) - 0.02, vo + s * (nv + 0.12) + 0.02, c.DARK, '');
      apse(k, c, u1, vo, nv * 0.8, h * 0.82, roof);
      k.box(u0 - 5, u0, B, h * 0.62, v0, v1, c.WALL, 'b'); lean(k, u0 - 5.4, u0, v0, v1, h * 0.62, h * 0.62, roof); k.quad([u0 - 5.4, h * 0.62, v0 - 0.3], [u0, h * 0.8, v0 - 0.3], [u0, h * 0.8, v1 + 0.3], [u0 - 5.4, h * 0.62, v1 + 0.3], roof, [-0.3, 1, 0]);
      if (r) { k.box(uo - r - 1, uo + r + 1, h, h + nv * 0.6, vo - nv, vo + nv, c.WALL, 'b'); domed(k, c, uo + d * 0.08, vo, r, h + nv * 0.6, r * 0.45); domed(k, c, uo - d * 0.24, vo, r * 0.72, h + nv * 0.55, r * 0.2); }
      if (q.atrium) { const a0 = u0 - 5 - w * 0.85; for (const [ua, ub, va, vb] of [[a0, u0 - 5, v0, v0 + 1], [a0, u0 - 5, v1 - 1, v1], [a0, a0 + 1, v0, v1]]) k.box(ua, ub, B, 5, va, vb, c.WALL, 'b'); k.box(a0 + 1, u0 - 5, 5, 5.4, v0 + 1, v0 + 4.5, c.TILE, 'b'); k.box(a0 + 1, u0 - 5, 5, 5.4, v1 - 4.5, v1 - 1, c.TILE, 'b'); }
      if (q.can) { const s = Math.min(5.5, w * 0.3); k.box(u0 - 5, u0 - 5 + s, B, h * 1.9, v1 - s, v1, c.GREY, 'b'); k.box(u0 - 5 + 0.8, u0 - 5 + s - 0.8, h * 1.55, h * 1.8, v1 - s - 0.05, v1 + 0.05, c.DARK, ''); k.frustum(u0 - 5 + s / 2, v1 - s / 2, s / 2 + 0.4, h * 1.9, 0, h * 1.9 + s * 0.9, c.TILE); }
      return;
    }
    if (q.plan === 'hac5') {
      const a = w * 0.19, kol = [[u0, u1, vo - a, vo + a], [uo - a, uo + a, v0, v1]];
      for (const [ua, ub, va, vb] of kol) k.box(ua, ub, B, h, va, vb, c.WALL, 'b');
      gableU(k, u0, u1, vo - a - 0.4, vo + a + 0.4, h, 2.4, c.LEAD, c.WALL); gableV(k, uo - a - 0.4, uo + a + 0.4, v0, v1, h, 2.4, c.LEAD, c.WALL);
      for (const s of [-1, 1]) for (const t of [-1, 1]) { k.box(uo + s * a, uo + s * (a + 8), B, h * 0.6, vo + t * a, vo + t * (a + 8), c.WALL, 'b'); k.hip(Math.min(uo + s * a, uo + s * (a + 8)), Math.max(uo + s * a, uo + s * (a + 8)), Math.min(vo + t * a, vo + t * (a + 8)), Math.max(vo + t * a, vo + t * (a + 8)), h * 0.6, 1.6, c.LEAD); }
      domed(k, c, uo, vo, r, h + 1.2, r * 0.7, c.LEAD, 12);
      for (const [du, dv] of [[d * 0.33, 0], [-d * 0.33, 0], [0, w * 0.33], [0, -w * 0.33]]) domed(k, c, uo + du, vo + dv, r * 0.82, h + 1.2, r * 0.4);
      apse(k, c, u1, vo, a * 0.8, h * 0.8, c.LEAD); k.box(u0 - 6, u0, B, h * 0.6, vo - a - 8, vo + a + 8, c.WALL, 'b'); k.hip(u0 - 6.4, u0, vo - a - 8.4, vo + a + 8.4, h * 0.6, 1.5, c.LEAD);
      for (const t of [-1, 1]) { k.cyl(u1 + 2, vo + t * (a + 13), 8, B, h * 0.7, c.WALL, 10); cone(k, u1 + 2, vo + t * (a + 13), 8.5, h * 0.7, 5, c.LEAD, 10); }      // imparator mezar yapıları (Konstantinos ve Iustinianos heroonları)
      return;
    }
    if (q.plan === 'uclu') {
      const ws = w / 3; k.box(u0 - 5, u0, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 5.4, u0 + 0.2, v0 - 0.3, v1 + 0.3, h * 0.72, 1.4, c.LEAD);
      [-1, 0, 1].forEach((s, i) => {
        const vc = vo + s * ws, hw = ws / 2, hh = i === 1 ? h * 0.86 : h; k.box(u0, u1 - 3, B, hh, vc - hw, vc + hw, i % 2 ? c.WALL2 : c.WALL, 'b'); k.hip(u0 - 0.3, u1 - 2.7, vc - hw - 0.3, vc + hw + 0.3, hh, 1.5, c.LEAD);
        if (i === 1) { domed(k, c, uo - d * 0.18, vc, r * 0.62, hh + 1, r * 0.5); domed(k, c, uo + d * 0.14, vc, r * 0.62, hh + 1, r * 0.5); } else domed(k, c, uo - 1, vc, i ? r : r * 0.9, hh + 1.2, r * 0.75, c.LEAD, 12);
        apse(k, c, u1 - 3, vc, hw * 0.55, hh * 0.8, c.LEAD);
      });
      return;
    }
    if (q.plan === 'sekiz') {
      k.box(u0, u1 - 4, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 0.4, u1 - 3.6, v0 - 0.4, v1 + 0.4, h * 0.72, 1.5, c.LEAD);
      k.cyl(uo - 2, vo, r * 1.08, h * 0.72, h + 2.5, c.WALL, 8, null, c.DARK); k.cyl(uo - 2, vo, r * 1.14, h + 2.5, h + 2.9, c.STONE, 16, c.LEAD); k.dome(uo - 2, vo, r * 1.08, h + 2.9, c.LEAD, 16, 4, 0.62);
      apse(k, c, u1 - 4, vo, w * 0.15, h * 0.75, c.LEAD); k.box(u0 - 5, u0, B, h * 0.6, v0, v1, c.WALL, 'b'); k.hip(u0 - 5.4, u0 + 0.2, v0 - 0.3, v1 + 0.3, h * 0.6, 1.3, c.LEAD);
      return;
    }
    // haç planlı (kapalı Yunan haçı): köşe hacimleri alçak, haç kolları yüksek, ortada kasnaklı kubbe
    const a = w * 0.2, ue = u1 - Math.min(4, d * 0.16), roofc = q.tile ? c.TILE : (rnd(p.x) < 0.45 ? c.TILE : c.LEAD);
    k.box(u0, ue, B, h * 0.72, v0, v1, c.WALL, 'b'); k.hip(u0 - 0.3, ue + 0.3, v0 - 0.3, v1 + 0.3, h * 0.72, 0.9, roofc);
    k.box(u0, ue, h * 0.6, h, vo - a, vo + a, c.WALL, 'b'); gableU(k, u0 - 0.3, ue + 0.3, vo - a - 0.3, vo + a + 0.3, h, a * 0.5, roofc, c.WALL);
    const um = (u0 + ue) / 2; k.box(um - a, um + a, h * 0.6, h, v0, v1, c.WALL, 'b'); gableV(k, um - a - 0.3, um + a + 0.3, v0 - 0.3, v1 + 0.3, h, a * 0.5, roofc, c.WALL);
    domed(k, c, um, vo, r, h + a * 0.2, r * 0.95, roofc, 10);
    apse(k, c, ue, vo, a * 0.85, h * 0.78, roofc); apse(k, c, ue, vo - w * 0.33, a * 0.5, h * 0.55, roofc); apse(k, c, ue, vo + w * 0.33, a * 0.5, h * 0.55, roofc);
    k.box(u0 - 4, u0, B, h * 0.62, v0 - 0.5, v1 + 0.5, c.WALL2, 'b'); k.hip(u0 - 4.4, u0 + 0.2, v0 - 0.9, v1 + 0.9, h * 0.62, 1.1, roofc);
    if (w > 20) { domed(k, c, u0 - 2, v0 + 2.5, r * 0.45, h * 0.66, r * 0.4, roofc, 8); domed(k, c, u0 - 2, v1 - 2.5, r * 0.45, h * 0.66, r * 0.4, roofc, 8); }
  }
  function manastir(k, p) {
    const c = pal(k), R = Math.max(26, p.ko * 0.95); kilise(k, { ...p, p: { ...p.p, plan: 'cross' } });
    for (const [ua, ub, va, vb, gap] of [[-R, R, -R, -R + 1, 0], [-R, R, R - 1, R, 0], [R - 1, R, -R, R, 0], [-R, -R + 1, -R, -5, 1], [-R, -R + 1, 5, R, 1]]) k.box(ua, ub, B, 3.4, va, vb, c.STONE, 'b');
    k.box(-R + 2, R - 2, B, 5, R - 8, R - 2, c.WALL2, 'b'); gableU(k, -R + 1.6, R - 1.6, R - 8.4, R - 1.6, 5, 2, c.TILE, c.WALL2);
    k.box(-R + 2, -R + 8, B, 5, -R + 2, R - 10, c.WALL2, 'b'); gableV(k, -R + 1.6, -R + 8.4, -R + 1.6, R - 9.6, 5, 2, c.TILE, c.WALL2);
  }

  // ---- Ayasofya (1453: minare yok; doğu payandaları 1317) ----
  function ayasofya(k, p) {
    const c = pal(k), W = c.WALL2, L = c.LEAD;
    k.box(-38, 38, B, 23, -35, 35, W, 'b');                                                          // yan sahınlar + galeriler
    for (const s of [-1, 1]) { lean(k, -38, 38, s * 35.5, s * 16, 23, 27, L); }
    k.box(-16, 16, 23, 41.5, -16, 16, W, 'b'); k.box(-17, 17, 41.5, 42.3, -17, 17, c.STONE, '');     // kubbe kaidesi
    for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) k.box(i * 5 - 1.2, i * 5 + 1.2, 27 + (Math.abs(i) < 2 ? 0 : 1), 38 - Math.abs(i) * 1.5, s * 16.15 - 0.05, s * 16.15 + 0.05, c.DARK, '');   // kalkan duvarı pencereleri
    k.cyl(0, 0, 16.2, 42.3, 44.8, W, 40, null, c.DARK); k.dome(0, 0, 16.4, 44.8, L, 20, 5, 0.66);  // ana kubbe (40 pencere)
    for (const s of [-1, 1]) {
      k.dome(s * 16, 0, 15.6, 30, L, 16, 4, 0.92); k.cyl(s * 16, 0, 15.6, 23, 30, W, 16, null, null);                                     // yarım kubbeler
      for (const t of [-1, 1]) { k.dome(s * 28, t * 11.5, 7, 25, L, 10, 3, 0.9); k.cyl(s * 28, t * 11.5, 7, 22, 25, W, 10); }           // eksedralar
      for (const t of [-1, 1]) { k.box(s * 9, s * 18, 23, 38.5, t * 16, t * 35.5, W, 'b'); k.quad([s * 9, 38.5, t * 16], [s * 18, 38.5, t * 16], [s * 18, 33, t * 35.5], [s * 9, 33, t * 35.5], L, [0, 1, t]); k.box(s * 10.5, s * 16.5, 30, 35, t * 35.6 - 0.05, t * 35.6 + 0.05, c.DARK, ''); }   // paye kuleleri (payandalar)
    }
    k.cyl(39, 0, 7, B, 24, W, 10); k.dome(39, 0, 7.2, 24, L, 10, 3, 0.7);                              // apsis
    for (const t of [-1, 1]) k.box(38, 46, B, 16, t * 12 - 2.6, t * 12 + 2.6, c.STONE, 'b');
    for (const t of [-1, 1]) { k.box(38, 48, B, 20, t * 24 - 3.5, t * 24 + 3.5, c.STONE, 'b'); k.quad([38, 26, t * 24 - 3.5], [38, 26, t * 24 + 3.5], [48, 20, t * 24 + 3.5], [48, 20, t * 24 - 3.5], c.STONE, [1, 1, 0]); }      // II. Andronikos payandaları (1317)
    k.box(-48, -38, B, 17, -35, 35, W, 'b'); lean(k, -48.4, -38, -35.4, 35.4, 17, 17, L); k.quad([-48.4, 17, -35.4], [-38, 20, -35.4], [-38, 20, 35.4], [-48.4, 17, 35.4], L, [-0.3, 1, 0]);      // iç narteks
    k.box(-54, -48, B, 11, -35, 35, W, 'b'); k.quad([-54.4, 11, -35.4], [-48, 13, -35.4], [-48, 13, 35.4], [-54.4, 11, 35.4], L, [-0.3, 1, 0]);                                                   // dış narteks
    for (const v of [-22, -8, 8, 22]) { k.box(-60, -54, B, 15, v - 1.6, v + 1.6, c.STONE, 'b'); k.quad([-60, 15, v - 1.6], [-60, 15, v + 1.6], [-54, 19, v + 1.6], [-54, 19, v - 1.6], c.STONE, [-1, 1, 0]); }   // batı payandaları
    for (const [ua, ub, va, vb] of [[-98, -60, -30, -28.5], [-98, -60, 28.5, 30], [-98, -96.5, -30, 30]]) k.box(ua, ub, B, 7, va, vb, c.STONE, 'b');                                                  // atrium
    k.box(-96.5, -60, 6.6, 7.1, -28.5, -22, c.TILE, 'b'); k.box(-96.5, -60, 6.6, 7.1, 22, 28.5, c.TILE, 'b'); k.cyl(-78, 0, 3.2, B, 2.2, c.MARBLE, 8, c.MARBLE);
    k.cyl(34, -47, 6.2, B, 13, W, 10); cone(k, 34, -47, 6.6, 13, 3.5, L, 10);                          // skeuophylakion (kuzeydoğu)
    k.box(-44, -30, B, 11, 37, 51, W, 'b'); k.cyl(-37, 44, 6.4, 11, 13, W, 8); k.dome(-37, 44, 6.5, 13, L, 10, 3, 0.75);                                                                         // vaftizhane (güneybatı)
    k.box(-24, 24, B, 10, 36, 46, c.RUIN, 'b'); gableU(k, -24.4, 24.4, 35.6, 46.4, 10, 2.2, c.TILE, c.RUIN);                                                                                     // patrikhane kanadı
    k.cyl(0, 0, 0.5, 55.6, 58.5, c.GOLD, 4, c.GOLD); k.box(-0.9, 0.9, 57.2, 57.6, -0.15, 0.15, c.GOLD, '');                                                                                      // kubbe haçı
  }

  // ---- Hippodrom (1453: harap) ----
  function hipodrom(k, p, F) {
    const c = pal(k), loc = (x, z) => [(x - p.x) * F.ux + (z - p.z) * F.uz, -(x - p.x) * F.uz + (z - p.z) * F.ux];
    const U0 = -185, U1 = 205, RI = 40, RO = 59;
    for (const s of [-1, 1]) for (let i = 0; i < 13; i++) {
      const a = U0 + i * 30, f = [1, 0.35, 0.7, 0, 0.5, 1, 0.3, 0, 0.75, 0.4, 0, 0.6, 0.25][(i + (s > 0 ? 4 : 0)) % 13]; if (!f) { k.box(a + 4, a + 12, B, 1.2, s * 46 - 3, s * 46 + 3, c.RUIN, 'b'); continue; }
      for (let t = 0; t < 3; t++) { const va = RI + t * 6.3, vb = va + 6.3, hh = (3.5 + t * 3.6) * f; k.box(a, a + 30 - (f < 0.5 ? 7 : 0), B, hh, Math.min(s * va, s * vb), Math.max(s * va, s * vb), t === 2 ? c.STONE : c.RUIN, 'b'); }
    }
    const N = 14;                                                                                  // sphendone: ayakta, üstünde sütun dizisi
    for (let i = 0; i < N; i++) {
      const a0 = Math.PI / 2 + (Math.PI * i) / N, a1 = Math.PI / 2 + (Math.PI * (i + 1)) / N, P = (r, a) => [U0 + r * Math.cos(a), r * Math.sin(a)];
      for (let t = 0; t < 3; t++) { const ra = RI + t * 6.3, rb = ra + 6.3, hh = 4 + t * 3.8; k.prism([P(ra, a0), P(rb, a0), P(rb, a1), P(ra, a1)], t === 2 ? -24 : B, hh, t === 2 ? c.STONE : c.RUIN, t === 2 ? c.WALL : c.RUIN); }
      const m = (a0 + a1) / 2, q = P(RO - 2, m); k.cyl(q[0], q[1], 0.65, 11.6, 18.5, c.MARBLE, 6, c.MARBLE); k.prism([P(RO - 3, a0), P(RO - 1, a0), P(RO - 1, a1), P(RO - 3, a1)], 18.5, 19.4, c.MARBLE);
    }
    k.box(-125, 135, B, 1.3, -3, 3, c.STONE, 'b');                                                // spina
    const d = loc(-302, 1943); k.box(d[0] - 3.2, d[0] + 3.2, B, 3, d[1] - 3.2, d[1] + 3.2, c.MARBLE, 'b'); k.frustum(d[0], d[1], 1.35, 3, 0.95, 21.5, c.GRAN); k.frustum(d[0], d[1], 0.95, 21.5, 0, 23, c.GRAN);       // Mısır dikilitaşı
    const o = loc(-344.5, 2005.8); k.box(o[0] - 2.6, o[0] + 2.6, B, 2, o[1] - 2.6, o[1] + 2.6, c.STONE, 'b'); k.frustum(o[0], o[1], 1.9, 2, 1.2, 32, c.RUIN); k.frustum(o[0], o[1], 1.2, 32, 0, 33.5, c.RUIN);        // Örme Sütun (kaplaması sökük)
    const y = loc(-325.2, 1977); k.cyl(y[0], y[1], 0.45, B, 6.5, c.BRONZE, 6); for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3; k.box(y[0] + Math.cos(a) * 0.9 - 0.3, y[0] + Math.cos(a) * 0.9 + 0.3, 6.3, 7.1, y[1] + Math.sin(a) * 0.9 - 0.3, y[1] + Math.sin(a) * 0.9 + 0.3, c.BRONZE, ''); }   // Yılanlı Sütun (üç baş yerinde)
    for (let i = 0; i < 5; i++) k.box(U1 + 2, U1 + 9, B, [9, 3, 7, 0.8, 5][i], -46 + i * 20, -34 + i * 20, c.RUIN, 'b');                                                                                   // carceres kalıntıları
    k.box(20, 62, B, 13, RO, RO + 14, c.RUIN, 'b');                                               // kathisma (saray tarafı)
  }

  // ---- sütunlar ----
  function sutun(k, p) {
    const c = pal(k), q = p.p, h = q.h;
    if (q.kind === 'milion') { for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 5 - 1.2, s * 5 + 1.2, B, 7.5, t * 5 - 1.2, t * 5 + 1.2, c.MARBLE, 'b'); k.box(-6.4, 6.4, 7.5, 8.6, -6.4, 6.4, c.MARBLE, ''); k.dome(0, 0, 5.6, 8.6, c.LEAD, 10, 3, 0.6); return; }
    if (q.kind === 'porfir') {
      k.box(-5, 5, B, 1.2, -5, 5, c.STONE, 'b'); k.box(-4, 4, 1.2, 2.4, -4, 4, c.STONE, 'b'); k.box(-2.6, 2.6, 2.4, 7, -2.6, 2.6, c.MARBLE, 'b');
      for (let i = 0; i < 7; i++) { k.cyl(0, 0, 1.45, 7 + i * 3.4, 7 + i * 3.4 + 3.1, c.PORPH, 10); k.cyl(0, 0, 1.62, 7 + i * 3.4 + 3.1, 7 + i * 3.4 + 3.4, c.BRONZE, 10, c.BRONZE); }
      k.box(-2, 2, 30.8, 32.6, -2, 2, c.MARBLE, ''); k.box(-0.18, 0.18, 32.6, 36, -0.18, 0.18, c.GOLD, ''); k.box(-0.18, 0.18, 34.4, 34.8, -1.1, 1.1, c.GOLD, ''); return;                         // I. Manuel'in koydurduğu haç
    }
    if (q.kind === 'atli') {
      for (let i = 0; i < 6; i++) k.box(-7 + i * 0.9, 7 - i * 0.9, B + (i ? 7 + i * 0.7 : 0), i * 0.7 + 0.7, -7 + i * 0.9, 7 - i * 0.9, c.MARBLE, 'b');
      k.cyl(0, 0, 1.9, 4.2, h - 2, c.WALL, 12); k.cyl(0, 0, 2.6, h - 2, h, c.MARBLE, 12, c.MARBLE);
      k.box(-2.2, 2.2, h + 1.6, h + 3.4, -0.7, 0.7, c.BRONZE, ''); for (const u of [-1.8, 1.8]) k.box(u - 0.25, u + 0.25, h, h + 1.6, -0.5, 0.5, c.BRONZE, ''); k.box(1.8, 3, h + 3, h + 4.6, -0.45, 0.45, c.BRONZE, ''); k.box(-0.5, 0.5, h + 3.4, h + 6, -0.5, 0.5, c.BRONZE, ''); k.box(0.2, 1.6, h + 5.2, h + 5.6, -0.2, 0.2, c.BRONZE, ''); return;
    }
    if (q.kind === 'sarmal') {
      k.box(-4.5, 4.5, B, 2, -4.5, 4.5, c.STONE, 'b'); k.box(-3.4, 3.4, 2, 9, -3.4, 3.4, c.MARBLE, 'b');
      for (let i = 0; i < 10; i++) k.cyl(0, 0, 2.0, 9 + (i * (h - 13)) / 10, 9 + ((i + 1) * (h - 13)) / 10, i % 2 ? c.MARBLE : c.STONE, 12);
      k.cyl(0, 0, 2.9, h - 4, h - 2.6, c.MARBLE, 12, c.MARBLE); k.cyl(0, 0, 1.5, h - 2.6, h, c.MARBLE, 8, c.MARBLE); return;
    }
    k.box(-1.6, 1.6, B, 2.6, -1.6, 1.6, c.MARBLE, 'b'); k.cyl(0, 0, 0.8, 2.6, h - 1.4, q.kind === 'duz' && h < 18 ? c.GREY : c.MARBLE, 10); k.box(-1.3, 1.3, h - 1.4, h, -1.3, 1.3, c.MARBLE, '');
  }

  // ---- Valens su kemeri ----
  function kemer(p) {
    const q = p.p, len = Math.hypot(q.x2 - p.x, q.z2 - p.z), ux = (q.x2 - p.x) / len, uz = (q.z2 - p.z) / len, n = Math.round(len / 10.4), bay = len / n;
    const top = Math.max(ground(p.x, p.z), ground(q.x2, q.z2)) + 4, k = makeKit({ ox: p.x, oz: p.z, ux, uz, y0: 0 }), c = pal(k), hw = 2.7;
    for (let i = 0; i <= n; i++) {
      const u = i * bay, g = ground(p.x + ux * u, p.z + uz * u), H = top - g; k.box(u - 1.9, u + 1.9, g - 3, top - 2.4, -hw, hw, c.STONE, 'b');
      if (i < n) {
        k.box(u, u + bay, top - 2.4, top, -hw, hw, c.STONE, ''); for (const s of [0, 1]) k.box(u + (s ? bay - 3.3 : 1.9), u + (s ? bay - 1.9 : 3.3), top - 4.6, top - 2.4, -hw, hw, c.STONE, 't');
        if (H > 15) { const ym = top - 13.5; k.box(u, u + bay, ym - 1.6, ym, -hw - 0.3, hw + 0.3, c.STONE, ''); for (const s of [0, 1]) k.box(u + (s ? bay - 3.3 : 1.9), u + (s ? bay - 1.9 : 3.3), ym - 3.6, ym - 1.6, -hw - 0.3, hw + 0.3, c.STONE, 't'); }
      }
    }
    return k;
  }

  // ---- saraylar ----
  function saray(k, p) {
    const c = pal(k), kind = p.p.kind;
    if (kind === 'tekfur') {
      k.box(-13, 13, B, 15, -5.5, 5.5, c.WALL2, 'b'); gableU(k, -13.4, 13.4, -5.9, 5.9, 15, 3, c.TILE, c.WALL2);
      for (let f = 0; f < 3; f++) for (let i = 0; i < (f ? 5 : 4); i++) { const u = -13 + (26 / (f ? 5 : 4)) * (i + 0.5); for (const s of [-1, 1]) k.box(u - (f ? 1.1 : 1.9), u + (f ? 1.1 : 1.9), f * 5 + 0.6, f * 5 + (f ? 3.6 : 4), s * 5.56 - 0.04, s * 5.56 + 0.04, c.DARK, ''); }
      for (let i = 0; i < 3; i++) k.box(-13, 13, 4.7 + i * 5, 5 + i * 5, -5.62, 5.62, c.STONE, 'b');
      for (const [ua, ub, va, vb] of [[-30, 13, 22, 23.2], [-30, -28.8, 5.5, 23.2]]) k.box(ua, ub, B, 6, va, vb, c.STONE, 'b'); return;
    }
    if (kind === 'podesta') { const g = c.GREY; k.box(-12, 12, B, 14, -7, 7, g, 'b'); gableU(k, -12.4, 12.4, -7.4, 7.4, 14, 3.4, c.TILE, g); for (let f = 0; f < 3; f++) for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(-10 + i * 5 - 0.9, -10 + i * 5 + 0.9, 1.5 + f * 4.3, 4.2 + f * 4.3, s * 7.06 - 0.04, s * 7.06 + 0.04, c.DARK, ''); return; }
    if (kind === 'bukoleon') {                                    // +u denize doğru; cephe v boyunca, deniz surunun üstünde
      k.box(-10, 4, B, 15, -32, 32, c.WALL2, 'b'); for (let i = 0; i < 7; i++) { k.box(4.02, 4.1, 8.5, 12.5, -27 + i * 9 - 1.8, -27 + i * 9 + 1.8, c.DARK, ''); k.box(4, 4.5, 8.1, 8.5, -27 + i * 9 - 2.4, -27 + i * 9 + 2.4, c.MARBLE, ''); }
      k.box(-10, 4, 15, 15.4, -32, -8, c.TILE, 'b'); k.box(-10, -8.6, 15, 19, -8, 32, c.RUIN, 'b');                                     // çatının doğu yarısı çökmüş
      k.box(-24, -10, B, 9, -20, 6, c.RUIN, 'b'); k.box(-30, -24, B, 5, -20, -6, c.RUIN, 'b'); k.box(4, 40, -4, 1.6, -40, -36, c.STONE, 'b'); k.box(36, 40, -4, 1.6, -36, 0, c.STONE, 'b'); k.box(4, 30, -4, 1.6, 34, 38, c.STONE, 'b'); return;   // küçük saray limanı
    }
    if (kind === 'buyuk') {
      for (let i = 0; i < 26; i++) {
        const a = rnd(i * 1.7) * 6.283, r = 40 + rnd(i * 2.9) * 190, u = Math.cos(a) * r, v = Math.sin(a) * r * 0.62, w = 10 + rnd(i * 5.3) * 26, d = 7 + rnd(i * 4.1) * 14, hh = 2 + rnd(i * 9.7) * 8, g = ground(p.x + k.F.ux * u - k.F.uz * v, p.z + k.F.uz * u + k.F.ux * v) - k.F.y0;
        if (Math.abs(v) < 16 && u > -60) continue;
        if (i % 5 === 0) { k.box(u - w / 2, u + w / 2, g + B, g + hh + 3, v - d / 2, v + d / 2, c.WALL2, 'b'); gableU(k, u - w / 2 - 0.3, u + w / 2 + 0.3, v - d / 2 - 0.3, v + d / 2 + 0.3, g + hh + 3, d * 0.28, c.TILE, c.WALL2); continue; }
        k.box(u - w / 2, u + w / 2, g + B, g + hh, v - d / 2, v - d / 2 + 1.2, c.RUIN, 'b'); k.box(u - w / 2, u - w / 2 + 1.2, g + B, g + hh * 0.7, v - d / 2, v + d / 2, c.RUIN, 'b'); if (i % 2) k.box(u + w / 2 - 1.2, u + w / 2, g + B, g + hh * 0.5, v - d / 2, v + d / 2, c.RUIN, 'b'); if (i % 3 === 0) k.box(u - w / 2, u + w / 2, g + B, g + hh * 0.4, v + d / 2 - 1.2, v + d / 2, c.RUIN, 'b');
      }
      return;
    }
    // Blakhernai: +u kuzey, -v batı (sur). Teraslar üstünde salonlar ve kuleler
    const gl = (u, v) => ground(p.x + k.F.ux * u - k.F.uz * v, p.z + k.F.uz * u + k.F.ux * v) - k.F.y0;
    const hall = (u0, u1, v0, v1, h, along = 1, roof = c.TILE) => { const g = gl((u0 + u1) / 2, (v0 + v1) / 2); k.box(u0, u1, g + B - 4, g + h, v0, v1, c.WALL, 'b'); (along ? gableU : gableV)(k, u0 - 0.4, u1 + 0.4, v0 - 0.4, v1 + 0.4, g + h, Math.min(u1 - u0, v1 - v0) * 0.26, roof, c.WALL); for (let i = 0; i < Math.floor((along ? u1 - u0 : v1 - v0) / 6); i++) { if (along) for (const s of [v0 - 0.05, v1 + 0.05]) k.box(u0 + 3 + i * 6 - 0.9, u0 + 3 + i * 6 + 0.9, g + h * 0.5, g + h * 0.82, s - 0.03, s + 0.03, c.DARK, ''); } };
    hall(-60, -14, -70, -52, 17); hall(-8, 30, -64, -48, 14); hall(36, 52, -86, -30, 15, 0); hall(-96, -70, -58, -42, 11); hall(-40, -18, -34, 2, 10, 0); hall(60, 96, -60, -46, 10);
    for (const [u, v, w, h] of [[-36, -98, 13, 27], [4, -100, 12, 24], [44, -100, 11, 22]]) { const g = gl(u, v); k.box(u - w / 2, u + w / 2, g + B - 6, g + h, v - w / 2, v + w / 2, c.STONE, 'b'); for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(u + s * (w / 2 - 1) - 0.9, u + s * (w / 2 - 1) + 0.9, g + h, g + h + 1.2, v + t * (w / 2 - 1) - 0.9, v + t * (w / 2 - 1) + 0.9, c.STONE, 'b'); }      // Isaakios Angelos ve Anemas kuleleri
    const g = gl(74, -20); kilise(k, { x: 0, z: 0, p: { w: 13, d: 16, h: g + 10, dome: 2.6, plan: 'cross' } }, 74, -20);
  }

  // ---- açık sarnıç (içi bostan) ----
  function sarnic(k, p) { const c = pal(k), q = p.p, y = (q.y ?? k.F.y0) - k.F.y0, hw = q.w / 2, hd = q.d / 2, t = 2.6; for (const [ua, ub, va, vb] of [[-hw, hw, -hd, -hd + t], [-hw, hw, hd - t, hd], [-hw, -hw + t, -hd, hd], [hw - t, hw, -hd, hd]]) { k.box(ua, ub, y - 9, y + 1, va, vb, c.WALL, 'b'); } }

  // ---- kuleler ----
  function kule(k, p) {
    const c = pal(k), kind = p.p.kind;
    if (kind === 'galata') { const g = c.GREY; k.cyl(0, 0, 8.3, B, 44, g, 16); k.cyl(0, 0, 8.7, 44, 45, c.STONE, 16, c.STONE); k.cyl(0, 0, 7.6, 45, 53, g, 16, null, c.DARK); k.cyl(0, 0, 8.3, 53, 53.8, c.STONE, 16, c.STONE); cone(k, 0, 0, 8.4, 53.8, 15, c.LEAD, 16); k.box(-0.15, 0.15, 68.8, 71.5, -0.15, 0.15, c.GOLD, ''); k.box(-0.8, 0.8, 70.2, 70.5, -0.12, 0.12, c.GOLD, ''); return; }
    if (kind === 'kiz') { k.cyl(0, 0, 15, -3, 1.4, c.RUIN, 10, c.RUIN, null, 11); k.box(-4.6, 4.6, 1.4, 17, -4.6, 4.6, c.STONE, 'b'); k.box(-5, 5, 17, 18, -5, 5, c.STONE, ''); for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 4 - 0.9, s * 4 + 0.9, 18, 19.2, t * 4 - 0.9, t * 4 + 0.9, c.STONE, 'b'); k.box(4.6, 11, 1.4, 5.5, -3.5, 3.5, c.STONE, 'b'); k.quad([4.6, 5.5, -3.9], [11.3, 5.5, -3.9], [11.3, 7, 0], [4.6, 7, 0], c.TILE, [0, 1, -1]); k.quad([4.6, 5.5, 3.9], [11.3, 5.5, 3.9], [11.3, 7, 0], [4.6, 7, 0], c.TILE, [0, 1, 1]); return; }
    const S = { eugenios: [11, 21, c.STONE], kastellion: [13, 19, c.GREY], mermer: [13, 27, c.MARBLE] }[kind] || [10, 20, c.STONE], w = S[0] / 2, h = S[1];
    k.box(-w, w, B - 3, h, -w, w, S[2], 'b'); k.box(-w - 0.4, w + 0.4, h, h + 0.8, -w - 0.4, w + 0.4, S[2], ''); for (const s of [-1, 0, 1]) for (const t of [-1, 0, 1]) if (s || t) k.box(s * (w - 0.9) - 0.9, s * (w - 0.9) + 0.9, h + 0.8, h + 2, t * (w - 0.9) - 0.9, t * (w - 0.9) + 0.9, S[2], 'b');
    if (kind === 'kastellion') { k.box(-22, -w, B - 3, 11, -9, 9, c.GREY, 'b'); k.box(-22.4, -w, 11, 11.8, -9.4, 9.4, c.GREY, ''); }
    if (kind === 'mermer') k.box(-4, 4, B - 3, 12, w, w + 16, c.STONE, 'b');
  }

  // ---- Altın Kapı (+u batı / şehir dışı) ----
  function altinkapi(k, p) {
    const c = pal(k), m = c.MARBLE;
    for (const s of [-1, 1]) { k.box(-4, 15, B, 25, s * 31 - 9, s * 31 + 9, m, 'b'); k.box(-4.5, 15.5, 25, 26, s * 31 - 9.5, s * 31 + 9.5, m, ''); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(5.5 + a * 9 - 1, 5.5 + a * 9 + 1, 26, 27.4, s * 31 + b * 8.5 - 1, s * 31 + b * 8.5 + 1, m, 'b'); }
    k.box(0, 6, B, 18, -22, 22, m, 'b'); k.box(-0.5, 6.5, 18, 19, -22.5, 22.5, m, '');
    for (const [v, w, h] of [[0, 3.9, 12], [-12.5, 2.6, 8.5], [12.5, 2.6, 8.5]]) for (const u of [-0.06, 6.06]) k.box(u - 0.04, u + 0.04, -1, h, v - w, v + w, c.DARK, '');
    k.box(30, 33, B, 9, -9, 9, c.STONE, 'b'); k.box(33.02, 33.1, -1, 6, -2.2, 2.2, c.DARK, ''); for (const s of [-1, 1]) k.cyl(31.5, s * 6, 1, 9, 12, m, 6, m);
  }

  // ---- hisarlar (1453: Osmanlı) ----
  function hisar(k, p) {
    const c = pal(k), st = c.GREY, G = (u, v) => ground(p.x + u, p.z + v) - k.F.y0;
    const rt = (u, v, r, h, seg = 14, roof = 1) => { const g = G(u, v); k.cyl(u, v, r, g - 9, g + h, st, seg); k.cyl(u, v, r + 0.5, g + h, g + h + 1, c.STONE, seg, c.STONE); if (roof) cone(k, u, v, r + 0.6, g + h + 1, r * 0.95, c.LEAD, seg); };
    const cw = (a, b, H = 9, th = 2.6) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(len / 9)), dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len; for (let i = 0; i < n; i++) { const u0 = a[0] + (dx * len * i) / n, v0 = a[1] + (dz * len * i) / n, u1 = a[0] + (dx * len * (i + 1)) / n, v1 = a[1] + (dz * len * (i + 1)) / n, g0 = G(u0, v0), g1 = G(u1, v1), nx = -dz * th / 2, nz = dx * th / 2;
      for (const s of [1, -1]) k.quad([u0 + nx * s, g0 - 6, v0 + nz * s], [u1 + nx * s, g1 - 6, v1 + nz * s], [u1 + nx * s, g1 + H, v1 + nz * s], [u0 + nx * s, g0 + H, v0 + nz * s], st, [nx * s, 0, nz * s]);
      k.quad([u0 + nx, g0 + H, v0 + nz], [u1 + nx, g1 + H, v1 + nz], [u1 - nx, g1 + H, v1 - nz], [u0 - nx, g0 + H, v0 - nz], c.STONE, [0, 1, 0]); } };
    if (p.p.kind === 'rumeli') {
      const SA = [-38, -112], HA = [60, -4], ZA = [-46, 104], NE = [54, -96], SE = [50, 88], WM = [-78, -4], ring = [SA, NE, HA, SE, ZA, WM, SA];
      for (let i = 0; i < ring.length - 1; i++) { cw(ring[i], ring[i + 1]); const a = ring[i], b = ring[i + 1]; for (const t of [0.33, 0.67]) rt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 3.8, 12, 8, 0); }
      rt(SA[0], SA[1], 12.5, 28); rt(ZA[0], ZA[1], 13, 25); rt(HA[0], HA[1], 11.5, 22, 12); for (const q of [NE, SE, WM]) rt(q[0], q[1], 5, 14, 10);
      return;
    }
    const g = G(0, 0); k.box(-8, 8, g - 8, g + 22, -8, 8, st, 'b'); k.box(-8.5, 8.5, g + 22, g + 23, -8.5, 8.5, c.STONE, ''); k.frustum(0, 0, 8.6, g + 23, 0, g + 29, c.LEAD);
    const I = [[-14, -14], [14, -14], [14, 14], [-14, 14], [-14, -14]]; for (let i = 0; i < 4; i++) { cw(I[i], I[i + 1], 8, 2); rt(I[i][0], I[i][1], 2.6, 10, 8, 0); }
    const O = [[-34, -30], [30, -38], [42, 6], [26, 40], [-30, 34], [-34, -30]]; for (let i = 0; i < 5; i++) cw(O[i], O[i + 1], 6.5, 2); for (const q of [O[1], O[3], O[4]]) rt(q[0], q[1], 5.5, 12, 12);
  }

  for (const p of C.places) {
    try {
      if (p.t === 'kemer') { out.push({ id: p.id, g: kemer(p).geometry(THREE) }); continue; }
      const F = frame(p), k = makeKit(F); k.F = F;
      if (p.t === 'kilise') kilise(k, p); else if (p.t === 'manastir') manastir(k, p); else if (p.t === 'ayasofya') ayasofya(k, p); else if (p.t === 'hipodrom') hipodrom(k, p, F);
      else if (p.t === 'sutun') sutun(k, p); else if (p.t === 'saray') saray(k, p); else if (p.t === 'sarnic') sarnic(k, p); else if (p.t === 'kule') kule(k, p); else if (p.t === 'altinkapi') altinkapi(k, p); else if (p.t === 'hisar') hisar(k, p);
      else continue;
      if (k.pos.length) out.push({ id: p.id, g: k.geometry(THREE) });
    } catch (e) { console.warn('yapı', p.id, e); }
  }
  return out;
}
