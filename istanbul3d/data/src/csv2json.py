# Yapı bilgi tablosunu (CSV) haritanın okuduğu data/yapilar.json dosyasına çevirir.  Kullanım: python3 csv2json.py
import csv, io, json, re, os
here = os.path.dirname(os.path.abspath(__file__))
KEY = {'Nuruosmaniye Camii': 'Nuruosmaniye', 'Süleymaniye Camii': 'Süleymaniye', 'Sent Antuan Kilisesi': 'Sent Antuan', 'Taksim Meydanı': 'Taksim', 'Dolmabahçe Sarayı': 'Dolmabahçe',
       'Barbaros Hayreddin Paşa Türbesi': 'Barbaros Türbesi', 'Mihrimah Sultan Camii (Üsküdar)': 'Mihrimah Sultan', 'Yeni Valide Camii (Üsküdar)': 'Yeni Valide', 'Selimiye Camii (Üsküdar)': 'Selimiye Camii'}
places = set(re.findall(r"\{ k: '([^']*)'", open(os.path.join(here, '../../ext/places.js'), encoding='utf8').read()))
out, warn = {}, []
for r in csv.DictReader(io.StringIO(open(os.path.join(here, 'istanbul_3b_yapilar.csv'), encoding='utf-8-sig').read())):
    r = {k: (v or '').strip() for k, v in r.items()}
    k = KEY.get(r['ad_tr'], r['ad_tr'])
    if k not in places: warn.append('haritada etiketi yok: ' + r['ad_tr']); continue
    ev = []
    for line in r['olaylar'].splitlines():
        p = [x.strip() for x in line.split('|')]
        if len(p) == 3 and p[0]: ev.append(p)
        elif line.strip(): warn.append(f"{k}: olay satırı biçimi bozuk: {line[:60]}")
    d = {f: r[f] for f in ['ad_tr', 'ad_en', 'tur', 'donem', 'yapim_tarihi', 'yaptiran', 'mimar', 'ozet_tr', 'ozet_en', 'tarihce_tr', 'tarihce_en', 'ilginc_tr', 'ilginc_en'] if r[f]}
    d['olaylar'] = ev; d['kaynaklar'] = [s.strip() for s in r['kaynaklar'].splitlines() if s.strip()]
    out[k] = d
json.dump(out, open(os.path.join(here, '../yapilar.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'yapı yazıldı;', 'eksik:', sorted(places - set(out))); print('\n'.join(warn) or 'uyarı yok')
