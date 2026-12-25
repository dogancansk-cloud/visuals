// Beside the Westfjords road, as the film shows it: yellow edge posts, the power line on its grey poles, and the farm Fossá: a hut and a picket fence, the white house, barns
import * as THREE from 'three';
import { wireVS, wireFS } from './shaders.js';

const YELLOW = [0.98, 0.69, 0.06, 6],
  CREAM = [0.9, 0.87, 0.79, 6],
  GREY = [0.62, 0.66, 0.68, 0],
  BAND = [0.45, 0.52, 0.55, 0],
  POLE = [0.73, 0.71, 0.68, 2],
  BEAM = [0.42, 0.38, 0.35, 2],
  GLASS = [0.12, 0.3, 0.26, 0],
  BOX = [0.5, 0.55, 0.57, 1],
  STEEL = [0.5, 0.53, 0.56, 1],
  PICKET = [0.13, 0.17, 0.15, 0],
  WALL = [0.9, 0.92, 0.93, 0],
  SIDING = [0.86, 0.84, 0.77, 5],
  ROOF = [0.5, 0.6, 0.7, 0],
  SNOWROOF = [0.8, 0.84, 0.87, 0],
  TRIM = [0.24, 0.3, 0.36, 0],
  PANE = [0.14, 0.19, 0.24, 0],
  WEATHERED = [0.6, 0.56, 0.5, 2];

