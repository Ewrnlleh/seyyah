/* Doğa Haritası: dağ, göl, akarsu, deniz ve okyanusları haritada bul */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 10;

  /* Alanlara göre puanlama: Türkiye'de 15 km'ye, dünyada 150 km'ye kadar tam puan */
  const ALANLAR = {
    turkiye: { veri: () => VERI.fizikiTurkiye, tam: 15, yayilim: 120 },
    dunya: { veri: () => VERI.fizikiDunya, tam: 150, yayilim: 1200 }
  };
  const KONULAR = { yer: "Dağlar ve ovalar", su: "Göller, akarsular, şelaleler", kiyi: "Denizler, okyanuslar, boğazlar" };

  const tanim = {
    id: "doga-haritasi",
    ad: "Doğa Haritası",
    ikon: "⛰️",
    kategori: "cog",
    aciklama: "Dağları, gölleri, akarsuları, denizleri ve okyanusları haritada bul.",
    nasil: "Bir dağ, göl, akarsu ya da deniz adı çıkar; haritada nerede olduğunu düşünüyorsan oraya tıkla. " +
      "Akarsu ve sıradağlarda hattın herhangi bir yerine tıklaman yeter. Ne kadar yakınsan o kadar puan.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "alan", baslik: "Harita", secimler: [{ id: "turkiye", ad: "🇹🇷 Türkiye" }, { id: "dunya", ad: "🌍 Dünya" }] },
      {
        id: "konu", baslik: "Konu", secimler: [{ id: "tumu", ad: "Hepsi" }]
          .concat(Object.keys(KONULAR).map((k) => ({ id: k, ad: KONULAR[k] })))
      }
    ], (secim) => oyna(sahne, secim));
  }

  function oyna(sahne, secim) {
    const A = ALANLAR[secim.alan];
    const havuz = A.veri().filter((y) => secim.konu === "tumu" || VERI.fizikiTurler[y.tur].grup === secim.konu);
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(TUR, havuz.length), (y) => y.ad).map((y) => ({
      ad: y.ad,
      noktalar: y.noktalar,
      r: y.r,
      bilgi: y.bilgi,
      ikon: VERI.fizikiTurler[y.tur].ikon,
      grup: VERI.fizikiTurler[y.tur].grup === "yer" ? "yer" : "su",
      etiket: y.etiket,
      sadeceEtiket: y.tur === "okyanus", // okyanusları çizgiyle değil yalnızca adıyla göster
      ipucu: y.tur === "okyanus" ? "Okyanusun herhangi bir yerine tıkla" : null,
      anahtar: y.ad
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
