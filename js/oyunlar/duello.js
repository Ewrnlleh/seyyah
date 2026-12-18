/* Düello: aynı cihazda iki kişi sırayla soru cevaplar */
(function () {
  "use strict";
  const Z = window.Z;
  const SURE = 15;

  const tanim = {
    id: "duello",
    ad: "Düello",
    ikon: "⚔️",
    kategori: "ozel", // ana sayfada ayrı kartla gösterilir
    aciklama: "Aynı telefonda iki kişi sırayla cevaplar; en çok bilen kazanır.",
    baslat
  };

  function baslat(sahne) {
    const kayitli = Z.kayit.al("ayar:duello", {});
    const secim = { konu: kayitli.konu || "karisik", tur: kayitli.tur || "5" };
    const adlar = kayitli.adlar || ["", ""];
    const girdi = (i, renk) => Z.el("label", { class: "duello-oyuncu " + renk },
      Z.el("span", {}, i === 0 ? "🔵 1. oyuncu" : "🔴 2. oyuncu"),
      Z.el("input", { type: "text", maxlength: 16, value: adlar[i], placeholder: i === 0 ? "Adın" : "Rakibinin adı", "data-i": i }));
    const cipGrubu = (id, baslik, secimler) => Z.el("div", { class: "secim-grubu" },
      Z.el("h4", {}, baslik),
      Z.el("div", { class: "cipler" }, secimler.map((s) => {
        const b = Z.el("button", {
          class: "cip" + (secim[id] === s.id ? " secili" : ""), type: "button",
          onclick: () => {
            secim[id] = s.id;
            b.parentNode.querySelectorAll(".cip").forEach((c) => c.classList.toggle("secili", c === b));
          }
        }, s.ad);
        return b;
      })));

    const kart = Z.el("div", { class: "kurulum" },
      Z.el("div", { class: "kurulum-baslik" }, Z.el("span", { class: "ikon" }, "⚔️"), Z.el("h2", {}, "Düello")),
      Z.el("p", { class: "aciklama" },
        "Telefonu ya da bilgisayarı ortaya koyun: sorular sırayla bir sana, bir rakibine gelir. Her soru için 15 saniye var. " +
        "En çok doğru yapan kazanır; eşitlikte hızlı olan öne geçer."),
      Z.el("div", { class: "duello-oyuncular" }, girdi(0, "mavi"), Z.el("span", { class: "duello-vs" }, "VS"), girdi(1, "kirmizi")),
      cipGrubu("konu", "Konu", [{ id: "karisik", ad: "Karışık" }, { id: "cog", ad: "🗺️ Coğrafya" }, { id: "tar", ad: "📜 Tarih" }]),
      cipGrubu("tur", "Kişi başı soru", [{ id: "5", ad: "5 soru" }, { id: "10", ad: "10 soru" }]),
      Z.el("div", { class: "baslat-satir" },
        Z.el("button", {
          class: "btn buyuk tar", type: "button",
          onclick: () => {
            const ad = [...kart.querySelectorAll("input")].map((x, i) => x.value.trim() || (i ? "2. Oyuncu" : "1. Oyuncu"));
            Z.kayit.yaz("ayar:duello", { konu: secim.konu, tur: secim.tur, adlar: ad });
            Z.ses.tik();
            oyna(sahne, ad, secim);
          }
        }, "Düelloyu başlat ⚔️")));
    sahne.replaceChildren(Z.el("div", { class: "oyun-ust" }, Z.el("a", { class: "geri", href: "#/oyunlar" }, "← Oyunlar")), kart);
  }

  function sorulariUret(n, konu) {
    const U = Z.soruUreticileri;
    const ureticiler = konu === "karisik" ? U.cog.concat(U.tar) : U[konu];
    const sorular = [], gorulen = new Set();
    for (let deneme = 0; sorular.length < n && deneme < n * 20; deneme++) {
      const s = Z.rastgele(ureticiler)();
      const imza = s.cevap + "|" + (s.metin || s.hataSoru);
      if (gorulen.has(imza)) continue;
      gorulen.add(imza);
      sorular.push(s);
    }
    return sorular;
  }

  function oyna(sahne, ad, secim) {
    const kisiBasi = Number(secim.tur);
    const sorular = sorulariUret(kisiBasi * 2, secim.konu).map((s, i) =>
      Object.assign(s, { ust: `${i % 2 ? "🔴 " + ad[1] : "🔵 " + ad[0]} sırası · ${s.ust}` }));

    /* Oyuncu puanı: her doğru 10 puan + hız bonusu (en çok 5) */
    const skor = (sonuclar, k) => sonuclar.filter((_, i) => i % 2 === k)
      .reduce((t, x) => ({ dogru: t.dogru + (x.dogru ? 1 : 0), puan: t.puan + (x.dogru ? 10 + x.hiz : 0) }), { dogru: 0, puan: 0 });

    Z.coktanSecmeli(sahne, tanim, {
      sorular,
      sure: SURE,
      tekrar: () => oyna(sahne, ad, secim),
      sayaclar(i, sonuclar) {
        return {
          soru: `${Math.min(i + 1, sorular.length)}/${sorular.length}`,
          ["🔵 " + ad[0]]: skor(sonuclar, 0).puan,
          ["🔴 " + ad[1]]: skor(sonuclar, 1).puan
        };
      },
      bitince(s) {
        const a = skor(s.sonuclar, 0), b = skor(s.sonuclar, 1);
        const fark = a.dogru !== b.dogru ? a.dogru - b.dogru : a.puan - b.puan;
        const kazanan = fark > 0 ? ad[0] : fark < 0 ? ad[1] : null;
        return {
          puan: Math.max(a.puan, b.puan),
          dogru: a.dogru + b.dogru,
          xp: (a.puan + b.puan) / 4,
          ek: [["🔵 " + ad[0], `${a.dogru}/${kisiBasi} · ${a.puan}`], ["🔴 " + ad[1], `${b.dogru}/${kisiBasi} · ${b.puan}`]],
          yorum: kazanan
            ? `🏆 ${kazanan} kazandı!` + (a.dogru === b.dogru ? " Doğru sayısı eşitti; hız farkı belirledi." : "")
            : "🤝 Berabere! Bir rövanş şart.",
          paylas: `🧭 Seyyah · Düello ⚔️\n🔵 ${ad[0]} ${a.dogru}/${kisiBasi} — ${b.dogru}/${kisiBasi} ${ad[1]} 🔴\n` +
            (kazanan ? `🏆 Kazanan: ${kazanan}` : "🤝 Berabere") + `\n${Z.siteAdresi()}`
        };
      }
    });
  }

  Z.oyunEkle(tanim);
})();
