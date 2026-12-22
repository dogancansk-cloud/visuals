# İstanbul 1453: yerler, adlar ve bilgi kartları. x doğu, z güney (metre; v2 haritasıyla aynı köken).
# t: model türü · r: eksen açısı (derece; apsis / ön yüz yönü, doğudan güneye) · ko: çevresinde ev dikilmeyen yarıçap
# s: 0 = her iki görünüm, 1 = yalnız kuşatma, 2 = yalnız kuşatma öncesi · lv: etiket düzeyi (0 hep, 1 orta, 2 yakın) · q: doğrulanmadı
from geo1453 import ll
P = []
def yer(id, t, xz, ad, bugun='', kart='', r=28, ko=45, s=0, lv=1, q=0, **p):
    P.append(dict(id=id, t=t, x=round(xz[0], 1), z=round(xz[1], 1), r=r, ko=ko, ad=ad, bugun=bugun, kart=kart, s=s, lv=lv, q=q, p=p))

# ---------- Ayasofya ve çevresi ----------
yer('ayasofya', 'ayasofya', (82, 1655), 'Hagia Sophia (Büyük Kilise)', 'Ayasofya', r=33, ko=95, lv=0,
    kart='537’de açılan patriklik kilisesi; 1453’te hâlâ Ortodoks dünyasının en büyük kilisesi. Minare yok: dört minare fetihten sonra eklendi. Dıştaki iri payandaların doğudakileri 1317’de II. Andronikos döneminde yapıldı. 1452 Aralık’ında burada Latin kilisesiyle birlik ayini yapıldığı için halkın bir bölümü kiliseye gitmeyi bırakmıştı. 28 Mayıs gecesi son ayin burada yapıldı.')
yer('irini', 'kilise', (179, 1526), 'Hagia Eirene', 'Aya İrini', r=33, ko=50, w=32, d=58, h=17, dome=7.6, plan='bazilika', lv=1,
    kart='Ayasofya’dan önceki patriklik kilisesi; bugünkü yapı 532 sonrası Iustinianos dönemi, 740 depreminden sonra onarıldı. 1453’te Topkapı Sarayı henüz yok; kilise Akropolis yamacında, Ayasofya ile aynı avlu düzeninin parçası olarak duruyor.')
yer('augustaion', 'sutun', (22, 1748), 'Iustinianos Sütunu · Augustaion', 'Ayasofya Meydanı', ko=22, h=35, kind='atli', lv=1,
    kart='Ayasofya’nın güneybatısındaki tören meydanı Augustaion’da, tepesinde Iustinianos’un tunç atlı heykeli bulunan sütun. 1453’te ayaktaydı; heykel fetihten sonra indirildi, sütun 16. yüzyıl başında kaldırıldı.')
yer('milion', 'sutun', (-92, 1714), 'Milion', 'Milyon Taşı', ko=14, h=9, kind='milion', lv=2,
    kart='İmparatorluğun bütün yollarının uzaklıklarının ölçüldüğü başlangıç anıtı; dört ayak üstünde kubbeli bir tak. Ana cadde Mese buradan batıya uzanır. Bugün yalnız bir parçası duruyor.')
yer('khalkoprateia', 'kilise', (-126, 1603), 'Theotokos Khalkoprateia', 'Acem Ağa Mescidi kalıntısı', ko=30, w=20, d=36, h=11, dome=0, plan='bazilika', ruin=0.4, lv=2, q=1,
    kart='Bakırcılar çarşısındaki 5. yüzyıl Meryem kilisesi. Latin işgalinden sonra bakımsız kaldı; 1453’teki durumu kesin değil, burada yarı harap gösterildi.')
yer('hipodrom', 'hipodrom', (-320, 1978), 'Hippodromos', 'Sultanahmet Meydanı (Atmeydanı)', r=-55, ko=250, lv=0,
    kart='Araba yarışlarının ve tören alaylarının yapıldığı alan. 1204 Latin yağmasından sonra onarılmadı; 1453’te oturma sıraları büyük ölçüde yıkık, güney ucundaki kavisli Sphendone ve üstündeki sütun dizisi ayaktaydı. Ortadaki üç anıt yerinde: Mısır dikilitaşı, Yılanlı Sütun (üç yılan başı henüz kırılmamış) ve tunç kaplamaları 1204’te sökülmüş Örme Sütun.')
yer('buyuksaray', 'saray', (-70, 2060), 'Büyük Saray kalıntıları', 'Sultanahmet – Cankurtaran', r=-55, ko=10, kind='buyuk', lv=1,
    kart='Hippodrom ile deniz arasındaki eski imparatorluk sarayı. İmparatorlar 12. yüzyıldan beri Blakhernai’da oturuyordu; 1453’te burası çatısı çökmüş salonlar, teraslar ve aralarına kurulmuş birkaç kilise ve evden ibaretti. Yapıların tek tek yeri temsilîdir.')
