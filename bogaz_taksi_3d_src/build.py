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
# KONTROL (3B'ye özel, GTA'da yürür gibi): joystick'in yönü ekrana göredir ve kamera dönerken sabit kalır (v3_view.js: joyOrbit).
# Joystick'in yönü ve gazı v3_drive_rules.js'teki joyDrive'a gider (dümen + gaz + tornistan).
rep("if(len>8){const d=wrap(Math.atan2(dy,dx)-boat.a);turn=clamp(d*3,-1,1);thr=Math.min(1,(len-8)/46)*Math.max(0,Math.cos(d));if(Math.abs(d)>1.1)thr=Math.max(thr,.3)}}",
    "if(len>8){const d=wrap(Math.atan2(dy,dx)+(V3?V3.yaw()+Math.PI/2:0)-boat.a),J=joyDrive(d,Math.min(1,(len-8)/46));turn=J[0];thr=J[1]}else boat.bk=0}")
# SÜRÜŞ (Aralık 2026): gerçek tekne hissi. Kurallar v3_drive_rules.js'te: kademeli hızlanma, gaz bırakınca süzülme, dönüşte kayma, geri çekince tornistan (fren)
rep("else{thr=keys.u?1:keys.d?-.45:0;turn=(keys.r?1:0)-(keys.l?1:0)}","else{boat.bk=0;thr=keys.u?1:keys.d?(boat.v>4?-1:-.45):0;turn=(keys.r?1:0)-(keys.l?1:0)}")
rep("const tv=thr*cap('motor')*(CH?1:hpK()),acc=Math.abs(tv)<Math.abs(boat.v)?42:60;","drive3(dt,thr,turn);")
rep("boat.v+=clamp(tv-boat.v,-acc*dt,acc*dt);","")
rep("boat.a=wrap(boat.a+turn*2.6*dt*(.45+.55*Math.min(1,Math.abs(boat.v)/30)));","")
rep("let nx=boat.x+(Math.cos(boat.a)*boat.v+cx+WX.wx)*dt,ny=boat.y+(Math.sin(boat.a)*boat.v+cy+WX.wy)*dt;","let nx=boat.x+(Math.cos(boat.a)*boat.v-Math.sin(boat.a)*boat.vs+cx+WX.wx)*dt,ny=boat.y+(Math.sin(boat.a)*boat.v+Math.cos(boat.a)*boat.vs+cy+WX.wy)*dt;")
rep("boat.v*=.92}","boat.v*=.92;boat.vs*=.5}",4)
rep("else boat.v*=-.3;","else{boat.v*=-.3;boat.vs=0}")
rep("bumpT=stun+1.5;boat.v*=.2;","bumpT=stun+1.5;boat.v*=.2;boat.vs*=.2;boat.th=0;")
rep("the boat turns that way and speeds up.","the boat turns that way and speeds up. Let go and it glides on; pull back to brake (on a keyboard: the down arrow).")
rep("tekne o yöne döner ve hızlanır.","tekne o yöne döner ve hızlanır. Bırakınca tekne süzülmeye devam eder; frenlemek için geriye çek (klavyede aşağı ok).")
rep("const sf=moored<0?Math.min(1,Math.abs(boat.v)/cap('motor')):0;","const sf=moored<0?Math.min(1,.45*Math.abs(boat.th||0)+.6*Math.abs(boat.v)/cap('motor')):0;")
# AKINTI: Boğaz'da hep güneye. Kolay'da tekneyi itmez, zorluk arttıkça itme artar (2B'de Kolay 4, Zor ters yöndeydi). Görüntüsü v3_water.js'te.
rep("const inB=boat.x>800&&boat.y<2650,cf=DF().cur,cx=inB?(st.diff==='kaos'?cf*.6*Math.cos(time*.21):-1):0,cy=inB?(st.diff==='kaos'?cf*Math.sin(time*.3):cf):0;","const CU=curAt(boat.x,boat.y),cx=CU[0],cy=CU[1];")
rep("weather:'Poyraz 6 kn · Hafif Akıntı',weathere:'Poyraz 6 kn · Light Current'","weather:'Hafif rüzgâr, ara sıra yağmur',weathere:'Light breeze, some rain'")
rep("weather:'Lodos 20 kn · Ters Akıntı',weathere:'Lodos 20 kn · Counter-Current'","weather:'Lodos 20 kn · Güçlü Akıntı',weathere:'Lodos 20 kn · Strong Current'")
# yakıt %25'in altına inince gösterge kırmızı yanıp söner
rep("$('fuelWrap').classList.toggle('low',f/cap('tank')<.2);","{const lw=!CH&&f/cap('tank')<.25;$('fuelWrap').classList.toggle('low',lw);$('fuelWrap').parentNode.classList.toggle('fuel-low',lw)}")
rep("</head>","<style>.stat.fuel-low{border-radius:9px;animation:fl3 .8s ease-in-out infinite}.stat.fuel-low .v{color:#fff!important}.stat.fuel-low svg{color:#fff}@keyframes fl3{0%,100%{background:rgba(226,45,36,.18);box-shadow:0 0 0 4px rgba(226,45,36,.18)}50%{background:#e22d24;box-shadow:0 0 0 4px #e22d24,0 0 14px 4px rgba(226,45,36,.7)}}</style>\n</head>")
# BAŞLANGIÇ TEKNESİ TURKUAZ (3B'ye özel, 16 Aralık 2026): katalogdaki "Turkuaz taksi" ile yer değiştirir; o artık "Sarı taksi".
# Tekne kimlikleri ('taksi', 'turkuaz') aynı kalır ki eski kayıtlar bozulmasın. Süs sekmesindeki varsayılan renk de turkuaz, "Taksi sarısı" satın alınan renk olur.
rep("{id:'taksi',c:'t',n:'Sarı taksi',e:'Yellow taxi',p:0,b:{},d:{k:'taxi',L:34,W:15,h:['#facc15','#1b1b1b'],p:'check',dk:'#fff8e8',cab:[-7,10,9,'#fdfdf8']}}",
    "{id:'taksi',c:'t',n:'Turkuaz taksi',e:'Turquoise taxi',p:0,b:{},d:{k:'taxi',L:34,W:15,h:['#1fd0d4','#10212e'],p:'check',dk:'#f6f0de',cab:[-7,10,9,'#fdfdf8']}}")
