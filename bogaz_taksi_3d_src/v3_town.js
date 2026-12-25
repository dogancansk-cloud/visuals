/* ================= Şehir (Aralık 2026): kıyı çizgisi, rıhtım ve sahil yolu, yalılar, cumbalı evler, apartmanlar, dükkânlar, gökdelenler, ağaçlar =================
   - traceShore: haritanın kıyı çizgisini bulur; kıyı parça parça "sahil yolu" (r), "yalı" (y), "rıhtım" (p: saray önleri) ya da "doğal kıyı" (n) olur.
   - Bütün binalar tek çizimdir: cephe, binanın gerçek ölçüsüne göre pencere sayısını kendisi hesaplar (kat ve pencere boyu her binada aynıdır).
   - Balkon, tente, baca, çanak gibi ayrıntılar yalnızca kameraya yakın binalarda çizilir (v3_env.js: nearSet). */
const FH3=3.7,CW3=3.2; // kat yüksekliği, pencere aralığı
const SHORE=[];        // [{pts:[{x,z,nx,nz,k,ri,yr,s}],closed}] — n: karaya doğru birim vektör, ri: yolun kıyıdan uzaklığı
const ROADS3=[];       // araçların izlediği yollar: {p:[{x,y,z,nx,nz}],len,w}
const TOWN3={walls:null,roofs:null,mats:[],H:[],occ:new Map(),beacons:null};

function shKind(x,z){
  for(const L of LM){if((L.k==='palace'||L.k==='station'||L.k==='port'||L.o.kind==='ortakoy'||L.k==='hisar'&&!L.o.big)&&Math.hypot(L.x-x,L.z-z)<(L.k==='port'?78:L.k==='hisar'?34:L.r+4))return'p'}
  for(const p of PIERS)if(Math.hypot(p.x-x,p.y-z)<40)return'r';
  if(z<40||z>3420||x<120)return'n';
  if(x<800&&z>1880&&z<2560)return'r'; // Haliç: iki yakada sahil yolu
  const as=x>TPX(z),n=vnoise(x/90+(as?31:3),z/90+7);
  if(z>2450)return as?(z<3010||n<.5?'r':'n'):(x<1000?'r':'n');
  if(!as&&z>1940)return'r';
  return as?(n<.36?'r':n<.78?'y':'n'):(n<.55?'r':n<.8?'y':'n')}
function TPX(z){for(let i=1;i<TPATH.length;i++)if(z<=TPATH[i][1]){const a=TPATH[i-1],b=TPATH[i],t=clamp((z-a[1])/((b[1]-a[1])||1),0,1);return lerp(a[0],b[0],t)}return 1200}

function traceShore(){
  const X0=100,Z0=-420,X1=1960,Z1=3520,C=10,CC=40,V=new Map(),nx=Math.ceil((X1-X0)/C),nz=Math.ceil((Z1-Z0)/C),val=(i,j)=>{const k=j*4096+i;let v=V.get(k);if(v===undefined){v=sdf(X0+i*C,Z0+j*C);V.set(k,v)}return v};
  const seg=new Map(),pt=new Map();
  const edge=(i,j,h)=>{const k=(j*4096+i)*2+h;if(!pt.has(k)){const a=val(i,j),b=h?val(i,j+1):val(i+1,j),t=a/(a-b);pt.set(k,[X0+(i+(h?0:t))*C,Z0+(j+(h?t:0))*C])}return k};
  const link=(a,b)=>{(seg.get(a)||seg.set(a,[]).get(a)).push(b);(seg.get(b)||seg.set(b,[]).get(b)).push(a)};
  for(let cz=Z0;cz<Z1;cz+=CC)for(let cx=X0;cx<X1;cx+=CC){if(Math.abs(sdf(cx+CC/2,cz+CC/2))>CC*.75)continue;
    const i0=Math.round((cx-X0)/C),j0=Math.round((cz-Z0)/C);
    for(let j=j0;j<Math.min(nz,j0+CC/C);j++)for(let i=i0;i<Math.min(nx,i0+CC/C);i++){
      const a=val(i,j)>0,b=val(i+1,j)>0,c=val(i+1,j+1)>0,d=val(i,j+1)>0,n=a+b+c+d;if(!n||n===4)continue;const E=[];
      if(a!==b)E.push(edge(i,j,0));if(b!==c)E.push(edge(i+1,j,1));if(d!==c)E.push(edge(i,j+1,0));if(a!==d)E.push(edge(i,j,1));
      if(E.length===2)link(E[0],E[1]);else if(E.length===4){link(E[0],E[1]);link(E[2],E[3])}}}
  const used=new Set(),runs=[];const walk=s=>{const o=[s];used.add(s);let c=s;for(;;){const n=(seg.get(c)||[]).find(q=>!used.has(q));if(n==null)break;used.add(n);o.push(n);c=n}return o};
  for(const pass of[1,2])for(const[k,v]of seg)if(!used.has(k)&&(pass===2||v.length===1)){const r=walk(k);if(r.length>8)runs.push({r,closed:pass===2})}
  for(const R of runs){let P=R.r.map(k=>pt.get(k));if(R.closed)P.push(P[0]);
    for(let q=0;q<3;q++)P=P.map((p,i)=>i===0||i===P.length-1?p:[(P[i-1][0]+p[0]*2+P[i+1][0])/4,(P[i-1][1]+p[1]*2+P[i+1][1])/4]);
    const o=[];let acc=0;const ST=7;o.push(P[0]);for(let i=1;i<P.length;i++){let a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc+L>=ST){const t=(ST-acc)/L;a=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];o.push(a);L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0}acc+=L}
    if(o.length<8)continue;
    const Q=o.map(p=>{const g=grad(p[0],p[1]),d=sdf(p[0],p[1]);return{x:p[0]-g.x*d*.8,z:p[1]-g.z*d*.8,nx:g.x,nz:g.z}});
    for(let q=0;q<3;q++){const N=Q.map((p,i)=>{let x=0,z=0;for(let k=-2;k<=2;k++){const w=Q[clamp(i+k,0,Q.length-1)];x+=w.nx;z+=w.nz}const l=Math.hypot(x,z)||1;return[x/l,z/l]});Q.forEach((p,i)=>{p.nx=N[i][0];p.nz=N[i][1]})}
    let s=0;Q.forEach((p,i)=>{if(i)s+=Math.hypot(p.x-Q[i-1].x,p.z-Q[i-1].z);p.s=s;p.k=shKind(p.x,p.z);
      let b=0;for(const w of PIERS)b=Math.max(b,1-sst(15,46,Math.hypot(w.x-p.x,w.y-p.z)));p.b=b;p.ri=6.6+9.6*b});
    // çok kısa parçalar komşusuna katılır
    for(let i=0;i<Q.length;){let j=i;while(j<Q.length&&Q[j].k===Q[i].k)j++;if(j-i<7&&i>0&&Q[i].k!=='p')for(let k=i;k<j;k++)Q[k].k=Q[i-1].k;i=j}
    Q.forEach((p,i)=>{let w=1;for(let k=1;k<=2;k++){const a=Q[i-k],b=Q[i+k];if((a&&a.k==='n')||(b&&b.k==='n')||!a||!b)w=Math.min(w,(k-1)*.5+.08)}p.w=p.k==='n'?0:w;
      p.yr=Math.max(2,hgt(p.x+p.nx*(p.ri+4),p.z+p.nz*(p.ri+4))+.35)});
    for(let q=0;q<2;q++){const Y=Q.map((p,i)=>(p.yr+Q[Math.max(0,i-1)].yr+Q[Math.min(Q.length-1,i+1)].yr)/3);Q.forEach((p,i)=>{p.yr=Math.max(Y[i],2)})}
    SHORE.push({pts:Q,closed:R.closed})}}

