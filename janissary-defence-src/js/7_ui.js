// ---- arayüz ----
const $=i=>document.getElementById(i),U=()=>clamp(V.h/390,.82,1.5);
let SCR='title',RUN=false,PAUSE=false,SPEED=1,TUT=store.get('tut',0)?9:0,SAFE={l:0,r:0,t:0,b:0},infoT=0;
const SVG={
 heart:'<svg viewBox="0 0 32 32"><path d="M16 28C4 19 3 12 5.500 8 8.500 3.500 14 4.500 16 9c2-4.500 7.500-5.500 10.500-1C29 12 28 19 16 28Z" fill="#e03a30" stroke="#2b1710" stroke-width="2.600" stroke-linejoin="round"/><path d="M8.500 11c.5-2 2-3 3.800-2.800" stroke="#ffb0a4" stroke-width="2.600" fill="none" stroke-linecap="round"/></svg>',
 coin:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12.500" fill="#f3c23c" stroke="#2b1710" stroke-width="2.600"/><circle cx="16" cy="16" r="8.500" fill="none" stroke="#c98a1b" stroke-width="2"/><path d="M19.500 11.500a5.500 5.500 0 1 0 0 9 4.600 4.600 0 1 1 0-9Z" fill="#c98a1b"/></svg>',
 wave:'<svg viewBox="0 0 32 32"><path d="M9 29V4" stroke="#2b1710" stroke-width="5" stroke-linecap="round"/><path d="M9 29V4" stroke="#caa06a" stroke-width="2" stroke-linecap="round"/><path d="M10 5q7-3 10 0t8 0v12q-5 3-8 0t-10 0Z" fill="#e03a30" stroke="#2b1710" stroke-width="2.400" stroke-linejoin="round"/></svg>',
 pause:'<svg viewBox="0 0 32 32"><rect x="8" y="6" width="6" height="20" rx="2" fill="#14407c"/><rect x="18" y="6" width="6" height="20" rx="2" fill="#14407c"/></svg>',
 wind:'<svg viewBox="0 0 32 32"><path d="M4 11h16a4 4 0 1 0-4-4M4 17h22a4.500 4.500 0 1 1-4.500 4.500M4 23h11a3.500 3.500 0 1 1-3.500 3.500" fill="none" stroke="#2b1710" stroke-width="6" stroke-linecap="round"/><path d="M4 11h16a4 4 0 1 0-4-4M4 17h22a4.500 4.500 0 1 1-4.500 4.500M4 23h11a3.500 3.500 0 1 1-3.500 3.500" fill="none" stroke="#f3c23c" stroke-width="2.600" stroke-linecap="round"/></svg>',
 sell:'<svg viewBox="0 0 32 32"><path d="M11 9 8 5h16l-3 4c5 3 7 8 7 12 0 5-4 7-12 7S4 26 4 21c0-4 2-9 7-12Z" fill="#b98548" stroke="#2b1710" stroke-width="2.400" stroke-linejoin="round"/><path d="M10 9.500h12" stroke="#e03a30" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="19" r="5" fill="#f3c23c" stroke="#2b1710" stroke-width="1.800"/></svg>',
 up:'<svg viewBox="0 0 32 32"><path d="M16 3 28 15h-7v13H11V15H4Z" fill="#57c04a" stroke="#2b1710" stroke-width="2.600" stroke-linejoin="round"/></svg>',
 ok:'<svg viewBox="0 0 32 32"><path d="M6 17l7 7L27 8" fill="none" stroke="#2b1710" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 17l7 7L27 8" fill="none" stroke="#6fdc5c" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',SVG[e.dataset.i]));
