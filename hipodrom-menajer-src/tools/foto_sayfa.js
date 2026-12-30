// Menü çizimleri için oyundan temiz çekim: şeffaf zeminde at, arabacı, araba ya da boş ekranda sahne. foto.mjs sayfaya yükler.
(() => {
  const T = D.THREE, TEN = [[206, 150, 112], [188, 132, 94], [222, 170, 132], [168, 112, 78]];
  const ISIK = { gR: '#fff0dc', gG: 3.1, ust: '#5a97d2', ufuk: '#f1e4cf', hU: '#dbe4f2', hA: '#b8a084', hG: 1.75, pus: 0.00001, poz: 1.0, bulut: 0.3 };
  const F = (window.FOTO = {
    // liste: [{takim, don:[4], ten: 0-3}]
    kur(liste) { dur_(1); try { ui.gizle(); } catch { /* */ } try { HUD.kapat(); } catch { /* */ } R.y = null; D.kalabalik(0); E.kur(liste.map((o) => ({ ...o, ten: TEN[o.ten || 0] }))); },
    dur(i, o = {}) { E.ver(i, { x: 0, z: 0, th: 0, v: 0, yan: 0, kir: 0, ter: 0, yor: 0, on: 0, cek: 0, bakis: 0, ofke: 0, zafer: 0, sevinc: 0, sars: 0, gev: 0, gor: 1, dinlen: 0, ...o }); },
    // sn saniye oyna (dururken ya da koşarken yerinde)
    oyna(sn, dt = 1 / 30) { for (let k = 0; k < sn / dt; k++) E.adim(dt, D.cam, dt); },
    // o: {goster:['at','sur','ar','kay','dal'], atlar:[0..3] (yalnız bunlar), ekip:0, p, b, fov, en, boy, gun:[az,yk], isik}
    cek(o) {
      const c = D.cam, g = new Set(o.goster || ['at']); c.aspect = o.en / o.boy; c.fov = o.fov || 25; c.clearViewOffset(); c.position.set(...o.p); c.up.set(0, 1, 0); c.lookAt(new T.Vector3(...o.b)); c.updateProjectionMatrix(); c.updateMatrixWorld();
      D.HV.sec(o.hava || { ...ISIK, gun: o.gun || [150, 40], ...(o.isik || {}) }, true); E.adim(0.0001, c, 0.0001);
      if (!o.sahne) for (const S of [E.at, E.sur, E.ar]) for (const q of S.K) q.d2 = 0; if (o.atlar) E.at.K.forEach((q, k) => { q.gor = o.atlar.includes(k) ? 1 : 0; }); if (o.kir !== undefined) for (const S of [E.at, E.sur, E.ar]) for (const q of S.K) q.kir = o.kir; E.at.yolla(); E.sur.yolla(); E.ar.yolla();
      const sak = new Map(), izin = new Set(); if (g.has('at')) E.at.duz.forEach((d) => izin.add(d.m)); if (g.has('sur')) E.sur.duz.forEach((d) => izin.add(d.m)); if (g.has('ar')) E.ar.duz.forEach((d) => izin.add(d.m)); if (g.has('kay')) izin.add(E.kay.m); if (g.has('dal')) izin.add(E.dal);
      if (!o.sahne) for (const m of D.scene.children) { if (m.isLight || m === D.HV.gun.target) continue; sak.set(m, m.visible); m.visible = izin.has(m) && m.visible; }
      if (o.sahne) { D.adim(0.0001, D.t); D.pist.yaz(); } const r = D.renderer; r.setPixelRatio(1); r.setSize(o.en, o.boy, false); r.setClearColor(0x000000, 0); D.golge({ x: o.b[0], y: 0, z: o.b[2] }, o.R || 5); D.HV.gun.shadow.needsUpdate = true; r.render(D.scene, c); const u = r.domElement.toDataURL(o.sahne ? 'image/jpeg' : 'image/png', 0.93); for (const [m, v] of sak) m.visible = v; return u;
    },
  }); void F;
})();
