/* Doğa Haritası: dağ, göl, akarsu ve denizleri haritada bul */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const TUR = 10;

  /* Alanlara göre görünüm, projeksiyon ve puanlama */
  const ALANLAR = {
    turkiye: {
      veri: () => VERI.fizikiTurkiye,
      kutu: [25.3, 35.5, 45.2, 42.5],
      proj: () => H.yerelProj(39, 100),
      tam: 15, yayilim: 120, // 15 km'ye kadar tam puan, sonra yavaşça azalır
      etiket: 15
    },
    dunya: {
      veri: () => VERI.fizikiDunya,
      kutu: null, // tüm dünya
      proj: () => H.dunyaProj(160),
      tam: 150, yayilim: 1200,
      etiket: 13
    }
  };
  const KONULAR = { yer: "Dağlar ve ovalar", su: "Göller, akarsular, şelaleler", kiyi: "Denizler, boğazlar, adalar" };

  const tanim = {
    id: "doga-haritasi",
    ad: "Doğa Haritası",
    ikon: "⛰️",
    kategori: "cog",
    aciklama: "Dağları, gölleri, akarsuları ve denizleri haritada bul.",
    nasil: "Bir dağ, göl, akarsu ya da deniz adı çıkar; haritada nerede olduğunu düşünüyorsan oraya tıkla. " +
      "Akarsu ve sıradağlarda hattın herhangi bir yerine tıklaman yeter. Ne kadar yakınsan o kadar puan.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "alan", baslik: "Harita", secimler: [{ id: "turkiye", ad: "🇹🇷 Türkiye" }, { id: "dunya", ad: "🌍 Dünya" }] },
      {
        id: "konu", baslik: "Konu", secimler: [{ id: "tumu", ad: "Hepsi" }]
          .concat(Object.keys(KONULAR).map((k) => ({ id: k, ad: KONULAR[k] })))
      }
    ], (secim) => oyna(sahne, secim));
  }

  const onbellek = {};
  function hazirla(alanId) {
    if (onbellek[alanId]) return Promise.resolve(onbellek[alanId]);
    const A = ALANLAR[alanId];
    return H.ulkeler().then((ulkeler) => {
      const proj = A.proj();
      let gorunum, liste;
      if (A.kutu) {
        gorunum = H.bolgeKutusu(A.kutu, proj, 0);
        liste = ulkeler.filter((u) => {
          const k = H.kutu([u], proj);
          return k.x < gorunum.x + gorunum.w && k.x + k.w > gorunum.x && k.y < gorunum.y + gorunum.h && k.y + k.h > gorunum.y;
        });
      } else {
        liste = ulkeler.filter((u) => u.id !== "010"); // Antarktika hariç
        const k = H.kutu(liste, proj);
        gorunum = { x: k.x - 6, y: k.y - 6, w: k.w + 12, h: k.h + 12 };
      }
      onbellek[alanId] = { proj, gorunum, yollar: liste.map((u) => ({ id: u.id, d: H.yol(u, proj, 1) })) };
      return onbellek[alanId];
    });
  }

  /* Tıklanan nokta ile yer arasındaki en kısa mesafe (km): hat üzerindeki ara noktalara da bakılır */
  function uzaklik(tik, yer) {
    const n = yer.noktalar;
    let enAz = Infinity;
    const bak = (e, b) => { enAz = Math.min(enAz, H.mesafe(tik, [b, e])); };
    bak(n[0][0], n[0][1]);
    for (let i = 1; i < n.length; i++) {
      const [e1, b1] = n[i - 1], [e2, b2] = n[i];
      for (let t = 1; t <= 20; t++) bak(e1 + ((e2 - e1) * t) / 20, b1 + ((b2 - b1) * t) / 20);
    }
    return Math.max(0, enAz - yer.r);
  }

  function oyna(sahne, secim) {
    const A = ALANLAR[secim.alan];
    const ust = Z.oyunUst(tanim);
    const kap = Z.el("div", { class: "harita-kap" }, Z.el("div", { class: "harita-yukleniyor" }, "🗺️ Harita yükleniyor…"));
    const soruYazi = Z.el("div", { class: "harita-soru" });
    const ipucu = Z.el("div", { class: "harita-ipucu" });
    const sonucYazi = Z.el("div", { class: "sonuc-yazi" });
    const devamBtn = Z.el("button", { class: "btn cog", type: "button" }, "Devam →");
    sahne.replaceChildren(ust.kok,
      Z.el("div", { class: "harita-ust" }, soruYazi, ipucu),
      kap,
      Z.el("div", { class: "harita-alt" }, sonucYazi, devamBtn));

    hazirla(secim.alan).then(kur).catch(() => {
      kap.replaceChildren(Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Harita yüklenemedi. İnternet bağlantını kontrol edip ",
        Z.el("button", { class: "btn", type: "button", onclick: () => oyna(sahne, secim) }, "tekrar dene")));
    });

    function kur(h) {
      const svg = Z.svg("svg", { role: "img", "aria-label": "Fiziki harita" });
      const ulkeKatmani = Z.svg("g");
      const isaretKatmani = Z.svg("g");
      h.yollar.forEach((u) => ulkeKatmani.appendChild(Z.svg("path", {
        d: u.d, class: secim.alan === "turkiye" && u.id === "792" ? "ulke tr-ulke" : secim.alan === "turkiye" ? "ulke pasif" : "ulke"
      })));
      svg.append(ulkeKatmani, isaretKatmani);
      kap.replaceChildren(svg);
      H.yakinlastirma(svg, kap, h.gorunum);

      const havuz = A.veri().filter((y) => secim.konu === "tumu" || VERI.fizikiTurler[y.tur].grup === secim.konu);
      const sorular = Z.sec(havuz, Math.min(TUR, havuz.length));
      const sonuclar = [];
      let i = 0, puan = 0, cozuldu = false;

      function turGoster() {
        cozuldu = false;
        isaretKatmani.replaceChildren();
        svg.classList.add("tr-oynanabilir", "fiz-oynanabilir");
        const y = sorular[i];
        ust.ayarla({ tur: `${i + 1}/${sorular.length}`, puan });
        soruYazi.replaceChildren(VERI.fizikiTurler[y.tur].ikon + " Nerede: ", Z.el("span", {}, y.ad));
        ipucu.textContent = y.noktalar.length > 1 ? "Hattın herhangi bir yerine tıkla" : "Bulunduğu yere tıkla";
        sonucYazi.replaceChildren();
        devamBtn.style.display = "none";
      }

      /* Doğru yeri çiz: hat, alan ya da nokta */
      function yeriCiz(y) {
        const a = svg.getScreenCTM().a;
        const grup = VERI.fizikiTurler[y.tur].grup === "yer" ? "yer" : "su";
        const noktalar = y.noktalar.map(([e, b]) => h.proj([b, e]));
        if (noktalar.length > 1) {
          isaretKatmani.appendChild(Z.svg("path", {
            d: "M" + noktalar.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" L"),
            class: "fiz-cizgi " + grup
          }));
        } else if (y.r) {
          const [e, b] = y.noktalar[0];
          const yaricap = Math.abs(h.proj([b, e + y.r / 111])[1] - noktalar[0][1]);
          isaretKatmani.appendChild(Z.svg("circle", { cx: noktalar[0][0], cy: noktalar[0][1], r: yaricap, class: "fiz-alan " + grup }));
        }
        // Etiket: hattın ortasına, noktada noktanın üstüne
        const orta = noktalar[Math.floor(noktalar.length / 2)];
        isaretKatmani.append(
          Z.svg("circle", { cx: orta[0], cy: orta[1], r: 7 / a, class: "isaret-dogru" }),
          Z.svg("text", {
            x: orta[0], y: orta[1] - 13 / a, class: "harita-etiket",
            "font-size": A.etiket / a, "stroke-width": 4 / a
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
        const kazanc = km <= A.tam ? 100 : Math.round(100 * Math.exp(-(km - A.tam) / A.yayilim));
        puan += kazanc;
        sonuclar.push({ y, km, kazanc });

        const noktalar = yeriCiz(y);
        const a = svg.getScreenCTM().a;
        // En yakın noktaya bir çizgi çek
        let yakin = noktalar[0], d = Infinity;
        noktalar.forEach((p) => { const f = Math.hypot(p[0] - tik[0], p[1] - tik[1]); if (f < d) { d = f; yakin = p; } });
        if (km > 0 && noktalar.length === 1) {
          isaretKatmani.prepend(Z.svg("line", { x1: tik[0], y1: tik[1], x2: yakin[0], y2: yakin[1], class: "mesafe-cizgi" }));
        }
        isaretKatmani.appendChild(Z.svg("circle", { cx: tik[0], cy: tik[1], r: 6 / a, class: "isaret-tik" }));
        if (kazanc >= 60) Z.ses.dogru(); else Z.ses.yanlis();
        ust.ayarla({ puan });

        const yorum = km === 0 || km <= A.tam ? "Tam isabet! 🎯" : kazanc >= 60 ? "Çok yakın! 👏" : kazanc >= 25 ? "Fena değil." : "Biraz uzak kaldı.";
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
          xp: puan / 4,
          yorum: oran >= 0.8 ? "Haritayı ezbere biliyorsun! 🌟" :
            oran >= 0.55 ? "Çok iyi! Yer şekillerini iyi tanıyorsun. 👏" :
            oran >= 0.3 ? "Fena değil! Tekrar listesine göz at. 💪" : "Biraz pratikle hepsini öğrenirsin! 📚",
          ek: [["isabetli tahmin", iyi + "/" + sonuclar.length]],
          hatalar: sonuclar.filter((s) => s.kazanc < 60).map((s) => ({
            soru: VERI.fizikiTurler[s.y.tur].ikon + " " + s.y.ad,
            cevap: Math.round(s.km) + " km uzağa tıkladın",
            not: s.y.bilgi
          })),
          tekrar: () => oyna(sahne, secim)
        });
      };

      turGoster();
    }
  }

  Z.oyunEkle(tanim);
})();