/* rıhtım duvarı, gezinti yolu, asfalt, kaldırım: kıyı çizgisini izleyen tek parça şerit */
function buildQuays(){const P=[],C=[],col=new THREE.Color(),q4=(a,b,c,d,cl,j)=>{col.set(cl);const f=.94+.1*j;for(const v of[a,b,c,b,d,c]){P.push(v[0],v[1],v[2]);C.push(col.r*f,col.g*f,col.b*f)}};
  for(const S of SHORE){const Q=S.pts;for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1];if(a.k==='n'||b.k==='n')continue;
      const j=hsh(i,3),at=(p,o,y)=>[p.x+p.nx*o*p.w,lerp(.2,y,p.w),p.z+p.nz*o*p.w],row=(o0a,y0a,o1a,y1a,o0b,y0b,o1b,y1b,c,jj=j)=>q4(at(a,o0a,y0a),at(b,o0b,y0b),at(a,o1a,y1a),at(b,o1b,y1b),c,jj);
      if(a.k!==b.k){ // iki tür rıhtımın birleştiği yer: duvar ve taş döşeme kesintisiz sürer
        const t=q=>q.k==='y'?1.7:2.1,ta=t(a),tb=t(b);row(.4,-3.4,.5,ta-.25,.4,-3.4,.5,tb-.25,'#948c80');row(.2,ta-.25,.2,ta,.2,tb-.25,.2,tb,'#c9c2b3',.5);row(.2,ta,1.3,ta,.2,tb,1.3,tb,'#cfc8b9',.6);
        const wd=q=>q.k==='y'?5.2:q.k==='p'?9:q.ri+10.2,wa=wd(a),wb=wd(b),ya=a.k==='r'?a.yr:ta,yb=b.k==='r'?b.yr:tb;row(1.3,ta,wa,ya,1.3,tb,wb,yb,'#c3b7a1');row(wa,ya,wa+1.6,.2,wb,yb,wb+1.6,.2,'#a89f8c');continue}
      const k=a.k,T=k==='y'?1.7:2.1;
      row(.4,-3.4,.5,T-.25,.4,-3.4,.5,T-.25,i%2?'#8f887b':'#9a9284');row(.2,T-.25,.2,T,.2,T-.25,.2,T,'#c9c2b3',.5);row(.2,T,1.3,T,.2,T,1.3,T,'#cfc8b9',.6);
      if(k==='y'){row(1.3,T,5.2,T,1.3,T,5.2,T,'#bdb4a2');row(5.2,T,7,.4,5.2,T,7,.4,'#a89f8c');continue}
      if(k==='p'){row(1.3,T,9,T,1.3,T,9,T,'#d3ccbd');row(9,T,11,.4,9,T,11,.4,'#b5ad9c');continue}
      const ra=a.ri,rb=b.ri,ya=a.yr,yb=b.yr,W=7.6;
      row(1.3,T,ra*.55,T,1.3,T,rb*.55,T,i%2?'#cbbfa9':'#c3b7a1');row(ra*.55,T,ra,ya,rb*.55,T,rb,yb,i%2?'#bfb39d':'#c8bca6');
      row(ra,ya,ra,ya-.22,rb,yb,rb,yb-.22,'#e4dfd4',.5);row(ra,ya-.22,ra+W,ya-.22,rb,yb-.22,rb+W,yb-.22,Math.min(a.w,b.w)<.9?'#bfb39d':'#4b4e52',.5);
      row(ra+W,ya-.22,ra+W,ya,rb+W,yb-.22,rb+W,yb,'#e4dfd4',.5);row(ra+W,ya,ra+W+2.6,ya,rb+W,yb,rb+W+2.6,yb,'#b9b2a5');row(ra+W+2.6,ya,ra+W+4,ya-3,rb+W+2.6,yb,rb+W+4,yb-3,'#8f887b');
      if(i%2===0&&a.w>.9&&b.w>.9)row(ra+W/2-.13,ya-.19,ra+W/2+.13,ya-.19,rb+W/2-.13,yb-.19,rb+W/2+.13,yb-.19,'#eceae2',.6)}
    // araç yolları
    let run=null;for(let i=0;i<=Q.length;i++){const p=Q[i];if(p&&p.k==='r'&&p.w>.5){(run||(run=[])).push({x:p.x+p.nx*(p.ri+3.8),y:p.yr-.18,z:p.z+p.nz*(p.ri+3.8),nx:p.nx,nz:p.nz})}else if(run){if(run.length>14)ROADS3.push(mkRoad(run,1.9));run=null}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,envMat(new LAMB3({color:'#ffffff',vertexColors:true,side:THREE.DoubleSide}),{ground:2}));m.receiveShadow=SHADOWS;scene.add(m)}
function mkRoad(p,w,o){let s=0;p.forEach((q,i)=>{if(i)s+=Math.hypot(q.x-p[i-1].x,q.z-p[i-1].z);q.s=s});return Object.assign({p,len:s,w},o||{})}
function roadAt(R,s,out){const p=R.p;let i=clamp(Math.floor(s/R.len*(p.length-1)),0,p.length-2);while(i>0&&p[i].s>s)i--;while(i<p.length-2&&p[i+1].s<s)i++;const a=p[i],b=p[i+1],t=clamp((s-a.s)/((b.s-a.s)||1),0,1);
  out.x=lerp(a.x,b.x,t);out.y=lerp(a.y,b.y,t);out.z=lerp(a.z,b.z,t);const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;out.dx=dx/l;out.dz=dz/l;return out}

/* ---------- cephe malzemesi (dokular v3_tex.js'te) ----------
   Yakında: pencere duvarın içine gömülü görünür (bakış yönüne göre kayar, sövesi ve güneş gölgesi vardır), perdeler her pencerede başka, camda gökyüzü yansır.
   Her binada: ön yüzde sütunlar kendi içinde simetrik çeşitlenir, yan yüzler çoğunlukla sağırdır; dipte ve saçak altında koyulaşma, yağmur izleri, sıva lekesi. */
