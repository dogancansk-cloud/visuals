// Denizde hareket: şehir hatları vapurları (gerçek hatlara yakın rotalar) ve Boğaz'dan geçen yük gemileri.
// Masaüstünde hareketli, telefonda pil için sabit (?boats=1 ile telefonda da hareketli, ?boats=0 ile kapalı).
const Q = new URLSearchParams(location.search).get('boats');
const WHITE = [0.95, 0.94, 0.90], NAVY = [0.13, 0.17, 0.25], GLASS = [0.22, 0.28, 0.36], FUN = [0.93, 0.66, 0.16], BLACK = [0.10, 0.10, 0.11], RED = [0.55, 0.16, 0.13], WAKE = [0.70, 0.79, 0.73];
const sh = (k, f) => [k[0] * f, k[1] * f, k[2] * f];

const ROUTES = [
  { t: 'ferry', v: 8.5, p: [[-330, 470], [300, 300], [1500, 0], [2700, -330], [2940, -395]] },                                   // Eminönü – Üsküdar
  { t: 'ferry', v: 8.5, p: [[-150, 230], [600, 480], [1500, 1500], [2500, 3050], [3200, 3330], [3500, 3340]] },                   // Karaköy – Kadıköy
  { t: 'ferry', v: 8.0, p: [[2260, -1800], [2700, -1100], [2940, -530]] },                                                        // Beşiktaş – Üsküdar
  { t: 'ferry', v: 8.5, p: [[1300, -1080], [1500, 300], [1900, 1900], [2550, 3080], [3200, 3330], [3500, 3340]] },                // Kabataş – Kadıköy
  { t: 'ship', v: 6.0, loop: true, p: [[4560, -2900], [4500, -2440], [3400, -1500], [2400, -300], [1750, 1200], [1500, 3600]] },  // Boğaz geçişi (güneye)
  { t: 'ship2', v: 5.5, loop: true, p: [[1150, 3600], [1450, 1300], [2150, -250], [3250, -1350], [4420, -2330], [4700, -2900]] }, // Boğaz geçişi (kuzeye)
];

function geo() {
  const pos = [], col = [];
  const tri = (a, b, c, k) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) col.push(...k); };
  const quad = (a, b, c, d, k) => { tri(a, b, c, k); tri(a, c, d, k); };
  const box = (x0, x1, z0, z1, y0, y1, k) => {
    const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], i % 2 ? k : sh(k, 0.93)); }
    quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], sh(k, 0.97));
  };
  const prism = (pts, y0, y1, k, kt) => {
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], i % 2 ? k : sh(k, 0.92)); }
    for (let i = 1; i < pts.length - 1; i++) tri([pts[0][0], y1, pts[0][1]], [pts[i][0], y1, pts[i][1]], [pts[i + 1][0], y1, pts[i + 1][1]], kt || k);
  };
  const strip = (x0, x1, z, y0, y1, k) => { for (const s of [-1, 1]) quad([x0, y0, s * z], [x1, y0, s * z], [x1, y1, s * z], [x0, y1, s * z], k); };
  return { pos, col, tri, quad, box, prism, strip };
}

function ferry() {
  const G = geo(), hull = [[-22, -4.4], [-17, -5.2], [13, -5.2], [23, 0], [13, 5.2], [-17, 5.2], [-22, 4.4]];
  G.prism(hull, -0.6, 0.5, BLACK); G.prism(hull.map((p) => [p[0] * 1.005, p[1] * 1.01]), 0.5, 2.8, WHITE, [0.72, 0.62, 0.48]);
  G.box(-16, 12, -4.4, 4.4, 2.8, 5.5, WHITE); G.strip(-15, 11, 4.46, 3.5, 4.8, GLASS);
  G.box(-13, 8, -3.8, 3.8, 5.5, 8.0, WHITE); G.strip(-12, 7, 3.86, 6.1, 7.3, GLASS);
  G.box(3, 9, -2.8, 2.8, 8.0, 10.2, WHITE); G.strip(3.4, 8.6, 2.86, 8.8, 9.8, GLASS); G.quad([9.06, 8.8, -2.4], [9.06, 8.8, 2.4], [9.06, 9.8, 2.4], [9.06, 9.8, -2.4], GLASS);
  G.box(-6.2, -2.6, -1.5, 1.5, 8.0, 12.2, FUN); G.box(-6.3, -2.5, -1.6, 1.6, 12.2, 13.4, BLACK);
  G.box(-21, -17.5, -0.15, 0.15, 2.8, 6.2, WHITE); G.tri([-21, 6.0, 0], [-17.6, 6.0, 0], [-17.6, 4.4, 0], RED);       // kıç bayrak direği
  wake(G, -21, 34, 3.6, 8);
  return G;
}
function ship(k1, k2) {
  const G = geo(), hull = [[-85, -11], [-80, -13], [62, -13], [88, 0], [62, 13], [-80, 13], [-85, 11]];
  G.prism(hull, -1, 2.2, RED); G.prism(hull, 2.2, 9, k1, sh(k1, 1.5));
  const cols = [[0.75, 0.3, 0.2], [0.2, 0.42, 0.6], [0.85, 0.75, 0.3], [0.3, 0.55, 0.4], [0.55, 0.55, 0.58]];
  if (k2) { let n = 0; for (let x = -52; x < 56; x += 13.5) for (const z of [-8.4, 0, 8.4]) { const h = 5 + ((n * 7) % 3) * 2.6; G.box(x, x + 12.4, z - 3.9, z + 3.9, 9, 9 + h, cols[n % cols.length]); n++; } }
  else { G.box(-52, 60, -10, 10, 9, 10.2, sh(k1, 1.6)); for (let x = -44; x < 56; x += 22) G.box(x, x + 14, -7, 7, 10.2, 11.6, [0.5, 0.3, 0.25]); }
  G.box(-80, -60, -11, 11, 9, 24, WHITE); G.strip(-79, -61, 11.06, 19.5, 21.5, GLASS); G.box(-74, -68, -3, 3, 24, 31, k2 ? FUN : [0.25, 0.4, 0.6]);
  wake(G, -84, 90, 10, 20);
  return G;
}
function wake(G, x, len, w0, w1) { G.quad([x, 0.12, -w0], [x, 0.12, w0], [x - len, 0.12, w1], [x - len, 0.12, -w1], WAKE); }

