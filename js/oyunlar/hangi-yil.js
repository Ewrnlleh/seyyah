/* Hangi Yıl?: olayın yılını tahmin et, ne kadar yakınsa o kadar puan */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 8;

  const tanim = {
    id: "hangi-yil",
    ad: "Hangi Yıl?",
    ikon: "📅",
    kategori: "tar",
    aciklama: "Olayın yılını tahmin et; ne kadar yakınsan o kadar puan.",
    nasil: "Bir olay ve geçtiği çağ gösterilir. Kaydırıcıyla ya da düğmelerle yılı seç, sonra tahmin et. " +
      "Tam isabet 100 puan; uzaklaştıkça puan azalır. Çağların sınırlarını da öğrenmiş olursun!",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [{
      id: "kategori", baslik: "Konu", secimler: [
        { id: "karisik", ad: "Karışık" },
        { id: "Türk Tarihi", ad: "Türk Tarihi" },
        { id: "Dünya Tarihi", ad: "Dünya Tarihi" }
      ]
    }], (secim) => oyna(sahne, secim));
  }

  /* Uzun çağlarda hata payı daha geniştir (İlk Çağ ~4000 yıl, Yakın Çağ ~240 yıl) */
  function puanHesapla(fark, cag) {
    if (fark === 0) return 100;
    const tolerans = Math.max(40, (cag.son - cag.bas) * 0.25);
    return Math.max(0, Math.round(90 * (1 - fark / tolerans)));
  }

  function oyna(sahne, secim) {
    const ust = Z.oyunUst(tanim);
    // Sorulmayanlar: tarihi yaklaşık olanlar (~) ve çağ sınırındaki olaylar
    // (ör. Fransız İhtilali 1789: "Yakın Çağ: 1789 – günümüz" ipucu cevabı ele verirdi)
    const cagSinirlari = new Set(VERI.caglar.map((c) => c.bas));
    const havuz = VERI.olaylar.filter((o) => !o.bilgi.includes("~") && !cagSinirlari.has(o.yil) &&
      (secim.kategori === "karisik" || o.kategori === secim.kategori));
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(TUR, havuz.length), (o) => o.id);
    const sonuclar = [];
    let i = 0, puan = 0, cozuldu = false, tahminEt = null;
    const kart = Z.el("div", { class: "yil-kart" });
    sahne.replaceChildren(ust.kok, kart);

    function turGoster() {
      cozuldu = false;
      const o = sorular[i];
      const cag = VERI.cagBul(o.yil);
      const sonCag = cag === VERI.caglar[VERI.caglar.length - 1];
      ust.ayarla({ soru: `${i + 1}/${sorular.length}`, puan });

      let deger = Math.round((cag.bas + cag.son) / 2);
      const gosterge = Z.el("div", { class: "yil-gosterge", "aria-live": "polite" });
      const kaydirici = Z.el("input", {
        type: "range", class: "yil-kaydirici", min: cag.bas, max: cag.son, step: 1, value: deger, "aria-label": "Tahmin edilen yıl"
      });
      const ayarla = (v) => {
        deger = Math.max(cag.bas, Math.min(cag.son, v));
        kaydirici.value = deger;
        gosterge.textContent = VERI.yilYaz(deger);
      };
      kaydirici.addEventListener("input", () => ayarla(Number(kaydirici.value)));

      const adimlar = cag.son - cag.bas > 1000 ? [-100, -10, -1, 1, 10, 100] : [-10, -5, -1, 1, 5, 10];
      const ince = Z.el("div", { class: "yil-ince" }, adimlar.map((a) =>
        Z.el("button", { type: "button", onclick: () => ayarla(deger + a) }, (a > 0 ? "+" : "−") + Math.abs(a))));
      const tahminBtn = Z.el("button", { class: "btn tar buyuk", type: "button" }, "Tahmin et ✓");

      tahminEt = () => {
        if (cozuldu) return;
        cozuldu = true;
        const fark = Math.abs(deger - o.yil);
        const kazanc = puanHesapla(fark, cag);
        Z.ogrenme.kaydet(tanim.id, o.id, kazanc >= 60);
        puan += kazanc;
        sonuclar.push({ o, fark, kazanc });
        ust.ayarla({ puan });
        if (kazanc >= 60) Z.ses.dogru(); else Z.ses.yanlis();
        kaydirici.disabled = true;
        ince.remove();
        tahminBtn.remove();

        const yuzde = (y) => ((y - cag.bas) / (cag.son - cag.bas)) * 100 + "%";
        const devam = Z.el("button", {
          class: "btn tar",
          type: "button",
          onclick: () => {
            i++;
            if (i < sorular.length) turGoster();
            else bitir();
          }
        }, i === sorular.length - 1 ? "Sonucu gör 🏁" : "Devam →");
        kart.appendChild(Z.el("div", { class: "yil-sonuc" },
          Z.el("div", { class: "yil-cetvel" },
            Z.el("div", { class: "imlec tahmin", style: { left: yuzde(deger) } }, "Sen: " + VERI.yilYaz(deger)),
            Z.el("div", { class: "imlec gercek", style: { left: yuzde(o.yil) } }, "Doğru: " + VERI.yilYaz(o.yil))),
          Z.el("div", { class: "bilgi-kutusu " + (kazanc >= 60 ? "dogru" : "yanlis") },
            Z.el("span", { class: "emoji" }, fark === 0 ? "🎯" : kazanc >= 60 ? "👏" : "📚"),
            Z.el("div", { class: "metin" },
              Z.el("div", { class: "baslik" }, fark === 0
                ? `Tam isabet! +${kazanc} puan`
                : `Doğru yıl: ${VERI.yilYaz(o.yil)} · ${fark} yıl fark · +${kazanc} puan`),
              Z.el("div", { class: "ek" }, o.bilgi)),
            devam)));
        devam.focus({ preventScroll: true });
      };
      tahminBtn.onclick = tahminEt;

      kart.replaceChildren(
        Z.el("span", { class: "cag-etiket", title: cag.aciklama },
          `${cag.ad}: ${VERI.yilYaz(cag.bas)} – ${sonCag ? "günümüz" : VERI.yilYaz(cag.son)}`),
        Z.el("div", { class: "yil-olay" }, o.ad),
        Z.el("div", { class: "harita-ipucu" }, o.kategori),
        gosterge,
        kaydirici,
        Z.el("div", { class: "yil-sinirlar" },
          Z.el("span", {}, VERI.yilYaz(cag.bas)),
          Z.el("span", {}, sonCag ? "günümüz" : VERI.yilYaz(cag.son))),
        ince,
        tahminBtn);
      ayarla(deger);
      kaydirici.focus({ preventScroll: true });
    }

    function bitir() {
      const ortalama = Math.round(sonuclar.reduce((t, s) => t + s.fark, 0) / sonuclar.length);
      const iyi = sonuclar.filter((s) => s.kazanc >= 60).length;
      Z.sonuc(sahne, tanim, {
        puan,
        xp: puan / 3,
        yorum: iyi === sonuclar.length ? "Tarih şeridi kafanda! 🌟" :
          iyi >= sonuclar.length / 2 ? "Çok iyi! Yılları iyi biliyorsun. 👏" :
          "Zaman Çizelgesi oyunuyla olayların sırasını pekiştirebilirsin. 📚",
        ek: [
          ["tam isabet", sonuclar.filter((s) => s.fark === 0).length],
          ["iyi tahmin (60+)", iyi + "/" + sonuclar.length],
          ["ortalama fark", ortalama + " yıl"]
        ],
        hatalar: sonuclar.filter((s) => s.kazanc < 60).map((s) => ({
          soru: "📅 " + s.o.ad, cevap: VERI.yilYaz(s.o.yil), not: s.o.bilgi
        })),
        tekrar: () => oyna(sahne, secim)
      });
    }

    /* Enter: tahmin et (sonuç ekranında odaktaki "Devam" düğmesi çalışır) */
    Z.tus((e) => {
      if (e.key !== "Enter" || cozuldu || !tahminEt || !sahne.contains(kart)) return;
      e.preventDefault();
      tahminEt();
    });

    turGoster();
  }

  Z.oyunEkle(tanim);
})();
