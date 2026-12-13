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
    const ust = Z.oyunUst(tanim);
    const tumHavuz = VERI.olaylar.filter((o) => secim.kategori === "karisik" || o.kategori === secim.kategori);
    const kullanilan = new Set();
    const hatalar = [];
    let tur = 0, puan = 0, dogruYerSayisi = 0, toplamYer = 0;
    const govde = Z.el("div");
    sahne.replaceChildren(ust.kok, govde);

    function turBaslat() {
      const kalan = tumHavuz.filter((o) => !kullanilan.has(o.id));
      const olaylar = olaySec(kalan, secim.zorluk) || olaySec(tumHavuz, secim.zorluk) || olaySec(VERI.olaylar, "kolay");
      olaylar.forEach((o) => kullanilan.add(o.id));
      const karisik = Z.karistir(olaylar);
      const dogruSira = olaylar.slice().sort((a, b) => a.yil - b.yil);
      let sira = [];
      let kontrolEdildi = false;
      ust.ayarla({ tur: `${tur + 1}/${TUR}`, puan });

      const havuzKutu = Z.el("div", { class: "zc-havuz" });
      const hatKutu = Z.el("div", { class: "zc-hat" });
      const kontrolBtn = Z.el("button", { class: "btn tar", type: "button", onclick: kontrol }, "Kontrol et ✓");
      const temizleBtn = Z.el("button", { class: "btn ikincil", type: "button", onclick: () => { sira = []; ciz(); } }, "Temizle");
      const altBilgi = Z.el("div");
      govde.replaceChildren(
        Z.el("p", { class: "zc-yonerge" },
          "Olaylara en eskiden en yeniye doğru tıkla. Yerleştirdiğin bir olayı geri almak için çizelgede ona tıkla."),
        Z.el("div", { class: "zc-duzen" },
          Z.el("div", { class: "zc-sutun" }, Z.el("h4", {}, "Olaylar"), havuzKutu),
          Z.el("div", { class: "zc-sutun" }, Z.el("h4", {}, "Zaman çizelgesi · en eski üstte"), hatKutu)),
        Z.el("div", { class: "zc-butonlar" }, kontrolBtn, temizleBtn),
        altBilgi);

      function ciz(yeniEklendi) {
        havuzKutu.replaceChildren(...karisik.map((o) => Z.el("button", {
          class: "olay-karti",
          type: "button",
          disabled: kontrolEdildi || sira.includes(o),
          onclick: () => {
            if (sira.length >= olaylar.length) return;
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
                k === sira.length ? "← sıradaki olay buraya" : ""));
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
            Z.el("span", { class: "zc-metin" }, o.ad, kontrolEdildi ? Z.el("span", { class: "zc-bilgi" }, o.bilgi) : null),
            kontrolEdildi ? Z.el("span", { class: "zc-yil" }, VERI.yilYaz(o.yil)) : null);
        }));

        kontrolBtn.disabled = kontrolEdildi || sira.length < olaylar.length;
        temizleBtn.disabled = kontrolEdildi || sira.length === 0;
        if (!kontrolEdildi && sira.length === olaylar.length) kontrolBtn.focus({ preventScroll: true });
      }

      function kontrol() {
        if (kontrolEdildi || sira.length < olaylar.length) return;
        kontrolEdildi = true;
        let dogruYer = 0;
        sira.forEach((o, k) => {
          if (o === dogruSira[k]) dogruYer++;
          else hatalar.push({ soru: "⏳ " + o.ad, cevap: VERI.yilYaz(o.yil), not: o.bilgi });
        });
        const kusursuz = dogruYer === olaylar.length;
        const kazanc = dogruYer * 10 + (kusursuz ? 10 : 0);
        puan += kazanc;
        dogruYerSayisi += dogruYer;
        toplamYer += olaylar.length;
        ust.ayarla({ puan });
        if (dogruYer >= 3) Z.ses.dogru(); else Z.ses.yanlis();
        ciz();
        kontrolBtn.style.display = "none";
        temizleBtn.style.display = "none";

        const sonTur = tur === TUR - 1;
        const ileri = Z.el("button", {
          class: "btn tar",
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
              kusursuz ? `Kusursuz sıralama! +${kazanc} puan` : `${dogruYer}/${olaylar.length} olay doğru yerde · +${kazanc} puan`),
            kusursuz ? null : Z.el("div", { class: "ek" },
              "Doğru sıra: " + dogruSira.map((o) => `${VERI.yilYaz(o.yil)} ${o.ad}`).join(" → "))),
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
        tekrar: () => oyna(sahne, secim)
      });
    }

    turBaslat();
  }

  Z.oyunEkle(tanim);
})();
