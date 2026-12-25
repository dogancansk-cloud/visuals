/* ================= Kamera hattı ve film işlemesi (Aralık 2026) =================
   Sahne önce geniş parlaklık aralıklı (HDR) bir görüntüye çizilir; güneş, sudaki parıltı ve gece ışıkları 1'in çok üstünde değer alabilir.
   BİLGİSAYAR (GFX.mrt): sahne, ekranın iç çözünürlüğünde çizilir; yanında ikinci bir görüntü nesnelerin hareketini ve ışığın paylarını taşır. Sonra sırayla:
     1) köşe gölgesi (GTAO): dip ve köşelerde gök ışığı azalır (yalnız ortam ışığından düşülür)      2) ekran yansıması: yağmurda ıslanan rıhtım ve yol
     3) hacimsel hava: güneş huzmeleri köprünün, minarelerin arasından süzülür; siste öbekler      4) birleştirme + temas gölgesi (yalnız doğrudan ışıktan) + her noktanın bir önceki kareye göre nereden geldiği
     5) zamansal kenar yumuşatma: kareler harekete göre üst üste birikir, iç çözünürlüğü ekrana büyütür (TAA/TSR). Su ve hızlı parçacıklar "canlı yüzey"dir: geçmişleri kısa tutulur, iz bırakmazlar
     6) alan derinliği: yalnız iskelede ve fotoğraf modunda (sürerken yol net kalır)      7) hıza bağlı hareket bulanıklığı (oyuncunun teknesi net kalır; ayarlardan kapanır)
     8) ışıma, göz uyumu, film eğrisi, renk dengesi, keskinleştirme, köşe kararması, gren.  En son: yazılar, oklar, yağmur ve kar ekranın tam çözünürlüğünde çizilir (2. katman).
   TELEFON: sahne + ışıma + film işlemesi (kenarlar çok örneklemeyle yumuşar). HDR doku desteklenmezse 8 bit dokuyla aynı yol izlenir. */
const POST={hdr:GFX.hdr,rt:null,lv:[],w:0,h:0,iw:0,ih:0,ms:-1,q:-1,exp:1,bloom:.06,thr:1.15,blur:0,blurT:0,glare:0,sun:new THREE.Vector3(),sunC:new THREE.Color('#fff'),vig:.2,grain:.008,sat:1.04,con:1.03,warm:0,night:0,goz:.3,wb:new THREE.Vector3(1,1,1),M:{},
  kare:0,ilk:2,hi:0,pi:0,h2:[],pz:[],foto:0,dof:0,dofF:26,dofT:0,ao:.95,temas:.85,huz:1,keskin:.3};