yer('nea', 'kilise', (120, 2085), 'Nea Ekklesia', '(yok)', ko=35, w=26, d=30, h=12, dome=4.2, plan='bes', lv=2, q=1,
    kart='I. Basileios’un 880’de yaptırdığı beş kubbeli “Yeni Kilise”. 1453’te ayaktaydı; Osmanlı döneminde barut deposu olarak kullanıldı ve 1490’da yıldırım düşmesiyle yok oldu. Yeri yaklaşık olarak biliniyor.')
yer('bukoleon', 'saray', (-239, 2331), 'Bukoleon Sarayı', 'Bukoleon Sarayı kalıntıları', r=95, ko=40, kind='bukoleon', lv=1,
    kart='Büyük Saray’ın deniz kıyısındaki bölümü; deniz surunun üstünde mermer çerçeveli balkonlar ve kendi küçük limanı vardı. 1453’te terk edilmiş ve harap hâldeydi. Kuşatmada bu kıyı kesimini Katalan konsolosu Pere Julià’nın adamları tuttu.')
yer('sergios', 'kilise', (-570, 2295), 'Aziz Sergios ve Bakkhos', 'Küçük Ayasofya Camii', r=20, ko=40, w=30, d=34, h=13, dome=8, plan='sekiz', lv=1,
    kart='Iustinianos’un 530’larda yaptırdığı sekizgen çekirdekli kilise; 1453’te bir manastırın kilisesiydi. Deniz surunun hemen içinde durur. 16. yüzyıl başında camiye çevrildi.')
yer('hodegon', 'manastir', (420, 1791), 'Hodegon Manastırı', '(Gülhane, kalıntı)', ko=40, w=16, d=20, h=9, dome=3.6, lv=2,
    kart='Şehrin koruyucusu sayılan Meryem Hodegetria ikonasının manastırı. Kuşatma sırasında ikona surlara yakın olsun diye Khora Manastırı’na taşındı; şehir düşünce orada parçalandı.')
yer('mangana', 'manastir', (588, 1493), 'Mangana’daki Aziz Georgios', '(Topkapı Sarayı alt bahçeleri, kalıntı)', ko=50, w=24, d=28, h=13, dome=5, lv=2,
    kart='IX. Konstantinos Monomakhos’un 11. yüzyılda kurduğu büyük manastır; Akropolis’in doğu yamacında, deniz surunun içinde. 1453’te faaldi; Topkapı Sarayı yapılırken ortadan kalktı.')
yer('akropolis', 'alan', (400, 1180), 'AKROPOLİS', 'Topkapı Sarayı’nın yeri', lv=1,
    kart='Eski Byzantion’un tepesi. 1453’te Topkapı Sarayı yok (yapımı 1460’larda başladı): tepede birkaç kilise ve manastır, zeytinlik ve bahçeler vardı.')
yer('gotlar', 'sutun', (538, 962), 'Gotlar Sütunu', 'Gotlar Sütunu (Gülhane Parkı)', ko=10, h=18.5, kind='duz', lv=2,
    kart='Roma döneminden kalma, tek parça Prokonnesos mermerinden zafer sütunu; şehrin ayakta kalan en eski anıtlarından.')
yer('eugenios', 'kule', (-84, 812), 'Eugenios Kulesi (zincirin güney ucu)', 'Sirkeci', ko=12, kind='eugenios', lv=1, q=1,
    kart='Haliç’in ağzını kapatan zincirin şehir tarafındaki ucunun bağlandığı kule (Kentenarion). Yeri Sirkeci kıyısında, yaklaşık.')
yer('neorion', 'etiket', (-420, 800), 'Neorion Limanı', 'Eminönü – Bahçekapı', lv=1,
    kart='Haliç kıyısındaki eski liman ve tersane. Çevresi Latin tüccar mahalleleriydi: Venedikliler, daha önce Cenevizliler, Pisalılar ve Amalfililer. 1453’te şehrin en kalabalık, en canlı kesimi bu kıyı şeridiydi.')
yer('perama', 'alan', (-900, 640), 'VENEDİK MAHALLESİ', 'Tahtakale – Eminönü', lv=1,
    kart='Perama iskelesi çevresindeki Venedik mahallesi: depolar, kiliseler, iskeleler. Venedik balyosu Girolamo Minotto kuşatmada Blakhernai surlarının savunmasını üstlendi; şehir düşünce idam edildi.')

# ---------- Mese boyunca ----------
yer('konstantin', 'sutun', (-648, 1653), 'Konstantinos Sütunu · Forum', 'Çemberlitaş', ko=40, h=35, kind='porfir', lv=0,
    kart='I. Konstantinos’un 330’da şehrin kuruluşu için diktirdiği porfir sütun; oval forumun ortasında. Tepesindeki heykel 1106 fırtınasında düştü, I. Manuel yerine bir haç koydurdu. 1453’te tepesinde haç vardı.')
