// Tarafların ve mahalle jürisinin portreleri (100x100, kodla çizilir)
import {r,c,e,p,l,g,say} from './cizim.js';
const T=['#F6CDAA','#E8B187','#C98A5C','#F9D9BE'],SAC={k:'#2B1E1A',s:'#1B1A22',e:'#6B3F24',a:'#A8602E',z:'#D9A24A',g:'#A9ADB8',b:'#E9E6E0',x:'#B4342B'};
// ten, saç biçimi, saç rengi, kıyafet, zemin, ek (b: bıyık, s: sakal, g: gözlük, k: kravat, o: önlük, d: duvak, p: küpe, f: fön)
const Y={
 gelin:[0,'topuz','e','#FFFFFF','#F7B5C8','dp'],damat:[1,'kisa','s','#22263A','#9CCBE8','k'],
 kaynana:[0,'yazma','#8E6BCF','#7A2F5E','#F9D27A','g'],kayinpeder:[1,'kel','g','#6A7F5A','#CFE3A6','b'],
 anne:[1,'kut','e','#1D8690','#FBD9C6','p'],baba:[1,'kisa','g','#3D5A80','#BFE0E6','bg'],
 teyze:[0,'yazma','#CF2436','#2F6E62','#F6D8E3',''],hala:[1,'fon','a','#C85A2E','#D9EAC1','p'],
 amca:[2,'kasket','g','#8A6A4A','#DDE6F0','b'],dayi:[1,'yan','k','#A62B3A','#F9D27A','b'],
 abla:[0,'uzun','e','#E08A2E','#BFE4E0','p'],abi:[1,'kisa','k','#2F7D6B','#F8D9B8','s'],
 kiz:[0,'uzun','k','#CF2436','#CFE6F2',''],oglan:[1,'dalga','k','#3D4FA3','#FBE0A8',''],
 genckiz:[1,'at','a','#6D49AE','#F9CFC2','g'],gencoglan:[0,'kivircik','k','#1D8690','#E3D5F4',''],
 cocuk:[0,'kase','e','#F2B233','#BFE4C8','c'],dede:[0,'kel','b','#6B5B4B','#D5E5EC','sg'],
 nine:[3,'yazma','#5B8C6E','#8A5A7A','#FBE3C9','g'],patron:[1,'yan','s','#2A3045','#E6D9C3','kg'],
 memur:[0,'yan','e','#7C93A8','#F4D5DD','g'],esnaf:[2,'kasket','k','#3E6B4F','#F9DDA6','b'],
 yonetici:[1,'yan','g','#4B5A78','#D8E8C6','kb'],komsuk:[1,'ortu','#1D8690','#C7647E','#FBE0A8',''],
 komsue:[1,'kel','k','#D06A34','#CFE0F2','s'],elti1:[0,'fon','x','#1F6F78','#FAD3DC','p'],
 elti2:[1,'ortu','#E58BA2','#5A3E8E','#CBE9DD',''],gorumce:[0,'uzun','z','#A62B6A','#D6E4F7','p'],
 bankacik:[0,'topuz','k','#22306B','#CFE0F2','p'],bankacie:[1,'yan','k','#22306B','#F9DDA6','k'],
 muhasebecik:[1,'kut','s','#7A8B5A','#F4D5DD','g'],muhasebecie:[0,'kel','k','#8A5A3C','#D8E8C6','gb'],
 nermin:[0,'yazma','#CF2436','#3D5A80','#FBD98B','g'],husnu:[1,'kel','g','#5E7F52','#F8D9B8','bo'],
 nevzat:[1,'yan','g','#2A3045','#CFE6F2','kb'],sevgi:[0,'kivircikuzun','x','#1D8690','#F9CFDC','p'],
 rifat:[2,'kasket','k','#B5452C','#DCEBC4','b'],dursun:[0,'yan','b','#7A4A2C','#E4D7F2','so'],
 zeki:[1,'as','k','#F4F1EA','#FBC9A8','b'],perihan:[0,'kut','g','#6B2F4E','#D6E4F7','gp'],cemal:[2,'kisa','s','#2C3E66','#F8D9B8','bk']
};
export const YUZLER=Object.keys(Y).slice(0,-9);
const sacArka={uzun:s=>p('M27 44Q24 16 50 15T73 44L78 82Q64 90 50 88T22 82Z',s),fon:s=>p('M24 46Q18 13 50 12T76 46Q82 66 70 70H30Q18 66 24 46Z',s),kut:s=>p('M27 44Q25 16 50 15T73 44L74 62Q50 72 26 62Z',s),at:s=>p('M66 28Q92 26 86 64Q80 76 74 66Q80 44 64 38Z',s),topuz:s=>c(50,13,11,s),kivircikuzun:s=>[[28,34],[24,48],[28,62],[72,34],[76,48],[72,62],[38,20],[62,20],[50,16]].map(([x,y])=>c(x,y,12,s)).join('')};
const sacOn={
 uzun:s=>p('M31 42Q28 19 50 18T69 42Q64 28 52 27Q40 30 31 42Z',s),fon:s=>p('M30 42Q26 16 52 17T70 42Q66 30 58 27Q42 36 30 42Z',s),kut:s=>p('M31 42Q28 18 50 18T69 42Q68 30 62 28Q46 38 31 42Z',s),
 at:s=>p('M31 42Q28 18 50 18T69 42Q62 26 50 27T31 42Z',s),topuz:s=>p('M31 42Q28 19 50 18T69 42Q64 26 50 28T31 42Z',s),kivircikuzun:s=>[[36,26],[46,22],[56,22],[65,27]].map(([x,y])=>c(x,y,8,s)).join(''),
 kisa:s=>p('M31 42Q27 17 50 16T69 42Q68 32 64 29Q50 33 36 29Q32 32 31 42Z',s),yan:s=>p('M31 42Q26 17 52 16T69 42Q67 31 63 29Q46 32 40 24Q34 30 31 42Z',s),
 dalga:s=>p('M31 42Q24 22 38 18Q48 10 60 17Q74 20 69 42Q67 31 60 30Q54 34 48 28Q40 34 35 30Q32 34 31 42Z',s),kivircik:s=>[[33,32],[38,23],[47,18],[57,19],[65,25],[68,34],[50,26],[42,28],[59,28]].map(([x,y])=>c(x,y,7.5,s)).join(''),
 kase:s=>p('M30 44Q26 16 50 15T70 44Q68 34 66 33H34Q32 34 30 44Z',s),kel:s=>p('M31 48Q26 40 31 33Q34 38 33 48ZM69 48Q74 40 69 33Q66 38 67 48Z',s)+e(44,24,7,3,'#fff',' opacity=".35"'),
 kasket:s=>p('M31 46Q28 36 31 32H69Q72 36 69 46Q68 38 66 36H34Q32 38 31 46Z',s)+p('M28 32Q28 14 50 13T72 32Z','#5D6470')+p('M26 33Q50 24 74 33Q78 37 72 38Q50 31 28 38Q22 37 26 33Z','#434955'),
 as:s=>p('M31 46Q28 36 31 32H69Q72 36 69 46Q68 38 66 36H34Q32 38 31 46Z',s)+p('M31 32Q22 20 34 16Q38 6 50 9Q62 6 66 16Q78 20 69 32Z','#fff')+r(31,28,38,7,'#E8ECF3',2),
 yazma:s=>p('M25 52Q20 12 50 11T75 52Q74 66 62 72Q72 50 67 38Q60 25 50 25T33 38Q28 50 38 72Q26 66 25 52Z',s)+[[34,22],[44,16],[56,16],[66,22],[29,36],[71,36],[28,50],[72,50]].map(([x,y])=>c(x,y,1.9,'#fff',' opacity=".85"')).join('')+p('M42 71Q50 76 58 71L60 82Q50 78 40 82Z',s),
 ortu:s=>p('M25 50Q20 11 50 11T75 50Q76 70 66 80H34Q24 70 25 50ZM50 25Q34 26 33 44T50 66Q66 62 67 44T50 25Z',s,' fill-rule="evenodd"')+l('M34 30Q40 20 52 20','#fff',2,' opacity=".5"')
};
export function yuz(ad,yon=0){
  const [t,s,sr,k,z,ek]=Y[ad]||Y.kiz,ten=T[t],sac=SAC[sr]||sr,h=x=>ek.includes(x),kas=SAC[sr]?(sr==='b'?'#CFCBC3':sac):'#6B4A3A';
  const govde=p('M14 104Q14 76 38 73H62Q86 76 86 104Z',k)+(h('k')?p('M42 73L50 84L58 73Z','#fff')+p('M47 78h6l3 18l-6 6l-6 -6z','#CF2436'):h('o')?p('M34 76H66V104H34Z','#fff',' opacity=".92"'):h('c')?r(14,88,72,6,'#CF2436'):p('M41 73Q50 84 59 73Z',ten));
  const agiz=[`M44 57q6 4 12 0`,`M45 58h10`,`M44 59q6 -4 12 0`][(ad.length+yon)%3];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="y${ad}${yon}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#y${ad}${yon})">${r(0,0,100,100,z)}${h('d')?p('M26 20Q50 2 74 20L88 100H12Z','#fff',' opacity=".75"'):''}${(sacArka[s]||(()=>''))(sac)}${r(43,58,14,18,ten)}${r(43,60,14,6,'#000',0,' opacity=".08"')}${govde}${e(50,43,19,22,ten)}${c(31,45,4,ten)}${c(69,45,4,ten)}${h('s')?p('M31 46Q32 70 50 71T69 46Q66 54 58 53Q50 50 42 53Q34 54 31 46Z',sac):''}${c(38,51,3.6,'#E8746A',' opacity=".28"')}${c(62,51,3.6,'#E8746A',' opacity=".28"')}${c(42.5,43.5,2.3,'#22202A')}${c(57.5,43.5,2.3,'#22202A')}${l(yon?'M38 38.5l8 -1.2M54 37.2l8 1.6':'M38 37.5l8 1.4M54 38.9l8 -1.4',kas,2.1)}${l('M50 45v5.4q0 1.6 -2.4 1.3','#000',1.5,' opacity=".22"')}${h('b')?p('M39 56Q44 51 50 54Q56 51 61 56Q56 58.5 50 56.5Q44 58.5 39 56Z',sac)+l('M46 60h8','#8C3B34',1.8):l(agiz,'#8C3B34',2.1)}${(sacOn[s]||sacOn.kisa)(sac)}${h('g')?c(42.5,43.5,6.3,'none',' stroke="#3B3440" stroke-width="1.8"')+c(57.5,43.5,6.3,'none',' stroke="#3B3440" stroke-width="1.8"')+l('M48.8 43h2.4','#3B3440',1.8):''}${h('p')&&s!=='ortu'?c(31,52,2,'#F4B63A')+c(69,52,2,'#F4B63A'):''}</g></svg>`;
}
