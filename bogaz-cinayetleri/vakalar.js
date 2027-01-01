// Vaka verileri. Oyun motoru index.html içinde.
// Blok türleri: p, not, el (el yazısı), chat, kayit, fis, belge, ifade
window.VAKALAR = {
bugun: {
  tema: 'bugun', op: '38% 60%',
  ad: 'Son Mesaj', donem: 'Günümüz', tarih: '14 Kasım 2026, Cumartesi', yer: 'Vaniköy, Boğaz',
  kapak: 'Kırık bir telefon, çalan bir zil.',
  unvan: 'Başkomiser',
  giris: ['Galerici Selin Arman, Vaniköy’deki yalısının çalışma odasında ölü bulundu.', 'Kapı zorlanmamış. Katili içeri kendisi almış. Masada kırık telefonu duruyor.', 'O akşam dört kişi onunla görüştü. Biri yalan söylüyor.'],
  suphe: [
    { id: 'kerem', ad: 'Kerem Arman', kim: 'Kardeşi', yas: 39, not: 'Yalının yarısı onun. Satmak istiyor.', yuz: 'kisa' },
    { id: 'emre', ad: 'Emre Soylu', kim: 'Galeri ortağı', yas: 46, not: 'Satışları o yönetiyor.', yuz: 'gozluk' },
    { id: 'ece', ad: 'Ece Tan', kim: 'Asistanı', yas: 27, not: 'Yalıda her işe o bakıyor.', yuz: 'topuz' },
    { id: 'murat', ad: 'Murat Keskin', kim: 'Eski eşi', yas: 48, not: 'O akşam yalıya uğradı.', yuz: 'sakal' }
  ],
  delil: [
    { id: 'defter', ad: 'Not defteri', nokta: [70, 77], kes: [.70, .77, 4.2], sayfa: [
      { id: 'defter', ad: 'Not defteri', b: [['el', ['Yapılacaklar', '– Kerem’e söyle: yalı satılık değil. Son söz.', '– Zile baktır, çalışmıyor.', '– Pazartesi: raporla savcılığa git.', '– Telefonun yeni şifresi: köprünün açıldığı yıl. Unutma!']]] }
    ] },
    { id: 'telefon', ad: 'Selin’in telefonu', nokta: [34.5, 87], kes: [.345, .87, 5], kilit: { kod: '1973', yazi: 'Telefon kilitli. Dört haneli şifre.', ipucu: 'Pencereden görünen köprü, Cumhuriyet’in ellinci yılında açıldı.' }, sayfa: [
      { id: 'c-kerem', ad: 'Kerem', tur: 'Mesaj', b: [['chat', [['ben', '21.38', 'Yalıyı satmıyorum Kerem.'], ['o', '21.40', 'Payımı istiyorum. Bu iş böyle bitmez.'], ['o', '21.41', 'Karaköy’de yemekteyim. Dönünce konuşuruz.'], ['o', '23.26', 'Hesap geldi, çıkıyorum. Uyumadıysan konuşalım.', 1]]]] },
      { id: 'c-emre', ad: 'Emre', tur: 'Mesaj', b: [['chat', [['ben', '19.10', 'Uzman raporu geldi Emre.'], ['o', '19.12', 'Telefonda yazma bunları.'], ['ben', '19.13', 'Pazartesi savcılığa gidiyorum. Bilmeni istedim.'], ['o', '19.30', 'Ateşim var, Moda’da evdeyim. Yarın gelirim, sakin kafayla konuşuruz.'], ['o', '21.50', 'İlaç aldım, yatıyorum.']]]] },
      { id: 'c-ece', ad: 'Ece', tur: 'Mesaj', b: [['chat', [['o', '21.02', 'Çıktım Selin Hanım. Zil hâlâ bozuk, ustaya haber verdim.'], ['o', '21.47', 'Eve vardım, iyi geceler.'], ['ben', '22.31', 'Zil çalışıyormuş, şimdi çaldı. Kartını mı unuttun?'], ['o', '22.50', 'Ben değilim ki, evdeyim. Kim geldi?', 1]]]] },
      { id: 'c-murat', ad: 'Murat', tur: 'Mesaj', b: [['chat', [['o', '20.05', 'Arabanın anahtarı masanda kaldı. Otogara taksiyle gidiyorum, sende dursun.'], ['ben', '20.06', 'Dönünce alırsın. İyi yolculuk.'], ['o', '22.04', 'Otobüs kalktı. Bana kızma artık.']]]] },
      { id: 'kapi', ad: 'Akıllı kapı', tur: 'Uygulama', b: [['kayit', [['19.58', 'Murat çıktı'], ['21.01', 'Kart: Ece, çıkış'], ['22.30', 'Zil çaldı'], ['22.31', 'Kapı içeriden açıldı'], ['23.04', 'Kapı içeriden açıldı, biri çıktı'], ['23.38', 'Kart: Kerem, giriş']]], ['not', 'Kamera yağmurdan görüntü almamış. Kapı kartı üç kişide var: Selin, Ece, Kerem.']] },
      { id: 'eposta', ad: 'Muhasebe', tur: 'E-posta', b: [['belge', 'Galeri kartları', ['Selin Hanım, kasım ekstresi hazır. Kartların dağılımı aynı:', '•••• 4481   Selin Arman', '•••• 4482   Emre Soylu', '•••• 4490   Ece Tan (yalnız ofis gideri)']]] },
      { id: 'uzman', ad: 'Uzman raporu', tur: 'Fotoğraf', b: [['belge', 'Tablo inceleme raporu', ['Resim 1880 tarihli diye satılmış.', 'Boyada titanyum beyazı bulundu. Bu boya 1910’lardan önce üretilmiyordu.', 'Sonuç: resim sahte.', 'Satış belgesindeki imza: Emre Soylu.']]] }
    ] },
    { id: 'anahtar', ad: 'Araba anahtarı', nokta: [43, 84], kes: [.43, .84, 6], sayfa: [
      { id: 'anahtar', ad: 'Araba anahtarı', b: [['p', 'Etiketinde “Murat” yazıyor. Araba yalının bahçesinde duruyor.'], ['not', 'Motor soğuk. Yağmur 21.00’de başlamış, arabanın altı kupkuru.']] }
    ] },
    { id: 'makbuz', ad: 'Islak makbuz', nokta: [53, 81], kes: [.53, .81, 4.6], sayfa: [
      { id: 'makbuz', ad: 'Islak makbuz', b: [['fis', 'DENİZ TAKSİ', [['Tarih', '14.11.2026'], ['Kalkış', 'Kadıköy, 22.02'], ['Varış', 'Vaniköy, 22.27'], ['Yolcu', '1'], ['Ödeme', 'Kart •••• 4482']]], ['not', 'Halının altından çıktı, bulunduğunda hâlâ ıslaktı.']] }
    ] },
    { id: 'dosya', ad: 'Polis dosyası', sayfa: [
      { id: 'rapor', ad: 'Olay raporu', b: [['p', 'Selin Arman, 44. Başına sert bir cisimle vurulmuş.'], ['p', 'Onu 23.40’ta kardeşi Kerem buldu. Doktor, ölümün 22.30 ile 23.15 arasında olduğunu söylüyor.']] },
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Kerem Arman', 'Karaköy’de yemekteydim. 23.38’de eve döndüm, onu ben buldum.', 'Lokantanın hesabı 23.24’te kesilmiş. Masada dört kişi daha var.'], ['Emre Soylu', 'Hastaydım. Moda’daki evimden bütün akşam çıkmadım.', 'Yalnız yaşıyor, doğrulayan yok.'], ['Ece Tan', 'Dokuzda çıktım. Kapı kartım var, ben zile basmam.', 'Kız kardeşi evde olduğunu söylüyor.'], ['Murat Keskin', '22.00 otobüsüyle Ankara’ya gittim.', 'Otobüs firması yolcuyu doğruladı: koltuk 14.']]]] }
    ] }
  ],
  soru: [
    { gerek: ['kapi'], s: 'Katil yalıya nasıl girdi?', o: ['Kapı kartıyla', 'Zile bastı, Selin açtı', 'Pencereden'], d: 1, a: '22.30’da kart kaydı yok, zil var. Selin kapıyı tanıdığı birine açtı.' },
    { gerek: ['kapi', 'ifade'], s: 'Kimlerin zile basması gerekmezdi?', o: ['Emre ve Murat', 'Ece ve Murat', 'Ece ve Kerem'], d: 2, a: 'İkisinin de kapı kartı var. Kerem’in lokanta hesabı da 23.24’te kesilmiş.' },
    { gerek: ['kapi', 'rapor'], s: 'Cinayet hangi aralıkta işlendi?', o: ['21.47 – 22.30', '22.31 – 23.04', '23.04 – 23.38'], d: 1, a: 'Selin 22.31’de mesaj yazdı. 23.04’te biri kapıdan çıktı.' }
  ],
  ipucu: ['Defterdeki yapılacaklar listesine bak. Telefonun şifresi orada saklı.', 'Zile basan kişi bir yerden geldi. Islak makbuz nereden geldiğini söylüyor.', 'Makbuzdaki kartın son dört hanesini Selin’in e-postasında ara.'],
  katil: 'emre', kanit: ['makbuz', 'eposta', 'uzman'],
  yanan: 'uzman', yananMetin: 'O gece biri Selin’in bulut hesabına girdi. Uzman raporunun fotoğrafı silindi.',
  yetmez: 'Avukatı “Bu neyi kanıtlıyor?” diye sordu. Cevap veremedin, serbest kaldı.',
  son: {
    temiz: ['Emre makbuzu görünce sustu.', 'Sahte tabloyu o satmıştı. Selin savcılığa gideceğini yazınca “hastayım” dedi, 22.02’de deniz taksiye bindi. Selin kapıyı açtı, çünkü onu tanıyordu.', 'Ödemeyi galerinin kartıyla yaptı. Makbuz ıslak cebinden halıya düştü.'],
    golge: ['Emre bu kez kaçamadı. Ama yanlış kişi bir geceyi nezarette geçirdi, gazeteler adını yazdı.', 'Sahte tabloyu Emre satmıştı. Selin savcılığa gitmesin diye Moda’dan deniz taksiyle geldi. Kartı onu ele verdi.'],
    kacti: ['Sabah ilk uçakta bir yolcu, elinde tek çanta, pencere kenarına oturdu.', 'Dosya kapanmadı. Selin’in son mesajına kimse cevap yazmadı.']
  }
},
otuz: {
  tema: 'otuz', op: '36% 55%',
  ad: 'Duran Saat', donem: '1936', tarih: '13 Kasım 1936, Cuma', yer: 'Vaniköy, Boğaz',
  kapak: 'Saat durmuş. Peki ne zaman?',
  unvan: 'Müfettiş',
  giris: ['Armatör Nazmi Karaca, yalısındaki masasının başında ölü bulundu.', 'Cep saati 22.10’da durmuş. O saatte yalıda tek bir kişi vardı: kâtibi.', 'Herkes dosyayı kapatmak istiyor. Sen istemiyorsun.'],
  suphe: [
    { id: 'leyla', ad: 'Leyla Karaca', kim: 'Karısı', yas: 34, not: 'Kocasının ikinci eşi. Miras ona kalıyor.', yuz: 'dalga' },
    { id: 'fikret', ad: 'Fikret Karaca', kim: 'Yeğeni', yas: 26, not: 'Borcu var, işi yok.', yuz: 'fotr' },
    { id: 'sabri', ad: 'Sabri Tunç', kim: 'Kâtibi', yas: 51, not: 'On dört yıldır yanında.', yuz: 'biyik' },
    { id: 'behcet', ad: 'Behçet Ural', kim: 'Aile doktoru', yas: 57, not: 'Haber verilince ilk o geldi.', yuz: 'gozluk' }
  ],
  delil: [
    { id: 'saat', ad: 'Cep saati', nokta: [63.5, 79], kes: [.655, .79, 5.4], sayfa: [
      { id: 'saat', ad: 'Cep saati', b: [['p', 'Gümüş. Camı kırık, 22.10’da durmuş.'], ['el', ['Nermin’den Nazmi’ye, 1921']], ['not', 'Yazı kapağın içinde. Kurma kolu dışarı çekilmiş: ibreler elle çevrilirken böyle durur.']] }
    ] },
    { id: 'mektup', ad: 'Yarım mektup', nokta: [54, 82], kes: [.535, .82, 4], sayfa: [
      { id: 'mektup', ad: 'Yarım mektup', b: [['el', ['Sayın ▇▇▇▇▇▇▇,', 'Nermin’in ölüm kâğıdını bugün yeniden okudum. Eczacı Vehbi her şeyi anlattı.', 'Yedi yıl boyunca soframda oturdunuz.', 'Pazartesi sabahı müddeiumumiye gidiyorum.']], ['not', 'İsmin üstüne mürekkep dökülmüş. Kaza gibi durmuyor.']] }
    ] },
    { id: 'hokka', ad: 'Mürekkep ve sumen', nokta: [60, 71.5], kes: [.60, .72, 7], sayfa: [
      { id: 'hokka', ad: 'Mürekkep ve sumen', b: [['p', 'Sumenin kurutma kâğıdında ters çıkmış bir yazı var. Aynaya tutunca okunuyor:'], ['el', ['Çekmece: saatin yılı']]] }
    ] },
    { id: 'telefon', ad: 'Telefon', nokta: [28, 77], kes: [.265, .77, 4.2], sayfa: [
      { id: 'santral', ad: 'Santral defteri', b: [['p', 'Bu telefon santralden bağlanıyor. Memure o geceki defteri verdi.'], ['kayit', [['21.25', 'Vaniköy yalısı, Doktor Ural’ın evini aradı. Cevap yok.'], ['22.38', 'Vaniköy yalısı, Pera Palas’ı aradı. Nazmi Bey karısını sordu, üç dakika konuştu.'], ['23.31', 'Vaniköy yalısı, karakolu aradı. Hizmetçi Hatice ölümü bildirdi.']]]] }
    ] },
    { id: 'cekmece', ad: 'Kilitli çekmece', nokta: [83, 91], kes: [.83, .90, 5], kilit: { kod: '1921', yazi: 'Çekmecede dört haneli şifreli kilit var.', ipucu: 'Sumende “saatin yılı” yazıyor. Cep saatinin kapağına bak.' }, sayfa: [
      { id: 'olum', ad: 'Ölüm kâğıdı', b: [['belge', 'Ölüm kâğıdı', ['Nermin Hanım, armatör Nazmi Bey’in eşi.', '3 Mart 1929. Sebep: kalp durması.', 'Muayene eden: Doktor Behçet.']], ['not', 'Arkasına kurşun kalemle yazılmış: “Vehbi reçeteyi saklamış. İlaç on kat fazla yazılmış.”']] },
      { id: 'isten', ad: 'İşten çıkarma', b: [['belge', 'Kâtip Sabri Tunç hakkında', ['Kasadan 300 lira eksik çıktı.', 'Bir aralıkta işine son verilecek.', 'Nazmi Karaca']]] }
    ] },
    { id: 'vapur', ad: 'Vapur kaydı', nokta: [33, 39], kes: [.335, .39, 3.4], sayfa: [
      { id: 'vapur', ad: 'Vapur kaydı', b: [['kayit', [['22.20', 'Vaniköy’den Köprü’ye. Tek yolcu: kâtip Sabri Tunç.'], ['06.30', 'Sabahın ilk vapuru.']]], ['not', 'İskele memuru Sabri’yi tanıyor, bileti kendisi kesmiş.']] }
    ] },
    { id: 'dosya', ad: 'Polis dosyası', sayfa: [
      { id: 'rapor', ad: 'Doktor raporu', b: [['belge', 'Ölüm raporu', ['Nazmi Karaca, 58. Sebep: kahvesine katılmış zehir.', 'Ölüm saati: 22.10, duran cep saatine göre.', 'Raporu yazan: Dr. Behçet Ural.']]] },
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Leyla Karaca', 'Pera Palas’taki balodaydım.', 'Otelden kaçta ayrıldığı sorulmamış.'], ['Fikret Karaca', 'Evimde uyuyordum.', 'Kapıcı onu o gece hiç görmemiş.'], ['Sabri Tunç', '22.15’e kadar yalıdaydım, sonra vapura yetiştim.', '22.10’da yalıda olan tek kişi.'], ['Behçet Ural', '21.30’dan 22.30’a kadar Kandilli’de hasta başındaydım. Sonra evime döndüm.', 'Hasta sahibi doğruladı. Evi yalıya beş dakika.'], ['Hatice, hizmetçi', 'Onda kahvesini bıraktım. 23.30’da fincanı almaya girdim, ölmüştü. Bahçe kapısı aralıktı.', '']]]] },
      { id: 'gazete', ad: 'Gazete', b: [['belge', 'Akşam Havadisi, 14 Kasım', ['PERA PALAS’TA BALO. Gece yarısı piyangoyu Bayan Leyla Karaca çekti.', 'GALATA’DA KUMAR BASKINI. Saat onda basılan evde yakalanan on bir kişi sabaha kadar karakolda tutuldu. İçlerinde tanınmış bir armatörün yeğeni de var.']]] }
    ] }
  ],
  soru: [
    { gerek: ['saat', 'santral'], s: 'Nazmi Bey gerçekten 22.10’da mı öldü?', o: ['Evet, saat durmuş', 'Hayır, 22.38’de telefonda konuşuyordu', 'Bunu bilemeyiz'], d: 1, a: 'Kurma kolu da dışarıda. Biri ibreleri geri çevirip saati kırmış.' },
    { gerek: ['vapur', 'santral'], s: 'Sabri neden katil olamaz?', o: ['22.20 vapurundaydı, Nazmi Bey sonra telefonla konuştu', 'On dört yıldır yanında çalışıyor', 'Baloda görülmüş'], d: 0, a: 'Sahte saat en çok ona zarar veriyordu. Biri suçu Sabri’ye bırakmak istedi.' },
    { gerek: ['gazete', 'ifade'], s: 'Fikret neden yalan söyledi?', o: ['Amcasını o öldürdü', 'Leyla’yı koruyor', 'Kumarda yakalandı, utanıyor'], d: 2, a: 'Saat ondan sabaha kadar Galata’da karakoldaydı.' }
  ],
  ipucu: ['Duran saate hemen inanma. Telefonun defteri o geceyi başka anlatıyor.', 'Sumendeki ters yazı çekmecenin şifresini veriyor: saatin kapağındaki yıl.', 'Saat 22.10’u göstersin diye kim uğraşır? O saat için sağlam tanığı olan ve ölüm saatini kâğıda yazan kişi.'],
  katil: 'behcet', kanit: ['rapor', 'olum', 'santral', 'mektup'],
  yanan: 'mektup', yananMetin: 'Gece karakolda küçük bir yangın çıktı. Dosyadan yalnız yarım mektup eksik.',
  yetmez: 'Müddeiumumi kâğıda baktı, geri itti: “Bununla kimseyi tutamam.” Serbest kaldı.',
  son: {
    temiz: ['“Saat 22.10” dedin. “Bunu yazan sizsiniz. Ama Nazmi Bey 22.38’de telefondaydı.”', 'Doktor Behçet yedi yıl önce Nermin Hanım’ı ilaçla öldürmüştü. Nazmi Bey bunu öğrenince bahçe kapısından girdi, kahveye zehir kattı.', 'Saati 22.10’a çevirdi, çünkü o sırada hasta başındaydı. Raporu da kendisi yazdı. Santral memuresini unuttu.'],
    golge: ['Doktor Behçet kelepçelenirken eldivenlerini çıkarmadı. Suçsuz biri ise işini ve adını kaybetmişti.', 'Nermin Hanım’ı yedi yıl önce o öldürmüştü. Duran saat onun oyunuydu, rapor onun el yazısıydı.'],
    kacti: ['Köstence vapuru sabah sekizde kalktı. Yolcu listesinde uydurma bir isim vardı.', 'Saat hâlâ 22.10’u gösteriyor. Dosya çekmecede.']
  }
},
osmanli: {
  tema: 'osmanli', op: '66% 72%',
  ad: 'Kırık Mühür', donem: '1757', tarih: 'Hicrî 1171, sonbahar', yer: 'Vaniköy, Boğaz',
  kapak: 'Açılmaması gereken bir mektup.',
  unvan: 'Kâtip Efendi',
  giris: ['İpek tüccarı Hacı Salih Efendi, sedirinin dibinde ölü bulundu.', 'Kadıya yazdığı mektubun mührü kırılmış. Kahvesi yere dökülmüş.', 'Seni bostancıbaşı gönderdi. Sabah ezanına kadar vaktin var.'],
  suphe: [
    { id: 'yusuf', ad: 'Yusuf', kim: 'Uşağı', yas: 22, not: 'Kahveyi o pişirdi.', yuz: 'takke' },
    { id: 'riza', ad: 'Rıza Efendi', kim: 'Kâtibi', yas: 41, not: 'Hesap defterlerini o tutar.', yuz: 'kavuk' },
    { id: 'nuri', ad: 'Nuri Kaptan', kim: 'Gemicisi', yas: 50, not: 'O akşam bağırıştılar.', yuz: 'sarik' },
    { id: 'zehra', ad: 'Zehra Hatun', kim: 'Yeğeni', yas: 30, not: 'Tek mirasçı.', yuz: 'yasmak' }
  ],
  delil: [
    { id: 'mektup', ad: 'Mührü kırık mektup', nokta: [45, 81], kes: [.455, .81, 4], sayfa: [
      { id: 'mektup', ad: 'Mührü kırık mektup', b: [['el', ['Kadı Efendi hazretlerine,', 'Evimden biri beni soymaktadır. Üç ayda kasamdan yedi yüz kuruş eksildi.', 'Adını yarın huzurunuzda söyleyeceğim.', 'Salih']], ['not', 'Mektup yalıdan hiç çıkmamış. Biri kırmızı mumu kırıp içini okumuş.']] }
    ] },
    { id: 'kalem', ad: 'Kamış kalem', nokta: [57.5, 79.5], kes: [.565, .795, 5], sayfa: [
      { id: 'kalem', ad: 'Kamış kalem', b: [['p', 'Ucu ters yöne kesilmiş. Hattatlar bilir: böyle kalemi solak kullanır.'], ['not', 'Mürekkebi hâlâ yaş. Salih Efendi sağ eliyle yazardı.']] }
    ] },
    { id: 'hokka', ad: 'Hokka', nokta: [54.7, 71], kes: [.547, .71, 6.4], sayfa: [
      { id: 'hokka', ad: 'Hokka', b: [['p', 'Kapağında lale kabartması var. Altına bir kâğıt sıkıştırılmış:'], ['el', ['Sandık, çiçeğimin ebced sayısıyla açılır.']], ['kayit', [['ا', 'elif = 1'], ['ه', 'he = 5'], ['ل', 'lâm = 30']]], ['not', 'Lâle eski yazıda dört harftir: lâm, elif, lâm, he.']] }
    ] },
    { id: 'fincan', ad: 'Dökülmüş kahve', nokta: [71, 75.5], kes: [.71, .755, 5.6], sayfa: [
      { id: 'fincan', ad: 'Dökülmüş kahve', b: [['p', 'Telvenin kokusu acı. Kahveye zehir katılmış.'], ['not', 'Ocaktaki küle bakılırsa kahve, akşam ezanından dört saat sonra pişmiş.']] }
    ] },
    { id: 'sandik', ad: 'Sedirin altındaki sandık', nokta: [84, 89], kes: [.88, .80, 3.6], kilit: { kod: '66', yazi: 'Sandığın kilidinde iki rakam çevriliyor.', ipucu: 'Hokkadaki harfleri topla: lâm, elif, lâm, he. 30 + 1 + 30 + 5.' }, sayfa: [
      { id: 'senet', ad: 'Hediye senedi', b: [['belge', 'Senet', ['Kâtibim Rıza’ya, sadık hizmeti için kendi rızamla yedi yüz kuruş hediye ettim.', 'Sene 1168.']], ['muhur', 'Salih', '1171']] },
      { id: 'muhurcu', ad: 'Mühürcünün kâğıdı', b: [['el', ['Efendim,', 'Eski mührünüz kırıldığından yenisini 1171 tarihiyle kazıdım. Geçen cuma kâtibinize teslim ettim.', 'Mühürcü Halil']]] }
    ] },
    { id: 'kayik', ad: 'İskele defteri', nokta: [28, 50], kes: [.29, .49, 3.4], sayfa: [
      { id: 'kayik', ad: 'İskele defteri', b: [['kayit', [['İkindi', 'Zehra Hatun, Üsküdar’a.'], ['Akşamdan 3 saat sonra', 'Nuri Kaptan, elinde feneriyle Beşiktaş’a.'], ['Sabah', 'Zehra Hatun, Üsküdar’dan döndü.']]], ['not', 'Arada iskeleden ne kayık kalkmış ne kayık yanaşmış.']] }
    ] },
    { id: 'fener', ad: 'Fener', nokta: [63.3, 65], kes: [.633, .65, 4.2], sayfa: [
      { id: 'fener', ad: 'Fener', b: [['p', 'Yalının tek feneri bu, bütün gece odada yanmış.'], ['not', 'Gece fenersiz sokağa çıkmak yasak. Bekçi kimseyi çevirmemiş.']] }
    ] },
    { id: 'dosya', ad: 'Tanık kâğıtları', sayfa: [
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Yusuf', 'Kahveyi pişirdim, sofaya bıraktım. Odaya kim götürdü görmedim. Okumam yazmam yoktur.', 'İmza yerine parmak bastı.'], ['Rıza Efendi', 'Akşam namazından sonra odama çekildim, elime kalem almadım. Yedi yüz kuruş bana hediyedir, senedi sandıktadır.', 'Paradan kendisi söz açtı.'], ['Nuri Kaptan', 'Navlun parası için bağırdım, inkâr etmem. Sonra kayığa bindim.', 'Kayıkçı doğruladı.'], ['Zehra Hatun', 'Üsküdar’da teyzemdeydim. Amcam iyi adamdı, kâtibinin sol eliyle yazmasına bile takılır, gülerdi.', 'Teyzesi doğruladı.']]]] }
    ] }
  ],
  soru: [
    { gerek: ['mektup', 'ifade'], s: 'Mührü kıran Yusuf olabilir mi?', o: ['Evet, kahveyi o pişirdi', 'Hayır, okuması yok; mektup ona bir şey söylemez', 'Evet, mektubu o taşıyacaktı'], d: 1, a: 'Mektubu açan kişi içindekini okuyup korktu. Yusuf imza yerine parmak basıyor.' },
    { gerek: ['kayik', 'fincan'], s: 'Kahve piştiğinde Nuri Kaptan neredeydi?', o: ['Sofada bekliyordu', 'Sandığın başındaydı', 'Çoktan kayıkla gitmişti'], d: 2, a: 'Kaptan üçüncü saatte ayrıldı. Kahve dördüncü saatte pişti.' },
    { gerek: ['kalem'], s: 'O gece masada en son kim yazı yazdı?', o: ['Salih Efendi', 'Solak biri', 'Yusuf'], d: 1, a: 'Kalem solak eli için kesilmiş ve mürekkebi yaş. Salih Efendi sağ eliyle yazardı.' }
  ],
  ipucu: ['Hokkanın altındaki kâğıt sandığın kilidini anlatıyor. Harflerin sayılarını topla.', 'Senetteki iki tarihi yan yana koy: yazıdaki yıl ve mühürdeki yıl.', 'Kendini temize çıkarmak için gösterdiği kâğıt, 1168’de yazılmış olamaz. O mühür daha yoktu.'],
  katil: 'riza', kanit: ['senet', 'muhurcu', 'kalem'],
  yanan: 'kalem', yananMetin: 'Sen yalıdan ayrılınca kamış kalem ocağa atıldı. Geriye bir tutam kül kaldı.',
  yetmez: 'Kadı başını salladı: “Bu, adam asmaya yetmez.” Serbest kaldı.',
  son: {
    temiz: ['Senedi ışığa tuttun. Yazı 1168 diyor, mühür 1171.', 'Rıza Efendi üç ayda yedi yüz kuruş çalmıştı. Mektubu açıp okudu, kahveye zehir kattı. Sonra oturup sol eliyle eski tarihli bir hediye senedi yazdı.', 'Yeni mührü mühürcüden kendisi almıştı. Üstündeki yılı okumayı unuttu.'],
    golge: ['Rıza Efendi sonunda konuştu. Ama önce suçsuz biri zindanda sabahladı, mahalle onu bir daha affetmedi.', 'Sahte senedi 1168 diye yazmış, 1171 tarihli yeni mührü basmıştı.'],
    kacti: ['Gün doğarken bir kayık, fenersiz, akıntıya bırakıldı.', 'Sandıktaki senet yerinde duruyor. Kimse iki tarihi yan yana koymadı.']
  }
},
vapur: {
  tema: 'otuz', op: '45% 72%',
  ad: 'Gece Seferi', donem: '1936', tarih: '6 Aralık 1936, Pazar', yer: '68 numaralı vapur, Boğaz',
  kapak: 'Soğumuş bir kahve, yarım kalmış bir bulmaca.',
  unvan: 'Müfettiş',
  giris: ['Karaköy’den Sarıyer’e giden akşam vapuru Emirgan’a yanaştığında, birinci mevki salonunda bir ölü vardı.', 'Tütün eksperi Nedim Koray kahve fincanının başında oturuyordu. Salon mühürlendi.', 'Dört kişi de o gece bu vapurdaydı. Biri salona hiç girmediğini söylüyor.'],
  suphe: [
    { id: 'halil', ad: 'Halil Erdem', kim: 'İş ortağı', yas: 44, not: 'Nedim ortaklığı bozup hesaptaki açığı açacaktı.' },
    { id: 'muazzez', ad: 'Muazzez Aksoy', kim: 'Sekreteri', yas: 31, not: 'Söz verilen ikramiyeyi alamadı.' },
    { id: 'cemal', ad: 'Cemal Tamer', kim: 'Kamarot ve biletçi', yas: 38, not: 'Vapurda sakladığı kaçak tütün sandığı vardı.' },
    { id: 'ferit', ad: 'Ferit Özkan', kim: 'Rakip tüccar', yas: 49, not: 'Nedim onu sabah İnhisarlar’a bildirecekti.' }
  ],
  delil: [
    { id: 'makbuz', ad: 'İskele makbuzu', nokta: [21, 71], kes: [.21, .71, 5], sayfa: [
      { id: 'makbuz', ad: 'İskele makbuzu', b: [['belge', 'Teslim makbuzu', ['Arnavutköy iskelesi, 6 Aralık 1936, saat 20.34.', 'Gönderen: 14 numaralı tütün deposu.', 'Teslim alan: Nedim Koray.', 'Numune paketi salon penceresinden elden verildi.']], ['not', 'Teslim eden hamalın notu: “Bey kahvesinden bir yudum aldı, fincanı masaya bıraktı, sonra pencereye gelip imzaladı. Karşısındaki koltukta paltolu bir adam oturuyordu.”']] }
    ] },
    { id: 'sise', ad: 'İlaç şişesi ve mektup', nokta: [27, 84], kes: [.29, .84, 4], sayfa: [
      { id: 'sise', ad: 'İlaç şişesi ve mektup', b: [['p', 'Kahverengi cam şişe yarıya kadar boş. Etiketinde “Halil Erdem — uyku damlası” yazıyor.'], ['el', ['Nedim, yarın ortaklığı bozarsan rezil olursun. Sonuna kadar gideriz.', 'H.E.']], ['not', 'İkisi de masanın sol köşesinde duruyor.']] }
    ] },
    { id: 'gazete', ad: 'Katlanmış gazete', nokta: [40, 65.5], kes: [.40, .655, 4.4], sayfa: [
      { id: 'gazete', ad: 'Katlanmış gazete', b: [['p', '6 Aralık 1936 tarihli Akşam Havadisi. Sağ üst köşede “Karaköy İskelesi Bayii” mührü var.'], ['not', 'İç sayfadaki kare bulmaca mor mürekkeple yarım bırakılmış. Sayfanın kenarında taze bir mor leke var. Gazete kahve fincanının hemen sağında.']] }
    ] },
    { id: 'defter', ad: 'Kamarot seyir defteri', nokta: [54.5, 60], kes: [.545, .60, 5.2], sayfa: [
      { id: 'defter', ad: 'Kamarot seyir defteri', b: [['kayit', [['20.00', 'Karaköy kalkış.'], ['20.15', 'Beşiktaş. Yolcu Halil Erdem çıkış fişini verip indi.'], ['20.22', 'Nedim Bey’e ocaktan yeni inen sade kahve verildi.'], ['20.32', 'Kamarot alt güverteye indi.']]], ['not', 'Defterin kapağında “68 numaralı vapur” yazıyor.']] }
    ] },
    { id: 'cetele', ad: 'Bilet zımba çetelesi', nokta: [46.5, 83.5], kes: [.465, .835, 5.4], sayfa: [
      { id: 'cetele', ad: 'Bilet zımba çetelesi', b: [['kayit', [['20.32 – 20.36', 'Arnavutköy iskelesi, 11 bilet.'], ['20.37 – 20.44', 'Güverte geçişleri.'], ['20.45 – 20.47', 'Bebek iskelesi, 7 bilet.']]], ['not', 'Biletçi Cemal Tamer’in çetelesi. Zımba her bileti saatiyle birlikte deler, sonradan doldurulamaz.']] }
    ] },
    { id: 'canta', ad: 'Kilitli deri çanta', nokta: [56.5, 74.5], kes: [.565, .745, 4.4], kilit: { kod: '6814', yazi: 'Çantanın kilidinde dört rakam var. Küçük etikette “Vapur no ve depo no” yazıyor.', ipucu: 'Kamarot defterinin kapağında vapur numarası, iskele makbuzunda depo numarası yazıyor. Önce vapur.' }, sayfa: [
      { id: 'kalem', ad: 'Dolma kalem', b: [['p', 'Çantada “F.Ö.” harfli bir dolma kalem var. Ucu sızdırmış, mürekkebi mor.'], ['not', 'Çanta, Nedim Bey’in karşısındaki koltuğun altına itilmiş.']] },
      { id: 'bilet', ad: 'Bilet', b: [['belge', 'Vapur bileti', ['Karaköy – Sarıyer.', '6 Aralık 1936, saat 20.00 biniş.']]] },
      { id: 'kagit', ad: 'Katlı kâğıt', b: [['el', ['Sahte Samsun tütününü İnhisarlar’a bildirirsen ikimiz de biteriz.']]] }
    ] },
    { id: 'kopya', ad: 'Defter kopyası', nokta: [70.5, 65.5], kes: [.705, .655, 5], sayfa: [
      { id: 'kopya', ad: 'Defter kopyası', b: [['p', 'Nedim Koray’ın mühürlü ihracat defterinin kopyası. Sayfaların arasında damgalı bir vapur bileti duruyor.'], ['belge', 'Vapur bileti', ['Bebek iskelesi.', '6 Aralık 1936, saat 20.47 biniş.']], ['not', 'Arka pencere kenarındaki sehpada bulundu.']] }
    ] },
    { id: 'dosya', ad: 'Polis dosyası', sayfa: [
      { id: 'rapor', ad: 'Doktor raporu', b: [['belge', 'Ölüm raporu', ['Nedim Koray, 52.', 'Sebep: kahvesine karıştırılan yüksek dozda uyku ilacı.', 'Ölüm saati: 20.40 ile 20.45 arası.', 'Salonda boğuşma izi yok. Fincandaki kahve soğumuş.']], ['not', 'Doktorun notu: İlaç kahveye karıştığı andan sonra her yudumda bulunur ve ilk yudumdan birkaç dakika sonra öldürür.']] },
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Halil Erdem', 'Ortaklığı konuşmaya geldim. Tartıştık ama 20.15’te Beşiktaş’ta indim, bir daha dönmedim.', 'Kamarot defteri doğruluyor.'], ['Muazzez Aksoy', 'Evrak almaya gittim, 20.47’de Bebek’ten bindim. Salona girdiğimde masada hareketsiz yatıyordu.', 'Damgalı bileti doğruluyor.'], ['Cemal Tamer', 'Kahvesini 20.22’de verdim. 20.32’den 20.47’ye kadar alt güvertede bilet kestim.', 'Zımba çetelesi doğruluyor.'], ['Ferit Özkan', '20.15’te Beşiktaş’tan bindim. Yol boyu açık güvertedeydim, birinci mevki salonuna hiç girmedim.', 'Hava soğuktu, güverte boştu. Onu gören olmadı.']]]] }
    ] }
  ],
  soru: [
    { gerek: ['makbuz', 'rapor'], s: 'Kahveye ilaç ne zaman kondu?', o: ['20.22’de, kahve verilirken', '20.34’ten sonra', '20.47’den sonra'], d: 1, a: 'Nedim 20.34’te o kahveden bir yudum aldı ve ayaktaydı. İlaç o sırada içinde olsaydı birkaç dakikada ölürdü.' },
    { gerek: ['makbuz', 'cetele'], s: 'Kamarot Cemal neden katil olamaz?', o: ['Kahveyi kendi pişirmedi', '20.32’den 20.47’ye kadar alt güvertedeydi', 'Bebek’te vapurdan indi'], d: 1, a: 'İlaç 20.34’ten sonra konmuş. O saatlerde Cemal’in zımbası alt güvertede bilet deliyor.' },
    { gerek: ['makbuz', 'kalem'], s: '20.34’te Nedim’in karşısında kim oturuyordu?', o: ['Halil Erdem', 'Muazzez Aksoy', 'Ferit Özkan'], d: 2, a: 'Halil 20.15’te indi, Muazzez 20.47’de bindi. O koltuğun altındaki çantada Ferit’in kalemi ve 20.00 Karaköy bileti var.' }
  ],
  ipucu: ['Kurbanın o kahveden en son ne zaman içtiğini bul. Zehrin konduğu saat böyle daralır.', 'Masadaki şişe ve tehdit mektubu dikkat dağıtıyor. Onları bırakan kişi kahve servis edilmeden önce vapurdan inmişti.', 'Ferit salona hiç girmediğini söyledi. Karşı koltuğun altındaki çanta ve gazetedeki mor mürekkep bunun tersini söylüyor.'],
  katil: 'ferit', kanit: ['makbuz', 'kalem', 'bilet', 'gazete'],
  yanan: 'gazete', yananMetin: 'Karakolda kimse bakmıyorken gazete sobaya atıldı. Mor leke kül oldu.',
  yetmez: 'Müddeiumumi kâğıda baktı: “Bu, adamı salonda gösterir, katil yapmaz.” Serbest kaldı.',
  son: {
    temiz: ['Çantadaki mor kalemi gazetedeki lekenin yanına koydun. Ferit’in söyleyecek sözü kalmadı.', 'Beşiktaş’tan değil, 20.00’de Karaköy’den binmişti. Nedim pencerede imza atarken masada yalnız kaldı.', 'Halil’in unuttuğu şişeyi kahveye boşalttı. Emirgan iskelesinde, vapurdan inemeden kelepçelendi.'],
    golge: ['Ferit sonunda konuştu. Ama önce suçsuz biri karakola götürüldü ve adı gazeteye geçti.', 'Çantadaki kalem gazetedeki mor lekeyle aynıydı, 20.00 Karaköy bileti de oradaydı. Salona hiç girmediğini söylemişti.'],
    kacti: ['Vapur Emirgan’a yanaştı, kalabalık iskeleye döküldü. Ferit Özkan aralarındaydı.', 'Ertesi sabah bir yük gemisinin yolcu listesinde uydurma bir isim vardı. Fincan hâlâ masada duruyor.']
  }
},
carsi: {
  tema: 'bugun', op: '45% 68%',
  ad: 'Son Hesap', donem: 'Günümüz', tarih: '17 Aralık 2026, Perşembe', yer: 'Kapalıçarşı, Cebeci Han',
  kapak: 'Çarşı kapandı, bir hesap kapanmadı.',
  unvan: 'Başkomiser',
  giris: ['Kehribar ustası Şevket Tanır, Cebeci Han’ın üst katındaki atölyesinde ölü bulundu. Çarşı 19.00’da kapanmıştı.', 'O akşam dört kişi onunla hesap görmek istedi. Dördünün de sakladığı bir şey var.', 'Polis topladığı ne varsa ustanın çalışma masasına dizdi.'],
  suphe: [
    { id: 'berk', ad: 'Berk Dallı', kim: 'Çırağı', yas: 27, not: 'Şevket kasadaki açığı fark edip onu kovmakla tehdit etti.' },
    { id: 'nurten', ad: 'Nurten Akyol', kim: 'Karşı dükkânın gümüşçüsü', yas: 46, not: 'Şevket onu ayarı düşük gümüş sattığı için denetime bildirecekti.' },
    { id: 'sinan', ad: 'Sinan Yurtseven', kim: 'Eski ortağı', yas: 54, not: 'Ortaklık hesabındaki eksik ödemeler incelemeye gidiyordu.' },
    { id: 'derya', ad: 'Derya Tanır', kim: 'Kızı', yas: 36, not: 'Dükkân satılıp para vakfa bırakılacaktı.' }
  ],
  delil: [
    { id: 'telefon', ad: 'Kurbanın telefonu', nokta: [34, 65.8], kes: [.34, .658, 5], kilit: { kod: '4816', yazi: 'Telefon kilitli. Arkasına küçük bir not yapıştırılmış: “Şifrem alarm şifresiyle aynı.”', ipucu: 'Yazıcının üstünde alarm firmasının yeni çıkmış e-postası duruyor. Yeni şifre orada yazıyor.' }, sayfa: [
      { id: 'mesaj', ad: 'Mesajlar', b: [['kayit', [['18.21', 'Berk: “Parayı pazartesi koyacağım, kimseye söyleme.”'], ['18.33', 'Sinan: “Bu iş burada bitmez Şevket. Pazartesiyi bekleme.”'], ['18.50', 'Derya: “Hâlâ kargodayım baba, sıra çok uzun.”']]], ['not', 'Üçü de 17 Aralık akşamı gelmiş. Şevket hiçbirine cevap yazmamış.']] }
    ] },
    { id: 'dokum', ad: 'Kapı kamerası dökümü', nokta: [78.3, 79], kes: [.783, .79, 4.4], sayfa: [
      { id: 'dokum', ad: 'Kapı kamerası dökümü', b: [['kayit', [['18.20', 'Derya Tanır, Beyazıt Kapısı, çıkış.'], ['18.24', 'Berk Dallı, Beyazıt Kapısı, çıkış.'], ['18.42', 'Sinan Yurtseven, Beyazıt Kapısı, çıkış.'], ['18.44', 'Nuruosmaniye Kapısı, giriş. Deve tüyü palto, sarı atkı. Yüz seçilmiyor.'], ['19.02', 'Nuruosmaniye Kapısı, çıkış. Deve tüyü palto, sarı atkı. Yüz seçilmiyor.']]], ['not', 'Polisin çıkardığı döküm: bu dört kişinin geçişleri ve ölüm saatlerinde kimliği belirlenemeyen girişler. Çıkanlardan hiçbiri bir daha girmemiş.']] }
    ] },
    { id: 'kahve', ad: 'Kahveci kart kaydı', nokta: [36.2, 84.4], kes: [.362, .844, 5], sayfa: [
      { id: 'kahve', ad: 'Kahveci kart kaydı', b: [['kayit', [['18.43', 'Berk Dallı kartıyla ödeme yaptı.'], ['19.08', 'Aynı kartla ikinci ödeme.']]], ['not', 'Beyazıt’taki kahveci. Kasa kamerası Berk’i 18.41 ile 19.19 arasında aynı masada gösteriyor.']] }
    ] },
    { id: 'kargo', ad: 'Kargo makbuzu', nokta: [10.2, 25.8], kes: [.102, .258, 4.6], sayfa: [
      { id: 'kargo', ad: 'Kargo makbuzu', b: [['belge', 'Çemberlitaş şubesi', ['Gönderen: Derya Tanır.', 'Teslim saati: 18.36.']], ['not', 'Görevlinin notu: “Deve tüyü palto ve sarı atkı giymişti. Paketi bırakıp hemen çıktı.” Şubede bekleme kaydı yok.']] }
    ] },
    { id: 'tablet', ad: 'Tablet', nokta: [7, 71], kes: [.071, .71, 5], sayfa: [
      { id: 'tablet', ad: 'Tablet', b: [['p', 'Nurten Akyol’un tableti. Görüntülü görüşme kaydı açık duruyor.'], ['kayit', [['18.18', 'Görüşme başladı.'], ['18.47', 'Nurten kendi dükkânında, ekranda.'], ['18.58', 'Nurten kendi dükkânında, ekranda.'], ['19.12', 'Görüşme bitti.']]], ['not', 'Kayıt hiç kesilmemiş. Nurten görüşme boyunca kadrajdan bir kez bile çıkmıyor.']] }
    ] },
    { id: 'alarm', ad: 'Alarm firmasının e-postası', nokta: [60.2, 43.6], kes: [.602, .436, 4.4], sayfa: [
      { id: 'alarm', ad: 'Alarm firmasının e-postası', b: [['belge', 'Güvenlik firmasından', ['17 Aralık 2026, 16.40', 'Atölye alarmının şifresi bugün değiştirildi.', 'Yeni şifre: 4816', 'Şifreyi kimseyle paylaşmayın.']], ['not', 'Yazıcıdan yeni çıkmış, kâğıt hâlâ tepside.']] }
    ] },
    { id: 'avukat', ad: 'Panodaki e-posta', nokta: [65.5, 25.3], kes: [.655, .253, 4.6], sayfa: [
      { id: 'avukat', ad: 'Panodaki e-posta', b: [['belge', 'Avukatına e-posta', ['17 Aralık 2026, 16.52', 'Pazartesi Sinan’ın faturalarını getireceğim. Nurten’in düşük ayar işini de anlatacağım.', 'Dükkânı satıp parayı vakfa bırakacağım. Derya bunu duyunca çok kızdı.']], ['not', 'Mantar panoya iğneyle tutturulmuş.']] }
    ] },
    { id: 'dosya', ad: 'Polis dosyası', sayfa: [
      { id: 'rapor', ad: 'Olay raporu', b: [['belge', 'Olay raporu', ['Şevket Tanır, 61.', 'Ölüm tek darbe sonucu. Adli tabibe göre 18.45 ile 19.05 arasında.', 'Kapı zorlanmamış. Kasada 15.000 lira açık var.', 'Çarşı 19.00’da kapandı; kapılar, içeride kalan esnaf çıktıktan sonra kilitlendi.']], ['not', 'Gece bekçisi 19.35’te atölyenin kapısını aralık buldu.']] },
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Berk Dallı', '18.18’de tartıştık, beni kovacaktı. 18.24’te Beyazıt Kapısı’ndan çıktım, 19.20’ye kadar kahvedeydim.', 'Kısmen doğrulandı. Kapı kaydı çıkışını gösteriyor, kahvede kaldığı saatler ayrıca bakılmalı.'], ['Nurten Akyol', '18.18’den 19.12’ye kadar dükkânımda bir müşteriyle görüntülü konuştum. Bir daha atölyeye çıkmadım.', 'Kısmen doğrulandı. Görüşmenin başladığı belli, görüşme boyunca nerede olduğu kayıttan bakılmalı.'], ['Sinan Yurtseven', '18.38’de atölyeden çıktım, 18.42’de Beyazıt Kapısı’ndan ayrıldım. Sonra Mahmutpaşa’daki depoma gittim.', 'Kısmen doğrulandı. Kapı kaydı çıkışını gösteriyor, depoya vardığı saat dosyada yok.'], ['Derya Tanır', '18.16’da babamın yanından çıktım. 18.36’da Çemberlitaş kargodaydım, 19.15’e kadar şubeden ayrılmadım.', 'Kısmen doğrulandı. Makbuz teslimi gösteriyor, şubede kaldığı süre makbuzda yazmıyor.']]]] }
    ] }
  ],
  soru: [
    { gerek: ['mesaj', 'rapor'], s: 'Kasadaki 15.000 lirayı kim aldı?', o: ['Sinan Yurtseven', 'Berk Dallı', 'Derya Tanır'], d: 1, a: 'Berk 18.21’de “parayı pazartesi koyacağım” diye yazmış. Kasa açığı ayrı bir iş, cinayetin sebebi değil.' },
    { gerek: ['kahve', 'rapor'], s: 'Berk’in kahvede olduğu saatler ölüm aralığını kapsıyor mu?', o: ['Hayır, 18.43’te ödeyip çıkmış', 'Evet, kasa kamerası onu 18.41 ile 19.19 arasında aynı masada gösteriyor', 'Kart kaydı orada olduğunu göstermez'], d: 1, a: 'İki ödeme ve kasa kamerası birlikte, Berk’i ölüm aralığı boyunca kahvede tutuyor.' },
    { gerek: ['dokum', 'rapor'], s: 'Sinan çarşıdan çıktığında ölüm aralığı başlamış mıydı?', o: ['Evet, çoktan başlamıştı', 'Hayır, o 18.42’de çıktı, aralık 18.45’te başlıyor', 'Sinan o akşam çarşıdan hiç çıkmadı'], d: 1, a: 'Kapı dökümü 18.42 çıkışını gösteriyor ve sonra hiçbir kapıdan girmemiş. Tehdit mesajı onu katil yapmıyor.' }
  ],
  ipucu: ['Bir makbuzdaki saat, o kişinin orada ne kadar kaldığını göstermez. Makbuzun altındaki görevli notunu oku.', 'Kapı dökümünde yüzü seçilmeyen iki satır var. O kişinin kıyafetini öbür delillerdeki kıyafetlerle karşılaştır.', 'Kargo görevlisinin yazdığı deve tüyü palto ve sarı atkı, 18.44’te girip 19.02’de çıkan kişinin de üstünde. Bu saatleri Derya’nın ifadesinin yanına koy.'],
  katil: 'derya', kanit: ['dokum', 'kargo', 'mesaj'],
  yanan: 'avukat', yananMetin: 'Gece atölyeye biri girdi. Panodaki e-posta iğnesiyle birlikte gitmiş.',
  yetmez: 'Savcı kâğıdı geri itti: “Bu bir sebep gösterir, yalanı göstermez.” Serbest kaldı.',
  son: {
    temiz: ['Kapı dökümündeki deve tüyü paltoyu kargo görevlisinin notunun yanına koydun. Derya sustu.', 'Paketi 18.36’da bırakıp hemen çıkmıştı. 18.44’te Nuruosmaniye Kapısı’ndan çarşıya geri girdi, 19.02’de çıktı.', '18.50’de babasına “hâlâ kargodayım” diye yazarken Cebeci Han’ın merdivenindeydi.'],
    golge: ['Derya sonunda konuştu. Ama önce yanlış kişi bir geceyi nezarette geçirdi.', 'Kargo görevlisinin yazdığı palto ve atkı, kapı dökümünde 18.44’te giren kişinin üstündeydi. Şubede hiç beklememişti.'],
    kacti: ['İkinci yanlıştan sonra Derya babasının kartını da aldı ve çarşıdan çıktı.', 'Sabah Cebeci Han’ın kapısı açıldığında ondan geriye sarı bir atkı kalmıştı.']
  }
},
hisar: {
  tema: 'osmanli', op: '48% 74%',
  ad: 'Hisar Gecesi', donem: '1757', tarih: 'Hicrî 1171, kış başı', yer: 'Rumeli Hisarı İskelesi, ahşap konak',
  kapak: 'Yarım içilmiş bir tas şerbet.',
  unvan: 'Naib',
  giris: ['İkindiden beri yağan yağmur sahil yolunu çamur etmişti. Gece bekçisi Hasan, iskelenin üstündeki konakta kereste tüccarı Hüseyin Efendi’yi masasında ölü buldu.', 'Masadaki gümüş sürahide ve yarım tasta zehir var.', 'O akşam dördünün de onunla görülecek bir hesabı vardı.'],
  suphe: [
    { id: 'selim', ad: 'Selim Çelebi', kim: 'Kâtibi', yas: 29, not: 'Kereste defterinde dört yüz kuruş açık çıktı.' },
    { id: 'emine', ad: 'Emine Hanım', kim: 'Kız kardeşi', yas: 47, not: 'Ortak konağı abisi tek başına vakfediyor.' },
    { id: 'murtaza', ad: 'Murtaza Ağa', kim: 'Tekne reisi', yas: 52, not: 'Yükü çürük sayıldı, parası kesildi.' },
    { id: 'ismail', ad: 'İsmail Efendi', kim: 'Vakıf mütevellisi', yas: 44, not: 'Hüseyin Efendi’nin kefili.' }
  ],
  delil: [
    { id: 'mektup', ad: 'Mühürsüz mektup', nokta: [24, 65.8], kes: [.215, .655, 4.6], sayfa: [
      { id: 'mektup', ad: 'Mühürsüz mektup', b: [['el', ['Selim, son iki ayın kereste defterinde dört yüz kuruş açık çıktı.', 'Akşam gelip hesabını temizlemezsen yarın sabah kadıya dilekçe veririm.', 'Defteri de kilitleyip sakladım.', 'Hüseyin']], ['not', 'Mühürlenmemiş. Masanın sol üst köşesinde duruyor.']] }
    ] },
    { id: 'iskele', ad: 'İskele defteri', nokta: [27, 82], kes: [.26, .82, 4.2], sayfa: [
      { id: 'iskele', ad: 'İskele defteri', b: [['kayit', [['1.50', 'Selim Çelebi kayıkla Anadolu Hisarı’na geçti.'], ['2.10', 'Murtaza Ağa kereste teknesini bağladı.'], ['2.40', 'Bebek’ten gelen kayıktan yüzünü şalla örten bir yolcu indi, parasını verip yokuşa çıktı.'], ['3.45', 'Selim Çelebi karşıdan döndü.']]], ['not', 'İskele kâhyası her geçişi, hisarın muvakkithanesinden duyduğu saate göre yazar.']] }
    ] },
    { id: 'tanik1', ad: 'Bekçi ve komşu kâğıdı', nokta: [44.5, 70], kes: [.44, .705, 4], sayfa: [
      { id: 'tanik1', ad: 'Bekçi ve komşu kâğıdı', b: [['ifade', [['Ayşe Hatun, komşu', 'Emine Hanım 2.15’te evine girdi. 3.40’a kadar aynı odada hasta torununa baktık.', ''], ['Gece bekçisi Hasan', 'Murtaza Ağa 2.10 ile 2.25 arası teknedeydi. 2.25’ten 2.35’e kadar Hüseyin Efendi’yle kapı eşiğinde tartıştı, içeri girmedi. Sonra 3.30’a kadar fener ışığında teknesindeydi.', '']]], ['not', 'İki mühürlü kâğıt, masanın üst ortasında.']] }
    ] },
    { id: 'tanik2', ad: 'İmam ve kahveci kâğıdı', nokta: [63, 67.5], kes: [.63, .68, 4.4], sayfa: [
      { id: 'tanik2', ad: 'İmam ve kahveci kâğıdı', b: [['ifade', [['Kahveci Lütfi, Anadolu Hisarı', 'Selim Çelebi 2.10’da kahveye geldi, 3.30’a kadar gözümün önünden ayrılmadı.', ''], ['İmam Veli Efendi, Hisar Camii', 'İsmail Efendi 2.55’te camiye geldi, 3.30’a kadar oturduk. Yağmur yolu batak etmişti ama çizmeleri tertemizdi, şaştım kaldım.', '']]]] }
    ] },
    { id: 'makbuz', ad: 'Kereste sayım makbuzu', nokta: [55.5, 83.5], kes: [.55, .835, 4.6], sayfa: [
      { id: 'makbuz', ad: 'Kereste sayım makbuzu', b: [['belge', 'Murtaza Ağa teknesi sayımı', ['Altmış çam direği geldi, on sekizi çürük çıktı.', 'Kırk iki sağlam direk teslim alındı.', 'Yük, hisarın üç büyük kulesinin karşısındaki iskeleye istiflendi.', 'Çürük malın bedeli alacaktan düşüldü.']], ['muhur', 'Hüseyin', '1171']] }
    ] },
    { id: 'pusula', ad: 'Akşam pusulası', nokta: [69.5, 84.5], kes: [.715, .83, 4.2], sayfa: [
      { id: 'pusula', ad: 'Akşam pusulası', b: [['p', 'Gümüş şerbet sürahisinin yanında küçük bir kâğıt. Yanında yarısı içilmiş bir tas duruyor.'], ['el', ['Saat 2.15: Emine gittikten sonra getirdiği tarçın şerbetinden bir tas içtim, iyi geldi.', 'Sandık şifresini unutmamak için: hisarın büyük kule sayısı, ardından bugünkü sağlam çam direği adedi.']]] }
    ] },
    { id: 'sandik', ad: 'Kilitli ceviz sandık', nokta: [85, 65], kes: [.865, .655, 4.4], kilit: { kod: '342', yazi: 'Sandığın pirinç kilidinde üç halka var, her birinde rakamlar. Acem işi.', ipucu: 'Şerbet sürahisinin yanındaki pusula kuralı söylüyor. Sayıların ikisi de kereste sayım makbuzunda yazıyor.' }, sayfa: [
      { id: 'senet', ad: 'Mühürlü senet', b: [['belge', 'Borç senedi', ['İsmail Efendi, mütevellisi olduğu vakıf kasasından sekiz yüz kuruş çekip kereste işine yatırmış, vadesinde ödeyememiştir.', 'Yarın sabah parayı tamamlamazsa durum vakıf müfettişine bildirilecektir.']], ['muhur', 'Hüseyin', '1171']] }
    ] },
    { id: 'dosya', ad: 'Naib kaydı', sayfa: [
      { id: 'rapor', ad: 'Olay raporu', b: [['belge', 'Olay raporu', ['Hüseyin Efendi, kereste tüccarı, 58.', 'Ölüm saati 3.00 ile 3.25 arası.', 'Sürahideki ve tastaki şerbete çabuk tesir eden bir zehir katılmış; içildikten en geç çeyrek saat sonra öldürür.', 'Evde zorlama ya da hırsızlık izi yok.']], ['not', 'Saatler ezanîdir: akşam ezanı 12.00 sayılır, saat 1 ezandan bir saat sonrasıdır.']] },
      { id: 'ifade', ad: 'İfadeler', b: [['ifade', [['Selim Çelebi', '1.15’te defter için geldim, tartıştık. 1.45’te çıkıp 1.50’de kayıkla karşıya geçtim, 3.45’te döndüm.', 'Kısmen doğrulandı. İskele defterinde geçişi yazılı, odadaki tartışmanın içeriği doğrulanmadı.'], ['Emine Hanım', '2.00’de abime sıcak tarçın şerbeti götürdüm. Biraz konuşup 2.10’da çıktım, evime dönüp bir daha çıkmadım.', 'Kısmen doğrulandı. Şerbeti götürdüğü biliniyor, konuşmanın içeriği doğrulanmadı.'], ['Murtaza Ağa', '2.25’te alacağım için kapıya geldim, içeri girmeden konuştuk. 2.35’te tekneme indim, sabaha kadar orada kaldım.', 'Kısmen doğrulandı. Teknesinin iskelede olduğu yazılı, kapıdaki tartışmanın sebebi doğrulanmadı.'], ['İsmail Efendi', '2.15’te Bebek’ten yaya çıktım, çamurlu yoldan yürüdüm, 2.55’te camiye vardım. Hüseyin’e hiç uğramadım.', 'Kısmen doğrulandı. Camiye vardığı saat biliniyor, Bebek’ten hangi yolla geldiği doğrulanmadı.']]]] }
    ] }
  ],
  soru: [
    { gerek: ['rapor', 'pusula', 'tanik1'], s: 'Şerbete zehir ne zaman kondu?', o: ['2.00’de, şerbet eve getirilirken', '2.15’ten sonra', '3.25’ten sonra'], d: 1, a: 'Hüseyin Efendi 2.15’te o şerbetten bir tas içti ve 2.35’te hâlâ kapıda tartışıyordu. Çeyrek saatte öldüren zehir o sırada sürahide olamaz.' },
    { gerek: ['iskele', 'tanik2'], s: 'Zehrin konduğu saatlerde Selim Çelebi neredeydi?', o: ['İskelede kayık bekliyordu', 'Konağın bahçesinde', 'Karşı yakada, Anadolu Hisarı’ndaki kahvede'], d: 2, a: 'İskele defteri 1.50’de karşıya geçip 3.45’te döndüğünü yazıyor, kahveci de 2.10 ile 3.30 arası hiç ayrılmadığını söylüyor.' },
    { gerek: ['tanik1'], s: 'Murtaza Ağa’nın odaya girmediğini kim görmüş?', o: ['Gece bekçisi Hasan', 'İmam Veli Efendi', 'Komşu Ayşe Hatun'], d: 0, a: 'Bekçi, tartışmanın kapı eşiğinde geçtiğini ve Murtaza’nın sonra 3.30’a kadar teknesinde kaldığını yazmış.' }
  ],
  ipucu: ['Zehrin ne kadar çabuk öldürdüğüne ve kurbanın şerbetten en son ne zaman içtiğine bak. Şerbeti getirenle zehri koyan aynı kişi olmayabilir.', 'İskele defterindeki 2.40 kaydıyla imamın çamurlu yol ve temiz çizme sözünü yan yana oku.', 'İsmail Efendi Bebek’ten çamurda yürüdüğünü söyledi ama çizmeleri tertemizdi. 2.40’ta kayıkla indi ve camiye gitmeden önce konağa uğrayacak vakti vardı.'],
  katil: 'ismail', kanit: ['iskele', 'tanik2', 'senet'],
  yanan: 'senet', yananMetin: 'Konaktaki kargaşada sandıktan çıkan mühürlü senet mangala atıldı. Sandık açılıyor ama içi boş.',
  yetmez: 'Naib kâğıdı geri itti: “Bu, adamın yalanını göstermez.” Serbest kaldı.',
  son: {
    temiz: ['İskele defterindeki 2.40 kaydını imamın temiz çizme tanıklığının yanına koydun. İsmail Efendi’nin yalanı ortaya çıktı.', 'Bebek’ten çamurlu yolda yürümemişti; kayıkla gelip yüzünü şalla örtmüştü. Vakıf kasasından çektiği sekiz yüz kuruş sabah müfettişe bildirilecekti.', 'Hüseyin Efendi arkasını döndüğü an zehri sürahiye boşalttı, sonra camiye yürüdü.'],
    golge: ['İsmail Efendi sonunda konuştu. Ama önce suçsuz biri bir geceyi hapiste geçirdi.', 'İskele defterinde 2.40’ta inen şallı yolcu oydu. Çamurlu yolda yürüdüğünü söylemişti, çizmeleri tertemizdi.'],
    kacti: ['İkinci yanlıştan sonra İsmail Efendi arka sokaktan iskeleye indi, karanlıkta bir kayığa atladı.', 'Sabah konakta yarım kalmış bir tas şerbet ve cevapsız sorular kaldı.']
  }
}
};

