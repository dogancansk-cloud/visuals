// Doku yaprakları → KTX2 (ETC1S): ekran kartında sıkışık kalır (1024×1536 yaprak ~1 MB). Kullanım: OUT=<klasör> node textures.mjs [ad ...]
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { encodeToKTX2 } from 'ktx2-encoder';
const OUT = process.env.OUT, Q = +(process.env.Q || 190); const names = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(OUT).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4));
const dec = async (b) => { const { data, info } = await sharp(b).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data: new Uint8Array(data), width: info.width, height: info.height }; };
for (const n of names) for (const [suf, w, h] of [['', 1024, 1536], ['_s', 512, 768]]) {
  const png = await sharp(path.join(OUT, n + '.png')).resize(w, h, { kernel: 'lanczos3' }).png().toBuffer();
  const k = await encodeToKTX2(new Uint8Array(png), { isUASTC: false, qualityLevel: Q, compressionLevel: 2, generateMipmap: true, isPerceptual: true, isSetKTX2SRGBTransferFunc: true, isKTX2File: true, imageDecoder: dec, enableDebug: false });
  fs.writeFileSync(path.join(OUT, n + suf + '.ktx2'), k); console.log(n + suf, (k.length / 1024) | 0, 'KB');
}
