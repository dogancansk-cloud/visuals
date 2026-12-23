/* ---------- olay nesneleri ---------- */
var specials=[], lostV=null, skyStar=null, shake=0;
function addSpecial(k,x,y,o){
  var e={k:k,x:x,y:y,n:k,ground:k==='star'||k==='rubble',keep:k==='star',born:performance.now()}; if(o) for(var q in o) e[q]=o[q];
  specials.push(e); if(e.ground) rebuild(); return e;
}
function dropSpecial(e){ var i=specials.indexOf(e); if(i>=0) specials.splice(i,1); if(cardSel&&cardSel.e===e){ cardSel=null; refreshUI(); } if(e.ground) rebuild(); }
function specialAt(x,y){ for(var i=0;i<specials.length;i++) if(specials[i].k==='star'&&specials[i].x===x&&specials[i].y===y) return specials[i]; return null; }
function hubB(){ for(var i=0;i<buildings.length;i++) if(buildings[i].t==='house') return buildings[i]; return buildings[0]||null; }
function witness(k){ if(!G.seen[k]){ G.seen[k]=1; snd('mystery'); refreshUI(); save(); } }

/* ---------- garip olaylar ---------- */
var EV={
  merchant:{when:'day',can:function(){ return !!hubB(); },run:function(){
    var t=nearestB('market',40,40,60)||hubB(), d=doorTile(t); if(d<0) return false;
    var f=bfs(d%N,(d/N)|0,function(x,y){ return Math.hypot(x-t.x,y-t.y)>10; },40); if(!f.length) f=bfs(d%N,(d/N)|0,function(x,y){ return Math.hypot(x-t.x,y-t.y)>5; },20); if(!f.length) return false;
    var s=f[(Math.random()*f.length)|0], e=addSpecial('merchant',(s%N)+0.5,((s/N)|0)+0.5,{look:'merchant',st:'come',t:80,home2:s,face:1,back:false,ph:0,path:null,pi:0,deals:makeDeals()});
    var r=bfs(s%N,(s/N)|0,adjPred(t),1); if(!r.length){ dropSpecial(e); return false; } e.path=pathTo(r[0]); e.pi=1;
    banner('v_merchant',tx('tv_merchant'),'p_merchant_f0',e); return true; }},
  lost:{when:'day',can:function(){ return villagers.length>=4&&!lostV; },run:function(){
    var v=villagers[(Math.random()*villagers.length)|0]; quit(v); v.hidden=true; v.carry=null; v.path=null; lostV=v; v.lostT=70; banner('v_lost',tx('tv_lost'),'i_people',null); witness('lost'); return true; }},
  crop:{when:'day',can:function(){ return buildings.some(function(b){ return b.t==='field'; }); },run:function(){
    var l=buildings.filter(function(b){ return b.t==='field'; }), b=l[(Math.random()*l.length)|0]; b.crop=1; banner('v_crop',tx('tv_crop'),'field_circle',{x:b.x+1,y:b.y+1}); return true; }},
  drought:{when:'day',can:function(){ return buildings.filter(function(b){ return b.t==='field'; }).length>=2; },run:function(){ G.drought=true; banner('v_drought',tx('tv_drought'),'field_dry',null,true); witness('drought'); return true; }},
  plague:{when:'day',can:function(){ return buildings.filter(function(b){ return b.t==='house'; }).length>=3&&buildings.some(function(b){ return b.t==='house'&&b.need&&!b.need.water; }); },run:function(){ G.plague=true; updateNeeds(); banner('v_plague',tx('tv_plague'),'i_sick',null,true); witness('plague'); return true; }},
  wisps:{when:'night',can:function(){ return !!hubB()&&!!nextPoi(40,40); },run:function(){
    var h=hubB(), p=nextPoi(h.x,h.y); if(!p) return false; var a=Math.atan2(p.y+0.5-h.y,p.x+0.5-h.x);
    var e=addSpecial('wisps',h.x+Math.cos(a)*2,h.y+Math.sin(a)*2,{a:a,p:p,d:2,h:h,out:0,t:0}); banner('v_wisps',tx('tv_wisps'),'i_moon',e); witness('wisps'); return true; }},
  star:{when:'night',can:function(){ return !!hubB()&&!specials.some(function(e){ return e.k==='star'; }); },run:function(){
    var h=hubB(), f=bfs(h.x,h.y,function(x,y,i){ return map[i]===T.GRASS&&!occ[i]&&Math.hypot(x-h.x,y-h.y)>4&&Math.random()<0.2; },14); if(!f.length) return false;
    var s=f[(Math.random()*f.length)|0]; skyStar={x:s%N,y:(s/N)|0,t:0}; return true; }},
  boat:{when:'night',can:function(){ return !!boatPath(); },run:function(){
    var p=boatPath(); if(!p) return false; var s=p[0], e=addSpecial('boat',(s%N)+0.5,((s/N)|0)+0.5,{path:p,pi:1,face:1,t:95,ox:0,oy:0}); banner('v_boat',tx('tv_boat'),'ghostboat',e); return true; }}
};
var _ww=new Uint8Array(N*N);
function boatPath(){
  var i,st=[]; for(i=0;i<N*N;i++){ _ww[i]=(map[i]===T.WATER&&explored[i])?1:0; if(_ww[i]&&gSD[i]>1) st.push(i); }
  if(st.length<4) return null;
  for(var q=0;q<6;q++){ var s=st[(Math.random()*st.length)|0], x=s%N, y=(s/N)|0, f=bfs(x,y,function(a,b){ return Math.hypot(a-x,b-y)>=5; },12,_ww); if(f.length) return pathTo(f[f.length-1]); }
  return null;
}
function makeDeals(){
  var P=RULES.price, val={wood:P.wood,stone:P.stone,wheat:P.wheat,fish:P.fish,gold:1}, out=[], used={}, q=0;
  while(out.length<3&&q++<50){
    var a=RES[(Math.random()*5)|0], b=RES[(Math.random()*5)|0], k=a+b; if(a===b||used[k]) continue; used[k]=1;
    var n=a==='gold'?4+((Math.random()*4)|0):8+((Math.random()*8)|0), m=Math.max(1,Math.round(n*val[a]/val[b]*(0.85+Math.random()*0.5))), g={}, r={}; g[a]=n; r[b]=m; out.push({give:g,get:r,left:2});
  }
  return out;
}
function runEvent(k){ var ok=EV[k].can()&&EV[k].run(); if(ok) G.lastEv=k; return ok; }
function pickEvent(when){
  var l=EVK.filter(function(k){ return EV[k].when===when&&k!==G.lastEv&&EV[k].can(); }); if(!l.length) return;
  var fresh=l.filter(function(k){ return !G.seen[k]; }); if(fresh.length&&Math.random()<0.7) l=fresh;
  runEvent(l[(Math.random()*l.length)|0]);
}
function simEvents(dt){
  var d=dayNo(), p=phase(), i, e;
  if(G.mode!=='demo'&&hubB()){
    if(d>=2&&G.evDay!==d&&p>0.11+0.16*h2(d,1,3)&&p<0.45){ G.evDay=d; if(!G.once.m){ G.once.m=1; runEvent('merchant'); } else if(Math.random()<RULES.eventDay) pickEvent('day'); }
    if(G.evNight!==d&&p>0.70+0.06*h2(d,2,3)&&p<0.9&&!G.waveOn){ G.evNight=d; if(!G.once.w){ G.once.w=1; runEvent('wisps'); } else if(Math.random()<RULES.eventNight) pickEvent('night'); }
  }
  if(lostV){ lostV.lostT-=dt; if(lostV.lostT<=0){ var v=lostV, q=nextPoi(v.home.x,v.home.y); lostV=null; v.state='rest'; v.t=0.5; if(q){ reveal(q.x,q.y,3); banner('v_lost',tx('tv_lost2'),'i_people',{x:q.x+0.5,y:q.y+0.5}); } else give('gold',8,v.home.x+0.5,v.home.y+0.5); } }
  if(skyStar){ skyStar.t+=dt; if(skyStar.t>=1.5){ var sx=skyStar.x, sy=skyStar.y; skyStar=null; if(!occ[sy*N+sx]){ e=addSpecial('star',sx,sy); snd('star'); puff(sx+0.5,sy+0.5,26,'#c8f8ff',2); puff(sx+0.5,sy+0.5,14,'#8a6a4c',2); shake=performance.now(); banner('v_star',tx('tv_star'),'star',{x:sx+0.5,y:sy+0.5}); } } }
  for(i=specials.length-1;i>=0;i--){
    e=specials[i];
    if(e.k==='rubble'){ if(performance.now()-e.born>90000||occ[e.y*N+e.x]) { specials.splice(i,1); rebuild(); } }
    else if(e.k==='merchant'){
      if(e.st==='stay'){ e.t-=dt; if(e.t<=0||p>0.62){ var r=bfs(Math.floor(e.x),Math.floor(e.y),function(x,y,n){ return n===e.home2; },1); if(r.length){ e.path=pathTo(r[0]); e.pi=1; e.st='leave'; if(cardSel&&cardSel.e===e){ cardSel=null; refreshUI(); } } else dropSpecial(e); } }
      else { r=moveOn(e,1.25*dt,walk); if(r===true){ if(e.st==='come'){ e.st='stay'; e.back=false; } else dropSpecial(e); } else if(r==='blok'){ if(e.st==='leave') dropSpecial(e); else e.st='stay'; } }
    }
    else if(e.k==='wisps'){
      e.t+=dt; var goal=Math.hypot(e.p.x+0.5-e.h.x,e.p.y+0.5-e.h.y);
      if(e.d<goal-1.2&&e.out<16){ var st=1.5*dt; e.d+=st; var wx=e.h.x+Math.cos(e.a)*e.d, wy=e.h.y+Math.sin(e.a)*e.d, sw=Math.sin(e.d*0.7)*1.1; e.x=wx-Math.sin(e.a)*sw; e.y=wy+Math.cos(e.a)*sw;
        if(!explored[Math.floor(Math.max(0,Math.min(N-1,e.y)))*N+Math.floor(Math.max(0,Math.min(N-1,e.x)))]) e.out+=st; reveal(e.x-0.5,e.y-0.5,1.7); e.end=0; }
      else { e.end=(e.end||0)+dt; if(e.end>14||p<0.5) specials.splice(i,1); }
    }
    else if(e.k==='boat'){ e.t-=dt; if(e.t<=0||p<0.5){ dropSpecial(e); continue; } r=moveOn(e,0.7*dt,_ww); if(r===true){ e.path=e.path.slice().reverse(); e.pi=1; } else if(r==='blok') dropSpecial(e); }
  }
}

