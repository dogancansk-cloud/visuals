/* ---------- yol bulma ---------- */
var villagers=[], walk=new Uint8Array(N*N), walkB=new Uint8Array(N*N), walkW=new Uint8Array(N*N), walkT=new Uint8Array(N*N), walkDirty=false, jobT=0, needsT=0;
var bfsPrev=new Int32Array(N*N), bfsStamp=new Uint32Array(N*N), bfsQ=new Int32Array(N*N), bfsGen=0;
var DIRS=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
var roadAt=new Uint8Array(N*N), roadN=0, dDist=new Int32Array(N*N), bfsFin=new Uint32Array(N*N), dQ=[]; for(var dqi=0;dqi<16;dqi++) dQ.push([]);
function recalcWalk(){ // walk: köylü, walkB: haydut, walkW: haydut (surları yıkarak)
  walkDirty=false; roadN=0;
  for(var i=0;i<N*N;i++){
    var t=map[i], ok=(t===T.GRASS||t===T.SAND||t===T.FOREST)&&!poiMap[i], b=occ[i]?buildings[occ[i]-1]:null, flat=b&&DEF[b.t].flat;
    walk[i]=(ok&&explored[i]&&(!b||flat||b.t==='gate'))?1:0;
    walkT[i]=(ok&&explored[i]&&!(b&&b.t==='wall'))?1:0;   // sıkışık köyde binaların arasından (içinden) geçilir, surdan geçilmez
    walkB[i]=(ok&&(!b||flat))?1:0;
    walkW[i]=(ok&&(!b||flat||b.t==='wall'||b.t==='gate'))?1:0;
    roadAt[i]=b&&b.t==='road'?1:0; roadN+=roadAt[i];
  }
}
// en yakın uygun kareleri bulur (genişlik öncelikli arama); yol için hemen ardından pathTo çağrılır
function bfs(sx,sy,pred,want,wm){
  if(sx<0||sy<0||sx>=N||sy>=N) return [];
  wm=wm||walk; if(roadN&&(wm===walk||wm===walkT)) return bfsRoad(sx,sy,pred,want,wm);
  bfsGen++; var h=0,t=0,out=[],s=sy*N+sx; bfsStamp[s]=bfsGen; bfsPrev[s]=-1; bfsQ[t++]=s;
  while(h<t){
    var c=bfsQ[h++], cx=c%N, cy=(c/N)|0;
    if((wm[c]||c===s)&&pred(cx,cy,c)){ out.push(c); if(out.length>=want) break; }
    for(var k=0;k<8;k++){
      var nx=cx+DIRS[k][0], ny=cy+DIRS[k][1];
      if(nx<0||ny<0||nx>=N||ny>=N) continue;
      var ni=ny*N+nx; if(bfsStamp[ni]===bfsGen||!wm[ni]) continue;
      if(k>3&&(!wm[cy*N+nx]||!wm[ny*N+cx])) continue;
      bfsStamp[ni]=bfsGen; bfsPrev[ni]=c; bfsQ[t++]=ni;
    }
  }
  return out;
}
// yol varken köylüler için: yol kareleri ucuz sayılır, en kısa değil en hızlı yol bulunur
function bfsRoad(sx,sy,pred,want,wm){
  bfsGen++; var out=[], s=sy*N+sx, cur=0, left=1, i; for(i=0;i<16;i++) dQ[i].length=0;
  bfsStamp[s]=bfsGen; bfsPrev[s]=-1; dDist[s]=0; dQ[0].push(s);
  while(left>0){
    var q=dQ[cur&15]; if(!q.length){ cur++; continue; }
    var c=q.pop(); left--; if(bfsFin[c]===bfsGen||dDist[c]!==cur) continue; bfsFin[c]=bfsGen;
    var cx=c%N, cy=(c/N)|0;
    if((wm[c]||c===s)&&pred(cx,cy,c)){ out.push(c); if(out.length>=want) break; }
    for(var k=0;k<8;k++){
      var nx=cx+DIRS[k][0], ny=cy+DIRS[k][1]; if(nx<0||ny<0||nx>=N||ny>=N) continue;
      var ni=ny*N+nx; if(bfsFin[ni]===bfsGen||!wm[ni]) continue;
      if(k>3&&(!wm[cy*N+nx]||!wm[ny*N+cx])) continue;
      var nd=cur+(roadAt[ni]?(k>3?6:4):(k>3?8:6));
      if(bfsStamp[ni]===bfsGen&&dDist[ni]<=nd) continue;
      bfsStamp[ni]=bfsGen; dDist[ni]=nd; bfsPrev[ni]=c; dQ[nd&15].push(ni); left++;
    }
  }
  return out;
}
function pathTo(idx){ var p=[]; while(idx!==-1){ p.push(idx); idx=bfsPrev[idx]; } p.reverse(); return p; }
function touches(b,x,y){ var s=DEF[b.t].s; if(x<b.x-1||x>b.x+s||y<b.y-1||y>b.y+s) return false; return (x>=b.x&&x<b.x+s)!==(y>=b.y&&y<b.y+s); }
function adjPred(b){ return function(x,y){ return touches(b,x,y); }; }
function doorTile(b){
  var s=DEF[b.t].s, best=-1, bs=-1, x, y;
  for(y=b.y-1;y<=b.y+s;y++)for(x=b.x-1;x<=b.x+s;x++){
    if((x>=b.x&&x<b.x+s)===(y>=b.y&&y<b.y+s)) continue;
    if(x<0||y<0||x>=N||y>=N||!walk[y*N+x]) continue;
    if(x+y>bs){ bs=x+y; best=y*N+x; }
  }
  return best;
}
// yol boyunca ilerletir; varınca true. blk: önündeki kare kapandıysa 'blok'
function moveOn(v,rem,wm){
  if(roadN&&(wm===walk||wm===walkT)&&roadAt[(v.y|0)*N+(v.x|0)]) rem*=RULES.roadSpeed;
  while(rem>0&&v.pi<v.path.length){
    var n=v.path[v.pi]; if(!wm[n]) return 'blok';
    var dx=(n%N)+0.5+(v.ox||0)-v.x, dy=((n/N)|0)+0.5+(v.oy||0)-v.y, d=Math.hypot(dx,dy);
    if(Math.abs(dx-dy)>0.02) v.face=(dx-dy)>0?1:-1;
    if(Math.abs(dx+dy)>0.02) v.back=(dx+dy)<0;
    if(d<=rem){ v.x+=dx; v.y+=dy; v.pi++; rem-=d; if(v.home&&wear[n]<1&&!roadAt[n]) wear[n]=Math.min(1,wear[n]+0.012); }
    else{ v.x+=dx/d*rem; v.y+=dy/d*rem; rem=0; }
  }
  return v.pi>=v.path.length;
}

