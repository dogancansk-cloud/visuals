// Pul sahneleri: arka plan + nesne. Hepsi kodla çizilir (400x480), dosya yoktur.
import {NESNE} from './nesne.js';
import {r,c,e,p,l,g,say} from './cizim.js';
export const PALET={
 gunbatimi:{g:['#E3265F','#FF9A56'],gun:'#FFE7A6',u:'#B7215F',o:'#7F1B57',y:'#4B1445',d:'#FFC46B'},
 sabah:{g:['#7CCBEA','#DDF4F1'],gun:'#FFF3C4',u:'#86CDB9',o:'#45A591',y:'#1E7B6D',d:'#FF8F5A'},
 turkuaz:{g:['#0E98A6','#86DECF'],gun:'#FFF0C2',u:'#4DBDB5',o:'#0D7F8B',y:'#07525F',d:'#FFB23E'},
 gece:{g:['#191450','#55308F'],gun:'#FFEFB0',u:'#3B2475',o:'#281757',y:'#170E3C',d:'#FF7FA8'},
 safran:{g:['#F79E1E','#FFDB84'],gun:'#FFF6D6',u:'#EE8130',o:'#CE5529',y:'#8E3026',d:'#1F8F8C'},
 pembe:{g:['#F6A6BF','#FDE1DA'],gun:'#FFFFFF',u:'#EF91AB',o:'#D5627F',y:'#9A3659',d:'#2C8C94'},
 zeytin:{g:['#BCD98B','#F1F4CD'],gun:'#FFFBE0',u:'#9CBF69',o:'#6A9947',y:'#3B6A36',d:'#E9632F'},
 lacivert:{g:['#2A69AC','#A3D0EB'],gun:'#FFF3CC',u:'#3F78B4',o:'#1F4A80',y:'#122C55',d:'#FFB545'},
 kiremit:{g:['#F0B78A','#FCEAD3'],gun:'#FFF8E6',u:'#E09367',o:'#C35B3F',y:'#873329',d:'#217F86'},
 mor:{g:['#8E6BCF','#E6D5F6'],gun:'#FFF4CF',u:'#A585DA',o:'#6D49AE',y:'#432A78',d:'#FFA94D'}
};
const PL=Object.keys(PALET);
export const karma=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
export const rastgele=t=>()=>{t|=0;t=t+0x6D2B79F5|0;let x=Math.imul(t^t>>>15,1|t);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};

