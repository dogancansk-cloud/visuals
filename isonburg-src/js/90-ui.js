/* ---------- arayüz yardımcıları ---------- */
function $(i){ return document.getElementById(i); }
function el(tag,cls,parent,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; if(parent) parent.appendChild(e); return e; }
function pic(n,k){ // görsel takımından simge; k: büyütme (CSS piksel / görsel pikseli)
  var m=AT[n]||AT.qmark, c=mk(m[6]||m[2],m[7]||m[3]); c.className=m[6]?'ic hd':'ic'; c.getContext('2d').drawImage(atlas,m[0],m[1],c.width,c.height,0,0,c.width,c.height); if(k){ c.style.width=m[2]*k+'px'; c.style.height=m[3]*k+'px'; } return c;
}
function setPic(e,n,k){ e.innerHTML=''; e.appendChild(pic(n,k)); }
function btn(parent,txt,fn,cls,icon){ var b=el('button','btn'+(cls?' '+cls:''),parent); if(icon) b.appendChild(pic(icon)); if(txt) el('span','',b,txt); b.addEventListener('click',fn); return b; }
var toastEl=$('toast'), toastT=0, bannerEl=$('banner'), bannerT=0, bannerPos=null;
function toast(k,good){
  if(G.mode==='demo') return; snd(good?'ok':'err',undefined,undefined,0.15,true); toastEl.textContent=tx(k); toastEl.classList.toggle('good',!!good); toastEl.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(function(){ toastEl.classList.remove('show'); },1900);
}
function banner(k,sub,icon,pos,bad){
  if(G.mode==='demo') return; snd(bad?'warn':'bell',undefined,undefined,0.3,true); setPic($('bico'),icon,icon.indexOf('field')===0?0.6:(AT[icon][3]>40?0.75:1.6)); bannerEl.querySelector('.t').textContent=tx(k); bannerEl.querySelector('.s').textContent=sub; bannerEl.classList.toggle('bad',!!bad);
  var b=bannerEl.querySelector('button'); b.style.display=pos?'':'none'; b.textContent=tx('show'); bannerPos=pos; toastEl.classList.remove('show');
  bannerEl.classList.add('show'); clearTimeout(bannerT); bannerT=setTimeout(function(){ bannerEl.classList.remove('show'); },8000);
}
bannerEl.querySelector('button').addEventListener('click',function(){ var q=bannerPos; if(q&&q.w&&foes.length) q=foes[0]; if(q) flyTo(q.x,q.y,2.6); bannerEl.classList.remove('show'); });
bannerEl.addEventListener('click',function(e){ if(e.target.tagName!=='BUTTON') bannerEl.classList.remove('show'); });

