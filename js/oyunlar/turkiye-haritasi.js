/* Türkiye Haritası: ili haritada işaretle, ne kadar yakınsa o kadar puan */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const GORUNUM = [25.3, 35.5, 45.2, 42.5]; // batı, güney, doğu, kuzey
  const BOLGE_RENK = {
    // Eski elle boyanmış haritaların suluboya tonları
    "Marmara": "#3a6b9a", "Ege": "#2a8a86", "Akdeniz": "#b8452b", "İç Anadolu": "#c4922b",
    "Karadeniz": "#4f7f3a", "Doğu Anadolu": "#6d4f8c", "Güneydoğu Anadolu": "#c4682b"
  };
  const iki = (n) => String(n).padStart(2, "0");

  const tanim = {
    id: "turkiye-haritasi",
    ad: "Türkiye Haritası",
    ikon: "📍",
    kategori: "cog",
    aciklama: "İlleri haritada işaretle; ne kadar yakına tıklarsan o kadar puan.",
    nasil: "Bir il adı çıkar; haritada o ilin merkezi olduğunu düşündüğün yere tıkla. " +
      "10 km'ye kadar yakınlık 100 puan getirir, uzaklaştıkça puan azalır. " +
      "Keşfet modunda tüm illeri haritada puansız inceleyebilirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "mod", baslik: "Mod", secimler: [{ id: "oyna", ad: "🎯 Oyna" }, { id: "kesfet", ad: "🔍 Keşfet (puansız)" }] },
      {
        id: "bolge", baslik: "Hangi iller?", secimler: [{ id: "tumu", ad: "Tüm Türkiye" }]
          .concat(Object.values(VERI.bolgeler).map((b) => ({ id: b, ad: b })))
      }
    ], (secim) => (secim.mod === "kesfet" ? kesfet : oyna)(sahne, secim));
  }

  /* Türkiye ve komşularının yollarını bir kez hesapla */
  let hazir = null;
  function hazirla() {
    if (hazir) return Promise.resolve(hazir);
    return H.ulkeler().then((ulkeler) => {
      const proj = H.yerelProj(39, 100);
      const g = H.bolgeKutusu(GORUNUM, proj, 0);
      const liste = ulkeler
        .filter((u) => {
          const k = H.kutu([u], proj);
          return k.x < g.x + g.w && k.x + k.w > g.x && k.y < g.y + g.h && k.y + k.h > g.y;
        })
        .map((u) => ({ id: u.id, d: H.yol(u, proj, 1) }));
      hazir = { proj, gorunum: g, liste };
      return hazir;
    });
  }

  function haritaKur(kap, h) {
    const svg = Z.svg("svg", { role: "img", "aria-label": "Türkiye haritası" });
    const ulkeKatmani = Z.svg("g");
    const isaretKatmani = Z.svg("g");
    h.liste.forEach((u) => ulkeKatmani.appendChild(
      Z.svg("path", { d: u.d, class: u.id === "792" ? "ulke tr-ulke" : "ulke pasif" })));
    svg.append(ulkeKatmani, isaretKatmani);
    kap.replaceChildren(svg);
    H.yakinlastirma(svg, kap, h.gorunum);
    return { svg, isaretKatmani };
  }

  function hataGoster(kap, tekrar) {
    kap.replaceChildren(Z.el("div", { class: "harita-yukleniyor" },
      "⚠️ Harita yüklenemedi. İnternet bağlantını kontrol edip ",
      Z.el("button", { class: "btn", type: "button", onclick: tekrar }, "tekrar dene")));
  }

  function iskelet(sahne, ustBilgi, altKisim) {
    const ust = Z.oyunUst(tanim);
    const kap = Z.el("div", { class: "harita-kap" }, Z.el("div", { class: "harita-yukleniyor" }, "🗺️ Harita yükleniyor…"));
    sahne.replaceChildren(ust.kok, ustBilgi, kap, altKisim);
    return { ust, kap };
  }

  /* ---------- Oyun modu ---------- */
  function oyna(sahne, secim) {
    const soruYazi = Z.el("div", { class: "harita-soru" });
    const ipucu = Z.el("div", { class: "harita-ipucu" }, "İlin merkezine tıkla");
    const sonucYazi = Z.el("div", { class: "sonuc-yazi" });
    const devamBtn = Z.el("button", { class: "btn cog", type: "button" }, "Devam →");
    const { ust, kap } = iskelet(sahne,
      Z.el("div", { class: "harita-ust" }, soruYazi, ipucu),
      Z.el("div", { class: "harita-alt" }, sonucYazi, devamBtn));

    hazirla().then(kur).catch(() => hataGoster(kap, () => oyna(sahne, secim)));

    function kur(h) {
      if (!kap.isConnected) return;
      const { svg, isaretKatmani } = haritaKur(kap, h);
      const havuz = VERI.iller.filter((il) => secim.bolge === "tumu" || il.bolge === secim.bolge);
      const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (il) => il.plaka);
      const sonuclar = [];
      let i = 0, puan = 0, cozuldu = false;

      function turGoster() {
        cozuldu = false;
        isaretKatmani.replaceChildren();
        svg.classList.add("tr-oynanabilir");
        ust.ayarla({ tur: `${i + 1}/${sorular.length}`, puan });
        soruYazi.replaceChildren("📍 Nerede: ", Z.el("span", {}, sorular[i].ad));
        sonucYazi.replaceChildren();
        devamBtn.style.display = "none";
      }

      svg.addEventListener("click", (e) => {
        if (cozuldu) return;
        cozuldu = true;
        svg.classList.remove("tr-oynanabilir");
        const il = sorular[i];
        const tik = H.svgNokta(svg, e);
        const gercek = h.proj([il.boylam, il.enlem]);
        const km = H.mesafe(h.proj.ters(tik), [il.boylam, il.enlem]);
        const kazanc = km <= 10 ? 100 : Math.round(100 * Math.exp(-(km - 10) / 150));
        puan += kazanc;
        sonuclar.push({ il, km, kazanc });
        Z.ogrenme.kaydet(tanim.id, il.plaka, km <= 50);

        const a = svg.getScreenCTM().a; // 1 SVG birimi kaç piksel
        isaretKatmani.append(
          Z.svg("line", { x1: tik[0], y1: tik[1], x2: gercek[0], y2: gercek[1], class: "mesafe-cizgi" }),
          Z.svg("circle", { cx: tik[0], cy: tik[1], r: 6 / a, class: "isaret-tik" }),
          Z.svg("circle", { cx: gercek[0], cy: gercek[1], r: 8 / a, class: "isaret-dogru" }),
          Z.svg("text", {
            x: gercek[0], y: gercek[1] - 14 / a, class: "harita-etiket",
            "font-size": 15 / a, "stroke-width": 4 / a
          }, il.ad));
        if (kazanc >= 60) Z.ses.dogru(); else Z.ses.yanlis();
        ust.ayarla({ puan });

        const yorum = km <= 10 ? "Tam isabet! 🎯" : km <= 50 ? "Çok yakın! 👏" : km <= 150 ? "Fena değil." : "Biraz uzak kaldı.";
        sonucYazi.replaceChildren(
          `${yorum} ${Math.round(km)} km fark · +${kazanc} puan`,
          Z.el("span", { class: "harita-ipucu", style: { display: "block", fontWeight: 500 } },
            `${il.ad} (${il.bolge}, plaka ${iki(il.plaka)}): ${il.not}`));
        devamBtn.style.display = "";
        devamBtn.textContent = i === sorular.length - 1 ? "Sonucu gör 🏁" : "Devam →";
        devamBtn.focus({ preventScroll: true });
      });

      devamBtn.onclick = () => {
        i++;
        if (i < sorular.length) return turGoster();
        const ortalama = Math.round(sonuclar.reduce((t, s) => t + s.km, 0) / sonuclar.length);
        const yakin = sonuclar.filter((s) => s.km <= 50).length;
        Z.sonuc(sahne, tanim, {
          puan,
          xp: puan / 4,
          yorum: ortalama <= 40 ? "Türkiye haritası avucunun içi gibi! 🌟" :
            ortalama <= 100 ? "Çok iyi! Haritayı iyi tanıyorsun. 👏" :
            ortalama <= 200 ? "Fena değil! Keşfet modunda illeri inceleyebilirsin. 💪" :
            "Keşfet modunda illere göz atıp tekrar dene! 📚",
          ek: [["50 km'den yakın", yakin + "/" + sonuclar.length], ["ortalama uzaklık", ortalama + " km"]],
          hatalar: sonuclar.filter((s) => s.km > 75).map((s) => ({
            soru: "📍 " + s.il.ad,
            cevap: Math.round(s.km) + " km uzağa tıkladın",
            not: s.il.bolge + " Bölgesi · " + s.il.not
          })),
          tekrar: () => oyna(sahne, secim)
        });
      };

      turGoster();
    }
  }

  /* ---------- Keşfet modu: tüm illeri haritada incele ---------- */
  function kesfet(sahne, secim) {
    const bilgi = Z.el("div", { class: "harita-ust" },
      Z.el("div", { class: "harita-soru" }, "🔍 Bir ile tıkla"),
      Z.el("div", { class: "harita-ipucu" }, "Renkler coğrafi bölgeleri gösterir"));
    const lejant = Z.el("div", { class: "lejant" }, Object.entries(BOLGE_RENK).map(([b, r]) =>
      Z.el("span", {}, Z.el("i", { style: { background: r } }), b)));
    const { kap } = iskelet(sahne, bilgi, lejant);

    hazirla().then((h) => {
      if (!kap.isConnected) return;
      const { svg, isaretKatmani } = haritaKur(kap, h);
      if (secim.bolge === "tumu") svg.classList.add("etiketsiz"); // kalabalık olmasın: ad üzerine gelince
      const a = svg.getScreenCTM().a;
      const iller = VERI.iller.filter((il) => secim.bolge === "tumu" || il.bolge === secim.bolge);

      const sec = (il, g) => {
        isaretKatmani.querySelectorAll(".secili").forEach((x) => x.classList.remove("secili"));
        g.classList.add("secili");
        isaretKatmani.appendChild(g); // seçili il en üstte görünsün
        bilgi.replaceChildren(
          Z.el("div", { class: "harita-soru" }, il.ad + " ", Z.el("span", {}, "(" + iki(il.plaka) + ")")),
          Z.el("div", { class: "harita-ipucu" }, `${il.bolge} Bölgesi · ${il.not}`));
        Z.ses.tik();
      };

      iller.forEach((il) => {
        const [x, y] = h.proj([il.boylam, il.enlem]);
        const g = Z.svg("g", { class: "kesfet-il" },
          Z.svg("circle", { cx: x, cy: y, r: 6 / a, fill: BOLGE_RENK[il.bolge], class: "kesfet-nokta" }),
          Z.svg("text", {
            x, y: y - 10 / a, class: "harita-etiket",
            "font-size": 12 / a, "stroke-width": 3 / a
          }, il.ad));
        g.addEventListener("click", () => sec(il, g));
        isaretKatmani.appendChild(g);
      });
    }).catch(() => hataGoster(kap, () => kesfet(sahne, secim)));
  }

  Z.oyunEkle(tanim);
})();
