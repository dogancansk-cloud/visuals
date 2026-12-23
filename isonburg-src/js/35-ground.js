/* ---------- zemin: piksel piksel, doğal geçişli ---------- */
var NTS=256, NT=new Float32Array(NTS*NTS);
(function(){ for(var i=0;i<NTS*NTS;i++) NT[i]=h2(i%NTS,(i/NTS)|0,501); })();
function ns(x,y){
  var x0=Math.floor(x), y0=Math.floor(y), fx=x-x0, fy=y-y0;
  fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy);
  var a=(y0&255)*NTS, b=((y0+1)&255)*NTS, c=x0&255, d=(x0+1)&255;
  var p=NT[a+c], q=NT[a+d], r=NT[b+c], s=NT[b+d];
  return p+(q-p)*fx+(r-p)*fy+(p-q-r+s)*fx*fy;
}
function hx(c){ return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]; }
function ramp(l){ return new Uint32Array(l.map(function(c){ var h=hx(c); return (255<<24|h[2]<<16|h[1]<<8|h[0])>>>0; })); }
var GP={
  grass:ramp(['#47733a','#548543','#62964c','#70a656','#80b562','#94c471']),
  forest:ramp(['#2f5531','#3a6538','#467540','#548549','#639452','#74a35d']),
  rock:ramp(['#5d6156','#717567','#868a78','#9a9d89','#aeb09b','#c1c2ad']),
  sand:ramp(['#a98f60','#c0a672','#d4bd86','#e4d09b','#f0e0b2','#f8eccb']),
  water:ramp(['#1d4a7e','#245890','#2d68a2','#387ab4','#4a91c4','#64abd2','#86c4de']),
  path:ramp(['#7d6a44','#8f7a4e','#a08a59','#b19a67','#c0a975','#cdb884']),
  soil:ramp(['#3a261b','#4c3325','#5f4230','#74523c','#89654a','#9d785a'])
};
// harita temaları: yalnız değişen renk dizileri yazılır
var GP0={grass:GP.grass,forest:GP.forest,rock:GP.rock,sand:GP.sand,water:GP.water}, noFl=false, PAL={
  iron:{grass:['#5c7239','#6a8040','#798e48','#899c52','#9aaa5e','#acb96d'],forest:['#3c5a30','#486a37','#557a3f','#648a48','#749952','#86a85e'],rock:['#51433b','#665349','#7c6558','#937968','#aa8f7b','#c0a790'],sand:['#8f7a5a','#a58f6b','#b9a47d','#cbb890','#dbcba6','#e9dcbd']},
  ash:{grass:['#5d6630','#6b7437','#7a833f','#8a9249','#9ba155','#adb064'],forest:['#4b3f24','#5a4b2a','#6a5831','#7b6639','#8d7643','#9f8750'],water:['#1b3f5e','#22496b','#2b577a','#37688c','#4a7d9f','#6596b3','#88b1c7']},
  salt:{grass:['#55803a','#629143','#70a14c','#7fb157','#90c064','#a4cf74'],sand:['#bfa878','#d2bc8a','#e2cf9e','#eeddb2','#f6e9c7','#fbf3dc'],water:['#17587c','#1e6b90','#277fa4','#3594b6','#4dabc6','#70c2d3','#9cd8e0']},
  frost:{noFl:true,grass:['#aab9cc','#bccada','#cdd8e4','#dce5ee','#eaf0f5','#f8fbfd'],forest:['#8698ad','#98a9bc','#a9b9c9','#bbc8d6','#ccd7e2','#dde5ed'],rock:['#565c66','#6a717b','#808791','#979ea8','#b2b9c2','#d0d6dd'],sand:['#93a6ba','#a8b9ca','#bccad8','#cfdae5','#e0e8f0','#eef3f8'],water:['#17384f','#1e4860','#275a73','#346e88','#49859d','#6a9fb5','#9bc1d2']},
  river:{grass:['#3f7a37','#4c8c40','#5a9d49','#69ae53','#7bbd5f','#90cc6f'],water:['#1c5273','#236386','#2c7598','#3989aa','#4e9fbb','#6fb7cb','#98cfdb']}
};
function setPal(){ var p=PAL[mapK()]||{}; for(var k in GP0) GP[k]=p[k]?ramp(p[k]):GP0[k]; noFl=!!p.noFl; }
var FOAM=ramp(['#dff2f4'])[0], FL=ramp(['#f6e07a','#fbf6ea','#e88f7c','#b79ae0','#fbf6ea']);
var gSD=new Float32Array(N*N), gFO=new Float32Array(N*N), gRO=new Float32Array(N*N);
function groundFields(){
  var x,y,ax,ay,i;
  for(y=0;y<N;y++)for(x=0;x<N;x++){
    i=y*N+x; var w=map[i]===T.WATER, best=6;
    for(ay=-5;ay<=5;ay++)for(ax=-5;ax<=5;ax++){ var t=tileAt(x+ax,y+ay); if(t===-1) continue; if((t===T.WATER)!==w){ var d=Math.hypot(ax,ay); if(d<best) best=d; } }
    gSD[i]=(w?1:-1)*(best-0.5); gFO[i]=map[i]===T.FOREST?1:0; gRO[i]=map[i]===T.ROCK?1:0;
  }
}
function bl(a,u,v){ // kare merkezlerinden yumuşak örnekleme
  u-=0.5; v-=0.5; var x0=Math.floor(u), y0=Math.floor(v), fx=u-x0, fy=v-y0, x1=x0+1, y1=y0+1;
  if(x0<0)x0=0; if(y0<0)y0=0; if(x1<0)x1=0; if(y1<0)y1=0; if(x1>=N)x1=N-1; if(y1>=N)y1=N-1; if(x0>=N)x0=N-1; if(y0>=N)y0=N-1;
  var p=a[y0*N+x0], q=a[y0*N+x1], r=a[y1*N+x0], s=a[y1*N+x1];
  return p+(q-p)*fx+(r-p)*fy+(p-q-r+s)*fx*fy;
}
var GH=N*HH*2+16;                 // zemin yüksekliği (dünya pikseli)
// (ax,ay): görsel pikseli; st: 1 = tam ayrıntı, 2 = yarım
function gcol(X,Y){
  var wx=X/AD-N*HW, wy=Y/AD, fx=(wx/HW+wy/HH)/2, fy=(wy/HH-wx/HW)/2;
  if(fx<0||fy<0) return 0;
  var hs=NT[((Y*7+(X>>8)*13)&255)*NTS+((X*3+(Y>>8)*5)&255)];
  if(fx>=N||fy>=N){ // haritanın ön kenarı
    var a=wx/HW, z=-1;
    if(fx>=N&&N-a>=0&&N-a<=N) z=8*(2*N-a)-wy; 
    if(fy>=N&&N+a>=0&&N+a<=N) z=8*(2*N+a)-wy;
    if(z>0||z<-13) return 0;
    var ex=Math.min(N-0.01,fx), ey=Math.min(N-0.01,fy), wt=bl(gSD,ex,ey)>0, lv=2.6+z*0.12+(ns(wx*0.3,wy*0.5)-0.5)*2+(hs-0.5)+(fy>=N?0.8:-0.4);
    lv=lv<0?0:(lv>5?5:lv|0); return wt?GP.water[lv>3?3:lv]:GP.soil[lv];
  }
  var w1=ns(fx*1.15,fy*1.15), w2=ns(fx*4.1+17,fy*4.1+9), low=ns(fx*0.36+3,fy*0.36+40);
  var d=bl(gSD,fx,fy)+(w2-0.5)*0.30+(w1-0.5)*0.42, L;
  if(d>0){
    if(d<0.07) return FOAM;
    if(d<0.17&&hs<0.35) return GP.water[6];
    L=6.1-d*2.1+(w2-0.5)*0.9+(hs-0.5)*0.7; if(L<0) L=0; if(L>6) L=6; return GP.water[L|0];
  }
  if(d>-0.92){
    L=3.0+(w2-0.5)*1.6+(hs-0.5)*1.1; if(d>-0.16) L-=1.5; else if(d<-0.80) L-=0.7; if(hs>0.985) L=1;
    return GP.sand[L<0?0:(L>5?5:L|0)];
  }
  var r=bl(gRO,fx,fy)+(w2-0.5)*0.55+(w1-0.5)*0.25, f=bl(gFO,fx,fy)+(w2-0.5)*0.6+(w1-0.5)*0.35, P=GP.grass;
  L=2.55+(low-0.5)*2.6+(w2-0.5)*1.2+(hs-0.5)*0.75;
  if(r>0.5){ P=GP.rock; if(r<0.56) L-=1.2; var cr=Math.abs(ns(fx*2.6+50,fy*2.6)-0.5); if(cr<0.035) L-=1.5; }
  else if(f>0.5){ P=GP.forest; if(f<0.55) L-=0.5; if(hs>0.965) return GP.soil[4]; }
  if(P!==GP.rock){ // ot tutamları ve çiçekler
    var cx=X>>2, cy=Y>>2, h=NT[((cy*31+cx*7)&255)*NTS+((cx*17+cy*3)&255)], mx=X&3, my=Y&3;
    if(h>0.86){ if((mx===1&&my<3)||(mx===2&&my>0&&my<3)||(mx===0&&my===1)) L+=1.35; if(my===3&&mx<3) L-=1.1; }
    else if(h<0.007&&P===GP.grass&&mx<2&&my<2&&!noFl) return FL[((cx*5+cy)&255)%5];
  }
  return P[L<0?0:(L>5?5:L|0)];
}
var CS=512, chunks={}, chunkN=0, low=null, lowRow=0, lowG=null, lowReady=false, LSCALE=1;  // low: yarım ayrıntı, tek resim
function shadowsInto(g,x0,y0,w,h,k){ // ağaç ve kaya gölgeleri zemine işlenir; k: görsel pikseli -> hedef
  for(var i=0;i<statics.length;i++){
    var o=statics[i], m=AT[o.n+'~s']; if(!m||o.deco) continue;
    var X=((o.x-o.y)*HW+N*HW+o.jx)*AD-m[4], Y=((o.x+o.y)*HH+o.jy)*AD-m[5];
    if(X>x0+w||Y>y0+h||X+m[2]<x0||Y+m[3]<y0) continue;
    g.drawImage(atlas,m[0],m[1],m[6]||m[2],m[7]||m[3],(X-x0)*k,(Y-y0)*k,m[2]*k,m[3]*k);
  }
}
function lowStart(){ low=mk(N*HW*2,GH); lowG=low.getContext('2d'); lowRow=0; lowReady=false; }
function lowStep(ms){ // açılışta parça parça boyanır; bitince true
  var t0=performance.now(), W=low.width, R=16;
  while(lowRow<GH){
    var rows=Math.min(R,GH-lowRow), im=lowG.createImageData(W,rows), b=new Uint32Array(im.data.buffer), i=0;
    for(var y=0;y<rows;y++)for(var x=0;x<W;x++) b[i++]=gcol(x*2,(lowRow+y)*2);
    lowG.putImageData(im,0,lowRow); lowRow+=rows;
    if(performance.now()-t0>ms) return false;
  }
  if(!lowReady){ shadowsInto(lowG,0,0,W*2,GH*2,0.5); lowReady=true; }
  return true;
}
// ayrıntılı parçalar kare kare boyanır, böylece kaydırırken takılma olmaz
var job=null;
function chunkWork(ms){
  if(!job) return; var t0=performance.now(), X0=job.cx*CS, Y0=job.cy*CS, R=16;
  while(job.y<CS){
    var im=job.im, b=job.b, i=0, Y=Y0+job.y; for(var y=0;y<R;y++)for(var x=0;x<CS;x++) b[i++]=gcol(X0+x,Y+y);
    job.g.putImageData(im,0,job.y); job.y+=R; if(performance.now()-t0>ms) break;
  }
  dirty=true; if(job.y<CS) return;
  shadowsInto(job.g,X0,Y0,CS,CS,1); chunks[job.cx+','+job.cy]={c:job.c,t:performance.now()}; chunkN++; job=null;
  if(chunkN>26){ var ok=null, ot=1e18; for(var q in chunks) if(chunks[q].t<ot){ ot=chunks[q].t; ok=q; } delete chunks[ok]; chunkN--; }
}
function drawGround(L,Tp,Rr,B,s){
  ctx.imageSmoothingEnabled=s<1;
  if(s<1.45||!lowReady){ if(low) ctx.drawImage(low,-N*HW,0); return; }
  var x0=Math.max(0,Math.floor((L+N*HW)*AD/CS)), x1=Math.min(Math.ceil(N*HW*2*AD/CS)-1,Math.floor((Rr+N*HW)*AD/CS)), y0=Math.max(0,Math.floor(Tp*AD/CS)), y1=Math.min(Math.ceil(GH*AD/CS)-1,Math.floor(B*AD/CS)), q=CS/AD, best=null, bd=1e9, x,y,t=performance.now(), mx=(x0+x1)/2, my=(y0+y1)/2, jobIn=false;
  for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++) if(!chunks[x+','+y]){ var d=Math.hypot(x-mx,y-my); if(d<bd){ bd=d; best=[x,y]; } if(job&&job.cx===x&&job.cy===y) jobIn=true; }
  if(best) ctx.drawImage(low,-N*HW,0);
  for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){ var c=chunks[x+','+y]; if(c){ c.t=t; ctx.drawImage(c.c,x*q-N*HW,y*q,q,q); } }
  if(best){ if(!job||!jobIn){ var cv2=mk(CS,CS), g=cv2.getContext('2d'), im=g.createImageData(CS,16); job={cx:best[0],cy:best[1],c:cv2,g:g,im:im,b:new Uint32Array(im.data.buffer),y:0}; } chunkWork(7); }
}

