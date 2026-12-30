// dava aç: form + pulun renk renk basılması (basılırken yazı sunucuda denetlenir)
import {$,$$,x,KOK,IK,cagir,ekle,DAVA,ZIYARET,SAY,resim,pul,bekle,az,bildir,depo} from './temel.js';
import {KAT,KATS} from './kat.js';import {yuz,YUZLER} from './yuz.js';import {NESNELER,karma} from './sahne.js';import {kotu,linkVar} from './suz.js';import {wa,kopyala} from './paylas.js';
export const NEDEN={
 kufur:['Küfür ya da hakaret var','O kelimeyi çıkarıp tekrar gönder.'],link:['Bağlantı ya da hesap adı var','Bağlantıları, @ ile başlayan adları çıkar.'],
 kisisel:['Kişisel bilgi var','Telefon, adres, soyadı gibi birini bulduracak bilgileri çıkar. “Komşum”, “kuzenim” yeter.'],
 siddet:['Bu, oylanacak bir şey değil','Yazdığın durumda biri zarar görüyor olabilir. Acilse 112’yi, şiddet ve sosyal destek için 7/24 ALO 183’ü ara.'],
 cinsel:['Bu konu burada yayınlanmıyor','Cinsel içerikli davalara yer vermiyoruz.'],nefret:['Bir grubu hedef alıyor','Memleket, inanç, köken ya da kimlik üzerinden dava açılmıyor.'],
 siyaset:['Siyaset ve inanç tartışması','Burada ev, sokak, düğün, dernek kavgaları var. Partiler ve inançlar dışarıda kalsın.'],
 suclama:['Gerçek bir kişi ya da işletme suçlanıyor','İsimleri çıkarıp olayı genel anlat.'],anlamsiz:['Ne olduğu anlaşılmıyor','Kim ne yaptı, neye kızıldı? İki üç cümleyle anlat.'],
 cok:['Bugünlük hakkın doldu','Günde üç dava açılabiliyor. Yarın devam.'],hizli:['Çok hızlı gönderdin','Bir dakika sonra tekrar dene.'],veri:['Bir yer eksik kalmış','Başlığı ve anlatılanları kontrol et.'],sunucu:['Şu an gönderilemedi','Yazdıkların duruyor. Birazdan tekrar dene.']};
