/* ---------- ayar paneli: oyun sürerken bütün sayıları değiştirir ---------- */
var DEV=true, AYAR_KEY='isonburg.ayar', AROOT={R:RULES,D:DEF,F:FOE}, ayarD={}, ayarV={}, AY={}, ayarTab=null;
var BN={house:'Ev',well:'Kuyu',wood:'Oduncu',field:'Tarla',quarry:'Taş ocağı',fisher:'Balıkçı',market:'Pazar',store:'Depo',tower:'Kule',wall:'Sur',gate:'Kapı',barracks:'Kışla',saw:'Hızar',mill:'Değirmen',orchard:'Meyve bahçesi',inn:'Han',road:'Yol'};
var AYAR=[
  ['Zaman',[['R.day','Bir gün kaç saniye',60,600,10],['R.gs','Oyunun genel hızı (×)',0.25,4,0.25],['R.speed','Köylü yürüme hızı',0.5,4,0.1]]],
  ['Başlangıç',[['R.start.wood','Odun',0,200,5],['R.start.stone','Taş',0,200,5],['R.start.wheat','Buğday',0,200,5],['R.start.fish','Balık',0,200,5],['R.start.gold','Altın',0,300,5],['R.baseCap','Depo sınırı (deposuz)',20,300,10],['R.storeCap','Her deponun eki',20,400,10]]],
  ['Fiyatlar',Object.keys(DEF).map(function(t){ return ['D.'+t+'.cost.wood',BN[t]+': odun',0,60,1]; }).reduce(function(a,q){ var t=q[0].split('.')[1]; a.push(q,['D.'+t+'.cost.stone',BN[t]+': taş',0,60,1]); return a; },[]).concat([['R.costUp','Aynı binadan her yenisi ne kadar pahalı',0,0.3,0.01,'%'],['R.refund','Yıkınca geri gelen',0,1,0.05,'%']])],
  ['Üretim',[['R.work.wood','Odun kesme süresi (sn)',0.5,15,0.5],['R.work.plank','Kereste biçme süresi (sn)',0.5,15,0.5],['R.work.bread','Ekmek yapma süresi (sn)',0.5,15,0.5],['R.work.fruit','Meyve toplama süresi (sn)',0.5,15,0.5],['R.work.wheat','Tarla işi süresi (sn)',0.5,15,0.5],['R.work.stone','Taş kırma süresi (sn)',0.5,15,0.5],['R.work.fish','Balık tutma süresi (sn)',0.5,15,0.5],['R.treeWood','Bir ağaçtan çıkan odun',1,30,1],['R.regrow','Ağaç kaç günde büyür',1,20,1],['R.errandChance','İşçinin mola isteği',0,1,0.05,'%']]],
  ['Köylüler',[['D.house.pop','Küçük evde kişi',1,6,1],['R.roadSpeed','Yolda yürüme hızı (×)',1,3,0.1],['R.breadFood','Bir ekmek kaç kişi doyurur',1,4,0.5],['R.growPlank','Tüccar evine büyümek için kereste',0,30,1],['R.richDays','Tüccar evine büyümek için mutlu gün',1,6,1],['R.inpKeep','Hızar ve değirmenin dokunmadığı stok',0,60,5],['R.innR','Hanın ulaştığı uzaklık',5,40,1],['R.food','Kişi başı günlük yemek',0,4,0.25],['R.upgradeDays','Ev kaç mutlu günde büyür',1,6,1],['R.wellR','Kuyunun ulaştığı uzaklık',3,20,1],['R.marketR','Pazarın ulaştığı uzaklık',5,40,1],['R.towerR','Kulenin güven verdiği uzaklık',3,25,1]]],
  ['Altın',[['R.tax','Kişi başı günlük vergi',0,3,0.1],['R.taxMul.1','Zanaatkâr vergisi (×)',1,5,0.25],['R.taxMul.2','Tüccar vergisi (×)',1,8,0.25],['D.saw.cost.gold','Hızar: altın',0,150,5],['D.mill.cost.gold','Değirmen: altın',0,150,5],['D.inn.cost.gold','Han: altın',0,300,5],['R.price.plank','Pazar fiyatı: kereste',0.1,5,0.1],['R.price.bread','Pazar fiyatı: ekmek',0.1,5,0.1],['R.price.fruit','Pazar fiyatı: meyve',0.1,5,0.1],['R.marketGold','Pazarda bir satış',0,6,1],['R.soldierPay','Asker maaşı (günlük)',0,6,1],['R.goalGold','Hedef ödülü',0,50,1],['R.waveGold','Dalga ödülü',0,100,1],['R.upGold.0','2. seviyeye geliştirme',5,300,5],['R.upGold.1','3. seviyeye geliştirme',5,600,5],['R.upRes','Geliştirmenin odun ve taş payı (×)',0,5,0.25],['R.price.wood','Pazar fiyatı: odun',0.1,4,0.1],['R.price.stone','Pazar fiyatı: taş',0.1,4,0.1],['R.price.wheat','Pazar fiyatı: buğday',0.1,4,0.1],['R.price.fish','Pazar fiyatı: balık',0.1,4,0.1],['R.sellCut','Satarken kesinti',0,0.9,0.05,'%']]],
  ['Savunma',[['R.waves','Zafer için dalga',5,40,1],['R.firstWaveDay','İlk saldırı günü',1,10,1],['R.waveBase','İlk dalgada haydut',0,15,1],['R.waveAdd','Her dalgada artış',0,3,0.05],['R.waveHp','Her dalgada güçlenme',0,0.15,0.005,'%'],['F.bandit.hp','Haydut canı',5,200,1],['F.bandit.dmg','Haydut vuruşu',1,40,1],['F.axer.hp','Baltacı canı',5,300,2],['F.axer.dmg','Baltacı vuruşu',1,60,1],['F.chief.hp','Reis canı',50,1000,10],['F.chief.dmg','Reis vuruşu',1,100,1],['R.towerRange','Kule menzili',3,15,0.5],['R.towerCd','Kule: iki ok arası (sn)',0.2,4,0.1],['R.towerDmg','Kule vuruşu',1,60,1],['R.upTower','Kule: seviye başına güç',0,1.5,0.05,'%'],['D.barracks.soldiers','Kışla başına asker',1,8,1],['R.soldierHp','Asker canı',10,400,5],['R.soldierDmg','Asker vuruşu',1,60,1],['R.soldierRespawn','Asker kaç sn sonra döner',5,180,5],['D.wall.hp','Sur dayanıklılığı',20,800,10],['D.house.hp','Ev dayanıklılığı',20,500,10],['D.tower.hp','Kule dayanıklılığı',20,800,10]]],
  ['Beylikler',[['R.rvGift','Hediye: altın',0,100,5],['R.rvGiftRel','Hediyenin ilişkiye katkısı',1,40,1],['R.rvRoute','Ticaret yolu: altın',0,200,5],['R.rvRouteRel','Yol için gereken ilişki',0,100,5],['R.rvRouteBase','Yol geliri: taban',0,30,1],['R.rvRouteLv','Yol geliri: beylik seviyesi başına',0,20,1],['R.rvGrow','Beyliğin günlük büyümesi',0,10,0.5],['R.rvGrowDay','Büyümenin gün başına artışı',0,2,0.05],['R.rvRaid','Düşman beyliğin dalgaya kattığı akıncı',0,8,1],['R.rvAid','Yardımda gelen odun, taş, buğday',0,60,5]]],
  ['Olaylar',[['R.eventDay','Gündüz olay çıkma şansı',0,1,0.05,'%'],['R.eventNight','Gece olay çıkma şansı',0,1,0.05,'%'],['D.house.rev','Evin açtığı sis',2,15,1],['D.tower.rev','Kulenin açtığı sis',4,25,1]]]
];
RULES.gs=1;
function aget(p){ var a=p.split('.'), o=AROOT[a[0]], i; for(i=1;i<a.length;i++) o=o===undefined?undefined:o[a[i]]; return o===undefined?0:o; }
function aset(p,v){ var a=p.split('.'), o=AROOT[a[0]], i, was; for(i=1;i<a.length-1;i++) o=o[a[i]]; was=o[a[i]]; o[a[i]]=v; if(p==='R.day'&&was>0&&was!==v) G.t*=v/was; }
function afmt(q,v){ return q[5]==='%'?'%'+Math.round(v*1000)/10:String(Math.round(v*100)/100).replace('.',','); }
AYAR.forEach(function(g){ g[1].forEach(function(q){ ayarD[q[0]]=aget(q[0]); AY[q[0]]=[g[0],q]; }); });
try{ var _a=JSON.parse(localStorage.getItem(AYAR_KEY)||'{}'); for(var _k in _a) if(AY[_k]&&isFinite(_a[_k])&&_a[_k]>=AY[_k][1][2]&&_a[_k]<=AY[_k][1][3]){ ayarV[_k]=_a[_k]; aset(_k,_a[_k]); } }catch(e){}
function ayarPut(p,v){
  var q=AY[p][1]; v=Math.max(q[2],Math.min(q[3],Math.round(v/q[4])*q[4])); v=Math.round(v*10000)/10000; aset(p,v); if(Math.abs(v-ayarD[p])<1e-9) delete ayarV[p]; else ayarV[p]=v;
  try{ localStorage.setItem(AYAR_KEY,JSON.stringify(ayarV)); }catch(e){}
  if(booted&&G.mode!=='demo'){ rebuild(); updateNeeds(); updateBar(); } ayarCount(); return v;
}
function ayarCount(){ var n=Object.keys(ayarV).length, e=$('aySend'); if(e) e.lastChild.textContent='Ayarları gönder'+(n?' ('+n+')':''); }
function ayarText(){
  var l=['ISONBURG ayarları · sürüm '+VER], g=''; if(!Object.keys(ayarV).length) l.push('Hiçbir ayar değişmedi.');
  AYAR.forEach(function(gr){ gr[1].forEach(function(q){ if(ayarV[q[0]]===undefined) return; if(g!==gr[0]){ g=gr[0]; l.push('',g); } l.push('• '+q[1]+': '+afmt(q,ayarD[q[0]])+' → '+afmt(q,ayarV[q[0]])); }); });
  l.push('','KOD '+JSON.stringify(ayarV)); return l.join('\n');
}
function sendAyar(){
  var t=ayarText(), done=function(ok){ var b=openPanel(), h=el('h2','',b); el('span','',h,ok?'Ayarlar kopyalandı':'Ayarların'); btn(h,'Kapat',closePanel); el('p','',b,'Bu metni sohbete yapıştır, oyunun kalıcı ayarı yapayım.').style.margin='6px 0 8px'; var a=el('textarea','scroll',b); a.readOnly=true; a.value=t; a.id='ayText'; a.addEventListener('focus',function(){ a.select(); }); };
  if(navigator.share&&('ontouchstart' in window)){ navigator.share({title:'ISONBURG ayarları',text:t}).catch(function(e){ if(e&&e.name==='AbortError') return; copy(); }); return; } copy();
  function copy(){ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function(){ done(true); },function(){ done(false); }); else done(false); }
}
function ayarRow(p,q){
  var r=el('div','ar',p), t=el('div','at',r), n=el('span','',t,q[1]), v=el('b','',t), rs=el('button','rs',t,'↺'), c=el('div','ac',r), m=el('button','btn',c,'−'), i=el('input','',c), pl=el('button','btn',c,'+');
  i.type='range'; i.min=q[2]; i.max=q[3]; i.step=q[4]; function show(){ var x=aget(q[0]); i.value=x; v.textContent=afmt(q,x); r.classList.toggle('ch',ayarV[q[0]]!==undefined); rs.title='İlk hâli: '+afmt(q,ayarD[q[0]]); }
  i.addEventListener('input',function(){ ayarPut(q[0],+i.value); show(); }); m.addEventListener('click',function(){ ayarPut(q[0],aget(q[0])-q[4]); show(); }); pl.addEventListener('click',function(){ ayarPut(q[0],aget(q[0])+q[4]); show(); }); rs.addEventListener('click',function(){ ayarPut(q[0],ayarD[q[0]]); show(); }); n.addEventListener('click',function(){}); show();
}
var ATOOLS=[['Kaynak +50',function(){ RES.forEach(function(k){ if(k!=='gold') res[k]=Math.min(cap,res[k]+50); }); res.gold+=50; updateBar(); }],['Kaynakları sıfırla',function(){ RES.forEach(function(k){ res[k]=0; }); updateBar(); }],
  ['Sabaha atla',function(){ G.t=(dayNo()-1+0.985)*RULES.day; }],['Akşama atla',function(){ G.t=(dayNo()-1+0.6)*RULES.day; }],['Saldırı başlat',function(){ if(G.mode!=='defend') return toastTxt('Yalnız Savunmacı modunda'); if(G.waveOn) return; if(!G.plan){ var d=RULES.firstWaveDay; RULES.firstWaveDay=0; planWave(); RULES.firstWaveDay=d; } if(G.plan){ G.t=(dayNo()-1+RULES.waveStart+0.005)*RULES.day; startWave(); } }],
  ['Bütün sisi aç',function(){ explored.fill(1); fogBusy=true; walkDirty=true; }],['Binaları onar',function(){ buildings.forEach(function(b){ b.hp=DEF[b.t].hp; }); }],
  ['Tüccar','merchant'],['Kayıp köylü','lost'],['Ekin çemberi','crop'],['Kuraklık','drought'],['Salgın','plague'],['Gece ışıkları','wisps'],['Düşen yıldız','star'],['Hayalet tekne','boat']];
