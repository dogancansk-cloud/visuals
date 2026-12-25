/* ---------- gömülü dokuları açar (v3_doku.js): oyun kurulmadan önce bir kez çalışır, sonuç DOKU3.hazir ----------
   yr: renk (RGB) + yükseklik (A) · yn: kabartma eğimi (RG) + pürüz (B) + oyuk gölgesi (A). Telefonda kabartma yarı boy. */
async function doku3Yukle(){const D=DOKU3;if(D.hazir)return;const lit=matchMedia('(pointer:coarse)').matches,n=D.yz.length,S=512,SN=lit?256:512;
  const b8=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u},
    img=async s=>{const bl=new Blob([b8(s)],{type:'image/webp'});try{return await createImageBitmap(bl)}catch(_){const im=new Image(),u=URL.createObjectURL(bl);im.src=u;await im.decode();URL.revokeObjectURL(u);return im}},
    c=document.createElement('canvas'),px=(im,w,h)=>{c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;if(im.close)im.close();return d};
  const R=new Uint8Array(S*S*4*n),N=new Uint8Array(SN*SN*4*n),isle=([ic,ig],l)=>{const a=px(ic,S,S),b=px(ig,2*S,2*S),W=2*S,o0=l*S*S*4;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4,o=o0+i;R[o]=a[i];R[o+1]=a[i+1];R[o+2]=a[i+2];R[o+3]=b[((y+S)*W+x+S)*4]}
    // oyuk gölgesi: çevresinin ortalamasından alçakta kalan yer kararır
    const k=S/SN,H=new Float32Array(SN*SN),T=new Float32Array(SN*SN),r=lit?3:6,w=2*r+1,on=l*SN*SN*4,al=(q,x,y)=>b[((((y*k)|0)+(q>1?S:0))*W+((x*k)|0)+(q&1?S:0))*4];
    for(let y=0;y<SN;y++)for(let x=0;x<SN;x++)H[y*SN+x]=al(3,x,y);
    for(let y=0;y<SN;y++){let s=0;for(let q=-r;q<=r;q++)s+=H[y*SN+(q+SN)%SN];for(let x=0;x<SN;x++){T[y*SN+x]=s;s+=H[y*SN+(x+r+1)%SN]-H[y*SN+(x-r+SN)%SN]}}
    for(let x=0;x<SN;x++){let s=0;for(let q=-r;q<=r;q++)s+=T[((q+SN)%SN)*SN+x];for(let y=0;y<SN;y++){const o=on+(y*SN+x)*4,g=s/(w*w);N[o]=al(0,x,y);N[o+1]=al(1,x,y);N[o+2]=al(2,x,y);N[o+3]=Math.max(70,Math.min(255,255-Math.max(0,g-H[y*SN+x]-6)*1.5));s+=T[((y+r+1)%SN)*SN+x]-T[((y-r+SN)%SN)*SN+x]}}};
  // resimler dörder dörder açılır: telefonda bellek birden dolmasın
  const ac=l=>Promise.all([img(D.yz[l].c),img(D.yz[l].n)]),AD=lit?2:5;for(let l=0;l<n;l+=AD){const B=await Promise.all(Array.from({length:Math.min(AD,n-l)},(_,i)=>ac(l+i)));B.forEach((b,i)=>{isle(b,l+i);D.yz[l+i].c=D.yz[l+i].n=null})}
  const gok={},gk=(k,im)=>{const q=document.createElement('canvas'),m=lit?.5:1;q.width=im.width*m;q.height=im.height*m;const x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,q.width,q.height);if(im.close)im.close();gok[k]=q;D.gok[k].d=null};{const K=Object.keys(D.gok),A=lit?2:7;for(let i=0;i<K.length;i+=A){const B=await Promise.all(K.slice(i,i+A).map(k=>img(D.gok[k].d)));B.forEach((im,j)=>gk(K[i+j],im))}}
  c.width=c.height=0;D.hazir={R,N,S,SN,n,gok}}