/* ---------- üst çubuk ---------- */
var resEls={}, catBtns={}, bldBtns={}, demoBtn=null, subCat=null, faceNow='', sunNow='';
function buildUI(){
  $('bMenu').appendChild(pic('i_menu')); $('bBook').insertBefore(pic('i_book'),$('bookN'));
  RES.concat(['people','happy']).forEach(function(k){ var s=el('span','r',$('res')); s.appendChild(pic('i_'+k)); var b=el('b','',s), c=el('span','cap',s); resEls[k]={s:s,b:b,c:c}; });
  $('clock').insertBefore(pic('i_sun'),$('dayN'));
  $('bMenu').addEventListener('click',openMenu); $('bBook').addEventListener('click',openBook); $('res').addEventListener('click',openStock);
  $('bPause').addEventListener('click',function(){ G.paused=!G.paused; refreshUI(); });
  $('bSpeed').addEventListener('click',function(){ G.speed=G.speed%3+1; G.paused=false; refreshUI(); });
  CATS.forEach(function(c){ catBtns[c[0]]=dockBtn($('bar'),CATICON[c[0]],function(){ if(openCat===c[0]){ openCat=null; sel=null; } else { openCat=c[0]; sel=null; } cardSel=null; hover=null; line=null; refreshUI(); }); });
  demoBtn=dockBtn($('bar'),'hammer',function(){ sel=(sel==='demolish')?null:'demolish'; openCat=null; cardSel=null; hover=null; refreshUI(); }); demoBtn.b.classList.add('demo');
}
function dockBtn(parent,icon,fn,cost){
  var b=el('button','btn',parent), p=el('span','pic',b), t=el('span','tx',b), n=el('span','',t), ct=null; p.appendChild(pic(icon)); var cv2=p.firstChild, m=AT[icon], k=Math.min(34/m[2],36/m[3],1.6); cv2.style.width=m[2]*k+'px'; cv2.style.height=m[3]*k+'px';
  if(cost) ct=el('span','ct',t);
  b.addEventListener('click',fn); return {b:b,n:n,ct:ct};
}
function costEl(e,c){ e.innerHTML=''; for(var q in c){ e.appendChild(pic('i_'+q)); e.appendChild(document.createTextNode(c[q])); } }
function updateBar(){
  if(!resEls.wood) return;
  var t2on=false; RES.forEach(function(k){ var e=resEls[k]; if(T2.indexOf(k)>=0){ var on=res[k]>0||cntB(PROD[k])>0; e.s.style.display=on?'':'none'; if(on) t2on=true; } e.b.textContent=free()&&k!=='gold'?'∞':res[k]; if(k!=='gold'){ e.c.textContent=free()?'':'/'+cap; e.s.classList.toggle('full',!free()&&res[k]>=cap); } });
  $('res').classList.toggle('t2',t2on);
  resEls.people.b.textContent=villagers.length;
  var h=G.happy, f=h>=0.75?'i_happy':(h>=0.4?'i_mid':'i_sad'); if(f!==faceNow){ faceNow=f; resEls.happy.s.replaceChild(pic(f),resEls.happy.s.firstChild); } resEls.happy.b.textContent=villagers.length?'%'+Math.round(h*100):'–';
  for(var t in bldBtns) if(bldBtns[t].ct){ var c=costOf(t), key=JSON.stringify(c); if(bldBtns[t].key!==key){ bldBtns[t].key=key; costEl(bldBtns[t].ct,c); } bldBtns[t].ct.classList.toggle('poor',!afford(t)); }
  barFit();
}
function clockUI(){
  var p=phase(), s=(p>0.60&&p<0.975)?'i_moon':'i_sun'; if(s!==sunNow){ sunNow=s; $('clock').replaceChild(pic(s),$('clock').firstChild); }
  $('dayN').textContent=tx('day')+' '+dayNo();
}
var goalTx='';
function goalUI(){
  var g=curGoal(), t; if(!g) t=tx('g_end'); else { var q=g[1](); t=tx('g_'+g[0])+(q[1]>1?'|'+Math.min(q[0],q[1])+'/'+q[1]:''); }
  if(t===goalTx) return; goalTx=t; var e=$('goalT'); e.innerHTML=''; e.appendChild(pic('i_goal')); var a=t.split('|'); el('span','',e,a[0]); if(a[1]) el('b','',e,a[1]);
}
var waveTx='';
function waveUI(){
  var e=$('waveT'); if(G.mode!=='defend'){ e.className='tag'; return; }
  var t, hot=false, of=G.won?'':'/'+RULES.waves; if(G.waveOn){ hot=true; t=tx('wave')+' '+(G.plan?G.plan.n:G.cleared+1)+of+'|'+(foes.length+spawnQ.length)+' '+tx('left'); }
  else if(G.plan) t=tx('wave')+' '+G.plan.n+of+'|'+tx('tonight')+' '+dirPhrase(G.plan.a); else t=tx('wave')+' '+G.cleared+of+'|'+(dayNo()<RULES.firstWaveDay?tx('calm'):tx('nowave'));
  e.className='tag show'+(hot?' hot':''); if(t===waveTx) return; waveTx=t; e.innerHTML=''; e.appendChild(pic('i_bandit')); var a=t.split('|'); el('b','',e,a[0]); el('span','',e,a[1]);
}