/* ---------- patikalar: köylülerin yürüdüğü yer aşınır ---------- */
var wear=new Float32Array(N*N), trailSpr=[], TDIR=[[1,0],[0,1],[1,1],[1,-1]];
function makeTrails(){ // üç aşınma derecesi, dörder çeşit
  for(var lv=0;lv<3;lv++){ trailSpr[lv]=[]; for(var v=0;v<4;v++){
    var W=68,H=36,c=mk(W,H), g=c.getContext('2d'), im=g.createImageData(W,H), b=new Uint32Array(im.data.buffer);
    for(var y=0;y<H;y++)for(var x=0;x<W;x++){
      var sx=(x+0.5-W/2)/AD, sy=(y+0.5-H/2)/AD, fx=(sx/HW+sy/HH)/2, fy=(sy/HH-sx/HW)/2, r=Math.hypot(fx,fy), n=ns(x*0.14+v*31+7,y*0.24+lv*17), h=NT[((y+v*9)&255)*NTS+((x*3+v*50)&255)];
      var R=[0.30,0.37,0.43][lv]*(0.66+n*0.68), a=(R-r)/0.17; if(a<=0||h>[0.42,0.8,1.05][lv]*(0.25+a)) continue;
      var L=[1.6,2.3,2.8][lv]+(n-0.5)*2.2+(h-0.5)*1.4-(a<0.45?1.0:0); b[y*W+x]=GP.path[L<0?0:(L>5?5:L|0)];
    }
    g.putImageData(im,0,0); trailSpr[lv].push(c);
  }}
}
function wlev(w){ return w>0.55?2:(w>0.28?1:(w>0.10?0:-1)); }
function drawTrails(L,Tp,Rr,B){ // aşınmış komşu kareler ara parçalarla birbirine bağlanır
  for(var i=0;i<N*N;i++){
    var w=wear[i]; if(w<0.1) continue; var x=i%N, y=(i/N)|0, wx=(x-y)*HW, wy=(x+y+1)*HH;
    if(wx<L-40||wx>Rr+40||wy<Tp-24||wy>B+24||!explored[i]||(map[i]!==T.GRASS&&map[i]!==T.FOREST)) continue;
    var a=wlev(w); ctx.drawImage(trailSpr[a][(x*3+y*5)&3],wx-17,wy-9,34,18);
    for(var k=0;k<4;k++){ var X=x+TDIR[k][0], Y=y+TDIR[k][1]; if(X<0||Y<0||X>=N||Y>=N) continue; var j=Y*N+X, q=wlev(wear[j]); if(q<0||!explored[j]||(map[j]!==T.GRASS&&map[j]!==T.FOREST)) continue;
      if(k>1&&(wear[y*N+X]>0.1||wear[Y*N+x]>0.1)) continue; if(q>a) q=a;
      ctx.drawImage(trailSpr[q][(x+y*3+k)&3],(wx+(X-Y)*HW)/2-17,(wy+(X+Y+1)*HH)/2-9,34,18); }
  }
}
