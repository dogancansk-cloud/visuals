# v2 dökümünden (zdump.py) iki çıktı:
#  1) büyük anıtların hazır modelleri: data/model_<paket>.bin + gen/model.json (yapilar.js'te kur: 'hazir' ile kullanılır; ömürleri orada)
#  2) geri kalan her yapı (mahalle camileri, kiliseler, medrese / han / hamamlar, saraylar, 19.–21. yy yapıları): yapım yılıyla birlikte tek ağda
#     data/yk.bin + data/yk.json (seçim listesi) — yıl gölgelendiricide sınanır
#  ayrıca gen/engel_h.npz: bu yapıların oturduğu yer ve yılı (evler oraya yapılmasın)
import sys, os, pickle, re; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
from zdump import load_all, units
import zev, cv2

# ---------------- 1) hazır modeller ----------------
# (kimlik, paket, [(x, z) ya da 'ağ adı'], seçenekler). Nokta: o noktayı içeren en küçük birim. cut=(x, z, r): birimin yalnız bu daire içindeki bölümü.
T1 = [
    ('kalenderhane', 'a', [(-1817, 944)], dict(cut=(-1587, 1156, 38), minare=1)),
    ('valens', 'a', [(-1817, 944)], {}),
    ('ayasofya', 'a', [(84, 1656)], dict(minare=110, ek=[(101, 1713)])), ('ayairini', 'a', [(163, 1512, 'sultanahmet')], {}), ('kucukayasofya', 'a', [(-577, 2294)], dict(minare=1)), ('kariye', 'a', [(-3357, -850)], dict(minare=1)),
    ('zeyrek', 'a', [(-1831, 421)], dict(minare=1)), ('fenariisa', 'a', [(-2951, 933)], dict(minare=1)), ('fethiye', 'a', [(-2736, -616)], dict(minare=1)), ('gul', 'a', [(-1896, -363)], dict(minare=1)),
    ('bodrum', 'a', [(-1954, 1659)], dict(minare=1)), ('vefakilise', 'a', [(-1567, 801)], dict(minare=1)), ('eskiimaret', 'a', [(-2015, 209)], dict(minare=1)), ('atikmustafa', 'a', [(-2927, -1669)], dict(minare=1)),
    ('kefeli', 'a', [(-3140, -664)], dict(minare=1)), ('hirami', 'a', [(-2778, -494)], dict(minare=1)), ('andreas', 'a', [(-4225, 2226)], dict(minare=1)),
    ('tekfur', 'a', ['y-tekfur'], {}), ('galatakule', 'a', [(-402, -236)], {}), ('rumelihisar', 'a', ['y-hisar'], {}),
    ('topkapi', 'b', [(410, 1179)], {}), ('surisultani', 'b', [(-13, 1198), (671, 1385), (250, 1830), (97, 1534), (163, 1641, 'sultanahmet'), (209, 1648, 'sultanahmet'), (-4, 1433, 'sultanahmet')], {}),
    ('kapalicarsi', 'b', [(-895, 1425)], {}), ('mahmutpasa', 'b', [(-639, 1363)], {}), ('beyazit', 'b', [(-1155, 1464)], {}), ('yavuzselim', 'b', [(-2327, -344)], {}), ('sehzade', 'b', [(-1842, 1060)], {}),
    ('suleymaniye', 'b', [(-1275, 802)], {}), ('rustempasa', 'b', [(-859, 649)], {}), ('mihrimahe', 'b', [(-3628, -636)], {}), ('mihrimahu', 'b', [(3103, -366)], {}), ('sokolluk', 'b', [(-586, 2062)], {}),
    ('sokollua', 'b', [(-939, -171)], {}), ('kilicali', 'b', [(164, -322)], {}), ('karaahmet', 'b', [(-4190, 250)], {}),
    ('sultanahmet', 'b', [(-189, 2007)], {}), ('yenicami', 'b', [(-628, 769)], {}), ('ibrahimpasa', 'b', ['y-ibrahimpasa'], {}),
    ('nuruosmaniye', 'c', [(-729, 1450)], {}), ('laleli', 'c', [(-1888, 1481)], {}), ('fatih', 'c', [(-2459, 410)], {}), ('selimiye', 'c', ['selimiye'], {}),
    ('nusretiye', 'c', [(349, -431)], {}), ('beyazitkulesi', 'c', [(-1185, 1185)], {}), ('dolmabahce', 'c', ['dolmabahce', 'y-dolmakapi'], {}), ('dolmabahcecami', 'c', [(1357, -1468)], {}), ('ortakoy', 'c', [(4017, -2632)], {}),
    ('ciragan', 'c', ['ciragan'], {}), ('beylerbeyi', 'c', ['y-beylerbeyi'], {}), ('sirkeci', 'c', ['sirkeci'], {}),
    ('haydarpasa', 'd', ['y-haydarpasa'], {}), ('kizkulesi', 'd', ['kizkulesi'], {}), ('galatakoprusu', 'd', ['galata-bridge'], {}), ('ataturkkoprusu', 'd', ['ataturk-bridge'], {}), ('bogazkoprusu', 'd', ['bosphorus-bridge'], {}),
    ('halickoprusu', 'd', [(-3212, -2068), (-2884, -2602)], {}), ('metrokoprusu', 'd', [(-1036, 90)], {}), ('stadyum', 'd', ['stadyum'], {}),
]
# haritaya alınmayan ağlar / birimler: kara surları ve kapıları (sur parametrik kurulur), Çemberlitaş, Hippodrom anıtları, Yedikule parçaları, Studios'un yerine konmuş genel cami modeli
AT_AG = {'sur', 'sur-d', 'y-surkapi', 'y-cemberlitas'}
AT_NOKTA = [(-302, 1943), (-327, 1972), (-349, 2001), (-4229, 3028), (-4429, 202), (-3668, -739), (-4743, 3371), (-4657, 3428), (-4631, 3331), (-4763, 3291), (-4707, 3286), (-4677, 3267), (-3797, -2705), (-3839, -2725), (-1097, -2326), (3746, 504)]      # son dördü: Eyüp, Piyale Paşa ve Atik Valide camileri kalıptan kurulur

