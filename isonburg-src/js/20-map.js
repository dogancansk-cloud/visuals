/* ---------- rastgele (her açılışta aynı harita) ---------- */
function h2(x,y,s){
  var n=(Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1442695041))+0x9e3779b9|0;
  n=Math.imul(n^(n>>>13),1274126177); n^=n>>>16;
  return (n>>>0)/4294967296;
}
function vn(x,y,sc,seed){
  var gx=x/sc, gy=y/sc, x0=Math.floor(gx), y0=Math.floor(gy), fx=gx-x0, fy=gy-y0;
  fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy);
  var a=h2(x0,y0,seed), b=h2(x0+1,y0,seed), c=h2(x0,y0+1,seed), d=h2(x0+1,y0+1,seed);
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;
}

/* ---------- harita ---------- */
var map=new Uint8Array(N*N);
var poiMap=new Uint8Array(N*N);   // 0 yok, yoksa keşif noktası sırası+1
var pois=[];                      // {k,x,y}
var poiDefault=[];
function tileAt(x,y){ return (x<0||y<0||x>=N||y>=N)?-1:map[y*N+x]; }
function nearType(x,y,s,t,r){
  for(var ay=y-r;ay<y+s+r;ay++)for(var ax=x-r;ax<x+s+r;ax++) if(tileAt(ax,ay)===t) return true;
  return false;
}
function genMap(){
  var x,y,i,C=N/2-0.5, m=mapK(), so=mapId*100, clr=mapId?8.6:6.5;
  for(y=0;y<N;y++)for(x=0;x<N;x++){
    var e=vn(x,y,13,11+so)*0.65+vn(x,y,5.5,12+so)*0.35;
    var f=vn(x,y,8,21+so)*0.7+vn(x,y,3,22+so)*0.3;
    var r=vn(x,y,6.5,31+so)*0.8+vn(x,y,2.5,32+so)*0.2;
    var dc=Math.hypot(x-C,y-C), wl=0.345, rk=0.775, fr=0.56;
    if(m==='iron'){ wl=0.285; rk=0.615; fr=0.63; if(Math.abs(vn(x,y,10,41+so)-0.5)<0.03&&vn(x,y,4,43+so)>0.42) r=1; }      // kaya sırtları, aralarında geçitler
    else if(m==='ash'){ wl=0.30; rk=0.83; fr=0.415; }
    else if(m==='salt'){ wl=0.37; rk=0.82; fr=0.60; e-=Math.max(0,dc-21)/27*0.44; }                                         // kıyıya doğru deniz
    else if(m==='frost'){ wl=0.30; rk=0.655; fr=0.50; }
    else if(m==='river'){ wl=0.25; rk=0.80; fr=0.585; }
    var t=T.GRASS;
    if(e<wl) t=T.WATER;
    else if(r>rk) t=T.ROCK;
    else if(f>fr) t=T.FOREST;
    if(m==='river'){ // haritayı boydan boya geçen ırmak; üç yerde sığ geçit
      var ry=C+13.5+4.4*Math.sin(x/9+0.7)+1.1*Math.sin(x/4.1), rw=1.95+vn(x,3,6,55)*0.7, dy=Math.abs(y+0.5-ry);
      if(dy<rw) t=((x>=16&&x<=17)||(x>=39&&x<=41)||(x>=61&&x<=62))?T.SAND:T.WATER;
      else if(dy<rw+2.2&&t===T.ROCK) t=T.GRASS;
    }
    if(dc<clr) t=T.GRASS;
    map[y*N+x]=t;
  }
  if(mapId){
    // oynanabilirlik: köyün yakınında kaya, su ya da orman hiç yoksa küçük birer tane konur
    [[T.ROCK,13,1.6,71],[T.WATER,14,2.4,72],[T.FOREST,12,2.3,73]].forEach(function(q){
      var has=false, ax, ay; for(ay=0;ay<N&&!has;ay++)for(ax=0;ax<N;ax++) if(map[ay*N+ax]===q[0]&&Math.hypot(ax-C,ay-C)<q[1]){ has=true; break; }
      if(has) return;
      var an=h2(q[3],mapId,7)*Math.PI*2, cx=Math.round(C+Math.cos(an)*(q[1]-2)), cy=Math.round(C+Math.sin(an)*(q[1]-2));
      for(ay=cy-3;ay<=cy+3;ay++)for(ax=cx-3;ax<=cx+3;ax++){ if(ax<1||ay<1||ax>=N-1||ay>=N-1) continue; if(Math.hypot(ax-cx,ay-cy)+(h2(ax,ay,q[3])-0.5)*0.9<q[2]&&Math.hypot(ax-C,ay-C)>=clr) map[ay*N+ax]=q[0]; }
    });
    // kayalarla çevrilip kopmuş araziye dar geçitler açılır (su ile ayrılan adalar ada kalır)
    var D4=[[1,0],[-1,0],[0,1],[0,-1]], land=function(t){ return t===T.GRASS||t===T.FOREST||t===T.SAND; };
    for(var it=0;it<60;it++){
      var comp=new Uint8Array(N*N), q0=[(C|0)*N+(C|0)], prev=new Int32Array(N*N).fill(-2), h, k, hit=-1; comp[q0[0]]=1;
      for(h=0;h<q0.length;h++){ var c0=q0[h]; for(k=0;k<4;k++){ var nx=c0%N+D4[k][0], ny=((c0/N)|0)+D4[k][1], ni=ny*N+nx; if(nx<0||ny<0||nx>=N||ny>=N||comp[ni]||!land(map[ni])) continue; comp[ni]=1; q0.push(ni); } }
      var q1=q0.slice(); for(h=0;h<q1.length;h++) prev[q1[h]]=-1;
      for(h=0;h<q1.length&&hit<0;h++){ var c1=q1[h]; for(k=0;k<4;k++){ var mx=c1%N+D4[k][0], my=((c1/N)|0)+D4[k][1], mi=my*N+mx; if(mx<1||my<1||mx>=N-1||my>=N-1||prev[mi]!==-2) continue;
        if(map[mi]===T.ROCK){ prev[mi]=c1; q1.push(mi); } else if(land(map[mi])&&!comp[mi]){ prev[mi]=c1; hit=mi; break; } } }
      if(hit<0) break;
      for(var pc=prev[hit];pc>=0&&map[pc]===T.ROCK;pc=prev[pc]) map[pc]=T.GRASS;
    }
  }
  // çok küçük su birikintilerini çime çevir
  var seen=new Uint8Array(N*N);
  for(i=0;i<N*N;i++){
    if(map[i]!==T.WATER||seen[i]) continue;
    var st=[i], grp=[]; seen[i]=1;
    while(st.length){
      var c=st.pop(), cx=c%N, cy=(c/N)|0; grp.push(c);
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){
        var nx=cx+o[0], ny=cy+o[1], ni=ny*N+nx;
        if(nx>=0&&ny>=0&&nx<N&&ny<N&&map[ni]===T.WATER&&!seen[ni]){ seen[ni]=1; st.push(ni); }
      });
    }
    if(grp.length<6) grp.forEach(function(c){ map[c]=T.GRASS; });
  }
  var src=map.slice();
  for(y=0;y<N;y++)for(x=0;x<N;x++){
    i=y*N+x;
    if(src[i]!==T.GRASS) continue;
    var w=function(ax,ay){ return ax>=0&&ay>=0&&ax<N&&ay<N&&src[ay*N+ax]===T.WATER; };
    if(w(x-1,y)||w(x+1,y)||w(x,y-1)||w(x,y+1)) map[i]=T.SAND;
  }
  if(m==='salt'){ // geniş kumsallar
    src=map.slice();
    for(y=1;y<N-1;y++)for(x=1;x<N-1;x++){ i=y*N+x; if(src[i]!==T.GRASS||Math.hypot(x-C,y-C)<clr) continue;
      if((src[i-1]===T.SAND||src[i+1]===T.SAND||src[i-N]===T.SAND||src[i+N]===T.SAND)&&h2(x,y,58)<0.62) map[i]=T.SAND; }
  }
}
// ilk 6 nokta: eski sürümlerle aynı yerde
function placePOIs(){
  var isG=function(x,y){ return map[y*N+x]===T.GRASS; };
  var defs=[
    {k:'ruins', dmin:13,dmax:20,ok:isG},
    {k:'circle',dmin:20,dmax:30,ok:isG},
    {k:'otower',dmin:28,dmax:38,ok:isG},
    {k:'wreck', dmin:14,dmax:40,ok:function(x,y){ return map[y*N+x]===T.SAND; }},
    {k:'cave',  dmin:16,dmax:34,ok:function(x,y){ return isG(x,y)&&(tileAt(x-1,y)===T.ROCK||tileAt(x,y-1)===T.ROCK); }},
    {k:'hermit',dmin:22,dmax:38,ok:function(x,y){
      if(map[y*N+x]!==T.FOREST) return false;
      var n=0; for(var ay=-1;ay<=1;ay++)for(var ax=-1;ax<=1;ax++) if(tileAt(x+ax,y+ay)===T.FOREST) n++;
      return n>=7; }}
  ];
  var SECT=[0,3,5,1,4,2], C=N/2-0.5, out=[];
  defs.forEach(function(d,idx){
    var best=null, bs=-1;
    for(var pass=0;pass<3&&!best;pass++){
      for(var y=3;y<N-3;y++)for(var x=3;x<N-3;x++){
        if(!d.ok(x,y)) continue;
        var dist=Math.hypot(x-C,y-C);
        if(pass<2&&(dist<d.dmin||dist>d.dmax)) continue;
        if(pass===2&&dist<12) continue;
        if(pass===0){ var sec=Math.floor((Math.atan2(y-C,x-C)+Math.PI)/(Math.PI*2)*6)%6; if(sec!==SECT[idx]) continue; }
        var far=true; for(var j=0;j<out.length;j++) if(Math.hypot(out[j].x-x,out[j].y-y)<10){ far=false; break; }
        if(!far) continue;
        var s=h2(x,y,90+idx); if(s>bs){ bs=s; best={x:x,y:y}; }
      }
    }
    if(!best&&mapId){ var okG=function(x,y){ var t=map[y*N+x]; return t===T.GRASS||(d.k==='wreck'&&t===T.SAND)||(d.k==='hermit'&&t===T.FOREST); };
      for(var yy=3;yy<N-3;yy++)for(var xx=3;xx<N-3;xx++){ if(!okG(xx,yy)||Math.hypot(xx-C,yy-C)<12) continue; var fr2=true; for(var jj=0;jj<out.length;jj++) if(Math.hypot(out[jj].x-xx,out[jj].y-yy)<8){ fr2=false; break; } if(!fr2) continue; var s3=h2(xx,yy,90+idx); if(s3>bs){ bs=s3; best={x:xx,y:yy}; } } }
    if(best){
      out.push({k:d.k,x:best.x,y:best.y});
      if(d.k==='hermit') [[1,0],[0,1],[1,1],[2,1],[1,2]].forEach(function(o){ map[(best.y+o[1])*N+best.x+o[0]]=T.GRASS; });
    }
  });
  return out;
}
// sonradan eklenen 8 nokta; blocked: üstünde bina olan kareler (eski kayıtlar için)
function placeMore(base,blocked){
  var out=base.slice(), C=N/2-0.5, want=[['mring',12,18,T.FOREST],['cart',12,17,T.GRASS],['graves',17,26,T.GRASS],['bones',22,34,T.GRASS],['rune',16,24,T.GRASS],['gwell',24,36,T.FOREST],['statue',26,38,T.GRASS],['galata',30,42,T.GRASS]];
  want.forEach(function(d,idx){
    var best=null,bs=-1;
    for(var y=2;y<N-2;y++)for(var x=2;x<N-2;x++){
      if(map[y*N+x]!==d[3]||(blocked&&blocked[y*N+x])) continue;
      var dist=Math.hypot(x-C,y-C); if(dist<d[1]||dist>d[2]) continue;
      var md=99; for(var j=0;j<out.length;j++) md=Math.min(md,Math.hypot(out[j].x-x,out[j].y-y));
      if(md<8) continue;
      if(d[3]===T.FOREST&&tileAt(x+1,y+1)===T.FOREST&&tileAt(x+1,y)===T.FOREST&&tileAt(x,y+1)===T.FOREST) continue;   // önü açık olsun
      var s=Math.min(md,16)/16+h2(x,y,140+idx)*0.9; if(s>bs){ bs=s; best={k:d[0],x:x,y:y}; }
    }
    if(!best&&mapId){ // dar haritalarda: uzaklık koşulu gevşer, sonra zemin koşulu da
      for(var ps=0;ps<2&&!best;ps++) for(y=3;y<N-3;y++)for(x=3;x<N-3;x++){
        var tt=map[y*N+x]; if(ps===0?tt!==d[3]:(tt!==T.GRASS&&tt!==T.FOREST)) continue; if(blocked&&blocked[y*N+x]) continue;
        var d2=Math.hypot(x-C,y-C); if(d2<11) continue; var m2=99; for(j=0;j<out.length;j++) m2=Math.min(m2,Math.hypot(out[j].x-x,out[j].y-y)); if(m2<6) continue;
        var s2=Math.min(m2,16)/16+h2(x,y,140+idx)*0.9-Math.abs(d2-(d[1]+d[2])/2)/40; if(s2>bs){ bs=s2; best={k:d[0],x:x,y:y}; } }
    }
    if(best) out.push(best);
  });
  return out;
}
function setPOIs(list){ pois.length=0; poiMap.fill(0); list.forEach(function(p){ pois.push(p); poiMap[p.y*N+p.x]=pois.length;
  if(isRiv(p.k)) for(var ay=-1;ay<=1;ay++)for(var ax=-1;ax<=1;ax++){ var i=(p.y+ay)*N+p.x+ax; if(tileAt(p.x+ax,p.y+ay)===-1) continue; poiMap[i]=pois.length; if(map[i]===T.FOREST||map[i]===T.ROCK) map[i]=T.GRASS; }
  if(isRiv(p.k)) for(ay=-2;ay<=2;ay++)for(ax=-2;ax<=2;ax++){ if(Math.abs(ax)<2&&Math.abs(ay)<2) continue; if(tileAt(p.x+ax,p.y+ay)===T.FOREST&&h2(p.x+ax,p.y+ay,181)<0.8) map[(p.y+ay)*N+p.x+ax]=T.GRASS; }   // çevresi açıklık
  }); }
