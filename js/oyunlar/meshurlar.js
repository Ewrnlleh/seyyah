/* Türkiye'de Nerede Ne Meşhur? */
(function () {
  "use strict";
  const Z = window.Z;
  const KATEGORI = { L: "🍯 Lezzet, ürün ve kültür", D: "🏞️ Doğa", T: "🏛️ Tarih ve yapı" };
  const ilBul = (ad) => VERI.iller.find((il) => il.ad === ad);

  const tanim = {
    id: "meshurlar",
    ad: "Nerede Ne Meşhur?",
    ikon: "🧺",
    kategori: "cog",
    aciklama: "Lezzetleri, doğa harikalarını ve tarihî yerleri illeriyle eşleştir.",
    nasil: "Meşhur bir şeyin hangi ilde olduğunu ya da bir ilin neyle meşhur olduğunu bul. Her cevaptan sonra kısa bir bilgi öğrenirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "yon", baslik: "Soru tipi", secimler: [
          { id: "il", ad: "Meşhur şey → İl" },
          { id: "sey", ad: "İl → Meşhur şey" },
          { id: "karisik", ad: "Karışık" }
        ]
      },
      {
        id: "kategori", baslik: "Konu", secimler: [{ id: "tumu", ad: "Hepsi" }]
          .concat(Object.keys(KATEGORI).map((k) => ({ id: k, ad: KATEGORI[k] })))
      },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "15", ad: "15 saniye" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  // Bir şeyle anılabilecek bütün iller (çeldirici olarak kullanılmasınlar)
  const iller = (m) => [m.il].concat(m.digerIller);

  function soruUret(m, yon) {
    const il = ilBul(m.il);
    const bilgi = `${m.ad}: ${m.bilgi} (${m.il}${il ? ", " + il.bolge + " Bölgesi" : ""})`;

    if (yon === "il") {
      // Çeldiriciler önce aynı bölgeden, yetmezse tüm Türkiye'den
      const yasak = new Set(iller(m));
      const ayniBolge = VERI.iller.filter((x) => il && x.bolge === il.bolge && !yasak.has(x.ad)).map((x) => x.ad);
      const diger = VERI.iller.filter((x) => !yasak.has(x.ad)).map((x) => x.ad);
      return {
        ust: KATEGORI[m.kategori] + " · Hangi ilde?",
        metin: m.ad,
        secenekler: Z.secenekler(m.il, ayniBolge.length >= 3 ? ayniBolge : diger),
        cevap: m.il,
        bilgi,
        hataSoru: "🧺 " + m.ad
      };
    }

    // İl → şey: çeldiriciler, o ille hiç anılmayan aynı konudaki şeyler
    const uygun = (x) => !iller(x).includes(m.il);
    let havuz = VERI.meshurlar.filter((x) => x.kategori === m.kategori && uygun(x));
    if (havuz.length < 3) havuz = VERI.meshurlar.filter(uygun);
    return {
      ust: "Bu il neyle meşhur?",
      metin: m.il,
      secenekler: Z.secenekler(m.ad, havuz.map((x) => x.ad)),
      cevap: m.ad,
      bilgi,
      hataSoru: "📍 " + m.il
    };
  }

  function oyna(sahne, secim) {
    const havuz = VERI.meshurlar.filter((m) => secim.kategori === "tumu" || m.kategori === secim.kategori);
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (m) => m.ad).map((m) =>
      Object.assign(soruUret(m, secim.yon === "karisik" ? Z.rastgele(["il", "sey"]) : secim.yon), { anahtar: m.ad }));

    Z.coktanSecmeli(sahne, tanim, {
      sorular,
      sure: Number(secim.sure),
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