yer('tauri', 'sutun', (-1185, 1472), 'Theodosios Sütunu · Forum Tauri', 'Beyazıt Meydanı', ko=40, h=38, kind='sarmal', lv=1,
    kart='Şehrin en büyük meydanı Theodosios Forumu ve sarmal kabartmalı zafer sütunu. Sütun 1453’te ayaktaydı; 1500 dolaylarında II. Bayezid Hamamı yapılırken yıkıldı, parçaları hamamın temelinde görülür.')
yer('myrelaion', 'kilise', (-1966, 1651), 'Myrelaion', 'Bodrum (Mesih Paşa) Camii', ko=30, w=12, d=16, h=10, dome=2.6, plan='cross', lv=2,
    kart='I. Romanos Lekapenos’un 920’lerde, dev bir rotonda kalıntısının üstüne yaptırdığı saray kilisesi; dört sütunlu haç planın erken örneği.')
yer('arkadios', 'sutun', (-3020, 1743), 'Arkadios Sütunu · Kserolophos', 'Avrat Taşı (Cerrahpaşa)', ko=30, h=40, kind='sarmal', lv=1,
    kart='7. tepedeki Arkadios Forumu’nun sarmal kabartmalı sütunu; 1453’te tam boyuyla ayaktaydı ve denizden görülürdü. 1715’te yıkılma tehlikesi yüzünden indirildi, bugün yalnız kaidesi var.')
yer('markianos', 'sutun', (-2420, 890), 'Markianos Sütunu', 'Kıztaşı', ko=14, h=17, kind='duz', lv=2,
    kart='450’lerde İmparator Markianos için dikilen granit sütun; kaidesindeki Nike kabartmaları yüzünden sonradan Kıztaşı adını aldı.')
yer('valens', 'kemer', (-2355, 677), 'Valens Su Kemeri', 'Bozdoğan Kemeri', ko=0, x2=-1511, z2=1047, h=26, lv=0,
    kart='4. yüzyılda tamamlanan su yolunun, 3. ve 4. tepeler arasındaki vadiyi aşan bölümü; yaklaşık 920 m. 1453’te ayaktaydı ama su taşıdığı kuşkulu; II. Mehmed fetihten sonra onartıp yeniden kullanıma soktu.')
yer('polieuktos', 'kilise', (-2188, 1025), 'Aziz Polyeuktos kalıntısı', 'Saraçhane Arkeoloji Parkı', ko=40, w=50, d=56, h=7, dome=0, plan='bazilika', ruin=0.85, lv=2,
    kart='Anicia Iuliana’nın 520’lerde yaptırdığı, Ayasofya’dan önce şehrin en büyük kilisesi. 11. yüzyıldan sonra terk edildi; mermerleri Latinlerce söküldü (bir bölümü Venedik’te). 1453’te yıkıntıydı.')
yer('kyriotissa', 'kilise', (-1587, 1156), 'Theotokos Kyriotissa', 'Kalenderhane Camii', r=30, ko=30, w=22, d=26, h=13, dome=4, plan='cross', lv=2,
    kart='Su kemerinin doğu ucuna yaslanan 12. yüzyıl sonu kilisesi. Latin döneminde Fransiskenler kullandı; içinde Aziz Francesco’nun bilinen en eski fresk döngülerinden biri bulundu.')
yer('vefa', 'kilise', (-1633, 779), 'Vefa’daki kilise (Aziz Theodoros?)', 'Vefa Kilise Camii', ko=24, w=13, d=18, h=10, dome=2.4, plan='cross', lv=2, q=1,
    kart='11.–12. yüzyıl haç planlı kilise; hangi azize adandığı kesin değil.')

# ---------- orta ve kuzey tepeler ----------
yer('apostoloi', 'kilise', (-2456, 415), 'Havariyyun (Hagioi Apostoloi)', 'Fatih Camii’nin yeri', r=25, ko=80, w=56, d=70, h=17, dome=8, plan='hac5', ruin=0.12, lv=0,
    kart='İmparatorların gömüldüğü haç planlı, beş kubbeli kilise; Venedik’teki San Marco’nun örneği. 1453’te bakımsız ama ayaktaydı. Fetihten sonra Patrik Gennadios’a patriklik olarak verildi; kısa süre sonra bırakıldı, 1460’larda yıkılıp yerine Fatih Camii yapıldı. Kuşatmada yedek kuvvet buradaydı.')