rep("{id:'turkuaz',c:'t',n:'Turkuaz taksi',e:'Turquoise taxi',p:6000,b:{motor:2,seat:1},d:{k:'taxi',L:34,W:15,h:['#14b8a6','#ffffff'],p:'rim',dk:'#f0fdfa',cab:[-7,10,9,'#ffffff']}}",
    "{id:'turkuaz',c:'t',n:'Sarı taksi',e:'Yellow taxi',p:6000,b:{motor:2,seat:1},d:{k:'taxi',L:34,W:15,h:['#f2b705','#1b1b1b'],p:'check',dk:'#fff8e8',cab:[-7,10,9,'#fdfdf8']}}")
rep("['Taksi sarısı','Taxi yellow',null,0]","['Turkuaz','Turquoise',null,0]")
rep("['Turkuaz','Turquoise','#14b8a6',2000]","['Taksi sarısı','Taxi yellow','#f2b705',2000]")
rep("Renk sadece sarı taksiye uygulanır","Renk sadece turkuaz taksiye uygulanır")
rep("Hull colour applies to the yellow taxi only","Hull colour applies to the turquoise taxi only")
# yolcular: 3B'de iskele boyunca yürüyen, daha yavaş ve iri yolcular; vapurlar iskelede 2 sn daha uzun bekler
rep("function boardAnim(pi,n,cargo,off){","function boardAnim(pi,n,cargo,off){return boardAnim3(pi,n,cargo,off);")
rep("function ferryCrowd(n,pi){","function ferryCrowd(n,pi){return ferryCrowd3(n,pi);")
rep("n.wait=n.type==='cruise'?n.ws:5;","n.wait=n.type==='cruise'?n.ws:7;")
rep("n.wait=n.type==='cruise'?n.wb:5;","n.wait=n.type==='cruise'?n.wb:7;")
# KAOS OLAYLARI: olay gemileri (yelkenli, sahil güvenlik) 2B'nin gemi düzenine eklenir
rep("updateNpcs(dt);wxStep(dt);","updateNpcs(dt);keStep(dt);wxStep3(dt);seaStep(dt);")
# HAVA (3B'ye özel): kurallar v3_view.js'te (wxStep3). Kolay'da yalnız yağmur ve hafif rüzgâr
rep("function wxReset(){","function wxReset(){return wxReset3();")
rep("const fogOn=()=>(WX.kind==='fog'||WX.kind==='storm')?WX.k:0;","const fogOn=()=>(WX.kind==='fog'||WX.kind==='storm')?WX.k:0;")
# gök gürültüsü, gövdeye vuran dalga, yağmur sesi
rep("    ach(){if(!ok())return;const n=ac.currentTime;[523","    thunder(v){if(!ok()||!nb)return;const n=ac.currentTime+.02;[[95,.5,3.6,.32],[230,.24,1.5,.55]].forEach(q=>{const s=ac.createBufferSource(),f=lp(q[0]*3),g=ac.createGain();s.buffer=nb;s.loop=true;s.playbackRate.value=q[3];f.frequency.setValueAtTime(q[0]*4,n);f.frequency.exponentialRampToValueAtTime(q[0],n+q[2]);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(q[1]*v*1.5,n+.07);g.gain.exponentialRampToValueAtTime(q[1]*v*.5,n+q[2]*.35);g.gain.exponentialRampToValueAtTime(.0001,n+q[2]);s.connect(g);g.connect(f);s.start(n);s.stop(n+q[2]+.05)})},\n    slap(k){if(!ok()||!nb)return;const n=ac.currentTime,s=ac.createBufferSource(),f=lp(900),g=ac.createGain();s.buffer=nb;s.playbackRate.value=.8;env(g,n,.012,.12+.3*k,.32);s.connect(g);g.connect(f);s.start(n);s.stop(n+.36);tone('sine',120,n,.2,.1+.14*k,55)},\n    ach(){if(!ok())return;const n=ac.currentTime;[523")
rep("let ac=null,bus=null,timer=null,wind=null,","let ac=null,bus=null,timer=null,wind=null,rainL=null,rainH=null,")
rep("wind=loop(noise(4,false),'bandpass',500,.8,.004);","wind=loop(noise(4,false),'bandpass',500,.8,.004);rainL=loop(noise(4,false),'bandpass',1500,.35,0);rainH=loop(noise(3,false),'highpass',4200,.5,0);")
rep("wind.f.frequency.setTargetAtTime(500+k*500,n,2)}}","wind.f.frequency.setTargetAtTime(500+k*500,n,2)}if(rainL){const r=typeof isRain==='function'&&isRain()?WX.k*(WX.kind==='storm'?1.5:1):0;rainL.g.gain.setTargetAtTime(r*.035,n,1.2);rainH.g.gain.setTargetAtTime(r*.016,n,1.2)}}")
# DALGA FİZİĞİ: büyük gemilerin dalgası tekneyi zıplatır ve yavaşlatır (waveRide)
rep("    const px0=boat.x,py0=boat.y;","    waveRide(dt);const px0=boat.x,py0=boat.y;")
# DENİZDE SÜRPRİZ GÖREVLER: iskeleye varınca tamamlanır; tekne çekerken hız düşer (v3_sea_rules.js seaDrag, v3_drive_rules.js drvP içinde uygulanır)
rep("function moor(i,silent){moored=i;","function moor(i,silent){moored=i;drvStop();if(!silent)try{seaMoor(i)}catch(_){}")
# YAĞMUR TARİFESİ: yağmurda yolcu işleri artar ve %15 fazla öder (rainJob)
rep("  const pax=Math.random()<.6;let n,label,pay,lb;","  const pax=Math.random()<(!CH&&isRain()?.8:.6);let n,label,pay,lb;")
rep("  pay=r5(pay*DF().pay);\n  const J=","  if(pax&&!CH&&isRain()){pay=r5(pay*1.15);label+=' · yağmur tarifesi';lb[4]=1}\n  pay=r5(pay*DF().pay);\n  const J=")
rep("return s+(night?' · night fare':'')}","return s+(night?' · night fare':'')+(j.lb[4]?' · rain fare':'')}")
rep("function buildNpcs(){const d=DF(),up=TPATH.slice().reverse();NPCS.length=0;","function buildNpcs(){const d=DF(),up=TPATH.slice().reverse();NPCS.length=0;keReset();seaReset();")
rep("const PRIO={tanker:3,cruise:2,ferry:1};","const PRIO={tanker:3,cruise:2,ferry:1,guard:0,sail:0};")
rep("if(n.type==='tanker'){if(n.s>n.r.len)n.s=0}","if(n.type==='tanker'||n.loop){if(n.s>n.r.len)n.s=n.loop?n.s-n.r.len:0}")
rep("if(k===i)continue;const o=NPCS[k];if(o.x==null)continue;","if(k===i)continue;const o=NPCS[k];if(o.x==null||(n.type==='sail'&&o.type==='sail'))continue;")
rep("n.hornT=9;n.honk=1.6;SFX.horn(n.type)}","n.hornT=9;n.honk=1.6;SFX.horn(n.type==='guard'?'ferry':n.type)}")
# fotoğraf modu: duraklatma menüsünde düğme; açıkken görüntü akıcı çizilir
rep("  if(ing)h+=`<button class=\"ns-btn pri\" type=\"button\" data-s=\"resume\">${t('Devam et','Resume')}</button>`;","  if(ing)h+=`<button class=\"ns-btn pri\" type=\"button\" data-s=\"resume\">${t('Devam et','Resume')}</button><button class=\"ns-btn\" type=\"button\" data-s=\"photo\">📷 ${t('Fotoğraf modu','Photo mode')}</button>`;")
rep("  if(a==='help'){openHelp();return}","  if(a==='photo'){$('setM').hidden=true;setMode=null;if(V3)V3.photo();return}\n  if(a==='help'){openHelp();return}")
rep("function frame(t){const iv=paused?(","function frame(t){const iv=window.__photo?16.6:paused?(")
# MENÜ TEMASI (3B'ye özel): yazı tipleri ve renkler v3_menu.css + fonts/ klasöründen gömülür; tema ayarı 2B'den ayrı tutulur
import base64
_LAT="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
_EXT="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF"
def _ff(fam,f,rng):
    b=base64.b64encode(open(os.path.join(SRC,'fonts',f),'rb').read()).decode()
    return '@font-face{font-family:"%s";font-style:normal;font-weight:400 900;font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}'%(fam,b,rng)