/* ---------- bilgi kartı ---------- */
var resX=0, resKey='';
// çubuk tek satıra sığmazsa iki düzgün satıra böler, altındakileri aşağı kaydırır
function barFit(){
  var r=$('res'), on=r.classList.contains('t2'), n=0, len=0, k; for(k in resEls){ if(resEls[k].s.style.display!=='none'){ n++; len+=resEls[k].b.textContent.length; } }
  var key=on+'|'+window.innerWidth+'|'+n+'|'+len+'|'+document.body.className; if(key===resKey) return; resKey=key;
  r.classList.remove('two'); r.style.gridTemplateColumns='';
  if(on&&r.offsetHeight>40){ r.classList.add('two'); r.style.gridTemplateColumns='repeat('+Math.ceil(n/2)+',auto)'; }
  var rx=on?Math.max(0,r.offsetHeight-36):0; if(rx!==resX){ resX=rx; $('hud').style.setProperty('--rx',rx+'px'); }
}
function growSoon(b){ var w=b.wish; return b.happy>=1&&(b.lv===1||(b.lv===2&&w&&w.bread&&w.fruit&&w.inn&&(free()||res.plank>=RULES.growPlank))); }
function cardStat(b){
  var d=DEF[b.t];
  if(b.t==='house'){ var n=0; villagers.forEach(function(v){ if(v.home===b) n++; }); return tx('c_pop')+': '+n+'/'+popOf(b); }
  if(d.job){ var wn=(b.ws||[]).length; if(!wn) return tx('i_nowork'); if(b.nores) return tx(d.inp?'i_noinp':(b.t==='wood'?'i_nores_wood':'i_nores')); return tx('st_work')+': '+wn+'/'+b.lv+' · '+tx('c_made')+': '+(b.made||0); }
  if(d.cap) return tx('c_cap');
  if(b.t==='market') return tx('c_sold')+': '+(b.sold||0);
  if(b.t==='well') return tx('c_visit')+': '+(b.visits||0);
  if(b.t==='barracks'){ var k=0; soldiers.forEach(function(s){ if(s.b===b&&!s.hidden) k++; }); return tx('c_sold2')+': '+k+'/'+(d.soldiers+b.lv-1); }
  return '';
}
function costTxt(c){ var s=''; for(var k in c) s+=(s?' ':'')+c[k]; return s; }
function cardUI(){
  var o=$('card').classList.contains('open'); $('card').classList.toggle('open',!!cardSel); if(!cardSel){ return; }
  var b=cardSel.b, p=cardSel.p, e=cardSel.e, bt=$('cbtn'), k; bt.innerHTML=''; $('cneed').innerHTML=''; $('cdeal').innerHTML=''; $('cstat').textContent=''; $('chp').style.display='none';
  if(b){
    var big=b.t==='house'&&b.lv>1?'house'+b.lv:null; setPic($('cico'),sprOf(b)); $('cname').textContent=tx(big||b.t); $('cdesc').textContent=b.crop?tx('tv_crop'):tx(big?'d_'+big:'d_'+b.t); $('cstat').textContent=cardStat(b);
    if(b.t==='house'&&b.need){ [['water','i_water'],['food','i_food'],['market','i_trade'],['safe','i_shield']].forEach(function(q){ if(b.need[q[0]]===undefined) return; var s=el('span',b.need[q[0]]?'':'no',$('cneed')); s.appendChild(pic(q[1])); el('i','',s,tx('n_'+q[0])).style.fontStyle='normal'; });
      if(b.wish){ el('em','',$('cneed'),tx('wish')); [['bread','i_bread'],['fruit','i_fruit'],['inn','inn']].forEach(function(q){ var s=el('span',b.wish[q[0]]?'w':'w no',$('cneed')); s.appendChild(pic(q[1])); el('i','',s,tx(q[0]==='inn'?'inn':q[0])).style.fontStyle='normal'; }); var ps=el('span',free()||res.plank>=RULES.growPlank?'w':'w no',$('cneed')); ps.appendChild(pic('i_plank')); el('i','',ps,String(RULES.growPlank)).style.fontStyle='normal'; }
      if(growSoon(b)) $('cstat').textContent+=' · '+tx('growok'); }
    $('chp').style.display=''; $('chp').firstChild.style.width=Math.max(2,b.hp/DEF[b.t].hp*100)+'%';
    if(b.crop) btn(bt,tx('a_crop'),function(){ b.crop=0; witness('crop'); give('gold',8,b.x+1,b.y+1); G.last='jv_crop'; showMsg(tx('v_crop'),tx('jv_crop'),'field_circle'); cardSel=null; refreshUI(); },'on');
    if(UPG.indexOf(b.t)>=0){ $('cname').textContent+=' · '+b.lv; var uc=upCost(b); if(uc){ var ub=btn($('cdeal'),tx('up'),function(){ upgrade(b); },canPay(uc)?'on up':'dis up'), us=el('span','ct',ub); if(!free()) costEl(us,uc); el('div','un',$('cdeal'),tx('u_'+b.t)); } else el('div','un',$('cdeal'),tx('maxed')); }
    if(b.t==='market') btn(bt,tx('tradeB'),openTrade,'on');
    if(b.t==='barracks') btn(bt,tx('flag'),function(){ rallyB=b; sel='rally'; cardSel=null; openCat=null; refreshUI(); },'on');
    btn(bt,tx('demolish'),function(){ demolish(b); },'red');
  } else if(p&&isRiv(p.k)){ rivalCard(p,bt);
  } else if(p){
    setPic($('cico'),p.k); $('cname').textContent=tx('p_'+p.k); $('cdesc').textContent=tx('t_'+p.k); var a=poiAction(p.k);
    if(a) { var q=btn(bt,tx(a.l),function(){ if(!a.f) return; if(a.c&&!canPay(a.c)){ toast('e_poor'); return; } if(a.c) payC(a.c); var r=a.f(); cardSel=null; showMsg(tx('p_'+p.k),tx(r.m),p.k); if(r.p) flyTo(r.p.x+0.5,r.p.y+0.5,2.2); save(); refreshUI(); },a.f?'on':'dis'); }
  } else if(e){
    setPic($('cico'),e.k==='merchant'?'p_merchant_f0':(e.k==='boat'?'ghostboat':'star')); $('cname').textContent=tx('v_'+e.k); $('cdesc').textContent=tx((e.k==='merchant'?'jv_':'tv_')+e.k);
    if(e.k==='merchant') e.deals.forEach(function(d){ var r=el('div','d',$('cdeal')); for(k in d.give){ r.appendChild(pic('i_'+k)); el('b','',r,d.give[k]); } el('span','',r,'→'); for(k in d.get){ r.appendChild(pic('i_'+k)); el('b','',r,d.get[k]); }
      btn(r,tx('deal'),function(){ if(d.left<1) return; if(!canPay(d.give)){ toast('nodeal'); return; } payC(d.give); giveAll(d.get,e.x,e.y); d.left--; snd('coin'); refreshUI(); },d.left>0&&canPay(d.give)?'on':'dis'); });
    if(e.k==='star') btn(bt,tx('a_star'),function(){ witness('star'); giveAll({stone:15,gold:5},e.x+0.5,e.y+0.5); cardSel=null; showMsg(tx('v_star'),tx('jv_star'),'star'); dropSpecial(e); refreshUI(); },'on');
    if(e.k==='boat'&&!e.waved) btn(bt,tx('a_boat'),function(){ e.waved=true; witness('boat'); giveAll({fish:8},e.x,e.y); cardSel=null; showMsg(tx('v_boat'),tx('jv_boat'),'ghostboat'); refreshUI(); },'on');
  }
  btn(bt,tx('close'),function(){ cardSel=null; refreshUI(); });
}
function cardLive(){ if(cardSel&&cardSel.b){ var b=cardSel.b, t=cardStat(b); if(b.t==='house'&&growSoon(b)) t+=' · '+tx('growok'); if($('cstat').textContent!==t) $('cstat').textContent=t; $('chp').firstChild.style.width=Math.max(2,b.hp/DEF[b.t].hp*100)+'%'; } }

