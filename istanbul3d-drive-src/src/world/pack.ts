// Sıkı geometri: ortak köşe bir kez yazılır (indisli), normal ve renk bayt olarak saklanır. Her üçgene üç ayrı köşe yazan ve hep ondalık sayı kullanan düzenin
// yaklaşık dörtte biri kadar yer tutar: telefonda bellek dolunca Safari sayfayı kapatıyor. Ekran kartına giden veri ve köşe hesabı da azalır.
// Bina işçisi de kullandığı için burada three.js yok; ekran kartı geometrisine packed.ts çevirir.

/** biriken geometri (işçiden ana iş parçacığına da bu gider). f: köşe başına konum + ek sayılar, n: normal + etiket, c: renk + ışıma, i: üçgenler */
export interface Packed { f: Float32Array; n: Int8Array; c: Uint8Array; i: Uint16Array | Uint32Array }
const LOOK = 24; // yeni köşe, son yazılan bu kadar köşeyle karşılaştırılır (şeritte, boruda, duvarda ortak köşe hep yakındadır)

export class Packer {
  /** köşe ve indis sayısı */
  n = 0; m = 0;
  /** eklenecek köşenin konumdan sonraki sayıları (uv gibi): vert'ten önce doldurulur */
  readonly ex: Float32Array;
  private cap = 256; private f: Float32Array; private nb: Int8Array; private nw: Int32Array; private cb: Uint8Array; private cw: Int32Array; private i = new Uint32Array(1024); private readonly S: number;
  /** extra: konumdan sonra köşe başına kaç sayı var */
  constructor(extra = 0) {
    this.S = 3 + extra; this.ex = new Float32Array(extra); this.f = new Float32Array(this.cap * this.S);
    this.nb = new Int8Array(this.cap * 4); this.nw = new Int32Array(this.nb.buffer); this.cb = new Uint8Array(this.cap * 4); this.cw = new Int32Array(this.cb.buffer);
  }
  private grow() {
    this.cap *= 2; const f = new Float32Array(this.cap * this.S), nb = new Int8Array(this.cap * 4), cb = new Uint8Array(this.cap * 4); f.set(this.f); nb.set(this.nb); cb.set(this.cb);
    this.f = f; this.nb = nb; this.nw = new Int32Array(nb.buffer); this.cb = cb; this.cw = new Int32Array(cb.buffer);
  }
  /** köşe: konum, normal, renk (0-1), etiket (-128…127 tam sayı), ışıma (0-1). Aynısı az önce yazıldıysa onun numarası döner */
  vert(x: number, y: number, z: number, nx: number, ny: number, nz: number, r = 0, g = 0, b = 0, tag = 0, glow = 0): number {
    if (this.n === this.cap) this.grow();
    const { f, nb, nw, cb, cw, ex, S, n } = this, o = n * S, q = n * 4;
    f[o] = x; f[o + 1] = y; f[o + 2] = z; for (let k = 3; k < S; k++) f[o + k] = ex[k - 3];
    nb[q] = Math.round(nx * 127); nb[q + 1] = Math.round(ny * 127); nb[q + 2] = Math.round(nz * 127); nb[q + 3] = tag;
    cb[q] = Math.min(255, r * 255 + 0.5); cb[q + 1] = Math.min(255, g * 255 + 0.5); cb[q + 2] = Math.min(255, b * 255 + 0.5); cb[q + 3] = Math.min(255, glow * 255 + 0.5);
    search: for (let i = n - 1, e = Math.max(0, n - LOOK); i >= e; i--) { if (nw[i] !== nw[n] || cw[i] !== cw[n]) continue; const p = i * S; for (let k = 0; k < S; k++) if (f[p + k] !== f[o + k]) continue search; return i; }
    return this.n++;
  }
  tri(a: number, b: number, c: number) {
    if (a === b || b === c || a === c) return; // alanı olmayan üçgen
    if (this.m + 3 > this.i.length) { const i = new Uint32Array(this.i.length * 2); i.set(this.i); this.i = i; }
    this.i[this.m++] = a; this.i[this.m++] = b; this.i[this.m++] = c;
  }
  /** çevresi boyunca a-b-c-d dörtgeni (a-b-c ve a-c-d üçgenleri); normali köşelerinden */
  quad(a: ArrayLike<number>, b: ArrayLike<number>, c: ArrayLike<number>, d: ArrayLike<number>, r: number, g: number, bl: number, uv: ArrayLike<number> | null = null) {
    // iki üçgenin normallerinin toplamı = köşegenlerin çarpımı
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
    const E = this.ex, V = (p: ArrayLike<number>, k: number) => { if (uv) { E[0] = uv[2 * k]; E[1] = uv[2 * k + 1]; } return this.vert(p[0], p[1], p[2], nx, ny, nz, r, g, bl); }, A = V(a, 0), B = V(b, 1), C = V(c, 2), D = V(d, 3);
    this.tri(A, B, C); this.tri(A, C, D);
  }
  take(): Packed { return { f: this.f.slice(0, this.n * this.S), n: this.nb.slice(0, this.n * 4), c: this.cb.slice(0, this.n * 4), i: this.n > 65535 ? this.i.slice(0, this.m) : Uint16Array.from(this.i.subarray(0, this.m)) }; }
}
