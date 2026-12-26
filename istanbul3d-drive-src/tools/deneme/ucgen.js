(async () => {
  const out = [], bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const [ad, x, z, yaw, y] of [['sultanahmet', -252.1, 1704.5, -1.713], ['taksim', 630, -1455, -1.778], ['eminonu', -559.6, 669.8, 1.379], ['levent', 2678.2, -6471.7, -2.724]]) {
    if (z < D.G.g.z0 + 60) continue; D.car.place(x, z, yaw, y); await bekle(9000); const S = {}, G = {}; let gm = 0;
    const T = (o) => { const g = o.geometry; if (!g) return 0; const n = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0; const m = g.isInstancedBufferGeometry ? (g.instanceCount === Infinity ? 1 : g.instanceCount) : o.isInstancedMesh ? o.count : 1; return o.isPoints || o.isLine ? 0 : (Math.min(n, g.drawRange.count === Infinity ? 1e12 : g.drawRange.count) / 3) * m; };
    const cam = D.camera; cam.updateMatrixWorld(); const F = new (D.renderer.constructor === Function ? Object : Object)();
    const yur = (o, ad) => { if (!o.visible) return; const t = T(o); if (t) { const q = S[ad] || (S[ad] = [0, 0, 0]); q[0] += t; q[1]++; if (o.castShadow) q[2] += t; } for (const c of o.children) yur(c, ad); };
    for (const c of D.scene.children) { let ad = c.name || c.type; for (const k of ['monuments', 'blds', 'groundView', 'props', 'roads', 'traffic', 'furniture', 'shore', 'tramLine', 'trams', 'city', 'ferries', 'seaTraffic', 'crowd', 'spots']) { const g = D[k] && (D[k].group || D[k].mesh); if (g === c) ad = k; } yur(c, ad); }
    out.push({ ad, S: Object.fromEntries(Object.entries(S).map(([k, v]) => [k, [Math.round(v[0] / 1000), v[1], Math.round(v[2] / 1000)]]).filter(([, v]) => v[0] > 15).sort((a, b) => b[1][0] - a[1][0])) }); }
  return out;
})()
