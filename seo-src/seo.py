#!/usr/bin/env python3
"""Arama motoru bilgileri: başlık, açıklama, asıl adres (canonical), JSON-LD, noindex ve sitemap.xml.
Kullanım (depo kökünde):  python3 seo-src/seo.py
Yeni proje eklenince SAYFA listesine bir satır ekleyip çalıştır. Tekrar çalıştırmak zararsızdır.
Yayındaki sayfanın elle tutulan kaynağı varsa (KAYNAK) aynı bilgiler oraya da yazılır.
"""
import json, os, re, subprocess, html
S = 'https://dogancansk.com'
HV = '20261227b'  # hakkinda.css / hakkinda.js değişince artır
KISI = {'@id': S + '/#dogancan'}
# dosya: (başlık | None = aynı kalsın, İngilizce ek açıklama, tür, konu)
Y = lambda ad, en, yer='İstanbul': {'@type': 'LandmarksOrHistoricalBuildings', 'name': ad, 'alternateName': en, 'address': yer}
IST = {'@type': 'City', 'name': 'İstanbul', 'alternateName': ['Istanbul', 'Constantinople']}
SAYFA = {
 'index.html': ('3D İstanbul haritaları, tarihî yapılar ve oyunlar · Doğancan Işık', '3D maps of Istanbul, historic buildings and games.', 'liste', None),
 'istanbul3d-v2/index.html': ('İstanbul 3D Haritası · Istanbul 3D Map (v2)', 'Interactive 3D map of Istanbul in your browser.', 'harita', IST),
 'istanbul3d/index.html': ('İstanbul 3D Şehir Haritası, ilk sürüm · Istanbul 3D City Map', '3D city map of Istanbul, first version.', 'harita', IST),
 'istanbul1453/index.html': ('İstanbul 1453 · Fetihten önce 3D harita · Constantinople 1453', '3D map of Constantinople just before the Ottoman conquest.', 'harita', IST),
 'istanbul1786/index.html': ('İstanbul 1786 · 3D Osmanlı İstanbul’u · Ottoman Istanbul 3D', '3D map of Ottoman Istanbul in 1786.', 'harita', IST),
 'istanbul_1786_3d.html': ('İstanbul 1786, ilk sürüm · Ayasofya ve Atmeydanı 3D', 'Hagia Sophia and the Hippodrome area in 1786, in 3D.', 'harita', IST),
 'istanbul-zaman/index.html': (None, '3D map of Istanbul through 8,500 years of history.', 'harita', IST),
 'hipodrom-sahne/index.html': (None, 'The Hippodrome of Constantinople, today Sultanahmet Square, in 21 animated 3D scenes.', 'harita', Y('Sultanahmet Meydanı (Hipodrom)', 'Hippodrome of Constantinople')),
 'hipodrom-zaman/index.html': (None, 'The Hippodrome of Constantinople year by year: drag a time slider from AD 196 to today and watch it being built, burned, dismantled and rebuilt.', 'harita', Y('Sultanahmet Meydanı (Hipodrom)', 'Hippodrome of Constantinople')),
 'efes/index.html': ('Efes 3D · 5000 yılın haritası · Ephesus 3D through 5000 years', '3D map of Ephesus from 3000 BC to today.', 'harita', {'@type': 'Place', 'name': 'Efes', 'alternateName': 'Ephesus', 'address': 'Selçuk, İzmir'}),
 'dolmabahce/index.html': ('Dolmabahçe Sarayı 3D · Dolmabahçe Palace 3D Model', 'Explore Dolmabahçe Palace in 3D.', 'model', Y('Dolmabahçe Sarayı', 'Dolmabahçe Palace')),
 'topkapi/index.html': ('Topkapı Sarayı 3D · Topkapi Palace 3D Model', 'Explore Topkapi Palace and its Harem in 3D.', 'model', Y('Topkapı Sarayı', 'Topkapi Palace')),
 'sultanahmet/index.html': ('Sultanahmet Camii 3D · İçeride gezinti · Blue Mosque 3D', 'Walk inside the Blue Mosque in 3D.', 'model', Y('Sultanahmet Camii', 'Blue Mosque')),
 'sultanahmet-insaat/index.html': ('Sultanahmet Camii nasıl yapıldı? 1609–1620 · Blue Mosque 3D', 'How the Blue Mosque was built, step by step in 3D.', 'model', Y('Sultanahmet Camii', 'Blue Mosque')),
 'dikilitas_3d.html': ('Dikilitaş nasıl dikildi? 3D · Obelisk of Theodosius', 'How the Obelisk of Theodosius was raised in Istanbul, in 3D.', 'model', Y('Dikilitaş', 'Obelisk of Theodosius')),
 'hagia_sophia.html': ('Ayasofya 3D · Yapı evreleri · Hagia Sophia 3D Model', 'Building phases of Hagia Sophia from 360 to today, in 3D.', 'model', Y('Ayasofya', 'Hagia Sophia')),
 'test/kariye_3d.html': ('Kariye 3D · Yapı evreleri · Chora Church 3D Model', 'Building phases of the Chora Church since 1077, in 3D.', 'model', Y('Kariye', 'Chora Church')),
 'kariye_3d_serbest.html': ('Kariye 3D · İç mekânda gezinti · Chora 3D Walkthrough', 'Walk among the mosaics and frescoes of Chora in a 3D scan.', 'model', Y('Kariye', 'Chora Church')),
 'yerebatan/index.html': ('Yerebatan Sarnıcı 3D · İçeride gez · Basilica Cistern 3D', 'Walk inside the Basilica Cistern in 3D.', 'model', Y('Yerebatan Sarnıcı', 'Basilica Cistern')),
 'basilica_cistern_3d.html': ('Yerebatan Sarnıcı 3D diorama · Basilica Cistern Diorama', 'Clay-style 3D diorama of the Basilica Cistern.', 'model', Y('Yerebatan Sarnıcı', 'Basilica Cistern')),
 'todaiji_daibutsu_casting_3d.html': ('Tōdai-ji Büyük Buda nasıl döküldü? 3D · Nara Great Buddha · 東大寺', 'How the Great Buddha of Nara was cast, in 3D.', 'model', Y('Tōdai-ji Büyük Buda', 'Great Buddha of Nara', 'Nara')),
 'todaiji_daibutsu_casting.html': ('Tōdai-ji Büyük Buda nasıl döküldü? 2D · Nara Great Buddha · 東大寺', 'How the Great Buddha of Nara was cast, explained in 2D.', 'model', Y('Tōdai-ji Büyük Buda', 'Great Buddha of Nara', 'Nara')),
 'kiyomizu.html': ('Kiyomizu-dera 3D, Kyoto · sonbahar dioraması · Autumn diorama', '', 'model', Y('Kiyomizu-dera', 'Kiyomizu-dera', 'Kyoto')),
 'bogaz_taksi.html': ('Boğaz Taksi · İstanbul deniz taksisi oyunu', 'Sea taxi game set on the Bosphorus, Istanbul.', 'oyun', 'https://apps.apple.com/app/id6835652898'),
 'bogaz_taksi_3d.html': ('Boğaz Taksi 3B · İstanbul Boğazı’nda 3D tekne oyunu', '3D sea taxi game on the Bosphorus, Istanbul.', 'oyun', None),
 'bogaz_filosu.html': ('Boğaz Filosu · İstanbul deniz taşımacılığı oyunu', 'Build your own ferry company on the Bosphorus.', 'oyun', None),
 'bosphorus-drift/index.html': ('Bosphorus Drift · İstanbul’da 3D kart yarışı oyunu', 'Kart racing game set in Istanbul.', 'oyun', 'https://apps.apple.com/app/id6840533985'),
 'istanbul_kart/index.html': ('İstanbul Kart · İstanbul sokaklarında kart yarışı', 'Kart racing through the streets of Istanbul.', 'oyun', None),
 'istanbul3d-drive/index.html': ('İstanbul 3D Sürüş · İstanbul’da araba sürme oyunu', 'Drive a car through the streets of Istanbul in 3D.', 'oyun', None),
 'rehberin_gunu.html': ('Rehberin Günü · İstanbul tur rehberi oyunu', 'A day in the life of an Istanbul tour guide: a planning game.', 'oyun', None),
 'vapur-hatti/index.html': ('Vapur Hattı · İstanbul Boğazı vapur oyunu', 'Draw ferry lines across the Bosphorus.', 'oyun', None),
 'fenerli-kadin/index.html': (None, '', 'oyun', None),
 'karli-yol-kaykay-v2/index.html': (None, '', 'oyun', None),
 'yildizname/index.html': ('Burcuna ve doğum gününe göre hangi şehirde yaşamalısın? · Yıldızname 2027', 'Find the city the stars pick for you in 2027: a birth sky game with 324 world cities, in Turkish.', 'oyun', None),
 'bogaz-cinayetleri/index.html': ('Boğaz Cinayetleri · Bosphorus Murders', 'A murder mystery game set in Istanbul across three eras: read the evidence, crack the codes, name the killer.', 'oyun', None),
 'rc-race-atw/index.html': (None, 'Free RC car racing game in your browser: race three rivals or the clock on ice, desert, rainforest and village tracks.', 'oyun', None),  # eski adres buz-rc-yarisi/ buraya yönlendirir
}
KAYNAK = {'bosphorus-drift/index.html': 'bosphorus-drift-src/index.html', 'yerebatan/index.html': 'yerebatan-src/index.html', 'istanbul3d-drive/index.html': 'istanbul3d-drive-src/index.html'}
# Başlığı adıyla başlamayan sayfaların adı
AD = {'yildizname/index.html': 'Yıldızname 2027'}
# Aramada çıkmayacak eski / deneme sayfaları
KAPALI = ['bogaz_filosu_yeni.html', 'istanbul_1786_3d_v4.9.html', 'test/1786_kuzey_3d.html', 'bot_office.html', 'bot_office_pixel.html', 'karli-yol-kaykay/index.html']

