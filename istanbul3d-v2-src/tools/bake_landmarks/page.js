(() => {
  const M = window.__map, S = M.__scene;
  const V3 = M.__camera.position.constructor, M4 = M.__camera.matrixWorld.constructor;
  const SKIP = ['ground', 'terrain', 'pilot', 'ctx', 'far', 'wm11-pads', 'wm14_bjk_land', 'wm14_hayd_yard'];
  const LIN = ['aud:wall', 'aud:ytower', 'aqueduct-spans', 'halic-deck'];
  const WN = ['matte', 'lead', 'wm13_fatih_domes', 'taksim_camii_hall', 'akaretler17b', 'x_asia_mosques', 'x_landmarks', 'wm5ph'];
  const WP = ['wm14_bjk_lm', 'kapalicarsi', 'taksim_maksem'];
  const FILL = ['b98068', 'a9a8a6', 'efe1bd', 'c8703c', 'cfc4b4', '8794a4'];
  const cls = (o) => {
    const n = o.name; let pn = ''; for (let p = o.parent; p; p = p.parent) if (p.name) { pn = p.name; break; }
    if (LIN.includes(n)) return 'L';
    if (WN.includes(n) || WP.includes(pn)) return 'W';
    if (SKIP.includes(n)) return null;
    if (o.isInstancedMesh) {
      const c = o.material.color.getHexString();
      if (c === '7a5a3c' || c === 'ffffff') return null;
      if (FILL.includes(c)) return null;
      return 'W';
    }
    return 'G';
  };
  // görünürlük: LOD düzeyi düğümlerini atla (en ayrıntılı düzeyi alırız)
  const eff = (o, lodTop) => {
    for (let p = o; p; p = p.parent) {
      if (p.parent && p.parent.isLOD) { if (lodTop) { if (p.parent.levels[0].object !== p) return false; continue; } }
      if (!p.visible) return false;
    }
    return true;
  };
  const b64 = (u8) => { let s = ''; const C = 0x8000; for (let i = 0; i < u8.length; i += C) s += String.fromCharCode.apply(null, u8.subarray(i, i + C)); return btoa(s); };
  const meshes = () => { const a = []; S.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };
  const v = new V3(), m = new M4(), im = new M4();
  // keep(cx,cy,cz, ax,ay,az,bx,by,bz,cx2..) -> bool ; null = hepsi
  const tris = (o, keep) => {
    const g = o.geometry, P = g.attributes.position, C = g.attributes.color, I = g.index;
    if (!P) return null;
    o.updateWorldMatrix(true, false);
    const mc = o.material.color || { r: 1, g: 1, b: 1 };
    const nt = (I ? I.count : P.count) / 3 | 0, ni = o.isInstancedMesh ? o.count : 1;
    const pos = [], col = [];
    const w = new Float32Array(9), c = new Float32Array(9);
    const ic = o.instanceColor ? o.instanceColor.array : null;
    for (let k = 0; k < ni; k++) {
      if (o.isInstancedMesh) { o.getMatrixAt(k, im); m.multiplyMatrices(o.matrixWorld, im); } else m.copy(o.matrixWorld);
      const ir = ic ? ic[k * 3] : 1, ig = ic ? ic[k * 3 + 1] : 1, ib = ic ? ic[k * 3 + 2] : 1;
      for (let t = 0; t < nt; t++) {
        for (let q = 0; q < 3; q++) {
          const vi = I ? I.getX(t * 3 + q) : t * 3 + q;
          v.set(P.getX(vi), P.getY(vi), P.getZ(vi)).applyMatrix4(m);
          w[q * 3] = v.x; w[q * 3 + 1] = v.y; w[q * 3 + 2] = v.z;
          if (C && o.material.vertexColors) { c[q * 3] = C.getX(vi); c[q * 3 + 1] = C.getY(vi); c[q * 3 + 2] = C.getZ(vi); } else { c[q * 3] = c[q * 3 + 1] = c[q * 3 + 2] = 1; }
        }
        if (keep && !keep(w)) continue;
        for (let q = 0; q < 9; q++) pos.push(w[q]);
        for (let q = 0; q < 3; q++) col.push(Math.min(255, Math.round(255 * c[q * 3] * mc.r * ir)), Math.min(255, Math.round(255 * c[q * 3 + 1] * mc.g * ig)), Math.min(255, Math.round(255 * c[q * 3 + 2] * mc.b * ib)));
      }
    }
    return { pos: new Float32Array(pos), col: new Uint8Array(col) };
  };
  const pack = (r) => ({ n: r.pos.length / 9, pos: b64(new Uint8Array(r.pos.buffer)), col: b64(r.col) });
  const X = {};
  X.list = () => meshes().map((o, i) => ({ i, c: cls(o), name: o.name, n: o.geometry.attributes.position ? o.geometry.attributes.position.count : 0, cnt: o.isInstancedMesh ? o.count : 0 })).filter((e) => e.c === 'W' || e.c === 'L');
  X.whole = (i) => { const o = meshes()[i]; if (!eff(o, true)) return { n: 0 }; return pack(tris(o, null)); };
  X.ground = (x0, z0, nx, nz, step) => { const a = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) a[j * nx + i] = M.__ground(x0 + i * step, z0 + j * step); return b64(new Uint8Array(a.buffer)); };
  X.setMask = (s, x0, z0, w, h, px) => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); X.F = { u, x0, z0, w, h, px }; return u.length; };
  const inF = (x, z) => { const F = X.F, i = Math.floor((x - F.x0) / F.px), j = Math.floor((z - F.z0) / F.px); if (i < 0 || j < 0 || i >= F.w || j >= F.h) return false; const k = j * F.w + i; return (F.u[k >> 3] >> (k & 7)) & 1; };
  X.cam = (x, z) => { M.__controls.target.set(x, Math.max(0, M.__ground(x, z)), z); M.__camera.position.set(x + 30, 700, z + 500); M.__controls.update(); M.__dirty = true; return 1; };
  X.generic = (sx, sz, half) => {
    const keep = (w) => {
      const cx = (w[0] + w[3] + w[6]) / 3, cz = (w[2] + w[5] + w[8]) / 3;
      if (cx < sx - half || cx >= sx + half || cz < sz - half || cz >= sz + half) return false;
      if (!inF(cx, cz)) return false;
      let hug = true; for (let q = 0; q < 3; q++) if (w[q * 3 + 1] > M.__ground(w[q * 3], w[q * 3 + 2]) + 1.0) { hug = false; break; }
      return !hug;
    };
    const out = []; let used = 0;
    for (const o of meshes()) {
      if (cls(o) !== 'G' || !eff(o, false)) continue;
      const g = o.geometry; if (!g.attributes.position) continue;
      if (!g.boundingSphere) g.computeBoundingSphere();
      o.updateWorldMatrix(true, false);
      const bs = g.boundingSphere, cc = new V3().copy(bs.center).applyMatrix4(o.matrixWorld);
      if (Math.abs(cc.x - sx) > half + bs.radius + 5 || Math.abs(cc.z - sz) > half + bs.radius + 5) continue;
      const r = tris(o, keep); used++;
      if (r && r.pos.length) out.push(r);
    }
    let n = 0; for (const r of out) n += r.pos.length;
    const pos = new Float32Array(n), col = new Uint8Array(n); let a = 0;
    for (const r of out) { pos.set(r.pos, a); col.set(r.col, a); a += r.pos.length; }
    return Object.assign(pack({ pos, col }), { used });
  };
  window.__X = X; return 'ok';
})()
