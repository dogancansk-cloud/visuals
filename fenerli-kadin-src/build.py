#!/usr/bin/env python3
"""Fenerli Kadın: page.html (oyunun kendisi) -> fenerli-kadin/index.html (site sayfası).
Resimler fenerli-kadin/img, sesler fenerli-kadin/snd içinde durur. Derlenmiş index.html elle düzenlenmez."""
import os,re
here=os.path.dirname(os.path.abspath(__file__)); root=os.path.dirname(here)
page=open(os.path.join(here,'page.html'),encoding='utf8').read()
URL='https://dogancansk.com/visuals/fenerli-kadin/'
page=re.sub(r'<title>.*?</title>\n?','',page,count=1); page=re.sub(r'<meta name="claude:[^>]*>\n?','',page)
i=page.index('</style>')+len('</style>'); head,body=page[:i],page[i:]
back='<div class="over" id="title"></div>'; assert body.count(back)==1
body=body.replace(back,back+'\n    <a class="tbtn" id="vback" href="../?b=oyunlar" aria-label="Tüm oyunlar">← Projeler</a>')
DESC="Japonya'ya ilk yolculuk, Osaka'da üç gece ve elinde şakayıklı bir fener taşıyan bir kadın. Seçimlerle ilerleyen, iki sonlu bir hayalet hikâyesi. Türkçe ve İngilizce."
out=f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#0a1524">
<title>Fenerli Kadın · The Lantern Woman</title>
<meta name="description" content="{DESC}">
<link rel="canonical" href="{URL}">
<meta property="og:title" content="Fenerli Kadın · The Lantern Woman">
<meta property="og:description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="https://dogancansk.com/visuals/og/k/fenerli-kadin.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230a1524'/%3E%3Cellipse cx='16' cy='17' rx='8' ry='9' fill='%23f6c877'/%3E%3Cpath d='M12 7h8v2h-8zM12 25h8v2h-8z' fill='%23e8dfcb'/%3E%3Ccircle cx='16' cy='17' r='3.4' fill='%23b93a26'/%3E%3C/svg%3E">
<script data-goatcounter="https://dogancansk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<style>
:root{{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);background:#0a1524}}
body{{margin:0}}img{{max-width:100%}}[hidden]{{display:none!important}}
#vback{{position:absolute;left:max(14px,env(safe-area-inset-left,0px));top:14px;text-decoration:none}}#title[hidden]+#vback{{display:none}}
</style>
{head.strip()}
</head>
<body>
{body.strip()}
</body>
</html>
'''
d=os.path.join(root,'fenerli-kadin'); os.makedirs(d,exist_ok=True)
open(os.path.join(d,'index.html'),'w',encoding='utf8').write(out)
have={x+'/'+f for x in ('img','snd') for f in os.listdir(os.path.join(d,x))}
print('index.html',len(out)//1024,'KB ·',len(have),'dosya,',sum(os.path.getsize(os.path.join(d,f)) for f in have)//1024,'KB')
