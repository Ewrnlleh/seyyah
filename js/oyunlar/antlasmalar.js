/* Antlaşmalar ve Savaşlar */
(function () {
  "use strict";
  const Z = window.Z;

  const tanim = {
    id: "antlasmalar",
    ad: "Antlaşmalar ve Savaşlar",
    ikon: "🤝",
    kategori: "tar",
    aciklama: "Hangi savaş kime karşı yapıldı, hangi antlaşmayla bitti?",
    nasil: "Açıklamadan antlaşmayı ya da savaşı bul, karşı tarafı bil, savaşın sonunda imzalanan antlaşmayı eşleştir. " +
      "Her cevaptan sonra kısa bir bilgi öğrenirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      {
        id: "konu", baslik: "Konu", secimler: [
          { id: "karisik", ad: "Karışık" },
          { id: "antlaşma", ad: "Antlaşmalar" },
          { id: "savaş", ad: "Savaşlar" }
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

  const yil = (x) => VERI.yilYaz(x.yil);
  const GENEL = new Set(["devletleri", "ilgili"]);
  const kelimeler = (s) => s.toLocaleLowerCase("tr").split(/[^a-zçğıöşü]+/).filter((k) => k.length > 3 && !GENEL.has(k));
  // "Haçlılar" ile "Haçlılar (Macarlar)" gibi birbirini kapsayan taraflar aynı soruda şık olmasın
  const kok = (s) => kelimeler(s).map((k) => k.slice(0, 5));
  const benzer = (a, b) => kok(a).some((k) => kok(b).includes(k));

  /* Yıl olarak en yakın, aynı türden kayıtlar */
  function yakinlar(x, filtre, adet = 7) {
    return VERI.antlasmalar
      .filter((y) => y !== x && filtre(y))
      .sort((a, b) => Math.abs(a.yil - x.yil) - Math.abs(b.yil - x.yil))
      .slice(0, adet);
  }

  /* Bir kayıt için uygun soru tiplerinden birini üret */
  function soruUret(x) {
    const bilgi = `${x.ad} (${yil(x)}) · Karşı taraf: ${x.karsi}. ${x.aciklama}`;
    const tipler = ["tanim"];
    if (x.yil > 0) tipler.push("karsi"); // Kadeş'te taraflar Türk devleti değil
    if (x.sonuc) tipler.push("sonuc", "sonuc");
    const tip = Z.rastgele(tipler);

    if (tip === "sonuc") {
      const a = VERI.antlasmalar.find((y) => y.ad === x.sonuc);
      return {
        ust: "Bu savaşın sonunda hangi antlaşma imzalandı?",
        metin: `${x.ad} (${yil(x)})`,
        secenekler: Z.secenekler(x.sonuc, yakinlar(a, (y) => y.tur === "antlaşma").map((y) => y.ad)),
        cevap: x.sonuc,
        bilgi: `${x.sonuc} (${yil(a)}): ${a.aciklama}`,
        hataSoru: "⚔️ " + x.ad + " → ?"
      };
    }
    if (tip === "karsi") {
      // Şıklar birbirine de benzemesin ("Yunanistan" ile "Yunanistan, Romanya..." gibi)
      const secilen = [x.karsi];
      Z.karistir([...new Set(VERI.antlasmalar.map((y) => y.karsi))]).forEach((t) => {
        if (secilen.length < 4 && !secilen.some((s) => benzer(s, t))) secilen.push(t);
      });
      return {
        ust: x.tur === "savaş" ? "Bu savaş kime karşı yapıldı?" : "Bu antlaşma kiminle imzalandı?",
        metin: `${x.ad} (${yil(x)})`,
        secenekler: Z.secenekler(x.karsi, secilen.slice(1)),
        cevap: x.karsi,
        bilgi,
        hataSoru: (x.tur === "savaş" ? "⚔️ " : "📜 ") + x.ad + " → kiminle?"
      };
    }
    return {
      ust: x.tur === "savaş" ? "Hangi savaş?" : "Hangi antlaşma?",
      metin: x.aciklama,
      secenekler: Z.secenekler(x.ad, yakinlar(x, (y) => y.tur === x.tur).map((y) => y.ad)),
      cevap: x.ad,
      bilgi,
      hataSoru: (x.tur === "savaş" ? "⚔️ " : "📜 ") + x.aciklama
    };
  }

  function oyna(sahne, secim) {
    const havuz = VERI.antlasmalar.filter((x) => secim.konu === "karisik" || x.tur === secim.konu);
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (x) => x.ad)
      .map((x) => Object.assign(soruUret(x), { anahtar: x.ad }));
    Z.coktanSecmeli(sahne, tanim, {
      sorular,
      sure: Number(secim.sure),
      tekrar: () => oyna(sahne, secim)
    });
  }

  Z.oyunEkle(tanim);
})();
