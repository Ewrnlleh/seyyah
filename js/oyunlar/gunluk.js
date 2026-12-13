/* Günün Soruları: her gün herkese aynı 5 soru, art arda gün serisi */
(function () {
  "use strict";
  const Z = window.Z;
  const iki = (n) => String(n).padStart(2, "0");

  const tanim = {
    id: "gunluk",
    ad: "Günün Soruları",
    ikon: "📅",
    kategori: "ozel", // oyun ızgarasında değil, ana sayfanın üstünde gösterilir
    aciklama: "Her gün 5 yeni soru. Her gün çöz, serini büyüt!",
    baslat
  };

  /* Tarihten türetilen sabit rastgele sayı üreteci (mulberry32) */
  function uretec(metin) {
    let h = 1779033703;
    for (let i = 0; i < metin.length; i++) h = Math.imul(h ^ metin.charCodeAt(i), 3432918353), h = (h << 13) | (h >>> 19);
    return function () {
      h |= 0; h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Soru üreticileri: hepsi yalnızca yerel veriyi kullanır, internetsiz de çalışır */
  const URETICILER = [
    function baskent() {
      const u = Z.rastgele(VERI.ulkeler);
      const komsu = VERI.ulkeler.filter((x) => x.kita === u.kita && x !== u).map((x) => x.baskent);
      return { ust: "🏛️ Başkent", metin: u.ad + " ülkesinin başkenti neresi?", secenekler: Z.secenekler(u.baskent, komsu), cevap: u.baskent,
        bilgi: u.not || "", hataSoru: "🏛️ " + u.ad };
    },
    function plaka() {
      const il = Z.rastgele(VERI.iller);
      const komsu = VERI.iller.filter((x) => x.bolge === il.bolge && x !== il).map((x) => x.ad);
      return { ust: "🚗 Plaka", metin: `Plaka kodu ${iki(il.plaka)} olan il hangisi?`, secenekler: Z.secenekler(il.ad, komsu), cevap: il.ad,
        bilgi: `${il.not} (${il.bolge} Bölgesi)`, hataSoru: "🚗 " + iki(il.plaka) };
    },
    function kisi() {
      const k = Z.rastgele(VERI.kisiler);
      const yakin = VERI.kisiler.filter((x) => x !== k && x.kategori === k.kategori)
        .sort((a, b) => Math.abs(a.yil - k.yil) - Math.abs(b.yil - k.yil)).slice(0, 6).map((x) => x.ad);
      return { ust: "👤 Kim bu?", dugum: Z.el("ol", { class: "ipucu-liste" }, k.ipuclari.map((i) => Z.el("li", {}, i))),
        secenekler: Z.secenekler(k.ad, yakin), cevap: k.ad, bilgi: k.bilgi, hataSoru: "👤 " + k.ipuclari[2] };
    },
    function antlasma() {
      const x = Z.rastgele(VERI.antlasmalar.filter((y) => y.yil > 0));
      const yakin = VERI.antlasmalar.filter((y) => y !== x && y.tur === x.tur)
        .sort((a, b) => Math.abs(a.yil - x.yil) - Math.abs(b.yil - x.yil)).slice(0, 6).map((y) => y.ad);
      return { ust: x.tur === "savaş" ? "⚔️ Hangi savaş?" : "📜 Hangi antlaşma?", metin: x.aciklama, secenekler: Z.secenekler(x.ad, yakin),
        cevap: x.ad, bilgi: `${x.ad} (${VERI.yilYaz(x.yil)}) · Karşı taraf: ${x.karsi}.`, hataSoru: "📜 " + x.aciklama };
    },
    function meshur() {
      const m = Z.rastgele(VERI.meshurlar);
      const il = VERI.iller.find((x) => x.ad === m.il);
      const yasak = new Set([m.il].concat(m.digerIller));
      const komsu = VERI.iller.filter((x) => x.bolge === il.bolge && !yasak.has(x.ad)).map((x) => x.ad);
      return { ust: "🧺 Nerede meşhur?", metin: m.ad, secenekler: Z.secenekler(m.il, komsu), cevap: m.il,
        bilgi: m.bilgi, hataSoru: "🧺 " + m.ad };
    }
  ];

  // Düello gibi başka oyunlar da aynı soru üreticilerini kullanır
  Z.soruUreticileri = {
    cog: [URETICILER[0], URETICILER[1], URETICILER[4]],
    tar: [URETICILER[2], URETICILER[3]]
  };

  /* Paylaşılacak metin: Wordle gibi renkli kareler */
  function paylasimMetni(tarih, kutular, seri) {
    const [y, a, gun] = tarih.split("-");
    const dogru = [...kutular].filter((k) => k === "🟩").length;
    return `🧭 Seyyah · Günün Soruları ${gun}.${a}.${y}\n${kutular} ${dogru}/5` +
      (seri > 1 ? ` · 🔥 ${seri} gün` : "") + `\n${Z.siteAdresi()}`;
  }

  /* Bugünün 5 sorusu: Math.random geçici olarak tarihe bağlı üreteçle değiştirilir */
  function bugununSorulari(tarih) {
    const eski = Math.random;
    Math.random = uretec("zm-" + tarih);
    try {
      return URETICILER.map((f) => f());
    } finally {
      Math.random = eski;
    }
  }

  const dun = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
  };

  /* Ana sayfa için durum */
  Z.gunluk = function () {
    const g = Z.kayit.al("gunluk", {});
    const bugun = Z.rozetler.bugun();
    const seri = g.son === bugun || g.son === dun() ? g.seri || 0 : 0;
    const cozuldu = g.son === bugun;
    return {
      cozuldu, seri, enIyi: g.enIyi || 0, puan: cozuldu ? g.puan : null,
      paylas: cozuldu && g.kutular ? paylasimMetni(bugun, g.kutular, seri) : null
    };
  };

  function baslat(sahne) {
    const bugun = Z.rozetler.bugun();
    Z.coktanSecmeli(sahne, tanim, {
      sorular: bugununSorulari(bugun),
      sure: 0,
      tekrar: () => baslat(sahne),
      bitince(s) {
        const g = Z.kayit.al("gunluk", {});
        if (g.son === bugun) {
          // Tekrar çözüşte ilk çözüşün sonucu paylaşılır
          return { xp: 0, paylas: g.kutular ? paylasimMetni(bugun, g.kutular, g.seri) : null,
            yorum: "Bugünün sorularını zaten çözmüştün. Yarın yeni sorular seni bekliyor! 📅" };
        }
        const seri = g.son === dun() ? (g.seri || 0) + 1 : 1;
        const kutular = s.sonuclar.map((x) => (x.dogru ? "🟩" : "🟥")).join("");
        Z.kayit.yaz("gunluk", { son: bugun, seri, enIyi: Math.max(seri, g.enIyi || 0), puan: s.puan, kutular });
        return {
          xp: s.puan * 1.5,
          paylas: paylasimMetni(bugun, kutular, seri),
          ek: s.ek.concat([["günlük seri", "📅 " + seri + " gün"]]),
          yorum: seri > 1 ? `${seri} gündür her gün buradasın, harika! Yarın yine gel. 🔥` : "Yarın yeni sorular gelecek; her gün çözüp serini büyüt! 📅"
        };
      }
    });
  }

  Z.oyunEkle(tanim);
})();