function refreshUI(){
  var k; dirty=true; document.documentElement.lang=lang; if(!resEls.wood) return;
  if(subCat!==openCat+lang+G.mode){
    $('sub').innerHTML=''; bldBtns={}; subCat=openCat+lang+G.mode;
    if(openCat) CATS.forEach(function(c){ if(c[0]!==openCat) return; c[1].forEach(function(t){ if(t==='barracks'&&G.mode==='build') return; bldBtns[t]=dockBtn($('sub'),BICON[t]||t,function(){ sel=(sel===t)?null:t; cardSel=null; hover=null; line=null; refreshUI(); },DEF[t].cost); bldBtns[t].n.textContent=tx(t); }); });
  }
  $('sub').classList.toggle('open',!!openCat);
  for(k in catBtns){ catBtns[k].n.textContent=tx(k); catBtns[k].b.classList.toggle('on',openCat===k); }
  for(k in bldBtns) bldBtns[k].b.classList.toggle('on',sel===k);
  demoBtn.n.textContent=tx('demolish'); demoBtn.b.classList.toggle('red',sel==='demolish');
  hintUI(); updateBar(); clockUI(); goalUI(); waveUI();
  $('bookN').textContent=Object.keys(found).length+Object.keys(G.seen).length+'/'+(POIK.length+EVK.length);
  setPic($('bPause'),G.paused?'i_play':'i_pause'); $('bPause').classList.toggle('on',G.paused); setPic($('bSpeed'),['i_play','i_ff','i_fff'][G.speed-1]);
  $('rot').textContent=tx('rot');
  cardUI();
}
function hintUI(){ var t=''; if(sel==='demolish') t=tx('s_demo'); else if(sel==='rally') t=tx('s_flag'); else if(DEF[sel]&&DEF[sel].line) t=line&&line.t.length>1?line.t.length+' × '+tx(sel)+' · '+line.t.length*(costOf(sel).stone||0)+' '+(lang==='tr'?'taş':'stone'):tx(sel==='road'?'s_road':'s_line'); else if(sel) t=tx('s_build'); $('hint').textContent=t; $('hint').classList.toggle('show',!!t); }

