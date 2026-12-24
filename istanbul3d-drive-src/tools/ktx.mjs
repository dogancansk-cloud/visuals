// Yüzey katmanları → KTX2 (ekran kartında sıkışık kalır). Katmanlar tek dosyada art arda: [u32 sayı][u32 boylar…][dosyalar…]
// renk: ETC1S (alfa: oyuk gölgesi) · kabartma+pürüz+yükseklik: UASTC. Kullanım: OUT=<yayın>/doku node ktx.mjs <yuzey klasörü>   (npm i ktx2-encoder sharp)
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { encodeToKTX2 } from 'ktx2-encoder';
const IN = process.argv[2], OUT = process.env.OUT, N = fs.readdirSync(IN).filter((f) => /^r_\d+\.png$/.test(f)).length; fs.mkdirSync(OUT, { recursive: true });
const dec = async (b) => { const { data, info } = await sharp(b).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data: new Uint8Array(data), width: info.width, height: info.height }; };
const pack = (list) => { const h = new Uint32Array(1 + list.length); h[0] = list.length; list.forEach((b, i) => (h[i + 1] = b.length)); return Buffer.concat([Buffer.from(h.buffer), ...list.map((b) => Buffer.from(b))]); };
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean); // yalnız biri yeniden üretilecekse: ONLY=n_1024
for (const [S, q, rdo] of [[1024, 235, 4], [512, 220, 3]]) for (const k of ['r', 'n']) {
  if (ONLY.length && !ONLY.includes(`${k}_${S}`)) continue;
  const list = []; for (let i = 0; i < N; i++) {
    const png = new Uint8Array(await sharp(path.join(IN, `${k}_${String(i).padStart(2, '0')}.png`)).resize(S, S, { kernel: 'lanczos3' }).png().toBuffer());
    const o = k === 'r' ? { isUASTC: false, qualityLevel: q, compressionLevel: 2, isPerceptual: true, isSetKTX2SRGBTransferFunc: true } : { isUASTC: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: rdo, needSupercompression: true, isPerceptual: false, isSetKTX2SRGBTransferFunc: false };
    list.push(await encodeToKTX2(png, { ...o, generateMipmap: true, isKTX2File: true, imageDecoder: dec, enableDebug: false }));
  }
  const b = pack(list); fs.writeFileSync(path.join(OUT, `${k}_${S}.bin`), b); console.log(k, S, (b.length / 1024) | 0, 'KB', list.map((x) => (x.length / 1024) | 0).join(' '));
}
fs.copyFileSync(path.join(IN, 'katman.json'), path.join(OUT, 'katman.json'));
