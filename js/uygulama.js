/* ==========================================================
   Uygulama: ana sayfa ve sayfa yönlendirme (#/oyun/<id>)
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;
  const sahne = document.getElementById("sahne");

  // Aynı çizgi kalınlığı ve ölçüyle çizilen arayüz simgeleri.
  const yollar = {
    kesif: "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16",
    oyun: "M8 6h8q4 0 5 6l1 5q0 5-5 1l-2-2H9l-2 2q-5 4-5-1l1-5q1-6 5-6ZM6 11h4m-2-2v4m7-1h.2m2-2h.2",
    defter: "M5 5q0-2 2-2h12v18H7q-2 0-2-2ZM5 17h14M3 7h4m-4 6h4m4-5h4",
    duello: "M3 3l4 1 12 13-2 2L4 7Zm12 17 5-5m-2 3 3 3M14 7l3-3 4-1-1 4-3 3M4 15l5 5m-6 1 7-7",
    ses: "M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12",
    sessiz: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5",
    gece: "M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z",
    gunduz: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    indir: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
    gun: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1",
    ok: "M4 12h16m-7-7 7 7-7 7",
    zar: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7 7h.4m9.2 0h.4M12 12h.4M7 17h.4m9.2 0h.4",
    cog: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z",
    tar: "M3 8l9-5 9 5H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 20h18",
    seri: "M9 2q7 3 6 10 3-1 3-5 9 14-6 15Q0 21 6 10q2 4 3 3 3-4 0-11Z",
    kupa: "M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-4 1h8"
  };
  function simge(ad) {
    return Z.svg("svg", { class: "simge simge-" + ad, viewBox: "0 0 24 24", "aria-hidden": "true" },
      Z.svg("path", { d: yollar[ad] }));
  }

  for (const a of document.querySelectorAll(".ana-menu a")) a.prepend(simge(a.dataset.ikon));
  document.getElementById("yukle-btn").replaceChildren(simge("indir"));

  // Satır ve sütun sırası ikonlar/oyunlar.webp ile aynıdır.
  const kapaklar = [
    "baskentler", "bayraklar", "dunya-haritasi", "siluetler",
    "turkiye-haritasi", "doga-haritasi", "sehirler", "plakalar",
    "buyukten-kucuge", "orgutler", "komsular", "paradil",
    "meshurlar", "zaman-cizelgesi", "hangi-yil", "padisahlar",
    "kim-kimdir", "antlasmalar", "miras", "duello"
  ];
  function kapak(id) {
    const sira = kapaklar.indexOf(id);
    if (sira < 0) return Z.el("span", { class: "kapak" }, Z.oyunBul(id).ikon);
    // Görseldeki hücreler tam eşit değil. Komşu çizimlere taşmamak için iç sınırları kullan.
    const x = [2, 399, 795, 1192][sira % 4];
    const y = [2, 212, 418, 610, 802][Math.floor(sira / 4)];
    const h = [206, 201, 188, 187, 188][Math.floor(sira / 4)];
    return Z.el("span", { class: "kapak", "aria-hidden": "true", style: {
      backgroundSize: (1586 / 392 * 100) + "% " + (992 / h * 100) + "%",
      backgroundPosition: (x / (1586 - 392) * 100) + "% " + (y / (992 - h) * 100) + "%"
    } });
  }

  let secili = "tumu";
  function katalog() {
    document.title = "Oyunlar — Seyyah";
    const liste = Z.oyunlar.filter((o) => o.kategori !== "ozel");
    const oyunlar = Z.el("div", { class: "oyun-izgara" });
    const filtreler = Z.el("div", { class: "filtreler", role: "group", "aria-label": "Oyun kategorisi" });
    const sayi = Z.el("small", { "aria-live": "polite" });
    const secilenler = () => liste.filter((o) => secili === "tumu" || o.kategori === secili);
    function guncelle() {
      for (const b of filtreler.children) b.setAttribute("aria-pressed", String(b.dataset.tur === secili));
      const sonuc = secilenler();
      sayi.textContent = sonuc.length;
      oyunlar.replaceChildren(...sonuc.map(oyunKarti));
    }
    for (const [tur, ad] of [["tumu", "Tümü"], ["cog", "Coğrafya"], ["tar", "Tarih"]]) {
      filtreler.append(Z.el("button", { type: "button", "data-tur": tur,
        onclick: () => { secili = tur; guncelle(); }
      }, tur === "tumu" ? null : simge(tur), ad));
    }
    guncelle();
    sahne.replaceChildren(
      Z.el("section", { class: "katalog" },
        Z.el("div", { class: "katalog-ust" },
          Z.el("h1", {}, "Oyunlar", sayi), filtreler,
          Z.el("button", { class: "rastgele", type: "button",
            onclick: () => { location.hash = "#/oyun/" + Z.rastgele(secilenler()).id; }
          }, simge("zar"), "Rastgele oyna")),
        oyunlar),
      bilgiKarti(), rozetBolumu()
    );
  }

  function gunlukKarti() {
    const g = Z.gunluk();
    return Z.el("section", { class: "gunluk-karti" },
      Z.el("div", { class: "gunluk-metin" },
        Z.el("h2", {}, "Günün Soruları"),
        Z.el("p", {}, g.cozuldu ? g.puan + " puan · " + g.seri + " günlük seri" : "5 soru · 1,5 kat XP")),
      g.paylas ? Z.el("button", { class: "paylas", type: "button", onclick: () => Z.paylas(g.paylas) }, "Paylaş") : null,
      Z.el("a", { class: "btn gunluk-basla", href: "#/oyun/gunluk" },
        g.cozuldu ? "Tekrar" : "Başla", simge("ok")));
  }

  function oyunKarti(o) {
    const rekor = Z.rekor(o.id);
    return Z.el("a", { class: "oyun-karti " + o.kategori, href: "#/oyun/" + o.id },
      kapak(o.id),
      Z.el("div", { class: "kart-govde" },
        Z.el("div", { class: "kart-ust" },
          Z.el("h3", {}, o.ad), simge("ok")),
        Z.el("p", {}, o.aciklama),
        rekor ? Z.el("small", {}, simge("kupa"), "En iyi puanın " + rekor) : null));
  }

  /* Rozetler */
  function rozetBolumu() {
    const liste = Z.rozetler.liste();
    const kazanilan = liste.filter((r) => r.kazanildi).length;
    return Z.el("section", {},
      Z.el("h2", { class: "bolum-baslik" }, "Rozetler", Z.el("small", {}, `${kazanilan}/${liste.length} kazanıldı`)),
      Z.el("div", { class: "rozet-izgara" }, liste.map((r) => Z.el("div", {
        class: "rozet" + (r.kazanildi ? " kazanildi" : ""),
        title: r.kazanildi ? r.kazanildi + " tarihinde kazanıldı" : "Henüz kazanılmadı"
      },
        Z.el("span", { class: "ikon" }, r.ikon),
        Z.el("strong", {}, r.ad),
        Z.el("small", {}, r.aciklama)))));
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
    const katalogAcik = location.hash === "#/oyunlar";
    const harita = !oyun && !katalogAcik;
    const kesif = harita || !!oyun?.kesif;
    document.body.classList.toggle("deniz", kesif);
    sahne.classList.toggle("kesif", harita);
    sahne.classList.toggle("ada-tur", !!oyun?.kesif);
    const bolum = kesif || oyun?.id === "gunluk" ? "kesif" : ["defter", "duello"].includes(oyun?.id) ? oyun.id : "oyun";
    for (const a of document.querySelectorAll(".ana-menu a")) {
      const aktif = a.dataset.ikon === bolum;
      if (aktif) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    if (oyun) {
      document.title = oyun.ad + " — Seyyah";
      oyun.baslat(sahne);
      const baslik = sahne.querySelector(".kurulum-baslik .ikon");
      if (baslik) baslik.replaceWith(kapak(oyun.id));
    } else if (katalogAcik) {
      katalog();
    } else {
      document.title = "Keşif Adaları — Seyyah";
      Z.kesif(sahne, gunlukKarti());
    }
  };

  /* Ses düğmesi */
  const sesBtn = document.getElementById("ses-btn");
  const sesCiz = () => {
    sesBtn.replaceChildren(simge(Z.ses.acik ? "ses" : "sessiz"));
    sesBtn.setAttribute("aria-pressed", String(Z.ses.acik));
  };
  sesBtn.addEventListener("click", () => {
    Z.ses.acik = !Z.ses.acik;
    Z.kayit.yaz("ses", Z.ses.acik);
    sesCiz();
    Z.ses.tik();
  });
  sesCiz();

  /* Gündüz / gece atlası düğmesi */
  const temaBtn = document.getElementById("tema-btn");
  const temaCiz = () => {
    const gece = Z.tema.al() === "gece";
    temaBtn.replaceChildren(simge(gece ? "gunduz" : "gece"));
    temaBtn.title = gece ? "Gündüz atlasına geç" : "Gece atlasına geç";
  };
  temaBtn.addEventListener("click", () => { Z.tema.degistir(); temaCiz(); Z.ses.tik(); });
  temaCiz();

  /* Uygulama olarak yükleme ve çevrimdışı çalışma (yalnızca http/https üzerinden) */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => { /* desteklenmiyor */ });
  }
  const yukleBtn = document.getElementById("yukle-btn");
  let yuklemeIstegi = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    yuklemeIstegi = e;
    yukleBtn.hidden = false;
  });
  yukleBtn.addEventListener("click", async () => {
    if (!yuklemeIstegi) return;
    yuklemeIstegi.prompt();
    await yuklemeIstegi.userChoice;
    yuklemeIstegi = null;
    yukleBtn.hidden = true;
  });
  window.addEventListener("appinstalled", () => Z.toast("📲 Seyyah yüklendi! Artık internetsiz de açabilirsin."));

  window.addEventListener("hashchange", Z.rotaCiz);
  Z.ayarCiz = () => { sesCiz(); temaCiz(); };
  Z.oyuncuCiz();
  Z.rotaCiz();
})();
