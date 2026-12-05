// Akıcılık: (1) kamera hareket ederken gölge haritası yeniden çizilmez, durunca bir kez güncellenir;
// (2) kare süresine göre kalite kendiliğinden ayarlanır: önce ortam gölgelemesi (GTAO) kapanır, sonra çözünürlük düşer;
// (3) uzaktan bakışta GTAO zaten kapalı (o mesafede fark edilmiyor). ?perf=0 ile kapalı, ?q=high ile tam kalite.
const Q = new URLSearchParams(location.search);
export function installPerf(M) {
  if (Q.get('perf') === '0') return;
  const R = M.__renderer, C = M.__composer, G = M.__gtao, cam = M.__camera, T = M.__controls.target;
  const KEY = 'ist3d_q', base = Math.min(devicePixelRatio, M.__mobile ? 1.5 : 2);
  const steps = M.__mobile ? [base, Math.min(base, 1.2), 1, 0.85] : [base, base, Math.min(base, 1.4), 1.1, 0.9];   // masaüstünde 0→1: yalnız GTAO kapanır
  let lvl = 0; try { lvl = Math.min(steps.length - 1, Number(localStorage.getItem(KEY)) || 0); } catch (e) { /* yoksay */ }
  if (Q.get('q') === 'high') lvl = 0;
  let far = false;
  const apply = () => {
    const pr = steps[lvl]; R.setPixelRatio(pr); if (C) { C.setPixelRatio(pr); C.setSize(innerWidth, innerHeight); }
    if (G) G.enabled = lvl < 1 && !far;
    M.__perf = { level: lvl, pixelRatio: pr, gtao: G ? G.enabled : null }; M.__dirty = true;
  };
  apply();
  // gölge: hareket varken dondur
  R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
  let last = '', still = 0, lastF = M.__frames || 0, lastT = performance.now(), acc = 0, n = 0, good = 0;
  const loop = () => {
    requestAnimationFrame(loop);
    const k = cam.position.x.toFixed(1) + cam.position.y.toFixed(1) + cam.position.z.toFixed(1) + T.x.toFixed(1) + T.z.toFixed(1);
    if (k !== last) { last = k; still = 0; M.__shFollow = 0; }
    else if (++still === 6) { M.__shFollow = 1; R.shadowMap.needsUpdate = true; M.__dirty = true; }
    const d = cam.position.distanceTo(T), f = d > 2600;
    if (f !== far) { far = f; if (G) G.enabled = lvl < 1 && !far; }
    // kare süresi: yalnız gerçekten çizilen karelerde ölç
    const now = performance.now(), fr = M.__frames || 0;
    if (fr !== lastF && !document.hidden) { const dt = (now - lastT) / Math.max(1, fr - lastF); if (dt < 400 && still < 6) { acc += dt; n++; } lastF = fr; lastT = now; } else if (fr === lastF) lastT = now;
    if (n >= 45) {
      const avg = acc / n; acc = 0; n = 0;
      if (avg > 38 && lvl < steps.length - 1) { lvl++; good = 0; apply(); save(); }
      else if (avg < 17) { if (++good >= 5 && lvl > 0) { lvl--; good = 0; apply(); save(); } }
      else good = 0;
      M.__perf.avgMs = Math.round(avg);
    }
  };
  const save = () => { try { localStorage.setItem(KEY, String(lvl)); } catch (e) { /* yoksay */ } };
  requestAnimationFrame(loop);
}