function toastTxt(t){ toastEl.textContent=t; toastEl.classList.remove('good'); toastEl.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(function(){ toastEl.classList.remove('show'); },1900); }
function openAyar(on){
  var a=$('ayar'); if(!on){ a.classList.remove('show'); document.body.classList.remove('ayarOn'); return; }
  a.innerHTML=''; a.classList.add('show'); document.body.classList.add('ayarOn'); cardSel=null; if(booted) refreshUI();
  var h=el('div','ah',a); el('b','',h,'Ayar paneli'); btn(h,'Sıfırla',function(){ Object.keys(ayarV).forEach(function(k){ ayarPut(k,ayarD[k]); }); openAyar(true); }); btn(h,'Kapat',function(){ openAyar(false); });
  var tb=el('div','atabs scroll',a), bd=el('div','abody scroll',a); if(!ayarTab) ayarTab=AYAR[0][0];
  AYAR.map(function(g){ return g[0]; }).concat(['Dene']).forEach(function(n){ btn(tb,n,function(){ ayarTab=n; openAyar(true); },n===ayarTab?'on':''); });
  if(ayarTab==='Dene'){ var g=el('div','atools',bd); ATOOLS.forEach(function(q){ btn(g,q[0],function(){ if(G.mode==='demo') return toastTxt('Önce bir oyun aç'); if(typeof q[1]==='string'){ if(!runEvent(q[1])) toastTxt('Şu an olamıyor (gece, tarla ya da köylü gerekebilir)'); } else q[1](); refreshUI(); }); }); }
  else AYAR.forEach(function(g){ if(g[0]===ayarTab) g[1].forEach(function(q){ ayarRow(bd,q); }); });
  var f=el('div','af',a), s=btn(f,'Ayarları gönder',sendAyar,'on'); s.id='aySend'; ayarCount(); var on2=tb.querySelector('.on'); if(on2) tb.scrollLeft=Math.max(0,on2.offsetLeft-60);
}
