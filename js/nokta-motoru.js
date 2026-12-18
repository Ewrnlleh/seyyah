/* ==========================================================
   Nokta motoru: "haritada yerini bul" oyunları (uzaklığa göre puan)
   Doğa Haritası ve Şehir Avı bunu kullanır.

   Z.noktaOyunu(sahne, tanim, {
     alan: "turkiye" | "dunya",
     kutu: [batı, güney, doğu, kuzey] | null   // dünya haritasında yakınlaşılacak bölge
     sorular: [{ ad, noktalar: [[enlem, boylam], ...], r, bilgi, ikon, grup: "yer"|"su"|"sehir", anahtar }],
     tam, yayilim,          // tam km'ye kadar 100 puan, sonra exp(-(km - tam) / yayilim)
     tekrar
   })
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const TR_KUTU = [25.3, 35.5, 45.2, 42.5];

  /* Ülke yolları alan başına bir kez hesaplanır */
  const onbellek = {};
  function hazirla(alan) {
    if (onbellek[alan]) return Promise.resolve(onbellek[alan]);
    return H.ulkeler().then((ulkeler) => {
      let proj, liste, dunya = null;
      if (alan === "turkiye") {
        proj = H.yerelProj(39, 100);
        const g = H.bolgeKutusu(TR_KUTU, proj, 0);
        liste = ulkeler.filter((u) => {
          const k = H.kutu([u], proj);
          return k.x < g.x + g.w && k.x + k.w > g.x && k.y < g.y + g.h && k.y + k.h > g.y;
        });
      } else {
        proj = H.dunyaProj(160);
        liste = ulkeler.filter((u) => u.id !== "010"); // Antarktika hariç
        const k = H.kutu(liste, proj);
        dunya = { x: k.x - 6, y: k.y - 6, w: k.w + 12, h: k.h + 12 };
      }
      onbellek[alan] = { proj, dunya, yollar: liste.map((u) => ({ id: u.id, d: H.yol(u, proj, 1) })) };
      return onbellek[alan];
    });
  }

  /* Tıklanan nokta ile yer arasındaki en kısa mesafe (km); hat üzerindeki ara noktalara da bakılır */
  function uzaklik(tik, yer) {
    const n = yer.noktalar;
    let enAz = Infinity;
    const bak = (e, b) => { enAz = Math.min(enAz, H.mesafe(tik, [b, e])); };
    bak(n[0][0], n[0][1]);
    for (let i = 1; i < n.length; i++) {
      const [e1, b1] = n[i - 1], [e2, b2] = n[i];
      for (let t = 1; t <= 20; t++) bak(e1 + ((e2 - e1) * t) / 20, b1 + ((b2 - b1) * t) / 20);
    }
    return Math.max(0, enAz - (yer.r || 0));
  }

  Z.noktaOyunu = function (sahne, tanim, ayar) {
    const tr = ayar.alan === "turkiye";
    const ust = Z.oyunUst(tanim);
    const kap = Z.el("div", { class: "harita-kap" }, Z.el("div", { class: "harita-yukleniyor" }, "🗺️ Harita yükleniyor…"));
    const soruYazi = Z.el("div", { class: "harita-soru" });
    const ipucu = Z.el("div", { class: "harita-ipucu" });
    const sonucYazi = Z.el("div", { class: "sonuc-yazi" });
    const devamBtn = Z.el("button", { class: "btn " + tanim.kategori, type: "button" }, "Devam →");
    sahne.replaceChildren(ust.kok,
      Z.el("div", { class: "harita-ust" }, soruYazi, ipucu),
      kap,
      Z.el("div", { class: "harita-alt" }, sonucYazi, devamBtn));

    hazirla(ayar.alan).then(kur).catch(() => {
      kap.replaceChildren(Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Harita yüklenemedi. İnternet bağlantını kontrol edip ",
        Z.el("button", { class: "btn", type: "button", onclick: ayar.tekrar }, "tekrar dene")));
    });

    function kur(h) {
      if (!kap.isConnected) return;
      const gorunum = tr ? H.bolgeKutusu(TR_KUTU, h.proj, 0) : ayar.kutu ? H.bolgeKutusu(ayar.kutu, h.proj) : h.dunya;
      const svg = Z.svg("svg", { role: "img", "aria-label": "Harita" });
      const ulkeKatmani = Z.svg("g");
      const isaretKatmani = Z.svg("g");
      h.yollar.forEach((u) => ulkeKatmani.appendChild(Z.svg("path", {
        d: u.d, class: tr ? (u.id === "792" ? "ulke tr-ulke" : "ulke pasif") : "ulke"
      })));
      svg.append(ulkeKatmani, isaretKatmani);
      kap.replaceChildren(svg);
      H.yakinlastirma(svg, kap, gorunum);

      const sorular = ayar.sorular;
      const sonuclar = [];
      let i = 0, puan = 0, cozuldu = false;
      const etiketBoyu = tr ? 15 : 13;

      function turGoster() {
        cozuldu = false;
        isaretKatmani.replaceChildren();
        svg.classList.add("tr-oynanabilir", "fiz-oynanabilir");
        const y = sorular[i];
        ust.ayarla({ tur: `${i + 1}/${sorular.length}`, puan });
        soruYazi.replaceChildren((y.ikon || "📍") + " Nerede: ", Z.el("span", {}, y.ad));
        ipucu.textContent = y.ipucu || (y.noktalar.length > 1 ? "Hattın herhangi bir yerine tıkla" : "Bulunduğu yere tıkla");
        sonucYazi.replaceChildren();
        devamBtn.style.display = "none";
      }

      /* Doğru yeri çiz: hat, alan ya da nokta */
      function yeriCiz(y) {
        const a = svg.getScreenCTM().a;
        const sinif = y.grup === "yer" ? "yer" : "su";
        const noktalar = y.noktalar.map(([e, b]) => h.proj([b, e]));
        if (noktalar.length > 1 && !y.sadeceEtiket) {
          isaretKatmani.appendChild(Z.svg("path", {
            d: "M" + noktalar.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" L"),
            class: "fiz-cizgi " + sinif
          }));
        } else if (y.r && noktalar.length === 1) {
          const [e, b] = y.noktalar[0];
          const yaricap = Math.abs(h.proj([b, e + y.r / 111])[1] - noktalar[0][1]);
          isaretKatmani.appendChild(Z.svg("circle", { cx: noktalar[0][0], cy: noktalar[0][1], r: yaricap, class: "fiz-alan " + sinif }));
        }
        const orta = y.etiket ? h.proj([y.etiket[1], y.etiket[0]]) : noktalar[Math.floor(noktalar.length / 2)];
        isaretKatmani.append(
          Z.svg("circle", { cx: orta[0], cy: orta[1], r: 7 / a, class: "isaret-dogru" }),
          Z.svg("text", {
            x: orta[0], y: orta[1] - 13 / a, class: "harita-etiket",
            "font-size": etiketBoyu / a, "stroke-width": 4 / a
          }, y.ad));
        return noktalar;
      }

      svg.addEventListener("click", (e) => {
        if (cozuldu) return;
        cozuldu = true;
        svg.classList.remove("tr-oynanabilir", "fiz-oynanabilir");
        const y = sorular[i];
        const tik = H.svgNokta(svg, e);
        const km = uzaklik(h.proj.ters(tik), y);
        const kazanc = km <= ayar.tam ? 100 : Math.round(100 * Math.exp(-(km - ayar.tam) / ayar.yayilim));
        puan += kazanc;
        sonuclar.push({ y, km, kazanc });
        if (y.anahtar != null) Z.ogrenme.kaydet(tanim.id, y.anahtar, kazanc >= 60);

        const noktalar = yeriCiz(y);
        const a = svg.getScreenCTM().a;
        if (km > 0 && noktalar.length === 1) {
          isaretKatmani.prepend(Z.svg("line", { x1: tik[0], y1: tik[1], x2: noktalar[0][0], y2: noktalar[0][1], class: "mesafe-cizgi" }));
        }
        isaretKatmani.appendChild(Z.svg("circle", { cx: tik[0], cy: tik[1], r: 6 / a, class: "isaret-tik" }));
        if (kazanc >= 60) Z.ses.dogru(); else Z.ses.yanlis();
        ust.ayarla({ puan });

        const yorum = km <= ayar.tam ? "Tam isabet! 🎯" : kazanc >= 60 ? "Çok yakın! 👏" : kazanc >= 25 ? "Fena değil." : "Biraz uzak kaldı.";
        sonucYazi.replaceChildren(
          `${yorum} ${Math.round(km)} km fark · +${kazanc} puan`,
          Z.el("span", { class: "harita-ipucu", style: { display: "block", fontWeight: 500 } }, `${y.ad}: ${y.bilgi}`));
        devamBtn.style.display = "";
        devamBtn.textContent = i === sorular.length - 1 ? "Sonucu gör 🏁" : "Devam →";
        devamBtn.focus({ preventScroll: true });
      });

      devamBtn.onclick = () => {
        i++;
        if (i < sorular.length) return turGoster();
        const iyi = sonuclar.filter((s) => s.kazanc >= 60).length;
        const oran = puan / (sorular.length * 100);
        Z.sonuc(sahne, tanim, {
          puan,
          dogru: iyi,
          toplam: sonuclar.length,
          xp: puan / 4,
          yorum: oran >= 0.8 ? "Haritayı ezbere biliyorsun! 🌟" :
            oran >= 0.55 ? "Çok iyi! Yerleri iyi tanıyorsun. 👏" :
            oran >= 0.3 ? "Fena değil! Tekrar listesine göz at. 💪" : "Biraz pratikle hepsini öğrenirsin! 📚",
          hatalar: sonuclar.filter((s) => s.kazanc < 60).map((s) => ({
            soru: (s.y.ikon || "📍") + " " + s.y.ad,
            cevap: Math.round(s.km) + " km uzağa tıkladın",
            not: s.y.bilgi
          })),
          tekrar: ayar.tekrar
        });
      };

      turGoster();
    }
  };
})();
