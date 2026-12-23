// Pist: konum sorguları (en yakın nokta, zemin yüksekliği) ve pist örgüsü.
import * as THREE from 'three';
import { NEW, TX, own, lamVC, chunk, vertexAO, shadeColor } from './look';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildTrack, F_BRIDGE, F_TUNNEL, F_RAMP, F_SPIRAL, type TrackData } from './trackpath';

export interface Frame { i: number; t: number; s: number; d: number; h: number; w: number; tx: number; tz: number; flags: number }

export class Track {
  readonly T: TrackData;
  readonly n: number;
  readonly L: number;
  constructor(src: ((x: number, z: number) => number) | TrackData) { this.T = typeof src === 'function' ? buildTrack(src) : src; this.n = this.T.n; this.L = this.T.length; }

  wrap(i: number) { return ((i % this.n) + this.n) % this.n; }

  /** En yakın pist noktası. hint: önceki indeks; win: arama penceresi. */
  frame(x: number, y: number, z: number, hint: number, out: Frame, win = 18): Frame {
    const T = this.T; let best = -1, bd = 1e18;
    for (let k = -win; k <= win; k++) {
      const i = this.wrap(hint + k);
      const dx = x - T.x[i], dz = z - T.z[i], dy = y - T.y[i];
      const dd = dx * dx + dz * dz + (dy * dy > 25 ? dy * dy * 4 : 0);
      if (dd < bd) { bd = dd; best = i; }
    }
    return this.project(x, z, best, out);
  }

  /** Tüm pistte arama (yeniden doğma için). */
  frameGlobal(x: number, y: number, z: number, out: Frame): Frame {
    const T = this.T; let best = 0, bd = 1e18;
    for (let i = 0; i < this.n; i++) {
      const dx = x - T.x[i], dz = z - T.z[i], dy = y - T.y[i];
      const dd = dx * dx + dz * dz + dy * dy * 4;
      if (dd < bd) { bd = dd; best = i; }
    }
    return this.project(x, z, best, out);
  }

  private project(x: number, z: number, i0: number, out: Frame): Frame {
    const T = this.T;
    // komşu segmentlerden hangisine düştüğünü bul
    let i = i0, j = this.wrap(i0 + 1);
    let ax = T.x[j] - T.x[i], az = T.z[j] - T.z[i];
    let t = ((x - T.x[i]) * ax + (z - T.z[i]) * az) / (ax * ax + az * az);
    if (t < 0) { j = i; i = this.wrap(i0 - 1); ax = T.x[j] - T.x[i]; az = T.z[j] - T.z[i]; t = ((x - T.x[i]) * ax + (z - T.z[i]) * az) / (ax * ax + az * az); }
    t = Math.max(0, Math.min(1, t));
    const px = T.x[i] + ax * t, pz = T.z[i] + az * t;
    const tx = T.tx[i] + (T.tx[j] - T.tx[i]) * t, tz = T.tz[i] + (T.tz[j] - T.tz[i]) * t, tl = Math.hypot(tx, tz) || 1;
    const ux = tx / tl, uz = tz / tl;
    // sağ vektör (x,z düzleminde): (-uz, ux)
    const d = (x - px) * -uz + (z - pz) * ux;
    const bank = T.bank[i] + (T.bank[j] - T.bank[i]) * t;
    const y = T.y[i] + (T.y[j] - T.y[i]) * t;
    out.i = i; out.t = t; out.s = (i + t) * (this.L / this.n); out.d = d;
    out.w = T.w[i] + (T.w[j] - T.w[i]) * t; out.h = y + bank * d; out.tx = ux; out.tz = uz; out.flags = T.flags[i] | T.flags[j];
    return out;
  }

  /** s (metre) ve yanal kayma d için dünya noktası */
  point(s: number, d: number, out = new THREE.Vector3()) {
    const T = this.T, f = (((s / this.L) * this.n) % this.n + this.n) % this.n, i = Math.floor(f), j = (i + 1) % this.n, t = f - i;
    const tx = T.tx[i] + (T.tx[j] - T.tx[i]) * t, tz = T.tz[i] + (T.tz[j] - T.tz[i]) * t, l = Math.hypot(tx, tz) || 1;
    const bank = T.bank[i] + (T.bank[j] - T.bank[i]) * t;
    out.set(T.x[i] + (T.x[j] - T.x[i]) * t - (tz / l) * d, T.y[i] + (T.y[j] - T.y[i]) * t + bank * d, T.z[i] + (T.z[j] - T.z[i]) * t + (tx / l) * d);
    return out;
  }
  heading(s: number) { const i = this.wrap(Math.round((s / this.L) * this.n)); return Math.atan2(this.T.tz[i], this.T.tx[i]); }
  idxOf(s: number) { return this.wrap(Math.round((s / this.L) * this.n)); }

