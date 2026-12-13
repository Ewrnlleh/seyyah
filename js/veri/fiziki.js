/* Fiziki coğrafya: dağlar, ovalar, göller, akarsular, denizler
   [ad, tür, noktalar, bilgi, (isteğe bağlı) yarıçap km, (isteğe bağlı) etiketin konacağı [enlem, boylam]]
   noktalar: [[enlem, boylam], ...]: tek nokta bir zirve ya da göl merkezi,
   birden çok nokta bir akarsu (kaynaktan ağza) ya da sıradağ hattıdır.
   Yarıçap, büyük göl ve denizlerde "bu alanın içi doğru sayılır" demektir.
   Koordinatlar yaklaşıktır; oyun uzaklığa göre puan verdiği için yeterlidir. */
window.VERI = window.VERI || {};

/* Tür → konu grubu ve simge */
VERI.fizikiTurler = {
  "dağ": { grup: "yer", ikon: "🏔️" },
  "sıradağ": { grup: "yer", ikon: "⛰️" },
  "ova": { grup: "yer", ikon: "🌾" },
  "göl": { grup: "su", ikon: "💧" },
  "akarsu": { grup: "su", ikon: "🌊" },
  "şelale": { grup: "su", ikon: "💦" },
  "deniz": { grup: "kiyi", ikon: "🌊" },
  "okyanus": { grup: "kiyi", ikon: "🌐" },
  "boğaz": { grup: "kiyi", ikon: "⚓" },
  "körfez": { grup: "kiyi", ikon: "⛵" },
  "ada": { grup: "kiyi", ikon: "🏝️" },
  "yarımada": { grup: "kiyi", ikon: "🗺️" }
};