/* ---------- keşif noktaları ---------- */
function discover(po){
  if(isRiv(po.k)){ meetRival(po); return; }
  if(found[po.k]) return; found[po.k]=1; snd('mystery'); toast('newfound',true); puff(po.x+0.5,po.y+0.5,16,'#ffe08a',10);
  if(!free()||REWARD[po.k].gold) giveAll(REWARD[po.k],po.x+0.5,po.y+0.5); save();
}
function poiAction(k){ // karttaki düğme: null ise düğme yok
  var today=G.used[k]===dayNo(), night=phase()>0.60&&phase()<0.97;
  switch(k){
    case 'circle': return today?{l:'a_used'}:(night?{l:'a_circle',f:function(){ G.used.circle=dayNo(); var q=nextPoi(poiOf('circle').x,poiOf('circle').y); if(q){ reveal(q.x,q.y,2.5); return {m:'r_circle',p:q}; } return {m:'r_circle0'}; }}:{l:'a_circle_day'});
    case 'otower': return G.used.otower?null:{l:'a_otower',f:function(){ G.used.otower=1; var q=poiOf('otower'); reveal(q.x,q.y,15); return {m:'r_otower'}; }};
    case 'cave': return G.used.cave?null:{l:'a_cave',f:function(){ G.used.cave=1; var q=poiOf('cave'); give('gold',20,q.x+0.5,q.y+0.5); return {m:'r_cave'}; }};
    case 'hermit': return G.used.hermit?null:{l:'a_hermit',c:{wheat:5},f:function(){ G.used.hermit=1; var h=poiOf('hermit'), q=nextPoi(h.x,h.y); if(q) reveal(q.x,q.y,4); var q2=nextPoi(h.x,h.y); if(q2) reveal(q2.x,q2.y,4); return {m:'r_hermit',p:q}; }};
    case 'gwell': return today?{l:'a_used'}:{l:'a_gwell',c:{gold:1},f:function(){ G.used.gwell=dayNo(); var q=poiOf('gwell'); if(Math.random()<0.4) return {m:'r_gwell0'}; var r={}; r[RES[(Math.random()*5)|0]]=4+((Math.random()*9)|0); giveAll(r,q.x+0.5,q.y+0.5); return {m:'r_gwell1'}; }};
  }
  return null;
}

