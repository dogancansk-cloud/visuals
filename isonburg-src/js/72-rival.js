/* ---------- komşu beylikler: haritanın uzağında büyüyen iki köy; hediye, ticaret yolu, yardım, akın ---------- */
var RIV=['riv0','riv1'];
function isRiv(k){ return k==='riv0'||k==='riv1'; }
function rvS(k){ if(!G.rv) G.rv={}; if(!G.rv[k]) G.rv[k]={rel:G.mode==='defend'?35:50,pw:12,route:0,gift:0,aid:0,met:0}; return G.rv[k]; }
function rvLv(k){ var p=rvS(k).pw; return p<40?1:(p<100?2:3); }
function rvBase(){ return G.mode==='defend'?35:50; }
function relKey(r){ return r<25?'rv_r0':(r<45?'rv_r1':(r<65?'rv_r2':(r<85?'rv_r3':'rv_r4'))); }
function myPower(){ var n=0; buildings.forEach(function(b){ if(!DEF[b.t].line&&b.t!=='field') n++; }); return Math.round(villagers.length*1.5+n*2); }
function knownPoi(k){ return isRiv(k)?!!rvS(k).met:!!found[k]; }
// köyden yürünerek ulaşılan kara
function landReach(){
  var r=new Uint8Array(N*N), c=(N>>1)*N+(N>>1), q=[c], h, k, D=[[1,0],[-1,0],[0,1],[0,-1]]; r[c]=1;
  for(h=0;h<q.length;h++){ var x=q[h]%N, y=(q[h]/N)|0; for(k=0;k<4;k++){ var X=x+D[k][0], Y=y+D[k][1], i=Y*N+X; if(X<0||Y<0||X>=N||Y>=N||r[i]) continue; var t=map[i]; if(t===T.GRASS||t===T.SAND||t===T.FOREST){ r[i]=1; q.push(i); } } }
  return r;
}
// iki beylik: köyden uzak, birbirinden uzak, yürünerek ulaşılan 3×3 açıklık
function placeRivals(base,blocked){
  var out=base.filter(function(p){ return !isRiv(p.k); }), C=N/2-0.5, reach=landReach(), sites=[];
  RIV.forEach(function(k,idx){
    var best=null, bs=-1, x, y, ax, ay;
    for(var pass=0;pass<3&&!best;pass++) for(y=4;y<N-4;y++)for(x=4;x<N-4;x++){
      var d=Math.hypot(x-C,y-C); if(pass===0?(d<24||d>33):(pass===1?(d<19||d>38):d<15)) continue;
      var ok=true; for(ay=-1;ay<=1&&ok;ay++)for(ax=-1;ax<=1;ax++){ var i=(y+ay)*N+x+ax, t=map[i]; if((t!==T.GRASS&&t!==T.FOREST)||(blocked&&blocked[i])||!reach[i]||poiMap[i]){ ok=false; break; } }
      if(!ok) continue;
      var md=99, j; for(j=0;j<out.length;j++) md=Math.min(md,Math.hypot(out[j].x-x,out[j].y-y)); if(md<(pass<2?7:5)) continue;
      for(j=0;j<sites.length;j++) if(Math.hypot(sites[j].x-x,sites[j].y-y)<(pass<2?26:15)) ok=false; if(!ok) continue;
      var s=h2(x,y,170+idx+mapId*7); if(s>bs){ bs=s; best={k:k,x:x,y:y}; }
    }
    if(best){ out.push(best); sites.push(best); }
  });
  return out;
}
// büyüdükçe kalabalıklaşan köy; ön köşe sancağa ayrılır
var RLAY=[null,[['tower',0,0],['house0',-1,0],['house1',0,1]],
  [['tower',0,0],['house0',-1,0],['house1',0,1],['house2',1,-1],['well',1,0],['big0',-1,1]],
  [['tower',0,0],['big1',-1,0],['big2',0,1],['house2',1,-1],['well',1,0],['big0',-1,1],['house0',-1,-1],['rich0',0,-1]]];
