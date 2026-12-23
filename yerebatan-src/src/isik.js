// Ortak isik: her sutunun dibinde bir projektor, her gozde bir tonoz isigi, su altinda zemin isigi.
export const P=4.87, WL=0.55, LIN=69, WIN=32.3;
export const colX=c=>(c-14.5)*P, rowZ=r=>(r-5.5)*P;
export const VERT=/*glsl*/`
varying vec3 vW; varying vec3 vN; varying vec2 vU; varying vec4 vS;
#ifdef USE_INSTANCING
attribute vec4 aS;
#endif
void main(){ mat4 m=modelMatrix; vS=vec4(0.);
#ifdef USE_INSTANCING
 m=modelMatrix*instanceMatrix; vS=aS;
#endif
 vec4 w=m*vec4(position,1.); vW=w.xyz; mat3 q=mat3(m); vec3 s=vec3(dot(q[0],q[0]),dot(q[1],q[1]),dot(q[2],q[2])); vN=normalize(q*(normal/s)); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const ORTAK=/*glsl*/`
varying vec3 vW; varying vec3 vN; varying vec2 vU; varying vec4 vS;
uniform vec3 uVA,uVB,uCA,uCB,uFL; uniform float uCI,uAmb,uT,uAyna;
const float P=4.87; const float WL=0.55;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
vec3 bay(vec2 c){ float a=h1(c+7.3),b=h1(c+19.1); return mix(uVA,uVB,a*a)*(.55+.75*b); }
vec3 bayS(vec2 xz){ vec2 g=xz/P+vec2(13.5,5.5)-.5, i=floor(g), f=smoothstep(.3,.7,fract(g)); return mix(mix(bay(i),bay(i+vec2(1,0)),f.x),mix(bay(i+vec2(0,1)),bay(i+vec2(1,1)),f.x),f.y); }
float zeminIsik(vec2 xz){ float n=vn(xz*.11+3.)*.65+vn(xz*.31)*.35; return smoothstep(.26,.66,n); }
vec3 aydinlat(vec3 w,vec3 n,float vk){
 vec2 g=w.xz/P+vec2(13.5,5.5), i0=floor(g); vec3 L=vec3(0.);
 for(int a=0;a<2;a++)for(int b=0;b<2;b++){ vec2 c=i0+vec2(a,b); if(c.x<0.||c.x>27.||c.y<0.||c.y>11.) continue;
  float k=h1(c+3.7); if(k<.16) continue; float an=6.2832*h1(c+11.9); vec2 cp=(c-vec2(13.5,5.5))*P;
  vec3 D=vec3(cp.x+cos(an)*1.05,.8,cp.y+sin(an)*1.05)-w; float d=length(D); D/=d; float win=1.-smoothstep(.55,1.,length(w.xz-cp)/P);
  float up=smoothstep(.05,.55,-D.y+.25); L+=mix(uCA,uCB,h1(c+5.1))*uCI*max(dot(n,D),0.)*up*win*6.2/(1.+.78*d*d); }
 vec3 B=bayS(w.xz); float asagi=max(-n.y,0.), yan=1.-abs(n.y);
 L+=B*vk*(.18+.82*asagi)*smoothstep(5.8,9.2,w.y);
 L+=B*.17*yan*smoothstep(1.,7.6,w.y)*(1.-smoothstep(8.2,9.,w.y));
 L+=uFL*zeminIsik(w.xz)*(.30*asagi+.34*yan)*exp(-max(w.y-WL,0.)*.62);
 L+=mix(uCA,uCB,vn(w.xz*.07))*uCI*.17*yan*smoothstep(8.4,1.,w.y)*(.55+.45*dot(n.xz,normalize(vec2(-.8,.6))));
 return L+uAmb*mix(uVA,vec3(1.),.45)*(.55+.45*n.y); }
vec3 nmap(sampler2D t,vec2 u,vec3 n,float k){ vec3 q0=dFdx(vW),q1=dFdy(vW); vec2 s0=dFdx(u),s1=dFdy(u); vec3 a=cross(q1,n),b=cross(n,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec3 x=texture2D(t,u).xyz*2.-1.; x.xy*=k; return normalize(T*m*x.x+B*m*x.y+n*x.z); }
vec3 sis(vec3 c){ float d=length(cameraPosition-vW); return mix(c,uVA*.012+uFL*.004,1.-exp(-d*.0075)); }
`;
export const SON=`\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;
// Renkler dogrusal: tonoz A/B, sutun A/B, zemin, sutun gucu, ortam
export const ISIKLAR=[
 {ad:['Turuncu ve turkuaz','Orange and turquoise'],VA:[2.0,1.10,.52],VB:[2.25,1.52,.70],CA:[.50,.66,.80],CB:[.78,.70,.72],FL:[.20,.80,.74],CI:.85,Amb:.045},
 {ad:['Kehribar','Amber'],VA:[1.7,.80,.34],VB:[1.75,1.0,.42],CA:[1.1,.94,.90],CB:[1.25,1.0,.55],FL:[.16,.09,.05],CI:1.25,Amb:.034},
 {ad:['Zümrüt','Emerald'],VA:[.30,1.30,1.10],VB:[.42,1.55,1.20],CA:[.80,.68,.60],CB:[.45,.85,.80],FL:[.14,.66,.30],CI:.85,Amb:.034},
 {ad:['Beyaz','White'],VA:[.74,.64,.56],VB:[.86,.76,.66],CA:[1.15,1.10,1.0],CB:[1.2,1.17,.9],FL:[.12,.10,.075],CI:1.5,Amb:.040}];
