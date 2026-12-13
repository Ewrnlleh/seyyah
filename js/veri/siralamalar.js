/* Sıralama oyunlarının verileri */
window.VERI = window.VERI || {};

/* Osmanlı padişahları: [ad, tahta çıkış yılı, kısa not] (sıra = dizideki yer) */
VERI.padisahlar = [
  ["Osman Gazi", 1299, "Devletin kurucusu."],
  ["Orhan Gazi", 1324, "Bursa'yı alıp başkent yaptı."],
  ["I. Murat", 1362, "Edirne'yi başkent yaptı."],
  ["Yıldırım Bayezid", 1389, "Ankara Savaşı'nda Timur'a yenildi."],
  ["Çelebi Mehmet", 1413, "Fetret Devri'ni bitirdi."],
  ["II. Murat", 1421, "Varna ve II. Kosova zaferlerini kazandı."],
  ["Fatih Sultan Mehmet", 1451, "İstanbul'u fethetti (1453)."],
  ["II. Bayezid", 1481, "İspanya'dan kovulan Yahudileri Osmanlı topraklarına kabul etti."],
  ["Yavuz Sultan Selim", 1512, "Halifelik onun döneminde Osmanlı'ya geçti."],
  ["Kanuni Sultan Süleyman", 1520, "46 yılla en uzun süre tahtta kalan padişah."],
  ["II. Selim", 1566, "Kıbrıs onun döneminde alındı (1571)."],
  ["III. Murat", 1574, "Ferhat Paşa Antlaşması onun döneminde imzalandı."],
  ["III. Mehmet", 1595, "Haçova Meydan Muharebesi'ne bizzat katıldı."],
  ["I. Ahmet", 1603, "Sultanahmet Camii'ni yaptırdı."],
  ["I. Mustafa", 1617, "İki kez tahta çıkıp indirildi."],
  ["II. Osman (Genç Osman)", 1618, "Yeniçeriler tarafından öldürülen ilk padişah."],
  ["IV. Murat", 1623, "Bağdat'ı geri aldı (1638)."],
  ["Sultan İbrahim", 1640, "Girit Seferi onun döneminde başladı."],
  ["IV. Mehmet", 1648, "II. Viyana Kuşatması onun döneminde yapıldı."],
  ["II. Süleyman", 1687, "Kısa saltanatı Kutsal İttifak savaşlarıyla geçti."],
  ["II. Ahmet", 1691, "Saltanatı dört yıl sürdü."],
  ["II. Mustafa", 1695, "Karlofça Antlaşması onun döneminde imzalandı."],
  ["III. Ahmet", 1703, "Lale Devri onun dönemidir."],
  ["I. Mahmut", 1730, "Belgrad Antlaşması onun döneminde imzalandı."],
  ["III. Osman", 1754, "Üç yıl tahtta kaldı."],
  ["III. Mustafa", 1757, "Çeşme Baskını onun döneminde yaşandı."],
  ["I. Abdülhamit", 1774, "Küçük Kaynarca Antlaşması onun döneminde imzalandı."],
  ["III. Selim", 1789, "Nizam-ı Cedit ordusunu kurdu."],
  ["IV. Mustafa", 1807, "Bir yıldan kısa süre tahtta kaldı."],
  ["II. Mahmut", 1808, "Yeniçeri Ocağı'nı kaldırdı."],
  ["Abdülmecid", 1839, "Tanzimat Fermanı ilan edildi."],
  ["Abdülaziz", 1861, "Avrupa gezisine çıkan ilk padişah."],
  ["V. Murat", 1876, "Yalnızca 93 gün tahtta kaldı."],
  ["II. Abdülhamit", 1876, "I. Meşrutiyet ilan edildi."],
  ["V. Mehmet Reşat", 1909, "I. Dünya Savaşı onun döneminde yaşandı."],
  ["VI. Mehmet Vahdettin", 1918, "Son Osmanlı padişahı."]
].map(function (p, i) {
  return { id: "p" + i, ad: p[0], sira: i + 1, yil: p[1], bilgi: p[2] };
});

