/* =========================================================
   3B GÖRÜNÜM (Three.js). Oyunun bütün kuralları yukarıdaki 2B kodla aynı;
   burada yalnızca dünya 3B çiziliyor. Harita birimleri 2B ile birebir aynı (3B'de z = 2B'de y).
   ========================================================= */
let V3=null;
// akıntı: Boğaz'da kuzeyden güneye akar, Haliç'te ve Marmara'da yoktur. Kolay'da tekneyi itmez; Orta, Zor, Kaos'ta itme artar. Kaos'ta anafor: yönü ve şiddeti dalgalanır
const CUR3={kolay:0,orta:6,zor:10,kaos:14},_cu=[0,0];
function curAt(x,y){if(!(x>800&&y<2650)){_cu[0]=_cu[1]=0;return _cu}const cf=CUR3[st.diff]??6;
  if(st.diff==='kaos'){_cu[0]=cf*.45*Math.cos(time*.21);_cu[1]=cf*(.65+.35*Math.sin(time*.3))}else{_cu[0]=-cf*.12;_cu[1]=cf}return _cu}
const fuelLow=()=>!CH&&st.fuel/cap('tank')<.25;
/* ---------- Ödüllü reklam (teslimat ×2) ve Reklamsız satın alma: yalnızca uygulamada (BTNATIVE.ads, native.js); web'de ?ads=test ile sahte ---------- */
const ADS=(()=>{const N=window.BTNATIVE&&window.BTNATIVE.ads,fake=/[?&]ads=test/.test(location.search);let noAds=false;try{noAds=localStorage.getItem('bt3d-noads')==='1'}catch(_){}
  const setNo=v=>{noAds=!!v;try{localStorage.setItem('bt3d-noads',v?'1':'0')}catch(_){}};
  const fakeAd=l=>new Promise(r=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:grid;place-items:center;font:800 22px system-ui';d.textContent='Deneme reklamı: '+l;document.body.appendChild(d);setTimeout(()=>{d.remove();r(true)},1500)});
  if(N&&N.owned)N.owned().then(v=>{if(v)setNo(true)}).catch(()=>{});
  return{on:!!N||fake,get noAds(){return noAds},
    async rewarded(){if(noAds)return true;if(fake)return fakeAd('ödüllü');try{return !!(await N.rewarded())}catch(_){return false}},
    async price(){if(N&&N.price)try{return (await N.price())||'₺49,99'}catch(_){}return '₺49,99'},
    async buy(){if(fake){await fakeAd('satın alma');setNo(true);return true}try{const ok=await N.buy();if(ok)setNo(true);return ok}catch(_){return false}},
    async restore(){if(fake){setNo(true);return true}try{const ok=await N.restore();if(ok)setNo(true);return ok}catch(_){return false}}}})();
let ADP=null; // teslimattan sonra beliren "×2" düğmesi
function adX2(pay){if(!ADS.on||CH||!(pay>0))return;if(ADP)ADP.remove();
  const b=document.createElement('button');b.type='button';b.id='adx2';ADP=b;const T=9;
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(max(12px,env(safe-area-inset-top,0px)) + 118px);z-index:40;border:0;border-radius:16px;padding:10px 18px 12px;background:#d22630;color:#fff;font:800 16px var(--body,system-ui);box-shadow:0 6px 18px rgba(0,0,0,.3);overflow:hidden;cursor:pointer;white-space:nowrap';
  b.innerHTML=(ADS.noAds?'⭐ ':'📺 ')+t('Kazancı ikiye katla','Double it')+' +'+tl(pay)+(ADS.noAds?'':'<small style="display:block;font:600 12px var(--body,system-ui);opacity:.9">'+t('Kısa bir reklam izle','Watch a short ad')+'</small>')+'<i style="position:absolute;left:0;bottom:0;height:4px;background:rgba(255,255,255,.85);width:100%;transition:width '+T+'s linear"></i>';
  document.body.appendChild(b);requestAnimationFrame(()=>{const i=b.querySelector('i');if(i)i.style.width='0%'});
  const gone=setTimeout(()=>{if(ADP===b){b.remove();ADP=null}},T*1000);
  b.addEventListener('click',async ev=>{ev.stopPropagation();clearTimeout(gone);b.disabled=true;b.style.opacity='.6';const wasP=paused;paused=true;let ok=false;try{ok=await ADS.rewarded()}catch(_){}paused=wasP;b.remove();if(ADP===b)ADP=null;
    if(ok){st.money+=pay;hudKey='';hud();toast(t('Kazanç ikiye katlandı · +','Earnings doubled · +')+tl(pay));try{SFX.coin(2)}catch(_){}save&&save()}else toast(t('Reklam şu an yok, sonra dene','No ad right now, try later'),true)});
  b.addEventListener('pointerdown',ev=>ev.stopPropagation())}
document.documentElement.classList.toggle('xmas',!!XMAS); // menü teması yılbaşı moduyla birlikte değişir (v3_menu.css)
/* yolcular (3B): gişeden çıkıp iskele boyunca sırayla yürür, tekneye adım atar; inenler aynı yolu geri yürür. 2B'dekinden yavaş ve iri */
const BCOL=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#ec4899','#14b8a6','#f97316'];
function boardAnim3(pi,n,cargo,off){const p=PIERS[pi];if(!p)return;const k=Math.min(5,Math.max(1,n|0)),ox=-p.dx,oz=-p.dy,at=(lx,lz)=>[p.x+ox*lx-oz*lz,p.y+oz*lx+ox*lz];
  const tA=(p.tx-p.x)*ox+(p.ty-p.y)*oz,tL=-(p.tx-p.x)*oz+(p.ty-p.y)*ox,sg=tL<0?-1:1;
  for(let i=0;i<k;i++){const al=tA+(i-(k-1)/2)*1.9,ki=at(-3.4,(i%2?.9:-.9)),je=at(al,sg*2.3),bt=at(al,tL*.9),A=off?bt:ki,B=off?ki:bt,L1=Math.hypot(je[0]-A[0],je[1]-A[1]);
    BOARD.push({x0:A[0],y0:A[1],x1:je[0],y1:je[1],t0:time+.25+i*.8,d:off?1:Math.max(.8,L1/6.5),c:!!cargo,col:BCOL[(Math.random()*8)|0],seg:1,nx:B[0],ny:B[1],v2:off?6.5:3.2,tx:1,off:!!off,pi})}}
function ferryCrowd3(n,pi){const p=PIERS[pi];if(!p||!p.fok)return;if(Math.abs(p.x-boat.x)>700||Math.abs(p.y-boat.y)>900)return;const ox=-p.dx,oz=-p.dy,fs=-(p.fs||1),R=Math.random,at=(lx,lz)=>[p.x+ox*lx-oz*lz,p.y+oz*lx+ox*lz];
  const one=(off,t0,cargo)=>{const al=Math.max(5,Math.min(8+R()*20,(p.JL||26)-(p.fuel?8:1.5))),ki=at(-3.4,fs*(1+R()*1.5)),mid=at(al,fs*1.5),fb=at(al,fs*(6.2+R()*1.6)),A=off?fb:ki,B=off?ki:fb,L1=Math.hypot(mid[0]-A[0],mid[1]-A[1]);
    BOARD.push({x0:A[0],y0:A[1],x1:mid[0],y1:mid[1],t0,d:off?.9:Math.max(.7,L1/9),c:cargo,col:BCOL[(R()*8)|0],seg:1,nx:B[0],ny:B[1],v2:9,off:!!off})};
  const kOff=5+((R()*3)|0),kOn=4+((R()*3)|0);for(let i=0;i<kOff;i++)one(true,time+.3+i*.4,R()<.12);for(let i=0;i<kOn;i++)one(false,time+1.5+i*.42,R()<.12)}
/* ---------- KAOS OLAYLARI (yalnızca 3B ve yalnızca Kaos zorluğunda): birkaç dakikada bir Boğaz'ın trafiği değişir ---------- */
const KE={cur:null,next:-1,last:'',zone:null,marks:null,fineT:0,in:0,hornT:0,amb:20};
const KEV={mac:{ic:'⚽',n:['Maç günü','Match day'],d:['Beşiktaş ve Kabataş hatlarında ek vapurlar','Extra Beşiktaş & Kabataş ferries'],dur:[100,140]},
  vip:{ic:'🚨',n:['Cumhurbaşkanlığı ziyareti','Presidential visit'],d:['Dolmabahçe önü kapalı · giren ceza öder','Waters off Dolmabahçe are closed · fines apply'],dur:[80,115]},
  konvoy:{ic:'🚢',n:['Tanker konvoyu','Tanker convoy'],d:['Kuzeyden art arda 4 tanker geliyor','4 tankers in a row from the north'],dur:[175,175]},
  yat:{ic:'⛵',n:['Yat yarışı','Yacht race'],d:['Yelkenliler Boğaz’ı enine geçiyor','Sailboats are crossing the strait'],dur:[100,140]},
  yogun:{ic:'⏰',n:['Yoğun saat','Rush hour'],d:['Bütün vapur hatları daha sık','Every ferry line runs more often'],dur:[90,130]}};
const KE_COURSES=[[[1150,1700],[1330,1740],[1235,1880]],[[1180,1560],[1345,1600],[1270,1720]],[[1120,1800],[1300,1840],[1200,1950]]];
function keReset(){KE.cur=null;KE.zone=null;KE.marks=null;KE.next=-1;KE.in=0}
// olay gemisi ekler: rota suda mı diye bakılır; oyuncunun dibinde ya da başka geminin içinde belirmez
function keAdd(o,pts,s0,force){o.r=mkRoute(pts,true);if(!routeOk(o)){o.r=mkRoute(pts,false);if(!routeOk(o))return null}o.ev=1;o.born=time;
  let best=null,bd=o.loop?45:70;for(let k=0;k<12&&!(best&&bd>=140);k++){const f=force?s0:o.loop?(s0+k/12)%1:.06+((s0+k/12)%1)*.88;o.s=f*o.r.len;const p=posOn(o,o.s),d=force?1e9:Math.hypot(p.x-boat.x,p.y-boat.y);
    if(d>bd&&(force||!NPCS.some(z=>z.x!=null&&!(o.type==='sail'&&z.type==='sail')&&boxHit(p.x,p.y,p.a,o.len,o.wid,z,8)))){best=[o.s,p];bd=Math.min(d,140)}if(force)break}
  if(!best)return null;o.s=o.ps=best[0];o.x=best[1].x;o.y=best[1].y;o.a=best[1].a;NPCS.push(o);return o}
function keFerry(a,b,mid,s0,dir,fan){const pa=PIERS.findIndex(p=>p.name===a),pb=PIERS.findIndex(p=>p.name===b);if(pa<0||pb<0)return null;const A=stopOf(a),B=stopOf(b);
  const pts=[...(A.ap?[A.at,A.mid,A.ap]:[A.at]),...(mid||[]),...(B.ap?[B.ap,B.mid,B.at]:[B.at])];
  return keAdd({type:'ferry',dir,lane:10,spd:30*DF().spd,len:46,wid:12,col:'#f8f9fa',wait:0,pa,pb,fan:!!fan},pts,s0)}
function keStart(k){const V=KEV[k],E={k,t:V.dur[0]+Math.random()*(V.dur[1]-V.dur[0]),t0:time,n:0},d=DF();
  if(k==='mac'){for(const[a,b,mid,cnt]of[['Beşiktaş','Üsküdar',null,1],['Beşiktaş','Kadıköy',[[1010,2290],[1015,2650]],1],['Kabataş','Üsküdar',null,1]])
      for(let i=0;i<cnt;i++)if(keFerry(a,b,mid,i?.3:.68,i?-1:1,true))E.n++}
  else if(k==='yogun'){FROUTES.slice(0,d.ferry).forEach((r,i)=>{const mid=r.slice(1,-1);if(keFerry(r[0][0],r[r.length-1][0],mid.length?mid:null,i%2?.35:.65,i%2?1:-1,false))E.n++})}
  else if(k==='konvoy'){const cols=['#7a3327','#34495e','#3d5a45','#5b4630'];for(let i=0;i<4;i++)if(keAdd({type:'tanker',dir:1,lane:26,spd:28*d.spd,len:86+(i*7)%14,wid:17,col:cols[i],wait:i*7.5},TPATH,0,true))E.n++}
  else if(k==='yat'){const cols=['#e11d48','#2563eb','#f59e0b','#10b981','#8b5cf6','#f97316','#0ea5e9','#ec4899'];
    for(const C of KE_COURSES){const pts=C.concat([C[0]]);let n=0;
      for(let i=0;i<6;i++)if(keAdd({type:'sail',dir:1,lane:(i%4-1.5)*7,spd:(15+i%3*2)*d.spd,len:13,wid:4.2,col:cols[i],wait:0,loop:1,hornT:1e9},pts,i/6))n++;
      if(n){E.n=n;KE.marks=C;break}}}
  else if(k==='vip'){const Z={x:955,y:2140,r:30},pts=[];for(let i=0;i<=16;i++){const a=i/16*TAU;pts.push([Z.x+Math.cos(a)*(Z.r+9),Z.y+Math.sin(a)*(Z.r+9)])}
    KE.zone=Z;E.n++}
  KE.last=k;if(!E.n){KE.next=time+15;return}
  KE.cur=E;toast(V.ic+' '+t(V.n[0],V.n[1])+' · '+t(V.d[0],V.d[1]));try{SFX.bell()}catch(_){}}
function keEnd(silent){const E=KE.cur;if(!E)return;for(const n of NPCS)if(n.ev)n.out=1;KE.zone=null;KE.marks=null;KE.cur=null;KE.in=0;KE.next=time+120+Math.random()*60;
  if(!silent)toast(KEV[E.k].ic+' '+t(KEV[E.k].n[0]+' bitti','“'+KEV[E.k].n[1]+'” is over'))}
function keStep(dt){
  for(let i=NPCS.length-1;i>=0;i--){const n=NPCS[i];
    // vapur düdüğü: iskeleden kalkarken çalar; yakınsan daha yüksek duyulur
    if(n.type==='ferry'){const w=n.wait>0;if(n.pw&&!w&&KE.hornT<=0&&moored<0){const d=Math.hypot(n.x-boat.x,n.y-boat.y);if(d<330){SFX.horn('ferry',clamp(1.05-d/310,.08,.9));KE.hornT=4}}n.pw=w}
    if(!n.ev)continue;
    if(n.type==='sail'&&n.wait>0)n.wait=0;
    if(n.type==='tanker'&&n.s<n.ps-50){NPCS.splice(i,1);continue} // konvoy tankeri tek geçiş yapar
    if(n.out){if(n.gone==null){if(n.type==='sail'||n.type==='guard'||(n.type==='ferry'&&(n.wait>0||n.s<=0||n.s>=n.r.len)))n.gone=time} // vapur son iskelesine varınca seferden çekilir
      else if(time-n.gone>1.6){NPCS.splice(i,1);continue}}
    n.ps=n.s}
  if(KE.hornT>0)KE.hornT-=dt;
  // ara sıra uzaktan gemi düdüğü: yakındaki büyük gemi daha yüksek duyulur
  if((KE.amb-=dt)<=0){KE.amb=22+Math.random()*26;if(moored<0&&KE.hornT<=0){let b=null,bd=520;for(const n of NPCS){if((n.type!=='tanker'&&n.type!=='cruise')||n.wait>0)continue;const d=Math.hypot(n.x-boat.x,n.y-boat.y);if(d<bd){bd=d;b=n}}
      if(b){SFX.horn(b.type,clamp(.75-bd/700,.06,.6));KE.hornT=3}}}
  if(st.diff!=='kaos'||CH){if(KE.cur)keEnd(true);KE.next=-1;return}
  if(false){if(KE.cur)keEnd(true);KE.next=-1;return}
  if(KE.next<0)KE.next=time+60+Math.random()*30;
  const E=KE.cur;if(!E){if(time>=KE.next){{const ks=['vip','mac','yat'];keStart(ks[(ks.indexOf(KE.last)+1)%3])}}return}
  E.t-=dt;
  if(KE.zone&&moored<0){const Z=KE.zone,ins=Math.hypot(boat.x-Z.x,boat.y-Z.y)<Z.r;
    if(ins){if(!KE.in){toast(t('🚨 Kapalı bölge! Hemen çık','🚨 Closed zone! Leave now'),true);try{SFX.horn('ferry',.9)}catch(_){}}KE.in+=dt;
      if(KE.in>1.6&&time>=KE.fineT){KE.fineT=time+6;st.money-=200;hudKey='';hud();toast(t('Kapalı bölgeye girdin · -','You entered the closed zone · -')+tl(200),true);try{navigator.vibrate&&navigator.vibrate([60,40,60,40,120])}catch(_){}}}
    else KE.in=0}
  if(E.t<=0||(E.k==='konvoy'&&time-E.t0>40&&!NPCS.some(n=>n.ev&&n.type==='tanker')))keEnd(false)}
function makeV3(THREE){
const TOUCH=matchMedia('(pointer:coarse)').matches,L2=a=>LANG==='en'?a[1]:a[0];
const renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(58,1,1,6000);
let WATER,WMAT;
const fogOn3=()=>(WX.kind==='fog'||WX.kind==='storm')?WX.k:0;
const windOn=()=>(WX.kind==='wind'||WX.kind==='storm')?WX.k*(WX.kind==='storm'?1.4:1):0;
const OX=-1300,OZ=-2500,CS=100,BW=Math.ceil((3400-OX)/CS),BH=Math.ceil((5000-OZ)/CS),CAP=320;
const BK=Array.from({length:BW*BH},()=>[]);
for(const s of S){const rc=s[2]+CAP+CS*1.5,i0=clamp(Math.floor((s[0]-rc-OX)/CS),0,BW-1),i1=clamp(Math.floor((s[0]+rc-OX)/CS),0,BW-1),j0=clamp(Math.floor((s[1]-rc-OZ)/CS),0,BH-1),j1=clamp(Math.floor((s[1]+rc-OZ)/CS),0,BH-1);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)BK[j*BW+i].push(s)}
const RB=RECTS.map(R=>[R[0]+R[2]/2,R[1]+R[3]/2,R[2]/2,R[3]/2]);
function sdf(x,z){const L=BK[clamp(Math.floor((z-OZ)/CS),0,BH-1)*BW+clamp(Math.floor((x-OX)/CS),0,BW-1)];let d=CAP;
  for(let i=0;i<L.length;i++){const s=L[i],dd=Math.hypot(x-s[0],z-s[1])-s[2];if(dd<d)d=dd}
  for(const r of RB){const qx=Math.abs(x-r[0])-r[2],qz=Math.abs(z-r[1])-r[3],rd=Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0);if(rd<d)d=rd}
  return d}
