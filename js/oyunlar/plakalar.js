/* 81 İl: plaka kodları ve coğrafi bölgeler */
(function () {
  "use strict";
  const Z = window.Z;
  const iki = (n) => String(n).padStart(2, "0");
  const BOLGE_ADLARI = Object.values(VERI.bolgeler);

  const tanim = {
    id: "plakalar",
    ad: "81 İl: Plaka ve Bölge",
    ikon: "🚗",
    kategori: "cog",
    aciklama: "Plaka kodlarını ve illerin hangi bölgede olduğunu öğren.",
    nasil: "Plakadan ili, ilden plakayı ya da ilin coğrafi bölgesini bul. Her cevaptan sonra o il hakkında kısa bir bilgi öğrenirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "tip", baslik: "Soru tipi", secimler: [
          { id: "plaka-il", ad: "Plaka → İl" },
          { id: "il-plaka", ad: "İl → Plaka" },
          { id: "bolge", ad: "İl → Bölge" },
          { id: "karisik", ad: "Karışık" }
        ]
      },
      {
        id: "bolge", baslik: "Hangi iller?", secimler: [{ id: "tumu", ad: "Tüm Türkiye" }]
          .concat(BOLGE_ADLARI.map((b) => ({ id: b, ad: b })))
      },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "15", ad: "15 saniye" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  function plakaGorseli(plaka) {
    return Z.el("div", { class: "soru-metin" },
      Z.el("span", { class: "plaka" }, iki(plaka), Z.el("span", { style: { opacity: 0.18 } }, "AB 123")));
  }

  function soruUret(il, tip) {
    const bilgi = `${il.not} (${il.bolge} Bölgesi · plaka ${iki(il.plaka)})`;
    // Çeldiriciler aynı bölgedeki illerden seçilir
    const komsular = VERI.iller.filter((x) => x.bolge === il.bolge && x !== il);

    if (tip === "plaka-il") {
      return {
        ust: "Bu plaka hangi ilin?",
        dugum: plakaGorseli(il.plaka),
        secenekler: Z.secenekler(il.ad, komsular.map((x) => x.ad)),
        cevap: il.ad,
        bilgi,
        hataSoru: "🚗 " + iki(il.plaka)
      };
    }
    if (tip === "il-plaka") {
      return {
        ust: "Bu ilin plaka kodu kaç?",
        metin: il.ad,
        secenekler: Z.secenekler(iki(il.plaka), VERI.iller.filter((x) => x !== il).map((x) => iki(x.plaka))),
        cevap: iki(il.plaka),
        bilgi,
        hataSoru: "🚗 " + il.ad
      };
    }
    return {
      ust: "Bu il hangi coğrafi bölgede?",
      metin: il.ad,
      secenekler: Z.secenekler(il.bolge, BOLGE_ADLARI),
      cevap: il.bolge,
      bilgi,
      hataSoru: "🧭 " + il.ad
    };
  }

  function oyna(sahne, secim) {
    // Tek bölge seçiliyken "hangi bölgede?" sorusunun cevabı hep aynı olurdu:
    // bölge sorusunda tüm iller kullanılır, karışık modda bu soru tipi atlanır.
    const tumu = secim.bolge === "tumu" || secim.tip === "bolge";
    const havuz = VERI.iller.filter((il) => tumu || il.bolge === secim.bolge);
    const tipler = secim.bolge === "tumu" ? ["plaka-il", "il-plaka", "bolge"] : ["plaka-il", "il-plaka"];
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (il) => il.plaka).map((il) =>
      Object.assign(soruUret(il, secim.tip === "karisik" ? Z.rastgele(tipler) : secim.tip), { anahtar: il.plaka }));

    Z.coktanSecmeli(sahne, tanim, {
      sorular,
      sure: Number(secim.sure),
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
