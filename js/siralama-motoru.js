/* ==========================================================
   Sıralama motoru: ögeleri doğru sıraya dizdiren tur tabanlı oyun
   Zaman Çizelgesi, Padişahlar ve Devletler, Büyükten Küçüğe bunu kullanır.

   Z.siralama(sahne, tanim, {
     turSayisi,                       // varsayılan 5
     turUret(kullanilan) → [{ id, ad, deger, etiket, bilgi }]   // deger küçükten büyüğe doğru sıradır
     yonerge, havuzBasligi, hatBasligi,
     hataIkon, tekrar
   })
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;

  Z.siralama = function (sahne, tanim, ayar) {
    const TUR = ayar.turSayisi || 5;
    const ust = Z.oyunUst(tanim);
    const kullanilan = new Set();
    const hatalar = [];
    let tur = 0, puan = 0, dogruYerSayisi = 0, toplamYer = 0;
    const govde = Z.el("div");
    sahne.replaceChildren(ust.kok, govde);
    const renk = tanim.kategori;

    function turBaslat() {
      const ogeler = ayar.turUret(kullanilan);
      ogeler.forEach((o) => kullanilan.add(o.id));
      const karisik = Z.karistir(ogeler);
      const dogruSira = ogeler.slice().sort((a, b) => a.deger - b.deger);
      let sira = [];
      let kontrolEdildi = false;
      ust.ayarla({ tur: `${tur + 1}/${TUR}`, puan });

      const havuzKutu = Z.el("div", { class: "zc-havuz" });
      const hatKutu = Z.el("div", { class: "zc-hat" });
      const kontrolBtn = Z.el("button", { class: "btn " + renk, type: "button", onclick: kontrol }, "Kontrol et ✓");
      const temizleBtn = Z.el("button", { class: "btn ikincil", type: "button", onclick: () => { sira = []; ciz(); } }, "Temizle");
      const altBilgi = Z.el("div");
      govde.replaceChildren(
        Z.el("p", { class: "zc-yonerge" }, ayar.yonerge),
        Z.el("div", { class: "zc-duzen" },
          Z.el("div", { class: "zc-sutun" }, Z.el("h4", {}, ayar.havuzBasligi), havuzKutu),
          Z.el("div", { class: "zc-sutun" }, Z.el("h4", {}, ayar.hatBasligi), hatKutu)),
        Z.el("div", { class: "zc-butonlar" }, kontrolBtn, temizleBtn),
        altBilgi);

      function ciz(yeniEklendi) {
        havuzKutu.replaceChildren(...karisik.map((o) => Z.el("button", {
          class: "olay-karti",
          type: "button",
          disabled: kontrolEdildi || sira.includes(o),
          onclick: () => {
            if (sira.length >= ogeler.length) return;
            sira.push(o);
            Z.ses.tik();
            ciz(true);
          }
        }, o.ad)));

        hatKutu.replaceChildren(...dogruSira.map((_, k) => {
          const o = sira[k];
          if (!o) {
            return Z.el("div", { class: "zc-yuva" },
              Z.el("span", { class: "sira" }, k + 1),
              Z.el("span", { class: "zc-metin", style: { color: "var(--soluk)", fontWeight: 500 } },
                k === sira.length ? "← sıradaki buraya" : ""));
          }
          const yerinde = o === dogruSira[k];
          return Z.el("button", {
            class: "zc-yuva dolu" + (kontrolEdildi ? (yerinde ? " dogru" : " yanlis") : "") +
              (yeniEklendi && k === sira.length - 1 ? " yeni" : ""),
            type: "button",
            disabled: kontrolEdildi,
            title: kontrolEdildi ? null : "Geri almak için tıkla",
            onclick: () => { sira.splice(k, 1); ciz(); }
          },
            Z.el("span", { class: "sira" }, kontrolEdildi ? (yerinde ? "✓" : "✗") : k + 1),
            Z.el("span", { class: "zc-metin" }, o.ad, kontrolEdildi && o.bilgi ? Z.el("span", { class: "zc-bilgi" }, o.bilgi) : null),
            kontrolEdildi ? Z.el("span", { class: "zc-yil" }, o.etiket) : null);
        }));

        kontrolBtn.disabled = kontrolEdildi || sira.length < ogeler.length;
        temizleBtn.disabled = kontrolEdildi || sira.length === 0;
        if (!kontrolEdildi && sira.length === ogeler.length) kontrolBtn.focus({ preventScroll: true });
      }

      function kontrol() {
        if (kontrolEdildi || sira.length < ogeler.length) return;
        kontrolEdildi = true;
        let dogruYer = 0;
        sira.forEach((o, k) => {
          if (o === dogruSira[k]) dogruYer++;
          else hatalar.push({ soru: (ayar.hataIkon || "") + o.ad, cevap: o.etiket, not: o.bilgi });
        });
        const kusursuz = dogruYer === ogeler.length;
        const kazanc = dogruYer * 10 + (kusursuz ? 10 : 0);
        puan += kazanc;
        dogruYerSayisi += dogruYer;
        toplamYer += ogeler.length;
        ust.ayarla({ puan });
        if (dogruYer >= 3) Z.ses.dogru(); else Z.ses.yanlis();
        ciz();
        kontrolBtn.style.display = "none";
        temizleBtn.style.display = "none";

        const sonTur = tur === TUR - 1;
        const ileri = Z.el("button", {
          class: "btn " + renk,
          type: "button",
          onclick: () => {
            tur++;
            if (tur < TUR) turBaslat();
            else bitir();
          }
        }, sonTur ? "Sonucu gör 🏁" : "Sonraki tur →");
        altBilgi.replaceChildren(Z.el("div", { class: "bilgi-kutusu " + (kusursuz ? "dogru" : "yanlis") },
          Z.el("span", { class: "emoji" }, kusursuz ? "🏆" : dogruYer >= 3 ? "👍" : "📚"),
          Z.el("div", { class: "metin" },
            Z.el("div", { class: "baslik" },
              kusursuz ? `Kusursuz sıralama! +${kazanc} puan` : `${dogruYer}/${ogeler.length} doğru yerde · +${kazanc} puan`),
            kusursuz ? null : Z.el("div", { class: "ek" },
              "Doğru sıra: " + dogruSira.map((o) => `${o.ad} (${o.etiket})`).join(" → "))),
          ileri));
        ileri.focus({ preventScroll: true });
      }

      ciz();
    }

    function bitir() {
      Z.sonuc(sahne, tanim, {
        puan,
        dogru: dogruYerSayisi,
        toplam: toplamYer,
        hatalar,
        tekrar: ayar.tekrar
      });
    }

    turBaslat();
  };

  /* Yardımcı: havuzdan, ardışık değerleri arasında en az "fark" olan n öge seç.
     fark(a, b): sıralı iki komşu öge için sayısal fark ölçüsü */
  Z.aralikliSec = function (havuz, n, uygun, deneme = 400) {
    for (let k = 0; k < deneme; k++) {
      const aday = Z.sec(havuz, n).sort((a, b) => a.deger - b.deger);
      if (aday.length === n && aday.slice(1).every((o, i) => uygun(aday[i], o))) return aday;
    }
    return null;
  };
})();
