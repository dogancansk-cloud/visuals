// ---- oyun kuralları (çizimden bağımsız, sabit adım) ----
const EN={
 esk:{hp:48,v:46,ar:0,d:[3,5],cd:1.1,g:7,l:1,r:11,h:58},
 atl:{hp:38,v:92,ar:0,d:[3,5],cd:.85,g:5,l:1,r:16,h:80},
 zir:{hp:115,v:37,ar:.55,d:[6,10],cd:1.3,g:13,l:1,r:13,h:64},
 ota:{hp:130,v:42,ar:0,d:[5,8],cd:1.3,g:17,l:1,r:13,h:66,heal:10},
 peh:{hp:560,v:27,ar:.15,d:[18,28],cd:1.9,g:40,l:3,r:20,h:116},
 tep:{hp:2150,v:20,ar:.4,d:[42,60],cd:2.4,g:0,l:20,r:38,h:172,boss:1}};
const TOW={
 arch:{cost:[70,110,170],rng:[172,190,212],dmg:[[5,8],[8,12],[13,19]],cd:[.85,.72,.58]},
 barr:{cost:[70,110,170],rng:[150,155,165],hp:[55,90,140],dmg:[[3,5],[5,9],[9,14]],ar:[0,.2,.35],re:[11,10,9]},
 can:{cost:[125,190,280],rng:[162,176,192],dmg:[[16,26],[30,44],[50,74]],cd:[3,2.8,2.5],spl:[58,64,74]},
 meh:{cost:[100,150,220],rng:[142,156,172],dmg:[[8,11],[14,19],[23,31]],cd:[2.2,2.1,1.9],slow:[.28,.36,.44],buff:[.12,.2,.28]}};
const HERO={hp:260,d:[13,19],cd:.85,v:128,rng:95,re:14};
const AB={a1:{cd:16,r:92,d:[55,80]},a2:{cd:34,r:84,n:26,d:[10,15]}};
const NEXT=28,YR=.72;
const inR=(dx,dy,r)=>dx*dx+(dy*dy)/(YR*YR)<r*r;
let G=null;
// buz: üstünde herkes hızlı kayar (L.ice: [x,y,rx,ry])
const ICE=1.6,iceAt=(x,y)=>{if(L.ice)for(const q of L.ice)if(((x-q[0])/q[2])**2+((y-q[1])/q[3])**2<1)return true;return false};
const slide=(s,on,dt)=>{s.sl=clamp((s.sl||0)+(on?dt:-dt)*5,0,1);return 1+(ICE-1)*s.sl};
// kum fırtınası: savaş sürerken arada bir eser, kulelerin menzili kısalır (L.storm: {first,every,len,k})
function storm(dt){const s=G.sto,Z=L.storm;if(s.on>0){s.on-=dt;if(s.on<=0){s.on=0;s.t=Z.every}}else if(G.wave>0&&(G.en.length||G.sp.length)){s.t-=dt;if(s.t<=0){s.on=Z.len;s.n++;ev('storm')}}s.k=s.on>0?clamp(Math.min(Z.len-s.on,s.on)/1.5,0,1):0;G.rk=1-(1-Z.k)*s.k}
function newGame(){const h={x:L.hero[0],y:L.hero[1],hp:HERO.hp,st:'idle',tg:null,way:[],face:-1,ph:0,at:-1,cd:0,dead:0,home:null,hero:1,calm:0,aid:0};h.home={x:h.x,y:h.y};
 G={t:0,gold:L.gold,bo:[],bn:0,lives:20,wave:0,next:-1,sp:[],en:[],tw:SLOTS.map((s,i)=>({i,x:s[0],y:s[1],k:null})),hero:h,pr:[],fx:[],tx:[],cd:{a1:0,a2:0},kills:0,seen:{},over:null,ev:[],shake:0,id:1,rain:[],rk:1,bos:0,sto:{t:L.storm?L.storm.first:0,on:0,k:0,n:0}};return G}