/* ---------- pencereler ---------- */
var panelPause=false;
function openPanel(small){ $('panel').classList.add('show'); var b=$('box'); b.className='wood'+(small?' small':''); b.innerHTML=''; panelPause=true; return b; }
function closePanel(){ $('panel').classList.remove('show'); panelPause=false; dirty=true; }
$('panel').addEventListener('click',function(e){ if(e.target===$('panel')&&!G.over) closePanel(); });
function showMsg(t,s,icon){ var b=openPanel(true), h=el('h2','',b); el('span','',h,t); var r=el('div','je',b); r.style.marginTop='10px'; var p=el('div','pic',r); p.style.width='64px'; p.style.height='62px'; var c=pic(icon), m=AT[icon], k=Math.min(64/m[2],62/m[3],1.4); c.style.width=m[2]*k+'px'; c.style.height=m[3]*k+'px'; c.style.maxWidth='none'; c.style.maxHeight='none'; p.appendChild(c); el('div','',r,s).style.fontSize='14px'; var q=el('div','col',b); btn(q,tx('close'),closePanel,'on'); }
function openBook(){
  var b=openPanel(), h=el('h2','',b); h.appendChild(pic('i_book')); el('span','',h,tx('journal')+' '+(Object.keys(found).length+Object.keys(G.seen).length)+'/'+(POIK.length+EVK.length)); btn(h,tx('close'),closePanel);
  var s=el('div','scroll',b);
  function sec(t,keys,has,nm,ds,ic,un){ el('h3','',s,t); var g=el('div','jg',s); keys.forEach(function(k){ var y=has(k), r=el('div','je'+(y?'':' no'),g), p=el('div','pic',r), n=ic(k), c=pic(n), m=AT[n], q=Math.min(42/m[2],44/m[3],1.6); c.style.width=m[2]*q+'px'; c.style.height=m[3]*q+'px'; p.appendChild(c); var d=el('div','',r); el('b','',d,y?nm(k):'???'); el('div','',d,y?ds(k):un);
      if(y&&poiOf(k)){ r.style.cursor='pointer'; r.addEventListener('click',function(){ var q2=poiOf(k); closePanel(); flyTo(q2.x+0.5,q2.y+0.5,2.8); }); } }); }
  sec(tx('j_poi')+' · '+Object.keys(found).length+'/'+POIK.length,POIK,function(k){ return found[k]; },function(k){ return tx('p_'+k); },function(k){ return tx('t_'+k); },function(k){ return k; },tx('unknown'));
  sec(tx('j_ev')+' · '+Object.keys(G.seen).length+'/'+EVK.length,EVK,function(k){ return G.seen[k]; },function(k){ return tx('v_'+k); },function(k){ return tx('jv_'+k); },function(k){ return EVICON[k]; },tx('unknownE'));
}
function langRow(p,again){ var r=el('div','row',p); el('span','',r,tx('langn')); var q=el('div','',r); q.style.display='flex'; q.style.gap='5px'; ['tr','en'].forEach(function(l){ btn(q,l.toUpperCase(),function(){ lang=l; try{ localStorage.setItem(LANG_KEY,l); }catch(e){} goalTx=waveTx=''; refreshUI(); titleUI(); again(); },l===lang?'on':''); }); }
function sesRow(p,again){ var r=el('div','row',p); if(again) el('span','',r,tx('snd')); var q=again?el('div','',r):p; if(again){ q.style.display='flex'; q.style.gap='5px'; } [['fx','snd_fx'],['mu','snd_mu']].forEach(function(k){ btn(q,tx(k[1]),function(){ sesSet(k[0],!ses[k[0]]); if(again) again(); else titleUI(); },ses[k[0]]?'on':''); }); if(!again) p.removeChild(r); }
function openMenu(){
  save(); var b=openPanel(true), h=el('h2','',b); el('span','',h,tx('m_'+modeKey(G.mode))+' · '+tx('map_'+mapK())); btn(h,tx('resume'),closePanel,'on');
  langRow(b,openMenu); sesRow(b,openMenu);
  if(G.mode!=='sand'){ var r=el('div','row',b); el('span','',r,tx('free')); btn(r,tx(G.free?'on':'off'),function(){ G.free=!G.free; save(); refreshUI(); openMenu(); },G.free?'on':''); }
  var c=el('div','col',b); if(DEV) btn(c,tx('ayar'),function(){ closePanel(); openAyar(true); });
  btn(c,tx('newgame'),function(){ var x=openPanel(true); el('h2','',x,tx('newgame')); el('p','',x,tx('sure')); var y=el('div','col',x); btn(y,tx('yes'),function(){ var m=G.mode; G.playing=false; try{ localStorage.removeItem(saveKey(m)); localStorage.removeItem(saveKey(m)+'.dawn'); }catch(e){} closePanel(); play(m,true); },'red'); btn(y,tx('no'),openMenu); });
  btn(c,tx('tomenu'),function(){ save(); closePanel(); toTitle(); }); el('div','',b,'ISONBURG '+VER).style.cssText='font-size:11px;opacity:.6;margin-top:10px;text-align:center';
}
function showEnd(k){
  snd(k==='win'?'fanfare':'lose'); var b=openPanel(true); el('h2','',b,tx(k)); el('p','',b,tx(k+'t')); var c=el('div','col',b);
  if(k==='win') btn(c,tx('keep'),function(){ closePanel(); },'on');
  else { var d=null; try{ d=JSON.parse(localStorage.getItem(saveKey(G.mode)+'.dawn')||'null'); }catch(e){} if(d) btn(c,tx('retry'),function(){ closePanel(); play(d.mode,false,d); },'on'); btn(c,tx('newgame'),function(){ var m=G.mode; try{ localStorage.removeItem(saveKey(m)); }catch(e){} closePanel(); play(m,true); }); }
  btn(c,tx('tomenu'),function(){ closePanel(); toTitle(); });
}

