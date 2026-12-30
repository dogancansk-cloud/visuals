// Mahalledeki yerler (konular). x,y: harita konumu (900x1100)
export const KAT=[
 {k:'dugun',ad:'Düğün salonu',kisa:'Düğün',a:'Takı, halay, davetiye, maket pasta.',x:560,y:150,n:'pasta'},
 {k:'aile',ad:'Baba evi',kisa:'Aile',a:'Kardeşler, kumanda, son dilim börek.',x:735,y:232,n:'kumanda'},
 {k:'kaynana',ad:'Kaynana evi',kisa:'Kaynana',a:'Tencere, terlik, yedek anahtar.',x:590,y:335,n:'tencere'},
 {k:'elti',ad:'Eltiler apartmanı',kisa:'Elti',a:'Aynı halı, aynı gün, ayrı hikâye.',x:760,y:430,n:'hali'},
 {k:'gun',ad:'Altın günü',kisa:'Altın günü',a:'Kısır, kek, fal ve bol dedikodu.',x:585,y:512,n:'kahve'},
 {k:'komsu',ad:'Bizim apartman',kisa:'Komşu',a:'Matkap, asansör, park yeri, aşure.',x:425,y:420,n:'asansor'},
 {k:'bayram',ad:'Bayram sofrası',kisa:'Bayram',a:'Harçlık, el öpme, kimin evi önce.',x:405,y:600,n:'seker'},
 {k:'para',ad:'Kahvehane',kisa:'Para',a:'Borç, hesap, emanet, veresiye.',x:590,y:672,n:'hesap'},
 {k:'is',ad:'İşyeri ve okul',kisa:'İş ve okul',a:'Veli grubu, klima, müdür, kopya.',x:755,y:752,n:'laptop'},
 {k:'yol',ad:'Dolmuş durağı',kisa:'Yol',a:'Sıra, koltuk, korna, bagaj.',x:600,y:850,n:'dolmus'},
 {k:'arkadas',ad:'Köşedeki kafe',kisa:'Arkadaş',a:'Sır, tatil borcu, geç kalanlar.',x:432,y:772,n:'cay'},
 {k:'ask',ad:'Sahil çay bahçesi',kisa:'Aşk',a:'Mavi tik, “hiç”, ilk hesap.',x:300,y:925,n:'telefon'}
];
export const KATS=Object.fromEntries(KAT.map(k=>[k.k,k]));
export const JURI={N:['nermin','Nermin Teyze','Üçüncü kattan her şeyi görür'],H:['husnu','Bakkal Hüsnü','Veresiye defteri kabarık'],M:['nevzat','Muhtar Nevzat','Her işin usulünü bilir'],S:['sevgi','Kuaför Sevgi','Sırlar onda, fön ondan'],R:['rifat','Dolmuşçu Rıfat','Aynadan hepinizi izler'],D:['dursun','Kahveci Dursun','Kırk yıldır dinliyor'],F:['zeki','Fırıncı Zeki','Kapağı erken açtırmaz']};
