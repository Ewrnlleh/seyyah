/* Tarih olayları
   [yıl, olay, kategori, kısa bilgi]
   yıl: MÖ (milattan önce) yıllar eksi sayıdır: -334 = MÖ 334
   kategori: T = Türk tarihi · D = Dünya tarihi
   ~ işaretli bilgiler yaklaşık tarihlerdir. */
window.VERI = window.VERI || {};

VERI.olaylar = [
  // ---------- İlk Çağ ----------
  [-3200, "Sümerler yazıyı (çivi yazısı) buldu", "D", "Yazının bulunuşu tarih çağlarını başlatır. (~ yaklaşık tarih)"],
  [-2560, "Mısır'da Keops Piramidi tamamlandı", "D", "Antik Dünyanın Yedi Harikası'ndan günümüze ulaşan tek yapıdır. (~ yaklaşık tarih)"],
  [-1754, "Hammurabi Kanunları yazıldı", "D", "Babil Kralı Hammurabi'nin kanunları bilinen en eski yazılı kanunlardandır. (~ yaklaşık tarih)"],
  [-1259, "Kadeş Antlaşması imzalandı", "D", "Hititler ile Mısır arasında imzalanan, bilinen en eski yazılı antlaşmalardandır."],
  [-776, "İlk Antik Olimpiyat Oyunları düzenlendi", "D", "Antik Yunan'da Olimpia kentinde Zeus onuruna yapıldı."],
  [-753, "Roma şehri kuruldu (efsaneye göre)", "D", "Efsaneye göre Roma'yı ikiz kardeşler Romulus ve Remus kurdu."],
  [-334, "Büyük İskender Anadolu'ya geçti", "D", "Granikos (Biga Çayı) kıyısında Perslere karşı ilk büyük zaferini kazandı."],
  [-221, "Çin, Qin Hanedanı altında birleşti", "D", "İlk imparator Qin Shi Huang, Çin Seddi'nin parçalarını birleştirmeye başladı."],
  [-209, "Mete Han, Asya Hun Devleti'nin başına geçti", "T", "Mete Han ordusunu onlu sisteme göre düzenledi; bu sistem birçok orduya örnek oldu."],
  [-44, "Jül Sezar öldürüldü", "D", "Sezar'ın ölümünden sonra Roma, cumhuriyetten imparatorluğa geçti."],
  [330, "Konstantinopolis Roma'nın başkenti oldu", "D", "İmparator I. Konstantin şehri 'Yeni Roma' adıyla başkent yaptı."],
  [375, "Kavimler Göçü başladı", "T", "Hunların batıya ilerlemesiyle başlayan göçler Avrupa'nın siyasi haritasını değiştirdi."],
  [395, "Roma İmparatorluğu ikiye ayrıldı", "D", "İmparatorluk Doğu Roma (Bizans) ve Batı Roma olarak bölündü."],
  [453, "Avrupa Hun Hükümdarı Attila öldü", "T", "Attila'nın ölümünden sonra Avrupa Hun Devleti kısa sürede dağıldı."],

  // ---------- Orta Çağ ----------
  [476, "Batı Roma İmparatorluğu yıkıldı", "D", "Bu olay genellikle Orta Çağ'ın başlangıcı kabul edilir."],
  [552, "Göktürk Devleti kuruldu", "T", "Bumin Kağan'ın kurduğu Göktürkler, 'Türk' adını devlet adı olarak kullanan ilk devlettir."],
  [622, "Hicret: Mekke'den Medine'ye göç", "D", "Hicret, Hicri takvimin başlangıcı kabul edilir."],
  [732, "Kül Tigin Yazıtı dikildi", "T", "Orhun Yazıtları, Türk adının ve Türk alfabesinin geçtiği ilk yazılı belgelerdendir."],
  [744, "Uygur Devleti kuruldu", "T", "Uygurlar yerleşik hayata geçen ve kâğıt kullanan ilk Türk topluluklarındandır."],
  [751, "Talas Savaşı yapıldı", "T", "Abbasiler, Karlukların desteğiyle Çin'i yendi; Türklerin Müslüman oluşu hızlandı."],
  [800, "Şarlman imparator ilan edildi", "D", "Frank Kralı Şarlman, Papa tarafından imparator olarak taç giydi."],
  [840, "Karahanlı Devleti kuruldu", "T", "Karahanlılar, İslamiyet'i resmî din olarak kabul eden ilk Türk devletlerindendir. (~ yaklaşık tarih)"],
  [1040, "Dandanakan Savaşı", "T", "Selçuklular Gaznelileri yendi ve Büyük Selçuklu Devleti kuruldu."],
  [1071, "Malazgirt Meydan Muharebesi", "T", "Sultan Alparslan Bizans'ı yendi; Anadolu'nun kapıları Türklere açıldı."],
  [1075, "Türkiye Selçuklu Devleti kuruldu", "T", "Kutalmışoğlu Süleyman Şah kurdu; ilk başkenti İznik'tir."],
  [1096, "Birinci Haçlı Seferi başladı", "D", "Haçlı Seferleri yaklaşık 200 yıl sürdü."],
  [1176, "Miryokefalon Savaşı", "T", "II. Kılıç Arslan'ın zaferiyle Anadolu'nun Türk yurdu olduğu kesinleşti."],
  [1206, "Cengiz Han Moğolları birleştirdi", "D", "Moğol İmparatorluğu tarihin en geniş kara imparatorluğu oldu."],
  [1215, "Magna Carta imzalandı", "D", "İngiltere'de kralın yetkilerini sınırlayan ilk önemli belgedir."],
  [1243, "Kösedağ Savaşı", "T", "Moğollara yenilen Türkiye Selçukluları dağılma sürecine girdi."],
  [1277, "Karamanoğlu Mehmet Bey'in Türkçe fermanı", "T", "Divanda, dergâhta, mecliste Türkçe dışında dil kullanılmaması emredildi."],
  [1299, "Osmanlı Beyliği kuruldu", "T", "Osman Bey'in Söğüt çevresinde kurduğu beylik bir cihan devletine dönüştü."],
  [1326, "Bursa fethedildi", "T", "Orhan Bey döneminde alınan Bursa, Osmanlı'nın başkenti oldu."],
  [1389, "I. Kosova Savaşı", "T", "Osmanlılar Balkan ittifakını yendi; Sultan I. Murat savaş alanında şehit oldu."],
  [1396, "Niğbolu Savaşı", "T", "Yıldırım Bayezid büyük bir Haçlı ordusunu yendi."],
  [1402, "Ankara Savaşı", "T", "Timur, Yıldırım Bayezid'i yendi; Osmanlı'da Fetret Devri başladı."],

  // ---------- Yeni Çağ ----------
  [1453, "İstanbul'un Fethi", "T", "Fatih Sultan Mehmet İstanbul'u aldı; bu olay Yeni Çağ'ın başlangıcı kabul edilir."],
  [1492, "Kristof Kolomb Amerika'ya ulaştı", "D", "Kolomb Hindistan'a vardığını sanıyordu; Coğrafi Keşifler hız kazandı."],
  [1498, "Vasco da Gama Hindistan'a ulaştı", "D", "Ümit Burnu'nu dolaşarak Avrupa'dan Hindistan'a deniz yolunu açtı."],
  [1513, "Piri Reis dünya haritasını çizdi", "T", "Haritada Amerika kıyıları da yer alır; bugün Topkapı Sarayı'nda korunur."],
  [1514, "Çaldıran Savaşı", "T", "Yavuz Sultan Selim, Safevi hükümdarı Şah İsmail'i yendi."],
  [1517, "Ridaniye Savaşı: Mısır alındı", "T", "Memlükler yıkıldı, halifelik Osmanlılara geçti."],
  [1517, "Martin Luther 95 Tez'ini yayımladı", "D", "Reform hareketi başladı ve Protestanlık ortaya çıktı."],
  [1519, "Macellan dünya turuna çıktı", "D", "Dünyanın çevresini dolaşan ilk yolculuk 1522'de tamamlandı; Macellan yolda öldü."],
  [1526, "Mohaç Meydan Muharebesi", "T", "Kanuni Sultan Süleyman Macar ordusunu yaklaşık iki saatte yendi."],
  [1529, "I. Viyana Kuşatması", "T", "Kanuni döneminde yapılan kuşatma kış yaklaşınca kaldırıldı."],
  [1538, "Preveze Deniz Savaşı", "T", "Barbaros Hayreddin Paşa Haçlı donanmasını yendi; Akdeniz'de Osmanlı üstünlüğü kuruldu."],
  [1571, "İnebahtı Deniz Savaşı", "T", "Osmanlı donanması ağır yenildi ama bir yıl içinde yeniden kuruldu."],
  [1683, "II. Viyana Kuşatması", "T", "Merzifonlu Kara Mustafa Paşa'nın başarısız kuşatması büyük kayıpların başlangıcı oldu."],
  [1699, "Karlofça Antlaşması", "T", "Osmanlı ilk kez büyük çapta toprak kaybetti."],
  [1718, "Pasarofça Antlaşması: Lale Devri başladı", "T", "Lale Devri, Osmanlı'da batıya açılmanın ilk adımları sayılır."],
  [1727, "İbrahim Müteferrika ilk Türk matbaasını kurdu", "T", "Matbaada basılan ilk kitap Vankulu Lügati'dir (1729)."],
  [1774, "Küçük Kaynarca Antlaşması", "T", "Kırım Osmanlı'dan ayrıldı; Rusya Osmanlı'daki Ortodokslar üzerinde hak iddia etti."],
  [1776, "ABD Bağımsızlık Bildirgesi", "D", "4 Temmuz 1776'da 13 koloni İngiltere'den bağımsızlığını ilan etti."],

  // ---------- Yakın Çağ ----------
  [1789, "Fransız İhtilali", "D", "Eşitlik, özgürlük ve milliyetçilik fikirlerini yaydı; Yakın Çağ'ı başlattı."],
  [1826, "Yeniçeri Ocağı kaldırıldı", "T", "II. Mahmut'un bu icraatına 'Vaka-i Hayriye' (hayırlı olay) denir."],
  [1839, "Tanzimat Fermanı ilan edildi", "T", "Gülhane Parkı'nda okunan ferman can, mal ve namus güvenliğini güvenceye aldı."],
  [1853, "Kırım Savaşı başladı", "T", "Osmanlı, İngiltere ve Fransa ile birlikte Rusya'ya karşı savaştı; ilk dış borç bu savaşta alındı."],
  [1856, "Islahat Fermanı ilan edildi", "T", "Gayrimüslimlere Müslümanlarla eşit haklar tanındı."],
  [1869, "Süveyş Kanalı açıldı", "D", "Akdeniz'i Kızıldeniz'e bağlayarak Avrupa–Asya deniz yolunu kısalttı."],
  [1876, "I. Meşrutiyet: Kanun-i Esasi ilan edildi", "T", "Osmanlı'nın ilk anayasası Kanun-i Esasi yürürlüğe girdi."],
  [1877, "93 Harbi (Osmanlı–Rus Savaşı)", "T", "Rumi takvimde 1293 yılına denk geldiği için '93 Harbi' denir."],
  [1879, "Edison uzun ömürlü ampulü geliştirdi", "D", "Elektrikli aydınlatma kısa sürede şehirlere yayıldı."],
  [1903, "Wright Kardeşler ilk motorlu uçuşu yaptı", "D", "İlk uçuş yalnızca 12 saniye sürdü."],
  [1908, "II. Meşrutiyet ilan edildi", "T", "İttihat ve Terakki'nin baskısıyla anayasa yeniden yürürlüğe girdi."],
  [1911, "Trablusgarp Savaşı", "T", "Mustafa Kemal, Derne ve Tobruk'ta İtalyanlara karşı savaştı."],
  [1912, "Balkan Savaşları başladı", "T", "Osmanlı, Balkanlar'daki topraklarının büyük bölümünü kaybetti."],
  [1914, "I. Dünya Savaşı başladı", "D", "Avusturya-Macaristan veliahdının Saraybosna'da öldürülmesiyle başladı."],
  [1915, "Çanakkale Deniz Zaferi", "T", "18 Mart 1915'te İtilaf donanması Boğaz'ı geçemedi."],
  [1918, "Mondros Ateşkes Antlaşması", "T", "Osmanlı I. Dünya Savaşı'ndan yenik çekildi; işgaller başladı."],
  [1919, "Mustafa Kemal Samsun'a çıktı", "T", "19 Mayıs 1919, Millî Mücadele'nin başlangıcı kabul edilir."],
  [1919, "Sivas Kongresi toplandı", "T", "Bütün cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adı altında birleşti."],
  [1920, "TBMM açıldı", "T", "23 Nisan 1920'de Ankara'da açıldı; bu gün Ulusal Egemenlik ve Çocuk Bayramı'dır."],
  [1920, "Sevr Antlaşması imzalandı", "T", "TBMM tarafından tanınmadı ve hiçbir zaman uygulanamadı."],
  [1921, "Sakarya Meydan Muharebesi", "T", "22 gün 22 gece süren savaştan sonra Mustafa Kemal'e Gazi unvanı verildi."],
  [1922, "Büyük Taarruz ve Başkomutanlık Meydan Muharebesi", "T", "30 Ağustos 1922 zaferi Zafer Bayramı olarak kutlanır."],
  [1922, "Saltanat kaldırıldı", "T", "1 Kasım 1922'de Osmanlı saltanatı sona erdi."],
  [1923, "Lozan Antlaşması imzalandı", "T", "24 Temmuz 1923'te yeni Türk devletinin bağımsızlığı uluslararası alanda tanındı."],
  [1923, "Cumhuriyet ilan edildi", "T", "29 Ekim 1923'te ilan edildi; Mustafa Kemal ilk cumhurbaşkanı seçildi."],
  [1924, "Halifelik kaldırıldı", "T", "3 Mart 1924'te halifelik kaldırıldı; aynı gün Tevhid-i Tedrisat Kanunu kabul edildi."],
  [1926, "Türk Medeni Kanunu kabul edildi", "T", "Kadın ve erkeğe miras ve boşanmada eşit haklar tanındı."],
  [1928, "Harf Devrimi: yeni Türk alfabesi", "T", "1 Kasım 1928'de Latin harflerine dayanan yeni alfabe kabul edildi."],
  [1928, "Penisilin keşfedildi", "D", "Alexander Fleming'in keşfi ilk antibiyotiğin yolunu açtı."],
  [1930, "Kadınlara belediye seçimlerinde oy hakkı verildi", "T", "Kadınlar ilk kez yerel seçimlerde seçme ve seçilme hakkı kazandı."],
  [1934, "Kadınlara milletvekili seçme ve seçilme hakkı verildi", "T", "Türkiye bu hakkı Fransa ve İtalya gibi birçok Avrupa ülkesinden önce tanıdı."],
  [1934, "Soyadı Kanunu çıkarıldı", "T", "TBMM, Mustafa Kemal'e 'Atatürk' soyadını verdi."],
  [1936, "Montrö Boğazlar Sözleşmesi", "T", "Türkiye, Boğazlar üzerinde tam egemenlik kazandı."],
  [1939, "Hatay Türkiye'ye katıldı", "T", "Hatay Devleti meclisi 29 Haziran 1939'da Türkiye'ye katılma kararı aldı."],
  [1939, "II. Dünya Savaşı başladı", "D", "Almanya'nın 1 Eylül 1939'da Polonya'ya saldırmasıyla başladı."],
  [1945, "Birleşmiş Milletler kuruldu", "D", "Barışı korumak amacıyla kuruldu; Türkiye kurucu üyelerdendir."],
  [1952, "Türkiye NATO'ya katıldı", "T", "Kore Savaşı'na asker göndermesinin ardından Türkiye NATO üyesi oldu."],
  [1957, "İlk yapay uydu Sputnik fırlatıldı", "D", "Sovyetler Birliği'nin fırlattığı uyduyla Uzay Çağı başladı."],
  [1969, "İnsan Ay'a ayak bastı", "D", "Apollo 11 ile Neil Armstrong Ay'a ilk adımı atan insan oldu."],
  [1989, "Berlin Duvarı yıkıldı", "D", "Doğu ile Batı'yı ayıran duvarın yıkılışı Soğuk Savaş'ın sonunu simgeler."],
  [1991, "Sovyetler Birliği dağıldı", "D", "Azerbaycan, Kazakistan, Kırgızistan, Özbekistan ve Türkmenistan bağımsız oldu."]
].map(function (s, i) {
  return { id: i, yil: s[0], ad: s[1], kategori: s[2] === "T" ? "Türk Tarihi" : "Dünya Tarihi", bilgi: s[3] };
});

/* Türk tarih kitaplarındaki çağ ayrımı */
VERI.caglar = [
  { ad: "İlk Çağ", bas: -3500, son: 476, aciklama: "Yazının bulunuşundan Batı Roma'nın yıkılışına (476)" },
  { ad: "Orta Çağ", bas: 476, son: 1453, aciklama: "Batı Roma'nın yıkılışından İstanbul'un Fethi'ne (1453)" },
  { ad: "Yeni Çağ", bas: 1453, son: 1789, aciklama: "İstanbul'un Fethi'nden Fransız İhtilali'ne (1789)" },
  { ad: "Yakın Çağ", bas: 1789, son: new Date().getFullYear(), aciklama: "Fransız İhtilali'nden günümüze" }
];

VERI.cagBul = function (yil) {
  for (var i = 0; i < VERI.caglar.length - 1; i++) {
    if (yil < VERI.caglar[i].son) return VERI.caglar[i];
  }
  return VERI.caglar[VERI.caglar.length - 1];
};

/* -334 → "MÖ 334", 1453 → "1453" */
VERI.yilYaz = function (yil) {
  return yil < 0 ? "MÖ " + Math.abs(yil) : String(yil);
};
