import * as THREE from 'three';
import { json, buf } from './assets.js';
import { smooth } from './util.js';
import { M } from './maps.js';

export const HOUSES = M.HOUSES;
const t0 = new THREE.Vector3(),
  t1 = new THREE.Vector3();
// least squares: y = c0 + c1 z + c2 z^2 + ... (n terms; z divided by sc while solving, to keep the sums small)
function poly(zs, ys, n, sc = 1) {
  const A = Array.from({ length: n }, () => new Float64Array(n + 1));
  zs.forEach((z, q) => {
    const t = z / sc,
      pw = [1];
    for (let i = 1; i < n; i++) pw.push(pw[i - 1] * t);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) A[i][j] += pw[i] * pw[j];
      A[i][n] += pw[i] * ys[q];
    }
  });
  for (let i = 0; i < n; i++) {
    let b = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[b][i])) b = r;
    [A[i], A[b]] = [A[b], A[i]];
    for (let r = 0; r < n; r++)
      if (r !== i && A[i][i]) {
        const f = A[r][i] / A[i][i];
        for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c];
      }
  }
  return A.map((r, i) => (r[i] ? r[n] / r[i] : 0) / sc ** i);
}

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
  const WARP = M.WARP,
    trial = new URLSearchParams(location.search).get('egim'); // ?egim=0.05: try another slope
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
    // The slope the map gives its road (maps.js LIFT; glsl.js liftAt is the same sum for the graphics card). The filmed roads are level or climb a little; here the
    // land under and beside the road is raised towards the start by as much as it takes for the road to fall by the wanted slope all the way: a height for every z
    // (a polynomial through what each row of the road needs), full near the road, fading out to the sides, so far land and the sea stay where they are.
    const Lf = M.LIFT?.[k],
      row = (v) => Math.min(Math.max(Math.round((v - q.s0) / q.step), 0), q.n - 1);
    S.liftU = { on: 0, zf: 0, sc: 1, zr: [0, 1], a: [0, 0, 0, 0], b: [0, 0, 0, 0], x: [0, 0, 0, 0], w: [0, 1, 0, 0], h: 0 };
    if (Lf && trial !== '0') {
      const i0 = row(Lf.from ?? M.START),
        i1 = row(Lf.to ?? M.FINISH),
        ia = Math.max(i0 - Math.round((Lf.back ?? 200) / q.step), 0),
        ib = Math.min(i1 + Math.round((Lf.on ?? 160) / q.step), q.n - 1),
        net = (sAt) => {
          if (trial !== null) return +trial;
          const N = Lf.net;
          if (!Array.isArray(N)) return N;
          let n = 0;
          while (n < N.length - 2 && sAt > N[n + 1][0]) n++;
          const t = Math.min(Math.max((sAt - N[n][0]) / (N[n + 1][0] - N[n][0]), 0), 1);
          return N[n][1] + (N[n + 1][1] - N[n][1]) * t;
        },
        real = (i) => {
          // the filmed road's own height, without its small ups and downs
          let sum = 0,
            c = 0;
          for (let r = Math.max(i - 22, 0); r <= Math.min(i + 22, q.n - 1); r++, c++) sum += S.yr[r] + q.m * S.pz[r];
          return sum / c;
        },
        zs = [],
        xs = [],
        hs = [],
        yf = real(i1);
      let acc = 0;
      const need = new Float64Array(q.n);
      for (let i = i1 + 1; i <= ib; i++) need[i] = acc -= net(q.s0 + i * q.step) * q.step; // past the finish it goes on down
      acc = 0;
      for (let i = i1 - 1; i >= ia; i--) need[i] = acc += net(q.s0 + i * q.step) * q.step;
      for (let i = ia; i <= ib; i += 2) {
        zs.push(S.pz[i]);
        xs.push(S.px[i]);
        hs.push(need[i] + yf - real(i));
      }
      const zf = S.pz[i1],
        sc = S.pz[i0] - zf || 1,
        P = poly(
          zs.map((z) => (z - zf) / sc),
          hs,
          7,
        );
      S.liftU = {
        on: 1,
        zf,
        sc,
        zr: [Math.min(S.pz[ia], S.pz[ib]), Math.max(S.pz[ia], S.pz[ib])],
        a: P.slice(0, 4),
        b: [...P.slice(4), 0],
        x: poly(zs, xs, 4, Math.max(...zs.map(Math.abs), 1)),
        w: [Lf.r0 ?? 260, Lf.r1 ?? 2400, m.sea ?? 0, Lf.sea?.[0] ?? 0],
        h: m.sea !== undefined && Lf.sea ? Lf.sea[1] : 0,
      };
    }
    const soft = (x) => (x > 30 ? x : Math.log(1 + Math.exp(x))),
      step01 = (a, b, x) => {
        x = Math.min(Math.max((x - a) / (b - a), 0), 1);
        return x * x * (3 - 2 * x);
      };
    S.lift = (x, y, z) => {
      const { on, zf, sc, zr, a, b, x: X, w: Wd, h: H } = S.liftU;
      if (!on) return 0;
      let zz = zr[1] - 55 * soft((zr[1] - z) / 55);
      zz = zr[0] + 55 * soft((zz - zr[0]) / 55);
      const t = (zz - zf) / sc,
        h = a[0] + t * (a[1] + t * (a[2] + t * (a[3] + t * (b[0] + t * (b[1] + t * b[2])))));
      let w = 1 - step01(Wd[0], Wd[1], Math.abs(x - (((X[3] * z + X[2]) * z + X[1]) * z + X[0])));
      if (H > 0) w *= Math.min(Math.max((y - Wd[2] - Wd[3]) / (H - Wd[3]), 0), 1);
      return h * w;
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
      const y = p.y + S.relAt(s, d) + S.bank(s, d);
      return out.set(x, y + h + S.m * z + S.lift(x, y, z), S.warpZ(z));
    };
    // how steep the road is here: metres of height lost in a metre of road (uphill: negative)
    S.fall = (s) => (S.at(s - 2, 0, 0, t0).y - S.at(s + 2, 0, 0, t1).y) / 4;
    level(S, HOUSES[k]);
    return S;
  });
  // a level yard under every house; the slope begins again a few metres further out
  function level(S, houses) {
    const C = m.cols,
      ground = (s, d) => {
        const p = S.path(s),
          y = p.y + S.relAt(s, d),
          z = p.z + d * Math.sin(p.th);
        return y + S.m * z + S.lift(p.x + d * Math.cos(p.th), y, z);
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
