// ---- temel araçlar, dil, kayıt ----
const TAU=Math.PI*2,W0=1280,H0=640;
// eski telefonlarda (iOS 15 ve altı) tuvalin yuvarlak köşeli kutusu yok: kendimiz ekleriz
for(const K of[window.CanvasRenderingContext2D,window.Path2D])if(K&&!K.prototype.roundRect)K.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+(r&&r.length?r[0]:r)||0,Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const hyp=Math.hypot,ease=t=>t*t*(3-2*t);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const Q=new URLSearchParams(location.search);
const store={get(k,d){try{const v=localStorage.getItem('jd.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('jd.'+k,JSON.stringify(v))}catch(e){}}};
let LANG=Q.get('lang')||store.get('lang',(navigator.language||'tr').toLowerCase().startsWith('tr')?'tr':'en');
const TX={
 play:['Oyna','Play'],best:['Yıldızların','Your stars'],map:['Sefer haritası','Campaign map'],go:['Savun','Defend'],soon:['Yakında','Coming soon'],next:['Sonraki bölüm','Next level'],back:['Geri','Back'],lvN:['Bölüm {n}','Level {n}'],
 lock:['Açmak için önce {n} bölümünü kazan.','Win {n} first to open this level.'],soonT:['Bu bölüm bir sonraki sürümde açılacak.','This level opens in the next version.'],bossS:['Kara Çete\'nin devi','Giant of the Black Gang'],
 l_derbent:['Derbent Geçidi','Derbent Pass'],s_derbent:['Kara Çete derbenti basıyor. Tek yol var, köprüyü iyi kullan.','The Black Gang storms the pass. One road, one bridge. Use it well.'],
 l_kapadokya:['Kapadokya','Cappadocia'],s_kapadokya:['Yol peribacalarının arasında ikiye ayrılıyor. Yeraltı şehrinin taş kapısı açılınca lağımcılar çıkar.','The road splits among the fairy chimneys. When the underground city\'s stone door opens, sappers come out.'],
 l_bogaz:['Boğaz Hisarı','Bosphorus Fort'],s_bogaz:['Çete hem karadan hem kayıkla geliyor. Kıyıyı boş bırakma.','The gang comes by land and by boat. Do not leave the shore empty.'],
 l_karli:['Karlı Dağ Geçidi','Snowy Mountain Pass'],s_karli:['Çete donmuş gölün üstünden iniyor. Buzda herkes hızlı kayar.','The gang comes down across a frozen lake. Everyone slides fast on ice.'],n_karli:['Buzda herkes hızlı kayar.','Everyone slides faster on ice.'],
 l_col:['Çöl Kervan Yolu','Desert Caravan Road'],s_col:['Kervansarayı koru. Kum fırtınası kopunca kulelerin menzili kısalır.','Guard the caravan inn. When a sandstorm hits, tower range gets shorter.'],n_col:['Kum fırtınasında kulelerin menzili kısalır.','Sandstorms shorten tower range.'],
 l_sokak:['İstanbul Sokakları','Streets of Istanbul'],s_sokak:['Son savaş, gece yarısı. Yol kısa, arsa az. Ara sokaklara dikkat et.','The last battle, at midnight. A short road and few plots. Watch the alleys.'],n_sokak:['Baloncuklar ara sokaktan gelecekleri gösterir.','Bubbles show who will come from the alleys.'],
 v_karli:['Geçit senin!','The pass is clear!'],w_karli:['Tepegöz buzda kaydı, bir daha kalkamadı.','Tepegöz slipped on the ice and stayed down.'],
 v_col:['Kervan yolu senin!','The road is yours!'],w_col:['Fırtına dindi, kervan yola çıktı.','The storm is over and the caravan moves on.'],
 v_sokak:['İstanbul senin!','Istanbul is yours!'],w_sokak:['Kara Çete dağıldı, sefer bitti. Herkes sokakta kutluyor.','The Black Gang is broken. The campaign is over and the whole street celebrates.'],
 stormB:['Kum fırtınası!','Sandstorm!'],tep2:['İkiz Tepegöz','Twin Tepegöz'],bossS2:['Kardeşini de getirmiş','He brought his brother'],
 v_derbent:['Geçit senin!','The pass is yours!'],v_kapadokya:['Kapadokya senin!','Cappadocia is yours!'],v_bogaz:['Boğaz senin!','The Bosphorus is yours!'],
 w_derbent:['Tepegöz devrildi, derbent güvende.','Tepegöz is down. The pass is safe.'],w_kapadokya:['Tepegöz peribacalarının arasında devrildi.','Tepegöz fell among the fairy chimneys.'],w_bogaz:['Kayıklar geri döndü, hisar ayakta.','The boats turned back. The fort still stands.'],lang:['English','Türkçe'],
 wave:['Dalga','Wave'],resume:['Devam et','Resume'],restart:['Baştan başla','Restart'],home:['Ana ekran','Main menu'],sound:['Ses','Sound'],music:['Müzik','Music'],on:['açık','on'],off:['kapalı','off'],paused:['Mola','Paused'],
 lose:['Kale düştü','The fort has fallen'],
 loseT:['{w}. dalgaya kadar dayandın.','You held until wave {w}.'],
 again:['Tekrar oyna','Play again'],retry:['Tekrar dene','Try again'],
 lives:['Kalan can','Lives left'],kills:['Devrilen düşman','Enemies defeated'],
 h1:['Taşlı arsaya dokun, ilk kuleni kur.','Tap a stone plot to build your first tower.'],
 h2:['Hazır olunca bayrağa dokun, dalga başlasın.','Tap the flag when you are ready for the wave.'],
 h3:['Yola dokun, Basat Ağa oraya yürüsün.','Tap the road and Basat Agha walks there.'],
 h4:['Basat Ağa\'nın yetenekleri sol altta.','Basat Agha\'s skills are at the bottom left.'],
 early:['Erken çağrı +{g}','Early call +{g}'],newE:['Yeni düşman','New enemy'],
 sell:['Kuleyi sat','Sell tower'],sellT:['{g} altın geri gelir.','You get {g} gold back.'],
 rally:['Toplanma yeri','Rally point'],rallyT:['Yeniçerilerin duracağı yere dokun.','Tap where the janissaries should stand.'],
 max:['En üst seviye','Highest level'],tapAgain:['Onaylamak için tekrar dokun','Tap again to confirm'],lvl:['Seviye','Level'],
 aim:['Okların yağacağı yere dokun.','Tap where the arrows should fall.'],
 dmg:['Hasar','Damage'],rate:['Hız','Speed'],rng:['Menzil','Range'],hp:['Can','Health'],slow:['Yavaşlatma','Slow'],buff:['Kulelere güç','Tower boost'],
 need:['Altın yetmiyor','Not enough gold'],
 t_arch:['Kemankeş Kulesi','Archer Tower'],d_arch:['Uzaktan hızlı ok atar. Zırha karşı zayıf.','Fast arrows from afar. Weak against armour.'],
 t_barr:['Yeniçeri Kışlası','Janissary Barracks'],d_barr:['Üç yeniçeri yolu keser, düşmanı tutar.','Three janissaries block the road and hold enemies.'],
 t_can:['Şahi Topu','Great Bombard'],d_can:['Yavaş atar, topluluğa birden vurur.','Slow shots that hit whole groups.'],
 t_meh:['Mehter Kulesi','Mehter Tower'],d_meh:['Davul düşmanı yavaşlatır, zırhı aşar, yakındaki kuleleri güçlendirir.','Drums slow enemies, pierce armour and boost nearby towers.'],
 hero:['Basat Ağa','Basat Agha'],a1:['Kılıç Fırtınası','Sabre Storm'],a2:['Ok Yağmuru','Arrow Rain'],
 hero_kos:['Köstebek Usta','Master Mole'],a1_kos:['Lağım','Powder Mine'],a2_kos:['Göçük','Cave-in'],aim_kos:['Yolun çökeceği yere dokun.','Tap where the road should cave in.'],lagT:['Lağım yola döşenir. Önce ustayı yola götür.','Mines go on the road. Move him onto it first.'],
 h3_kos:['Yola dokun, Köstebek Usta tünelden gitsin.','Tap the road and Master Mole tunnels there.'],h4_kos:['Lağım döşeme ve göçük düğmeleri sol altta.','Mine and cave-in buttons are at the bottom left.'],
 rol_aga:['Göğüs göğüse dövüşür, kalabalığı biçer.','Fights up close and cuts through crowds.'],rol_kos:['Lağımcıbaşı. Tünelden gider, yola lağım döşer.','Head sapper. Travels by tunnel and mines the road.'],
 e_lag:['Kara Lağımcı','Black Sapper'],i_lag:['Askerlerin altından tünelle geçer. Mehter davulu onu yüzeye çıkarır.','Tunnels under your men. Mehter drums force him up.'],
 e_esk:['Kara Eşkıya','Black Bandit'],i_esk:['Yolda pusu kuran haydut.','A robber who haunts the road.'],
 e_atl:['Kara Atlı','Black Rider'],i_atl:['Dörtnala gelir. Yolunu kes.','Comes at full gallop. Block the road.'],
 e_zir:['Kara Zırhlı','Black Armour'],i_zir:['Oklar zırhında seker. Mehter işe yarar.','Arrows glance off. Mehter drums work well.'],
 e_ota:['Kara Otacı','Black Healer'],i_ota:['Yanındakileri iyileştirir. Önce onu indir.','Heals those around him. Take him down first.'],
 e_peh:['Kara Pehlivan','Black Champion'],i_peh:['Yavaş ama çok dayanıklı. Geçerse 3 can götürür.','Slow but very tough. Costs 3 lives if he gets through.'],
 e_tep:['Tepegöz','Tepegöz'],i_tep:['Çetenin devi. Yeri dövünce en yakın kule durur.','The gang\'s giant. His slam stops the nearest tower.']};
const T=(k,v)=>{let s=(TX[k]||[k,k])[LANG==='tr'?0:1];if(v)for(const i in v)s=s.replace('{'+i+'}',v[i]);return s};

const SV=(()=>{const o=store.get('st',{}),b=store.get('best',0);if(b&&!o.derbent)o.derbent=b;return o})();
