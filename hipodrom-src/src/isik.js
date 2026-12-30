import * as THREE from 'three';
import { G } from './boya.js';

const _v = new THREE.Vector3();
/** Güneş ve üç gölge haritası: yakın ve orta her karede (at, araba, sürücü), uzak bir kez (yapılar). */
export class Isik {
  constructor(sahne, o = {}) {
    this.L = G.uGunes.value;
    const by = o.yakin || 4096, bo = o.orta || 2048, bu = o.uzak || [8192, 2048];
    const yap = (w, h) => { const l = new THREE.DirectionalLight(0xffffff, 0); l.castShadow = true; l.shadow.mapSize.set(w, h); sahne.add(l, l.target); return l; };
    this.yakin = yap(by, by); this.orta = yap(bo, bo); this.uzak = yap(bu[0], bu[1]);
    this.uzak.shadow.autoUpdate = false;
    // gölge kameralarının eksenleri (üçü de aynı yöne bakar)
    this.z = this.L.clone(); this.x = new THREE.Vector3(0, 1, 0).cross(this.z).normalize(); this.y = this.z.clone().cross(this.x);
    this._kur(this.yakin, 34, by); this._kur(this.orta, 150, bo); this._uzakKur();
    G.uGolgeBoy.value.set(1 / by, 1 / bo, 1 / bu[0], 1 / bu[1]);
    G.uGYM.value = this.yakin.shadow.matrix; G.uGOM.value = this.orta.shadow.matrix; G.uGUM.value = this.uzak.shadow.matrix;
  }
  _kur(l, yari, boy) {
    const c = l.shadow.camera; c.left = -yari; c.right = yari; c.top = yari; c.bottom = -yari; c.near = 60; c.far = 420; c.updateProjectionMatrix();
    l.userData.piksel = 2 * yari / boy;
  }
  _uzakKur() {
    const m = new THREE.Vector3(0, 10, 28), goz = m.clone().addScaledVector(this.L, 420), a = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9];
    for (const x of [-66, 66]) for (const y of [-1, 38]) for (const z of [-216, 272]) {
      const d = _v.set(x, y, z).sub(goz), px = d.dot(this.x), py = d.dot(this.y), pz = -d.dot(this.z);
      a[0] = Math.min(a[0], px); a[1] = Math.max(a[1], px); a[2] = Math.min(a[2], py); a[3] = Math.max(a[3], py); a[4] = Math.min(a[4], pz); a[5] = Math.max(a[5], pz);
    }
    const c = this.uzak.shadow.camera; c.left = a[0] - 2; c.right = a[1] + 2; c.bottom = a[2] - 2; c.top = a[3] + 2; c.near = a[4] - 5; c.far = a[5] + 5; c.updateProjectionMatrix();
    this.uzak.position.copy(goz); this.uzak.target.position.copy(m);
    this.uzakOlcu = [(c.right - c.left) / this.uzak.shadow.mapSize.x, (c.top - c.bottom) / this.uzak.shadow.mapSize.y];
  }
  /** Hareketli gölge kutularını oyuncunun önüne taşır (titremesin diye piksel ızgarasına oturtulur). */
  guncelle(p, f) {
    const yer = (l, ileri) => {
      _v.copy(p).addScaledVector(f, ileri); _v.y = 0; const px = l.userData.piksel;
      const cx = Math.round(_v.dot(this.x) / px) * px, cy = Math.round(_v.dot(this.y) / px) * px, cz = _v.dot(this.z);
      l.target.position.set(0, 0, 0).addScaledVector(this.x, cx).addScaledVector(this.y, cy).addScaledVector(this.z, cz);
      l.position.copy(l.target.position).addScaledVector(this.L, 240);
    };
    yer(this.yakin, 12); yer(this.orta, 55);
    G.uGY.value = this.yakin.shadow.map ? this.yakin.shadow.map.texture : null;
    G.uGO.value = this.orta.shadow.map ? this.orta.shadow.map.texture : null;
    G.uGU.value = this.uzak.shadow.map ? this.uzak.shadow.map.texture : null;
  }
  /** Duran yapıların gölgesini bir kez çizer. */
  pisir(renderer, sahne, kamera, duran, oynak) {
    duran.traverse(o => { if (o.isMesh && !o.userData.golgesiz) o.castShadow = true; });
    const g = oynak.visible; oynak.visible = false;
    this.uzak.shadow.needsUpdate = true; renderer.render(sahne, kamera);
    duran.traverse(o => { if (o.isMesh) o.castShadow = false; });
    oynak.visible = g; G.uGU.value = this.uzak.shadow.map ? this.uzak.shadow.map.texture : null;
  }
}
