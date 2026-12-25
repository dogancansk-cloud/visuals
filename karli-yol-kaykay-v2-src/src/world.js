import * as THREE from 'three';
import { json, buf } from './assets.js';
import { smooth } from './util.js';
import { M } from './maps.js';

export const HOUSES = M.HOUSES;

export async function loadWorld() {
  const m = await json(M.dir + 'world.json'),
    b = await buf(M.dir + 'world.bin');
  const f32 = ([o, n]) => new Float32Array(b, o, n),
    i16 = ([o, n]) => new Int16Array(b, o, n),
    i8 = ([o, n]) => new Int8Array(b, o, n);
  const edge = f32(m.edge),
    snow = new Uint8Array(b, m.snowData[0], m.snowData[1]);
  const L = m.L;
  const mapS = (s) => {
    s = Math.abs(s);
    if (s > L) s = 2 * L - s;
    return Math.min(Math.max(s, 0), L - 0.3);
  }; // past its end the road is mirrored
  const lerp = (a, x) => {
    const i = Math.min(Math.max(Math.floor(x), 0), a.length - 2),
      t = Math.min(Math.max(x - i, 0), 1);
    return a[i] + (a[i + 1] - a[i]) * t;
  };
  const edges = (s) => {
    const x = mapS(s) / m.edgeStep,
      i = Math.min(Math.floor(x), edge.length / 2 - 2),
      t = x - i;
    return [edge[i * 2] * (1 - t) + edge[i * 2 + 2] * t, edge[i * 2 + 1] * (1 - t) + edge[i * 2 + 3] * t];
  };
  const [sw, sh, ss] = m.snow;
  const snowAt = (s, d) => {
    const y = Math.min(Math.max(mapS(s) / ss, 0), sh - 1.01),
      x = Math.min(Math.max(((d / m.half) * 0.5 + 0.5) * sw - 0.5, 0), sw - 1.01);
    const i = y | 0,
      j = x | 0,
      u = x - j,
      v = y - i;
    const q = (a, c) => snow[a * sw + c];
    return ((q(i, j) * (1 - u) + q(i, j + 1) * u) * (1 - v) + (q(i + 1, j) * (1 - u) + q(i + 1, j + 1) * u) * v) / 255;
  };
  const tongues = M.tongues;
  // how many metres a point lies inside a drift (negative: outside), and how far that drift reaches here
  const tongueField = (s, d) => {
    let f = -1,
      r = 0;
    for (const [s0, l, side, w] of tongues) {
      const x = (s - s0) / (l * 1.3);
      if (Math.abs(x) >= 1) continue;
      const e = edges(s)[side < 0 ? 0 : 1],
        q = w * (1 - x * x) ** 1.7 * (1 - 0.35 * x),
        v = q - (d - e) * -side;
      if (v > f) {
        f = v;
        r = q;
      }
    }
    return [Math.min(f, 3), r];
  };
  const tongueAt = (s, d) => Math.min(1, Math.max(0, tongueField(s, d)[0] / 0.45));
  const [g0, g1] = m.grip || [0.14, 0.42]; // how much snow starts to let the board slide, and how much more makes it slide fully
  const grip = (s, d) => {
    let x = (snowAt(s, d) - g0) / g1;
    x = Math.min(Math.max(x, 0), 1);
    return Math.max(x * x * (3 - 2 * x), tongueAt(s, d));
  };
  const WARP = M.WARP;
  const scenes = m.scenes.map((q, k) => {
    const S = {
      k,
      meta: q,
      m: q.m,
      s0: q.s0,
      step: q.step,
      n: q.n,
      px: f32(q.px),
      pz: f32(q.pz),
      th: f32(q.th),
      yr: f32(q.yr),
      rel: q.rel16 ? Float32Array.from(i16(q.rel16), (x) => x / 50) : f32(q.rel),
      hf: i16(q.hf),
      nxf: i8(q.nxf),
      nzf: i8(q.nzf),
      lap: i8(q.lap),
      sv: q.sv ? new Uint8Array(b, q.sv[0], q.sv[1]) : null, // Iceland: how much sun each point of the strip gets
      svf: q.svf ? new Uint8Array(b, q.svf[0], q.svf[1]) : null,
      cam: q.cam,
      warp: WARP[k],
    };
    S.warpZ = (z) => {
      if (!S.warp) return z;
      const { u0, c, w } = S.warp,
        x = (-z - u0) / w;
      const sp = x > 30 ? x : Math.log(1 + Math.exp(x));
      return z + (1 - 1 / c) * sp * w;
    };
    S.path = (s) => {
      const x = (s - S.s0) / S.step;
      return { x: lerp(S.px, x), z: lerp(S.pz, x), th: lerp(S.th, x), y: lerp(S.yr, x) };
    };
    S.sunAt = (s) => (S.sv ? S.sv[Math.min(Math.max(Math.round((s - S.s0) / S.step), 0), S.n - 1) * m.cols.length + 30] / 255 : 1);
    S.kappa = (s) => {
      const x = (s - S.s0) / S.step;
      return (lerp(S.th, x + 3) - lerp(S.th, x - 3)) / (6 * S.step);
    };
    S.relAt = (s, d) => {
      const C = m.cols,
        x = Math.min(Math.max((s - S.s0) / S.step, 0), S.n - 1.01),
        i = x | 0,
        t = x - i;
      let j = 0;
      while (j < C.length - 2 && C[j + 1] < d) j++;
      const u = Math.min(Math.max((d - C[j]) / (C[j + 1] - C[j]), 0), 1),
        W = C.length;
      const g = (a, c) => S.rel[a * W + c];
      return (g(i, j) * (1 - u) + g(i, j + 1) * u) * (1 - t) + (g(i + 1, j) * (1 - u) + g(i + 1, j + 1) * u) * t;
    };
    S.bank = (s, d) => {
      if (M.id === 'h3') return 0; // as in ground.js: the land model has the real banks
      const [a, b_] = edges(s),
        o = Math.max(a - d, d - b_, 0);
      const sm = (e0, e1, x) => {
        x = Math.min(Math.max((x - e0) / (e1 - e0), 0), 1);
        return x * x * (3 - 2 * x);
      };
      return sm(0, 0.8, o) * 0.13 + sm(0.7, 3.2, o) * 0.12 * (1 - sm(5, 14, o)) + sm(0.1, 1.5, o) * 0.05 * Math.sin(s * 0.9 + d) * Math.sin(s * 0.37 - d * 1.3);
    };
    // final position on screen space world (after shear + tele warp)
    S.at = (s, d = 0, h = 0, out = new THREE.Vector3()) => {
      const p = S.path(s),
        x = p.x + d * Math.cos(p.th),
        z = p.z + d * Math.sin(p.th);
      const y = p.y + S.relAt(s, d) + S.bank(s, d) + h;
      return out.set(x, y + S.m * z, S.warpZ(z));
    };
    level(S, HOUSES[k]);
    return S;
  });
  // a level yard under every house; the slope begins again a few metres further out
  function level(S, houses) {
    const C = m.cols,
      ground = (s, d) => {
        const p = S.path(s);
        return p.y + S.relAt(s, d) + S.m * (p.z + d * Math.sin(p.th));
      },
      yards = houses.map(([s, d, lift]) => [s, d, ground(s, d) + lift]),
      moved = [];
    for (let i = 0; i < S.n; i++)
      C.forEach((d, j) => {
        const s = S.s0 + i * S.step;
        let sum = 0,
          by = 0;
        for (const [a, b, y] of yards) {
          const k = 1 - smooth(6.5, 16, Math.hypot(s - a, d - b));
          if (k > 0) {
            sum += k;
            by += k * (y - ground(s, d));
          }
        }
        if (sum) moved.push([i * C.length + j, by / Math.max(1, sum)]);
      });
    for (const [i, by] of moved) S.rel[i] += by;
  }
  const extra = M.lit ? await json(M.dir + 'esya.json') : null; // what the map knows about the roadside
  if (m.ot) m.grass = { ot: m.ot, otData: new Uint8Array(b, m.ot.data[0], m.ot.data[1]) };
  return { meta: m, scenes, edges, edge, tongueField, snowAt: grip, half: m.half, extra };
}
export function farGeometry(S) {
  const [nr, na] = S.meta.fr,
    pos = new Float32Array(nr * na * 3),
    nor = new Float32Array(nr * na * 3),
    lap = new Float32Array(nr * na),
    sv = S.svf ? new Float32Array(nr * na) : null,
    [r0, r1, fan, cx = 0, cz = 0] = S.meta.far || [90, 6800, 64],
    idx = new Uint32Array((nr - 1) * (na - 1) * 6);
  for (let i = 0; i < nr; i++) {
    const R = Math.exp(Math.log(r0) + ((Math.log(r1) - Math.log(r0)) * i) / (nr - 1));
    for (let j = 0; j < na; j++) {
      const a = ((-fan + (2 * fan * j) / (na - 1)) * Math.PI) / 180,
        o = i * na + j;
      pos[o * 3] = cx + R * Math.sin(a);
      pos[o * 3 + 1] = S.hf[o] / 20;
      pos[o * 3 + 2] = cz - R * Math.cos(a);
      const nx = S.nxf[o] / 127,
        nz = S.nzf[o] / 127;
      nor[o * 3] = nx;
      nor[o * 3 + 2] = nz;
      nor[o * 3 + 1] = Math.sqrt(Math.max(0.02, 1 - nx * nx - nz * nz));
      lap[o] = S.lap[o] / 60;
      if (sv) sv[o] = S.svf[o] / 255;
    }
  }
  let q = 0;
  for (let i = 0; i < nr - 1; i++)
    for (let j = 0; j < na - 1; j++) {
      const a = i * na + j;
      idx[q++] = a;
      idx[q++] = a + 1;
      idx[q++] = a + na;
      idx[q++] = a + 1;
      idx[q++] = a + na + 1;
      idx[q++] = a + na;
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('aLap', new THREE.BufferAttribute(lap, 1));
  if (sv) g.setAttribute('aSv', new THREE.BufferAttribute(sv, 1));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}