  // ---------- örgü ----------
  build(scene: THREE.Scene, tex: Textures, style: { road?: THREE.Texture; curb?: THREE.Texture; wall?: THREE.Texture; rail?: THREE.Texture; under?: number; hide?: (i: number) => boolean; supports?: boolean } = {}) {
    if (NEW) return this.buildPainted(scene, tex);
    const T = this.T, n = this.n;
    const road = new Geo(), curb = new Geo(), wall = new Geo(), under = new Geo(), rail = new Geo();
    const P = (i: number, d: number, dy = 0) => { const b = T.bank[i]; return [T.x[i] - T.tz[i] * d, T.y[i] + b * d + dy, T.z[i] + T.tx[i] * d] as const; };
    let v = 0;
    for (let k = 0; k < n; k++) {
      const i = k, j = (k + 1) % n, wi = T.w[i] / 2, wj = T.w[j] / 2, ds = this.L / n, v2 = v + ds / 12;
      const fl = T.flags[i] | T.flags[j];
      if (style.hide && (style.hide(i) || style.hide(j))) { v = v2; continue; }
      // yol
      road.quad(P(i, -wi), P(j, -wj), P(j, wj), P(i, wi), [0, v], [0, v2], [1, v2], [1, v]);
      // bordür (1 m)
      for (const side of [-1, 1]) {
        const a = side * wi, b = side * wj, a2 = side * (wi + 1.1), b2 = side * (wj + 1.1);
        const q = side < 0 ? [P(i, a2, 0.08), P(j, b2, 0.08), P(j, b, 0.02), P(i, a, 0.02)] : [P(i, a, 0.02), P(j, b, 0.02), P(j, b2, 0.08), P(i, a2, 0.08)];
        const cv = (k * ds) / 6;
        curb.quad(q[0], q[1], q[2], q[3], [0, cv], [0, cv + ds / 6], [1, cv + ds / 6], [1, cv]);
        // duvar / korkuluk
        const wd = side * (wi + 1.1), wdj = side * (wj + 1.1), wo = side * (wi + 1.7), woj = side * (wj + 1.7);
        const H = fl & F_TUNNEL ? 0 : (fl & (F_BRIDGE)) ? 1.0 : 0.9;
        if (H > 0) {
          const g = fl & F_BRIDGE ? rail : wall;
          const inner = [P(i, wd, 0), P(j, wdj, 0), P(j, wdj, H), P(i, wd, H)];
          const outer = [P(i, wo, -0.2), P(j, woj, -0.2), P(j, woj, H), P(i, wo, H)];
          const uv0 = [0, 0], uv1 = [ds / 3, 0], uv2 = [ds / 3, 1], uv3 = [0, 1];
          if (side < 0) { g.quad(inner[1], inner[0], inner[3], inner[2], uv1, uv0, uv3, uv2); g.quad(outer[0], outer[1], outer[2], outer[3], uv0, uv1, uv2, uv3); }
          else { g.quad(inner[0], inner[1], inner[2], inner[3], uv0, uv1, uv2, uv3); g.quad(outer[1], outer[0], outer[3], outer[2], uv1, uv0, uv3, uv2); }
          g.quad(P(i, wd, H), P(j, wdj, H), P(j, woj, H), P(i, wo, H), [0, 0], [ds / 3, 0], [ds / 3, 0.15], [0, 0.15]);
        }
        // alt etek
        const depth = fl & F_BRIDGE ? 1.4 : 2.5;
        const e = side * (wi + 1.7), ej = side * (wj + 1.7);
        const top = [P(i, e, -0.2), P(j, ej, -0.2)], bot = [P(i, e, -depth), P(j, ej, -depth)];
        if (side < 0) under.quad(bot[0], bot[1], top[1], top[0], [0, 0], [1, 0], [1, 1], [0, 1]);
        else under.quad(bot[1], bot[0], top[0], top[1], [0, 0], [1, 0], [1, 1], [0, 1]);
      }
      if (fl & F_BRIDGE) { // köprü altı
        const e = wi + 1.7, ej = wj + 1.7;
        under.quad(P(j, -ej, -1.4), P(i, -e, -1.4), P(i, e, -1.4), P(j, ej, -1.4), [0, 0], [1, 0], [1, 1], [0, 1]);
      }
      v = v2;
    }
    const mk = (g: Geo, m: THREE.Material, shadow = true) => { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = shadow; scene.add(me); return me; };
    mk(road, new THREE.MeshLambertMaterial({ map: style.road || tex.asphalt })).name = 'road';
    mk(curb, new THREE.MeshLambertMaterial({ map: style.curb || tex.curb }));
    mk(wall, new THREE.MeshLambertMaterial({ map: style.wall || tex.wall }));
    mk(rail, new THREE.MeshLambertMaterial({ map: style.rail || tex.rail }));
    mk(under, new THREE.MeshLambertMaterial({ color: style.under ?? 0xc9c4d8 }));
    this.buildTunnel(scene, tex);
    if (style.supports !== false) this.buildSupports(scene);
    this.buildStartLine(scene, tex);
  }

