# Boğaz Taksi 3B derleyici: 2B oyunun kodu + 3B görünüm katmanı -> bogaz_taksi_3d.html
# Kullanım: python3 build.py ../bogaz_taksi.html v3_view.js ../bogaz_taksi_3d.html
import sys,re
src2d,_,out=sys.argv[1:4]
d2=open(src2d,encoding='utf-8').read()
V3=open(sys.argv[2],encoding='utf-8').read()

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
rep("KEY='bogaz-taksi-v2'","KEY='bt3d-v3'");rep("KEY='bt-daily'","KEY='bt3d-daily'");rep("KEY='bt-ch'","KEY='bt3d-ch'");rep("_KEY='bogaz-taksi-ach'","_KEY='bt3d-ach'")
# skor tablosu 3B için ayrı koleksiyonlar
n1=s.count("collection('lb_'+");assert n1>=3,n1;s=s.replace("collection('lb_'+","collection('lb3d_'+")
rep("const chCol=()=>'ch_'+","const chCol=()=>'ch3d_'+")
# joystick: kameraya göre (yukarı = ileri)
# 3B sürüş: joystick yukarı = gaz, aşağı = geri, yanlar = dümen (kameraya göre)
rep("if(len>8){const d=wrap(Math.atan2(dy,dx)-boat.a);turn=clamp(d*3,-1,1);thr=Math.min(1,(len-8)/46)*Math.max(0,Math.cos(d));if(Math.abs(d)>1.1)thr=Math.max(thr,.3)}}",
    "if(len>8){const k=Math.min(1,(len-8)/46),ux=dx/len,uy=dy/len,sx=Math.abs(ux)<.12?0:(Math.abs(ux)-.12)/.88*Math.sign(ux);turn=Math.sign(sx)*Math.pow(Math.abs(sx),1.35)*Math.min(1,k*1.5);thr=uy<0?-uy*k:-uy*k*.45;if(Math.abs(uy)<.25)thr=Math.max(thr,.25*k)}}")
# 3B sürüş fiziği: ağırlık hissi (yumuşak hızlanma, süzülme), yavaş dönen dümen, hıza bağlı dönüş, dönüşte dışa kayma
rep("""    const tv=thr*cap('motor'),acc=Math.abs(tv)<Math.abs(boat.v)?42:60;
    boat.v+=clamp(tv-boat.v,-acc*dt,acc*dt);
    boat.a=wrap(boat.a+turn*2.6*dt*(.45+.55*Math.min(1,Math.abs(boat.v)/30)));""",
"""    const tv=thr*cap('motor'),rr=turn===0?5:3.6;boat.rud=(boat.rud||0)+clamp(turn-(boat.rud||0),-rr*dt,rr*dt);
    {const v0=boat.v,brk=thr!==0&&tv*boat.v<0&&Math.abs(boat.v)>4,kk=thr===0?.5:brk?2:1.15;
      boat.v+=(tv-boat.v)*(1-Math.exp(-kk*dt))+clamp(tv-boat.v,-7*dt,7*dt)*(thr===0?.7:1);if((tv-v0)*(tv-boat.v)<0)boat.v=tv;
      boat.v*=1-.2*Math.abs(boat.rud)*dt;boat.acc=(boat.acc||0)+((boat.v-v0)/Math.max(dt,1e-3)-(boat.acc||0))*Math.min(1,dt*6)}
    const sp_=Math.abs(boat.v),tr_=boat.rud*2.25*(.2+.8*Math.min(1,sp_/22))*(1-.2*Math.min(1,sp_/Math.max(1,cap('motor'))))*(boat.v<-2?-1:1);
    boat.a=wrap(boat.a+tr_*dt);boat.slip=(boat.slip||0)+(-tr_*boat.v*.1-(boat.slip||0))*Math.min(1,dt*2.6);""")
rep("let nx=boat.x+(Math.cos(boat.a)*boat.v+cx+WX.wx)*dt,ny=boat.y+(Math.sin(boat.a)*boat.v+cy+WX.wy)*dt;",
    "let nx=boat.x+(Math.cos(boat.a)*boat.v-Math.sin(boat.a)*(boat.slip||0)+cx+WX.wx)*dt,ny=boat.y+(Math.sin(boat.a)*boat.v+Math.cos(boat.a)*(boat.slip||0)+cy+WX.wy)*dt;")
s=s.replace("ekrana basılı tutup sürükle; tekne o yöne döner ve hızlanır.","ekrana basılı tutup sürükle: yukarı gaz, aşağı geri, sağ-sol dümen.").replace("press and drag on the screen; the boat turns that way and speeds up.","press and drag on the screen: up is throttle, down is reverse, left-right steers.")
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
window.__bt3={st,boat,PIERS,NPCS,moor:i=>moor(i),get V3(){return V3},get rp(){return rp},WX,DOL,setTime:v=>{time=v},step:dt=>step(dt)};
})();""")
open(out,'w',encoding='utf-8').write(s);print('ok',len(s))