window.GUNLUK = [
  { d: 'bugun', ad: 'Duran Asansör', m: 'Bir rezidansın onuncu katında, saat iki sularında bir kasa boşaltıldı.', f: ['13.50 ile 14.30 arasında binada elektrik yoktu. Jeneratör de bozuktu.'], s: [['Can', 'İkiyi on geçe asansörle onuncu kata çıktım, kimseyi görmedim.'], ['Elif', 'Merdivenden iniyordum, telefonumun ışığıyla.'], ['Mert', 'Balkondaydım. Işıklar gelince saate baktım, iki buçuktu.']], k: 0, a: 'Elektrik yokken asansör çalışmaz.' },
  { d: 'otuz', ad: 'Ankara Telgrafı', m: 'Sirkeci’de bir otelde, sabah 10.40’ta bir kuyumcunun çantası çalındı.', f: ['Ankara treni İstanbul’a bütün gece yol alarak gelir.', 'Otel defteri: Cemil Bey sabah 10.30’da giriş yapmış.'], s: [['Cemil', 'Bu sabah 9.15’te Ankara’dan kendi elimle telgraf çektim.'], ['Handan', 'Dokuzdan on bire kadar berberdeydim, fişim burada.'], ['Rauf', 'On bire kadar salonda on iki masaya servis yaptım.']], k: 0, a: '9.15’te Ankara’da olan biri 10.30’da Sirkeci’de olamaz. Telgrafı başkasına çektirmiş.' },
  { d: 'osmanli', ad: 'Çarşıda Gece', m: 'Kapalıçarşı’da bir kuyumcu dolabı gece soyuldu. Kapılar zorlanmamış.', f: ['Çarşı akşam ezanında kapanır, sabah açılır.', 'Bekçiler sabah ilk Hasan’ın girdiğini görmüş.'], s: [['Hasan', 'Akşamdan önce çıktım, gece handa kaldım.'], ['Davut', 'Sabah kapı açılınca ilk ben girdim, dolabı soyulmuş buldum.'], ['İdris', 'Üç bekçi bütün gece kapıda beraberdik.']], k: 1, a: 'Davut’u girerken gören yok, çünkü hiç çıkmamıştı. Geceyi çarşının içinde geçirdi.' },
  { d: 'bugun', ad: 'Kuru Asfalt', m: 'Gece onda otoparktan bir motosiklet çalındı, bir arabayla götürüldü.', f: ['Yağmur 21.00’de başladı, sabaha kadar sürdü.', 'Sabah bakıldı: Seda ile Barış’ın arabalarının altı kuru, Onur’unki ıslak.'], s: [['Seda', 'Yedide park ettim, bir daha inmedim.'], ['Onur', 'Sekiz buçukta park ettim, sabaha kadar dokunmadım.'], ['Barış', 'Altıda bıraktım, akşam metroyla çıktım.']], k: 1, a: 'Onur yağmurdan önce park etseydi arabasının altı kuru kalırdı.' },
  { d: 'otuz', ad: 'Lodos', m: 'Karaköy’de bir depoda, akşam sekizde kasa kırıldı.', f: ['Akşam gazetesi: “Lodos yüzünden bugün hiçbir vapur kalkmadı.”'], s: [['Melahat', 'Beyoğlu’nda provadaydım, bütün kumpanya gördü.'], ['Ziya', 'Tramvay deposundaydım, kartımı bekçi bastı.'], ['Nevzat', 'Sekizde Kadıköy vapurundan yeni iniyordum.']], k: 2, a: 'O gün vapur kalkmadı. Nevzat zaten Karaköy’deydi.' },
  { d: 'osmanli', ad: 'Öğle Kahvesi', m: 'Tahtakale’de bir baharatçının kesesi öğle vakti çalındı.', f: ['Ramazanın onuncu günü. Kahvehaneler iftara kadar kapalı.'], s: [['İlyas', 'Camideydim, hoca yanımdaydı.'], ['Osman', 'Kahvehanede oturup kahvemi içtim, sonra çıktım.'], ['Tahir', 'Fırında iftar için hamur yoğuruyordum, ustam gördü.']], k: 1, a: 'O saatte açık kahvehane yoktu.' },
  { d: 'bugun', ad: 'Salı Günü', m: 'Sultanahmet’te bir antikacı salı öğlen soyuldu.', f: ['Topkapı Sarayı salı günleri kapalıdır.'], s: [['Aslı', 'Yerebatan’daydım, biletim burada.'], ['Kaan', 'Gülhane’de koşuyordum, saatim kaydetti.'], ['Levent', 'O saatte Topkapı Sarayı’nda Harem’i geziyordum.']], k: 2, a: 'Saray salı günü kapalı. Levent başka bir yerdeydi.' },
  { d: 'osmanli', ad: 'Fenersiz Yolcu', m: 'Bir konaktan gece gümüş bir ibrik çalındı. Kapının önünde taze mum damlaları var.', f: ['Gece fenersiz gezmek yasak.', 'Bekçi: “Sokaktan geçen herkesi durdurdum, bir tane bile fenersiz görmedim.”'], s: [['Kasım', 'Fenerim kırık, bütün gece evde oturdum.'], ['Halil', 'Fenerimle geçtim, bekçiye selam verdim.'], ['Recep', 'Sokağa çıktım ama fenerim yoktu. Konağın önünden geçmedim.']], k: 2, a: 'Recep fenersiz çıksaydı bekçi onu durdururdu. Feneri vardı, mumu da konağın kapısına damladı.' },
  { d: 'otuz', ad: 'Yeni Harfler', m: 'Ölen bir tüccarın 1926 tarihli vasiyeti ortaya çıktı. Biri onu sahte yazmış.', f: ['Vasiyet bugünkü Latin harfleriyle yazılmış.', 'Yeni harfler 1928’de kabul edildi.'], s: [['Şefik', 'Amcam bunu 1926’da gözümün önünde yazdı.'], ['Nimet', 'Böyle bir vasiyetten hiç haberim yoktu.'], ['Hikmet', 'Ben noterim, bana o yıl hiçbir kâğıt getirilmedi.']], k: 0, a: '1926’da kimse vasiyetini yeni harflerle yazmazdı. Şefik onu gözüyle gördüğünü söyledi.' },
  { d: 'bugun', ad: 'Saat Farkı', m: 'İstanbul’da bir ofisin kasası akşam tam sekizde açıldı.', f: ['Aylardan aralık. Londra, İstanbul’dan üç saat geride.'], s: [['Selma', 'Sinemadaydım, film dokuzda bitti, biletim burada.'], ['Kemal', 'İstanbul’da sekizken Londra’daydım. Orada da sekizdi, sekiz haberlerini izliyordum.'], ['Tolga', 'Spor salonundaydım, turnike kaydı var.']], k: 1, a: 'İstanbul’da saat sekizken Londra’da beştir. Kemal Londra’ya hiç gitmedi.' },
  { d: 'osmanli', ad: 'Kardaki İz', m: 'Bir evden gece bir kese altın çalındı.', f: ['Kar akşam ezanında dindi.', 'Kapının önünde tek sıra ayak izi var: evden dışarıya doğru.'], s: [['Cafer', 'Akşamdan beri içerideydim, sabaha kadar çıkmadım.'], ['Nefise', 'Kar dinmeden komşuya gittim, orada kaldım.'], ['Bekir', 'Gece yarısı kapıya geldim, çaldım, açan olmadı.']], k: 2, a: 'Bekir kapıya gelseydi karda gelen izi de olurdu. Tek iz dışarıya doğru, çünkü o içerideydi.' },
  { d: 'otuz', ad: 'Çalan Plak', m: 'Bir davette, dokuz ile dokuz buçuk arasında inci kolye kayboldu.', f: ['Taş plağın bir yüzü üç dört dakikada biter.'], s: [['Perihan', 'Üst kattaki odamdaydım, hizmetçi yanımdaydı.'], ['Vedat', 'Plağı koyup koltukta uyumuşum. Yarım saat sonra uyandım, hâlâ çalıyordu.'], ['Suat', 'Bahçede şoförle konuşuyordum.']], k: 1, a: 'Plak dört dakikada biterdi. Yarım saat çalması için birinin başında durması gerekir.' },
  { d: 'bugun', ad: 'Gün Batımı', m: 'Karaköy’de bir galeriden, güneş batarken küçük bir tablo çalındı.', f: ['Üsküdar, Karaköy’ün doğusundadır.'], s: [['Defne', 'Vapurdaydım, kartımı bastım.'], ['Arda', 'Karaköy sahilindeydim. Güneşin Üsküdar’ın arkasından batışını izledim.'], ['Cem', 'Dükkânımdaydım, kameram kaydetti.']], k: 1, a: 'Güneş batıdan batar. Karaköy’den bakınca Üsküdar’ın arkasından ancak doğar.' },
  { d: 'osmanli', ad: 'Temmuz Lalesi', m: 'Bir konağın ambarından geceleyin nadir lale soğanları çalındı.', f: ['Aylardan temmuz.', 'Lale baharda açar, yazın toprağın üstünde çiçeği kalmaz.'], s: [['Şakir', 'Bahçeden geçtim, açmış lalelere baktım, ambara hiç yaklaşmadım.'], ['Mehmed', 'Soğanları haziranda ben çıkardım, ambara ben koydum.'], ['Safiye', 'Hastaydım, ebe bütün gece yanımdaydı.']], k: 0, a: 'Temmuzda açmış lale olmaz. Şakir laleleri çiçekken değil, ambarda soğanken gördü.' }
];