  /** yeni tarz pist: Arnavut kaldırımı, ahşap köprü, taş bordür, boyalı tahta bariyer, ahşap iskele. Ölçüler (yol, bordür, duvar yeri) eskisiyle aynı. */
  private buildPainted(scene: THREE.Scene, tex: Textures) {
    const T = this.T, n = this.n, ds = this.L / n, road = new Geo(), deck = new Geo(), curb = new Geo(), wall = new Geo(), under = new Geo(), beam = new Geo();
    const P = (i: number, d: number, dy = 0) => { const b = T.bank[i]; return [T.x[i] - T.tz[i] * d, T.y[i] + b * d + dy, T.z[i] + T.tx[i] * d] as const; };
    const wob = (i: number, k: number) => Math.sin((i / n) * Math.PI * 2 * 97 + k * 2.1) * 0.5 + Math.sin((i / n) * Math.PI * 2 * 211 + k) * 0.5;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, wi = T.w[i] / 2, wj = T.w[j] / 2, fl = T.flags[i] | T.flags[j], br = !!(fl & F_BRIDGE), g = br ? deck : road, per = br ? 6 : 12, v = (i * ds) / per, v2 = v + ds / per;
      g.quad(P(i, -wi), P(j, -wj), P(j, wj), P(i, wi), [0, v], [0, v2], [1, v2], [1, v]);
      for (const side of [-1, 1]) {
        const strip = (g2: Geo, a: number, ya: number, b: number, yb: number, u0: number, u1: number, w0: number, w1: number, ja = 0, jb = 0) => { // a -> b: içten dışa
          const p0 = P(i, side * (wi + a), ya + ja * wob(i, side)), p1 = P(j, side * (wj + a), ya + ja * wob(j, side)), p2 = P(j, side * (wj + b), yb + jb * wob(j, side)), p3 = P(i, side * (wi + b), yb + jb * wob(i, side));
          if (side > 0) g2.quad(p0, p1, p2, p3, [w0, u0], [w1, u0], [w1, u1], [w0, u1]); else g2.quad(p3, p2, p1, p0, [w0, u1], [w1, u1], [w1, u0], [w0, u0]);
        };
        // bordür: pahlı taş, üstü aynı yükseklikte
        const c0 = (i * ds) / 6, c1 = c0 + ds / 6, cs = (a: number, ya: number, b: number, yb: number, u0: number, u1: number) => { const p0 = P(i, side * (wi + a), ya), p1 = P(j, side * (wj + a), ya), p2 = P(j, side * (wj + b), yb), p3 = P(i, side * (wi + b), yb); if (side > 0) curb.quad(p0, p1, p2, p3, [u0, c0], [u0, c1], [u1, c1], [u1, c0]); else curb.quad(p3, p2, p1, p0, [u1, c0], [u1, c1], [u0, c1], [u0, c0]); };
        cs(-0.04, 0.0, 0.10, 0.075, 0, 0.14); cs(0.10, 0.075, 1.1, 0.10, 0.14, 1);
        if (!(fl & F_TUNNEL)) {
          // bariyer: hafif eğri boyalı tahtalar, dışa taşan üst kiriş
          const u = (i * ds) / 3, u2 = u + ds / 3, H = br ? 1.0 : 0.92;
          strip(wall, 1.12, 0, 1.18, H * 0.80, 0, 0.80, u, u2, 0, 0.03); strip(beam, 1.18, H * 0.80, 1.04, H * 0.80, 0.80, 0.82, u, u2, 0.03, 0.03); strip(beam, 1.04, H * 0.80, 1.04, H, 0.82, 0.98, u, u2, 0.03, 0.03); strip(beam, 1.04, H, 1.10, H + 0.05, 0.92, 0.97, u, u2, 0.03, 0.03); strip(beam, 1.10, H + 0.05, 1.62, H + 0.05, 0.84, 0.97, u, u2, 0.03, 0.03); strip(beam, 1.62, H + 0.05, 1.66, H * 0.80, 0.84, 0.97, u, u2, 0.03, 0.03);
          strip(wall, 1.62, H * 0.82, 1.68, -0.25, 0.80, 0, u, u2, 0.03, 0);
        } else strip(curb, 1.1, 0.1, 1.7, 0.1, 0.2, 0.9, 0, 0);
        const dp = br ? 1.0 : 2.8; { const p0 = P(i, side * (wi + 1.68), -0.2), p1 = P(j, side * (wj + 1.68), -0.2), p2 = P(j, side * (wj + (br ? 1.55 : 1.9)), -dp), p3 = P(i, side * (wi + (br ? 1.55 : 1.9)), -dp); if (side > 0) under.quad(p0, p1, p2, p3, [0, 0], [1, 0], [1, 1], [0, 1]); else under.quad(p3, p2, p1, p0, [0, 1], [1, 1], [1, 0], [0, 0]); }
      }
      if (br) under.quad(P(j, -wj - 1.55, -1), P(i, -wi - 1.55, -1), P(i, wi + 1.55, -1), P(j, wj + 1.55, -1), [0, 0], [1, 0], [1, 1], [0, 1]);
    }
    const L = (t: string) => new THREE.MeshLambertMaterial({ map: TX[t] }), mk = (g: Geo, m: THREE.Material, cast = false) => { const me = new THREE.Mesh(g.build(), m); me.receiveShadow = true; me.castShadow = cast; scene.add(me); return me; };
    mk(road, L('road')).name = 'road'; mk(deck, L('planks'), true).name = 'road'; mk(curb, L('curb')); mk(wall, L('wall'), true); mk(beam, L('wall'), true); mk(under, own('stone', 0.30, 0xf0dcc4));
    this.posts(scene); this.paintedTunnel(scene, tex); this.timber(scene); this.gate(scene, tex);
  }
  /** bariyer kazıkları: 3 metrede bir, hafif yamuk; başlıkları sarı ve kırmızı */
  private posts(scene: THREE.Scene) {
    const T = this.T, a: THREE.Matrix4[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1); let sd = 5; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647) - 0.5;
    for (let k = 0; k * 3 < this.L; k++) { const s = k * 3, i = this.idxOf(s); if (T.flags[i] & F_TUNNEL) continue; for (const side of [-1, 1]) { const p = this.point(s, side * (T.w[i] / 2 + 1.38)); e.set(rn() * 0.09, -Math.atan2(T.tz[i], T.tx[i]) + rn() * 0.2, rn() * 0.09); a.push(m.compose(p, q.setFromEuler(e), one).clone()); } }
    const parts: [THREE.BufferGeometry, number][] = [[chunk(0.40, 1.62, 0.66, 0.07, 0.03, 3).translate(0, 0.40, 0), 0x9a5a34], [chunk(0.52, 0.16, 0.80, 0.05, 0.02, 4).translate(0, 1.24, 0), 0xffc02a], [((g) => g.toNonIndexed())(new THREE.SphereGeometry(0.2, 9, 7)).translate(0, 1.44, 0), 0xe0352b], [chunk(0.44, 0.13, 0.70, 0.03, 0, 5).translate(0, 0.62, 0), 0x5a5470]];
    const g = bakeParts(parts, { ground: 0 }); const im = new THREE.InstancedMesh(g, lamVC({ det: 'wood', scale: 0.55, amt: 0.55 }), a.length); a.forEach((x, k) => im.setMatrixAt(k, x)); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  }
  /** tünel: taş tonoz, kemer taşları, sallanan fenerler */
  private paintedTunnel(scene: THREE.Scene, tex: Textures) {
    const T = this.T, arch = new Geo(); let a0 = -1, a1 = -1; for (let i = 0; i < this.n; i++) if (T.flags[i] & F_TUNNEL) { if (a0 < 0) a0 = i; a1 = i; } if (a0 < 0) return;
    const seg = 16, pt = (ii: number, th: number, rr: number) => { const c = Math.cos(th) * rr, h = Math.sin(th) * rr * 0.85; return [T.x[ii] - T.tz[ii] * c, T.y[ii] + h, T.z[ii] + T.tx[ii] * c] as const; };
    for (let i = a0; i < a1; i++) { const r = T.w[i] / 2 + 1.7, rib = (i - a0) % 8 === 0; for (let k = 0; k < seg; k++) { const t0 = (k / seg) * Math.PI, t1 = ((k + 1) / seg) * Math.PI, ln = (t1 - t0) * r; const u0 = (k * ln) / 3.4, u1 = ((k + 1) * ln) / 3.4, w0 = i / 3.4, w1 = (i + 1) / 3.4; arch.quad(pt(i, t1, r), pt(i + 1, t1, r), pt(i + 1, t0, r), pt(i, t0, r), [w0, u1], [w1, u1], [w1, u0], [w0, u0]); if (rib) { arch.quad(pt(i, t1, r - 0.45), pt(i + 1, t1, r - 0.45), pt(i + 1, t0, r - 0.45), pt(i, t0, r - 0.45), [w0, u1], [w1, u1], [w1, u0], [w0, u0]); for (const j of [i, i + 1]) { const A = pt(j, t0, r), B = pt(j, t1, r), C = pt(j, t1, r - 0.45), D = pt(j, t0, r - 0.45); arch.quad(A, B, C, D, [0, 0], [0.4, 0], [0.4, 0.15], [0, 0.15]); arch.quad(D, C, B, A, [0, 0], [0.4, 0], [0.4, 0.15], [0, 0.15]); } } arch.quad(pt(i, t0, r + 0.8), pt(i + 1, t0, r + 0.8), pt(i + 1, t1, r + 0.8), pt(i, t1, r + 0.8), [0, 0], [0, 1], [1, 1], [1, 0]); } }
    scene.add(new THREE.Mesh(arch.build(), new THREE.MeshLambertMaterial({ map: TX.stone, side: THREE.DoubleSide, color: 0xf6e2c8 })));
    for (const [i, dir] of [[a0, -1], [a1, 1]] as const) {
      const g = new THREE.Group(), r = T.w[i] / 2 + 1.7, W = r + 4, H = r * 0.85 + 4.6, sh = new THREE.Shape(); sh.moveTo(-W, -0.5); sh.lineTo(-W, H - 1.4); sh.lineTo(-W * 0.55, H); sh.lineTo(W * 0.55, H); sh.lineTo(W, H - 1.4); sh.lineTo(W, -0.5); sh.lineTo(r, -0.5); sh.lineTo(r, 0); for (let k = 1; k < 20; k++) { const th = (k / 20) * Math.PI; sh.lineTo(Math.cos(th) * r, Math.sin(th) * r * 0.85); } sh.lineTo(-r, 0); sh.lineTo(-r, -0.5); sh.lineTo(-W, -0.5);
      const fg = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }); fg.translate(0, 0, -0.8); const face = new THREE.Mesh(fg, own('stone', 0.28, 0xffe6c8)); face.castShadow = true; g.add(face);
      const parts: [THREE.BufferGeometry, number][] = [];
      for (let k = 0; k < 13; k++) { const th = ((k + 0.5) / 13) * Math.PI, b = chunk(1.05, 0.98 * r / 5.6, 2.1, 0.1, 0.05, k + 1), key = k === 6; if (key) b.scale(1.45, 1.1, 1.1); b.rotateZ(th); b.translate(Math.cos(th) * (r + 0.42), Math.sin(th) * (r + 0.42) * 0.86, 0); parts.push([b, key ? 0xffc870 : k % 2 ? 0xfff0d4 : 0xe6b894]); }
      for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) parts.push([chunk(1.5 - k * 0.05, 1.15, 2.2, 0.12, 0.06, k + sx * 3 + 20).translate(sx * (W - 0.4), 0.3 + k * 1.2, 0), k % 2 ? 0xf0d0a8 : 0xffe9c8]);
      const im = new THREE.Mesh(bakeParts(parts, { ground: -0.5, k: 0.5 }), lamVC({ det: 'stone', scale: 0.4, amt: 0.8 })); im.castShadow = true; im.receiveShadow = true; g.add(im);
      const sg = signBoard(tex, 'TÜNEL', 8.4, 1.9, '#1f62b8', '#fff3d6'); sg.position.set(0, r * 0.85 + 2.7, dir * 1.05); if (dir < 0) sg.rotation.y = Math.PI; g.add(sg);
      g.position.set(T.x[i], T.y[i], T.z[i]); g.rotation.y = -Math.atan2(T.tz[i], T.tx[i]) + Math.PI / 2; scene.add(g);
    }
    const cnt = Math.floor((a1 - a0) / 6), body = new THREE.InstancedMesh(lanternGeo(), lamVC({ det: 'noise', scale: 1, obj: true }), cnt * 2), glow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.26, 9, 7), new THREE.MeshBasicMaterial({ color: 0xffd27a }), cnt * 2), mm = new THREE.Matrix4();
    for (let k = 0; k < cnt; k++) { const i = a0 + 3 + k * 6, r = T.w[i] / 2 + 1.2; for (const sd of [-1, 1]) { const c = Math.cos(sd < 0 ? 2.2 : 0.94) * r; mm.makeTranslation(T.x[i] - T.tz[i] * c, T.y[i] + r * 0.62, T.z[i] + T.tx[i] * c); const id = k * 2 + (sd > 0 ? 1 : 0); body.setMatrixAt(id, mm); glow.setMatrixAt(id, mm); } }
    scene.add(body, glow);
  }
  /** köprü ve sarmal altı: çapraz payandalı ahşap iskele */
  private timber(scene: THREE.Scene) {
    const T = this.T, tw = T.tower, parts: THREE.Matrix4[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), S = new THREE.Vector3();
    const bar = (a: THREE.Vector3, b: THREE.Vector3, th: number) => { const d = b.clone().sub(a), L = d.length(); q.setFromUnitVectors(up, d.normalize()); parts.push(m.compose(a.clone().add(b).multiplyScalar(0.5), q, S.set(th, L, th)).clone()); };
    const at = (i: number, d: number, y: number) => new THREE.Vector3(T.x[i] - T.tz[i] * d, y, T.z[i] + T.tx[i] * d); let prev: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3] | null = null, pi = -99;
    for (let i = 0; i < this.n; i += 8) {
      const f = T.flags[i]; if (!(f & F_BRIDGE)) { prev = null; continue; }
      if (f & F_SPIRAL) { // kuleye saplanan konsol ve payanda
        const a = Math.atan2(T.z[i] - tw.z, T.x[i] - tw.x), R = Math.hypot(T.x[i] - tw.x, T.z[i] - tw.z) + T.w[i] / 2 + 0.8, pt = (r: number, y: number) => new THREE.Vector3(tw.x + Math.cos(a) * r, y, tw.z + Math.sin(a) * r); const y = T.y[i] - 1.35; bar(pt(TOWER_R - 0.6, y), pt(R, y), 0.62); bar(pt(TOWER_R - 0.4, y - 7.2), pt(R - 2.4, y - 0.3), 0.5); bar(pt(TOWER_R - 0.4, y - 3.4), pt(R - 8.2, y - 0.3), 0.4); prev = null; continue;
      }
      if (Math.hypot(T.x[i] - tw.x, T.z[i] - tw.z) < 27) { prev = null; continue; }
      const w = T.w[i] / 2 + 0.6, top = T.y[i] - 1.1, gy = Math.max(0, Math.min(top - 2, tw.y0 - 1)), A = at(i, -w, top), B = at(i, w, top), A2 = at(i, -w * 1.12, gy - 1), B2 = at(i, w * 1.12, gy - 1); bar(A2, A, 0.7); bar(B2, B, 0.7); bar(at(i, -w - 0.7, top), at(i, w + 0.7, top), 0.55); const h = (top - gy) / 2; bar(at(i, -w * 1.06, gy + h), at(i, w * 1.06, gy + h), 0.45); bar(at(i, -w * 1.06, gy + h), at(i, w, top - 0.3), 0.36); bar(at(i, w * 1.06, gy + h), at(i, -w, top - 0.3), 0.36); bar(A2, at(i, w * 1.06, gy + h), 0.36); bar(B2, at(i, -w * 1.06, gy + h), 0.36);
      if (prev && i - pi <= 9) { bar(prev[2], A, 0.34); bar(prev[3], B, 0.34); bar(A2, prev[0], 0.34); bar(B2, prev[1], 0.34); } prev = [A, B, A2, B2]; pi = i;
    }
    const im = new THREE.InstancedMesh(chunk(1, 1, 1, 0.1), own('wood', 0.5, 0xe8b48a), parts.length); parts.forEach((x, k) => im.setMatrixAt(k, x)); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  }
  /** başlangıç takı: iki taş kule, çizgili kubbe, ahşap pano, flama ve fenerler */
  private gate(scene: THREE.Scene, tex: Textures) {
    const T = this.T, w = T.w[0], g = new THREE.Group(), parts: [THREE.BufferGeometry, number][] = [], ni = (x: THREE.BufferGeometry) => x.toNonIndexed();
    const lg = new THREE.PlaneGeometry(w, 2.2); lg.rotateX(-Math.PI / 2); const line = new THREE.Mesh(lg, new THREE.MeshLambertMaterial({ map: tex.checker })); line.rotation.y = -Math.atan2(T.tz[0], T.tx[0]) + Math.PI / 2; line.position.set(T.x[0], T.y[0] + 0.04, T.z[0]); line.receiveShadow = true; scene.add(line);
    for (const sd of [-1, 1]) { const z = sd * (w / 2 + 2.9), put = (x: THREE.BufferGeometry, c: number, y: number) => parts.push([x.translate(0, y, z), c]);
      put(chunk(2.9, 1.0, 2.9, 0.16, 0.08, 7 + sd), 0xd9b48a, 0.2); for (let k = 0; k < 6; k++) put(chunk(2.3 - k * 0.05, 1.12, 2.3 - k * 0.05, 0.13, 0.07, k * 3 + sd + 11), k % 2 ? 0xffe9c4 : 0xefc9a0, 1.25 + k * 1.14); put(chunk(2.9, 0.5, 2.9, 0.14, 0.05, 41 + sd), 0xc8412e, 8.0); put(chunk(2.5, 0.36, 2.5, 0.1, 0.03, 45 + sd), 0xffc02a, 8.42);
      for (let k = 0; k < 6; k++) put(ni(new THREE.SphereGeometry(1.24, 5, 9, (k / 6) * Math.PI * 2, Math.PI / 3, 0, Math.PI / 2)).scale(1, 1.25, 1), k % 2 ? 0xfff3dc : 0x1f8fd0, 8.55); put(ni(new THREE.ConeGeometry(0.16, 0.9, 8)), 0xffc02a, 10.45); put(ni(new THREE.SphereGeometry(0.24, 8, 6)), 0xffc02a, 10.05);
    }
    const bw = w + 4.4; parts.push([chunk(0.6, 0.42, bw, 0.08, 0.03, 61).translate(0, 8.0, 0), 0x8a4a28], [chunk(0.6, 0.42, bw, 0.08, 0.03, 62).translate(0, 5.65, 0), 0x8a4a28]); for (let k = 0; k < 4; k++) parts.push([chunk(0.34, 0.52, bw - 0.3, 0.05, 0.035, 70 + k).translate(0, 6.06 + k * 0.52, 0), 0xc8703a]);
    const me = new THREE.Mesh(bakeParts(parts, { ground: 0, k: 0.6 }), lamVC({ det: 'stone', scale: 0.36, amt: 0.75 })); me.castShadow = true; me.receiveShadow = true; g.add(me);
    const t = tex.make(1024, 128, (c, W, H) => { c.clearRect(0, 0, W, H); let fs = 118; const font = () => `400 ${fs}px "BD Display", ui-rounded, system-ui, sans-serif`; c.font = font(); while (c.measureText('BOSPHORUS DRIFT').width > W - 40) { fs -= 3; c.font = font(); } c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 20; c.strokeStyle = '#3a1408'; c.strokeText('BOSPHORUS DRIFT', W / 2, H / 2 + 8); const gr = c.createLinearGradient(0, 16, 0, H - 12); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(0.5, '#ffd23a'); gr.addColorStop(1, '#ff7a1e'); c.fillStyle = gr; c.fillText('BOSPHORUS DRIFT', W / 2, H / 2 + 4); });
    for (const sd of [-1, 1]) { const txt = new THREE.Mesh(new THREE.PlaneGeometry(bw - 1.2, (bw - 1.2) / 8), new THREE.MeshLambertMaterial({ map: t, transparent: true, emissive: 0x332211 })); txt.position.set(sd * 0.24, 6.84, 0); txt.rotation.y = sd * Math.PI / 2; g.add(txt); }
    const body = new THREE.Mesh(mergeGeometries([-1, 1].flatMap((a) => [-0.32, 0.32].map((k) => lanternGeo().scale(1.5, 1.5, 1.5).translate(a * 0.0, 4.85, k * bw)))), lamVC({ det: 'noise' })); g.add(body); for (const k of [-0.32, 0.32]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a })); b.position.set(0, 4.85, k * bw); g.add(b); }
    g.position.set(T.x[0], T.y[0], T.z[0]); g.rotation.y = -Math.atan2(T.tz[0], T.tx[0]); scene.add(g);
  }

  private buildTunnel(scene: THREE.Scene, tex: Textures) {
    const T = this.T, arch = new Geo(); let a0 = -1, a1 = -1;
    for (let i = 0; i < this.n; i++) if (T.flags[i] & F_TUNNEL) { if (a0 < 0) a0 = i; a1 = i; }
    if (a0 < 0) return;
    const seg = 14;
    for (let i = a0; i < a1; i++) {
      const r = T.w[i] / 2 + 1.7;
      for (let k = 0; k < seg; k++) {
        const t0 = (k / seg) * Math.PI, t1 = ((k + 1) / seg) * Math.PI;
        const pt = (ii: number, th: number, rr: number) => { const c = Math.cos(th) * rr, h = Math.sin(th) * rr * 0.85; return [T.x[ii] - T.tz[ii] * c, T.y[ii] + h, T.z[ii] + T.tx[ii] * c] as const; };
        arch.quad(pt(i, t1, r), pt(i + 1, t1, r), pt(i + 1, t0, r), pt(i, t0, r), [k / seg, i / 4], [k / seg, (i + 1) / 4], [(k + 1) / seg, (i + 1) / 4], [(k + 1) / seg, i / 4]);
        arch.quad(pt(i, t0, r + 0.8), pt(i + 1, t0, r + 0.8), pt(i + 1, t1, r + 0.8), pt(i, t1, r + 0.8), [0, 0], [0, 1], [1, 1], [1, 0]);
      }
    }
    const m = new THREE.Mesh(arch.build(), new THREE.MeshLambertMaterial({ map: tex.tunnel, side: THREE.DoubleSide }));
    scene.add(m);
    // ağız cepheleri
    for (const [i, dir] of [[a0, -1], [a1, 1]] as const) {
      const g = new THREE.Group(), r = T.w[i] / 2 + 1.7, W = r + 4, H = r * 0.85 + 5;
      const sh = new THREE.Shape(); sh.moveTo(-W, -0.5); sh.lineTo(-W, H); sh.lineTo(W, H); sh.lineTo(W, -0.5); sh.lineTo(r, -0.5); sh.lineTo(r, 0);
      for (let k = 1; k < 20; k++) { const th = (k / 20) * Math.PI; sh.lineTo(Math.cos(th) * r, Math.sin(th) * r * 0.85); }
      sh.lineTo(-r, 0); sh.lineTo(-r, -0.5); sh.lineTo(-W, -0.5);
      const fg = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }); fg.translate(0, 0, -0.8);
      const face = new THREE.Mesh(fg, new THREE.MeshLambertMaterial({ color: 0xf2c6a8 })); face.castShadow = true; g.add(face);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.75), new THREE.MeshBasicMaterial({ map: tex.sign('TÜNEL', '#2f5d8a', '#fff7e8'), transparent: true }));
      sign.position.set(0, r * 0.85 + 2.4, dir * 0.82); if (dir < 0) sign.rotation.y = Math.PI; g.add(sign);
      g.position.set(T.x[i], T.y[i], T.z[i]);
      g.rotation.y = -Math.atan2(T.tz[i], T.tx[i]) + Math.PI / 2;
      scene.add(g);
    }
    // içerideki sıcak lambalar
    const lampG = new THREE.SphereGeometry(0.35, 8, 6), lampM = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
    const cnt = Math.floor((a1 - a0) / 6), lamps = new THREE.InstancedMesh(lampG, lampM, cnt * 2), mm = new THREE.Matrix4();
    for (let k = 0; k < cnt; k++) {
      const i = a0 + 3 + k * 6, r = T.w[i] / 2 + 1.2;
      for (const sd of [-1, 1]) { const c = Math.cos(sd < 0 ? 2.2 : 0.94) * r; mm.makeTranslation(T.x[i] - T.tz[i] * c, T.y[i] + r * 0.62, T.z[i] + T.tx[i] * c); lamps.setMatrixAt(k * 2 + (sd > 0 ? 1 : 0), mm); }
    }
    scene.add(lamps);
  }

  private buildSupports(scene: THREE.Scene) {
    const T = this.T, pillars: THREE.Matrix4[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    for (let i = 0; i < this.n; i += 9) {
      const f = T.flags[i];
      if (!(f & F_BRIDGE) || (f & F_SPIRAL)) continue;
      if (T.tower.r > 0 && Math.hypot(T.x[i] - T.tower.x, T.z[i] - T.tower.z) < 34) continue;
      for (const sd of [-1, 1]) {
        const d = sd * (T.w[i] / 2 - 0.5), x = T.x[i] - T.tz[i] * d, z = T.z[i] + T.tx[i] * d, top = T.y[i] - 1.2;
        const h = top + 2; if (h < 1.5) continue;
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(T.tz[i], T.tx[i]));
        m.compose(new THREE.Vector3(x, top - h / 2, z), q, sc.set(1, h, 1)); pillars.push(m.clone());
      }
    }
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(1.2, 1, 1.2), new THREE.MeshLambertMaterial({ color: 0xd9bfa0 }), pillars.length);
    pillars.forEach((mm, k) => pm.setMatrixAt(k, mm)); pm.castShadow = true; scene.add(pm);
    // sarmalın kule konsolları
    const tw = T.tower, br: THREE.Matrix4[] = [];
    for (let i = 0; i < this.n; i += 6) {
      if (!(T.flags[i] & F_SPIRAL)) continue;
      const dx = T.x[i] - tw.x, dz = T.z[i] - tw.z, r = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
      const len = r + T.w[i] / 2 - TOWER_R + 1;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a);
      const mid = TOWER_R + len / 2 - 0.5;
      m.compose(new THREE.Vector3(tw.x + Math.cos(a) * mid, T.y[i] - 2.2, tw.z + Math.sin(a) * mid), q, sc.set(len, 1.6, 1.4)); br.push(m.clone());
    }
    const bm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xe0c9ad }), br.length);
    br.forEach((mm, k) => bm.setMatrixAt(k, mm)); bm.castShadow = true; scene.add(bm);
    void F_RAMP;
  }

  private buildStartLine(scene: THREE.Scene, tex: Textures) {
    const T = this.T, i = 0, w = T.w[i];
    const lg = new THREE.PlaneGeometry(w, 2.2); lg.rotateX(-Math.PI / 2);
    const line = new THREE.Mesh(lg, new THREE.MeshLambertMaterial({ map: tex.checker }));
    line.rotation.y = -Math.atan2(T.tz[i], T.tx[i]) + Math.PI / 2;
    line.position.set(T.x[i], T.y[i] + 0.04, T.z[i]); line.receiveShadow = true; scene.add(line);
    // kemer
    const g = new THREE.Group(), pm = new THREE.MeshLambertMaterial({ color: 0xf6efe3 });
    for (const sd of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 7.5, 12), pm); p.position.set(0, 3.75, sd * (w / 2 + 2)); p.castShadow = true; g.add(p); }
    const banner = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.8, w + 5), new THREE.MeshLambertMaterial({ color: 0xe57373 }));
    banner.position.y = 7.2; g.add(banner);
    for (const sd of [-1, 1]) {
      const txt = new THREE.Mesh(new THREE.PlaneGeometry(w + 3, 1.5), new THREE.MeshBasicMaterial({ map: tex.sign('BOSPHORUS DRIFT', '#e57373', '#fff7e8'), transparent: true }));
      txt.position.set(sd * 0.27, 7.2, 0); txt.rotation.y = sd * Math.PI / 2; g.add(txt);
    }
    g.position.set(T.x[i], T.y[i], T.z[i]); g.rotation.y = -Math.atan2(T.tz[i], T.tx[i]);
    scene.add(g);
  }
}