function icon(cv,w,h,ox,oy,s,fn){const r=Math.min(3,Math.max(2,devicePixelRatio||1));cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.setTransform(r*s,0,0,r*s,ox*r,oy*r);fn(c)}
const headOf={dav:[0,-52,1.04],lag:[0,-50,1.1],kos:[0,-54,1],kok:[0,-50,1.1],cam:[0,-54,1],brt:[0,-51,1.08],esk:[0,-50,1.12],zir:[-2,-53,.98],ota:[0,-50,1.05],peh:[3,-96,.86],tep:[6,-126,.52],atl:[8,-58,.62]};
function headIcon(cv,k,d){const a=headOf[k],z=a[2]*d/36;icon(cv,d,d,0,0,1,c=>{const w=d*.045,q=d-w;c.save();box(c,w/2,w/2,q,q,d*.2,'#e2cb96');c.clip();c.translate(d/2-a[0]*z,d/2-a[1]*z);c.scale(z,z);FN[k](c,{i:0});c.restore();box(c,w/2,w/2,q,q,d*.2,'',w,INK)})}
function icons(){icon($('hp'),64,64,31,KH==='kos'?84:86,KH==='kos'?1.2:1.12,c=>human(c,LOOK[KH],{i:0}));if(KH==='kos'){yetIkon();return}
 icon($('i1'),56,56,28,28,1,c=>{for(let i=0;i<3;i++){c.lineWidth=7;c.lineCap='round';c.strokeStyle=INK;c.beginPath();c.arc(0,0,20,i*2.09,i*2.09+1.35);c.stroke();c.lineWidth=3.6;c.strokeStyle='#fffaf0';c.stroke()}at(c,-9,13,.55,c=>WP.kilic(c),.86)});
 icon($('i2'),56,56,28,28,1,c=>{for(const[x,y]of[[-13,-5],[1,4],[13,-8]])at(c,x,y,1.9,c=>{ln(c,[-16,0,9,0],INK,5);ln(c,[-16,0,9,0],'#caa06a',2.2);pth(c,'M7 -5 L17 0 L7 5Z','#e9eef1',2);pth(c,'M-17 0 L-22 -5 L-12 -3 L-12 3 L-22 5Z','#ff6a5a',1.8)})})}
// Köstebek Usta'nın yetenek simgeleri: lağım ve göçük
function yetIkon(){icon($('i1'),56,56,28,28,1,c=>at(c,-1,5,-.12,c=>{c.scale(1.150,1.150);fici(c,0,2,0)}));icon($('i2'),56,56,28,28,1,c=>{pth(c,'M-23 6 L-15 -2 L-6 -5 L3 -3 L13 -5 L23 5 L15 14 L3 18 L-12 16Z','#7a5230',LW);pth(c,'M-16 7 L-8 1 L5 2 L16 6 L9 12 L-7 13Z','#2a180c');for(const q of[[-23,6,-27,1],[13,-5,19,-13],[-6,-5,-10,-13],[23,5,27,2],[3,18,5,24]])ln(c,q,'#f4ead2',2.400);at(c,1,0,.5,c=>WP.kazmau(c),.62)})}
const totS=()=>LORD.reduce((a,k)=>a+(LV[k]&&SV[k]||0),0);
function hudText(){$('hH').textContent=G.lives;$('hG').textContent=G.gold;$('hW').textContent=G.wave+'/'+WAVES.length}
function langUI(){document.documentElement.lang=LANG;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));$('bLang').textContent=T('lang');$('bLang2').textContent=T('lang');togs();const b=totS();$('tBest').hidden=!b;if(b)$('tBest').lastElementChild.innerHTML=starH(3,18).split('</svg>')[0]+'</svg><b>'+b+'/'+LORD.filter(k=>LV[k]).length*3+'</b>';if(SCR==='map')mapUI();const kx=KH==='kos'?'_kos':'';$('ab1').setAttribute('aria-label',T('a1'+kx));$('ab2').setAttribute('aria-label',T('a2'+kx));$('bHero').setAttribute('aria-label',T('hero'+kx));$('bPause').setAttribute('aria-label',T('paused'));wavePrev=-1}
function togs(){for(const[i,k,v]of[['bS1','sound',AU.on],['bM1','music',AU.mu],['bS2','sound',AU.on],['bM2','music',AU.mu]]){$(i).textContent=T(k)+': '+T(v?'on':'off');$(i).setAttribute('aria-pressed',v)}}
const starH=(n,s)=>[0,1,2].map(i=>`<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M16 3l4 8.600 9.400 1.200-6.900 6.500 1.800 9.300L16 24l-8.300 4.600 1.800-9.300L2.600 12.800 12 11.600Z" fill="${i<n?'#f3c23c':'#cdbf9d'}" stroke="#2b1710" stroke-width="2.200" stroke-linejoin="round"/></svg>`).join('');
// --- menüler
function closeMenu(){SEL.slot=-1;SEL.prev=null;$('menu').innerHTML='';$('info').hidden=true;$('hud').classList.remove('sel')}
function mode(m){SEL.mode=m;$('ab2').classList.toggle('on',m==='aim');if(m==='aim'){tip(T(KH==='kos'?'aim_kos':'aim'));SEL.px=null}else if(m==='rally')tip(T('rallyT'));else tip('')}
function tip(s){$('tip').textContent=s;$('tip').hidden=!s}
function openSlot(i){closeMenu();mode(null);SEL.slot=i;SEL.slot0=i;sfx('tap');menuDraw()}
function menuDraw(){const t=G.tw[SEL.slot],u=U(),m=$('menu');m.innerHTML='';let[x,y]=toS(t.x,t.y-(t.k?34:8));const R=70*u,pad=R*.72+34*u;x=clamp(x,pad+SAFE.l,V.w-pad-SAFE.r);y=clamp(y,(t.k?R:R*.72)+34*u,V.h-(t.k?R:R*.72)-34*u-(x-pad-SAFE.l<150*u?66*u:0));m.style.left=x+'px';m.style.top=y+'px';
 const add=(id,a,html,price,ok)=>{const b=document.createElement('button');b.className='rb'+(ok===false?' poor':'')+(SEL.prev===id?' sel':'');b.dataset.id=id;b.style.left=Math.cos(a)*R+'px';b.style.top=Math.sin(a)*R+'px';if(typeof html==='string')b.innerHTML=html;else b.append(html);if(SEL.prev===id&&ok!==false){const o=document.createElement('i');o.className='okk';o.innerHTML=SVG.ok;b.append(o)}if(price!=null){const p=document.createElement('span');p.textContent=price;b.append(p)}b.onclick=e=>{e.stopPropagation();choose(id,ok)};m.append(b);return b};
 if(!t.k){const ks=['arch','barr','can','meh'],an=[-2.36,-.785,2.36,.785];ks.forEach((k,i)=>{const cv=document.createElement('canvas');icon(cv,60,60,30,[53,48,47,56][i],[.42,.5,.62,.38][i],c=>towerFull(c,k,1));add(k,an[i],cv,cost(k,0),G.gold>=cost(k,0)).setAttribute('aria-label',T('t_'+k))})}
 else{if(t.l<3)add('up',-1.57,SVG.up,cost(t.k,t.l),G.gold>=cost(t.k,t.l)).setAttribute('aria-label',T('lvl')+' '+(t.l+1));add('sell',1.57,SVG.sell,'+'+refund(t)).setAttribute('aria-label',T('sell'));if(t.k==='barr')add('ral',0,SVG.wave).setAttribute('aria-label',T('rally'))}
 info(t,y)}
