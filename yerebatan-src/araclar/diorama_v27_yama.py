# basilica_cistern_3d.html uzerine v2.7 yamasi: fotograflara gore bicim duzeltmesi (kil gorunum ayni)
import re,sys,subprocess
S='/home/claude/visuals/basilica_cistern_3d.html'
s=subprocess.run(['git','-C','/home/claude/visuals','show','b459678:basilica_cistern_3d.html'],capture_output=True).stdout.decode('utf8')
def d(a,b,kac=1):
    global s
    n=s.count(a); assert n==kac,(n,a[:90]); s=s.replace(a,b)
Y=open('/home/claude/yb/app/src/yapi.js',encoding='utf8').read()
def al(bas,son): i=Y.index(bas); return Y[i:Y.index(son,i)]
yard=al('const rnd=','/* ---- sütun')+al("function oyma(a,y)","export function gozyasi")+al('const e=1.35','export const yoldaMi')
yard=yard.replace('export function','function').replace('export const','const').replace('T.','THREE.')
yard=yard.replace('const e=1.35, bx=','const e=1.35, bxx=').replace('bx(','bxx(').replace('bxxx','bxx')
YB="/* v2.7 (24.12.2026): fotoğraf ve videolara göre biçimler; yerebatan/ iç gezinti modeliyle ortak */\nconst YB=(()=>{const BAS_Y=6.72,SPR=7.5,YARIM=0.6;"+yard+"""
 const govde=()=>{const pr=[[.45,.445],[.58,.44],[.64,.40],[6.50,.358],[6.53,.39],[6.66,.39],[6.72,.37]];return yuzey(pr.length-1,16,(a,b)=>{const [y,q]=pr[Math.round(a*(pr.length-1))],t=b*Math.PI*2;return [Math.cos(t)*q,y,Math.sin(t)*q];},true);};
 const kaide=[()=>birlestir([kutu(1.42,.34,1.42,0,0,0),kutu(1.18,.62,1.18,0,.34,0),kutu(1.28,.09,1.28,0,.90,0)]),
  ()=>birlestir([kutu(1.36,.60,1.36,0,0,0),halka([[.60,.60,2],[.70,.64,2],[.80,.60,2],[.86,.50,2],[.95,.55,2],[1.04,.50,2],[1.06,.42,2]],16)]),
  ()=>birlestir([kutu(1.40,.58,1.40,0,0,0),halka([[.58,.66,9],[.78,.62,6],[.96,.55,3],[1.08,.45,2]],16)])];
 const yastik=()=>birlestir([halka([[BAS_Y,.38,2],[BAS_Y+.16,.49,2.4],[BAS_Y+.34,.58,3.6],[BAS_Y+.52,.63,7],[SPR,.655,14]],20),kutu(1.3,.02,1.3,0,SPR-.02,0)]);
 const korint=()=>{const L=[],A=BAS_Y,H=.5;L.push(halka([[A,.37,2],[A+H*.55,.40,2],[A+H,.50,3]],14));
  const yaprak=(t,y,h,w,r0,cik)=>L.push(yuzey(4,2,(a,b)=>{const q=(b-.5)*2,kiv=a>.7?(a-.7)/.3:0,en=w*(1-.5*a*a),r=r0+cik*Math.pow(a,2.2)+.05*(1-q*q),yy=y+h*(a-.3*kiv*kiv),k=t+q*en/r;return [Math.cos(k)*r,yy,Math.sin(k)*r];}));
  for(let i=0;i<8;i++){yaprak(i/8*Math.PI*2,A+.02,.24,.14,.375,.12);yaprak((i+.5)/8*Math.PI*2,A+.10,.34,.14,.385,.18);}
  for(let i=0;i<4;i++){const t=(i+.5)/4*Math.PI*2,g=new THREE.SphereGeometry(.075,6,4);g.translate(Math.cos(t)*.64,A+H-.05,Math.sin(t)*.64);L.push(g);}
  L.push(halka([[A+H,.55,7],[A+H+.10,.59,9],[A+H+.13,.56,9],[SPR,.655,14]],16));return birlestir(L);};
 const c=.5-YARIM/P,E=(u,y0,h)=>y0+h*Math.sqrt(Math.max(0,1-u*u)),Y1=SPR+.24,A1=CROWN-.55-Y1;
 const kemer=(n=14)=>{const L=[],u=i=>-Math.cos(i*Math.PI);L.push(yuzey(n,1,(a,b)=>{const x=u(a);return [x*c,E(x,SPR,SOF-SPR),(b*2-1)*YARIM,a*3,b];}));
  for(const q of [-1,1])L.push(yuzey(n,1,(a,b)=>{const x=u(a),y0=E(x,SPR,SOF-SPR),y1=E(x,Y1,A1)+.02;return [x*c,y0+(y1-y0)*b,q*YARIM,a*3,b*.3];},q>0));
  L.push(yuzey(n,1,(a,b)=>{const x=u(a);return [x*c,E(x,Y1,A1)+.02,(b*2-1)*YARIM,a*3,b];},true));
  for(const q of [-1,1])L.push(kutu(.5-c,Y1-SPR+.02,YARIM*2,q*(.5+c)/2,SPR,0));return birlestir(L);};
 const tonoz=(n=18)=>yuzey(n,n,(i,j)=>{const cl=v=>Math.max(-1,Math.min(1,v/c)),q=v=>v<.12?-.5+v/.12*(.5-c):v>.88?c+(v-.88)/.12*(.5-c):-Math.cos((v-.12)/.76*Math.PI)*c,u=q(i),v=q(j),a=cl(u),b=cl(v),f=Math.sqrt(1-a*a),g=Math.sqrt(1-b*b);return [u,Y1+A1*(f+g-f*g)+.55*f*g,v,(a+1)/2,(b+1)/2];});
 const gozyasi=()=>yuzey(400,168,(a,b)=>{const y=.45+(BAS_Y-.45)*a,t=b*Math.PI*2,r=.42-.03*a+oyma(b,y)*1.35;return [Math.cos(t)*r,y,Math.sin(t)*r];},true);
 const gomlek=()=>birlestir([halka([[0,.98,7],[.5,.92,5],[1.1,.76,2.4],[1.6,.70,2],[6.1,.68,2],[6.6,.72,2.4],[7.1,.86,6],[7.5,.90,12]],18)]);
 /* iç içe kare tuğla sıraları: tonozun tam altından çekilen fotoğraftaki örgü */
 const tonozDoku=()=>{const W=512,k=cnv(W,W),x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,W);const N=17,h=W/2/N;for(let r=0;r<N;r++){const a=r*h,b=W-a;for(let s=0;s<4;s++){x.save();x.translate(W/2,W/2);x.rotate(s*Math.PI/2);x.translate(-W/2,-W/2);const L=b-a,m=Math.max(1,Math.round(L/46));for(let q=0;q<m;q++){const w=L/m,ox=(r%2)*w*.5;x.fillStyle=`rgba(140,78,48,${(.10+rnd(r*7+s,q)*.26).toFixed(3)})`;const x0=Math.max(a+h,a+q*w+ox+1.5),x1=Math.min(b-h*.2,a+(q+1)*w+ox-1.5);if(x1>x0)x.fillRect(x0,a+2,x1-x0,h-4);}x.restore();}}
  const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;};
 /* 98 Korint başlık: sayı kaynaktan, tek tek yerleri bilinmiyor */
 const sira=Array.from({length:336},(_,i)=>i).sort((a,b)=>rnd(a,3)-rnd(b,3)),KOR=new Set(sira.slice(0,98)),KT=i=>Math.floor(rnd(i,11)*3)%3;
 return {rnd,yuzey,birlestir,halka,kutu,govde,kaide,yastik,korint,kemer,tonoz,gozyasi,gomlek,tonozDoku,KOR,KT,kenarlar,BAS_Y,SPR};})();
"""
d("/* v2.2: Corinthian-type capital (bell","XX_KONUM/* v2.2: Corinthian-type capital (bell"); s=s.replace('XX_KONUM',YB)
# --- sutunlar
i=s.index("const CG=colGeo()"); j=s.index("/* arches (flat brick",i)
s=s[:i]+"""const CG=[...YB.kaide.map(f=>f()),YB.govde(),YB.yastik(),YB.korint()], CK=['b0','b1','b2','s','cy','ck'], CM=[mat('cols',COL.stone),mat('cols',COL.stone),mat('cols',COL.stone),mat('cols',COL.col),mat('cols',COL.cap),mat('cols',COL.cap)];
const COLIM=CG.map((g,i)=>{const im=new THREE.InstancedMesh(g,CM[i],NC);im.castShadow=i<5;im.receiveShadow=true;im.frustumCulled=false;im.userData.k=CK[i];ROOT.add(im);return im;});
const colHide=(k,i)=>(k[0]==='b'&&(MED_IDX.includes(i)||+k[1]!==YB.KT(i)))||(k==='s'&&i===TEAR_IDX)||(k==='cy'&&YB.KOR.has(i))||(k==='ck'&&!YB.KOR.has(i));
"""+s[j:]
d("COLIM.forEach((im,j)=>{if(j===0&&MED_IDX.includes(i)){im.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));return;}if(j===1&&i===TEAR_IDX){im.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));return;}","COLIM.forEach(im=>{const k=im.userData.k;if(colHide(k,i)){im.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));return;}")
d("if(j===1&&MED_IDX.includes(i))","if(k==='s'&&MED_IDX.includes(i))")
d("makeScale(1,(6.95-MED_SHAFT0)/6.5,1)","makeScale(1,(YB.BAS_Y-MED_SHAFT0)/(YB.BAS_Y-0.45),1)")
# --- kemer, tonoz
d("const AG=archGeo(), VG=vaultGeo();","const AG=YB.kemer(), VG=YB.tonoz();")
d("const tv=brickTex(14,5);tv.repeat.set(1,1);","const tv=YB.tonozDoku();")
d("const ta=brickTex(6,3);ta.repeat.set(1.2,1.6);","const ta=brickTex(12,2);ta.center.set(0.5,0.5);ta.rotation=Math.PI/2;ta.repeat.set(1,0.8);")
# --- gomlek, gergi
d("cyl(p.g,mat('conc',COL.conc),0.72,0.78,CH-0.4,0,0,0,18);p.code=k;","mesh(YB.gomlek(),mat('conc',COL.conc),0,0,0,p.g);p.code=k;")
d("bx(TIES.g,m,2*LIN,0.16,0.16,0,CH-0.15,rowZ(r),0.02,1)","bx(TIES.g,m,2*LIN,0.09,0.09,0,7.58,rowZ(r),0.02,1)")
d("bx(TIES.g,m,0.16,0.16,2*WIN,colX(c),CH-0.15,0,0.02,1)","bx(TIES.g,m,0.09,0.09,2*WIN,colX(c),7.58,0,0.02,1)")
# --- gozyasi: oyma gercek kabartma
i=s.index("  const dt=new THREE.CanvasTexture(TEAR_H);"); j=s.index("  /* small saffron ring",i)
s=s[:i]+"  const m=mat('tear','#E9DBC4',{r:0.8});mesh(YB.gozyasi(),m,0,0,0,p.g); /* v2.7: göz, damla, kaş ve dalgalı dallar yakın plan fotoğraflardan, gerçek kabartma */\n"+s[j:]
# --- yan yatan bas: ters basin taramasi yan cevrilmis
d("mesh(g.core,mc,0,0,0,p.g);\n      MED.push(p);return;}","mesh(g.core,mc,0,0,0,p.g);MEDS={g:g.scan,m:ms};\n      MED.push(p);return;}\n    if(k==='east'&&MEDS){const pp=MEDS.g.attributes.position,ix=MEDS.g.index.array,oo=[];for(let q=0;q<ix.length;q+=3)if(pp.getY(ix[q])<0.97&&pp.getY(ix[q+1])<0.97&&pp.getY(ix[q+2])<0.97)oo.push(ix[q],ix[q+1],ix[q+2]);\n      const gg=MEDS.g.clone();gg.setIndex(oo);const o=mesh(gg,MEDS.m,0.5,0.88,0,p.g);o.rotation.z=Math.PI/2; /* v2.7: temsilî — bu başın ayrı taraması yok */\n      mesh(YB.birlestir([YB.kutu(0.92,1.6,1.0,0,0.02,-0.17),YB.halka([[1.6,0.52,14],[1.7,0.44,14],[1.9,0.43,14],[1.95,0.5,14],[2.02,0.5,14],[2.06,0.46,2]],16)]),mat('medusa','#BCAB92'),0,0,0,p.g);MED.push(p);return;}")
d("const MED=[];{const mFace","let MEDS=null;const MED=[];{const mFace")
d("S12:{name:\"[S12] Medusa başı 3B taraması: Doğancan Işık (Polycam LiDAR, 19.08.2024) / Medusa head 3D scan: Doğancan Işık (Polycam LiDAR, 19.08.2024)\"","S12:{name:\"[S12] Medusa başı 3B taraması: Doğancan Işık (Polycam LiDAR, 19.08.2024). Yan yatan baş, bu taramanın yan çevrilmiş hâlidir (temsilî) / Medusa head 3D scan: Doğancan Işık (Polycam LiDAR, 19.08.2024). The sideways head is this same scan turned on its side (illustrative)\"")
# --- su: sig suda doseme gorunsun, turkuaza yakin
d("vec3 shal=vec3(0.06,0.40,0.52)","vec3 shal=vec3(0.05,0.44,0.50)")
d("diffuseColor.a=clamp(mix(0.68,0.88,dk)+0.06*mid-0.2*pl*(1.0-dk),0.45,0.93)*opacity/0.8;","diffuseColor.a=clamp(mix(0.50,0.88,dk)+0.06*mid-0.2*pl*(1.0-dk),0.30,0.93)*opacity/0.8;")
# --- bugunku yuruyus yolu: genis duz platformlar
i=s.index("const WALK22B=walkway("); j=s.index("/* 2016–22 stainless-steel ties",i)
s=s[:i]+"""const WALK22=part('walk22',0,0,0,1);{const {kenar,hucre}=YB.kenarlar(),D=0.86,m=mat('walk22',COL.walkN),mr=mat('walk22','#9BA6B2'),L=[];
  mesh(YB.birlestir(hucre.map(h=>YB.kutu(h[2]-h[0],0.16,h[3]-h[1],(h[0]+h[2])/2,D-0.16,(h[1]+h[3])/2))),m,0,0,0,WALK22.g);
  kenar.forEach(([x0,z0,x1,z1])=>{const w=Math.abs(x1-x0),q=Math.abs(z1-z0),l=w+q;L.push(YB.kutu(w||0.07,0.06,q||0.07,(x0+x1)/2,D+0.95,(z0+z1)/2));const n=Math.max(1,Math.round(l/2.4));for(let i=0;i<=n;i++)L.push(YB.kutu(0.06,0.95,0.06,x0+(x1-x0)*i/n,D,z0+(z1-z0)*i/n));});mesh(YB.birlestir(L),mr,0,0,0,WALK22.g);}
const WALK22B=part('walk22b',0,0,0,1); /* v2.7: Medusa kolu ana yola katıldı */
"""+s[j:]
d("const DRYZ={x0:colX(27.45)","const DRYZ={x0:63.95")
d("I([-2.2*P,2.0,0.75*P],[3.5*P,3.2,1.5*P],50,[4.2*P,0,0.15*P],0,0)","I([-2.2*P,2.5,0],[3.5*P,3.5,0.5*P],54,[4.2*P,0,0],0,0)")
d("/* ===== Yerebatan Sarnıcı v2 — DATA MODEL","/* ===== Yerebatan Sarnıcı v2.7 — DATA MODEL")
d(".replace(/\\{(\\w+)\\}/g,(m,k)=>N[k]?HT(k):m);}",".replace(/\\{(\\w+)\\}/g,(m,k)=>N[k]?HT(k):m).replace(/≈\\s*≈/g,'≈');}")
open(S,'w',encoding='utf8').write(s); print('tamam',len(s))
