// Tek malzeme, 38 yüzey türü. Çini, halı, şebeke, taş ve döşeme dokuları Doğancan'ın kendi fotoğraflarından (doku/atlas.jpg); kurşun, kiremit, ahşap, cam, su gölgelendiricide çizilir.
const ORT = [[157, 156, 145], [158, 164, 167], [126, 135, 132], [187, 191, 187], [168, 169, 160], [136, 140, 132], [90, 79, 76], [71, 58, 39], [78, 67, 46], [131, 128, 123], [164, 158, 140], [187, 187, 182], [153, 151, 165], [132, 123, 98], [35, 44, 26], [77, 96, 42], [125, 114, 100], [40, 34, 28], [82, 44, 47], [185, 178, 163]];
const KOD = /* glsl */`
uniform sampler2D uAt; uniform vec3 uOrt[20]; uniform float uT; uniform vec4 uKay; uniform float uIc;
flat varying float vM; varying vec3 vC2; varying vec2 vU; varying vec3 vPs;
float gRg, gMt, gHb; vec3 gEm;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float gn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return gn(p)*.55+gn(p*2.13+7.)*.3+gn(p*4.7+3.)*.15; }
vec3 atl(float k, vec2 u, vec2 dx, vec2 dy){ vec2 t=1.-abs(mod(u,2.)-1.); float e=clamp(1.1*max(max(abs(dx.x),abs(dx.y)),max(abs(dy.x),abs(dy.y))),0.,.45); t=clamp(t,e,1.-e); vec2 c=vec2(mod(k,4.),floor(k/4.)); vec2 q=(c+mix(vec2(.006),vec2(.994),vec2(t.x,1.-t.y)))/vec2(4.,5.); float m=8.; dx=clamp(dx,-m*.02,m*.02); dy=clamp(dy,-m*.02,m*.02); return textureGrad(uAt,q,dx/vec2(4.,5.),dy/vec2(4.,5.)).rgb; }
// ayrıntı dokusu: fotoğraf / ortalama rengi → köşe rengiyle çarpılır
vec3 detG(float k, vec2 u, vec2 dx, vec2 dy){ vec3 t=atl(k,u,dx,dy); vec3 o=uOrt[int(k)]/255.; return mix(pow(t,vec3(2.2))/pow(o,vec3(2.2)),vec3(1.),smoothstep(.10,.32,max(length(dx),length(dy)))); }
vec3 det(float k, vec2 u){ return detG(k,u,dFdx(u),dFdy(u)); }
// fotoğraf aynalanmadan döşenir: her karo rastgele kaydırılır, kenarları komşusuna geçirilir (taş sıraları yatay kalır)
vec3 karo(float k, vec2 u, float r, vec2 fy, vec2 dx, vec2 dy){ float x=u.x/.8+h21(vec2(r,5.))*9., i=floor(x), f=x-i; vec3 a=vec3(0.); float w=smoothstep(.02,.23,f); 
  for(int n=0;n<2;n++){ float g=n==0?w:1.-w; if(g<=0.) continue; vec2 t=vec2((f+float(n))*.8,fy.x); a+=g*detG(k,clamp(t,0.,1.),dx,dy); } return a; }
vec3 det2(float k, vec2 u){ vec2 dx=dFdx(u), dy=dFdy(u); float y=u.y/.8, r=floor(y), f=y-r, w=smoothstep(.02,.23,f); vec3 a=karo(k,u,r,vec2(f*.8,0.),dx,dy); if(w<1.) a=mix(karo(k,u,r-1.,vec2((f+1.)*.8,0.),dx,dy),a,w); return a; }
vec3 foto(float k, vec2 u){ return pow(atl(k,u,dFdx(u),dFdy(u)),vec3(2.2)); }
float cz(float x, float w, float f){ float d=abs(fract(x-.5)-.5); return (1.-smoothstep(w,w+f*1.4+.004,d))*clamp(1.-f*2.6,0.,1.); }
vec3 yuzey(vec3 b, vec2 u, float fm){
  int m=int(vM+.5); vec2 f=fwidth(u); float ff=max(f.x,f.y); gRg=.88; gMt=0.; gHb=0.; gEm=vec3(0.);
  if(m==0){ float n=fb(u*.55)*.5+fb(u*2.3)*.5; b*=.93+.13*n; b*=1.-.10*smoothstep(.55,.95,fb(vec2(u.x*1.6,u.y*.18)+4.)); gRg=.95; }
  else if(m==1){ vec3 d=det2(10.,u/vec2(3.6,5.4)); b*=mix(vec3(1.),d,.95); float w=cz(u.y/.42,.018,f.y/.42); b*=1.-.16*w; b*=.92+.16*fb(u*.3); gHb=dot(d,vec3(.33)); }
  else if(m==2){ vec3 d=det2(9.,u/vec2(3.4,3.1)); b*=d; float r=fract(u.y/.44); b=mix(b,b*vec3(1.06,.80,.70),smoothstep(.0,.06,.40-r)*.75*clamp(1.-f.y*2.,0.,1.)); gHb=dot(d,vec3(.33)); }
  else if(m==13){ vec3 d=det2(9.,u/vec2(2.4,2.1)); b*=mix(vec3(1.),d,.95)*(.85+.3*fb(u*.4)); gHb=dot(d,vec3(.33)); }
  else if(m==3){ float x=u.x/.78, a=cz(x,.03,f.x/.78), k=floor(x+.5); float y=(u.y+h21(vec2(k,3.))*1.6)/1.9, c=cz(y,.012,f.y/1.9); float v=h21(vec2(k,floor(y+.5))); b*=.86+.22*v+.18*(fb(u*.8)-.5); b*=1.-.34*a-.22*c; b+=.05*smoothstep(.04,.0,abs(fract(x)-.44))*clamp(1.-f.x*3.,0.,1.); gRg=.58; gMt=.22; }
  else if(m==4){ vec3 d=det(19.,u/2.1); b*=mix(vec3(1.),d,.34); b*=.95+.09*fb(u*.5); gRg=.42; }
  else if(m==5){ vec3 d=det2(12.,u/5.2); b*=d; gRg=.38; gHb=dot(d,vec3(.33))*.4; }
  else if(m==6){ vec3 d=det2(11.,u/vec2(4.4,5.0)); b*=d*(.9+.2*fb(u*.25)); gHb=dot(d,vec3(.33)); }
  else if(m==7){ vec3 d=det2(13.,u/2.4); b*=mix(vec3(1.),d,.85)*(.88+.24*fb(u*.3)); gHb=dot(d,vec3(.33)); gRg=.7; }
  else if(m==8){ vec3 d=det(15.,u/4.2); b*=mix(1.,clamp(dot(d,vec3(.3,.5,.2)),.62,1.5),.8)*(.78+.42*fb(u*.09))*(.94+.12*gn(u*7.)); b*=mix(1.,.95+.1*step(.5,fract(u.x/3.)),.5); }
  else if(m==9){ gMt=1.; gRg=.28; b*=.9+.2*gn(u*3.); }
  else if(m==10){ float x=u.x/.24, a=cz(x,.03,f.x/.24); b*=.84+.28*h21(vec2(floor(x+.5),1.))*clamp(1.-f.x*2.,0.,1.)+.12*gn(vec2(u.x*9.,u.y*.8)); b*=1.-.4*a; gRg=.72; }
  else if(m==11){ vec2 g=abs(fract(u-.5)-.5); float e=min(g.x-.06,(g.y-.045)*1.0), a=1.-smoothstep(0.,max(f.x,f.y)+.01,e); float v=h21(floor(u)); vec3 cam=mix(vec3(.018,.024,.032),vec3(.05,.062,.075),v); b=mix(cam,b,a); gRg=mix(.12,.8,a); }
  else if(m==12){ float w=gn(u*1.7+uT*.35)+gn(u*3.1-uT*.5)*.5; b*=.85+.2*w; gRg=.05; gHb=w*.25; }
  else if(m==14){ float x=u.x/.21, y=u.y/.36, c=abs(fract(x)-.5)*2., k=h21(vec2(floor(x),floor(y+.5*step(.5,fract(x*.5))))); float z=clamp(1.-ff*2.2,0.,1.); b*=mix(.86,.62+.42*sqrt(max(0.,1.-c*c)),z)*mix(1.,.84+.32*k,z)*(.86+.26*fb(u*.5)); b*=1.-.3*cz(y,.05,f.y/.36); gRg=.9; gHb=(1.-c)*z*.6; }
  else if(m==15){ vec2 q=u/.42; float a=max(cz(q.x,.05,f.x/.42),cz(q.y,.05,f.y/.42)); b=mix(b,vec3(.62,.44,.14),a*.8); b*=.9+.2*h21(floor(q+.5)); gRg=.7; }
  else if(m==16||m==34){ vec3 d=det(14.,vec2(u.x/2.3,u.y/.9)+gn(u*3.)*.2); b*=mix(vec3(1.),d,.85); if(m==34){ float s=gn(u*5.)*gn(u*11.+3.); vec3 r=mix(vec3(.62,.05,.10),vec3(.80,.32,.42),h21(floor(u*3.))); b=mix(b,r,smoothstep(.22,.34,s)); } gHb=d.g*.6; gRg=.95; }
  else if(m==17){ b*=.7+.6*fb(u*1.9); gRg=1.; }
  else if(m==18){ b*=foto(0.,u/vec2(2.3,.95))*1.75; gRg=.22; }
  else if(m==19){ b*=foto(1.,u/vec2(1.2,.24))*1.55; gRg=.22; }
  else if(m==20){ vec3 t=foto(2.,u/vec2(1.1,1.7)); b*=mix(vec3(dot(t,vec3(.33))),t,1.8)*2.6; gRg=.25; }
  else if(m==21){ b*=foto(3.,u/vec2(2.0,1.3))*1.35; gRg=.22; }
  else if(m==22){ b*=foto(4.,u/vec2(1.5,1.6))*1.5; gRg=.22; }
  else if(m==23){ b*=foto(5.,u/vec2(1.0,1.2))*2.0; gRg=.22; }
  else if(m==24){ b*=foto(6.,u)*2.6; gRg=1.; }
  else if(m==25){ vec3 t=foto(7.,u); b*=t*2.1; float s=smoothstep(.06,.22,dot(t,vec3(.4))); gMt=s*.8; gRg=mix(.7,.35,s); }
  else if(m==26){ b*=foto(8.,vec2(mix(.04,.97,u.x),mix(.26,.94,u.y)))*2.2; gRg=.5; }
  else if(m==27){ b*=foto(16.,u)*2.4; gRg=.4; }
  else if(m==28){ b*=foto(17.,u)*2.6; gRg=.5; }
  else if(m==29){ float k=.6+.4*cos(u.x*22.); b*=foto(18.,vec2(.55+.4*abs(fract(u.x*.6)-.5),u.y*.5))*3.4*k; gRg=.8; }
  else if(m==30){ vec2 q=vec2(fract(u.x)-.5,u.y); float r=length((q-vec2(0.,.60))/vec2(.24,.22)), w=.24-.10*smoothstep(.2,.45,q.y)+.08*smoothstep(.0,.12,.2-q.y); if(ff<.35&&(r<1.||(abs(q.x)<w&&q.y>.10&&q.y<.60))) discard; gRg=.5; }
  else if(m==31){ vec2 q=u; float a=abs(fract(q.x+q.y)-.5), c=abs(fract(q.x-q.y)-.5); b=mix(b,vec3(.016,.02,.024),smoothstep(.10,.13+ff*.6,min(a,c))*clamp(1.-ff*1.2,.35,1.)); gRg=.8; }
  else if(m==33){ gEm=b*1.0; b*=.3; }
  else if(m==35){ b*=.90+.14*gn(u*14.)*clamp(1.-ff*4.,0.,1.)+.12*fb(u*.35); gRg=.95; }
  else if(m==36){ float y=u.y/.075, r=floor(y+.5), x=u.x/.27+.5*mod(r,2.); float a=max(cz(y,.07,f.y/.075),cz(x,.025,f.x/.27)); b*=.82+.32*h21(vec2(floor(x+.5),r))*clamp(1.-f.y*6.,0.,1.); b=mix(b,vec3(.55,.48,.40),a*.7); b*=.86+.26*fb(u*.7); gRg=.92; }
  else if(m==37){ gMt=.6; gRg=.5; }
  else if(m==38){ vec2 q=u/vec2(.62,.537), s=vec2(1.,1.732); vec2 A=mod(q,s)-s*.5, B=mod(q+s*.5,s)-s*.5; vec2 g=dot(A,A)<dot(B,B)?A:B; vec2 id=q-g; g=abs(g); float d=max(g.x,dot(g,vec2(.5,.866))), e=smoothstep(.455-ff*.8,.475+ff*.4,d); b*=.72+.5*h21(floor(id*3.+.5)); b*=.85+.3*fb(u*4.); b=mix(b,vec3(.10,.08,.07),e*.8); gRg=.6; }
  else if(m==39){ vec2 q=u/.62; vec2 g=fract(q)-.5; float a=atan(g.y,g.x), r=length(g); float p=smoothstep(.03,.0,abs(r-.26-.07*cos(a*4.))-.012)+smoothstep(.02,.0,abs(r-.12-.04*cos(a*6.))-.008)+smoothstep(.02,.0,abs(abs(g.x+g.y)-.5+.09*sin(q.x*6.28))-.006); p=clamp(p,0.,1.)*clamp(1.-ff*3.,0.,1.); b=mix(b,mix(vec3(.72,.50,.16),vec3(.30,.12,.09),step(.33,r)*.5),p*.85); gRg=.7; gMt=p*.3; }
  else if(m==40){ vec2 q=u/.34; float s=sin(q.x*6.28)*sin(q.y*6.28), r=gn(u*30.); b*=.72+.4*smoothstep(-.1,.3,s)+.12*r; b=mix(b,vec3(.70,.50,.20),smoothstep(.62,.8,s)*.55*clamp(1.-ff*2.,0.,1.)); gRg=.95; }
  else if(m==41){ vec2 q=u/.5; float c=mod(floor(q.x)+floor(q.y),2.); vec2 w=c>.5?q.yx:q; float k=w.x*5.; b*=.74+.4*h21(vec2(floor(k),floor(w.y)+c*7.)); b*=1.-.35*cz(k,.03,ff*10.); gRg=.32; }
  else if(m==42){ vec2 q=u/17.+.35*vec2(gn(u/90.),gn(u/90.+5.)), i=floor(q), f=fract(q); float h=h21(i), z=clamp(1.3-ff*.16,0.,1.), g=smoothstep(.56,.66,fb(u/230.)); vec2 e=abs(f-.5); float r=1.-smoothstep(.36,.42,max(e.x*(.8+.5*h),e.y)); vec3 dam=mix(mix(vec3(.42,.17,.09),vec3(.50,.23,.13),h21(i+3.)),vec3(.40,.38,.35)*(.7+.6*h21(i+9.)),step(.6,h)); dam*=.85+.3*step(f.x,.5); vec3 c=mix(vec3(.17,.165,.16),dam,r); c=mix(vec3(.33,.215,.155),c,z); b=mix(c,vec3(.085,.135,.045)*(.7+.6*fb(u/22.)),g); gRg=.95; }
  if(uKay.a>0.) b=mix(vec3(dot(b,vec3(.3,.5,.2))),uKay.rgb,.55)*mix(1.,.6+.9*dot(b,vec3(.33)),.6);
  return b;
}`;
export function malzemeKur(THREE, atlas, TEL) {
  const ort = ORT.map((c) => new THREE.Vector3(...c)), ortak = { uAt: { value: atlas }, uOrt: { value: ort }, uT: { value: 0 }, uIc: { value: 0 } };
  const yap = (kay) => {
    const m = new THREE.MeshStandardMaterial({ side: THREE.FrontSide }); m.shadowSide = THREE.DoubleSide; const U = { ...ortak, uKay: { value: new THREE.Vector4(...(kay || [0, 0, 0, 0])) } };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC; attribute vec2 aU; flat varying float vM; varying vec3 vC2; varying vec2 vU; varying vec3 vPs;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aC.a; vC2=pow(aC.rgb/255.,vec3(2.2)); vU=aU; vPs=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + KOD).replace('#include <color_fragment>', 'diffuseColor.rgb=yuzey(vC2,vU,0.);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRg;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gMt;')
        .replace('#include <normal_fragment_maps>', TEL ? '' : 'if(gHb>0.&&vViewPosition.z<38.){ vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition); float hx=dFdx(gHb), hy=dFdy(gHb); vec3 r1=cross(dy,normal), r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2)*.030; normal=normalize(abs(dt)*normal-gr); }')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gEm;');
    };
    m.customProgramCacheKey = () => 'topkapi' + (TEL ? 't' : 'm'); m.envMapIntensity = 1; return m;
  };
  return { ana: yap(), kaynak: [yap([0.12, 0.38, 0.85, 1]), yap([0.92, 0.70, 0.12, 1]), yap([0.90, 0.36, 0.12, 1])], ortak };
}
