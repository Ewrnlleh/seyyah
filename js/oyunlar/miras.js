/* Dünya Mirası: UNESCO listesindeki yerleri haritada bul */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 10;

  const ALANLAR = {
    turkiye: { veri: () => VERI.mirasTurkiye, tam: 15, yayilim: 120 },
    dunya: { veri: () => VERI.mirasDunya, tam: 150, yayilim: 1200 }
  };

  const tanim = {
    id: "miras",
    ad: "Dünya Mirası",
    ikon: "🏺",
    kategori: "tar",
    aciklama: "Efes'ten Machu Picchu'ya, UNESCO listesindeki yerleri haritada bul.",
    nasil: "Bir antik kent, saray ya da doğa harikasının adı çıkar; haritada bulunduğu yere tıkla. " +
      "Ne kadar yakınsan o kadar puan. Türkiye'deki Dünya Mirası alanlarını ayrıca oynayabilirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "alan", baslik: "Harita", secimler: [{ id: "turkiye", ad: "🇹🇷 Türkiye" }, { id: "dunya", ad: "🌍 Dünya" }] }
    ], (secim) => oyna(sahne, secim));
  }

  function oyna(sahne, secim) {
    const A = ALANLAR[secim.alan];
    const sorular = Z.akilliSec(tanim.id, A.veri(), TUR, (m) => m.id).map((m) => ({
      ad: m.ad,
      noktalar: [[m.enlem, m.boylam]],
      bilgi: m.bilgi,
      ikon: m.tur === "D" ? "🏞️" : "🏛️",
      ipucu: secim.alan === "dunya" ? m.ulke : "Bulunduğu yere tıkla",
      grup: "yer",
      anahtar: m.id
    }));
    Z.noktaOyunu(sahne, tanim, {
      alan: secim.alan,
      sorular,
      tam: A.tam,
      yayilim: A.yayilim,
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