// yazılan kişiye göre portre
const TAH=[[/banka/,'bankacik'],[/muhasebe|müşavir/,'muhasebecik'],[/stajyer/,'genckiz'],[/kay[ıi]n ?valide|kaynana|kay[ıi]nna/,'kaynana'],[/kay[ıi]n ?peder|kay[ıi]nbaba/,'kayinpeder'],[/kay[ıi]n(bira|[ıi]m|ço)|bacanak|enişte/,'gencoglan'],[/yenge|gelin|kar[ıi]m|eşim/,'gelin'],[/damat|koca/,'damat'],[/elti/,'elti1'],[/görümce/,'gorumce'],[/anneanne|babaanne|nine/,'nine'],[/anne/,'anne'],[/dede/,'dede'],[/baba|veli/,'baba'],[/abla/,'abla'],[/abi|ağabey/,'abi'],[/teyze/,'teyze'],[/hala/,'hala'],[/amca/,'amca'],[/day[ıi]/,'dayi'],[/müdür|patron|şef/,'patron'],[/yönetici|muhtar/,'yonetici'],[/üst kat|yan komşu|komşu/,'komsue'],[/alt kat/,'komsuk'],[/k[ıi]z arkadaş|k[ıi]z kardeş|k[ıi]z[ıi]?m?$/,'genckiz'],[/kardeş|kuzen|yeğen|oğl|arkadaş/,'gencoglan'],[/çocu/,'cocuk'],[/esnaf|bakkal|usta|şoför|taksi/,'esnaf'],[/iş|memur|öğretmen|hoca/,'memur']];
const tahmin=s=>{const t=s.toLocaleLowerCase('tr');const b=TAH.find(q=>q[0].test(t));return b&&b[1];};
const YZ=['kiz','oglan','genckiz','gencoglan','gelin','damat','anne','baba','abla','abi','komsuk','komsue','kaynana','teyze','amca','elti1','elti2','gorumce','memur','patron','bankacik','bankacie','muhasebecik','muhasebecie','esnaf','nine','dede','cocuk'];
const RESIMLER=['cay','telefon','altin','tencere','hesap','araba','matkap','kumanda','pasta','hediye','kapi','kahve','terlik','kedi','kopek','koltuk','saat','valiz','elbise','hali','anahtar','borek','grup','laptop','dolmus','top','biberon','sofra','klima','mangal','cuzdan','kitap','toplanti','plaza','kasa','hesapmak','dosya','kart','ranza','kazak','oyunkolu','kumbara','kahvemak','takvim'].filter(n=>NESNELER.includes(n));
export async function acSayfa(ek,_,git){
  const F=depo.al('taslak',{b:2,t:'',k:'komsu',n:'cay',A:['kiz','',''],B:['komsue','','']});const yeniT=()=>'t'+Math.floor(Math.random()*1e6);let T=yeniT();
  const taraf=(h,ad,ac,yer)=>`<fieldset class="ftaraf f${h}" data-h="${h}"><legend>${ad}</legend><div class="fkim"><button type="button" class="yuz" aria-label="Portreyi değiştir">${yuz(F[h][0],h==='B'?1:0)}</button><label>${ac}<input maxlength="22" data-a="1" value="${x(F[h][1])}" placeholder="${yer}" autocomplete="off"></label></div><label class="fsoz"><span>Ne olduğunu anlat</span><textarea maxlength="320" rows="4" data-a="2" placeholder="${h==='A'?'Pazar sabahı dokuzda…':'O da diyor ki…'}">${x(F[h][2])}</textarea><small></small></label></fieldset>`;
  ek.innerHTML=`<div class="acma"><div class="onizle"><div class="duran"></div><p>Pula dokun, rengi değişsin</p></div>
  <form class="form" novalidate><h1>Davanı aç</h1><p class="alt2">Yazdığın otomatik denetimden geçer, temizse hemen yayınlanır.</p>
  <div class="secmeli iki" role="group" aria-label="Kaç taraf"><span></span><button type="button" data-b="2">İki taraf da konuşsun</button><button type="button" data-b="1">Yalnız ben</button></div>
  <label class="fbas">Başlık<input maxlength="60" name="t" value="${x(F.t)}" placeholder="Pazar sabahı matkap" autocomplete="off"></label>
  ${taraf('A','Senin tarafın','Sen kimsin?','Alt kat komşusu')}${taraf('B','Karşı taraf','O kim?','Üst kat komşusu')}
  <fieldset class="fyer"><legend>Nerede geçiyor?</legend><div>${KAT.map(k=>`<button type="button" data-k="${k.k}">${x(k.kisa)}</button>`).join('')}</div></fieldset>
  <fieldset class="fresim"><legend>Pulun resmi</legend><div>${RESIMLER.map(n=>`<button type="button" data-n="${n}" aria-label="${n}"><img src="${resim({i:'sec-'+n,n})}" alt="" loading="lazy"></button>`).join('')}</div></fieldset>
  <ul class="kural"><li>Soyadı, telefon, adres, işletme adı yazma.</li><li>Tatlı sert olsun, kimseyi aşağılama.</li></ul>
  <input class="tuzak" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
  <p class="fhata" role="alert" hidden></p><button class="dg koyu">${IK.muhur}Pulu bas</button><p class="ince"><a href="${KOK}/kurallar">Kurallar ve gizlilik</a></p></form></div>`;
  const f=$('.form',ek),say=()=>$$('.fsoz',f).forEach(l=>{const t=$('textarea',l),n=t.value.trim().length;$('small',l).textContent=n&&n<40?`En az 40 harf (${n})`:n>250?`${n}/320`:'';});
  const ciz=()=>{
    $('.secmeli',f).firstElementChild.style.setProperty('--j',F.b===2?0:1);$$('[data-b]',f).forEach(b=>b.classList.toggle('on',+b.dataset.b===F.b));$('.fB',f).hidden=F.b!==2;
    $$('[data-k]',f).forEach(b=>b.classList.toggle('on',b.dataset.k===F.k));$$('[data-n]',f).forEach(b=>b.classList.toggle('on',b.dataset.n===F.n));
    $('.duran',ek).innerHTML=pul({i:'yeni',g:T,n:F.n,k:F.k},'buyuk');depo.koy('taslak',F);
  };
  f.addEventListener('input',e=>{const h=e.target.closest('.ftaraf'),a=e.target.dataset.a;if(h&&a){const q=F[h.dataset.h];q[+a]=e.target.value;if(a==='1'&&!q[3]){const y=tahmin(q[1]);if(y&&y!==q[0]){q[0]=y;$('.yuz',h).innerHTML=yuz(y,h.dataset.h==='B'?1:0);}}}else if(e.target.name==='t')F.t=e.target.value;depo.koy('taslak',F);say();$('.fhata',f).hidden=true;});
  f.addEventListener('click',e=>{const b=e.target.closest('button[type=button]');if(!b)return;if(b.dataset.b)F.b=+b.dataset.b;else if(b.dataset.k)F.k=b.dataset.k;else if(b.dataset.n)F.n=b.dataset.n;else if(b.classList.contains('yuz')){const h=b.closest('.ftaraf').dataset.h;F[h][0]=YZ[(YZ.indexOf(F[h][0])+1)%YZ.length];F[h][3]=1;b.innerHTML=yuz(F[h][0],h==='B'?1:0);}ciz();});
  const hata=(k,yer)=>{const [b,a]=NEDEN[k]||NEDEN.sunucu,h=$('.fhata',f);h.innerHTML=`<b>${b}.</b> ${a}`;h.hidden=false;h.scrollIntoView({block:'center',behavior:'smooth'});if(yer)yer.focus({preventScroll:true});};
  f.onsubmit=async e=>{e.preventDefault();
    const q={t:F.t.trim(),k:F.k,n:F.n,A:F.A.slice(0,3).map(s=>s.trim()),...(F.b===2?{B:F.B.slice(0,3).map(s=>s.trim())}:{}),g:T,w:f.web.value},h=['A',...(q.B?['B']:[])];
    if(q.t.length<6)return hata('veri',f.t);for(const k of h){if(q.B&&q[k][1].length<2)return hata('veri',$(`.f${k} input`,f));if(q[k][2].length<40)return hata('anlamsiz',$(`.f${k} textarea`,f));}
    const hep=[q.t,...h.flatMap(k=>[q[k][1],q[k][2]])];if(hep.some(kotu))return hata('kufur');if(hep.some(linkVar))return hata('link');
    const s=cagir('dava',q);const r=await bas(ek,{i:'yeni',g:T,n:F.n,k:F.k},s);
    if(r.ok&&r.v.i){depo.koy('taslak',{...F,t:'',A:[F.A[0],F.A[1],''],B:[F.B[0],F.B[1],'']});ekle([r.v]);const d=DAVA.get(r.v.i);ZIYARET.unshift(d);SAY.set(d.i,[0,0]);bitti(ek,d,r.v.durum==='bekle',git);}
    else{const n=r.v.neden||(r.s===429?'hizli':'sunucu');await acSayfa(ek,_,git);const [b,a]=NEDEN[n]||NEDEN.sunucu,k=$('#kutu');k.innerHTML=`<h2>${b}</h2><p>${a}</p>${n==='siddet'?'<a class="dg koyu" href="tel:183">ALO 183’ü ara</a><a class="dg" href="tel:112">112’yi ara</a>':''}<button class="dg${n==='siddet'?' acik':' koyu'} kap">${n==='cok'?'Tamam':'Yazıya dön'}</button>`;k.showModal();$('.kap',k).onclick=()=>k.close();}
  };
  $('.duran',ek).onclick=()=>{T=yeniT();ciz();};
  ciz();say();return 'Dava aç';
}
// renk ayrımı: sarı, kırmızı, mavi, sonra yazı; gerçek baskıdaki gibi üst üste
async function ayir(d){
  const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=resim(d);}),W=300,H=360,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,W,H);const p=g.getImageData(0,0,W,H).data;
  return [2,1,0].map(k=>{const v=document.createElement('canvas');v.width=W;v.height=H;const q=v.getContext('2d'),o=q.createImageData(W,H);for(let i=0;i<p.length;i+=4){o.data[i]=o.data[i+1]=o.data[i+2]=255;o.data[i+k]=p[i+k];o.data[i+3]=255;}q.putImageData(o,0,0);return v;});
}
async function bas(ek,d,soz){
  const K=await ayir(d).catch(()=>null);scrollTo(0,0);
  ek.innerHTML=`<div class="baski"><div class="kagit"><div class="plaka"></div><div class="ad">${pul(d).match(/<b>.*<\/i>/)[0]}</div></div><h1>Kâğıt hazır</h1><div class="murekkep"><i></i><i></i><i></i><i></i></div></div>`;
  const B=$('.baski',ek),h=$('h1',B),I=$$('.murekkep i',B),pl=$('.plaka',B),yaz=async t=>{h.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(6px)'}],{duration:140}).finished.then(()=>{h.textContent=t;h.animate([{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'blur(0)'}],{duration:200});});};
  let bitti=null;soz.then(r=>bitti=r);const iptal=()=>bitti&&!bitti.ok;const hiz=az.matches?.3:1;await bekle(450*hiz);
  for(let i=0;i<3;i++){if(iptal())return bitti;yaz(['Önce sarı','Sonra kırmızı','Sonra mavi'][i]);I[i].className='on';if(K){pl.append(K[i]);K[i].animate([{transform:['translateX(-110%)','translateX(110%)','translateY(-110%)'][i]},{transform:'none'}],{duration:560*hiz,easing:'cubic-bezier(.2,.8,.2,1)'});}await bekle(880*hiz);}
  if(iptal())return bitti;yaz('En son adı');I[3].className='on';B.classList.add('adli');await bekle(700*hiz);
  if(!bitti){yaz('Muhtar son kez okuyor');await soz;}if(iptal())return bitti;yaz('Kenarını deliyoruz');B.classList.add('delik');await bekle(900*hiz);return bitti;
}
function bitti(ek,d,bekliyor,git){
  ek.innerHTML=`<div class="baski son">${pul(d,'buyuk')}<h1>${bekliyor?'Davan incelemede':'Davan yayında'}</h1><p>${bekliyor?'Denetim emin olamadı, bir kişi bakacak. Uygunsa aynı bağlantıda yayınlanır.':'Şimdi birilerine gönder, elâlem konuşsun.'}</p><div class="dugmeler">${bekliyor?'':`<a class="dg koyu" target="_blank" rel="noopener" href="${x(wa(d))}">${IK.telefon}WhatsApp’tan gönder</a>`}<button class="dg kopya">${IK.bag}Bağlantıyı kopyala</button><a class="dg acik" href="${KOK}/${bekliyor?'':'d/'+d.i}">${bekliyor?'Meydana dön':'Davayı gör'}</a></div></div>`;
  $('.kopya',ek).onclick=()=>kopyala(d);
}