function info(t,my){const p=SEL.prev,k=t.k||p,el=$('info');if(!k){el.hidden=true;return}const D=TOW[k],l=t.k?t.l-1:0,n=p==='up'?l+1:null,q=(lb,a,f)=>{const v=f(a[l]);return`<li>${lb} <b>${v}</b>${n!=null&&f(a[n])!==v?` <em>${f(a[n])}</em>`:''}</li>`},r=a=>a[0]+'–'+a[1];
 let h=`<h3>${T('t_'+k)}${t.k?` <small>${T('lvl')} ${t.l}${n!=null?' → '+(t.l+1):''}</small>`:''}</h3>`;if(p==='sell')h+=`<p>${T('sellT',{g:refund(t)})}</p>`;else{if(!t.k)h+=`<p>${T('d_'+k)}</p>`;h+='<ul>'+q(T('dmg'),D.dmg,r)+(D.hp?q(T('hp'),D.hp,v=>v):'')+(D.cd?q(T('rate'),D.cd,v=>(1/v).toFixed(1)+'/s'):'')+(k!=='barr'?q(T('rng'),D.rng,v=>v):'')+(D.slow?q(T('slow'),D.slow,v=>'%'+Math.round(v*100))+q(T('buff'),D.buff,v=>'+%'+Math.round(v*100)):'')+'</ul>';if(t.k&&t.l>2&&!p)h+=`<p>${T('max')}</p>`}
 if(p){const c=p==='up'?cost(t.k,t.l):p==='sell'?0:cost(p,0);h+=`<p class="${G.gold<c?'no':'go'}">${G.gold<c?T('need'):T('tapAgain')}</p>`}
 el.innerHTML=h;el.hidden=false;$('hud').classList.add('sel');const ust=my>V.h*.5,a=$('tl'),b=$('tr'),x0=a.offsetLeft+a.offsetWidth+8,x1=b.offsetLeft-8;el.classList.toggle('top',ust);el.style.left=ust?(x0+x1)/2+'px':'';el.style.maxWidth=ust?Math.min(440,x1-x0)+'px':''}
