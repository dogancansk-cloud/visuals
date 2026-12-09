# Boğaz Taksi 3B derleyici: 2B oyunun kodu + 3B görünüm katmanı -> bogaz_taksi_3d.html
# Kullanım: python3 build.py ../bogaz_taksi.html v3_view.js ../bogaz_taksi_3d.html
import sys,re
src2d,_,out=sys.argv[1:4]
d2=open(src2d,encoding='utf-8').read()
V3=open(sys.argv[2],encoding='utf-8').read()
import os
SRC=os.path.dirname(os.path.abspath(sys.argv[2]))
# v3_view.js içindeki /*@include dosya.js*/ satırları, aynı klasördeki dosyanın içeriğiyle değişir
V3=re.sub(r'/\*@include ([\w.]+)\*/',lambda m:open(os.path.join(SRC,m.group(1)),encoding='utf-8').read(),V3)
TEST=len(sys.argv)>4 and sys.argv[4]=='test'

s=d2
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:80]);s=s.replace(a,b)
# başlık
rep("<title>Boğaz Taksi</title>","<title>Boğaz Taksi 3B</title>")
s=s.replace('og:title" content="Boğaz Taksi','og:title" content="Boğaz Taksi 3B',1)
# Three.js (modül) — hazır olunca 3B görünüm kurulur
rep("</head>",'''<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"}}</script>
<script type="module">import * as T from 'three';window.THREE=T;window.dispatchEvent(new Event('three-ready'));</script>
<style>#gl{position:absolute;inset:0;width:100%;height:100%;display:block}#c{cursor:default}
#load3{position:fixed;inset:0;z-index:150;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#cfe3ee;color:#14283c;font:700 16px system-ui,-apple-system,sans-serif;transition:opacity .5s}
#load3 i{width:34px;height:34px;border-radius:50%;border:4px solid rgba(20,40,60,.2);border-top-color:#14283c;animation:l3 1s linear infinite}@keyframes l3{to{transform:rotate(360deg)}}
#fail3{position:fixed;inset:0;z-index:160;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;background:#cfe3ee;color:#14283c;font:600 15px system-ui,sans-serif}#fail3[hidden]{display:none}#fail3 a{color:#14283c}</style>
</head>''',1)
rep('<canvas id="c"','<div id="load3"><i></i><span>Boğaz yükleniyor… · Loading…</span></div><div id="fail3" hidden><p>3B görüntü bu cihazda açılamadı. <a href="bogaz_taksi.html">2B Boğaz Taksi</a> her cihazda çalışır.</p></div>\n<canvas id="gl" aria-hidden="true"></canvas><canvas id="c"')
s=s.replace('<h1>Boğaz <span>Taksi</span></h1>','<h1>Boğaz <span>Taksi 3B</span></h1>').replace('<h1 id="nsLoginT">Boğaz <span>Taksi</span></h1>','<h1 id="nsLoginT">Boğaz <span>Taksi 3B</span></h1>')
# kayıtlar 2B'den ayrı
for a,b in [("'bogaz-taksi-v2'","'bt3d-v3'"),("'bt-daily'","'bt3d-daily'"),("'bt-ch'","'bt3d-ch'"),("'bogaz-taksi-ach'","'bt3d-ach'"),("'bt-bach'","'bt3d-bach'"),("'bt-cloud-msg'","'bt3d-cloud-msg'")]:
    assert s.count(a)>=1,a;s=s.replace(a,b)
# bulut kaydı da ayrı: saves3d/<uid>
n0=s.count("collection('saves')");assert n0>=3,n0;s=s.replace("collection('saves')","collection('saves3d')")
# skor tablosu 3B için ayrı koleksiyonlar
n1=s.count("collection('lb_'+");assert n1>=3,n1;s=s.replace("collection('lb_'+","collection('lb3d_'+")
rep("const chCol=()=>'ch_'+","const chCol=()=>'ch3d_'+")
# joystick 2B'deki gibi: parmağı sürüklediğin yöne gider. 3B'de yön kameraya göredir (yukarı = ekranda ileri).
# Hız, ivme ve dönüş değerleri 2B ile birebir aynı kalır; dalga, yatma, baş kalkması yalnızca görüntüdür (v3_view.js).
rep("if(len>8){const d=wrap(Math.atan2(dy,dx)-boat.a);","if(len>8){const d=wrap((V3?V3.joy(Math.atan2(dy,dx)):Math.atan2(dy,dx))-boat.a);")
# iskeleden ayrılış: 3B'de tekne iskelenin ucunun ilerisine süzülür (2B'deki nokta 3B iskelenin üstüne denk geliyor)
rep("gx=fp?p.ox:p.wx,gy=fp?p.oy:p.wy","gx=fp?p.ox:(p.u3?p.u3[0]:p.wx),gy=fp?p.oy:(p.u3?p.u3[1]:p.wy)")
# GPS oku ayarı (yalnızca 3B)
rep("let ECO=false;","let ECO=false;let GPS=true;try{GPS=localStorage.getItem('bt3d-gps')!=='0'}catch(_){}")
rep("""   <div class="ns-row"><span>${t('Müzik','Music')}</span>""","""   <div class="ns-row"><span>${t('GPS oku','GPS arrow')}</span><button class="ns-sw" type="button" data-s="gps" aria-pressed="${GPS}" aria-label="${t('GPS oku','GPS arrow')}"><i></i></button></div>
   <div class="ns-row"><span>${t('Müzik','Music')}</span>""")
rep("  if(a==='eco'){","  if(a==='gps'){GPS=!GPS;try{localStorage.setItem('bt3d-gps',GPS?'1':'0')}catch(_){}renderSet();return}\n  if(a==='eco'){")
# çizim: 2B harita yerine 3B
rep("function draw(){\n  const day=getDayFactor();","function draw(){if(V3)V3.draw()}\nfunction draw2D(){\n  const day=getDayFactor();")
rep("function drawRP(){if(!rp)return draw();","function drawRP(){if(V3)V3.draw()}\nfunction drawRP2D(){if(!rp)return draw();")
rep("if(WIDE&&sheetMini)setMini(false)}","if(WIDE&&sheetMini)setMini(false);if(V3)V3.resize()}")
rep("/* ---------- Boot ---------- */",V3+"\n/* ---------- Boot ---------- */")
rep("_startWhenFontsReady()\n})();","""_startWhenFontsReady();
function v3go(){if(V3)return;try{V3=makeV3(window.THREE);V3.resize();V3.snap()}catch(e){console.error(e);$('fail3').hidden=false}const l=$('load3');if(l){l.style.opacity=0;setTimeout(()=>l.remove(),600)}}
if(window.THREE)setTimeout(v3go,30);else addEventListener('three-ready',()=>setTimeout(v3go,30),{once:true});
window.__bt3={st,boat,PIERS,NPCS,moor:i=>moor(i),get V3(){return V3},get rp(){return rp},WX,DOL,setTime:v=>{time=v},step:dt=>step(dt)};/*TESTHOOK*/
})();""")
s=s.replace('/*TESTHOOK*/','window.__ev=s=>eval(s);' if TEST else '')
open(out,'w',encoding='utf-8').write(s);print('ok',len(s))
