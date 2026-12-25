// harita.py'nin eklediği ve sildiği yapıların çarpışma kenarları: lm/harita.json'daki her kutuda kenarlar modelin kendisinden yeniden çıkarılır (yolun üstü açık kalır).
import fs from 'node:fs';
import { L, IX, occWalls, write } from './lmkit.mjs';
const K = JSON.parse(fs.readFileSync(L + 'harita.json')).kutular; let n = 0; for (const b of K) n += occWalls(b);
IX.harita2 = 'tools/haritaduvar.mjs'; write(); console.log(`haritadan gelen yapıların çarpışma kenarı: ${K.length} kutu, ${n} kenar`);
