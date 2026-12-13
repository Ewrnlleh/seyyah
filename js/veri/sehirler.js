/* Dünyanın büyük ve ünlü şehirleri (başkent olmayanlar)
   [ad, ülke, kıta grubu (VERI.kitalar'daki id), enlem, boylam, kısa bilgi] */
window.VERI = window.VERI || {};

VERI.sehirler = [
  // ---------- Avrupa ----------
  ["İstanbul", "Türkiye", "Avrupa", 41.01, 28.98, "İki kıtaya yayılan, Türkiye'nin en kalabalık şehri."],
  ["Barselona", "İspanya", "Avrupa", 41.39, 2.17, "Gaudí'nin Sagrada Familia'sıyla ünlü Akdeniz şehri."],
  ["Milano", "İtalya", "Avrupa", 45.46, 9.19, "İtalya'nın moda ve ekonomi merkezi."],
  ["Venedik", "İtalya", "Avrupa", 45.44, 12.32, "Kanallarla örülü, gondollarıyla ünlü lagün şehri."],
  ["Napoli", "İtalya", "Avrupa", 40.85, 14.27, "Vezüv Yanardağı'nın eteğinde; pizzanın doğduğu şehir."],
  ["Münih", "Almanya", "Avrupa", 48.14, 11.58, "Bavyera'nın merkezi; Oktoberfest ile bilinir."],
  ["Hamburg", "Almanya", "Avrupa", 53.55, 9.99, "Almanya'nın en büyük limanı."],
  ["Frankfurt", "Almanya", "Avrupa", 50.11, 8.68, "Avrupa Merkez Bankası'na ev sahipliği yapan finans merkezi."],
  ["Marsilya", "Fransa", "Avrupa", 43.30, 5.37, "Fransa'nın en büyük Akdeniz limanı."],
  ["Lyon", "Fransa", "Avrupa", 45.76, 4.84, "Rhône ve Saône nehirlerinin birleştiği, mutfağıyla ünlü şehir."],
  ["Manchester", "Birleşik Krallık", "Avrupa", 53.48, -2.24, "Sanayi Devrimi'nin öncü şehirlerinden."],
  ["Edinburgh", "Birleşik Krallık", "Avrupa", 55.95, -3.19, "İskoçya'nın başkenti; tepedeki kalesiyle ünlü."],
  ["Sankt Petersburg", "Rusya", "Avrupa", 59.94, 30.31, "Çar I. Petro'nun kurduğu, 'Kuzeyin Venediği'."],
  ["Selanik", "Yunanistan", "Avrupa", 40.64, 22.94, "Mustafa Kemal Atatürk'ün doğduğu şehir."],
  ["Porto", "Portekiz", "Avrupa", 41.15, -8.61, "Douro Nehri kıyısında, Portekiz'in ikinci büyük şehri."],
  ["Cenevre", "İsviçre", "Avrupa", 46.20, 6.14, "Birçok uluslararası kuruluşa ev sahipliği yapar."],
  ["Zürih", "İsviçre", "Avrupa", 47.37, 8.54, "İsviçre'nin en kalabalık şehri ve bankacılık merkezi."],
  ["Krakov", "Polonya", "Avrupa", 50.06, 19.94, "Polonya'nın eski başkenti; tarihî merkezi UNESCO listesinde."],

  // ---------- Asya ----------
  ["Şanghay", "Çin", "Asya", 31.23, 121.47, "Çin'in en kalabalık şehri ve dünyanın en işlek limanlarından."],
  ["Hong Kong", "Çin", "Asya", 22.32, 114.17, "Gökdelenleriyle ünlü, 1997'ye kadar İngiliz yönetimindeydi."],
  ["Guangzhou", "Çin", "Asya", 23.13, 113.26, "Tarihî adı Kanton; İnci Nehri deltasında."],
  ["Mumbai", "Hindistan", "Asya", 19.08, 72.88, "Hindistan'ın en kalabalık şehri; Bollywood'un merkezi."],
  ["Kalküta", "Hindistan", "Asya", 22.57, 88.36, "Ganj deltasında, İngiliz Hindistanı'nın eski başkenti."],
  ["Karaçi", "Pakistan", "Asya", 24.86, 67.01, "Pakistan'ın en büyük şehri ve limanı."],
  ["Dubai", "Birleşik Arap Emirlikleri", "Asya", 25.20, 55.27, "Dünyanın en yüksek binası Burç Halife burada."],
  ["Mekke", "Suudi Arabistan", "Asya", 21.39, 39.86, "Kâbe'nin bulunduğu, İslam'ın en kutsal şehri."],
  ["Osaka", "Japonya", "Asya", 34.69, 135.50, "Japonya'nın mutfağıyla ünlü ikinci büyük kenti."],
  ["Busan", "Güney Kore", "Asya", 35.18, 129.08, "Güney Kore'nin en büyük limanı."],
  ["Ho Chi Minh Kenti", "Vietnam", "Asya", 10.82, 106.63, "Eski adı Saygon; Vietnam'ın en kalabalık şehri."],
  ["Semerkant", "Özbekistan", "Asya", 39.65, 66.96, "İpek Yolu üzerinde, Timur'un başkenti."],
  ["Almatı", "Kazakistan", "Asya", 43.24, 76.89, "Kazakistan'ın en büyük şehri ve eski başkenti."],
  ["Tebriz", "İran", "Asya", 38.08, 46.29, "Azerbaycan Türklerinin yoğun yaşadığı tarihî ticaret şehri."],
  ["Halep", "Suriye", "Asya", 36.20, 37.13, "Dünyanın en eski yerleşim yerlerinden biri."],

  // ---------- Afrika ----------
  ["Lagos", "Nijerya", "Afrika", 6.52, 3.38, "Afrika'nın en kalabalık şehirlerinden."],
  ["Johannesburg", "Güney Afrika", "Afrika", -26.20, 28.05, "Altın madenleri üzerinde kurulan ekonomi merkezi."],
  ["Cape Town", "Güney Afrika", "Afrika", -33.92, 18.42, "Masa Dağı'nın eteğinde, Ümit Burnu'na yakın."],
  ["Kazablanka", "Fas", "Afrika", 33.57, -7.59, "Fas'ın en büyük şehri ve limanı."],
  ["Marakeş", "Fas", "Afrika", 31.63, -8.01, "Kırmızı surları ve çarşılarıyla ünlü."],
  ["İskenderiye", "Mısır", "Afrika", 31.20, 29.92, "Büyük İskender'in kurduğu, ünlü kütüphanesiyle bilinen şehir."],
  ["Mombasa", "Kenya", "Afrika", -4.04, 39.67, "Kenya'nın Hint Okyanusu kıyısındaki ana limanı."],
  ["Zanzibar", "Tanzanya", "Afrika", -6.16, 39.19, "Baharat adası; Taş Şehir'i UNESCO listesinde."],

  // ---------- Amerika ----------
  ["New York", "Amerika Birleşik Devletleri", "Amerika", 40.71, -74.01, "Özgürlük Heykeli ve Birleşmiş Milletler merkezi burada."],
  ["Los Angeles", "Amerika Birleşik Devletleri", "Amerika", 34.05, -118.24, "Hollywood'un bulunduğu sinema başkenti."],
  ["Chicago", "Amerika Birleşik Devletleri", "Amerika", 41.88, -87.63, "Michigan Gölü kıyısında, gökdelenlerin doğduğu şehir."],
  ["San Francisco", "Amerika Birleşik Devletleri", "Amerika", 37.77, -122.42, "Golden Gate Köprüsü ile ünlü."],
  ["Miami", "Amerika Birleşik Devletleri", "Amerika", 25.76, -80.19, "Florida'nın güneyinde, plajlarıyla ünlü."],
  ["Houston", "Amerika Birleşik Devletleri", "Amerika", 29.76, -95.37, "NASA'nın uzay görevleri kontrol merkezi burada."],
  ["New Orleans", "Amerika Birleşik Devletleri", "Amerika", 29.95, -90.07, "Mississippi deltasında, cazın doğduğu şehir."],
  ["Honolulu", "Amerika Birleşik Devletleri", "Amerika", 21.31, -157.86, "Pasifik'in ortasındaki Hawaii adalarının merkezi."],
  ["Toronto", "Kanada", "Amerika", 43.65, -79.38, "Kanada'nın en kalabalık şehri."],
  ["Vancouver", "Kanada", "Amerika", 49.28, -123.12, "Pasifik kıyısında, dağlarla çevrili liman şehri."],
  ["Montreal", "Kanada", "Amerika", 45.50, -73.57, "Fransızcanın konuşulduğu en büyük Kanada şehri."],
  ["Rio de Janeiro", "Brezilya", "Amerika", -22.91, -43.17, "Kurtarıcı İsa heykeli ve karnavalıyla ünlü."],
  ["São Paulo", "Brezilya", "Amerika", -23.55, -46.63, "Güney Amerika'nın en kalabalık şehri."],
  ["Guadalajara", "Meksika", "Amerika", 20.66, -103.35, "Mariachi müziğinin doğduğu şehir."],
  ["Medellín", "Kolombiya", "Amerika", 6.24, -75.58, "'Sonsuz bahar şehri' olarak anılır."],
  ["Cusco", "Peru", "Amerika", -13.53, -71.97, "İnka İmparatorluğu'nun başkenti; Machu Picchu'ya yakın."],

  // ---------- Okyanusya ----------
  ["Sidney", "Avustralya", "Okyanusya", -33.87, 151.21, "Opera binasıyla ünlü, Avustralya'nın en büyük şehri."],
  ["Melbourne", "Avustralya", "Okyanusya", -37.81, 144.96, "Avustralya'nın ikinci büyük şehri; Avustralya Açık burada oynanır."],
  ["Perth", "Avustralya", "Okyanusya", -31.95, 115.86, "Dünyanın en izole büyük şehirlerinden."],
  ["Brisbane", "Avustralya", "Okyanusya", -27.47, 153.03, "Queensland eyaletinin merkezi."],
  ["Auckland", "Yeni Zelanda", "Okyanusya", -36.85, 174.76, "Yeni Zelanda'nın en kalabalık şehri."]
].map(function (s, i) {
  return { id: i, ad: s[0], ulke: s[1], kita: s[2], enlem: s[3], boylam: s[4], bilgi: s[5] };
});