export function buildCoast({ W, S, U, at, put, group, random, tools: { tube, box, merge, paint, roundStone } }) {
  const X = W.extra,
    R = random(907),
    V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
    last = S.s0 + (S.n - 4) * S.step;
  // a flat thing cut out of a sheet: its outline, how thick, where
  const plate = (pts, t, c) =>
    paint(
      new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: t, bevelEnabled: false }).translate(0, 0, -t / 2),
      c,
    );
  // ---- edge posts: a slat 10 cm wide, cut slantwise at the top, higher on the side away from the road
  const w = 0.052,
    post = (body, cap, band) => {
      const g = [
        plate(
          [
            [-w, -0.35],
            [w, -0.35],
            [w, 0.99],
            [-w, 0.93],
          ],
          0.022,
          body,
        ),
        plate(
          [
            [-w, 0.93],
            [w, 0.99],
            [w, 1.12],
            [-w, 1.05],
          ],
          0.024,
          cap,
        ),
        plate(
          [
            [-w, 1.05],
            [w, 1.12],
            [w, 1.135],
            [-w, 1.065],
          ],
          0.026,
          body,
        ),
      ];
      if (band)
        g.push(
          plate(
            [
              [-w - 0.001, 0.76],
              [w + 0.001, 0.79],
              [w + 0.001, 0.86],
              [-w - 0.001, 0.83],
            ],
            0.026,
            BAND,
          ),
        );
      return merge(g);
    },
    // [along, across, 1: a pale one (seen from behind, or older), 0: yellow]: where the film shows their feet
    row = (list, pale, turn) =>
      list.filter(([s, , p]) => !!p === pale && s > S.s0 + 6 && s < last).map(([s, d]) => at(s, d, -0.02, turn + (R() - 0.5) * 0.22, (R() - 0.5) * 0.09));
  put(post(YELLOW, GREY, false), row(X.right, false, 0));
  put(post(CREAM, GREY, false), row(X.right, true, 0));
  put(post(YELLOW, BAND, true), row(X.left, false, Math.PI));
  put(post(CREAM, BAND, true), row(X.left, true, Math.PI));
  // ---- the power line: single poles, two metres of crossarm with three insulators, three thin wires from pole to pole
  const wire = [],
    span = (a, b, sag, n = 14) => {
      for (let k = 0; k < n; k++)
        for (const e of [k, k + 1]) {
          const t = e / n;
          wire.push(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - 4 * t * (1 - t) * sag, a.z + (b.z - a.z) * t);
        }
    },
    pole = merge([
      tube(0.15, 0.105, 10.1, -0.5, POLE, 10),
      box(2.1, 0.11, 0.1, 0, 9.05, 0.12, BEAM),
      ...[-0.95, 0.95].map((x) => tube(0.045, 0.05, 0.2, 9.1, GLASS, 7).translate(x, 0, 0.12)),
      tube(0.045, 0.05, 0.2, 9.6, GLASS, 7),
    ]),
    feet = X.line.map(([s, d]) => S.at(s, d, 0, V())),
    yaw = feet.map((_, i) => {
      const a = feet[Math.max(0, i - 1)],
        b = feet[Math.min(feet.length - 1, i + 1)];
      return Math.atan2(b.x - a.x, b.z - a.z);
    }),
    end = (i, k) => (k ? V(k * 0.95 * Math.cos(yaw[i]), 9.3, -k * 0.95 * Math.sin(yaw[i])) : V(0, 9.8, 0)).add(feet[i]),
    q = new THREE.Quaternion();
  put(
    pole,
    feet.map((p, i) => new THREE.Matrix4().compose(p, q.setFromEuler(new THREE.Euler(0, yaw[i], 0)).clone(), V(1, 1, 1))),
  );
  for (let i = 0; i < feet.length - 1; i++) for (const k of [-1, 0, 1]) span(end(i, k), end(i + 1, k), end(i, k).distanceTo(end(i + 1, k)) * 0.013);
  // from the pole on the slope the farm's branch crosses the road to the pair of poles that carries the transformer
  const [ts, td] = X.trafo,
    near = X.line.reduce((a, q, i) => (Math.abs(q[0] - ts) < Math.abs(X.line[a][0] - ts) ? i : a), 0),
    leg = (x, lean) => tube(0.14, 0.11, 9.2, -0.5, POLE, 10).applyMatrix4(new THREE.Matrix4().makeRotationZ(lean)).translate(x, 0, 0);
  put(
    merge([
      leg(-0.95, -0.02),
      leg(0.95, 0.02),
      box(2.5, 0.2, 0.2, 0, 8.6, 0, BEAM),
      box(0.62, 0.95, 0.5, 0.28, 5.95, 0, BOX),
      box(1.9, 0.09, 0.09, 0, 5.45, 0.18, BEAM),
      box(1.9, 0.09, 0.09, 0, 6.05, 0.18, BEAM),
      ...[0.1, 0.28, 0.46].map((x) => tube(0.035, 0.05, 0.32, 6.42, GREY, 7).translate(x, 0, 0)),
      ...[-0.9, 0, 0.9].map((x) => tube(0.05, 0.06, 0.2, 8.7, GLASS, 7).translate(x, 0, 0)),
    ]),
    [at(ts, td, 0, 0.35, 0)],
  );
  const top = S.at(ts, td, 8.85, V());
  span(end(near, 1), top, 0.5);
  // ---- broken rock along the hill's edge where it stands against the sky: for every metre of road the highest line one sees from 80 m before it
  const lumps = [],
    eye = V();
  for (let s = 196; s < 436; s += 1.7) {
    S.at(s - 80, 0, 1.6, eye);
    let d = -20,
      best = -9;
    for (let e = -14; e > -150; e -= 2) {
      const p = S.at(s, e, 0, V()),
        k = (p.y - eye.y) / Math.hypot(p.x - eye.x, p.z - eye.z);
      if (k > best) {
        best = k;
        d = e;
      }
    }
    for (let i = 0; i < 2; i++) {
      if (R() < 0.38) continue;
      const r = 0.22 + R() ** 2.2 * 0.85,
        p = S.at(s + R() * 1.7, d + (R() - 0.6) * 5, r * 0.18, V());
      lumps.push(
        new THREE.Matrix4().compose(
          p,
          q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.6, R() * 6.3, (R() - 0.5) * 0.6)).clone(),
          V(r * (0.9 + R() * 0.8), r * (0.45 + R() * 0.45), r * (0.8 + R() * 0.6)),
        ),
      );
    }
  }
  put(paint(roundStone(1), [0.33, 0.31, 0.3, 7]), lumps);
  // ---- the farm. Fences: dark pickets
  const pickets = [];
  for (const [a, b] of X.fence) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]),
      turn = Math.atan2(b[0] - a[0], b[1] - a[1]);
    for (let x = 0; x < len; x += 0.185)
      pickets.push(at(a[0] + ((b[0] - a[0]) * x) / len, a[1] + ((b[1] - a[1]) * x) / len, -0.03 + (R() - 0.5) * 0.05, turn, (R() - 0.5) * 0.05));
  }
  put(
    merge([box(0.095, 1.5, 0.02, 0, 0.75, 0, PICKET), box(0.19, 0.08, 0.04, 0, 0.42, -0.03, PICKET), box(0.19, 0.08, 0.04, 0, 1.12, -0.03, PICKET)]),
    pickets,
  );
  // a building: walls, a gable roof over them (its ridge runs along x), windows [x along the wall, which long side, width, height, how high] and gable windows
  const house = ({ w, d, h, rise, wall, roof, over = 0.3, wins = [], ends = [], door }) => {
    const g = [box(w, h + 1.2, d, 0, (h - 1.2) / 2, 0, wall)],
      e = -over * (rise / (d / 2)),
      sheet = (pts, len, c, x = 0) => {
        const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
        g.push(
          paint(
            new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false })
              .translate(0, h, -len / 2)
              .rotateY(Math.PI / 2)
              .translate(x, 0, 0),
            c,
          ),
        );
      };
    sheet(
      [
        [-d / 2, 0],
        [0, rise],
        [d / 2, 0],
      ],
      w,
      wall,
    );
    const o = d / 2 + over;
    sheet(
      [
        [-o, e],
        [0, rise],
        [o, e],
        [o, e + 0.09],
        [0, rise + 0.1],
        [-o, e + 0.09],
      ],
      w + over * 2,
      roof,
    );
    for (const x of [-1, 1])
      sheet(
        [
          [-o, e - 0.1],
          [0, rise - 0.08],
          [o, e - 0.1],
          [o, e + 0.1],
          [0, rise + 0.11],
          [-o, e + 0.1],
        ],
        0.06,
        TRIM,
        x * (w / 2 + over),
      );
    for (const [x, side, ww, wh, y] of wins)
      g.push(
        box(ww + 0.18, wh + 0.18, 0.14, x, y, side * (d / 2), WALL),
        box(ww, wh, 0.26, x, y, side * (d / 2), PANE),
        box(0.07, wh, 0.38, x + ww * 0.12, y, side * (d / 2), WALL),
      ); // well apart, or they flicker through each other from afar
    for (const [z, side, ww, wh, y] of ends) g.push(box(0.2, wh, ww, side * (w / 2), y, z, PANE), box(0.32, wh, 0.07, side * (w / 2), y, z, WALL));
    if (door) g.push(box(0.12, 1.85, 1.1, door * (w / 2), 0.95, 0, WALL), box(0.24, 0.95, 0.72, door * (w / 2), 1.25, 0, PANE));
    return merge(g);
  };
  // the hut stands with its ridge along the road and its door towards the oncoming car
  const along = Math.PI / 2;
  put(house({ w: 3.4, d: 2.7, h: 1.95, rise: 0.62, wall: SIDING, roof: ROOF, over: 0.28, door: 1 }), [at(X.hut[0], X.hut[1], 0.05, along - 0.12, 0)]);
  const [hs, hd, ht] = X.house;
  put(
    house({
      w: 15.5,
      d: 8.4,
      h: 2.65,
      rise: 1.35,
      wall: WALL,
      roof: SNOWROOF,
      over: 0.45,
      wins: [
        [-4.6, 1, 1.5, 1.15, 1.6],
        [-0.4, 1, 1.5, 1.15, 1.6],
        [4.2, 1, 0.9, 0.8, 1.7],
        [-4, -1, 1.5, 1.1, 1.6],
        [3, -1, 1.5, 1.1, 1.6],
      ],
      ends: [
        [-1.7, 1, 1.5, 1.15, 1.6],
        [1.9, 1, 1.5, 1.15, 1.6],
        [0, -1, 1.4, 1.1, 1.6],
      ],
    }),
    [at(hs, hd, 0.1, ht, 0)],
  );
  put(
    house({
      w: 9,
      d: 5.6,
      h: 2.5,
      rise: 0.8,
      wall: WALL,
      roof: SNOWROOF,
      over: 0.35,
      wins: [
        [-2.4, 1, 0.8, 0.7, 1.7],
        [1.6, 1, 0.8, 0.7, 1.7],
      ],
    }),
    [at(hs + 4.8, hd - 10.5, 0.1, ht, 0)],
  );
  for (const [s, d, len, dep, h, t] of X.barn)
    put(house({ w: len, d: dep, h, rise: dep * 0.16, wall: [0.72, 0.75, 0.76, 0], roof: [0.56, 0.58, 0.58, 0], over: 0.4, ends: [[0, 1, 2.6, 2.4, 1.3]] }), [
      at(s, d, 0, along + t, 0),
    ]);
  // garden stakes, and the two thin sign poles at the farm's turning
  put(
    tube(0.045, 0.04, 1.35, -0.3, WEATHERED, 7),
    X.stakes.map(([s, d]) => at(s, d, 0, 0, (R() - 0.5) * 0.12)),
  );
  put(
    merge([tube(0.034, 0.034, 2.9, -0.4, STEEL, 9), box(0.02, 0.42, 0.62, 0.05, 2.2, 0, BOX)]),
    X.sign.map(([s, d], i) => at(s, d, 0, 0.12 - i * 0.3, 0.015)),
  );
  const lines = new THREE.BufferGeometry();
  lines.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
  const lm = new THREE.LineSegments(
    lines,
    new THREE.ShaderMaterial({ vertexShader: wireVS, fragmentShader: wireFS, uniforms: { ...U }, transparent: true, depthWrite: false }),
  );
  lm.frustumCulled = false;
  group.add(lm);
  return group;
}