def adres(f):
    return S + '/visuals/' + re.sub(r'(^|/)index\.html$', r'\1', f).removesuffix('.html')

HAKKINDA = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hakkinda.json'), encoding='utf-8'))

def hakkinda(s, f):
    """3D sayfaya "Hakkında" düğmesini ve metnini koyar (hakkinda.json: Türkçe ad, İngilizce ad, Türkçe metin, İngilizce metin)."""
    s = re.sub(r'<!-- hakkinda -->.*?<!-- /hakkinda -->\n?', '', s, flags=re.S)
    if f not in HAKKINDA: return s
    a, b, t, e = (html.escape(x, quote=False) for x in HAKKINDA[f])
    h = 'h2' if '<h1' in s else 'h1'; kok = '../' * f.count('/'); ad = re.sub(r'/index\.html$|\.html$', '', f).split('/')[-1]
    k = (f'<!-- hakkinda --><link rel="stylesheet" href="{kok}hakkinda.css?v={HV}"><details id="dsk-hk" data-ad="{ad}" data-baslik="{html.escape(HAKKINDA[f][0])}">'
         f'<summary><i class="t">Hakkında</i><i class="e">About</i></summary><div class="k"><button class="x" type="button" aria-label="Kapat / Close">×</button>'
         f'<section lang="tr"><{h}>{a}</{h}><p>{t}</p></section><section lang="en"><h2>{b}</h2><p>{e}</p></section>'
         f'<footer><span>© <a href="{S}/">Doğancan Işık</a></span><a href="{S}/visuals/"><i class="t">Bütün projeler</i><i class="e">All projects</i></a></footer></div></details>'
         f'<script src="{kok}hakkinda.js?v={HV}"></script><!-- /hakkinda -->\n')
    i = s.rindex('</body>') if '</body>' in s else s.rindex('</html>')
    return s[:i] + k + s[i:]

