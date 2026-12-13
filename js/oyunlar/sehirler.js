/* Şehir Avı: dünyanın ünlü şehirlerini haritada bul */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 10;

  /* Kıta görünümleri: [batı boylam, güney enlem, doğu boylam, kuzey enlem] */
  const KITA_KUTULARI = {
    Avrupa: [-25, 34, 45, 71],
    Asya: [25, -11, 150, 56],
    Afrika: [-20, -36, 55, 38],
    Amerika: [-170, -57, -30, 72],
    Okyanusya: [110, -48, 180, 0]
  };

  const tanim = {
    id: "sehirler",
    ad: "Şehir Avı",
    ikon: "🏙️",
    kategori: "cog",
    aciklama: "Dünyanın ünlü şehirlerini haritada bul.",
    nasil: "Bir şehir adı ve ülkesi çıkar; haritada şehrin olduğu yere tıkla. " +
      "100 km'ye kadar yakınlık tam puan getirir, uzaklaştıkça puan azalır.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [{ id: "kita", baslik: "Bölge", secimler: VERI.kitalar }],
      (secim) => oyna(sahne, secim));
  }

  function oyna(sahne, secim) {
    const havuz = VERI.sehirler.filter((s) => secim.kita === "tumu" || s.kita === secim.kita);
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(TUR, havuz.length), (s) => s.ad).map((s) => ({
      ad: s.ad,
      noktalar: [[s.enlem, s.boylam]],
      bilgi: s.bilgi,
      ikon: "🏙️",
      ipucu: s.ulke,
      grup: "sehir",
      anahtar: s.ad
    }));
    Z.noktaOyunu(sahne, tanim, {
      alan: "dunya",
      kutu: KITA_KUTULARI[secim.kita] || null,
      sorular,
      tam: 100,
      yayilim: secim.kita === "tumu" ? 900 : 500,
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