function rivObjs(p,out){
  var idx=RIV.indexOf(p.k), L=RLAY[G.mode==='demo'?1:rvLv(p.k)];
  L.forEach(function(q,i){ out.push({x:p.x+q[1],y:p.y+q[2],d:p.x+q[1]+p.y+q[2]+0.5,n:q[0],jx:0,jy:0,poi:i===0?p:null,rv:1}); });
  out.push({x:p.x+1,y:p.y+1,d:p.x+p.y+2.5,n:'rban'+idx,jx:0,jy:0,rv:1});
}
function meetRival(po){ var s=rvS(po.k); if(s.met) return; s.met=1; snd('mystery'); toast(tx('rv_met')+' '+tx('p_'+po.k),true); puff(po.x+0.5,po.y+0.5,16,'#ffe08a',10); save(); }
// her sabah: beylikler büyür, ilişki yavaşça eski hâline döner, ticaret yolu altın getirir
function rivalDay(){
  var inc=0, grew=null, ch=false;
  RIV.forEach(function(k){ if(!poiOf(k)) return; var s=rvS(k), l0=rvLv(k), base=rvBase()+(s.route?10:0);
    s.pw=Math.min(220,s.pw+RULES.rvGrow+dayNo()*RULES.rvGrowDay);
    if(s.rel>base) s.rel=Math.max(base,s.rel-1); else if(s.rel<base) s.rel=Math.min(base,s.rel+1);
    if(s.route&&s.rel>=40) inc+=RULES.rvRouteBase+rvLv(k)*RULES.rvRouteLv;
    if(rvLv(k)!==l0){ ch=true; if(s.met) grew=k; } });
  if(inc&&villagers.length) give('gold',inc);
  if(ch) rebuild();
  if(grew){ toast(tx('p_'+grew)+' '+tx('rv_grew')+' '+tx('rv_l'+rvLv(grew)),true); }
  return inc;
}
function rivalRaid(){ // bu geceki dalgaya katılan akıncı sayısı (dost beylikler azaltır)
  var n=0, who=null; RIV.forEach(function(k){ if(!poiOf(k)) return; var s=rvS(k); if(s.rel<40){ n+=RULES.rvRaid; who=who||k; } else if(s.rel>=70) n-=1; });
  return {n:n,who:who};
}
function rivalCard(p,bt){
  var k=p.k, s=rvS(k), lv=rvLv(k), today=s.gift===dayNo();
  setPic($('cico'),'rban'+RIV.indexOf(k)); $('cname').textContent=tx('p_'+k); $('cdesc').textContent=tx('rv_l'+lv)+' · '+tx(relKey(s.rel))+(s.route?' · '+tx('rv_routeon')+' +'+(s.rel>=40?RULES.rvRouteBase+lv*RULES.rvRouteLv:0):'');
  $('cstat').textContent=tx('rv_pw')+' '+Math.round(s.pw)+' · '+tx('rv_mine')+' '+myPower();
  $('chp').style.display=''; $('chp').firstChild.style.width=Math.max(2,s.rel)+'%';
  var g=btn(bt,tx(today?'a_used':'rv_gift'),function(){ if(today) return; var c={gold:RULES.rvGift}; if(!canPay(c)){ toast('e_poor'); return; } payC(c); s.gift=dayNo(); s.rel=Math.min(100,s.rel+RULES.rvGiftRel); snd('coin'); toast(tx('rv_gifted'),true); save(); refreshUI(); },today?'dis':'on');
  if(!today&&!free()) costEl(el('span','ct',g),{gold:RULES.rvGift});
  if(!s.route){ var can=s.rel>=RULES.rvRouteRel&&cntB('market')>0, r=btn(bt,tx('rv_route'),function(){ if(s.rel<RULES.rvRouteRel){ toast('rv_needrel'); return; } if(!cntB('market')){ toast('rv_needmkt'); return; } var c={gold:RULES.rvRoute}; if(!canPay(c)){ toast('e_poor'); return; } payC(c); s.route=1; snd('ok'); toast(tx('rv_routeok'),true); save(); refreshUI(); },can?'on':'dis'); if(!free()) costEl(el('span','ct',r),{gold:RULES.rvRoute}); }
  else if(s.rel>=RULES.rvAidRel){ var wait=s.aid&&dayNo()-s.aid<RULES.rvAidDays; btn(bt,tx(wait?'rv_aidwait':'rv_aid'),function(){ if(wait) return; s.aid=dayNo(); s.rel-=10; giveAll({wood:RULES.rvAid,stone:RULES.rvAid,wheat:RULES.rvAid},p.x+0.5,p.y+0.5); toast(tx('rv_aidok'),true); save(); refreshUI(); },wait?'dis':'on'); }
}
