"""Er Meydanı derleme: python3 er-meydani-src/build.py → er-meydani/index.html + sw.js + manifest (tek dosya, internetsiz açılır)
Kurallar js/0-kurallar.js. Denemeler: node er-meydani-src/test/kural.js ve node er-meydani-src/test/denge.js 500"""
import base64,glob,hashlib,json,os
d=os.path.dirname(os.path.abspath(__file__));s=open(d+'/page.html',encoding='utf8').read()
R={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2212','latin-ext':'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF'}
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
css=''.join(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(f"{d}/fonts/{slug}-{sub}-{w}-normal.woff2")}) format("woff2");unicode-range:{ur}}}\n'
  for fam,slug,w in(('Rakkas','rakkas',400),('Alegreya Sans','alegreya-sans',500),('Alegreya Sans','alegreya-sans',800)) for sub,ur in R.items())
js='\n'.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(d+'/js/*.js')))
g={os.path.splitext(os.path.basename(f))[0]:f for f in sorted(glob.glob(d+'/gorseller/*')) if f.lower().endswith(('.jpg','.jpeg','.png','.webp'))}
mime=lambda f:'image/'+f.lower().rsplit('.',1)[1].replace('jpg','jpeg')
js=js.replace('/*GORSEL*/',','.join(f'"{k}":{{src:"data:{mime(f)};base64,{b64(f)}"}}' for k,f in g.items()))
s=s.replace('/*FONTS*/',css).replace('/*JS*/',js)
i=s.index('<div id="cihaz">')
head='''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Er Meydanı">
<meta name="theme-color" content="#0a2a2f">
<meta name="robots" content="noindex">
<meta name="description" content="Türk masalları ve mitolojisi temalı, internetsiz oynanan savaş kart oyunu.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="simge-180.png">
<link rel="icon" href="simge-180.png">
<script data-goatcounter="https://dogancansk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
'''
import re
kafa=re.sub(r'<meta name="claude:[^>]*>\n','',s[:i])
html=head+kafa+'</head>\n<body>\n'+s[i:]+'</body>\n</html>\n'
o=d+'/../er-meydani';os.makedirs(o,exist_ok=True)
open(o+'/index.html','w',encoding='utf8').write(html)
v=hashlib.sha1(html.encode()).hexdigest()[:10]
json.dump({"name":"Er Meydanı","short_name":"Er Meydanı","start_url":"./","scope":"./","display":"fullscreen","orientation":"landscape","background_color":"#0a2a2f","theme_color":"#0a2a2f","lang":"tr","icons":[{"src":"simge-180.png","sizes":"180x180","type":"image/png"},{"src":"simge-512.png","sizes":"512x512","type":"image/png"}]},open(o+'/manifest.webmanifest','w',encoding='utf8'),ensure_ascii=False)
open(o+'/sw.js','w',encoding='utf8').write('''// Er Meydanı: internetsiz açılış. Yalnız bu klasörün dosyalarına ve kendi önbelleğine dokunur.
const AD='er-meydani-%s',L=['./','manifest.webmanifest','simge-180.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('er-meydani-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  const sayfa=e.request.mode==='navigate',onb=()=>caches.open(AD).then(c=>c.match(sayfa?'./':e.request));
  if(!sayfa){e.respondWith(onb().then(r=>r||fetch(e.request)));return}
  // sayfa: önce internetteki yeni sürüm, 2,5 saniyede gelmezse telefondaki
  e.respondWith(new Promise(son=>{let t=setTimeout(()=>onb().then(r=>r&&son(r)),2500);fetch(e.request,{cache:'no-cache'}).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put('./',k))}son(r)}).catch(()=>{clearTimeout(t);onb().then(r=>son(r||Response.error()))})}))});
'''%v)
print(len(html)//1024,'KB, sürüm',v,', resim',len(g))