function choose(id,ok){const i=SEL.slot;if(id==='ral'){closeMenu();SEL.slot0=i;mode('rally');sfx('tap');return}
 if(SEL.prev!==id){SEL.prev=id;sfx(ok===false?'no':'tap');menuDraw();return}if(ok===false){sfx('no');return}
 if(id==='up')upg(i);else if(id==='sell')sell(i);else{build(i,id);if(TUT===0)tut(1)}closeMenu();pump()}
// --- haritaya dokunma
function tapMap(x,y){if(CUT){CUT.t=Math.max(CUT.t,CUT.T*.8);return}const[wx,wy]=toW(x,y);if(SEL.mode==='aim'){if(abil2(wx,wy)){mode(null);if(TUT===3)tut(9)}else sfx('no');pump();return}
 if(SEL.mode==='rally'){if(setRally(SEL.slot0,wx,wy)){sfx('go');mode(null)}else sfx('no');return}
 let b=-1,bd=1e9;const f=Math.max(1,30/(38*V.k)*.9);if(L.dokun&&SEL.slot<0&&L.dokun(wx,wy,f)){pump();return}let bn=9;G.tw.forEach((t,i)=>{const dx=Math.abs(wx-t.x),dy=wy-t.y,up=t.k?-96:-22;if(dx<40*f&&dy<22*f&&dy>up){const m=(up+20)/2,d=hyp(dx,dy-m);if(d<bd){bd=d;b=i;bn=Math.max(dx/(40*f),Math.abs(dy-m)/(20*f-m))}}});
 let hi=-1,hn=1;if(L.help&&SEL.slot<0)L.help.forEach((h,i)=>{const d=Math.min(hyp(wx-h.x,(wy-h.y+(h.oy||0))/(h.sq||1)),h.kx?hyp(wx-h.kx,(wy-h.ky+34)*.8):1e9)/((h.t||h.r)*Math.max(1,f*.9));if(d<hn){hn=d;hi=i}});
 if(b>=0&&hi>=0&&hn<bn)b=-1;if(b>=0){if(SEL.slot===b){closeMenu();return}openSlot(b);return}
 if(SEL.slot>=0){closeMenu();return}
 if(hi>=0){if(!yardim(hi))sfx('no');pump();return}
 if(heroGo(wx,wy)){if(TUT===2)tut(3)}pump()}
