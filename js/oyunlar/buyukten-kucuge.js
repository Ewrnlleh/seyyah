/* Büyükten Küçüğe: ülkeleri nüfusa ya da yüzölçümüne göre sırala */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "buyukten-kucuge",
    ad: "Büyükten Küçüğe",
    ikon: "📊",
    kategori: "cog",
    aciklama: "Ülkeleri nüfusa ya da yüzölçümüne göre sırala.",
    nasil: "Her turda 5 ülke çıkar. En kalabalık (ya da en büyük) olandan başlayarak sırayla tıkla. " +
      "Doğru yerdeki her ülke 10 puan, kusursuz tur 10 puan bonus.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "olcu", baslik: "Neye göre?", secimler: [
          { id: "nufus", ad: "👥 Nüfus" },
          { id: "alan", ad: "📐 Yüzölçümü" },
          { id: "karisik", ad: "Karışık" }
        ]
      },
      {
        id: "zorluk", baslik: "Zorluk", secimler: [
          { id: "kolay", ad: "Kolay (farklar büyük)" },
          { id: "zor", ad: "Zor (değerler yakın)" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  const sayi = (n) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  const nufusYaz = (m) => (m >= 1000 ? sayi(m / 1000) + " milyar" : sayi(m) + " milyon");
  const alanYaz = (b) => (b >= 1000 ? sayi(Math.round(b / 100) / 10) + " milyon km²" : sayi(b) + " bin km²");

  function oyna(sahne, secim) {
    // Karışık modda her tur ölçü değişir; başlıklar da tura göre güncellenir
    let olcu = secim.olcu === "karisik" ? "nufus" : secim.olcu;
    const oran = secim.zorluk === "kolay" ? 1.8 : 1.2; // ardışık iki ülke arasında en az bu kat fark
    const uygun = (a, b) => a.ham / b.ham >= oran;

    function havuz(o) {
      return Object.entries(VERI.ulkeSayilari)
        .filter(([, d]) => d[o === "nufus" ? 0 : 1] != null)
        .map(([ad, d]) => {
          const ham = d[o === "nufus" ? 0 : 1];
          const u = VERI.ulkeler.find((x) => x.ad === ad);
          return {
            id: o + ":" + ad, ad, ham, deger: -ham, // büyükten küçüğe: büyük değer önce
            etiket: o === "nufus" ? nufusYaz(ham) : alanYaz(ham),
            bilgi: u ? `${u.kita} · Başkenti ${u.baskent}` : ""
          };
        });
    }

    const ayar = {
      yonerge: "", havuzBasligi: "Ülkeler", hatBasligi: "", hataIkon: "📊 ",
      turUret(kullanilan) {
        if (secim.olcu === "karisik") olcu = Z.rastgele(["nufus", "alan"]);
        ayar.yonerge = olcu === "nufus"
          ? "👥 Ülkeleri NÜFUSA göre, en kalabalıktan başlayarak tıkla."
          : "📐 Ülkeleri YÜZÖLÇÜMÜNE göre, en büyükten başlayarak tıkla.";
        ayar.hatBasligi = olcu === "nufus" ? "En kalabalık üstte" : "En büyük üstte";
        const h = havuz(olcu);
        const kalan = h.filter((o) => !kullanilan.has(o.id));
        // aralikliSec ögeleri deger'e göre dizer; deger = -ham olduğundan önce büyük olan gelir
        return Z.aralikliSec(kalan, 5, uygun) || Z.aralikliSec(h, 5, uygun) || Z.sec(h, 5);
      },
      tekrar: () => oyna(sahne, secim)
    };
    Z.siralama(sahne, tanim, ayar);
  }

  Z.oyunEkle(tanim);
})();
