// Shaders of the far land, the roadside objects and the skater
import { COMMON, SKY, WISP } from './glsl.js';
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
  // layered basalt: the old lava flows lie level, and their broken edges stand out of the snow as dark bands; below them scree and single crags
  float lay=P.y+(fbm(P.xz*.0011)-.5)*70., al=mix(P.x,P.z,smoothstep(.35,.65,hx)); vec4 b1=N2(vec2(al*.0016,lay*.0100)), b2=N2(vec2(al*.0061+.3,lay*.034)); float edge=b1.g*.50+b2.b*.34+N2(P.xz*.019).b*.16;
  float grit=(.77-r1.r)*.42+(.77-r2.r)*.40+(fine-.5)*.10;   // broken edges: snow lies on every ledge, so a band is never one plain patch
  float crag=smoothstep(.545,.600,edge+grit+vLap*.004)*smoothstep(.045,.13,slope+.04*(mid-.5)), stone=smoothstep(.555,.615,N2(P.xz*.0125).b*.50+N2(P.xz*.034+.4).b*.30+N2(P.xz*.09+.7).b*.20+grit*.5)*smoothstep(.025,.09,slope)*.9;
  bare=max(bare,max(crag,stone));
  float carve=N2(vec2(al*.0075,lay*.085)).b*.55+N2(vec2(al*.026,lay*.27+.2)).b*.45;   // drifts and hollows that follow the slope
  vec3 snow=domeLight(nn,.82+.18*r1.b)*(.94+.12*big)*mix(1.,max(.40+1.18*carve,.3),smoothstep(.008,.04,slope))*mix(vec3(.90,1.,1.115),vec3(.69,.83,1.00),smoothstep(.015,.09,slope)), rock=mix(vec3(.070,.077,.094),vec3(.115,.100,.084),smoothstep(.40,.8,big))*(.45+1.0*r2.r)*domeLight(n,.8);   // grey basalt, and the ochre of old lava and withered grass
  vec3 c=mix(snow,rock,bare*.92);
  float glint=pow(max(dot(reflect(-V,nn),uSun),0.),70.); c+=uSunC*gSun*glint*.16*(1.-bare);                   // snow glints towards the sun: a narrow path under it
  gl_FragColor=vec4(atmos(c,vW,real),1.); }
#else
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(P-vec3(0.)); float slope=1.-n.y;
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05); 
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx)); vec3 rt=R(P.xz/56.); { float top=smoothstep(.17,.05,slope); r1=mix(r1,R(P.xz/82.+.11),top); r2=mix(r2,R(P.xz/31.+.43),top); }   // gentle ground is seen from above: painted from the side, its texture would smear down the slope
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
    float e=(N2(P.xz*.0016+P.y*.003).r-.5)*.30; float w=smoothstep(.0,.20,uv.x+e*.6*step(uv.x,.5))*smoothstep(1.,.80,uv.x+e*.6*step(.5,uv.x))*yv*smoothstep(.0,.03,uv.y)*rg*smoothstep(.02,.11,dot(n,-normalize(q))); if(uv.x<=0.||uv.x>=1.||uv.y<=0.) w=0.;   // only on what faced the camera: on land seen edge-on the picture would smear
    c=mix(c,texture(uPhoto,clamp(uv,.002,.998)).rgb,w); }
  vec3 dir=normalize(vW-uCam); vec3 col=atmos(c,vW,real*.8);
  if(uAtm.w>0.){ float el=asin(dir.y); float hide=smoothstep(1500.,2700.,real)*smoothstep(.030,.075,el+(fbm(vec2(atan(dir.x,-dir.z)*2.,el*5.))-.5)*.04); col=mix(col,skyCol(dir),sat(hide)*uAtm.w); }
  gl_FragColor=vec4(OUT(col),1.); }
