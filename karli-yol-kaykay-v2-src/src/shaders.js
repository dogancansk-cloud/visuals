// Shaders of the far land, the roadside objects and the skater
import { COMMON, SKY, DRIFT } from './glsl.js';
export const farVS =
  COMMON +
  `
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const farFS =
  COMMON +
  SKY +
  `
uniform sampler2D uRock,uPhoto; uniform vec4 uPC,uPQ; // photo cam pos+yaw ; hy f roll yLimit
uniform vec4 uPC2; uniform int uScene; varying vec3 vW,vP,vN; varying float vLap;
vec3 R(vec2 p){return texture(uRock,p).rgb;}
#ifdef IZ
varying float vSv;
// Iceland: no photograph on the land - the terrain model lit by the low sun, snow everywhere but on the steep and wind-scoured rock
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(vW-uCam), slope=1.-n.y; gSun=vSv; vec3 V=normalize(uCam-vW); gBack=mix(backlit(V),1.,smoothstep(.10,.30,slope));   // steep faces are lit or not as the model says; flat snow is rippled
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2), fine=fbm(P.xz*.041+.6);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05);
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx));
  float bare=smoothstep(.055,.19,slope+.13*(mid-.5)-vLap*.02)*smoothstep(.34,.66,min(r1.r,mix(1.,r2.r,.6))*-.9+1.+.35*(big-.5));   // rock shows from about 20 degrees of slope, and on scoured ridges
  bare=max(bare,smoothstep(.56,.70,mid*.6+fine*.4)*smoothstep(.03,.10,slope)*.55);                 // stones and tussocks showing through
  float near=smoothstep(2600.,300.,real); vec3 nn=normalize(n+vec3(r2.g-.5,0.,r1.g-.5)*.9*near+vec3(mid-.5,0.,big-.5)*.25);   // wind-carved relief the model is too coarse for
  vec3 snow=domeLight(nn,.82+.18*r1.b)*(.94+.12*big), rock=mix(vec3(.105,.11,.125),vec3(.15,.125,.10),smoothstep(.35,.7,big))*(.55+.9*r2.r)*domeLight(n,.8);   // grey basalt, and the ochre of old lava and withered grass
  vec3 c=mix(snow,rock,bare*.92);
  float glint=pow(max(dot(reflect(-V,nn),uSun),0.),70.); c+=uSunC*gSun*glint*.16*(1.-bare);                   // snow glints towards the sun: a narrow path under it
  gl_FragColor=vec4(atmos(c,vW,real),1.); }
#else
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(P-vec3(0.)); float slope=1.-n.y;
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05); 
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx)); vec3 rt=R(P.xz/56.);
  float cliff=smoothstep(.13,.30,slope+.16*(mid-.5)+vLap*.012); 
  float rk=min(r1.r,mix(1.,r2.r,.6)); float t=1.;
  t=mix(t,rk,cliff*smoothstep(.26,.50,big*.45+mid*.55+cliff*.16));
  float tuft=smoothstep(.035,.13,slope)*(1.-cliff)*smoothstep(.34,.60,mid); t=min(t,mix(1.,mix(r1.g,r2.g,.5),tuft));
  t=min(t,mix(1.,mix(r1.g,r2.g,.35),smoothstep(.42,.66,mid+.2*(big-.5))*.9)); float low=smoothstep(120.,18.,P.y)*smoothstep(.36,.60,mid+.35*(big-.5)); t=min(t,mix(1.,rt.b,low*.95));
  float light=sat(dot(n,uSun)*.62+.38); float alt=smoothstep(uCl.w*.25,uCl.w,P.y); 
  vec3 snow=mix(uShade,uLit,sat(alt*.72+(light-.55)*1.25+(big-.5)*.35)); snow*=.93+.13*light;
  vec3 rock=mix(vec3(.27,.30,.34),vec3(.42,.43,.46),mid); vec3 c=mix(rock,snow,smoothstep(.36,.95,t));
  // the video frame itself, projected from the place it was filmed
  vec3 q=P-uPC.xyz; float cy=cos(uPC.w),sy=sin(uPC.w); float fw=-(q.z*cy)+q.x*sy, rt_=q.x*cy+q.z*sy; 
  if(fw>200.){ float X=rt_/fw*uPQ.y, Y=q.y/fw*uPQ.y; float px=1080.+X, py=uPQ.x-Y-uPQ.z*X; vec2 uv=vec2(px/2160.,py/2048.);
    float yv=smoothstep(uPQ.w,uPQ.w-.16,uv.y), rg=smoothstep(300.,620.,fw)*(uScene==0?smoothstep(2300.,1700.,fw):1.);
    vec2 cu=clamp(uv,vec2(.10,.04),vec2(.90,uPQ.w-.05)); float outX=max(max(-uv.x,uv.x-1.),0.); float ty=exp(-outX*(uScene==2?.55:1.6))*yv*rg;
    vec3 av=textureLod(uPhoto,vec2(mix(cu.x,.5,.5),cu.y),8.).rgb; float la=dot(av,vec3(.33)), lc=dot(mix(rock,snow,.86),vec3(.33)); c*=mix(1.,clamp(la/lc,.72,1.18),ty*.8);
    float e=(N2(P.xz*.0016+P.y*.003).r-.5)*.30; float w=smoothstep(.0,.20,uv.x+e*.6*step(uv.x,.5))*smoothstep(1.,.80,uv.x+e*.6*step(.5,uv.x))*yv*smoothstep(.0,.03,uv.y)*rg; if(uv.x<=0.||uv.x>=1.||uv.y<=0.) w=0.;
    c=mix(c,texture(uPhoto,clamp(uv,.002,.998)).rgb,w); }
  vec3 dir=normalize(vW-uCam); vec3 col=atmos(c,vW,real*.8);
  if(uAtm.w>0.){ float el=asin(dir.y); float hide=smoothstep(1500.,2700.,real)*smoothstep(.030,.075,el+(fbm(vec2(atan(dir.x,-dir.z)*2.,el*5.))-.5)*.04); col=mix(col,skyCol(dir),sat(hide)*uAtm.w); }
  gl_FragColor=vec4(OUT(col),1.); }