_css=''.join([_ff('DM Serif Display','dm-serif-display-latin-400-normal.woff2',_LAT),_ff('DM Serif Display','dm-serif-display-latin-ext-400-normal.woff2',_EXT),
  _ff('Archivo','archivo-latin-800-normal.woff2',_LAT),_ff('Archivo','archivo-latin-ext-800-normal.woff2',_EXT)])+open(os.path.join(SRC,'v3_menu.css'),encoding='utf-8').read()
rep('<div id="app">','<style>'+_css+'</style>\n<div id="app">') # 2B'nin stillerinden sonra gelsin ki onları ezebilsin
n2=s.count('bogaz-taksi-theme');assert n2>=2,n2;s=s.replace('bogaz-taksi-theme','bt3d-theme')
rep("function xmSet(v){XMAS=v;","function xmSet(v){XMAS=v;document.documentElement.classList.toggle('xmas',!!v);")
# ÖDÜLLÜ REKLAM ve REKLAMSIZ: teslimattan sonra ×2 düğmesi, ayarlarda satın alma (yalnızca uygulamada ya da ?ads=test)
rep("evCount(j,p);toast(jobLabel(j)+t(' teslim edildi · +',' delivered · +')+tl(pay)+note,j.t<=0);","evCount(j,p);toast(jobLabel(j)+t(' teslim edildi · +',' delivered · +')+tl(pay)+note,j.t<=0);try{adX2(pay)}catch(_){}")
rep("""   <div class="ns-row"><span>${t('Dil','Language')}</span>""","""   ${ADS.on?`<div class="ns-row"><span>${t('Reklamsız','No ads')}</span>${ADS.noAds?`<b style="color:var(--ns-teal)">✓ ${t('Alındı','Purchased')}</b>`:`<button class="ns-btn sec" type="button" data-s="noads" style="min-height:40px;width:auto;padding:0 14px">${t('Satın al','Buy')} · <span id="adPrice">₺49,99</span></button>`}</div>${ADS.noAds?'':`<div class="ns-row"><span style="font-size:13px;opacity:.8">${t('Daha önce aldıysan','Bought it before?')}</span><button class="ns-btn sec" type="button" data-s="restore" style="min-height:36px;width:auto;padding:0 12px;font-size:13px;white-space:nowrap">${t('Geri yükle','Restore')}</button></div>`}`:''}
   <div class="ns-row"><span>${t('Dil','Language')}</span>""")