function grad(x,z){const gx=sdf(x+2,z)-sdf(x-2,z),gz=sdf(x,z+2)-sdf(x,z-2),l=Math.hypot(gx,gz)||1;return{x:gx/l,z:gz/l}}
function march(x,z,dx,dz){const l=Math.hypot(dx,dz);dx/=l;dz/=l;for(let i=0;i<600&&sdf(x,z)<0;i++){x+=dx*2;z+=dz*2}return{x,z,dx,dz}}
const OBST=[];
const KIZ={x:1125,z:2415};OBST.push({x:KIZ.x,z:KIZ.z,r:17});
function nav(x,z,m=6){if(x<-250||x>2350||z<-350||z>3550)return false;if(sdf(x,z)>-m)return false;for(const o of OBST)if(Math.hypot(x-o.x,z-o.z)<o.r)return false;return true}

/* ---------- Arazi yüksekliği ---------- */
function vnoise(x,z){const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,u=fx*fx*(3-2*fx),w=fz*fz*(3-2*fz),a=hsh(xi,zi),b=hsh(xi+1,zi),c=hsh(xi,zi+1),d=hsh(xi+1,zi+1);return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w}
const HILLS=[[1480,2230,170,46],[1560,1900,220,34],[600,2620,260,10],[1500,700,320,30],[1150,520,300,26],[1700,1300,300,30]]; // Çamlıca, Kısıklı, Tarihi Yarımada, Beykoz, Sarıyer
function hgt(x,z,d){if(d===undefined)d=sdf(x,z);if(d<=0)return Math.max(-12,d*.3)-.6;
  const n=vnoise(x/260,z/260)*.55+vnoise(x/90,z/90)*.3+vnoise(x/35,z/35)*.15,t=clamp((d-6)/170,0,1),s=t*t*(3-2*t);
  let h=Math.min(d,6)*.28-.6+s*(8+46*n);
  for(const k of HILLS){const q=Math.hypot(x-k[0],z-k[1])/k[2];if(q<1)h+=k[3]*(1-q*q)*(1-q*q)*clamp(d/60,0,1)}
  return h}
function urban(x,z){let u=0;for(const c of CITY){const q=Math.hypot(x-c[0],z-c[1])/c[2];if(q<1)u=Math.max(u,c[3]*(1-q*q))}return u}
const CITY=[[620,2640,300,1],[790,2270,190,1],[880,2080,130,.9],[1230,2230,170,1],[1430,2960,260,1],[1270,2560,130,.8],[560,2400,140,.85],[960,1960,110,.7],[1120,2100,90,.8]];

const SUN=new THREE.Vector3(-.82,.2,.5).normalize(); // gün batımı: batı-güneybatı, alçak
const COL={fog:'#d9b89c',hor:'#f4c08e',top:'#4c6fa5',sun:'#ffd6a0',deep:'#174f66',shal:'#3c96a0'};
scene.fog=new THREE.FogExp2(COL.fog,.00085);
scene.add(new THREE.HemisphereLight('#bcd0ee','#8a7458',1.6));scene.add(new THREE.AmbientLight('#ffe2c4',.55));
const sunL=new THREE.DirectionalLight('#ffc890',2.4);sunL.position.copy(SUN).multiplyScalar(100);scene.add(sunL);scene.add(sunL.target);
const SHADOWS=!ECO;
if(SHADOWS){renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;sunL.castShadow=true;const sc=sunL.shadow;sc.mapSize.set(TOUCH?1536:2048,TOUCH?1536:2048);
  sc.camera.left=sc.camera.bottom=-230;sc.camera.right=sc.camera.top=230;sc.camera.near=50;sc.camera.far=1500;sc.bias=-.0014;sc.normalBias=2.6;sc.camera.updateProjectionMatrix()}
