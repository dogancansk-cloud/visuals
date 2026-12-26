(async () => {
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms)), out = [];
  for (const [ad, x, z, yaw, y] of [['galata kopru', -540, 498, 2.65, 6.8], ['sultanahmet', -252.1, 1704.5, -1.713], ['taksim', 630, -1455, -1.778], ['kadikoy', 3791, 3510.2, -0.691]]) {
    D.car.place(x, z, yaw, y); let son = performance.now(), n = 0, mx = 0, uz = 0, dur = false; const f = () => { const t = performance.now(); const d = t - son; son = t; n++; if (d > mx) mx = d; if (d > 25) uz++; if (!dur) requestAnimationFrame(f); }; requestAnimationFrame(f); const s = [];
    for (let k = 0; k < 16; k++) { await bekle(1000); s.push(n + '/' + uz + '/' + Math.round(mx) + (D.blds.inflight ? '*' + D.blds.inflight : '')); n = 0; mx = 0; uz = 0; } dur = true; out.push({ ad, 'kare/uzun/en uzun ms': s.join(' ') }); }
  return out;
})()
