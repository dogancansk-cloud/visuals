// Overture Maps ulaşım katmanı (OpenStreetMap kaynaklı yol parçaları) okuyucu.
// Kaynak dosya Doğancan'ın Mac'inde: ~/Developer/ist3d_osm/segments.geojsonl (Overture 2026-11-18 sürümü, OSM 2026-11-07).
// Her satır bir yol parçası: geometri (boylam, enlem), sınıf, ad, tek yön (access_restrictions), köprü/tünel (road_flags),
// kat (level_rules) ve bağlantı noktaları (connectors: aynı connector_id'yi paylaşan parçalar o noktada birleşir).
import fs from 'node:fs';

export const LON0 = 28.979, LAT0 = 41.0235, KX = 84034, KZ = 110574;
export const toXZ = (lon, lat) => [(lon - LON0) * KX, -(lat - LAT0) * KZ];

/** Overture sınıfı → oyun yol kodu, genişlik, şerit (tek yönlü / çift yönlü) */
export const CLASS = {
  motorway: { code: 1, one: [10.5, 3], two: [21, 6] },
  trunk: { code: 1, one: [9.6, 3], two: [12.8, 4] },
  primary: { code: 2, one: [7.5, 2], two: [8, 2] },
  secondary: { code: 3, one: [6.5, 2], two: [7.5, 2] },
  tertiary: { code: 4, one: [6, 2], two: [7, 2] },
  unclassified: { code: 6, one: [5, 1], two: [5.5, 2] },
  residential: { code: 6, one: [5, 1], two: [5.5, 2] },
  living_street: { code: 7, one: [4.6, 1], two: [4.6, 2] },
  pedestrian: { code: 7, one: [4.6, 1], two: [4.6, 2] },
  service: { code: 8, one: [3.6, 1], two: [3.6, 2] },
};
export const LINK = { one: [5.5, 1], two: [7, 2] };

/** aralık listesinde (between: [a, b] ya da null = hepsi) t'yi kapsayan var mı */
const covers = (between, t0, t1) => !between || (between[0] <= t0 + 1e-6 && between[1] >= t1 - 1e-6);

/** motorlu araç için tek yön: +1 ileri, -1 geri, 0 iki yön */
function onewayOf(p) {
  let fwd = true, back = true;
  for (const a of p.access_restrictions || []) {
    if (a.access_type !== 'denied' || !a.when) continue;
    const w = a.when; if (w.during || w.using || w.recognized) continue;
    if (w.mode && !w.mode.some((m) => ['motor_vehicle', 'vehicle', 'car'].includes(m))) continue;
    if (w.vehicle) continue;
    if (a.between && (a.between[0] > 0.05 || a.between[1] < 0.95)) continue;
    if (w.heading === 'backward') back = false; else if (w.heading === 'forward') fwd = false;
  }
  return fwd && !back ? 1 : back && !fwd ? -1 : 0;
}
/** motorlu araca tamamen kapalı mı (yaya yolu işaretli caddeler gibi) */
function closedToCars(p) {
  for (const a of p.access_restrictions || []) {
    if (a.access_type !== 'denied' || !a.when || a.when.heading || a.when.during || a.when.using || a.when.recognized || a.when.vehicle) continue;
    if (a.between && (a.between[0] > 0.05 || a.between[1] < 0.95)) continue;
    if (!a.when.mode || a.when.mode.some((m) => ['motor_vehicle', 'vehicle', 'car'].includes(m))) return true;
  }
  return false;
}

/**
 * Yol parçalarını okur. Döndürür: [{ id, cls, sub, code, width, lanes, oneway, name, pts: [[x,z]...], t: [0..1 her nokta],
 *   bridge: [[t0,t1]...], tunnel: [[t0,t1]...], level: [[t0,t1,kat]...], con: [{id, at}], osm }]
 */
export function loadSegments(file, bbox) {
  const out = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line) continue;
    const f = JSON.parse(line), p = f.properties;
    if (p.subtype !== 'road' || f.geometry.type !== 'LineString') continue;
    const cls = p.class; if (!CLASS[cls] && cls !== 'unknown') continue;
    const pts = f.geometry.coordinates.map(([lo, la]) => toXZ(lo, la));
    if (bbox && !pts.some(([x, z]) => x > bbox[0] && z > bbox[1] && x < bbox[2] && z < bbox[3])) continue;
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = cum[cum.length - 1] || 1, t = cum.map((c) => c / L);
    const flag = (name) => (p.road_flags || []).filter((r) => r.values.includes(name)).map((r) => r.between || [0, 1]);
    const sub = p.subclass || null, link = sub === 'link' || (p.subclass_rules || []).some((r) => r.value === 'link' && covers(r.between, 0, 1));
    const one = onewayOf(p);
    const spec = CLASS[cls] || CLASS.residential, wl = link && cls !== 'service' ? (one ? LINK.one : LINK.two) : one ? spec.one : spec.two;
    out.push({
      id: f.id, cls, sub, link, code: link && spec.code <= 4 ? 5 : spec.code, width: wl[0], lanes: wl[1], oneway: one, closed: closedToCars(p),
      name: p.names?.primary || null, pts, t, len: L,
      bridge: flag('is_bridge'), tunnel: flag('is_tunnel'), level: (p.level_rules || []).map((r) => [...(r.between || [0, 1]), r.value]),
      con: (p.connectors || []).map((c) => ({ id: c.connector_id, at: c.at })), osm: p.sources?.[0]?.record_id || '',
      width_m: (p.width_rules || []).find((r) => !r.between)?.value ?? null,
    });
  }
  return out;
}