const HPK=()=>(1+.032*Math.max(0,G.wave-2))*L.mul;
const ev=(k,a)=>G.ev.push([k,a]);
function callWave(early){if(G.wave>=WAVES.length||G.over)return;if(early&&G.next>0){const g=Math.round(G.next*1.1);G.gold+=g;ev('gold',g)}
 const w=WAVES[G.wave];G.wave++;G.next=G.wave<WAVES.length?-2:-1;for(const[k,n,gap,del,r]of w){if(L.boat&&r===1){for(let i=0;i<n;i+=5)G.sp.push({boat:Array(Math.min(5,n-i)).fill(k),t:G.t+(del||0)+i*gap});continue}for(let i=0;i<n;i++)G.sp.push({k,r:r!=null?r:L.alt?i%L.alt:0,t:G.t+(del||0)+i*gap+rnd(0,.25)})}G.sp.sort((a,b)=>a.t-b.t);ev('wave',G.wave)}
function spawn(k,ri){const b=EN[k],R=ROUTES[ri||0],hp=b.hp*(b.boss?L.boss:HPK()),e={id:G.id++,k,b,R,d:R.s0,off:b.boss?0:rnd(-17,17),hp,mx:hp,ph:Math.random(),at:-1,cd:rnd(.2,.6),bl:[],slow:0,sf:0,calm:9,hit:0,face:1,slam:6,x:0,y:0,v:b.v*rnd(.94,1.06)};pathAt(R,e.d,e.off,e);G.en.push(e);if(!G.seen[k]){G.seen[k]=1;ev('new',k)}if(b.boss){e.no=++G.bos;ev('boss');if(L.storm&&!(G.sto.on>0))G.sto.t=Math.min(G.sto.t,1.5)}}
// kayık: denizden gelir, kıyıda boşaltır, geri döner
function launch(load){const n=G.bn++%3,p=L.boat[n];G.bo.push({id:G.id++,load,st:0,q:0,pt:p,x:p[0][0],y:p[0][1],face:p[0][0]>p[1][0]?-1:1,t:.2});ev('boat')}
function boats(dt){for(const b of G.bo){if(b.st===0){b.q+=dt/L.boatT;const u=1-(1-Math.min(1,b.q))**1.6,[A,C]=b.pt;b.x=lerp(A[0],C[0],u);b.y=lerp(A[1],C[1],u);if(b.q>=1){b.st=1;b.t=.25}}
  else if(b.st===1){b.t-=dt;if(b.t<=0){if(!b.load.length){b.st=2;b.q=0;continue}const k=b.load.shift();spawn(k,1);const e=G.en[G.en.length-1];e.jx=b.x-e.x;e.jy=b.y-e.y;e.j=1;b.t=.5;fx('splash',b.x+b.face*20,b.y+10,.5,{})}}
  else{b.q+=dt;const[A,C]=b.pt,u=1-(b.q/2.8)**1.6;b.x=lerp(A[0],C[0],u);b.y=lerp(A[1],C[1],u)}}G.bo=G.bo.filter(b=>b.st<2||b.q<2.6)}
const FT={esk:1.15,atl:1.8,zir:1.25,ota:1.35,peh:1.9,tep:3.6,yen:1.2,aga:1.5};
function hurt(e,d,kind){if(e.dead)return;d*=1-e.b.ar*(kind==='p'?1:kind==='x'?.5:0);e.hp-=d;e.calm=0;if(e.hit<-.22)e.hit=.09;if(e.hp<=0)kill(e)}
function kill(e){e.dead=1;for(const s of e.bl)s.tg=null;e.bl=[];G.kills++;if(e.b.g){G.gold+=e.b.g;fx('coin',e.x,e.y-e.b.h*.6,.8,{s:'+'+e.b.g})}fx('fall',e.x,e.y,FT[e.k],{k:e.k,face:e.face,no:e.no});if(e.b.boss){G.shake=.3;ev('bossdie')}else ev('die',e.k)}
const fx=(k,x,y,t,o)=>{G.fx.push(Object.assign({k,x,y,t:0,T:t},o))};
// --- kule kur / yükselt / sat
const cost=(k,l)=>TOW[k].cost[l];
function build(i,k){const t=G.tw[i];if(t.k||G.gold<cost(k,0))return false;G.gold-=cost(k,0);Object.assign(t,{k,l:1,sum:cost(k,0),cd:.4,at:-1,r:0,face:1,stun:0,pop:0,con:.95,conT:.95,beat:9,sd:null,n:0,al:-9,door:0});fx('dust',t.x,t.y,.6,{});
 if(k==='barr'){const p=nearPath(t.x,t.y+10);t.ral={x:p.x,y:p.y,s:p.s,r:p.r};t.door=1.2;t.sd=[0,1,2].map(j=>mkS(t,j))}ev('build',k);return true}