/* ---------- geliştirme, pazar, depo, sabah özeti ---------- */
function upgrade(b){
  var c=upCost(b); if(!c) return; if(!canPay(c)){ toast('e_poor'); return; } payC(c); b.lv++; b.born=performance.now(); puff(b.x+DEF[b.t].s/2,b.y+DEF[b.t].s/2,18,'#ffe08a',8);
  if(b.t==='barracks') addSoldier(b,DEF.barracks.soldiers+b.lv-2,1); rebuild(); updateNeeds(); snd('up'); toast('upped',true); save(); refreshUI();
}
function openTrade(){
  var b=openPanel(), h=el('h2','',b); h.appendChild(pic('i_trade')); el('span','',h,tx('tradeT')); var gw=el('span','ct',h); costEl(gw,{gold:res.gold}); btn(h,tx('close'),closePanel); el('p','',b,tx('tradeS')).style.margin='6px 0 8px';
  var tw=el('div','scroll',b); RES.filter(function(k){ return k!=='gold'&&(T2.indexOf(k)<0||res[k]>0||cntB(PROD[k])>0); }).forEach(function(k){ var n=RULES.lot, p=RULES.price[k]*n, bp=Math.max(1,Math.ceil(p)), sp=Math.max(1,Math.floor(p*(1-RULES.sellCut))), r=el('div','trow',tw), a=el('span','tk',r); a.appendChild(pic('i_'+k)); el('b','',a,free()?'∞':res[k]);
    var s1={}; s1[k]=n; var x=btn(r,tx('sell')+' '+n,function(){ if(!canPay(s1)){ toast('e_poor'); return; } payC(s1); give('gold',sp); G.traded=1; snd('coin'); openTrade(); updateBar(); },canPay(s1)?'':'dis'); costEl(el('span','ct',x),{gold:'+'+sp});
    var y=btn(r,tx('buy')+' '+n,function(){ var g={gold:bp}; if(!canPay(g)){ toast('e_poor'); return; } if(!free()&&res[k]>=cap){ toast('full'); return; } payC(g); give(k,n); G.traded=1; snd('coin'); openTrade(); updateBar(); },free()||res.gold>=bp&&res[k]<cap?'':'dis'); costEl(el('span','ct',y),{gold:'−'+bp}); });
}
function openStock(){
  var b=openPanel(), h=el('h2','',b); h.appendChild(pic('store')); el('span','',h,tx('stock')); btn(h,tx('close'),closePanel); var s=el('div','scroll',b), y=G.fy||{i:{},o:{}}, t=G.fl||{i:{},o:{}}, g=el('div','sg',s);
  ['','stock','st_day','st_now'].forEach(function(k){ el('span','sh',g,k?tx(k):''); });
  RES.forEach(function(k){ var a=el('span','sn',g); a.appendChild(pic('i_'+k)); el('span','sv',g,free()&&k!=='gold'?'∞':res[k]+(k==='gold'?'':' / '+cap)); [y,t].forEach(function(f){ var c=el('span','sv',g); el('i','up',c,'+'+(f.i[k]||0)); el('i','dn',c,'−'+(f.o[k]||0)); }); });
  var w=villagers.filter(function(v){ return v.job; }).length, l=el('div','sl',s); [[tx('rv_pw'),myPower()+RIV.filter(function(k){ return poiOf(k)&&rvS(k).met; }).map(function(k){ return ' · '+tx('p_'+k).split(' ')[0]+' '+Math.round(rvS(k).pw); }).join('')],[tx('cl1'),villagers.filter(function(v){ return v.home.lv===1; }).length],[tx('cl2'),villagers.filter(function(v){ return v.home.lv===2; }).length],[tx('cl3'),villagers.filter(function(v){ return v.home.lv===3; }).length],[tx('st_work'),w],[tx('st_idle'),villagers.length-w],[tx('st_eat'),Math.ceil(villagers.length*RULES.food)],[tx('st_tax'),'+'+taxNow()]].concat(soldiers.length?[[tx('st_pay'),'−'+soldiers.length*RULES.soldierPay]]:[]).forEach(function(q){ var d=el('span','',l,q[0]+' '); el('b','',d,q[1]); });
}
function morning(grew){
  var m=G.morn, a=[]; if(!villagers.length||G.mode==='demo') return; snd('morning');
  if(m.tax) a.push(tx('m_tax')+' +'+m.tax); if(m.route) a.push(tx('m_route')+' +'+m.route); if(m.eat) a.push(tx('m_eat')+' −'+m.eat); if(m.pay) a.push(tx('m_pay')+' −'+m.pay); if(grew) a.push(tx('grew')); if(m.short) a.push(tx('m_short')); if(!G.foodOk&&dayNo()>2) a.push(tx('nofood'));
  if(a.length) banner('morn',a.join(' · '),'i_sun',null,!G.foodOk&&dayNo()>2||m.short);
}