rep("  if(a==='photo'){","  if(a==='noads'||a==='restore'){b.disabled=true;(a==='noads'?ADS.buy():ADS.restore()).then(ok=>{toast(ok?t('Reklamsız açıldı. Teşekkürler!','Ads removed. Thank you!'):a==='restore'?t('Geri yüklenecek satın alma bulunamadı','No purchase to restore'):t('Satın alma tamamlanmadı','Purchase not completed'),!ok);renderSet()});return}\n  if(a==='photo'){")
rep("function renderSet(){if(!setMode)return;","function renderSet(){if(!setMode)return;setTimeout(()=>{const e=$('adPrice');if(e)ADS.price().then(p=>{e.textContent=p})},0);")
# 3B'nin kendi gizlilik sayfası (reklam ve satın alma bölümü var)
n3=s.count('bogaz_taksi_gizlilik.html');assert n3>=1,n3;s=s.replace('bogaz_taksi_gizlilik.html','bogaz_taksi_3d_gizlilik.html')
# çarpışmada telefon titrer (destekleyen cihazlarda)
rep("if(j.sp===1||j.sp===2)j.hit=(j.hit|0)+1})}SFX.crash();","if(j.sp===1||j.sp===2)j.hit=(j.hit|0)+1})}SFX.crash();try{navigator.vibrate&&navigator.vibrate([90,40,70])}catch(_){}")
# düdük sesi uzaklığa göre kısılabilir
rep("horn(kind){if(!ok())return;const n=ac.currentTime,big=kind!=='ferry',f=lp(big?420:650),base=big?73:110,dur=big?2.2:1.5,pk=.22;","horn(kind,vol){if(!ok())return;const n=ac.currentTime,big=kind!=='ferry',f=lp(big?420:650),base=big?73:110,dur=big?2.2:1.5,pk=.22*(vol==null?1:vol);")
# iskeleden ayrılış: 3B'de tekne iskelenin ucunun ilerisine süzülür (2B'deki nokta 3B iskelenin üstüne denk geliyor)
rep("gx=fp?p.ox:p.wx,gy=fp?p.oy:p.wy","gx=fp?p.ox:(p.u3?p.u3[0]:p.wx),gy=fp?p.oy:(p.u3?p.u3[1]:p.wy)")
# GPS oku ayarı (yalnızca 3B)
rep("let ECO=false;","let ECO=false;let CAMD=3;try{const v=localStorage.getItem('bt3d-cam2');if(v!=null)CAMD=Math.max(0,Math.min(3,+v|0))}catch(_){}")
rep("""   <div class="ns-row"><span>${t('Dil','Language')}</span>""","""   <div class="ns-row"><span>${t('Kamera','Camera')}</span>${seg('cam',[[3,t('Alçak','Low')],[0,t('Yakın','Near')],[1,t('Orta','Mid')],[2,t('Uzak','Far')]],CAMD)}</div>
   <div class="ns-row"><span>${t('Dil','Language')}</span>""")