function mkS(t,j){return{tw:t,j,x:t.x,y:t.y+12,hp:TOW.barr.hp[t.l-1],tg:null,face:1,ph:Math.random(),at:-1,cd:0,dead:0,calm:9,walk:1}}
function upg(i){const t=G.tw[i];if(!t.k||t.l>2||G.gold<cost(t.k,t.l))return false;const c=cost(t.k,t.l);G.gold-=c;t.sum+=c;t.l++;t.pop=.35;t.con=t.conT=.7;fx('dust',t.x,t.y,.6,{});fx('star',t.x,t.y-50,.8,{});if(t.sd)for(const s of t.sd)if(!s.dead)s.hp=TOW.barr.hp[t.l-1];ev('up');return true}
const refund=t=>Math.round(t.sum*.6);
function sell(i){const t=G.tw[i];if(!t.k)return;G.gold+=refund(t);if(t.sd)for(const s of t.sd)drop(s);fx('dust',t.x,t.y,.6,{});G.tw[i]={i,x:t.x,y:t.y,k:null};ev('sell')}
const ralPos=(t,j)=>{const a=pathAt(ROUTES[t.ral.r],t.ral.s+[-15,15,0][j],[-13,-9,15][j]);return a};
function setRally(i,x,y){const t=G.tw[i],p=nearPath(x,y),R=ROUTES[p.r];if(p.d>60||!inR(p.x-t.x,p.y-t.y,TOW.barr.rng[t.l-1]+20)||p.s<R.d0+40||p.s>R.len-50)return false;t.ral={x:p.x,y:p.y,s:p.s,r:p.r};for(const s of t.sd)drop(s);fx('ral',p.x,p.y,.7,{});return true}
const drop=s=>{if(s.tg){const i=s.tg.bl.indexOf(s);if(i>=0)s.tg.bl.splice(i,1);s.tg=null}};
// --- kahraman
function heroGo(x,y){const h=G.hero;if(h.dead)return false;x=clamp(x,-120,1330);y=clamp(y,40,H0-6);const q=L.go(h,x,y);x=q.x;y=q.y;drop(h);h.at=-1;h.idle=0;h.way=q.way;h.home={x,y};h.st='go';fx('mark',x,y,.6,{});ev('go');return true}
function abil1(){const h=G.hero;if(G.cd.a1>0||h.dead||G.over)return false;G.cd.a1=AB.a1.cd;h.spin=.7;h.at=-1;fx('spin',h.x,h.y,.7,{r:AB.a1.r});for(const e of G.en)if(!e.dead&&inR(e.x-h.x,e.y-h.y,AB.a1.r))hurt(e,rnd(...AB.a1.d),'m');ev('spin');return true}
function abil2(x,y){if(G.cd.a2>0||G.over)return false;G.cd.a2=AB.a2.cd;for(let i=0;i<AB.a2.n;i++){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*AB.a2.r*.85;G.rain.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*YR,t:.35+i*.075})}fx('aim',x,y,2.4,{r:AB.a2.r});ev('rain');return true}
// --- yakın dövüşçü (yeniçeri ve kahraman)
function melee(s,dt,o){s.cd-=dt;s.calm+=dt;if(s.at>=0){s.at+=dt/o.at;if(s.at>=.5&&!s.done){s.done=1;const e=s.tg;if(e&&!e.dead){hurt(e,rnd(...o.d)*(1+(s.bf||0)),'p');fx('hit',(s.x+e.x)/2+s.face*4,e.y-e.b.h*.4,.2,{});ev('clang')}}if(s.at>=1)s.at=-1}
 let tx,ty,mv=false;const e=s.tg;if(e){if(e.dead||e.gone){drop(s);s.tg=null}else{const i=Math.max(0,e.bl.indexOf(s)),side=s.x<=e.x?-1:1;if(!s.sd)s.sd=side;tx=e.x+s.sd*(e.b.r+15)+(i>1?-s.sd*4:0);ty=e.y+[1,-9,11,5][i%4];const d=hyp(tx-s.x,ty-s.y);if(d>5)mv=true;else{s.face=e.x>=s.x?1:-1;s.lock=1;if(s.cd<=0&&s.at<0){s.at=0;s.av=s.av?0:1;s.done=0;s.cd=o.cd*rnd(.9,1.15)}}}}
 if(!s.tg){s.sd=0;s.lock=0;tx=o.hx;ty=o.hy;if(hyp(tx-s.x,ty-s.y)>4)mv=true}
 if(mv&&s.at<0){const d=hyp(tx-s.x,ty-s.y),v=Math.min(d,o.v*dt*slide(s,iceAt(s.x,s.y),dt));s.x+=(tx-s.x)/d*v;s.y+=(ty-s.y)/d*v;if(Math.abs(tx-s.x)>1)s.face=tx>s.x?1:-1;s.ph=(s.ph+dt*o.v/52)%1;s.walk=1}else{s.walk=0;if(!s.tg)s.idle=(s.idle||0)+dt;else s.idle=0}
 if(s.calm>5&&s.hp<o.mx)s.hp=Math.min(o.mx,s.hp+o.mx*.06*dt)}
