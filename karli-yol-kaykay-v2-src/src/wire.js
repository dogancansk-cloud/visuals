// The wire between the players of a room: Firebase, or (?net=local) the tabs of this one browser among themselves, to try it all out without a server.
import { CONFIG, LOCAL, firebase } from './net.js';

const ROOT = 'ky/oda';
export async function openWire() {
  if (LOCAL) return tabs();
  return (await firebase()).rooms(CONFIG, ROOT);
}

// every tab keeps the whole tree; what one writes is told to the others
const uid = 's' + Math.random().toString(36).slice(2, 9);
async function tabs() {
  const line = new BroadcastChannel('karliyol.oda'),
    gone = new Set();
  let tree = {},
    subs = [],
    asked = false;
  const keys = (p) => p.split('/').filter(Boolean),
    look = (p) => keys(p).reduce((n, k) => n?.[k], tree) ?? null,
    copy = (v) => (v === null || v === undefined ? null : JSON.parse(JSON.stringify(v), (_, x) => (x?.['.sv'] ? Date.now() : x)));
  function put(p, v) {
    const k = keys(p),
      last = k.pop();
    let n = tree;
    const way = [];
    for (const x of k) {
      way.push([n, x]);
      n = n[x] ??= {};
    }
    if (v === null) delete n[last];
    else n[last] = v;
    for (const [m, x] of way.reverse()) if (!Object.keys(m[x]).length) delete m[x]; // an empty branch is no branch
  }
  // o: { path: value }, all at once
  function write(o, mine = true) {
    if (mine) o = Object.fromEntries(Object.entries(o).map(([p, v]) => [p, copy(v)]));
    const at = Object.keys(o);
    for (const p of at) put(p, copy(o[p]));
    if (mine) line.postMessage({ o });
    for (const s of [...subs]) if (at.some((p) => `${p}/`.startsWith(`${s.p}/`) || `${s.p}/`.startsWith(`${p}/`))) s.run();
  }
  line.onmessage = ({ data }) => {
    if (data.ask) line.postMessage({ tree });
    else if (data.tree) {
      if (!asked) tree = data.tree;
      asked = true;
    } else write(data.o, false);
  };
  line.postMessage({ ask: 1 });
  for (let i = 0; i < 20 && !asked; i++) await new Promise((r) => setTimeout(r, 120)); // a busy tab may take its time to answer
  asked = true;
  const clear = () => {
    if (gone.size) write(Object.fromEntries([...gone].map((p) => [p, null])));
    gone.clear();
  };
  addEventListener('pagehide', clear);
  const sub = (p, run) => {
    const s = { p, run };
    subs.push(s);
    return () => (subs = subs.filter((x) => x !== s));
  };
  return {
    uid,
    now: () => Date.now(),
    get: async (p) => copy(look(p)),
    set: async (p, v) => write({ [p]: v }),
    update: async (p, o) => write(Object.fromEntries(Object.entries(o).map(([k, v]) => [`${p}/${k}`, v]))),
    remove: async (p) => write({ [p]: null }),
    on(p, f) {
      f(copy(look(p)));
      return sub(p, () => f(copy(look(p))));
    },
    each(p, f) {
      const seen = new Map(),
        run = () => {
          for (const [k, v] of Object.entries(look(p) || {})) {
            const s = JSON.stringify(v);
            if (seen.get(k) !== s) {
              seen.set(k, s);
              f(k, copy(v));
            }
          }
        };
      run();
      return sub(p, run);
    },
    connected(f) {
      f(true);
      return () => {};
    },
    whenGone: async (p) => gone.add(p),
    stay: async (p) => gone.delete(p),
    stamp: { '.sv': 'timestamp' },
    close: clear,
    open() {},
  };
}
