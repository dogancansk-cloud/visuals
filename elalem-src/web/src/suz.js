// Küfür ve hakaret süzgeci: ad, kendi yazılan soru ve seçenekler, notlar. Tarayıcıda uyarır, sunucuda da aynı kodla denetlenir.
// Kelime kelime bakar (ek listeleriyle), böylece "götürmek", "sıkıldım", "eksiktir", "sikke", "kaşar" gibi masum kelimeler takılmaz.
const BENZER={'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','к':'k','т':'t','м':'m','н':'n','в':'b','ѕ':'s','ο':'o','α':'a','ι':'i','κ':'k','ρ':'p','τ':'t','υ':'u','ν':'v'};
const RAKAM={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','€':'e','!':'i','|':'i'};
const DUZ={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u'};
const duz=s=>s.replace(/[çğıöşü]/g,c=>DUZ[c]);
// sadelestir: susler, benzer harfler, aksanlar; Turkce harfler kalir
const sade=s=>String(s).normalize('NFKC').replace(/[\u00ad\u200b-\u200f\u2060\ufeff]/g,'').replace(/I/g,'ı').replace(/İ/g,'i').toLowerCase().replace(/[^\x00-\x7fçğıöşü]/gu,c=>BENZER[c]||c.normalize('NFD').replace(/\p{M}/gu,''));
const BIRIM=/^\d+(?:[.,]\d+)?(?:km|kg|gr|cm|mm|gb|mb|tb|tl|lt|ml|dk|sn|sa|q|p|k|m|g|x\d*|saat|yaş|gün|kişi)$/u;
const harfRakam=s=>s.replace(/[\p{L}\p{N}@$€!|]+/gu,w=>/\p{L}/u.test(w)&&!BIRIM.test(w)?w.replace(/[!|]+$/,'').replace(/[013457@$€!|]/g,c=>RAKAM[c]):w);

// ---- Turkce harfleriyle yazilmis kelimeler (tam kelime)
const TR=new RegExp('^(?:'+[
  'sik(?:i[mn]|im[ied].*|in[ied].*|e|leri?|er(?:im|iz|sin|ler|ken|ek)?|er[td]im|ey(?:im|dim)|iy(?:im|em|oru?m?|orsun|orlar|ordu)|iyi?m|ec(?:em|ez|ek|eğim|eğiz).*|en(?:in|ler)?|t(?:i[mnk]?|iler|iği.*|igi.*)|tir(?:.*)|me(?:k|ye|den|yin?)?|mi(?:ş|s).*|ik(?:ler|sin)?|iş(?:.*)|ko|sen|se[km]?)?',
  'sık(?:er(?:im|iz)?|ey(?:im)|t[iı]r(?:git|lan)?|tiği.*|iş(?:me|mek|en))','s[ıi]kt[ıi]rgit.*',
  'am(?:ı|ın|ını|ına|ında|ından|ım|ımı|ıma|cı[kğ].*)','göt(?:ü[mn]?|ün[üe].*|üm[üe].*|e|te|ten|ler.*|lek.*|veren.*|oş|lü|süz)?',
  'piç(?:i|in|e|ler.*|lik|sin|siniz|kurusu)?','bok(?:u|un|unu|unda|a|tan|tur|lu|lar|luk|um)?','oç','çük(?:ü|üm|ün|ünü)?',
  'sıç(?:t[ıi].*|ar(?:ım|ız|sın)?|ay(?:ım|dım)|maz?|mak|ma|ıyor.*|ıp|ıcam|ıl.*)','taşş?a[kğ].*','daşş?a[kğ].*',
  'aptal(?:s[ıi]n(?:[ıi]z)?|lar(?:[ıi]|[ıi]n|a|dan)?|[ıi]n?|a|d[ıi]r)?','salak(?:s[ıi]n(?:[ıi]z)?|lar(?:[ıi]|[ıi]n|a|dan)?|[ıi]n|t[ıi]r)?','salağ[ıia]n?','ahmak(?:s[ıi]n|lar)?','beyinsiz(?:sin|ler)?','ezik(?:sin|siniz|ler)?','şişko(?:sun|lar|m)?','kıro(?:sun|lar|luk)?','yobaz(?:lar|s[ıi]n)?','çomar(?:lar|s[ıi]n)?',
  'öküzsün(?:üz)?','eşş?eksin(?:iz)?','mals[ıi]n(?:[ıi]z)?','pisliksin(?:iz)?','geber(?:sin(?:ler)?|in|ik|t.*|esice)?','aşağılık(?:sın|lar)?','sapık(?:sın|lar)?','kişiliksiz(?:sin|ler)?','andaval(?:lar|s[ıi]n)?','yalaka(?:lar|s[ıi]n)?','kro(?:lar|sun)?','tecavüz.*','zenci(?:ler|sin)?','nonoş(?:lar|sun)?'
].join('|')+')$');
// ---- Turkce harf kullanmadan da yazilsa anlami degismeyenler (duzlestirilmis kelime)
const AS=new RegExp('^(?:'+[
  'oros[pb]u.*','orusp[uo].*','orospo.*','pezeven[kg].*','pust(?:lar|luk|un|u|sun|oglu)?','kahpe.*','kaltak.*','kaltagi?n?','surtuk.*','surtugu?n?','fahise.*','kevase.*','gavat.*','godos(?:lar|sun)?','i[bp]ne(?:ler|sin|lik|yi|ye|nin|siniz)?','yavsak.*','yavsagi?n?',
  'yarr?a[kg](?:i|im|in|ini|imi|lar|kafali)?','dalyara[kg].*','tass?ak(?:lar|li)?','dass?ak(?:lar|li)?','amci[kg].*','amina?ko.*','aminako.*','amk+','amq','a+q+','amck','aminoglu.*','yarra+m','sikko','kerhane.*','genelev.*','pedofil.*','tecavuz.*','dumbuk(?:ler|sun)?','deyyus(?:lar|sun)?','pezo','kavat(?:lar|sin)?','hirbo(?:lar|sun)?','soysuz(?:lar|sun)?','denyo(?:lar|sun)?','karaktersiz.*','onursuz(?:lar|sun)?','mankafa(?:li|sin)?','stfu','gtfo','sktr.*','sktir.*','skerim','skeyim','skm','skicem','hass?i?k?tir.*','hsktr','siktir.*','sikerim','sikeyim','sikiyim','sikicem','anas?k+m','anani?sikeyim',
  'serefsiz.*','namussuz.*','haysiyetsiz.*','gerizekal.*','embesil.*','dangalak.*','dallama(?:lar|sin)?','hoduk(?:ler|sun)?','lavuk(?:lar|sun)?','kancik.*','kancigi?n?','sillik(?:lar|sin)?','spastik(?:ler|sin)?','got(?:veren.*|lek.*|unu|une|oglani)','pic(?:kurusu|lik|leri?n?)','itoglu.*','ess?oglu.*','kopoglu.*','hayvanoglu.*','picoglu.*','sictim(?:in)?','sicarim','sicayim','siciyim',
  'porno?(?:lar|cu|graf.*|hub)?','sakso(?:cu)?','seks(?:i|e|in|ten|uel)?','sex(?:y|i)?','mast[uu]rbasyon.*','masturbat.*','penis(?:i|in|e|ler.*|ini|inin)?','vajina.*','vagina.*','orgazm.*','orgasm.*','es[ck]ort(?:lar)?','onlyfans','otuzbirci',
  'f+u+c*k+(?:er|ers|ed|ing|in|u|off|you|s|face)?','fck.*','fuk','fuq','motherf.*','mofo','shit(?:s|ty|head|hole|face|ting)?','bullshit','bitch(?:es|y|ing)?','biatch','biotch','cunt(?:s|y)?','twat(?:s)?','ass','asses','asshole.*','arsehole.*','assh?ole?s?','dumbass.*','jackass.*','dick(?:s|head.*)?','cock(?:s|sucker.*)?','pussy','pussies','slut(?:s|ty)?','whore(?:s)?','bastard(?:s)?','wank(?:er|ers|ing)?','nigg(?:a|as|er|ers|az)','faggots?','fags?','retard(?:s|ed)?','tranny','kike','chink','prick(?:s)?','douche(?:bag.*)?','moron(?:s|ic)?','idiot(?:s|ic)?','loser(?:s)?','blowjobs?','handjobs?','dildos?','boobs','tits','titties','rapist','rapes?','raped','hooker(?:s)?','prostitute(?:s)?','kys','fatso',
  'scheiss?e?','arschloch','hurensohn','hure','fotze','wichser','schlampe','missgeburt','nutte','ficken','fick','fickt'
].join('|')+')$');
// masum oldugu bilinen kelimeler (tekrarli harf sadelesince kufure benzeyenler)
const MASUM=/^(?:seek.*|rapp.*|looser|sikke.*|sikkim|assam|dikkat.*|bokk?s.*|amca.*|amin)$/;
// ---- yan yana kelimeler (duzlestirilmis cumle)
const OBEK=[
  /(?:^| )geri ?zekal/u,/(?:^| )am(?:in|ina|ini|ı) ?(?:ko|go|sok|cak|s[iı]k)/u,/(?:^| )mal (?:mi ?sin|misiniz|herif|kari)(?: |$)/u,/(?:^| )pic kuru/u,/(?:^| )it ?oglu/u,/(?:^| )esek ?oglu/u,/(?:^| )anas?ini? (?:sat|avrad|s[iı]k)/u,/(?:^| )an(?:an|a)i (?:avrad|s[iı]k|bac)/u,/avradini/u,/(?:^| )kasar(?:sin| kari| mi ?sin)(?: |$)/u,
  /(?:^| )(?:pislik|hayvan|okuz|ess?ek|it|adi|alcak|domuz|ayi|kopek|maymun|manyak) (?:herif|kari)(?: |$)/u,/(?:^| )(?:okuz|ess?ek|ezik|salak|aptal|manyak|geri ?zekali) mu? ?s[iu]n/u,
  /(?:^| )en (?:cirkin|sisman|kilolu|pis|fakir|gicik|itici)(?:(?: \S+)? (?:arkadas|kisi|kiz|erkek|oglan|insan|hoca|ogretmen|kuzen|akraba|komsu)| kim(?: |$))/u,/(?:^| )(?:pis|lanet|igrenc|kahrolasi) (?:yahudi|ermeni|kurt|turk|arap|rum|suriyeli|alevi|gavur|cingene|zenci|afgan)/u,
  /intihar et/u,/kendini (?:oldur|as)(?: |$)/u,/(?:^| )31 cek/u,/kill (?:yo)?u(?:r|rself)? ?self/u,/(?:^| )you(?: are|re)? (?:so |really )?(?:stupid|ugly|dumb|fat|suck|pathetic|worthless)/u,/(?:^| )u r? ?(?:stupid|ugly|dumb|fat|suck)/u,/(?:stupid|ugliest|dumbest|stupidest|fattest) (?:friend|person|girl|boy|guy|kid|teacher|cousin)/u,/son of a b/u
];
// yildizla gizlenenler icin: s*k, or*spu, f*ck
const GIZLI=['sik','siktir','sikerim','amk','orospu','piç','pic','göt','got','yarrak','yarak','amcık','amcik','bok','ibne','kahpe','puşt','pust','şerefsiz','serefsiz','gavat','pezevenk','fuck','fucking','shit','bitch','cunt','dick','asshole','nigger','nigga','slut','whore','pussy'];

const BEL=new Map(),kelime=w=>{let v=BEL.get(w);if(v===undefined){if(BEL.size>3000)BEL.clear();BEL.set(w,v=kelimeBak(w));}return v;};
const kelimeBak=w=>{if(!w||MASUM.test(w))return false;if(TR.test(w)||AS.test(duz(w)))return true;
  const t=w.replace(/(\p{L})\1{2,}/gu,'$1');if(t!==w&&(MASUM.test(t)?false:TR.test(t)||AS.test(duz(t))))return true; // siiiktir
  const c=w.replace(/(\p{L})\1+/gu,'$1');return c!==w&&!MASUM.test(w)&&c.length>3&&(TR.test(c)||AS.test(duz(c)));};
export function kotu(metin){
  // ASCII yazimda masum kaliplar: "AMIN" (amin), "sik sik" (sık sık)
  const s0=sade(String(metin).replace(/(?<!\p{L})AMIN(A?)(?!\p{L})/gu,(_,a)=>'amin'+a.toLowerCase())).replace(/(?<!\p{L})sik([\s,]+)sik(?!\p{L})/gu,'sık$1sık').replace(/who['’]re/g,'who are').replace(/boku no(?!\p{L})/gu,'bokuno');if(!s0.trim())return false;
  for(const s of new Set([s0,harfRakam(s0)])){
    const T=s.replace(/(\p{L})['’`´](\p{L})/gu,'$1$2').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if(T.some(kelime))return true;
    for(let i=1;i<T.length;i++)if(T[i-1].length<5&&T[i].length<6&&!kelime(T[i-1])&&kelime(T[i-1]+T[i])&&!IKILI.test(T[i-1]+' '+T[i]))return true; // si ktir
    for(const m of s.matchAll(/(?<!\p{L})\p{L}(?:[\s.,\-_*·•/\\|]+\p{L}(?!\p{L}))+/gu)){const b=m[0].replace(/[^\p{L}]/gu,'');if(b.length>2?kelime(b):/^(?:oç|aq)$/.test(b))return true;} // s.i.k, s i k, o.ç
    const c=' '+duz(T.join(' '))+' ';if(OBEK.some(r=>r.test(c)))return true;
  }
  for(const m of s0.matchAll(/[\p{L}]+[*#%?]+[\p{L}*#%?]*|[*#%?]+\p{L}+/gu)){const g=m[0].replace(/[?]+$/,'');if(!/[*#%?]/.test(g)||g.length<3)continue;const r=new RegExp('^'+g.replace(/[*#%?]/g,'.')+'$','u');if(GIZLI.some(k=>r.test(k)))return true;}
  return false;
}
const IKILI=/^(?:am [aıi]|a mk)$/u;
export const linkVar=s=>/https?:|www\.|\b[\w-]+\.(?:com|net|org|io|app|link|xyz|me|tr|co|gg|ly|info|biz|site|online|shop)\b/i.test(String(s));
