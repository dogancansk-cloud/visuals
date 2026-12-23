/* ---------- döngü ---------- */
var skip=false, lastNow=0, uiT=0, saveT=0, booted=false, lastDay=1;
function step(dt){ // oyun zamanı (saniye)
  while(dt>0){
    var d=Math.min(0.1,dt); dt-=d; G.t+=d;
    if(dayNo()!==lastDay){ lastDay=dayNo(); if(G.mode!=='demo') newDay(); }
    if(walkDirty) recalcWalk();
    simPeople(d); if(G.mode!=='demo'){ simWar(d); simEvents(d); }
    needsT-=d; if(needsT<=0){ needsT=1; updateNeeds(); }
  }
}
function newDay(){ dailyTurn(); planWave(); save(); if(G.mode==='defend') try{ localStorage.setItem(saveKey(G.mode)+'.dawn',JSON.stringify(snapshot())); }catch(e){} refreshUI(); }
function frame(now){
  requestAnimationFrame(frame);
  var dt=lastNow?Math.min(0.1,(now-lastNow)/1000):0; lastNow=now; if(!booted) return;
  var run=!G.paused&&!panelPause&&!G.over;
  if(G.mode==='demo'){ G.t+=0; step(dt); if(phase()>0.93) G.t-=RULES.day*0.44; lastDay=dayNo(); cam.x=Math.sin(now/21000)*90; cam.y=N*HH+Math.cos(now/26000)*46+20; cam.z=Math.max(1.9,Math.min(2.8,Math.min(W,H)/190)); }
  else if(run) step(dt*G.speed*RULES.gs);
  fogStep(dt);
  for(var i=puffs.length-1;i>=0;i--){ var u=puffs[i]; u.l+=dt; if(u.l>=u.m){ puffs.splice(i,1); continue; } u.x+=u.vx*dt; u.y+=u.vy*dt; u.z+=u.vz*dt; if(!u.a) u.vz-=26*dt; if(u.z<0) u.z=0; }
  if(camGo){ camGo.t+=dt*1.6; var k=Math.min(1,camGo.t); k=k*k*(3-2*k); cam.x=camGo.x0+(camGo.x-camGo.x0)*k; cam.y=camGo.y0+(camGo.y-camGo.y0)*k; cam.z=camGo.z0+(camGo.z-camGo.z0)*k; clampCam(); if(camGo.t>=1) camGo=null; }
  if(G.playing){ uiT-=dt; if(uiT<=0){ uiT=0.5; clockUI(); goalTick(); waveUI(); updateBar(); cardLive(); } saveT-=dt; if(saveT<=0){ saveT=12; save(); } }
  sesTick(dt);
  skip=!skip; if(cam.z<1.1&&skip&&!nPtr&&!camGo) return;   // uzak görünümde boştayken yarı hızda çiz
  draw(now);
}

/* ---------- oyun aç / ana menü ---------- */
var DEMO=[['mill',33,39],['house',36,36],['house',38,35,2],['house',41,35],['house',35,38,2],['house',43,37,2],['house',34,41],['market',38,37],['well',41,38],['store',43,40],['field',36,42],['field',39,42],['house',42,42,2],['tower',33,36],['tower',46,40],['wood',40,33],['barracks',44,34],['house',46,37]];
function play(mode,fresh,data){
  var d=data||(fresh?null:readSave(mode)); G.playing=false; openWorld(mode,d); lastDay=dayNo(); G.playing=true; G.over=false; G.paused=false;
  if(mode==='defend'&&d&&!G.plan&&G.waveDay!==dayNo()) planWave();
  birds.length=0; goalTx=waveTx=''; $('title').classList.remove('show'); $('hud').classList.remove('off'); $('rot').classList.add('show'); setTimeout(function(){ $('rot').classList.remove('show'); },7000); bannerEl.classList.remove('show'); save(); refreshUI();
}
function toTitle(){
  save(); G.playing=false; openWorld('demo',null); reveal(40,40,34); fogNow(); DEMO.forEach(function(q){ var fp={x:q[1],y:q[2],s:DEF[q[0]].s}; if(check(fp,q[0],true)) return; addB(q[0],q[1],q[2],{lv:q[3]||1}); for(var a=0;a<fp.s;a++)for(var c=0;c<fp.s;c++) occ[(fp.y+a)*N+fp.x+c]=buildings.length; });
  rebuild(); buildings.forEach(function(b){ if(b.t!=='barracks') spawnFor(b,true); }); G.t=RULES.day*0.485; lastDay=dayNo(); step(25); G.t=RULES.day*0.485; buildings.forEach(function(b){ if(b.t==='field') b.st=2+(b.x&1); });
  $('hud').classList.add('off'); $('title').classList.add('show'); titleUI();
}

