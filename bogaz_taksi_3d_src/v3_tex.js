/* ================= Dokular (Aralık 2026): hepsi açılışta kodla üretilir, dışarıdan hiçbir resim yüklenmez =================
   noiseTex : döşenebilir gürültü (R: 64 hücreli değer gürültüsü, G/B: bulutsu gürültü, A: ince kum). Leke, akıntı, toprak ve taş ayrıntısı bundan okunur.
   facadeTex: cepheler. Her katman bir pencere aralığı × bir kat (3,2 × 3,7 m). İki dizi doku:
      renk  : RGB renk, A maske (1 boyanan duvar · 0,5 kendi renginde söve/doğrama · 0 cam)
      yüzey : RG eğim (normal), B açıklık (pencere boşluğu: derinlik hesabı için), A gölgeli köşeler (AO)
   leafTex  : 2×2 yaprak atlası (geniş yapraklı, servi, çam, çalı + dolu köşe: gövde ve dallar oradan okur) */
function noiseTex(){const N=256,d=new Uint8Array(N*N*4),lat=(c,sd)=>{const L=new Float32Array(c*c);let s=sd;for(let i=0;i<L.length;i++){s=(s*16807+11)%2147483647;L[i]=s/2147483647}return L},
    vn=(L,c,u,v)=>{const x=u*c,y=v*c,i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),q=(m,n)=>L[((n%c+c)%c)*c+((m%c+c)%c)];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
  const A=lat(64,77),O=[4,8,16,32,64].map((c,i)=>[c,lat(c,131+i*97),lat(c,977+i*61)]),F=lat(128,4099);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N,v=j/N,o=(j*N+i)*4;let g=0,b=0,w=.5;for(const[c,p,q]of O){g+=vn(p,c,u,v)*w;b+=vn(q,c,u,v)*w;w*=.55}
    d[o]=vn(A,64,u,v)*255;d[o+1]=clamp((g/1.06-.5)*1.7+.5,0,1)*255;d[o+2]=clamp((b/1.06-.5)*1.7+.5,0,1)*255;d[o+3]=vn(F,128,u,v)*255}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat,THREE.UnsignedByteType);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?2:4;t.needsUpdate=true;return t}

const FL={duz:0,ahsap:1,tas:2,genis:3,cam:4,ofis:5,dukkan:6,kapi:7,yali:8,fransiz:9,cift:10,btb:11,panjur:12,loca:13,kafe:14,kepenk:15,kor:16,tugla:17,ahsapbos:18,tas2:19},FN=20;
// ön yüzde sütuna, yan yüzde yüze göre seçilen katman çeşitleri
const FALT=(()=>{const F=[],S=[];for(let i=0;i<FN;i++){F.push(new THREE.Vector4(i,i,i,i));S.push(new THREE.Vector4(i,i,i,i))}
  const f=(k,...v)=>F[k].set(...v),s=(k,...v)=>S[k].set(...v);f(0,0,0,10,9);s(0,16,16,10,17);f(1,1,1,12,1);s(1,18,1,18,1);f(2,2,2,19,2);s(2,19,16,16,2);f(3,3,3,13,3);s(3,16,10,16,3);f(11,11,13,11,10);s(11,16,11,17,16);f(19,19,19,2,19);s(19,16,19,16,19);
  s(6,16,16,15,16);s(7,16,16,16,7);s(8,18,8,18,8);f(6,6,14,6,15);return{F,S}})();
