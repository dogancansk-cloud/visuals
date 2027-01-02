import fs from 'fs'; import {createRequire} from 'module'; const q=createRequire(import.meta.url);
const all=q('all-the-cities');
const C={TR:'Türkiye',GR:'Yunanistan',BG:'Bulgaristan',RO:'Romanya',RS:'Sırbistan',MK:'Kuzey Makedonya',XK:'Kosova',BA:'Bosna-Hersek',HR:'Hırvatistan',SI:'Slovenya',ME:'Karadağ',AL:'Arnavutluk',HU:'Macaristan',AT:'Avusturya',CZ:'Çekya',SK:'Slovakya',PL:'Polonya',DE:'Almanya',CH:'İsviçre',IT:'İtalya',MT:'Malta',FR:'Fransa',ES:'İspanya',PT:'Portekiz',GB:'Birleşik Krallık',IE:'İrlanda',NL:'Hollanda',BE:'Belçika',LU:'Lüksemburg',DK:'Danimarka',SE:'İsveç',NO:'Norveç',FI:'Finlandiya',IS:'İzlanda',EE:'Estonya',LV:'Letonya',LT:'Litvanya',CY:'Kıbrıs',RU:'Rusya',GE:'Gürcistan',AZ:'Azerbaycan',AM:'Ermenistan',KZ:'Kazakistan',KG:'Kırgızistan',UZ:'Özbekistan',MN:'Moğolistan',AE:'Birleşik Arap Emirlikleri',QA:'Katar',OM:'Umman',SA:'Suudi Arabistan',JO:'Ürdün',EG:'Mısır',TN:'Tunus',MA:'Fas',SN:'Senegal',GH:'Gana',NG:'Nijerya',ET:'Etiyopya',KE:'Kenya',TZ:'Tanzanya',RW:'Ruanda',NA:'Namibya',ZA:'Güney Afrika',MG:'Madagaskar',MU:'Mauritius',SC:'Seyşeller',IN:'Hindistan',LK:'Sri Lanka',NP:'Nepal',BT:'Bhutan',MV:'Maldivler',TH:'Tayland',SG:'Singapur',MY:'Malezya',ID:'Endonezya',PH:'Filipinler',VN:'Vietnam',KH:'Kamboçya',LA:'Laos',HK:'Hong Kong, Çin',MO:'Makao, Çin',TW:'Tayvan',CN:'Çin',KR:'Güney Kore',JP:'Japonya',AU:'Avustralya',NZ:'Yeni Zelanda',FJ:'Fiji',PF:'Fransız Polinezyası',US:'ABD',CA:'Kanada',MX:'Meksika',CU:'Küba',PR:'Porto Riko',DO:'Dominik Cumhuriyeti',GT:'Guatemala',CR:'Kosta Rika',PA:'Panama',CO:'Kolombiya',EC:'Ekvador',PE:'Peru',BO:'Bolivya',CL:'Şili',AR:'Arjantin',UY:'Uruguay',BR:'Brezilya'};
// elle verilenler: listede adı farklı yazılanlar ya da yanlış eşleşebilecekler
const M={Kotor:[18.77,42.42],Mostar:[17.81,43.34],'Hong Kong':[114.17,22.3],Makao:[113.54,22.2],Kyoto:[135.77,35.01],Kazan:[49.11,55.79],Cuenca:[-79.0,-2.9],Girne:[33.32,35.34],Lefkoşa:[33.36,35.17],Limasol:[33.03,34.68],Ubud:[115.26,-8.51],Galle:[80.22,6.05],Male:[73.51,4.18],Santiago:[-70.65,-33.46],Panama:[-79.52,8.97],Portland:[-122.68,45.52],Washington:[-77.04,38.9],Charleston:[-79.93,32.78],Savannah:[-81.1,32.08],Colonia:[-57.84,-34.46],Antigua:[-90.73,14.56],Jeju:[126.53,33.5],Cebu:[123.89,10.32],Zanzibar:[39.2,-6.16],'Victoria':[55.45,-4.62],'Victoria (Kanada)':[-123.37,48.43],Halifax:[-63.58,44.65],'Québec':[-71.21,46.81],Maastricht:[5.69,50.85],Essaouira:[-9.77,31.51],Medine:[39.61,24.47],Fes:[-5.0,34.03],Naha:[127.68,26.21],Nara:[135.8,34.69],"Xi'an":[108.94,34.34],Kunming:[102.72,25.04],Lhasa:[91.13,29.65],'Las Palmas':[-15.43,28.12],Mardin:[40.74,37.31],'Köln':[6.96,50.94],'San Sebastián':[-1.98,43.32],Galway:[-9.05,53.27],Astana:[71.43,51.17],'Ulan Batur':[106.91,47.92],'Şafşavan':[-5.27,35.17],'Koçi':[76.27,9.93]};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,"'").replace(/ı/g,'i');
const by={}; for(const c of all){(by[c.country+norm(c.name)]??=[]).push(c)}
const miss=[],out=[];
for(const l of fs.readFileSync(new URL('cities.txt',import.meta.url),'utf8').trim().split('\n')){
 const [n,g,cc,w,k,p,t]=l.split('|'); let xy=M[n];
 if(!xy){const h=(by[cc+norm(g)]||[]).sort((a,b)=>b.population-a.population)[0]; if(h)xy=h.loc.coordinates; else {miss.push(n+' '+g+' '+cc);continue}}
 if(!C[cc])throw n;
 let u=C[cc]; if(n==='Girne')u='Kuzey Kıbrıs';
 out.push([n,u,+xy[0].toFixed(2),+xy[1].toFixed(2),w,k,+p,t]);
}
let bi={};try{bi=JSON.parse(fs.readFileSync(new URL('denge.json',import.meta.url)))}catch{}
for(const o of out)o.push(bi[o[0]]||0);
if(miss.length)console.log('EKSİK',miss);
export default out;
if(process.argv[1]?.endsWith('data.mjs')){console.log(out.length,'şehir',new Set(out.map(o=>o[1])).size,'ülke',JSON.stringify(out).length,'bayt');
 for(const o of out)process.stdout.write(o[0]+' '+o[2]+','+o[3]+' · ')}
