#!/usr/bin/env python3
# Kuzey şeridinin (z < -3900: Gaziosmanpaşa, Kâğıthane, Mecidiyeköy, Levent, Bebek, Rumeli Hisarı) cami ve kiliseleri ile bina kullanımları.
# Kaynak: İstanbul haritasının ham kuzey verisi (../istanbul3d-v2-src/raw-north/north_raw.json.xz; OpenStreetMap, Overture Maps 2026-11-18 üzerinden, ODbL).
# Çıktı: tools/data/osm_kuzey.json.gz  { ibadet: [[tür c|k, ad, alan halkası x,z...]], use: [x, z, sınıf, ...] }  (gerçek ölçek; prep.mjs oyunun çerçevesine getirir)
# sınıf: 1 apartman/ev · 2 iş yeri, otel, ofis · 3 okul, hastane, resmî · 4 sanayi, depo  (bld_extract.mjs ile aynı)
import json, lzma, gzip, os
HERE = os.path.dirname(os.path.abspath(__file__)); B = json.loads(lzma.open(HERE + '/../../istanbul3d-v2-src/raw-north/north_raw.json.xz').read())['buildings']
USE = dict(apartments=1, house=1, residential=1, detached=1, dormitory=3, commercial=2, retail=2, hotel=2, office=2, school=3, university=3, hospital=3, library=3, public=3, civic=3, government=3, post_office=3, kindergarten=3, train_station=3, transportation=3, industrial=4, warehouse=4, hangar=4)
ib = []; use = []
for r, h, kat, osm, cls, ad, dup, *_ in B:
    n = len(r) // 2; x = sum(r[::2]) / n; z = sum(r[1::2]) / n
    if z > -3900: continue
    if cls in USE: use += [round(x), round(z), USE[cls]]
    k = ad.replace('İ', 'i').lower(); A = abs(sum(r[2 * i] * r[(2 * i + 3) % (2 * n)] - r[(2 * i + 2) % (2 * n)] * r[2 * i + 1] for i in range(n))) / 2
    cami = cls == 'mosque' or (cls in ('', 'religious') and (k.endswith('camii') or k.endswith('cami') or k.endswith('mescidi'))); kil = cls in ('church', 'cathedral', 'chapel') or (cls == '' and 'kilise' in k)
    if (cami or kil) and A > 60 and 'kurs' not in k and 'kütüphane' not in k: ib.append(['c' if cami else 'k', ad or ('Cami' if cami else 'Kilise'), r])
with gzip.GzipFile(HERE + '/data/osm_kuzey.json.gz', 'wb', 9, mtime=0) as f: f.write(json.dumps({'note': '© OpenStreetMap katkıcıları (ODbL 1.0), Overture Maps 2026-11-18 üzerinden', 'ibadet': ib, 'use': use}, ensure_ascii=False, separators=(',', ':')).encode())
print('kuzey: %d cami, %d kilise, %d binanın kullanımı' % (sum(i[0] == 'c' for i in ib), sum(i[0] == 'k' for i in ib), len(use) // 3), os.path.getsize(HERE + '/data/osm_kuzey.json.gz') // 1024, 'KB')