yer('pantokrator', 'kilise', (-1835, 421), 'Pantokrator Manastırı', 'Zeyrek Camii', r=25, ko=55, w=50, d=30, h=14, dome=4.2, plan='uclu', lv=0,
    kart='II. Ioannes Komnenos ve İmparatoriçe Eirene’nin 1118–1136’da yaptırdığı, yan yana üç kiliseden oluşan manastır; Komnenos ve Palaiologos imparatorlarının mezar yeri. Birliğe karşı çıkan keşiş Gennadios kuşatmadan önce burada yaşıyordu.')
yer('pantepoptes', 'kilise', (-2040, 216), 'Pantepoptes Manastırı (?)', 'Eski İmaret Camii', ko=26, w=14, d=20, h=11, dome=2.6, plan='cross', lv=2, q=1,
    kart='Haliç’e bakan yamaçtaki 11. yüzyıl sonu kilisesi; geleneksel olarak Anna Dalassena’nın Pantepoptes Manastırı sayılır, bu özdeşleştirme tartışmalıdır.')
yer('lips', 'kilise', (-2958, 962), 'Lips Manastırı', 'Fenari İsa Camii', ko=34, w=30, d=26, h=12, dome=3, plan='uclu', lv=2,
    kart='Lykos vadisinde, 907 tarihli kuzey kilise ile İmparatoriçe Theodora’nın 13. yüzyıl sonunda eklettiği güney kiliseden oluşan manastır; Palaiologos ailesinin mezar yeri.')
yer('pammakaristos', 'kilise', (-2740, -627), 'Pammakaristos Manastırı', 'Fethiye Camii', ko=36, w=24, d=26, h=12, dome=3, plan='cross', lv=1,
    kart='Haliç’e bakan tepedeki manastır; yanındaki mozaikli ek kilise 1310 dolayında yapıldı. Fetihten kısa süre sonra (1456) patriklik buraya taşındı ve 1587’ye kadar burada kaldı.')
yer('mouchliotissa', 'kilise', (-2534, -667), 'Panagia Mouchliotissa', 'Kanlı Kilise (Moğolların Meryemi)', ko=22, w=13, d=15, h=10, dome=2.6, plan='cross', lv=2,
    kart='1280’lerde Maria Palaiologina’nın yenilettirdiği kilise. İstanbul’da fetihten bugüne kesintisiz Ortodoks kilisesi olarak kalan tek Bizans yapısı.')
yer('theodosia', 'kilise', (-1899, -365), 'Azize Theodosia (?)', 'Gül Camii', ko=30, w=22, d=26, h=14, dome=4, plan='cross', lv=2, q=1,
    kart='Haliç surunun hemen içindeki büyük haç planlı kilise. Azizenin yortusu 29 Mayıs’tı; anlatıya göre şehir düştüğünde kilise güllerle süslüydü. Yapının Theodosia kilisesi olduğu kesin değil.')
yer('khora', 'kilise', (-3355, -851), 'Khora Manastırı', 'Kariye Camii', r=20, ko=36, w=22, d=26, h=12, dome=3.4, plan='cross', lv=0,
    kart='Theodoros Metokhites’in 1315–1321’de yenilettirip mozaik ve fresklerle donattığı manastır kilisesi; kara surlarına birkaç yüz metre. Kuşatmada Hodegetria ikonası burada tutuldu.')
yer('tekfur', 'saray', (-3237, -1128), 'Porphyrogennetos Sarayı', 'Tekfur Sarayı', r=-70, ko=40, kind='tekfur', lv=0,
    kart='13. yüzyıl sonunda yapılan üç katlı saray; Blakhernai saray topluluğunun ayakta kalan tek yapısı. Theodosios surlarının bittiği yerde, iç ve dış sur arasına oturur. 1453’te imparatorluk konutlarından biriydi; Kerkoporta bu köşededir.')
yer('blakhernai', 'saray', (-3215, -1500), 'Blakhernai Sarayı', 'Ayvansaray (Anemas Zindanları çevresi)', r=-80, ko=110, kind='blakhernai', lv=0,
    kart='12. yüzyıldan beri imparatorların asıl konutu; yamaçta teraslar üstünde salonlar ve kuleler. Kara surunun bu kesimi tek sıradır ve hendeği yoktur. Savunmasını Venedik balyosu Minotto üstlendi; anlatıya göre son hücumda Osmanlı sancağı ilk kez bu köşedeki bir kuleye çekildi.')
yer('blakhernaikilise', 'kilise', (-3054, -1653), 'Blakhernai Meryem Kilisesi (yanmış)', 'Ayvansaray Ayazması', ko=34, w=26, d=40, h=8, dome=0, plan='bazilika', ruin=0.8, lv=2,
    kart='Meryem’in örtüsünün saklandığı, şehrin en kutsal kiliselerinden biri. 1434’te çıkan yangında tümüyle yandı; 1453’te yalnız yıkıntısı ve ayazması vardı.')