const FACU={uFac:{value:null},uFacN:{value:null},uAltF:{value:FALT.F},uAltS:{value:FALT.S},uLitK:{value:.45}};
function facadeMat(){[FACU.uFac.value,FACU.uFacN.value]=facadeTex();
  return envMat(new LAMB3({color:'#ffffff'}),{fac:1,snow:1.1,uniforms:FACU,
    vpars:'attribute vec3 aDim;attribute vec4 aSty;varying vec2 vCell;varying vec4 vSty;varying vec4 vFq;varying vec3 vTintF;',
    vmain:`{float side=step(.5,abs(normal.x)),wd=side>.5?aDim.z:aDim.x,u=(side>.5?position.z*-sign(normal.x):position.x*sign(normal.z))+.5,cols=max(1.,floor(wd/${CW3}+.35));
      float hy=position.y*aDim.y-aSty.w;vCell=vec2(u*cols,hy/${FH3});vSty=aSty;vFq=vec4(step(.5,abs(normal.y)),side>.5?(normal.x>0.?1.:2.):normal.z<0.?3.:0.,cols,aDim.y-aSty.w-hy); // x: üst yüz, y: 0 ön 1-2 yan 3 arka, z: sütun sayısı, w: tepeden uzaklık
      #ifdef USE_INSTANCING_COLOR
        vTintF=instanceColor.xyz;
      #else
        vTintF=vec3(1.);
      #endif
      }`,
    fpars:'precision highp sampler2DArray;uniform sampler2DArray uFac,uFacN;uniform vec4 uAltF[20],uAltS[20];uniform float uLitK;varying vec2 vCell;varying vec4 vSty;varying vec4 vFq;varying vec3 vTintF;',
    fmain:`{vec3 tint=vTintF;vec2 gx=dFdx(vCell),gy=dFdy(vCell),cw=abs(gx)+abs(gy);float fl=floor(vCell.y),nc=floor(vFq.z+.5),fc=floor(vFq.y+.5),col=floor(clamp(vCell.x,0.,nc-.001)),seed=floor(vSty.z*997.+.5),hgy=vCell.y*${FH3},
        lay=floor((fl<0.?-1.:fl<.5&&vSty.y>-.5?vSty.y:vSty.x)+.5),cs=min(col,nc-1.-col),grd=step(fl,.5)*step(-.5,vSty.y);roughnessFactor=.92;
      if(vFq.x>.5){float rg=nz4(vEvW.xz*.05).g*.5+nz4(vEvW.xz*.4).b*.5;diffuseColor.rgb=mix(vec3(.24,.227,.21),tint*.55,evN.y<0.?.8:.2)*(.55+.75*rg);}
      else if(lay<-.5)diffuseColor.rgb=mix(vec3(.3,.28,.25),tint,.25)*(.7+.5*nz4(vEvW.xz*.05+vEvW.y*.07).g);
      else{
        // katman seçimi
        {float hv=eh(vec2(seed*.37+cs*3.7,lay+fc*5.));int L=int(lay+.5);vec4 A=fc>.5?uAltS[L]:uAltF[L];lay=hv<.25?A.x:hv<.5?A.y:hv<.75?A.z:A.w;}
        vec3 T=normalize(cross(vec3(0.,1.,0.),evN)),vd=normalize(cameraPosition-vEvW),vt=vec3(dot(vd,T),vd.y,max(dot(vd,evN),.05)),su=vec3(dot(uSunD,T),uSunD.y,dot(uSunD,evN));
        float nr=(1.-smoothstep(.035,.1,max(cw.x,cw.y)))*(1.-uMirP),lz=floor(lay+.5);vec3 uv=vec3(vCell,lz);vec4 nx=textureGrad(uFacN,uv,gx,gy);float op=nx.b,rev=0.,shd=0.;
        if(nr>.01){const vec2 M=vec2(1./${CW3},1./${FH3});float dp=(lz>12.5&&lz<13.5?.85:lz>5.5&&lz<6.5||lz>13.5&&lz<14.5?.34:.2);
          if(op>.5){vec2 pv=-vt.xy/vt.z*dp*M*nr;pv=clamp(pv,vec2(-.4),vec2(.4));vec3 u2=vec3(vCell+pv,lz);vec4 n2=textureGrad(uFacN,u2,gx,gy);
            if(n2.b<.5)rev=nr;else{uv=u2;nx=n2;}
            if(su.z>.02&&rev<.5){vec2 q=su.xy/su.z*dp*M;q=clamp(q,vec2(-.6),vec2(.6));shd=(1.-smoothstep(.3,.7,textureGrad(uFacN,vec3(uv.xy+q,lz),gx,gy).b))*nr;}
            } }
        vec4 tx=textureGrad(uFac,uv,gx,gy);float wl=smoothstep(.6,.95,tx.a),gl=(1.-smoothstep(.06,.34,tx.a))*(1.-rev);
        vec3 al=tx.rgb*mix(vec3(1.),tint,wl);if(rev>.5)al=tint*vec3(.62,.6,.57);
        // dükkân tabelası
        bool sh=lz>5.5&&lz<6.5||lz>13.5&&lz<15.5;float tb=0.;if(sh&&fract(vCell.y)>.765){tb=1.;float sg=floor(eh(vec2(seed,7.+cs))*7.);vec3 sc=sg<1.?vec3(.36,.055,.05):sg<2.?vec3(.035,.11,.2):sg<3.?vec3(.05,.16,.085):sg<4.?vec3(.48,.3,.05):sg<5.?vec3(.03,.032,.04):sg<6.?vec3(.62,.6,.55):vec3(.2,.07,.12);vec3 lt=sg>4.5&&sg<5.5?vec3(.08):vec3(.82);al=mix(sc,sg>4.5&&sg<5.5+.5&&sg>5.5-.5?vec3(.05):lt,smoothstep(.7,.4,tx.r))*mix(.8,1.,wl);}
        // yaşlanma: sıva lekesi, yağmur izi, dipte ve saçak altında koyulaşma
        float px=dot(vEvW.xz,T.xz),lk=nz4(vec2(px,vEvW.y)*.017+seed*.013).g,rn=nz4(vec2(px*.071,vEvW.y*.0062)+seed*.017).b,wd=1.-gl;
        al*=mix(1.,(.88+.3*lk)*(1.-.26*smoothstep(.54,.86,rn)),wd);al*=mix(1.,mix(.62,1.,smoothstep(-.3,3.2,hgy)),.6)*mix(.7,1.,smoothstep(0.,.6,vFq.w));
        roughnessFactor=mix(mix(.55,.9,wl),.075,gl);gF0=mix(.04,.085,gl);gOyuk*=mix(1.,nx.a,.9*mix(1.,.6,step(.5,rev)));gGunK=1.-shd;
        // taranmış yüzey: sıva, ahşap ya da taş dokusu
        float ny=(1.-smoothstep(.035,.17,pm))*(1.-uMirP)*wl*wd*(1.-tb);vec3 Bt=vec3(0.,1.,0.);
        if(ny>.01){vec2 dx=vec2(dot(dPx,T),-dPx.y),dy=vec2(dot(dPy,T),-dPy.y);bool ah=lz>.5&&lz<1.5||lz>7.5&&lz<8.5||lz>11.5&&lz<12.5||lz>17.5&&lz<18.5,ta=lz>1.5&&lz<2.5||lz>18.5;Yuz y=yuz(ah?${YZ3.ahsap}:ta?${YZ3.beton}:${YZ3.siva},vec2(px,-vEvW.y),dx,dy);
          al*=mix(vec3(1.),y.c,ny*(ah?.45:.95));roughnessFactor=mix(roughnessFactor,y.r,ny*.8);gOyuk*=mix(1.,y.o,ny);evN=normalize(evN+(T*y.n.x+Bt*y.n.y)*ny*(ah?.3:.9));}
        // cam: perde, stor, karanlık iç; önünde gökyüzü yansıması (her pencere azıcık başka açıda durur)
        vec2 id=vec2(col,fl)+vec2(mod(seed,31.)*7.,floor(seed/31.)*5.+fc*7.);float hs=eh(id),fa=smoothstep(.22,.6,max(cw.x,cw.y)),hc=eh(id+41.),twr=step(3.5,lz)*step(lz,5.5),shp=sh?1.:0.;
        if(gl>.01){vec2 f=fract(uv.xy);float fold=.82+.18*sin(f.x*95.+hc*20.),cx=abs(f.x-.5),cu=twr>.5?step(hc,.3)*step(.35+hc,f.y):hc<.34?smoothstep(.13,.15,cx):hc<.6?1.:hc<.7?step(.42+hc*.4,f.y):0.;cu*=1.-shp;cu=mix(cu,.5,fa);
          vec3 cc=mix(vec3(.5,.48,.43),vec3(.42,.36,.27),step(.8,eh(id+13.)))*fold,rm=mix(vec3(.018,.02,.022),vec3(.05,.044,.036),eh(id+3.))*(.6+.8*f.y);if(shp>.5)rm=al*.55;
          vec3 inn=mix(rm,cc*.42,cu);al=mix(al,inn,gl);gF0=mix(gF0,.2,twr*gl);evN=normalize(evN+(vec3(eh(id+3.),eh(id+5.),eh(id+9.))-.5)*.055*gl);
          float lkk=uLitK*(1.-.3*twr),on=mix(step(hs,lkk),lkk,fa);on=max(on,shp*.95*step(lz,14.5));vec3 lc=mix(vec3(1.,.47,.13),vec3(1.,.66,.31),eh(id+11.));lc=mix(lc,vec3(.4,.58,.95),step(.92,eh(id+17.))*(1.-shp));
          evE+=lc*mix(.75+.35*(1.-cx*2.),fold,cu)*gl*on*uNight*(.5+.7*eh(id+23.))*(1.-.35*fa)*(1.-.45*twr);al*=1.-.55*gl*on*uNight;}
        if(tb>.5)evE+=al*uNight*.8;
        // kabartma
        vec2 nm=(nx.xy*2.-1.)*nr*(1.-rev);evN=normalize(evN+T*nm.x*1.1+vec3(0.,nm.y*1.1,0.));if(rev>.5)evN=normalize(evN*.7+vec3(0.,.2,0.));
        diffuseColor.rgb=al;}}`})}