def al(s, p):
    m = re.search(p, s); return html.unescape(m[1]) if m else ''

def ld(o):
    return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'

def yaz(f, bilgi, u, kaynak=None):
    tit, en, tur, konu = bilgi
    s = open(f, encoding='utf-8').read(); ilk = s
    if tit: s = re.sub(r'<title>[^<]*</title>', lambda m: f'<title>{html.escape(tit, quote=False)}</title>', s, count=1)
    tit = al(s, r'<title>([^<]*)</title>')
    d = al(s, r'<meta name="description" content="([^"]*)"'); assert tit and d, f
    if en and en not in d:
        d = d.rstrip() + ' ' + en
        s = re.sub(r'<meta name="description" content="[^"]*"', lambda m: f'<meta name="description" content="{html.escape(d)}"', s, count=1)
    s = re.sub(r'(property="og:url" content=")[^"]*"', lambda m: m[1] + u + '"', s)
    img = al(s, r'property="og:image" content="([^"]*)"')
    if konu and tur in ('harita', 'model') and '<meta name="robots" content="noindex">' in s:
        s = re.sub(r'<meta name="robots" content="noindex">\n?', '', s)
    s = re.sub(r'\n?<!-- seo -->.*?<!-- /seo -->', '', s, flags=re.S)
    ad = AD.get(f) or tit.split(' · ')[0]
    o = {'@context': 'https://schema.org', 'name': ad, 'url': u, 'description': d, 'author': KISI | {'@type': 'Person', 'name': 'Doğancan Işık', 'url': S + '/'}, 'isAccessibleForFree': True}
    if img: o['image'] = img
    if tur == 'oyun':
        o |= {'@type': ['VideoGame', 'WebApplication'], 'applicationCategory': 'GameApplication', 'operatingSystem': 'Web', 'gamePlatform': 'Web browser', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'TRY'}}
        if konu: o['sameAs'] = konu
    elif tur == 'liste':
        o |= {'@type': 'CollectionPage', 'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': adres(x)} for i, x in enumerate(k for k in SAYFA if k != 'index.html')]}}
    else:
        o |= {'@type': ['CreativeWork', 'LearningResource'], 'learningResourceType': 'Interactive 3D map' if tur == 'harita' else 'Interactive model', 'genre': 'History', 'about': konu}
    ek = ld(o)
    if 'rel="canonical"' not in s:
        # GoatCounter asıl adresi yol sayar; ?b=tarih, ?auto gibi ayrımlar kaybolmasın diye gerçek adres verilir
        ek = f'<link rel="canonical" href="{u}">' + ek + '<script>window.goatcounter={path:function(){return location.pathname+location.search}}</script>'
    s = re.sub(r'</title>', lambda m: '</title>\n<!-- seo -->' + ek + '<!-- /seo -->', s, count=1)
    s = hakkinda(s, kaynak or f)
    if s != ilk: open(f, 'w', encoding='utf-8').write(s)

