# 🧭 Zaman & Mekân: Oynayarak Tarih ve Coğrafya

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

## Oyunlar

**Coğrafya**

| Oyun | Ne yapıyorsun? |
| --- | --- |
| 🏛️ Başkent Avı | Ülkenin başkentini ya da başkentin ülkesini bul. Kıta ve süre seçilebilir. |
| 🚩 Bayrak Bilmece | Bayraktan ülkeyi tanı. |
| 🗺️ Haritada Bul | Adı verilen ülkeyi dünya haritasında tıkla. Yakınlaştırma ve kaydırma var. |
| 🧩 Ülke Silüetleri | Yalnızca sınırlarının şekline bakarak ülkeyi tanı. |
| 📍 Türkiye Haritası | İli haritada işaretle; ne kadar yakınsan o kadar puan. *Keşfet* modunda 81 ili incele. |
| ⛰️ Doğa Haritası | Dağları, gölleri, akarsuları ve denizleri Türkiye ya da dünya haritasında bul. |
| 🚗 81 İl: Plaka ve Bölge | Plakadan ili, ilden plakayı ya da ilin bölgesini bul. |
| 🧺 Nerede Ne Meşhur? | Lezzetleri, doğa harikalarını ve tarihî yerleri illeriyle eşleştir. |

**Tarih**

| Oyun | Ne yapıyorsun? |
| --- | --- |
| ⏳ Zaman Çizelgesi | 5 olayı en eskiden en yeniye sırala. |
| 📅 Hangi Yıl? | Çağ ipucuyla olayın yılını tahmin et. |
| 👤 Kim Kimdir? | İpuçlarından tarihteki ünlü kişiyi bul. |
| 🤝 Antlaşmalar ve Savaşlar | Savaşı, antlaşmayı ve karşı tarafı eşleştir. |

Her cevaptan sonra kısa bir bilgi notu çıkar. Oyun sonunda yanlışların bir
"Bunları tekrar et" listesinde toplanır.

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
- **Tarih olayları:** `js/veri/olaylar.js`, şu biçimde:

  ```js
  [1071, "Malazgirt Meydan Muharebesi", "T", "Sultan Alparslan Bizans'ı yendi..."],
  ```

  Milattan önceki yıllar eksi sayıyla yazılır (`-334` = MÖ 334). `"T"` Türk tarihi,
  `"D"` dünya tarihi demektir. Yaklaşık tarihlerin notuna `~` koy; bu olaylar "Hangi Yıl?"
  oyununda sorulmaz.

## Yeni oyun eklemek

1. `js/oyunlar/` içinde yeni bir dosya aç ve oyunu `Z.oyunEkle({ id, ad, ikon, kategori, aciklama, baslat })`
   ile kaydet (`kategori`: `"cog"` ya da `"tar"`).
2. Dosyayı `index.html` içinde diğer oyunların yanına `<script>` olarak ekle.
3. Çoktan seçmeli bir oyunsa hazır motoru kullan: `Z.coktanSecmeli(sahne, tanim, { sorular, sure, tekrar })`.
   Örnek olarak `js/oyunlar/baskentler.js` dosyasına bakabilirsin.

## Klasör yapısı

```
index.html             Sayfa iskeleti
css/style.css          Genel görünüm, ana sayfa, sonuç ekranı
css/oyunlar.css        Oyun ekranları
js/veri/               Ülkeler, iller, tarih olayları
js/cekirdek.js         Yardımcılar, kayıt, XP/seviye, ses, kurulum ve sonuç ekranları
js/test-motoru.js      Çoktan seçmeli soru motoru
js/harita.js           Harita verisi, projeksiyon, yakınlaştırma
js/oyunlar/            Her oyun ayrı bir dosya
js/uygulama.js         Ana sayfa ve sayfa geçişleri
```

## Kaynaklar

- Ülke sınırları: [Natural Earth](https://www.naturalearthdata.com/) (kamu malı),
  [world-atlas](https://github.com/topojson/world-atlas) paketi aracılığıyla
- Bayrak resimleri: [flagcdn.com](https://flagcdn.com)