/* ---------- yerleştirme ---------- */
const PALW={v:['#f3ecdc','#e8d3a4','#dfb795','#ece4d0','#d6a48c','#c48f6b','#b6c6c2','#f5f0e4','#c0866a','#ebdfc0','#c2ceb6','#e8cabb'],
  c:['#ece3d1','#e2cda3','#deb9a6','#d0a879','#e9ddb8','#e6e1d6','#cdd3cf','#ddd1bc','#f1eee6','#e8d9ba','#bf8e74','#d4d3c0'],
  y:['#f8f5ec','#f5ecdc','#a04a38','#efe1c0','#e2bfae','#bccdba','#f6eee0','#b7cad0','#8f4233','#e8d6a2'],l:['#ddd2bb','#d3c7ae','#e2d8c5','#d6c3a2','#dccab2']};
const PALR=['#96604a','#875643','#a06b4f','#7a4f3f','#8c5f4e','#9a674e'];
function occPut(x,z,r){const k=Math.floor(x/24)+','+Math.floor(z/24);(TOWN3.occ.get(k)||TOWN3.occ.set(k,[]).get(k)).push([x,z,r])}
function occHit(x,z,r,f=.86){const i=Math.floor(x/24),j=Math.floor(z/24);for(let b=j-1;b<=j+1;b++)for(let a=i-1;a<=i+1;a++){const L=TOWN3.occ.get(a+','+b);if(L)for(const o of L)if(Math.hypot(x-o[0],z-o[1])<(r+o[2])*f)return true}return false}
const LEVENT=[];
function buildTown3(){
  traceShore();buildQuays();
  const H=TOWN3.H,TREES=[[],[],[],[]],ROCKS=[],avoid=[];
  for(const p of PIERS)avoid.push([p.x,p.y,24]);
  for(const L of LM)if(L.r)avoid.push([L.x,L.z,L.r]);
  avoid.push([811,2262,64]);
  for(const b of BRS){const[x0,z0,x1,z1]=b.p,l=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/l,uz=(z1-z0)/l;for(const[sx,sz,dr]of[[x0,z0,-1],[x1,z1,1]])for(let s=0;s<=(b.k==='s'?95:26);s+=18)avoid.push([sx+ux*dr*s,sz+uz*dr*s,b.k==='s'?17:15])}
  const bad=(x,z,m=0)=>avoid.some(a=>Math.hypot(x-a[0],z-a[1])<a[2]+m);
  buildMahalle(bad,avoid);
  const zone=(x,z)=>x<800&&z>2400&&z<2760?'f':x>640&&x<905&&z>2130&&z<2370?'l':urban(x,z)>.35?'c':'v'; // f: tarihi yarımada, l: Beyoğlu, c: şehir, v: köy
  const push=(x,z,a,w,dd,fl,o)=>{const ca=Math.cos(a),sa=Math.sin(a);let lo=1e9,hi=-1e9;for(const[u,v]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){const y=hgt(x+(u*w*ca+v*dd*sa)*.5,z+(-u*w*sa+v*dd*ca)*.5);lo=Math.min(lo,y);hi=Math.max(hi,y)}
    const g0=o.y!=null?o.y:lerp(lo,hi,.35),sink=Math.max(1.6,g0-lo+1.4);H.push(Object.assign({x,z,a,w,dd,fl,h:fl*FH3+(o.par||0),g:g0,sink,s:hsh(x*.37,z*.53)},o));occPut(x,z,Math.max(w,dd)*.5)};
  // 1) kıyı sırası: sahil yolunun arkasında bitişik apartman ve dükkânlar; yalı kıyısında suyun dibinde yalılar
  for(const S of SHORE){let nt=0;for(const p of S.pts)if(p.k==='r'&&p.w>.95&&p.b<.05&&p.s>=nt){nt=p.s+15;const x=p.x+p.nx*(p.ri-1.5),z=p.z+p.nz*(p.ri-1.5);if(!bad(x,z,-6))TREES[0].push([x,z,hsh(x,z)*.45])}} // sahil yolu ağaçları
  for(const S of SHORE){const Q=S.pts;let next=0;for(let i=1;i<Q.length-1;i++){const p=Q[i];if(p.s<next)continue;const r1=hsh(p.x,p.z),r2=hsh(p.z,p.x*1.7),r3=hsh(p.x*2.3,p.z*.7),a=Math.atan2(-p.nx,-p.nz),z0=zone(p.x,p.z);
      if(p.k==='r'&&p.w>.9){const w=9+r1*6,dd=9+r2*4,o=p.ri+7.6+2.8+dd/2,x=p.x+p.nx*o,z=p.z+p.nz*o,d=sdf(x,z);
        if(d<o*.72||bad(x,z,5)||occHit(x,z,Math.max(w,dd)*.5,.8)){next=p.s+6;continue}
        const park=vnoise(x/70+50,z/70)>(x<800&&z<2560&&z>1880?.45:.68)&&p.b<.1;if(park){next=p.s+8;for(let k=0;k<2;k++){const oo=p.ri+11+k*9+r2*3,tx=p.x+p.nx*oo-p.nz*(r1-.5)*8,tz=p.z+p.nz*oo+p.nx*(r1-.5)*8;if(!bad(tx,tz)&&sdf(tx,tz)>8)TREES[r3<.25?2:0].push([tx,tz,hsh(tx,tz)])}continue}
        const city=z0!=='v',L=z0==='l'||(z0==='c'&&r3<.3),fl=city?3+Math.floor(r3*3.4):2+Math.floor(r3*2.3);
        push(x,z,a,w,dd,fl,{st:L?(r1<.5?FL.tas:FL.tas2):city?(r2<.24?FL.genis:r2<.46?FL.btb:FL.duz):(r2<.55?FL.ahsap:FL.duz),gr:p.b>.02||r1<.62?FL.dukkan:FL.kapi,rf:city&&r2>.42?0:1,c:(L?PALW.l:city?PALW.c:PALW.v)[(r1*97|0)%(L?5:12)],fr:1,y:p.yr-.1,par:city&&r2>.42?.9:0,bay:city?(r1<.7?2:0):(r1<.6?1:0)});next=p.s+w+(city?r2*1.4:1+r2*5)}
      else if(p.k==='y'&&p.w>.9){const w=12+r1*9,dd=9+r2*4,o=4.4+dd/2,x=p.x+p.nx*o,z=p.z+p.nz*o;
        if(sdf(x,z)<o*.7||bad(x,z,4)||occHit(x,z,w*.5,.9)){next=p.s+7;continue}
        push(x,z,a,w,dd,r3<.35?3:2,{st:FL.ahsap,gr:FL.yali,rf:1,ev:1.15,c:PALW.y[(r1*97|0)%10],fr:1,y:1.65,bay:3,ya:1});next=p.s+w+4+r2*7;
        const tx=p.x+p.nx*(9+r2*5)-p.nz*0,q=Q[Math.min(Q.length-1,i+Math.round((w/2+3)/7))],ox=q.x+q.nx*(8+r2*6),oz=q.z+q.nz*(8+r2*6);if(!bad(ox,oz)&&!occHit(ox,oz,2))TREES[r3<.5?1:r3<.75?2:0].push([ox,oz,r1])}
      else if(p.k==='n'){next=p.s+5;for(let k=0;k<2;k++){const o=-1.6+hsh(p.x+k,p.z)*3,u=(hsh(p.z,p.x+k)-.5)*7;ROCKS.push([p.x+p.nx*o-p.nz*u,p.z+p.nz*o+p.nx*u,.7+hsh(p.x*3,p.z+k)*1.7])}
        if(r1<.7){const o=9+r2*12;const x=p.x+p.nx*o,z=p.z+p.nz*o;if(!bad(x,z)&&sdf(x,z)>6)TREES[r3<.3?2:r3<.42?1:0].push([x,z,r3])}}}}
  // 2) içeride kalan mahalleler: yamaç boyunca sıralar
  const SP=TOUCH?13:11.6;
  for(let z=-500;z<3560;z+=SP)for(let x=-420;x<2420;x+=SP){const gi=Math.round((x+420)/SP),gj=Math.round((z+500)/SP),jx=x+(hsh(gi,gj)-.5)*SP*.5,jz=z+(hsh(gj,gi+7)-.5)*SP*.5,d=sdf(jx,jz);
    if(d<15||d>300)continue;if(bad(jx,jz,3))continue;
    const n=vnoise(jx/120,jz/120),u=urban(jx,jz),coast=clamp(1-(d-12)/(40+110*n),0,1)*(n>.28?.92:.2),pr=Math.max(u*.95,coast),r=hsh(gi*1.7,gj*3.1);
    if(r<pr){const g=grad(jx,jz),z0=zone(jx,jz),s=hsh(gi,gj*5),s2=hsh(s,3),s3=hsh(s,5),city=z0!=='v',a=Math.atan2(-g.x,-g.z)+(s-.5)*.22,w=city?9+s*6:8+s*5,dd=city?9+s2*5:7+s2*4,fl=city?3+Math.floor(s3*(z0==='c'?4.6:3)):2+Math.floor(s3*1.8);
      if(occHit(jx,jz,Math.max(w,dd)*.5,.84))continue;const flat=city&&s2>.55,L=z0==='l'||(z0==='c'&&s3<.2);
      push(jx,jz,a,w,dd,fl,{st:L?(s<.5?FL.tas:FL.tas2):z0==='f'?(s2<.35?FL.ahsap:FL.duz):city?(s2<.2?FL.genis:s2<.45?FL.btb:FL.duz):(s2<.5?FL.ahsap:FL.duz),gr:FL.kapi,rf:flat?0:1,par:flat?.9:0,c:(L?PALW.l:city?PALW.c:PALW.v)[(s*97|0)%(L?5:12)],bay:s3<.45?(city?2:1):0,fr:d<70})}
    else{const f=vnoise(jx/200+9,jz/200);const pt=clamp((f-.14)*2.6,.3,.97)*(1-u*.62);for(let k=0;k<(TOUCH?2:3);k++){const q=hsh(gi*5+k*3,gj+k*7);if(hsh(q,k+r)>pt)continue;const tx=jx+(k?(hsh(q,3)-.5)*SP*1.1:0),tz=jz+(k?(hsh(q,5)-.5)*SP*1.1:0),ty=vnoise(tx/60+20,tz/60)>.62?2:hsh(q,9)<.12?1:0;if(sdf(tx,tz)>7&&!bad(tx,tz)&&!occHit(tx,tz,2,.95))TREES[hsh(q,11)<.2?3:ty].push([tx,tz,q])}}}
  // 3) gökdelenler: Levent–Maslak sırtı, Mecidiyeköy, karşıda Ataşehir
  for(const[cx,cz,rx,rz,n,h0,h1]of[[955,1550,48,120,14,46,94],[1010,1120,44,130,10,42,82],[790,1830,56,60,6,36,66],[1735,2250,70,110,11,42,84],[1645,2560,50,70,5,34,58]])for(let k=0;k<n;k++){const q1=hsh(k,cx),q2=hsh(cz,k),q3=hsh(k*3,cz),x=cx+(q1*2-1)*rx,z=cz+((k+.5)/n*2-1)*rz+(q2-.5)*18;
      if(sdf(x,z)<70||bad(x,z,10)||occHit(x,z,11,1))continue;const h=lerp(h0,h1,q3*q3*.6+q2*.4),w=13+q1*7,dd=12+q2*6,a=q3*1.5,gls=q2<.68,c=gls?['#dfe9f0','#c9dbe6','#e9e4d6','#cfd6e2'][(q1*4)|0]:['#e8e6e0','#d8d0c2','#c7ccd0'][(q1*3)|0];
      push(x,z,a,w,dd,Math.round(h/FH3),{st:gls?FL.cam:FL.ofis,gr:gls?FL.cam:FL.ofis,rf:0,c,tw:1});const T=H[H.length-1];if(q3>.35){push(x,z,a,w*.68,dd*.68,Math.round(h*(1.16+.12*q1)/FH3),{st:T.st,gr:T.gr,rf:0,c,tw:1,g2:1})}LEVENT.push([x,T.g+T.h*(q3>.35?1.24:1.0)+2,z])}
  buildHouses(H);buildTrees3(TREES);buildRocks(ROCKS)}

