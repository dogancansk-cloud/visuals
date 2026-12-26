(async () => {
  const yer = [['eminonu', -559.6, 669.8, 1.379], ['galata kopru', -540, 498, 2.65, 6.8], ['sultanahmet', -252.1, 1704.5, -1.713], ['taksim', 630, -1455, -1.778], ['besiktas', 2410.3, -2073.5, 1.755], ['kadikoy', 3791, 3510.2, -0.691], ['levent', 2678.2, -6471.7, -2.724], ['mecidiyekoy', 1418.2, -4902.4, 2.874]];
  const out = [], bekle = (ms) => new Promise((r) => setTimeout(r, ms)), gl = D.renderer.getContext();
  for (const [ad, x, z, yaw, y] of yer) {
    try { if (Math.abs(x) > 6900 || z < (D.G.g ? D.G.g.z0 + 60 : -3800)) continue; } catch (e) {}
    D.car.place(x, z, yaw, y); await bekle(7000);
    let n = 0, t0 = performance.now(), tm = [], last = t0, dur = false; const f = (t) => { n++; tm.push(t - last); last = t; if (!dur) requestAnimationFrame(f); }; D.renderer.info.autoReset = false; D.renderer.info.reset(); requestAnimationFrame(f); await bekle(4000); dur = true; const s = (performance.now() - t0) / 1000, I = D.renderer.info; tm.sort((a, b) => a - b);
    // işlemci+ekran kartı süresi: bir kareyi peş peşe çiz, okuyarak bitmesini bekle
    const px = new Uint8Array(4), olc = () => { const a = performance.now(); for (let i = 0; i < 12; i++) { if (D.post) D.post.render(D.scene, D.camera, 1 / 60); else D.renderer.render(D.scene, D.camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - a) / 12; }; olc(); const ms = Math.min(olc(), olc());
    out.push({ ad, kare: +(n / s).toFixed(0), p95: +tm[Math.floor(tm.length * 0.95)].toFixed(1), kareMs: +ms.toFixed(1), cagri: Math.round(I.render.calls / n), ucgenM: +(I.render.triangles / n / 1e6).toFixed(2), pr: +(+D.pr).toFixed(2), olcek: +(+D.olcek).toFixed(2), geo: I.memories ? 0 : I.memory.geometries, doku: I.memory.textures });
  }
  const m = performance.memory; out.push({ jsMB: m ? Math.round(m.usedJSHeapSize / 1e6) : null }); return out;
})()
