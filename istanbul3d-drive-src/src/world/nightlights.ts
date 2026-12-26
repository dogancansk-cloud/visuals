// Gece ışıkları: minare şerefelerinde kandil halkaları, çift minareli büyük camilerde mahya (iki minare arasına
// kandillerle yazılan yazı), 15 Temmuz Şehitler Köprüsü'nün halatlarında renk değiştiren ışıklar.
// Yerler hazırlıkta (tools/prep.mjs → nightlights.json) çıkarılır; burada yalnız çizilir. Gündüz görünmez.
import * as THREE from 'three';
import { lightAdd } from './night';
import { haleTexture } from './props';

export interface NightData { minarets: number[]; mahya: number[][]; bridge: number[] }

// 5 × 9 kandil harfleri: üst satır şapka/nokta, 7 satır gövde, alt satır çengel
const F: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'], I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'], L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'], N: ['10001', '11001', '10101', '10101', '10011', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'], Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'], ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'], '-': ['00000', '00000', '00000', '01110', '00000', '00000', '00000'],
};
/** harf → [gövde, üst işaret, alt işaret] */
const glyph = (ch: string): [string[], string, string] => {
  const m: Record<string, [string, string, string]> = { 'İ': ['I', '00100', ''], 'Ş': ['S', '', '00100'], 'Ç': ['C', '', '00100'], 'Ğ': ['G', '01110', ''], 'Ü': ['U', '01010', ''], 'Ö': ['O', '01010', ''], 'Â': ['A', '00100', ''] };
  const q = m[ch]; return q ? [F[q[0]], q[1] || '00000', q[2] || '00000'] : [F[ch] || F[' '], '00000', '00000'];
};
/** bilinen mahya yazıları (kısadan uzuna); minarelerin arası kaç harfe yetiyorsa ona uyan seçilir */
const TEXTS = ['ALLAH', 'MAŞALLAH', 'BİSMİLLAH', 'HOŞ GELDİN', 'YA MUHAMMED', 'SEVELİM SEVİLELİM', 'LÂ İLÂHE İLLALLAH', 'HOŞ GELDİN RAMAZAN', 'ON BİR AYIN SULTANI', 'HOŞ GELDİN YA ŞEHR-İ RAMAZAN'];

function mahyaTexture(text: string) {
  const S = 12, cols = text.length * 6 - 1, cv = document.createElement('canvas'); cv.width = cols * S; cv.height = 9 * S; const c = cv.getContext('2d')!;
  const dot = (i: number, j: number) => { const x = (i + 0.5) * S, y = (j + 0.5) * S, g = c.createRadialGradient(x, y, 0, x, y, S * 0.62); g.addColorStop(0, 'rgba(255,244,214,1)'); g.addColorStop(0.35, 'rgba(255,214,140,0.9)'); g.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = g; c.fillRect(x - S * 0.62, y - S * 0.62, S * 1.24, S * 1.24); };
  [...text].forEach((ch, k) => { const [rows, top, bot] = glyph(ch); for (let i = 0; i < 5; i++) { if (top[i] === '1') dot(k * 6 + i, 0); if (bot[i] === '1') dot(k * 6 + i, 8); for (let j = 0; j < 7; j++) if (rows[j][i] === '1') dot(k * 6 + i, j + 1); } });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { tex: t, cols };
}

export class NightLights {
  readonly group = new THREE.Group();
  private ringMat: THREE.PointsMaterial; private bridgeMat: THREE.PointsMaterial; private mahyaMats: THREE.MeshBasicMaterial[] = [];
  /** yazılan mahyalar (denetim için): [x, z, yazı] */
  readonly mahyas: [number, number, string][] = [];
  constructor(d: NightData) {
    this.group.visible = false;
    // şerefe halkaları: her şerefenin çevresinde 10 kandil
    const rp: number[] = [], M = d.minarets;
    for (let i = 0; i + 3 < M.length; i += 4) for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + i; rp.push(M[i] + Math.cos(a) * (M[i + 3] + 0.12), M[i + 2] + 0.35, M[i + 1] + Math.sin(a) * (M[i + 3] + 0.12)); }
    const pts = (pos: number[], mat: THREE.PointsMaterial) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const p = new THREE.Points(g, mat); p.frustumCulled = false; p.renderOrder = 5; this.group.add(p); };
    // uzaktan da seçilsin diye noktalar ekranda belli bir boydan küçülmez, yakında da top gibi büyümez
    const clampSize = (m: THREE.PointsMaterial, lo: number, hi: number) => { m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <logdepthbuf_vertex>', `gl_PointSize = clamp(gl_PointSize, ${lo.toFixed(1)}, ${hi.toFixed(1)});\n#include <logdepthbuf_vertex>`); }; m.customProgramCacheKey = () => `pts${lo}-${hi}`; return m; };
    this.ringMat = lightAdd(new THREE.PointsMaterial({ map: haleTexture(false), size: 2.4, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); pts(rp, clampSize(this.ringMat, 2.2, 26));
    this.bridgeMat = lightAdd(new THREE.PointsMaterial({ map: haleTexture(false), size: 7, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); if (d.bridge.length) pts(d.bridge, clampSize(this.bridgeMat, 4.5, 34));
    // mahya: iki minarenin şerefeleri arasına asılı kandil yazısı (bir yandan düz, öbür yandan ters okunur — gerçekte de öyle)
    d.mahya.forEach(([x1, z1, x2, z2, y], n) => {
      const span = Math.hypot(x2 - x1, z2 - z1) - 5; if (span < 14) return;
      const fit = TEXTS.filter((t) => (t.length * 6 - 1) * 0.42 <= span); if (!fit.length) return; // harfler okunacak kadar iri kalsın
      const text = fit[fit.length - 1 - (n % Math.min(3, fit.length))], { tex, cols } = mahyaTexture(text), sp = Math.min(0.75, span / cols), w = cols * sp, h = 9 * sp;
      const mat = lightAdd(new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); this.mahyaMats.push(mat);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set((x1 + x2) / 2, y - h / 2 - 0.4, (z1 + z2) / 2); m.rotation.y = Math.atan2(-(z2 - z1), x2 - x1); m.renderOrder = 5; this.group.add(m);
      this.mahyas.push([m.position.x, m.position.z, text]);
    });
  }
  /** n: 0 gündüz – 1 gece; t: saniye (köprü ışıkları yavaşça renk değiştirir) */
  night(n: number, t: number) {
    this.group.visible = n > 0.05; if (!this.group.visible) return;
    this.ringMat.opacity = n; for (const m of this.mahyaMats) m.opacity = n * 0.95;
    this.bridgeMat.opacity = n; this.bridgeMat.color.setHSL((0.94 + 0.05 * Math.sin(t / 9) + 1) % 1, 0.95, 0.6);
  }
}