/* ---------- açılış ekranı ---------- */
var MODES=['build','defend','sand'], MPIC={build:'big0',defend:'tower',sand:'galata'};
function modeKey(m){ return m==='defend'?'def':m; }
function pickMap(i){ if(!booted||i===mapId) return; snd('tap'); booted=false; titleUI(); setTimeout(function(){ worldGen(i,function(){ booted=true; toTitle(); lastNow=0; }); },30); }
function titleUI(){
  $('tsub').textContent=tx('sub'); var m=$('modes'); m.innerHTML=''; $('loadt').textContent=booted?'':tx('loading'); $('load').style.display=booted?'none':''; $('loadt').style.display=booted?'none':''; m.style.display=booted?'':'none'; $('tfoot').innerHTML=''; if(!booted){ $('mapsel').style.display='none'; return; }
  var ms=$('mapsel'); ms.innerHTML=''; ms.style.display='';
  btn(ms,'◀',function(){ pickMap((mapId+MAPS.length-1)%MAPS.length); },'mar'); var mi=el('div','mi wood',ms); el('b','',mi,tx('map_'+mapK())); el('span','',mi,tx('mapd_'+mapK())); var dots=el('i','',mi); MAPS.forEach(function(q,i){ el('u',i===mapId?'on':'',dots); });
  btn(ms,'▶',function(){ pickMap((mapId+1)%MAPS.length); },'mar');
  MODES.forEach(function(k){ var d=readSave(k), c=el('div','mode wood',m), p=el('div','pic',c); p.appendChild(pic(MPIC[k])); el('div','n',c,tx('m_'+modeKey(k))); el('div','d',c,tx('md_'+modeKey(k)));
    var day=d&&d.g&&d.g.t?Math.floor(d.g.t/RULES.day)+1:1; btn(c,d?tx('cont')+' · '+tx('day')+' '+day:tx('start'),function(){ play(k,!d); },d?'on':''); });
  var f=$('tfoot'); ['tr','en'].forEach(function(l){ btn(f,l.toUpperCase(),function(){ lang=l; try{ localStorage.setItem(LANG_KEY,l); }catch(e){} goalTx=waveTx=''; titleUI(); refreshUI(); },l===lang?'on':''); }); sesRow(f,null); var bk=el('span','',f,tx('version')+' '+VER); bk.style.cssText='opacity:.75;margin-left:4px;text-shadow:0 1px 3px #000';
}
