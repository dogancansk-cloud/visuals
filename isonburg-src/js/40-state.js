/* ---------- durum ---------- */
function mk(w,h){ var c=document.createElement('canvas'); c.width=w; c.height=h; return c; }
var AT=ATLAS, atlas=null;         // görsel takımı
var buildings=[];                 // {t,x,y,born,hp,lv,v,...}
var occ=new Int16Array(N*N);      // 0 boş, yoksa bina sırası+1
var explored=new Uint8Array(N*N); // sis açıldı mı
var objs=[], flats=[], found={};
var sel=null;                     // null | bina adı | 'demolish' | 'rally'
var openCat=null, cardSel=null;   // cardSel: {b:bina} | {p:keşif} | {e:olay nesnesi}
var hover=null, flash=null, line=null, rallyB=null;
var cam={x:0,y:N*HH,z:2.5};
var dirty=true, animUntil=0;
var G={};
function freshG(mode){ return {mode:mode,t:RULES.day*RULES.dayStart,speed:1,paused:false,goal:0,cleared:0,foodOk:true,happy:1,drought:false,plague:false,over:false,won:false,free:mode==='sand',seen:{},used:{},once:{},lastEv:'',evDay:0,evNight:0,waveDay:0,playing:false}; }
G=freshG('demo');
function dayNo(){ return Math.floor(G.t/RULES.day)+1; }
function phase(){ return (G.t/RULES.day)%1; }

/* ---------- kaynaklar ---------- */
var res={wood:0,stone:0,wheat:0,fish:0,gold:0}, cap=50, floats=[], puffs=[];
function free(){ return !!G.free; }
function resetRes(){ RES.forEach(function(k){ res[k]=RULES.start[k]; }); }
function canPay(c,n){ if(free()) return true; for(var k in c) if(res[k]<c[k]*(n||1)) return false; return true; }
function cntB(t){ var n=0; for(var i=0;i<buildings.length;i++) if(buildings[i].t===t) n++; return n; }
function costOf(t,less){ // güncel fiyat: aynı binadan çok oldukça pahalanır (sur ve kapı hariç)
  var c=DEF[t].cost, o={}, f=DEF[t].line||t==='gate'?1:1+RULES.costUp*Math.max(0,cntB(t)-(less||0)); for(var k in c) if(c[k]>0) o[k]=Math.round(c[k]*f); return o;
}
function upCost(b){ if(UPG.indexOf(b.t)<0||b.lv>=RULES.maxLv) return null; var c=DEF[b.t].cost, o={gold:Math.round(RULES.upGold[b.lv-1])}; for(var k in c) if(c[k]>0) o[k]=(o[k]||0)+Math.round(c[k]*RULES.upRes*b.lv); return o; }
function afford(t){ return canPay(costOf(t)); }
function flow(k,n){ if(G.mode==='demo'||!n) return; var f=G.fl||(G.fl={i:{},o:{}}), s=n>0?f.i:f.o; s[k]=(s[k]||0)+Math.abs(n); }   // günlük giren/çıkan
function payC(c){ if(free()) return; for(var k in c){ flow(k,-Math.min(res[k],c[k])); res[k]=Math.max(0,res[k]-c[k]); } updateBar(); }
function refund(t){ if(free()) return; var c=costOf(t); for(var k in c) res[k]+=Math.floor(c[k]*RULES.refund); updateBar(); }
function addFloat(fx,fy,txt,icon,bad){ if(G.mode==='demo') return; floats.push({fx:fx,fy:fy,txt:txt,icon:icon,bad:bad,t0:performance.now()}); if(floats.length>40) floats.shift(); }
function give(k,n,fx,fy){ var was=res[k]; res[k]=(k==='gold')?res[k]+n:Math.max(res[k],Math.min(cap,res[k]+n)); flow(k,res[k]-was); if(fx!==undefined) addFloat(fx,fy,'+'+n,k,false); updateBar(); }
function giveAll(o,fx,fy){ var i=0; for(var k in o){ (function(k,i){ give(k,o[k]); setTimeout(function(){ addFloat(fx,fy,'+'+o[k],k,false); },i*350); })(k,i++); } }
function gain(k,n,b){
  var s=DEF[b.t].s, fx=b.x+s/2, fy=b.y+s/2;
  if(k!=='gold'&&res[k]>=cap){ addFloat(fx,fy,tx('full'),null,true); return false; }
  give(k,n,fx,fy); snd(k==='gold'?'coin':'drop',fx,fy,0.14); return true;
}
function puff(fx,fy,n,col,up){ // toz, duman, kıvılcım
  for(var i=0;i<n;i++) puffs.push({x:fx+(Math.random()-0.5)*0.7,y:fy+(Math.random()-0.5)*0.7,z:Math.random()*4+(up||0),vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5,vz:6+Math.random()*9,l:0,m:0.5+Math.random()*0.5,c:col,r:1.2+Math.random()*1.6});
  if(puffs.length>260) puffs.splice(0,puffs.length-260);
}