const gok=(P,id)=>`<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.g[0]}"/><stop offset="1" stop-color="${P.g[1]}"/></linearGradient></defs>${r(0,0,400,480,`url(#g${id})`)}`;
const gunes=(P,x=200,y=190,k=1)=>c(x,y,150*k,P.gun,' opacity=".16"')+c(x,y,112*k,P.gun,' opacity=".24"')+c(x,y,76*k,P.gun);
const bulut=(x,y,k,f='#fff',o=.85)=>g(e(0,0,34,13,f)+c(-10,-9,14,f)+c(9,-12,17,f),`translate(${x} ${y}) scale(${k})`).replace('<g ',`<g opacity="${o}" `);
const ev=(x,y,w,h,f,cati,cam)=>{const n=Math.max(2,Math.floor(w/26)),k=Math.max(2,Math.floor(h/38));let s=r(x,y,w,h,f)+p(`M${x-6} ${y}h${w+12}l-10 -22h${-(w-8)}z`,cati);
 for(let i=0;i<n;i++)for(let j=0;j<k;j++)s+=r(x+(w/n)*(i+.5)-6,y+12+j*36,12,20,cam,2);return s;};
export const ZEMIN={
 gunes:(P,R,id)=>gok(P,id)+gunes(P)+p('M0 330Q70 270 150 316T300 296T400 318V480H0Z',P.u)+p('M0 372Q90 316 190 362T400 348V480H0Z',P.o)+p('M0 412Q120 376 230 404T400 398V480H0Z',P.y),
 mahalle:(P,R,id)=>{let s=gok(P,id)+gunes(P,120+R()*160,150,.8)+bulut(70,70,.9)+bulut(318,112,1.1),x=-14;while(x<400){const w=54+R()*34,h=110+R()*90;s+=ev(x,402-h,w,h,R()>.5?P.u:P.o,P.y,R()>.3?P.gun:P.g[1]);x+=w+2;}return s+r(0,398,400,82,P.y)+r(0,398,400,7,P.d,0,' opacity=".85"');},
 sahil:(P,R,id)=>gok(P,id)+gunes(P,270,170,.85)+bulut(90,84,1.2)+p('M0 262Q60 236 130 252T260 246T400 258V300H0Z',P.u)+g(r(-9,-44,18,44,'#fff')+p('M-13 -44h26l-13 -26z',P.d)+r(-20,-8,40,12,'#fff')+r(-3,-34,6,9,P.o),'translate(92 268)')+r(0,272,400,130,P.o)+say(7,i=>l(`M${20+(i*67)%330} ${292+i*14}q12 -7 24 0t24 0`,P.g[1],4,' opacity=".45"'))+p('M0 402Q100 380 210 400T400 392V480H0Z',P.y),
 oda:(P,R,id)=>{const k=Math.floor(R()*3);let s=r(0,0,400,480,P.g[1]);
  if(k===0)s+=say(11,i=>r(i*40-6,0,16,380,P.g[0],0,' opacity=".22"'));else if(k===1)s+=say(48,i=>c((i%8)*56+(Math.floor(i/8)%2?28:0)+4,Math.floor(i/8)*60+30,5,P.g[0],' opacity=".4"'));else s+=say(30,i=>g(c(0,-6,4,P.g[0])+c(6,0,4,P.g[0])+c(0,6,4,P.g[0])+c(-6,0,4,P.g[0]),`translate(${(i%6)*76+(Math.floor(i/6)%2?38:0)+10} ${Math.floor(i/6)*72+36})`).replace('<g ','<g opacity=".45" '));
  s+=r(0,372,400,108,P.o)+r(0,364,400,12,'#fff',0,' opacity=".75"')+p('M44 480L84 410H316L356 480Z',P.d)+p('M80 480L108 420H292L320 480Z',P.y,' opacity=".55"')+say(6,i=>p(`M${118+i*30} 448l10 -14l10 14l-10 14z`,P.gun));return s;},
 pencere:(P,R,id)=>r(0,0,400,480,P.u)+say(9,i=>r(i*50-10,0,22,380,'#fff',0,' opacity=".07"'))+r(62,34,276,226,'#fff',8)+`<svg x="74" y="46" width="252" height="202" viewBox="0 90 400 320" preserveAspectRatio="xMidYMid slice">${ZEMIN.mahalle(P,R,id)}</svg>`+r(196,46,8,202,'#fff')+r(52,254,296,16,'#fff',5)+r(0,372,400,108,P.y)+r(0,364,400,10,P.d),
 salon:(P,R,id)=>r(0,0,400,480,P.o)+c(200,300,220,P.u,' opacity=".6"')+c(200,300,150,P.g[0],' opacity=".55"')+say(8,i=>p(`M${i*50} 0h50q-6 ${60+(i%2)*14} -25 ${70+(i%2)*14}q-19 -${10} -25 -${70+(i%2)*14}z`,i%2?P.y:P.d))+l('M0 104Q100 150 200 112T400 104',P.gun,2)+say(13,i=>c(8+i*32,108+Math.sin(i*.98)*16+12,6,P.gun))+p('M0 404H400V480H0Z',P.y)+e(200,418,170,24,P.gun,' opacity=".2"'),
 sofra:(P,R,id)=>r(0,0,400,480,P.g[1])+say(60,i=>r((i%10)*40,Math.floor(i/10)*62+((i%2)*31),20,20,P.g[0],0,` opacity=".18" transform="rotate(45 ${(i%10)*40+10} ${Math.floor(i/10)*62+((i%2)*31)+10})"`))+l('M200 0V56',P.y,4)+p('M150 96Q152 56 200 54Q248 56 250 96Z',P.d)+e(200,96,50,8,P.gun)+r(0,356,400,124,'#fff')+say(10,i=>r(i*40,356,20,124,P.d,0,' opacity=".5"'))+say(3,i=>r(0,366+i*40,400,20,P.d,0,' opacity=".42"')),
 cini:(P,R,id)=>r(0,0,400,480,P.g[1])+say(30,i=>{const x=(i%5)*80+40,y=Math.floor(i/5)*80+30;return r(x-39,y-39,78,78,'#fff',2,' opacity=".75"')+p(`M${x} ${y-30}l9 21l21 9l-21 9l-9 21l-9 -21l-21 -9l21 -9z`,P.g[0],' opacity=".62"')+c(x,y,6,P.d)+c(x-39,y-39,9,P.o,' opacity=".6"');})+r(0,392,400,88,P.y)+r(0,384,400,12,P.o),
 yol:(P,R,id)=>gok(P,id)+gunes(P,200,170,.9)+bulut(66,92,1)+bulut(330,70,1.2)+p('M0 300Q80 250 170 286T400 272V480H0Z',P.u)+p('M0 330Q130 300 260 326T400 318V480H0Z',P.o)+r(0,352,400,128,'#3B3F52')+r(0,350,400,6,'#fff',0,' opacity=".6"')+say(5,i=>r(i*92-10,436,50,8,'#fff',3,' opacity=".85"')),
 gokyuzu:(P,R,id)=>gok(P,id)+gunes(P,290,120,.8)+bulut(80,110,1.6)+bulut(330,250,1.4)+bulut(60,330,1.9)+bulut(300,410,2.2)+bulut(150,440,1.7)
};
const UYGUN={kasa:['oda','cini'],hesapmak:['cini','gunes','oda'],dosya:['pencere','oda'],tablo:['pencere','oda'],plaza:['gunes','gokyuzu'],toplanti:['pencere','oda','gunes'],rozet:['gunes','pencere'],kumbara:['cini','oda','gunes'],kart:['gunes','cini'],sirano:['oda'],kahvemak:['pencere','cini'],ranza:['oda'],oyunkolu:['gunes','oda'],kazak:['oda','cini'],telefon:['gunes','oda','cini','gokyuzu'],grup:['gunes','cini','gokyuzu'],araba:['yol'],taksi:['yol'],dolmus:['yol'],bisiklet:['sahil','yol'],ucak:['gokyuzu'],semsiye:['sahil'],mangal:['sahil','gunes'],top:['mahalle','gunes'],kedi:['mahalle','pencere','sahil'],kopek:['oda','sahil','mahalle'],valiz:['sahil','yol','gunes'],harita:['sahil','gunes'],hali:['mahalle','pencere'],cop:['mahalle'],terlik:['oda','cini'],kapi:['oda'],koltuk:['oda','pencere'],kumanda:['oda'],klima:['oda'],perde:['oda'],piyano:['oda','salon'],besik:['oda','pencere'],asansor:['oda'],supurge:['oda','pencere'],matkap:['oda','cini'],anahtar:['mahalle','gunes','cini'],merdiven:['oda'],laptop:['pencere','oda'],karne:['gunes','pencere','cini'],takvim:['gunes','cini'],sofra:['cini','gunes'],cay:['sofra','sahil','pencere'],kahve:['sofra','cini','sahil'],tabak:['sofra','cini'],tencere:['cini','sofra'],borek:['sofra','cini'],baklava:['cini','sofra'],corba:['sofra','cini'],bulasik:['cini'],firin:['sofra','cini'],tezgah:['mahalle'],sepet:['cini','sofra','mahalle'],pasta:['salon'],mendil:['salon'],mikrofon:['salon','gunes'],altin:['salon','gunes','cini'],bilezik:['salon','cini'],elbise:['salon','oda'],davetiye:['salon','gunes','cini'],yuzuk:['salon','gunes'],zarf:['gunes','cini','salon'],hediye:['salon','oda','gunes'],topuklu:['oda','gunes'],mum:['sofra','salon'],seker:['cini','sofra'],kolonya:['cini','sofra'],el:['cini','gunes'],radyo:['oda','cini'],okey:['sofra','cini'],kitap:['pencere','gunes'],sarj:['oda','gunes'],kulaklik:['gunes','gokyuzu'],megafon:['mahalle','gunes'],cuzdan:['cini','gunes'],hesap:['sofra','cini'],saat:['oda','cini','gunes'],terazi:['cini','oda'],biberon:['oda','gokyuzu'],kutu:['oda','mahalle'],cerceve:['oda']};
// bir davanın sahnesi. Aynı kimlik her zaman aynı pulu verir.
export function sahne(id,nesne,pal){
  const h=karma(id),R=rastgele(h),P=PALET[pal]||PALET[PL[h%PL.length]],n=NESNE[nesne]?nesne:'cay',z=UYGUN[n]||['gunes'],zm=z[(h>>>8)%z.length],u=(h%1e6).toString(36);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480" preserveAspectRatio="xMidYMid slice">${ZEMIN[zm](P,R,u)}${NESNE[n](P,(h>>>12)%4,id)}</svg>`;
}
export const renk=id=>PALET[PL[karma(id)%PL.length]];
export const NESNELER=Object.keys(NESNE);