const LUM3='const vec3 LW=vec3(.2126,.7152,.0722);',SAFE3='vec3 safe(vec3 c,float m){return c.r>=0.&&c.g>=0.&&c.b>=0.?min(c,vec3(m)):vec3(0.);}',IGN3='uniform float uKare;float ign(vec2 p){return fract(52.9829189*fract(dot(p+5.588238*uKare,vec2(.06711056,.00583715))));}';
const DER3=`uniform highp sampler2D tDepth;uniform vec4 uProj;uniform vec4 uPrjO;uniform vec2 uFull; /* uProj: tan yatay, tan dikey, yakın, uzak · uPrjO: ekran merkezinin kayması */
  float vz(float d){return uProj.z*uProj.w/((uProj.w-uProj.z)*d-uProj.w);}
  vec3 vpos(vec2 uv){uv=(floor(uv*uFull)+.5)/uFull;float z=vz(textureLod(tDepth,uv,0.).x);return vec3((uv*2.-1.+uPrjO.xy)*uProj.xy*-z,z);}
  vec2 toUv(vec3 q){return (q.xy/(-q.z*uProj.xy)-uPrjO.xy)*.5+.5;}
  vec3 yuzN(vec2 uc,vec3 p){vec2 e=1./uFull;vec3 pr=vpos(uc+vec2(e.x,0.)),pl=vpos(uc-vec2(e.x,0.)),pu=vpos(uc+vec2(0.,e.y)),pd=vpos(uc-vec2(0.,e.y));vec3 dx=abs(pr.z-p.z)<abs(pl.z-p.z)?pr-p:p-pl,dy=abs(pu.z-p.z)<abs(pd.z-p.z)?pu-p:p-pd;return normalize(cross(dx,dy));}`;
{const M=POST.M,T=()=>({value:null}),V2=()=>({value:new THREE.Vector2()}),P=POST.uProj={value:_v4()},PO=POST.uPrjO={value:_v4()},F=POST.uFull={value:new THREE.Vector2()},K=POST.uKare={value:0},OUT=POST.uOut={value:new THREE.Vector2()},J=POST.uJ={value:new THREE.Vector2()},LV=POST.uLv={value:new THREE.Vector3()},CW=POST.uCamW={value:new THREE.Matrix4()},RE=POST.uRe={value:new THREE.Matrix4()},D={tDepth:T(),uProj:P,uPrjO:PO,uFull:F};
  const der=o=>Object.assign({tDepth:{value:null},uProj:P,uPrjO:PO,uFull:F},o);
  if(GFX.mrt){
  // köşe gölgesi: GTAO. İki dilimde ufuk açıları bulunur, yüzeyin normaline göre açık kalan gök payı hesaplanır
  M.ao=fsMat(`${DER3}${IGN3}uniform float uR;void main(){vec2 uc=(floor(vUv*uFull)+.5)/uFull;float d0=textureLod(tDepth,uc,0.).x;vec3 p=vpos(vUv);float ds=-p.z;if(d0>=.99999||ds>420.){gl_FragColor=vec4(1.,ds/uProj.w,0.,1.);return;}
    vec3 n=yuzN(uc,p),V=normalize(-p);float R=uR*(.55+min(ds*.02,1.6)),rU=min(R/(ds*uProj.y)*.5,.16),asp=uProj.y/uProj.x,ng=ign(gl_FragCoord.xy),n2=fract(ng*7.13+.37),vis=0.;p*=.9985;
    for(int s=0;s<2;s++){float ph=(float(s)+ng)*1.5707963;vec2 dr=vec2(cos(ph),sin(ph));vec3 D=vec3(dr,0.),oD=D-V*dot(D,V),ax=normalize(cross(oD,V)),pn=n-ax*dot(n,ax);float pl=length(pn),cn=clamp(dot(pn,V)/max(pl,1e-4),0.,1.),nA=sign(dot(oD,pn))*acos(cn),l0=cos(nA+1.5707963),l1=cos(nA-1.5707963),c0=l0,c1=l1;
      for(int j=0;j<4;j++){float t=(float(j)+n2)*.25;t=t*t+.012;vec2 o=vec2(dr.x*asp,dr.y)*t*rU;vec3 a=vpos(vUv+o)-p,b=vpos(vUv-o)-p;float la=length(a),lb=length(b),wa=clamp((R-la)/(R*.6),0.,1.),wb=clamp((R-lb)/(R*.6),0.,1.);c0=max(c0,mix(l0,dot(a/la,V),wa));c1=max(c1,mix(l1,dot(b/lb,V),wb));}
      float h0=-acos(clamp(c1,-1.,1.)),h1=acos(clamp(c0,-1.,1.)),sn=sin(nA);vis+=pl*((cn+2.*h0*sn-cos(2.*h0-nA))+(cn+2.*h1*sn-cos(2.*h1-nA)))*.25;}
    float ao=clamp(vis*.5,.04,1.);ao=mix(pow(ao,1.35),1.,smoothstep(220.,420.,ds));gl_FragColor=vec4(ao,ds/uProj.w,0.,1.);}`,der({uKare:K,uR:{value:2.4}}));
  M.aoB=fsMat(`uniform sampler2D tD;uniform vec2 uTx;void main(){vec2 c=textureLod(tD,vUv,0.).rg;float s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 t=textureLod(tD,vUv+(vec2(float(x),float(y))+.5)*uTx,0.).rg;float k=max(0.,1.-abs(t.g-c.g)/(c.g*.05+1e-6));s+=t.r*k;w+=k;}gl_FragColor=vec4(w>0.?s/w:c.r,c.g,0.,1.);}`,{tD:T(),uTx:V2()});
  // ekran yansıması: yansıyan ışın derinlik görüntüsünde bir yüzeye çarpana dek yürütülür
  M.ssr=fsMat(`${DER3}${SAFE3}${IGN3}uniform sampler2D tScene;uniform vec3 uUp;void main(){gl_FragColor=vec4(0.);vec2 uc=(floor(vUv*uFull)+.5)/uFull;float rf=clamp(textureLod(tScene,uc,0.).a-1.,0.,1.),d0=textureLod(tDepth,uc,0.).x;if(rf<.03||d0>=.99999)return;
    vec3 p=vpos(uc);float ds=-p.z;if(ds>260.)return;vec3 n0=yuzN(uc,p);if(dot(n0,uUp)<.7)return;float j=ign(gl_FragCoord.xy),j2=ign(gl_FragCoord.yx+17.3);vec3 V=normalize(p),sd=normalize(cross(V,uUp)),fw=cross(uUp,sd);float ru2=mix(.16,.008,smoothstep(.4,.9,rf));
    vec3 n=normalize(mix(uUp,n0,.3)+fw*(j-.5)*ru2+sd*(j2-.5)*ru2*.12),r=reflect(V,n);float ru=dot(r,uUp);if(ru<.01)r=normalize(r+uUp*(.01-ru));float F=.04+.96*pow(1.-max(dot(-V,uUp),0.),4.),t=.15+ds*.004,st=(.14+ds*.012)*(.6+.8*j),tp=0.;bool hit=false;vec2 uv=uc;
    for(int i=0;i<26;i++){vec3 q=p+r*t;if(q.z>-uProj.z)break;uv=toUv(q);if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)break;float d=textureLod(tDepth,uv,0.).x,df=d>=.99999?-1.:vz(d)-q.z;if(df>0.&&df<.6+st*1.6){hit=true;break;}tp=t;t+=st;st*=1.25;}
    if(!hit)return;float a=tp,b=t;for(int i=0;i<4;i++){float m=(a+b)*.5;vec3 q=p+r*m;uv=toUv(q);if(vz(textureLod(tDepth,uv,0.).x)>q.z)b=m;else a=m;}
    vec2 ed=smoothstep(vec2(0.),vec2(.07,.05),uv)*smoothstep(vec2(0.),vec2(.07,.02),1.-uv);float k=rf*F*ed.x*ed.y*(1.-smoothstep(150.,260.,ds));gl_FragColor=vec4(safe(textureLod(tScene,uv,0.).rgb,14.)*k,k);}`,der({uKare:K,tScene:T(),uUp:{value:new THREE.Vector3(0,1,0)}}));
  M.ssrB=fsMat('uniform sampler2D tD;uniform vec2 uTx;void main(){vec4 s=vec4(0.);for(int y=-2;y<2;y++)for(int x=-1;x<1;x++)s+=textureLod(tD,vUv+(vec2(float(x),float(y))+.5)*uTx,0.);gl_FragColor=s*.125;}',{tD:T(),uTx:V2()});
  // hacimsel hava: bakış ışını boyunca havanın güneş gören parçaları toplanır (yakında gölge haritası, uzakta şehrin yükseklik haritası); siste sürüklenen öbekler
  M.vol=fsMat(`precision highp sampler3D;${DER3}${IGN3}${SIS_GL}uniform highp sampler2D tYer;uniform vec4 uYerK;uniform float uYerA;uniform sampler3D tN;uniform mat4 uCamW;uniform float uG,uOb,uT;uniform vec2 uRz;${SGL.N?'uniform highp sampler2DShadow tSg1;uniform mat4 uSgM[3];':''}uniform vec4 uSgT;
    void main(){float d0=textureLod(tDepth,(floor(vUv*uFull)+.5)/uFull,0.).x;vec3 v=vec3((vUv*2.-1.+uPrjO.xy)*uProj.xy,-1.);float L=length(v),ds=min(-vz(d0)*L,900.);vec3 dw=mat3(uCamW)*(v/L),o=uCamW[3].xyz,gg=sisGun(dw)*uG,uf=sisUfuk(dw);float j=ign(gl_FragCoord.xy+31.7);vec3 s=vec3(0.);float T=1.,t0=0.;
      for(int i=0;i<16;i++){float x=(float(i)+1.)/16.,t1=ds*x*x,dt=t1-t0,t=t0+dt*j;vec3 w=o+dw*t;float a=1.;
        ${SGL.N?'vec3 q=(uSgM[1]*vec4(w,1.)).xyz;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.)a=textureLod(tSg1,q,0.);else':''}{vec2 u=(w.xz-uYerK.xy)*uYerK.zw;if(uYerA>.5&&u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.)a=smoothstep(-2.,3.,w.y-textureLod(tYer,u,0.).g);}
        a=mix(1.,a,uSgT.w);float h=exp(-max(w.y,0.)*uSis.y),q2=uSisQ*t,sg=(uSis.x+2.*uSisQ*q2)*h+.00012*exp(-max(w.y,0.)*.05);
        float ob=0.;if(uOb>.01&&w.y<46.){vec3 n=w*vec3(.0105,.021,.0105)+vec3(uRz.x,0.,uRz.y);ob=smoothstep(.42,.86,texture(tN,n).a*.62+texture(tN,n*2.7+.3).r*.4)*exp(-max(w.y-1.,0.)*.075)*uOb*.02*smoothstep(6.,40.,t)*(1.-smoothstep(160.,420.,t));}
        float e=exp(-(sg+ob)*dt);s+=T*(1.-e)*(gg*a*(sg+ob*1.4)+uf*1.04*ob*mix(1.,a,.18*uSgT.w))/max(sg+ob,1e-6);T*=exp(-ob*dt);t0=t1;}
      gl_FragColor=vec4(s,1.-T);}`,Object.assign(der({uKare:K,tN:{value:null},uCamW:CW,uG:{value:1},uOb:{value:0},uT:{value:0},uRz:V2(),tYer:OU3.tYer,uYerK:OU3.uYerK,uYerA:OU3.uYerA,tSg1:OU3.tSg1,uSgM:OU3.uSgM,uSgT:OU3.uSgT}),sisU()));
  // birleştirme + temas gölgesi: ışığa doğru kısa bir ışın derinlik görüntüsünde aranır
  // ikinci çıktı: noktanın bir önceki kareye göre ekranda nereden geldiği (kamera + nesnenin kendi hareketi), derinliği, canlı yüzey (su) işareti
  M.bir=fsMat(`layout(location=1) out highp vec4 pc_hz;${DER3}${SAFE3}${IGN3}uniform sampler2D tScene,tV,tAO,tSsr,tVol;uniform vec3 uLv;uniform vec4 uAmt;uniform mat4 uRe;uniform vec2 uJ;void main(){ivec2 i=ivec2(gl_FragCoord.xy);vec4 s=texelFetch(tScene,i,0),v=texelFetch(tV,i,0);vec3 c=safe(s.rgb,120.);float d=texelFetch(tDepth,i,0).x;
    {ivec2 mx=ivec2(uFull)-1,e=i;float m=d;for(int k=0;k<4;k++){ivec2 p=clamp(i+ivec2((k&1)*2-1,(k&2)-1),ivec2(0),mx);float a=texelFetch(tDepth,p,0).x;if(a<m){m=a;e=p;}} // kenarda öndeki nesnenin hızı geçerlidir
      vec2 u=(vec2(e)+.5-uJ)/uFull;vec4 q=uRe*vec4(vec3(u,m)*2.-1.,1.);pc_hz=vec4(clamp(u-(q.xy/q.w*.5+.5)-(e==i?v.xy:texelFetch(tV,e,0).xy),vec2(-1.),vec2(1.)),-vz(d),clamp(-v.z,0.,2.));}
    if(d<.99999){float ao=textureLod(tAO,vUv,0.).r,k=v.a*(1.-ao)*uAmt.x;
      if(v.z>.03&&uAmt.y>0.){vec3 p=vpos(vUv);float ds=-p.z;if(ds<130.){float len=min(.3+ds*.026,2.2),j=ign(gl_FragCoord.xy+9.1),bi=.005+ds*.0016,h=0.;vec3 q0=p*(1.-.0012);
        for(int n=0;n<10;n++){float t=(float(n)+j)*.1;vec3 q=q0+uLv*len*(.02+t*t);vec2 u=clamp(toUv(q),vec2(.002),vec2(.998));float dz=vz(textureLod(tDepth,u,0.).x)-q.z;if(dz>bi+.02*len*t&&dz<.12+len*.55){h=1.-.75*t*t;break;}}
        k+=v.z*h*uAmt.y*(1.-smoothstep(70.,130.,ds));}}
      c*=1.-min(k,.96);if(uAmt.z>0.){vec4 r=textureLod(tSsr,vUv,0.);c=c*(1.-r.a)+r.rgb;}}
    if(uAmt.w>0.){vec4 h=textureLod(tVol,vUv,0.);c=c*(1.-h.a)+safe(h.rgb,40.);}gl_FragColor=vec4(c,1.);}`,der({uKare:K,tScene:T(),tV:T(),tAO:T(),tSsr:T(),tVol:T(),uLv:LV,uAmt:{value:_v4()},uRe:RE,uJ:J}));
  // zamansal yumuşatma ve büyütme
  M.taa=fsMat(`${LUM3}${SAFE3}uniform sampler2D tC,tHz,tH,tHzP;uniform vec2 uIn,uOut,uJ;uniform float uIlk;vec3 sik(vec3 c){return c/(1.+dot(c,LW));}vec3 ac(vec3 c){return c/max(1.-dot(c,LW),.008);}
    vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 rg(vec3 y){float t=y.x-y.z;return vec3(t+y.y,y.x+y.z,t-y.y);}
    vec3 gec(vec2 uv){vec2 p=uv*uOut,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,a=(c-1.)/uOut,b=(c+w2/w12)/uOut,e=(c+2.)/uOut;vec4 r=vec4(textureLod(tH,vec2(b.x,a.y),0.).rgb,1.)*(w12.x*w0.y)+vec4(textureLod(tH,vec2(a.x,b.y),0.).rgb,1.)*(w0.x*w12.y)+vec4(textureLod(tH,b,0.).rgb,1.)*(w12.x*w12.y)+vec4(textureLod(tH,vec2(e.x,b.y),0.).rgb,1.)*(w3.x*w12.y)+vec4(textureLod(tH,vec2(b.x,e.y),0.).rgb,1.)*(w12.x*w3.y);return max(r.rgb/r.a,vec3(0.));}
    void main(){vec2 q=vUv*uIn+uJ;ivec2 ic=ivec2(floor(q)),mx=ivec2(uIn)-1;vec3 m1=vec3(0.),m2=vec3(0.),cs=vec3(0.),mn=vec3(9.),mm=vec3(-9.);float ws=0.,wm=0.;vec4 h0=texelFetch(tHz,clamp(ic,ivec2(0),mx),0);float kc=h0.a>1.05?.85:2.1; // yürüyen insan gibi geçmişi tutulmayan yerlerin kenarı komşularıyla yumuşar
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 p=clamp(ic+ivec2(x,y),ivec2(0),mx);vec3 c=yc(sik(safe(texelFetch(tC,p,0).rgb,120.)));vec2 o=vec2(p)+.5-q;float w=exp(-kc*dot(o,o));cs+=c*w;ws+=w;wm=max(wm,w);m1+=c;m2+=c*c;mn=min(mn,c);mm=max(mm,c);}
      cs/=ws;m1/=9.;m2=sqrt(max(m2/9.-m1*m1,vec3(0.)));vec2 v=h0.xy,hu=vUv-v;float sp=length(v*uOut);if(uIlk>.5||hu.x<0.||hu.y<0.||hu.x>1.||hu.y>1.){gl_FragColor=vec4(ac(max(rg(cs),vec3(0.))),1.);return;}
      vec4 hp=textureLod(tHzP,hu,0.);vec2 px=1.6/uIn; // acilan: az önce yürüyen birinin örttüğü yer — geçmişi atılır
      float re=h0.a,acilan=clamp((max(hp.a,max(textureLod(tHzP,hu+px,0.).a,textureLod(tHzP,hu-px,0.).a))-1.05)*3.,0.,1.)*step(re,1.05),dur=(1.-smoothstep(.12,1.4,sp))*(1.-min(re,1.))*(1.-acilan);vec3 h=yc(sik(gec(hu))),ex=max(m2*mix(1.6,1.05,smoothstep(.3,6.,sp)),vec3(.0015)),lo=mix(max(m1-ex,mn-.02),mn-.12,dur*.8),hi=mix(min(m1+ex,mm+.02),mm+.12,dur*.8),cc=.5*(lo+hi),e2=.5*(hi-lo)+1e-4,dl=h-cc,a=abs(dl/e2);float k=max(a.x,max(a.y,a.z));vec3 hc=k>1.?cc+dl/k:h;
      float df=abs(cs.x-hc.x)/max(max(cs.x,hc.x),.15),al=mix(.05,.11,df*df)+.06*smoothstep(2.,40.,sp);al=mix(mix(al,.46,min(re,1.)),.9,clamp(re-1.,0.,1.));al*=mix(.35,1.,clamp(wm*1.25,0.,1.));al=mix(al,.55,smoothstep(1.2,5.,length((hp.xy-v)*uOut)-sp*.12));al=max(al,acilan);gl_FragColor=vec4(ac(max(rg(mix(hc,cs,clamp(al,.02,1.))),vec3(0.))),1.);}`,{tC:T(),tHz:T(),tH:T(),tHzP:T(),uIn:F,uOut:OUT,uJ:J,uIlk:{value:1}});
  // alan derinliği: odağın uzağındaki yerler çok hafif yumuşar (yarım boy, 12 örnek). a: ne kadar bulanık
  M.dof=fsMat(`${SAFE3}${IGN3}uniform sampler2D tC,tHz;uniform vec4 uDf;uniform vec2 uOut;float coc(float z){float n=clamp((uDf.x-z)/max(uDf.x,1.)*1.7-.35,0.,1.),f=clamp((z-uDf.x*uDf.z)/max(z,1.),0.,1.);return max(n*1.25,f*f)*uDf.y;}
    void main(){float z0=textureLod(tHz,vUv,0.).z,c0=coc(z0);vec3 s=safe(textureLod(tC,vUv,0.).rgb,30.);float w=1.,mc=c0,a0=ign(gl_FragCoord.xy)*6.2832;for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.),a=a0+float(i)*2.39996;vec2 u=vUv+vec2(cos(a),sin(a))*r*uDf.w*max(c0,.35*uDf.y)/uOut;float z=textureLod(tHz,u,0.).z,c=coc(z),k=z<z0-1.?step(r*max(c0,.35*uDf.y),c+.02):step(.02,c0);s+=safe(textureLod(tC,u,0.).rgb,30.)*k;w+=k;mc=max(mc,c*k);}gl_FragColor=vec4(s/w,clamp(mc*1.6,0.,1.));}`,{tC:T(),tHz:T(),uKare:K,uOut:OUT,uDf:{value:_v4(26,0,4,14)}});
  // hareket bulanıklığı: her nokta ekranda kaydığı yönde ve miktarda bulanır
  M.mb=fsMat(`${IGN3}uniform sampler2D tC,tHz,tDf;uniform vec2 uOut;uniform float uMb,uMax,uDfA;void main(){vec4 h0=textureLod(tHz,vUv,0.);vec2 v=h0.xy*uMb;float ln=length(v*uOut);vec3 c0=textureLod(tC,vUv,0.).rgb;if(uDfA>0.){vec4 f=textureLod(tDf,vUv,0.);c0=mix(c0,f.rgb,f.a);}if(ln<1.2){gl_FragColor=vec4(c0,1.);return;}if(ln>uMax){v*=uMax/ln;ln=uMax;}
    float j=(ign(gl_FragCoord.xy)-.5)*smoothstep(13.,28.,ln),ws=1.;vec3 s=c0;for(int i=0;i<9;i++){float t=(float(i)+.5+j)/9.-.5;vec2 u=vUv+v*t;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)continue;vec3 hs=textureLod(tHz,u,0.).xyz;float on=smoothstep(.02,.12,(h0.z-hs.z)/h0.z),yv=1.-clamp(length(hs.xy*uMb*uOut)/max(ln*.5,1.),0.,1.),w=1.-on*yv;s+=textureLod(tC,u,0.).rgb*w;ws+=w;}gl_FragColor=vec4(s/ws,1.);}`,{uKare:K,tC:T(),tHz:T(),tDf:T(),uOut:OUT,uMb:{value:1},uMax:{value:40},uDfA:{value:0}});
  // göz uyumu: görüntünün ortalama parlaklığı yavaşça izlenir
  M.poz=fsMat(`${LUM3}${SAFE3}uniform sampler2D tC,tO;uniform float uHz;uniform vec2 uK;void main(){float s=0.,w=0.;for(int y=0;y<8;y++)for(int x=0;x<12;x++){vec2 u=(vec2(float(x),float(y))+uK)/vec2(12.,8.),q=u-vec2(.5,.45);float k=exp(-dot(q,q)*3.);s+=log2(max(dot(safe(textureLod(tC,u,0.).rgb,6.),LW),.002))*k;w+=k;}float y=s/w,o=texelFetch(tO,ivec2(0),0).r;gl_FragColor=vec4(uHz>=1.?y:mix(o,y,uHz),0.,0.,1.);}`,{tC:T(),tO:T(),uHz:{value:1},uK:V2()})}
  // ışıma: yalnızca çok parlak yerler geçer (yumuşak eşik); tek tük aşırı parlak pikseller titremesin diye ağırlıklı ortalama
  M.pre=fsMat(`uniform sampler2D tD;uniform vec2 uTx;uniform float uThr;vec4 s(vec2 o){vec3 c=texture2D(tD,vUv+o*uTx).rgb;c=c.r>=0.&&c.g>=0.&&c.b>=0.?min(c,vec3(40.)):vec3(0.);float b=max(c.r,max(c.g,c.b)),k=max(b-uThr,0.);k=k*k/(k+.6);c*=k/max(b,1e-4);return vec4(c,1.)/(1.+dot(c,vec3(.25,.6,.15)));}
    void main(){vec4 a=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(a.rgb/max(a.a,1e-4),1.);}`,{tD:T(),uTx:V2(),uThr:{value:1}});
  M.down=fsMat('uniform sampler2D tD;uniform vec2 uTx;void main(){vec3 c=texture2D(tD,vUv).rgb*.5+(texture2D(tD,vUv+vec2(-1.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(-1.,1.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,1.)*uTx).rgb)*.125;gl_FragColor=vec4(c,1.);}',{tD:T(),uTx:V2()});
  M.up=fsMat(`uniform sampler2D tD;uniform vec2 uTx;uniform float uK;void main(){vec3 c=(texture2D(tD,vUv+vec2(-1.,0.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,0.)*uTx).rgb+texture2D(tD,vUv+vec2(0.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(0.,1.)*uTx).rgb)*.166
      +(texture2D(tD,vUv+vec2(-.7,-.7)*uTx).rgb+texture2D(tD,vUv+vec2(.7,-.7)*uTx).rgb+texture2D(tD,vUv+vec2(-.7,.7)*uTx).rgb+texture2D(tD,vUv+vec2(.7,.7)*uTx).rgb)*.084;gl_FragColor=vec4(c*uK,1.);}`,{tD:T(),uTx:V2(),uK:{value:1}},{transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});
  M.fin=fsMat(`${GFX.mrt?'#define TAM\n':''}${LUM3}uniform sampler2D tS,tB,tPz;uniform float uExp,uBloom,uT,uVig,uGrain,uBlur,uSat,uCon,uWarm,uAsp,uGl,uKes,uGece,uGoz;uniform vec3 uSunP,uSunC,uWb;uniform vec2 uRes;
    float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    // film eğrisi (Uchimura): orta tonlar olduğu gibi kalır, parlaklar yumuşakça doyar, koyular biraz sıkışır
    vec3 film(vec3 x){const float P=1.,a=1.,m=.22,l=.4,c=1.28;float l0=((P-m)*l)/a,S0=m+l0,S1=m+a*l0,C2=(a*P)/(P-S1);vec3 w0=1.-smoothstep(0.,m,x),w2=step(S0,x),w1=1.-w0-w2,T=m*pow(max(x,0.)/m,vec3(c)),L=m+a*(x-m),S=P-(P-S1)*exp(-C2*(x-S0)/P);return T*w0+L*w1+S*w2;}
    vec3 sk(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 ak(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.006);}vec3 al(vec2 u){vec3 c=texture2D(tS,u).rgb;return c.r>=0.&&c.g>=0.&&c.b>=0.?min(c,vec3(120.)):vec3(0.);}
    void main(){vec2 uv=vUv;vec3 c=al(uv);
      #ifdef TAM
      {vec2 e=1./uRes;vec3 k=sk(c),a=sk(al(uv+vec2(0.,-e.y))),b=sk(al(uv+vec2(-e.x,0.))),d=sk(al(uv+vec2(e.x,0.))),f=sk(al(uv+vec2(0.,e.y)));float mn=min(k.g,min(min(a.g,b.g),min(d.g,f.g))),mx=max(k.g,max(max(a.g,b.g),max(d.g,f.g))),w=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-3),0.,1.))*-.2*uKes;c=ak(clamp((k+(a+b+d+f)*w)/(1.+4.*w),vec3(0.),vec3(.994)));} // keskinleştirme (yerel karşıtlığa göre)
      #else
      if(uBlur>.0005){vec2 d=(uv-vec2(.5,.46));float e=dot(d,d);d*=uBlur*smoothstep(.05,.34,e);float n=h12(gl_FragCoord.xy)-.5;c=(c+al(uv-d*(.3+n*.11))+al(uv-d*(.62+n*.11))+al(uv-d*(.95+n*.11)))*.25;}
      #endif
      c+=texture2D(tB,uv).rgb*uBloom;
      // güneşe bakınca: yumuşak hale + ince ışınlar + karşı köşede soluk yansımalar. Güneş bir şeyin arkasındaysa söner
      if(uGl>.002){vec2 q=(uv-uSunP.xy)*vec2(uAsp,1.);float r=length(q),an=atan(q.y,q.x),ray=pow(abs(cos(an*3.+.35)),60.)*.55+pow(abs(cos(an*2.+1.1)),140.)*.4+pow(abs(cos(an*7.+.2)),30.)*.1,g=exp(-r*7.)*.2+exp(-r*26.)*.4+ray*exp(-r*4.6)*.26;
        vec2 gq=(uv-.5)*vec2(uAsp,1.),sq=(uSunP.xy-.5)*vec2(uAsp,1.);float l3=length(gq+sq*1.25),gh=(1.-smoothstep(.05,.07,length(gq+sq*.55)))*.03+(1.-smoothstep(.02,.035,length(gq+sq*.28)))*.035+(1.-smoothstep(.12,.16,l3))*smoothstep(.08,.14,l3)*.024;
        float vis=smoothstep(2.,14.,dot(al(clamp(uSunP.xy,.002,.998)),vec3(.333)));c+=uSunC*(g+gh*vec3(.7,1.,.85))*uGl*vis;}
      #ifdef TAM
      c*=clamp(exp2((-1.55-texelFetch(tPz,ivec2(0),0).r)*uGoz),.74,1.5);
      #endif
      vec2 v=(uv-.5)*vec2(1.,.85);c*=1.-uVig*smoothstep(.12,.72,dot(v,v)*1.9);
      c*=uExp*uWb;c=mat3(.87,.075,.055,.05,.90,.05,.05,.075,.875)*c;c=film(c);c=max(mix(vec3(dot(c,LW)),c,1.13),vec3(0.)); // çok parlak renkler filmdeki gibi beyaza açılır
      // renk dengesi: gölgeler hafif soğuk, aydınlıklar sıcak; gece mavi-camgöbeği gölge, sodyum sarısı ışık
      float lu=dot(c,LW);c=mix(vec3(lu),c,uSat);c=(c-.42)*uCon+.42;c*=mix(vec3(1.),vec3(1.045,1.,.94),uWarm*smoothstep(.25,.9,lu));c*=mix(vec3(1.),mix(vec3(.975,1.,1.03),vec3(.92,1.,1.09),uGece),.6*(1.-smoothstep(0.,.34,lu)));c=max(c,vec3(0.))*mix(vec3(1.),vec3(1.012,1.002,.985),smoothstep(.4,.9,lu));
      c+=(h12(gl_FragCoord.xy+fract(uT)*91.7)-.5)*uGrain*(1.-.6*lu);gl_FragColor=vec4(clamp(c,0.,1.),1.);
      #include <colorspace_fragment>
    }`,{tS:T(),tB:T(),tPz:T(),uExp:{value:1},uBloom:{value:.07},uT:{value:0},uVig:{value:.2},uGrain:{value:.01},uBlur:{value:0},uSat:{value:1},uCon:{value:1},uWarm:{value:0},uAsp:{value:1},uSunP:{value:new THREE.Vector3()},uSunC:{value:POST.sunC},uGl:{value:0},uRes:OUT,uKes:{value:.3},uGece:{value:0},uGoz:{value:.35},uWb:{value:new THREE.Vector3(1,1,1)}})}