export const TOWER_R = 8.6;
/** renkli parçaları köşe gölgesiyle tek ağda birleştirir */
export function bakeParts(parts: [THREE.BufferGeometry, number][], o: { ground?: number; k?: number; floor?: number } = {}) {
  const gs = parts.map(([g]) => { const x = g.index ? g.toNonIndexed() : g; x.deleteAttribute('uv'); return x; }), ao = vertexAO(gs, o), c = new THREE.Color();
  gs.forEach((g, i) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); c.setHex(parts[i][1]); for (let k = 0; k < n; k++) a.set([c.r, c.g, c.b], k * 3); g.setAttribute('color', new THREE.BufferAttribute(shadeColor(a, ao[i]), 3)); }); return mergeGeometries(gs)!;
}
/** altıgen sokak feneri */
export function lanternGeo() {
  const C = (a: number, b: number, h: number, y: number, s = 6) => new THREE.CylinderGeometry(a, b, h, s).translate(0, y, 0), parts: [THREE.BufferGeometry, number][] = [[C(0.10, 0.44, 0.26, 0.44), 0x2c2a44], [C(0.36, 0.30, 0.08, 0.30), 0xffc02a], [C(0.22, 0.12, 0.16, -0.36), 0x2c2a44], [C(0.03, 0.03, 0.3, 0.7, 5), 0x2c2a44]];
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; parts.push([new THREE.CylinderGeometry(0.03, 0.03, 0.62, 4).translate(Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29), 0x2c2a44]); } return bakeParts(parts);
}
/** çerçeveli ahşap tabela: yazı boyalı pano üstünde, iki yanı metal köşeli */
export function signBoard(tex: Textures, text: string, w: number, h: number, bg: string, fg: string, back = false) {
  const g = new THREE.Group(), parts: [THREE.BufferGeometry, number][] = [], f = Math.min(0.26, h * 0.16), W = 0x8a4a28; for (const s of [-1, 1]) { parts.push([chunk(w + f * 1.2, f, 0.24, 0.05, 0.02, 3 + s).translate(0, s * (h / 2), 0), W], [chunk(f, h + f * 1.6, 0.24, 0.05, 0.02, 9 + s).translate(s * (w / 2), 0, 0), W]); for (const u of [-1, 1]) parts.push([chunk(f * 1.5, f * 1.5, 0.30, 0.05, 0, 13).translate(s * (w / 2), u * (h / 2), 0), 0xffc02a]); } parts.push([chunk(w, h, 0.1, 0.02, 0, 2), 0x7a4024]);
  const m = new THREE.Mesh(bakeParts(parts, { k: 0.5 }), lamVC({ det: 'wood', scale: 0.7, amt: 0.6, obj: true })); m.castShadow = true; g.add(m); const k = 1024, kh = Math.round(k * (h / w));
  const t = tex.make(k, kh, (c, X, Y) => { c.fillStyle = bg; c.fillRect(0, 0, X, Y); for (let q = 0; q < 160; q++) { c.fillStyle = q % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,30,.06)'; const y = (q * 73) % Y; c.fillRect((q * 191) % X, y, 90 + (q * 37) % 260, 3 + (q % 4)); } let fs = Y * 0.78; const font = () => `400 ${fs}px "BD Display", ui-rounded, system-ui, sans-serif`; c.font = font(); while (fs > 20 && c.measureText(text).width > X * 0.88) { fs -= 4; c.font = font(); } c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = fs * 0.16; c.strokeStyle = 'rgba(20,14,40,.75)'; c.strokeText(text, X / 2, Y / 2 + fs * 0.07); c.fillStyle = fg; c.fillText(text, X / 2, Y / 2 + fs * 0.03); });
  for (const s of back ? [1, -1] : [1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w - f, h - f * 0.7), new THREE.MeshLambertMaterial({ map: t })); p.position.z = s * 0.062; if (s < 0) p.rotation.y = Math.PI; g.add(p); } return g;
}

/** Basit örgü biriktirici */
export class Geo {
  p: number[] = []; uv: number[] = []; idx: number[] = []; col: number[] | null = null;
  quad(a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[], ua: number[], ub: number[], uc: number[], ud: number[]) {
    const o = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d); this.uv.push(...ua, ...ub, ...uc, ...ud);
    this.idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx); g.computeVertexNormals(); return g;
  }
}

