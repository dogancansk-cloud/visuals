/* ---------- kamera ---------- */
var cv=document.getElementById('c'), ctx=cv.getContext('2d');
var W=0,H=0,DPR=1,CY=0,camGo=null;
var ZMIN=0.4, ZMAX=5;
function clampCam(){
  cam.z=Math.max(ZMIN,Math.min(ZMAX,cam.z));
  var fx=(cam.x/HW+cam.y/HH)/2, fy=(cam.y/HH-cam.x/HW)/2;
  fx=Math.max(0,Math.min(N,fx)); fy=Math.max(0,Math.min(N,fy));
  cam.x=(fx-fy)*HW; cam.y=(fx+fy)*HH;
}
function resize(){
  W=window.innerWidth; H=window.innerHeight; DPR=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR); CY=H/2-10; dirty=true;
}
function pick(sx,sy){
  var wx=(sx-W/2)/cam.z+cam.x, wy=(sy-CY)/cam.z+cam.y;
  return {fx:(wx/HW+wy/HH)/2, fy:(wy/HH-wx/HW)/2};
}
function toScreen(fx,fy){ return {x:W/2+((fx-fy)*HW-cam.x)*cam.z, y:CY+((fx+fy)*HH-cam.y)*cam.z}; }
function flyTo(x,y,z){ camGo={x:(x-y)*HW,y:(x+y)*HH,z:z||Math.max(cam.z,2.2),x0:cam.x,y0:cam.y,z0:cam.z,t:0}; }

/* ---------- günün ışığı ---------- */
var LKEY=[[0,[255,206,190],0.30],[0.045,[255,240,226],0.02],[0.10,[255,255,255],0],[0.46,[255,255,255],0],[0.53,[255,224,184],0.10],[0.59,[232,150,136],0.45],[0.645,[124,114,166],0.88],[0.70,[86,104,152],1],[0.90,[82,100,152],1],[0.96,[140,122,172],0.75],[1,[255,206,190],0.30]];
function light(p){
  for(var i=1;i<LKEY.length;i++) if(p<=LKEY[i][0]){ var a=LKEY[i-1], b=LKEY[i], k=(p-a[0])/(b[0]-a[0]); return {c:[0,1,2].map(function(j){ return a[1][j]+(b[1][j]-a[1][j])*k; }),n:a[2]+(b[2]-a[2])*k}; }
  return {c:[255,255,255],n:0};
}
var lightCv=null, lightG=null, glow={}, lights=[], LD=4;
function mkGlow(k,r,g,b){ var c=mk(64,64), q=c.getContext('2d'), gr=q.createRadialGradient(32,32,2,32,32,32); gr.addColorStop(0,'rgba('+r+','+g+','+b+',1)'); gr.addColorStop(0.35,'rgba('+r+','+g+','+b+',.55)'); gr.addColorStop(1,'rgba('+r+','+g+','+b+',0)'); q.fillStyle=gr; q.fillRect(0,0,64,64); glow[k]=c; }
function lit(wx,wy,r,k,a){ lights.push(wx,wy,r,k,a===undefined?1:a); }

/* ---------- çizim ---------- */
var atlasH=null, far=false;   // uzaktan bakarken yarım boy görsel takımı: hem hızlı hem pürüzsüz
// m[6], m[7]: yüksek ayrıntılı (dışarıdan gelen) çizimin gerçek boyu
function S(n,wx,wy){ var m=AT[n]; if(!m) return; if(m[6]&&!far&&!ctx.imageSmoothingEnabled){ ctx.imageSmoothingEnabled=true; ctx.drawImage(atlas,m[0],m[1],m[6],m[7],wx-m[4]/AD,wy-m[5]/AD,m[2]/AD,m[3]/AD); ctx.imageSmoothingEnabled=false; return; } if(far) ctx.drawImage(atlasH,m[0]/2,m[1]/2,(m[6]||m[2])/2,(m[7]||m[3])/2,wx-m[4]/AD,wy-m[5]/AD,m[2]/AD,m[3]/AD); else ctx.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],wx-m[4]/AD,wy-m[5]/AD,m[2]/AD,m[3]/AD); }
function SF(n,wx,wy,face){ var m=AT[n]; if(!m) return; if(face>=0){ ctx.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],wx-m[4]/AD,wy-m[5]/AD,m[2]/AD,m[3]/AD); return; }
  ctx.save(); ctx.translate(wx,0); ctx.scale(-1,1); ctx.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],-m[4]/AD,wy-m[5]/AD,m[2]/AD,m[3]/AD); ctx.restore(); }
