// Tek gölgelendirici, ~55 yüzey türü. Kabartma, friz, alınlık ve zemin dokuları fotoğraflardan (doku/dis.jpg, doku/ic.jpg); taş derzi, pencere, korkuluk, kurşun, su burada çizilir.
// uGc: gece (0..1). uIs: yapının gece ışığı (renk + şiddet), uIz: [ışık tabanı y, sönüm yüksekliği, arka yüz payı, saçak y (üstü karanlık kalır)].
import { DIS, IC, HN, HI } from './hucre.js?v=20261224c';
const KOD = /* glsl */`
uniform sampler2D uAt, uYer, uLm; uniform vec4 uH[46], uO[46]; uniform int uTk[5]; uniform float uT, uGc, uIc; uniform vec4 uKay, uIs, uIz;
flat varying float vM; varying vec3 vC2; varying vec2 vU; varying vec3 vPs; varying vec3 vNd;
float gRg, gMt, gHb; vec3 gEm;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float gn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return gn(p)*.55+gn(p*2.13+7.)*.3+gn(p*4.7+3.)*.15; }
// fotoğraf hücresi / ortalama rengi → köşe rengiyle çarpılır
vec3 hc(int k, vec2 u){ vec4 r=uH[k], o=uO[k]; vec2 dx=dFdx(u), dy=dFdy(u), t=vec2(o.a>.5?fract(u.x):clamp(u.x,0.,1.),o.a>1.5?fract(u.y):clamp(u.y,0.,1.)); float s=max(max(length(dx),length(dy)),1e-6), g=min(1.,.2/s); vec3 c=textureGrad(uAt,r.xy+vec2(t.x,1.-t.y)*r.zw,dx*g*r.zw*vec2(1.,-1.),dy*g*r.zw*vec2(1.,-1.)).rgb; c=pow(c,vec3(2.2))/o.rgb; float L=dot(c,vec3(.3,.5,.2)); c=mix(c,vec3(L),smoothstep(.02,.35,(c.b-c.r)/max(L,.05))*.85*step(uIc,.5)); return mix(c,vec3(1.),smoothstep(.16,.5,s)); }
vec3 atl(int k, vec2 u, vec2 dx, vec2 dy){ vec4 r=uH[k]; vec2 t=.035+.93*(1.-abs(mod(u,2.)-1.)); float s=max(max(length(dx),length(dy)),1e-6), g=min(1.,.055/s); vec3 c=textureGrad(uAt,r.xy+vec2(t.x,1.-t.y)*r.zw,dx*g*r.zw,dy*g*r.zw).rgb; return mix(pow(c,vec3(2.2))/uO[k].rgb,vec3(1.),smoothstep(.05,.20,s)); }
vec3 det(int k, vec2 u){ return atl(uTk[k],u,dFdx(u),dFdy(u)); }
vec3 karo(int k, vec2 u, float r, float fy, vec2 dx, vec2 dy){ float x=u.x/.8+h21(vec2(r,5.))*9., i=floor(x), f=x-i; vec3 a=vec3(0.); float w=smoothstep(.02,.23,f); for(int n=0;n<2;n++){ float g=n==0?w:1.-w; if(g<=0.) continue; a+=g*atl(k,clamp(vec2((f+float(n))*.8,fy),0.,1.),dx,dy); } return a; }
vec3 det2(int kk, vec2 u){ int k=uTk[kk]; vec2 dx=dFdx(u), dy=dFdy(u); float y=u.y/.8, r=floor(y), f=y-r, w=smoothstep(.02,.23,f); vec3 a=karo(k,u,r,f*.8,dx,dy); if(w<1.) a=mix(karo(k,u,r-1.,(f+1.)*.8,dx,dy),a,w); return a; }
float cz(float x, float w, float f){ float d=abs(fract(x-.5)-.5); return (1.-smoothstep(w,w+f*1.4+.004,d))*clamp(1.-f*2.6,0.,1.); }
float bnt(float x, float a, float b, float f){ return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x)); }
vec3 tasY(vec3 b, vec2 u, vec2 f, float ch, float en, float derz, float dg){ float y=u.y/ch, r=floor(y), x=u.x/en+h21(vec2(r,7.))*.9, id=h21(vec2(floor(x),r)), z=clamp(1.-f.y/ch*1.6,0.,1.); vec3 d=det(4,u/2.6); b*=mix(vec3(1.),d,.30); b*=.95+.10*(id-.35)*z+.13*(fb(u*vec2(.45,1.1))-.5); float s=smoothstep(.46,.92,fb(vec2(u.x*1.5,u.y*.13)+9.)); b*=1.-.22*s; b*=mix(vec3(1.),vec3(.86,.78,.66),step(.80,id)*.55*z); b*=mix(vec3(1.),vec3(.80,.80,.80),step(id,.10)*.5*z); b*=mix(vec3(1.),vec3(1.05,1.,.92),smoothstep(.45,.8,fb(u*.21+3.))*.6); b*=1.-derz*cz(y,.012+dg,f.y/ch)-derz*.5*cz(x,.006,f.x/en)*(1.-dg*8.); return b; }
vec3 yuzey(vec3 b, vec2 u){
  int m=int(vM+.5); vec2 f=fwidth(u); float ff=max(f.x,f.y); gRg=.88; gMt=0.; gHb=0.; gEm=vec3(0.);
  if(m>=110){ vec3 t=hc(m-110,u); b*=t; gRg=.8; float L=dot(b,vec3(.3,.5,.2)); gEm=b*(.35+2.1*smoothstep(.10,.75,L))*(1.-.90*uGc); b*=.35; }
  else if(m>=60){ vec3 t=hc(m-60,u); b*=t; gRg=uIc>.5?.74:.86; gHb=uIc>.5?0.:dot(t,vec3(.33))*.8; if(uIc>.5) gMt=.0; }
  else if(m==43) b=tasY(b,u,f,.52,1.25,.20,0.);
  else if(m==44){ b=tasY(b,u,f,.44,1.6,.52,.035); }
  else if(m==0){ float n=fb(u*.55)*.5+fb(u*2.3)*.5; b*=.94+.12*n; b*=1.-.10*smoothstep(.55,.95,fb(vec2(u.x*1.6,u.y*.18)+4.)); gRg=.95; }
  else if(m==1){ vec3 d=det2(0,u/vec2(3.6,5.4)); b*=mix(vec3(1.),d,.95); b*=1.-.16*cz(u.y/.42,.018,f.y/.42); b*=.92+.16*fb(u*.3); gHb=dot(d,vec3(.33)); }
  else if(m==3){ float x=u.x/.78, a=cz(x,.03,f.x/.78), k=floor(x+.5); float y=(u.y+h21(vec2(k,3.))*1.6)/1.9, c=cz(y,.012,f.y/1.9); float v=h21(vec2(k,floor(y+.5))); b*=.88+.18*v+.18*(fb(u*.8)-.5); b*=1.-.34*a-.22*c; b+=.05*smoothstep(.04,.0,abs(fract(x)-.44))*clamp(1.-f.x*3.,0.,1.); gRg=.52; gMt=.25; }
  else if(m==4){ vec3 d=det(4,u/2.1); b*=mix(vec3(1.),d,.30); b*=.95+.09*fb(u*.5); gRg=.36; }
  else if(m==5){ vec3 d=det2(1,u/5.2); b*=d; gRg=.38; gHb=dot(d,vec3(.33))*.4; }
  else if(m==6){ float rh=.62, r=floor(u.y/rh), w=.95+.55*h21(vec2(r,3.)), x=u.x/w+h21(vec2(r,8.))*5., k=h21(vec2(floor(x),r)), zx=clamp(1.3-f.x*2.,0.,1.), zy=clamp(1.3-f.y*2.6,0.,1.), z=min(zx,zy); float jx=1.-smoothstep(.006,.010+f.x*1.3,(.5-abs(fract(x)-.5))*w), jy=1.-smoothstep(.006,.010+f.y*1.3,(.5-abs(fract(u.y/rh)-.5))*rh), j=max(jx*zx,jy*zy); vec3 d=det(4,u/2.6); b*=mix(vec3(1.),d,.30)*(.95+.15*(k-.5)*z+.16*(fb(u*.45)-.5))*(1.-.42*j); gRg=.82; gHb=(1.-j)*z*.25; }
  else if(m==7){ float rh=.118, r=floor(u.y/rh), w=.135+.07*h21(vec2(r,9.)), x=u.x/w+h21(vec2(r,5.))*7., k=h21(vec2(floor(x),r)), zx=clamp(1.3-f.x*9.,0.,1.), zy=clamp(1.3-f.y*11.,0.,1.), z=min(zx,zy); float jx=1.-smoothstep(.005,.010+f.x*1.2,(.5-abs(fract(x)-.5))*w), jy=1.-smoothstep(.005,.010+f.y*1.2,(.5-abs(fract(u.y/rh)-.5))*rh), j=max(jx*zx,jy*zy), c=1.-smoothstep(.09,.10+f.y,abs(fract(u.y/7.2)-.5)*7.2); b*=.92*(1.+.36*(k-.5)*z)*(1.-.5*j)*(1.+.22*(gn(u*48.)-.5)*z)*(.90+.20*fb(u*.22))*(1.+.16*c); gRg=.80; gHb=(1.-j)*(.6+.4*k)*z*.5; }
  else if(m==8){ vec3 d=det(3,u/4.2); b*=mix(1.,clamp(dot(d,vec3(.3,.5,.2)),.62,1.5),.8)*(.80+.38*fb(u*.09))*(.94+.12*gn(u*7.)); gRg=.96; }
  else if(m==9){ gMt=uIc>.5?.62:1.; gRg=uIc>.5?.38:.28; b*=.9+.2*gn(u*3.); }
  else if(m==10){ float x=u.x/.24, a=cz(x,.03,f.x/.24); b*=.88+.18*h21(vec2(floor(x+.5),1.))*clamp(1.-f.x*2.,0.,1.)+.10*gn(vec2(u.x*9.,u.y*.8)); b*=1.-.3*a; gRg=.62; }
  else if(m==11){ vec2 g=abs(fract(u-.5)-.5); float e=min(g.x-.06,(g.y-.045)*1.0), a=1.-smoothstep(0.,max(f.x,f.y)+.01,e); float v=h21(floor(u)); vec3 cam=mix(vec3(.018,.024,.032),vec3(.05,.062,.075),v); b=mix(cam,b,a); gRg=mix(.12,.8,a); }
  else if(m==12){ float w=gn(u*1.7+uT*.35)+gn(u*3.1-uT*.5)*.5; b*=.85+.2*w; gRg=.03; gHb=w*.22; }
  else if(m==14){ float x=u.x/.21, y=u.y/.36, c=abs(fract(x)-.5)*2., k=h21(vec2(floor(x),floor(y+.5*step(.5,fract(x*.5))))); float z=clamp(1.-ff*2.2,0.,1.); b*=mix(.86,.62+.42*sqrt(max(0.,1.-c*c)),z)*mix(1.,.84+.32*k,z)*(.86+.26*fb(u*.5)); b*=1.-.3*cz(y,.05,f.y/.36); gRg=.9; gHb=(1.-c)*z*.6; }
  else if(m==16||m==34){ vec3 d=det(2,vec2(u.x/1.5,u.y/1.1)+gn(u*3.)*.2); b*=mix(vec3(1.),d,.85); if(m==34){ float s=gn(u*5.)*gn(u*11.+3.); vec3 r=vC2.r>vC2.g*1.2?vC2:mix(vec3(.62,.03,.04),vec3(.80,.30,.05),step(.6,h21(floor(u*2.)))); b=mix(vec3(.10,.17,.05)*d,r*1.2,smoothstep(.20,.30,s)); } gHb=d.g*.6; gRg=.95; }
  else if(m==17){ b*=.7+.6*fb(u*1.9); gRg=1.; }
  else if(m==29){ float k=.62+.38*cos(u.x*24.+2.*gn(u*vec2(3.,.4))); b*=k*(.9+.2*fb(u*3.)); gRg=.8; }
  else if(m==30){ vec2 q=u/.028; float z=clamp(1.-ff*20.,0.,1.); vec2 g=abs(fract(q)-.5); b*=mix(.8,.45+.75*smoothstep(.10,.26,max(g.x,g.y)),z); gRg=.7; }
  else if(m==31){ float n=fb(u*vec2(2.6,6.)+fb(u*2.)*2.4); b*=.66+.62*n; gRg=.46; gHb=n*.9; }
  else if(m==33){ gEm=b; b*=.3; }
  else if(m==35||m==53){ float a=gn(u*(m==53?16.:14.)), z=clamp(1.-ff*5.,0.,1.); b*=1.+(a-.5)*(m==53?.22:.16)*z+.14*(fb(u*.33)-.5); if(m==53) b*=1.-.10*smoothstep(.7,.98,gn(u*42.))*z; gRg=.95; }
  else if(m==37){ gMt=.55; gRg=.42; b*=.8+.4*fb(u*4.); }
  else if(m==40&&uIc>.5){ vec2 q=u/.15; q.x+=.5*mod(floor(q.y),2.); vec2 c=fract(q)-.5; float r=length(c), a=atan(c.y,c.x), z=clamp(1.2-ff*9.,0.,1.); float k=1.-smoothstep(-.02,.02,r-.25*(.72+.28*cos(a*5.))); k=max(k*step(.07,r),1.-smoothstep(.0,.03,abs(r-.40)-.012)); b*=mix(1.,.90+.24*k,z); b*=1.+.16*(gn(u*150.)-.5)*clamp(1.-ff*40.,0.,1.); gRg=.95; }
  else if(m==40){ vec2 q=u/.34; float s=sin(q.x*6.28)*sin(q.y*6.28), r=gn(u*30.); b*=.74+.36*smoothstep(-.1,.3,s)+.12*r; gRg=.95; }
  else if(m==41){ vec2 q=u/.62; float c=mod(floor(q.x)+floor(q.y),2.); vec2 w=c>.5?q.yx:q; float k=w.x*6.; b*=.78+.34*h21(vec2(floor(k),floor(w.y)+c*7.)); b*=1.-.35*cz(k,.03,ff*10.); gRg=uIc>.5?.46:.24; }
  else if(m==42){ vec2 q=u/17.+.35*vec2(gn(u/90.),gn(u/90.+5.)), i=floor(q), g2=fract(q); float h=h21(i), z=clamp(1.3-ff*.16,0.,1.), g=smoothstep(.56,.66,fb(u/230.)); vec2 e=abs(g2-.5); float r=1.-smoothstep(.36,.42,max(e.x*(.8+.5*h),e.y)); vec3 dam=mix(mix(vec3(.42,.17,.09),vec3(.50,.23,.13),h21(i+3.)),vec3(.40,.38,.35)*(.7+.6*h21(i+9.)),step(.6,h)); dam*=.85+.3*step(g2.x,.5); vec3 c=mix(vec3(.17,.165,.16),dam,r); c=mix(vec3(.33,.215,.155),c,z); b=mix(c,vec3(.085,.135,.045)*(.7+.6*fb(u/22.)),g); gRg=.95; float yk=1.-smoothstep(1150.,1500.,length(vPs.xz-vec2(-30.,-300.))); b=mix(b,mix(vec3(.30,.27,.21),vec3(.20,.23,.12),smoothstep(.45,.62,fb(u/60.)))*(.8+.4*fb(u/9.)),yk); float l=(1.-yk)*step(.72,h21(floor(u/6.)))*smoothstep(.45,.1,length(fract(u/6.)-.5))*(1.-g); gEm=uGc*l*mix(vec3(1.,.62,.28),vec3(.9,.92,1.),step(.8,h))*1.1; }
  else if(m==45){ float T=floor(u.x/2.), x=u.x-2.*T, y=u.y; vec2 N=T<.5?vec2(2.,4.):T<1.5?vec2(2.,6.):T<2.5?vec2(4.,6.):T<3.5?vec2(4.,5.):vec2(2.,5.); float fx=f.x, fy=f.y, w=T>1.5&&T<3.5?.045:.075, h=T>1.5&&T<3.5?.022:.028;
    vec2 c=vec2(x-w,y-h)/vec2(1.-2.*w,1.-2.*h), g=abs(fract(c*N-.5)-.5)/N; float ce=1.-min(1.,min(smoothstep(w-fx,w+fx,min(x,1.-x)),smoothstep(h-fy,h+fy,min(y,1.-y)))); float mu=max(1.-smoothstep(.011,.011+fx*1.3+.002,g.x),1.-smoothstep(.0055,.0055+fy*1.3+.001,g.y)); if(T<2.5) mu=max(mu,1.-smoothstep(.013,.013+fy,abs(y-.5))); else if(T<3.5) mu=max(mu,max(1.-smoothstep(.026,.026+fx,abs(x-.5)),1.-step(.20,y))); float a=clamp(max(ce,mu),0.,1.);
    float hv=h21(floor(vPs.xz*.41)+floor(vPs.y*.13)), kv=.74+.26*cos(x*52.+.5*sin(y*2.+hv*9.)); vec3 perde=vec3(.60,.60,.57)*kv*(.55+.6*hv), ic=vec3(.020,.026,.034); float pr=smoothstep(.32,.26,abs(x-.5)*step(T,1.5)+.0)*0.+1.; float ac=smoothstep(.10+.25*hv,.02,abs(x-.5)-.12); vec3 cam=mix(perde,ic,ac*step(.35,hv)*.8); cam*=.80+.35*y; cam=mix(cam,vec3(.05,.065,.085),.34); if(T>2.5&&T<3.5) cam=mix(vec3(.60,.61,.60)*kv,ic,.15);
    b=mix(cam*pr,b*(.85+.3*gn(vec2(u.x*40.,u.y*6.))),a); gRg=mix(.10,.62,a); }
  else if(m==46){ float r=length(u), an=atan(u.y,u.x)/3.14159265, n=5., q=an*n, i=floor(q), c=(fract(q)-.5), t=clamp((r-.30)/.58,0.,1.), wd=.44*pow(max(sin(3.1416*pow(t,.72)),0.),.7), e=abs(abs(c)-wd), fl=max(ff,.004); float l=(1.-smoothstep(.02,.02+fl*3.,e*r*1.9))*step(.30,r)*step(r,.88); l=max(l,1.-smoothstep(.016,.016+fl,abs(r-.30))); l=max(l,smoothstep(.885,.885+fl,r)); l=max(l,(1.-smoothstep(.018,.018+fl,abs(c)*r*.63))*step(.88,t+.0)); l=max(l,1.-smoothstep(.03,.03+fl,u.y)); float pet=step(abs(c),wd)*step(.30,r)*step(r,.88); vec3 cam=mix(vec3(.03,.035,.05),vec3(.20,.225,.25),pet); b=mix(cam,b,clamp(l,0.,1.)); gRg=mix(.10,.6,l); }
  else if(m==47){ float x=u.x/.27, c=fract(x), z=clamp(1.-f.x*4.,0.,1.), d=smoothstep(.0,.06+f.x*4.,c)*(1.-smoothstep(.56,.62+f.x*4.,c)); b*=mix(.70,mix(.30,1.04,d)*mix(1.,.8,smoothstep(.75,1.,u.y)),z); b*=.96+.08*fb(u*2.); }
  else if(m==48){ float x=fract(u.x)-.5, y=u.y, r=y<.09||y>.91?.40:y<.15||y>.86?.24:.13+.25*exp(-pow((y-.36)/.155,2.))+.05*smoothstep(.62,.84,y); float d=abs(x); if(d>r){ if(ff<.42) discard; b*=.35; } b*=mix(.86,.58+.50*sqrt(max(0.,1.-d*d/(r*r))),clamp(1.-ff*1.8,0.,1.)); }
  else if(m==49){ float c=fract(u.x)-.5, z=clamp(1.-f.x*2.2,0.,1.), r=floor(u.y/1.15), k=h21(vec2(r,floor(vPs.x*.7)+floor(vPs.z*.7))); b*=mix(.86,.60+.46*smoothstep(.12,.46,abs(c)),z); b*=.90+.16*k; float p=smoothstep(.54,.62,gn(vec2(u.x*.22+k*7.,u.y*.9)))*step(.45,k)*(1.-uIc); b*=mix(vec3(1.),vec3(.62,.62,.60),p*.75); b*=.94+.12*fb(vec2(u.x*.5,u.y*.7)); b*=1.-.18*cz(u.y/1.15,.008,f.y/1.15); gHb=abs(c)*z*1.6; }
  else if(m==50){ float n=fb(vec2(u.x*.55,u.y*.35)), v=smoothstep(.50,.62,fb(vec2(u.x*.9+n*2.,u.y*.16+4.))); b*=mix(vec3(1.),vec3(.70,.72,.75),v*.75)*(.94+.12*n); gRg=.42; }
  else if(m==51){ vec2 p=u-.5; float r=length(p), l=1e3; l=min(l,abs(r-.40)); l=min(l,abs(r-.17)); l=min(l,abs(abs(p.x)-.46)); l=min(l,abs(abs(p.y)-.46)); float a=atan(p.y,p.x); vec2 q=vec2(cos(mod(a+.3927,.7854)-.3927),sin(mod(a+.3927,.7854)-.3927))*r; if(r>.17) l=min(l,abs(length(q-vec2(.29,0.))-.105)); else l=min(l,abs(q.y)); float s=1.-smoothstep(.022,.022+ff*1.2,l); b=mix(vec3(.03,.032,.035),b,s); }
  else if(m==52){ vec2 p=vec2(fract(u.x)-.5,u.y-.5); float r=length(p), a=atan(p.y,p.x), k=mod(a+.3927,.7854)-.3927, sx=r*cos(k), sy=abs(r*sin(k)); float l=min(abs(sx*.92+sy*.55-.27),abs(r-.44)); l=min(l,abs(r-.10)); l=min(l,max(sy-.0,.0)+step(r,.44)*9.); l=min(l,.5-max(abs(p.x),abs(p.y))); if(l>.035&&ff<.28) discard; if(ff>=.28) b*=.62; }
  else if(m==54){ vec2 q=vec2(u.x*22.,u.y*7.+h21(vec2(floor(u.x*22.),3.))); float s=h21(floor(q)+floor(vPs.xz*3.)), c=abs(fract(q.x)-.5)*2., z=clamp(1.4-f.x*22.,0.,1.); s=mix(.45,s,z); b*=mix(.62,(.34+.75*s)*(1.05-.45*c*c),z); gRg=.08; gEm=b*(.10+.85*pow(s,5.))*max(uIc,uGc*.5); }
  else if(m==55){ float r=length(u), a=atan(u.x,u.y); float t=step(abs(fract(a/6.2832*12.+.5)-.5),.05)*step(.70,r)*step(r,.90)+step(abs(fract(a/6.2832*60.+.5)-.5),.10)*step(.86,r)*step(r,.90); float w1=uIc>.5?4.756:5.35, w2=uIc>.5?.5236:1.05; vec2 h1=vec2(sin(w1),cos(w1)), h2=vec2(sin(w2),cos(w2)); float e1=max(abs(dot(u,vec2(h1.y,-h1.x)))-.035,max(-dot(u,h1)-.08,dot(u,h1)-.50)), e2=max(abs(dot(u,vec2(h2.y,-h2.x)))-.024,max(-dot(u,h2)-.10,dot(u,h2)-.76)); b=mix(b,vec3(.02),clamp(t+step(min(e1,e2),0.),0.,1.)); b=mix(b,vec3(.35,.25,.08),step(.93,r)); gEm=b*uGc*(uIc>.5?0.:.9); gRg=.4; }
  else if(m==56){ vec3 g=pow(texture2D(uYer,vec2((vPs.x+1400.)/2800.,(vPs.z+1400.)/1600.)).rgb,vec3(2.2)); b=g*(.80+.4*fb(u*.12))*(.9+.2*gn(u*1.1)); b=mix(b,b*vec3(.8,1.05,.7),.35*step(g.r,g.g)); gRg=.96; }
  else if(m==57){ float k=.80+.20*cos(u.x*30.+2.*gn(u*vec2(4.,1.))); vec3 g=vec3(.86,.93,1.05)*k*mix(.75,1.15,smoothstep(0.,1.,u.y)); gEm=b*g*(1.-.93*uGc); b*=.2; }
  else if(m==58){ vec2 q=u/.8, w=fract(q)-.5; float d=max(abs(w.x),abs(w.y)), e=abs(w.x+w.y), h=abs(w.x-w.y); float a=step(.44,d); float s=step(.5,fract((w.x+w.y)*4.)); b*=mix(.86+.22*step(w.x*w.y,0.)+.08*s,.55,a); b*=.9+.2*h21(floor(q)); b*=1.-.25*step(min(e,h),.012); gRg=.20; }
  else if(m==59){ vec2 q=abs(fract(u-.5)-.5); float l=max(1.-smoothstep(.040,.040+f.x*1.2,q.x),1.-smoothstep(.026,.026+f.y*1.2,q.y)); vec3 g=b*(.86+.22*gn(u*.7)+.10*h21(floor(u))); gEm=mix(g*1.35,vec3(.03,.03,.035),clamp(l,0.,1.)*.92)*(1.-.95*uGc); b*=.05; gRg=.3; }
  if(uKay.a>0.) b=mix(vec3(dot(b,vec3(.3,.5,.2))),uKay.rgb,.55)*mix(1.,.6+.9*dot(b,vec3(.33)),.6);
  return b;
}
// gece: yerdeki ışıldaklar cepheyi alttan aydınlatır (saçak altları parlar, üstler karanlık kalır); fenerlerin ve ışıldakların yerdeki ışığı uLm haritasından
vec3 geceIsik(vec3 b){ if(uGc<.01||uIc>.5) return vec3(0.); int m=int(vM+.5); vec3 N=normalize(vNd), r=vec3(0.); vec2 q=vec2((vPs.x+480.)/840.,(vPs.z+170.)/290.);
  if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec2 g=texture2D(uLm,q).rg; float h=vPs.y-1.6; r=b*(vec3(1.,.64,.32)*g.r*1.5+vec3(1.,.52,.18)*g.g)*exp(-max(h-1.2,0.)*.42)*(.30+.70*max(N.y,0.)+.30*(1.-abs(N.y))); }
  if(uIs.a<=0.) return r*uGc;
  float yz=length(N.xz), h=max(vPs.y-uIz.x,0.), d=7.; vec2 n=N.xz/max(yz,.02); float L=max(0.,(yz*d-N.y*h)/sqrt(d*d+h*h)); L*=1.12/(1.+pow(h/uIz.y,2.)); float s=dot(vPs.xz,vec2(-n.y,n.x)); L*=.76+.24*cos(s*.5928); L*=1.-smoothstep(uIz.w-.5,uIz.w+.25,vPs.y); if(m==45||m==46) L*=.20; float yn=yz<.3?.7:mix(uIz.z,1.,smoothstep(-.35,.35,max(n.y,-n.x*.6))); if(m==3) L*=.2; return (r+b*uIs.rgb*uIs.a*L*yn)*uGc; }`;
