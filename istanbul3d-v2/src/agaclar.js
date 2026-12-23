// Ağaç biçimleri ve türleri. Her ağaç tek örnektir (InstancedMesh): gövde ile taç aynı geometride durur.
// Taç rengi örnekten, gövde rengi köşe renginden gelir: "leaf" özniteliği 1 ise (taç) örnek rengi uygulanır, 0 ise (gövde) uygulanmaz.
// Taçlarda alt köşeler koyu, üst köşeler açık: düz gölgelemede hacim duygusu verir, üçgen eklemez.
// Tür, trees*.bin'deki dördüncü değerden okunur (tools/trees_patch.py): değer = ölçek + 8 × (tür + 1); 8'den küçükse tür 0.
export function agacKit(THREE, vivid) {
  const lin = (v) => Math.pow(v / 255, 2.2), K = (r, g, b) => [lin(r), lin(g), lin(b)], h = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const make = (fn) => {
    const P = [], C = [], L = [];
    // üçgen: yüzü eksenden (ax, ·, az) dışarı bakacak biçimde çevrilir
    const tri = (a, b, c, ca, cb, cc, leaf, ay = (a[1] + b[1] + c[1]) / 3) => {
      const nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (nx * (a[0] + b[0] + c[0]) / 3 + ny * ((a[1] + b[1] + c[1]) / 3 - ay) + nz * (a[2] + b[2] + c[2]) / 3 < 0) { const t = b; b = c; c = t; const tc = cb; cb = cc; cc = tc; }
      for (const [p, k] of [[a, ca], [b, cb], [c, cc]]) { P.push(p[0], p[1], p[2]); C.push(k[0], k[1], k[2]); L.push(leaf); }
    };
    const trunk = (r0, r1, y0, y1, n, k, tw = 0.4) => { const k0 = k.map((v) => v * 0.8); for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n + tw, b = (2 * Math.PI * (i + 1)) / n + tw, A = [r0 * Math.cos(a), y0, r0 * Math.sin(a)], B = [r0 * Math.cos(b), y0, r0 * Math.sin(b)], A1 = [r1 * Math.cos(a), y1, r1 * Math.sin(a)], B1 = [r1 * Math.cos(b), y1, r1 * Math.sin(b)]; tri(A, B, B1, k0, k0, k, 0); tri(A, B1, A1, k0, k, k, 0); } };
    // taç: köşeleri oynatılmış, altı basık yirmi yüzlü; renk çarpanı alttan (lo) üste (hi)
    const blob = (cy, rx, ry, seed, lo = 0.66, hi = 1.08, jit = 0.2, flat = 0.6, ox = 0, oz = 0) => {
      const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position, V = []; let y0 = 1e9, y1 = -1e9;
      for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = 1 + jit * (h(Math.round(x * 50) + seed, Math.round(y * 50) * 3 + Math.round(z * 50) * 7) - 0.5) * 2; x *= r; y *= r; z *= r; if (y < 0) y *= flat; const q = [ox + x * rx, cy + y * ry, oz + z * rx]; V.push(q); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      const w = (q) => { const f = lo + ((hi - lo) * (q[1] - y0)) / (y1 - y0); return [f, f, f]; };
      for (let i = 0; i < V.length; i += 3) tri(V[i], V[i + 1], V[i + 2], w(V[i]), w(V[i + 1]), w(V[i + 2]), 1, cy);
      g.dispose();
    };
    fn({ tri, trunk, blob });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(C), 3)); g.setAttribute('leaf', new THREE.BufferAttribute(new Float32Array(L), 1)); g.computeVertexNormals(); return g;
  };
  const BARK = K(150, 116, 84), BARK2 = K(122, 96, 72);
  const geo = [
    // 0 yuvarlak taçlı (çınar, ıhlamur, at kestanesi): 28 üçgen
    make(({ trunk, blob }) => { trunk(0.62, 0.36, -1.6, 3.6, 4, BARK); blob(5.3, 3.4, 3.2, 11, 0.64, 1.08, 0.22, 0.5); }),
    // 1 konik (servi; yayvanlaştırılınca çam): 21 üçgen
    make(({ tri, trunk }) => {
      trunk(0.3, 0.22, -1.6, 1.5, 3, BARK2); const n = 5, R0 = [], R1 = [], c0 = [0.64, 0.64, 0.64], c1 = [0.84, 0.84, 0.84], c2 = [1.1, 1.1, 1.1], tip = [0.12, 10, -0.08];
      for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = a + Math.PI / n; R0.push([1.05 * Math.cos(a), 0.9, 1.05 * Math.sin(a)]); R1.push([1.5 * Math.cos(b), 2.7 + 0.5 * (h(i, 5) - 0.5), 1.5 * Math.sin(b)]); }
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(R0[i], R0[j], R1[i], c0, c0, c1, 1, 1.8); tri(R1[i], R0[j], R1[j], c1, c0, c1, 1, 1.8); tri(R1[i], R1[j], tip, c1, c1, c2, 1, 4); }
    }),
    // 2 şemsiye (fıstık çamı): uzun gövde, basık geniş taç: 28 üçgen
    make(({ trunk, blob }) => { trunk(0.5, 0.28, -1.6, 7.0, 4, BARK2); blob(7.6, 4.0, 2.0, 23, 0.62, 1.06, 0.18, 0.45, 0.25, 0.15); }),
  ];
  // uzaktan: gövdesiz sekiz yüzlü (8 üçgen); her tür için tacın yerine ve oranına göre ölçeklenir
  const far = make(({ tri }) => { const E = [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]], cT = [1.08, 1.08, 1.08], cM = [0.88, 0.88, 0.88], cB = [0.68, 0.68, 0.68]; for (let i = 0; i < 4; i++) { const a = E[i], b = E[(i + 1) % 4]; tri(a, b, [0, 1, 0], cM, cM, cT, 1, 0); tri(a, b, [0, -1, 0], cM, cM, cB, 1, 0); } });
  // tür: g geometri; sx / sy [taban, oynama] × ölçek; pal: taç renkleri; c, r: tacın orta yüksekliği ve yarıçapları [yatay, düşey] (uzak biçim için)
  const TUR = [
    { g: 0, sx: [0.9, 0.3], sy: [0.85, 0.4], c: 5.5, r: [3.5, 3.0], pal: ['#5d7f3c', '#4f7434', '#6a8a42', '#466a30', '#728f48', '#587a3a', '#7c964c', '#62843e', '#506f33', '#6d8c46', '#86994e', '#5a7d40', '#4a6e36', '#748e44', '#8f9a50', '#648640'] },
    { g: 1, sx: [0.85, 0.25], sy: [0.9, 0.45], c: 5.3, r: [1.45, 4.9], pal: ['#33552f', '#2e4e2c', '#3a5c34', '#2a4829', '#35583a'] },
    { g: 2, sx: [0.9, 0.3], sy: [0.9, 0.3], c: 7.9, r: [4.1, 1.7], pal: ['#44703a', '#4c7a40', '#3d6836', '#527f42'] },
    { g: 1, sx: [1.7, 0.4], sy: [0.66, 0.2], c: 5.3, r: [1.45, 4.9], pal: ['#3c6a44', '#34603c', '#447348', '#3a6640'] },
  ];
  const mat = vivid(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), f0 = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => { f0(sh); sh.vertexShader = 'attribute float leaf;\n' + sh.vertexShader.replace('#include <color_vertex>', 'vColor = color;\n#ifdef USE_INSTANCING_COLOR\n\tvColor *= mix( vec3( 1.0 ), instanceColor, leaf );\n#endif'); };
  mat.customProgramCacheKey = () => 'agac';
  // t: ağacın dosyadaki sırası (biçim ve renk buna bağlı, her açılışta aynı), v: dosyadaki dördüncü değer
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sv = new THREE.Vector3(), pv = new THREE.Vector3(), col = new THREE.Color();
  const tur = (v) => { const c = Math.floor(v / 8); return c > 0 && c <= TUR.length ? c - 1 : 0; };
  const place = (m4, t, x, y, z, v) => { const c = Math.floor(v / 8), s = v - 8 * c, T = TUR[tur(v)], sx = s * (T.sx[0] + T.sx[1] * h(t, 1)); m4.compose(pv.set(x, y, z), q.setFromAxisAngle(up, h(t, 3) * 6.2832), sv.set(sx, s * (T.sy[0] + T.sy[1] * h(t, 2)), sx)); return m4; };
  const placeFar = (m4, t, x, y, z, v) => { const c = Math.floor(v / 8), s = v - 8 * c, T = TUR[tur(v)], sx = s * (T.sx[0] + T.sx[1] * h(t, 1)), sy = s * (T.sy[0] + T.sy[1] * h(t, 2)); m4.compose(pv.set(x, y + T.c * sy, z), q.setFromAxisAngle(up, h(t, 3) * 6.2832), sv.set(T.r[0] * sx, T.r[1] * sy, T.r[0] * sx)); return m4; };
  const color = (t, v) => { const p = TUR[tur(v)].pal; return col.set(p[(t * 7 + ((t * 2654435761) >>> 28)) % p.length]); };
  return { geo, far, mat, TUR, tur, place, placeFar, color };
}