# ---------------- 2) küçük yapıların adı ve yılı ----------------
# data/yapi.json anahtarı → (ad, yıl, kesinlik: 0 kaynaklı yıl, 1 yaklaşık)
YAD = {
 'kuleli': ('Kuleli Kışlası', 1843, 0), 'cevahir': ('Cevahir AVM', 2005, 0), 'akmerkez': ('Akmerkez', 1993, 0), 'adliye': ('İstanbul Adalet Sarayı (Çağlayan)', 2011, 0), 'kristal': ('Kristal Kule', 2014, 0), 'tower205': ('İstanbul Tower 205', 2019, 1), 'levent199': ('Levent 199', 2014, 0),
 'cicek': ('Çiçek Pasajı (Cité de Péra)', 1876, 0), 'misir': ('Mısır Apartmanı', 1910, 0), 'suriye': ('Suriye Pasajı', 1908, 0), 'narmanli': ('Narmanlı Han', 1831, 0), 'metrohan': ('Metro Han (Tünel)', 1914, 0), 'rus': ('Rusya Sarayı', 1845, 0), 'fransa': ('Fransa Sarayı', 1847, 0), 'hollanda': ('Hollanda Sarayı', 1855, 0),
 'italya': ('Venedik Sarayı (İtalya)', 1781, 1), 'isvec': ('İsveç Sarayı', 1870, 0), 'fransiz': ('Fransız Başkonsolosluğu (eski hastane)', 1898, 1), 'tophane': ('Tophane-i Âmire', 1803, 0), 'cesme': ('Tophane Çeşmesi', 1732, 0), 'saat': ('Tophane Saat Kulesi', 1848, 0),
 'taskisla': ('Taşkışla', 1854, 0), 'gumussuyu': ('Gümüşsuyu Kışlası', 1862, 0), 'askerimuze': ('Harbiye (Askerî Müze)', 1862, 0), 'silahhane': ('Maçka Silahhanesi', 1873, 0), 'hilton': ('Hilton Oteli', 1955, 0), 'orduevi': ('Harbiye Orduevi', 1977, 1), 'hyatt': ('Grand Hyatt', 1993, 0),
 'lutfi': ('Lütfi Kırdar Spor ve Sergi Sarayı', 1949, 0), 'crr': ('Cemal Reşit Rey Konser Salonu', 1989, 0), 'mackapalas': ('Maçka Palas', 1922, 0), 'resim': ('Veliaht Dairesi (Resim ve Heykel Müzesi)', 1856, 0), 'feriye1': ('Feriye Sarayları', 1871, 0), 'feriye2': ('Feriye Sarayları', 1871, 0),
 'gsu': ('Feriye Sarayı (Galatasaray Üniversitesi)', 1871, 0), 'gsu2': ('Feriye Sarayları', 1871, 0), 'denizcilik': ('Feriye Sarayları', 1871, 0), 'esma': ('Esma Sultan Yalısı', 1875, 0), 'fehime': ('Fehime Sultan Yalısı', 1898, 1), 'hatice': ('Hatice Sultan Yalısı', 1898, 1),
 'kitaplik': ('Atatürk Kitaplığı', 1976, 0), 'universite': ('Seraskerlik kapısı (İstanbul Üniversitesi)', 1866, 0), 'hazine': ('Dolmabahçe Hazine Kapısı', 1856, 0), 'saltanat': ('Dolmabahçe Saltanat Kapısı', 1856, 0), 'fatih': ('Fatih Sultan Mehmed Türbesi', 1771, 0),
 'naksidil': ('Nakşidil Sultan Türbesi', 1818, 0), 'mahmut2': ('II. Mahmud Türbesi', 1840, 0), 'hamid1': ('I. Abdülhamid Türbesi', 1780, 0), 'yhafsa': ('Hafsa Sultan Türbesi', 1534, 0), 'ysehzade': ('Şehzadeler Türbesi', 1556, 1), 'mecid': ('Abdülmecid Türbesi', 1861, 0),
 'sinanpasa': ('Koca Sinan Paşa Külliyesi', 1593, 0), 'mahmutpasa': ('Mahmud Paşa Türbesi', 1474, 0), 'fuadpasa': ('Keçecizade Fuad Paşa Türbesi', 1869, 0), 'kilicali': ('Kılıç Ali Paşa Türbesi', 1587, 0), 'ferhat': ('Ferhad Paşa Türbesi', 1595, 0), 'siyavus': ('Siyavuş Paşa Türbesi', 1602, 0),
 'resad': ('Sultan Reşad Türbesi', 1914, 0), 'hacipasa': ('Türbe (Üsküdar)', 1630, 1), 'gahmet': ('Kara Ahmed Paşa Türbesi', 1560, 1), 'merkez': ('Merkez Efendi Türbesi', 1552, 0), 'sumbul': ('Sümbül Efendi Türbesi', 1529, 0), 'husnu': ('Türbe (Eyüp)', 1855, 1), 'ahmet': ('I. Ahmed Türbesi', 1619, 0),
 'sokullu': ('Sokollu Mehmed Paşa Türbesi ve Medresesi', 1572, 0), 'gulhane1': ('Gülhane Askerî Hastanesi yapıları', 1898, 1), 'gulhane2': ('Gülhane Askerî Hastanesi yapıları', 1898, 1), 'gulhane3': ('Gülhane Askerî Hastanesi yapıları', 1898, 1), 'fenerlisesi': ('Fener Rum Lisesi', 1883, 0),
 'postane': ('Büyük Postane', 1909, 0), 'divanhane': ('Bahriye Nezareti (Divanhane)', 1869, 0), 'almancesme': ('Alman Çeşmesi', 1901, 0), 'tibbiye': ('Mekteb-i Tıbbiye-i Şahane', 1903, 0), 'hurrem': ('Haseki Hürrem Sultan Hamamı', 1556, 0), 'sale': ('Yıldız Şale Köşkü', 1880, 0), 'mabeyn': ('Yıldız Büyük Mabeyn', 1866, 0),
 'misirk': ('Hidiv Sarayı (Mısır Başkonsolosluğu)', 1902, 0), 'almank': ('Almanya Sarayı', 1877, 0), 'sureyya': ('Süreyya Operası', 1927, 0), 'sepetci': ('Sepetçiler Kasrı', 1643, 0), 'cumhuriyetm': ('Ticaret Mektebi (Marmara Üniversitesi Rektörlüğü)', 1896, 1), 'sanasaryan': ('Sanasaryan Han', 1895, 0),
 'adilesultan': ('Adile Sultan Kasrı', 1853, 0), 'kempinski': ('Çırağan oteli', 1991, 0),
 'suleymaniye-imaret': ('Süleymaniye İmareti', 1557, 0), 'rustempasa-medrese': ('Rüstem Paşa Medresesi', 1550, 0), 'nuruosmaniye-medrese': ('Nuruosmaniye Medresesi', 1755, 0), 'abdulhamid1': ('I. Abdülhamid Külliyesi', 1780, 0), 'sehzade-imaret': ('Şehzade İmareti', 1548, 0),
 'sultanahmet-medrese': ('Sultanahmet Medresesi', 1619, 0), 'atikvalide-darussifa': ('Atik Valide Darüşşifası', 1583, 0), 'sehzade-medrese': ('Şehzade Medresesi', 1548, 0), 'karamustafapasa': ('Merzifonlu Kara Mustafa Paşa Külliyesi', 1690, 0), 'ekmekcizade': ('Ekmekçizade Ahmed Paşa Medresesi', 1618, 1),
 'semizalipasa': ('Semiz Ali Paşa Medresesi', 1560, 1), 'kuyucumurat': ('Kuyucu Murad Paşa Medresesi', 1606, 0), 'haseki-medrese': ('Haseki Medresesi', 1539, 0), 'hasanpasa': ('Seyyid Hasan Paşa Medresesi', 1745, 0), 'gazanferaga': ('Gazanfer Ağa Medresesi', 1596, 0), 'kilicali-medrese': ('Kılıç Ali Paşa Medresesi', 1581, 0),
 'sehzade-kervansaray': ('Şehzade Kervansarayı', 1548, 0), 'kocamustafa-medrese': ('Koca Mustafa Paşa Medresesi', 1490, 1), 'atikali-medrese': ('Atik Ali Paşa Medresesi', 1496, 0), 'ankaravi': ('Ankaravi Mehmed Efendi Medresesi', 1707, 0), 'bayrampasa': ('Bayram Paşa Külliyesi', 1635, 0),
 'cedidmehmet': ('Cedid Mehmed Efendi Medresesi', 1740, 1), 'nisanci-medrese': ('Medrese', 1700, 1), 'esekapi': ('İsa Kapı (İbrahim Paşa) Medresesi', 1560, 1), 'kizlaragasi': ('Kızlarağası Medresesi', 1582, 1), 'sahsultan': ('Zal Mahmud Paşa Medresesi', 1577, 1), 'eftalzade': ('Efdalzade Medresesi', 1495, 1),
 'hadimhasan': ('Hadım Hasan Paşa Medresesi', 1596, 0), 'beyazit-imaret': ('Bayezid İmareti', 1506, 0), 'beyazit-medrese': ('Bayezid Medresesi', 1507, 0), 'feyzullah': ('Feyzullah Efendi Medresesi', 1700, 0), 'ragippasa': ('Koca Ragıp Paşa Kütüphanesi', 1763, 0),
 'cukurcesme-han': ('Büyük Çukurçeşme Hanı', 1760, 1), 'alipasa-han': ('Ali Paşa Hanı', 1716, 0), 'balkapan': ('Balkapanı Hanı', 1500, 1), 'fatih-bedesten': ('Galata Bedesteni', 1470, 1), 'cagaloglu-hamam': ('Cağaloğlu Hamamı', 1741, 0), 'tahtakale-hamam': ('Tahtakale Hamamı', 1465, 1),
 'zeyrekcinili-hamam': ('Zeyrek Çinili Hamam', 1546, 0), 'beyazit-hamam': ('Bayezid Hamamı', 1507, 0), 'gedikpasa-hamam': ('Gedikpaşa Hamamı', 1475, 0), 'kucukmustafa-hamam': ('Küçük Mustafa Paşa Hamamı', 1477, 0), 'aga-hamam': ('Ağa Hamamı (Samatya)', 1550, 1), 'mihrimah-hamam': ('Mihrimah Sultan Hamamı', 1565, 0),
 'cinili-hamam': ('Çinili Hamam (Üsküdar)', 1640, 0), 'buyuk-hamam': ('Büyük Hamam (Kasımpaşa)', 1533, 0), 'mehmetaga-hamam': ('Mehmed Ağa Hamamı', 1585, 0), 'ishakpasa-hamam': ('İshak Paşa Hamamı', 1480, 1), 'kadirga-hamam': ('Kadırga Hamamı', 1741, 0), 'yeni-hamam': ('Hamam (Kasımpaşa)', 1570, 1),
 'sofular-hamam': ('Sofular Hamamı', 1500, 1), 'kocamustafa-hamam': ('Koca Mustafa Paşa Hamamı', 1490, 1), 'kilicali-hamam': ('Kılıç Ali Paşa Hamamı', 1583, 0), 'uskudaraga-hamam': ('Ağa Hamamı (Üsküdar)', 1610, 1), 'atikvalide-hamam': ('Atik Valide Hamamı', 1583, 0), 'beylerbeyi-hamam': ('Beylerbeyi Hamamı', 1778, 0),
 'selimiye-hamam': ('Selimiye Hamamı', 1805, 0), 'horhor-hamam': ('Horhor Hamamı', 1475, 1), 'sengul-hamam': ('Şengül Hamamı', 1470, 1), 'cardakli-hamam': ('Çardaklı Hamam', 1503, 0), 'hancerli-hamam': ('Hançerli Hamam', 1490, 1), 'suleymaniye-tabhane': ('Süleymaniye Tabhanesi', 1557, 0),
 'suleymaniye-darussifa': ('Süleymaniye Darüşşifası', 1557, 0), 'suleymaniye-evvelsani': ('Süleymaniye medreseleri', 1557, 0), 'suleymaniye-tip': ('Süleymaniye Tıp Medresesi', 1557, 0), 'suleymaniye-salisrabi': ('Süleymaniye Salis ve Rabi medreseleri', 1557, 0), 'suleymaniye-darulhadis': ('Süleymaniye Darülhadisi', 1557, 0),
 'sahn-1': ('Sahn-ı Seman medreseleri', 1470, 0), 'sahn-2': ('Sahn-ı Seman medreseleri', 1470, 0), 'sahn-3': ('Sahn-ı Seman medreseleri', 1470, 0), 'atikvalide-imaret': ('Atik Valide İmareti', 1583, 0), 'atikvalide-kanat': ('Atik Valide Külliyesi', 1583, 0), 'kanuni': ('Kanuni Sultan Süleyman Türbesi', 1566, 0),
 'hurremsultan': ('Hürrem Sultan Türbesi', 1558, 0), 'bayrampasa-turbe': ('Bayram Paşa Türbesi', 1638, 0), 'hobyar': ('Hobyar Mescidi', 1909, 0), 'koprulu': ('Köprülü Mehmed Paşa Türbesi', 1661, 0), 'karamustafa-mescit': ('Kara Mustafa Paşa Mescidi', 1690, 0), 'eyup-turbe1': ('Türbe (Eyüp)', 1600, 1),
 'eyup-turbe2': ('Türbe (Eyüp)', 1600, 1), 'guzelceali': ('Yahya Efendi Türbesi çevresi', 1571, 1), 'mevlevihane-turbe': ('Yenikapı Mevlevihanesi', 1598, 0), 'beylerbeyi': ('Beylerbeyi Sarayı', 1865, 0), 'ibrahimpasa': ('İbrahim Paşa Sarayı', 1521, 0), 'tekfur': ('Tekfur Sarayı', 1290, 1)}
