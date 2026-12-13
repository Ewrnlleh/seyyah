/* Zaman Çizelgesi: olayları en eskiden en yeniye sırala */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 5;
  const OLAY_SAYISI = 5;

  const tanim = {
    id: "zaman-cizelgesi",
    ad: "Zaman Çizelgesi",
    ikon: "⏳",
    kategori: "tar",
    aciklama: "Tarihî olayları en eskiden en yeniye doğru sırala.",
    nasil: "Her turda 5 olay çıkar. En eski olaydan başlayarak sırayla tıkla; yanlış yerleştirdiğini geri almak için çizelgedeki olaya tıkla. " +
      "Doğru yerdeki her olay 10 puan, kusursuz tur 10 puan bonus.",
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
          { id: "kolay", ad: "Kolay (olaylar arası en az 30 yıl)" },
          { id: "zor", ad: "Zor (hepsi aynı çağdan)" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  /* Yılları birbirinden yeterince uzak 5 olay seç */
  function olaySec(havuz, zorluk) {
    for (let deneme = 0; deneme < 300; deneme++) {
      let aday;
      if (zorluk === "zor") {
        const cag = Z.rastgele(VERI.caglar);
        const cagdakiler = havuz.filter((o) => VERI.cagBul(o.yil) === cag);
        if (cagdakiler.length < OLAY_SAYISI) continue;
        aday = Z.sec(cagdakiler, OLAY_SAYISI);
      } else {
        aday = Z.sec(havuz, OLAY_SAYISI);
      }
      const yillar = aday.map((o) => o.yil).sort((a, b) => a - b);
      const enAzAra = Math.min(...yillar.slice(1).map((y, k) => y - yillar[k]));
      if (enAzAra >= (zorluk === "zor" ? 1 : 30)) return aday;
    }
    return null;
  }

  function oyna(sahne, secim) {
    const tumHavuz = VERI.olaylar.filter((o) => secim.kategori === "karisik" || o.kategori === secim.kategori);
    Z.siralama(sahne, tanim, {
      turSayisi: TUR,
      yonerge: "Olaylara en eskiden en yeniye doğru tıkla. Yerleştirdiğin bir olayı geri almak için çizelgede ona tıkla.",
      havuzBasligi: "Olaylar",
      hatBasligi: "Zaman çizelgesi · en eski üstte",
      hataIkon: "⏳ ",
      turUret(kullanilan) {
        const kalan = tumHavuz.filter((o) => !kullanilan.has(o.id));
        const olaylar = olaySec(kalan, secim.zorluk) || olaySec(tumHavuz, secim.zorluk) || olaySec(VERI.olaylar, "kolay");
        return olaylar.map((o) => ({ id: o.id, ad: o.ad, deger: o.yil, etiket: VERI.yilYaz(o.yil), bilgi: o.bilgi }));
      },
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