/* ---------- köylüler ---------- */
function gatherPred(b,far2){
  var cx=b.x, cy=b.y;
  if(b.t==='field') return function(x,y){ return x>=cx&&x<cx+2&&y>=cy&&y<cy+2; };
  if(b.t==='wood'){ var R=far2?15:7; return function(x,y,i){ return map[i]===T.FOREST&&!cutD[i]&&Math.abs(x-cx)<=R&&Math.abs(y-cy)<=R; }; }
  var need=(b.t==='quarry')?T.ROCK:T.WATER;
  return function(x,y){ return Math.abs(x-cx)<=3&&Math.abs(y-cy)<=3&&(tileAt(x-1,y)===need||tileAt(x+1,y)===need||tileAt(x,y-1)===need||tileAt(x,y+1)===need); };
}
function popOf(b){ var p=DEF[b.t].pop||0; return p?p+b.lv-1:0; }
function taxNow(){ var t=0; for(var i=0;i<villagers.length;i++) t+=RULES.taxMul[villagers[i].home.lv-1]||1; return Math.round(t*RULES.tax*G.happy); }   // köylü, zanaatkâr, tüccar
function addVillager(b,t){
  villagers.push({home:b,job:null,x:b.x+0.5,y:b.y+0.5,hidden:true,state:'rest',t:t,look:'v'+((Math.random()*6)|0),ph:Math.random()*4,face:1,back:false,carry:null,path:null,pi:0,
    ox:(Math.random()-0.5)*0.36,oy:(Math.random()-0.5)*0.36});
}
function spawnFor(b,loaded){
  var n=popOf(b), i;
  for(i=0;i<n;i++) addVillager(b,loaded?Math.random()*3:0.7+i*1.3);
  if(DEF[b.t].soldiers) for(i=0;i<DEF[b.t].soldiers+b.lv-1;i++) addSoldier(b,i,loaded?0:2+i*2);
  if(n) updateBar();
}
function quit(v){ var j=v.job; v.job=null; if(j&&j.ws){ var i=j.ws.indexOf(v); if(i>=0) j.ws.splice(i,1); } }
function fireAll(b){ (b.ws||[]).slice().forEach(quit); }
function removeResidents(b){
  for(var i=villagers.length-1;i>=0;i--){
    var v=villagers[i]; if(v.home!==b) continue;
    v.dead=true; quit(v); if(lostV===v) lostV=null;
    villagers.splice(i,1);
  }
  for(i=soldiers.length-1;i>=0;i--) if(soldiers[i].b===b) soldiers.splice(i,1);
}
function go(v,pred,arr,want){
  var f=bfs(Math.floor(v.x),Math.floor(v.y),pred,want||1); v.thru=false;
  if(!f.length){ f=bfs(Math.floor(v.x),Math.floor(v.y),pred,want||1,walkT); v.thru=true; if(!f.length) return false; }
  v.path=pathTo(f[(Math.random()*f.length)|0]); v.pi=1; v.pred=pred; v.arr=arr; v.state='walk';
  return true;
}
function fail(v){ v.carry=null; v.path=null; v.hidden=true; v.state='rest'; v.t=3; }
function goHome(v){ if(!go(v,adjPred(v.home),'home')) fail(v); }
function nearestB(type,x,y,r){
  var best=null, bd=r||40;
  for(var i=0;i<buildings.length;i++){ var b=buildings[i]; if(b.t!==type) continue; var d=Math.hypot(b.x-x,b.y-y); if(d<=bd){ bd=d; best=b; } }
  return best;
}
function inpOk(c){ if(free()) return true; for(var k in c) if(res[k]-c[k]<RULES.inpKeep) return false; return true; }   // depodaki son birkaç girdi köye kalır
function startGather(v){
  var j=v.job, d=DEF[j.t];
  if(d.at){ // iş yerinde çalışanlar (hızar, değirmen, bahçe): girdiyi depodan alır
    if(!free()&&res[d.job]>=cap){ j.nores=false; return false; }
    if(d.inp&&!inpOk(d.inp)){ j.nores=true; return false; }
    if(!go(v,adjPred(j),'gather',3)){ j.nores=true; return false; }
    if(d.inp) payC(d.inp); j.nores=false; return true;
  }
  if(go(v,gatherPred(j),'gather',j.t==='field'?4:5)){ j.nores=false; return true; }
  if(j.t==='wood'&&go(v,gatherPred(j,true),'gather',5)){ j.nores=false; return true; }   // yakında ağaç kalmadıysa daha uzağa yürür
  j.nores=true; return false;
}
function errand(v){
  var m=nearestB('market',v.x,v.y), w=nearestB('well',v.x,v.y), opts=['wander'];
  if(m) opts.push('market','market'); if(w) opts.push('well');
  var o=opts[(Math.random()*opts.length)|0];
  if(o==='market'&&go(v,adjPred(m),'market')){ v.target=m; return; }
  if(o==='well'&&go(v,adjPred(w),'well')){ v.target=w; return; }
  var hx2=v.home.x, hy2=v.home.y;
  if(go(v,function(x,y){ return Math.abs(x-hx2)<=7&&Math.abs(y-hy2)<=7&&Math.random()<0.05; },'idle')) return;
  fail(v);
}
function decide(v){
  if(v.job&&v.job.dead) quit(v);
  if(v.job&&!v.breakNow&&startGather(v)) return;
  v.breakNow=false;
  errand(v);
}
function arrive(v){
  var a=v.arr; v.path=null;
  if(a==='gather'){ v.state='work'; v.t=RULES.work[v.job?DEF[v.job.t].job:'wood']*workMul(v.job?DEF[v.job.t].job:'wood')*(0.8+Math.random()*0.4)*((v.job&&v.job.t==='field'&&G.drought)?2:1);
    if(v.job&&DEF[v.job.t].at){ var jb=v.job, js=DEF[jb.t].s; faceTo(v,jb.x+js/2,jb.y+js/2); }
    else if(v.job&&v.job.t!=='field'){ var need=v.job.t==='wood'?T.FOREST:(v.job.t==='quarry'?T.ROCK:T.WATER), x=Math.floor(v.x), y=Math.floor(v.y); // işine dönük dursun
      [[1,0,1,false],[0,1,-1,false],[-1,0,-1,true],[0,-1,1,true]].some(function(q){ if(tileAt(x+q[0],y+q[1])===need){ v.face=q[2]; v.back=q[3]; return true; } }); } }
  else if(a==='deliver'){
    var j=v.job, kind=v.carry; v.carry=null;
    if(j&&!j.dead&&kind){ gain(kind,1,j); j.made=(j.made||0)+1; }
    if(Math.random()<RULES.errandChance) v.breakNow=true;
    decide(v);
  }
  else if(a==='market'||a==='well'){ v.state='wait'; v.t=1.5; v.waitFor=a; }
  else if(a==='idle'){ if(!free()&&res.wood<5&&!cntB('wood')) give('wood',1,v.x,v.y);   // odunsuz kalınca köylüler dal toplar, oyun kilitlenmez
    v.state='wait'; v.t=1+Math.random()*2; v.waitFor='idle'; }
  else{ v.carry=null; v.hidden=true; v.state='rest'; v.t=v.job?1+Math.random():2+Math.random()*4; }
}
var WSND={wood:'chop',quarry:'pick',field:'reap',fisher:'splash',saw:'chop',mill:'reap',orchard:'reap'};
function afterWork(v){
  var j=v.job;
  if(!j||j.dead){ quit(v); decide(v); return; }
  if(DEF[j.t].at) puff(v.x,v.y,3,j.t==='saw'?'#e8d9a0':'#f2ead8',2);
  else if(j.t==='field'){ j.st=((j.st||0)+1)%4; if(j.st===1&&!G.drought) puff(v.x,v.y,3,'#d8c27a'); }
  else if(j.t==='wood'){ puff(v.x,v.y,4,'#7fb05a',8); chop(Math.floor(v.y)*N+Math.floor(v.x),1); } else if(j.t==='quarry') puff(v.x,v.y,4,'#c8c4b4',3); else puff(v.x,v.y,3,'#bfe3f0',1);
  v.carry=DEF[j.t].job;
  if(!go(v,adjPred(j),'deliver')) fail(v);
}
function afterWait(v){
  var b=v.target;
  if(v.waitFor==='market'&&b&&!b.dead){
    var f=(res.wheat>=res.fish)?'wheat':'fish';
    if(v.shop!==dayNo()&&(free()||res.wheat+res.fish>villagers.length*RULES.food+4)&&(free()||res[f]>0)){ v.shop=dayNo(); if(!free()){ res[f]--; flow(f,-1); } gain('gold',RULES.marketGold*b.lv,b); b.sold=(b.sold||0)+1; v.carry='sack'; }
  }else if(v.waitFor==='well'&&b&&!b.dead){ b.visits=(b.visits||0)+1; v.carry='bucket'; }
  v.target=null; goHome(v);
}
function assignJobs(){
  for(var i=0;i<buildings.length;i++){
    var b=buildings[i]; if(!DEF[b.t].job) continue;
    if(!b.ws) b.ws=[];
    if(b.ws.length<b.lv){   // her seviye bir işçi daha
      var best=null, bd=1e9;
      for(var k=0;k<villagers.length;k++){ var v=villagers[k]; if(v.job||v===lostV) continue; var d=Math.hypot(v.home.x-b.x,v.home.y-b.y); if(d<bd){ bd=d; best=v; } }
      if(best){ best.job=b; b.ws.push(best); if(best.state==='rest') best.t=Math.min(best.t,0.4); }
    }
    b.issue=!b.ws.length?'i_nowork':(b.nores?'i_nores':null);
  }
}
function foeNear(x,y,r){ for(var i=0;i<foes.length;i++) if(Math.abs(foes[i].x-x)<r&&Math.abs(foes[i].y-y)<r&&!foes[i].dead) return foes[i]; return null; }
function simPeople(dt){
  jobT-=dt; if(jobT<=0){ jobT=0.5; assignJobs(); }
  for(var i=0;i<villagers.length;i++){
    var v=villagers[i]; if(v===lostV) continue;
    var sp=RULES.speed*(0.85+0.3*(v.home.happy===undefined?1:v.home.happy))*(v.home.sick?0.5:1);
    if(foes.length&&!v.hidden){ // haydut görünce eve kaç
      if(!v.flee&&foeNear(v.x,v.y,5)){ v.flee=true; v.carry=null; if(!go(v,adjPred(v.home),'home')) fail(v); }
      if(v.flee) sp*=1.5;
    }
    if(v.state==='rest'){
      v.flee=false; v.t-=dt;
      if(v.t<=0){ if(foes.length&&foeNear(v.home.x,v.home.y,8)){ v.t=2; continue; }
        var a=doorTile(v.home); if(a<0){ v.x=v.home.x+0.5; v.y=v.home.y+0.5; } else { v.x=(a%N)+0.5; v.y=((a/N)|0)+0.5; } v.hidden=false; decide(v); }
    }
    else if(v.state==='walk'){ var m=moveOn(v,sp*dt,v.thru?walkT:walk); if(m==='blok'){ if(!go(v,v.pred,v.arr)) fail(v); } else if(m) arrive(v); }
    else if(v.state==='work'){ v.t-=dt*(v.home.sick?0.5:1); v.sn=(v.sn||0.3)-dt; if(v.sn<=0&&v.job){ v.sn=v.job.t==='fisher'?1.8:0.64; snd(WSND[v.job.t],v.x,v.y,0.13); } if(v.t<=0) afterWork(v); }
    else if(v.state==='wait'){ v.t-=dt; if(v.t<=0) afterWait(v); }
  }
}

