// Haritadan ya da oyundan aynı noktadan kareler: node kare.cjs <views.json> <harita|oyun> <ek> [adres]
const { chromium } = require('playwright-core'); const fs = require('fs');
const V = JSON.parse(fs.readFileSync(process.argv[2])), tur = process.argv[3], ek = process.argv[4], W = +(process.env.W || 1200), H = +(process.env.H || 720), DP = +(process.env.D || 1), Q = process.env.Q || 'yuksek', out = 'kare';
const HARITA = process.argv[5] || 'https://dogancansk.com/visuals/istanbul3d-v2/', OYUN = process.argv[5] || 'https://dogancansk.com/visuals/istanbul3d-drive/';
let havaSon = ''; const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0).padStart(4), ...a);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: DP, hasTouch: !!process.env.TEL, isMobile: !!process.env.TEL }); await p.route(/gc\.zgo\.at|goatcounter/, (r) => r.abort());
  const err = []; p.on('pageerror', (e) => err.push('SAYFA ' + String(e).slice(0, 300))); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) err.push(m.text().slice(0, 300)); });
  const yaz = (ad, u) => fs.writeFileSync(`${out}/${ad}_${ek}.jpg`, Buffer.from(u.split(',')[1], 'base64'));
  if (tur === 'harita') {
    await p.goto(HARITA + '?cam=130,20000,-1100,130,0,-1101');
    for (;;) { await p.waitForTimeout(500); const s = await p.evaluate(() => { const M = window.__map2; return { f: !!M.__first, r: !!M.__ready, y: M.__yapiLeft, l: M.__lmReady, sur: !!M.__sur }; }).catch(() => ({})); if (s.f && s.r && s.y === 0 && s.l && s.sur) break; if (Date.now() - T0 > 200000) { say('zaman aşımı', JSON.stringify(s)); break; } }
    say('harita yüklendi');
    for (const v of V) {
      await p.evaluate(([x, h, z, tx, th, tz]) => { const M = window.__map2; M.__camera.position.set(x, 160, z); M.__controls.target.set(tx, 0, tz); M.__dirty = true; }, v.cam);
      let last = -1, same = 0; for (let i = 0; i < 100; i++) { await p.waitForTimeout(200); const n = await p.evaluate(() => window.__map2.__stats.builds); if (n === last) { if (++same > 5) break; } else same = 0; last = n; }
      const u = await p.evaluate(([x, h, z, tx, th, tz, fov, hour]) => { const M = window.__map2, c = M.__camera, g = (a, b) => Math.max(0, M.__ground(a, b)); if (hour) M.__setSaat(hour); M.__controls.enabled = false; const sv = [c.near, c.fov]; c.near = 0.8; c.fov = fov; c.position.set(x, g(x, z) + h, z); c.lookAt(tx, g(tx, tz) + th, tz); c.updateProjectionMatrix(); c.updateMatrixWorld(); M.__controls.target.set(tx, g(tx, tz) + th, tz); M.__shadowFit(); M.__scene.traverse((o) => { if (o.name === 'sky') { o.position.copy(c.position); o.updateMatrix(); } }); for (const L of M.__lm) L.mesh.visible = Math.hypot(L.x - x, L.z - z) < (L.far || 9000); for (const G of M.__groves) { const d = Math.hypot(G.x - x, G.z - z) - G.r; G.far.visible = d >= 1200; for (const im of G.near) im.visible = d < 1200; } M.__renderer.shadowMap.needsUpdate = true; M.__renderer.render(M.__scene, c); const u = M.__renderer.domElement.toDataURL('image/jpeg', 0.9); c.near = sv[0]; c.fov = sv[1]; c.updateProjectionMatrix(); return u; }, [...v.cam, v.fov || 55, v.hour || 0]);
      yaz(v.ad, u); say(v.ad, err.splice(0).slice(0, 3).join(' | '));
    }
  } else {
    const a0 = V[0].at || [0, 0, 0]; await p.goto(`${OYUN}?at=${a0.slice(0, 3).join(',')}&hour=${V[0].hour ?? 15}&weather=${V[0].hava || 'acik'}&auto=0&q=${Q}&mb=0${process.env.EKP || ''}`);
    await p.waitForFunction(() => window.__drv2 && document.getElementById('loading')?.classList.contains('done'), null, { timeout: 120000 }).catch(() => say('açılmadı'));
    say('oyun yüklendi'); await p.waitForTimeout(4000);
    for (const v of V) {
      const [x, h, z, tx, th, tz] = v.cam, at = v.at || [(x + tx) / 2, (z + tz) / 2, 0];
      await p.evaluate(([x, z, yaw, y, hour]) => { const D = window.__drv2; D.car.place(x, z, yaw || 0, y === null ? undefined : y); D.env.hour = hour; }, [at[0], at[1], at[2] || 0, at[3] ?? null, v.hour ?? 15]);
      if (v.hava || havaSon) { await p.evaluate((w) => { const E = window.__drv2.env, hh = E.hour; E.setWeather(w); E.rainAmt = w === 'yagmur' ? 1 : 0; E.wet = w === 'yagmur' ? 1 : 0; for (let i = 0; i < 900; i++) E.update(0.1, window.__drv2.camera.position, window.__drv2.car.obj.position); E.wet = w === 'yagmur' ? 1 : 0; E.hour = hh; }, v.hava || 'acik'); havaSon = v.hava; }
      await p.waitForTimeout(900); for (let i = 0; i < 100; i++) { const s = await p.evaluate(() => { const D = window.__drv2; return [D.blds.busy, D.monuments.loading]; }); if (!s[0] && !s[1] && i > 5) break; await p.waitForTimeout(200); }
      await p.waitForTimeout(v.bekle || 1200);
      const u = await p.evaluate(([x, h, z, tx, th, tz, fov, abs]) => { const D = window.__drv2, c = D.camera, g = (a, b) => (abs ? 0 : Math.max(0, D.G.H(a, b)));
        const sv = [c.near, c.fov, c.far]; c.near = 0.4; c.far = 9000; c.fov = fov; c.position.set(x, g(x, z) + h, z); c.lookAt(tx, g(tx, tz) + th, tz); c.updateProjectionMatrix(); c.updateMatrixWorld();
        for (const gr of [D.blds.group, D.monuments.group, D.shore.group]) for (const o of gr.children) o.visible = true; const cv = [D.car.obj.visible, D.car.groundFx.visible]; D.car.obj.visible = D.car.groundFx.visible = false;
        for (let i = 0; i < 20; i++) { D.gor.kare++; if (D.post) D.post.render(D.scene, c, 1 / 60); else D.renderer.render(D.scene, c); } const u = D.renderer.domElement.toDataURL('image/jpeg', 0.9); D.car.obj.visible = cv[0]; D.car.groundFx.visible = cv[1]; [c.near, c.fov, c.far] = sv; c.updateProjectionMatrix(); return u; }, [x, h, z, tx, th, tz, v.fov || 55, v.abs || 0]).catch((e) => { err.push(String(e).slice(0, 300)); return null; });
      if (u) yaz(v.ad, u); say(v.ad, err.splice(0).slice(0, 3).join(' | '));
    }
  }
  await b.close();
})();