#endif
`;
export const shellVS =
  COMMON +
  `attribute vec2 aSD; uniform float uH; varying vec2 vSD; varying vec3 vW; varying float vE; void main(){ vSD=aSD; vec3 p=position; p.y+=uH; p=warpP(p); vW=p; vE=smoothstep(17.,9.,abs(aSD.y)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const shellFS =
  COMMON +
  DRIFT +
  `varying vec2 vSD; varying vec3 vW; varying float vE; uniform float uH; void main(){ float D=length(vW-uCam); float g=abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),(vW-uCam)/D)); // seen edge-on a layer would show as a line
 float a=drift(vSD+vec2(uH*3.,uH*7.),uH)*uAtm.z*vE*exp(-uH*5.2)*.42*smoothstep(1.5,7.,D)*smoothstep(190.,90.,D)*smoothstep(.003,.030,g);
#ifdef LIT
 a*=.62;
#endif

#ifdef LIT
 float mu=dot((vW-uCam)/D,uSun), ph=.4816/pow(1.5184-1.44*mu,1.5); vec3 c=uSkyC*1.5+uSunC*uSunK*(.06+min(ph,5.)*.05); gl_FragColor=vec4(atmos(c,vW,D),a*1.25);
#else
 vec3 c=uNearSnow*1.12+.03; gl_FragColor=vec4(OUT(atmos(c,vW,D)),a);
#endif
 }`;
export const skVS =
  'precision highp isampler2DArray;' +
  COMMON +
  `
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[12]; uniform vec2 uWk[12]; uniform vec2 uFl; uniform int uNG,uFF; uniform float uDS; uniform vec4 uCa[12],uCb[12];
out vec2 vUv; out vec3 vN,vW,vL; out vec2 vSG; flat out float vM;
vec3 octD(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v); }
vec3 qr(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vUv=uv; vL=position; vM=aMat; int id=gl_VertexID; ivec2 c=ivec2(id&1023,id>>10); vec4 r0=vec4(0.),r1=vec4(0.),r2=vec4(0.),q=vec4(0.),qa=vec4(0.);
 for(int i=0;i<4;i++){ float w=aSW[i]; if(w<=0.) continue; int b=int(aSI[i]+.5); r0+=texelFetch(tB,ivec2(b,0),0)*w; r1+=texelFetch(tB,ivec2(b,1),0)*w; r2+=texelFetch(tB,ivec2(b,2),0)*w; vec4 k=texelFetch(tB,ivec2(b,3),0); if(i==0) qa=k; q+=k*w*(dot(k,qa)<0.?-1.:1.); } q=normalize(q);
 vec4 p=vec4(position,1.); vec3 P=vec3(dot(r0,p),dot(r1,p),dot(r2,p)); vec3 d=vec3(0.),n=vec3(0.); vec2 sg=vec2(0.); float open=0.;
 float up=vM==2.?0.:max(smoothstep(92.,120.,position.y),smoothstep(22.,32.,abs(position.x)));   // chest, sleeves and head run ahead of hips and legs
 for(int i=0;i<12;i++){ if(uWk[i]==vec2(0.)) break; float w=mix(uWk[i].x,uWk[i].y,up); vec2 s=texelFetch(tS,ivec3(c,uK[i]),0).rg*w; if(uK[i]<uFF) sg+=s; else open+=s.x; if(id<uNG){ ivec4 t=texelFetch(tD,ivec3(c,uK[i]),0); d+=vec3(t.xyz)*uDS*w; n+=octD(vec2(float((t.w&255)-128),float(((t.w>>8)&255)-128))/127.)*w; } }
 if(id<uNG){ d+=vec3(texelFetch(tF,ivec3(c,0),0).xyz)*(uFl.x/60.)+vec3(texelFetch(tF,ivec3(c,1),0).xyz)*(uFl.y/60.); n=normalize(n)+vec3(texelFetch(tF,ivec3(c,2),0).xyz)*(uFl.x/90.)+vec3(texelFetch(tF,ivec3(c,3),0).xyz)*(uFl.y/90.); } else {
  n=normal; if(aMat>4.5&&aMat<5.5&&position.y<55.) d-=n*3.4*(1.-smoothstep(.02,.14,sg.x+sg.y+open)); } // socks: whatever the trousers cover draws in, or it would show through between two poses
 P+=qr(q,d); n=qr(q,n);
 // tumbling, up and down change all the time: how open a point is comes with the shape and from where his limbs are now, what it sees there - sky, or the ground darkened by himself - follows from where it faces
 if(open>0.){ vec3 u=normalize(n),x=P*.01; float y=.5+.5*u.y;
  if(aMat<6.5) for(int i=0;i<11;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,e=a+b*clamp(dot(x-a,b)/dot(b,b),0.,1.)-x; float l=dot(e,e); open*=max(.02,1.-1.2*max(0.,dot(e,u))*inversesqrt(l)*min(1.,uCa[i].w*uCa[i].w/l)); }
  sg+=min(open*1.5,1.)*vec2(y,(1.-y)*mix(.22,1.,smoothstep(0.,70.,P.y))); }
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const skFS =
  COMMON +
  `in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC; uniform sampler2D aA,aN,bA,bN; uniform vec3 uGc; uniform float uSnowy,uAir; uniform vec4 uTint;
void main(){
 // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
 float zv=1./gl_FragCoord.w, push=vM<2.5?(gl_FrontFacing?0.:.055)+(1.-smoothstep(.02,.20,vSG.x+vSG.y))*.022:0.; gl_FragDepth=gl_FragCoord.z+.12*(1./zv-1./(zv+push));
 vec3 n=normalize(vN); float bk=gl_FrontFacing?1.:-1.; n*=bk; bool A=vM<2.5; vec3 al=lin(A?texture(aA,vUv).rgb:texture(bA,vUv).rgb), nm=A?texture(aN,vUv).rgb:texture(bN,vUv).rgb; float ro=nm.b; al*=vM<1.5?vec3(1.0,.70,.70):(vM<2.5?vec3(1.32,1.34,1.38):(vM>3.5&&vM<4.5?vec3(1.35):(vM>5.5&&vM<6.5?vec3(1.15):vec3(1.)))); if(uTint.a>0.&&vM<1.5) al=mix(al,uTint.rgb*al.r,uTint.a); vec2 m=(nm.rg*2.-1.)*(A?1.15:1.); vec3 ng=n;
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 du1=dFdx(vUv),du2=dFdy(vUv); vec3 p2=cross(dp2,n),p1=cross(n,dp1); vec3 T=p2*du1.x+p1*du2.x,B=p2*du1.y+p1*du2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); n=normalize(T*iv*m.x-B*iv*m.y+n*sqrt(max(.05,1.-dot(m,m))));
 vec3 V=normalize(uCam-vW); if(dot(n,V)<.02) n=normalize(n+V*(.02-dot(n,V)));
 float S=vSG.x,G=vSG.y; { float t=S+G, k=vM>5.5?min(1.6,1.25+.0*t):pow(t,.55)*1.02; S*=k; G*=k; if(vM>5.5){ S=S*1.2+.04; G=G*1.25+.07; } if(vM>8.5) G+=.05; } if(bk<0.){ bool leg=vM>1.5&&vM<2.5; S*=leg?.45:.30; G*=leg?.80:.45; } float occ=sat(1.-S-G);
 // light: overcast dome + snow bounce, both already traced per vertex for this pose; the normal map only redistributes it
 vec3 sky=lin(mix(uSkyLow,uSkyTop,.45)), gr=uGc;
#ifdef LIT
 sky=uSkyC*1.55;
#endif
 float up=n.y-ng.y; float s=S*max(.0,1.+up*1.05), g=G*max(.0,1.-up*.95); float key=pow(sat(dot(n,normalize(uSun+vec3(-.55,-.15,.25)))*.66+.34),2.);
#ifdef LIT
 // the sun stands low ahead: it catches only what leans towards it - the rims of the figure - and shines through the edge of the cloth
 float nl=max(dot(n,uSun),0.), rim=pow(1.-sat(dot(ng,V)),3.)*sat(dot(-V,uSun)*.5+.6); vec3 sunL=uSunC*uSunK*(nl*.52+rim*.20)*smoothstep(.0,.32,S+.12);
 vec3 L=sky*s*.92+gr*g*.72+sunL;
#else
 vec3 L=sky*s*.92+gr*g*.66+lin(uLit)*key*.74*smoothstep(.02,.50,S);
#endif
 vec3 bounce=mix(sky,gr,.5)*occ*.55; vec3 c=al*(L+bounce*(al*1.6+.05));
 // reflections: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
 float metal=(vM>7.5&&vM<8.5)?1.:0.; float nv=mix(sat(dot(ng,V)),sat(dot(n,V)),vM<2.5?.15:.6); vec3 r=reflect(-V,n); float rs=mix(.18,.75,ro); vec3 env=mix(gr*.62,sky*.95,smoothstep(-rs,rs,r.y+.05)); 
#ifdef LIT
 env+=uSunC*uSunK*pow(sat(dot(r,uSun)),mix(40.,5.,ro))*.5;
#else
 env+=lin(uLit)*pow(sat(dot(r,uSun)),mix(26.,3.,ro))*.35;
#endif
 float F=.035+.7*pow(1.-nv,5.)*(1.-ro*.85)*.8; float so=sat((S+G)*1.35-.12); so*=so*(1.-.75*smoothstep(.18,.55,length(m))); c+=env*so*mix(vec3(F*(1.25-ro*.75)*(vM<1.5?1.55:1.)),al*1.35,metal); c*=1.-metal*.45;
 float fz=(vM<2.5&&vM>1.5)?.10:((vM>3.5&&vM<5.5)?.12:.03); c+=mix(gr,sky,.5)*(al*.6+.02)*pow(1.-nv,2.5)*fz*4.*(S+G);
 // a few flakes that settled on hood, shoulders and cap
 float up2=smoothstep(.70,.98,ng.y)*smoothstep(.34,.52,S); vec3 q=vL*.55; float f1=N2(q.xz*.021+q.y*.013).b, f2=N2(q.xz*.36+q.yx*.29).g, f3=N2(q.zx*.93+q.yz*.61).r; float sn=smoothstep(.60,.86,f1*.34+f2*.36+f3*.36+uSnowy*.08)*up2*uSnowy*step(vM,4.5)*step(.5,abs(vM-3.)); c=mix(c,(sky*S*1.2+gr*G)*.80,sn*.55);
 if(uAir>0.) c=FIN(c,vW,length(vW-uCam));   // anybody but the one the camera follows stands in the haze like the land around him
 oC=vec4(max(c,0.),1.); }`;
// the soft shadow under him: stored for every standing pose; for a fall worked out from his limbs and the board as capsules
export const gshVS =
  COMMON + `uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
export const gshFS = `precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC; uniform sampler2DArray tG; uniform int uK[12],uFF; uniform vec2 uWk[12]; uniform vec4 uCa[12],uCb[12]; uniform float uHalf,uGR,uA;
float free(vec3 p){ float o=1.; for(int i=0;i<12;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a; float r=uCa[i].w,h=clamp(dot(p-a,b)/dot(b,b),0.,1.); vec3 d=a+b*h-p; float l=length(d),k=clamp(1.-max(0.,d.y)*r*r/(l*l*l),0.,1.); o*=k*sqrt(k); } return o; }
void main(){ float g=0.,f=0.; vec2 u=vP/(2.*uGR)+.5; for(int i=0;i<12;i++){ if(uWk[i]==vec2(0.)) break; float w=(uWk[i].x+uWk[i].y)*.5; if(uK[i]<uFF) g+=texture(tG,vec3(u,float(uK[i]))).r*w; else f+=w; }
 if(f>0.) g+=f*free(vec3(vP.x,0.,vP.y)); float e=max(abs(vP.x),abs(vP.y))/uHalf, a=(1.-pow(clamp(g,0.,1.),.85))*smoothstep(1.,.72,e)*uA; oC=vec4(vec3(.0001,.0002,.0003)*a,a); }`;
export const wireVS = COMMON + `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const wireFS =
  COMMON +
  `varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`;
export const flagVS =
  COMMON +
  `varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const flagFS =
  COMMON +
  `varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;