# adı olmayan ağlar: ağ adı → (ad, yıl, kesinlik)
AG_AD = {'patrikhane': ('Rum Patrikhanesi, Aya Yorgi', 1720, 0), 'ihlamur': ('Ihlamur Kasrı', 1855, 0), 'pazar': ('Beşiktaş Pazar Yeri', 2010, 1), 'fenerbahce': ('Fenerbahçe Stadı (bugünkü tribünler)', 2006, 0), 'akm': ('Atatürk Kültür Merkezi (1969; bugünkü yapı 2021)', 1969, 0),
         'iskele': ('Beşiktaş İskelesi', 1913, 0), 'muzeler': ('İstanbul Arkeoloji Müzeleri', 1891, 0), 'y-denizmuzesi': ('Deniz Müzesi', 2013, 0), 'y-kuleli': ('Kuleli Kışlası', 1843, 0), 'y-gulhane': ('Gülhane yapıları', 1898, 1)}
# noktayı içeren birim → (ad, yıl, kesinlik)
NOKTA_AD = [((54, 1730), ('Ayasofya’daki padişah türbeleri', 1577, 0)), ((190, 1686), ('III. Ahmed Çeşmesi', 1728, 0)), ((-2381, 316), ('Sahn-ı Seman medreseleri', 1470, 0)), ((-2415, 591), ('Sahn-ı Seman medreseleri', 1470, 0)), ((-2539, 507), ('Sahn-ı Seman medreseleri', 1470, 0)),
            ((-2504, 556), ('Sahn-ı Seman medreseleri', 1470, 0)), ((1954, -2042), ('Akaretler Sıraevleri', 1875, 0)), ((2020, -2075), ('Akaretler Sıraevleri', 1875, 0)), ((1903, -2091), ('Akaretler Sıraevleri', 1875, 0)), ((-5393, -2950), ('Rami Kışlası', 1774, 1)),
            ((-3852, 2393), ('Surp Kevork Kilisesi (Sulu Manastır)', 1887, 0)), ((1810, -1726), ('Dolmabahçe Sarayı yapısı', 1856, 0)), ((-17, -1018, 'beyoglu1'), ('Galatasaray Lisesi', 1908, 0)), ((-283, -892, 'beyoglu1'), ('Odakule', 1976, 0)), ((-273, -1195, 'beyoglu1'), ('İngiltere Sarayı (Pera House)', 1855, 0)),
            ((-465, -834, 'beyoglu2'), ('Pera Palas', 1895, 0)), ((-327, -499, 'beyoglu2'), ('Galata Mevlevihanesi', 1796, 0)), ((-479, -40, 'beyoglu2'), ('Osmanlı Bankası', 1892, 0)), ((455, -1482, 'beyoglu3'), ('Taksim Maksemi', 1732, 0)), ((940, -1539, 'beyoglu3'), ('', 1880, 1)),
            ((2285, -6797, 'y-levent'), ('İstanbul Sapphire', 2011, 0)), ((-439, -52, 'y-tophane'), ('Kamondo Merdivenleri', 1875, 1)), ((-120, -1112, 'beyoglu1'), ('Galatasaray Lisesi kapısı', 1908, 0))]
