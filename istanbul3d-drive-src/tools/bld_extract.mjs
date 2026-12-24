// Overture/OSM bina kaydından (Mac'teki buildings.geojsonl) adlı tarihî yapıların planını ve binaların kullanım sınıfını çıkarır.
// Kullanım: node tools/bld_extract.mjs /yol/buildings.geojsonl  →  tools/data/osm_buildings.json.gz
// Çıktı: { note, hist: [[ad, tür, halkalar (x,z ×10)]], use: [x, z, sınıf, ...] }  — © OpenStreetMap katkıcıları, ODbL 1.0 (Overture Maps 2026-11-18)
// sınıf: 1 apartman/ev · 2 iş yeri, otel, ofis · 3 okul, üniversite, hastane, resmî · 4 sanayi, depo
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), LON0 = 28.979, LAT0 = 41.0235, KX = 84034, KZ = 110574;
const USE = { apartments: 1, house: 1, residential: 1, detached: 1, dormitory: 3, commercial: 2, retail: 2, hotel: 2, office: 2, school: 3, university: 3, hospital: 3, library: 3, public: 3, civic: 3, government: 3, post_office: 3, kindergarten: 3, train_station: 3, transportation: 3, industrial: 4, warehouse: 4, hangar: 4 };
const SUB = { residential: 1, commercial: 2, education: 3, medical: 3, civic: 3, industrial: 4 };
/** ad → yapı türü; null: ayrıca kurulmaz */
export function kindOf(n0, cls) {
  const n = n0.replace(/İ/g, 'i').toLocaleLowerCase('tr');
  if (/zülüflü|cami/.test(n) && !/türbe/.test(n)) return null;
  if (/tü mimarlık|silahhane|kuleli/.test(n)) return 'kisla';
  if (/^galatasaray üniversitesi$/.test(n)) return 'saray';
  if (/^arkeoloji müzesi$|istanbul arkeoloji müzesi$|eski şark eserleri/.test(n)) return 'saray';
  if (/kabataş erkek lisesi (yatakhanesi|derslikler)|feriye karakolu/.test(n)) return 'saray'; // Feriye Sarayları
  if (/fener rum lisesi/.test(n)) return 'fener';
  if (/apart|apt|otel|hotel|blok|iş han|iş merkezi|konaklar|mobilya|vergi|otopark|spor|kebap|mimarlık|müdürlüğü|lojman|belediye|evlendirme|kültür|semt|sağlık|zabıta|kule$|adalet kulesi|bağdad|revan|sofa köşk|mecidiye köşk|fatih köşk|harem-i|saray mutfak|kuşluk|gülhane kapısı|seraskerlik|büyük saray|mavi saray|organik|beyaz köşk|yıldız sarayı müze|galata kulesi|saat kulesi|beyazıt kulesi/.test(n)) return null;
  if (/türbe/.test(n) && !/cami|kütüph/.test(n)) return 'turbe';
  if (/hamam/.test(n)) return 'hamam';
  if (/dolmabahçe sarayı muayede/.test(n)) return 'muayede';
  if (/dolmabahçe sarayı (harem|selamlık|hazine-i|iç hazine)|domabahçe|yeni daire|resim müzesi|beylerbeyi sarayı|fransız sarayı|musahiban|agavat|baltacılar/.test(n)) return 'saray';
  if (/^çırağan sarayı$/.test(n)) return 'ciragan';
  if (/şale kasrı|büyük mabeyn|adile sultan kasrı|[ıi]hlamur kasrı|hareket köşkü|malta köşkü|çadır köşkü|vahdettin|kadın efendi|köçeoğlu köşk|fehmi paşa köşk|ağavat|kapı köşkü/.test(n)) return 'kosk';
  if (/ibrahim paşa sarayı|i̇brahim paşa sarayı/.test(n)) return 'tas';
  if (/sirkeci$/.test(n) && cls === 'train_station') return 'sirkeci';
  if (/medrese|darüşşifa|imaret|tabhane|kervansaray|sıbyan|köprülü kütüphanesi|çinili köşk|sepetçiler kasrı|sofular/.test(n) && !/cami|merkez/.test(n)) return 'medrese';
  if (/medrese/.test(n)) return 'medrese';
  return null;
}
/** kayıtta adı olmayan büyük tarihî yapılar: [x, z, ad, tür] (yer: taban alanının köşe ortalaması, en az 2000 m²) */
const LOC = [[3509, 2115, 'Mekteb-i Tıbbiye-i Şahane', 'kisla'], [939, -1539, 'Gümüşsuyu Kışlası', 'kisla'], [715, -2486, 'Harbiye Askerî Müze', 'kisla'], [-33, -1021, 'Galatasaray Lisesi', 'saray']];
if (process.argv[2]) {
  const hist = [], use = [];
  for await (const l of readline.createInterface({ input: fs.createReadStream(process.argv[2]) })) {
    if (!l) continue; const f = JSON.parse(l), p = f.properties, n = p.names?.primary, g = f.geometry; const u = USE[p.class] || (p.class ? 0 : SUB[p.subtype]) || 0; if (!n && !u && g.coordinates.flat(2).length < 20) continue;
    const P = g.type === 'Polygon' ? g.coordinates : g.coordinates.reduce((a, b) => (b[0].length > a[0].length ? b : a)), R = P.map((r) => r.slice(0, -1).flatMap(([a, b]) => [Math.round((a - LON0) * KX * 10), Math.round(-(b - LAT0) * KZ * 10)]));
    let x = 0, z = 0; for (let i = 0; i < R[0].length; i += 2) { x += R[0][i]; z += R[0][i + 1]; } x = Math.round(x / R[0].length * 2 / 10); z = Math.round(z / R[0].length * 2 / 10);
    if (u) use.push(x, z, u); const L = LOC.find((q) => Math.hypot(q[0] - x, q[1] - z) < 6); if (L) { let a = 0; for (let i = 0; i < R[0].length; i += 2) { const j = (i + 2) % R[0].length; a += R[0][i] * R[0][j + 1] - R[0][j] * R[0][i + 1]; } if (Math.abs(a) / 200 > 2000) { hist.push([L[2], L[3], R]); continue; } } const k = n && kindOf(n, p.class); if (k) hist.push([n, k, R]);
  }
  fs.writeFileSync(path.join(HERE, 'data/osm_buildings.json.gz'), zlib.gzipSync(JSON.stringify({ note: '© OpenStreetMap katkıcıları (ODbL 1.0), Overture Maps 2026-11-18 üzerinden. Koordinat: x doğu, z güney, ×10 (hist), metre (use).', hist, use }), { level: 9 }));
  const c = {}; for (const h of hist) c[h[1]] = (c[h[1]] || 0) + 1; console.log(hist.length, c, 'sınıflı bina', use.length / 3);
}
// ---- haritada karşılığı olmayan binalar ----  node tools/bld_extract.mjs buildings.geojsonl eksik.json → tools/data/osm_extra.json.gz
// eksik.json: [[x, z], …] (denetimin bulduğu, oyunda bina olmayan taban alanlarının merkezleri). Çıktı: [[taban halkası ×10, yükseklik, kullanım], …]
if (process.argv[3]) {
  const want = new Set(JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).map((p) => `${p[0]},${p[1]}`)), out = [];
  for await (const l of readline.createInterface({ input: fs.createReadStream(process.argv[2]) })) { if (!l) continue; const f = JSON.parse(l), p = f.properties, g = f.geometry, P = g.type === 'Polygon' ? g.coordinates : g.coordinates.reduce((a, b) => (b[0].length > a[0].length ? b : a)), R = P[0].slice(0, -1).map(([a, b]) => [(a - LON0) * KX, -(b - LAT0) * KZ]);
    let x = 0, z = 0; for (const q of R) { x += q[0]; z += q[1]; } x = Math.round(x / R.length); z = Math.round(z / R.length); if (!want.has(`${x},${z}`)) continue;
    if (/train_station|mosque|church|roof|carport|bridge_structure|transportation|garage|grandstand|stadium|greenhouse/.test(p.class || '') || p.subtype === 'religious' || p.is_underground || (p.level || 0) < 0 || /tribün|sarnı|stad|metro|iskele|tekfur/i.test(p.names?.primary || '')) continue; let A = 0; for (let i = 0; i < R.length; i++) { const j = (i + 1) % R.length; A += R[i][0] * R[j][1] - R[j][0] * R[i][1]; } A = Math.abs(A / 2); if (A > 6000) continue; // Yedikule gibi alanın tamamını çeviren kayıtlar
    out.push([R.flatMap((q) => [Math.round(q[0] * 10), Math.round(q[1] * 10)]), +(p.height || (p.num_floors ? p.num_floors * 3.2 + 1 : A < 150 ? 7 : A < 500 ? 10 : 12)).toFixed(1), USE[p.class] || SUB[p.subtype] || 0]); }
  fs.writeFileSync(path.join(HERE, 'data/osm_extra.json.gz'), zlib.gzipSync(JSON.stringify(out), { level: 9 })); console.log('eksik bina', out.length);
}
