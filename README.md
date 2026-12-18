# 🧭 Seyyah: Oynayarak Tarih ve Coğrafya

Tarih ve coğrafyayı kısa oyunlarla öğreten bir web sitesi. Kurulum ya da derleme
gerektirmez; düz HTML, CSS ve JavaScript ile yazıldı.

## Nasıl açılır?

En kolayı `index.html` dosyasına çift tıklamak. Yerel bir sunucuyla açmak istersen:

```powershell
python -m http.server 8123
```

Sonra tarayıcıda `http://localhost:8123` adresine git.

> Haritalar ve bayraklar internetten yüklenir (ülke sınırları jsDelivr'deki
> `world-atlas` paketinden, bayraklar flagcdn.com'dan). Diğer oyunlar internetsiz de çalışır.

### Telefona yükleme

Site bir PWA'dır: telefonda tarayıcının "Ana ekrana ekle" seçeneğiyle (ya da üst çubuktaki indirme
düğmesiyle) uygulama gibi yüklenebilir. İlk açılıştan sonra harita dahil her şey önbelleğe
alınır, böylece internet olmadan da oynanır. Service worker yalnızca `http(s)` üzerinden
çalışır; dosyaya çift tıklayarak açınca devre dışıdır.

## Keşif Adaları

Ana sayfada Başkent Feneri, Zaman Tapınağı veya Anadolu İskelesi’ni seçerek üç soruluk
süresiz bir tur oynayabilirsin. Her doğru cevap bir yıldız getirir. Adalarda en iyi turun
saklanır. Yıldız sayacına dokunarak ada sonuçlarını ve Ada Kâşifi rozetini görebilirsin.
Klasik oyunlar üst menüdeki Oyunlar bölümünde.

## Oyunlar

**Coğrafya**

| Oyun | Ne yapıyorsun? |
| --- | --- |
| 🏛️ Başkent Avı | Ülkenin başkentini ya da başkentin ülkesini bul. Kıta ve süre seçilebilir. |
| 🚩 Bayrak Bilmece | Bayraktan ülkeyi tanı. |
| 🗺️ Haritada Bul | Adı verilen ülkeyi dünya haritasında tıkla. Yakınlaştırma ve kaydırma var. |
| 🧩 Ülke Silüetleri | Yalnızca sınırlarının şekline bakarak ülkeyi tanı. |
| 📍 Türkiye Haritası | İli haritada işaretle; ne kadar yakınsan o kadar puan. *Keşfet* modunda 81 ili incele. |
| ⛰️ Doğa Haritası | Dağları, gölleri, akarsuları, denizleri ve okyanusları Türkiye ya da dünya haritasında bul. |
| 🏙️ Şehir Avı | Dünyanın ünlü şehirlerini (başkent olmayanları) haritada bul. Kıta seçilebilir. |
| 🚗 81 İl: Plaka ve Bölge | Plakadan ili, ilden plakayı ya da ilin bölgesini bul. |
| 🧺 Nerede Ne Meşhur? | Lezzetleri, doğa harikalarını ve tarihî yerleri illeriyle eşleştir. |
| 📊 Büyükten Küçüğe | Ülkeleri nüfusa ya da yüzölçümüne göre sırala. |
| 🌐 Örgütler ve Üyeleri | NATO, AB, G20, Türk Devletleri Teşkilatı, BM Güvenlik Konseyi, Arap Birliği: kim üye? |
| 🧱 Komşular | Hangi ülke kimle sınır komşusu, hangisi değil? Komşuluklar harita verisinden hesaplanır. |
| 💱 Para ve Dil | Ülkelerin para birimlerini ve resmî dillerini bul (Japonya–Japonca gibi kolay olanlar sorulmaz). |

**Tarih**

| Oyun | Ne yapıyorsun? |
| --- | --- |
| ⏳ Zaman Çizelgesi | 5 olayı en eskiden en yeniye sırala. |
| 📅 Hangi Yıl? | Çağ ipucuyla olayın yılını tahmin et. |
| 👑 Padişahlar ve Devletler | Osmanlı padişahlarını ve Türk devletlerini doğru sıraya diz. |
| 👤 Kim Kimdir? | İpuçlarından tarihteki ünlü kişiyi bul. |
| 🤝 Antlaşmalar ve Savaşlar | Savaşı, antlaşmayı ve karşı tarafı eşleştir. |
| 🏺 Dünya Mirası | UNESCO Dünya Mirası alanlarını Türkiye ya da dünya haritasında bul. |