const _kr=t=>{if(renderer.extensions.has('EXT_color_buffer_float')){t.format=THREE.RGBFormat;t.internalFormat='R11F_G11F_B10F'}return t},_rk=(w,h)=>{const r=_rx(w,h);_kr(r.texture);return r};
const _rx=(w,h,near,o)=>rt3(w,h,Object.assign(near?{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}:{},o||{}));
/* iç çözünürlük: ekrana göre değil, piksel sayısına göre seçilir; kalanını zamansal büyütme tamamlar */
const ICMP=[2.0,1.5,1.15,.85,.6];
function postSize(){const v=renderer.getDrawingBufferSize(new THREE.Vector2()),w=Math.max(8,v.x|0),h=Math.max(8,v.y|0),P=POST;
  if(GFX.mrt){const s=clamp(Math.sqrt((P.foto?6:ICMP[KAD()])*1e6/(w*h)),.42,1),iw=Math.max(8,Math.round(w*s)),ih=Math.max(8,Math.round(h*s));
    if(iw!==P.iw||ih!==P.ih){for(const k of['rt','aoA','aoB','ssA','ssB','voA'])if(P[k])P[k].dispose();for(const t of P.br||[])t.dispose();if(P.dt)P.dt.dispose();P.iw=iw;P.ih=ih;P.ilk=2;P.dt=new THREE.DepthTexture(iw,ih,THREE.UnsignedIntType);P.dt.minFilter=P.dt.magFilter=THREE.NearestFilter;
      P.rt=new THREE.WebGLRenderTarget(iw,ih,{count:2,type:HF3,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,depthTexture:P.dt,generateMipmaps:false});P.br=[0,1].map(()=>{const r=_rx(iw,ih,0,{count:2});_kr(r.textures[0]);r.textures[1].minFilter=r.textures[1].magFilter=THREE.NearestFilter;return r});P.bi=0;P.hzN=true;const a=iw>>1,b=ih>>1,rg={format:THREE.RGFormat};P.aoA=_rx(a,b,0,rg);P.aoB=_rx(a,b,0,rg);P.ssA=_rx(a,b);P.ssB=_rx(a,b);P.voA=_rx(a,b)}
    if(w===P.w&&h===P.h)return;P.w=w;P.h=h;P.ilk=2;for(const t of[...P.h2,P.mb,P.dfA,...P.lv])if(t)t.dispose();P.h2=[_rx(w,h),_rx(w,h)];P.mb=_rk(w,h);P.dfA=_rx(w>>1,h>>1);if(!P.pz.length)P.pz=[_rx(1,1,1),_rx(1,1,1)];P.lv=[];let k=h>1300?2:1;for(let i=0;i<6;i++)P.lv.push(_rk(Math.max(2,w>>(k+i)),Math.max(2,h>>(k+i))));return}
  const q=ECO?0:1,ms=q>=1&&PERF.lvl<3?4:0;if(P.rt&&P.w===w&&P.h===h&&P.ms===ms&&P.q===q)return;if(P.rt)P.rt.dispose();for(const t of P.lv)t.dispose();P.lv=[];P.w=w;P.h=h;P.ms=ms;P.q=q;const gl=renderer.getContext(),rt0=renderer.getRenderTarget();
  // cihaz bu dokuyu çizemiyorsa (bazı telefonlarda çok örnekli HDR doku yok) sırayla daha yalın olanı dene
  for(const[hd,m]of[[P.hdr,ms],[P.hdr,0],[false,ms],[false,0]]){P.rt=new THREE.WebGLRenderTarget(w,h,{type:hd?HF3:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,samples:m});renderer.setRenderTarget(P.rt);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){P.hdr=hd;break}P.rt.dispose()}
  renderer.setRenderTarget(rt0);const n=q===1?5:4;for(let i=0;i<n;i++)P.lv.push(rt3(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))))}