function facadeTex(){const N=TOUCH?160:256,K=N/256,c1=new Uint8Array(N*N*4*FN),c2=new Uint8Array(N*N*4*FN),mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.scale(K,K);return x},x=mk(),y=mk();
  const v=n=>Math.round(clamp(n,0,1)*255),pk=(a,h,o)=>'rgb('+v(a)+','+v(h)+','+v(o)+')';
  // R: dikdörtgen. c renk, a maske, h yükseklik (.5 duvar yüzeyi), o açıklık
  const R=(X,Y,w,h,c,a=1,hh=.5,o=0)=>{x.fillStyle=c;x.fillRect(X,Y,w,h);y.fillStyle=pk(a,hh,o);y.fillRect(X,Y,w,h)},
    pth=(q,X,Y,w,h)=>{q.beginPath();q.moveTo(X,Y+h);q.lineTo(X,Y+w/2);q.arc(X+w/2,Y+w/2,w/2,Math.PI,0);q.lineTo(X+w,Y+h);q.closePath();q.fill()},
    arch=(X,Y,w,h,c,a,hh,o)=>{x.fillStyle=c;pth(x,X,Y,w,h);y.fillStyle=pk(a,hh,o);pth(y,X,Y,w,h)},
    stain=(X,Y,w,h,al)=>{const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'rgba(70,60,48,'+al+')');g.addColorStop(1,'rgba(70,60,48,0)');x.fillStyle=g;for(let i=0;i<w;i+=3){const k=.35+.65*hsh(X+i,Y);x.globalAlpha=k;x.fillRect(X+i,Y,3,h*(.4+.6*hsh(i,Y+3)))}x.globalAlpha=1},
    GL='#26323b',FR='#f1eee7',win=(X,Y,w,h,o={})=>{const f=o.f||6,fr=o.fr||FR;if(o.sur)R(X-o.sur,Y-o.sur,w+2*o.sur,h+o.sur,o.sc||'#efeade',.5,.64,0);
      R(X,Y,w,h,fr,.5,.26,1);R(X+f,Y+f,w-2*f,h-2*f,GL,0,.16,1);const n=o.v==null?1:o.v;for(let i=1;i<=n;i++)R(X+w*i/(n+1)-3,Y+f,6,h-2*f,fr,.5,.27,1);if(o.hz)R(X+f,Y+h*o.hz-2,w-2*f,5,fr,.5,.27,1);
      if(o.sill!==0){R(X-9,Y+h,w+18,9,o.sl||'#cdc7ba',.5,.86,0);stain(X-4,Y+h+9,w+8,48,.32)}},
    plaster=c=>{R(0,0,256,256,c,1,.5,0);R(0,247,256,9,'#e2dfd7',1,.6,0)},
    siding=(c='#f4f2ec')=>{for(let k=0;k<256;k+=16){R(0,k,256,16,c,1,.5,0);for(let r=0;r<16;r+=2)y.fillStyle=pk(1,.4+.24*r/15,0),y.fillRect(0,k+r,256,2);x.fillStyle='rgba(60,52,42,.4)';x.fillRect(0,k,256,1.6);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,k+13,256,2)}for(let i=0;i<5;i++){const X=hsh(i,3)*256,k=Math.floor(hsh(i,5)*16)*16;x.fillStyle='rgba(60,52,42,.35)';x.fillRect(X,k,1.4,16)}},
    ashlar=(c='#efebe1')=>{R(0,0,256,256,'#cfc8b9',1,.42,0);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){const q=hsh(i*3+7,j*5),X=i*72+(j%2?36:0),s=Math.round(226+q*22);R(X+1.3,j*32+1.3,69.4,29.4,'rgb('+s+','+(s-4)+','+(s-14)+')',1,.52+q*.05,0)}},
    rail=(X,Y,w,h,c='#1f2428')=>{for(let i=0;i<=w;i+=9)R(X+i,Y,2.4,h,c,.5,.74,0);R(X-2,Y,w+6,4,c,.5,.8,0);R(X-2,Y+h-5,w+6,4,c,.5,.76,0)};
  const D={
    [FL.duz](){plaster('#f3f1ec');R(70,62,116,18,'#e4e0d6',.5,.66,0);win(74,80,108,112,{f:7})},
    [FL.cift](){plaster('#f3f1ec');win(34,86,64,106,{v:0,f:6});win(158,86,64,106,{v:0,f:6});R(118,196,20,16,'#b9bbba',.5,.7,0);R(121,199,14,10,'#6d7478',.5,.62,0)},
    [FL.fransiz](){plaster('#f3f1ec');win(82,48,92,199,{v:1,f:7,sill:0,sur:7,sc:'#e9e4d8'});rail(74,168,108,78);R(66,242,124,14,'#d2ccbf',.5,.9,0)},
    [FL.genis](){plaster('#f0f0ed');R(0,236,256,20,'#d9d8d2',1,.62,0);win(22,72,212,116,{v:2,f:7,fr:'#e9e9e6'})},
    [FL.btb](){R(0,0,256,256,'#e9e6dd',1,.5,0);for(let j=0;j<32;j++)for(let i=0;i<32;i++){const q=hsh(i*7+1,j*13),s=v(.84+.13*q);x.fillStyle='rgb('+s+','+s+','+(s-6)+')';x.fillRect(i*8+.6,j*8+.6,6.8,6.8)}R(0,238,256,18,'#dcdad3',1,.66,0);win(52,78,152,114,{v:1,f:6,fr:'#8f9594',sl:'#c4c2ba'})},
    [FL.loca](){plaster('#f1efe9');R(18,26,220,150,'#8c8577',.5,.05,1);R(18,26,220,26,'#6a6458',.5,.05,1);R(40,52,66,124,FR,.5,.08,1);R(46,58,54,118,GL,0,.05,1);R(134,64,84,66,FR,.5,.08,1);R(140,70,72,54,GL,0,.05,1);
      R(10,166,236,82,'#eeebe4',1,.7,0);R(6,160,244,9,'#d8d4c9',.5,.88,0);stain(14,170,228,60,.2)},
    [FL.ahsap](){siding();R(0,0,11,256,'#fbf8f0',.5,.64,0);R(0,244,256,12,'#fbf8f0',.5,.7,0);R(64,36,128,12,'#fbf8f0',.5,.95,0);R(70,48,116,8,'#efe9dc',.5,.74,0);win(82,56,92,152,{v:1,f:6,hz:.38,sur:11,sc:'#fbf8f0',sl:'#f2ecdf'})},
    [FL.panjur](){siding();R(0,0,11,256,'#fbf8f0',.5,.64,0);R(0,244,256,12,'#fbf8f0',.5,.7,0);win(92,60,72,146,{v:1,f:6,hz:.4,sur:7,sc:'#fbf8f0',sl:'#f2ecdf'});for(const X of[42,170]){R(X,56,42,152,'#5d6f5f',.5,.68,0);for(let k=64;k<200;k+=7){R(X+5,k,32,4,'#4a5a4c',.5,.58,0)}}},
    [FL.ahsapbos](){siding();R(0,244,256,12,'#fbf8f0',.5,.7,0)},
    [FL.tas](){ashlar();arch(58,14,140,196,'#f6f1e5',.5,.66,0);arch(74,30,108,176,FR,.5,.26,1);arch(81,37,94,169,GL,0,.16,1);R(125,40,6,166,FR,.5,.27,1);R(80,96,96,5,FR,.5,.27,1);R(50,206,156,12,'#ddd6c6',.5,.92,0);stain(56,218,144,34,.28);R(0,246,256,10,'#e4ddcd',.5,.84,0)},
    [FL.tas2](){ashlar();R(58,34,140,14,'#f2ecdf',.5,.95,0);R(70,48,116,8,'#e4ddcd',.5,.78,0);win(80,58,96,146,{v:1,f:7,hz:.34,sur:10,sc:'#f2ecdf',sl:'#ddd6c6'});R(0,246,256,10,'#e4ddcd',.5,.84,0)},
    [FL.yali](){siding();R(0,240,256,16,'#d6cfbf',.5,.8,0);arch(48,24,160,222,'#fbf8f0',.5,.7,0);arch(62,38,132,206,FR,.5,.26,1);arch(70,46,116,198,GL,0,.16,1);for(const X of[96,125,154])R(X,44,5,200,FR,.5,.27,1);R(68,104,120,6,FR,.5,.27,1);R(68,176,120,5,FR,.5,.27,1)},
    [FL.kapi](){R(0,0,256,256,'#eeeae2',1,.5,0);R(0,214,256,42,'#a8a194',.5,.62,0);R(26,62,86,194,'#d9d3c6',.5,.66,0);R(34,70,70,186,'#5b4030',.5,.24,1);R(42,80,54,56,GL,0,.18,1);for(let k=0;k<3;k++)R(42,146+k*34,54,26,'#6a4b38',.5,.3,1);win(150,80,78,84,{v:0,f:6});for(let k=0;k<8;k++)R(152+k*10,78,2,88,'#23292e',.5,.7,0)},
    [FL.dukkan](){R(0,0,256,256,'#dcd7cc',.5,.5,0);R(0,8,256,50,'#ffffff',1,.82,0);for(let k=0;k<9;k++)if(k%4<3)R(38+k*20,24,13,18,'#565656',1,.84,0);R(8,66,240,190,'#4a3a2e',.5,.4,0);R(16,74,150,144,'#3b3a36',.03,.1,1);R(16,74,150,30,'#bfa97c',.03,.1,1);R(176,74,64,182,GL,.03,.12,1);
      const G=['#b5543a','#7c9a55','#c9a33d','#c7c0ae','#8a4a5c','#5d7f94'];for(let r=0;r<3;r++)for(let k=0;k<9;k++)R(20+k*16,124+r*32+hsh(k,r)*7,13,22,G[(hsh(k*3,r+4)*6)|0],.45,.14,1);R(16,218,150,38,'#7d6a55',.5,.52,0)},
    [FL.kafe](){R(0,0,256,256,'#d6d0c3',.5,.5,0);R(0,8,256,50,'#ffffff',1,.82,0);for(let k=0;k<7;k++)R(58+k*20,26,12,15,'#565656',1,.84,0);R(6,66,244,190,'#2c3236',.5,.42,0);for(const X of[14,94,174]){R(X,74,70,176,GL,.03,.12,1);R(X,74,70,20,'#a98d62',.03,.12,1)}R(22,170,48,56,'#6b5138',.45,.16,1);R(104,176,40,50,'#7a5d40',.45,.16,1)},
    [FL.kepenk](){R(0,0,256,256,'#d9d4c9',1,.5,0);R(0,8,256,50,'#ffffff',1,.82,0);for(let k=0;k<6;k++)R(70+k*20,26,12,15,'#565656',1,.84,0);R(12,66,232,190,'#7b8084',.5,.3,0);for(let k=66;k<250;k+=9){R(12,k,232,5,'#8f9498',.5,.4,0)}},
    [FL.kor](){R(0,0,256,256,'#eeebe4',1,.5,0);R(0,247,256,9,'#dedad0',1,.56,0);x.globalAlpha=.5;R(150,40,70,90,'#f8f6f0',1,.52,0);R(20,150,60,50,'#dcd8cd',1,.52,0);x.globalAlpha=1;for(let i=0;i<6;i++)stain(hsh(i,2)*220,hsh(i,4)*60,34,170,.11)},
    [FL.tugla](){R(0,0,256,256,'#a39a8c',.5,.44,0);for(let j=0;j<32;j++)for(let i=-1;i<11;i++){const q=hsh(i*5+3,j*7),r=Math.round(142+q*42);R(i*26+(j%2?13:0)+1,j*8+1,24,6.2,'rgb('+r+','+Math.round(r*.62)+','+Math.round(r*.48)+')',.5,.52+q*.06,0)}R(0,236,256,20,'#a8a294',.5,.6,0)},
    [FL.cam](){R(0,0,256,256,'#8fa3b0',.5,.4,0);for(const X of[4,132]){R(X,4,120,190,GL,0,.3,0);R(X,200,120,52,'#3f5564',.1,.3,0)}R(0,194,256,6,'#a9bac5',.5,.6,0);R(126,0,5,256,'#a9bac5',.5,.62,0);R(0,0,3,256,'#a9bac5',.5,.62,0)},
    [FL.ofis](){R(0,0,256,256,'#e9e9e6',1,.5,0);R(0,58,256,118,'#c9cdcf',.5,.4,1);for(let i=0;i<3;i++)R(i*86+3,64,79,106,GL,0,.2,1);R(0,176,256,8,'#cfd1d0',.5,.75,0);stain(0,184,256,40,.18)}};
  const P=N*N,H=new Float32Array(P),Bl=new Float32Array(P),T=new Float32Array(P),W=Math.max(2,Math.round(7*K));
  for(let k=0;k<FN;k++){x.globalAlpha=1;D[k]();const p=x.getImageData(0,0,N,N).data,m=y.getImageData(0,0,N,N).data,o=k*P*4;
    for(let i=0;i<P;i++)H[i]=m[i*4+1]/255;
    // köşelerdeki gölge: çevresinin ortalamasından alçakta kalan yer kararır
    for(let j=0;j<N;j++){let s=0;const r=j*N;for(let q=-W;q<=W;q++)s+=H[r+(q+N)%N];for(let i=0;i<N;i++){T[r+i]=s;s+=H[r+(i+W+1)%N]-H[r+(i-W+N)%N]}}
    for(let i=0;i<N;i++){let s=0;for(let q=-W;q<=W;q++)s+=T[clamp(q,0,N-1)*N+i];for(let j=0;j<N;j++){Bl[j*N+i]=s/((2*W+1)*(2*W+1));s+=T[clamp(j+W+1,0,N-1)*N+i]-T[clamp(j-W,0,N-1)*N+i]}}
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=j*N+i,d=o+((N-1-j)*N+i)*4,n=(hsh(i*1.3+k,j*1.7)-.5)*9,a=m[s*4],w=a>200?n:n*.4,hx=(H[j*N+(i+N-1)%N]-H[j*N+(i+1)%N])*1.5,hy=(H[clamp(j+1,0,N-1)*N+i]-H[clamp(j-1,0,N-1)*N+i])*1.5,l=1/Math.hypot(hx,hy,1);
      c1[d]=clamp(p[s*4]+w,0,255);c1[d+1]=clamp(p[s*4+1]+w,0,255);c1[d+2]=clamp(p[s*4+2]+w,0,255);c1[d+3]=a;
      c2[d]=(hx*l*.5+.5)*255;c2[d+1]=(hy*l*.5+.5)*255;c2[d+2]=m[s*4+2];c2[d+3]=clamp(1-Math.max(0,Bl[s]-H[s]-.015)*1.5,.25,1)*255}}
  const mkT=(b,srgb)=>{const t=new THREE.DataArrayTexture(b,N,N,FN);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?4:8;t.needsUpdate=true;return t};
  return[mkT(c1,true),mkT(c2,false)]}