export function addBoats(M, ctor) {
  if (Q === '0') return 0;
  const mk = (G) => { const g = new ctor.Geometry(); g.setAttribute('position', new ctor.Attr(new Float32Array(G.pos), 3)); g.setAttribute('color', new ctor.Attr(new Float32Array(G.col), 3)); g.computeVertexNormals(); return g; };
  const mat = new ctor.Lambert({ vertexColors: true, side: 2 });
  const geos = { ferry: mk(ferry()), ship: mk(ship([0.16, 0.2, 0.3], false)), ship2: mk(ship([0.12, 0.3, 0.25], true)) };
  const boats = [];
  ROUTES.forEach((r, ri) => {
    const seg = []; let len = 0;
    for (let i = 0; i < r.p.length - 1; i++) { const a = r.p[i], b = r.p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([len, l, a, b]); len += l; }
    const n = r.t === 'ferry' ? 2 : 1;
    for (let k = 0; k < n; k++) {
      const m = new ctor.Mesh(geos[r.t], mat);
      m.name = 'x_boat'; m.castShadow = true; m.scale.setScalar(r.t === 'ferry' ? 1.25 : 1);
      M.__scene.add(m);
      boats.push({ m, seg, len, v: r.v, loop: !!r.loop, off: (k / n + ri * 0.137) % 1, yaw: null });
    }
  });
  const DWELL = 14;
  const place = (b, t) => {
    let d, dir = 1;
    if (b.loop) d = ((t * b.v / b.len + b.off) % 1) * b.len;
    else {
      const leg = b.len / b.v + DWELL, c = (t / leg + b.off * 2) % 2, k = c % 1, tt = Math.min(1, (k * leg) / (b.len / b.v));
      const e = tt < 0.5 ? 2 * tt * tt : 1 - Math.pow(-2 * tt + 2, 2) / 2;   // iskelede yavaşla
      dir = c < 1 ? 1 : -1; d = (dir > 0 ? e : 1 - e) * b.len;
    }
    let s = b.seg[b.seg.length - 1];
    for (const q of b.seg) if (d <= q[0] + q[1]) { s = q; break; }
    const f = Math.max(0, Math.min(1, (d - s[0]) / s[1])), dx = (s[3][0] - s[2][0]) * dir, dz = (s[3][1] - s[2][1]) * dir;
    let yaw = Math.atan2(-dz, dx);
    if (b.yaw !== null) { let dy = yaw - b.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; yaw = b.yaw + dy * 0.04; }
    b.yaw = yaw;
    b.m.position.set(s[2][0] + (s[3][0] - s[2][0]) * f, 0, s[2][1] + (s[3][1] - s[2][1]) * f);
    b.m.rotation.y = yaw;
  };
  const still = (M.__mobile && Q !== '1') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t0 = 400;   // sabit modda da vapurlar hat üzerinde dağınık dursun
  for (const b of boats) { place(b, t0); b.yaw = null; place(b, t0); }
  M.__dirty = true;
  if (!still) {
    let odd = false;
    const tick = (now) => {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      odd = !odd; if (odd) return;                       // ~30 kare/sn
      const t = t0 + now / 1000;
      for (const b of boats) place(b, t);
      M.__dirty = true;
    };
    requestAnimationFrame(tick);
  }
  M.__boats = boats.length;
  return boats.length;
}