def tarih(f):
    p = os.path.dirname(f) if f.endswith('/index.html') and '/' in f else f
    return subprocess.check_output(['git', 'log', '-1', '--format=%cs', '--', p], text=True).strip()

if __name__ == '__main__':
    for f, b in SAYFA.items():
        yaz(f, b, adres(f))
        if f in KAYNAK: yaz(KAYNAK[f], b, adres(f), f)
    for f in KAPALI:
        s = open(f, encoding='utf-8').read()
        if 'name="robots"' not in s:
            s = s.replace('</title>', '</title>\n<meta name="robots" content="noindex">', 1); assert 'noindex' in s, f
            open(f, 'w', encoding='utf-8').write(s)
    alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{S}{p}"/>' for l, p in (('tr', '/'), ('en', '/en/'), ('x-default', '/')))
    x = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for p in ('/', '/en/'): x.append(f'<url><loc>{S}{p}</loc><lastmod>{tarih("_home/index.html")}</lastmod>{alt}</url>')
    x += [f'<url><loc>{adres(f)}</loc><lastmod>{tarih(f)}</lastmod></url>' for f in SAYFA]
    x.append(f'<url><loc>{S}/agac/</loc><lastmod>{tarih("agac-src")}</lastmod></url>')  # yılbaşı ağacı: ayrı Worker'da (agac-src/OKU.md)
    x.append(f'<url><loc>{S}/elalem/</loc><lastmod>{tarih("elalem-src")}</lastmod></url>')  # Elâlem Ne Der: ayrı Worker'da
    open('sitemap.xml', 'w', encoding='utf-8').write('\n'.join(x + ['</urlset>', '']))
    print(len(SAYFA) + 4, 'adres')
