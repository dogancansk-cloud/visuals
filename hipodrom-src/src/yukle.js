import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Model, doku ve ses dosyalarının adı değişmez; içerik değişince bu sayı artırılır ki tarayıcı eskisini kullanmasın.
export const SURUM = '?s=4';

/** Modelleri (at, sürücü, araba, heykeller) ve dokuları yükler. */
export async function modelleriYukle() {
  const L = new GLTFLoader();
  const [at, surucu, araba, heykel] = await Promise.all(['at', 'surucu', 'araba', 'heykel'].map(ad => L.loadAsync('model/' + ad + '.glb' + SURUM)));
  const ag = {};
  for (const g of [at, surucu, araba, heykel]) g.scene.traverse(o => {
    if (!o.isMesh) return;
    if (o.geometry.attributes.color && !o.geometry.attributes.aRenk) o.geometry.setAttribute('aRenk', o.geometry.attributes.color);
    ag[o.name] = o;
  });
  // hareketler 1. kareden başlıyor; sıfıra çek
  for (const c of at.animations) { c.tracks = c.tracks.filter(t => !t.name.endsWith('.scale')); for (const t of c.tracks) { const t0 = t.times[0]; if (t0 > 0) for (let i = 0; i < t.times.length; i++) t.times[i] -= t0; } c.resetDuration(); }
  return { at, surucu, araba, heykel, ag, H: { At: ag.HeykelAt.geometry, Toga: ag.HeykelToga.geometry, Zafer: ag.HeykelZafer.geometry } };
}
export function dokulariYukle() {
  const yuk = new THREE.TextureLoader();
  const doku = (ad, o = {}) => new Promise((res, rej) => yuk.load('doku/' + ad + SURUM, t => { t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = o.kenar ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.anisotropy = 8; res(t); }, undefined, rej));
  return Promise.all([doku('firca.jpg'), doku('kagit.jpg'), doku('hiyero.png'), doku('kabartma.png'), doku('amblem.png', { kenar: true }), doku('toz.webp', { kenar: true })])
    .then(([firca, kagit, hiyero, kabartma, amblem, toz]) => ({ firca, kagit, hiyero, kabartma, amblem, toz }));
}