# ad parçası → yıl (küçük harf; MON'da yılı olmayan ya da 1786'dan sonraki tanınmış yapılar)
BILINEN = [('vlaherna ayazması', 1867), ('kaptanı derya ibrahim', 1708), ('şakirin', 2009), ('taksim camii', 2021), ('marmara ilahiyat', 2015), ('teşvikiye', 1854), ('yıldız camii', 1886), ('selimiye camii', 1805), ('aya triada', 1880), ('sent antuan', 1912), ('bezmialem valide sultan camii', 1847), ('kanlı kilise', 1282),
           ('sveti stefan', 1898), ('crimea memorial', 1868), ('alman protestan', 1861), ('saint esprit', 1846), ('surp asdvadzadzin ermeni patri', 1828), ('saint benoît', 1427), ('st. mary of the spring', 1835), ('zeynep sultan', 1769), ('hacı beşir ağa', 1745),
           ('damat ibrahim paşa', 1720), ('çorlulu ali paşa', 1716), ('cezeri kasım', 1515), ('gazi atik ali', 1496), ('murat paşa', 1471), ('muratpasa', 1471), ('şeyh ebül vefa', 1476), ('burmalı', 1550), ('firuz ağa camii', 1491), ('yeraltı cami', 1757), ('kemankeş', 1757),
           ('aziz mahmut hüdayi', 1595), ('aksaray valide', 1871), ('koca sinan paşa', 1593), ('hafız ahmet paşa', 1595), ('sokullu mehmet paşa medresesi', 1569), ('ya vedüd', 1455), ('hz. cabir', 1480), ('kazasker ivaz', 1586), ('eyüp sultan', 1800), ('rum mehmet', 1471)]
def yil_coz(s):
    """'1560’lar', '15. yy sonu', 'Bizans; camiye çevrilişi 1511 dolayı' → (yıl, kesinlik)"""
    if not s: return None
    m = re.match(r'\s*(\d{4})[–-](\d{4})', s)                                    # '1565–1572' → bitiş yılı
    if m: return int(m.group(2)), 0
    m = re.search(r'(\d{3,4})', s.split(';')[0]); 
    if m and len(m.group(1)) >= 3 and 'yy' not in s.split(';')[0]: return int(m.group(1)), (1 if ('’l' in s or 'dolay' in s) else 0)
    m = re.search(r'(\d+)(?:–\d+)?\. yy', s)
    if m: c = (int(m.group(1)) - 1) * 100; return c + (90 if 'son' in s else 10 if 'baş' in s else 75 if 'ikinci' in s else 50), 1
    m = re.search(r'(\d{4})', s); return (int(m.group(1)), 1) if m else None
AD_DUZ = {'Θεοτόκος των Βλαχερνών': 'Vlaherna Ayazması', 'St. Mary of the Spring': 'Balıklı Ayazması (Zoodokhos Pege)', 'Biserica Sf. Paraskieva': 'Aya Paraskevi Kilisesi', 'Crimea Memorial Church': 'Kırım Kilisesi', 'Mosque Sururi Cami': 'Sururi Camii',
          'Metroloji Filistin Ortodoks Kilisesi': 'Kudüs Patrikliği (Metokhion) Kilisesi', 'Panagia Paramythia Church': 'Panagia Paramythia (Vlah Saray) Kilisesi', 'Hüsrev Aga Mosque': 'Hüsrev Ağa Camii', 'Şeyh Devati Mustafa Efendi Mosque': 'Şeyh Devati Mustafa Efendi Camii', 'belgradkapı camii': 'Belgradkapı Camii', 'Ilyas bey camii': 'İlyas Bey Camii'}