function poiOf(k){ for(var i=0;i<pois.length;i++) if(pois[i].k===k) return pois[i]; return null; }

/* ---------- ağaç, kaya, çiçek ---------- */
var statics=[];
function buildStatics(){
  statics.length=0; var m=mapK();
  for(var y=0;y<N;y++)for(var x=0;x<N;x++){
    var t=map[y*N+x], v=h2(x,y,63), jx=Math.floor(h2(x,y,61)*7)-3, jy=Math.floor(h2(x,y,62)*5)-2, nm=null, deco=false;
    if(poiMap[y*N+x]) continue;
    if(t===T.FOREST){ var g=vn(x,y,7,77); 
      if(m==='frost') nm=v<0.42?'spine0':(v<0.74?'spine1':'spine2');
      else if(m==='ash') nm=g>0.62?(v<0.55?'dpine0':'dpine1'):(v<0.27?'aoak0':(v<0.50?'aoak1':(v<0.72?'oak2':(v<0.86?'birch0':'dpine1'))));
      else if(m==='iron') nm=v<0.40?'pine0':(v<0.72?'pine1':(v<0.90?'pine2':'oak1'));
      else if(m==='river') nm=g>0.62?(v<0.5?'pine1':'pine2'):(v<0.34?'oak0':(v<0.60?'oak1':(v<0.90?'birch0':'oak2')));
      else if(g>0.55) nm=v<0.42?'pine0':(v<0.74?'pine1':'pine2'); else nm=v<0.40?'oak0':(v<0.70?'oak1':(v<0.82?'birch0':(v<0.90?'oak2':'pine2'))); }
    else if(t===T.ROCK) nm=(m==='frost'?'srock':(m==='iron'?'irock':'rock'))+(v<0.42?0:(v<0.75?1:2));
    else if(t===T.GRASS){ deco=true; if(v<0.055) nm='flowers'; else if(v<0.075) nm='bush'; else if(v<0.082) nm='shrooms'; else if(v<0.09&&nearType(x,y,1,T.FOREST,1)) nm='stump'; else if(v>0.985&&Math.hypot(x-40,y-40)>9) nm='oak1'; }
    if(t===T.GRASS&&nm){ if(m==='frost') nm=(nm==='flowers'||nm==='shrooms')?null:(nm==='bush'?'sbush':(nm==='oak1'?'spine2':nm)); else if(m==='ash'&&nm==='oak1') nm='aoak1'; else if(m==='iron'&&nm==='flowers'&&v<0.03) nm='irock1'; }
    else if(t===T.SAND&&v<(m==='salt'||m==='river'?0.30:0.22)&&m!=='frost'){ nm='reeds'; deco=true; jx+=2; }
    if(nm) statics.push({x:x,y:y,d:x+y+(deco?0.3:0.42),n:nm,jx:jx,jy:jy,deco:deco||t===T.GRASS});
  }
}
