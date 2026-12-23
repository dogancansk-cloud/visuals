// Er Meydanı kuralları: ekrandan bağımsız. Kartlar, dükkân, üçleme, savaş, yapay rakipler.
const Oyun=(()=>{
const AD={siper:'Siper',nazar:'Nazar',yd:'Yeniden Doğuş',cv:'Çifte Vuruş',zehir:'Zehir',savurma:'Savurma',kenet:'Kenetlenme'};
const ACIK={siper:'Rakip önce ona saldırmak zorunda.',nazar:'Aldığı ilk darbeyi yutar.',yd:'Ölünce bir kez 1 canla geri gelir.',cv:'Sırası gelince iki kez saldırır.',zehir:'Hasar verdiği savaşçıyı öldürür.',savurma:'Hedefin iki komşusuna da vurur.',kenet:'Bir Otomat’ın üstüne bırakırsan ona katılır.'};
const TUR=['Hayvan','Cin','Ejder','Hortlak','Levent','Otomat','Savaşçı','Türsüz'];
const AYAR={dukkan:[0,3,4,4,5,5,6],yukselt:[0,5,7,8,9,10],havuz:[0,16,15,13,11,9,7],masa:7,el:10,can:40,agirlik:[40,30,20,10,10,10]};
const K={};
// kart(id, ad, tür, kademe, saldırı, can, anahtarlar, kısa yazı, uzun yazı, altın yazı, etkiler)
const kart=(id,ad,tur,k,a,c,an,kisa,yazi,alt,e={})=>{K[id]=Object.assign({id,ad,tur,k,a,c,an:an?an.split(' '):[],kisa,yazi,alt},e)};
const ek=(u,a,c)=>{u.a+=a;u.c+=c};
const diger=(m,u)=>m.filter(x=>x!==u);

// ===== Kademe 1
kart('kangal','Kangal','Hayvan',1,2,3,'siper','','','');
kart('kedi','Sokak Kedisi','Hayvan',1,1,1,'','Gelişte: 1/1 yavru','Gelişte: yanına 1/1 Yavru Kedi çağırır.','Gelişte: yanına 2/2 Yavru Kedi çağırır.',{gelis:(x,m)=>x.cagir('yavru',m)});
kart('ocakcini','Ocak Cini','Cin',1,2,1,'','Vasiyet: 2 ateş','Vasiyet: rastgele bir rakibe 2 ateş hasarı.','Vasiyet: rastgele bir rakibe iki kez 2 ateş hasarı.',{vasiyet:(S,s,u,m)=>{for(let i=0;i<m;i++)S.buyu(u,'ates',S.sec(1-s,1),2)}});
kart('yilan','Yılan Yavrusu','Ejder',1,1,2,'','Savaş başı: Ejder sayın kadar hasar','Savaş başında: rastgele bir rakibe Ejder sayın kadar hasar.','Savaş başında: iki kez, rastgele bir rakibe Ejder sayın kadar hasar.',{basta:(S,s,u,m)=>{for(let i=0;i<m;i++)S.buyu(u,'zehir',S.sec(1-s,1),S.y(s).filter(x=>x.tur==='Ejder').length)}});
kart('hortlak','Huysuz Hortlak','Hortlak',1,2,1,'yd','','','');
kart('mico','Miço','Levent',1,1,3,'','Levent saldırınca +1 saldırı','Savaşta: başka bir Levent’in saldırınca +1 saldırı kazanır.','Savaşta: başka bir Levent’in saldırınca +2 saldırı kazanır.',{saldirinca:(S,s,u,m,k)=>{if(k!==u&&k.tur==='Levent')S.guc([u],m,0,u)}});
kart('serce','Kurmalı Serçe','Otomat',1,1,2,'nazar','','','');
kart('acemi','Acemi Alp','Savaşçı',1,2,3,'','Gelişte: komşuya +1 saldırı','Gelişte: bir komşusuna +1 saldırı.','Gelişte: bir komşusuna +2 saldırı.',{gelis:(x,m)=>{const i=x.masa.indexOf(x.u),k=x.masa[i-1]||x.masa[i+1];if(k)x.guc([k],m,0)}});
kart('keloglan','Keloğlan','Türsüz',1,1,1,'','Satınca 2 altın','Satınca 1 yerine 2 altın verir.','Satınca 1 yerine 4 altın verir.',{satis:2});
// ===== Kademe 2
kart('bozkurt','Boz Kurt','Hayvan',2,3,2,'','Komşu Hayvanlar +2 saldırı','Yanındaki Hayvanlar +2 saldırı alır.','Yanındaki Hayvanlar +4 saldırı alır.',{aura:(k,m)=>k.tur==='Hayvan'?2*m:0});
kart('karabasan','Karabasan','Cin',2,4,5,'','Gelişte: 2 canın gider','Gelişte: kahramanın 2 can kaybeder.','Gelişte: kahramanın 2 can kaybeder.',{gelis:x=>x.canver(2)});
kart('pinar','Pınar Ejderi','Ejder',2,2,4,'','Tur sonu: başka Ejder varsa +1/+1','Tur sonunda: başka Ejder’in varsa +1/+1 kazanır.','Tur sonunda: başka Ejder’in varsa +2/+2 kazanır.',{sonda:(x,m)=>{if(diger(x.masa,x.u).some(k=>k.tur==='Ejder'))x.guc([x.u],m,m)}});
kart('bekci2','Mezar Bekçisi','Hortlak',2,1,4,'siper','Vasiyet: 2/1 Hortlak','Vasiyet: 2/1 Hortlak çıkarır.','Vasiyet: 4/2 Hortlak çıkarır.',{vasiyet:(S,s,u,m,i)=>S.cagir(s,i,'kucukhortlak',m)});
kart('topcu','Topçu Levent','Levent',2,2,3,'','Savaş başı: karşıya 3 gülle','Savaş başında: karşısındaki rakibe 3 gülle hasarı.','Savaş başında: karşısındaki rakibe 6 gülle hasarı.',{basta:(S,s,u,m)=>{const d=S.y(1-s),b=S.y(s);if(d.length){const o=(b.indexOf(u)+.5)/b.length;S.buyu(u,'gulle',[d[Math.min(d.length-1,Math.floor(o*d.length))]],3*m)}}});
kart('susaati','Su Saati','Otomat',2,1,3,'','Tur sonu: bir Otomat’a +1/+1','Tur sonunda: başka bir Otomat’ına +1/+1.','Tur sonunda: başka bir Otomat’ına +2/+2.',{sonda:(x,m)=>{const k=x.r.sec(diger(x.masa,x.u).filter(k=>k.tur==='Otomat'));if(k)x.guc([k],m,m)}});
kart('kemankes','Kemankeş','Savaşçı',2,2,2,'','Savaş başı: 3 rakibe 1 ok','Savaş başında: rastgele 3 rakibe birer ok, 1’er hasar.','Savaş başında: rastgele 3 rakibe birer ok, 2’şer hasar.',{basta:(S,s,u,m)=>S.buyu(u,'ok',S.sec(1-s,3),m)});
kart('simitci','Simitçi','Türsüz',2,2,2,'','Gelişte: birine +1/+2','Gelişte: seçtiğin bir savaşçına +1/+2.','Gelişte: seçtiğin bir savaşçına +2/+4.',{hedef:()=>true,gelis:(x,m)=>x.h&&x.guc([x.h],m,2*m)});
kart('bekci','Bekçi','Türsüz',2,2,4,'siper','','','');
// ===== Kademe 3
kart('disikurt','Dişi Kurt','Hayvan',3,4,3,'','Vasiyet: iki 3/3 yavru','Vasiyet: iki tane 3/3 Kurt Yavrusu çağırır.','Vasiyet: iki tane 6/6 Kurt Yavrusu çağırır.',{vasiyet:(S,s,u,m,i)=>{S.cagir(s,i,'kurtyavru',m);S.cagir(s,i,'kurtyavru',m)}});
kart('sahin','Şahin','Hayvan',3,3,2,'cv','','','');
kart('albasti','Albastı','Cin',3,5,3,'','Savaş başı: 4 ateş','Savaş başında: rastgele bir rakibe ateş topu, 4 hasar.','Savaş başında: rastgele bir rakibe ateş topu, 8 hasar.',{basta:(S,s,u,m)=>S.buyu(u,'ates',S.sec(1-s,1),4*m)});
kart('engerek','Engerek','Ejder',3,2,2,'zehir','','','');
kart('ruh','Gezgin Ruh','Hortlak',3,3,2,'','Vasiyet: birine Yeniden Doğuş','Vasiyet: rastgele bir savaşçına Yeniden Doğuş verir.','Vasiyet: rastgele iki savaşçına Yeniden Doğuş verir.',{vasiyet:(S,s,u,m)=>S.ver(S.sec(s,m,k=>!k.an.yd),'yd',u)});
kart('kurekci','Kürekçi','Levent',3,3,4,'','Gelişte: Leventlere +1/+1','Gelişte: diğer Leventlerin +1/+1 alır.','Gelişte: diğer Leventlerin +2/+2 alır.',{gelis:(x,m)=>x.guc(diger(x.masa,x.u).filter(k=>k.tur==='Levent'),m,m)});
kart('serbetci','Şerbetçi Otomat','Otomat',3,3,3,'nazar kenet','','','');
kart('cirit','Cirit Atlısı','Savaşçı',3,3,4,'savurma','','','');
kart('nine','Nazarcı Nine','Türsüz',3,2,3,'','Gelişte: birine Nazar','Gelişte: seçtiğin bir savaşçına Nazar verir.','Gelişte: seçtiğin savaşçıya ve rastgele birine daha Nazar verir.',{hedef:k=>!k.an.nazar,gelis:(x,m)=>{if(x.h)x.ver(x.h,'nazar');if(m>1){const k=x.r.sec(diger(x.masa,x.u).filter(k=>!k.an.nazar));if(k)x.ver(k,'nazar')}}});
kart('asik','Âşık','Türsüz',3,2,4,'','Tur sonu: iki kişiye +1/+1','Tur sonunda: rastgele iki savaşçına +1/+1.','Tur sonunda: rastgele iki savaşçına +2/+2.',{sonda:(x,m)=>x.guc(x.r.karis(diger(x.masa,x.u)).slice(0,2),m,m)});
// ===== Kademe 4
kart('deve','Tülü Deve','Hayvan',4,4,7,'siper','Tur sonu: iki Hayvan’a +1/+1','Tur sonunda: başka iki Hayvan’ın +1/+1 alır.','Tur sonunda: başka iki Hayvan’ın +2/+2 alır.',{sonda:(x,m)=>x.guc(x.r.karis(diger(x.masa,x.u).filter(k=>k.tur==='Hayvan')).slice(0,2),m,m)});
kart('karakoncolos','Karakoncolos','Cin',4,4,6,'','Savaş başı: en güçlüyü dondurur','Savaş başında: en güçlü rakibi dondurur, ilk saldırısını kaçırtır.','Savaş başında: en güçlü iki rakibi dondurur, ilk saldırılarını kaçırtır.',{basta:(S,s,u,m)=>S.dondur(u,S.y(1-s).filter(k=>!k.don).sort((p,q)=>q.a+q.au-p.a-p.au).slice(0,m))});
kart('evran','Evran','Ejder',4,4,6,'savurma','','','');
kart('aga','Hortlak Ağa','Hortlak',4,4,4,'','Hortlak ölünce kalıcı +1/+1','Savaşta: bir Hortlak’ın ölünce kalıcı +1/+1 kazanır.','Savaşta: bir Hortlak’ın ölünce kalıcı +2/+2 kazanır.',{olunce:(S,s,u,m,k)=>{if(k.tur==='Hortlak'){S.guc([u],m,m,u);S.kalici(u,m,m)}}});
kart('kalyon','Kalyon Topçusu','Levent',4,4,5,'','Levent saldırınca 3 gülle','Savaşta: bir Levent’in saldırınca rastgele bir rakibe 3 gülle hasarı.','Savaşta: bir Levent’in saldırınca rastgele bir rakibe 6 gülle hasarı.',{ardindan:(S,s,u,m,k)=>{if(k.tur==='Levent')S.buyu(u,'gulle',S.sec(1-s,1),3*m)}});
kart('filsaati','Fil Saati','Otomat',4,2,7,'siper nazar','','','');
kart('pehlivan','Pehlivan','Savaşçı',4,6,6,'','İlk saldırı yeri yarar','İlk saldırısında yeri yarar: diğer bütün rakiplere 1 hasar.','İlk saldırısında yeri yarar: diğer bütün rakiplere 2 hasar.',{yarar:1});
kart('mehteran','Mehteran','Savaşçı',4,2,5,'','Savaş başı: komşulara +4 saldırı','Savaş başında: iki komşusu +4 saldırı alır.','Savaş başında: iki komşusu +8 saldırı alır.',{basta:(S,s,u,m)=>{const y=S.y(s),i=y.indexOf(u);S.guc([y[i-1],y[i+1]].filter(Boolean),4*m,0,u,'mehter')}});
kart('yadaci','Yadacı','Türsüz',4,4,4,'','Savaş başı: yıldırım 5 + 2','Savaş başında: yıldırım. Bir rakibe 5, komşularına 2 hasar.','Savaş başında: yıldırım. Bir rakibe 10, komşularına 4 hasar.',{basta:(S,s,u,m)=>{const[h]=S.sec(1-s,1);if(!h)return;const y=S.y(1-s),i=y.indexOf(h);S.buyu(u,'yildirim',[h,y[i-1],y[i+1]].filter(Boolean),5*m,2*m)}});
// ===== Kademe 5
kart('gokkurt','Gök Kurt','Hayvan',5,5,5,'','Savaşta Hayvanlar +3/+3','Savaş başında diğer Hayvanların +3/+3 alır. Savaşta çağrılan Hayvanlar da alır.','Savaş başında diğer Hayvanların +6/+6 alır. Savaşta çağrılan Hayvanlar da alır.',{basta:(S,s,u,m)=>S.guc(diger(S.y(s),u).filter(k=>k.tur==='Hayvan'),3*m,3*m,u),cagrilinca:(S,s,u,m,k)=>{if(k.tur==='Hayvan'&&k!==u)S.guc([k],3*m,3*m,u)}});
kart('ifrit','İfrit','Cin',5,8,8,'','Gelişte: 3 canın gider, Cinler +3/+3','Gelişte: kahramanın 3 can kaybeder, diğer Cinlerin +3/+3 alır.','Gelişte: kahramanın 3 can kaybeder, diğer Cinlerin +6/+6 alır.',{gelis:(x,m)=>{x.canver(3);x.guc(diger(x.masa,x.u).filter(k=>k.tur==='Cin'),3*m,3*m)}});
kart('buran','Buran Ejderi','Ejder',5,4,8,'','Savaş başı: iki Ejder’e Nazar','Savaş başında: en soldaki iki Ejder’ine Nazar verir.','Savaş başında: en soldaki dört Ejder’ine Nazar verir.',{basta:(S,s,u,m)=>S.ver(S.y(s).filter(k=>k.tur==='Ejder'&&!k.an.nazar).slice(0,2*m),'nazar',u)});
kart('gulyabani','Gulyabani','Hortlak',5,6,5,'','Vasiyet: ilk ölen Hortlak döner','Vasiyet: bu savaşta ilk ölen Hortlak’ını geri çağırır (Gulyabani hariç).','Vasiyet: bu savaşta ilk ölen iki Hortlak’ını geri çağırır (Gulyabani hariç).',{vasiyet:(S,s,u,m,i)=>{for(const o of S.olen[s].filter(o=>K[o.k].tur==='Hortlak'&&o.k!=='gulyabani').slice(0,m))S.cagir(s,i,o.k,o.al?2:1,'diril')}});
kart('reis','Reis','Levent',5,5,7,'','Tur sonu: alınan Levent kadar +1/+1','Tur sonunda: bu tur aldığın her Levent için Leventlerin +1/+1 alır.','Tur sonunda: bu tur aldığın her Levent için Leventlerin +2/+2 alır.',{sonda:(x,m)=>{const n=x.p.levent*m;if(n)x.guc(x.masa.filter(k=>k.tur==='Levent'),n,n)}});
kart('tavus','Tavus Çeşmesi','Otomat',5,4,6,'','Vasiyet: üç Serçe','Vasiyet: üç tane Kurmalı Serçe çağırır.','Vasiyet: üç tane altın Kurmalı Serçe çağırır.',{vasiyet:(S,s,u,m,i)=>{for(let j=0;j<3;j++)S.cagir(s,i,'serce',m)}});
kart('akinci','Akıncı Beyi','Savaşçı',5,6,6,'cv','Tur sonu: diğer Savaşçılar +1/+1','Tur sonunda: diğer Savaşçıların +1/+1 alır.','Tur sonunda: diğer Savaşçıların +2/+2 alır.',{sonda:(x,m)=>x.guc(diger(x.masa,x.u).filter(k=>k.tur==='Savaşçı'),m,m)});
kart('meddah','Meddah','Türsüz',5,3,5,'','Gelişte etkileri iki kez','Masadayken Gelişte etkilerin iki kez çalışır.','Masadayken Gelişte etkilerin üç kez çalışır.');
// ===== Kademe 6
kart('anka','Zümrüdüanka','Hayvan',6,7,7,'','İlk ölümünde tam canla doğar','İlk ölümünde küllerinden tam canla doğar.','İlk iki ölümünde küllerinden tam canla doğar.');
kart('padisah','Cinler Padişahı','Cin',6,7,9,'','Canın azaldıkça +2/+2','Masadayken: kahramanın her can kaybettiğinde kalıcı +2/+2 kazanır.','Masadayken: kahramanın her can kaybettiğinde kalıcı +4/+4 kazanır.');
kart('yedibas','Yedi Başlı Ejder','Ejder',6,6,6,'','Savaş başı: 7 alev','Savaş başında: rastgele rakiplere 7 alev, her biri 2 hasar.','Savaş başında: rastgele rakiplere 7 alev, her biri 4 hasar.',{basta:(S,s,u,m)=>S.alevler(u,1-s,7,2*m)});
kart('erlik','Erlik Han','Hortlak',6,4,8,'','Vasiyetler iki kez','Masadayken Vasiyetlerin iki kez çalışır.','Masadayken Vasiyetlerin üç kez çalışır.');
kart('kaptan','Kaptanıderya','Levent',6,6,8,'','Levent saldırınca Leventler +2/+2','Savaşta: bir Levent’in saldırınca bütün Leventlerin +2/+2 alır.','Savaşta: bir Levent’in saldırınca bütün Leventlerin +4/+4 alır.',{saldirinca:(S,s,u,m,k)=>{if(k.tur==='Levent')S.guc(S.y(s).filter(x=>x.tur==='Levent'),2*m,2*m,u)}});
kart('kalesaati','Kale Saati','Otomat',6,5,7,'nazar','Nazarı kırılınca Otomatlara Nazar','Nazarı kırılınca diğer Otomatlarına Nazar verir.','Nazarı kırılınca diğer Otomatlarına Nazar ve +3/+3 verir.',{kirilinca:(S,s,u,m)=>{const o=diger(S.y(s),u).filter(k=>k.tur==='Otomat');S.ver(o.filter(k=>!k.an.nazar),'nazar',u);if(m>1)S.guc(o,3,3,u)}});
kart('koroglu','Köroğlu','Savaşçı',6,7,9,'','Savaşçılar saldırırken +2/+2','Savaşta: Savaşçıların saldırmadan önce +2/+2 kazanır.','Savaşta: Savaşçıların saldırmadan önce +4/+4 kazanır.',{saldirinca:(S,s,u,m,k)=>{if(k.tur==='Savaşçı')S.guc([k],2*m,2*m,u)}});
kart('tepegoz','Tepegöz','Türsüz',6,8,10,'','Kaya: komşulara 4 hasar','Saldırırken kaya fırlatır: hedefin komşularına 4 hasar.','Saldırırken kaya fırlatır: hedefin komşularına 8 hasar.',{kaya:4});
// ===== çağrılanlar (dükkânda çıkmaz)
kart('yavru','Yavru Kedi','Hayvan',1,1,1,'','','','',{cocuk:1});
kart('kucukhortlak','Hortlak','Hortlak',1,2,1,'','','','',{cocuk:1});
kart('kurtyavru','Kurt Yavrusu','Hayvan',1,3,3,'','','','',{cocuk:1});
const LISTE=Object.values(K).filter(k=>!k.cocuk);
// altın kartın kısa yazısı: çoğunda sayılar iki katına çıkar, farklı olanlar elle
const KAL={ocakcini:'Vasiyet: iki kez 2 ateş',yilan:'Savaş başı: iki kez Ejder sayın kadar',karabasan:'Gelişte: 2 canın gider',kemankes:'Savaş başı: 3 rakibe 2 hasarlı ok',ruh:'Vasiyet: iki kişiye Yeniden Doğuş',nine:'Gelişte: iki kişiye Nazar',karakoncolos:'Savaş başı: en güçlü ikiyi dondurur',ifrit:'Gelişte: 3 canın gider, Cinler +6/+6',buran:'Savaş başı: dört Ejder’e Nazar',gulyabani:'Vasiyet: ilk ölen iki Hortlak döner',tavus:'Vasiyet: üç altın Serçe',meddah:'Gelişte etkileri üç kez',anka:'İlk iki ölümünde tam canla doğar',yedibas:'Savaş başı: 7 güçlü alev',erlik:'Vasiyetler üç kez',kalesaati:'Nazarı kırılınca Otomatlara Nazar, +3/+3'};
for(const k of Object.values(K))k.kisaAl=KAL[k.id]||k.kisa.replace(/\d+/g,n=>n*2);

const H={
  dedekorkut:{ad:'Dede Korkut',guc:'Ad Koyma',bedel:2,yazi:'Seçtiğin savaşçıya ad koyar: kalıcı +2/+2. Her savaşçıya bir kez.',hedef:u=>!u.adli,yap:(x)=>{x.h.adli=1;x.guc([x.h],2,2)}},
  nasreddin:{ad:'Nasreddin Hoca',guc:'Ya Tutarsa',bedel:1,yazi:'Rastgele bir savaşçın +1/+1 alır. Beşte bir ihtimalle göl maya tutar: +3/+3.',yap:x=>{const k=x.r.sec(x.masa);const n=x.r.s()<.2?3:1;if(n>1)x.olay({t:'maya'});x.guc([k],n,n)},kosul:p=>p.masa.length>0},
  sahmaran:{ad:'Şahmaran',guc:'Zehirli Öpücük',bedel:0,yazi:'Seçtiğin savaşçı bir sonraki savaşta Zehir kazanır.',hedef:u=>!u.an.zehir&&!u.gzehir,yap:x=>{x.h.gzehir=1;x.olay({t:'anahtar',i:x.h.i,k:'zehir'})}},
  barbaros:{ad:'Barbaros Hayrettin',guc:'Donanma',yazi:'Kendiliğinden: satın aldığın her Levent +2/+2 ile gelir.'},
  cezeri:{ad:'Cezerî',guc:'Atölye',yazi:'Kendiliğinden: 3. turda ve sonra her 5 turda bir eline bedava bir Otomat gelir.'},
  evliya:{ad:'Evliya Çelebi',guc:'Seyahatname',bedel:3,yazi:'Bir üst kademeden 3 kart görür, birini alırsın. 5 turda bir kullanılır.',kosul:(p,G)=>G.tur-p.gucTur>=5&&p.el.length<AYAR.el,yap:x=>x.kesif(Math.min(6,x.p.kademe+1))},
  karagoz:{ad:'Karagöz ile Hacivat',guc:'Gölge Oyunu',bedel:0,yazi:'Seçtiğin savaşçının 3/3 gölgesi bir sonraki savaşa katılır. Masa doluysa ilk boşalan yere gelir.',hedef:u=>!u.golge,yap:x=>{x.h.golge=1;x.olay({t:'anahtar',i:x.h.i,k:'golge'})}},
  umay:{ad:'Umay Ana',guc:'Koruyucu Kanat',bedel:0,yazi:'Seçtiğin savaşçı bir sonraki savaşa Nazar ile girer.',hedef:u=>!u.an.nazar&&!u.gnazar,yap:x=>{x.h.gnazar=1;x.olay({t:'anahtar',i:x.h.i,k:'nazar'})}}
};

// ===== rastgele sayı (kaydı saklanabilir)
function rasgele(o){const s=()=>{o.t=(o.t+0x6D2B79F5)|0;let t=Math.imul(o.t^o.t>>>15,1|o.t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const r={s,n:k=>Math.floor(s()*k),sec:a=>a.length?a[Math.floor(s()*a.length)]:undefined,karis:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(s()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}};return r}

// ===== savaş =====
// iki taraf için savaş kopyası çıkarır, olan biten her şeyi sırayla kaydeder
function savas(ma,mb,r,kayit=true){
  const Y=[[],[]],log=[];let no=1;const L=e=>{if(kayit)log.push(e)};
  const S={olen:[[],[]]};
  const yasa=u=>!u.olu&&u.c>0&&!u.zehirli,bek=[[],[]];
  const y=S.y=s=>Y[s].filter(yasa);
  const kop=(u,s,o)=>Object.assign({no:no++,i:u.i,k:u.k,al:u.al?1:0,tur:K[u.k].tur,a:u.a,c:u.c,tc:u.c,au:0,an:Object.assign({},u.an),s,vurdu:0,ilk:1,anka:u.k==='anka'?(u.al?2:1):0},o);
  const foto=u=>({no:u.no,k:u.k,al:u.al,a:u.a+u.au,c:u.c,an:Object.assign({},u.an),golge:u.golgeM});
  [ma,mb].forEach((m,s)=>{for(const u of m){const q=kop(u,s);if(u.gnazar)q.an.nazar=1;if(u.gzehir)q.an.zehir=1;Y[s].push(q);if(u.golge){const g=[u,s,{a:3,c:3,tc:3,golgeM:1}];if(m.length<AYAR.masa)Y[s].push(kop(...g));else bek[s].push(g)}}});
  const auralar=()=>{const l=[];for(const s of[0,1]){const v=y(s);v.forEach((u,i)=>{let n=0;for(const k of[v[i-1],v[i+1]])if(k&&K[k.k].aura)n+=K[k.k].aura(u,k.al?2:1);if(n!==u.au){l.push({no:u.no,a:u.a+n,c:u.c,da:n-u.au,dc:0});u.au=n}})}return l};
  auralar();L({t:'bas',y:[y(0).map(foto),y(1).map(foto)]});
  const auraKay=()=>{const l=auralar();if(l.length)L({t:'guc',l,sessiz:1})};
  S.sec=(s,n,f)=>r.karis(f?y(s).filter(f):y(s)).slice(0,n);
  S.guc=(us,a,c,src,tip)=>{us=us.filter(yasa);if(!us.length||(!a&&!c))return;for(const u of us){u.a+=a;u.c+=c;u.tc+=c}L({t:'guc',src:src&&src.no,tip,l:us.map(u=>({no:u.no,a:u.a+u.au,c:u.c,da:a,dc:c}))})};
  S.ver=(us,k,src)=>{us=us.filter(yasa);if(!us.length)return;for(const u of us)u.an[k]=1;L({t:'anahtar',k,src:src&&src.no,l:us.map(u=>u.no)})};
  const kalan2=[[],[]];S.kalici=(u,a,c)=>{if(u.i)kalan2[u.s].push([u.i,a,c])};
  S.dondur=(src,us)=>{if(!us.length)return;for(const u of us)u.don=1;L({t:'don',src:src.no,l:us.map(u=>u.no)})};
  // hasar listesi uygular; sonuçları döndürür, kırılan nazar ve yaralananları biriktirir
  let kirik=[],yarali=[];
  const vur=h=>{const l=[];for(const{u,n,z}of h){if(n<=0||u.olu)continue;if(u.an.nazar){u.an.nazar=0;l.push({no:u.no,n,nz:1,c:u.c});kirik.push(u)}else{u.c-=n;if(z)u.zehirli=1;l.push({no:u.no,n,c:u.c,z:z?1:0});yarali.push(u)}}return l};
  const tepki=()=>{const k=kirik,w=yarali;kirik=[];yarali=[];for(const u of k)if(yasa(u)&&K[u.k].kirilinca)K[u.k].kirilinca(S,u.s,u,u.al?2:1);for(const u of w)if(yasa(u)&&K[u.k].hasarinca)K[u.k].hasarinca(S,u.s,u,u.al?2:1)};
  S.buyu=(src,tip,us,n,yan)=>{us=us.filter(yasa);if(!us.length||n<=0)return;const l=vur(us.map((u,i)=>({u,n:i&&yan?yan:n})));L({t:'buyu',tip,src:src.no,l});tepki()};
  S.alevler=(src,s,n,h)=>{const l=[];for(let i=0;i<n;i++){const[u]=S.sec(s,1);if(!u)break;l.push(...vur([{u,n:h}]))}if(l.length)L({t:'buyu',tip:'alevler',src:src.no,l});tepki()};
  S.cagir=(s,i,k,m,tip='cagir')=>{if(Y[s].filter(x=>!x.olu).length>=AYAR.masa)return null;const b=K[k],an={};for(const q of b.an)an[q]=1;const u=kop({k,al:m>1,a:b.a*m,c:b.c*m,an},s);return koy(u,s,i,tip)};
  const koy=(u,s,i,tip)=>{const j=S.yer[s]===undefined?i:S.yer[s]++;Y[s].splice(j,0,u);const x=Y[s].slice(0,j).filter(q=>!q.olu).length;L({t:'cagir',s,x,u:foto(u),tip});for(const q of y(s))if(q!==u&&K[q.k].cagrilinca)K[q.k].cagrilinca(S,s,q,q.al?2:1,u);auraKay();return u};
  S.yer=[];
  function olumler(ilk){
    for(let g=0;g<60;g++){
      const d=[];for(const s of[ilk,1-ilk])for(const u of Y[s])if(!u.olu&&!yasa(u))d.push(u);
      if(!d.length){let e=0;for(const s of[ilk,1-ilk])while(bek[s].length&&Y[s].filter(x=>!x.olu).length<AYAR.masa){S.yer=[];koy(kop(...bek[s].shift()),s,Y[s].length,'golge');e=1}if(!e)return;continue}
      for(const u of d)u.olu=1;L({t:'olum',l:d.map(u=>u.no)});auraKay();
      for(const u of d){const s=u.s,b=K[u.k];S.olen[s].push(u);
        for(const q of y(s))if(K[q.k].olunce)K[q.k].olunce(S,s,q,q.al?2:1,u);
        S.yer=[];S.yer[s]=Y[s].indexOf(u);Y[s].splice(S.yer[s],1);
        if(b.vasiyet){const e=Math.max(1,...y(s).filter(q=>q.k==='erlik').map(q=>q.al?3:2));for(let j=0;j<e;j++){L({t:'vasiyet',no:u.no,s});b.vasiyet(S,s,u,u.al?2:1,S.yer[s])}}
        if(u.anka>0||u.an.yd){if(Y[s].filter(x=>!x.olu).length<AYAR.masa){const an=Object.assign({},u.an);let q;if(u.anka>0)q=kop(u,s,{a:u.a,c:u.tc,an,anka:u.anka-1});else{an.yd=0;const bn={};for(const w of b.an)if(w!=='yd')bn[w]=1;q=kop({k:u.k,al:u.al,a:b.a*(u.al?2:1),c:1,an:bn},s);if(u.golgeM){q.a=3;q.golgeM=1}}koy(q,s,S.yer[s],u.anka>0?'anka':'dogus')}}
        S.yer=[]}
    }}
  // savaş başı etkileri: taraflar sırayla
  let ilk=r.n(2);const sira=[Y[0].slice(),Y[1].slice()];
  for(let i=0;i<8;i++)for(const s of[ilk,1-ilk]){const u=sira[s][i];if(u&&yasa(u)&&K[u.k].basta){K[u.k].basta(S,s,u,u.al?2:1);olumler(s)}}
  let s=y(0).length===y(1).length?r.n(2):y(0).length>y(1).length?0:1;
  const carp=(u,s)=>{
    if(!y(1-s).length)return false;
    for(const q of y(s))if(K[q.k].saldirinca)K[q.k].saldirinca(S,s,q,q.al?2:1,u);
    let h=y(1-s);const sp=h.filter(q=>q.an.siper);h=r.sec(sp.length?sp:h);
    const v=y(1-s),i=v.indexOf(h),yan=[v[i-1],v[i+1]].filter(Boolean),a=u.a+u.au,z=u.an.zehir,b=K[u.k],H=[{u:h,n:a,z}];let st='vur';
    if(b.yarar&&u.ilk){for(const q of v)if(q!==h)H.push({u:q,n:u.al?2:1});st='yar'}
    if(b.kaya){for(const q of yan)H.push({u:q,n:b.kaya*(u.al?2:1)});st='kaya'}
    if(u.an.savurma){for(const q of yan)H.push({u:q,n:a,z});st='savur'}
    const geri=h.a+h.au,hz=h.an.zehir;u.ilk=0;
    const l=vur(H),g=vur([{u,n:geri,z:hz}])[0];
    L({t:'saldir',no:u.no,h:h.no,st,a,l,g});tepki();olumler(s);
    for(const q of y(s))if(K[q.k].ardindan&&y(1-s).length){K[q.k].ardindan(S,s,q,q.al?2:1,u);olumler(s)}
    return true};
  let bos=0;
  for(let t=0;t<400&&y(0).length&&y(1).length&&bos<2;t++){
    let u=null;for(let d=0;d<2&&!u;d++){u=y(s).find(q=>!q.vurdu&&(q.a+q.au>0));if(!u)for(const q of Y[s])q.vurdu=0}
    if(!u){bos++;s=1-s;continue}bos=0;u.vurdu=1;
    if(u.don){u.don=0;L({t:'coz',no:u.no})}
    else for(let v=0;v<(u.an.cv?2:1);v++){if(!yasa(u)||u.olu||!carp(u,s))break}
    s=1-s}
  const k0=y(0),k1=y(1),kaz=k0.length&&!k1.length?0:k1.length&&!k0.length?1:-1,kal=kaz<0?[]:kaz?k1:k0;
  const kd=kal.reduce((t,u)=>t+K[u.k].k,0);L({t:'son',kazanan:kaz,kalan:kal.map(u=>u.no)});
  return{kazanan:kaz,kademeler:kd,kalan:kal.length,log,kalici:kalan2}}

// ===== oyun =====
const kalip=(G,k,al)=>{const b=K[k],m=al?2:1,an={};for(const q of b.an)an[q]=1;return{i:G.no++,k,tur:b.tur,al:al?1:0,a:b.a*m,c:b.c*m,an}};
const havuzAl=(G,k)=>{if(G.havuz[k]>0){G.havuz[k]--;return true}return false};
const havuzVer=(G,u)=>{if(!K[u.k].cocuk)G.havuz[u.k]+=u.al?3:1};
function cek(G,r,kademeler,f){ // kademe ağırlığı verilir, havuzdan kart çeker
  let l=[];for(const[t,w]of kademeler){const v=LISTE.filter(k=>k.k===t&&G.havuz[k.id]>0&&(!f||f(k)));const n=v.reduce((a,k)=>a+G.havuz[k.id],0);if(n)l.push([v,w,n])}
  if(!l.length)return null;let x=r.s()*l.reduce((a,b)=>a+b[1],0);let e=l[0];for(const q of l){e=q;x-=q[1];if(x<0)break}
  x=r.s()*e[2];for(const k of e[0]){x-=G.havuz[k.id];if(x<0)return k.id}return e[0][e[0].length-1].id}
const agirliklar=t=>{const l=[];for(let i=t;i>0;i--)l.push([i,AYAR.agirlik[t-i]]);return l};
function dukkanDoldur(G,p,r){const n=AYAR.dukkan[p.kademe];while(p.dukkan.length<n){const ilk=!p.dukkan.some(u=>K[u.k].k===p.kademe);const k=cek(G,r,ilk&&p.dukkan.length===n-1?[[p.kademe,1]]:agirliklar(p.kademe))||cek(G,r,agirliklar(p.kademe));if(!k)break;havuzAl(G,k);p.dukkan.push(kalip(G,k))}}
const dukkanBos=(G,p)=>{for(const u of p.dukkan)havuzVer(G,u);p.dukkan=[]};
const say=(p,e)=>{if(!p.yapay)p.olay.push(e)};
function canKaybet(G,p,n){if(n<=0)return;p.can-=n;say(p,{t:'can',n});for(const u of p.masa)if(u.k==='padisah')gucVer(p,[u],u.al?4:2,u.al?4:2)}
function gucVer(p,us,a,c){if(!us.length)return;for(const u of us)ek(u,a,c);say(p,{t:'guc',l:us.map(u=>({i:u.i,da:a,dc:c}))})}
function baglam(G,p,u,h){const r=rasgele(G);return{G,p,u,h,r,masa:p.masa,guc:(us,a,c)=>gucVer(p,us,a,c),ver:(k,q)=>{k.an[q]=1;say(p,{t:'anahtar',i:k.i,k:q})},canver:n=>canKaybet(G,p,n),olay:e=>say(p,e),
  cagir:(k,m)=>{if(p.masa.length>=AYAR.masa)return;const v=kalip(G,k,m>1),i=p.masa.indexOf(u);p.masa.splice(i+1,0,v);say(p,{t:'cagir',i:v.i})},kesif:t=>kesifAc(G,p,t)}}
function kesifAc(G,p,t){const r=rasgele(G),l=[];for(let i=0;i<3;i++){const k=cek(G,r,[[t,1]],q=>!l.includes(q.id));if(k)l.push(k)}if(l.length)p.kesif.push({t,l})}
function ucle(G,p){for(;;){const n={};for(const u of[...p.masa,...p.el])if(!u.al)(n[u.k]=n[u.k]||[]).push(u);const v=Object.values(n).find(v=>v.length>=3);if(!v||p.el.filter(u=>!v.slice(0,3).includes(u)).length>=AYAR.el)return;
  const t=v.slice(0,3),b=K[t[0].k],g=kalip(G,t[0].k,1);for(const u of t){g.a+=u.a-b.a;g.c+=u.c-b.c;Object.assign(g.an,Object.fromEntries(Object.entries(u.an).filter(q=>q[1])));if(u.adli)g.adli=1;for(const m of[p.masa,p.el]){const i=m.indexOf(u);if(i>=0)m.splice(i,1)}}
  p.el.push(g);say(p,{t:'ucle',i:g.i,k:g.k})}}

function yeni(tohum,o={}){const G={s:2,t:tohum|0,no:1,tur:0,havuz:{},oy:[],son:[],bitti:0};for(const k of LISTE)G.havuz[k.id]=AYAR.havuz[k.k];const r=rasgele(G);
  G.secenek=r.karis(Object.keys(H)).slice(0,4);return G}
function basla(G,kahraman,o={}){const r=rasgele(G),d=r.karis(Object.keys(H).filter(h=>h!==kahraman));const bec=r.karis([1,.95,.85,.75,.65,.5,.35]);
  for(let i=0;i<8;i++)G.oy.push({n:i,kh:i?d[i-1]:kahraman,yapay:i||o.hepsi?1:0,bec:i?bec[i-1]:o.bec||1,egri:r.n(3)-1,can:AYAR.can,kademe:1,bedel:AYAR.yukselt[1]+1,altin:0,dukkan:[],donuk:0,el:[],masa:[],kesif:[],olay:[],levent:0,gucTur:-9,gucVar:1,rakip:-1,sira:0,seri:0});
  turBasla(G);return G}
function turBasla(G){G.tur++;const r=rasgele(G);G.asama='dukkan';
  for(const p of G.oy){if(p.sira)continue;p.altin=Math.min(10,G.tur+2);p.bedel=Math.max(0,p.bedel-1);p.levent=0;p.gucVar=1;
    if(p.donuk)p.donuk=0;else dukkanBos(G,p);dukkanDoldur(G,p,r);
    if(p.kh==='cezeri'&&G.tur%5===3&&p.el.length<AYAR.el){const k=cek(G,r,agirliklar(p.kademe),k=>k.tur==='Otomat');if(k){havuzAl(G,k);const u=kalip(G,k);p.el.push(u);say(p,{t:'hediye',i:u.i});ucle(G,p)}}}}
// --- oyuncu hareketleri: olmazsa sebebini yazı olarak döndürür
const HAR={
  al(G,p,i){const u=p.dukkan.find(u=>u.i===i);if(!u)return'Kart yok';if(p.altin<3)return'Altının yetmiyor';if(p.el.length>=AYAR.el)return'Elin dolu';p.altin-=3;p.dukkan.splice(p.dukkan.indexOf(u),1);if(K[u.k].tur==='Levent'){p.levent++;if(p.kh==='barbaros')ek(u,2,2)}p.el.push(u);ucle(G,p)},
  sat(G,p,i){const m=p.masa.some(u=>u.i===i)?p.masa:null;if(!m)return'Yalnız masadaki kart satılır';const u=m.find(u=>u.i===i);m.splice(m.indexOf(u),1);p.altin+=K[u.k].satis?K[u.k].satis*(u.al?2:1):1;havuzVer(G,u)},
  yenile(G,p){if(p.altin<1)return'Altının yetmiyor';p.altin--;p.donuk=0;dukkanBos(G,p);dukkanDoldur(G,p,rasgele(G))},
  dondur(G,p){p.donuk=p.donuk?0:1},
  yukselt(G,p){if(p.kademe>=6)return'En üst kademedesin';if(p.altin<p.bedel)return'Altının yetmiyor';p.altin-=p.bedel;p.kademe++;p.bedel=p.kademe<6?AYAR.yukselt[p.kademe]:0},
  tasi(G,p,i,j){const u=p.masa.find(u=>u.i===i);if(!u)return'Kart yok';const a=p.masa.indexOf(u);p.masa.splice(a,1);p.masa.splice(Math.max(0,Math.min(p.masa.length,j)),0,u)},
  oyna(G,p,i,j,hi,kenet){const u=p.el.find(u=>u.i===i);if(!u)return'Kart yok';
    if(kenet){const h=p.masa.find(q=>q.i===kenet);if(!h||K[h.k].tur!=='Otomat'||!u.an.kenet)return'Yalnız bir Otomat’a kenetlenir';p.el.splice(p.el.indexOf(u),1);for(const q in u.an)if(u.an[q]&&q!=='kenet'&&!h.an[q]){h.an[q]=1;say(p,{t:'anahtar',i:h.i,k:q})}gucVer(p,[h],u.a,u.c);h.kt=(h.kt||0)+(u.al?3:1);if(u.al)kesifAc(G,p,Math.min(6,p.kademe+1));return}
    if(p.masa.length>=AYAR.masa)return'Masa dolu';p.el.splice(p.el.indexOf(u),1);p.masa.splice(j===undefined?p.masa.length:Math.max(0,Math.min(p.masa.length,j)),0,u);const b=K[u.k];
    if(b.gelis){const n=Math.max(1,...p.masa.filter(q=>q.k==='meddah'&&q!==u).map(q=>q.al?3:2)),h=p.masa.find(q=>q.i===hi);for(let q=0;q<n;q++)b.gelis(baglam(G,p,u,h),u.al?2:1)}
    if(u.al)kesifAc(G,p,Math.min(6,p.kademe+1));ucle(G,p)},
  guc(G,p,hi){const h=H[p.kh],e=gucHali(G,p);if(e)return e;const t=p.masa.find(u=>u.i===hi);if(h.hedef&&(!t||!h.hedef(t)))return'Uygun bir savaşçı seç';p.altin-=h.bedel;p.gucVar=0;p.gucTur=G.tur;h.yap(baglam(G,p,null,t))},
  kesif(G,p,k){const d=p.kesif[0];if(!d||!d.l.includes(k))return'Kart yok';if(p.el.length>=AYAR.el)return'Elin dolu, önce kart oyna';p.kesif.shift();havuzAl(G,k);const u=kalip(G,k);p.el.push(u);ucle(G,p)}
};
function gucHali(G,p){const h=H[p.kh];if(!h.yap)return'Bu güç kendiliğinden çalışır';if(!p.gucVar)return'Bu tur kullandın';if(p.altin<h.bedel)return'Altının yetmiyor';if(h.kosul&&!h.kosul(p,G))return p.kh==='evliya'?(p.el.length>=AYAR.el?'Elin dolu':`${5-(G.tur-p.gucTur)} tur sonra`):'Masada savaşçı yok';if(h.hedef&&!p.masa.some(h.hedef))return'Uygun savaşçı yok';return''}
const hedefler=(p,u)=>{const b=K[u.k];return b.hedef?p.masa.filter(b.hedef):[]};
const guc=(m,u)=>{const i=m.indexOf(u);let n=0;for(const k of[m[i-1],m[i+1]])if(k&&K[k.k].aura)n+=K[k.k].aura({tur:K[u.k].tur},k.al?2:1);return u.a+n};

// tur sonu etkileri (masada, savaştan önce)
function turSonu(G,p){for(const u of p.masa.slice())if(K[u.k].sonda){say(p,{t:'sira',i:u.i});K[u.k].sonda(baglam(G,p,u),u.al?2:1)}}
const sinir=(G,n)=>{const s=G.oy.filter(p=>!p.sira).length;return s<=4?n:Math.min(n,G.tur<=3?5:G.tur<=7?10:15)};
// eşleşme ve bütün savaşlar; oyuncunun savaşı kaydedilir
function savasTuru(G,kayitli=0){const r=rasgele(G),y=G.oy.filter(p=>!p.sira);let l=r.karis(y),es=[];
  for(let d=0;d<30;d++){l=r.karis(y);es=[];for(let i=0;i<l.length;i+=2)es.push([l[i],l[i+1]]);if(!es.some(([a,b])=>b&&a.rakip===b.n)||y.length<4)break}
  let benim=null;const hasar=[];
  for(let[a,b]of es){let hay=0;if(!b){b=G.oy.filter(p=>p.sira).sort((p,q)=>p.sira-q.sira)[0]||{n:-1,masa:[],kademe:1,kh:'dedekorkut'};hay=1}
    if(b.n===kayitli){[a,b]=[b,a]}
    const ben=a.n===kayitli||b.n===kayitli;const x=savas(a.masa,b.masa,r,ben);const kz=x.kazanan===0?a:x.kazanan===1?b:null,kb=x.kazanan===0?b:a;let n=0;
    if(kz){n=sinir(G,kz.kademe+x.kademeler);if(!(hay&&kb===b))hasar.push([kb,n]);kz.seri=Math.max(1,(kz.seri||0)+1);kb.seri=Math.min(-1,(kb.seri||0)-1)}
    [a,b].forEach((p,s)=>{if(p===b&&hay)return;for(const[i,x1,c1]of x.kalici[s]){const u=p.masa.find(u=>u.i===i);if(u)ek(u,x1,c1)}});
    a.rakip=b.n;if(!hay)b.rakip=a.n;a.sonuc=!kz?0:kz===a?1:-1;if(!hay)b.sonuc=!kz?0:kz===b?1:-1;
    if(ben)benim={rakip:b.n,hayalet:hay,kazanan:x.kazanan,n,log:x.log,foto:{can:a.can,kademe:a.kademe,rcan:hay?0:b.can,rkademe:b.kademe,kh:a.kh,rkh:b.kh}}}
  for(const[p,n]of hasar)canKaybet(G,p,n);
  for(const p of y)for(const u of p.masa){delete u.gnazar;delete u.gzehir;delete u.golge}
  const o=y.filter(p=>p.can<=0).sort((p,q)=>p.can-q.can);let kal=y.length;for(const p of o){p.sira=kal--;p.oldu=G.tur;dukkanBos(G,p);for(const u of p.el)havuzVer(G,u);p.el=[];p.kesif=[]}
  const s=G.oy.filter(p=>!p.sira);if(s.length===1){s[0].sira=1}if(s.length<=1)G.bitti=1;
  G.asama='savas';return benim}

// ===== yapay rakip =====
const TURLU={Cin:1.1,Ejder:1,Hortlak:1.15,Levent:1.2,Otomat:1.1,Hayvan:1.1,'Savaşçı':1};
const EK={keloglan:.5,kedi:1.2,acemi:.6,bozkurt:2,pinar:2.5,bekci2:2.5,topcu:2.5,susaati:2.8,kemankes:2.5,simitci:3,disikurt:4,albasti:3.5,ruh:1.5,kurekci:2,nine:3,asik:4.5,karakoncolos:3,aga:6,deve:4,akinci:3,kalyon:4.5,pehlivan:3.5,mehteran:3,yadaci:6,gokkurt:3,ifrit:3,buran:4,gulyabani:3.5,reis:4,tavus:5,meddah:1,anka:11,padisah:4,yedibas:10,erlik:4,kaptan:9,kalesaati:8,koroglu:7,tepegoz:12,ocakcini:1,yilan:1,mico:1};
const SINERJI={bozkurt:['Hayvan',1.5],gokkurt:['Hayvan',1.5],yilan:['Ejder',.6],pinar:['Ejder',.8],buran:['Ejder',2],kalyon:['Levent',1.2],kaptan:['Levent',2.4],reis:['Levent',1.6],kurekci:['Levent',1.4],mico:['Levent',.6],susaati:['Otomat',1.2],kalesaati:['Otomat',2.2],koroglu:['Savaşçı',2.2],aga:['Hortlak',2.2],akinci:['Savaşçı',1.8],deve:['Hayvan',1.2],serbetci:['Otomat',1],gulyabani:['Hortlak',1],ifrit:['Cin',2],padisah:['Cin',1]};
function deger(p,u,ozel){const b=K[u.k],a=u.a,c=u.c;let v=a+c;if(u.an.nazar)v+=a*.7+1;if(u.an.siper)v+=c*.12;if(u.an.zehir)v+=5+p.kademe*1.3;if(u.an.cv)v+=a*.8;if(u.an.savurma)v+=a*.8;if(u.an.yd)v+=a*.5+1;v+=(EK[u.k]||0)*(u.al?1.8:1);
  const m=p.masa.filter(k=>k!==u);if(b.tur!=='Türsüz')v+=m.filter(k=>K[k.k].tur===b.tur).length*TURLU[b.tur]*(ozel?1.6:1.4);const s=SINERJI[u.k];if(s)v+=m.filter(k=>K[k.k].tur===s[0]).length*s[1]*(u.al?1.7:1);
  if(b.vasiyet)v+=m.some(k=>k.k==='erlik')?4:0;if(p.tutku&&b.tur===p.tutku)v+=2+p.kademe;return v}
const EGRI=[0,0,2,5,7,9,11];
function yapayOyna(G,p){const r=rasgele(G),bec=p.bec,gur=()=>(r.s()-.5)*(1-bec)*9,b=(o,...a)=>!HAR[o](G,p,...a);
  const kesif=()=>{let g=0;while(p.kesif.length&&p.el.length<AYAR.el&&g++<5){const l=p.kesif[0].l;let e=l[0],m=-1e9;for(const k of l){const v=alDeger(kalip(G,k))+gur();if(v>m){m=v;e=k}}b('kesif',e)}};
  const alDeger=u=>{const n=[...p.masa,...p.el].filter(q=>q.k===u.k&&!q.al).length;return deger(p,u)+(n===2?9+p.kademe:n===1?2:0)};
  const zayif=()=>p.masa.slice().sort((x,y)=>satDeger(x)-satDeger(y))[0];
  const satDeger=u=>{const n=[...p.masa,...p.el].filter(q=>q.k===u.k&&!q.al).length;return deger(p,u)+(n>=2&&!u.al?3:0)};
  const elOyna=()=>{let g=0;while(p.el.length&&g++<20){const u=p.el.slice().sort((x,y)=>(y.al-x.al)||deger(p,y)-deger(p,x))[0];
      if(u.an.kenet){const h=p.masa.filter(q=>K[q.k].tur==='Otomat').sort((x,y)=>deger(p,y)-deger(p,x))[0];if(h&&(p.masa.length>4)){b('oyna',u.i,0,0,h.i);kesif();continue}}
      if(p.masa.length>=AYAR.masa){const z=zayif();if(deger(p,u,1)>satDeger(z)+.5||u.al)b('sat',z.i);else break}
      const t=hedefler(p,u).sort((x,y)=>deger(p,y)-deger(p,x))[0];if(!b('oyna',u.i,p.masa.length,t&&t.i))break;kesif()}};
  kesif();elOyna();
  const ist=EGRI.reduce((a,t,i)=>i&&G.tur>=t+(i>2?p.egri:0)+(bec<.6&&i>2?1:0)?i:a,1);
  const alinabilir=()=>p.masa.length+p.el.length;
  if(p.kademe<6&&p.altin>=p.bedel&&(p.kademe<ist||(p.altin-p.bedel>=6&&p.kademe<5)||(p.bedel<=2&&p.kademe<=ist))&&(p.can>12||p.bedel<=4||p.kademe<4))b('yukselt');
  const gucKul=()=>{const h=H[p.kh];if(gucHali(G,p))return;if(p.kh==='evliya'){if(p.altin>=3)b('guc');kesif();elOyna();return}
    if(h.hedef){const t=p.masa.filter(h.hedef).sort((x,y)=>p.kh==='sahmaran'?((y.an.cv||0)*5+(y.an.savurma||0)*8+(y.an.nazar||0)*4-y.a*.1)-((x.an.cv||0)*5+(x.an.savurma||0)*8+(x.an.nazar||0)*4-x.a*.1):p.kh==='umay'?y.a-x.a:deger(p,y)-deger(p,x))[0];if(t)b('guc',t.i)}else b('guc')};
  if(p.kh==='evliya'||G.tur>(p.kh==='dedekorkut'?2:5))gucKul();
  for(let g=0;g<40;g++){
    const l=p.dukkan.map(u=>[u,alDeger(u)+gur()]).sort((x,y)=>y[1]-x[1])[0];const dolu=alinabilir()>=AYAR.masa,z=dolu&&p.masa.length?satDeger(zayif()):0;
    const uygun=l&&(dolu?l[1]>z+1.5:true);
    if(uygun&&p.altin>=3){if(!b('al',l[0].i))break;elOyna();kesif();elOyna();continue}
    if(dolu&&p.altin>=1&&r.s()<.35+bec*.65){b('yenile');continue}
    if(uygun&&dolu&&p.altin===2&&l[1]>z+4&&p.masa.length){b('sat',zayif().i);continue}
    break}
  gucKul();
  if(p.altin>=1&&!p.dukkan.some(u=>alDeger(u)>12)&&alinabilir()>=5&&r.s()<bec)b('yenile');
  const pr=p.dukkan.some(u=>[...p.masa,...p.el].filter(q=>q.k===u.k&&!q.al).length>=2||alDeger(u)>(p.masa.length>=7?satDeger(zayif())+5:15+p.kademe*2));if(pr&&!p.donuk&&r.s()<bec)b('dondur');
  duzen(p)}
function duzen(p){const o=u=>{const a=u.a;let v=a*.5;if(u.an.savurma)v+=30;if(K[u.k].yarar)v+=26;if(K[u.k].kaya)v+=24;if(u.an.cv)v+=16;if(u.an.nazar)v+=6;if(u.an.siper)v-=4;if(['erlik','koroglu','kaptan','meddah','padisah','aga','kalyon','asik','reis','gokkurt'].includes(u.k))v-=40;if(K[u.k].vasiyet)v+=5;return v};
  p.masa.sort((x,y)=>o(y)-o(x));
  for(const k of['bozkurt','mehteran']){const u=p.masa.find(q=>q.k===k);if(!u)continue;const m=p.masa.filter(q=>q!==u);let e=0,ev=-1;for(let i=0;i<=m.length;i++){const w=q=>!q?0:k==='bozkurt'?(K[q.k].tur==='Hayvan'?3+(q.an.cv?2:0):0):1+q.a*.1+(q.an.cv?3:0)+(q.an.savurma?3:0);const v=w(m[i-1])+w(m[i]);if(v>ev){ev=v;e=i}}m.splice(e,0,u);p.masa.splice(0,p.masa.length,...m)}}
const yapaylar=G=>{for(const p of G.oy)if(p.yapay&&!p.sira)yapayOyna(G,p)};
// turu bitirir: tur sonu etkileri → savaşlar. Dönen: oyuncunun savaşı
function turuBitir(G){yapaylar(G);for(const p of G.oy)if(!p.sira){p.kesif=[];turSonu(G,p);say(p,{t:'savas'})}return savasTuru(G)}
const siralama=G=>G.oy.slice().sort((a,b)=>(a.sira||0)-(b.sira||0)||b.can-a.can);
const tur=(p)=>{const n={};for(const u of p.masa){const t=K[u.k].tur;if(t!=='Türsüz')n[t]=(n[t]||0)+1}const e=Object.entries(n).sort((a,b)=>b[1]-a[1])[0];return e?{t:e[0],n:e[1]}:null};
return{K,H,LISTE,AYAR,AD,ACIK,TUR,HAR,yeni,basla,turBasla,turuBitir,savas,savasTuru,yapayOyna,yapaylar,turSonu,rasgele,kalip,gucHali,hedefler,guc,siralama,anaTur:tur,sinir}})();