IBADET = ('cami', 'mescid', 'mescit', 'mosque', 'kilise', 'church', 'surp', 'aya ', 'ayios', 'biserica', 'katedral', 'tekke', 'ayazma')
KILISE = ('kilise', 'church', 'surp', 'aya ', 'ayios', 'biserica', 'katedral', 'ayazma')
hsh = lambda x, z: (math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1

def obb_mask(img, pts, val, x0, z0, s):
    """ayak izi üçgenlerini ızgaraya basar"""
    px = np.round((pts[:, :, [0, 2]] - [x0, z0]) / s).astype(np.int32)
    for t in px: cv2.fillConvexPoly(img, t, val)

def minareler(Tm, alan=45):
    pts = Tm.reshape(-1, 3); y0 = np.percentile(pts[:, 1], 3); H = pts[:, 1].max() - y0; thr = y0 + 0.7 * H; x0 = pts[:, 0].min() - 3; z0 = pts[:, 2].min() - 3
    W = int(np.ptp(pts[:, 0]) + 7); Hh = int(np.ptp(pts[:, 2]) + 7); mask = np.zeros((Hh, W), np.uint8)
    for t in Tm[Tm[:, :, 1].max(1) > thr]: cv2.fillConvexPoly(mask, np.round(t[:, [0, 2]] - [x0, z0]).astype(np.int32), 1)
    n, lab, st, cen = cv2.connectedComponentsWithStats(mask, connectivity=8); out = []
    for k in range(1, n):
        if st[k, cv2.CC_STAT_AREA] <= alan and st[k, cv2.CC_STAT_WIDTH] <= 9 + alan / 20 and st[k, cv2.CC_STAT_HEIGHT] <= 9 + alan / 20: out.append((cen[k, 0] + x0, cen[k, 1] + z0))
    return out, thr

# hazır modellerin içinde kalmış komşu binalar ve yırtık parçalar: (x, z, r) → sınır kutusu merkezi bu dairede olan ağ bileşenleri atılır
SIL = {'yenicami': [(-656, 699, 7), (-606, 856, 7), (-694, 832, 6), (-707, 819, 6), (-528, 736, 6), (-721.6, 776.8, 3), (-718.5, 754.5, 3), (-681, 837.1, 3), (-664.6, 833.6, 3), (-652.8, 693.6, 3), (-525.4, 760.2, 4)],
       'rustempasa': [(-851, 623.4, 2), (-850.6, 670, 2), (-878.8, 625.3, 2), (-893.9, 635.1, 2), (-891, 630.3, 2), (-893.1, 645.4, 2), (-880.8, 669.4, 2), (-873, 616.6, 2), (-833.4, 633.6, 2)],
       'galatakule': [(-398, -216, 3), (-411, -221, 3)], 'nuruosmaniye': [(-682.2, 1449.1, 6)]}
KIYMIKSIZ = {'topkapi', 'surisultani', 'valens', 'rumelihisar', 'tekfur', 'kucukayasofya', 'yavuzselim', 'beyazit', 'sehzade', 'fatih', 'hirami'}
KAYDIR = [(-3586, -2697, -102, 54), (-1029, -894, 48, -79), (-205, 112, -12, -28)]      # Eyüp kıyı türbesi, Yusuf Agâh Camii, Yeraltı Camii
def bilesen(T):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    q = np.round(T.reshape(-1, 3) / 0.06).astype(np.int64); _, g = np.unique(q, axis=0, return_inverse=True); J = g.ravel().reshape(-1, 3); n = J.max() + 1
    return J, connected_components(coo_matrix((np.ones(len(J) * 2), (np.r_[J[:, 0], J[:, 1]], np.r_[J[:, 1], J[:, 2]])), shape=(n, n)), directed=False)[1][J[:, 0]]
def silinecek(T, L0):
    J, L = bilesen(T); at = np.zeros(len(T), bool); a = np.full((L.max() + 1, 3), 1e9); b = -a
    for i in range(3): np.minimum.at(a, L, T[:, i]); np.maximum.at(b, L, T[:, i])
    c = (a + b) / 2
    for x, z, r in L0: at |= (np.hypot(c[:, 0] - x, c[:, 2] - z) < r)[L]
    return at
def renkDuzelt(c):
    """kurşun kubbeler fazla mavi, kiremitler fazla turuncu: kurşun grisine ve pişmiş toprağa yaklaştırılır"""
    f = c.astype(np.float32); R, G, Bl = f[..., 0], f[..., 1], f[..., 2]; lum = (R * 0.3 + G * 0.59 + Bl * 0.11)[..., None]
    mavi = (Bl > R + 16) & (R > 70) & (R < 200) & (np.abs(G - (R + Bl) / 2) < 16); f = np.where(mavi[..., None], lum * np.array([0.965, 0.995, 1.05]) , f)
    tur = (R > 165) & (R - Bl > 88) & (G < 0.68 * R); f = np.where(tur[..., None], f * 0.45 + np.array([178, 106, 80]) * 0.55 * np.clip(lum / 125, 0.8, 1.2), f)
    return np.clip(np.round(f), 0, 255).astype(np.uint8)

def kiymik(T, enc=40):
    """başka bir yapıdan kopup kalmış yırtık duvar parçaları: yüksek, az üçgenli ve üçgenlerinin çoğu eşsiz (dörtgenin öteki yarısı başka birime düşmüş) bileşenler"""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    q = np.round(T.reshape(-1, 3) / 0.06).astype(np.int64); _, g = np.unique(q, axis=0, return_inverse=True); J = g.ravel().reshape(-1, 3); n = J.max() + 1
    _, lab = connected_components(coo_matrix((np.ones(len(J) * 2), (np.r_[J[:, 0], J[:, 1]], np.r_[J[:, 1], J[:, 2]])), shape=(n, n)), directed=False); L = lab[J[:, 0]]
    fn = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); al = np.linalg.norm(fn, axis=1); bn = fn / np.maximum(al, 1e-9)[:, None]; hh = np.ptp(T[:, :, 1], axis=1); y0 = np.percentile(T[:, :, 1], 3); at = np.zeros(len(T), bool)
    say = np.bincount(L)
    for c in np.nonzero((say > 0) & (say <= enc))[0]:
        ix = np.nonzero(L == c)[0]; p = T[ix].reshape(-1, 3); boy = np.ptp(p, axis=0)
        if boy[1] < 8 or p[:, 1].min() > y0 + 4 or np.hypot(boy[0], boy[2]) < 2.5: continue
        ken = {}
        for i in ix:
            for a, b in ((0, 1), (1, 2), (2, 0)): ken.setdefault(tuple(sorted((J[i, a], J[i, b]))), []).append(i)
        dik = [i for i in ix if hh[i] > 6 and abs(bn[i, 1]) < 0.3 and al[i] > 2]
        if not dik: continue
        es = [any(j != i and abs(bn[i] @ bn[j]) > 0.985 for a, b in ((0, 1), (1, 2), (2, 0)) for j in ken[tuple(sorted((J[i, a], J[i, b])))]) for i in dik]
        yatay = al[ix][np.abs(bn[ix, 1]) > 0.5].sum() / max(al[ix].sum(), 1e-9)
        if 1 - np.mean(es) > 0.24 or (len(ix) <= 12 and yatay < 0.02 and len(dik) < 8 and max(boy[0], boy[2]) > 5): at[ix] = True
    return at