function seek(s,cx,cy,r){let b=null,bs=-1e9;for(const e of G.en){if(e.dead||e.d<e.R.d0||e.d>e.R.len-22||e.bl.length>=(e.b.boss?5:3))continue;const d=hyp(e.x-cx,(e.y-cy)/.8);if(d>r)continue;const q=-e.bl.length*400-d;if(q>bs){bs=q;b=e}}if(b){s.tg=b;b.bl.push(s);s.sd=0}}
function hitMan(s,d,ar){s.hp-=d*(1-(ar||0));s.calm=0;s.hit=.1;if(s.hp<=0){drop(s);s.dead=1;s.at=-1;fx('fall',s.x,s.y,s.hero?FT.aga:FT.yen,{k:s.hero?'aga':'yen'+s.tw.l,face:s.face});ev(s.hero?'hdead':'sdead')}}
// --- ana adım
function step(dt){if(!G||G.over)return;G.t+=dt;const g=G;
 while(g.sp.length&&g.sp[0].t<=g.t){const q=g.sp.shift();q.boat?launch(q.boat):spawn(q.k,q.r)}
 if(L.storm)storm(dt);if(g.bo.length)boats(dt);const wait=g.bo.some(b=>b.load.length);
 if(g.next===-2&&!g.sp.length&&!wait)g.next=NEXT;else if(g.next>0){g.next-=dt;if(g.next<=0)callWave(false);else if(!g.en.length&&g.next>12)g.next-=dt*2}
 for(const k in g.cd)if(g.cd[k]>0)g.cd[k]=Math.max(0,g.cd[k]-dt);
 // düşmanlar
 for(const e of g.en){if(e.dead)continue;e.hit-=dt;e.calm+=dt;if(e.j>0)e.j=Math.max(0,e.j-dt*2.6);if(e.slow>0)e.slow-=dt;else e.sf=0;if(e.b.heal&&(e.ht=(e.ht==null?2:e.ht)-dt)<=0){let n=0;for(const o of g.en)if(!o.dead&&!o.b.boss&&o.hp<o.mx&&!(o.hl>g.t)&&inR(o.x-e.x,o.y-e.y,80)){o.hl=g.t+3.5;o.hp=Math.min(o.mx,o.hp+e.b.heal);fx('heal',o.x+rnd(-6,6),o.y-o.b.h*.6,.8,{});n++}e.ht=n?3.8:.5;if(n)fx('hring',e.x,e.y,.5,{r:80})}
  if(e.at>=0){e.at+=dt/(e.b.boss?1.1:.55);const hitAt=e.b.boss?.62:.55;if(e.at>=hitAt&&!e.done){e.done=1;if(e.slamming)slam(e);else{const s=e.bl.find(s=>s.lock);if(s){hitMan(s,rnd(...e.b.d),s.hero?.1:TOW.barr.ar[s.tw.l-1]);fx('hit',s.x,s.y-26,.2,{});ev(e.k==='esk'||e.k==='atl'?'clang':'thud');if(e.b.boss)for(const o of e.bl.slice())if(o!==s&&o.lock)hitMan(o,rnd(...e.b.d)*.5)}}}if(e.at>=1){e.at=-1;e.slamming=0}continue}
  e.cd-=dt;if(e.b.boss&&!e.intro&&e.d>e.R.d0+(L.introD||150)){e.intro=1;ev('intro',e)}if(e.b.boss&&e.d>e.R.d0+90){e.slam-=dt;if(e.slam<=0){e.slam=8.5;e.at=0;e.av=0;e.done=0;e.slamming=1;continue}}
  const f=e.bl.find(s=>s.lock);if(f){e.face=f.x>=e.x?1:-1;if(e.cd<=0){e.at=0;e.av=e.av?0:1;e.done=0;e.cd=e.b.cd*rnd(.9,1.1)}continue}
  if(e.bl.some(s=>hyp(s.x-e.x,s.y-e.y)<46)&&!e.b.boss)continue;
  const fr=slide(e,L.ice&&e.R.ice[Math.min(e.R.ice.length-1,e.d/4|0)],dt),v=e.v*(1-e.sf)*fr;e.d+=v*dt;const PL=e.R.len;pathAt(e.R,e.d,e.off*(e.d>PL-90?Math.max(0,(PL-e.d)/90):1),e);if(e.j>0){e.x+=e.jx*e.j;e.y+=e.jy*e.j-Math.sin(e.j*Math.PI)*26}if(Math.abs(e.tx)>.15)e.face=e.tx>0?1:-1;const p0=e.ph;e.ph=(e.ph+v*(1-(e.sl||0))*dt/(e.k==='atl'?70:e.b.boss?78:e.k==='peh'?52:44))%1;
  if(e.b.boss&&(p0<.25&&e.ph>=.25||p0<.75&&e.ph>=.75)&&e.d>e.R.d0-60){fx('step',e.x+e.face*(e.ph<.5?14:-6),e.y,.5,{r:22});g.shake=Math.max(g.shake,.06);ev('stomp')}
  if(e.d>=PL-3){e.dead=e.gone=1;for(const s of e.bl)s.tg=null;e.bl=[];g.lives=Math.max(0,g.lives-e.b.l);g.shake=.3;fx('leak',e.x,e.y-60,1,{s:'-'+e.b.l});ev('leak');if(g.lives<=0){g.over='lose';ev('lose');return}}}
 g.en=g.en.filter(e=>!e.dead);
 // kahraman
 const h=g.hero;if(h.spin>0)h.spin-=dt;if(h.hit>0)h.hit-=dt;
 if(h.dead){h.dead+=dt;if(h.dead>HERO.re){Object.assign(h,{dead:0,hp:HERO.hp,x:GATE[0],y:GATE[1]+18,way:[],st:'idle',tg:null,calm:9});heroGo(h.home.x,h.home.y);ev('hback')}}
 else if(h.way.length){const w=h.way[0],d=hyp(w.x-h.x,w.y-h.y),v=HERO.v*dt*slide(h,iceAt(h.x,h.y),dt);h.walk=1;h.ph=(h.ph+dt*2.3)%1;if(d<=v){h.x=w.x;h.y=w.y;h.way.shift();if(!h.way.length)h.st='idle'}else{h.x+=(w.x-h.x)/d*v;h.y+=(w.y-h.y)/d*v;if(Math.abs(w.x-h.x)>2)h.face=w.x>h.x?1:-1}h.calm+=dt}
 else{if(!h.tg&&h.at<0)seek(h,h.home.x,h.home.y,HERO.rng);melee(h,dt,{at:.5,cd:HERO.cd,d:HERO.d,v:HERO.v,mx:HERO.hp,hx:h.home.x,hy:h.home.y})}
 // kuleler
 for(const t of g.tw)if(t.k)t.bf=0;for(const m of g.tw)if(m.k==='meh'&&m.stun<=0)for(const t of g.tw)if(t.k&&t!==m&&inR(t.x-m.x,t.y-m.y,TOW.meh.rng[m.l-1]))t.bf=Math.max(t.bf,TOW.meh.buff[m.l-1]);
 for(const t of g.tw){if(!t.k)continue;const D=TOW[t.k],l=t.l-1;if(t.pop>0)t.pop-=dt;if(t.con>0)t.con-=dt;if(t.door>0)t.door-=dt;t.beat+=dt;if(t.at>=0){t.at+=dt/(t.k==='can'?.7:.42);if(t.at>=1)t.at=-1}
  if(t.sd)for(const s of t.sd){if(s.hit>0)s.hit-=dt;if(s.dead){s.dead+=dt;if(s.dead>D.re[l]){Object.assign(s,mkS(t,s.j));t.door=.7}continue}s.bf=t.bf;const p=ralPos(t,s.j);if(!s.tg&&s.at<0)seek(s,t.ral.x,t.ral.y,72);melee(s,dt,{at:.5,cd:1.05,d:D.dmg[l],v:78,mx:D.hp[l],hx:p.x,hy:p.y})}
  if(t.stun>0){t.stun-=dt;continue}
  if(t.k==='barr')continue;t.cd-=dt;const top=t.k==='arch'?[-84,-92,-100][l]:t.k==='can'?-44:0;
  let b=null;for(const e of g.en)if(!e.dead&&e.d>e.R.d0-30&&inR(e.x-t.x,e.y-t.y,D.rng[l]*g.rk)&&(!b||e.R.len-e.d<b.R.len-b.d))b=e;if(b)t.al=g.t;
  if(b&&t.k!=='meh'){const wx=b.x-t.x,wy=b.y-b.b.h*.45-(t.y+top);t.face=wx>=0?1:-1;t.r=clamp(Math.atan2(wy,Math.abs(wx)),t.k==='can'?-.7:-1,t.k==='can'?-.12:1.2)}
  if(!b||t.cd>0)continue;const bf=1+t.bf;t.cd=D.cd[l];
  if(t.k==='meh'){t.beat=0;fx('ring',t.x,t.y,.6,{r:D.rng[l]*g.rk});for(const u of[-1,1])fx('nota',t.x+u*16,t.y-78,1.2,{d:u});for(const e of g.en)if(!e.dead&&inR(e.x-t.x,e.y-t.y,D.rng[l]*g.rk)){hurt(e,rnd(...D.dmg[l]),'m');e.slow=1.5;e.sf=Math.max(e.sf,D.slow[l]*(e.b.boss?.5:1))}ev('drum')}
  else{t.at=0;t.n++;const T_=t.k==='can'?.75:.38,c=pathAt(b.R,b.d+(b.bl.some(s=>s.lock)||b.at>=0?0:b.v*(1-b.sf)*(1+(ICE-1)*(b.sl||0))*T_),b.off),sx=t.x+t.face*(t.k==='can'?26:14)+(t.k==='arch'&&t.l>1?(t.n%2?-8:9):0);
   g.pr.push({k:t.k,x0:sx,y0:t.y+top,x1:c.x,y1:t.k==='can'?c.y:c.y-b.b.h*.45,t:0,T:T_,e:b,d:rnd(...D.dmg[l])*bf,r:D.spl&&D.spl[l],l:t.l});if(t.k==='can')fx('smoke',sx+t.face*14,t.y+top-12,.6,{d:t.face});ev(t.k==='can'?'boom':'arrow')}}
 // mermiler
 for(const p of g.pr){p.t+=dt;if(p.t<p.T)continue;p.off=1;if(p.k==='arch'){if(!p.e.dead){hurt(p.e,p.d,'p');fx('hit',p.x1,p.y1,.16,{});ev('hit')}}else{for(const e of g.en)if(!e.dead&&inR(e.x-p.x1,e.y-p.y1,p.r))hurt(e,p.d*(hyp(e.x-p.x1,e.y-p.y1)<p.r*.45?1:.65),'x');fx('scar',p.x1,p.y1,4,{r:p.r});fx('blast',p.x1,p.y1,.55,{r:p.r});if(Math.random()<.25)fx('word',p.x1,p.y1-40,.7,{});g.shake=Math.max(g.shake,.08);ev('blast')}}
 g.pr=g.pr.filter(p=>!p.off);
 for(const r of g.rain){r.t-=dt;if(r.t<=0&&!r.off){r.off=1;for(const e of g.en)if(!e.dead&&inR(e.x-r.x,e.y-r.y,26))hurt(e,rnd(...AB.a2.d),'m');fx('stick',r.x,r.y,1.6,{});ev('hit')}}g.rain=g.rain.filter(r=>!r.off);
 for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<f.T);if(g.shake>0)g.shake-=dt;
 g.en=g.en.filter(e=>!e.dead);
 if(g.wave>=WAVES.length&&!g.sp.length&&!g.en.length&&!g.bo.some(b=>b.load.length)){g.over='win';ev('win')}}
function slam(e){fx('quake',e.x+e.face*46,e.y,.7,{r:112});G.shake=.4;ev('slam');for(const t of G.tw)if(t.sd)for(const s of t.sd)if(!s.dead&&inR(s.x-e.x,s.y-e.y,105))hitMan(s,38);const h=G.hero;if(!h.dead&&inR(h.x-e.x,h.y-e.y,105))hitMan(h,38);
 let b=null,bd=235;for(const t of G.tw)if(t.k){const d=hyp(t.x-e.x,t.y-e.y);if(d<bd){bd=d;b=t}}if(b)b.stun=4}
const stars=l=>l>=17?3:l>=9?2:1;
