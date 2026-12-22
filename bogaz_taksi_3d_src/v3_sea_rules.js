/* ---------- DENİZDE SÜRPRİZ GÖREVLER (3B'ye özel, Aralık 2026) ----------
   Seyir hâlindeyken arada bir çıkar; kabul etmek gerekmez, ilgilenmeyene ceza yoktur.
     sos: denize düşeni kurtar, herhangi bir iskeleye bırak · tow: arızalı tekneyi iskeleye çek (çekerken hız düşer) · mal: iskeleden malzeme al, balıkçıya götür
   Ödül para ve toplam kazanca eklenir (oyun içi etkinlikler gibi); seri bonusunu ve teslimat sayısını etkilemez. Günün Meydan Okuması'nda çıkmaz. */
const SEA={cur:null,next:42,last:'',rope:0};
const SEAJ={sea:1,color:'#22b8e6',t:0};
const SEAK={
  sos:{ic:'🛟',n:['Denize düşen var!','Man overboard!'],d:['Yanına yavaşça git, tekneye al','Get close slowly and pick them up'],d2:['En yakın iskeleye bırak','Drop them at the nearest pier'],t:80,pay:100,out:['Sahil güvenlik yetişti, kurtardı','The coast guard got there and saved them']},
  tow:{ic:'🪢',n:['Arızalı tekne','Stranded boat'],d:['Yanına yanaş, halat at','Come alongside and throw a rope'],d2:['En yakın iskeleye çek','Tow it to the nearest pier'],t:110,pay:150,out:['Arızalı tekneye başka bir tekne yardım etti','Another boat helped the stranded one']},
  mal:{ic:'🎣',n:['Balıkçı telsizle arıyor','A fisherman is calling'],d:['Buz ve yem: ','Ice and bait from '],d2:['Malzemeyi balıkçıya götür','Bring the supplies to the fisherman'],t:210,pay:170,out:['Balıkçı limana döndü','The fisherman went back to port']}};
const seaPay=k=>r5(SEAK[k].pay*DF().pay);
function seaReset(){SEA.cur=null;SEA.next=40+Math.random()*25}
function seaNearPier(x,y,min){let b=-1,bd=1e9;PIERS.forEach((p,i)=>{const d=Math.hypot(p.wx-x,p.wy-y);if(d>=(min||0)&&d<bd){bd=d;b=i}});return b}
// gemi yollarından, köprü ayaklarından ve iskelelerden uzak, açık bir nokta
function seaSpot(r0,r1){for(let k=0;k<90;k++){const a=boat.a+(Math.random()-.5)*(k<50?2.6:TAU),r=r0+Math.random()*(r1-r0),x=boat.x+Math.cos(a)*r,y=boat.y+Math.sin(a)*r;
    if(x<60||y<60||x>W-60||y>H-60)continue;let ok=true;for(let q=0;q<8&&ok;q++)if(!nav(x+Math.cos(q*.785)*13,y+Math.sin(q*.785)*13))ok=false;if(!ok)continue;
    if(PIERS.some(p=>Math.hypot(p.wx-x,p.wy-y)<58))continue;
    if(NPCS.some(n=>{const m=Math.abs(n.lane||0)+n.wid*.5+11,P=n.r&&n.r.pts;if(!P)return false;for(let i=0;i<P.length;i+=1){if(Math.abs(P[i][0]-x)<m&&Math.abs(P[i][1]-y)<m&&Math.hypot(P[i][0]-x,P[i][1]-y)<m)return true}return false}))continue;
    let clear=true;for(let q=1;q<=5&&clear;q++)if(!nav(lerp(boat.x,x,q/6),lerp(boat.y,y,q/6)))clear=k>60;if(clear)return{x,y}}return null}
function seaStart(k){const s=seaSpot(k==='mal'?150:120,k==='mal'?420:330);if(!s){SEA.next=12;return}
  const E={k,x:s.x,y:s.y,a:Math.random()*TAU,st:0,t:SEAK[k].t,t0:time,hold:0,pi:-1,c:(Math.random()*4)|0};if(k==='mal')E.pi=seaNearPier(s.x,s.y,70);SEA.cur=E;SEA.last=k;
  const K=SEAK[k];toast(K.ic+' '+t(...K.n)+' · '+(k==='mal'?(LANG==='en'?K.d[1]+PIERS[E.pi].name:K.d[0]+PIERS[E.pi].name+' iskelesi'):t(...K.d))+' · '+tl(seaPay(k)));try{SFX.bell()}catch(_){}}