/* ---------- hedefler ---------- */
var GOALS=[
  ['house1',function(){return [cntB('house'),1];}],['wood',function(){return [cntB('wood'),1];}],['house3',function(){return [cntB('house'),3];}],['field',function(){return [cntB('field'),1];}],
  ['tower',function(){return [cntB('tower'),1];},'defend'],['well',function(){return [cntB('well'),1];}],['poi1',function(){return [Object.keys(found).length,1];}],['market',function(){return [cntB('market'),1];}],['trade1',function(){return [G.traded?1:0,1];}],
  ['pop10',function(){return [villagers.length,10];}],['wave3',function(){return [G.cleared,3];},'defend'],['grow',function(){return [buildings.filter(function(b){return b.t==='house'&&b.lv>1;}).length,1];}],['up1',function(){return [buildings.some(function(b){return b.t!=='house'&&b.lv>1;})?1:0,1];}],['store',function(){return [cntB('store'),1];}],
  ['poi5',function(){return [Object.keys(found).length,5];}],['pop25',function(){return [villagers.length,25];}],['wave10',function(){return [G.cleared,10];},'defend'],['ev5',function(){return [Object.keys(G.seen).length,5];}],
  ['pop40',function(){return [villagers.length,40];}],['poi14',function(){return [Object.keys(found).length,POIK.length];}],['wave20',function(){return [G.cleared,20];},'defend']];
