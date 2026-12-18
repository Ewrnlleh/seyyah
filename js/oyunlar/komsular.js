/* Komşular: hangi ülke hangisiyle sınır komşusu? (komşuluklar harita verisinden hesaplanır) */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const TUR = 10;

  const tanim = {
    id: "komsular",
    ad: "Komşular",
    ikon: "🧱",
    kategori: "cog",
    aciklama: "Hangi ülke hangisiyle sınır komşusu? Kara sınırlarını öğren.",
    nasil: "Bir ülke adı çıkar; dört ülkeden onun kara komşusu olanı (ya da olmayanı) bul. " +
      "Çeldiriciler hep yakın ülkelerden seçilir, yani dikkat! Komşuluklar harita verisinden hesaplanır.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "kita", baslik: "Bölge", secimler: VERI.kitalar },
      { id: "sure", baslik: "Süre", secimler: [{ id: "15", ad: "15 saniye" }, { id: "0", ad: "Süresiz" }] }
    ], (secim) => oyna(sahne, secim));
  }

  /* Ülke merkezleri (en büyük kara parçasının ortası) ve komşu listeleri */
  let hazir = null;
  function hazirla() {
    if (hazir) return Promise.resolve(hazir);
    return Promise.all([H.ulkeler(), H.komsuluklar()]).then(([sekiller, komsu]) => {
      const merkez = new Map();
      sekiller.forEach((s) => {
        let enBuyuk = null, alan = -1;
        s.halkalar.forEach((h) => {
          let b0 = 180, b1 = -180, e0 = 90, e1 = -90;
          h.forEach(([b, e]) => { b0 = Math.min(b0, b); b1 = Math.max(b1, b); e0 = Math.min(e0, e); e1 = Math.max(e1, e); });
          if ((b1 - b0) * (e1 - e0) > alan) { alan = (b1 - b0) * (e1 - e0); enBuyuk = [(b0 + b1) / 2, (e0 + e1) / 2]; }
        });
        merkez.set(s.id, enBuyuk);
      });
      const ulkeler = VERI.ulkeler.filter((u) => u.no && merkez.has(u.no));
      const noIle = new Map(ulkeler.map((u) => [u.no, u]));
      const bilgi = new Map(ulkeler.map((u) => [u, {
        merkez: merkez.get(u.no),
        komsular: [...(komsu.get(u.no) || [])].map((n) => noIle.get(n)).filter(Boolean)
      }]));
      hazir = { ulkeler, bilgi };
      return hazir;
    });
  }

  function soruUret(u, h) {
    const b = h.bilgi.get(u);
    const komsuAdlari = new Set(b.komsular.map((k) => k.ad));
    // Komşu olmayan en yakın ülkeler: çeldiriciler bunlardan seçilir
    const yakinlar = h.ulkeler
      .filter((x) => x !== u && !komsuAdlari.has(x.ad))
      .map((x) => ({ x, km: H.mesafe(b.merkez, h.bilgi.get(x).merkez) }))
      .sort((a, c) => a.km - c.km)
      .slice(0, 8)
      .map((o) => o.x.ad);
    const liste = b.komsular.map((k) => k.ad).sort((a, c) => a.localeCompare(c, "tr")).join(", ");
    const ortak = {
      bilgi: `${u.ad} · kara komşuları: ${liste}.`,
      anahtar: u.ad
    };
    if (b.komsular.length >= 3 && Math.random() < 0.4) {
      const cevap = Z.rastgele(yakinlar.slice(0, 4));
      return Object.assign(ortak, {
        ust: "🧱 Hangisi komşusu DEĞİL?",
        metin: `Hangi ülke ${u.ad} ile sınır komşusu değildir?`,
        secenekler: Z.karistir(Z.sec(b.komsular.map((k) => k.ad), 3).concat(cevap)),
        cevap,
        hataSoru: `🧱 ${u.ad} · komşusu olmayan`
      });
    }
    const cevap = Z.rastgele(b.komsular).ad;
    return Object.assign(ortak, {
      ust: "🧱 Hangisi komşusu?",
      metin: `Hangi ülke ${u.ad} ile sınır komşusudur?`,
      secenekler: Z.karistir(Z.sec(yakinlar, 3).concat(cevap)),
      cevap,
      hataSoru: `🧱 ${u.ad} · komşusu`
    });
  }

  function oyna(sahne, secim) {
    const ust = Z.oyunUst(tanim);
    sahne.replaceChildren(ust.kok,
      Z.el("div", { class: "harita-yukleniyor" }, "🧱 Sınırlar hesaplanıyor…"));
    hazirla().then((h) => {
      if (!sahne.contains(ust.kok)) return;
      const havuz = h.ulkeler.filter((u) => VERI.kitaUyar(u, secim.kita) && h.bilgi.get(u).komsular.length);
      const sorular = Z.akilliSec(tanim.id, havuz, Math.min(TUR, havuz.length), (u) => u.ad).map((u) => soruUret(u, h));
      Z.coktanSecmeli(sahne, tanim, { sorular, sure: Number(secim.sure), tekrar: () => oyna(sahne, secim) });
    }).catch(() => {
      if (!sahne.contains(ust.kok)) return;
      sahne.replaceChildren(Z.oyunUst(tanim).kok, Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Sınır verisi yüklenemedi. İnternet bağlantını kontrol edip ",
        Z.el("button", { class: "btn", type: "button", onclick: () => oyna(sahne, secim) }, "tekrar dene")));
    });
  }

  Z.oyunEkle(tanim);
})();