def normaller(T, aci=44.0):
    """üçgen köşelerinin yumuşak normalleri (n,3,3): aynı noktadaki yüzlerden, aralarındaki açı `aci`den küçük olanların alan ağırlıklı ortalaması.
    Kubbe ve minareler yuvarlak görünür, duvar köşeleri keskin kalır. Kaynakta yüz yönleri karışık olduğundan ters yüzler çevrilerek katılır."""
    fn = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); al = np.linalg.norm(fn, axis=1); bn = fn / np.maximum(al, 1e-9)[:, None]
    keskin = al / 2 > np.where(np.abs(bn[:, 1]) > 0.55, 9.0, 40.0)                                                    # geniş yüzler (kırma ve beşik çatılar) düz kalır
    q = np.round(T.reshape(-1, 3) / 0.03).astype(np.int64); _, g = np.unique(q, axis=0, return_inverse=True); g = g.ravel(); sira = np.argsort(g, kind='stable'); gs = g[sira]
    bas = np.r_[0, np.nonzero(np.diff(gs))[0] + 1]; boy = np.diff(np.r_[bas, len(gs)]); out = np.repeat(bn, 3, axis=0).copy(); yuz = np.repeat(np.arange(len(T)), 3)[sira]; c = np.cos(np.radians(aci))
    for n in np.unique(boy):
        if n < 2: continue
        G = bas[boy == n]; ad = max(1, int(4e6 // (n * n)))
        for p in range(0, len(G), ad):
            ix = G[p:p + ad, None] + np.arange(n); f = yuz[ix]; N = bn[f]; A = al[f]; D = np.einsum('gik,gjk->gij', N, N); ke = keskin[f]; w = np.where((np.abs(D) > c) & ((~ke[:, :, None] & ~ke[:, None, :]) | np.eye(n, dtype=bool)), np.sign(D), 0.0) * A[:, None, :]; S = np.einsum('gij,gjk->gik', w, N)
            L = np.linalg.norm(S, axis=2, keepdims=True); out[sira[ix]] = np.where(L > 1e-6, S / np.maximum(L, 1e-9), N)
    return np.clip(np.round(out * 127), -127, 127).astype(np.int8).reshape(-1, 3, 3)

def paketle(T, col):
    """üçgenler (n,3,3) + renk (n,3,3 u8) → (köşeler int16 göreli, renk u8, normal i8, dizin, merkez)"""
    o = np.array([(T[:, :, 0].min() + T[:, :, 0].max()) / 2, (T[:, :, 1].min() + T[:, :, 1].max()) / 2, (T[:, :, 2].min() + T[:, :, 2].max()) / 2])
    q = np.round((T.reshape(-1, 3) - o) / 0.05).astype(np.int64); assert np.abs(q).max() < 32760, 'model int16 aralığını aşıyor'
    key = np.concatenate([q + 40000, col.reshape(-1, 3).astype(np.int64)], 1); k1 = (key[:, 0] << 40) | (key[:, 1] << 20) | key[:, 2]; nr = normaller(T).reshape(-1, 3); nk = nr.astype(np.int64) + 128
    k2 = (nk[:, 0] << 40) | (nk[:, 1] << 32) | (nk[:, 2] << 24) | (key[:, 3] << 16) | (key[:, 4] << 8) | key[:, 5]
    u, inv = np.unique(np.stack([k1, k2], 1), axis=0, return_inverse=True); first = np.zeros(len(u), np.int64); first[inv.ravel()] = np.arange(len(inv.ravel()))
    return q[first].astype('<i2'), col.reshape(-1, 3)[first], nr[first], inv.reshape(-1, 3), o

def main():
    P, C, I, N, names = load_all(); U, tab = units(P, I, N, names); T = P[I]; cen = T.mean(1); nt = len(I); print('üçgen', nt, 'birim', len(tab) - 1)
    def birim_at(x, z, ag=None):
        c = [t for t in tab[1:] if t['x0'] - 1 <= x <= t['x1'] + 1 and t['z0'] - 1 <= z <= t['z1'] + 1 and (ag is None and t['ag'] == 'lm' or t['ag'] == ag)]
        return min(c, key=lambda t: (t['x1'] - t['x0']) * (t['z1'] - t['z0']) + 4 * np.hypot(t['x'] - x, t['z'] - z) ** 2)['u'] if c else 0
    alindi = np.zeros(nt, bool); at0 = np.zeros(nt, bool); agU = {}
    for t in tab[1:]: agU.setdefault(t['ag'], []).append(t['u'])
    # ---- hazır modeller ----
    paket = {}; MODEL = {}; FP = {}
    for mid, pk, sel, o in T1:
        m = np.zeros(nt, bool)
        for s in sel:
            if isinstance(s, str): m |= np.isin(U, agU.get(s, []))
            else:
                u = birim_at(s[0], s[1], s[2] if len(s) > 2 else None)
                if not u: print('  !! birim bulunamadı', mid, s); continue
                m |= U == u
        m &= ~alindi
        if 'cut' in o: cx, cz, r = o['cut']; m &= np.hypot(cen[:, 0] - cx, cen[:, 2] - cz) < r
        if not m.any(): print('  !! boş model', mid); continue
        if mid in SIL: km = silinecek(T[m], SIL[mid]); ix = np.nonzero(m)[0][km]; at0[ix] = True; m[ix] = False; print('  silinen parça', mid, int(km.sum()))
        if mid == 'yenicami':                                                                                  # Mısır Çarşısı bahçesinin gömülü ağaçları: yerleri ağaç takımına geçer (zagac.py)
            Tq = T[m]; Jq, Lq = bilesen(Tq); fc = C[I[m]].astype(int).mean(1); ys = (fc[:, 1] > fc[:, 0] + 12) & (fc[:, 1] > fc[:, 2] + 22); sil = np.zeros(len(Tq), bool); yr = []
            for c in np.unique(Lq[ys]):
                q = Lq == c; p_ = Tq[q].reshape(-1, 3); s_ = np.ptp(p_, axis=0)
                if s_[1] > 3 and ys[q].mean() > 0.5: sil |= q; yr.append(p_.mean(0)[[0, 2]])
            yr = np.array(yr); tek = []
            for v in yr:
                if not any(np.hypot(*(v - w)) < 5 for w in tek): tek.append(v)
            for c in np.unique(Lq[~sil]):                                                                      # gövdeleri
                q = Lq == c
                if q.sum() > 40: continue
                p_ = Tq[q].reshape(-1, 3); s_ = np.ptp(p_, axis=0); o_ = p_.mean(0)[[0, 2]]
                if max(s_[0], s_[2]) < 1.9 and s_[1] > 1.5 and np.hypot(yr[:, 0] - o_[0], yr[:, 1] - o_[1]).min() < 2.6: sil |= q
            ix = np.nonzero(m)[0][sil]; at0[ix] = True; m[ix] = False; json.dump([[round(float(v[0]), 1), round(float(v[1]), 1)] for v in tek], open(GEN + '/agac_model.json', 'w')); print('  gömülü ağaç', mid, len(tek), 'üçgen', int(sil.sum()))
        if mid not in KIYMIKSIZ and 'kopru' not in mid:
            km = kiymik(T[m]); ix = np.nonzero(m)[0][km]; at0[ix] = True; m[ix] = False
            if km.any(): print('  kıymık', mid, int(km.sum()), 'üçgen', [tuple(int(round(v)) for v in cen[i][[0, 2]]) for i in ix[:3]])
        alindi |= m; Tm = T[m]; cm = C[I[m]]; cm = cm if 'kopru' in mid or mid == 'stadyum' else renkDuzelt(cm); tag = np.zeros(len(Tm), np.int8); tags = ['govde']
        if o.get('minare'):
            mn, thr = minareler(Tm, 45 if o['minare'] == 1 else o['minare']); mn += o.get('ek', []); c2 = Tm.mean(1); rr = 3.4 if o['minare'] == 1 else 5.5
            for k, (ax, az) in enumerate(mn): d = np.hypot(c2[:, 0] - ax, c2[:, 2] - az); tag[(d < rr) | ((d < rr + 1.8) & (c2[:, 1] > thr - 6))] = k + 1; tags.append('m%d' % k)
            print(f'  {mid}: minare {len(mn)}', [(round(a), round(b)) for a, b in mn])
        order = np.argsort(tag, kind='stable'); Tm = Tm[order]; cm = cm[order]; tag = tag[order]
        V, Cc, Nr, Ix, org = paketle(Tm, cm); B = paket.setdefault(pk, bytearray()); B += b'\0' * ((4 - len(B) % 4) % 4); off = len(B); nv = len(V)
        B += V.tobytes() + Cc.astype('u1').tobytes() + Nr.tobytes(); B += Ix.astype('<u2' if nv < 65536 else '<u4').tobytes()
        pts = Tm.reshape(-1, 3); y0 = float(np.percentile(pts[:, 1], 3)); parca = [[tags[k], int(np.searchsorted(tag, k)), int(np.searchsorted(tag, k, 'right'))] for k in range(len(tags))]
        MODEL[mid] = dict(pk=pk, o=off, nv=nv, nt=len(Tm), x=round(float(org[0]), 2), y=round(float(org[1]), 2), z=round(float(org[2]), 2), cx=round(float(org[0]), 1), cz=round(float(org[2]), 1), y0=round(y0, 1), H=round(float(pts[:, 1].max() - y0), 1),
                          r=round(float(np.hypot(np.ptp(pts[:, 0]), np.ptp(pts[:, 2])) / 2), 1), parca=parca)
        FP[mid] = m
    for pk, B in paket.items(): open(f'{OUT}/model_{pk}.bin', 'wb').write(B); print('model paketi', pk, len(B), 'bayt')
    json.dump(MODEL, open(GEN + '/model.json', 'w'), separators=(',', ':')); print('hazır model', len(MODEL), 'üçgen', int(alindi.sum()))
    # ---- atılanlar ----
    at = np.isin(U, sum((agU.get(a, []) for a in AT_AG), []))
    for x, z in AT_NOKTA:
        u = birim_at(x, z)
        if u: at |= U == u
    for u in np.unique(U[~alindi & ~at & ~at0 & (U > 0)]):                                                      # küçük yapı birimlerindeki tek tük yırtık üçgenler
        ix = np.nonzero((U == u) & ~at0 & ~alindi)[0]
        if len(ix) and tab[u]['ag'] == 'lm': at0[ix[kiymik(T[ix], 6)]] = True
    # ---- küçük yapılar: ad ve yıl ----
    Y = json.load(open(ROOT + '/istanbul3d-v2/data/yapi.json')); NM = pickle.load(open(GEN + '/names.pkl', 'rb')); MON = pickle.load(open(GEN + '/mon.pkl', 'rb'))
    nokta = {}
    for s, v in NOKTA_AD:
        u = birim_at(s[0], s[1], s[2] if len(s) > 2 else None)
        if u: nokta[u] = v
        else: print('  !! NOKTA_AD birimi yok', s)
    for x, z, dx, dz in KAYDIR:                                                                                # yeri o yılın haritasında denize düşen kıyı yapıları
        u = birim_at(x, z) or next((t['u'] for t in tab[1:] if t['x0'] <= x <= t['x1'] and t['z0'] <= z <= t['z1']), 0)
        if u: m = U == u; T[m] += np.array([dx, 0, dz]); t = tab[u]; t['x'] += dx; t['x0'] += dx; t['x1'] += dx; t['z'] += dz; t['z0'] += dz; t['z1'] += dz; print('  kaydırıldı', t['n'], (x, z))
        else: print('  !! KAYDIR birimi yok', x, z)
    kalan = ~alindi & ~at & ~at0 & (U > 0); bilgi = {}; say = [0, 0, 0, 0, 0]
    ux = np.unique(U[kalan])
    for u in ux:
        t = tab[u]; x, z = t['x'], t['z']; ad = ''; yil = None; ks = 2
        if u in nokta: ad, yil, ks = nokta[u]
        elif t['ag'] != 'lm':
            k = sorted((np.hypot(v['ox'] - x, v['oz'] - z), kk) for kk, v in Y.items() if t['x0'] - 25 <= v['ox'] <= t['x1'] + 25 and t['z0'] - 25 <= v['oz'] <= t['z1'] + 25 and kk in YAD)
            if k: ad, yil, ks = YAD[k[0][1]]
            elif t['ag'] in AG_AD: ad, yil, ks = AG_AD[t['ag']]
            else: print('  ? adsız birim', u, t['ag'], t['n'], round(x), round(z))
        else:
            c = sorted((np.hypot(nx - x, nz - z), n, k) for n, nx, nz, k in NM if k in ('cami', 'kilise', 'cami-a', 'lab') and t['x0'] - 15 <= nx <= t['x1'] + 15 and t['z0'] - 15 <= nz <= t['z1'] + 15)
            c = [q for q in c if q[2] != 'lab'] or [q for q in c if any(w in q[1] for w in ('Kule', 'Aya ', 'Sent', 'Türbe', 'Kilise', 'Cami', 'Köprü', 'Çeşme', 'Kışla'))]
            if c: ad = AD_DUZ.get(c[0][1], c[0][1])
            low = ad.lower().replace('i̇', 'i')
            for k, v in BILINEN:
                if k in low: yil, ks = v, 0; break
            if yil is None:                                                   # 1786 tablosu (istanbul1786-src/tools/montab.py): 45 m içindeki kayıt
                mm = sorted(((np.hypot(m[1] - x, m[2] - z), m) for m in MON if abs(m[1] - x) < 45 and abs(m[2] - z) < 45), key=lambda q: q[0])
                if mm:
                    r = yil_coz(mm[0][1][6])
                    if r and 'Bizans' not in (mm[0][1][6] or ''): yil, ks = r
                    else:                                                     # 1786'da var, yılı bilinmiyor: semtin Osmanlı iskânına göre yaklaşık
                        g = float(zev.growth(np.array([x]), np.array([z]), zev.OSM_C, 1640)[0]); yil = int(min(1775, g + 6 + hsh(x, z) * 55)); ks = 2
            if yil is None:
                kilise = any(w in low for w in KILISE)
                if kilise: yil = int(1832 + hsh(x, z) * 60); ks = 2                # bugünkü kilise yapılarının çoğu Tanzimat sonrası yenilemedir
                else: g = float(zev.growth(np.array([x]), np.array([z]), zev.MOD_C, 1975)[0]); yil = int(max(1790, g - 25 + hsh(x, z) * 40)); ks = 2
        if yil is None: yil = 1900; ks = 2
        bilgi[u] = (ad, int(yil), ks); say[ks] += 1
    print('küçük yapı birimi', len(ux), 'kesin', say[0], 'yaklaşık', say[1], 'modelden', say[2])
    # ---- genel (otomatik üretilmiş) cami ve kilise modelleri: geometri taşınmaz, tarayıcıda kalıptan kurulur (data/kucuk.json) ----
    KUC = []; param = set()
    for u in ux:
        t = tab[u]; ad, yil, ks = bilgi[u]; low = ad.lower()
        if t['ag'] != 'lm' or u in nokta: continue
        if t['n'] < 60 and t['y1'] - t['y0'] > 20: param.add(u); continue                    # tek başına duran genel minare
        if t['n'] > 1300 or not any(w in low for w in IBADET): continue
        m = (U == u) & kalan; pts = T[m].reshape(-1, 3); pts = pts[pts[:, 1] < np.percentile(pts[:, 1], 3) + 9]; (cx, cz), (rw, rh), ang = cv2.minAreaRect(pts[:, [0, 2]].astype(np.float32))
        kil = any(w in low for w in KILISE); hedef = 0.0 if kil else 61.5; a = min((ang + k * 90 for k in range(-4, 5)), key=lambda q: abs(((q - hedef + 180) % 360) - 180)); a = hedef + max(-25, min(25, ((a - hedef + 180) % 360) - 180))
        w = max(8, min(17, math.sqrt(max(30, rw * rh)) * 0.72)); KUC.append(['B' if kil else ('D' if rw * rh > 330 else 'M'), round(float(cx)), round(float(cz)), round(a), round(w, 1), yil, 32000, ad, ks]); param.add(u)
    KUC = [k for k in KUC if not any(m in MODEL and np.hypot(k[1] - MODEL[m]['cx'], k[2] - MODEL[m]['cz']) < MODEL[m]['r'] * 0.72 for m in ('mihrimahe', 'sehzade', 'beyazit'))]     # büyük caminin avlusuna düşen aynı adlı kopyalar
    for k in KUC:
        if 'Derya İbrahim' in k[7]: k[1] -= 48; k[2] += 8                                                         # Eski Saray duvarının hemen dışında (TDV İslâm Ansiklopedisi: 1708)
    json.dump(KUC, open(OUT + '/kucuk.json', 'w'), separators=(',', ':'), ensure_ascii=False); print('kucuk.json', len(KUC), 'yapı')
    ux = np.array([u for u in ux if u not in param])
    # ---- küçük yapı paketi: 8×8 karo ----
    GX = (X1 - X0) / 8; GZ = (Z1 - Z0) / 8; karo = {}; liste = []
    for u in ux:
        m = (U == u) & kalan; t = tab[u]; k = min(7, max(0, int((t['z'] - Z0) / GZ))) * 8 + min(7, max(0, int((t['x'] - X0) / GX))); karo.setdefault(k, []).append((u, m))
        ad, yil, ks = bilgi[u]
        if ad: liste.append([ad, round(t['x']), round(t['z']), round(max(8, min(60, np.hypot(t['x1'] - t['x0'], t['z1'] - t['z0']) / 2))), round(t['y1'], 1), yil, 32000, ks])
    B = bytearray(); KARO = []; tv = tt = 0
    for k in sorted(karo):
        Tm = np.concatenate([T[m] for u, m in karo[k]]); cm = renkDuzelt(np.concatenate([C[I[m]] for u, m in karo[k]])); yl = np.concatenate([np.full(int(m.sum()), bilgi[u][1], np.int64) for u, m in karo[k]])
        cm2 = cm.copy().reshape(-1, 3, 3); cm2[:, :, 2] = (cm2[:, :, 2] & 0xFE)                  # aynı köşe farklı yıllı iki birimde birleşmesin: yıl ayrı anahtar
        o = np.array([(Tm[:, :, 0].min() + Tm[:, :, 0].max()) / 2, (Tm[:, :, 1].min() + Tm[:, :, 1].max()) / 2, (Tm[:, :, 2].min() + Tm[:, :, 2].max()) / 2]); q = np.round((Tm.reshape(-1, 3) - o) / 0.05).astype(np.int64); assert np.abs(q).max() < 32760, ('karo taşıyor', k)
        cc = cm.reshape(-1, 3).astype(np.int64); yy = np.repeat(yl, 3) + 8000; k1 = ((q[:, 0] + 40000) << 40) | ((q[:, 1] + 40000) << 20) | (q[:, 2] + 40000); nr = normaller(Tm).reshape(-1, 3); nk = nr.astype(np.int64) + 128; k2 = (yy << 24) | (cc[:, 0] << 16) | (cc[:, 1] << 8) | cc[:, 2]; k3 = (nk[:, 0] << 16) | (nk[:, 1] << 8) | nk[:, 2]
        uq, inv = np.unique(np.stack([k1, k2, k3], 1), axis=0, return_inverse=True); inv = inv.ravel(); first = np.zeros(len(uq), np.int64); first[inv] = np.arange(len(inv)); nv = len(uq); n3 = len(Tm)
        B += b'\0' * ((4 - len(B) % 4) % 4); off = len(B); life = np.stack([yy[first] - 8000, np.full(nv, 32000)], 1).astype('<i2'); col4 = np.concatenate([cc[first], np.full((nv, 1), 255)], 1).astype('u1')
        B += q[first].astype('<i2').tobytes() + life.tobytes() + col4.tobytes() + np.concatenate([nr[first], np.zeros((nv, 1), np.int8)], 1).tobytes(); B += b'\0' * ((4 - len(B) % 4) % 4); B += inv.astype('<u4').tobytes()
        KARO.append(dict(o=off, nv=nv, nt=n3, x=round(float(o[0]), 2), y=round(float(o[1]), 2), z=round(float(o[2]), 2), r=round(float(np.linalg.norm(np.ptp(Tm.reshape(-1, 3), axis=0)) / 2), 1), y0=int(yl.min()))); tv += nv; tt += n3
    open(OUT + '/yk.bin', 'wb').write(B); json.dump(dict(karo=KARO, liste=liste), open(OUT + '/yk.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    print('yk.bin', len(B), 'bayt; köşe', tv, 'üçgen', tt, 'karo', len(KARO), 'adlı', len(liste))
    # ---- engel ızgarası: 4 m; hücre = orada yapı bulunan ilk yıl (32000 = yok). Hazır modeller ayrı katmanda (yılı yapilar.js'ten, zengel.mjs) ----
    S = 4.0; W = int((X1 - X0) / S); H = int((Z1 - Z0) / S); E = np.full((H, W), 32000, np.int16)
    for u in sorted(ux, key=lambda u: -bilgi[u][1]):
        m = (U == u) & kalan; img = np.zeros((H, W), np.uint8); t = tab[u]
        if t['y1'] - t['y0'] < 4 or 'köprü' in bilgi[u][0].lower(): continue
        obb_mask(img, T[m], 1, X0, Z0, S); ys, xs = np.nonzero(img); 
        if len(ys): E[ys, xs] = np.minimum(E[ys, xs], bilgi[u][1])
    for tur, x, z, a, w, yil, y1, ad, ks in KUC: cv2.circle(E, (int((x - X0) / S), int((z - Z0) / S)), int(w * 0.75 / S) + 1, 0, -1) if False else None
    for tur, x, z, a, w, yil, y1, ad, ks in KUC:
        i, j, r = int((x - X0) / S), int((z - Z0) / S), int(w * 0.7 / S) + 1; E[max(0, j - r):j + r + 1, max(0, i - r):i + r + 1] = np.minimum(E[max(0, j - r):j + r + 1, max(0, i - r):i + r + 1], yil)
    MK = {}
    for mid, m in FP.items():
        if 'kopru' in mid or mid in ('valens',): continue
        img = np.zeros((H, W), np.uint8); obb_mask(img, T[m], 1, X0, Z0, S); ys, xs = np.nonzero(img); MK[mid] = (ys.astype(np.int16), xs.astype(np.int16))
    np.savez_compressed(GEN + '/engel_h.npz', E=E, **{'m_' + k + '_y': v[0] for k, v in MK.items()}, **{'m_' + k + '_x': v[1] for k, v in MK.items()}); print('engel_h.npz')
if __name__ == '__main__': main()