/* ---------- binaların görseli ---------- */
function bAt(x,y){ if(x<0||y<0||x>=N||y>=N) return null; var i=occ[y*N+x]; return i?buildings[i-1]:null; }
function links(x,y){ var b=bAt(x,y); return !!b&&(b.t==='wall'||b.t==='gate'||b.t==='tower'); }
function rlinks(x,y){ var b=bAt(x,y); return !!b&&(b.t==='road'||b.t==='gate'); }
function roadMask(x,y){ return (rlinks(x+1,y)?1:0)|(rlinks(x,y+1)?2:0)|(rlinks(x-1,y)?4:0)|(rlinks(x,y-1)?8:0); }
function wallMask(x,y){ return (links(x+1,y)?1:0)|(links(x,y+1)?2:0)|(links(x-1,y)?4:0)|(links(x,y-1)?8:0); }
function sprOf(b){
  switch(b.t){
    case 'house': return b.lv>2?'rich'+(b.v%2):(b.lv>1?'big':'house')+(b.v%3);
    case 'field': return b.crop?'field_circle':(G.drought?'field_dry':'field'+(b.st||0));
    case 'wall': return 'wall'+(b.m||0);
    case 'road': return 'road'+(b.m||0);
    case 'gate': return 'gate'+(b.m||0);
  }
  return b.t;
}
function rebuild(){
  occ.fill(0); flats.length=0; objs.length=0;
  var i,b,d,s,dx,dy;
  for(i=0;i<buildings.length;i++){ b=buildings[i]; s=DEF[b.t].s; for(dy=0;dy<s;dy++)for(dx=0;dx<s;dx++) occ[(b.y+dy)*N+b.x+dx]=i+1; }
  for(i=0;i<statics.length;i++){ var o=statics[i]; if(!(o.deco&&occ[o.y*N+o.x])) objs.push(o); }
  for(i=0;i<pois.length;i++){ var p=pois[i]; if(isRiv(p.k)) rivObjs(p,objs); else objs.push({x:p.x,y:p.y,d:p.x+p.y+0.5,n:p.k,jx:0,jy:0,poi:p}); }
  for(i=0;i<buildings.length;i++){
    b=buildings[i]; d=DEF[b.t]; s=d.s;
    if(b.t==='wall') b.m=wallMask(b.x,b.y);
    if(b.t==='road') b.m=roadMask(b.x,b.y);
    if(b.t==='gate'){ var m=wallMask(b.x,b.y); b.m=((m&10)&&!(m&5))?1:0; }
    if(d.flat) flats.push(b); else objs.push({x:b.x,y:b.y,d:b.x+b.y+(s===2?1.2:0.5),jx:0,jy:0,b:b});
  }
  specials.forEach(function(e){ if(e.ground) objs.push({x:e.x,y:e.y,d:e.x+e.y+0.5,n:e.n,jx:0,jy:0,ev:e}); });
  objs.sort(function(a,b){ return a.d-b.d||a.x-b.x; });
  var st=0; for(i=0;i<buildings.length;i++) if(DEF[buildings[i].t].cap) st+=buildings[i].lv;
  cap=RULES.baseCap+st*RULES.storeCap;
  recalcWalk(); updateBar(); dirty=true;
}
function footprint(type,fx,fy){
  var s=DEF[type].s;
  return s===1?{x:Math.floor(fx),y:Math.floor(fy),s:1}:{x:Math.round(fx)-1,y:Math.round(fy)-1,s:s};
}
function check(fp,type,loading){
  var d=DEF[type], x,y,bad=null;
  for(y=fp.y;y<fp.y+fp.s;y++)for(x=fp.x;x<fp.x+fp.s;x++){
    var t=tileAt(x,y);
    if(t===-1) return 'e_out';
    if(!explored[y*N+x]){ bad='e_fog'; continue; }
    if(bad==='e_fog') continue;
    var o=occ[y*N+x], ob=o?buildings[o-1]:null;
    if(poiMap[y*N+x]||(ob&&!(type==='gate'&&ob.t==='wall')&&!(ob.t==='road'&&type!=='road'))||specialAt(x,y)) bad=bad||'e_occ';   // yolun üstüne bina kurulabilir, yol kalkar
    else if(!(t===T.GRASS||(t===T.SAND&&(d.sand||type==='wall'||type==='gate')))) bad=bad||'e_grass';
  }
  if(bad) return bad;
  if(d.near!==undefined&&!nearType(fp.x,fp.y,fp.s,d.near,1)) return d.near===T.ROCK?'e_rock':'e_water';
  if(!loading) for(var i=0;i<foes.length;i++) if(Math.hypot(foes[i].x-fp.x-fp.s/2,foes[i].y-fp.y-fp.s/2)<1.6) return 'e_foe';
  return null;
}
function addB(t,x,y,o){
  var b={t:t,x:x,y:y,born:0,hp:DEF[t].hp,lv:1,v:Math.floor(h2(x,y,5)*997)}; if(o) for(var k in o) b[k]=o[k];
  buildings.push(b); return b;
}