(function () {
  const yap = (s) => ({ ad: s[0], tur: s[1], noktalar: s[2], bilgi: s[3], r: s[4] || 0, etiket: s[5] || null });

  VERI.fizikiTurkiye = [
    // ---------- Dağlar ----------
    ["Ağrı Dağı", "dağ", [[39.70, 44.30]], "5137 m ile Türkiye'nin en yüksek dağı; sönmüş bir yanardağ."],
    ["Erciyes Dağı", "dağ", [[38.53, 35.45]], "3917 m; İç Anadolu'nun en yüksek dağı, sönmüş yanardağ."],
    ["Süphan Dağı", "dağ", [[38.93, 42.83]], "4058 m; Van Gölü'nün kuzeyindeki sönmüş yanardağ."],
    ["Hasan Dağı", "dağ", [[38.13, 34.17]], "3268 m; Kapadokya'yı oluşturan tüfleri püskürten yanardağlardan."],
    ["Uludağ", "dağ", [[40.07, 29.22]], "2543 m; Marmara Bölgesi'nin en yüksek dağı."],
    ["Kaçkar Dağı", "dağ", [[40.83, 41.16]], "3937 m; Karadeniz Bölgesi'nin en yüksek noktası."],
    ["Palandöken Dağları", "dağ", [[39.84, 41.29]], "Erzurum'un hemen güneyinde, ünlü kayak merkezi."],
    ["Kaz Dağı (İda)", "dağ", [[39.70, 26.85]], "Oksijeni bol ormanlarıyla bilinen, mitolojideki İda Dağı."],
    ["Ilgaz Dağı", "dağ", [[41.07, 33.73]], "Batı Karadeniz'in iç kesiminde, millî park ve kayak merkezi."],
    ["Cilo Dağları (Uludoruk)", "dağ", [[37.49, 44.02]], "4135 m; Türkiye'nin buzullarının çoğu burada."],
    ["Nemrut Dağı (Adıyaman)", "dağ", [[37.98, 38.74]], "2134 m; zirvesinde Kommagene heykelleri var."],
    ["Karacadağ", "dağ", [[37.67, 39.83]], "Güneydoğu'da geniş, yayvan bir kalkan yanardağ."],
    ["Toros Dağları", "sıradağ", [[36.60, 29.90], [37.00, 31.60], [36.95, 32.80], [37.40, 34.60], [37.80, 35.20], [38.10, 37.00], [38.30, 38.60], [38.45, 40.30], [38.30, 42.20], [37.60, 43.60]],
      "Akdeniz kıyısına paralel uzanan sıradağlar; Batı, Orta ve Güneydoğu Toroslar diye ayrılır."],
    ["Kuzey Anadolu Dağları", "sıradağ", [[41.10, 31.20], [41.60, 33.20], [41.20, 35.20], [40.90, 36.90], [40.60, 38.50], [40.70, 40.00], [41.10, 41.80]],
      "Karadeniz kıyısına paralel uzanır; denizden gelen nemi tuttuğu için kıyı çok yağış alır."],

    // ---------- Ovalar ----------
    ["Çukurova", "ova", [[36.95, 35.40]], "Seyhan ve Ceyhan'ın oluşturduğu, Türkiye'nin en verimli ovalarından."],
    ["Konya Ovası", "ova", [[37.75, 32.70]], "Türkiye'nin en geniş ovası; tahıl ambarı."],
    ["Bafra Ovası", "ova", [[41.60, 35.90]], "Kızılırmak'ın denize döküldüğü yerde oluşan delta ovası."],
    ["Çarşamba Ovası", "ova", [[41.20, 36.70]], "Yeşilırmak'ın oluşturduğu delta ovası."],
    ["Harran Ovası", "ova", [[36.85, 39.00]], "GAP sulamasıyla pamuk ambarına dönüşen ova."],
    ["Muş Ovası", "ova", [[38.85, 41.60]], "Murat Nehri'nin geçtiği, Doğu Anadolu'nun geniş ovalarından."],
    ["Erzurum Ovası", "ova", [[39.95, 41.20]], "Yüksek ve soğuk bir ova; Karasu buradan doğar."],
    ["Iğdır Ovası", "ova", [[39.95, 44.00]], "Aras kıyısında, alçak olduğu için ılık; kayısı ve pamuk yetişir."],
    ["Ergene Ovası", "ova", [[41.20, 27.20]], "Trakya'nın ayçiçeği ve buğday ovası."],
    ["Amik Ovası", "ova", [[36.30, 36.40]], "Hatay'da, eskiden bir göl olan verimli ova."],

    // ---------- Göller ----------
    ["Van Gölü", "göl", [[38.65, 42.90]], "Türkiye'nin en büyük gölü; sodalı suyunda yalnızca inci kefali yaşar.", 45],
    ["Tuz Gölü", "göl", [[38.75, 33.35]], "Türkiye'nin ikinci büyük gölü; tuz ihtiyacının büyük kısmı buradan.", 30],
    ["Beyşehir Gölü", "göl", [[37.75, 31.50]], "Türkiye'nin en büyük tatlı su gölü.", 15],
    ["Eğirdir Gölü", "göl", [[37.95, 30.85]], "İkinci büyük tatlı su gölü; Isparta'nın içme suyu kaynağı.", 10],
    ["Atatürk Baraj Gölü", "göl", [[37.50, 38.50]], "Fırat üzerindeki, Türkiye'nin en büyük baraj gölü.", 20],
    ["Keban Baraj Gölü", "göl", [[38.85, 38.90]], "Fırat ve Murat'ın birleştiği yerde kurulan büyük baraj gölü.", 15],
    ["İznik Gölü", "göl", [[40.43, 29.55]], "Marmara Bölgesi'nin en büyük gölü.", 8],
    ["Burdur Gölü", "göl", [[37.72, 30.18]], "Tuzlu bir göl; nesli tehlikedeki dikkuyruk ördeğinin kışlağı.", 8],
    ["Manyas (Kuş) Gölü", "göl", [[40.20, 27.97]], "Kıyısındaki Kuşcenneti Millî Parkı ile ünlüdür.", 6],
    ["Uluabat Gölü", "göl", [[40.17, 28.60]], "Sığ ve kuş zengini bir göl; Ramsar alanıdır.", 6],
    ["Hazar Gölü", "göl", [[38.48, 39.40]], "Elazığ'da; Dicle Nehri'nin kaynaklarından.", 6],
    ["Akşehir Gölü", "göl", [[38.52, 31.43]], "Kuraklık ve aşırı su kullanımıyla büyük ölçüde kurudu.", 8],
    ["Çıldır Gölü", "göl", [[41.05, 43.25]], "Kışın donan yüzeyinde kızak ve balık avı yapılır.", 6],
    ["Salda Gölü", "göl", [[37.55, 29.68]], "Türkiye'nin en derin göllerinden; turkuaz suyu ve beyaz kıyısı var.", 4],

    // ---------- Akarsular ----------
    ["Kızılırmak", "akarsu", [[39.85, 38.35], [39.75, 37.05], [39.20, 35.90], [38.75, 34.90], [39.10, 33.90], [39.85, 33.45], [40.50, 34.00], [40.97, 34.80], [41.30, 35.60], [41.72, 35.95]],
      "Yaklaşık 1355 km; tamamı Türkiye'de olan en uzun akarsu. Karadeniz'e dökülür."],
    ["Yeşilırmak", "akarsu", [[40.05, 38.40], [40.30, 37.40], [40.32, 36.55], [40.39, 36.08], [40.65, 35.83], [40.90, 36.10], [41.20, 36.72], [41.37, 36.65]],
      "Tokat ve Amasya'dan geçip Çarşamba Ovası'nda Karadeniz'e ulaşır."],
    ["Sakarya Nehri", "akarsu", [[39.38, 31.03], [39.55, 31.90], [39.90, 31.60], [40.05, 30.50], [40.50, 30.17], [40.78, 30.40], [41.12, 30.65]],
      "Eskişehir'den doğar, büyük bir yay çizip Karadeniz'e dökülür."],
    ["Fırat", "akarsu", [[39.90, 41.30], [39.55, 39.70], [39.00, 38.80], [38.80, 38.75], [38.20, 38.80], [37.50, 38.40], [36.83, 38.00]],
      "Türkiye'nin en uzun nehri; Suriye ve Irak'tan geçip Basra Körfezi'ne ulaşır."],
    ["Dicle", "akarsu", [[38.48, 39.40], [37.91, 40.24], [37.85, 40.67], [37.71, 41.41], [37.33, 42.19], [37.10, 42.35]],
      "Hazar Gölü yakınından doğar, Diyarbakır ve Hasankeyf'ten geçip Irak'a girer."],
    ["Büyük Menderes", "akarsu", [[38.07, 30.17], [38.30, 29.70], [37.92, 28.92], [37.90, 28.32], [37.85, 27.85], [37.60, 27.40], [37.53, 27.20]],
      "Çok kıvrımlı akışı nedeniyle 'menderes' sözcüğüne adını vermiştir."],
    ["Gediz Nehri", "akarsu", [[38.95, 29.40], [38.75, 28.80], [38.50, 28.15], [38.60, 27.45], [38.58, 26.85]],
      "Manisa ovalarını sulayıp İzmir Körfezi'nin kuzeyinde denize ulaşır."],
    ["Seyhan Nehri", "akarsu", [[38.50, 36.00], [37.75, 35.60], [37.30, 35.40], [37.00, 35.32], [36.75, 34.95]],
      "Adana'nın ortasından geçer; Çukurova'yı oluşturan iki nehirden biri."],
    ["Ceyhan Nehri", "akarsu", [[38.20, 37.20], [37.60, 36.85], [37.20, 36.30], [37.03, 35.82], [36.62, 35.58]],
      "Elbistan'dan doğup Çukurova'dan geçerek Akdeniz'e dökülür."],
    ["Çoruh Nehri", "akarsu", [[40.25, 40.22], [40.82, 41.55], [41.18, 41.82], [41.50, 41.55]],
      "Hızlı akışıyla rafting yapılan nehir; Gürcistan'da Karadeniz'e dökülür."],
    ["Aras Nehri", "akarsu", [[39.45, 41.20], [40.00, 41.90], [40.05, 42.20], [40.15, 43.10], [40.10, 43.60], [39.85, 44.40], [39.65, 44.80]],
      "Bingöl Dağları'ndan doğar; bir bölümü Ermenistan ve İran sınırını çizer."],
    ["Murat Nehri", "akarsu", [[39.55, 43.70], [39.15, 42.55], [38.75, 41.50], [38.70, 39.95], [38.80, 39.30]],
      "Fırat'ın en büyük kolu; Keban Baraj Gölü'nde Fırat'a katılır."],
    ["Meriç Nehri", "akarsu", [[41.72, 26.37], [41.67, 26.57], [41.30, 26.55], [40.95, 26.35], [40.72, 26.05]],
      "Edirne'den geçer, Yunanistan sınırını çizip Ege'ye dökülür."],

    // ---------- Kıyılar, boğazlar, adalar ----------
    ["İstanbul Boğazı", "boğaz", [[41.22, 29.12], [41.12, 29.07], [41.02, 29.00]], "Karadeniz'i Marmara'ya bağlar; Asya ile Avrupa'yı ayırır."],
    ["Çanakkale Boğazı", "boğaz", [[40.42, 26.70], [40.15, 26.40], [40.02, 26.20]], "Marmara'yı Ege'ye bağlar; 1915 Çanakkale Savaşı burada geçti."],
    ["İzmit Körfezi", "körfez", [[40.73, 29.60]], "Marmara'nın doğu ucunda, sanayi kuruluşlarıyla çevrili körfez.", 10],
    ["İskenderun Körfezi", "körfez", [[36.70, 35.90]], "Akdeniz'in kuzeydoğu köşesindeki büyük körfez.", 25],
    ["Edremit Körfezi", "körfez", [[39.50, 26.75]], "Kaz Dağları'nın eteğinde, zeytinlikleriyle bilinir.", 12],
    ["Antalya Körfezi", "körfez", [[36.65, 30.80]], "Türkiye'nin turizm başkentinin önündeki geniş körfez.", 35],
    ["Saros Körfezi", "körfez", [[40.55, 26.55]], "Gelibolu Yarımadası'nın kuzeyinde, dalış cenneti.", 12],
    ["Gökçeada", "ada", [[40.18, 25.85]], "Türkiye'nin en büyük adası.", 10],
    ["Bozcaada", "ada", [[39.83, 26.05]], "Bağları ve rüzgâr değirmenleriyle bilinen Ege adası.", 4],
    ["Marmara Adası", "ada", [[40.62, 27.60]], "Mermer ocaklarıyla Marmara Denizi'ne adını veren ada.", 6],
    ["Gelibolu Yarımadası", "yarımada", [[40.35, 26.45]], "Çanakkale Savaşları'nın geçtiği yarımada.", 15],
    ["Datça Yarımadası", "yarımada", [[36.73, 27.60]], "Ege ile Akdeniz'i ayıran ince, uzun yarımada.", 10],
    ["Kapıdağ Yarımadası", "yarımada", [[40.47, 27.85]], "Marmara'da, eskiden ada olan yarımada (Erdek, Bandırma).", 8],
    ["Sinop Yarımadası", "yarımada", [[42.02, 35.15]], "Türkiye'nin en kuzey noktasına yakın, doğal bir liman.", 5]
  ].map(yap);

  VERI.fizikiDunya = [
    // ---------- Dağlar ----------
    ["Everest Dağı", "dağ", [[27.99, 86.93]], "8849 m ile dünyanın en yüksek dağı (Nepal-Çin sınırı)."],
    ["Kilimanjaro", "dağ", [[-3.07, 37.35]], "5895 m; Afrika'nın en yüksek dağı (Tanzanya)."],
    ["Aconcagua", "dağ", [[-32.65, -70.01]], "6961 m; Amerika kıtasının en yüksek dağı (Arjantin)."],
    ["Mont Blanc", "dağ", [[45.83, 6.86]], "4808 m; Alplerin en yüksek dağı (Fransa-İtalya)."],
    ["Elbruz Dağı", "dağ", [[43.35, 42.44]], "5642 m; Kafkasların ve Avrupa'nın en yüksek dağı sayılır."],
    ["Fuji Dağı", "dağ", [[35.36, 138.73]], "3776 m; Japonya'nın simgesi olan yanardağ."],
    ["Etna", "dağ", [[37.75, 14.99]], "Sicilya'da, Avrupa'nın en etkin yanardağı."],
    ["Denali", "dağ", [[63.07, -151.00]], "6190 m; Kuzey Amerika'nın en yüksek dağı (Alaska)."],
    ["Himalayalar", "sıradağ", [[35.24, 74.59], [32.00, 77.50], [30.40, 79.90], [28.60, 83.80], [27.99, 86.93], [27.70, 88.15], [28.00, 90.50], [29.63, 95.05]],
      "Dünyanın en yüksek sıradağları; Hint levhasının Asya'ya çarpmasıyla oluştu."],
    ["Alpler", "sıradağ", [[43.80, 7.20], [45.83, 6.86], [46.50, 8.00], [46.60, 10.00], [47.00, 12.00], [47.50, 14.50], [47.80, 16.00]],
      "Fransa'dan Avusturya'ya uzanan, Avrupa'nın en önemli sıradağları."],
    ["And Dağları", "sıradağ", [[8.60, -71.10], [4.60, -75.50], [0.00, -78.00], [-5.00, -79.00], [-10.00, -77.00], [-16.00, -71.50], [-22.00, -68.00], [-32.65, -70.00], [-40.00, -71.50], [-46.00, -72.50], [-52.00, -73.00]],
      "Dünyanın en uzun kara sıradağları; Güney Amerika'nın batısı boyunca uzanır."],
    ["Kayalık Dağlar", "sıradağ", [[59.00, -127.00], [54.00, -120.00], [51.20, -116.00], [47.00, -113.50], [43.50, -110.00], [40.00, -106.00], [36.00, -105.50]],
      "Kanada'dan ABD'nin güneyine uzanan sıradağlar."],
    ["Ural Dağları", "sıradağ", [[67.50, 64.50], [62.00, 59.20], [58.00, 59.50], [55.00, 59.00], [51.50, 58.80]],
      "Geleneksel olarak Avrupa ile Asya'nın sınırı sayılır."],
    ["Kafkas Dağları", "sıradağ", [[44.40, 38.80], [43.35, 42.44], [42.70, 44.52], [41.95, 46.50], [41.20, 48.50]],
      "Karadeniz ile Hazar Denizi arasında uzanan sıradağlar."],
    ["Atlas Dağları", "sıradağ", [[30.50, -9.00], [31.06, -7.92], [32.50, -5.00], [34.00, -1.00], [35.50, 4.00], [36.00, 8.00]],
      "Kuzeybatı Afrika'da, Sahra'yı Akdeniz kıyısından ayıran dağlar."],

    // ---------- Göller ----------
    ["Hazar Denizi", "göl", [[41.90, 50.60]], "Dünyanın en büyük gölü; adı deniz olsa da her yanı karayla çevrili.", 300],
    ["Baykal Gölü", "göl", [[55.70, 109.50], [53.50, 108.00], [51.60, 104.30]], "Dünyanın en derin ve en eski gölü (Rusya)."],
    ["Victoria Gölü", "göl", [[-1.00, 33.00]], "Afrika'nın en büyük gölü; Nil'in kaynağı.", 120],
    ["Tanganika Gölü", "göl", [[-3.40, 29.30], [-6.00, 29.60], [-8.70, 31.00]], "Dünyanın en uzun tatlı su gölü."],
    ["Titicaca Gölü", "göl", [[-15.80, -69.40]], "Dünyanın gemi işleyen en yüksek gölü (Peru-Bolivya).", 50],
    ["Superior Gölü", "göl", [[47.70, -87.50]], "Büyük Göller'in en büyüğü (ABD-Kanada).", 180],
    ["Aral Gölü", "göl", [[45.00, 60.00]], "Sulama için akarsuları çevrilince büyük ölçüde kurudu.", 80],
    ["Ölü Deniz (Lut Gölü)", "göl", [[31.50, 35.50]], "Dünyanın en alçak kara noktası; çok tuzlu olduğu için insan batmaz.", 20],

    // ---------- Akarsular ----------
    ["Nil Nehri", "akarsu", [[0.40, 33.20], [3.60, 32.00], [9.50, 30.50], [15.60, 32.50], [19.50, 33.30], [19.20, 30.50], [21.80, 31.30], [24.10, 32.90], [25.70, 32.60], [30.05, 31.25], [31.40, 31.00]],
      "Dünyanın en uzun nehirlerinden; Mısır uygarlığı onun kıyısında doğdu."],
    ["Amazon Nehri", "akarsu", [[-13.00, -72.50], [-8.40, -74.55], [-4.50, -73.60], [-3.75, -73.25], [-3.40, -68.00], [-3.10, -60.00], [-2.45, -54.70], [-1.50, -52.00], [0.00, -50.00]],
      "Taşıdığı su miktarında dünyada birinci; dünyanın en büyük yağmur ormanından geçer."],
    ["Mississippi Nehri", "akarsu", [[47.24, -95.20], [44.98, -93.27], [41.50, -91.00], [38.63, -90.20], [35.15, -90.05], [32.30, -91.00], [29.95, -90.07], [29.15, -89.25]],
      "ABD'yi kuzeyden güneye boydan boya geçip Meksika Körfezi'ne dökülür."],
    ["Yangtze Nehri", "akarsu", [[33.40, 91.00], [33.00, 97.00], [28.77, 104.60], [29.56, 106.55], [30.59, 114.30], [32.06, 118.80], [31.40, 121.80]],
      "Asya'nın en uzun nehri; üzerinde dünyanın en büyük barajı (Üç Boğaz) var."],
    ["Volga Nehri", "akarsu", [[57.25, 32.47], [56.86, 35.90], [57.63, 39.87], [56.33, 44.00], [55.80, 49.10], [53.20, 50.15], [48.70, 44.50], [46.35, 48.05], [45.80, 48.00]],
      "Avrupa'nın en uzun nehri; Hazar Denizi'ne dökülür."],
    ["Tuna Nehri", "akarsu", [[47.95, 8.50], [49.00, 12.10], [48.20, 16.37], [47.50, 19.05], [44.82, 20.45], [44.60, 22.50], [43.70, 24.50], [43.85, 25.95], [44.10, 27.27], [45.27, 27.97], [45.18, 28.80], [45.20, 29.70]],
      "Viyana, Budapeşte ve Belgrad'dan geçip Karadeniz'e dökülür."],
    ["Ren Nehri", "akarsu", [[46.65, 8.65], [47.60, 9.40], [47.56, 7.59], [48.58, 7.80], [50.00, 8.27], [50.94, 6.96], [51.90, 6.00], [51.98, 4.10]],
      "İsviçre Alplerinden Kuzey Denizi'ne akan, Avrupa'nın en işlek su yolu."],
    ["Ganj Nehri", "akarsu", [[30.90, 79.00], [29.95, 78.15], [26.45, 80.35], [25.30, 83.00], [25.60, 85.15], [24.00, 88.50], [22.30, 90.60]],
      "Hindistan'ın kutsal saydığı nehir; Bengal Körfezi'ne dökülür."],
    ["Mekong Nehri", "akarsu", [[33.50, 94.50], [25.00, 99.50], [20.30, 100.10], [19.90, 102.10], [17.97, 102.60], [15.10, 105.80], [11.55, 104.93], [9.80, 106.50]],
      "Çin'den doğup altı ülkeden geçen Güneydoğu Asya'nın en uzun nehri."],
    ["Kongo Nehri", "akarsu", [[-10.50, 27.00], [-6.00, 26.90], [-2.95, 25.93], [0.50, 25.20], [2.20, 22.47], [0.05, 18.26], [-2.00, 16.20], [-4.27, 15.28], [-5.80, 13.40], [-6.00, 12.40]],
      "Dünyanın en derin nehri; ekvatoru iki kez keser."],
    ["Fırat Nehri", "akarsu", [[39.90, 41.30], [39.00, 38.80], [37.05, 38.00], [36.00, 38.20], [35.33, 40.14], [34.40, 41.00], [33.42, 43.30], [32.03, 44.40], [31.05, 46.26], [31.00, 47.43]],
      "Türkiye'den doğar; Dicle ile birleşip Basra Körfezi'ne ulaşır. Mezopotamya'nın can damarı."],

    // ---------- Şelaleler ----------
    ["Niagara Şelalesi", "şelale", [[43.08, -79.07]], "ABD-Kanada sınırında, dünyanın en ünlü şelalelerinden."],
    ["Victoria Şelalesi", "şelale", [[-17.92, 25.86]], "Zambiya-Zimbabve sınırında, Zambezi Nehri üzerinde."],
    ["Angel Şelalesi", "şelale", [[5.97, -62.54]], "979 m ile dünyanın en yüksek şelalesi (Venezuela)."],
    ["Iguazu Şelaleleri", "şelale", [[-25.69, -54.44]], "Arjantin-Brezilya sınırında, 275 ayrı çağlayandan oluşur."],

    // ---------- Okyanuslar ----------
    // Okyanuslar çok geniş olduğu için ortalarından geçen bir hat ve geniş bir yarıçapla tanımlanır.
    // Büyük Okyanus 180. boylamı aştığı için boylamlar kesintisiz yazıldı (190 = -170, 245 = -115).
    ["Büyük Okyanus (Pasifik)", "okyanus", [[40, 160], [45, 190], [20, 200], [0, 210], [10, 245], [-25, 260], [-20, 220], [-40, 200], [-20, 170], [5, 150]],
      "Dünyanın en büyük ve en derin okyanusu; yeryüzünün üçte birini kaplar.", 1600, [-5, -130]],
    ["Atlas Okyanusu", "okyanus", [[55, -35], [35, -45], [15, -40], [0, -25], [-20, -20], [-40, -25]],
      "Avrupa ve Afrika'yı Amerika'dan ayırır; ikinci büyük okyanus.", 1200, [10, -35]],
    ["Hint Okyanusu", "okyanus", [[5, 65], [-15, 75], [-30, 85], [-20, 60], [-35, 100], [-15, 95]],
      "Afrika, Asya ve Avustralya arasındaki okyanus.", 1200, [-15, 75]],
    ["Arktik Okyanusu (Kuzey Buz Denizi)", "okyanus", [[80, 0], [82, 90], [80, 180], [78, 270]],
      "Kuzey Kutbu'nu çevreleyen, en küçük ve en soğuk okyanus.", 700, [84, 60]],

    // ---------- Denizler ve boğazlar ----------
    ["Akdeniz", "deniz", [[35.00, 18.00]], "Avrupa, Asya ve Afrika arasındaki iç deniz.", 700],
    ["Karadeniz", "deniz", [[43.30, 34.00]], "Türkiye'nin kuzeyindeki, İstanbul Boğazı'yla Akdeniz'e bağlanan deniz.", 300],
    ["Kızıldeniz", "deniz", [[20.00, 38.50]], "Afrika ile Arap Yarımadası arasındaki dar, uzun deniz.", 250],
    ["Baltık Denizi", "deniz", [[58.00, 20.00]], "Kuzey Avrupa'da, tuzluluğu düşük bir iç deniz.", 300],
    ["Kuzey Denizi", "deniz", [[56.00, 3.00]], "Britanya ile İskandinavya arasında; petrol ve doğalgaz bölgesi.", 300],
    ["Karayip Denizi", "deniz", [[15.00, -75.00]], "Orta Amerika ile Antiller arasındaki tropikal deniz.", 600],
    ["Cebelitarık Boğazı", "boğaz", [[35.95, -5.60]], "Akdeniz'i Atlas Okyanusu'na bağlar; Avrupa ile Afrika arası yalnızca 14 km."],
    ["Süveyş Kanalı", "boğaz", [[31.25, 32.31], [30.60, 32.33], [29.95, 32.56]], "1869'da açılan, Akdeniz'i Kızıldeniz'e bağlayan kanal."],
    ["Panama Kanalı", "boğaz", [[9.35, -79.92], [9.10, -79.68], [8.95, -79.55]], "1914'te açılan, Atlas ve Büyük okyanusları bağlayan kanal."],
    ["Hürmüz Boğazı", "boğaz", [[26.60, 56.40]], "Basra Körfezi'nin çıkışı; dünya petrol ticaretinin kilit noktası."],
    ["Bering Boğazı", "boğaz", [[66.00, -169.00]], "Asya ile Kuzey Amerika'yı ayıran boğaz."],
    ["Malakka Boğazı", "boğaz", [[4.00, 99.80], [2.50, 101.50], [1.30, 103.50]], "Hint Okyanusu ile Güney Çin Denizi arasındaki işlek deniz yolu."]
  ].map(yap);
})();
