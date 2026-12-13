/* ==========================================================
   Uygulama: ana sayfa ve sayfa yönlendirme (#/oyun/<id>)
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;
  const sahne = document.getElementById("sahne");

  function anaSayfa() {
    document.title = "Zaman & Mekân — Oynayarak Tarih ve Coğrafya";
    const s = Z.seviye(Z.xp());
    const cog = Z.oyunlar.filter((o) => o.kategori === "cog");
    const tar = Z.oyunlar.filter((o) => o.kategori === "tar");

    sahne.replaceChildren(
      Z.el("section", { class: "karsilama" },
        Z.el("div", { class: "karsilama-metin" },
          Z.el("h1", {}, "Oynayarak öğren: tarih ve coğrafya"),
          Z.el("p", {},
            "Başkentleri, bayrakları, haritaları ve tarihin dönüm noktalarını kısa oyunlarla keşfet. " +
            "Her doğru cevap XP kazandırır; seviye atladıkça yeni unvanlar açılır."),
          Z.el("div", { class: "karsilama-ozet" },
            Z.el("span", {}, `🌍 ${VERI.ulkeler.length} ülke`),
            Z.el("span", {}, `📍 ${VERI.iller.length} il`),
            Z.el("span", {}, `⏳ ${VERI.olaylar.length} tarihî olay`),
            Z.el("span", { title: s.aciklama }, `🏅 Seviye ${s.n}: ${s.unvan}`))),
        bilgiKarti()),
      Z.el("h2", { class: "bolum-baslik" }, "🗺️ Coğrafya", Z.el("small", {}, "Ülkeler, başkentler, haritalar")),
      Z.el("div", { class: "oyun-izgara" }, cog.map(oyunKarti)),
      Z.el("h2", { class: "bolum-baslik" }, "📜 Tarih", Z.el("small", {}, "Olaylar, yıllar, çağlar")),
      Z.el("div", { class: "oyun-izgara" }, tar.map(oyunKarti))
    );
  }

  function oyunKarti(o) {
    const rekor = Z.rekor(o.id);
    return Z.el("a", { class: "oyun-karti " + o.kategori, href: "#/oyun/" + o.id },
      Z.el("span", { class: "ikon" }, o.ikon),
      Z.el("h3", {}, o.ad),
      Z.el("p", {}, o.aciklama),
      Z.el("div", { class: "alt-satir" },
        Z.el("span", { class: "rekor" }, rekor ? "🏆 En iyi: " + rekor : "✨ Yeni"),
        Z.el("span", { class: "oyna" }, "Oyna →")));
  }

  /* "Biliyor muydun?" kartı: rastgele bir tarih bilgisi */
  function bilgiKarti() {
    const kart = Z.el("aside", { class: "bilgi-karti" });
    const doldur = () => {
      const o = Z.rastgele(VERI.olaylar);
      kart.replaceChildren(
        Z.el("h3", {}, "💡 Biliyor muydun?"),
        Z.el("div", { class: "yil" }, VERI.yilYaz(o.yil)),
        Z.el("div", { class: "olay" }, o.ad),
        Z.el("p", { class: "aciklama" }, o.bilgi),
        Z.el("button", { class: "baska", type: "button", onclick: doldur }, "Başka bir bilgi ↻"));
    };
    doldur();
    return kart;
  }

  /* Adres çubuğundaki #/... kısmına göre sayfayı çiz */
  Z.rotaCiz = function () {
    Z.temizle();
    window.scrollTo(0, 0);
    const m = location.hash.match(/^#\/oyun\/([\w-]+)/);
    const oyun = m && Z.oyunBul(m[1]);
    if (oyun) {
      document.title = oyun.ad + " — Zaman & Mekân";
      oyun.baslat(sahne);
    } else {
      anaSayfa();
    }
  };

  /* Ses düğmesi */
  const sesBtn = document.getElementById("ses-btn");
  const sesCiz = () => { sesBtn.textContent = Z.ses.acik ? "🔊" : "🔇"; };
  sesBtn.addEventListener("click", () => {
    Z.ses.acik = !Z.ses.acik;
    Z.kayit.yaz("ses", Z.ses.acik);
    sesCiz();
    Z.ses.tik();
  });
  sesCiz();

  window.addEventListener("hashchange", Z.rotaCiz);
  Z.oyuncuCiz();
  Z.rotaCiz();
})();