/* ---------- sis ---------- */
var fogA=new Float32Array(N*N), FM=10, FS=4, fogCv=null, fogG=null, fogIm=null, fogB=null, fogBusy=false, FN=(N+FM*2)*FS;
function fogInit(){ fogCv=mk(FN,FN); fogG=fogCv.getContext('2d'); fogIm=fogG.createImageData(FN,FN); fogB=new Uint32Array(fogIm.data.buffer); }
function fogPaint(){
  var u,v,i=0;
  for(v=0;v<FN;v++)for(u=0;u<FN;u++,i++){
    var fx=(u+0.5)/FS-FM, fy=(v+0.5)/FS-FM, m;
    if(fx<-0.6||fy<-0.6||fx>N+0.6||fy>N+0.6) m=1; else m=bl(fogA,fx,fy);
    var n=ns(fx*0.55+90,fy*0.55+20)*0.6+ns(fx*1.7,fy*1.7+60)*0.4, a=(m+(n-0.5)*0.7-0.28)/0.42; if(m<=0) a=0;
    a=a<0?0:(a>1?1:a); if(m>=1) a=1;
    var c=0.75+(n-0.5)*1.15+(ns(fx*0.2+7,fy*0.2)-0.5)*0.5, r=(42*c)|0, g=(60*c)|0, b=(80*c)|0;
    fogB[i]=((a*255)<<24|b<<16|g<<8|r)>>>0;
  }
  fogG.putImageData(fogIm,0,0);
}
function fogStep(dt){ // açılan yerler yumuşakça belirir
  if(!fogBusy) return; var more=false;
  for(var i=0;i<N*N;i++){ var t=explored[i]?0:1, a=fogA[i]; if(a!==t){ a+=(t>a?1:-1)*dt*1.6; if((t>0&&a>=1)||(t===0&&a<=0)) a=t; else more=true; fogA[i]=a; } }
  fogBusy=more; fogPaint(); dirty=true;
}
function fogNow(){ for(var i=0;i<N*N;i++) fogA[i]=explored[i]?0:1; fogBusy=false; fogPaint(); }
function reveal(cx,cy,r){
  var ch=false;
  for(var y=Math.max(0,Math.floor(cy-r));y<=Math.min(N-1,Math.ceil(cy+r));y++)
    for(var x=Math.max(0,Math.floor(cx-r));x<=Math.min(N-1,Math.ceil(cx+r));x++)
      if(!explored[y*N+x]&&Math.hypot(x-cx,y-cy)<=r+0.3){ explored[y*N+x]=1; ch=true; }
  if(ch){ fogBusy=true; walkDirty=true; }
  return ch;
}
function nextPoi(x,y){ // en yakın bulunmamış ve sisteki gizem
  var best=null,bd=1e9; pois.forEach(function(p){ if(isRiv(p.k)||found[p.k]||explored[p.y*N+p.x]) return; var d=Math.hypot(p.x-x,p.y-y); if(d<bd){ bd=d; best=p; } }); return best;
}

