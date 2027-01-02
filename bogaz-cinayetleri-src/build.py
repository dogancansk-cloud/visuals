#!/usr/bin/env python3
"""Boğaz Cinayetleri: bas.html + govde.html -> bogaz-cinayetleri/index.html
Kullanım (depo kökünde): python3 bogaz-cinayetleri-src/build.py
bas.html = yazı tipleri + stil (artifact sürümünün 4-263. satırları)
govde.html = sayfanın gövdesi (264. satırdan sonu)
Görseller, sesler ve vakalar.js doğrudan bogaz-cinayetleri/ içinde durur, kopyalanmaz.
"""
import os, pathlib
K = pathlib.Path(__file__).resolve().parent
H = K.parent / 'bogaz-cinayetleri'
AC = ('Üç dönemde geçen Türkçe ve İngilizce cinayet oyunu: delilleri incele, şifreleri çöz, katili bul. '
      'Günümüz İstanbul’u, 1936 ve 1757 Osmanlı dönemi; her dönemin kendi görüntüsü, müziği ve altı ayrı vakası var. '
      'Yanlış suçlamanın bedeli var, iki hakkın var. Her gün yeni bir mini vaka. '
      'A murder mystery game set in Istanbul across three eras: read the evidence, crack the codes, name the killer.')
BAS = f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b1016">
<meta name="description" content="{AC}">
<link rel="canonical" href="https://dogancansk.com/visuals/bogaz-cinayetleri/">
<meta property="og:title" content="Boğaz Cinayetleri · Bosphorus Murders">
<meta property="og:description" content="{AC}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://dogancansk.com/visuals/bogaz-cinayetleri/">
<meta property="og:image" content="https://dogancansk.com/visuals/bogaz-cinayetleri/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="192x192" href="simge-192.png">
<link rel="apple-touch-icon" href="simge-180.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Boğaz Cinayetleri">
<script data-goatcounter="https://dogancansk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<title>Boğaz Cinayetleri · Bosphorus Murders</title>
<style>html{{-webkit-text-size-adjust:100%}}[hidden]{{display:none!important}}img{{max-width:100%}}</style>
'''
s = BAS + (K / 'bas.html').read_text(encoding='utf-8').rstrip() + '\n</head>\n<body>\n' \
    + (K / 'govde.html').read_text(encoding='utf-8').rstrip() + '\n</body>\n</html>\n'
H.mkdir(exist_ok=True)
(H / 'index.html').write_text(s, encoding='utf-8')
print('yazıldı:', H / 'index.html', len(s), 'harf')