function buildHouses(H){
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3(),col=new THREE.Color(),UP=new THREE.Vector3(0,1,0);
  const B=[]; // duvar kutuları: gövde + cumba/çıkma
  const loc=(h,lx,lz)=>{const ca=Math.cos(h.a),sa=Math.sin(h.a);return[h.x+lx*ca+lz*sa,h.z-lx*sa+lz*ca]};
  const mat=(h,lx,y,lz,sx,sy,sz,ry=0)=>{const[x,z]=loc(h,lx,lz);return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(UP,h.a+ry),new THREE.Vector3(sx,sy,sz))};
  const N={bal:[],awn:[],chi:[],dish:[],tank:[],ac:[],brk:[],col:[]},CC=c=>new THREE.Color(c);
  const AW=['#c8372d','#1f6f8b','#2f7d4f','#d99a2b','#7b3f61','#e6e1d6'];
  for(const h of H){const f=h.dd/2;B.push([h,0,h.g-h.sink,0,h.w,h.h+h.sink,h.dd,h.st,h.gr,h.sink]);if(h.tw)continue;
    const near=h.fr||sdf(h.x,h.z)<120;
    if(h.bay===1){const bw=Math.min(h.w*.5,4.2),y=h.g+FH3;B.push([h,(h.s-.5)*h.w*.3,y,f+.45,bw,(h.fl-1)*FH3+.25,2.1,h.st,-1,0]);if(near)for(const k of[-1,1])N.brk.push({x:h.x,z:h.z,m:mat(h,(h.s-.5)*h.w*.3+k*bw*.36,y,f+.7,1,1,1),c:CC('#8a6a48')})}
    else if(h.bay===2){const k=h.s<.5?.98:.62;B.push([h,0,h.g+FH3,f+.1,h.w*k,(h.fl-1)*FH3+(h.par?.5:0),1.9,h.st,-1,0])}
    else if(h.bay===3){const bw=h.w*.36,y=h.g+FH3;B.push([h,0,y,f+.55,bw,(h.fl-1)*FH3+.3,2.6,h.st,-1,0]);if(near)for(const k of[-1,1])N.col.push({x:h.x,z:h.z,m:mat(h,k*bw*.42,h.g,f+1.5,1,FH3,1),c:CC('#fbf7ee')})}
    if(!near)continue;const r=h.s,F=h.bay===2?f+1.05:f;
    if((h.st===FL.duz||h.st===FL.genis||h.st===FL.btb)&&h.fl>2)for(let k=1;k<h.fl;k++){const n=h.w>11?2:1;for(let b=0;b<n;b++){if(hsh(r*31,k*2+b)<.42)continue;N.bal.push({x:h.x,z:h.z,m:mat(h,n===2?(b?.26:-.26)*h.w:(r-.5)*h.w*.4,h.g+k*FH3+.35,F,1,1,1),c:CC(h.c).lerp(CC('#ffffff'),.25)})}}
    if(h.gr===FL.dukkan)for(let b=0;b<Math.max(1,Math.floor(h.w/5));b++){const n=Math.max(1,Math.floor(h.w/5));if(hsh(r*17,b)<.75)N.awn.push({x:h.x,z:h.z,m:mat(h,(b-(n-1)/2)*h.w/n,h.g+2.75,f+.02,h.w/n*.88,1,1),c:CC(AW[(hsh(r*7,b)*6)|0])})}
    const top=h.g+h.h;
    if(h.rf){N.chi.push({x:h.x,z:h.z,m:mat(h,(r-.5)*h.w*.5,top+.4,-h.dd*.16,1,1,1),c:CC('#b08468')});if(r<.5)N.chi.push({x:h.x,z:h.z,m:mat(h,(.5-r)*h.w*.6,top+.2,h.dd*.2,.8,.8,.8),c:CC('#c9b7a0')})}
    else{N.tank.push({x:h.x,z:h.z,m:mat(h,(r-.5)*h.w*.5,top,-h.dd*.12,1,1,1,r*1.2)});}
    if(r>.35)N.dish.push({x:h.x,z:h.z,m:mat(h,(r-.6)*h.w*.7,h.rf?top+1:top+.1,h.rf?h.dd*.26:h.dd*.38,1,1,1,(r-.5)*1.4)});
    if(h.st!==FL.ahsap&&!h.ya)for(let k=1;k<h.fl;k++)if(hsh(r*53,k)<.4)N.ac.push({x:h.x,z:h.z,m:mat(h,(hsh(r*3,k)-.5)*h.w*.8,h.g+k*FH3+.5,F+.02,1,1,1)})}
  // gövdeler
  const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,.5,0);bg.deleteAttribute('uv');const M=facadeMat();HOUSEMAT=M;
  const W=new THREE.InstancedMesh(bg,M,B.length),dim=new Float32Array(B.length*3),sty=new Float32Array(B.length*4);
  B.forEach((b,i)=>{const h=b[0],[x,z]=loc(h,b[1],b[3]);q.setFromAxisAngle(UP,h.a);m4.compose(v.set(x,b[2],z),q,sc.set(b[4],b[5],b[6]));W.setMatrixAt(i,m4);W.setColorAt(i,col.set(h.c));dim.set([b[4],b[5],b[6]],i*3);sty.set([b[7],b[8],h.s,b[9]],i*4)});
  bg.setAttribute('aDim',new THREE.InstancedBufferAttribute(dim,3));bg.setAttribute('aSty',new THREE.InstancedBufferAttribute(sty,4));W.frustumCulled=false;W.castShadow=W.receiveShadow=SHADOWS;scene.add(W);TOWN3.walls=W;
  // önce yalnızca derinlik: arkada kalan binaların pahalı cephe hesabı hiç yapılmaz (telefonların ekran kartı bunu kendisi yapar)
  if(!TOUCH&&!ECO){const pm=new THREE.MeshBasicMaterial({colorWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:4}),Z=new THREE.InstancedMesh(bg,pm,B.length);Z.instanceMatrix=W.instanceMatrix;Z.frustumCulled=false;Z.renderOrder=-5;Z.userData.noSh=1;Z.matrixAutoUpdate=false;scene.add(Z)}
  // kırma çatı: geniş saçaklı, mahyalı
  const R=H.filter(h=>h.rf),rp3=[],T=(a,b,c)=>rp3.push(...a,...b,...c),A=[-.5,0,-.5],Bq=[.5,0,-.5],C2=[.5,0,.5],D=[-.5,0,.5],E1=[-.22,1,0],F1=[.22,1,0];
  T(D,C2,F1);T(D,F1,E1);T(Bq,A,E1);T(Bq,E1,F1);T(C2,Bq,F1);T(A,D,E1);{const a=[-.5,-.12,-.5],b=[.5,-.12,-.5],c=[.5,-.12,.5],d=[-.5,-.12,.5];T(a,c,d);T(a,b,c);T(d,c,C2);T(d,C2,D);T(b,a,A);T(b,A,Bq);T(c,b,Bq);T(c,Bq,C2);T(a,d,D);T(a,D,A)}
  const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp3,3));rg.computeVertexNormals();
  const RM=new THREE.InstancedMesh(rg,envMat(new LAMB3({color:'#ffffff'}),{tile:1,snow:1.15}),R.length);
  R.forEach((h,i)=>{const ev=h.ev||1.075,o=h.bay===2?1:0,[x,z]=loc(h,0,o*.5);q.setFromAxisAngle(UP,h.a);m4.compose(v.set(x,h.g+h.h,z),q,sc.set(h.w*ev,1.1+Math.min(h.w,h.dd)*.19,(h.dd+o)*ev));RM.setMatrixAt(i,m4);RM.setColorAt(i,col.set(PALR[(h.s*61|0)%6]))});
  RM.frustumCulled=false;RM.castShadow=RM.receiveShadow=SHADOWS;scene.add(RM);YER.list.push([RM,0]);TOWN3.roofs=RM;
  // yakın ayrıntılar
  const K=()=>TKit(),z=TOUCH?.8:1;let k=K();k.box(3.1,.16,1.25,'#d9d4c8',0,0,.6,1);for(const s of[-1.5,1.5])k.box(.07,.95,1.2,'#33393e',s,.55,.62);k.box(3.1,.08,.08,'#33393e',0,1.02,1.2);for(let i=-5;i<=5;i++)k.box(.05,.9,.05,'#33393e',i*.29,.55,1.2);k.box(1.1,2.2,.08,'#3a5162',0,1.2,.04);k.box(.5,.5,.3,'#a8553a',-1.1,.3,.9);k.sph(.32,'#4f7d3a',-1.1,.7,.9,0,5,3);
  nearSet(k.geo(),TINTMAT,N.bal,190*z,520);
  k=K();{const g=new THREE.PlaneGeometry(1,1.75);k.add(g,'#ffffff',0,.05,.8,1,-1.12);k.add(new THREE.PlaneGeometry(1,1.75),'#cfcfcf',0,.03,.8,1,-1.12+Math.PI);k.box(1,.26,.04,'#ffffff',0,-.42,1.6,1)}for(let i=0;i<4;i++)k.box(.11,.02,1.72,'#ffffff',-.375+i*.25,.075,.8,0,.45);
  nearSet(k.geo(),TINTMAT,N.awn,210*z,220);
  k=K();k.box(.95,2.3,.85,'#ffffff',0,.9,0,1);k.box(1.15,.22,1.05,'#d8d0c4',0,2.1,0);k.cyl(.17,.2,.5,'#a5583c',-.2,2.4,0);k.cyl(.17,.2,.5,'#a5583c',.24,2.4,0);nearSet(k.geo(),TINTMAT,N.chi,230*z,340);
  k=K();k.cyl(.62,.62,1.5,'#e9ecee',0,1.5,0,8,0,0,0,Math.PI/2);for(const s of[-.5,.5])k.box(.1,1.2,.9,'#7c848a',s,.55,0);k.box(2,.08,1.3,'#27465e',2.1,.75,.1,0,.5);k.box(.08,.9,.08,'#7c848a',2.1,.4,-.3);k.box(2.2,2,2,'#e2ddd2',-2.4,1,-.6);nearSet(k.geo(),TINTMAT,N.tank,230*z,260);
  k=K();{const g=new THREE.SphereGeometry(.62,8,4,0,TAU,0,.95);k.add(g,'#e6e8e8',0,.75,.1,0,Math.PI/2-.5+Math.PI)}k.cyl(.05,.05,1,'#7c848a',0,.35,0);k.box(.05,.05,.7,'#7c848a',0,.7,.45);nearSet(k.geo(),TINTMAT,N.dish,150*z,200);
  k=K();k.box(.95,.7,.42,'#e8eaea',0,0,.22);k.cyl(.27,.27,.03,'#5a646b',.12,0,.44,8,0,Math.PI/2);nearSet(k.geo(),TINTMAT,N.ac,140*z,260);
  k=K();k.box(.22,1.2,.2,'#ffffff',0,-.6,-.6,1,-.75);k.box(.2,.2,1.4,'#ffffff',0,-.08,-.1,1);nearSet(k.geo(),TINTMAT,N.brk,150*z,160);
  k=K();k.cyl(.2,.24,1,'#ffffff',0,.5,0,8,1);nearSet(k.geo(),TINTMAT,N.col,190*z,120);
  // gökdelen tepelerinde kırmızı uyarı ışıkları
  if(LEVENT.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(LEVENT.flat(),3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#ff3b30',size:5,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,map:glowTex()}));p.frustumCulled=false;p.visible=false;scene.add(p);TOWN3.beacons=p}}
let _glt=null;function glowTex(){if(_glt)return _glt;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.85)');g.addColorStop(.45,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);_glt=new THREE.CanvasTexture(c);return _glt}

/* ---------- ağaçlar: geniş yapraklı, servi, fıstık çamı, çalı ----------
   Yakında: gövde + dallar + yaprak kümesi taşıyan kartlar; ışık, ağacın bütününe göre (tepeden dibe, güneşten gölgeye) düşer, arkadan gelen güneş yapraktan geçer.
   Uzakta: açılışta bu ağaçların kendisinden çekilen resim, hep kameraya dönen tek kart (2 üçgen). Bu yüzden yamaçlar çok daha sık ağaçlanabiliyor. */
function buildTrees3(TR){const LEAF=leafTex(),RCT=[[0,.5],[.5,.5],[0,0],[.5,0]],NC=TOUCH?.7:1;
  const mk=()=>({P:[],N:[],C:[],T:[],U:[]}),
    quad=(o,c,n,up,w,h,t,ctr,sh)=>{const r=[up[1]*n[2]-up[2]*n[1],up[2]*n[0]-up[0]*n[2],up[0]*n[1]-up[1]*n[0]],l=Math.hypot(...r)||1;r[0]/=l;r[1]/=l;r[2]/=l;const u=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],[u0,v0]=RCT[t],V=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
      for(const[a,b]of V){const x=c[0]+r[0]*a*w+u[0]*b*h,y=c[1]+r[1]*a*w+u[1]*b*h,z=c[2]+r[2]*a*w+u[2]*b*h;let nx=x-ctr[0],ny=(y-ctr[1])*ctr[4]+ctr[3],nz=z-ctr[2];const q=Math.hypot(nx,ny,nz)||1;o.P.push(x,y,z);o.N.push(nx/q,ny/q,nz/q);o.C.push(sh,sh,sh);o.T.push(1);o.U.push(u0+(a*.49+.5)*.5,v0+(b*.49+.5)*.5)}},
    limb=(o,a,b,r0,r1,c,n=5)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d),g=new THREE.CylinderGeometry(r1,r0,L,n,1,true).toNonIndexed(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(d[0]/L,d[1]/L,d[2]/L)),m=new THREE.Matrix4().compose(new THREE.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q,new THREE.Vector3(1,1,1));g.applyMatrix4(m);
      const p=g.attributes.position.array,nn=g.attributes.normal.array,t=new THREE.Color(c);for(let i=0;i<p.length;i+=3){o.P.push(p[i],p[i+1],p[i+2]);o.N.push(nn[i],nn[i+1],nn[i+2]);const f=.6+.5*hsh(Math.round(p[i]*90),Math.round(p[i+1]*40));o.C.push(t.r*f,t.g*f,t.b*f);o.T.push(0);o.U.push(.543,.457)}},
    fin=o=>{const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',o.P,3],['normal',o.N,3],['color',o.C,3],['aTint',o.T,1],['uv',o.U,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));return g},
    ball=(i,sd)=>{const y=1-2*(i+.5)/sd[0],a=i*2.39996+sd[1],r=Math.sqrt(Math.max(0,1-y*y));return[Math.cos(a)*r,y,Math.sin(a)*r]};
  const ND=[],H3=(a,b)=>hsh(a*1.31+b,b*2.17+a);let o;
  // geniş yapraklı: beş altı yaprak bulutu, aralarından dallar görünür
  o=mk();{const tk='#4a4238',L=[[0,1.62,0,.5],[.42,1.3,.14,.4],[-.4,1.34,.2,.42],[.08,1.24,-.44,.4],[-.2,1.86,-.12,.36],[.3,1.74,.3,.32]];limb(o,[0,-.1,0],[.03,.62,.01],.062,.045,tk,6);for(const b of L)limb(o,[.03,.6+hsh(b[0],3)*.2,.01],[b[0]*.8,b[1]-.08,b[2]*.8],.036,.014,tk,4);
    L.forEach((b,k)=>{const n=Math.round((k<4?17:12)*NC);for(let i=0;i<n;i++){const d=ball(i,[n,k*1.7]),f=.62+.42*H3(i,k),c=[b[0]+d[0]*b[3]*f,b[1]+d[1]*b[3]*f*.82,b[2]+d[2]*b[3]*f],j=[(H3(i,k+7)-.5)*1.1,(H3(i,k+9)-.5)*1.1,(H3(i,k+11)-.5)*1.1],nn=[d[0]+j[0],d[1]*.7+j[1],d[2]+j[2]],q=Math.hypot(...nn)||1,s=.235+.09*H3(i,k+3),
          dp=Math.hypot(c[0],(c[1]-1.5)*1.15,c[2])/.85,sh=clamp(.34+.5*dp*dp+.24*(c[1]-1.15),.26,1.05);quad(o,c,[nn[0]/q,nn[1]/q,nn[2]/q],[H3(i,2)-.5,1,H3(i,4)-.5],s,s,0,[0,1.38,0,.12,1.05],sh)}})}ND.push(fin(o));
  // servi: ince uzun koni
  o=mk();{limb(o,[0,-.1,0],[0,.45,0],.06,.05,'#5a4a3a');const n=Math.round(46*NC);for(let i=0;i<n;i++){const v=(i+.5)/n,y=.28+v*2.72,a=i*2.39996,r=.27*Math.sin(Math.min(1,v*1.7+.14)*Math.PI*.5)*Math.pow(1-v,.42)+.015,d=[Math.cos(a),.12,Math.sin(a)],s=.13+.13*(1-v),c=[d[0]*r*.72,y,d[2]*r*.72];quad(o,c,[d[0]*.96+(H3(i,1)-.5)*.5,.2,d[2]*.96+(H3(i,2)-.5)*.5],[0,1,0],s,s*1.75,1,[0,y-.05,0,.05,1],.5+.42*v+.12*H3(i,5))}}ND.push(fin(o));
  // fıstık çamı: çıplak gövde, üstte şemsiye
  o=mk();{const tk='#5a463a';limb(o,[0,-.1,0],[.05,1.38,.02],.075,.05,tk,6);for(let k=0;k<6;k++){const a=k*1.05+.4;limb(o,[.05,1.16+k*.035,.02],[Math.cos(a)*.52,1.62+.05*(k%2),Math.sin(a)*.52],.03,.012,tk,4)}const n=Math.round(64*NC);for(let i=0;i<n;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/n)*.86,y=1.92-r*r*.36+(H3(i,1)-.5)*.16,s=.21+.08*H3(i,2);quad(o,[Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(a)*r*.8+(H3(i,3)-.5)*.7,.75,Math.sin(a)*r*.8+(H3(i,4)-.5)*.7],[H3(i,6)-.5,.3,H3(i,7)-.5],s,s*.8,2,[0,1.25,0,.1,1.2],clamp(.42+(y-1.55)*1.5,.34,1.02))}}ND.push(fin(o));
  // çalı
  o=mk();for(let i=0;i<7;i++){const a=i*2.39996,r=.32*Math.sqrt(i/7);quad(o,[Math.cos(a)*r,.4+.08*H3(i,1),Math.sin(a)*r],[Math.cos(a*1.7),.1,Math.sin(a*1.7)],[0,1,0],.62,.46,3,[0,-.1,0,.3,1],.62+.36*H3(i,2))}ND.push(fin(o));
  // uzak kopyalar: ağacın kendisi yandan çizilip dokuya alınır
  const BX=[[2.1,2.35],[.78,3.15],[2.15,2.3],[1.6,1.05]],Q=TOUCH?192:256,rt=new THREE.WebGLRenderTarget(Q*2,Q*2,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,anisotropy:4});
  {const S=new THREE.Scene(),cm=new THREE.OrthographicCamera(-.5,.5,.5,-.5,.1,20),bm=new THREE.MeshBasicMaterial({map:LEAF,vertexColors:true,alphaTest:.4,side:THREE.DoubleSide}),bg=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({color:'#767e64',opacity:0,transparent:true,blending:THREE.NoBlending,depthWrite:false}));
    bg.position.z=-6;S.add(bg);cm.position.z=6;const rt0=renderer.getRenderTarget(),ac=renderer.autoClear,sa=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.autoClear=true;rt.scissorTest=true;
    ND.forEach((g,t)=>{const m=new THREE.Mesh(g,bm);S.add(m);const[w,h]=BX[t];cm.left=-w/2;cm.right=w/2;cm.bottom=-.02;cm.top=h-.02;cm.updateProjectionMatrix();const X=(t%2)*Q,Y=(t>>1)*Q;rt.viewport.set(X,Y,Q,Q);rt.scissor.set(X,Y,Q,Q);renderer.setRenderTarget(rt);renderer.render(S,cm);S.remove(m)});
    rt.scissorTest=false;renderer.setRenderTarget(rt0);renderer.autoClear=ac;renderer.shadowMap.autoUpdate=sa;bm.dispose()}
  const FA=BX.map(([w,h],t)=>{const g=new THREE.PlaneGeometry(1,1);g.translate(0,.5,0);const u=g.attributes.uv.array;for(let i=0;i<u.length;i+=2){u[i]=(t%2)*.5+(u[i]*.98+.01)*.5;u[i+1]=(t>>1)*.5+(u[i+1]*.98+.01)*.5}return g});
  const MN=envMat(new LAMB3({map:LEAF,color:'#ffffff',vertexColors:true,side:THREE.DoubleSide,alphaTest:.42,alphaToCoverage:!GFX.mrt}),{tint:1,leaf:1,sway:.5,snow:.75}),
    MF=envMat(new LAMB3({map:rt.texture,color:'#ffffff',side:THREE.DoubleSide,alphaTest:.42,alphaToCoverage:!GFX.mrt}),{bill:1,snow:.75}),
    DM=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:LEAF,alphaTest:.45,side:THREE.DoubleSide});
  const COLT=[['#5f6f40','#516238','#6a7646','#757c4c','#56683a','#7f7f52','#4a5c35'],['#46583d','#3d4f39','#4e6043'],['#50643d','#475a37','#586a41'],['#5d6838','#6c7142','#50602f']],q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3();
  TR.forEach((A,t)=>{if(!A.length)return;const items=A.map(([x,z,r])=>{const k=(t===1?3.1:t===2?4.3:t===3?1.9:4.5)*(.74+r*.62),y=Math.max(hgt(x,z),.9)-.25,ky=k*(.88+hsh(r,4)*.34);e.set((r-.5)*.08,r*40,(hsh(r,2)-.5)*.08);q.setFromEuler(e);
      return{x,z,m:new THREE.Matrix4().compose(v.set(x,y,z),q,s.set(k,ky,k)),fm:new THREE.Matrix4().makeScale(k*BX[t][0],ky*BX[t][1],1).setPosition(x,y,z),c:new THREE.Color(COLT[t][(r*47|0)%COLT[t].length]).multiplyScalar(1.02+hsh(r,8)*.42)}});
    const f=new THREE.InstancedMesh(FA[t],MF,items.length);f.frustumCulled=false;f.castShadow=f.receiveShadow=false;f.userData.noSh=1;for(let i=0;i<items.length;i++)f.setColorAt(i,items[i].c);scene.add(f);
    const S=nearSet(ND[t],MN,items,t===3?(TOUCH?70:110):TOUCH?95:150,TOUCH?190:420,{far:f,farR:t===3?(TOUCH?240:420):TOUCH?1100:1800,shadow:1,mirror:1});S.im.customDepthMaterial=DM});
  TOWN3.nTree=TR.map(a=>a.length)}
