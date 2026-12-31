// The leaderboard's other end. Reading takes nothing but an address; whoever writes signs in first (signin.js, fetched only then).
// ?net=local: a make-believe board inside this browser, with the same rules, to try everything out without a server.
import { KEY } from './maps.js';
import { RULES } from './game.js';
import { PHONE } from './device.js';
import { store } from './util.js';

// the games' common Firebase project; none of this is secret, the database's own rules decide who may write what
export const CONFIG = {
    apiKey: 'AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY',
    authDomain: 'bogaz-taksi-bda1d.firebaseapp.com',
    projectId: 'bogaz-taksi-bda1d',
    appId: '1:875844678581:web:04a8db0c0e332f1c82dffc',
    databaseURL: 'https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app',
  },
  LOCAL = new URLSearchParams(location.search).get('net') === 'local';
const HERE = `${RULES}/${KEY}`,
  LONG = 9000; // milliseconds to wait for an answer
export const TOP = 50; // so many lines the board shows
export const online = LOCAL || !!window.__N; // the single-file version of the game has no board

async function ask(path, query = '', init) {
  if (LOCAL) return make(path, query, init);
  const r = await fetch(`${CONFIG.databaseURL}/ky/${path}.json${query}`, { signal: AbortSignal.timeout(LONG), cache: 'no-store', ...init });
  if (!r.ok) throw new Error('board ' + r.status);
  return r.json();
}
// Firebase's own code (signin.js); a try that failed does not stand in the way of the next one
let code = null;
export const firebase = () =>
  (code ??= import(new URL(window.__N, document.baseURI).href).catch((e) => {
    code = null;
    throw e;
  }));
async function signIn() {
  if (!LOCAL) return (await firebase()).signIn(CONFIG);
  if (!store.get('sahte.ben')) store.set('sahte.ben', 'u' + Math.random().toString(36).slice(2, 9));
  return { uid: store.get('sahte.ben'), token: async () => '' };
}

// one line of the board; whatever is not in order is left out
const line = ([id, e]) => (e && typeof e.n === 'string' && e.t > 0 ? [{ id, n: e.n, t: +e.t, falls: +e.d || 0, phone: e.c === 't', at: +e.z || 0 }] : []);
const sorted = (o) =>
  Object.entries(o || {})
    .flatMap(line)
    .sort((a, b) => a.t - b.t || a.at - b.at);

let list = null,
  read = 0;
export const net = {
  // this browser's number on the board, once it has written
  get id() {
    return store.get('no');
  },
  // the best rides, the fastest first
  async top(fresh = false) {
    if (list && !fresh && Date.now() - read < 20000) return list;
    list = sorted(await ask(HERE + '/t', `?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${TOP}`));
    read = Date.now();
    return list;
  },
  // the place a time of so many milliseconds has
  async place(t) {
    const l = await net.top();
    if (l.length < TOP || t <= l.at(-1).t) return l.filter((e) => e.t < t).length + 1;
    return Object.keys((await ask(HERE + '/t', `?orderBy=${encodeURIComponent('"t"')}&endAt=${t - 1}&limitToFirst=3000`)) || {}).length + 1;
  },
  async one(id) {
    return line([id, await ask(`${HERE}/t/${encodeURIComponent(id)}`)])[0] || null;
  },
  // the ride itself, as ghost.js packed it
  async ghost(id, t) {
    const g = await ask(`${HERE}/g/${encodeURIComponent(id)}`);
    return g && g.t === t && typeof g.k === 'string' ? g.k : null;
  },
  async send({ n, t, falls, k }) {
    const u = await signIn();
    await ask(HERE, '?auth=' + (await u.token()), {
      method: 'PATCH',
      body: JSON.stringify({ ['t/' + u.uid]: { n, t, d: Math.min(99, falls), c: PHONE ? 't' : 'b', z: { '.sv': 'timestamp' } }, ['g/' + u.uid]: { t, k } }),
    });
    store.set('no', u.uid);
    list = null;
  },
  // another name on lines already written: on every map at once
  async rename(n, maps) {
    const u = await signIn(),
      auth = '?auth=' + (await u.token());
    for (const m of maps) await ask(`${RULES}/${m}/t/${u.uid}`, auth, { method: 'PATCH', body: JSON.stringify({ n }) });
    list = null;
  },
  async erase() {
    const u = await signIn();
    await ask(HERE, '?auth=' + (await u.token()), { method: 'PATCH', body: JSON.stringify({ ['t/' + u.uid]: null, ['g/' + u.uid]: null }) });
    list = null;
  },
};

// ---------------------------------------------------------------- the make-believe board
async function make(path, query, init) {
  await new Promise((r) => setTimeout(r, 120));
  if (store.get('sahte.kopuk') === '1') throw new Error('board offline');
  const tree = JSON.parse(store.get('sahte') || '{}'),
    walk = (p) => p.split('/').reduce((n, k) => n?.[k], tree);
  if (!init) {
    const q = new URLSearchParams(query),
      v = walk(path) ?? null;
    if (!q.has('orderBy') || !v) return v;
    const most = q.has('endAt') ? +q.get('endAt') : Infinity;
    return Object.fromEntries(
      Object.entries(v)
        .filter(([, e]) => e.t <= most)
        .sort((a, b) => a[1].t - b[1].t)
        .slice(0, +q.get('limitToFirst')),
    );
  }
  const u = store.get('sahte.ben'),
    old = JSON.parse(JSON.stringify(tree));
  for (const [k, v] of Object.entries(JSON.parse(init.body))) {
    const p = `${path}/${k}`.split('/'),
      last = p.pop(),
      at = p.reduce((n, x) => (n[x] ??= {}), tree);
    if (v === null) delete at[last];
    else at[last] = v?.z ? { ...v, z: Date.now() } : v;
  }
  const [r, m] = path.split('/'),
    t = tree[r]?.[m]?.t?.[u],
    g = tree[r]?.[m]?.g?.[u],
    was = old[r]?.[m]?.t?.[u];
  if (t && (t.t !== g?.t || t.t > (was?.t ?? 6e5) || t.t < 20000 || g.k.length > 30000 || g.k.length < 200)) throw new Error('board 401');
  store.set('sahte', JSON.stringify(tree));
  return {};
}
