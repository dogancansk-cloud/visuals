// Tek gölgelendirici, bütün yüzey türleri. Kubbe, kalem işi, vitray, hat, çini, halı, mermer ve taş dokuları Doğancan'ın Sultanahmet Camii fotoğraflarından (doku/atlas.jpg, doku/kubbe.jpg); kurşun, ahşap, petek pencere, çim gölgelendiricide çizilir.
// İki kullanım: icMalzeme (içeride gezinti: ışık önceden hesaplanıp köşelere yazılır, gölge haritası yok) ve disMalzeme (diorama: güneş + gölge, inşaat yüksekliği ve kesit).
export const ORT = [[139, 127, 108], [117, 107, 94], [123, 115, 107], [110, 105, 103], [95, 91, 88], [149, 142, 130], [72, 65, 64], [121, 115, 95], [63, 64, 55], [100, 105, 107], [128, 128, 128], [56, 52, 45], [112, 127, 176], [105, 126, 152], [129, 147, 153], [112, 120, 180], [113, 123, 130], [188, 97, 56], [112, 67, 42], [171, 174, 169], [156, 156, 147], [148, 136, 147], [48, 59, 52], [145, 149, 152], [128, 128, 128], [187, 165, 146], [169, 169, 162], [122, 114, 124], [92, 82, 64]];
const KOD = /* glsl */`
uniform sampler2D uAt; uniform sampler2D uKb; uniform vec3 uOrt[29]; uniform float uT;
flat varying float vM; varying vec3 vC2; varying vec2 vU;
float gRg, gMt, gHb; vec3 gEm;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float gn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return gn(p)*.55+gn(p*2.13+7.)*.3+gn(p*4.7+3.)*.15; }
vec3 hucre(float k, vec2 t, vec2 dx, vec2 dy){ float e=clamp(1.1*max(max(abs(dx.x),abs(dx.y)),max(abs(dy.x),abs(dy.y))),0.,.45); t=clamp(t,e,1.-e); vec2 c=vec2(mod(k,4.),floor(k/4.)); vec2 q=(c+mix(vec2(.006),vec2(.994),vec2(t.x,1.-t.y)))/vec2(4.,8.); dx=clamp(dx,-.16,.16); dy=clamp(dy,-.16,.16); return textureGrad(uAt,q,dx/vec2(4.,8.),dy/vec2(4.,8.)).rgb; }
// aynalı döşeme (kenar izi çıkmaz)
vec3 atl(float k, vec2 u, vec2 dx, vec2 dy){ return hucre(k,1.-abs(mod(u,2.)-1.),dx,dy); }
vec3 foto(float k, vec2 u){ return pow(atl(k,u,dFdx(u),dFdy(u)),vec3(2.2)); }
vec3 tek(float k, vec2 u){ return pow(hucre(k,u,dFdx(u),dFdy(u)),vec3(2.2)); }          // tek kare: UV 0-1
vec3 yatay(float k, vec2 u){ return pow(hucre(k,vec2(fract(u.x),u.y),dFdx(u),dFdy(u)),vec3(2.2)); }   // yalnız yatayda yinelenir
vec3 detG(float k, vec2 u, vec2 dx, vec2 dy){ vec3 t=atl(k,u,dx,dy); vec3 o=uOrt[int(k)]/255.; return mix(pow(t,vec3(2.2))/pow(o,vec3(2.2)),vec3(1.),smoothstep(.10,.32,max(length(dx),length(dy)))); }
vec3 det(float k, vec2 u){ return detG(k,u,dFdx(u),dFdy(u)); }
vec3 karo(float k, vec2 u, float r, vec2 fy, vec2 dx, vec2 dy){ float x=u.x/.8+h21(vec2(r,5.))*9., i=floor(x), f=x-i; vec3 a=vec3(0.); float w=smoothstep(.02,.23,f);
  for(int n=0;n<2;n++){ float g=n==0?w:1.-w; if(g<=0.) continue; vec2 t=vec2((f+float(n))*.8,fy.x); a+=g*detG(k,clamp(t,0.,1.),dx,dy); } return a; }
vec3 det2(float k, vec2 u){ vec2 dx=dFdx(u), dy=dFdy(u); float y=u.y/.8, r=floor(y), f=y-r, w=smoothstep(.02,.23,f); vec3 a=karo(k,u,r,vec2(f*.8,0.),dx,dy); if(w<1.) a=mix(karo(k,u,r-1.,vec2((f+1.)*.8,0.),dx,dy),a,w); return a; }
float cz(float x, float w, float f){ float d=abs(fract(x-.5)-.5); return (1.-smoothstep(w,w+f*1.4+.004,d))*clamp(1.-f*2.6,0.,1.); }
vec3 vit(float k, vec2 u, float g){ vec3 t=tek(k,u); vec2 e=min(u,1.-u); float ko=smoothstep(.0,.03,min(e.x,e.y)); gEm=t*g*mix(.55,1.,ko); return t*.25; }
vec3 yuzey(vec3 b, vec2 u){
  int m=int(vM+.5); vec2 f=fwidth(u); float ff=max(f.x,f.y); gRg=.88; gMt=0.; gHb=0.; gEm=vec3(0.);
  if(m==0){ b*=.95+.08*(fb(u*.9)*.5+fb(u*3.7)*.5); gRg=.95; }
  else if(m==1){ vec3 d=det2(20.,u/vec2(3.0,3.2)); b*=mix(vec3(1.),d,.9); float r=floor(u.y/.46), w=cz(u.y/.46,.015,f.y/.46); float q=u.x/1.25+h21(vec2(r,2.))*3.; b*=1.-.20*max(w,.7*cz(q,.007,f.x/1.25)); b*=mix(1.,.90+.2*h21(vec2(floor(q+.5),r)),clamp(1.-ff*1.5,0.,1.)); b*=.90+.2*fb(u*.22); gHb=dot(d,vec3(.33)); }
  else if(m==2){ float x=u.x/.78, a=cz(x,.03,f.x/.78), k=floor(x+.5); float y=(u.y+h21(vec2(k,3.))*1.6)/2.4, c=cz(y,.012,f.y/2.4); float v=h21(vec2(k,floor(y+.5))); b*=.88+.18*v+.18*(fb(u*.8)-.5); b*=1.-.34*a-.2*c; b+=.05*smoothstep(.04,.0,abs(fract(x)-.44))*clamp(1.-f.x*3.,0.,1.); gRg=.55; gMt=.2; }
  else if(m==3){ vec3 d=det2(19.,u/vec2(2.2,2.6)); b*=mix(vec3(1.),d,.36); b*=.95+.08*fb(u*.5); gRg=.4; }
  else if(m==4){ vec3 d=det2(23.,u/vec2(5.0,5.0)); b*=d; b*=.92+.16*fb(u*.2); gRg=.42; gHb=dot(d,vec3(.33))*.4; }
  else if(m==5){ b*=(.72+.5*fb(u*.09))*(.86+.28*gn(u*2.3))*(.92+.16*gn(u*9.)); gRg=1.; }
  else if(m==6){ b*=(.66+.5*fb(u*.16)+.2*gn(u*1.7)); b=mix(b,b*vec3(.8,.76,.72),smoothstep(.55,.75,fb(u*.07+9.))*.6); gRg=1.; }
  else if(m==7){ vec3 d=det2(23.,u/vec2(3.4,3.4)); b*=d*(.86+.28*fb(u*.12)); gRg=.8; }
  else if(m==8){ gMt=1.; gRg=.28; b*=.9+.2*gn(u*3.); }
  else if(m==9||m==52){ float x=u.x/.24, a=cz(x,.03,f.x/.24); b*=.84+.28*h21(vec2(floor(x+.5),1.))*clamp(1.-f.x*2.,0.,1.)+.12*gn(vec2(u.x*9.,u.y*.8)); b*=1.-.4*a; gRg=.72; }
  else if(m==10||m==41){ vec2 g=abs(fract(u-.5)-.5); float e=min(g.x-.05,g.y-.05), a=1.-smoothstep(0.,ff+.01,e); float v=h21(floor(u)); if(m==10){ b=mix(mix(vec3(.018,.024,.032),vec3(.05,.062,.075),v),b*.5,a); gRg=mix(.12,.8,a); } else { gEm=mix(vec3(.78,.92,1.0)*(.95+.3*v),vec3(.08,.07,.06),a); b*=.2; } }
  else if(m==11){ vec2 q=u/vec2(1.,.866), s=vec2(1.,1.); vec2 r=vec2(u.x+.5*mod(floor(u.y/.866),2.),u.y/.866); vec2 g=fract(r)-.5; g.y*=.866; float d=length(g), a=smoothstep(.31-ff*.6,.34+ff*.6,d); b=mix(vec3(.022,.026,.032),b*(.9+.1*gn(u*3.)),mix(a,.42,smoothstep(.35,.9,ff))); gRg=.85; }
  else if(m>=12&&m<=15){ b=vit(float(m),u,m==15?1.15:1.35); gRg=.3; }
  else if(m==16){ vec2 q=vec2(u.x,u.y); b*=pow(textureGrad(uKb,q,dFdx(u),dFdy(u)).rgb,vec3(2.2))*1.15; gRg=.95; }
  else if(m==17){ vec3 t=yatay(21.,u); float x=fract(u.x); float ic=smoothstep(.24,.28,x)*smoothstep(.76,.72,x)*step(u.y,.66)*smoothstep(.30,.62,max(t.b,t.r)); b*=t*1.05; gEm=t*ic*.85; gRg=.95; }
  else if(m==18){ b*=foto(0.,u)*1.55; gRg=.95; }
  else if(m==19){ vec3 t=tek(1.,u), g=pow(t,vec3(.4545)); float ro=length(vec2((u.x-.5)/.56,1.-u.y)), sv=1.-smoothstep(.035,.075,g.r-g.g), kn=max(max(smoothstep(.97,1.03,ro),smoothstep(.985,1.,max(u.x,1.-u.x))),smoothstep(.70,.80,ro)*sv); b*=mix(t*vec3(1.81,1.79,1.5),vec3(.500,.460,.302)*(b.r>.95?.76+.32*fb(u*8.):.95+.08*fb(u*9.)),kn); gRg=.8; }      // göbek madalyonu; süsün dışında kalan sıva düz renge döner
  else if(m==20){ b*=foto(2.,u)*1.9; gRg=.95; }
  else if(m==21){ b*=tek(3.,u)*2.2; gRg=.95; }
  else if(m==22){ b*=foto(4.,u)*2.1; gRg=.9; }
  else if(m==23){ vec3 t=foto(5.,u); b*=t*1.0; gHb=dot(t,vec3(.33)); gRg=.95; }
  else if(m==24){ b*=foto(6.,u)*3.2*vec3(1.05,.98,1.); gRg=.95; }
  else if(m==25){ b*=foto(7.,u)*1.5; gRg=.6; }
  else if(m==26){ vec3 t=foto(8.,u/vec2(1.9,1.2)); float l=dot(t,vec3(.33)); b*=mix(vec3(.030,.085,.17),vec3(.52,.58,.57),smoothstep(.02,.15,l))*1.05*(1.-.22*max(cz(u.x/.25,.012,f.x/.25),cz(u.y/.25,.012,f.y/.25))); gRg=.22; }
  else if(m==27){ vec3 t=foto(9.,u/vec2(4.6,1.5)); float l=dot(t,vec3(.33)); b*=mix(vec3(.028,.075,.21),vec3(.56,.62,.62),smoothstep(.05,.40,l))*1.05*(1.-.22*max(cz(u.x/.25,.012,f.x/.25),cz(u.y/.25,.012,f.y/.25))); gRg=.22; }
  else if(m==28){ vec2 q=u/vec2(3.9,1.18), w=1.-abs(mod(q,2.)-1.); b*=pow(hucre(2.,vec2(w.x,.21+.58*w.y),dFdx(q),dFdy(q)*.58),vec3(2.2))*1.9; gRg=.95; }
  else if(m==29){ b*=pow(hucre(11.,vec2(fract(u.x),u.y),dFdx(u)*.45,dFdy(u)*.45),vec3(2.2))*2.0; gRg=.6; }
  else if(m==30){ b*=tek(16.,u)*1.5; gRg=.5; }
  else if(m==31){ vec3 d=det2(17.,u/vec2(1.7,1.7)); b*=vec3(.335,.112,.052)*mix(vec3(1.),d,.8)*(.92+.16*fb(u*.45)); b*=1.-.05*smoothstep(.48,.5,abs(fract(u.y/1.2)-.5)); gRg=1.; }
  else if(m==32){ vec3 t=hucre(18.,1.-abs(mod(u,2.)-1.),dFdx(u),dFdy(u)); float d=smoothstep(.50,.62,t.r); if(d>.5&&ff<.5) discard; b*=.8+.8*t.r; gRg=.5; }
  else if(m==33){ b*=tek(22.,u)*2.2; gRg=.5; }
  else if(m==34){ vec3 t=foto(26.,u); b*=t*1.7; gHb=dot(t,vec3(.33)); gRg=.5; }
  else if(m==35){ gEm=b*1.35; b*=.3; }
  else if(m==37){ gMt=.5; gRg=.5; }
  else if(m==38){ float a=mod(floor(u.x),2.); b=mix(b,b*vec3(.74,.42,.34),a*.85); b*=1.-.2*cz(u.x,.02,f.x); b*=.92+.16*fb(u*3.); gRg=.8; }
  else if(m==39){ float x=u.x/.21, y=u.y/.36, c=abs(fract(x)-.5)*2., k=h21(vec2(floor(x),floor(y+.5*step(.5,fract(x*.5))))); float z=clamp(1.-ff*2.2,0.,1.); b*=mix(.86,.62+.42*sqrt(max(0.,1.-c*c)),z)*mix(1.,.84+.32*k,z)*(.86+.26*fb(u*.5)); gRg=.9; }
  else if(m==40){ vec2 q=u/vec2(.62,.40); q.x+=.5*mod(floor(q.y),2.); vec2 i=floor(q), g=abs(fract(q)-.5); b*=.72+.5*h21(i); b*=1.-.45*smoothstep(.40,.48,max(g.x,g.y))*clamp(1.4-ff*2.,0.,1.); b*=.85+.3*gn(u*3.); gRg=1.; }
  else if(m==43){ float s=sin(u.x*9.)*.5+.5; b*=.75+.4*s; b*=.9+.2*gn(u*4.); gRg=.9; }
  else if(m==44){ b*=.8+.35*h21(floor(u/3.)); gRg=1.; }
  else if(m==45){ gRg=.06; }
  else if(m==47){ vec2 q=u/vec2(5.6,1.7), w=1.-abs(mod(q,2.)-1.); b*=pow(hucre(2.,vec2(w.x,.21+.58*w.y),dFdx(q),dFdy(q)*.58),vec3(2.2))*2.3; gRg=.95; }
  else if(m==48){ b*=foto(25.,u)*.95; gRg=.95; }
  else if(m==49){ vec3 t=tek(27.,u), g=pow(t,vec3(.4545)); float ic=smoothstep(.22,.25,u.x)*smoothstep(.78,.75,u.x)*step(u.y,.72)*smoothstep(.28,.5,max(t.b,max(t.r,t.g))), d=u.y<.47?abs(u.x-.5)/.285:length((u-vec2(.5,.47))/vec2(.285,.275)), sv=smoothstep(1.,1.05,d)*(1.-smoothstep(.03,.07,g.r-g.g)); float kn=smoothstep(0.,.06,min(u.x,1.-u.x))*smoothstep(0.,.10,1.-u.y)*(1.-sv); b=mix(vec3(.442,.415,.302)*(.95+.08*fb(u*2.)),t*vec3(1.83,1.80,2.10),kn); gEm=t*ic*.9; gRg=.9; }
  else if(m==50){ vec3 t=tek(28.,u); b*=t*vec3(4.6,4.2,3.4); gMt=.55*smoothstep(.02,.10,t.r-t.b); gRg=.4; }
  else if(m==51){ float n=fb(u*.021+3.)*.75+fb(u*.11)*.25, dr=max(abs(u.x+16.)-88.,abs(u.y+30.)-92.), g=smoothstep(.50,.56,n)*smoothstep(0.,1.,dr*.07+n*2.-1.); vec3 ot=vec3(.115,.150,.052)*(.8+.4*gn(u*1.7))*(.92+.16*gn(u*7.)); b*=(.70+.5*fb(u*.16)+.14*gn(u*1.7)); b=mix(b,ot,g); gRg=1.; }
  return b;
}`;
const TEPE = '#include <common>\nattribute vec4 aC; attribute vec2 aU; flat varying float vM; varying vec3 vC2; varying vec2 vU;', TEPE2 = '#include <begin_vertex>\nvM=aC.a; vC2=pow(aC.rgb/255.,vec3(2.2)); vU=aU;';
export function dokular(THREE, atlas, kubbe) { return { uAt: { value: atlas }, uKb: { value: kubbe }, uOrt: { value: ORT.map((c) => new THREE.Vector3(...c)) }, uT: { value: 0 } }; }
// içeride: aL = köşeye pişmiş ışık (RGB, 0-255 → 0-uGuc)
export function icMalzeme(THREE, ortak, TEL) {
  const m = new THREE.MeshBasicMaterial(); const U = { ...ortak, uGuc: { value: 2.6 }, uGoz: { value: new THREE.Vector3() }, uLamba: { value: 1 } }; m.userData.U = U;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', TEPE + '\nattribute vec3 aL; varying vec3 vL; varying vec3 vN3; varying vec3 vP3;').replace('#include <begin_vertex>', TEPE2 + '\nvL=aL; vN3=normal; vP3=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vN3; varying vec3 vP3; uniform float uGuc; uniform vec3 uGoz;\n' + KOD).replace('#include <color_fragment>', `
      vec3 al=yuzey(vC2,vU); vec3 isik=vL*vL*uGuc; vec3 N=normalize(vN3), V=normalize(uGoz-vP3);
      ${TEL ? '' : 'if(gHb>0.){ float q=length(uGoz-vP3); if(q<30.){ float hx=dFdx(gHb), hy=dFdy(gHb); isik*=clamp(1.-(hx-hy)*1.1*(1.-q/30.),.72,1.3); } }'}
      float fr=pow(1.-max(dot(N,V),0.),4.); if(int(vM+.5)==35) gEm*=.55+.75*pow(max(dot(N,V),0.),1.5); vec3 ay=isik*(1.-gRg)*(.18+.5*fr); vec3 r=al*isik*(1.-gMt)+ay*mix(vec3(1.),al,gMt);
      if(gMt>.5){ vec3 H=reflect(-V,N); float p=.35+.65*smoothstep(-.3,.9,H.y)+.9*pow(max(0.,H.y*.6+H.x*.5),6.); r=al*(isik*1.3+.10)*p*1.5; }
      diffuseColor.rgb=r+gEm;`);
  };
  m.customProgramCacheKey = () => 'sa-ic' + (TEL ? 't' : 'm'); return m;
}
// diorama: uKes = inşaat yüksekliği (üstü henüz örülmemiş), uDuz = kesit düzlemi, uHam = 1 iken kurşun yerine tuğla, bezeme yerine çıplak taş, camsız pencere, kanatsız kapı
// yap() bir parçanın takımını verir: tam (kesilmemiş, hızlı), kesik (üstü ya da yanı kesik; kesilen yer dolu görünür), golge (aynı kesimle gölge)
// harimin iç boşluğu (ic.js'teki ölçüler: yarım kubbe, eksedra, ana kubbe). Dış kabuğun buraya taşan yerleri kesitte çizilmez (uIc = 1 olan parçalar)
const BOSLUK = 'bool icY(float x,float d,float y,float kb){ float m=max(0.,d-15.2)/8.3, t=max(0.,y-20.9)/9.7, h=max(0.,y-15.6)/5.; if(x*x/138.+m*m+t*t<1.) return true; vec2 q=vec2(x-8.32,d-18.97); float a=dot(q,vec2(.672,-.741))/5.1, b=dot(q,vec2(.741,.672))/4.59; if(b>-.2&&a*a+b*b+h*h<1.) return true; float c=kb>.5||y<13.35?0.:max(0.,d-22.75)/3.35; return d>22.&&d<26.1&&x*x/24.+c*c+h*h<1.; } bool icH(vec3 p){ vec3 a=abs(p); if(p.y<0.||p.y>43.) return false; if(p.y<12.5) return a.x<26.&&a.z<26.; if(p.y<13.3&&abs(a.x-20.2)<5.9&&abs(a.z-20.2)<5.9) return true; if(p.y>32.){ p.y-=31.2; return dot(p,p)<139.; } return length(a.xz)<(p.y>30.?12.3:11.7)||icY(a.x,a.z,p.y,p.z<0.?1.:0.)||icY(a.z,a.x,p.y,0.); } ';
const KESIM = BOSLUK + 'float kdz(vec2 p){ return uKes<200.?.46*floor(3.*h2k(floor(vec2(p.x+p.y*.73,p.y-p.x*.41)/1.7)))-.46:0.; } bool kesl(vec3 p){ return p.y>uKes+kdz(p.xz)||p.y<uAlt||dot(p,uDuz.xyz)>uDuz.w||(uIc>.5&&icH(p)); }', H2K = 'float h2k(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }';
// kaba inşaatta henüz takılmamış olanlar: cam, petek, kapı kanadı. Karanlık boşluk olarak çizilir, duvarın kırık üst kenarından yarım metre aşağıda biter
const BOS = '\nbool bos(int m){ return (m>=10&&m<=15)||m==41||m==49||m==52; }';
export function disMalzeme(THREE, ortak, TEL, tum) {
  const kur = (U, kes) => {
    const m = new THREE.MeshStandardMaterial({ side: kes ? THREE.DoubleSide : THREE.FrontSide }); m.shadowSide = THREE.DoubleSide; m.userData.U = U;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', TEPE + '\nvarying vec3 vP3;').replace('#include <begin_vertex>', TEPE2 + '\nvP3=(modelMatrix*vec4(position,1.)).xyz;');
      let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP3; uniform float uKes, uAlt, uHam, uIc; uniform vec4 uDuz; uniform vec3 uDol;' + '\n' + KOD + BOS + (kes ? '\n' + H2K + KESIM : ''))
        .replace('#include <color_fragment>', `diffuseColor.rgb=yuzey(vC2,vU); if(uHam>0.){ int mm=int(vM+.5); vec3 h=diffuseColor.rgb; float e=0.; if(mm==2){ vec2 q=vU/vec2(.42,.16); q.x+=.5*mod(floor(q.y),2.); float z=clamp(1.2-1.6*max(fwidth(q.x),fwidth(q.y)),0.,1.); h=vec3(.42,.205,.125)*(.82+.36*fb(vU*.6))*mix(1.,.72+.5*h21(floor(q)),z); e=1.; } else if(bos(mm)){ h=vec3(.02); e=1.; } else if((mm>=16&&mm<=33&&mm!=32)||mm>=47||mm==0){ h=vec3(.50,.45,.36)*(.78+.44*h21(floor(vU*vec2(1.1,2.2)))); e=1.; } diffuseColor.rgb=mix(diffuseColor.rgb,h,uHam*e); gEm*=1.-uHam*e; gMt*=1.-uHam*e; gRg=mix(gRg,.95,uHam*e); }` + (kes ? 'if(arka){ vec2 q=(kN.y>.5?kP.xz:abs(kN.x)>.5?kP.zy:kP.xy)/vec2(.62,.5); q.x+=.5*mod(floor(q.y),2.); float z=clamp(1.3-1.3*max(fwidth(q.x),fwidth(q.y)),0.,1.); gEm=uDol*mix(1.,.72+.5*h21(floor(q)),z*.8); diffuseColor.rgb=vec3(0.); gRg=1.; gMt=0.; gHb=0.; }' : ''))
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRg;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gMt;')
        .replace('#include <normal_fragment_maps>', TEL ? '' : 'if(gHb>0.&&vViewPosition.z<60.){ vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition); float hx=dFdx(gHb), hy=dFdy(gHb); vec3 r1=cross(dy,normal), r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2)*.03; normal=normalize(abs(dt)*normal-gr); }')
        .replace('#include <emissivemap_fragment>', kes ? 'totalEmissiveRadiance+=gEm*(arka?1.:.22);' : 'totalEmissiveRadiance+=gEm*.22;');
      if (kes) f = f.replace('#include <clipping_planes_fragment>', `if(kesl(vP3)||(uHam>.5&&vP3.y>uKes-.5&&bos(int(vM+.5)))) discard; bool arka=!gl_FrontFacing; vec3 kP=vP3, kN=vec3(0.,1.,0.);
        if(arka){ vec3 d=vP3-cameraPosition; float t=0., a=dot(cameraPosition,uDuz.xyz)-uDuz.w; if(uKes<200.&&d.y<0.&&cameraPosition.y>uKes){ t=(uKes-cameraPosition.y)/d.y; t=(uKes+kdz((cameraPosition+d*t).xz)-cameraPosition.y)/d.y; } if(a>0.){ float z=-a/dot(d,uDuz.xyz); if(z>t){ t=z; kN=uDuz.xyz; } } if(t>0.&&t<1.){ kP=cameraPosition+d*t; } }`);
      s.fragmentShader = f;
    };
    m.customProgramCacheKey = () => 'sa-dis' + (TEL ? 't' : 'm') + (kes ? 'k' : ''); return m;
  };
  return () => {
    const U = { ...ortak, uDuz: tum.uDuz, uKes: { value: 999 }, uAlt: { value: -999 }, uIc: { value: 0 }, uHam: { value: 0 }, uDol: { value: new THREE.Vector3(0.40, 0.33, 0.25) } }, golge = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    golge.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP3;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP3=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP3; uniform float uKes, uAlt, uIc; uniform vec4 uDuz;\n' + H2K + KESIM).replace('#include <clipping_planes_fragment>', 'if(kesl(vP3)) discard;'); }; golge.customProgramCacheKey = () => 'sa-golge';
    return { U, tam: kur(U, false), kesik: kur(U, true), golge };
  };
}