yer('aetios', 'sarnic', (-3462, -133), 'Aetios Sarnıcı', 'Karagümrük Çukurbostanı (stadyum)', r=-38, ko=0, w=244, d=85, lv=1,
    kart='5. yüzyılın üstü açık üç büyük su haznesinden biri. 1453’te su tutmuyordu; içi bostan olarak ekiliyordu (Türkçe adı bu yüzden Çukurbostan).')
yer('aspar', 'sarnic', (-2412, -299), 'Aspar Sarnıcı', 'Sultan Selim Çukurbostanı', r=15, ko=0, w=152, d=152, lv=1,
    kart='459’da yapılan kare planlı açık sarnıç. 1453’te kuru, içi bahçe.')
yer('mokios', 'sarnic', (-3941, 1581), 'Mokios Sarnıcı', 'Altımermer Çukurbostanı', r=10, ko=0, w=170, d=147, lv=1,
    kart='I. Anastasios döneminin (5.–6. yüzyıl) açık sarnıcı; şehrin en büyüğü. 1453’te kuru, içi bahçe.')

# ---------- güneybatı ----------
yer('studios', 'kilise', (-4228, 3031), 'Studios Manastırı', 'İmrahor İlyas Bey Camii kalıntısı', r=28, ko=50, w=26, d=40, h=13, dome=0, plan='bazilika', atrium=1, lv=0,
    kart='463’te kurulan Aziz Ioannes Prodromos bazilikası; şehrin ayakta kalan en eski kilisesi ve Orta Çağ Bizans manastır hayatının merkezi. 1453’te faaldi. Kuşatmada bu çevreyi Iacopo Contarini ve keşişler savundu.')
yer('peribleptos', 'manastir', (-3866, 2344), 'Peribleptos Manastırı', 'Sulu Manastır (Surp Kevork)', ko=36, w=22, d=26, h=13, dome=4, lv=2,
    kart='III. Romanos Argyros’un 1030’larda kurduğu büyük manastır. Fetihten sonra bir süre Rumlarda kaldı, sonra Ermeni cemaatine verildi.')
yer('andreas', 'kilise', (-4239, 2189), 'Krisis’teki Aziz Andreas', 'Koca Mustafa Paşa Camii', ko=28, w=18, d=24, h=12, dome=3.4, plan='cross', lv=2,
    kart='1284 dolayında Theodora Raoulaina’nın yenilettirdiği manastır kilisesi; 15. yüzyıl sonunda camiye çevrildi.')
yer('altinkapi', 'altinkapi', (-4748, 3372), 'Altın Kapı (Porta Aurea)', 'Yedikule', r=165, ko=60, lv=0,
    kart='İmparatorların zafer alaylarıyla şehre girdiği, iki mermer kule arasındaki üç gözlü tören kapısı. 1453’te Yedikule Hisarı yok: II. Mehmed 1457–58’de içeriye üç kule ekletip hisarı kurdurdu. Kuşatmada buradaki kesimi Cenevizli Manuele ile Filippo Contarini tuttu.')
yer('mermerkule', 'kule', (-4887, 3862), 'Mermer Kule', 'Mermerkule', ko=14, kind='mermer', lv=2,
    kart='Kara surları ile Marmara surlarının birleştiği noktadaki, denize uzanan mermer kaplı kule.')
yer('vlanga', 'alan', (-2750, 2020), 'VLANGA BOSTANLARI', 'Yenikapı – Langa', lv=1,
    kart='Theodosios (Eleutherios) Limanı’nın yeri. Liman yüzyıllar içinde Lykos deresinin taşıdığı toprakla doldu; 1453’te büyük bölümü surla çevrili bostandı. Çevresinde bir Yahudi mahallesi vardı. Kuşatmada bu kıyıyı Osmanlı şehzadesi Orhan ve adamları savundu. Bugünkü Yenikapı dolgu alanı o tarihte denizdi.')
yer('kontoskalion', 'etiket', (-1300, 2215), 'Kontoskalion Limanı', 'Kumkapı', lv=1, q=1,
    kart='Marmara kıyısında, mendirekle korunan savaş limanı ve tersane; Palaiologos döneminde onarıldı. Havuzun biçimi ve ölçüsü temsilîdir.')

