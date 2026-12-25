/* ================= Köprüler ve iskeleler (tek parça geometri: telefonda az çizim çağrısı) ================= */
// s: asma köprü (y: Yavuz Sultan Selim, eğik halatlı), g: alçak köprü, h: Haliç köprüsü, m: metro köprüsü (yalnızca görsel)
const BRS=BRIDGES.map((b,i)=>({n:b.n,p:b.p,k:i<3?'s':i<5?'g':'h',y:i===0})).concat([{n:METRO_BR.n,p:METRO_BR.p,k:'m'}]);
const BRLAB=[];let TRAIN=null;
function buildBridges(){const K=Kit(),HG=[],steel='#c9cbc8',dark='#6b6862',road='#4a4a49';
  for(const b of BRS){
    const [x0,z0,x1,z1]=b.p,L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,phi=Math.atan2(uz,ux);
    const W2L=(s,zl)=>[x0+s*ux-zl*uz,z0+s*uz+zl*ux];
    const add=(geo,c,x,y,z)=>{const[wx,wz]=W2L(x,z);K.add(geo,c,wx,y,wz,-phi)};
    const box=(w,h,d,x,y,z,c)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z);
    const line=(ax,ay,az,bx,by,bz)=>{const[a1,a2]=W2L(ax,az),[b1,b2]=W2L(bx,bz);HG.push(a1,ay,a2,b1,by,b2)};
    let H;
    if(b.k==='s'){
      H=46;const ext=90,TL=H+(b.y?62:44),tw=[8,L-8];
      box(L+2*ext,2.2,18,L/2,H,0,road);box(L+2*ext,3,15,L/2,H-2.4,0,steel);for(const s of[-1,1])box(L+2*ext,2,.5,L/2,H-.15,s*9.1,steel);
      for(const s of[-1,1])box(L+2*ext,1.1,.5,L/2,H+1.7,s*8.8,steel); // korkuluk
      for(const tx of tw){const [wx,wz]=W2L(tx,0),base=Math.min(0,hgt(wx,wz))-4;
        if(b.y){ // A biçimli kule: iki bacak tepede birleşir
          for(const s of[-1,1]){const g=new THREE.BoxGeometry(3.4,TL-base+2,3.4);g.rotateX(-s*Math.atan2(7.5,TL-base));add(g,steel,tx,(TL+base)/2,s*5.2)}
          box(2.6,2.6,22,tx,H-7,0,steel);box(3.6,9,3.6,tx,TL+3,0,steel)}
        else{for(const s of[-8,8])box(3.2,TL-base,3.2,tx,(TL+base)/2,s,steel);for(const y of[H-7,H+16,TL-2])box(2.4,2.4,19,tx,y,0,steel)}}
      for(const s of[-8,8]){const pts=[],zt=b.y?1.4*Math.sign(s):s;
        for(let i=0;i<=8;i++)pts.push(new THREE.Vector3(lerp(-ext,tw[0],i/8),lerp(H+1,TL,Math.pow(i/8,1.4)),lerp(s,zt,i/8)));
        const hs=(tw[1]-tw[0])/2,xm=(tw[0]+tw[1])/2,zc=x=>lerp(zt,s,1-Math.pow((x-xm)/hs,2));
        for(let i=1;i<40;i++){const x=lerp(tw[0],tw[1],i/40),q=(x-xm)/hs;pts.push(new THREE.Vector3(x,H+3+(TL-H-3)*q*q,zc(x)))}
        for(let i=0;i<=8;i++)pts.push(new THREE.Vector3(lerp(tw[1],L+ext,i/8),lerp(TL,H+1,1-Math.pow(1-i/8,1.4)),lerp(zt,s,i/8)));
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,.55,4),steel,0,0,0);
        for(let x=tw[0]+10;x<tw[1]-4;x+=10){const q=(x-xm)/hs;line(x,H+1,s,x,H+3+(TL-H-3)*q*q,zc(x))}
        if(b.y)for(const tx of tw)for(let k=1;k<=7;k++){const dx=k*(L*.055)*(tx===tw[0]?1:-1);line(tx,TL-2-k*1.6,zt,tx+dx,H+1,s);line(tx,TL-2-k*1.6,zt,tx-dx*.8,H+1,s)}} // yelpaze halatlar
      for(const s of[-ext+20,L+ext-20,-ext+60,L+ext-60]){const [wx,wz]=W2L(s,0),gy=hgt(wx,wz)-3;box(5,H-gy,6,s,(H+gy)/2,0,steel)}
    }else if(b.k==='m'){
      H=13;const ext=26;box(L+2*ext,1.6,9,L/2,H,0,'#e3e6e7');box(L+2*ext,.5,7.4,L/2,H+.95,0,'#8f979b');
      for(const s of[-1,1])box(L+2*ext,.9,.35,L/2,H+1.6,s*4.4,'#f4f6f6');
      for(const t of[.42,.58]){const x=L*t,TP=H+32;
        for(const s of[-1,1]){const g=new THREE.CylinderGeometry(.8,1.3,TP-H+2,8);g.rotateX(s*.09);add(g,'#f4f6f6',x,(TP+H)/2,s*3.4)}
        box(1.6,1.6,5,x,TP-3,0,'#f4f6f6');
        for(const k of[-.16,-.11,-.06,.06,.11,.16])for(const s of[-1,1])line(x,TP-2-Math.abs(k)*30,s*2.2,L*(t+k),H+1,s*4.3)}
      for(const s of[-ext+8,L+ext-8]){const [wx,wz]=W2L(s,0),gy=hgt(wx,wz)-3;if(H>gy)box(4,H-gy,5,s,(H+gy)/2,0,'#cfd4d6')}
      // metro treni: dört vagon, yaklaşık 18 saniyede bir geçer
      const T=new THREE.Group(),wh=lam('#f4f6f6'),rd=lam('#d61f2c'),gl=new LAMB3({color:'#31485a',emissive:'#ffe9a0',emissiveIntensity:0});
      for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.BoxGeometry(9.6,3,3.2),wh);c.position.set(-15.75+k*10.5,1.9,0);T.add(c);
        const s2=new THREE.Mesh(new THREE.BoxGeometry(9.7,.5,3.3),rd);s2.position.set(-15.75+k*10.5,1.2,0);T.add(s2);
        const w2=new THREE.Mesh(new THREE.BoxGeometry(8,1,3.3),gl);w2.position.set(-15.75+k*10.5,2.4,0);T.add(w2)}
      T.rotation.y=-phi;T.visible=false;scene.add(T);TRAIN={g:T,gl,x0,z0,ux,uz,L,H:H+1.2};
    }else{
      H=b.k==='h'?15:9;const ext=22,Wd=b.k==='g'?24:18;
      box(L+2*ext,2.4,Wd,L/2,H,0,road);box(L+2*ext,1.2,Wd+1.5,L/2,H-1.6,0,'#8c867c');for(const s of[-1,1])box(L+2*ext,2.2,.4,L/2,H-.15,s*(Wd/2+.1),'#a9a69e');
      for(const s of[-1,1])box(L+2*ext,1,.6,L/2,H+1.6,s*(Wd/2-.3),steel);
      for(let s=20;s<L-10;s+=34){const [wx,wz]=W2L(s,0);if(sdf(wx,wz)>-2||sdf(wx,wz)<-16)continue; // ayaklar yalnızca kıyıya yakın: tekne köprü altından rahat geçer
        for(const zl of[-Wd/3,Wd/3]){add(new THREE.CylinderGeometry(1.8,2.2,H+6,8),dark,s,H/2-3,zl);const [ox,oz]=W2L(s,zl);OBST.push({x:ox,z:oz,r:5})}}
      if(b.k==='g')for(let s=12;s<L;s+=26)for(const zl of[-Wd/2+1,Wd/2-1]){box(.4,7,.4,s,H+4.5,zl,dark);add(new THREE.SphereGeometry(.6,6,4),'#ffe6b0',s,H+8,zl)}
    }
    b.H=H;b.L=L;
  }
  brLabels();const m=K.mesh();m.castShadow=SHADOWS;m.receiveShadow=SHADOWS;scene.add(m);
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(HG,3));
  scene.add(new THREE.LineSegments(hg,new THREE.LineBasicMaterial({color:'#e8e2d6',transparent:true,opacity:.8})));
}
function brLabels(){for(const l of BRLAB)scene.remove(l);BRLAB.length=0;for(const b of BRS){const lb=label(b.n.replace(' Köprüsü',LANG==='en'?' Bridge':' Köprüsü'));lb.position.set((b.p[0]+b.p[2])/2,b.H+(b.k==='s'?22:b.k==='m'?40:16),(b.p[1]+b.p[3])/2);lb.visible=false;scene.add(lb);BRLAB.push(lb)}}
function bridgeStep(day){
  for(let i=0;i<BRS.length;i++){const b=BRS[i],lb=BRLAB[i],d=Math.hypot((b.p[0]+b.p[2])/2-cam3.x,(b.p[1]+b.p[3])/2-cam3.z);lb.visible=d<460&&moored<0;if(lb.visible)lb.material.opacity=clamp((460-d)/140,0,1)*.9}
  if(TRAIN){const per=18,tt=still?7:time%per,dir=Math.floor((still?0:time)/per)%2?-1:1,T=TRAIN;T.g.visible=tt<9;
    if(T.g.visible){let f=tt/9;if(dir<0)f=1-f;const s=-42+(T.L+84)*f;T.g.position.set(T.x0+T.ux*s,T.H,T.z0+T.uz*s);T.gl.emissiveIntensity=day>.6?1.4:0}}}

