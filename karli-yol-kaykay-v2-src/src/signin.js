// Firebase's own code: who is writing, and the wire the live rooms hang on. No name and no password: every browser gets a number of its own and keeps it.
// A file of its own (giris.js), fetched only when a time is to be written on the board or a room is opened.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInAnonymously } from 'firebase/auth';
import { getDatabase, ref, get, set, update, remove, onValue, onChildAdded, onChildChanged, onDisconnect, goOffline, goOnline } from 'firebase/database';

let app = null,
  who = null,
  ahead = null; // how far the server's clock is ahead of this one
export async function signIn(config) {
  app ??= initializeApp(config, 'ky');
  who ??= (async () => {
    const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
    await auth.authStateReady();
    const { user } = await signInAnonymously(auth); // the one from last time, if there is one
    return { uid: user.uid, token: () => user.getIdToken() };
  })();
  try {
    return await who;
  } catch (e) {
    who = null;
    throw e;
  }
}

// the rooms, all below `root`
export async function rooms(config, root) {
  const { uid } = await signIn(config),
    db = getDatabase(app),
    at = (p) => ref(db, `${root}/${p}`);
  goOnline(db);
  if (ahead === null) {
    ahead = 0;
    onValue(ref(db, '.info/serverTimeOffset'), (s) => (ahead = Number(s.val()) || 0));
  }
  return {
    uid,
    now: () => Date.now() + ahead, // the server's clock
    get: async (p) => (await get(at(p))).val(),
    set: (p, v) => set(at(p), v),
    update: (p, v) => update(at(p), v),
    remove: (p) => remove(at(p)),
    on: (p, f, lost) => onValue(at(p), (s) => f(s.val()), lost),
    // every child as it is now and each time it changes
    each(p, f, lost) {
      const a = onChildAdded(at(p), (s) => f(s.key, s.val()), lost),
        b = onChildChanged(at(p), (s) => f(s.key, s.val()), lost);
      return () => (a(), b());
    },
    connected: (f) => onValue(ref(db, '.info/connected'), (s) => f(s.val() === true)),
    // what the server does by itself when this browser is gone
    whenGone: (p) => onDisconnect(at(p)).remove(),
    stay: (p) => onDisconnect(at(p)).cancel(),
    stamp: { '.sv': 'timestamp' },
    close: () => goOffline(db),
    open: () => goOnline(db),
  };
}