# ---------- kara surları kapıları ----------
for id, xz, ad, bugun, kart in [
    ('ksilokerkos', (-4918, 2617), 'Ksylokerkos Kapısı', 'Belgradkapı', ''),
    ('pege', (-4808, 1930), 'Pege (Selymbria) Kapısı', 'Silivrikapı', 'Sur dışındaki Zoodokhos Pege ayazmasına açılan kapı. 1261’de Bizans birlikleri şehri Latinlerden bu kapıdan girerek geri aldı. Kuşatmada Theophilos Palaiologos savundu.'),
    ('rhesion', (-4790, 1040), 'Rhesion Kapısı', 'Mevlanakapı', ''),
    ('romanos', (-4430, 205), 'Aziz Romanos Kapısı', 'Topkapı', 'Kuşatmanın ağırlık merkezi: en büyük toplar bu kapı ile Lykos vadisi arasındaki kesime (Mesoteikhion) çevrildi. İmparator XI. Konstantinos ve Cenevizli Giovanni Giustiniani Longo burada, dış surda savaştı. 29 Mayıs sabahı Giustiniani yaralanıp çekilince savunma çöktü; imparator da bu kesimde öldü.'),
    ('pempton', (-4190, -85), 'Beşinci Askerî Kapı (Pempton)', 'Sulukule Kapısı (Hücum Kapısı)', 'Lykos deresinin surları geçtiği, arazinin en alçak ve savunmanın en zayıf noktası. Son hücumda yeniçeriler dış suru bu kesimde aştı.'),
    ('kharisios', (-3760, -597), 'Kharisios (Adrianopolis) Kapısı', 'Edirnekapı', 'Surların en yüksek noktasındaki kapı; Mese’nin kuzey kolu buraya çıkar. Geleneğe göre II. Mehmed şehre 29 Mayıs öğleden sonra bu kapıdan girdi.'),
    ('kaligaria', (-3331, -1438), 'Kaligaria Kapısı', 'Eğrikapı', 'Blakhernai surundaki kapı. Kuşatmada Osmanlı lağımcıları bu kesimin altına tüneller kazdı; savunmacılar Johannes Grant yönetiminde karşı lağımlarla hepsini buldu.')]:
    yer(id, 'kapi', xz, ad, bugun, kart, lv=1 if kart else 2)

# ---------- Galata ----------
yer('galatakule', 'kule', (-403, -236), 'Khristos Kulesi (Christea Turris)', 'Galata Kulesi', ko=24, kind='galata', lv=0,
    kart='Cenevizlilerin 1348’de surlarının en yüksek noktasına diktiği kule; külahı konikti. Galata (Pera) özerk bir Ceneviz kolonisiydi; kuşatmada resmen tarafsız kaldı, iki tarafa da el altından yardım etti. Fetihten üç gün sonra II. Mehmed’in ahidnamesiyle teslim oldu.')
yer('galata', 'alan', (-420, -60), 'GALATA (PERA)', 'Karaköy – Galata', lv=0,
    kart='1267’den beri Ceneviz kolonisi; surları 14. yüzyıl boyunca genişletildi. Podestà yönetir; taş evleri, kiliseleri ve iskeleleriyle kalabalık bir liman kenti. Sur hattı bu haritada yaklaşık çizildi.', q=1)
yer('sanpaolo', 'kilise', (-681, -66), 'San Paolo e San Domenico', 'Arap Camii', r=5, ko=30, w=16, d=40, h=13, dome=0, plan='bazilika', can=1, lv=1,
    kart='Dominikenlerin 14. yüzyıl başında yaptığı Gotik kilise; kare çan kulesi bugün minaredir.')
yer('podesta', 'saray', (-445, -55), 'Podestà Sarayı', 'Bereket Han (Bankalar Caddesi)', r=10, ko=20, kind='podesta', lv=2,
    kart='Ceneviz kolonisini yöneten podestànın 1316’da yapılan sarayı.')
yer('sanfrancesco', 'kilise', (-571, 77), 'San Francesco', '(Yeni Cami / Galata Hırdavatçılar Çarşısı yeri)', r=5, ko=30, w=18, d=38, h=13, dome=0, plan='bazilika', can=1, lv=2, q=1,
    kart='Galata’nın en büyük Latin kilisesi ve Fransisken manastırı; 17. yüzyılda yandı. Yeri yaklaşık.')
yer('sanbenedetto', 'kilise', (-59, -265), 'San Benedetto', 'Saint Benoît', r=5, ko=24, w=13, d=24, h=11, dome=0, plan='bazilika', can=1, lv=2,
    kart='1427’de kurulan Benedikten manastırı; bugün hâlâ kilise ve okul.')
yer('kastellion', 'kule', (-218, 100), 'Kastellion (zincirin kuzey ucu)', 'Yeraltı Camii', ko=14, kind='kastellion', lv=1,
    kart='Haliç zincirinin Galata tarafındaki ucunun bağlandığı kıyı kalesi; bodrumları bugün Yeraltı Camii.')

# ---------- Boğaz ve karşı yaka ----------
yer('rumelihisari', 'hisar', (6479, -6791), 'Boğazkesen Hisarı', 'Rumeli Hisarı', r=0, ko=0, kind='rumeli', lv=0,
    kart='II. Mehmed’in 1452’de, Boğaz’ın en dar yerinde yaklaşık dört ayda yaptırdığı hisar. Karşıdaki Anadolu Hisarı ile birlikte Karadeniz’den gelecek yardımı ve tahılı kesti; 1452 Kasım’ında geçmeye çalışan bir Venedik gemisi top atışıyla batırıldı.')