/* Türk devletleri: [ad, kuruluş yılı, kısa not] ("~" yaklaşık tarih) */
VERI.turkDevletleri = [
  ["Asya Hun Devleti", -220, "Mete Han döneminde en güçlü çağını yaşadı."],
  ["Avrupa Hun Devleti", 375, "Kavimler Göçü'nü başlattı."],
  ["I. Kök Türk Kağanlığı", 552, "'Türk' adını devlet adı olarak kullanan ilk devlet."],
  ["Hazar Kağanlığı", 630, "~ yaklaşık tarih. Ticaret yolları üzerinde güçlü bir devletti."],
  ["II. Kök Türk Kağanlığı", 682, "Orhun Yazıtları bu dönemde dikildi."],
  ["Uygur Kağanlığı", 744, "Yerleşik hayata geçen ilk Türk devletlerinden."],
  ["Karahanlılar", 840, "~ yaklaşık tarih. İslamiyet'i kabul eden ilk Türk devletlerinden."],
  ["Tolunoğulları", 868, "Mısır'da kurulan ilk Türk devleti."],
  ["Gazneliler", 963, "Gazneli Mahmut döneminde Hindistan'a seferler yapıldı."],
  ["Büyük Selçuklu Devleti", 1040, "Dandanakan Savaşı'ndan sonra kuruldu."],
  ["Anadolu Selçuklu Devleti", 1077, "İznik'i başkent yaparak kuruldu."],
  ["Harzemşahlar", 1097, "~ yaklaşık tarih. Moğol saldırılarıyla yıkıldı."],
  ["Memlükler (Türk)", 1250, "Mısır'da kuruldu; Moğolları Ayn Calut'ta durdurdu."],
  ["Osmanlı Devleti", 1299, "600 yılı aşkın yaşadı."],
  ["Timur İmparatorluğu", 1370, "Başkenti Semerkant'tı."],
  ["Kırım Hanlığı", 1441, "Altın Orda'dan ayrılarak kuruldu."],
  ["Babür İmparatorluğu", 1526, "Hindistan'da kuruldu."],
  ["Türkiye Cumhuriyeti", 1923, "29 Ekim 1923'te ilan edildi."]
].map(function (d, i) {
  return { id: "d" + i, ad: d[0], yil: d[1], bilgi: d[2] };
});

/* Ülkelerin yaklaşık nüfusu (milyon, 2024) ve yüzölçümü (bin km²).
   Bilinmeyen ya da tartışmalı değerler null. Oyun yalnızca birbirinden belirgin
   farklı değerleri karşılaştırdığı için yuvarlak sayılar yeterlidir. */
VERI.ulkeSayilari = {
  "Çin": [1410, 9597], "Hindistan": [1440, 3287], "Amerika Birleşik Devletleri": [340, 9834],
  "Endonezya": [281, 1905], "Pakistan": [245, null], "Nijerya": [227, 924], "Brezilya": [212, 8516],
  "Bangladeş": [173, 148], "Rusya": [144, 17098], "Etiyopya": [129, 1104], "Meksika": [130, 1964],
  "Japonya": [124, 378], "Mısır": [114, 1002], "Filipinler": [115, 300],
  "Demokratik Kongo Cumhuriyeti": [106, 2345], "Vietnam": [100, 331], "İran": [90, 1648],
  "Türkiye": [85, 784], "Almanya": [84, 357], "Tayland": [71, 513], "Birleşik Krallık": [69, 243],
  "Fransa": [68, 552], "Tanzanya": [68, 945], "Güney Afrika": [63, 1221], "İtalya": [59, 301],
  "Kenya": [56, 580], "Myanmar": [54, 677], "Kolombiya": [53, 1142], "Güney Kore": [52, 100],
  "Sudan": [50, 1886], "İspanya": [48, 506], "Arjantin": [46, 2780], "Cezayir": [46, 2382],
  "Irak": [46, 438], "Afganistan": [42, 653], "Kanada": [40, 9985], "Polonya": [37, 313],
  "Angola": [37, 1247], "Özbekistan": [36, 449], "Malezya": [35, 330], "Peru": [34, 1285],
  "Suudi Arabistan": [33, 2150], "Venezuela": [28, 916], "Avustralya": [27, 7692], "Nijer": [27, 1267],
  "Mali": [23, 1240], "Kazakistan": [20, 2725], "Şili": [20, 756], "Çad": [19, 1284],
  "Hollanda": [18, 42], "Bolivya": [12.4, 1099], "Belçika": [11.8, 31], "Küba": [11, 110],
  "İsveç": [10.6, 450], "Portekiz": [10.6, 92], "Yunanistan": [10.4, 132], "Azerbaycan": [10.2, 87],
  "Macaristan": [9.6, 93], "Avusturya": [9.2, 84], "İsviçre": [9, 41], "Libya": [7.4, 1760],
  "Danimarka": [6, 43], "Finlandiya": [5.6, 338], "Norveç": [5.5, 385], "Yeni Zelanda": [5.3, 268],
  "Moğolistan": [3.5, 1564]
};