const shadowOn=o=>o.traverse(m=>{if(!m.isMesh)return;const mm=Array.isArray(m.material)?m.material[0]:m.material;if(mm&&mm.isMeshLambertMaterial&&!mm.transparent){m.castShadow=true;m.receiveShadow=true}});
/* ---------- Gökyüzü ---------- */
const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{uHor:{value:new THREE.Color(COL.hor)},uTop:{value:new THREE.Color(COL.top)},uSun:{value:new THREE.Color(COL.sun)},uDir:{value:SUN},uFogC:{value:new THREE.Color(COL.fog)},uFogMix:{value:0},uSunK:{value:1},uNight:{value:0},uT:{value:0},uCl:{value:1},uCov:{value:0},uFlash:{value:0}},
  vertexShader:`varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader:`uniform vec3 uHor,uTop,uSun,uDir,uFogC;uniform float uFogMix,uSunK,uNight,uT,uCl,uCov,uFlash;
    float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}
    float cf(vec2 p){return cn(p)*.5+cn(p*2.03+7.)*.25+cn(p*4.01+3.)*.125+cn(p*8.1)*.0625;}varying vec3 vD;void main(){float h=vD.y;vec3 c=mix(uHor,uTop,smoothstep(-.02,.45,h));
    float s=max(dot(normalize(vD),uDir),0.);c=mix(c,uSun,pow(s,6.)*.55*uSunK);c+=uSun*(pow(s,900.)*4.+pow(s,60.)*.25)*uSunK;
    if(uNight>0.){vec3 d=normalize(vD);vec2 g=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*130.;vec2 id=floor(g);float hs=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5453);
      c+=vec3(step(.972,hs)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.03,.3,d.y)*uNight*(.5+hs*.5));}
    {vec3 dc=normalize(vD);if(dc.y>.015){vec2 q=dc.xz/(dc.y+.14)*.95+vec2(uT*.004,uT*.0015);float cl=smoothstep(.46-uCov,.7-uCov,cf(q))*smoothstep(.015,.2,dc.y);
      float sh=smoothstep(.45,.8,cf(q+uDir.xz*.18));vec3 cc=mix(mix(uHor,vec3(1.),.82),uSun,.2)*(1.-.3*sh)*uCl;c=mix(c,cc,cl*.9);}}
    c+=vec3(.75,.8,1.)*uFlash;
    c=mix(c,uFogC,uFogMix*(1.-.35*smoothstep(.2,.9,h)));gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`}));
sky.renderOrder=-1;scene.add(sky);

function lam(c,o={}){return new THREE.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o))}

const TERR={g:null,base:null,land:null},TOWN={roofs:null,roofBase:null,trees:null,treeBase:null};
function buildTerrain(){
  const X0=-900,X1=2900,Z0=-800,Z1=3900,ST=TOUCH?16:13,nx=Math.ceil((X1-X0)/ST)+1,nz=Math.ceil((Z1-Z0)/ST)+1;
  const pos=new Float32Array(nx*nz*3),col=new Float32Array(nx*nz*3),H=new Float32Array(nx*nz),land=new Float32Array(nx*nz);
  const cQuay=new THREE.Color('#b4aea2'),cSand=new THREE.Color('#cdb88a'),cWet=new THREE.Color('#7d8a6e'),cGr=new THREE.Color('#93a56a'),cGr2=new THREE.Color('#7f9a5a'),cFo=new THREE.Color('#4f6d3b'),cUrb=new THREE.Color('#b3a587'),tmp=new THREE.Color();
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*nx+i;let x=X0+i*ST,z=Z0+j*ST;
    x+=(hsh(i,j)-.5)*ST*.35;z+=(hsh(j,i)-.5)*ST*.35;const d=sdf(x,z),h=hgt(x,z,d);H[k]=h;
    pos[k*3]=x;pos[k*3+1]=h;pos[k*3+2]=z;
    if(d<0)tmp.copy(cWet);else if(d<5)tmp.copy(cSand).lerp(cQuay,clamp(urban(x,z)*1.6,0,1));
    else{const f=vnoise(x/180,z/180);tmp.copy(cGr).lerp(cGr2,hsh(i*3,j*7)*.6).lerp(cFo,clamp((f-.42)*2.4+(h-30)/80,0,1)).lerp(cUrb,urban(x,z)*.75);
      if(d<9)tmp.lerp(cSand,(9-d)/4)}
    col[k*3]=tmp.r;col[k*3+1]=tmp.g;col[k*3+2]=tmp.b;land[k]=clamp((d-1)/6,0,1)}
  const idx=[];for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,b=a+1,c=a+nx,d=c+1;if(Math.max(H[a],H[b],H[c],H[d])<-3)continue;
    if((i+j)&1){idx.push(a,c,b,b,c,d)}else{idx.push(a,c,d,a,d,b)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
  scene.add(new THREE.Mesh(g,lam('#ffffff',{vertexColors:true})));TERR.g=g;TERR.base=col.slice();TERR.land=land;
}

/*@include v3_water.js*/

const WIN=[];let NLIGHT=null,HOUSEMAT=null;
function buildTown(){
  const occ=new Set(),HOUSES=[],TREES=[],avoid=[];
  for(const p of PIERS)avoid.push([p.x,p.y,26]);
  for(const L of LM)if(L.r)avoid.push([L.x,L.z,L.r]);
  avoid.push([811,2262,70]); // Galataport rıhtımı
  for(const b of BRS)for(const e of [[b.p[0],b.p[1]],[b.p[2],b.p[3]]])avoid.push([e[0],e[1],b.k==='s'?40:26]);
  const SP=TOUCH?14:12;
  for(let z=-500;z<3600;z+=SP)for(let x=-450;x<2450;x+=SP){
    const gi=Math.round((x+450)/SP),gj=Math.round((z+500)/SP),jx=x+(hsh(gi,gj)-.5)*SP*.5,jz=z+(hsh(gj,gi+7)-.5)*SP*.5;
    const d=sdf(jx,jz);if(d<7||d>280)continue;
    if(avoid.some(a=>Math.hypot(jx-a[0],jz-a[1])<a[2]))continue;
    const n=vnoise(jx/120,jz/120),u=urban(jx,jz),coast=clamp(1-(d-7)/(30+90*n),0,1)*(n>.28?.9:.15);
    const p=Math.max(u*.92,coast),r=hsh(gi*1.7,gj*3.1);
    if(r<p){const city=u>coast;HOUSES.push({x:jx,z:jz,d,city,s:hsh(gi,gj*5)});occ.add(gi+','+gj)}
    else if(d>14){const f=vnoise(jx/200+9,jz/200);if(r<clamp((f-.38)*1.7,0,.75)*(1-u))TREES.push({x:jx,z:jz,s:hsh(gi*5,gj)})}
  }
  // evler: duvar + kiremit çatı (anlık örnekleme ile tek çizim)
  const wallG=new THREE.BoxGeometry(1,1,1);wallG.translate(0,.5,0);
  const roofG=new THREE.ConeGeometry(.74,1,4,1);roofG.rotateY(Math.PI/4);roofG.translate(0,.5,0);
  const mkTex=(lit)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=lit?'#000':'#fff';x.fillRect(0,0,128,128);
    if(!lit){x.fillStyle='rgba(0,0,0,.06)';x.fillRect(0,0,128,5);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,122,128,6)}
    for(let r=0;r<4;r++)for(let q=0;q<3;q++){const wx=14+q*38,wy=12+r*29,on=hsh(q*3+1,r*7+2)<.42;
      if(lit){if(on){x.fillStyle='#ffd58a';x.fillRect(wx,wy,22,17)}}else{x.fillStyle='#e9e6dc';x.fillRect(wx-2,wy-2,26,21);x.fillStyle='#33475a';x.fillRect(wx,wy,22,17);x.fillStyle='#4f6a82';x.fillRect(wx,wy,22,6);x.fillStyle='#e9e6dc';x.fillRect(wx+10,wy,2,17)}}
    const t=new THREE.CanvasTexture(c);t.colorSpace=lit?THREE.NoColorSpace:THREE.SRGBColorSpace;t.anisotropy=4;return t};
  HOUSEMAT=new THREE.MeshLambertMaterial({color:'#ffffff',map:mkTex(false),emissiveMap:mkTex(true),emissive:'#ffb85c',emissiveIntensity:0});
  const walls=new THREE.InstancedMesh(wallG,[HOUSEMAT,HOUSEMAT,lam('#d6d0c4'),lam('#d6d0c4'),HOUSEMAT,HOUSEMAT],HOUSES.length),roofs=new THREE.InstancedMesh(roofG,lam('#ffffff'),HOUSES.length);
  const WALLC=['#efe6d2','#f4efe4','#e8c98f','#e7b8a4','#d9a072','#f0dca6','#c9d4d2','#e2d4bd','#b9a48a','#f2e2c6'].map(c=>new THREE.Color(c));
  const ROOFC=['#b2553a','#a24a32','#c0663f','#8e4a36','#9a5b44'].map(c=>new THREE.Color(c));
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();let nr=0;
  HOUSES.forEach((h,i)=>{const g=grad(h.x,h.z),a=Math.atan2(g.x,g.z)+(h.s-.5)*.3;
    const ground=Math.min(hgt(h.x,h.z,h.d),hgt(h.x+5,h.z+5),hgt(h.x-5,h.z-5))-1.5;
    let w,dd,hh;if(h.city){w=10+h.s*7;dd=9+hsh(h.s,3)*7;hh=9+hsh(h.s,5)*(h.d<40?14:22)}else{w=8+h.s*6;dd=7+hsh(h.s,3)*5;hh=6+hsh(h.s,5)*6+(h.d<18?2:0)}
    e.set(0,a,0);q.setFromEuler(e);v.set(h.x,ground,h.z);sc.set(w,hh+1.5,dd);m.compose(v,q,sc);walls.setMatrixAt(i,m);
    if(hsh(i,9)<.7){const n=h.city?2:1;for(let k=0;k<n;k++){const lat=(hsh(i,11+k)-.5)*w*.6,up=ground+1.5+hh*(.35+.45*hsh(i,13+k)),ox=-g.x*(dd/2+.5)+Math.cos(a)*lat,oz=-g.z*(dd/2+.5)-Math.sin(a)*lat;WIN.push(h.x+ox,up,h.z+oz)}}
    walls.setColorAt(i,WALLC[(hsh(i,1)*WALLC.length)|0]);
    if(!h.city||hsh(i,2)<.35){v.y=ground+hh+1.5;sc.set(w*1.05,3+w*.22,dd*1.05);m.compose(v,q,sc);roofs.setMatrixAt(nr,m);roofs.setColorAt(nr,ROOFC[(hsh(i,4)*ROOFC.length)|0]);nr++}
  });
  roofs.count=nr;scene.add(walls,roofs);TOWN.roofs=roofs;TOWN.roofBase=roofs.instanceColor.array.slice();
  {const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(WIN,3));
   NLIGHT=new THREE.Points(wg,new THREE.PointsMaterial({color:'#ffd58a',size:2.6,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false}));NLIGHT.visible=false;scene.add(NLIGHT)}
  // ağaçlar
  const treeG=new THREE.IcosahedronGeometry(1,0);treeG.translate(0,1,0);
  const trees=new THREE.InstancedMesh(treeG,lam('#ffffff'),TREES.length);
  const TC=['#4d6b37','#5a7a3d','#3f5d30','#6b8744'].map(c=>new THREE.Color(c));
  TREES.forEach((t,i)=>{const r=4+t.s*4;v.set(t.x,hgt(t.x,t.z)-1,t.z);e.set(t.s*3,t.s*6,0);q.setFromEuler(e);sc.set(r,r*(1.1+t.s*.5),r);m.compose(v,q,sc);trees.setMatrixAt(i,m);trees.setColorAt(i,TC[(t.s*4)|0])});
  scene.add(trees);TOWN.trees=trees;TOWN.treeBase=trees.instanceColor.array.slice();
}

/* ================= Simge yapılar (konumlar 2B oyundaki haritadan) ================= */
// Kit: bir yapının bütün parçalarını tek parçada birleştirir (telefonda hızlı çizilsin diye)
const LMAT=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,flatShading:true,side:THREE.DoubleSide});
function Kit(){const P=[],C=[],col=new THREE.Color(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
  const K={add(geo,c,x=0,y=0,z=0,ry=0){const g=geo.index?geo.toNonIndexed():geo;e.set(0,ry,0);q.setFromEuler(e);m.compose(v.set(x,y,z),q,one);g.applyMatrix4(m);col.set(c);
      const a=g.attributes.position.array;for(let i=0;i<a.length;i+=3){P.push(a[i],a[i+1],a[i+2]);C.push(col.r,col.g,col.b)}return K},
    box:(w,h,d,c,x,y,z,ry)=>K.add(new THREE.BoxGeometry(w,h,d),c,x,y,z,ry),
    cyl:(rt,rb,h,c,x,y,z,n=8)=>K.add(new THREE.CylinderGeometry(rt,rb,h,n),c,x,y,z),
    cone:(r,h,c,x,y,z,n=8,ry=0)=>K.add(new THREE.ConeGeometry(r,h,n),c,x,y,z,ry),
    dome:(r,c,x,y,z)=>K.add(new THREE.SphereGeometry(r,10,5,0,TAU,0,Math.PI/2),c,x,y,z),
    lathe:(pts,c,x,y,z,n=12)=>K.add(new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),n),c,x,y,z),
    prism:(w,h,len,c,x,y,z,ry)=>{const g=new THREE.CylinderGeometry(1,1,len,3);g.rotateX(-Math.PI/2);g.scale(w/1.732,h/1.5,1);g.translate(0,h/3,0);return K.add(g,c,x,y,z,ry)},
    mesh(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return new THREE.Mesh(g,LMAT)}};
  return K}
const LM=[];let LMLAB=[];
function landPt(x,z,min){for(let i=0;i<150&&sdf(x,z)<min;i++){const g=grad(x,z);x+=g.x*2;z+=g.z*2}return[x,z]}
function defLandmarks(){const hp=PIERS.find(q=>q.name==='Haydarpaşa');
  // [ad TR, ad EN, x, z, kıyıdan en az uzaklık, çevresinde ev olmayan yarıçap, tür, ayar]
  const D=[['Galata Kulesi','Galata Tower',735,2252,30,22,'galata'],['Galataport','Galataport',811,2262,13,0,'port'],
   ['Dolmabahçe Sarayı','Dolmabahçe Palace',860,2134,16,38,'palace',{len:42,clock:1,cs:1,ext:6}],['Çırağan Sarayı','Çırağan Palace',922,2040,15,34,'palace',{len:48,floors:3,roof:0,col:'#f3efe7',ext:4}],['Beylerbeyi Sarayı','Beylerbeyi Palace',1322,2022,15,30,'palace',{len:46,kiosk:1}],
   ['Haydarpaşa Garı','Haydarpaşa Station',hp.x+hp.dx*32,hp.y-40,16,40,'station'],
   ['Rumeli Hisarı','Rumeli Fortress',1190,1392,34,58,'hisar',{big:1}],['Anadolu Hisarı','Anadolu Fortress',1468,1392,22,32,'hisar',{}],
   ['Topkapı Sarayı','Topkapı Palace',748,2548,40,52,'topkapi'],
   ['Ayasofya','Hagia Sophia',700,2592,40,50,'mosque',{kind:'aya'}],['Sultanahmet Camii','Blue Mosque',648,2622,40,70,'mosque',{S:1.15,min:6,wall:'#d9dcdf',court:1}],
   ['Süleymaniye Camii','Süleymaniye Mosque',548,2452,40,78,'mosque',{S:1.3,min:4,wall:'#e3ddd0',court:1}],['Eyüp Sultan Camii','Eyüp Sultan Mosque',235,1985,30,40,'mosque',{S:.6,min:2,wall:'#f3efe6',court:1}],
   ['Ortaköy Camii','Ortaköy Mosque',958,1934,12,36,'mosque',{kind:'ortakoy'}],['Çamlıca Camii','Çamlıca Mosque',1560,1895,60,74,'mosque',{S:1.25,min:6,wall:'#eeeae0',court:1}],
   ['Çamlıca Kulesi','Çamlıca Tower',1420,2255,60,18,'spire']];
  for(const d of D){const [x,z]=landPt(d[2],d[3],d[4]);LM.push({n:[d[0],d[1]],x,z,r:d[5],k:d[6],o:d[7]||{}})}}
/* ---------- yapı parçaları ---------- */
function domeL(K,r,c,x,y,z,fl=1){const pts=[];for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;pts.push([Math.max(.02,r*Math.cos(a)),r*fl*Math.sin(a)])}K.lathe(pts,c,x,y,z,14)}
// Osmanlı minaresi: kalın kürsü, ince gövde, şerefeler, kurşun külah, alem
function minaret(K,x,z,h,S,col,nb,y0=0){const R=1.25*S,pts=[[R*1.7,0],[R*1.7,h*.1],[R,h*.14]],bs=nb===3?[.5,.66,.8]:nb===2?[.58,.76]:[.7];
  for(const b of bs)pts.push([R,h*b-.03*h],[R*1.8,h*b-.008*h],[R*1.8,h*b+.012*h],[R*.95,h*b+.014*h]);
  pts.push([R*.9,h*.86]);K.lathe(pts,col,x,y0,z,8);K.lathe([[R*1.02,0],[R*.8,h*.05],[.05,h*.17]],'#6f7c88',x,y0+h*.86,z,8);K.cone(.35*S,2.2*S,'#d9b54a',x,y0+h*1.04,z,4)}
// klasik selatin camisi: kademeli kubbeler, ağırlık kuleleri, pencereli kasnak, revaklı avlu
function mosque(K,o){const S=o.S,w=o.wall,dc=o.dome||'#8b98a5',dk='#3b4652',A=18*S;
  K.box(2*A+6*S,5,2*A+6*S,w,0,-2.5,0);K.box(2*A,13*S,2*A,w,0,6.5*S,0);K.box(2*A+.8*S,.7*S,2*A+.8*S,'#cfc8b8',0,13*S,0);
  for(const[fx,fz]of[[1,0],[-1,0],[0,1],[0,-1]])for(let r=0;r<2;r++)for(let i=-3;i<=3;i++){const t=i*4.6*S;K.box(fx?.3:1.5*S,2.6*S,fx?1.5*S:.3,dk,fx*(A+.05)+(fx?0:t),(4+r*4.5)*S,fz*(A+.05)+(fz?0:t))}
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])domeL(K,9.3*S,dc,dx*8.8*S,13.3*S,dz*8.8*S,.85);
  for(const[dx,dz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){domeL(K,4.6*S,dc,dx*12.4*S,13.3*S,dz*12.4*S,.9);K.cyl(1.7*S,1.9*S,7*S,w,dx*(A-1.4*S),16.5*S,dz*(A-1.4*S),8);domeL(K,2*S,dc,dx*(A-1.4*S),20*S,dz*(A-1.4*S))}
  K.cyl(12.6*S,13*S,5*S,w,0,19*S,0,16);for(let i=0;i<16;i++){const a=i/16*TAU;K.box(1.1*S,2.6*S,.3,dk,Math.cos(a)*12.95*S,19.2*S,Math.sin(a)*12.95*S,-a-Math.PI/2)}
  domeL(K,12.2*S,dc,0,21.5*S,0,.92);K.cone(.7*S,4*S,'#d9b54a',0,34.4*S,0,5);
  const cx=-(A+15*S);
  if(o.court){for(const sz of[-1,1]){K.box(30*S,6.5*S,3.6*S,w,cx,3.25*S,sz*15.2*S);for(let i=0;i<5;i++)domeL(K,1.9*S,dc,cx-12*S+i*6*S,6.5*S,sz*15.2*S,.85)}
    K.box(3.6*S,6.5*S,34*S,w,cx-13.2*S,3.25*S,0);for(let i=0;i<5;i++)domeL(K,1.9*S,dc,cx-13.2*S,6.5*S,-12*S+i*6*S,.85);
    K.box(4.5*S,10*S,8*S,w,cx-13.2*S,5*S,0);K.cyl(2.6*S,2.6*S,3*S,'#e9e4d8',cx,1.5*S,0,8);domeL(K,2.9*S,dc,cx,3*S,0,.7)}
  const m3=50*S,m2=38*S;
  if(o.min===6){for(const[dx,dz]of[[1,1],[1,-1],[-1,1],[-1,-1]])minaret(K,dx*(A+1.5*S),dz*(A+1.5*S),m3,S,w,3);for(const sz of[-1,1])minaret(K,cx-14*S,sz*17*S,m2,S,w,2)}
  else if(o.min===4){for(const sz of[-1,1]){minaret(K,-(A+1*S),sz*(A+1.5*S),m3+2*S,S,w,3);minaret(K,cx-14*S,sz*17*S,m2,S,w,2)}}
  else for(const sz of[-1,1])minaret(K,-(A+1*S),sz*(A+1.5*S),44*S,S,w,2);
  return 56*S}
// Ayasofya: kızıl gövde, dev payandalar, basık ana kubbe, doğu-batı yarım kubbeler, biri tuğla dört minare
function ayasofya(K){const w='#d9a590',w2='#c98f78',dc='#8d99a3',dk='#4a4350';
  K.box(52,5,46,w2,0,-2.5,0);K.box(40,16,36,w,0,8,0);for(const sx of[-1,1])K.box(12,13,26,w,sx*23,6.5,0);
  for(const sz of[-1,1])for(const sx of[-1,1]){K.box(9,22,8,w2,sx*11,11,sz*21);K.box(9.4,2,9,w,sx*11,22.5,sz*20.5);K.prism(9,3,9,dc,sx*11,23.5,sz*20.5,Math.PI/2)}
  K.box(30,11,30,w,0,21.5,0);for(const sz of[-1,1])for(let r=0;r<2;r++)for(let i=-2;i<=2;i++)K.box(2,2.6,.4,dk,i*4.4,19.5+r*4,sz*15.1);
  for(let r=0;r<2;r++)for(let i=-4;i<=4;i++)for(const sz of[-1,1])K.box(1.6,2.8,.4,dk,i*4.2,4+r*6,sz*18.1);
  for(const sx of[-1,1]){domeL(K,13,dc,sx*13,17.5,0,.8);domeL(K,6.5,dc,sx*23,13.2,0,.8)}
  K.cyl(15.2,15.7,4.5,w,0,29,0,20);for(let i=0;i<20;i++){const a=i/20*TAU;K.box(1.2,2.8,.4,dk,Math.cos(a)*15.55,29.2,Math.sin(a)*15.55,-a-Math.PI/2)}
  domeL(K,15,dc,0,31.2,0,.6);K.cone(.8,4,'#d9b54a',0,41.5,0,5);
  for(const[x,z,c,h]of[[24,20,'#b5654a',44],[24,-20,'#e9e2d2',46],[-24,20,'#e9e2d2',46],[-24,-20,'#e9e2d2',46]])minaret(K,x,z,h,1.4,c,1);
  K.cyl(5.2,5.2,5,w2,10,2.5,-29,8);domeL(K,5.4,dc,10,5,-29,.8);K.cyl(4.4,4.4,4.5,w2,-6,2.2,-29,8);domeL(K,4.6,dc,-6,4.5,-29,.8);
  return 52}
// Ortaköy Camii: rıhtımda beyaz, büyük pencereli kare gövde, tek kubbe, iki ince minare
function ortakoy(K){const w='#f4f0e8',tr='#e0dacd',dk='#3b4652',dc='#9aa5ad';
  K.box(30,2.6,26,'#d8d2c4',2,-.2,0);K.box(16,15,16,w,3,8.5,0);
  for(const[fx,fz]of[[1,0],[-1,0],[0,1],[0,-1]])for(let i=-1;i<=1;i++){const t=i*4.8;K.box(fx?.3:2.6,8.5,fx?2.6:.3,dk,3+fx*8.05+(fx?0:t),8.6,fz*8.05+(fz?0:t));K.box(fx?.34:.3,8.5,fx?.3:.34,w,3+fx*8.1+(fx?0:t),8.6,fz*8.1+(fz?0:t))}
  for(const[dx,dz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){K.box(2.6,18.5,2.6,w,3+dx*7.3,9.2,dz*7.3);K.lathe([[1.7,0],[1.3,1.2],[.5,2.4],[.05,4]],dc,3+dx*7.3,18.4,dz*7.3,8)}
  K.box(17.2,1,17.2,tr,3,16.4,0);K.cyl(7.6,7.9,2.6,w,3,18,0,16);for(let i=0;i<16;i++){const a=i/16*TAU;K.box(.9,1.5,.3,dk,3+Math.cos(a)*7.8,18.1,Math.sin(a)*7.8,-a-Math.PI/2)}
  domeL(K,7.5,dc,3,19.3,0,.95);K.cone(.5,3,'#d9b54a',3,27.3,0,5);
  K.box(8,11,22,w,-9,6.5,0);K.box(8.5,.8,22.5,tr,-9,12.2,0);for(let r=0;r<2;r++)for(let i=-2;i<=2;i++){K.box(.3,3,1.6,dk,-13.05,4+r*4.6,i*4);for(const sz of[-1,1])if(Math.abs(i)<2)K.box(1.6,3,.3,dk,-9+i*2.6,4+r*4.6,sz*11.05)}
  minaret(K,-5.5,11.6,36,.8,w,2);minaret(K,-5.5,-11.6,36,.8,w,2);return 40}
// Galata Kulesi: taş gövde, çıkmalı kat, kemerli pencereler, seyir balkonu, kurşun külah
function galata(K){const st='#cbbd9f',dk='#3a3530';
  K.lathe([[8.6,0],[8.3,3],[7.9,30],[8.5,31.5],[9,33],[9,34],[7.5,34.2],[7.4,41.5],[8.7,42],[8.7,42.6],[6.9,42.8],[6.8,49],[8,49.6]],st,0,0,0,14);
  for(let i=0;i<14;i++){const a=i/14*TAU,c=Math.cos(a),sn=Math.sin(a),ry=-a-Math.PI/2;if(i%2===0)for(const y of[9,17,25])K.box(.9,2.8,.4,dk,c*8.1,y,sn*8.1,ry);
    K.box(1.6,3.2,.4,dk,c*7.5,37.6,sn*7.5,ry);K.box(1.4,2.8,.4,dk,c*6.9,45.6,sn*6.9,ry);K.box(.22,1.5,.22,'#2b2b2b',c*8.5,43.3,sn*8.5)}
  K.lathe([[8.5,43.9],[8.5,44.2]],'#2b2b2b',0,0,0,14);
  K.lathe([[8,0],[6.3,3],[3.5,9],[1.3,15],[.05,20]],'#4f5b66',0,49.6,0,14);K.cone(.6,4.5,'#d9b54a',0,71,0,5);return 76}
// Çamlıca Kulesi: ince gövde, eliptik seyir katları, uzun anten
function camlicaTower(K){const w='#f2f3f1',gl='#2a4152';
  K.box(28,6,28,'#dfe1df',0,3,0);
  K.lathe([[6.5,6],[4.4,14],[3.4,30],[3.2,58],[4.6,62],[7.6,68],[8.8,76],[8.6,84],[7,91],[4.6,96],[3.4,100],[3.2,108],[4.4,111],[5.2,116],[4.6,121],[3,125],[1.6,128],[.9,150],[.4,168],[.05,172]],w,0,0,0,16);
  for(const[y,r]of[[70,8.1],[74,8.75],[78,8.9],[82,8.85],[86,8.35],[113.5,5.15],[117.5,5.15]])K.lathe([[r,y],[r+.05,y+1.7]],gl,0,0,0,16);
  K.box(1.2,2,1.2,'#e2473b',0,172,0);return 176}
// saray: rıhtım, pencereli iki-üç kat, kornişler, sütunlu ve alınlıklı orta bölüm, uç köşkleri
function palace(K,o){const n=o.len,wh=o.col||'#efeae0',tr='#cfc7b6',rf='#8a8f96',dk='#3b4652',fl=o.floors||2,fh=5,H=fl*fh+1.5,D=14;let top=H+10;
  const qe=o.ext?o.ext+3:9;K.box(11,2.6,n+qe*2,'#d8d2c4',12.5,-.2,0);for(let z=-n/2-qe+1;z<=n/2+qe-1;z+=4)K.box(.5,1.5,.5,'#f4f1ea',17.4,1.8,z);K.box(.3,.3,n+qe*2-2,'#f4f1ea',17.4,2.5,0);
  const block=(len,z,h,d)=>{K.box(d,h,len,wh,0,h/2-.5,z);K.box(d+.9,.8,len+.9,tr,0,h-.4,z);const nf=Math.floor((h-1)/fh),cnt=Math.max(2,Math.round(len/3.4));
    for(let f=0;f<nf;f++){for(let i=0;i<cnt;i++){const zz=z-len/2+(i+.5)*len/cnt;for(const sx of[-1,1])K.box(.3,3,1.5,dk,sx*(d/2+.05),2.7+f*fh,zz)}if(f)K.box(d+.4,.35,len+.4,tr,0,f*fh-.1,z)}};
  block(n,0,H,D);const cl=n*.2;block(cl,0,H+5.5,D+5);
  for(let i=0;i<=5;i++)K.box(1,H+3,1,'#f7f4ee',(D+5)/2+.7,(H+3)/2-.5,-cl/2+i*cl/5);K.box(2.4,.9,cl+1.4,tr,(D+5)/2+.7,H+2.9,0);
  K.prism(D+6,3.2,cl+1,rf,0,H+5,0);
  for(const sg of[-1,1]){block(n*.1,sg*n*.45,H+2.5,D+3);K.prism(D+4,2.6,n*.1+1,rf,0,H+2,sg*n*.45)}
  if(o.roof!==0)for(const sg of[-1,1])K.prism(D+1,2.6,n*.3,rf,0,H-.5,sg*n*.25);
  else for(const sg of[-1,1])for(let z=sg*n*.12;Math.abs(z)<n*.39;z+=sg*2)K.box(.4,1,.4,'#f7f4ee',D/2,H+.1,z);
  if(o.clock){const z=(o.cs||-1)*(n/2+(o.ext||18)),x=3;let y=0;for(const[w2,h2]of[[5.6,9],[4.6,8],[3.8,7],[3,6]]){K.box(w2,h2,w2,'#e9e1d2',x,y+h2/2,z);K.box(w2+.8,.7,w2+.8,tr,x,y+h2,z);y+=h2}
    for(const[fx,fz]of[[1,0],[-1,0],[0,1],[0,-1]])K.box(fx?.3:1.8,1.8,fx?1.8:.3,'#f7f4ee',x+fx*1.95,21,z+fz*1.95);K.lathe([[2,0],[1.4,1.6],[.4,3],[.05,5.5]],rf,x,y,z,8);top=Math.max(top,38)}
  if(o.gate){const z=n/2+(o.ext||16),x=4;for(const sz of[-1,1]){K.box(4,13,3.4,'#ece5d6',x,6,z+sz*4.6);K.lathe([[1.6,0],[1,1.6],[.05,3.4]],rf,x,12.5,z+sz*4.6,8)}K.box(4.4,4.5,12.6,'#ece5d6',x,12.3,z);K.prism(12.6,2.6,4.6,'#ece5d6',x,14.5,z,Math.PI/2);K.box(.4,7.5,5.4,dk,x+2,4.6,z)}
  if(o.kiosk)for(const sz of[-1,1]){K.cyl(3.2,3.2,4.6,'#f4f1ea',14,3.3,sz*(n/2+5),8);K.lathe([[4.4,0],[3.2,1],[1.2,2.8],[.05,4.6]],rf,14,5.6,sz*(n/2+5),8)}
  return top}
// Haydarpaşa Garı: U planlı kumtaşı yapı, dik arduvaz çatı, köşe kuleleri, rıhtım merdiveni
function station(K){const c='#cdb083',c2='#b2925f',d='#4b5058',dk='#3a3f48';
  K.box(13,2.6,86,'#d8d2c4',14,-.2,0);for(let i=0;i<4;i++)K.box(3,.6,24,'#c9c2b2',20+i*1.6,1-i*.55,0);
  K.box(15,17,64,c,0,8,0);for(const sg of[-1,1])K.box(30,17,14,c,-18,8,sg*25);
  for(const y of[5.4,10.8])K.box(15.6,.8,64.6,c2,0,y,0);K.box(16.4,1,65.2,c2,0,16.6,0);
  for(let f=0;f<3;f++)for(let i=0;i<16;i++){const z=-30+i*4;K.box(.3,f===2?2.4:3.1,1.7,dk,7.55,3+f*5.3,z);if(i<7)for(const sg of[-1,1])K.box(1.7,f===2?2.4:3.1,.3,dk,-30+i*4,3+f*5.3,sg*32.05)}
  K.prism(16,7.5,64,d,0,17,0);for(const sg of[-1,1])K.prism(15,7.5,30,d,-18,17,sg*25,Math.PI/2);
  K.box(2.4,10,12,c,7.4,19.5,0);K.prism(12,3.4,2.4,c,7.4,24.5,0,Math.PI/2);K.box(.3,2.4,2.4,'#f4f1ea',8.75,21.5,0);
  for(const sg of[-1,1]){K.cyl(4.1,4.1,26,c,7.5,11.5,sg*32,10);K.cyl(4.4,4.4,.8,c2,7.5,17,sg*32,10);K.cyl(4.5,4.5,.9,c2,7.5,24,sg*32,10);K.lathe([[4.7,0],[4.2,2],[2.4,8],[.05,15]],d,7.5,24.4,sg*32,10);
    for(let i=0;i<5;i++){const a=-1+i*.5;K.box(.3,2.6,1.1,dk,7.5+Math.cos(a)*4.12,20,sg*32+Math.sin(a)*4.12,-a)}}
  return 44}
// Topkapı Sarayı: sur ve kuleler, Adalet Kulesi, kubbeli Divan ve Harem, bacalı mutfaklar, Bağdat Köşkü
function topkapi(K){const wh='#ece6d8',st='#cdbfa6',rf='#8a8f96',sl='#56636f',dk='#3b4652';
  K.box(2.2,8,76,st,26,2,0);for(let z=-36;z<=36;z+=3)K.box(2.4,1.3,1.5,st,26,6.6,z);for(const z of[-38,-12,14,38]){K.box(6.5,12,6.5,st,26,4,z);K.lathe([[4.9,0],[3.4,2],[.05,6.5]],sl,26,10,z,4)}
  K.box(6.6,25,6.6,wh,0,11.5,0);for(const y of[8,15])for(const[fx,fz]of[[1,0],[0,1],[-1,0],[0,-1]])K.box(fx?.3:1.2,2.6,fx?1.2:.3,dk,fx*3.35,y,fz*3.35);
  K.box(7.8,1,7.8,'#b9a98f',0,24.2,0);for(const[dx,dz]of[[1,1],[1,-1],[-1,1],[-1,-1]])K.box(.8,5.4,.8,wh,dx*2.7,27.4,dz*2.7);K.box(4,5.4,4,'#3b4652',0,27.4,0);K.box(7.2,1,7.2,'#b9a98f',0,30.4,0);K.lathe([[4.6,0],[3.1,4],[1.2,11],[.05,18]],sl,0,30.9,0,8);
  K.box(28,6.5,10,wh,-4,2.5,11);for(let i=0;i<4;i++)domeL(K,3.1,rf,-14+i*6.6,5.8,11,.8);for(let i=0;i<7;i++)K.box(.8,4.6,.8,'#f7f4ee',-16+i*4,2.4,16.6);K.box(29,.8,2.6,'#b9a98f',-4,5,16.4);
  K.box(13,7.5,32,wh,-19,3,-13);for(let i=0;i<4;i++)for(let j=0;j<2;j++)domeL(K,2.7,rf,-22+j*6,6.8,-25+i*7.4,.8);K.box(5,11,5,wh,-12,5,-27);K.lathe([[3.6,0],[2.4,1.6],[.05,5]],sl,-12,10.5,-27,8);
  K.box(8.5,6.5,48,wh,13,2.5,-4);for(let i=0;i<8;i++){const z=-25+i*6;domeL(K,2.5,rf,11.4,5.8,z,.9);K.cyl(.7,1,6.5,rf,14.8,8.4,z,6);K.cone(1.05,1.7,sl,14.8,12.5,z,6)}
  K.cyl(5.2,5.2,6.5,wh,17,3,29,8);K.cyl(6.8,6.8,.6,'#b9a98f',17,6.4,29,8);domeL(K,4.7,rf,17,6.7,29,.85);for(let i=0;i<8;i++){const a=i/8*TAU;K.box(.6,5.4,.6,'#f7f4ee',17+Math.cos(a)*6.3,3.4,29+Math.sin(a)*6.3)}
  return 54}
// hisarlar: mazgallı burçlar, yamacı izleyen surlar
function hisar(K,G,big){const st='#c4b79c',st2='#a99b80',sl='#56636f';let top=0;
  const tower=(lx,lz,r,h,cap)=>{const gy=G(lx,lz),t=gy+h;K.cyl(r,r*1.08,h+14,st,lx,t-(h+14)/2,lz,12);K.cyl(r*1.12,r*1.12,1.2,st2,lx,t-.2,lz,12);
    const n=Math.max(8,Math.round(r*2));for(let i=0;i<n;i++){const a=i/n*TAU;K.box(r*.4,1.9,.9,st,lx+Math.cos(a)*r*1.04,t+1.2,lz+Math.sin(a)*r*1.04,-a-Math.PI/2)}
    for(const f of[.38,.68])for(let i=0;i<5;i++){const a=i/5*TAU+f*3;K.box(.7,2.2,.4,'#3a3530',lx+Math.cos(a)*r*1.04,gy+h*f,lz+Math.sin(a)*r*1.04,-a-Math.PI/2)}
    if(cap){K.cyl(r*.6,r*.64,h*.14,st,lx,t+h*.07,lz,12);K.lathe([[r*.8,0],[r*.5,h*.09],[.05,h*.28]],sl,lx,t+h*.14,lz,12)}top=Math.max(top,t+h*.45)};
  const wall=(a,b,wh)=>{const N=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/8));for(let i=0;i<N;i++){const x0=lerp(a[0],b[0],i/N),z0=lerp(a[1],b[1],i/N),x1=lerp(a[0],b[0],(i+1)/N),z1=lerp(a[1],b[1],(i+1)/N),mx=(x0+x1)/2,mz=(z0+z1)/2,dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),gy=G(mx,mz),ry=-Math.atan2(dz,dx);
      K.box(len+.8,wh+12,2.4,st,mx,gy+wh-(wh+12)/2,mz,ry);for(const f of[-.3,.1])K.box(len*.24,1.5,2.6,st,mx+dx*f,gy+wh+.7,mz+dz*f,ry)}};
  if(big){const T=[[16,0,7.6,24],[-24,-32,7.8,31],[-24,32,7.6,28]];for(const q of T)tower(q[0],q[1],q[2],q[3],1);
    for(const[i,j]of[[0,1],[1,2],[2,0]]){const a=T[i],b=T[j];wall(a,b,11);tower((a[0]+b[0])/2,(a[1]+b[1])/2,3.2,15,0);tower(lerp(a[0],b[0],.25),lerp(a[1],b[1],.25),2.4,13,0)}
    wall([24,-22],[24,22],5);for(const z of[-22,22])tower(24,z,2.6,8,0);minaret(K,-4,6,20,.7,'#e9e2d2',1,G(-4,6));}
  else{const g0=G(-2,0);K.box(10,24,10,st,-2,g0+10,0);K.box(11.4,1.4,11.4,st2,-2,g0+22,0);for(let i=0;i<4;i++)for(let k=-1;k<=1;k++){const a=i*Math.PI/2;K.box(2,1.8,1,st,-2+Math.cos(a)*5.3-Math.sin(a)*k*3.6,g0+23.5,Math.sin(a)*5.3+Math.cos(a)*k*3.6,-a-Math.PI/2)}
    const T=[[10,-12,3.6,12],[10,12,3.6,12],[-12,-12,3.2,11],[-12,12,3.2,11]];for(const q of T)tower(q[0],q[1],q[2],q[3],0);for(const[i,j]of[[0,1],[1,3],[3,2],[2,0]])wall(T[i],T[j],7);top=Math.max(top,g0+30)}
  return top}
function buildLandmarks(){
  for(const L of LM){const g=grad(L.x,L.z),phi=Math.atan2(-g.z,-g.x),cx=Math.cos(phi),sx=Math.sin(phi),o=L.o,K=Kit(); // yerel +x denize bakar
    const W=(lx,lz)=>[L.x+lx*cx-lz*sx,L.z+lx*sx+lz*cx],rr=Math.max(L.r*.5,10);
    let base=1e9;for(const [a,b] of [[0,0],[rr,0],[-rr,0],[0,rr],[0,-rr]]){const [wx,wz]=W(a,b);base=Math.min(base,hgt(wx,wz))}base=Math.max(base,.4)-1;
    const G=(lx,lz)=>{const [wx,wz]=W(lx,lz);return Math.max(hgt(wx,wz),.4)-base}; // o noktadaki zemin (yapıya göre)
    let top=30;
    if(L.k==='mosque')top=o.kind==='aya'?ayasofya(K):o.kind==='ortakoy'?ortakoy(K):mosque(K,o);
    else if(L.k==='galata')top=galata(K);
    else if(L.k==='spire')top=camlicaTower(K);
    else if(L.k==='palace')top=palace(K,o);
    else if(L.k==='station')top=station(K);
    else if(L.k==='port'){K.box(16,8,124,'#d7d9da',0,3,0);K.box(16.3,2.6,120,'#2a4152',0,3.6,0);K.box(19,.9,126,'#f1f1ee',0,7.4,0);K.box(10,2.4,132,'#c9c5bb',11,-.3,0);for(let z=-56;z<=56;z+=8)K.box(.5,7,.5,'#f1f1ee',8.6,3.5,z);top=14}
    else if(L.k==='topkapi')top=topkapi(K);
    else if(L.k==='hisar')top=hisar(K,G,o.big);
    const m=K.mesh();m.position.set(L.x,base,L.z);m.rotation.y=-phi;scene.add(m);L.top=base+top}
  lmLabels()}
function lmLabels(){for(const l of LMLAB)scene.remove(l);LMLAB=LM.map(L=>{const lb=label(L2(L.n),'lm');lb.position.set(L.x,L.top+5,L.z);lb.visible=false;scene.add(lb);return lb})}
function lmStep(){for(let i=0;i<LM.length;i++){const L=LM[i],d=Math.hypot(L.x-cam3.x,L.z-cam3.z),lb=LMLAB[i];lb.visible=d<400;if(lb.visible)lb.material.opacity=clamp((400-d)/120,0,1)*.9}}

function buildKizKulesi(){const K=Kit(),w='#f1ebde',dc='#6f7a84',dk='#3b4652';
  K.cyl(13,17,5,'#8d8577',0,-1.6,0,10);K.cyl(11.5,12.5,1.6,'#b9b2a3',0,1.3,0,10);K.box(9,1,3.4,'#8a6a48',-14,1.2,0); // kayalık, rıhtım, küçük iskele
  K.box(15,6.5,12,w,-1,5.2,0);K.box(15.8,.7,12.8,'#d8cfbd',-1,8.6,0);K.prism(13,2.8,15,'#a45a3c',-1,8.9,0,Math.PI/2);
  for(let i=-2;i<=2;i++)for(const sz of[-1,1])K.box(1.3,2.6,.3,dk,-1+i*2.8,5.4,sz*6.05);for(const z of[-3,0,3])K.box(.3,2.6,1.3,dk,-8.55,5.4,z);
  K.box(6.4,17,6.4,w,3,13.5,0);for(const[fx,fz]of[[1,0],[-1,0],[0,1],[0,-1]])for(const y of[13,18.5])K.box(fx?.3:1.4,2.6,fx?1.4:.3,dk,3+fx*3.25,y,fz*3.25);
  K.box(8.6,.7,8.6,'#d8cfbd',3,22.2,0);for(let i=0;i<12;i++){const a=i/12*TAU;K.box(.2,1.3,.2,'#2b2b2b',3+Math.cos(a)*4.1,23.2,Math.sin(a)*4.1)}K.lathe([[4.1,23.8],[4.1,24]],'#2b2b2b',3,0,0,12);
  K.cyl(2.6,2.8,4.2,w,3,24.6,0,8);for(let i=0;i<8;i++){const a=i/8*TAU;K.box(.9,2.2,.3,dk,3+Math.cos(a)*2.72,24.8,Math.sin(a)*2.72,-a-Math.PI/2)}
  K.lathe([[3.5,0],[3.2,1],[1.9,2.6],[1.2,4.4],[.5,5.4],[.12,9.5]],dc,3,26.7,0,10);
  const m=K.mesh();m.position.set(KIZ.x,0,KIZ.z);scene.add(m);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.7),new THREE.MeshBasicMaterial({color:'#e30a17',side:THREE.DoubleSide}));flag.position.set(KIZ.x+4.4,36.6,KIZ.z);scene.add(flag);
}

function label(text,kind){ // kind: 'pier' beyaz iskele tabelası, 'lm' küçük ve soluk yapı adı
  const pier=kind==='pier',lm=kind==='lm',c=document.createElement('canvas'),x=c.getContext('2d'),f=(lm?'600 30px ':'700 34px ')+'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';x.font=f;
  const w=Math.ceil(x.measureText(text).width)+(pier?54:40);c.width=w;c.height=56;x.font=f;x.textBaseline='middle';x.textAlign='center';
  if(pier){x.fillStyle='#ffffff';x.beginPath();x.roundRect(0,0,w,56,13);x.fill();x.save();x.clip();x.fillStyle='#d22630';x.fillRect(0,0,13,56);x.restore();x.fillStyle='#14283c';x.fillText(text,w/2+6,30)}
  else{x.fillStyle=lm?'rgba(14,26,38,.5)':'rgba(14,26,38,.72)';x.beginPath();x.roundRect(0,0,w,56,28);x.fill();x.fillStyle=lm?'rgba(255,255,255,.92)':'#fff';x.fillText(text,w/2,30)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));const sh=lm?5:7;s.scale.set(w/56*sh,sh,1);s.layers.set(1);return s}

const PAL=[{fog:'#cfe3ee',hor:'#cfe6f2',top:'#3f86d0',sun:'#fff6dc',deep:'#155a78',shal:'#3aa3b0',li:'#fff2d6',lk:2.6,hk:1.7,ak:.6,lum:1},
  {fog:'#d9b89c',hor:'#f4c08e',top:'#4c6fa5',sun:'#ffd6a0',deep:'#174f66',shal:'#3c96a0',li:'#ffc890',lk:2.4,hk:1.6,ak:.55,lum:.95},
  {fog:'#16222f',hor:'#22344a',top:'#070d18',sun:'#cfdcf2',deep:'#08202f',shal:'#123a4f',li:'#8fa8d6',lk:.7,hk:.6,ak:.32,lum:.35}]
  .map(q=>{for(const k of['fog','hor','top','sun','deep','shal','li'])q[k]=new THREE.Color(q[k]);return q});
const DIRS={day:new THREE.Vector3(-.35,.8,.45).normalize(),set:new THREE.Vector3(-.82,.2,.5).normalize(),sink:new THREE.Vector3(-.85,-.14,.5).normalize(),moon:new THREE.Vector3(.45,.6,.4).normalize(),
  setE:new THREE.Vector3(.82,.2,.5).normalize(),sinkE:new THREE.Vector3(.85,-.14,.5).normalize()};
// 320 sn'lik gün: gündüz → gün batımı → gece → şafak. 0 = gündüz, 0.5 = gün batımı, 1 = gece
/* ---------- hava görselleri: yağmur, rüzgâr çizgileri, şimşek ---------- */
const WFX={ct:0,storm:0,wind:0,flash:0,next:5,rain:null,gust:null};
function buildWeatherFx(){
  const mk=(n,col)=>{const pos=new Float32Array(n*6),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:0,depthWrite:false,fog:false}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;m.layers.set(1);scene.add(m);
    return{n,pos,g,m,p:Array.from({length:n},()=>({x:(Math.random()-.5)*200,y:Math.random()*80,z:(Math.random()-.5)*200,s:.7+Math.random()*.6}))}};
  WFX.rain=mk(TOUCH?500:900,'#cfdfee');
  {const n=64,pos=new Float32Array(n*24),idx=[];for(let i=0;i<n;i++){const o=i*8;idx.push(o,o+1,o+2,o+1,o+3,o+2,o+4,o+5,o+6,o+5,o+7,o+6)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);
    const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,fog:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;m.layers.set(1);scene.add(m);
    WFX.gust={n,pos,g,m,p:Array.from({length:n},()=>({x:(Math.random()-.5)*200,y:Math.random()*80,z:(Math.random()-.5)*200,s:.7+Math.random()*.6}))}}}
function weatherFx(dt){
  const storm=WX.kind==='storm'?WX.k:0,wind=(WX.kind==='wind'||WX.kind==='storm')?WX.k:0;WFX.storm+=(storm-WFX.storm)*Math.min(1,dt*1.2);WFX.wind+=(wind-WFX.wind)*Math.min(1,dt*1.2);
  WFX.ct+=dt*(1+WFX.wind*5+WFX.storm*4); // rüzgârda bulutlar hızlanır
  const wl=Math.hypot(WX.wx,WX.wy)||1,wx=WX.wx/wl,wz=WX.wy/wl;
  // yağmur (fırtınada): kameranın çevresinde, rüzgârla eğik düşer
  const R=WFX.rain;R.m.visible=WFX.storm>.03;if(R.m.visible){R.m.material.opacity=.62*WFX.storm;const vx=wx*45*WFX.wind,vz=wz*45*WFX.wind,vy=-150;
    for(let i=0;i<R.n;i++){const p=R.p[i];p.x+=vx*dt*p.s;p.z+=vz*dt*p.s;p.y+=vy*dt*p.s;if(p.y<0){p.y+=80;p.x=(Math.random()-.5)*200;p.z=(Math.random()-.5)*200}
      if(p.x>100)p.x-=200;else if(p.x<-100)p.x+=200;if(p.z>100)p.z-=200;else if(p.z<-100)p.z+=200;
      const x=cam3.x+p.x,z=cam3.z+p.z,o=i*6,L=.028;R.pos[o]=x;R.pos[o+1]=p.y;R.pos[o+2]=z;R.pos[o+3]=x-vx*L;R.pos[o+4]=p.y-vy*L;R.pos[o+5]=z-vz*L}
    R.g.attributes.position.needsUpdate=true}
  // rüzgâr çizgileri: suyun hemen üstünde rüzgâr yönünde akan beyaz çizgiler
  const Gs=WFX.gust;Gs.m.visible=WFX.wind>.05;if(Gs.m.visible){Gs.m.material.opacity=.5*WFX.wind;const sp=95,hw=.17;
    for(let i=0;i<Gs.n;i++){const p=Gs.p[i];p.x+=wx*sp*dt*p.s;p.z+=wz*sp*dt*p.s;if(p.x>100)p.x-=200;else if(p.x<-100)p.x+=200;if(p.z>100)p.z-=200;else if(p.z<-100)p.z+=200;
      const x=cam3.x+p.x*1.6,z=cam3.z+p.z*1.6,y=1.2+(p.y%9),o=i*24,L=14+p.s*10,ex=x-wx*L,ez=z-wz*L,P=Gs.pos,px=-wz*hw,pz=wx*hw;
      P[o]=x+px;P[o+1]=y;P[o+2]=z+pz;P[o+3]=x-px;P[o+4]=y;P[o+5]=z-pz;P[o+6]=ex+px;P[o+7]=y;P[o+8]=ez+pz;P[o+9]=ex-px;P[o+10]=y;P[o+11]=ez-pz;
      P[o+12]=x;P[o+13]=y+hw;P[o+14]=z;P[o+15]=x;P[o+16]=y-hw;P[o+17]=z;P[o+18]=ex;P[o+19]=y+hw;P[o+20]=ez;P[o+21]=ex;P[o+22]=y-hw;P[o+23]=ez}
    Gs.g.attributes.position.needsUpdate=true}
  // şimşek: fırtınada ara ara gökyüzü ve ortam parlar
  WFX.flash=Math.max(0,WFX.flash-dt*3.5);if(WFX.storm>.5){WFX.next-=dt;if(WFX.next<=0){WFX.flash=1;WFX.next=WFX.flash2?5+Math.random()*7:.18;WFX.flash2=!WFX.flash2}}
  if(WFX.flash>0&&AMBL)AMBL.intensity+=WFX.flash*2.2;
  // fırtınada gök, sis ve su kararır
  if(WFX.storm>.01){const d=1-.5*WFX.storm,U=sky.material.uniforms,Wu=WMAT.uniforms;for(const c of[scene.fog.color,U.uHor.value,U.uTop.value,U.uFogC.value,Wu.uHor.value,Wu.uTop.value,Wu.uFog.value,Wu.uDeep.value,Wu.uShal.value])c.multiplyScalar(d)}}
let HEMI=null,AMBL=null;
function atmos(dt){if(!HEMI){HEMI=scene.children.find(o=>o.isHemisphereLight);AMBL=scene.children.find(o=>o.isAmbientLight)}
  const f=getDayFactor(),dawn=(time%320)>=295,i=f<.5?0:1,t=f<.5?f*2:(f-.5)*2,A=PAL[i],B=PAL[i+1],U=sky.material.uniforms,Wu=WMAT.uniforms,
    mix=(k,c)=>c.copy(A[k]).lerp(B[k],t),num=k=>lerp(A[k],B[k],t),fk=fogOn3(),wk=windOn(),storm=WX.kind==='storm'?WX.k:0;
  mix('hor',U.uHor.value);mix('top',U.uTop.value);mix('sun',U.uSun.value);mix('deep',Wu.uDeep.value);mix('shal',Wu.uShal.value);mix('fog',scene.fog.color);
  if(fk>0){U.uHor.value.lerp(scene.fog.color,fk*.6);U.uTop.value.lerp(scene.fog.color,fk*.45)}
  Wu.uHor.value.copy(U.uHor.value);Wu.uTop.value.copy(U.uTop.value);Wu.uSunC.value.copy(U.uSun.value);Wu.uFog.value.copy(scene.fog.color);U.uFogC.value.copy(scene.fog.color);
  // güneş batar, ay doğar; şafakta güneş doğudan çıkar
  let sk=1;const S=dawn?DIRS.setE:DIRS.set,K=dawn?DIRS.sinkE:DIRS.sink;
  if(f<=.5)SUN.copy(DIRS.day).lerp(S,t);else if(f<.75){const q=(f-.5)*4;SUN.copy(S).lerp(K,q);sk=1-q}else{SUN.copy(DIRS.moon);sk=(f-.75)*4*.7}
  SUN.normalize();sunL.position.copy(SUN).multiplyScalar(100);mix('li',sunL.color);sunL.intensity=num('lk')*clamp(SUN.y*6+.4,.2,1)*(1-fk*.45)*(1-storm*.3);
  HEMI.intensity=num('hk')*(1-storm*.25);AMBL.intensity=num('ak');
  const dens=lerp(.00085,.0036,fk);scene.fog.density=dens;Wu.uFogD.value=dens;U.uFogMix.value=fk*.9;U.uSunK.value=sk*(1-fk*.85);U.uNight.value=clamp((f-.6)/.3,0,1)*(1-fk);
  WAMP+=((1+wk*1.25)-WAMP)*Math.min(1,dt*.8);Wu.uAmp.value=WAMP;Wu.uWind.value=clamp(wk,0,1);Wu.uSunK.value=U.uSunK.value;Wu.uLum.value=num('lum')*(1-storm*.2);
  if(NLIGHT){const o=clamp((f-.42)/.3,0,1)*.95;NLIGHT.visible=o>.01;NLIGHT.material.opacity=o}}

/* kavisli gemi gövdesi: pruvaya yükselen borda, öne yatık KAPALI pruva, yukarı açılan bordalar, yuvarlak kıç.
   bands: [alt, üst, renk, sıra] — alt/üst, o noktadaki borda yüksekliğine (yt) göre fonksiyon */
function shipHull(add,L,W,o,bands,deckCol){const hl=L/2,hw=W/2,dk=o.dk,dr=o.draft||1.4,b0=o.b0==null?.3:o.b0,st=o.stem==null?.8:o.stem,pw=o.pw||1.7,s0=o.s0==null?.8:o.s0,fl=o.flare||.95;
  const yTop=u=>u>.15?dk+o.rise*Math.pow((u-.15)/.85,2.1):u<-.6?dk+(o.srise||0)*Math.pow((-.6-u)/.4,2):dk;
  const plan=(u,b,tip,f)=>{if(u>b){const t=clamp((u-b)/(tip-b),0,1);return hw*f*Math.max(0,1-Math.pow(t,pw))}if(u<-s0){const t=clamp((-s0-u)/(1-s0),0,1);return hw*f*Math.sqrt(Math.max(0,1-t*t))}return hw*f};
  const wd=u=>plan(u,b0,1,1),wl=u=>plan(u,b0-.14,st,fl);
  const yBot=u=>u>st?-dr+clamp((u-st)/(1-st),0,1)*(yTop(1)+dr)*.93:-dr; // pruva bodoslaması: su hattından güverteye yükselir
  // genişlik: bodoslamada (alt kenar) sıfır — iki borda önde birleşir, burun kapalı
  const wAt=(u,y)=>{const yt=yTop(u),yb=Math.max(yBot(u),0);if(y>=yb){const f=clamp((y-yb)/Math.max(.01,yt-yb),0,1);return wl(u)+(wd(u)-wl(u))*Math.pow(f,.7)}return wl(u)*(1-.25*Math.pow(clamp(-y/dr,0,1),2))};
  const NS=o.ns||64;
  for(const[lo,hi,col,R]of bands){const pos=[],idx=[];
    for(let i=0;i<=NS;i++){const u=-1+2*i/NS,x=u*hl,yb=yBot(u),yt=yTop(u),l=lo(yt),h=hi(yt);
      for(let r=0;r<=R;r++){const y=clamp(l+(h-l)*r/R,yb,yt),w=wAt(u,y);pos.push(x,y,w,x,y,-w)}}
    const row=(R+1)*2;for(let i=0;i<NS;i++)for(let r=0;r<R;r++){const a2=i*row+r*2,b2=a2+2,c2=a2+row,d2=c2+2;idx.push(a2,c2,b2,b2,c2,d2,a2+1,b2+1,c2+1,b2+1,d2+1,c2+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);add(g,col)}
  {const pos=[],idx=[];for(let i=0;i<=NS;i++){const u=-1+2*i/NS,yt=yTop(u)-(o.deckDrop||.12),w=wAt(u,yt)*.98;pos.push(u*hl,yt,w,u*hl,yt,-w)}
   for(let i=0;i<NS;i++){const a2=i*2;idx.push(a2,a2+1,a2+2,a2+1,a2+3,a2+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);add(g,deckCol||'#c9c4b6')}
  return{yTop,wAt,hl,hw}}
function hullGeo(L,W,h,y,bow,stern){const s=new THREE.Shape(),hl=L/2,hw=W/2,b=L*bow,t=L*stern;
  s.moveTo(-hl+t,-hw);s.lineTo(hl-b,-hw);s.quadraticCurveTo(hl-b*.3,-hw*.75,hl,0);s.quadraticCurveTo(hl-b*.3,hw*.75,hl-b,hw);s.lineTo(-hl+t,hw);
  if(t>0){s.quadraticCurveTo(-hl+t*.3,hw*.75,-hl,0);s.quadraticCurveTo(-hl+t*.3,-hw*.75,-hl+t,-hw)}else s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:5});g.rotateX(Math.PI/2);g.translate(0,y+h,0);return g}
const SM={};const sm=c=>SM[c]||(SM[c]=lam(c));let NLM=null;
function mkShip(n){const K=Kit(),L=n.len,W=n.wid;
  const add=(geo,c,x=0,y=0,z=0)=>K.add(geo,c,x,y,z);
  const box=(w,h,d,c,x,y,z=0)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z);
  if(n.type==='ferry'){ // Şehir Hatları vapuru (ŞH-Sarıyer / ŞH-Kadıköy tipi), pruva +x
    const hl=L/2,hw=W/2,WH='#fbfbf8',BK='#1c2226',YL='#f2b705',GL='#26343f',OR='#f26b21';
    const HU=shipHull(add,L,W,{dk:4.4,rise:2.9,srise:.5,b0:.3,stem:.8},[[()=>-1.6,()=>.55,BK,3],[()=>.55,yt=>yt-.6,WH,5],[yt=>yt-.6,yt=>yt-.32,YL,1],[yt=>yt-.32,yt=>yt,WH,1]]),yTop=HU.yTop,wAt=HU.wAt;
    // pruva güvertesinde korkuluk ve ırgat
    for(const sd of[-1,1])for(let u=.34;u<.9;u+=.07){const y=yTop(u),w=wAt(u,y)*.93;box(.14,1.1,.14,'#e9ebeb',u*hl,y+.5,sd*w)}
    box(1.6,.8,1.6,'#8d9296',hl*.72,yTop(.72)+.4,0);
    // çapa plakaları (eşkenar dörtgen), pruva bordasına yaslı
    {const u=.84,y=4.1,x=u*hl,w=wAt(u,y),sl=Math.atan2(wAt(u-.02,y)-wAt(u+.02,y),.04*hl);
     for(const sd of[-1,1]){const g=new THREE.BoxGeometry(1.5,1.5,.14);g.rotateZ(Math.PI/4);g.rotateY(sd*sl);add(g,'#2b3238',x,y,sd*(w+.05))}}
    // alt güverte pencereleri: bordanın üstünde tek tek
    for(let x=-L*.36;x<L*.22;x+=2.3){const u=x/hl,w=wAt(u,2.35)+.05;for(const sd of[-1,1])box(1.6,1.05,.12,GL,x,2.35,sd*w)}
    const yT=yTop;
    // ana güverte salonu
    box(L*.64,3.3,W*.88,WH,-L*.08,5.85);box(L*.64,1.25,W*.89,GL,-L*.08,6.1);for(let x=-L*.39;x<L*.24;x+=2.6)box(.35,1.3,W*.9,WH,x,6.1);
    box(L*.66,.35,W*.92,WH,-L*.08,7.6);
    // köprü katı (öne yakın) ve köprü camları
    box(L*.3,2.6,W*.8,WH,L*.05,8.9);box(.5,1.1,W*.74,GL,L*.2+.05,9.3);box(L*.28,1,W*.81,GL,L*.05,9.3);box(L*.33,.3,W*.86,WH,L*.05,10.35);
    // arka açık güverte: tente, direkler, korkuluk, turuncu can simitleri
    box(L*.34,.3,W*.88,'#eef0ee',-L*.29,10.6);for(const x of[-L*.45,-L*.29,-L*.13])for(const sd of[-1,1])box(.25,2.9,.25,WH,x,9.1,sd*W*.42);
    for(const sd of[-1,1]){box(L*.66,.12,.12,'#d9dcdc',-L*.12,8.6,sd*W*.47);for(let x=-L*.44;x<L*.18;x+=1.7)box(.55,.55,.2,OR,x,8.35,sd*W*.48)}
    // baca: sarı alt, beyaz üst (kırmızı çapa amblemi), siyah kapak
    {const fx=-L*.1;const c=(r1,r2,h,col,y)=>{const g=new THREE.CylinderGeometry(r1,r2,h,14);g.scale(1.35,1,1);add(g,col,fx,y,0)};c(1.7,1.8,2.2,YL,8.8);c(1.65,1.7,2.4,WH,11.1);c(1.68,1.68,.7,BK,12.65);
     for(const sd of[-1,1])box(.9,1.1,.12,'#c8372d',fx,11.1,sd*1.72)}
    // sarı direkler: köprü üstünde radar direği, pruvada uzun direk, aralarında tel
    {const mx=L*.02;for(const sd of[-1,1]){const g=new THREE.CylinderGeometry(.16,.22,6.5,6);g.rotateX(sd*.18);add(g,YL,mx,13.6,sd*.6)}box(.25,.25,3,YL,mx,14.8,0);box(.25,.25,4.2,YL,mx,16.4,0);box(.3,.35,2.4,'#e8e8e8',mx+.3,15.6,0)}
    {const fx=L*.37,yb=yT(.74);add(new THREE.CylinderGeometry(.14,.24,12,6),YL,fx,yb+6,0);box(.2,.2,3,YL,fx,yb+10.2,0)}
    {const ax=L*.02,ay=17,bx=L*.37,by=18.4,len=Math.hypot(bx-ax,by-ay),g=new THREE.CylinderGeometry(.05,.05,len,3);g.rotateZ(-Math.PI/2+Math.atan2(by-ay,bx-ax));add(g,'#55595c',(ax+bx)/2,(ay+by)/2,0)}
    // kıç bayrak direği ve bayrak
    add(new THREE.CylinderGeometry(.07,.07,4,4),'#dddddd',-hl+1.2,9.6,0);box(.08,1,1.5,'#e30a17',-hl+1.2,11,.75);
    if(n.fan){ // maç günü vapuru: tentede siyah-beyaz bayraklar, bordada pankart, arka güvertede taraftar
      for(let i=0;i<7;i++){const x=-L*.45+i*L*.052;for(const sd of[-1,1]){box(.12,2.4,.12,'#dddddd',x,11.9,sd*W*.42);box(1.5,.95,.08,(i+(sd>0?1:0))%2?'#16191c':'#ffffff',x+.8,12.6,sd*W*.42)}}
      for(const sd of[-1,1]){box(L*.3,1.5,.1,'#16191c',-L*.28,8.3,sd*(W*.47+.2));box(L*.3,.45,.12,'#ffffff',-L*.28,8.3,sd*(W*.47+.26))}
      for(let i=0;i<20;i++){const x=-L*.44+(i%10)*L*.031,z=(i<10?-1:1)*W*.2+((i%3)-1)*.8;box(.8,1.6,.8,['#16191c','#ffffff','#cfd3d6'][i%3],x,8.6,z);add(new THREE.SphereGeometry(.42,6,5),'#e8c4a0',x,9.75,z)}}
  }else if(n.type==='tanker'){
    shipHull(add,L,W,{dk:5.3,rise:1.6,srise:.4,draft:2.2,b0:.7,stem:.92,pw:2.4,s0:.86,flare:1,deckDrop:.05},[[()=>-2.4,()=>.5,'#7a2a22',2],[()=>.5,yt=>yt-.5,n.col,3],[yt=>yt-.5,yt=>yt,'#1f2428',1]],'#8a5a44');
    box(L*.7,.6,W*.82,'#9a6a4e',L*.05,5.5);box(L*.62,.9,1.4,'#b9bcc0',L*.05,6.2);box(L*.62,.9,1.4,'#b9bcc0',L*.05,6.2,W*.22);box(L*.62,.9,1.4,'#b9bcc0',L*.05,6.2,-W*.22);
    for(const k of[-.18,.02,.22])box(1,3,W*.7,'#b9bcc0',L*k,7);
    box(9,11,W*.8,'#fbfbf8',-L/2+9,10.8);box(9.2,1.2,W*.82,'#2a4152',-L/2+9,13.6);box(4,1.4,W*1.04,'#fbfbf8',-L/2+10,15.4);
    box(3,5,4,n.col,-L/2+4.5,16.5);add(new THREE.CylinderGeometry(.25,.25,9,5),'#dddddd',L/2-8,9.8);
  }else if(n.type==='sail'){ // yarış yelkenlisi: renkli ana yelken, beyaz flok
    add(hullGeo(L,W,1.5,-.5,.5,.08),'#fbfbf8');add(hullGeo(L*.97,W*.94,.2,.98,.5,.08),'#d9c9a3');box(L*.3,.7,W*.5,'#f1f1ee',-L*.06,1.5);box(L*.31,.25,W*.52,'#22303c',-L*.06,1.55);
    const mx=L*.07,mh=L*1.1;add(new THREE.CylinderGeometry(.09,.13,mh,6),'#dfe3e6',mx,1.2+mh/2,0);box(L*.48,.14,.14,'#dfe3e6',mx-L*.24,2.7,0);
    const tri=(p,z,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([p[0],p[1],z,p[2],p[3],z,p[4],p[5],z],3));add(g,c)};
    tri([mx-.1,2.9,mx-.1,1.1+mh,mx-L*.47,2.9],.12,n.col||'#e11d48');tri([mx+.2,1+mh*.9,L*.48,1.35,mx+.25,1.7],-.12,'#ffffff');box(.9,.6,.06,'#16191c',mx-L*.16,mh*.55,.16);
  }else if(n.type==='guard'){ // sahil güvenlik botu: gri-beyaz gövde, kırmızı şerit, mavi tepe lambası
    add(hullGeo(L,W,2.2,-.6,.4,.05),'#eef1f3');box(L*.26,.55,W+.12,'#e02d24',-L*.16,1.15);add(hullGeo(L*.97,W*.94,.2,1.62,.4,.05),'#9aa3ab');
    box(L*.32,2,W*.62,'#f5f6f7',-L*.04,2.8);box(L*.33,.8,W*.63,'#22303c',-L*.04,3.1);box(L*.36,.25,W*.7,'#f5f6f7',-L*.04,3.95);add(new THREE.CylinderGeometry(.08,.08,2.6,5),'#dfe3e6',-L*.08,5.3,0);box(.9,.5,.9,'#3a4450',L*.3,2.1);
  }else{ // kruvaziyer
    shipHull(add,L,W,{dk:5.4,rise:1.9,srise:.2,draft:1.6,b0:.4,stem:.84},[[()=>-1.8,()=>.6,'#1e3f66',2],[()=>.6,yt=>yt-.9,'#fbfbf8',4],[yt=>yt-.9,yt=>yt-.55,'#0e8f9a',1],[yt=>yt-.55,yt=>yt,'#fbfbf8',1]],'#d8c9a8');
    box(L*.72,2.6,W*.88,'#fbfbf8',-L*.03,6.7);box(L*.725,1,W*.89,'#2a4152',-L*.03,6.9);
    box(L*.64,2.4,W*.8,'#fbfbf8',-L*.05,9.2);box(L*.645,.9,W*.81,'#2a4152',-L*.05,9.4);
    box(L*.5,2.2,W*.72,'#fbfbf8',-L*.07,11.5);box(L*.505,.8,W*.73,'#2a4152',-L*.07,11.7);
    box(5,4,4,'#0e8f9a',-L*.16,14.6);box(3,1.6,W*.9,'#fbfbf8',L*.2,12.6);
  }
  const g=K.mesh();g.castShadow=g.receiveShadow=SHADOWS;scene.add(g);
  {const nl=new THREE.Group(),lm=NLM||(NLM=new THREE.MeshBasicMaterial({color:'#ffdf8a'})),lb=(w,h,d,x,y)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lm);o.position.set(x,y,0);nl.add(o)};
    if(n.type==='ferry'){lb(L*.635,.95,W*.894,-L*.08,6.1);lb(L*.275,.75,W*.814,L*.05,9.3)}
    else if(n.type==='tanker'){lb(9.25,.9,W*.826,-L/2+9,13.6);for(const[sd,c]of[[-1,'#ff3b30'],[1,'#34c759']]){const o=new THREE.Mesh(new THREE.SphereGeometry(.7,8,6),new THREE.MeshBasicMaterial({color:c}));o.position.set(L*.2,6.4,sd*W*.5);nl.add(o)}}
    else if(n.type==='cruise'){lb(L*.727,.8,W*.894,-L*.03,6.9);lb(L*.647,.7,W*.814,-L*.05,9.4);lb(L*.507,.62,W*.734,-L*.07,11.7)}
    else if(n.type==='guard'){const bl=new THREE.Mesh(new THREE.SphereGeometry(.42,8,6),new THREE.MeshBasicMaterial({color:'#3b82f6'}));bl.position.set(-L*.04,4.4,0);g.add(bl);g.userData.blue=bl;lb(L*.335,.6,W*.634,-L*.04,3.1)}
    else lb(L*.315,.2,W*.524,-L*.06,1.55);
    nl.visible=false;g.add(nl);g.userData.nl=nl}
  return g}

/* ---------- 3B: köprüler, iskeleler, tekne, köpük, gemiler, kamera ---------- */
let BOAT=null,boatKey='',HULL=null,BEAM=null,SPRAY=null;
const BEAMS=[],PLAB=[],NPCM=new Map(),BUOYM=[],GULLM=[],DOLM=[],GLOW=[];
let lang3=LANG,SPARKM=null,TOURM=[],TOURW=[],tourKey='',ROUTE=null,KIZBEAM=null,lastT=0,prevA=0,turnR=0,pitch=0,roll=0;

function buildGlow(){const m=new THREE.MeshBasicMaterial({color:'#38bdf8',transparent:true,opacity:0,depthWrite:false});
  BRS.forEach((b,bi)=>{if(b.k!=='s')return;const[x0,z0,x1,z1]=b.p,L=Math.hypot(x1-x0,z1-z0),phi=Math.atan2(z1-z0,x1-x0),g=new THREE.Group(),mm=m.clone();
    g.position.set(x0,0,z0);g.rotation.y=-phi;for(const s of[-9.3,9.3]){const o=new THREE.Mesh(new THREE.BoxGeometry(L+180,.7,.7),mm);o.position.set(L/2,47.4,s);g.add(o)}
    scene.add(g);GLOW.push({g,m:mm,bi})})}

/*@include v3_world.js*/

function buildBuoys(){const r=lam('#e2473b'),gr=lam('#22a55e'),w=lam('#f4f4f0');
  BUOYS.forEach((b,i)=>{const g=new THREE.Group(),c=i%2?r:gr;const o=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,2.6,8),c);o.position.y=.6;g.add(o);
    const s=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.6,8),w);s.position.y=1.6;g.add(s);const tp=new THREE.Mesh(i%2?new THREE.CylinderGeometry(.9,.9,1.6,6):new THREE.ConeGeometry(1,1.8,6),c);tp.position.y=2.9;g.add(tp);
    const lt=new THREE.Mesh(new THREE.SphereGeometry(.45,6,4),new THREE.MeshBasicMaterial({color:i%2?'#ff5a4a':'#4ade80'}));lt.position.y=4.1;g.add(lt);
    g.position.set(b[0],0,b[1]);scene.add(g);BUOYM.push(g)})}

function buildGulls(){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-1,0,-4,.6,0,-.4, 0,0,0,.6,0,.4,-1,0,4],3));geo.computeVertexNormals();
  const m=new THREE.MeshBasicMaterial({color:'#ffffff',side:THREE.DoubleSide});
  for(const g of GULLS){const o=new THREE.Group(),L=new THREE.Mesh(geo,m),R=new THREE.Mesh(geo,m);L.scale.set(1,1,1);R.scale.set(1,1,-1);o.add(L,R);o.scale.setScalar(.8+g.s*.5);o.userData={L,R};o.visible=false;scene.add(o);GULLM.push(o)}}

function buildDolphins(){const body=new THREE.MeshLambertMaterial({color:'#6c8196'}),belly=new THREE.MeshLambertMaterial({color:'#d3dde4'});
  const prof=[[.02,-4.2],[.3,-3.8],[.42,-3.2],[.7,-2.2],[1,-.7],[1.08,.3],[.95,1.4],[.66,2.5],[.4,3.2],[.3,3.7],[.22,4.2],[.02,4.5]];
  for(let i=0;i<5;i++){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
    const bg=new THREE.LatheGeometry(prof.map(q=>new THREE.Vector2(q[0],q[1])),12);bg.rotateZ(-Math.PI/2);bg.scale(1,1,.82);inner.add(new THREE.Mesh(bg,body));
    const bl=new THREE.Mesh(new THREE.SphereGeometry(1,10,6),belly);bl.scale.set(2.9,.55,.7);bl.position.set(.3,-.52,0);inner.add(bl);
    const fin=new THREE.Mesh(new THREE.ConeGeometry(.55,1.7,4),body);fin.scale.z=.28;fin.rotation.z=.75;fin.position.set(-.5,1.25,0);inner.add(fin);
    for(const sd of[-1,1]){const pf=new THREE.Mesh(new THREE.ConeGeometry(.4,1.5,4),body);pf.scale.x=.3;pf.rotation.set(sd*1.9,0,.5);pf.position.set(1.3,-.5,sd*.9);inner.add(pf);
      const fl=new THREE.Mesh(new THREE.ConeGeometry(.55,1.7,4),body);fl.scale.y=.22;fl.rotation.set(0,sd*.9+Math.PI/2*0,Math.PI/2);fl.rotation.y=sd*.75;fl.position.set(-4.6,0,sd*.75);inner.add(fl)}
    const sp=new THREE.Mesh(new THREE.RingGeometry(.6,1.1,20),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));sp.rotation.x=-Math.PI/2;
    g.scale.setScalar(1.35);g.visible=sp.visible=false;sp.layers.set(1);scene.add(g,sp);DOLM.push({g,sp,up:false})}}
function splash(x,z,n,pw){const S=SPRAY;if(!S)return;for(let i=0;i<n;i++){const w=S.list[S.i];S.i=(S.i+1)%S.N;const a=Math.random()*TAU,r=Math.random()*pw;w.l=1;w.x=x;w.z=z;w.y=.4;w.vx=Math.cos(a)*r;w.vz=Math.sin(a)*r;w.vy=5+Math.random()*pw*.9;w.s=.6+Math.random()*.8}}

/* köpük şeridi: teknelerin ve gemilerin arkasında genişleyip kaybolan iz */
const WAKEMAT=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:{value:0},uLum:{value:1},uTint:{value:new THREE.Color('#f2f7fa')},uRb:{value:0}},
  vertexShader:`attribute float aA;attribute vec2 aUv;varying float vA;varying vec2 vUv;varying vec3 vW;void main(){vA=aA;vUv=aUv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float uTime,uLum,uRb;uniform vec3 uTint;varying float vA;varying vec2 vUv;varying vec3 vW;
    float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
    void main(){float x=abs(vUv.x-.5)*2.,age=vUv.y;
      float edge=smoothstep(.55,.88,x)*(1.-smoothstep(.88,1.,x))*(1.-age*.5);
      float core=(1.-smoothstep(0.,.6,x))*(1.-smoothstep(0.,.32,age))*1.2;
      float nz=vn(vW.xz*.45+uTime*.35)*.55+vn(vW.xz*1.3-uTime*.6)*.45;
      float f=clamp((edge*.5+core+.07)*(.2+1.25*nz)-age*.3,0.,1.);
      vec3 col=uTint;if(uRb>.5)col=.6+.4*cos(6.2832*(fract((vW.x+vW.z)*.012)+vec3(0.,.33,.67)));
      gl_FragColor=vec4(col*uLum,f*vA);
      #include <colorspace_fragment>
    }`});
function mkWake(max,w,life,own){const pos=new Float32Array(max*6),uv=new Float32Array(max*4),al=new Float32Array(max*2),idx=[];
  for(let i=0;i<max-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aUv',new THREE.BufferAttribute(uv,2));g.setAttribute('aA',new THREE.BufferAttribute(al,1));g.setIndex(idx);
  const m=new THREE.Mesh(g,own?WAKEMAT.clone():WAKEMAT);m.frustumCulled=false;m.renderOrder=2;m.layers.set(1);scene.add(m);return{max,w,life,pts:[],t:0,g,m,pos,uv,al}}
function wakeStep(W,x,z,a,s,dt,moving){
  for(const p of W.pts)p.age+=dt;while(W.pts.length&&W.pts[W.pts.length-1].age>W.life)W.pts.pop();
  const last=W.pts[0];if(last&&Math.hypot(last.x-x,last.z-z)>60)W.pts.length=0;
  W.t-=dt;if(moving&&s>.05&&W.t<=0){W.t=.07;W.pts.unshift({x,z,a,s,age:0});if(W.pts.length>W.max-1)W.pts.pop()}
  const P=moving&&s>.05?[{x,z,a,s,age:0}].concat(W.pts):W.pts,n=Math.min(P.length,W.max);
  for(let i=0;i<n;i++){const p=P[i],k=p.age/W.life,hw=W.w*(.35+k*2.2)*(.45+.55*p.s),nx=-Math.sin(p.a),nz=Math.cos(p.a),y=wave(p.x,p.z,time)+.18,o=i*6;
    W.pos[o]=p.x+nx*hw;W.pos[o+1]=y;W.pos[o+2]=p.z+nz*hw;W.pos[o+3]=p.x-nx*hw;W.pos[o+4]=y;W.pos[o+5]=p.z-nz*hw;
    W.uv[i*4]=0;W.uv[i*4+1]=k;W.uv[i*4+2]=1;W.uv[i*4+3]=k;const al=Math.min(1,p.s*1.6)*Math.pow(1-k,1.6)*.85;W.al[i*2]=W.al[i*2+1]=al}
  W.g.setDrawRange(0,Math.max(0,(n-1)*6));W.g.attributes.position.needsUpdate=W.g.attributes.aUv.needsUpdate=W.g.attributes.aA.needsUpdate=true}
const BWAKE=mkWake(70,3.2,2.6,true);

function buildSpray(){const N=120,pos=new Float32Array(N*3),al=new Float32Array(N),sz=new Float32Array(N);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('a',new THREE.BufferAttribute(al,1));g.setAttribute('s',new THREE.BufferAttribute(sz,1));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uScale:{value:500},uLum:{value:1}},
    vertexShader:`attribute float a,s;varying float vA;uniform float uScale;void main(){vA=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=s*uScale/-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float uLum;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vec3(1.)*uLum,vA*(1.-d*2.)*.6);}`});
  const pts=new THREE.Points(g,mat);pts.frustumCulled=false;pts.layers.set(1);scene.add(pts);
  return{N,pos,al,sz,g,mat,list:Array.from({length:N},()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1})),i:0,t:0}}

function buildSparks(){const N=90,pos=new Float32Array(N*3),col=new Float32Array(N*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({size:2.4,vertexColors:true,transparent:true,depthWrite:false,fog:false}));p.frustumCulled=false;p.layers.set(1);scene.add(p);return{N,pos,col,g,p}}

function buildKizBeam(){const g=new THREE.ConeGeometry(14,120,16,1,true);g.translate(0,-60,0);g.rotateZ(Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#fff3b0',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));
  m.position.set(KIZ.x+2,26,KIZ.z);m.visible=false;m.layers.set(1);scene.add(m);return m}

/*@include v3_boats.js*/
/*@include v3_boatkit.js*/
/*@include v3_boattypes.js*/
/*@include v3_fx.js*/
/*@include v3_extra.js*/

/* tur işlerinde gezilecek yerler: halka + fotoğraf makinesi */
function syncTour(){const want=[];for(const j of st.jobs){if(!j.tour)continue;j.tour.forEach((si,k)=>{if(!j.td[k]&&!want.some(w=>w.si===si))want.push({si,c:j.color})})}
  const key=want.map(w=>w.si+w.c).join('|');if(key===tourKey)return;tourKey=key;TOURW=want;
  for(const o of TOURM)scene.remove(o);TOURM=[];
  for(const w of want){const q=sights()[w.si];
    const lb=noMir(label('📸 '+sightName(w.si)));lb.scale.multiplyScalar(1.2);lb.position.set(q.x,18,q.y);scene.add(lb);TOURM.push(lb)}}

/* iş rotası önizlemesi: yukarıdan görünüm + suyun üstünde renkli çizgi */
function ribbon(pts,w,col,y,op){const pos=[],idx=[],dist=[];let L=0;
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*w,nz=dx/l*w;
    if(i)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);pos.push(pts[i][0]+nx,y,pts[i][1]+nz,pts[i][0]-nx,y,pts[i][1]-nz);dist.push(L);if(i)idx.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,fog:false,side:THREE.DoubleSide}));m.renderOrder=3;m.userData={dist,L};return m}
function syncRoute(){if(!rp){if(ROUTE){scene.remove(ROUTE.g);ROUTE=null}return}
  if(!ROUTE||ROUTE.rp!==rp){if(ROUTE)scene.remove(ROUTE.g);const g=new THREE.Group(),Q=rp.P.pts;
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}
    const U=clamp(Math.max(x1-x0,z1-z0)/260,1,4); // çizgi kalınlığı yukarıdan görünüme göre
    const out=ribbon(Q,4.6*U,'#ffffff',1.4,.95),inn=ribbon(Q,3*U,rp.col,1.6,1);g.add(out,inn);
    const a=Q[0],b=Q[Q.length-1];const st0=new THREE.Mesh(new THREE.CylinderGeometry(7*U,7*U,1,24),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));st0.position.set(a[0],1.8,a[1]);g.add(st0);
    const pin=new THREE.Group(),pc=new THREE.MeshBasicMaterial({color:rp.col,fog:false});const c=new THREE.Mesh(new THREE.ConeGeometry(7,20,16),pc);c.rotation.x=Math.PI;c.position.y=12;pin.add(c);
    const s=new THREE.Mesh(new THREE.SphereGeometry(8,16,10),pc);s.position.y=24;pin.add(s);const s2=new THREE.Mesh(new THREE.SphereGeometry(3.4,10,8),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));s2.position.y=24;s2.position.z=6;pin.add(s2);
    pin.position.set(b[0],0,b[1]);pin.scale.setScalar(U*.9);g.add(pin);
    if(rp.j.tour)for(const si of rp.j.tour){const q=sights()[si];const lb=label('📸');lb.scale.multiplyScalar(2.2);lb.position.set(q.x,14,q.y);g.add(lb)}
    noMir(g);scene.add(g);ROUTE={rp,g,inn,out}}
  const k=Math.min(1,(performance.now()-rp.t0)/900),L=ROUTE.inn.userData.L,d=ROUTE.inn.userData.dist;let n=d.findIndex(v=>v>L*k);if(n<0)n=d.length;
  ROUTE.inn.geometry.setDrawRange(0,Math.max(0,(n-1)*6));ROUTE.g.children.forEach(o=>{if(o.material)o.material.opacity=Math.min(1,(rp.e||0)*1.5)*(o===ROUTE.out?.95:1)})}

/* gemiler: 2B oyundaki trafiğin 3B gövdeleri */
function syncNpcs(dt){const seen=new Set();
  for(const n of NPCS){let o=NPCM.get(n);if(!o){o={m:mkShip(n),w:mkWake(60,n.wid*.6,4.5),ra:null};NPCM.set(n,o)}seen.add(n);
    const want=n.a;if(o.ra==null)o.ra=want;let da=((want-o.ra+Math.PI)%TAU+TAU)%TAU-Math.PI;
    if(Math.abs(da)>2.6&&n.type!=='ferry')o.ra=want;else if(n.type==='ferry')o.ra+=clamp(da,-dt*.9,dt*.9);else o.ra+=da*Math.min(1,dt*3);
    const k=(n.type==='tanker'?clamp(Math.min(n.s,n.r.len-n.s)/220,0,1):n.type==='cruise'?clamp((n.r.len-n.s)/220,0,1):1)*(n.gone!=null?clamp(1-(time-n.gone)/1.5,0,1):n.ev&&n.type!=='tanker'?clamp((time-n.born)/1.6,0,1):1);
    o.m.visible=k>.02;o.m.scale.setScalar(Math.max(k,.02));{const cA=Math.cos(o.ra),sA2=Math.sin(o.ra),hf=wave(n.x+cA*n.len*.35,n.y+sA2*n.len*.35,time),hb=wave(n.x-cA*n.len*.35,n.y-sA2*n.len*.35,time),big=n.len>60?.35:.6;
      o.m.rotation.order='YXZ';o.m.position.set(n.x,(hf+hb)*.5*big,n.y);o.m.rotation.set(Math.sin(time*.7+n.len)*.012*WAMP+(n.type==='sail'?.2+.04*Math.sin(time*1.3+n.lane):0),-o.ra,Math.atan2(hf-hb,n.len*.7)*big)}if(o.m.userData.blue)o.m.userData.blue.visible=Math.sin(time*10)>0;if(o.m.visible&&Math.hypot(n.x-cam3.x,n.y-cam3.z)<520)shadowOnWater(n.x,n.y,o.ra,n.len*k,n.wid*k);
    o.m.userData.nl.visible=getDayFactor()>.6;
    const mv=!(n.wait>0)&&!n.held&&k>.5;wakeStep(o.w,n.x-Math.cos(n.a)*n.len*.42,n.y-Math.sin(n.a)*n.len*.42,n.a,Math.min(1,n.spd/40),dt,mv)}
  for(const[n,o]of NPCM)if(!seen.has(n)){scene.remove(o.m);scene.remove(o.w.m);NPCM.delete(n)}}

/* kamera: seyirde arkadan takip, iskelede denizden iskeleye bakış, rota önizlemesinde yukarıdan */
const cam3={x:0,y:30,z:0,lx:0,ly:0,lz:0},mcam={i:-1,v:null};let yaw=0,camA=0,camAok=false,camTr=0;
const CAMP=[[28,10.5,62],[37,14,66],[47,18.5,70]]; // kamera uzaklığı ayarı: [geri, yukarı, görüş açısı] — Yakın, Orta, Uzak
/* Kontrol (GTA'da yürür gibi): joystick'i ittiğin yön, o anki ekrana göre bir pusula yönüne çevrilir ve parmak oynamadıkça sabit kalır.
   Kamera teknenin arkasına dönerken joystick'in tabanı parmağın çevresinde kayar; böylece tekne dönüp durur, kendi kendine dönmeye devam etmez. */
function joyOrbit(yawPrev){if(!joy||moored>=0||yawPrev===yaw)return;const dx=joy.x-joy.ox,dy=joy.y-joy.oy,len=Math.hypot(dx,dy);if(len<=8)return;
  const ja=Math.atan2(dy,dx)+yawPrev-yaw;joy.ox=joy.x-Math.cos(ja)*len;joy.oy=joy.y-Math.sin(ja)*len}
function camTarget(dt,snap){
  if(moored>=0){const p=PIERS[moored];if(mcam.i!==moored){mcam.i=moored;const ox=-p.dx,oz=-p.dy,lx=-oz*p.fs,lz=ox*p.fs;let best=null,bs=-1e9; // (lx,lz): iskelenin taksi yanı; vapur öbür yanda kalır, görüşü kapatmaz
      for(const s of[.62,.9,.38,1.15,.16])for(const R of[44,36,29]){const vx=ox*Math.cos(s)+lx*Math.sin(s),vz=oz*Math.cos(s)+lz*Math.sin(s),x=p.tx+vx*R,z=p.ty+vz*R,d=sdf(x,z);
        let sc=Math.min(-d,14)-(d>-3?100:0)-Math.abs(s-.62)*5+R*.06;
        for(const b of BRS){const[x1,z1,x2,z2]=b.p,ux=x2-x1,uz=z2-z1,t=clamp(((x-x1)*ux+(z-z1)*uz)/(ux*ux+uz*uz),0,1);sc=Math.min(sc,Math.hypot(x1+ux*t-x,z1+uz*t-z)-25)}
        for(const L of LM)sc=Math.min(sc,Math.hypot(L.x-x,L.z-z)-20);if(sc>bs){bs=sc;best={vx,vz,R,lx,lz}}}mcam.v=best}
    camAok=false;const v=mcam.v;return{x:p.tx+v.vx*v.R,y:19,z:p.ty+v.vz*v.R,lx:p.tx-v.lx*3.5,ly:2.5,lz:p.ty-v.lz*3.5}}
  mcam.i=-1;
  // kameranın yönü teknenin yönünü yumuşakça izler (ani dönmez)
  if(!camAok||snap){camA=boat.a;camAok=true}else{let d=boat.a-camA;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;camA+=d*(1-Math.exp(-dt*2.2))}
  const ca=Math.cos(camA),sa=Math.sin(camA),P=CAMP[CAMD]||CAMP[2];
  const sp=Math.abs(boat.v)/Math.max(1,cap('motor'));let back=P[0]+sp*8,up=P[1]+sp*3;
  for(let q=0;q<5&&sdf(boat.x-ca*back,boat.y-sa*back)>-5;q++){back*=.78;up+=1.6} // arkası kıyıysa kamera yaklaşıp yükselir: karaya, binaların içine girmez
  let tx=boat.x-ca*back,tz=boat.y-sa*back,ty=up;const gh=hgt(tx,tz);if(gh+5>ty)ty=gh+5;
  // alçak köprülerin altından geçerken kamera tabliyenin altına iner (yoksa tabliyenin içinden bakar, tekne görünmez)
  for(const b of BRS){if(b.k==='s')continue;const lim=b.H-3.7;if(ty<=lim)continue;const[x1,z1,x2,z2]=b.p,ux=x2-x1,uz=z2-z1,ll=ux*ux+uz*uz;let dm=1e9;
    for(let q=0;q<=4;q++){const px=lerp(tx,boat.x,q/4),pz=lerp(tz,boat.y,q/4),t=clamp(((px-x1)*ux+(pz-z1)*uz)/ll,-.15,1.15);dm=Math.min(dm,Math.hypot(x1+ux*t-px,z1+uz*t-pz))}
    ty=lerp(ty,lim,1-sst(17,48,dm))}
  return{x:tx,y:ty,z:tz,lx:boat.x+ca*16,ly:3,lz:boat.y+sa*16}}
function camStep(dt,snap){if(PH.on&&!window.__camOv){photoCam();return}if(window.__camOv){const o=window.__camOv;camera.position.set(o[0],o[1],o[2]);camera.lookAt(o[3],o[4],o[5]);camera.clearViewOffset();cam3.x=o[0];cam3.z=o[2];return} // yalnızca test için
  const T=camTarget(dt,snap),yaw0=yaw,mo=moored>=0;if(mo!==camStep.mo){camStep.mo=mo;camTr=1.4}camTr=Math.max(0,camTr-dt);
  if(rp&&rp.e>0){const Q=rp.P.pts;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}
    const cx=(x0+x1)/2,cz=(z0+z1)/2,asp=Math.max(.5,cw/Math.max(1,ch)),ext=Math.max((x1-x0)/asp,z1-z0)+90,H=ext*.95+60,e=rp.e;
    for(const[k,v]of[['x',cx],['y',H],['z',cz+H*.16],['lx',cx],['ly',0],['lz',cz]])T[k]=lerp(T[k],v,e)}
  const k=snap?1:1-Math.exp(-dt*(rp?6:mo||camTr>0?3:7)),kl=snap?1:1-Math.exp(-dt*(rp?8:mo||camTr>0?5:9));
  for(const c of['x','y','z'])cam3[c]+=(T[c]-cam3[c])*k;for(const c of['lx','ly','lz'])cam3[c]+=(T[c]-cam3[c])*kl;
  camera.position.set(cam3.x,cam3.y,cam3.z);camera.lookAt(cam3.lx,cam3.ly,cam3.lz);yaw=Math.atan2(cam3.lz-cam3.z,cam3.lx-cam3.x);joyOrbit(yaw0);
  const e=rp&&rp.e?rp.e:0,ay=lerp(cam.ay,rp?rp.ay:cam.ay,e),ax=lerp(cam.ax,rp?rp.ax:cam.ax,e);
  camera.setViewOffset(cw,ch,(.5-ax)*cw,(.5-ay)*ch,cw,ch)}

function syncWorld(dt,day){const night=day>.62,dest={},cand=[],low=fuelLow();for(const j of st.jobs)dest[jdest(j)]=j.color;
  for(let i=0;i<PIERS.length;i++){const p=PIERS[i],d=Math.hypot(p.wx-cam3.x,p.wy-cam3.z),dc=dest[i],b=BEAMS[i];
    PLAB[i].visible=d<520||!!dc;PLAB[i].material.opacity=dc?1:clamp((520-d)/180,0,1);if(!PLAB[i].userData.s0)PLAB[i].userData.s0=PLAB[i].scale.clone();PLAB[i].scale.copy(PLAB[i].userData.s0).multiplyScalar(clamp(Math.hypot(p.x-cam3.x,p.y-cam3.z)/140,.5,1.6));
    const fl=low&&p.fuel;if(rp?(i===rp.from||i===jdest(rp.j)):(dc||d<700||fl))cand.push({x:p.wx,z:p.wy,r:26*(dc||fl?1+.05*Math.sin(time*5):1),c:dc||(p.fuel?'#ff4a3d':'#ffffff'),a:dc?.95:fl?.7+.25*Math.sin(time*6):(i===moored?.22:p.fuel?.62:.5)*clamp((700-d)/200,0,1),n:dc?-16:16,d:dc?d*.3:fl?d*.4:d});
    b.visible=(!!dc||fl)&&i!==moored;if(b.visible){b.material.color.set(fl&&(!dc||Math.sin(time*5)>0)?'#ff3b30':dc);b.material.opacity=(night?.32:.2)*clamp((d-60)/200,0,1)*(.8+.2*Math.sin(time*3))}}
  for(const w of TOURW){const q=sights()[w.si];cand.push({x:q.x,z:q.y,r:76.5,c:w.c,a:.8,n:0,d:Math.hypot(q.x-cam3.x,q.y-cam3.z)*.5})}
  if(KE.zone)cand.push({x:KE.zone.x,z:KE.zone.y,r:KE.zone.r,c:'#ff2d20',a:.75+.2*Math.sin(time*5),n:-26,d:0});
  cand.sort((a,b)=>a.d-b.d);for(let i=0;i<cand.length&&i<6;i++){const c=cand[i];ringOnWater(c.x,c.z,c.r,c.c,c.a,c.n)}
  bridgeStep(day);
  BUOYM.forEach((g,i)=>{g.position.y=wave(g.position.x,g.position.z,time)-.4;g.rotation.z=Math.sin(time*1.6+i)*.12;g.children[3].material.color.set(night&&(Math.sin(time*3+i)>0)?(i%2?'#ff5a4a':'#4ade80'):(i%2?'#7a2a22':'#1f6b3e'))});
  const gk=still||day>=.85?0:1-day;GULLS.forEach((g,i)=>{const o=GULLM[i];let gx,gy,sp=g.spd||.3;
    if(g.mode===1){gx=g.x+Math.sin(time*sp+g.p)*g.rx;gy=g.y+Math.sin(2*time*sp+g.p)*g.ry*.55}
    else if(g.mode===2){const t2=(time*sp*42+g.p*200);gx=g.x+Math.sin(t2*.02+g.p)*g.rx*.4;gy=g.y+((t2*g.dir)%400+400)%400-200}
    else if(g.mode===3){gx=g.x+Math.cos(time*sp*.55+g.p)*g.rx*1.3;gy=g.y+Math.sin(time*sp*.55+g.p)*g.ry*1.3}
    else{gx=g.x+Math.cos(time*sp+g.p)*g.rx;gy=g.y+Math.sin(time*sp*.85+g.p)*g.ry}
    const pv=o.userData.px==null?[gx,gy]:[o.userData.px,o.userData.py];o.userData.px=gx;o.userData.py=gy;
    o.visible=gk>0&&Math.hypot(gx-cam3.x,gy-cam3.z)<600;if(!o.visible)return;o.position.set(gx,16+g.s*8+Math.sin(time+g.p)*2,gy);
    if(Math.hypot(gx-pv[0],gy-pv[1])>.01)o.rotation.y=-Math.atan2(gy-pv[1],gx-pv[0]);const f=Math.sin(time*7+g.p)*.5;o.userData.L.rotation.x=f;o.userData.R.rotation.x=-f});
  DOLM.forEach(d=>{d.g.visible=d.sp.visible=false});if(DOL.pod.length){const T=DOL.t;DOL.pod.forEach((d,i)=>{const D=DOLM[i];if(!D)return;const per=1.6,q=((T+d.ph)%per)/per,up=T+d.ph<7-.3,sx=d.x+Math.cos(d.h)*T*18,sy=d.y+Math.sin(d.h)*T*18;
      const air=q<.55&&up;
      if(air){const u=q/.55,px=sx+Math.cos(d.h)*u*15,py=sy+Math.sin(d.h)*u*15,hy=Math.sin(u*Math.PI)*5.6-1.3;D.g.visible=true;D.g.position.set(px,hy+wave(px,py,time),py);D.g.rotation.set(0,-d.h,Math.atan2(Math.cos(u*Math.PI)*5.6*Math.PI,15)*.9);
        if(!D.up)splash(px,py,7,5)} // sudan çıkış
      else{if(D.up)splash(sx+Math.cos(d.h)*15,sy+Math.sin(d.h)*15,14,8); // suya giriş
        if(q>=.55&&q<.85){D.sp.visible=true;const k2=(q-.55)/.3;D.sp.position.set(sx+Math.cos(d.h)*15,wave(sx,sy,time)+.3,sy+Math.sin(d.h)*15);D.sp.scale.setScalar(1.5+k2*6);D.sp.material.opacity=.7*(1-k2)}}
      D.up=air})}
  if(pulseT>0)pulseT=Math.max(0,pulseT-dt);const SP=SPARKM;let n=0;
  for(let i=SPARKS.length-1;i>=0;i--){const p=SPARKS[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy*=.96;p.l-=dt/p.d;if(p.l<=0){SPARKS.splice(i,1);continue}
    if(n<SP.N){SP.pos[n*3]=p.x;SP.pos[n*3+1]=5+(1-p.l)*7;SP.pos[n*3+2]=p.y;const c=new THREE.Color(p.c);SP.col[n*3]=c.r;SP.col[n*3+1]=c.g;SP.col[n*3+2]=c.b;n++}}
  SP.g.setDrawRange(0,n);SP.g.attributes.position.needsUpdate=SP.g.attributes.color.needsUpdate=true;
  GLOW.forEach(o=>{const v=clamp((day-.6)/.15,0,1);o.g.visible=v>0;o.m.opacity=v*.95;o.m.color.setHSL(((time*.07+o.bi*.33)%1+1)%1,.9,.6)});ledStep(day);followGulls(dt,day);
  KIZBEAM.visible=night;if(night){KIZBEAM.rotation.y=-time*1.8;KIZBEAM.material.opacity=.22*clamp((day-.62)/.2,0,1)}
  BEAM.visible=night&&moored<0;if(BOAT.userData.sign)BOAT.userData.sign.emissiveIntensity=night?2.4:.5;
  const lum=WMAT.uniforms.uLum.value;for(const u of[WAKEMAT.uniforms,BWAKE.m.material.uniforms]){u.uTime.value=time;u.uLum.value=Math.max(.45,lum)}SPRAY.mat.uniforms.uLum.value=Math.max(.5,lum)}

/* ---------- GPS: her iş için, hesaplanan rotayı izleyen yön oku + kalan mesafe. Süresi en az kalan iş en başta ---------- */
const GPR=new THREE.Vector3();const GPSS={show:false,rows:[],rr:0,t:0},GPSM=[],GPSJ=new Map(),GPS_MAX=6;window.__gps=GPSS;
function buildGps(){const sh=new THREE.Shape();sh.moveTo(4.4,0);sh.lineTo(.4,2.9);sh.lineTo(.4,1.15);sh.lineTo(-4,1.15);sh.lineTo(-4,-1.15);sh.lineTo(.4,-1.15);sh.lineTo(.4,-2.9);sh.closePath();
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false});geo.rotateX(-Math.PI/2);
  for(let i=0;i<GPS_MAX;i++){const g=new THREE.Group(),a=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#f2b705',fog:false,transparent:true,opacity:.95})),o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#ffffff',fog:false,transparent:true,opacity:.95}));
    o.scale.set(1.16,1,1.22);o.position.y=-.3;g.add(o,a);g.userData.a=a;g.visible=false;g.renderOrder=5;noMir(g);scene.add(g);GPSM.push(g)}}
const FUELJ={fuel:1,color:'#ff3b30',t:-1};
function gpsTarget(j){if(j.fuel){let b=null,bd=1e9;for(const p of PIERS){if(!p.fuel)continue;const d=Math.hypot(p.wx-boat.x,p.wy-boat.y);if(d<bd){bd=d;b=p}}return{tx:b.wx,ty:b.wy,cam:false}}
  let tx=PIERS[jdest(j)].wx,ty=PIERS[jdest(j)].wy,cam=false;if(j.tour){const k=j.td.findIndex(v=>!v);if(k>=0){const q=sights()[j.tour[k]];tx=q.x;ty=q.y;cam=true}}return{tx,ty,cam}}
function gpsRoute(j,S,T){let P=null;try{delete PATHS.gps;P=wpathXY({wx:boat.x,wy:boat.y},{wx:T.tx,wy:T.ty},'gps')}catch(_){}S.pts=P&&P.pts&&P.pts.length>1?P.pts:[[boat.x,boat.y],[T.tx,T.ty]];
  let L=0;for(let i=1;i<S.pts.length;i++)L+=Math.hypot(S.pts[i][0]-S.pts[i-1][0],S.pts[i][1]-S.pts[i-1][1]);S.len0=L;S.b0=[boat.x,boat.y];S.tx=T.tx}
function gpsStep(dt){const G=GPSS;G.show=false;G.rows.length=0;for(const m of GPSM)m.visible=false;
  const low=fuelLow();if(!GPS||moored>=0||rp||PH.on||(!st.jobs.length&&!low)){G.t=0;return}
  const jobs=st.jobs.slice().sort((a,b)=>a.t-b.t).slice(0,GPS_MAX-(low?1:0));if(low)jobs.unshift(FUELJ); // süresi en az kalan en başta
  for(const k of GPSJ.keys())if(!jobs.includes(k)&&!st.jobs.includes(k))GPSJ.delete(k);
  // rotalar sırayla yenilenir (her 0,35 sn'de bir iş); yeni iş ya da değişen hedef hemen hesaplanır
  G.t-=dt;let due=G.t<=0;if(due){G.t=.35;G.rr=(G.rr+1)%jobs.length}
  jobs.forEach((j,i)=>{let S=GPSJ.get(j);const T=gpsTarget(j);if(!S){S={ang:boat.a};GPSJ.set(j,S)}
    if(!S.pts||S.tx!==T.tx||(due&&i===G.rr))gpsRoute(j,S,T);
    let px=T.tx,py=T.ty;const Q=S.pts;for(let n=1;n<Q.length;n++){if(Math.hypot(Q[n][0]-boat.x,Q[n][1]-boat.y)>45||n===Q.length-1){px=Q[n][0];py=Q[n][1];break}}
    const want=Math.atan2(py-boat.y,px-boat.x),da=((want-S.ang+Math.PI)%TAU+TAU)%TAU-Math.PI;S.ang+=da*Math.min(1,dt*6);
    const len=Math.max(0,S.len0-Math.hypot(boat.x-S.b0[0],boat.y-S.b0[1])),m=GPSM[i],first=i===0,R=(first?5:4)+Math.sin(time*4+i)*(first?1.1:.5);
    m.visible=true;m.position.set(boat.x+Math.cos(S.ang)*R,9.6+i*2.5+Math.sin(time*2.2+i)*.2,boat.y+Math.sin(S.ang)*R);m.rotation.y=-S.ang;m.scale.setScalar(first?.58:.36);m.userData.a.material.color.set(j.color);
    G.rows.push({col:j.color,len,cam:T.cam,t:j.t,fuel:j.fuel})});
  G.top=9.6+jobs.length*2.5+1;G.show=true}
/* tekneyi neyin sürüklediği görünsün: teknenin yanında sürüklenme yönünü gösteren oklar, solda rüzgâr ve akıntı göstergesi */
/* ekranın güvenli boşlukları (çentik / Dynamic Island, alttaki çizgi): üst çubuk SAT kadar aşağı iner, tuvale çizilen göstergeler de onunla insin.
   Uygulamada bu boşluklar sayfa açıldıktan biraz sonra belli olur ve "resize" olayı gelmez; bu yüzden iki gizli ölçü kutusu izlenir, açılışta bir kez ölçmek yetmez. */
let SAT=0;
const SAFP=['top','bottom'].map(k=>{const p=document.createElement('div');p.style.cssText='position:fixed;left:0;width:1px;'+k+':0;height:env(safe-area-inset-'+k+',0px);visibility:hidden;pointer-events:none';document.body.appendChild(p);return p});
function safeRead(){SAT=SAFP[0].getBoundingClientRect().height||0;SAB=SAFP[1].getBoundingClientRect().height||0}
try{const ro=new ResizeObserver(safeRead);ro.observe(SAFP[0]);ro.observe(SAFP[1])}catch(_){}
for(const ms of[400,1500,4000])setTimeout(safeRead,ms);
function scrDir(vx,vz){const a=scr(boat.x,1,boat.y),b=scr(boat.x+vx,1,boat.y+vz);return a.bh||b.bh?null:{a:Math.atan2(b.sy-a.sy,b.sx-a.sx),x:a.sx,y:a.sy}}
function driftHud(){if(moored>=0||rp||paused)return;const c=curAt(boat.x,boat.y),cu=Math.hypot(c[0],c[1]),wi=Math.hypot(WX.wx,WX.wy),tx=c[0]+WX.wx,tz=c[1]+WX.wy,tm=Math.hypot(tx,tz);
  if(tm>2.5){const d=scrDir(tx/tm*10,tz/tm*10);if(d){const al=clamp((tm-2.5)/8,.25,.85),ph=(time*1.3)%1;ctx.save();ctx.translate(d.x,d.y);ctx.rotate(d.a);ctx.lineWidth=3.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=wi>cu?'#ffffff':'#bfe9ff';
      for(let k=0;k<3;k++){const r=52+(k+ph)*15,a2=al*(k===0?ph:k===2?1-ph:1);ctx.globalAlpha=a2;ctx.beginPath();ctx.moveTo(r-7,-8);ctx.lineTo(r,0);ctx.lineTo(r-7,8);ctx.stroke()}ctx.restore();ctx.globalAlpha=1}}
  const rows=[];if(wi>1)rows.push({v:[WX.wx,WX.wy],m:wi/17,c:'#ffffff',t:WX.kind==='storm'?L2(['Fırtına','Storm']):WX.a<0?'Poyraz':'Lodos'});if(cu>1)rows.push({v:c,m:cu/14,c:'#8fd8ff',t:L2(['Akıntı','Current'])});
  if(!rows.length)return;const x0=12,y0=98+SAT,rh=26;ctx.font='700 '+(FS.stun-1)+'px '+FD;ctx.textBaseline='middle';ctx.textAlign='left';let mw=0;for(const r of rows)mw=Math.max(mw,ctx.measureText(r.t).width);
  ctx.fillStyle='rgba(20,40,60,.72)';ctx.beginPath();ctx.roundRect(x0,y0,mw+62,rows.length*rh+6,12);ctx.fill();
  rows.forEach((r,i)=>{const y=y0+3+rh/2+i*rh,d=scrDir(r.v[0],r.v[1]);ctx.save();ctx.translate(x0+15,y);ctx.rotate(d?d.a:0);ctx.fillStyle=r.c;ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-6);ctx.lineTo(-3,0);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.restore();
    ctx.fillStyle='#fff';ctx.fillText(r.t,x0+30,y+.5);const n=clamp(Math.round(r.m*3),1,3);for(let k=0;k<3;k++){ctx.fillStyle=k<n?r.c:'rgba(255,255,255,.25)';ctx.fillRect(x0+36+mw+k*6,y+5-k*4-4,4,4+k*4)}})}
/* ekran üstü: ekran dışındaki hedeflere ok, motor stop yazısı, joystick, küçük harita */
const PV=new THREE.Vector3();
function scr(x,y,z){PV.set(x,y,z).project(camera);const bh=PV.z>1;let sx=(PV.x+1)/2*cw,sy=(1-PV.y)/2*ch;if(bh){sx=cw-sx;sy=ch+Math.abs(sy)+ch}return{sx,sy,bh}}
function overlay(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);if(PH.on)return;
  const seen={};for(const j of st.jobs){const di=jdest(j);if(seen[di])continue;seen[di]=1;const p=PIERS[di],q=scr(p.wx,6,p.wy);
    if(!q.bh&&q.sx>24&&q.sx<cw-24&&q.sy>112+SAT&&q.sy<ch-24-SAB)continue;const cx=cw/2,cy=ch/2;let dx=q.sx-cx,dy=q.sy-cy;if(q.bh&&dy<0)dy=-dy;
    const sx2=Math.abs(dx)>1e-3?(cw/2-26)/Math.abs(dx):1e9,sy2=dy<0?(cy-124-SAT)/-dy:(ch-30-SAB-cy)/Math.max(1e-3,dy),f=Math.min(sx2,sy2,1e9);
    const x=clamp(cx+dx*f,26,cw-26),y=clamp(cy+dy*f,124+SAT,ch-30-SAB),a=Math.atan2(dy,dx);
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=j.color;ctx.strokeStyle='#14283c';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-9);ctx.lineTo(-4,0);ctx.lineTo(-8,9);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  if(GPSS.show){GPR.setFromMatrixColumn(camera.matrixWorld,0);GPR.y=0;GPR.normalize();
    const q=scr(boat.x,3.5,boat.y),qr=scr(boat.x+GPR.x*3.4,3.5,boat.y+GPR.z*3.4),ql=scr(boat.x-GPR.x*3.4,3.5,boat.y-GPR.z*3.4);
    if(!q.bh&&!qr.bh){const R=GPSS.rows,rh=22;ctx.textBaseline='middle';
      const lab=R.map((r,i)=>{const d=r.len*.005;return(r.cam?'📸 ':'')+(r.fuel?'⛽ ':'')+(d<1?Math.round(d*100)*10+' m':d.toLocaleString(LANG==='en'?'en-US':'tr-TR',{maximumFractionDigits:1})+' km')});
      let mw=0;lab.forEach((t,i)=>{ctx.font=(i?'600 ':'700 ')+(i?FS.stun-1.5:FS.stun)+'px '+FD;mw=Math.max(mw,ctx.measureText(t).width+28)});
      // teknenin sağına; ekrana sığmazsa soluna
      let bx=Math.max(qr.sx,ql.sx)+8;if(bx+mw>cw-6)bx=Math.min(qr.sx,ql.sx)-8-mw;bx=Math.max(6,Math.min(cw-6-mw,bx));
      const y0=q.sy-(R.length-1)*rh/2;
      R.forEach((r,i)=>{const first=i===0,tx=lab[i];
        ctx.font=(first?'700 ':'600 ')+(first?FS.stun:FS.stun-1.5)+'px '+FD;const tw=ctx.measureText(tx).width+28,y=y0+i*rh,x=bx;ctx.textAlign='left';
        ctx.globalAlpha=first?1:.82;ctx.fillStyle='rgba(20,40,60,.8)';ctx.beginPath();ctx.roundRect(x,y-10,tw,20,10);ctx.fill();
        ctx.fillStyle=r.col;ctx.beginPath();ctx.arc(x+11,y,4.5,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(tx,x+20,y+.5)});ctx.globalAlpha=1}}
  driftHud();keHud();
  if(stun>0){const q=scr(boat.x,9,boat.y),tx=LANG==='en'?'Engine stalled · '+Math.ceil(stun)+' s':'Motor stop · '+Math.ceil(stun)+' sn';ctx.font='700 '+FS.stun+'px '+FD;ctx.textAlign='center';ctx.textBaseline='middle';
    const tw=ctx.measureText(tx).width+16;ctx.fillStyle='#ef4444';ctx.beginPath();ctx.roundRect(q.sx-tw/2,q.sy-11,tw,22,8);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(tx,q.sx,q.sy+.5)}
  if(joy){ctx.strokeStyle='#ffffff';ctx.fillStyle='#ffffff';ctx.lineWidth=2;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(joy.ox,joy.oy,48,0,TAU);ctx.stroke();
    const dx=joy.x-joy.ox,dy=joy.y-joy.oy,l=Math.hypot(dx,dy)||1,f=Math.min(1,48/l);ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(joy.ox+dx*f,joy.oy+dy*f,16,0,TAU);ctx.fill();ctx.globalAlpha=1}
  mctx.drawImage(miniBase,0,0);const mx=184/W,my=304/H;mctx.fillStyle='rgba(255,255,255,0.6)';for(const n of NPCS)mctx.fillRect(n.x*mx-1.5,n.y*my-1.5,3,3);
  if(KE.zone){mctx.strokeStyle='#ff2d20';mctx.fillStyle='rgba(255,45,32,.35)';mctx.lineWidth=1.5;mctx.beginPath();mctx.arc(KE.zone.x*mx,KE.zone.y*my,Math.max(4,KE.zone.r*mx),0,TAU);mctx.fill();mctx.stroke()}
  if(KE.marks){mctx.fillStyle='#f97316';for(const q of KE.marks)mctx.fillRect(q[0]*mx-2,q[1]*my-2,4,4)}
  for(const j of st.jobs){const p=PIERS[jdest(j)];mctx.fillStyle=j.color;mctx.strokeStyle='#14283c';mctx.lineWidth=1.5;mctx.beginPath();mctx.arc(p.wx*mx,p.wy*my,6,0,TAU);mctx.fill();mctx.stroke()}
  mctx.save();mctx.translate(boat.x*mx,boat.y*my);mctx.rotate(boat.a);mctx.fillStyle=C.accent;mctx.strokeStyle='#14283c';mctx.lineWidth=2;mctx.beginPath();mctx.moveTo(8,0);mctx.lineTo(-5,5);mctx.lineTo(-2,0);mctx.lineTo(-5,-5);mctx.closePath();mctx.fill();mctx.stroke();mctx.restore()}

/* kurulum */
buildTerrain();buildWater();buildPiers3();buildBridges();buildGlow();buildKizKulesi();defLandmarks();buildLandmarks();buildTown();
buildBuoys();buildGulls();buildDolphins();SPRAY=buildSpray();SPARKM=buildSparks();KIZBEAM=buildKizBeam();
if(SHADOWS)shadowOn(scene);
buildWeatherFx();buildGps();buildPeople();buildFlowBits();buildFuel();buildKeVis();buildBridgeLeds();buildFollowGulls();
boatKey='';syncBoat(0);
const PERF={acc:0,n:0,lvl:0,cool:4};
// oyun akıcı değilse görüntü kalitesi kendiliğinden bir kademe iner: önce yansıma küçülür, sonra kapanır, en son çözünürlük düşer
function perfStep(dt){if(ECO||moored>=0||paused||rp||document.hidden||window.__noAdapt||PERF.lvl>=3){PERF.acc=0;PERF.n=0;return}
  if((PERF.cool-=dt)>0)return;PERF.acc+=dt;if(++PERF.n<80)return;const avg=PERF.acc/PERF.n;PERF.acc=0;PERF.n=0;if(avg<(PERF.lvl?1/27:1/43))return; // ilk kademe 43 karenin, sonrakiler 27 karenin altında (pil tasarrufunda 30'a sabitlenen telefonlar boşuna düşmesin)
  PERF.lvl++;PERF.cool=2.5;if(PERF.lvl===1)MIR.scale=.34;resize3()}
function resize3(){const w=cw||innerWidth,h=ch||innerHeight;safeRead();renderer.setPixelRatio(Math.min(devicePixelRatio||1,ECO?1.25:PERF.lvl>=3?1.2:(TOUCH?1.6:2)));MIR.on=!ECO&&PERF.lvl<2;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=(CAMP[CAMD]||CAMP[2])[2]-(w<h?0:12);camera.updateProjectionMatrix();
  SPRAY.mat.uniforms.uScale.value=h*renderer.getPixelRatio()/(2*Math.tan(camera.fov*Math.PI/360))}
resize3();camStep(0,true);
function draw3(){const now=performance.now(),dt=window.__dt||Math.min(.05,(now-(lastT||now))/1000);lastT=now;perfStep(dt);
  if(LANG!==lang3){lang3=LANG;lmLabels();brLabels()}
  if(rp){rp.k=rp.closing?1-(now-rp.tc)/350:Math.min(1,(now-rp.t0)/450);if(rp.closing&&rp.k<=0)rp=null;else rp.e=rp.k<.5?2*rp.k*rp.k:1-Math.pow(-2*rp.k+2,2)/2}
  const day=getDayFactor(),pal=getPalette(day),dayKey=Math.round(day*20);CURPAL=pal;CURNIGHT=day>.65;if(!miniBase||dayKey!==lastDayKey){lastDayKey=dayKey;updateMini(pal)}
  WMAT.uniforms.uTime.value=time;waterBegin();flowStep(dt);
  syncBoat(dt);envStep(dt,day);gpsStep(dt);syncNpcs(dt);boardStep();xmStep(dt,day);syncWorld(dt,day);syncTour();syncRoute();camStep(dt);
  WATER.position.set(camera.position.x,0,camera.position.z);sky.position.copy(camera.position);
  atmos(dt);weatherFx(dt);
  {const U=sky.material.uniforms,f=day;U.uT.value=WFX.ct;U.uCl.value=lerp(1,.22,clamp((f-.5)*2,0,1))*(1-.55*WFX.storm)*(1-.2*WFX.wind);U.uCov.value=WFX.storm*.3+WFX.wind*.08+fogOn3()*.12;U.uFlash.value=WFX.flash*.5;HOUSEMAT.emissiveIntensity=clamp((f-.5)/.3,0,1)*1.5;
   sunL.target.position.set(boat.x,0,boat.y);sunL.position.copy(SUN).multiplyScalar(700).add(sunL.target.position);if(SHADOWS){const w=clamp((SUN.y-.06)*12,0,1)*(1-clamp((rp&&rp.e||0)*2,0,1));sunL.shadow.intensity+=(w-sunL.shadow.intensity)*Math.min(1,dt*4)}} // gölgeyi aç/kapa yerine yumuşakça azalt
  if(rp&&rp.e){const f=1-.93*rp.e;scene.fog.density*=f;WMAT.uniforms.uFogD.value=scene.fog.density;sky.material.uniforms.uFogMix.value*=f}
  lmStep();fuelStep(dt,day);keVisStep(dt);labelStep(dt);waterEnd();if(MIR.ready)mirrorPass(dt);renderer.render(scene,camera);MIR.ready=true;overlay()}
return{draw:draw3,resize:resize3,photo:photoOn,yaw:()=>yaw,snap:()=>camStep(0,true),dbg:()=>({scene,renderer,camera,ENV,MIR,BD,WFX,DOLM,LM,sdf,amp:()=>WAMP})};
}