yer('anadoluhisari', 'hisar', (7397, -6479), 'Güzelce Hisar', 'Anadolu Hisarı', r=0, ko=0, kind='anadolu', lv=0,
    kart='I. Bayezid’in 1390’ların ortasında Göksu deresinin ağzına yaptırdığı hisar. 1453’te altmış yıllık bir Osmanlı kalesiydi.')
yer('kizkulesi', 'kule', (2108, 265), 'Arkla (Damalis) kulesi', 'Kız Kulesi', ko=0, kind='kiz', lv=0, q=1,
    kart='Üsküdar açığındaki adacıkta, I. Manuel Komnenos’un 12. yüzyılda yaptırdığı kule. 1453’teki biçimi ve kimin elinde olduğu konusunda kaynaklar açık değil; burada sade bir taş kule olarak gösterildi.')
yer('skutari', 'alan', (3250, -260), 'SKUTARİ', 'Üsküdar', lv=0,
    kart='Eski Khrysopolis. 14. yüzyıl ortasından beri Osmanlı elinde; 1453’te küçük bir iskele kasabası. Bugünkü büyük camilerin hiçbiri yok.')
yer('khalkedon', 'alan', (3900, 3650), 'KHALKEDON', 'Kadıköy', lv=1, kart='451 Konsili’nin toplandığı antik kent; 1453’te Osmanlı toprağında küçük bir köy.')
yer('diplokionion', 'alan', (2350, -2080), 'DİPLOKİONİON', 'Beşiktaş', lv=1,
    kart='“Çifte Sütunlar”: Boğaz kıyısındaki demir yeri. Kuşatmada Osmanlı donanmasının üssü burasıydı. Bugünkü Dolmabahçe’nin yeri o tarihte bir koydu (17. yüzyılda dolduruldu).')
yer('kosmidion', 'manastir', (-3700, -2650), 'Kosmidion', 'Eyüp', ko=30, w=16, d=20, h=10, dome=3, lv=1,
    kart='Aziz Kosmas ve Damianos Manastırı’nın çevresindeki sur dışı yerleşim. Eyüp Sultan Türbesi ve Camii fetihten sonra (1458) burada kuruldu.')
yer('zoodokhos', 'manastir', (-5320, 1870), 'Zoodokhos Pege', 'Balıklı Rum Manastırı', ko=30, w=15, d=20, h=10, dome=3, lv=1,
    kart='Sur dışındaki ayazma ve Meryem kilisesi; Pege Kapısı adını buradan alır. Kuşatma sırasında Osmanlı ordugâhının içinde kaldı.')
yer('peravines', 'alan', (-200, -1000), 'PERA BAĞLARI', 'Beyoğlu', lv=1, kart='Galata surlarının ardındaki sırt 1453’te bağ ve bahçeydi; yerleşim yoktu.')
yer('lykos', 'etiket', (-3300, 700), 'Lykos deresi', 'Vatan Caddesi (dere yer altında)', lv=2,
    kart='Surların altından girip şehri boydan boya geçen ve Vlanga’da denize dökülen dere. Vadisi 1453’te çayır ve bostandı.')

# ---------- kuşatma (Nisan – Mayıs 1453) ----------
yer('otag', 'otag', (-5080, 120), 'II. Mehmed’in otağı', 'Maltepe (Topkapı dışı)', ko=0, s=1, lv=0,
    kart='Sultanın kırmızı-altın otağı, Aziz Romanos Kapısı’nın karşısındaki tepede kuruldu; çevresinde yeniçeriler vardı. Ordu 2–6 Nisan 1453’te surların önüne yerleşti; bugünkü tahminler 50–80 bin kişi.')
yer('karaca', 'etiket', (-4350, -1150), 'Rumeli askeri · Karaca Paşa', '', s=1, lv=1,
    kart='Rumeli beylerbeyi Karaca Paşa’nın birlikleri Haliç ile Kharisios Kapısı arasında, Blakhernai surlarının karşısındaydı.')
yer('ishak', 'etiket', (-5550, 2350), 'Anadolu askeri · İshak ve Mahmud Paşa', '', s=1, lv=1,
    kart='Anadolu birlikleri Lykos vadisinin güneyinden Marmara’ya kadar olan kesimi tuttu.')
yer('zaganos', 'etiket', (-650, -1500), 'Zağanos Paşa', 'Kasımpaşa – Beyoğlu sırtları', s=1, lv=1,
    kart='Zağanos Paşa’nın birlikleri Haliç’in kuzeyinde, Galata’nın arkasındaki sırtlardaydı; hem Galata’yı gözetledi hem de gemilerin karadan indirilmesini ve Haliç köprüsünü yönetti.')
