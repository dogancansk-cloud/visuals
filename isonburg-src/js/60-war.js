/* ---------- haydutlar, kuleler, askerler ---------- */
var foes=[], soldiers=[], arrows=[], spawnQ=[];
function dirName(a){ // ekranda görülen yön
  var dx=Math.cos(a), dy=Math.sin(a), sx=dx-dy, sy=(dx+dy)*0.5, q=Math.atan2(sy,sx); return tx('dir')[((Math.round(q/(Math.PI/4))%8)+8)%8];
}
function planWave(){ // sabah: gece nereden gelecekleri belli olur
  var n=G.cleared+1, a=h2(n,dayNo(),77)*Math.PI*2, C=N/2; G.plan=null;
  if(G.mode!=='defend'||dayNo()<RULES.firstWaveDay||!buildings.length) return;
  // köyden yürünerek ulaşılan, sisin hemen ardındaki kareler
  var hub=buildings[0]; buildings.some(function(b){ if(b.t==='house'){ hub=b; return true; } });
  var best=null; [0.4,0.9,3.2].some(function(tol){
    var f=bfs(hub.x,hub.y,function(x,y,i){
      if(explored[i]&&x>1&&y>1&&x<N-2&&y<N-2) return false; var d=Math.abs(Math.atan2(y-C,x-C)-a); d=Math.min(d,Math.PI*2-d); return d<tol&&Math.hypot(x-hub.x,y-hub.y)>9; },6,openW());
    if(f.length){ best=f[f.length-1]; return true; }
  });
  if(best===null){ // her yer keşfedildiyse ya da ada ise: köyden uzak bir kıyıya ya da açıklığa çıkarlar
    var far=bfs(hub.x,hub.y,function(x,y){ return Math.hypot(x-hub.x,y-hub.y)>13&&(tileAt(x,y)===T.SAND||x<2||y<2||x>N-3||y>N-3); },40,openW());
    if(!far.length) far=bfs(hub.x,hub.y,function(x,y){ return Math.hypot(x-hub.x,y-hub.y)>11; },40,openW());
    if(far.length){ var bd=9, fi; for(fi=0;fi<far.length;fi++){ var fx=far[fi]%N, fy=(far[fi]/N)|0, dd=Math.abs(Math.atan2(fy-C,fx-C)-a); dd=Math.min(dd,Math.PI*2-dd); if(dd<bd){ bd=dd; best=far[fi]; } } }
  }
  if(best===null) return;
  var bx=best%N, by=(best/N)|0; G.plan={n:n,x:bx,y:by,a:Math.atan2(by-hub.y,bx-hub.x)};
}
var _ow=new Uint8Array(N*N);
function openW(){ for(var i=0;i<N*N;i++){ var t=map[i]; _ow[i]=(t===T.GRASS||t===T.SAND||t===T.FOREST)?1:0; } return _ow; }
function startWave(){
  var p=G.plan, n=p.n, rr=rivalRaid(), cnt=Math.max(1,Math.round(RULES.waveBase+n*RULES.waveAdd)+rr.n), i, t=0; G.waveDay=dayNo(); G.waveOn=true; spawnQ.length=0; snd('horn');
  if(n%5===0) spawnQ.push({k:'chief',t:3});
  for(i=0;i<cnt;i++){ spawnQ.push({k:(n>=4&&h2(n,i,8)<0.3)?'axer':'bandit',t:t}); t+=0.7+h2(n,i,9)*0.8; }
  G.speed=1; banner('wavecome',tx('wave')+' '+n+' · '+dirPhrase(p.a)+(rr.who&&rr.n>0?' · '+tx('p_'+rr.who)+' '+tx('rv_raid'):''),'i_bandit',{x:p.x,y:p.y,w:1},true); refreshUI();
}
function dirPhrase(a){ return dirName(a); }
function addFoe(k,x,y){
  var d=FOE[k], m=1+G.plan.n*RULES.waveHp;
  foes.push({k:k,x:x+0.5+(Math.random()-0.5)*0.8,y:y+0.5+(Math.random()-0.5)*0.8,hp:d.hp*m,max:d.hp*m,dmg:d.dmg*m,cd:0,state:'think',path:null,pi:0,face:1,back:false,ph:Math.random()*4,rt:0,ox:(Math.random()-0.5)*0.5,oy:(Math.random()-0.5)*0.5});
}
function isTarget(b){ return b.t!=='field'&&b.t!=='wall'&&b.t!=='gate'&&b.t!=='road'; }
function foeThink(f){
  f.tb=null;
  var hit=null, pr=function(x,y){ for(var i=0;i<buildings.length;i++){ var b=buildings[i]; if(isTarget(b)&&touches(b,x,y)){ hit=b; return true; } } return false; };
  var X=Math.floor(f.x), Y=Math.floor(f.y), r=bfs(X,Y,pr,1,walkB);
  if(!r.length) r=bfs(X,Y,pr,1,walkW);       // yol yok: suru yıkacak
  if(!r.length){ f.state='flee'; foeFlee(f); return; }
  f.path=pathTo(r[0]); f.pi=1; f.goalB=hit; f.state='walk'; f.rt=2.5;
}
function foeFlee(f){
  var X=Math.floor(f.x), Y=Math.floor(f.y), r=bfs(X,Y,function(x,y,i){ return !explored[i]||x<1||y<1||x>N-2||y>N-2; },1,walkW);
  f.state='flee'; f.tb=null; if(r.length){ f.path=pathTo(r[0]); f.pi=1; } else f.dead=true;
}
function hurt(b,d){
  b.hp-=d; b.hit=performance.now(); snd('bash',b.x+0.5,b.y+0.5,0.16); puff(b.x+DEF[b.t].s/2,b.y+DEF[b.t].s/2,3,'#cdbfa0',6);
  if(b.hp<=0&&!b.dead) ruin(b);
}
function ruin(b){
  var i=buildings.indexOf(b); if(i<0) return; var s=DEF[b.t].s;
  buildings.splice(i,1); b.dead=true; if(cardSel&&cardSel.b===b) cardSel=null; fireAll(b);
  snd('crash',b.x+s/2,b.y+s/2); removeResidents(b); puff(b.x+s/2,b.y+s/2,26,'#8c8274',4); puff(b.x+s/2,b.y+s/2,10,'#e2813a',6); rebuild();
  addSpecial('rubble',b.x+(s>1?1:0),b.y+(s>1?1:0)); shake=performance.now();
  if(b.t!=='wall') toast('lostb'); refreshUI();
  if(G.mode==='defend'&&!buildings.some(function(q){ return q.t==='house'; })) lose();
}
function killFoe(f){ f.dead=true; puff(f.x,f.y,9,f.k==='chief'?'#d9b860':'#9a9088',4); if(f.k==='chief') give('gold',10,f.x,f.y); }
function addSoldier(b,i,wait){ soldiers.push({b:b,i:i,x:b.x+1.5,y:b.y+1.5,hp:RULES.soldierHp,max:RULES.soldierHp,wait:wait||0,hidden:true,state:'idle',path:null,pi:0,cd:0,rt:0,face:1,back:false,ph:Math.random()*4,ox:0,oy:0}); }
function rallyOf(b){ return b.rally&&b.rally.length?b.rally:[b.x+1,b.y+2]; }
function soldierTo(s,x,y,k){
  var f=bfs(Math.floor(s.x),Math.floor(s.y),function(a,b){ return Math.abs(a-x)<=k&&Math.abs(b-y)<=k; },1); if(!f.length) return false;
  s.path=pathTo(f[0]); s.pi=1; return true;
}
function simWar(dt){
  var i,j,f,p=phase();
  // dalga düzeni
  if(G.plan&&!G.waveOn&&G.waveDay!==dayNo()&&p>=RULES.waveStart&&p<RULES.waveEnd) startWave();
  for(i=spawnQ.length-1;i>=0;i--){ spawnQ[i].t-=dt; if(spawnQ[i].t<=0){ addFoe(spawnQ[i].k,G.plan.x,G.plan.y); spawnQ.splice(i,1); } }
  if(G.waveOn&&p>=RULES.waveEnd){ spawnQ.length=0; foes.forEach(function(q){ if(q.state!=='flee') foeFlee(q); }); }
  if(G.waveOn&&!spawnQ.length&&!foes.length){
    G.waveOn=false; G.cleared=G.plan.n; G.plan=null; snd('win'); var g=Math.round(RULES.waveGold+G.cleared*2); give('gold',g); banner('waveclear','+'+g,'i_gold'); save();
    if(G.cleared>=RULES.waves&&!G.won){ G.won=true; showEnd('win'); }
    refreshUI();
  }
  // haydutlar
  for(i=foes.length-1;i>=0;i--){
    f=foes[i]; if(f.dead||f.hp<=0){ if(!f.dead) killFoe(f); foes.splice(i,1); continue; }
    var d=FOE[f.k]; f.cd-=dt; f.rt-=dt;
    if(f.state==='flee'){ var m=moveOn(f,d.sp*1.7*dt,walkW); if(m===true||m==='blok') f.dead=true; continue; }
    var s=null; for(j=0;j<soldiers.length;j++) if(!soldiers[j].hidden&&Math.hypot(soldiers[j].x-f.x,soldiers[j].y-f.y)<1.15){ s=soldiers[j]; break; }
    if(s){ faceTo(f,s.x,s.y); f.state='hit'; if(f.cd<=0){ f.cd=d.cd; f.sw=performance.now(); s.hp-=f.dmg; s.hit=performance.now(); snd('clang',s.x,s.y,0.13); } continue; }
    if(f.tb&&!f.tb.dead){ faceTo(f,f.tb.x+DEF[f.tb.t].s/2,f.tb.y+DEF[f.tb.t].s/2); f.state='hit'; if(f.cd<=0){ f.cd=d.cd; f.sw=performance.now(); hurt(f.tb,f.dmg); } if(f.rt<=0&&(f.tb.t==='wall'||f.tb.t==='gate')) f.rt=6; continue; }
    if(f.state!=='walk'||!f.path||f.rt<=0){ foeThink(f); if(f.state!=='walk') continue; }
    var r=moveOn(f,d.sp*dt,walkB);
    if(r==='blok'){ var n=f.path[f.pi], b=occ[n]?buildings[occ[n]-1]:null; if(b){ f.tb=b; f.state='hit'; f.rt=6; } else f.state='think'; }
    else if(r===true){ if(f.goalB&&!f.goalB.dead&&touches(f.goalB,Math.floor(f.x),Math.floor(f.y))) f.tb=f.goalB; else f.state='think'; }
  }
  // kuleler
  for(i=0;i<buildings.length;i++){
    var t=buildings[i]; if(t.t!=='tower') continue; t.cd=(t.cd||0)-dt; if(t.cd>0||!foes.length) continue;
    var best=null,bd=RULES.towerRange+(t.lv-1)*RULES.upRange; for(j=0;j<foes.length;j++){ f=foes[j]; var q=Math.hypot(f.x-t.x-0.5,f.y-t.y-0.5); if(q<bd&&explored[Math.floor(f.y)*N+Math.floor(f.x)]){ bd=q; best=f; } }
    if(best){ t.cd=RULES.towerCd; snd('arrow',t.x+0.5,t.y+0.5,0.1); arrows.push({d:RULES.towerDmg*(1+(t.lv-1)*RULES.upTower),x:t.x+0.5,y:t.y+0.5,z:36,f:best,t:0,m:0.18+bd*0.07}); }
  }
  for(i=arrows.length-1;i>=0;i--){ var a=arrows[i]; a.t+=dt; if(a.t>=a.m){ if(!a.f.dead){ a.f.hp-=a.d; a.f.hit=performance.now(); snd('hit',a.f.x,a.f.y,0.09); } arrows.splice(i,1); } }
  // askerler
  for(i=0;i<soldiers.length;i++){
    s=soldiers[i]; s.cd-=dt; s.rt-=dt;
    if(s.hidden){ s.wait-=dt; if(s.wait<=0){ var dt2=doorTile(s.b); if(dt2<0){ s.wait=2; continue; } s.x=(dt2%N)+0.5; s.y=((dt2/N)|0)+0.5; s.hp=s.max; s.hidden=false; s.path=null; s.rt=0; } continue; }
    if(s.hp<=0){ puff(s.x,s.y,8,'#9fb4cc',4); s.hidden=true; s.wait=RULES.soldierRespawn; continue; }
    var ra=rallyOf(s.b), foe=null; bd=5.5;
    for(j=0;j<foes.length;j++){ f=foes[j]; if(f.state==='flee'||!explored[Math.floor(f.y)*N+Math.floor(f.x)]) continue; q=Math.min(Math.hypot(f.x-s.x,f.y-s.y),Math.hypot(f.x-ra[0]-0.5,f.y-ra[1]-0.5)); if(q<bd){ bd=q; foe=f; } }
    if(foe){
      q=Math.hypot(foe.x-s.x,foe.y-s.y);
      if(q<1.2){ s.path=null; s.state='hit'; faceTo(s,foe.x,foe.y); if(s.cd<=0){ s.cd=0.9; s.sw=performance.now(); foe.hp-=RULES.soldierDmg; foe.hit=performance.now(); snd('clang',foe.x,foe.y,0.13); } continue; }
      if(s.rt<=0){ s.rt=0.45; if(!soldierTo(s,Math.floor(foe.x),Math.floor(foe.y),1)) foe=null; }
    }
    if(!foe){
      if(s.hp<s.max) s.hp=Math.min(s.max,s.hp+4*dt);
      if(s.rt<=0){ s.rt=1.2; var sl=bfs(ra[0],ra[1],function(){ return true; },s.i+2), tg=sl[s.i+1]||sl[0]; if(tg!==undefined&&walk[tg]){ var gx=tg%N, gy=(tg/N)|0; if(Math.floor(s.x)!==gx||Math.floor(s.y)!==gy) soldierTo(s,gx,gy,0); } }
    }
    if(s.path){ s.state='walk'; r=moveOn(s,1.75*dt,walk); if(r) s.path=null; } else s.state='idle';
  }
  // sakin zamanda onarım
  if(!foes.length) for(i=0;i<buildings.length;i++){ b=buildings[i]; if(b.hp<DEF[b.t].hp) b.hp=Math.min(DEF[b.t].hp,b.hp+RULES.regen*dt); }
}
function faceTo(v,x,y){ var dx=x-v.x, dy=y-v.y; if(Math.abs(dx-dy)>0.05) v.face=(dx-dy)>0?1:-1; v.back=(dx+dy)<-0.3; }
function lose(){ if(G.over) return; G.over=true; G.paused=true; showEnd('lose'); }