function SQ(n,wx,wy){ var m=AT[n], w=m[2]*0.8, h=m[3]*0.8; ctx.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],wx-w/2,wy,w,h); }
function tilePath(x,y,s){
  ctx.beginPath();
  ctx.moveTo((x-y)*HW,(x+y)*HH); ctx.lineTo((x+s-y)*HW,(x+s+y)*HH);
  ctx.lineTo((x-y)*HW,(x+y+2*s)*HH); ctx.lineTo((x-s-y)*HW,(x+y+s)*HH); ctx.closePath();
}
function mark(x,y,s,f,l){ tilePath(x,y,s); ctx.fillStyle=f; ctx.fill(); ctx.lineWidth=1; ctx.strokeStyle=l; ctx.stroke(); }
function bounce(b,now){
  if(!b.born) return 1; var t=(now-b.born)/280; if(t>=1||t<0){ if(t>=1) b.born=0; return 1; }
  return 1+0.24*Math.sin(t*Math.PI*2)*(1-t);
}
function drawB(b,n,wx,wy,now,night){
  var k=night>0.35&&AT[n+'~l']?n+'~l':n, sc=bounce(b,now), jx=(b.hit&&now-b.hit<160)?(((now/30)|0)&1?1:-1):0;
  if(sc!==1){ var m=AT[k], h=m[3]/AD, bt=wy-m[5]/AD+h; ctx.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],wx-m[4]/AD,bt-h*sc,m[2]/AD,h*sc); } else S(k,wx+jx,wy);
}
var ents=[], FRW=[1,0,2,0];
var LOOKJ={plank:'wood',bread:'wheat',fruit:'wheat'};
function pushE(v,look,L,Tp,Rr,B){
  look=LOOKJ[look]||look; if(v.hidden) return; var tx0=Math.floor(v.x), ty0=Math.floor(v.y); if(tx0<0||ty0<0||tx0>=N||ty0>=N||!explored[ty0*N+tx0]) return;
  if(v.thru&&occ[ty0*N+tx0]&&!DEF[buildings[occ[ty0*N+tx0]-1].t].flat) return;   // binanın içinden geçerken görünmez
  var wx=(v.x-v.y)*HW, wy=(v.x+v.y)*HH; if(wx<L-16||wx>Rr+16||wy<Tp-4||wy>B+26) return;
  v.k2=v.x+v.y-1; v.lk=look; ents.push(v);
}
function drawE(v,now,night){
  var wx=(v.x-v.y)*HW, wy=(v.x+v.y)*HH, f=0, sw=v.sw?(now-v.sw)/1000:9;
  if(v.state==='walk'||v.state==='flee'||v.st==='come'||v.st==='leave') f=FRW[Math.floor(now/(v.flee||v.state==='flee'?90:135)+v.ph)%4];
  else if(v.state==='work') f=(Math.floor(now/(v.job&&v.job.t==='fisher'?900:320)+v.ph)%2)?3:4;
  else if(v.state==='hit'){ f=sw<0.16?4:(sw<0.34?0:3); }
  var big=v.k==='chief'?1.28:1;
  ctx.fillStyle='rgba(14,26,30,0.34)'; ctx.fillRect(wx-3.5,wy-1.5,7,2.5); ctx.fillRect(wx-2.5,wy-2,5,3.5);
  if(v.hit&&now-v.hit<110) ctx.globalAlpha=0.55;
  if(big!==1){ ctx.save(); ctx.translate(wx,wy); ctx.scale(big,big); SF('p_'+v.lk+'_'+(v.back?'b':'f')+f,0,0,v.face); ctx.restore(); }
  else SF('p_'+v.lk+'_'+(v.back?'b':'f')+f,wx,wy,v.face);
  ctx.globalAlpha=1;
  if(v.carry) S('c_'+v.carry,wx+v.face*(v.back?-1:1)*1.5,wy-11-(f===1||f===2?0.5:0));
  if(v.home&&v.home.sick&&((now/700+v.ph)|0)%2) S('sick',wx-2,wy-20);
  if(night>0.4&&(v.home||v.look==='merchant'||v.b)) lit(wx+v.face*3,wy-5,17,'w',0.75);
  if(v.k&&night>0.25&&(v.k==='chief'||v.ph>1.4)){ // meşale
    var fx=wx-v.face*4.5*big, fy=wy-15*big, fl=((now/90+v.ph*3)|0)%2; ctx.fillStyle='#5a3a22'; ctx.fillRect(fx-0.5,fy,1,7); ctx.fillStyle='#e2752e'; ctx.fillRect(fx-1.5,fy-2-fl*0.5,3,3); ctx.fillStyle='#ffd76a'; ctx.fillRect(fx-0.5,fy-1.5-fl*0.5,1.5,1.5); lit(fx,fy+6,34,'o',0.95); }
  if(v.max&&v.hp<v.max){ var q=Math.max(0,v.hp/v.max), hw=v.k==='chief'?9:6; ctx.fillStyle='#22160f'; ctx.fillRect(wx-hw-0.5,wy-19*big-0.5,hw*2+1,2.5); ctx.fillStyle=v.b?'#76c25c':'#d1564a'; ctx.fillRect(wx-hw,wy-19*big,hw*2*q,1.5); }
}
var birds=[], cloudPat=null;
function makeCloud(){
  var c=mk(128,128), g=c.getContext('2d'), im=g.createImageData(128,128), d=im.data;
  for(var y=0;y<128;y++)for(var x=0;x<128;x++){ var a=0; [[8,1],[16,0.5],[32,0.25]].forEach(function(q){ var u=x/128*q[0], v=y/128*q[0], x0=Math.floor(u), y0=Math.floor(v), fx=u-x0, fy=v-y0, P=q[0]; fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy);
      var A=h2(x0%P,y0%P,P), B=h2((x0+1)%P,y0%P,P), C=h2(x0%P,(y0+1)%P,P), D=h2((x0+1)%P,(y0+1)%P,P); a+=q[1]*(A+(B-A)*fx+(C-A)*fy+(A-B-C+D)*fx*fy); }); a/=1.75;
    d[(y*128+x)*4]=12; d[(y*128+x)*4+1]=24; d[(y*128+x)*4+2]=44; d[(y*128+x)*4+3]=Math.max(0,Math.min(1,(a-0.52)/0.16))*52; }
  g.putImageData(im,0,0); cloudPat=c;
}
function draw(now){
  var p=phase(), li=light(p), night=li.n, i,x,y;
  ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=BG; ctx.fillRect(0,0,cv.width,cv.height);
  var s=cam.z*DPR, sh=(now-shake<260)?Math.sin(now/18)*3*(1-(now-shake)/260)*DPR:0, tx0=Math.round(cv.width/2-cam.x*s), ty0=Math.round(CY*DPR-cam.y*s+sh);
  ctx.setTransform(s,0,0,s,tx0,ty0);
  var L=cam.x-W/2/cam.z, Tp=cam.y-CY/cam.z, Rr=cam.x+W/2/cam.z, B=cam.y+(H-CY)/cam.z; lights.length=0;
  drawGround(L,Tp,Rr,B,s); far=s<1.15;
  var smooth=s<1.9; ctx.imageSmoothingEnabled=smooth;

  // su parıltısı
  var tick=Math.floor(now/420);
  ctx.fillStyle='rgba(222,242,255,0.55)';
  if(s>1) for(y=0;y<N;y++)for(x=0;x<N;x++){
    if(map[y*N+x]!==T.WATER||!explored[y*N+x]) continue; var wx=(x-y)*HW, wy=(x+y)*HH;
    if(wx<L-HW||wx>Rr+HW||wy<Tp-2*HH||wy>B) continue;
    var q=h2(x+tick*3,y-tick*5,71); if(q<0.2){ var X=wx-7+Math.floor(q*60), Y=wy+4+Math.floor(h2(x,y,tick)*8); ctx.fillRect(X,Y,3.5,0.5); ctx.fillRect(X+1,Y+0.5,1.5,0.5); }
  }
  drawTrails(L,Tp,Rr,B);

  // gölgeler + tarlalar
  ctx.globalAlpha=0.35+0.65*(1-night);
  for(i=0;i<buildings.length;i++){ var b=buildings[i]; wx=(b.x-b.y)*HW; wy=(b.x+b.y)*HH; if(wx<L-70||wx>Rr+50||wy<Tp-50||wy>B+50) continue; S(sprOf(b)+'~s',wx,wy); }
  for(i=0;i<pois.length;i++) if(explored[pois[i].y*N+pois[i].x]) S(pois[i].k+'~s',(pois[i].x-pois[i].y)*HW,(pois[i].x+pois[i].y)*HH);
  ctx.globalAlpha=1;
  for(i=0;i<flats.length;i++){ var f=flats[i]; drawB(f,sprOf(f),(f.x-f.y)*HW,(f.x+f.y)*HH,now,0); }

  // yerleştirirken ızgara
  if(sel&&sel!=='demolish'&&s>1.2){
    var c1=pick(0,0), c2=pick(W,0), c3=pick(0,H), c4=pick(W,H), gx0=Math.max(0,Math.floor(Math.min(c1.fx,c3.fx))), gx1=Math.min(N,Math.ceil(Math.max(c2.fx,c4.fx))), gy0=Math.max(0,Math.floor(Math.min(c1.fy,c2.fy))), gy1=Math.min(N,Math.ceil(Math.max(c3.fy,c4.fy)));
    ctx.strokeStyle='rgba(255,250,225,0.16)'; ctx.lineWidth=0.5; ctx.beginPath();
    for(x=gx0;x<=gx1;x++){ ctx.moveTo((x-gy0)*HW,(x+gy0)*HH); ctx.lineTo((x-gy1)*HW,(x+gy1)*HH); } for(y=gy0;y<=gy1;y++){ ctx.moveTo((gx0-y)*HW,(gx0+y)*HH); ctx.lineTo((gx1-y)*HW,(gx1+y)*HH); } ctx.stroke();
    if(DEF[sel]&&(sel==='well'||sel==='market'||sel==='tower')&&hover) ring(hover.fx,hover.fy,sel==='well'?RULES.wellR:(sel==='market'?RULES.marketR:RULES.towerRange));
  }
  // sisin kenarındaki ağaçlar sisin altında kalır
  for(i=0;i<objs.length;i++){ var o=objs[i]; if(!o.n||o.poi||o.rv||explored[o.y*N+o.x]||!fringe(o.x,o.y)) continue; wx=(o.x-o.y)*HW; wy=(o.x+o.y)*HH; if(wx<L-48||wx>Rr+48||wy<Tp-24||wy>B+56) continue; S(o.n,wx+o.jx,wy+o.jy); }
  // sis (kare uzayında çizilir)
  ctx.imageSmoothingEnabled=true; ctx.save(); ctx.transform(HW/FS,HH/FS,-HW/FS,HH/FS,0,0); ctx.drawImage(fogCv,-FM*FS,-FM*FS); ctx.restore(); ctx.imageSmoothingEnabled=smooth;

  // seçili bina / nokta
  if(cardSel){ var cb=cardSel.b||cardSel.p; if(cb) mark(cb.x,cb.y,cardSel.b?DEF[cb.t].s:1,'rgba(255,217,90,0.28)','rgba(255,235,160,0.95)');
    if(cardSel.b){ if(cb.t==='tower') ring(cb.x+0.5,cb.y+0.5,RULES.towerRange+(cb.lv-1)*RULES.upRange); if(cb.t==='well') ring(cb.x+0.5,cb.y+0.5,RULES.wellR+(cb.lv-1)*3); if(cb.t==='market') ring(cb.x+1,cb.y+1,RULES.marketR); } }

  // ayakta duranlar (arkadan öne)
  ents.length=0;
  for(i=0;i<villagers.length;i++) pushE(villagers[i],villagers[i].job&&!villagers[i].job.dead?DEF[villagers[i].job.t].job:villagers[i].look,L,Tp,Rr,B);
  for(i=0;i<foes.length;i++) pushE(foes[i],foes[i].k,L,Tp,Rr,B);
  for(i=0;i<soldiers.length;i++) pushE(soldiers[i],'soldier',L,Tp,Rr,B);
  for(i=0;i<specials.length;i++) if(specials[i].look) pushE(specials[i],specials[i].look,L,Tp,Rr,B);
  ents.sort(function(a,b){ return a.k2-b.k2; });
  var vi=0, bob=Math.sin(now/260)*1.2, marks=[];
  for(i=0;i<objs.length;i++){
    o=objs[i]; while(vi<ents.length&&ents[vi].k2<o.d) drawE(ents[vi++],now,night);
    wx=(o.x-o.y)*HW; wy=(o.x+o.y)*HH;
    if(wx<L-56||wx>Rr+56||wy<Tp-40||wy>B+70||!explored[o.y*N+o.x]||(far&&o.deco&&o.n!=='oak1')) continue;
    if(o.b){ b=o.b; var n=sprOf(b); drawB(b,n,wx,wy,now,night);
      if(night>0.3) lampOf(b,wx,wy,now);
      if(b.t==='house'&&!b.sick) smoke(b,wx,wy,now,night);
      if(b.hp<DEF[b.t].hp-1&&(foes.length||cardSel&&cardSel.b===b)) marks.push(b);
    } else {
      var k=o.n; if(night>0.35&&AT[k+'~l']) k+='~l'; S(k,wx+o.jx,wy+o.jy);
      if(o.poi){ if(night>0.3) poiLamp(o.poi.k,wx,wy,now); if(!knownPoi(o.poi.k)&&G.mode!=='demo') SQ('qmark',wx,wy-AT[o.n][5]/AD-14+bob); }
      else if(o.ev&&o.ev.k==='star'){ if(night>0.2) lit(wx,wy+4,46,'c',1); SQ('qmark',wx,wy-22+bob); }
    }
  }
  while(vi<ents.length) drawE(ents[vi++],now,night);
  for(i=0;i<soldiers.length;i++) if(soldiers[i].i===0){ var ra=rallyOf(soldiers[i].b); if(cardSel&&cardSel.b===soldiers[i].b||sel==='rally'&&rallyB===soldiers[i].b) S('flag',(ra[0]-ra[1])*HW,(ra[0]+ra[1])*HH); }
  // hayalet tekne
  specials.forEach(function(e){ if(e.k==='boat'){ wx=(e.x-e.y)*HW; wy=(e.x+e.y)*HH+Math.sin(now/500)*0.8; ctx.globalAlpha=Math.min(1,e.t/3)*0.92; SF('ghostboat~l',wx,wy-HH,e.face); ctx.globalAlpha=1; lit(wx,wy-4,70,'c',0.95); if(!G.seen.boat) SQ('qmark',wx,wy-36+bob); } });
  // oklar
  for(i=0;i<arrows.length;i++){ var a=arrows[i], t=a.t/a.m, ax=a.x+(a.f.x-a.x)*t, ay=a.y+(a.f.y-a.y)*t, az=a.z*(1-t)+7*t+Math.sin(t*Math.PI)*9, t2=Math.min(1,t+0.06), bx=a.x+(a.f.x-a.x)*t2, by=a.y+(a.f.y-a.y)*t2, bz=a.z*(1-t2)+7*t2+Math.sin(t2*Math.PI)*9;
    wx=(ax-ay)*HW; wy=(ax+ay)*HH-az; ctx.save(); ctx.translate(wx,wy); ctx.rotate(Math.atan2((bx+by-ax-ay)*HH-(bz-az),(bx-by-ax+ay)*HW)); S('arrow',-2,-1.5); ctx.restore(); }
  // toz ve duman
  for(i=0;i<puffs.length;i++){ var u=puffs[i]; wx=(u.x-u.y)*HW; wy=(u.x+u.y)*HH-u.z; var r=u.r*(1+u.l*0.8); ctx.globalAlpha=Math.max(0,1-u.l/u.m)*(u.a||0.9); ctx.fillStyle=u.c; ctx.fillRect(Math.round((wx-r)*2)/2,Math.round((wy-r)*2)/2,Math.round(r*4)/2,Math.round(r*4)/2); }
  ctx.globalAlpha=1;

  // bulut gölgeleri ve kuşlar (gündüz)
  if(night<0.6&&s>0.9){ ctx.globalAlpha=1-night/0.6; ctx.imageSmoothingEnabled=true; ctx.save(); ctx.transform(HW/5,HH/5,-HW/5,HH/5,0,0); var of=(now/260)%128, pt=ctx.createPattern(cloudPat,'repeat'); ctx.translate(of,of*0.4%128); ctx.fillStyle=pt; ctx.fillRect(-140,-140,N*5+280,N*5+280); ctx.restore(); ctx.globalAlpha=1; ctx.imageSmoothingEnabled=smooth; }
  drawBirds(now,L,Tp,Rr,B,night);

  // gece: ortam rengi + ışıklar
  if(night>0.005||li.c[1]<254){
    var lw=Math.ceil(W/LD), lh=Math.ceil(H/LD); if(!lightCv){ lightCv=mk(lw,lh); lightG=lightCv.getContext('2d'); } if(lightCv.width!==lw||lightCv.height!==lh){ lightCv.width=lw; lightCv.height=lh; }
    lightG.globalCompositeOperation='source-over'; lightG.globalAlpha=1; lightG.fillStyle='rgb('+li.c.map(Math.round).join(',')+')'; lightG.fillRect(0,0,lw,lh); lightG.globalCompositeOperation='lighter';
    for(i=0;i<lights.length;i+=5){ var R=lights[i+2]*cam.z/LD, lx=(W/2+(lights[i]-cam.x)*cam.z)/LD, ly=(CY+(lights[i+1]-cam.y)*cam.z)/LD; lightG.globalAlpha=Math.min(1,lights[i+4]*night); lightG.drawImage(glow[lights[i+3]],lx-R,ly-R*0.72,R*2,R*1.44); }
    ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=true; ctx.globalCompositeOperation='multiply'; ctx.drawImage(lightCv,0,0,lw*LD*DPR,lh*LD*DPR); ctx.globalCompositeOperation='source-over';
    ctx.setTransform(s,0,0,s,tx0,ty0); ctx.imageSmoothingEnabled=smooth;
  }
  // karanlıkta parlayanlar
  ctx.globalCompositeOperation='lighter';
  if(night>0.2) for(i=0;i<lights.length;i+=5){ var R2=lights[i+2]*0.62; ctx.globalAlpha=0.17*night*lights[i+4]; ctx.drawImage(glow[lights[i+3]],lights[i]-R2,lights[i+1]-R2*0.72,R2*2,R2*1.44); }
  specials.forEach(function(e){ if(e.k==='wisps') for(var j=0;j<3;j++){ var g=now/900+j*2.1, wx2=(e.x-e.y)*HW+Math.cos(g)*13, wy2=(e.x+e.y)*HH-16+Math.sin(g*1.3)*7, rr=11+Math.sin(now/200+j)*2, fa=e.end?Math.max(0,1-e.end/14):1; ctx.globalAlpha=fa; ctx.drawImage(glow.c,wx2-rr,wy2-rr,rr*2,rr*2); ctx.fillStyle='#f2ffff'; ctx.fillRect(wx2-1.5,wy2-1.5,3,3); } });
  if(night>0.55&&s>1.4) fireflies(now,L,Tp,Rr,B,night);
  if(skyStar){ t=skyStar.t/1.5; wx=(skyStar.x-skyStar.y)*HW; wy=(skyStar.x+skyStar.y+1)*HH; for(i=0;i<16;i++){ var tt=Math.max(0,t-i*0.012), q2=1-tt; ctx.globalAlpha=(1-i/16)*0.9; var r3=(i===0?12:7-i*0.35); ctx.drawImage(glow.c,wx+q2*190-r3,wy-q2*330-r3,r3*2,r3*2); } }
  ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;

  // işaretler: ışıktan etkilenmez
  for(i=0;i<buildings.length;i++){ b=buildings[i]; if(!b.issue&&!b.crop) continue; var sp=DEF[b.t].s; wx=(b.x-b.y)*HW; wy=(b.x+b.y)*HH; if(wx<L-20||wx>Rr+20||wy<Tp-20||wy>B+60) continue; n=AT[sprOf(b)]; if(b.crop) SQ('qmark',wx,wy+HH*sp-20+bob); else SQ('emark',wx,wy-n[5]/AD-12+bob); }
  if(s>1.6) for(i=0;i<buildings.length;i++){ b=buildings[i]; if(b.lv<2||b.t==='house') continue; sp=DEF[b.t].s; wx=(b.x-b.y)*HW; wy=(b.x+b.y+2*sp)*HH-4; if(wx<L-20||wx>Rr+20||wy<Tp-20||wy>B+20||!explored[b.y*N+b.x]) continue;   // geliştirme yıldızları
    for(k=0;k<b.lv-1;k++){ var px=wx+(k-(b.lv-2)/2)*6; ctx.fillStyle='#2a1a10'; ctx.fillRect(px-2.5,wy-1,5,3); ctx.fillRect(px-1.5,wy-2,3,5); ctx.fillStyle='#ffd75e'; ctx.fillRect(px-1.5,wy-0.5,3,2); ctx.fillRect(px-0.5,wy-1.5,1,4); } }
  if(G.mode==='build'||G.mode==='defend'||G.mode==='sand') specials.forEach(function(e){ if(e.k==='merchant'&&e.st==='stay') SQ('qmark',(e.x-e.y)*HW,(e.x+e.y)*HH-30+bob); });
  marks.forEach(function(b){ var q=b.hp/DEF[b.t].hp, sp=DEF[b.t].s; wx=(b.x-b.y)*HW; wy=(b.x+b.y)*HH-AT[sprOf(b)][5]/AD-5; ctx.fillStyle='#22160f'; ctx.fillRect(wx-10.5,wy-0.5,21,3); ctx.fillStyle=q>0.5?'#76c25c':(q>0.25?'#e8c04a':'#d1564a'); ctx.fillRect(wx-10,wy,20*q,2); });
  drawFloats(now);
  drawGhost(now);
  if(flash){ var fa=1-(now-flash.t0)/450; if(fa<=0) flash=null; else{ tilePath(flash.x,flash.y,flash.s); ctx.fillStyle='rgba(230,50,40,'+(0.6*fa).toFixed(3)+')'; ctx.fill(); } }
  if(foes.length) foeArrows(L,Tp,Rr,B);
}
function fringe(x,y){ for(var a=-2;a<=2;a++)for(var c=-2;c<=2;c++){ var X=x+c, Y=y+a; if(X>=0&&Y>=0&&X<N&&Y<N&&explored[Y*N+X]) return true; } return false; }
function ring(fx,fy,r){ ctx.save(); ctx.transform(HW,HH,-HW,HH,0,0); ctx.beginPath(); ctx.arc(fx,fy,r,0,Math.PI*2); ctx.restore(); ctx.fillStyle='rgba(255,235,160,0.07)'; ctx.fill(); ctx.strokeStyle='rgba(255,235,160,0.6)'; ctx.lineWidth=0.8; ctx.setLineDash([4,3]); ctx.stroke(); ctx.setLineDash([]); }
function lampOf(b,wx,wy,now){
  var fl=0.92+Math.sin(now/90+b.v)*0.06;
  switch(b.t){ case 'house': lit(wx,wy+6,b.lv>1?46:38,'w',0.95); break; case 'market': lit(wx,wy+6,74,'w',fl); break; case 'tower': lit(wx,wy-10,46,'o',fl); break; case 'barracks': lit(wx-9,wy+20,58,'o',fl); lit(wx+6,wy+6,30,'w',0.6); break; case 'store': case 'wood': case 'fisher': lit(wx,wy+7,26,'w',0.6); break; }
}
function poiLamp(k,wx,wy,now){
  var pu=0.8+Math.sin(now/700)*0.2; if(isRiv(k)){ lit(wx-10,wy+4,64,'w',0.85); lit(wx+12,wy+10,52,'o',0.8); return; }
  if(k==='hermit') lit(wx+4,wy+6,44,'w',0.95); else if(k==='mring') lit(wx,wy+6,46,'c',pu); else if(k==='rune') lit(wx,wy-2,44,'c',pu); else if(k==='gwell') lit(wx,wy+2,50,'g',pu); else if(k==='cave') lit(wx-2,wy+10,32,'o',0.9); else if(k==='galata') lit(wx,wy-8,40,'w',0.9); else if(k==='circle') lit(wx,wy+8,44,'c',pu*0.7); else if(k==='otower') lit(wx-6,wy-8,18,'g',0.8);
}
function smoke(b,wx,wy,now,night){ if(((now/520+b.v)|0)!==b.smk){ b.smk=(now/520+b.v)|0; if((b.smk+b.v)%3===0&&puffs.length<200){ var h=b.lv>1?39:29, c=(b.v%3)===0?[0.68,0.30]:[0.30,0.32]; puffs.push({x:b.x+c[0],y:b.y+c[1],z:h-3,vx:0.10,vy:-0.06,vz:5,l:0,m:2.6,c:'#d8d6d0',r:1.1,a:0.42}); } } }
function drawBirds(now,L,Tp,Rr,B,night){
  if(night>0.3||cam.z<0.9){ return; }
  if(!birds.length&&Math.random()<0.0016){ var y0=Tp+(B-Tp)*Math.random(), n=3+((Math.random()*5)|0); for(var i=0;i<n;i++) birds.push({x:L-20-i*9-Math.random()*5,y:y0+(i%2?1:-1)*i*4,ph:Math.random()*6}); }
  for(i=birds.length-1;i>=0;i--){ var b=birds[i]; b.x+=0.55; b.y+=0.12; if(b.x>Rr+60||b.x<L-140){ birds.splice(i,1); continue; } var u=Math.sin(now/110+b.ph)>0?1:-1; ctx.fillStyle='rgba(20,30,36,0.18)'; ctx.fillRect(b.x-2,b.y+34,4,1); ctx.fillStyle='#f4f2ea'; ctx.fillRect(b.x-0.5,b.y,1.5,1); ctx.fillRect(b.x-2.5,b.y-u,2,1); ctx.fillRect(b.x+1,b.y-u,2,1); }
}
function fireflies(now,L,Tp,Rr,B,night){
  for(var i=0;i<26;i++){ var q=h2(i,3,9), w=h2(i,5,9), cx=((q*900+now*0.004*(w-0.5)+i*37)%(Rr-L+40)+(Rr-L+40))%(Rr-L+40)+L-20, cy=((w*700+i*53)%(B-Tp))+Tp+Math.sin(now/900+i)*8, fx=(cx/HW+cy/HH)/2, fy=(cy/HH-cx/HW)/2, X=Math.floor(fx), Y=Math.floor(fy); if(tileAt(X,Y)===-1||!explored[Y*N+X]||map[Y*N+X]===T.WATER||map[Y*N+X]===T.ROCK) continue;
    var a=Math.max(0,Math.sin(now/600+i*1.7)); if(a<0.1) continue; ctx.globalAlpha=a*night*0.8; ctx.drawImage(glow.y,cx-5,cy-11,10,10); ctx.fillStyle='#f6ffb0'; ctx.fillRect(cx-0.5,cy-6.5,1,1); }
}
function drawFloats(now){
  ctx.font='bold 7px Georgia,serif'; ctx.textAlign='center'; ctx.lineJoin='round';
  for(var i=floats.length-1;i>=0;i--){
    var f=floats[i], a=(now-f.t0)/1400; if(a>=1){ floats.splice(i,1); continue; } if(a<0) continue;
    var wx=(f.fx-f.fy)*HW, wy=(f.fx+f.fy)*HH-30-a*12, ic=f.icon?AT['c_'+f.icon]:null, iw=ic?ic[2]/AD:0, tw=ctx.measureText(f.txt).width, off=ic?(iw+1)/2:0;
    ctx.globalAlpha=a<0.7?1:(1-a)/0.3; ctx.lineWidth=2; ctx.strokeStyle='rgba(30,18,10,0.9)'; ctx.strokeText(f.txt,wx+off,wy); ctx.fillStyle=f.bad?'#ffb3a6':'#fff4c2'; ctx.fillText(f.txt,wx+off,wy);
    if(ic) ctx.drawImage(atlas,ic[0],ic[1],ic[6]||ic[2],ic[7]||ic[3],wx+off-tw/2-iw-1,wy-ic[3]/AD,iw,ic[3]/AD);
  }
  ctx.globalAlpha=1;
}
function ghostSpr(t,fp){ if(t==='wall') return 'wall'+wallMask(fp.x,fp.y); if(t==='road') return 'road'+roadMask(fp.x,fp.y); if(t==='gate'){ var m=wallMask(fp.x,fp.y); return 'gate'+((m&10)&&!(m&5)?1:0); } if(t==='house') return 'house'+(Math.floor(h2(fp.x,fp.y,5)*997)%3); if(t==='field') return 'field3'; return t; }
function drawGhost(now){
  if(line){ var ok=0; line.t.forEach(function(q){ var bad=check({x:q[0],y:q[1],s:1},sel); mark(q[0],q[1],1,bad?'rgba(220,60,50,0.45)':'rgba(90,220,110,0.45)',bad?'rgba(255,220,210,0.9)':'rgba(235,255,235,0.9)'); if(!bad){ ctx.globalAlpha=0.7; S(sel==='road'?'road15':'wall0',(q[0]-q[1])*HW,(q[0]+q[1])*HH); ctx.globalAlpha=1; } }); return; }
  if(!hover||!sel) return;
  if(sel==='demolish'){ var bb=bAt(Math.floor(hover.fx),Math.floor(hover.fy)); if(bb) mark(bb.x,bb.y,DEF[bb.t].s,'rgba(220,60,50,0.45)','rgba(255,220,210,0.9)'); return; }
  if(sel==='rally'){ S('flag',(Math.floor(hover.fx)-Math.floor(hover.fy))*HW,(Math.floor(hover.fx)+Math.floor(hover.fy))*HH); return; }
  var fp=footprint(sel,hover.fx,hover.fy), bad=check(fp,sel);
  mark(fp.x,fp.y,fp.s,bad?'rgba(220,60,50,0.45)':'rgba(90,220,110,0.45)',bad?'rgba(255,220,210,0.9)':'rgba(235,255,235,0.9)');
  if(!bad){ ctx.globalAlpha=0.75; S(ghostSpr(sel,fp),(fp.x-fp.y)*HW,(fp.x+fp.y)*HH); ctx.globalAlpha=1; }
}
function foeArrows(L,Tp,Rr,B){ // ekran dışındaki haydutları kenarda göster
  var best=null,bd=1e9; for(var i=0;i<foes.length;i++){ var f=foes[i], wx=(f.x-f.y)*HW, wy=(f.x+f.y)*HH; if(f.state==='flee') continue; if(wx>L&&wx<Rr&&wy>Tp&&wy<B) return; var d=Math.hypot(wx-cam.x,wy-cam.y); if(d<bd){ bd=d; best=[wx,wy]; } }
  if(!best) return; var a=Math.atan2(best[1]-cam.y,best[0]-cam.x), rx=(W/2-46)/cam.z, ry=(H/2-78)/cam.z, k=Math.min(rx/Math.max(1e-6,Math.abs(Math.cos(a))),ry/Math.max(1e-6,Math.abs(Math.sin(a))));
  ctx.save(); ctx.translate(cam.x+Math.cos(a)*k,cam.y+Math.sin(a)*k); ctx.scale(1/cam.z,1/cam.z); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(-8,-12); ctx.lineTo(-3,0); ctx.lineTo(-8,12); ctx.closePath(); ctx.fillStyle='#d1564a'; ctx.fill(); ctx.lineWidth=2.5; ctx.strokeStyle='#2a0f0c'; ctx.stroke(); ctx.restore();
}
