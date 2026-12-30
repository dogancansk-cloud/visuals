// Mahalledeki yerler (konular). x,y: harita konumu (900x1100)
export const KAT=[
 {k:'dugun',ad:'Düğün salonu',kisa:'Düğün',a:'Takı, halay, davetiye, maket pasta.',x:560,y:140,n:'pasta'},
 {k:'aile',ad:'Baba evi',kisa:'Aile',a:'Kumanda, konum, damlayan musluk.',x:745,y:215,n:'kumanda'},
 {k:'kardes',ad:'Kardeşler odası',kisa:'Kardeş',a:'Kazak, ön koltuk, ranzanın üstü, borç.',x:592,y:305,n:'ranza'},
 {k:'kaynana',ad:'Kaynana evi',kisa:'Kaynana',a:'Tencere, terlik, yedek anahtar.',x:785,y:392,n:'tencere'},
 {k:'elti',ad:'Eltiler apartmanı',kisa:'Elti',a:'Aynı halı, aynı gün, ayrı hikâye.',x:618,y:475,n:'hali'},
 {k:'gun',ad:'Altın günü',kisa:'Altın günü',a:'Kısır, kek, fal ve bol dedikodu.',x:425,y:405,n:'kahve'},
 {k:'komsu',ad:'Bizim apartman',kisa:'Komşu',a:'Matkap, asansör, park yeri, aşure.',x:392,y:555,n:'asansor'},
 {k:'bayram',ad:'Bayram sofrası',kisa:'Bayram',a:'Harçlık, el öpme, kimin evi önce.',x:558,y:628,n:'seker'},
 {k:'para',ad:'Kahvehane',kisa:'Para',a:'Hesap, emanet, veresiye, taksi.',x:748,y:572,n:'hesap'},
 {k:'banka',ad:'Banka ve muhasebe',kisa:'Banka',a:'Kasa açığı, hedef, fiş poşeti, bir kuruş.',x:775,y:722,n:'kasa'},
 {k:'plaza',ad:'Plaza',kisa:'Plaza',a:'Toplantı, terfi, klima, son kapsül.',x:600,y:785,n:'plaza'},
 {k:'okul',ad:'Okul yolu',kisa:'Okul',a:'Veli grubu, ödev, kopya, servis.',x:420,y:712,n:'karne'},
 {k:'yol',ad:'Dolmuş durağı',kisa:'Yol',a:'Sıra, koltuk, korna, bagaj.',x:398,y:872,n:'dolmus'},
 {k:'arkadas',ad:'Köşedeki kafe',kisa:'Arkadaş',a:'Sır, tatil borcu, geç kalanlar.',x:600,y:942,n:'cay'},
 {k:'ask',ad:'Sahil çay bahçesi',kisa:'Aşk',a:'Mavi tik, “hiç”, ilk hesap.',x:372,y:1050,n:'telefon'}
];
export const KATS=Object.fromEntries(KAT.map(k=>[k.k,k]));
export const JURI={N:['nermin','Nermin Teyze','Üçüncü kattan her şeyi görür'],H:['husnu','Bakkal Hüsnü','Veresiye defteri kabarık'],M:['nevzat','Muhtar Nevzat','Her işin usulünü bilir'],S:['sevgi','Kuaför Sevgi','Sırlar onda, fön ondan'],R:['rifat','Dolmuşçu Rıfat','Aynadan hepinizi izler'],D:['dursun','Kahveci Dursun','Kırk yıldır dinliyor'],F:['zeki','Fırıncı Zeki','Kapağı erken açtırmaz'],P:['perihan','Emekli Bankacı Perihan','Kasası bir kuruş şaşmadı'],C:['cemal','Güvenlikçi Cemal','Plazada kim ne yaptı, bilir']};