function buildRocks(R){if(!R.length)return;const g=new THREE.DodecahedronGeometry(1,0),p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){const f=1+(hsh(Math.round(p[i]*40),Math.round(p[i+1]*40+p[i+2]*17))-.5)*.35;p[i]*=f;p[i+1]*=f*.72;p[i+2]*=f}g.computeVertexNormals();
  const m=new THREE.InstancedMesh(g,envMat(new LAMB3({color:'#ffffff',flatShading:true}),{}),R.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color(),RC=['#8b8579','#7a756b','#9a9385','#6f6b62'];
  R.forEach(([x,z,r],i)=>{e.set(r*3,r*9,r*5);q.setFromEuler(e);m4.compose(v.set(x,-.1+r*.16,z),q,s.set(r,r,r));m.setMatrixAt(i,m4);m.setColorAt(i,c.set(RC[i%4]))});m.frustumCulled=false;m.receiveShadow=SHADOWS;scene.add(m)}

/* mahalle camileri: tek kubbe, tek minare. Siluet zenginleşir, gece aydınlatılır */
function buildMahalle(bad,avoid){const K=Kit(),st=['#efe9dc','#e6dcc8','#f3efe6'];let n=0;
  const put=(x,z)=>{if(sdf(x,z)<30||bad(x,z,8))return;const s=.8+hsh(x,z)*.35,y=Math.min(hgt(x,z),hgt(x+6,z),hgt(x-6,z),hgt(x,z+6),hgt(x,z-6)),c=st[n%3],dc='#8794a0',a=hsh(z,x)*1.2;n++;avoid.push([x,z,12]);
    K.box(11*s,9*s+3,11*s,c,x,y+3*s,z,a);K.box(11.6*s,.6,11.6*s,'#d9d2c2',x,y+7.6*s+1.5,z,a);K.cyl(4.7*s,4.9*s,2*s,c,x,y+8.6*s+1.5,z,12);domeL(K,4.9*s,dc,x,y+9.5*s+1.5,z,.82);K.cyl(.1,.1,1.6,'#d8b24a',x,y+14.4*s+1.5,z,4);
    for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])domeL(K,1.5*s,dc,x+u*3.9*s,y+7.8*s+1.5,z+v*3.9*s,.9);
    for(let k=0;k<4;k++)for(const t of[-3,0,3]){const b=a+k*Math.PI/2,ux=Math.sin(b),uz=Math.cos(b);K.box(1.2*s,2.6*s,.2,'#33434f',x+ux*5.55*s+uz*t*s,y+4.6*s,z+uz*5.55*s-ux*t*s,b)}
    const mx=x+Math.cos(a)*7*s,mz=z-Math.sin(a)*7*s;minaret(K,mx,mz,27*s,.72*s,c,1,y-1)};
  const names=['Bebek','Arnavutköy','Emirgan','İstinye','Yeniköy','Beşiktaş','Kabataş','Kanlıca','Beylerbeyi','Çengelköy','Kuzguncuk','Üsküdar','Harem','Kadıköy','Fener','Balat','Kasımpaşa','Hasköy','Sütlüce','Karaköy','Eminönü','Beykoz','Paşabahçe','Sarıyer'];
  names.forEach((nm,i)=>{const p=PIERS.find(q=>q.name===nm);if(!p)return;const d=48+hsh(i,4)*46,u=(hsh(i,9)-.5)*70;put(p.x+p.dx*d-p.dy*u,p.y+p.dy*d+p.dx*u)});
  if(n){const m=K.mesh(LMATF);m.castShadow=m.receiveShadow=SHADOWS;scene.add(m)}}
