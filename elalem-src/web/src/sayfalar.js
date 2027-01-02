// kurallar + yönetim
import {$,$$,x,KOK,cagir,depo,bildir,sayiYaz} from './temel.js';import {KATS} from './kat.js';
export function kurallarSayfa(ek){
  ek.innerHTML=`<div class="yazi"><h1>Kurallar ve gizlilik</h1>
  <h2>Burası ne?</h2><p>Elâlem Ne Der bir eğlence sitesi. Buradaki “karar” yalnız oy sayısıdır; hukuki, tıbbi ya da ailevi tavsiye değildir. Numaralı davaları biz yazdık, kişiler ve olaylar kurgudur. Üzerinde “yeni” yazan davaları ziyaretçiler açar.</p>
  <h2>Dava açarken</h2><ul><li>Soyadı, telefon, adres, plaka, sosyal medya hesabı ve işletme adı yazılmaz.</li><li>Küfür, hakaret, nefret, cinsel içerik, siyaset ve inanç kavgası yayınlanmaz.</li><li>Şiddet ve taciz oylanmaz. Böyle bir durumdaysan 112’yi ya da ALO 183’ü ara.</li><li>Başkasının hikâyesini onu tanıtacak biçimde anlatma.</li></ul>
  <h2>Denetim</h2><p>Gönderilen her yazı önce kelime süzgecinden, sonra yapay zekâ denetiminden geçer. Emin olunamayan davalar bekletilir ve elle incelenir. Üç kişi şikâyet ederse dava incelenene kadar kendiliğinden gizlenir.</p>
  <h2>Hangi bilgiler tutuluyor?</h2><ul><li>Bir kere oy verebilesin diye tarayıcına rastgele bir numara konur (çerez). Adın ya da e-postan istenmez.</li><li>Oyun, tepkin ve açtığın dava bu numarayla saklanır. IP adresin kaydedilmez; aynı kişi defalarca sayılmasın diye oy verdiğinde, şikâyet ettiğinde ve dava açtığında geri çevrilemeyen bir özeti tutulur.</li><li>Defterin bu cihazda durur. Tarayıcı verilerini silersen defterin de silinir.</li><li>Sayfa ziyaretleri GoatCounter ile, kişiye bağlanmadan sayılır.</li></ul>
  <h2>Kaldırma ve iletişim</h2><p>Bir davanın kaldırılmasını istiyorsan üzerindeki “Şikâyet et” düğmesini kullan ya da dava bağlantısını <a href="mailto:dogancansk@gmail.com">dogancansk@gmail.com</a> adresine gönder.</p></div>`;return 'Kurallar ve gizlilik';
}
export async function yonetSayfa(ek){
  const q=new URLSearchParams(location.search).get('k');if(q){depo.koy('yonet',q);history.replaceState(null,'',KOK+'/yonet');}
  const A={'x-yonet':depo.al('yonet','')},r=await cagir('yonet',undefined,A);
  if(!r.ok){ek.innerHTML='<div class="bos"><h1>Bu sayfa kapalı</h1></div>';return 'Kapalı';}
  const DU={yayin:'Yayında',bekle:'Bekliyor',gizli:'Şikâyetten gizli',ret:'Kaldırıldı'},S={bekle:0,gizli:1,yayin:2,ret:3},v=r.v;
  ek.innerHTML=`<div class="yonet"><h1>Yönetim</h1><p class="ozet">${sayiYaz(v.oy)} oy, ${sayiYaz(v.kisi)} kişi, ${v.d.length} ziyaretçi davası. Bugün ${sayiYaz(v.bugun)} oy. Geri çevrilen: ${v.ret}</p>
  ${v.d.sort((a,b)=>S[a.durum]-S[b.durum]).map(d=>`<article data-i="${d.i}" class="${d.durum}"><p class="et">${DU[d.durum]}, ${x(KATS[d.k]?.kisa)}, ${new Date(d.z).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}, ${d.say[0]+d.say[1]} oy${d.sik?`, <b>${d.sik} şikâyet</b> (${x(d.sn)})`:''}</p><h2><a href="${KOK}/d/${d.i}">${x(d.t)}</a></h2><p><b>${x(d.A[1]||'Anlatan')}:</b> ${x(d.A[2])}</p>${d.B?`<p><b>${x(d.B[1])}:</b> ${x(d.B[2])}</p>`:''}<div>${d.durum!=='yayin'?'<button class="dg koyu" data-y="yayin">Yayınla</button>':''}${d.durum!=='ret'?'<button class="dg" data-y="ret">Kaldır</button>':'<button class="dg" data-y="sil">Tamamen sil</button>'}</div></article>`).join('')||'<p>Henüz ziyaretçi davası yok.</p>'}</div>`;
  $$('[data-y]',ek).forEach(b=>b.onclick=async()=>{b.disabled=true;const c=await cagir('yonet',{i:b.closest('article').dataset.i,y:b.dataset.y},A);if(c.ok){bildir('Tamam');yonetSayfa(ek);}else{b.disabled=false;bildir('Olmadı, tekrar dene');}});
  return 'Yönetim';
}
