// Yer listesi: "☰ Yerler" düğmesi. Konumlar data/labels.json'dan gelir (ada göre eşlenir); burada yalnız bölge, bakış ve varsa yapım tarihi durur.
// Satır: ad | baktığı yer için kameranın yönü (pusula derecesi; 180 = kamera güneyde) | uzaklık (m) | yükseliş (derece) | yapım tarihi | aramada geçerli öteki adlar
// Tarihler Doğancan'ın doğruladığı yapı tablosundandır (istanbul3d/data/yapilar.json); tabloda olmayan yapıya tarih yazılmaz.
const GRUP = [
  ['Sultanahmet', `Ayasofya|205|420|30|537|Hagia Sophia Aya Sofya
Sultanahmet Camii|300|430|32|1609–1617|Mavi Cami Blue Mosque Sultan Ahmed
Topkapı Sarayı|215|720|38|1465–1478|Topkapi Palace
Aya İrini|215|300|34||Hagia Irene Aya Irini
Arkeoloji Müzeleri|250|300|36||Archaeology Museum Çinili Köşk
Bab-ı Hümayun|200|240|30||Imperial Gate
Dikilitaş|250|190|26|390|Obelisk Hipodrom Hippodrome Atmeydanı
Alman Çeşmesi|250|180|28|1898–1901|German Fountain
İbrahim Paşa Sarayı|125|300|34||Türk ve İslam Eserleri Müzesi
Haseki Hürrem Hamamı|215|230|32||Ayasofya Hamamı
Küçük Ayasofya|215|260|32|527–536|Sergios Bakhos Little Hagia Sophia
Sokullu Mehmet Paşa Camii|215|240|34||
Çemberlitaş|100|230|26||Konstantin Sütunu Column of Constantine
Cağaloğlu Hamamı|215|230|34||`],
  ['Eminönü · Beyazıt · Süleymaniye', `Süleymaniye|230|560|32|1550–1557|Suleymaniye Mosque
Kapalıçarşı|200|520|40|1455–1461|Grand Bazaar
Nuruosmaniye|215|300|34|1749–1755|
Beyazıt Camii|215|330|34||Bayezid
Beyazıt Kulesi|200|320|26|1828|Yangın Kulesi
İstanbul Üniversitesi|185|330|30||
Yeni Cami|250|360|30|1598–1665|Valide Sultan Eminönü
Mısır Çarşısı|230|300|38||Spice Bazaar
Rüstem Paşa Camii|240|260|32|1555–1561|
Rüstem Paşa Medresesi|215|220|38||
Sirkeci Garı|350|300|32||Orient Express
Büyük Postane|330|260|32||
Sanasaryan Han|215|230|34||
Sepetçiler Kasrı|330|240|28||
Kanuni Sultan Süleyman Türbesi|215|200|32||
Hürrem Sultan Türbesi|215|200|32||
Şehzadebaşı Camii|215|400|32||Şehzade
Laleli Camii|205|320|32||
Bozdoğan Kemeri|215|430|26|368–378|Valens Su Kemeri Aqueduct`],
  ['Fatih · Fener · Surlar', `Fatih Camii|230|480|32|1463–1470|
Yavuz Sultan Selim Camii|225|380|30||Sultan Selim
Fener Rum Patrikhanesi|95|250|32||Patriarchate Aya Yorgi
Fener Rum Lisesi|130|280|28||Kırmızı Mektep
Kariye|215|250|32||Chora Khora
Sveti Stefan|225|130|20||Bulgar Kilisesi Demir Kilise
Mihrimah Sultan Camii|150|340|30||Edirnekapı Mihrimah
Tekfur Sarayı|285|260|26||Porphyrogenitus Blakherna
Kara Surları|265|620|26|413–439|Theodosius Land Walls
Mevlanakapı|265|280|26||
Silivrikapı|265|280|26||
Belgradkapı|265|280|26||
Yedikule|250|520|34|1457–1458|Altın Kapı Golden Gate`],
  ['Galata · Beyoğlu · Taksim', `Galata Kulesi|205|300|24|1348|Galata Tower Ceneviz
Galata Köprüsü|100|640|24|1994|Galata Bridge
Atatürk Köprüsü|110|640|24|1936–1940|Unkapanı
Haliç Metro Köprüsü|110|700|24||
Azapkapı Camii|200|260|30||Sokullu
Kamondo Merdivenleri|175|200|34||
Galata Mevlevihanesi|215|240|34||
Tünel|215|230|32||
Pera Palas|290|280|30||
İstiklal Caddesi|18|120|26||Beyoğlu tramvay
Galatasaray Lisesi|240|300|34||
Sent Antuan|270|230|36|1906–1912|St Anthony Padua
Çiçek Pasajı|215|230|36||
Aya Triada|215|240|32||
Kılıç Ali Paşa Camii|200|280|30||
Tophane-i Amire|190|280|32||
Nusretiye Camii|130|280|28|1823–1826|Tophane
Taşkışla|200|360|32||İTÜ
Divanhane|210|340|30||Bahriye Nezareti Kasımpaşa`],
  ['Beşiktaş · Yıldız · Ortaköy', `Dolmabahçe Sarayı|140|620|26|1843–1856|Dolmabahce Palace
Dolmabahçe Camii|170|280|28||Bezmialem
Dolmabahçe Saat Kulesi|190|210|24||
Beşiktaş Stadyumu|180|480|36||İnönü Stadı
Deniz Müzesi|170|260|34||
Sinan Paşa Camii|190|240|34||
Barbaros Türbesi|180|210|32|1541–1542|
Beşiktaş İskelesi|160|250|28||
Beşiktaş Çarşı|185|380|40||
Barbaros Bulvarı|180|460|40||
Abbasağa|200|360|40||
Ihlamur Kasrı|185|250|34||
Yıldız Camii|200|280|32||Hamidiye
Yıldız Parkı|175|620|38||
Şale Kasrı|180|280|34||
Çırağan Sarayı|155|440|26|1863–1871|
Feriye Sarayları|160|420|28||
Ortaköy Camii|150|280|24|1854|Büyük Mecidiye
15 Temmuz Şehitler Köprüsü|215|1500|17|1970–1973|Boğaziçi Köprüsü Bosphorus Bridge
Askerî Müze|190|330|34||Harbiye`],
  ['Boğaz', `Rumeli Hisarı|100|520|30||Rumelihisarı kale
Perili Köşk|100|240|28||Borusan
Boğaziçi Üniversitesi|140|480|34||
Mısır Başkonsolosluğu|100|280|26||Hıdiva Sarayı
Kuleli Askerî Lisesi|255|420|24||
Beylerbeyi Sarayı|290|340|26||`],
  ['Şişli · Levent', `İstanbul Sapphire|200|760|22||
İş Kuleleri|200|700|22||
Kristal Kule|200|640|22||
Sabancı Center|250|620|22||
Tower 205|200|700|22||
Zorlu Center|190|640|28||
Akmerkez|200|560|28||
Cevahir AVM|200|460|34||
Trump Towers|200|620|24||
İstanbul Adalet Sarayı|200|620|34||Çağlayan Adliyesi
Perpa|200|520|34||
santralistanbul|200|420|34||Silahtarağa`],
  ['Üsküdar · Kadıköy', `Kız Kulesi|230|260|20||Maiden's Tower Leandros
Mihrimah Sultan|300|300|30|1547–1548|Üsküdar İskele Camii
Yeni Valide|300|280|34|1708–1711|Gülnuş Emetullah
Şemsi Paşa Camii|300|210|28|1580|
Rum Mehmet Paşa|290|220|32||
Ayazma Camii|280|260|30||
Aziz Mahmut Hüdayi|270|230|34||
Atik Valide|215|300|34||Nurbanu Sultan
Karacaahmet Mezarlığı|220|900|40||
Şakirin Camii|215|240|32|2009|
Selimiye Camii|230|300|32|1802–1805|
Selimiye Kışlası|255|560|32|1800–1803|Florence Nightingale
Mekteb-i Tıbbiye|290|420|32||Haydarpaşa Lisesi
Haydarpaşa Garı|215|360|28|1906–1908|
Süreyya Operası|215|230|34||
Fenerbahçe Stadyumu|200|520|36||Şükrü Saracoğlu`],
];
const SEMT = 'Semtler';
// aramada büyük-küçük harf ve Türkçe harf farkı gözetilmez ("suleymaniye" → Süleymaniye)
const duz = (s) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[’']/g, '');

// L: labels.json satırları [ad, x, z, tür]; dönen: [{ ad, grup, x, z, yon, uz, yuk, yil, ara, semt }]
export function yerListesi(L) {
  const by = new Map(L.map((l) => [l[0], l])), out = [], used = new Set();
  for (const [grup, t] of GRUP) for (const s of t.split('\n')) { const [ad, yon, uz, yuk, yil, ek] = s.split('|'), l = by.get(ad); if (!l) continue; used.add(ad); out.push({ ad, grup, x: l[1], z: l[2], yon: +yon, uz: +uz, yuk: +yuk, yil, ara: duz(ad + ' ' + ek) }); }
  for (const l of L) if (!used.has(l[0]) && l[3] !== 1) out.push({ ad: l[0], grup: 'Diğer', x: l[1], z: l[2], yon: 215, uz: 320, yuk: 32, yil: '', ara: duz(l[0]) });
  for (const l of L.filter((l) => l[3] === 1).sort((a, b) => a[0].localeCompare(b[0], 'tr'))) out.push({ ad: l[0], grup: SEMT, x: l[1], z: l[2], yon: 195, uz: 1500, yuk: 32, yil: '', ara: duz(l[0]), semt: true });
  return out;
}

// M.__git(yer): kamerayı yere uçurur (main.js)
export function yerPaneli(M, bar, panels) {
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'x-btn'; btn.id = 'b-yer'; btn.textContent = '☰ Yerler'; btn.setAttribute('aria-expanded', 'false');
  const p = document.createElement('div'); p.className = 'x-pan'; p.id = 'p-yer'; p.hidden = true;
  p.innerHTML = '<input class="y-ara" type="search" placeholder="Yer ara" aria-label="Yer ara" autocomplete="off" spellcheck="false"><div class="y-liste"></div>';
  document.body.append(p); bar.append(btn);
  const q = p.querySelector('.y-ara'), box = p.querySelector('.y-liste'); let Y = [], secili = '';
  const ciz = () => {
    const f = duz(q.value.trim()).split(/\s+/).filter(Boolean); let g = ''; box.textContent = '';
    for (const y of Y) {
      if (!f.every((w) => y.ara.includes(w))) continue;
      if (y.grup !== g) { g = y.grup; const h = document.createElement('div'); h.className = 'y-grup'; h.textContent = g; box.append(h); }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'y-yer' + (y.ad === secili ? ' sec' : ''); const a = document.createElement('span'); a.textContent = y.ad; b.append(a);
      if (y.yil) { const s = document.createElement('small'); s.textContent = y.yil; b.append(s); }
      b.onclick = () => { secili = y.ad; box.querySelectorAll('.sec').forEach((e) => e.classList.remove('sec')); b.classList.add('sec'); M.__git(y); if (innerWidth < 700) panels.kapat(); };
      box.append(b);
    }
    if (!box.firstChild) { const h = document.createElement('div'); h.className = 'y-yok'; h.textContent = 'Bu adla bir yer yok.'; box.append(h); }
  };
  q.addEventListener('input', () => { ciz(); box.scrollTop = 0; });
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const b = box.querySelector('.y-yer'); if (b) { b.click(); q.blur(); } } });
  panels.ekle(btn, p, () => { if (innerWidth >= 700) q.focus(); });
  return (L) => { Y = yerListesi(L); M.__yerler = Y; ciz(); };
}
