/* Başkent Avı: ülkenin başkentini (ya da başkentin ülkesini) bul */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "baskentler",
    ad: "Başkent Avı",
    ikon: "🏛️",
    kategori: "cog",
    aciklama: "Ülkelerin başkentlerini bil, seriyi sürdür, rekor kır.",
    nasil: "Her soruda bir ülke ya da başkent çıkar; dört seçenekten doğrusunu bul. Hızlı cevap ve art arda doğrular ek puan kazandırır.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "kita", baslik: "Bölge", secimler: VERI.kitalar },
      {
        id: "yon", baslik: "Soru tipi", secimler: [
          { id: "ulke", ad: "Ülke → Başkent" },
          { id: "baskent", ad: "Başkent → Ülke" },
          { id: "karisik", ad: "Karışık" }
        ]
      },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "15", ad: "15 saniye" },
          { id: "8", ad: "8 saniye (zor)" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  function oyna(sahne, secim) {
    const havuz = VERI.ulkeler.filter((u) => VERI.kitaUyar(u, secim.kita));
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (u) => u.ad).map((u) => {
      const yon = secim.yon === "karisik" ? Z.rastgele(["ulke", "baskent"]) : secim.yon;
      // Çeldiriciler aynı kıtadan seçilir; böylece soru daha öğretici olur
      const ayniKita = VERI.ulkeler.filter((x) => x.kita === u.kita && x !== u);
      const kaynak = ayniKita.length >= 3 ? ayniKita : VERI.ulkeler.filter((x) => x !== u);

      if (yon === "ulke") {
        return {
          ust: "Bu ülkenin başkenti neresi?",
          metin: u.ad,
          secenekler: Z.secenekler(u.baskent, kaynak.map((x) => x.baskent)),
          cevap: u.baskent,
          anahtar: u.ad,
          bilgi: u.not,
          hataSoru: "🏛️ " + u.ad
        };
      }
      return {
        ust: "Bu şehir hangi ülkenin başkenti?",
        metin: u.baskent,
        secenekler: Z.secenekler(u.ad, kaynak.map((x) => x.ad)),
        cevap: u.ad,
        anahtar: u.ad,
        bilgi: u.not,
        hataSoru: "🏙️ " + u.baskent
      };
    });

    Z.coktanSecmeli(sahne, tanim, {
      sorular,
      sure: Number(secim.sure),
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
