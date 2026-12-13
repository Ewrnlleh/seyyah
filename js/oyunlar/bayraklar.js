/* Bayrak Bilmece: bayrağa bakıp ülkeyi bul
   Bayrak resimleri flagcdn.com'dan gelir (internet gerekir). */
(function () {
  "use strict";
  const Z = window.Z;
  const bayrakAdresi = (kod) => `https://flagcdn.com/w320/${kod}.png`;

  const tanim = {
    id: "bayraklar",
    ad: "Bayrak Bilmece",
    ikon: "🚩",
    kategori: "cog",
    aciklama: "Bayrağa bak, hangi ülkenin olduğunu bul.",
    nasil: "Ekranda bir bayrak belirir; dört ülkeden doğrusunu seç. Birbirine çok benzeyen bayraklara dikkat!",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "kita", baslik: "Bölge", secimler: VERI.kitalar },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "15", ad: "15 saniye" },
          { id: "8", ad: "8 saniye (zor)" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  function bayrakResmi(u, sinif) {
    const img = Z.el("img", { class: sinif, src: bayrakAdresi(u.kod), alt: "Bir ülke bayrağı", draggable: "false" });
    img.addEventListener("error", () => {
      img.replaceWith(Z.el("div", { class: "soru-ust-yazi" }, "⚠️ Bayrak yüklenemedi. İnternet bağlantını kontrol et."));
    }, { once: true });
    return img;
  }

  function oyna(sahne, secim) {
    const havuz = VERI.ulkeler.filter((u) => VERI.kitaUyar(u, secim.kita));
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (u) => u.ad).map((u) => {
      const ayniKita = VERI.ulkeler.filter((x) => x.kita === u.kita && x !== u);
      const kaynak = ayniKita.length >= 3 ? ayniKita : VERI.ulkeler.filter((x) => x !== u);
      return {
        ust: "Bu bayrak hangi ülkenin?",
        dugum: bayrakResmi(u, "soru-bayrak"),
        secenekler: Z.secenekler(u.ad, kaynak.map((x) => x.ad)),
        cevap: u.ad,
        anahtar: u.ad,
        bilgi: (u.not ? u.not + " " : "") + "Başkenti: " + u.baskent + ".",
        hataSoru: Z.el("img", {
          src: bayrakAdresi(u.kod),
          alt: u.ad + " bayrağı",
          style: { height: "18px", verticalAlign: "-3px", borderRadius: "2px", boxShadow: "0 0 0 1px #0002" }
        })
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