const _v5=_v4(),_pv=new THREE.Vector3(),_pf=new THREE.Vector3(),_vp=new THREE.Matrix4(),_iv=new THREE.Matrix4(),halt=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
function pas(k,rt,u,tx){const m=POST.M[k];if(u)for(const q in u)m.uniforms[q].value=u[q];if(tx)m.uniforms.uTx.value.set(1/tx.width,1/tx.height);fsq(m,rt)}
/* geliştirme ölçümü: V3.dbg().prof(n) — geçişlerin süresi (her geçişten sonra ekran kartı beklenir) */
const T3={on:false,s:{},k:null,t:0,px:new Uint8Array(4),pf:new Float32Array(4),bek(){const g=renderer.getContext(),f=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING);g.bindFramebuffer(g.READ_FRAMEBUFFER,f);if(f)g.readPixels(0,0,1,1,g.RGBA,g.FLOAT,this.pf);else g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,this.px)},b(k){if(!this.on)return;this.e();this.k=k;const i=renderer.info.render;this.c0=i.calls;this.u0=i.triangles;this.t=performance.now()},e(){if(!this.on||!this.k)return;const i=renderer.info.render,c=performance.now()-this.t;this.bek();const S=this.s[this.k]||(this.s[this.k]=[0,0,0,0]);S[0]+=performance.now()-this.t;S[1]+=c;S[2]+=i.calls-this.c0;S[3]+=i.triangles-this.u0;this.k=null}};
async function profil(n){T3.s={};renderer.info.autoReset=false;for(let i=0;i<n*2;i++){renderer.setRenderTarget(null);T3.bek();T3.on=true;T3.sg=i>=n;draw3();T3.e();T3.on=T3.sg=false;await new Promise(r=>setTimeout(r,0))}renderer.info.autoReset=true;const S=T3.s;let t=0;for(const k in S){for(let j=0;j<4;j++)S[k][j]/=/^sahne/.test(k)?n:n*2;t+=S[k][0]}return'toplam '+t.toFixed(1)+' | '+Object.entries(S).map(([k,v])=>k+' '+v[0].toFixed(2)+(v[2]>2?' (işlemci '+v[1].toFixed(2)+', '+Math.round(v[2])+' çizim, '+Math.round(v[3]/1e3)+'k üçgen)':'')).join(' · ')}
/* hedef: ekran (null) ya da fotoğraf modunun tuvali */
function postRender(dt,hedef=null){postSize();const R=renderer,P=POST,L=P.lv,F=P.M.fin.uniforms,ac=R.autoClear,l=KAD();let son;
  // güneşin ekrandaki yeri
  camera.getWorldDirection(_pf);const fw=_pf.dot(SUN);_pv.copy(SUN).multiplyScalar(2000).add(camera.position).project(camera);const sx=_pv.x*.5+.5,sy=_pv.y*.5+.5,on=fw>.05?clamp(1-Math.max(Math.abs(_pv.x),Math.abs(_pv.y))*.82+.25,0,1):0;F.uSunP.value.set(sx,sy,0);F.uGl.value=on*P.glare;
  if(GFX.mrt){P.kare=(P.kare+1)%1024;const kr=P.uKare.value=P.kare%64,vol=l<3;OU3.uSis.value.w=kr;OU3.uSis.value.z=vol?900:0;
    camera.updateMatrixWorld();_vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);if(P.ilk>1)OU3.uOnce.value.copy(_vp);_iv.copy(_vp).invert();P.uRe.value.multiplyMatrices(OU3.uOnce.value,_iv);{let m=0;for(const[x,y]of[[-.8,-.7],[.8,-.7],[0,.3],[.9,.6]])for(const z of[.93,.995]){_v5.set(x,y,z,1).applyMatrix4(P.uRe.value);m=Math.max(m,Math.hypot(_v5.x/_v5.w-x,_v5.y/_v5.w-y)*.5)}P.hiz=m}
    const N=P.iw<P.w*.9?16:8,k=P.kare%N+1,J=P.uJ.value.set(halt(k,2)-.5,halt(k,3)-.5),E=camera.projectionMatrix.elements,e8=E[8],e9=E[9];E[8]-=2*J.x/P.iw;E[9]-=2*J.y/P.ih;camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.layers.disable(2);R.setRenderTarget(P.rt);if(T3.sg)for(const q of SGL.L)q.shadow.needsUpdate=false;T3.b(T3.sg?'sahne (gölge haritası yok)':'sahne');R.render(scene,camera);E[8]=e8;E[9]=e9;camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    P.uProj.value.set(1/E[0],1/E[5],camera.near,camera.far);P.uPrjO.value.set(E[8],E[9],0,0);P.uFull.value.set(P.iw,P.ih);P.uOut.value.set(P.w,P.h);P.uCamW.value.copy(camera.matrixWorld);
    const D=P.dt,C=P.rt.textures[0],V=P.rt.textures[1],M=P.M;for(const q of['ao','ssr','vol','bir'])M[q].uniforms.tDepth.value=D;fsBas();
    const ao=l<3,ss=l<2&&(WFX.wet>.05),A=M.bir.uniforms.uAmt.value,gs=OU3.uSgT.value.w;
    if(ao){T3.b('köşe gölgesi');pas('ao',P.aoA);pas('aoB',P.aoB,{tD:P.aoA.texture},P.aoA)}
    if(ss){T3.b('ekran yansıması');M.ssr.uniforms.uUp.value.set(0,1,0).transformDirection(camera.matrixWorldInverse);pas('ssr',P.ssA,{tScene:C});pas('ssrB',P.ssB,{tD:P.ssA.texture},P.ssA)}
    if(vol){T3.b('hacimsel hava');const u=M.vol.uniforms;u.tN.value=SKY.noise;u.uG.value=P.huz;u.uOb.value=clamp(WFX.fog*1+.12*WFX.rain+.1*WFX.storm,0,1);u.uRz.value.set(-SKY.wind.x*.00045,-SKY.wind.y*.00045);pas('vol',P.voA)}
    T3.b('birleştirme');P.uLv.value.copy(SUN).transformDirection(camera.matrixWorldInverse);A.set(ao?P.ao:0,gs>.05&&l<3?P.temas*gs:0,ss?1:0,vol?1:0);{const u={tScene:C,tV:V,tAO:P.aoB.texture,tSsr:P.ssB.texture,tVol:P.voA.texture};P.bi=1-P.bi;pas('bir',P.br[P.bi],u);if(P.hzN){P.hzN=false;pas('bir',P.br[1-P.bi])}}const Rk=P.br[P.bi].textures[0],Hz=P.br[P.bi].textures[1];
    T3.b('zamansal yumuşatma');const a=P.h2[P.hi],b=P.h2[1-P.hi];P.hi=1-P.hi;pas('taa',b,{tC:Rk,tHz:Hz,tHzP:P.br[1-P.bi].textures[1],tH:a.texture,uIlk:P.ilk>0?1:0});son=b;
    // alan derinliği ve hareket bulanıklığı
    P.dof+=(P.dofT-P.dof)*Math.min(1,dt*2.5);const df=P.dof>.01&&l<2,mv=MBLUR&&!still&&l<3&&P.ilk<=0&&!(rp&&rp.e)&&P.hiz>.0011;if(df){T3.b('alan derinliği');M.dof.uniforms.uDf.value.set(P.dofF,P.dof,P.dofU||4,P.h*.0062);pas('dof',P.dfA,{tC:b.texture,tHz:Hz})}
    if(df||mv){T3.b('hareket bulanıklığı');pas('mb',P.mb,{tC:b.texture,tHz:Hz,tDf:P.dfA.texture,uDfA:df?1:0,uMb:mv?Math.min(1,(1/150)/Math.max(dt,.004)):0,uMax:P.h*.018});son=P.mb}
    if(P.ilk>0)P.ilk--;OU3.uOnce.value.copy(_vp);
    {const p0=P.pz[P.pi],p1=P.pz[1-P.pi];P.pi=1-P.pi;M.poz.uniforms.uK.value.set(halt(k,2),halt(k,3));pas('poz',p1,{tC:b.texture,tO:p0.texture,uHz:P.kare<4||P.ilk>0?1:1-Math.exp(-dt*1.4)});F.tPz.value=p1.texture}
    F.uKes.value=P.keskin}
  else{T3.b('sahne');R.setRenderTarget(P.rt);R.render(scene,camera);fsBas();son=P.rt;P.blur+=(P.blurT-P.blur)*Math.min(1,dt*4);F.uBlur.value=P.q>=1&&l<2&&MBLUR?P.blur:0;P.uOut.value.set(P.w,P.h)}
  T3.b('ışıma');P.M.pre.uniforms.uThr.value=P.thr/Math.max(.2,P.exp);pas('pre',L[0],{tD:son.texture},son);for(let i=1;i<L.length;i++)pas('down',L[i],{tD:L[i-1].texture},L[i-1]);for(let i=L.length-1;i>0;i--){P.M.up.uniforms.uK.value=i===L.length-1?1.25:1;pas('up',L[i-1],{tD:L[i].texture},L[i])}
  F.tS.value=son.texture;F.tB.value=L[0].texture;F.uExp.value=P.exp;F.uBloom.value=P.bloom;F.uT.value=time;F.uVig.value=P.vig;F.uGrain.value=P.grain*(GFX.mrt?1:.6)*(1-.3*P.night);F.uSat.value=P.sat;F.uCon.value=P.con;F.uWarm.value=P.warm;F.uGece.value=P.night;F.uGoz.value=P.goz;F.uWb.value.copy(P.wb);F.uAsp.value=P.w/P.h;
  T3.b('film');fsq(P.M.fin,hedef);
  // yazılar, oklar, hedef ışınları: işlenmiş görüntünün üstüne, tam çözünürlükte. Sahnenin derinliğine bakılır: binanın arkasında kalan yazı görünmez
  if(GFX.mrt){T3.b('yazılar');OU3.tUiD.value=P.dt;OU3.uUiJ.value.copy(P.uJ.value);OU3.uUiD.value.set(1/P.w,1/P.h,camera.far,1);R.setRenderTarget(hedef);R.clearDepth();const m=camera.layers.mask;camera.layers.set(2);R.render(scene,camera);camera.layers.mask=m;OU3.uUiD.value.w=0;OU3.tUiD.value=null}
  fsSon();R.setRenderTarget(null);R.autoClear=ac;T3.e()}
/* arayüz nesnesi: bilgisayarda film işlemesinden sonra çizilir (bulanıklaşmaz, rengi değişmez) */
function uiYap(o){o.traverse(c=>{c.layers.set(GFX.mrt?2:1);for(const m of[].concat(c.material||[]))if(!m.userData.ui){m.userData.ui=1;m.needsUpdate=true}});return o}
/* hava parçacıkları: yazılarla aynı son geçişte, tam çözünürlükte */
const uiYap3=m=>{m.layers.set(GFX.mrt?2:1);m.material.userData.ui=1;return m},uiOlcek=()=>SPRAY.mat.uniforms.uScale.value*(GFX.mrt&&POST.ih?POST.h/POST.ih:1);