#endif
`;
export const skVS =
  'precision highp isampler2DArray;' +
  COMMON +
  `
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[12]; uniform vec2 uWk[12]; uniform vec2 uFl; uniform int uNG,uFF; uniform float uDS; uniform vec4 uCa[12],uCb[12]; uniform float uRip;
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
 // the wind runs over the cloth in small waves: over sleeves, hem and hood of the jacket, over the trousers below the knee
 if(id<uNG&&uRip>0.){ float lo=vM<.5?max(smoothstep(28.,50.,abs(position.x)),smoothstep(116.,98.,position.y))*.9+.1:(vM<1.5?.75:smoothstep(66.,30.,position.y)); vec3 k1=vec3(.31,.52,-.24),k2=vec3(-.43,.38,.47); float p1=dot(position,k1)+uTime*47.,p2=dot(position,k2)+uTime*61.+sin(position.y*.21+uTime*9.)*1.3, A=uRip*lo; n=normalize(n); d+=n*(A*(.6*sin(p1)+.4*sin(p2))); vec3 gr=(k1*cos(p1)*.6+k2*cos(p2)*.4)*A; n-=(gr-n*dot(gr,n)); }
 P+=qr(q,d); n=qr(q,n);
 // tumbling, up and down change all the time: how open a point is comes with the shape and from where his limbs are now, what it sees there - sky, or the ground darkened by himself - follows from where it faces
 if(open>0.){ vec3 u=normalize(n),x=P*.01; float y=.5+.5*u.y;
  if(aMat<6.5) for(int i=0;i<11;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,e=a+b*clamp(dot(x-a,b)/dot(b,b),0.,1.)-x; float l=dot(e,e); open*=max(.02,1.-1.2*max(0.,dot(e,u))*inversesqrt(l)*min(1.,uCa[i].w*uCa[i].w/l)); }
  sg+=min(open*1.5,1.)*vec2(y,(1.-y)*mix(.22,1.,smoothstep(0.,70.,P.y))); }
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const skFS =
  COMMON +
  WISP +
  /* glsl */ `
in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC;
uniform sampler2D aA,aN,bA,bN,uIrr,uGls; uniform vec3 uGc; uniform float uSnowy,uAir,uCaked; uniform vec4 uTint;
// vM, the material: 0 jacket, 1 hood, 2 trousers, 3 skin, 4 cap, 5 socks and gloves, 6 shoes, 7 deck, 8 trucks, 9 wheels
vec2 llUV(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, asin(clamp(d.y, -1., 1.)) / PI + .5); }
#ifdef LIT
uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh;
// does the sun reach this point, or does he stand in his own light: the picture the sun has of him, read eight times round the point
float ownShadow(vec3 g) {
  vec3 p = (uShM * vec4(vW + g * .016, 1.)).xyz * .5 + .5; if (min(p.x, p.y) < .002 || max(p.x, p.y) > .998) return 1.;
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, s = 0.; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.), t = float(i) * 2.39996; s += step(p.z - .0005, texture(tShadow, p.xy + m * vec2(cos(t), sin(t)) * (r * .011 / uSh.y)).r); }
  return s / 8.;
}
#endif
// sunlight mirrored by a rough surface (GGX), against sunlight on snow = 1
float glossy(vec3 n, vec3 V, vec3 L, float ro) {
  vec3 h = normalize(V + L); float a = ro * ro, nh = sat(dot(n, h)), nl = sat(dot(n, L)), nv = sat(dot(n, V)) + .02, k = a * .5, d = nh * nh * (a * a - 1.) + 1.;
  return (.04 + .96 * pow(1. - sat(dot(V, h)), 5.)) * a * a / (d * d) * nl / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
}
void main() {
  // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
  float zv = 1. / gl_FragCoord.w, push = vM < 2.5 ? (gl_FrontFacing ? 0. : .055) + (1. - smoothstep(.02, .20, vSG.x + vSG.y)) * .022 : 0.; gl_FragDepth = gl_FragCoord.z + .12 * (1. / zv - 1. / (zv + push));
  bool A = vM < 2.5; float bk = gl_FrontFacing ? 1. : -1.; vec3 ng = normalize(vN) * bk, n = ng, nm = A ? texture(aN, vUv).rgb : texture(bN, vUv).rgb, al = lin(A ? texture(aA, vUv).rgb : texture(bA, vUv).rgb); float ro = nm.b; if (vM > 6.5 && vM < 7.5) ro = mix(ro, 1., smoothstep(.4, .8, ng.y)); // the grip tape on the deck is matt
  // under the open sky the dark denim and the wool cap need a little more light to be seen at all; in the sun they stay dark
#ifdef LIT
  const float dark = .8;
#else
  const float dark = 1.;
#endif
  al *= vM < 1.5 ? vec3(1.0, .70, .70) : (vM < 2.5 ? vec3(1.32, 1.34, 1.38) * dark : (vM > 3.5 && vM < 4.5 ? vec3(1.35 * dark) : (vM > 5.5 && vM < 6.5 ? vec3(1.15) : vec3(1.)))); if (uTint.a > 0. && vM < 1.5) al = mix(al, uTint.rgb * al.r, uTint.a);
  vec2 m = (nm.rg * 2. - 1.) * (A ? 1.15 : 1.);
  { vec3 dp1 = dFdx(vW), dp2 = dFdy(vW); vec2 du1 = dFdx(vUv), du2 = dFdy(vUv); vec3 p2 = cross(dp2, n), p1 = cross(n, dp1), T = p2 * du1.x + p1 * du2.x, B = p2 * du1.y + p1 * du2.y; float iv = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); n = normalize(T * iv * m.x - B * iv * m.y + n * sqrt(max(.05, 1. - dot(m, m)))); }
  vec3 V = normalize(uCam - vW); if (dot(n, V) < .02) n = normalize(n + V * (.02 - dot(n, V)));
  // how much of the sky and of the ground this point sees: traced beforehand for the pose; the folds of the normal map share it out anew
  float S = vSG.x, G = vSG.y; { float t = S + G, k = vM > 5.5 ? 1.25 : pow(t, .55) * 1.02; S *= k; G *= k; if (vM > 5.5) { S = S * 1.2 + .04; G = G * 1.25 + .07; } if (vM > 8.5) G += .05; } if (bk < 0.) { bool leg = vM > 1.5 && vM < 2.5; S *= leg ? .45 : .30; G *= leg ? .80 : .45; }
  float occ = sat(1. - S - G), up = n.y - ng.y, s = S * max(0., 1. + up * 1.05), g = G * max(0., 1. - up * .95);
  // the sky is not the same all round: warm towards the low sun, blue behind. Its light by the way the cloth faces, against what falls on the open ground
  vec3 flat_ = max(texture(uIrr, vec2(.5, .97)).rgb, vec3(1e-4)), dir = texture(uIrr, llUV(n)).rgb / flat_; dir = mix(vec3(dot(dir, vec3(.3, .6, .1))), dir, .8);
  float rough = mix(.34, .85, ro); { vec3 u = dFdx(ng), v = dFdy(ng); rough = sqrt(sqrt(min(1., rough * rough * rough * rough + min(1.2 * (dot(u, u) + dot(v, v)), .30)))); } // where the surface turns within a single pixel the sun's mirror image spreads out: no glints one pixel wide
  vec3 r = reflect(-V, n), gr = uGc, sky, L, env = texture(uGls, llUV(normalize(vec3(r.x, max(r.y, .03), r.z)))).rgb;
#ifdef LIT
  sky = uSkyC * 1.3 * dir; float nl = max(dot(n, uSun), 0.), open = uSunK * ownShadow(ng) * smoothstep(-.06, .10, dot(ng, uSun)), rim = pow(1. - sat(dot(ng, V)), 3.) * sat(dot(-V, uSun));
  vec3 sun = uSunC * 1.18; L = sky * s + gr * g * .80 + sun * (nl * open + (vM < 1.5 ? .06 : vM > 3.5 && vM < 5.5 ? .10 : .02) * rim * uSunK * smoothstep(0., .3, S)); // the last: light that comes through the edge of the padded cloth
#else
  sky = lin(mix(uSkyLow, uSkyTop, .45)) * dir; float key = pow(sat(dot(n, normalize(uSun + vec3(-.55, -.15, .25))) * .66 + .34), 2.);
  L = sky * s * .92 + gr * g * .66 + lin(uLit) * key * .74 * smoothstep(.02, .50, S);
#endif
  vec3 bounce = mix(sky, gr, .5) * occ * .55, c = al * (L + bounce * (al * 1.6 + .05));
  // mirrored light: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
  float metal = vM > 7.5 && vM < 8.5 ? 1. : 0., nv = mix(sat(dot(ng, V)), sat(dot(n, V)), vM < 2.5 ? .35 : .6), rs = mix(.18, .75, ro); env = mix(gr * .62, env, smoothstep(-rs, rs, r.y + .05));
  float F = (.035 + .62 * pow(1. - nv, 5.) * (1. - ro * .85)) * (vM > 6.5 && vM < 7.5 ? 1. - .7 * smoothstep(.4, .8, ng.y) : 1.), so = sat((S + G) * 1.35 - .12); so *= so * (1. - .75 * smoothstep(.18, .55, length(m)));
  c += env * so * mix(vec3(F * (1.25 - ro * .75) * (vM < 1.5 ? 1.55 : 1.)), al * 1.35, metal); c *= 1. - metal * .45;
#ifdef LIT
  c += sun * open * min(glossy(n, V, uSun, rough), uAir > 0. ? 1. : 2.) * mix(vM < 1.5 ? 1.1 : vM > 6.5 && vM < 7.5 && ng.y > .6 ? .15 : .8, 1.6, metal);
#else
  c += lin(uLit) * so * pow(sat(dot(r, uSun)), mix(26., 3., ro)) * .35 * mix(vec3(F * (1.25 - ro * .75) * (vM < 1.5 ? 1.55 : 1.)), al * 1.35, metal);
#endif
  float fz = vM < 2.5 && vM > 1.5 ? .10 : (vM > 3.5 && vM < 5.5 ? .12 : .03); c += mix(gr, sky, .5) * (al * .6 + .02) * pow(1. - nv, 2.5) * fz * 4. * (S + G);
  // a few flakes that settled on hood, shoulders and cap
  float up2 = smoothstep(.70, .98, ng.y) * smoothstep(.34, .52, S); vec3 q = vL * .55; float f1 = N2(q.xz * .021 + q.y * .013).b, f2 = N2(q.xz * .36 + q.yx * .29).g, f3 = N2(q.zx * .93 + q.yz * .61).r;
  float sn = smoothstep(.60, .86, f1 * .34 + f2 * .36 + f3 * .36 + uSnowy * .08) * up2 * uSnowy * step(vM, 4.5) * step(.5, abs(vM - 3.));
  // after a fall the snow he rolled in sticks to him in patches, and the wind of the ride takes it off again
  if (uCaked > 0. && vM < 6.5) { float th = .74 - .19 * sqrt(uCaked), h = (N2(q.xy * .028).b + N2(q.zy * .031 + .4).b) * .23 + N2(vec2(q.x * .8 + q.y * .6, q.y * .8 - q.x * .6) * .075 + q.z * vec2(.053, .031)).b * .54 + (ng.y + .2) * .02;
    sn = max(sn, (smoothstep(th, th + .06, h) * 1.5 + smoothstep(th - .10, th + .05, h) * .35) * smoothstep(0., .08, uCaked) * (vM > 2.5 && vM < 3.5 ? .4 : 1.)); }
#ifdef LIT
  c = mix(c, .85 * (sky * S * 1.2 + gr * G + sun * nl * open), sn * .55);
#else
  c = mix(c, (sky * S * 1.2 + gr * G) * .80, sn * .55);
#endif
  c *= uDim;
  vec4 low = before(vW); c = c * low.a + low.rgb; // the snow that streams past his feet
  if (uAir > 0.) c = FIN(c, vW, length(vW - uCam)); // anybody but the one the camera follows stands in the haze like the land around him
  oC = vec4(max(c, 0.), 1.);
}`;
// the soft shadow under him: stored for every standing pose; for a fall worked out from his limbs and the board as capsules
export const gshVS =
  COMMON + `uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
export const gshFS = /* glsl */ `precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC;
uniform sampler2DArray tG; uniform int uK[12], uFF; uniform vec2 uWk[12]; uniform vec4 uCa[12], uCb[12]; uniform float uHalf, uGR, uA;
float free(vec3 p) { float o = 1.; for (int i = 0; i < 12; i++) { vec3 a = uCa[i].xyz, b = uCb[i].xyz - a; float r = uCa[i].w, h = clamp(dot(p - a, b) / dot(b, b), 0., 1.); vec3 d = a + b * h - p; float l = length(d), k = clamp(1. - max(0., d.y) * r * r / (l * l * l), 0., 1.); o *= k * sqrt(k); } return o; }
// share of the sky a level plate hides from a point under it: one corner of the sum
float corner(vec2 q) { vec2 r = inversesqrt(1. + q * q); return (q.x * r.x * atan(q.y * r.x) + q.y * r.y * atan(q.x * r.y)) * .15915494; }
// close to the ground the stored shadow is too coarse: the deck as a plate, the four wheels as balls
float under(vec2 p) {
  vec3 a = uCa[11].xyz, b = uCb[11].xyz, m = (a + b) * .5; vec2 z = normalize(a.xz - b.xz), q = p - m.xz, l = vec2(dot(q, vec2(z.y, -z.x)), dot(q, z)); float h = max(m.y - .012, .02);
  vec2 u = (vec2(.112, .50) - l) / h, v = (vec2(-.112, -.50) - l) / h; float o = 1. - clamp(corner(u) - corner(vec2(v.x, u.y)) - corner(vec2(u.x, v.y)) + corner(v), 0., 1.);
  float up = smoothstep(.34, .16, m.y); for (int i = 0; i < 4; i++) { vec3 d = vec3((i & 1) == 0 ? .098 : -.098, .034, (i & 2) == 0 ? .37 : -.37) - vec3(l.x, 0., l.y); float r2 = .036 * .036 / dot(d, d); o *= 1. - up * min(.97, 1.15 * r2 * d.y / length(d)); }
  return o; }
void main() {
  float g = 0., f = 0.; vec2 u = vP / (2. * uGR) + .5; for (int i = 0; i < 12; i++) { if (uWk[i] == vec2(0.)) break; float w = (uWk[i].x + uWk[i].y) * .5; if (uK[i] < uFF) g += texture(tG, vec3(u, float(uK[i]))).r * w; else f += w; }
  if (f > 0.) g += f * free(vec3(vP.x, 0., vP.y)); g = clamp(min(g, under(vP) * mix(1., g, .35)), 0., 1.);
  float e = max(abs(vP.x), abs(vP.y)) / uHalf, a = (1. - pow(g, .85)) * smoothstep(1., .72, e) * uA; oC = vec4(vec3(.0001, .0002, .0003) * a, a); }`;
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