/* ---------- orman: kesilen ağaç kütük olur, birkaç günde yeniden büyür ---------- */
var treeN=new Uint8Array(N*N), cutD=new Uint16Array(N*N);
function treesLook(){ for(var i=0;i<statics.length;i++){ var o=statics[i], k=o.y*N+o.x; if(map[k]!==T.FOREST) continue; if(!o.n0) o.n0=o.n; o.n=!cutD[k]?o.n0:(dayNo()-cutD[k]>=RULES.regrow-1&&RULES.regrow>1?(mapK()==='frost'?'sbush':'bush'):'stump'); } dirty=true; }
function chop(k,n){ if(map[k]!==T.FOREST||cutD[k]) return; treeN[k]=Math.min(250,treeN[k]+n); if(treeN[k]>=RULES.treeWood){ treeN[k]=0; cutD[k]=dayNo(); puff((k%N)+0.5,((k/N)|0)+0.5,12,'#5f9a4a',12); treesLook(); } }
function regrow(){ for(var i=0;i<N*N;i++) if(cutD[i]&&dayNo()-cutD[i]>=RULES.regrow) cutD[i]=0; treesLook(); }
function wellNear(x,y){ for(var i=0;i<buildings.length;i++){ var b=buildings[i]; if(b.t==='well'&&Math.hypot(b.x-x,b.y-y)<=RULES.wellR+(b.lv-1)*3) return true; } return false; }