// --- öğretici
function tut(n){TUT=n;if(n>=9){store.set('tut',1);$('hint').hidden=true;return}$('hint').hidden=false;$('hint').textContent=ogrT(n);infoT=n===3?9:0}
const ogrT=n=>T('h'+(n+1)+(KH==='kos'&&n>1?'_kos':''));
function useA1(){closeMenu();mode(null);if(abil1()){if(TUT===3)tut(9)}else{sfx('no');if(KH==='kos'&&!(G.cd.a1>0)&&!G.hero.dead){tip(T('lagT'));clearTimeout(useA1.t);useA1.t=setTimeout(()=>{if(!SEL.mode)tip('')},2200)}}pump()}
function useA2(){closeMenu();if(SEL.mode==='aim'){mode(null);return}if(G.cd.a2>0){sfx('no');return}sfx('tap');mode('aim')}
$('ab1').onclick=useA1;$('ab2').onclick=useA2;
$('bHero').onclick=()=>{sfx('tap');closeMenu();mode(null);SEL.hero=1.2};
$('bWave').onclick=()=>{if(CUT)return;callWave(G.wave>0);if(TUT===1)tut(2);closeMenu();pump()};
$('bSpeed').onclick=()=>{SPEED=SPEED===1?2:1;$('bSpeed').textContent=SPEED+'×';$('bSpeed').classList.toggle('on',SPEED>1);sfx('tap')};
const setPause=v=>{if(!RUN||G.over)return;PAUSE=v;$('pause').hidden=!v;if(v){closeMenu();mode(null)}};
$('bPause').onclick=()=>{setPause(true);sfx('tap')};$('bRes').onclick=()=>setPause(false);$('bRe').onclick=()=>start(L.id);$('bHome').onclick=$('eHome').onclick=()=>{sfx('tap');showMap()};$('eNext').onclick=()=>{sfx('tap');const n=nextOf(L.id);n?showMap(n):showMap()};
$('bPlay').onclick=()=>{auInit();sfx('tap');showMap()};$('eAgain').onclick=()=>start(L.id);$('mBack').onclick=()=>{sfx('tap');home()};
for(const i of['bLang','bLang2'])$(i).onclick=()=>{LANG=LANG==='tr'?'en':'tr';store.set('lang',LANG);langUI();if(RUN&&TUT<9)$('hint').textContent=ogrT(TUT);else if(RUN&&NOT>0)$('hint').textContent=T('n_'+L.id)};
for(const i of['bS1','bS2'])$(i).onclick=()=>{auInit();setSnd(!AU.on);togs();sfx('tap')};for(const i of['bM1','bM2'])$(i).onclick=()=>{auInit();setMus(!AU.mu);togs()};
CV.addEventListener('pointerdown',e=>{e.preventDefault();auInit();if(!RUN||PAUSE||G.over)return;const[x,y]=evXY(e);tapMap(x,y)});
CV.addEventListener('pointermove',e=>{if(SEL.mode!=='aim'||e.pointerType==='touch')return;const[x,y]=evXY(e),w=toW(x,y);SEL.px=w[0];SEL.py=w[1]});
addEventListener('pointerdown',auInit,{passive:true});addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!RUN)return;if(e.key==='Escape'){if(SEL.slot>=0||SEL.mode){closeMenu();mode(null)}else setPause(!PAUSE)}else if(e.key===' '&&e.target===document.body){e.preventDefault();setPause(!PAUSE)}else if(PAUSE||CUT)return;else if(e.key==='q')useA1();else if(e.key==='w')useA2()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
// --- olaylar
const SEEN=store.get('seen',{}),toastQ=[];let toastOn=0;
function pump(){for(const[k,a]of G.ev){sfx(k);if(k==='new'){if(!SEEN[a]){SEEN[a]=1;store.set('seen',SEEN);toastQ.push(a)}}else if(k==='intro')cutIn(a);else if(k==='storm'){const b=$('ban');b.textContent=T('stormB');b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}else if(k==='wave'){const b=$('ban');b.textContent=T('wave')+' '+a;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}else if(k==='win'||k==='lose'){const g=G;if(k==='win')yildiz(L.id,stars(G.lives));setTimeout(()=>{if(G===g)ending(k)},k==='win'?4200:1500)}}G.ev.length=0}
// dev girişi: oyun durur, kamera yaklaşır
function cutIn(e){closeMenu();mode(null);CUT={e,t:0,T:3.5,z:clamp(V.w/V.h,1.4,2)};$('hud').classList.add('cut');$('cut').classList.toggle('sol',L.side==='r');$('cut').hidden=false;$('cT').textContent=T(e.no>1?'tep2':'e_tep').toLocaleUpperCase(LANG);$('cS').textContent=T(e.no>1?'bossS2':'bossS');sfx('roar')}
function cutTick(dt){if(!CUT)return;CUT.t+=dt;if(CUT.t>.8&&CUT.t<2.5)G.shake=.16;else G.shake=0;if(CUT.t>=CUT.T){CUT=null;$('cut').hidden=true;$('hud').classList.remove('cut')}}
function toastTick(dt){const h=$('hud').classList;$('toast').classList.toggle('yuk',!$('hint').hidden&&!h.contains('sel'));if(h.contains('sel'))return;if(toastOn>0){toastOn-=dt;if(toastOn<=0)$('toast').classList.remove('go');return}if(toastOn>-.4){toastOn-=dt;return}if(toastQ.length){const k=toastQ.shift();headIcon($('tI'),k,52);$('tN').textContent=T('e_'+k);$('tD').textContent=T('i_'+k);$('toast').classList.add('go');toastOn=5.5}}
let wavePrev=-1,NOT=0;
function uiTick(dt){hudText();toastTick(dt);const so=G.sto.on;$('cSt').hidden=!(so>0);if(so>0)$('hS').textContent=Math.ceil(so);if(NOT>0){NOT-=dt;if(NOT<=0||G.wave>0&&NOT<3)NOT=0,$('hint').hidden=true}if(SEL.hero>0)SEL.hero-=dt;const h=G.hero;$('hpF').style.width=(h.dead?0:h.hp/HERO.hp*100)+'%';$('bHero').classList.toggle('dead',!!h.dead);$('hR').textContent=h.dead?Math.ceil(HERO.re-h.dead):'';
 for(const[i,k]of[['ab1','a1'],['ab2','a2']]){const c=G.cd[k],e=$(i),f=c/AB[k].cd;e.style.setProperty('--f',(f*360).toFixed(0)+'deg');e.classList.toggle('cool',c>0);const s=c>0?''+Math.ceil(c):'';if(e.lastElementChild.textContent!==s)e.lastElementChild.textContent=s}
 const w=$('wv'),can=G.wave<WAVES.length&&(G.wave===0||G.next>0);w.hidden=!can;if(can){$('bWave').style.setProperty('--f',(G.next>0?G.next/NEXT*360:360).toFixed(0)+'deg');$('bWave').classList.toggle('pulse',G.wave===0&&TUT!==0||G.next>0&&G.next<6);$('wG').textContent=G.next>0?T('early',{g:Math.round(G.next*1.1)}):'';if(wavePrev!==G.wave){wavePrev=G.wave;const b=$('wH');b.innerHTML='';const ks=[...new Set(WAVES[G.wave].map(a=>a[0]))];for(const k of ks){const cv=document.createElement('canvas');headIcon(cv,k,30);cv.title=T('e_'+k);b.append(cv)}}}
 if(SEL.slot>=0){const s=G.gold;if(SEL.g!==s){SEL.g=s;menuDraw()}}if(TUT===3){infoT-=dt;if(infoT<=0)tut(9)}}