/* ---------- kayıt ---------- */
function packEx(){
  var s='', i, v;
  for(i=0;i<N*N;i+=4){ v=(explored[i]?8:0)|(explored[i+1]?4:0)|(explored[i+2]?2:0)|(explored[i+3]?1:0); s+=v.toString(16); }
  return s;
}
function unpackEx(s){
  if(typeof s!=='string'||s.length!==N*N/4) return false;
  for(var i=0;i<s.length;i++){
    var v=parseInt(s.charAt(i),16); if(isNaN(v)) return false;
    explored[i*4]=(v&8)?1:0; explored[i*4+1]=(v&4)?1:0; explored[i*4+2]=(v&2)?1:0; explored[i*4+3]=(v&1)?1:0;
  }
  return true;
}
var GK=['t','goal','cleared','foodOk','drought','plague','won','free','seen','used','once','lastEv','evDay','evNight','waveDay','plan','fl','fy','traded','breadOk','fruitOk','rv'];
function snapshot(){
  var g={}; GK.forEach(function(k){ if(G[k]!==undefined) g[k]=G[k]; });
  var w=[], tr=[]; for(var i=0;i<N*N;i++){ if(wear[i]>0.1) w.push(i,Math.round(wear[i]*100)); if(treeN[i]||cutD[i]) tr.push(i,treeN[i],cutD[i]); }
  return {v:3,mode:G.mode,map:mapK(),g:g,day:RULES.day,
    b:buildings.map(function(b){ return [b.t,b.x,b.y,Math.round(b.hp),b.lv,b.ok||0,b.rally||0,b.crop?1:0]; }),
    cam:[Math.round(cam.x),Math.round(cam.y),Math.round(cam.z*100)/100],
    ex:packEx(), f:Object.keys(found), r:res, p:pois.map(function(p){ return [p.k,p.x,p.y]; }), w:w,tr:tr,
    sp:specials.filter(function(e){ return e.keep; }).map(function(e){ return [e.k,e.x,e.y]; })};
}
function save(){
  if(!G.playing||G.over) return;
  try{ localStorage.setItem(saveKey(G.mode),JSON.stringify(snapshot())); localStorage.setItem(LAST_KEY,G.mode); }catch(e){}
}
function readSave(mode){
  var d=null; try{ d=JSON.parse(localStorage.getItem(saveKey(mode))||'null'); }catch(e){}
  return (d&&d.v===3&&Array.isArray(d.b)&&(d.map||'green')===mapK())?d:null;
}
function migrate(){ // 0.2 / 0.3 kaydı: sınırsız kaynak açıksa Serbest'e, değilse Kurucu'ya
  try{
    var d=JSON.parse(localStorage.getItem(OLD_KEY)||'null'); if(!d||d.v!==2||!Array.isArray(d.b)) return;
    var m=d.sb?'sand':'build';
    if(!localStorage.getItem(SAVE_PRE+m)&&d.b.length){ d.v=3; d.mode=m; d.g={t:RULES.day*(1+RULES.dayStart),free:!!d.sb,seen:{},used:{},once:{},goal:0}; localStorage.setItem(SAVE_PRE+m,JSON.stringify(d)); localStorage.setItem(LAST_KEY,m); }
    localStorage.setItem(OLD_KEY+'.yedek',JSON.stringify(d)); localStorage.removeItem(OLD_KEY);
  }catch(e){}
}
function clearWorld(mode){
  buildings.length=0; villagers.length=0; foes.length=0; soldiers.length=0; arrows.length=0; specials.length=0; floats.length=0; puffs.length=0; spawnQ.length=0;
  for(var k in found) delete found[k];
  occ.fill(0); wear.fill(0); explored.fill(0); treeN.fill(0); cutD.fill(0); sel=null; openCat=null; cardSel=null; hover=null; line=null; rallyB=null; flash=null; lostV=null;
  G=freshG(mode); resetRes();
}
function openWorld(mode,d){
  clearWorld(mode);
  if(d&&Array.isArray(d.p)&&d.p.length) setPOIs(d.p.filter(function(p){ return (POIK.indexOf(p[0])>=0||isRiv(p[0]))&&tileAt(p[1],p[2])!==-1; }).map(function(p){ return {k:p[0],x:p[1],y:p[2]}; }));
  else if(d){ var bl2=new Uint8Array(N*N); d.b.forEach(function(e){ if(!Array.isArray(e)||!DEF.hasOwnProperty(e[0])) return; for(var a=0;a<DEF[e[0]].s;a++)for(var c=0;c<DEF[e[0]].s;c++) if(tileAt(e[1]+c,e[2]+a)!==-1) bl2[(e[2]+a)*N+e[1]+c]=1; }); setPOIs(placeMore(poiDefault.slice(0,6),bl2)); }
  else setPOIs(poiDefault);
  if(d&&!poiOf('riv0')&&!poiOf('riv1')){ var bl3=new Uint8Array(N*N); d.b.forEach(function(e){ if(!Array.isArray(e)||!DEF.hasOwnProperty(e[0])) return; for(var a=-2;a<DEF[e[0]].s+2;a++)for(var c=-2;c<DEF[e[0]].s+2;c++) if(tileAt(e[1]+c,e[2]+a)!==-1) bl3[(e[2]+a)*N+e[1]+c]=1; }); setPOIs(placeRivals(pois.slice(),bl3)); }   // eski kayıtlara beylikler sonradan eklenir
  buildStatics();
  var had=d&&unpackEx(d.ex); if(!had) explored.fill(0);
  reveal(N/2-0.5,N/2-0.5,START_REVEAL);
  if(d){
    if(d.g) GK.forEach(function(k){ if(d.g[k]!==undefined&&d.g[k]!==null) G[k]=d.g[k]; });
    if(mode==='sand') G.free=true;
    if(d.day>0&&d.day!==RULES.day) G.t*=RULES.day/d.day;
    if(!isFinite(G.t)||G.t<0) G.t=RULES.day*RULES.dayStart;
    d.b.forEach(function(e){
      if(!Array.isArray(e)||!DEF.hasOwnProperty(e[0])) return;
      var fp={x:e[1]|0,y:e[2]|0,s:DEF[e[0]].s};
      if(!had&&tileAt(fp.x,fp.y)!==-1) reveal(fp.x,fp.y,DEF[e[0]].rev);
      if(check(fp,e[0],true)) return;
      var b=addB(e[0],fp.x,fp.y); if(e[3]>0) b.hp=Math.min(b.hp,e[3]); if(e[4]>1&&(b.t==='house'||UPG.indexOf(b.t)>=0)) b.lv=Math.min(3,e[4]|0); b.ok=e[5]||0; if(Array.isArray(e[6])) b.rally=e[6]; if(e[7]) b.crop=1;
      for(var a=0;a<fp.s;a++)for(var c=0;c<fp.s;c++) occ[(fp.y+a)*N+fp.x+c]=buildings.length;
      reveal(fp.x+(fp.s-1)/2,fp.y+(fp.s-1)/2,DEF[e[0]].rev);
    });
    if(d.r&&typeof d.r==='object') RES.forEach(function(k){ var n=Number(d.r[k]); if(isFinite(n)&&n>=0) res[k]=Math.floor(n); });
    if(Array.isArray(d.f)) d.f.forEach(function(k){ if(poiOf(k)) found[k]=1; });
    if(Array.isArray(d.w)) for(var i=0;i+1<d.w.length;i+=2) if(d.w[i]>=0&&d.w[i]<N*N) wear[d.w[i]]=Math.min(1,d.w[i+1]/100);
    if(Array.isArray(d.tr)) for(i=0;i+2<d.tr.length;i+=3) if(map[d.tr[i]]===T.FOREST){ treeN[d.tr[i]]=d.tr[i+1]|0; cutD[d.tr[i]]=d.tr[i+2]|0; }
    if(Array.isArray(d.sp)) d.sp.forEach(function(e){ if(e[0]==='star'&&tileAt(e[1],e[2])!==-1) addSpecial('star',e[1],e[2]); });
  }
  treesLook(); rebuild(); buildings.forEach(function(b){ spawnFor(b,true); });
  if(d&&Array.isArray(d.cam)&&isFinite(d.cam[0])&&isFinite(d.cam[1])&&d.cam[2]>0){ cam.x=d.cam[0]; cam.y=d.cam[1]; cam.z=d.cam[2]; }
  else { cam.x=0; cam.y=N*HH; cam.z=Math.max(2,Math.min(3.2,Math.min(W,H)/170)); }
  clampCam(); fogNow(); needsT=0; updateNeeds();
}
