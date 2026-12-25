// Falls. The motion was computed beforehand with a body of fifteen weighted parts, its joints and the ground (character tools, dus/):
// sixty moments a second, eight different falls. Here the one that fits is chosen and read; nothing is drawn.
import { Quaternion } from 'three';
import { clamp, smooth } from './util.js';

const BLEND = 0.13, // seconds in which the pose he was in passes into the recorded motion
  CM = 20, // the recording's units: twentieths of a centimetre, 1/32767, 1/10000
  ONE = 32767,
  PART = 10000;

// data: rows = moments, columns = hip (right, up, ahead), a quaternion per body part, board (right, up, ahead, quaternion), how much of every fall shape
export function makeFalls(data, meta) {
  const { cols, parts, list, shapes } = meta,
    now = {
      name: '',
      no: -1, // which of the falls
      hit: 0, // when the body strikes the ground
      w: 0, // 0..1: how much of the recording counts
      side: 0, // metres right of / ahead of where the rules have him
      ahead: 0,
      up: 0, // height of the hip in cm
      turn: Object.fromEntries(parts.map((p) => [p, new Quaternion()])),
      board: { side: 0, ahead: 0, up: 0, turn: new Quaternion() },
      shape: new Float32Array(shapes),
    };
  let rec = null;

  // which fall: over the outer edge of the road, or (H) thrown over by a board that slid across the snow and suddenly grips.
  // G.which: a ride that is ridden again falls as it fell then
  function begin(G) {
    const caught = Math.abs(G.slip) > 0.3 && G.snow < 0.6,
      side = caught ? -G.fdir : G.fdir, // the grip throws him to the side he was not leaning to
      kind = (caught ? 'H' : '') + (side > 0 ? 'R' : 'L'),
      v = G.v + (Math.random() - 0.5) * 3;
    rec = list[G.which] || list.filter((q) => q.kind === kind).reduce((a, b) => (Math.abs(b.v - v) < Math.abs(a.v - v) ? b : a));
    now.name = rec.name;
    now.no = list.indexOf(rec);
    now.hit = rec.hit;
    return read(0);
  }
  // t: seconds since he lost the board
  function read(t) {
    const x = clamp(t * 60, 0, rec.n - 1.001),
      i = Math.floor(x),
      u = x - i,
      a = (rec.row + i) * cols,
      b = a + cols,
      num = (c, k) => (data[a + c] * (1 - u) + data[b + c] * u) / k,
      quat = (q, c) => q.set(num(c, ONE), num(c + 1, ONE), num(c + 2, ONE), num(c + 3, ONE)).normalize(); // neighbours lie close together and share the sign
    now.w = smooth(0, BLEND, t);
    now.side = num(0, CM * 100);
    now.up = num(1, CM);
    now.ahead = num(2, CM * 100);
    let c = 3;
    for (const p of parts) {
      quat(now.turn[p], c);
      c += 4;
    }
    now.board.side = num(c, CM * 100);
    now.board.up = num(c + 1, CM);
    now.board.ahead = num(c + 2, CM * 100);
    quat(now.board.turn, c + 3);
    c += 7;
    for (let k = 0; k < shapes; k++) now.shape[k] = num(c + k, PART);
    return now;
  }
  return { begin, read, now };
}