function uiPlace(){const s=getComputedStyle($('safe')),a=['Top','Right','Bottom','Left'].map(k=>parseFloat(s['padding'+k])||0),q=V.rot?[a[1],a[2],a[3],a[0]]:a;SAFE={t:q[0],r:q[1],b:q[2],l:q[3]};const st=APP.style;for(const[k,v]of Object.entries(SAFE))st.setProperty('--s'+k,v+'px');const w=$('wv');if(G)hudText();if(L){w.style.top=toS(0,L.flag)[1]+'px';w.classList.toggle('r',L.side==='r');w.style.left=L.wx?Math.max(toS(L.wx,0)[0]-27*U(),$('tl').offsetLeft+$('tl').offsetWidth+16*U())+'px':'';$('toast').classList.toggle('ust',L.side==='r'&&L.flag>300)}if(SEL.slot>=0&&G)menuDraw();if(SCR==='map')mapUI()}
function start(id){MTL={};setLevel(id||L.id);newGame();SCR='game';RUN=true;PAUSE=false;CUT=null;FW=[];DG=0;$('cut').hidden=true;$('hud').classList.remove('cut');closeMenu();mode(null);toastQ.length=0;toastOn=-1;$('toast').classList.remove('go');for(const i of['title','pause','end','map'])$(i).hidden=true;$('hud').hidden=false;$('vg').hidden=false;pfT=-3;wavePrev=-1;if(V.lv!==L.id)buildBg();warm();icons();langUI();musSet(L.id);
 TUT=store.get('tut',0)||L.id!=='derbent'?9:0;NOT=0;if(TUT<9)tut(0);else{$('hint').hidden=true;if(TX['n_'+L.id]){NOT=8;$('hint').hidden=false;$('hint').textContent=T('n_'+L.id)}}const b=$('ban');b.textContent=T('l_'+L.id);b.classList.remove('go');void b.offsetWidth;b.classList.add('go');uiPlace()}
function off(){RUN=false;PAUSE=false;CUT=null;closeMenu();mode(null);$('cut').hidden=true;$('hud').hidden=$('vg').hidden=true;$('pause').hidden=$('end').hidden=true}
function home(){off();SCR='title';$('map').hidden=true;$('title').hidden=false;musSet('title');langUI()}
const nextOf=id=>LORD.slice(LORD.indexOf(id)+1).find(k=>LV[k])||null,prevOf=id=>LORD.slice(0,LORD.indexOf(id)).reverse().find(k=>LV[k])||null;
const yildiz=(id,s)=>{if(s>(SV[id]||0)){SV[id]=s;store.set('st',SV)}};
function ending(k){if(!G.over)return;const w=k==='win',s=w?stars(G.lives):0,id=L.id;closeMenu();mode(null);if(w)yildiz(id,s);$('eT').textContent=w?T('v_'+id):T(k);$('eP').textContent=w?T('w_'+id):T('loseT',{w:G.wave});$('eS').innerHTML=w?starH(s,58):'';$('eS').hidden=!w;$('eL').innerHTML=`<span>${T('lives')} <b>${G.lives}</b></span><span>${T('kills')} <b>${G.kills}</b></span>`;const n=w&&nextOf(id);$('eNext').hidden=!n;$('eAgain').className=n?'sm':'big';$('eAgain').textContent=T(w?'again':'retry');$('end').classList.toggle('lost',!w);$('end').hidden=false}