// ---------- dokular (kanvasla çizilir) ----------
export class Textures {
  asphalt = this.make(256, 512, (c, w, h) => {
    c.fillStyle = '#767d94'; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 900; k++) { const x = (k * 97) % w, y = (k * 53 + (k % 7) * 31) % h; c.fillStyle = k % 3 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'; c.fillRect(x, y, 3, 3); }
    c.fillStyle = '#f4f2ff'; c.fillRect(w * 0.035, 0, w * 0.022, h); c.fillRect(w * 0.943, 0, w * 0.022, h);
    c.fillStyle = 'rgba(244,242,255,0.9)'; for (const u of [0.335, 0.665]) c.fillRect(w * u - 3, 0, 6, h * 0.45);
  }, true);
  cobble = this.asphalt;
  curb = this.make(64, 64, (c, w, h) => { c.fillStyle = '#e8534a'; c.fillRect(0, 0, w, h / 2); c.fillStyle = '#fbf8ff'; c.fillRect(0, h / 2, w, h / 2); }, true);
  wall = this.make(128, 64, (c, w, h) => {
    c.fillStyle = '#3f6fd6'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#f7f6ff'; c.fillRect(w / 2, 0, w / 2, h);
    c.fillStyle = '#f2c94c'; c.fillRect(0, 0, w, 9); c.fillStyle = 'rgba(30,40,90,0.25)'; c.fillRect(0, h - 6, w, 6);
  }, true);
  rail = this.make(128, 64, (c, w, h) => {
    c.fillStyle = '#f7f6ff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#3f6fd6'; for (let k = 0; k < 4; k++) { c.fillRect(k * 32 + 10, 14, 12, 44); }
    c.fillStyle = '#f2c94c'; c.fillRect(0, 0, w, 9);
  }, true);
  tunnel = this.make(128, 128, (c, w, h) => { c.fillStyle = '#dccfb8'; c.fillRect(0, 0, w, h); c.fillStyle = '#b39f84'; c.fillRect(0, 0, w, 14); c.fillStyle = '#efe6d4'; c.fillRect(0, 14, w, 6); }, true);
  checker = this.make(128, 32, (c, w, h) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#3c3a47' : '#fbf6ee'; c.fillRect(x * 16, y * 16, 16, 16); } });
  private signs = new Map<string, THREE.Texture>();
  sign(text: string, bg: string, fg: string) {
    const key = text + bg; let t = this.signs.get(key);
    if (!t) {
      t = this.make(512, 112, (c, w, h) => {
        c.fillStyle = bg; rr(c, 2, 2, w - 4, h - 4, 26); c.fill();
        c.fillStyle = fg; let fs = 76; const font = () => `900 ${fs}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`; c.font = font();
        while (fs > 24 && c.measureText(text).width > w - 48) { fs -= 4; c.font = font(); }
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(text, w / 2, h / 2 + 4);
      });
      this.signs.set(key, t);
    }
    return t;
  }
  make(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, repeat = false) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d')!; draw(c, w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
}
export function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