export function malzemeKur(THREE, atlas, yer, TEL, ic = 0, uGc = { value: 0 }) {
  const L = ic ? IC : DIS, H = Array.from({ length: 46 }, (_, i) => new THREE.Vector4(...(L[i] ? L[i].slice(1, 5) : [0, 0, 0.01, 0.01]))), lin = (v) => Math.pow(v / 255, 2.2), O = Array.from({ length: 46 }, (_, i) => new THREE.Vector4(...(L[i] ? [lin(L[i][5]), lin(L[i][6]), lin(L[i][7]), L[i][8]] : [0.3, 0.3, 0.3, 0])));
  const TK = ic ? Array(5).fill(HI.mermer2) : ['t_kesme', 't_mzemin', 't_cit', 't_cim', 't_mermer'].map((n) => HN[n]);
  const ortak = { uAt: { value: atlas }, uYer: { value: yer }, uLm: { value: null }, uH: { value: H }, uO: { value: O }, uTk: { value: TK }, uT: { value: 0 }, uIc: { value: ic }, uGc }, C = new Map();
  const yap = (o = {}) => {
    const { kay = [0, 0, 0, 0], is = [0, 0, 0, 0], iz = [1.6, 14, 0.25, 60] } = o, key = JSON.stringify([kay, is, iz]); if (C.has(key)) return C.get(key);
    const m = new THREE.MeshStandardMaterial({ side: THREE.FrontSide }); m.shadowSide = THREE.DoubleSide; const U = { ...ortak, uKay: { value: new THREE.Vector4(...kay) }, uIs: { value: new THREE.Vector4(...is) }, uIz: { value: new THREE.Vector4(...iz) } };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aC; attribute vec2 aU; flat varying float vM; varying vec3 vC2; varying vec2 vU; varying vec3 vPs; varying vec3 vNd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aC.a; vC2=pow(aC.rgb/255.,vec3(2.2)); vU=aU;\n#ifdef USE_INSTANCING\nvPs=(instanceMatrix*vec4(position,1.)).xyz; vNd=mat3(instanceMatrix)*normal;\n#ifdef USE_INSTANCING_COLOR\nvC2*=instanceColor;\n#endif\n#else\nvPs=position; vNd=normal;\n#endif').replace('#include <color_vertex>', '');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + KOD).replace('#include <color_fragment>', 'diffuseColor.rgb=yuzey(vC2,vU);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRg;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gMt;')
        .replace('#include <normal_fragment_maps>', TEL ? '' : 'if(gHb>0.&&vViewPosition.z<46.){ vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition); float hx=dFdx(gHb), hy=dFdy(gHb); vec3 r1=cross(dy,normal), r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2)*.030; normal=normalize(abs(dt)*normal-gr); }')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gEm+geceIsik(diffuseColor.rgb);');
    };
    m.customProgramCacheKey = () => 'dolma' + (TEL ? 't' : 'm'); m.envMapIntensity = 1; C.set(key, m); return m;
  };
  return { ana: yap(), yap, kaynak: [[0.12, 0.38, 0.85, 1], [0.92, 0.70, 0.12, 1], [0.90, 0.36, 0.12, 1]].map((kay) => yap({ kay })), ortak };
}