function leafTex(){const S=TOUCH?384:512,H=S/2,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true}),k=H/256;
  const tile=(tx,ty,f)=>{x.save();x.beginPath();x.rect(tx*H,ty*H,H,H);x.clip();x.translate(tx*H,ty*H);x.scale(k,k);f();x.restore()},
    lf=(X,Y,L,W,a,s,g=1)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='rgb('+Math.round(s*(.93+.07*g))+','+Math.round(s)+','+Math.round(s*(.80+.08*g))+')';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(L*.45,-W,L,0);x.quadraticCurveTo(L*.45,W,0,0);x.fill();x.restore()};
  // geniş yapraklı küme: arkada koyu, önde açık yapraklar; kenarı düzensiz
  tile(0,0,()=>{for(let i=0;i<430;i++){const q=i/430,a=hsh(i,1)*TAU,r=Math.sqrt(hsh(i,2))*(92+18*Math.sin(a*5+1)+10*Math.sin(a*9)),X=128+Math.cos(a)*r,Y=128+Math.sin(a)*r;lf(X,Y,20+hsh(i,3)*13,6.5+hsh(i,4)*3.5,a+(hsh(i,5)-.5)*2.2,92+q*112+hsh(i,6)*42,hsh(i,7))}});
  // servi: yukarı bakan sık pul yapraklar
  tile(1,0,()=>{for(let i=0;i<620;i++){const q=i/620,X=128+(hsh(i,11)-.5)*190,Y=20+hsh(i,12)*226,e=Math.abs(X-128)/100;if(e>1-.25*hsh(i,13))continue;lf(X,Y,20+hsh(i,14)*14,3.4+hsh(i,15)*2,-Math.PI/2+(hsh(i,16)-.5)*.9+(X-128)*.003,82+q*96+hsh(i,17)*42,.4)}});
  // çam: iğne demetleri
  tile(0,1,()=>{for(let b=0;b<46;b++){const a0=hsh(b,21)*TAU,r=Math.sqrt(hsh(b,22))*88,X=128+Math.cos(a0)*r,Y=128+Math.sin(a0)*r*.8,s=88+b/46*100;x.lineWidth=1.7;for(let i=0;i<34;i++){const a=hsh(b*40+i,23)*TAU,L=17+hsh(b*40+i,24)*15,v=Math.round(s+hsh(i,b)*48);x.strokeStyle='rgb('+Math.round(v*.9)+','+v+','+Math.round(v*.82)+')';x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L*.85);x.stroke()}}});
  // çalı / sarmaşık
  tile(1,1,()=>{for(let i=0;i<380;i++){const q=i/380,X=16+hsh(i,31)*224,h=150*(.55+.45*Math.sin(X*.045+1)*Math.sin(X*.021)),Y=250-hsh(i,32)*h;lf(X,Y,15+hsh(i,33)*10,5+hsh(i,34)*3,-Math.PI/2+(hsh(i,35)-.5)*2.6,86+q*104+hsh(i,36)*46,hsh(i,37))}x.fillStyle='#fff';x.fillRect(0,0,44,44)});
  const im=x.getImageData(0,0,S,S),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]<20){d[i]=118;d[i+1]=126;d[i+2]=100;d[i+3]=0}
  const b=new Uint8Array(S*S*4);for(let r=0;r<S;r++)b.set(d.subarray((S-1-r)*S*4,(S-r)*S*4),r*S*4);
  const t=new THREE.DataTexture(b,S,S,THREE.RGBAFormat,THREE.UnsignedByteType);t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?2:4;t.needsUpdate=true;return t}