/* İskeleler: 2B'deki düzenle aynı — kıyıdan denize uzanan parmak iskele; bir yanına vapur, öbür yanına taksi paralel yanaşır */
const SIGNS=[],SIGNM=[];const signMat=t=>{const m=new LAMB3({map:t,side:THREE.DoubleSide,roughness:.45,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:0});SIGNM.push(m);return m}; // gece içten ışıklı tabela
function pierSign(name){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=512;c.height=112;x.fillStyle='#ffffff';x.fillRect(0,0,512,112);x.fillStyle='#d22630';x.fillRect(0,0,512,14);x.fillRect(0,98,512,14);x.fillStyle='#14283c';x.fillRect(0,14,512,3);
  const tx=name.toLocaleUpperCase('tr');let fs=58;x.textAlign='center';x.textBaseline='middle';do{x.font='800 '+fs+'px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif';fs-=3}while(x.measureText(tx).width>470&&fs>20);x.fillText(tx,256,59);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function buildSigns(){const g=new THREE.PlaneGeometry(8.3,1.82);for(const s of SIGNS){const m=new THREE.Mesh(g,signMat(pierSign(s.p.name)));m.position.set(s.x,s.y,s.z);m.rotation.y=s.ry;scene.add(m)}}
function buildPiers3(){
  const K=Kit(),KB=Kit(),wood='#84705a',wood2='#6e5c48',post='#4b4035',kiosk='#ebe3d2',roof='#66747f',dk='#3b4652';
  const beamG=new THREE.CylinderGeometry(9,9,160,20,1,true);beamG.translate(0,80,0);
  PIERS.forEach((p,i)=>{
    const ox=-p.dx,oz=-p.dy,ry=-Math.atan2(oz,ox),at=(lx,lz)=>[p.x+ox*lx-oz*lz,p.y+oz*lx+ox*lz]; // yerel +x: denize doğru
    const box=(w,h,d,c,lx,y,lz)=>{const[x,z]=at(lx,lz);K.box(w,h,d,c,x,y,z,ry)},cyl=(r1,r2,h,c,lx,y,lz,n)=>{const[x,z]=at(lx,lz);K.cyl(r1,r2,h,c,x,y,z,n||6)};
    const tAlong=(p.tx-p.x)*ox+(p.ty-p.y)*oz,JL=Math.max(16,tAlong+2),ts=p.fs; // taksi yanı: yerel z = +fs. İskele, halkanın ortasına taşmayacak kadar kısa
    p.JL=JL;{const[ux,uz]=at(JL+9.5,0);p.u3=sdf(ux,uz)<-10?[ux,uz]:null} // iskeleden ayrılırken teknenin süzüleceği yer: iskele ucunun ilerisi (tekne iskelenin üstünden geçmesin)
    box(JL+5,.5,6.6,wood,JL/2-2.5,1.45,0);box(JL+5,.35,.5,wood2,JL/2-2.5,1.75,3.2);box(JL+5,.35,.5,wood2,JL/2-2.5,1.75,-3.2);
    for(let s=1.5;s<JL+2;s+=1.6)box(.12,.04,6.2,wood2,s-2,1.71,0); // tahta araları
    for(let s=0;s<=JL;s+=JL/5)for(const zz of[-3,3])cyl(.42,.48,7.4,post,s,-1.5,zz);
    for(const s of[JL*.35,JL*.75])for(const zz of[-2.7,2.7])cyl(.28,.34,.9,'#2b3238',s,2.15,zz,8); // babalar
    for(let s=tAlong-5;s<=Math.min(tAlong+5.1,JL-1);s+=5){const g=new THREE.TorusGeometry(.55,.24,6,10);g.rotateY(Math.PI/2);const[x,z]=at(s,ts*3.45);K.add(g,'#1c2226',x,1.05,z,ry)} // usturmaça lastikleri
    cyl(.14,.18,4.2,'#39424a',3,3.7,-ts*2.7);{const[x,z]=at(3,-ts*2.7);K.add(new THREE.SphereGeometry(.5,8,6),'#ffe9b0',x,5.9,z)}
    const kh=Math.max(hgt(p.x+p.dx*8,p.y+p.dy*8),1);
    { // gişe: taş kaide, köşe pilastrları, kemerli pencereler, saçaklı kurşun çatı
      const b2=(w,h,d,c,lx,y,lz)=>{const[x,z]=at(lx,lz);KB.box(w,h,d,c,x,y,z,ry)},wn=(w,h,d,lx,y,lz)=>{const[x,z]=at(lx,lz);KB.win(w,h,d,dk,x,y,z,ry)};
      b2(8.3,3,9.3,'#bdb3a0',-8,kh-1,0);b2(8,5.2,9,kiosk,-8,kh+2.55,0);b2(8.5,.45,9.5,'#d8cfbb',-8,kh+4.95,0);b2(9.6,.3,10.6,'#e6dfcf',-8,kh+5.3,0);for(const a of[-1,1])for(const b of[-1,1])b2(.7,5.2,.7,'#f3ede0',-8+a*3.85,kh+2.55,b*4.35);
      for(const zz of[-2.7,0,2.7]){wn(.3,zz?2.5:3.2,1.5,-3.95,kh+(zz?2.35:2),zz);wn(.3,2.5,1.5,-12.05,kh+2.35,zz)}for(const xx of[-10.2,-8,-5.8])for(const zz of[-4.52,4.52])wn(1.4,2.5,.3,xx,kh+2.35,zz);
      const[x,z]=at(-8,0);KB.cone(7.3,2.5,roof,x,kh+6.7,z,4,ry+Math.PI/4);KB.cone(.16,1.3,'#d9b54a',x,kh+8.4,z,5)}
    box(5,.5,6.6,'#b4aea2',-3.5,1.3,0); // kıyı ile iskele arası
    {const[sx,sz]=at(-3.05,0);for(const zz of[-3.9,3.9]){const[qx,qz]=at(-3.05,zz);K.cyl(.1,.1,2.2,'#39424a',qx,kh+6.1,qz,5)}SIGNS.push({p,x:sx,y:kh+6.35,z:sz,ry:Math.atan2(ox,oz)})} // gişenin önünde iskele tabelası
    if(p.fuel){const fz=-ts*1.9; // yakıt istasyonu: kırmızı saçak, iki pompa, uzun direkte ışıklı tabela
      for(const s of[JL-5.2,JL-2.2]){box(1.3,2.4,1.1,'#e2473b',s,2.9,fz);box(1.4,.55,1.2,'#f4f4f0',s,4.3,fz);box(.9,.7,.1,'#1c2226',s,3.4,fz+ts*.6)}
      box(6.6,.4,4.2,'#e2473b',JL-3.7,6.3,fz+ts*.4);box(6.7,.5,4.3,'#f4f4f0',JL-3.7,5.9,fz+ts*.4);for(const s of[JL-6.6,JL-.8])cyl(.14,.16,4.4,'#dfe3e6',s,3.8,-ts*3);
      cyl(.18,.24,11,'#dfe3e6',JL+.6,6.9,-ts*2.9);const[fx,fz2]=at(JL+.6,-ts*2.9);p.f3=[fx,fz2]}
    if(p.yard){box(1.4,22,1.4,'#f2b705',-3,kh+10,9);box(18,1.2,1.2,'#f2b705',3,kh+20.5,9);box(.25,9,.25,'#39424a',10,kh+15.5,9);box(2.2,1.6,2.2,'#39424a',10,kh+10.5,9)}
    const lb=noMir(label((p.fuel?'⛽ ':'')+(p.yard?'⚓ ':'')+p.name,'pier'));lb.position.set(p.x+p.dx*4,kh+17,p.y+p.dy*4);lb.visible=false;scene.add(lb);PLAB.push(lb);
    const bm=uiYap(new THREE.Mesh(beamG,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false})));bm.position.set(p.wx,0,p.wy);bm.visible=false;scene.add(bm);BEAMS.push(bm);
  });
  const m=K.mesh();m.castShadow=SHADOWS;m.receiveShadow=SHADOWS;scene.add(m);const m2=KB.mesh(LMATF);m2.castShadow=m2.receiveShadow=SHADOWS;scene.add(m2);YER.list.push([m2,0]);buildSigns()}