rep("  if(a==='lang')setLang(b.dataset.v);","  if(a==='cam'){CAMD=+b.dataset.v;try{localStorage.setItem('bt3d-cam2',String(CAMD))}catch(_){}resize()}\n  if(a==='lang')setLang(b.dataset.v);")
rep("let ECO=false;","let ECO=false;let GPS=true;try{GPS=localStorage.getItem('bt3d-gps')!=='0'}catch(_){}")
rep("""   <div class="ns-row"><span>${t('Müzik','Music')}</span>""","""   <div class="ns-row"><span>${t('GPS oku','GPS arrow')}</span><button class="ns-sw" type="button" data-s="gps" aria-pressed="${GPS}" aria-label="${t('GPS oku','GPS arrow')}"><i></i></button></div>
   <div class="ns-row"><span>${t('Müzik','Music')}</span>""")
rep("let ECO=false;","let ECO=false;let MBLUR=true;try{MBLUR=localStorage.getItem('bt3d-mb')!=='0'}catch(_){}")
rep("""   <div class="ns-row"><span>${t('Müzik','Music')}</span>""","""   ${matchMedia('(pointer:coarse)').matches?'':`<div class="ns-row"><span>${t('Hareket bulanıklığı','Motion blur')}</span><button class="ns-sw" type="button" data-s="mb" aria-pressed="${MBLUR}" aria-label="${t('Hareket bulanıklığı','Motion blur')}"><i></i></button></div>`}
   <div class="ns-row"><span>${t('Müzik','Music')}</span>""")