/* ---------- ihtiyaçlar ---------- */
function updateNeeds(){
  var sum=0,n=0;
  for(var i=0;i<buildings.length;i++){
    var b=buildings[i]; if(b.t!=='house') continue;
    var q={water:wellNear(b.x,b.y),food:!!G.foodOk&&(free()||res.wheat+res.fish>0||dayNo()<2),market:!!nearestB('market',b.x,b.y,RULES.marketR)};
    if(G.mode==='defend') q.safe=!!nearestB('tower',b.x,b.y,RULES.towerR);
    var ok=0,tot=0; for(var k in q){ tot++; if(q[k]) ok++; }
    b.need=q; b.happy=ok/tot; b.wish=b.lv===2?{bread:!!G.breadOk,fruit:!!G.fruitOk,inn:!!nearestB('inn',b.x,b.y,RULES.innR)}:null; b.sick=!!G.plague&&!q.water; sum+=b.happy; n++;
  }
  G.happy=n?sum/n:1;
}
function dailyTurn(){ // her sabah
  if(!free()&&!cntB('house')) res.wood=Math.max(res.wood,20);
  var need=Math.ceil(villagers.length*RULES.food), had=res.wheat+res.fish+res.fruit+res.bread*RULES.breadFood, tax=taxNow(), pay=0, h2=0; buildings.forEach(function(b){ if(b.t==='house'&&b.lv>1) h2++; });
  if(villagers.length&&tax) give('gold',tax);
  if(!free()) soldiers.forEach(function(s){ if(res.gold>=RULES.soldierPay){ res.gold-=RULES.soldierPay; pay+=RULES.soldierPay; } else { s.hidden=true; s.wait=RULES.day; } }); if(pay) flow('gold',-pay);
  G.morn={route:rivalDay(),tax:tax,eat:free()?0:Math.min(need,had),need:need,pay:pay,short:!free()&&soldiers.some(function(s){ return s.hidden&&s.wait>=RULES.day; })};
  if(!free()&&villagers.length){
    var fu=Math.min(res.fruit,h2); res.fruit-=fu; flow('fruit',-fu); G.fruitOk=h2>0&&fu>=h2;   // büyük evler günde bir meyve ve bir ekmek ister
    var left=need, br=Math.min(res.bread,Math.ceil(left/RULES.breadFood)); left=Math.max(0,left-br*RULES.breadFood); res.bread-=br; flow('bread',-br); G.breadOk=h2>0&&br>=h2;
    var a=Math.min(res.wheat,Math.ceil(left/2)), f=Math.min(res.fish,left-a); a=Math.min(res.wheat,left-f); left-=a+f; var f2=Math.min(res.fruit,left); res.wheat-=a; res.fish-=f; res.fruit-=f2; flow('wheat',-a); flow('fish',-f); flow('fruit',-f2);
    G.foodOk=had-fu>=need;
  }else{ G.foodOk=true; G.breadOk=G.fruitOk=free(); }
  G.drought=false; G.plague=false;
  updateNeeds(); var grew=false;
  buildings.forEach(function(b){
    b.crop=0; b.hp=DEF[b.t].hp;
    if(b.t==='house'&&b.lv===1){ if(b.happy>=1){ b.ok=(b.ok||0)+1; if(b.ok>=RULES.upgradeDays){ b.lv=2; b.ok=0; b.born=performance.now(); addVillager(b,1); puff(b.x+0.5,b.y+0.5,14,'#e8d8a8',6); grew=true; } } else b.ok=0; }
    else if(b.t==='house'&&b.lv===2){ var w=b.wish; if(b.happy>=1&&w&&w.bread&&w.fruit&&w.inn){ b.ok=(b.ok||0)+1; if(b.ok>=RULES.richDays&&(free()||res.plank>=RULES.growPlank)){ if(!free()){ res.plank-=RULES.growPlank; flow('plank',-RULES.growPlank); } b.lv=3; b.ok=0; b.born=performance.now(); addVillager(b,1); puff(b.x+0.5,b.y+0.5,16,'#ffe08a',7); grew=true; } } else b.ok=0; }
  });
  regrow(); G.fy=G.fl||{i:{},o:{}}; G.fl={i:{},o:{}}; morning(grew);
  for(var i=0;i<N*N;i++) if(wear[i]>0) wear[i]*=0.9;
  updateNeeds(); updateBar();
}
