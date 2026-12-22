// OSM yol verisinin oyun için sıkıştırılmış kopyası: tools/data/osm_roads.json.gz
// Kaynak: Overture Maps ulaşım katmanı (segments.geojsonl, 2026-11-18 sürümü; içeriği OpenStreetMap, ODbL).
// Doğancan'ın Mac'inde ~/Developer/ist3d_osm/segments.geojsonl. Bu dosya bir kez çevrilir, prep.mjs yalnız çıktıyı okur.
// Kullanım: node tools/osm_extract.mjs <segments.geojsonl>
// Çıktı: { note, cls: [sınıf adları], names: [adlar], segs: [[sınıf, bağlantı yolu, tek yön, kapalı, ad sırası, [x,z ×10 tamsayı],
//          köprü aralıkları [[t0,t1]...], tünel aralıkları, kat [[t0,t1,kat]...], osm kimliği]] }  (t: parça boyunca 0–1)
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSegments } from './overture.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const src = process.argv[2] || '/mnt/user-data/uploads/ist3d_osm/segments.geojsonl';
const KEEP = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'pedestrian', 'service']);
const S = loadSegments(src).filter((s) => KEEP.has(s.cls));
const cls = [...KEEP], names = [], nameIx = new Map();
const r3 = (v) => Math.round(v * 1000) / 1000;
const segs = S.map((s) => {
  let ni = -1; if (s.name) { ni = nameIx.get(s.name); if (ni === undefined) { ni = names.length; names.push(s.name); nameIx.set(s.name, ni); } }
  return [cls.indexOf(s.cls), s.link ? 1 : 0, s.oneway, s.closed ? 1 : 0, ni, s.pts.flat().map((v) => Math.round(v * 10)),
    s.bridge.map((b) => b.map(r3)), s.tunnel.map((b) => b.map(r3)), s.level.map((b) => [r3(b[0]), r3(b[1]), b[2]]), s.osm.replace(/@\d+$/, '')];
});
const out = { note: 'OpenStreetMap yolları (Overture Maps 2026-11-18 ulaşım katmanı üzerinden; OSM 2026-11-07). © OpenStreetMap katkıcıları, ODbL 1.0. Koordinatlar oyun düzleminde ×10 (x doğu, z güney, m).', cls, names, segs };
fs.mkdirSync(path.join(HERE, 'data'), { recursive: true });
const file = path.join(HERE, 'data/osm_roads.json.gz');
fs.writeFileSync(file, zlib.gzipSync(JSON.stringify(out), { level: 9 }));
console.log(`${segs.length} parça, ${names.length} ad → ${file} (${(fs.statSync(file).size / 1e6).toFixed(2)} MB)`);