GOALS.push(['rvmeet',function(){return [RIV.filter(function(k){ return poiOf(k)&&rvS(k).met; }).length,1];}],['rvroute',function(){return [RIV.filter(function(k){ return poiOf(k)&&rvS(k).route; }).length,1];}],['rvtop',function(){ var m=0; RIV.forEach(function(k){ if(poiOf(k)) m=Math.max(m,rvS(k).pw); }); return [Math.min(myPower(),Math.ceil(m)+1),Math.ceil(m)+1]; }]);
GOALS.push(['road',function(){return [cntB('road'),10];}],['saw',function(){return [cntB('saw'),1];}],['mill',function(){return [cntB('mill'),1];}],['orchard',function(){return [cntB('orchard'),1];}],['inn',function(){return [cntB('inn'),1];}],['rich',function(){return [buildings.filter(function(b){return b.t==='house'&&b.lv>2;}).length,1];}],['pop60',function(){return [villagers.length,60];}]);
function curGoal(){ while(G.goal<GOALS.length&&GOALS[G.goal][2]&&GOALS[G.goal][2]!==G.mode) G.goal++; return G.goal<GOALS.length?GOALS[G.goal]:null; }
function goalTick(){
  if(G.mode==='demo') return; var g=curGoal(); if(!g) return; var q=g[1](); if(q[0]>=q[1]){ G.goal++; give('gold',RULES.goalGold); toast('done',true); save(); } goalUI();
}