function seaTarget(){const E=SEA.cur;if(!E)return null;if(E.k==='mal')return E.st===0?{x:PIERS[E.pi].wx,y:PIERS[E.pi].wy,p:E.pi}:{x:E.x,y:E.y,p:-1};
  if(E.st===0)return{x:E.x,y:E.y,p:-1};if(E.pi<0||(time-(E.pt||0)>1.5)){E.pi=seaNearPier(boat.x,boat.y);E.pt=time}return{x:PIERS[E.pi].wx,y:PIERS[E.pi].wy,p:E.pi}}
function seaDone(){const E=SEA.cur,K=SEAK[E.k],p=seaPay(E.k);st.money+=p;st.earned+=p;E.done=time;SEA.old=E;SEA.cur=null;SEA.next=95+Math.random()*60;SFX.ach();sparkle(true);
  toast(K.ic+' '+(E.k==='sos'?t('Kurtardın! +','Rescued! +'):E.k==='tow'?t('Tekneyi iskeleye getirdin! +','You towed it in! +'):t('Balıkçı teşekkür etti! +','The fisherman thanks you! +'))+tl(p));hudKey='';hud();save();try{window.BTO&&BTO.ev('sea_task',{kind:E.k})}catch(_){}}
const seaDrag=()=>SEA.cur&&SEA.cur.k==='tow'&&SEA.cur.st===1?.6:1;
function seaMoor(i){const E=SEA.cur;if(!E)return;if(E.k==='mal'){if(E.st===0&&i===E.pi){E.st=1;E.t+=60;toast(SEAK.mal.ic+' '+t(...SEAK.mal.d2));SFX.coin(1)}}else if(E.st===1)seaDone()}
function seaStep(dt){if(CH){SEA.cur=null;return}const E=SEA.cur;
  if(SEA.old&&time-SEA.old.done>7)SEA.old=null;
  if(!E){if(moored<0&&!(stun>0)&&(SEA.next-=dt)<=0){const L=['sos','tow','mal'].filter(k=>k!==SEA.last);seaStart(L[(Math.random()*L.length)|0])}return}
  if(!(E.st===1&&E.k!=='mal')&&(E.t-=dt)<=0){toast(t(...SEAK[E.k].out));SEA.cur=null;SEA.next=80+Math.random()*50;return}
  if(moored>=0)return;const v=Math.abs(boat.v),d=Math.hypot(E.x-boat.x,E.y-boat.y);
  if(E.st===0&&E.k!=='mal'){const R=E.k==='sos'?17:22;E.near=d<R;if(d<R&&v<24){E.hold+=dt*(v<14?1.6:1);if(E.hold>1.1){E.st=1;E.hold=0;SFX.coin(2);toast(SEAK[E.k].ic+' '+t(...SEAK[E.k].d2))}}else E.hold=Math.max(0,E.hold-dt)}
  else if(E.k==='mal'&&E.st===1){E.near=d<24;if(d<24&&v<24){E.hold+=dt;if(E.hold>1)seaDone()}else E.hold=Math.max(0,E.hold-dt)}
  if(E.k==='tow'&&E.st===1){ // halatla çekilen tekne arkadan gelir
    const sx=boat.x-Math.cos(boat.a)*7,sy=boat.y-Math.sin(boat.a)*7,dx=sx-E.x,dy=sy-E.y,l=Math.hypot(dx,dy)||1,LN=19;let da=Math.atan2(dy,dx)-E.a;da=wrap(da);E.a=wrap(E.a+da*Math.min(1,dt*2.2));
    if(l>LN){const m=(l-LN)*Math.min(1,dt*5),nx=E.x+dx/l*m,ny=E.y+dy/l*m;E.x=nx;E.y=ny}SEA.rope=clamp((l-LN*.7)/(LN*.3),0,1)}
  else if(E.st===0||E.k==='mal'){const c=curAt(E.x,E.y),k=E.k==='mal'?0:.25,nx=E.x+(c[0]+WX.wx)*k*dt,ny=E.y+(c[1]+WX.wy)*k*dt;if(nav(nx,ny,14)){E.x=nx;E.y=ny}E.a+=Math.sin(time*.3)*.02*dt}}
