// paylaşma: bağlantı, WhatsApp, görsel
import {KOK,resim,bildir,x,$,IK} from './temel.js';
import {KATS} from './kat.js';
import {karma} from './sahne.js';
export const adres=d=>location.origin+KOK+'/d/'+d.i;
export const metin=d=>`“${d.t}”\nSence kim haklı?\n${adres(d)}`;
export const wa=d=>'https://wa.me/?text='+encodeURIComponent(metin(d));
export async function kopyala(d){try{await navigator.clipboard.writeText(adres(d));bildir('Bağlantı kopyalandı');}catch(_){prompt('Bağlantı:',adres(d));}}
const yuk=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u;});
function satirla(c,t,w){const L=[];let s='';for(const k of t.split(' ')){const y=s?s+' '+k:k;if(c.measureText(y).width>w&&s){L.push(s);s=k;}else s=y;}L.push(s);return L;}
export function pulCiz(c,im,cx,cy,w,a,ad,no){ // delikli kenarlı pul
  const h=w*1.27,q=w*.022,k=w*.055;c.save();c.translate(cx,cy);c.rotate(a);const t=document.createElement('canvas');t.width=w+4;t.height=h+4;const g=t.getContext('2d');g.fillStyle='#fff';g.fillRect(2,2,w,h);g.globalCompositeOperation='destination-out';
  const nx=Math.round(w/(q*3)),ny=Math.round(h/(q*3));for(let i=0;i<=nx;i++)for(const y of [2,h+2]){g.beginPath();g.arc(2+i*w/nx,y,q,0,7);g.fill();}for(let i=0;i<=ny;i++)for(const X of [2,w+2]){g.beginPath();g.arc(X,2+i*h/ny,q,0,7);g.fill();}
  g.globalCompositeOperation='source-over';g.drawImage(im,2+k,2+k,w-2*k,(w-2*k)*1.2);const y=2+k+(w-2*k)*1.2+(h-k-(w-2*k)*1.2)*.56;g.fillStyle='#14171F';g.font=`800 ${w*.062}px Onest`;g.textBaseline='middle';g.fillText(ad,2+k,y);g.fillStyle='#7B8190';g.font=`500 ${w*.055}px Onest`;g.textAlign='right';g.fillText(no,w+2-k,y);
  c.shadowColor='rgba(20,23,31,.28)';c.shadowBlur=w*.09;c.shadowOffsetY=w*.05;c.drawImage(t,-w/2,-h/2);c.restore();}
export async function gorsel(d){
  const W=1080,H=1350,v=document.createElement('canvas');v.width=W;v.height=H;const c=v.getContext('2d');await document.fonts.load('800 60px Onest','ığşİ');await document.fonts.load('420 30px "Playpen Sans"','ığşİ');
  const g=c.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,'#CFE3EE');g.addColorStop(.5,'#F3F1EE');g.addColorStop(1,'#F9D5C6');c.fillStyle=g;c.fillRect(0,0,W,H);
  const im=await yuk(resim(d));pulCiz(c,im,W/2,430,510,(karma(d.i)%7-3)*.012,KATS[d.k].kisa,d.no?String(d.no):'yeni');
  c.fillStyle='#14171F';c.textAlign='center';c.textBaseline='alphabetic';let b=74,L;do{c.font=`800 ${b}px Onest`;L=satirla(c,d.t,900);b-=4;}while(L.length>2&&b>44);let y=880;for(const s of L){c.fillText(s,W/2,y);y+=b*1.16+4;}
  c.font='500 40px Onest';c.fillStyle='#5A6170';c.fillText(d.B?`${d.A[1]} mı, ${d.B[1]} mı? Sence kim haklı?`.replace(/ (mı)/g,(_,m,i,s)=>' '+ek(s.slice(0,i))):'Sence haklı mı, haksız mı?',W/2,y+18);
  c.fillStyle='#14171F';const u=(location.host+KOK).replace(/^www\./,'');c.font='700 38px Onest';const w=c.measureText(u).width+96;c.beginPath();c.roundRect(W/2-w/2,1196,w,84,42);c.fill();c.fillStyle='#fff';c.fillText(u,W/2,1251);
  return new Promise(r=>v.toBlob(r,'image/png'));
}
// soru eki uyumu: Gelin mi, Damat mı, Görümce mi, Bakkal mı
const ek=s=>{const m=/[aeıioöuü](?=[^aeıioöuü]*$)/i.exec(s.toLocaleLowerCase('tr'));return m?({a:'mı',ı:'mı',e:'mi',i:'mi',o:'mu',u:'mu',ö:'mü',ü:'mü'})[m[0]]:'mı';};
export async function gorselPaylas(d,dg){
  dg.disabled=true;try{const b=await gorsel(d),f=new File([b],'elalem-'+d.i+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f],text:metin(d)});}catch(_){}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);bildir('Görsel indirildi');}
  }catch(_){bildir('Görsel hazırlanamadı, bağlantıyı paylaşabilirsin');}dg.disabled=false;
}
export async function paylas(d){if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:d.t,text:`“${d.t}” Sence kim haklı?`,url:adres(d)});}catch(_){}}else kopyala(d);}
