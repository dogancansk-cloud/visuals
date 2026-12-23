/* ---------- oyun işlemleri ---------- */
function demolish(b){
  var i=buildings.indexOf(b); if(i<0) return;
  buildings.splice(i,1); if(cardSel&&cardSel.b===b) cardSel=null;
  b.dead=true; fireAll(b);
  snd('demo'); removeResidents(b); refund(b.t); puff(b.x+DEF[b.t].s/2,b.y+DEF[b.t].s/2,12,'#a89a80',3);
  rebuild(); updateNeeds(); save(); refreshUI();
}
function build(t,fp,quiet){
  var now=performance.now(), bad=check(fp,t); if(!bad&&!afford(t)) bad='e_poor';
  if(bad){ if(!quiet){ if(bad!=='e_out') flash={x:fp.x,y:fp.y,s:fp.s,t0:now}; toast(bad); } return bad; }
  payC(costOf(t));
  if(t==='gate'){ var w=bAt(fp.x,fp.y); if(w){ buildings.splice(buildings.indexOf(w),1); w.dead=true; } }
  else if(t!=='road'){ var under=[], ux, uy, ub; for(uy=fp.y;uy<fp.y+fp.s;uy++)for(ux=fp.x;ux<fp.x+fp.s;ux++){ ub=bAt(ux,uy); if(ub&&ub.t==='road') under.push(ub); } under.forEach(function(r){ buildings.splice(buildings.indexOf(r),1); r.dead=true; }); }
  var b=addB(t,fp.x,fp.y,{born:now}); rebuild(); puff(fp.x+fp.s/2,fp.y+fp.s/2,6+fp.s*4,'#c9b48a',1);
  reveal(fp.x+(fp.s-1)/2,fp.y+(fp.s-1)/2,DEF[t].rev); spawnFor(b,false); if(!quiet) snd(t==='wall'||t==='gate'||t==='road'?'stone':'place'); return null;
}
function placeLine(){
  var n=0, bad=null; var lt=sel; line.t.forEach(function(q){ var r=build(lt,{x:q[0],y:q[1],s:1},true); if(r) bad=r; else n++; });
  if(bad&&!n){ var l=line.t[line.t.length-1]; flash={x:l[0],y:l[1],s:1,t0:performance.now()}; } if(bad&&(bad==='e_poor'||!n)) toast(bad); line=null; if(n){ snd('stone'); updateNeeds(); save(); } refreshUI();
}
function tap(p,sx,sy){
  var hx2=Math.floor(p.fx), hy2=Math.floor(p.fy), inMap=tileAt(hx2,hy2)!==-1, i;
  if(sel==='rally'){
    if(!inMap||!explored[hy2*N+hx2]||!walk[hy2*N+hx2]){ toast('e_occ'); return; } rallyB.rally=[hx2,hy2]; soldiers.forEach(function(s){ if(s.b===rallyB) s.rt=0; }); sel=null; cardSel={b:rallyB}; rallyB=null; save(); refreshUI(); return;
  }
  if(!sel){
    for(i=0;i<specials.length;i++){ var e=specials[i]; if(e.k!=='merchant'&&e.k!=='star'&&e.k!=='boat') continue; var q=toScreen(e.x+(e.ground?0.5:0),e.y+(e.ground?0.5:0)), dx=sx-q.x, dy=sy-(q.y-9*cam.z); if(Math.abs(dx)<Math.max(26,14*cam.z)&&Math.abs(dy)<Math.max(30,18*cam.z)){ if(e.k==='merchant'){ if(e.st==='leave') continue; witness('merchant'); } cardSel={e:e}; refreshUI(); return; } }
    // yüksek yapıların gövdesine dokunmak da saymalı
    var hit=null; if(inMap) hit=thing(hx2,hy2); if(!hit) for(i=1;i<=2&&!hit;i++){ hit=thing(hx2+i,hy2+i); if(hit&&!tall(hit,sx,sy)) hit=null; }
    if(hit&&hit.p) discover(hit.p); cardSel=hit; refreshUI(); return;
  }
  if(sel==='demolish'){ var b=inMap?bAt(hx2,hy2):null; if(!b){ toast('e_nob'); return; } demolish(b); return; }
  if(!build(sel,footprint(sel,p.fx,p.fy))){ updateNeeds(); save(); refreshUI(); }
}
function thing(x,y){ if(tileAt(x,y)===-1||!explored[y*N+x]) return null; var pi=poiMap[y*N+x]; if(pi) return {p:pois[pi-1]}; var b=bAt(x,y); return b?{b:b}:null; }
function tall(h,sx,sy){ var o=h.b||h.p, m=AT[h.b?sprOf(h.b):h.p.k], q=toScreen(o.x,o.y); return sy>q.y-m[5]/AD*cam.z&&Math.abs(sx-q.x)<m[2]/AD*cam.z*0.42; }