rep("  if(a==='eco'){","  if(a==='mb'){MBLUR=!MBLUR;try{localStorage.setItem('bt3d-mb',MBLUR?'1':'0')}catch(_){}renderSet();return}\n  if(a==='eco'){")
rep("  if(a==='eco'){","  if(a==='gps'){GPS=!GPS;try{localStorage.setItem('bt3d-gps',GPS?'1':'0')}catch(_){}renderSet();return}\n  if(a==='eco'){")
# çizim: 2B harita yerine 3B
rep("function draw(){\n  const day=getDayFactor();","function draw(){if(V3)V3.draw()}\nfunction draw2D(){\n  const day=getDayFactor();")
rep("function drawRP(){if(!rp)return draw();","function drawRP(){if(V3)V3.draw()}\nfunction drawRP2D(){if(!rp)return draw();")
rep("if(WIDE&&sheetMini)setMini(false)}","if(WIDE&&sheetMini)setMini(false);if(V3)V3.resize()}")
rep("/* ---------- Boot ---------- */",V3+"\n/* ---------- Boot ---------- */")
rep("_startWhenFontsReady()\n})();","""_startWhenFontsReady();
async function v3go(){if(V3)return;try{/*O:basla*/await doku3Yukle();/*O:doku*/if(V3)return;const v=makeV3(window.THREE);v.resize();v.snap();/*O:kuruldu*/await v.hazirla();/*O:derlendi*/V3=v}catch(e){console.error(e);$('fail3').hidden=false}const l=$('load3');if(l){l.style.opacity=0;setTimeout(()=>l.remove(),600)}}
if(window.THREE)setTimeout(v3go,30);else addEventListener('three-ready',()=>setTimeout(v3go,30),{once:true});
window.__bt3={st,boat,PIERS,NPCS,moor:i=>moor(i),get V3(){return V3},get rp(){return rp},WX,DOL,setTime:v=>{time=v},step:dt=>step(dt)};/*TESTHOOK*/
})();""")
s=s.replace('og/k/bogaz-taksi.jpg','og/k/bogaz-taksi-3b.jpg') # paylaşım resmi
import re as _re;s=_re.sub(r'/\*O:(\w+)\*/',(lambda m:"(window.__sure=window.__sure||[]).push(['"+m[1]+"',performance.now()|0]);") if TEST else '',s) # açılış ölçümü (yalnız deneme)
s=s.replace('/*TESTHOOK*/','window.__ev=s=>eval(s);' if TEST else '')
open(out,'w',encoding='utf-8').write(s);print('ok',len(s))
