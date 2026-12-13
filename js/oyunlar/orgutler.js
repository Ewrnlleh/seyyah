/* Örgütler: NATO, AB, G20, Türk Devletleri Teşkilatı... üyesi kim? */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "orgutler",
    ad: "Örgütler ve Üyeleri",
    ikon: "🌐",
    kategori: "cog",
    aciklama: "NATO, AB, G20, Türk Devletleri Teşkilatı: hangi ülke hangi örgütte?",
    nasil: "Bir örgüt adı çıkar; dört ülkeden üye olanı (ya da üye olmayanı) bul. Bazen de örgütün tanımından adını bulman istenir.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "orgut", baslik: "Örgüt", secimler: [{ id: "tumu", ad: "Hepsi" }]
          .concat(VERI.orgutler.map((o) => ({ id: o.id, ad: o.ad })))
      },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "15", ad: "15 saniye" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  const ulke = (ad) => VERI.ulkeler.find((u) => u.ad === ad);

  /* Üye olmayan ama akla yatkın çeldiriciler: önce üyelerle aynı kıtadan */
  function uyeOlmayanlar(o, yakinKita) {
    const yasak = new Set(o.uyeler.concat(o.haric));
    const hepsi = VERI.ulkeler.filter((u) => !yasak.has(u.ad));
    const yakin = hepsi.filter((u) => u.kita === yakinKita);
    return (yakin.length >= 3 ? yakin : hepsi).map((u) => u.ad);
  }

  function soruUret(o) {
    const tip = Z.rastgele(["uye", "uye", "degil", "tanim"]);
    const bilgi = `${o.ad} (${o.kurulus}): ${o.aciklama}`;
    if (tip === "tanim") {
      return {
        ust: "Hangi örgüt?",
        metin: o.aciklama.replace(o.ad, "Bu örgüt"),
        secenekler: Z.secenekler(o.ad, VERI.orgutler.map((x) => x.ad)),
        cevap: o.ad, bilgi, anahtar: o.id + ":tanim",
        hataSoru: "🌐 " + o.aciklama
      };
    }
    if (tip === "uye") {
      const dogru = Z.rastgele(o.uyeler);
      const kita = (ulke(dogru) || {}).kita;
      return {
        ust: "Hangisi üyedir?",
        metin: `Hangi ülke ${o.ad} üyesidir?`,
        secenekler: Z.secenekler(dogru, uyeOlmayanlar(o, kita)),
        cevap: dogru, bilgi, anahtar: o.id + ":" + dogru,
        hataSoru: `🌐 ${o.ad} üyesi`
      };
    }
    // "değil": üç üye + bir üye olmayan; üye sayısı 3'ten azsa üye sorusuna dön
    if (o.uyeler.length < 3) return soruUret(o);
    const uyeler = Z.sec(o.uyeler, 3);
    const kita = (ulke(uyeler[0]) || {}).kita;
    const dogru = Z.rastgele(uyeOlmayanlar(o, kita));
    return {
      ust: "Hangisi üye DEĞİLDİR?",
      metin: `Hangi ülke ${o.ad} üyesi değildir?`,
      secenekler: Z.karistir(uyeler.concat(dogru)),
      cevap: dogru, bilgi, anahtar: o.id + ":degil:" + dogru,
      hataSoru: `🌐 ${o.ad} üyesi olmayan`
    };
  }

  function oyna(sahne, secim) {
    const orgutler = VERI.orgutler.filter((o) => secim.orgut === "tumu" || o.id === secim.orgut);
    const sorular = [];
    const gorulen = new Set();
    for (let i = 0; sorular.length < 10 && i < 200; i++) {
      const s = soruUret(orgutler[i % orgutler.length]);
      if (gorulen.has(s.anahtar)) continue; // aynı soru iki kez gelmesin
      gorulen.add(s.anahtar);
      sorular.push(s);
    }
    Z.coktanSecmeli(sahne, tanim, {
      sorular: Z.karistir(sorular),
      sure: Number(secim.sure),
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