/* ---------- dokunma / fare ---------- */
var ptrs={}, nPtr=0, press=null, pinch=null;
function pinchInit(){
  var k=Object.keys(ptrs), a=ptrs[k[0]], b=ptrs[k[1]], mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  pinch={d:Math.max(10,Math.hypot(a.x-b.x,a.y-b.y)),z:cam.z,wx:(mx-W/2)/cam.z+cam.x,wy:(my-CY)/cam.z+cam.y};
}
function lineTo(p){
  var x=Math.floor(p.fx), y=Math.floor(p.fy), l=line.l, g=0; if(tileAt(x,y)===-1) return;
  while((l[0]!==x||l[1]!==y)&&g++<120){ if(Math.abs(x-l[0])>=Math.abs(y-l[1])) l=[l[0]+(x>l[0]?1:-1),l[1]]; else l=[l[0],l[1]+(y>l[1]?1:-1)];
    var at=-1; line.t.forEach(function(q,i){ if(q[0]===l[0]&&q[1]===l[1]) at=i; }); if(at>=0) line.t.length=at+1; else line.t.push(l); }
  line.l=l; hintUI();
}
cv.addEventListener('pointerdown',function(e){
  e.preventDefault(); if(!G.playing) return; camGo=null;
  try{ cv.setPointerCapture(e.pointerId); }catch(er){}
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY}; nPtr=Object.keys(ptrs).length;
  if(nPtr===1){ press={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,moved:false}; hover=pick(e.clientX,e.clientY); if(DEF[sel]&&DEF[sel].line){ var x=Math.floor(hover.fx), y=Math.floor(hover.fy); if(tileAt(x,y)!==-1) line={t:[[x,y]],l:[x,y]}; } }
  else{ press=null; hover=null; line=null; if(nPtr===2) pinchInit(); }
  dirty=true;
});
cv.addEventListener('pointermove',function(e){
  var p=ptrs[e.pointerId];
  if(!p){ if(e.pointerType==='mouse'&&G.playing){ hover=pick(e.clientX,e.clientY); dirty=true; } return; }
  p.x=e.clientX; p.y=e.clientY;
  if(nPtr===1&&press){
    if(line){ lineTo(pick(e.clientX,e.clientY)); dirty=true; return; }
    if(!press.moved&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8){ press.moved=true; hover=null; cv.style.cursor='grabbing'; }
    if(press.moved){ cam.x-=(e.clientX-press.lx)/cam.z; cam.y-=(e.clientY-press.ly)/cam.z; clampCam(); }
    else hover=pick(e.clientX,e.clientY);
    press.lx=e.clientX; press.ly=e.clientY;
  }else if(nPtr===2&&pinch){
    var k=Object.keys(ptrs), a=ptrs[k[0]], b=ptrs[k[1]], mx=(a.x+b.x)/2, my=(a.y+b.y)/2, d=Math.max(10,Math.hypot(a.x-b.x,a.y-b.y));
    cam.z=Math.max(ZMIN,Math.min(ZMAX,pinch.z*d/pinch.d));
    cam.x=pinch.wx-(mx-W/2)/cam.z; cam.y=pinch.wy-(my-CY)/cam.z; clampCam();
  }
  dirty=true;
});
function ptrEnd(e,cancel){
  if(!ptrs[e.pointerId]) return;
  var wasTap=!cancel&&nPtr===1&&press&&!press.moved, x=e.clientX, y=e.clientY;
  delete ptrs[e.pointerId]; nPtr=Object.keys(ptrs).length;
  if(line){ if(!cancel&&nPtr===0) placeLine(); else line=null; }
  else if(wasTap) tap(pick(x,y),x,y);
  if(nPtr===1){ var k=Object.keys(ptrs)[0]; press={x:ptrs[k].x,y:ptrs[k].y,lx:ptrs[k].x,ly:ptrs[k].y,moved:true}; }
  else if(nPtr===0){ press=null; cv.style.cursor='grab'; }
  pinch=null; hover=(e.pointerType==='mouse'&&!cancel)?pick(x,y):null; dirty=true;
}
cv.addEventListener('pointerup',function(e){ ptrEnd(e,false); });
cv.addEventListener('pointercancel',function(e){ ptrEnd(e,true); });
cv.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse'&&!ptrs[e.pointerId]){ hover=null; dirty=true; } });
cv.addEventListener('wheel',function(e){
  e.preventDefault(); if(!G.playing) return; camGo=null;
  var wx=(e.clientX-W/2)/cam.z+cam.x, wy=(e.clientY-CY)/cam.z+cam.y;
  cam.z=Math.max(ZMIN,Math.min(ZMAX,cam.z*Math.exp(-e.deltaY*0.0015)));
  cam.x=wx-(e.clientX-W/2)/cam.z; cam.y=wy-(e.clientY-CY)/cam.z; clampCam(); dirty=true;
},{passive:false});
['gesturestart','gesturechange','gestureend','contextmenu','dblclick'].forEach(function(n){ document.addEventListener(n,function(e){ e.preventDefault(); },{passive:false}); });
document.addEventListener('touchmove',function(e){ if(!(e.target.closest&&e.target.closest('.scroll'))) e.preventDefault(); },{passive:false});
document.addEventListener('keydown',function(e){ if(!G.playing) return; if(e.key==='Escape'){ if($('panel').classList.contains('show')&&!G.over) closePanel(); else { sel=null; openCat=null; cardSel=null; line=null; refreshUI(); } } else if(e.key===' '){ G.paused=!G.paused; refreshUI(); e.preventDefault(); } });
