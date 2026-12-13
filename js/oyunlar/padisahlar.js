/* Padişahlar ve Devletler: Osmanlı padişahlarını ve Türk devletlerini sıraya koy */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "padisahlar",
    ad: "Padişahlar ve Devletler",
    ikon: "👑",
    kategori: "tar",
    aciklama: "Osmanlı padişahlarını ve Türk devletlerini doğru sıraya diz.",
    nasil: "Her turda 5 padişah ya da devlet çıkar. En eskiden başlayarak sırayla tıkla. " +
      "Doğru yerdeki her öge 10 puan, kusursuz tur 10 puan bonus.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "konu", baslik: "Konu", secimler: [
          { id: "padisahlar", ad: "👑 Osmanlı padişahları" },
          { id: "devletler", ad: "🏰 Türk devletleri" }
        ]
      },
      {
        id: "zorluk", baslik: "Zorluk", secimler: [
          { id: "kolay", ad: "Kolay (aralar geniş)" },
          { id: "zor", ad: "Zor (yakın dönemler)" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  function oyna(sahne, secim) {
    const padisah = secim.konu === "padisahlar";
    const havuz = padisah
      ? VERI.padisahlar.map((p) => ({ id: p.id, ad: p.ad, deger: p.sira, etiket: `${p.sira}. padişah · ${p.yil}`, bilgi: p.bilgi }))
      : VERI.turkDevletleri.map((d) => ({ id: d.id, ad: d.ad, deger: d.yil, etiket: VERI.yilYaz(d.yil), bilgi: d.bilgi }));
    // Kolayda padişahlar arasında en az 4 sıra, devletler arasında en az 60 yıl olsun
    const enAz = secim.zorluk === "kolay" ? (padisah ? 4 : 60) : 1;
    const uygun = (a, b) => b.deger - a.deger >= enAz;

    Z.siralama(sahne, tanim, {
      yonerge: padisah
        ? "Padişahları tahta çıkış sırasına göre, ilkinden başlayarak tıkla. Yanlış yerleştirdiğini geri almak için listede ona tıkla."
        : "Devletleri kuruluş tarihine göre, en eskisinden başlayarak tıkla. Yanlış yerleştirdiğini geri almak için listede ona tıkla.",
      havuzBasligi: padisah ? "Padişahlar" : "Devletler",
      hatBasligi: padisah ? "Tahta çıkış sırası · ilk üstte" : "Kuruluş sırası · en eski üstte",
      hataIkon: padisah ? "👑 " : "🏰 ",
      turUret(kullanilan) {
        const kalan = havuz.filter((o) => !kullanilan.has(o.id));
        return Z.aralikliSec(kalan, 5, uygun) || Z.aralikliSec(havuz, 5, uygun) || Z.sec(havuz, 5);
      },
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
