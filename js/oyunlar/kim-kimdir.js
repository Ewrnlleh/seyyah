/* Kim Kimdir?: ipuçlarından tarihî kişiyi bul */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "kim-kimdir",
    ad: "Kim Kimdir?",
    ikon: "👤",
    kategori: "tar",
    aciklama: "İpuçlarını oku, tarihteki ünlü kişiyi bul.",
    nasil: "Bir kişi hakkında ipuçları verilir; dört isimden doğru olanı seç. " +
      "Zor modda yalnızca ilk iki ipucunu görürsün, son ve en kolay ipucu gizli kalır.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "kategori", baslik: "Konu", secimler: [
          { id: "karisik", ad: "Karışık" },
          { id: "Türk Tarihi", ad: "Türk Tarihi" },
          { id: "Dünya Tarihi", ad: "Dünya Tarihi" }
        ]
      },
      {
        id: "zorluk", baslik: "Zorluk", secimler: [
          { id: "kolay", ad: "Kolay (3 ipucu)" },
          { id: "zor", ad: "Zor (2 ipucu)" }
        ]
      },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "20", ad: "20 saniye" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  function ipuclari(kisi, adet) {
    return Z.el("ol", { class: "ipucu-liste" }, kisi.ipuclari.slice(0, adet).map((i) => Z.el("li", {}, i)));
  }

  function oyna(sahne, secim) {
    const havuz = VERI.kisiler.filter((k) => secim.kategori === "karisik" || k.kategori === secim.kategori);
    const adet = secim.zorluk === "zor" ? 2 : 3;
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (k) => k.ad).map((k) => {
      // Çeldiriciler aynı konudan ve dönem olarak en yakın kişilerden: tahmin kolay olmasın
      const yakinlar = VERI.kisiler
        .filter((x) => x !== k && x.kategori === k.kategori)
        .sort((a, b) => Math.abs(a.yil - k.yil) - Math.abs(b.yil - k.yil))
        .slice(0, 7)
        .map((x) => x.ad);
      return {
        ust: "Kim bu? · " + k.kategori,
        dugum: ipuclari(k, adet),
        secenekler: Z.secenekler(k.ad, yakinlar),
        cevap: k.ad,
        anahtar: k.ad,
        bilgi: k.ipuclari.slice(adet).concat(k.bilgi).join(" "),
        hataSoru: "👤 " + k.ipuclari[k.ipuclari.length - 1]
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