yer('sahi', 'batarya', (-4720, 110), 'Şahi (büyük top)', '', r=0, s=1, lv=0, n=4, big=1,
    kart='Macar dökümcü Urban’ın Edirne’de döktüğü dev tunç top; taş gülleleri yarım tonu aşıyordu, günde ancak birkaç kez ateşlenebiliyordu. Aziz Romanos Kapısı karşısındaki bataryadaydı. Topların tam yerleri ve sayıları kaynaklarda farklı verilir; buradaki dizilim temsilîdir.', q=1)
for i, (x, z, r) in enumerate([(-5105, 1900, -5), (-5060, 1050, 0), (-4480, -330, 35), (-4040, -820, 40), (-3640, -1420, 10), (-5200, 2650, -5)]):
    yer('batarya%d' % i, 'batarya', (x, z), 'Batarya', '', r=r, s=1, lv=2, n=3, q=1)
yer('kizak', 'etiket', (-150, -900), 'Gemilerin karadan indirildiği yol', 'Tophane – Tepebaşı – Kasımpaşa (?)', s=1, lv=0, q=1,
    kart='22 Nisan 1453: zinciri aşamayan Osmanlı donanmasının yaklaşık 70 gemisi, yağlanmış kızaklar üstünde Boğaz kıyısından tepeyi aşırılıp Haliç’e indirildi. Yolun nereden geçtiği tartışmalı: Tophane’den mi, Dolmabahçe koyundan mı başladığı kesin değil. Burada kısa yol (Tophane – Kasımpaşa) gösterildi.')
yer('kopru', 'kopru', (-2590, -2105), 'Haliç’te fıçı köprü', 'Hasköy – Ayvansaray arası', s=1, lv=1, x2=-3075, z2=-1905, q=1,
    kart='Gemiler Haliç’e indirildikten sonra, birbirine bağlı fıçılar üstünde bir köprü kuruldu; üstünden asker ve top geçirilerek Haliç surları da tehdit altına alındı. Köprünün yeri yaklaşık.')
yer('zincir', 'zincir', (-84, 780), 'Haliç zinciri', '', s=0, lv=0, x2=-218, z2=118,
    kart='Haliç’in ağzını kapatan, kütükler üstünde yüzen demir zincir; şehir tarafında Eugenios Kulesi’ne, karşıda Galata’daki Kastellion’a bağlanırdı. 2 Nisan 1453’te gerildi. Osmanlı donanması zinciri kıramadı; halkalarından bir bölümü bugün İstanbul’daki müzelerde.')
yer('latingemi', 'donanma', (-330, 560), 'Savunma gemileri', '', s=1, lv=1, n=10, kind='latin', r=70,
    kart='Zincirin arkasında 26 gemi vardı: Bizans, Venedik, Ceneviz, Girit, Ancona, Katalan ve Provence gemileri. Komutan Venedikli Alvise Diedo idi. 20 Nisan’da yardıma gelen dört gemi Osmanlı donanmasını yarıp zincirden içeri girdi.')
yer('osmanlidonanma', 'donanma', (2550, -1650), 'Osmanlı donanması', 'Beşiktaş açıkları', s=1, lv=0, n=60, kind='osmanli', r=30,
    kart='Baltaoğlu Süleyman Bey komutasındaki donanma Diplokionion’da demirledi; gemi sayısı için tahminler 100–150 dolayındadır. 20 Nisan’daki başarısızlıktan sonra Baltaoğlu görevden alındı, yerine Hamza Bey geçti.')
yer('halicdonanma', 'donanma', (-1420, -520), 'Haliç’e indirilen gemiler', 'Kasımpaşa önü', s=1, lv=1, n=34, kind='osmanli', r=-40, kart='')
for id, xz, ad, kart in [
    ('s_konst', (-4290, 150), 'XI. Konstantinos · Giustiniani', 'İmparator ve 700 adamıyla gelen Cenevizli komutan Giustiniani, Mesoteikhion’da dış suru savundu. Savunmacıların toplamı yaklaşık 7.000 kişiydi; bunun 2.000 kadarı yabancıydı.'),
    ('s_minotto', (-3170, -1380), 'Minotto (Venedikliler)', ''),
    ('s_notaras', (-2150, -420), 'Lukas Notaras (yedek)', 'Megas Dux Lukas Notaras, Petra semtinde hareketli topçusuyla yedekte tutuldu.'),
    ('s_orhan', (-2700, 2170), 'Şehzade Orhan', ''),
    ('s_isidoros', (520, 880), 'Kardinal Isidoros', ''),
    ('s_trevisan', (-1200, 330), 'Gabriele Trevisan', '')]:
    yer(id, 'etiket', xz, ad, '', kart, s=1, lv=2)
