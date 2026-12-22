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
  var x,y,i,C=N/2-0.5;
  for(y=0;y<N;y++)for(x=0;x<N;x++){
    var e=vn(x,y,13,11)*0.65+vn(x,y,5.5,12)*0.35;
    var f=vn(x,y,8,21)*0.7+vn(x,y,3,22)*0.3;
    var r=vn(x,y,6.5,31)*0.8+vn(x,y,2.5,32)*0.2;
    var dc=Math.hypot(x-C,y-C);
    var t=T.GRASS;
    if(e<0.345) t=T.WATER;
    else if(r>0.775) t=T.ROCK;
    else if(f>0.56) t=T.FOREST;
    if(dc<6.5) t=T.GRASS;
    map[y*N+x]=t;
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
    if(best) out.push(best);
  });
  return out;
}
function setPOIs(list){ pois.length=0; poiMap.fill(0); list.forEach(function(p){ pois.push(p); poiMap[p.y*N+p.x]=pois.length; }); }
function poiOf(k){ for(var i=0;i<pois.length;i++) if(pois[i].k===k) return pois[i]; return null; }

/* ---------- ağaç, kaya, çiçek ---------- */
var statics=[];
function buildStatics(){
  statics.length=0;
  for(var y=0;y<N;y++)for(var x=0;x<N;x++){
    var t=map[y*N+x], v=h2(x,y,63), jx=Math.floor(h2(x,y,61)*7)-3, jy=Math.floor(h2(x,y,62)*5)-2, nm=null, deco=false;
    if(poiMap[y*N+x]) continue;
    if(t===T.FOREST){ var g=vn(x,y,7,77); 
      if(g>0.55) nm=v<0.42?'pine0':(v<0.74?'pine1':'pine2'); else nm=v<0.40?'oak0':(v<0.70?'oak1':(v<0.82?'birch0':(v<0.90?'oak2':'pine2'))); }
    else if(t===T.ROCK) nm=v<0.42?'rock0':(v<0.75?'rock1':'rock2');
    else if(t===T.GRASS){ deco=true; if(v<0.055) nm='flowers'; else if(v<0.075) nm='bush'; else if(v<0.082) nm='shrooms'; else if(v<0.09&&nearType(x,y,1,T.FOREST,1)) nm='stump'; else if(v>0.985&&Math.hypot(x-40,y-40)>9) nm='oak1'; }
    else if(t===T.SAND&&v<0.22){ nm='reeds'; deco=true; jx+=2; }
    if(nm) statics.push({x:x,y:y,d:x+y+(deco?0.3:0.42),n:nm,jx:jx,jy:jy,deco:deco||nm==='oak1'&&t===T.GRASS});
  }
}