// haritayı baştan üretir; zemin parça parça boyanırken yükleme çubuğu dolar
function worldGen(id,done){
  mapId=id; try{ localStorage.setItem(MAP_KEY,mapK()); }catch(e){}
  setPal(); genMap(); poiDefault=placeMore(placePOIs(),null); setPOIs(poiDefault); poiDefault=placeRivals(poiDefault,null); setPOIs(poiDefault); buildStatics(); groundFields(); makeTrails(); chunks={}; chunkN=0; job=null; lowStart();
  (function paint(){ var ok=lowStep(24); $('load').firstChild.style.width=Math.round(lowRow/GH*100)+'%'; if(!ok){ setTimeout(paint,0); return; } done(); })();
}
/* ---------- başlat ---------- */
if(/[?&]reset\b/.test(location.search)){ try{ var rk=[OLD_KEY,LAST_KEY,MAP_KEY]; MAPS.forEach(function(q,i){ MODES.forEach(function(m){ var k=SAVE_PRE+m+(i?'.'+q.k:''); rk.push(k,k+'.dawn'); }); }); rk.forEach(function(k){ localStorage.removeItem(k); }); mapId=0; }catch(e){} }
migrate(); resize(); titleUI();
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',function(){ setTimeout(resize,200); });
document.addEventListener('visibilitychange',function(){ if(document.hidden) save(); lastNow=0; });
window.addEventListener('pagehide',save);
var img=new Image();
img.onload=function(){
  atlas=mk(img.width,img.height); atlas.getContext('2d').drawImage(img,0,0);
  atlasH=mk(Math.ceil(img.width/2),Math.ceil(img.height/2)); (function(g){ g.imageSmoothingEnabled=true; g.imageSmoothingQuality='high'; g.drawImage(img,0,0,img.width/2,img.height/2); })(atlasH.getContext('2d'));
  mkGlow('w',255,196,110); mkGlow('o',255,150,70); mkGlow('c',150,232,255); mkGlow('g',130,255,180); mkGlow('y',220,255,120); makeCloud();
  fogInit(); worldGen(mapId,function(){
    buildUI(); booted=true; toTitle(); if(DEV&&/[?&]ayar\b/.test(location.search)) openAyar(true); lastNow=0; requestAnimationFrame(frame); });
};
img.src=ATLAS_SRC;

// test için
window.ISO={taxNow:taxNow,RIV:RIV,rvS:rvS,rvLv:rvLv,myPower:myPower,rivalDay:rivalDay,rivalRaid:rivalRaid,poiOf:poiOf,MAPS:MAPS,mapId:function(){ return mapId; },pickMap:pickMap,workMul:workMul,planWave:planWave,path:function(sx,sy,tx,ty){ var r=bfs(sx,sy,function(x,y){ return x===tx&&y===ty; },1); return r.length?pathTo(r[0]):null; },moveOn:function(v,rem){ return moveOn(v,rem,walk); },roadAt:roadAt,ses:ses,sndLog:sndLog,sndPlayed:sndPlayed,sesRender:sesRender,sesSet:sesSet,audio:function(){ return AC?AC.state:'yok'; },musMode:function(){ return mus.mode; },N:N,T:T,DEF:DEF,RULES:RULES,map:map,buildings:buildings,villagers:villagers,foes:foes,soldiers:soldiers,specials:specials,arrows:arrows,pois:pois,found:found,explored:explored,walk:walk,cam:cam,res:res,AT:AT,puffs:puffs,wear:wear,
  G:function(){ return G; },booted:function(){ return booted; },toScreen:toScreen,pick:pick,check:check,sel:function(){return sel;},card:function(){return cardSel;},play:play,toTitle:toTitle,runEvent:runEvent,build:build,refresh:refreshUI,
  revealAll:function(){ explored.fill(1); recalcWalk(); fogNow(); },setPhase:function(p){ G.t=(dayNo()-1)*RULES.day+p*RULES.day; },tick:function(s){ step(s); updateBar(); },phase:phase,day:dayNo,save:save,costOf:costOf,upCost:upCost,upgrade:upgrade,openTrade:openTrade,openStock:openStock,ayarPut:ayarPut,ayarText:ayarText,openAyar:openAyar,cutD:cutD,treeN:treeN,statics:statics,cap:function(){ return cap; },mask:wallMask,lostV:function(){ return lostV; },draw:function(){ var t=performance.now(); draw(t); return performance.now()-t; }};