Her cevaptan sonra kısa bir bilgi notu çıkar. Oyun sonunda yanlışların bir
"Bunları tekrar et" listesinde toplanır.

**📅 Günün Soruları:** Her gün herkese aynı 5 soru (başkent, plaka, kişi, antlaşma, meşhur).
Her gün çözdükçe seri büyür; ilk çözüş 1,5 kat XP getirir. Sonuç 🟩🟥 kareleriyle paylaşılabilir
(telefonda paylaşım menüsü, bilgisayarda panoya kopyalama).

**⚔️ Düello:** Aynı cihazda iki kişi sırayla soru cevaplar. En çok doğru yapan kazanır; eşitlikte
hız bonusu belirler.

## Seyahat Defteri

📔 Defter sayfası, öğrendiklerini haritaya boyar: hangi ülkeleri ve illeri keşfettin, hangilerini
öğrendin, hangi kıtada ne kadar ilerledin, hangi sorularda zorlanıyorsun. Aynı sayfadan bütün
ilerlemeni (XP, rekorlar, rozetler, öğrenme kayıtları) bir JSON dosyasına **yedekleyip** başka bir
cihazda **geri yükleyebilirsin**.

## Gece atlası

Başlıktaki ay simgesi koyu temaya geçirir. Seçim kaydedilir; hiç seçilmediyse cihazın açık/koyu
ayarı izlenir. Renkler `css/style.css` içindeki değişkenlerden gelir; gece teması bu değişkenleri
`[data-tema="gece"]` altında yeniden tanımlar.

## Akıllı tekrar

Her soru için Leitner kutusuna benzer bir kayıt tutulur (`ogren:<oyun>`): yanlış bilinen soru
ilk kutuya döner ve sonraki oyunlarda çok daha sık çıkar, art arda doğru bilinenler giderek
seyrekleşir. Üç kez üst üste doğru bilinen soru "öğrenildi" sayılır; Defter’de toplamı görünür.
Yeni oyunlarda soruları `Z.sec` yerine `Z.akilliSec(oyunId, havuz, n, anahtarFn)` ile seç ve
soruya `anahtar` alanı ekle.

## Rozetler

İlk oyun, kusursuz oyun, 25 oyun, bütün oyunları deneme, günlük seri, 100 öğrenilmiş soru ve
seviye gibi hedefler için 13 rozet var (`js/rozetler.js`). Oyunlar sayfasının altında listelenir.

## Puan, XP ve seviyeler

Her oyun XP kazandırır. Seviye atladıkça unvan değişir: Meraklı Öğrenci → Çırak Gezgin →
Seyyah → Haritacı → Kâşif → Tarihçi → Kâtip Çelebi → Piri Reis → Evliya Çelebi → İbn Haldun.
Rekorlar ve XP tarayıcıda (`localStorage`) saklanır; sunucu ya da hesap gerekmez.

## Soru eklemek

Bütün içerik `js/veri/` klasöründe, düz listeler hâlinde durur:

- **Ülkeler:** `js/veri/ulkeler.js` (ad, başkent, kıta, bayrak kodu, harita kodu, bilgi notu)
- **Meşhur şeyler:** `js/veri/meshurlar.js` (il, meşhur şey, kategori L/D/T, kısa bilgi, isteğe bağlı diğer iller). Adında il adı geçen şeyleri eklemeyin; cevabı ele verir.
- **Fiziki coğrafya:** `js/veri/fiziki.js` (ad, tür, `[[enlem, boylam], ...]` noktaları, kısa bilgi, isteğe bağlı yarıçap km). Akarsu ve sıradağlar için noktaları kaynaktan ağza sırayla yazın; büyük göl ve denizlere yarıçap verin.
- **İller:** `js/veri/iller.js` (plaka, ad, bölge, enlem, boylam, bilgi notu)
- **Tarihî kişiler:** `js/veri/kisiler.js` (ad, yıl, T/D, en zordan en kolaya üç ipucu, kısa bilgi). İpuçlarında kişinin adı geçmemeli.
- **Antlaşmalar ve savaşlar:** `js/veri/antlasmalar.js` (ad, yıl, A/S, karşı taraf, açıklama, savaşlarda sonunda imzalanan antlaşma).
- **Şehirler:** `js/veri/sehirler.js` (ad, ülke, kıta, enlem, boylam, kısa bilgi). Başkentleri eklemeyin; onlar Başkent Avı'nda.
- **Sıralamalar:** `js/veri/siralamalar.js` (padişahlar tahta çıkış sırasıyla, Türk devletleri kuruluş yılıyla, ülkelerin yaklaşık nüfus ve yüzölçümü).
- **Dünya Mirası:** `js/veri/miras.js` (Türkiye ve dünya listeleri: kimlik, ad, ülke, enlem, boylam, bilgi, K/D tür).
- **Para ve dil:** `js/veri/paradil.js` (`"Ülke": [para, dil, isteğe bağlı öteki resmî diller]`). Birden çok resmî dili olan ülkelerde dil `null` bırakılır.
- **Örgütler:** `js/veri/orgutler.js` (ad, kuruluş yılı, açıklama, üyeler; `haric` listesindeki ülkeler, örneğin gözlemciler, "üye değil" şıkkı yapılmaz).
- **Tarih olayları:** `js/veri/olaylar.js`, şu biçimde:

  ```js
  [1071, "Malazgirt Meydan Muharebesi", "T", "Sultan Alparslan Bizans'ı yendi..."],
  ```

  Milattan önceki yıllar eksi sayıyla yazılır (`-334` = MÖ 334). `"T"` Türk tarihi,
  `"D"` dünya tarihi demektir. Yaklaşık tarihlerin notuna `~` koy; bu olaylar "Hangi Yıl?"
  oyununda sorulmaz.

## Yeni oyun eklemek

1. `js/oyunlar/` içinde yeni bir dosya aç ve oyunu `Z.oyunEkle({ id, ad, ikon, kategori, aciklama, baslat })`
   ile kaydet (`kategori`: `"cog"` ya da `"tar"`; ana sayfada ayrı kartla gösterilenler `"ozel"`).
2. Dosyayı `index.html` içinde diğer oyunların yanına `<script>` olarak ekle.
3. Çoktan seçmeli bir oyunsa hazır motoru kullan: `Z.coktanSecmeli(sahne, tanim, { sorular, sure, tekrar })`.
   Örnek olarak `js/oyunlar/baskentler.js` dosyasına bakabilirsin.
4. Sıralama oyunları için `Z.siralama` (`js/siralama-motoru.js`), haritada yer bulma oyunları için
   `Z.noktaOyunu` (`js/nokta-motoru.js`) hazır.

## Klasör yapısı

```
index.html             Sayfa iskeleti
css/style.css          Genel görünüm, ana sayfa, sonuç ekranı
css/oyunlar.css        Oyun ekranları
css/kesif.css          Keşif haritası ve ada ekranları
js/kesif.js            Ada turları ve yıldızlar
js/veri/               Oyunların bütün içeriği
js/cekirdek.js         Yardımcılar, kayıt, XP/seviye, ses, kurulum ve sonuç ekranları
js/ogrenme.js          Akıllı tekrar (hangi soru ne sıklıkla gelsin)
js/rozetler.js         Rozetler ve oyun istatistikleri
js/test-motoru.js      Çoktan seçmeli soru motoru
js/harita.js           Harita verisi, projeksiyon, yakınlaştırma
js/nokta-motoru.js     "Haritada yerini bul" oyunları için motor
js/siralama-motoru.js  Sıralama oyunları için motor
js/oyunlar/            Her oyun ayrı bir dosya
js/uygulama.js         Ana sayfa, sayfa geçişleri, PWA kurulumu
manifest.webmanifest   Uygulama adı ve ikonları (telefona yükleme)
sw.js                  Çevrimdışı çalışma için service worker
ikonlar/               Uygulama ikonları
```

## Kaynaklar

- Ülke sınırları: [Natural Earth](https://www.naturalearthdata.com/) (kamu malı),
  [world-atlas](https://github.com/topojson/world-atlas) paketi aracılığıyla
- Bayrak resimleri: [flagcdn.com](https://flagcdn.com)
- Yazı tipleri: Nunito ve Manrope ([Google Fonts](https://fonts.google.com), SIL Open Font License)
