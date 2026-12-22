"""Janissary Defence derleme: python3 build.py
page.html + js/*.js + fonts/*.woff2 -> ../janissary-defence/index.html (tek dosya, çevrimdışı çalışır)"""
import base64,glob,os
H=os.path.dirname(os.path.abspath(__file__)); R=lambda p: open(os.path.join(H,p),encoding='utf-8').read()
b=lambda n: base64.b64encode(open(os.path.join(H,'fonts',n+'.woff2'),'rb').read()).decode()
X='U+011E-011F,U+0130,U+015E-015F'
ff=lambda fam,w,n,r='': "@font-face{font-family:%s;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')%s}\n"%(fam,w,b(n),(';unicode-range:'+r) if r else '')
fonts=ff('Lilita','400','lilita')
for w in ('600','800'): fonts+=ff('Baloo',w,'baloo'+w,'U+0-10F,U+131,U+2000-22FF')+ff('Baloo',w,'baloo'+w+'x',X)
js='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(H,'js','*.js'))))
out=R('page.html').replace('/*FONTS*/',fonts).replace('/*JS*/',js)
p=os.path.join(H,'..','janissary-defence','index.html'); os.makedirs(os.path.dirname(p),exist_ok=True)
open(p,'w',encoding='utf-8').write(out); print(len(out)//1024,'KB')
