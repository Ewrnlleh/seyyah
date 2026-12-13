/* ==========================================================
   Uygulama: ana sayfa ve sayfa yönlendirme (#/oyun/<id>)
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;
  const sahne = document.getElementById("sahne");

  function anaSayfa() {
    document.title = "Seyyah — Oynayarak Tarih ve Coğrafya";
    const s = Z.seviye(Z.xp());
    const cog = Z.oyunlar.filter((o) => o.kategori === "cog");
    const tar = Z.oyunlar.filter((o) => o.kategori === "tar");

    sahne.replaceChildren(
      Z.el("section", { class: "karsilama" },
        Z.el("div", { class: "karsilama-metin" },
          Z.el("h1", {}, Z.el("i", {}, "Oynayarak öğren:"), " tarih ve coğrafya"),
          Z.el("p", {},
            "Başkentleri, bayrakları, haritaları ve tarihin dönüm noktalarını kısa oyunlarla keşfet. " +
            "Her doğru cevap XP kazandırır; seviye atladıkça yeni unvanlar açılır."),
          Z.el("div", { class: "karsilama-ozet" },
            Z.el("span", {}, `🌍 ${VERI.ulkeler.length} ülke`),
            Z.el("span", {}, `📍 ${VERI.iller.length} il`),
            Z.el("span", {}, `⏳ ${VERI.olaylar.length} tarihî olay`),
            Z.el("span", { title: s.aciklama }, `🏅 Seviye ${s.n}: ${s.unvan}`),
            Z.el("span", { title: "Art arda 3 kez doğru bildiğin sorular" }, `🧠 ${Z.ogrenme.ogrenilenToplam()} soru öğrenildi`))),
        bilgiKarti()),
      gunlukKarti(),
      Z.el("div", { class: "ozel-kartlar" },
        ozelKart("defter", "📔", "Seyahat Defteri",
          `${Z.ogrenme.ogrenilenToplam()} soru öğrenildi · Haritanı gör, ilerlemeni yedekle`),
        ozelKart("duello", "⚔️", "Düello", "Aynı telefonda arkadaşınla yarış; en çok bilen kazanır")),
      Z.el("h2", { class: "bolum-baslik" }, "🗺️ Coğrafya", Z.el("small", {}, "Ülkeler, başkentler, haritalar")),
      Z.el("div", { class: "oyun-izgara" }, cog.map(oyunKarti)),
      Z.el("h2", { class: "bolum-baslik" }, "📜 Tarih", Z.el("small", {}, "Olaylar, yıllar, çağlar")),
      Z.el("div", { class: "oyun-izgara" }, tar.map(oyunKarti)),
      rozetBolumu()
    );
  }

  function ozelKart(id, ikon, ad, alt) {
    return Z.el("a", { class: "ozel-kart", href: "#/oyun/" + id },
      Z.el("span", { class: "ikon" }, ikon),
      Z.el("span", { class: "metin" }, Z.el("strong", {}, ad), Z.el("small", {}, alt)),
      Z.el("span", { class: "ok" }, "→"));
  }

  /* Günün soruları kartı */
  function gunlukKarti() {
    const g = Z.gunluk();
    return Z.el("a", { class: "gunluk-karti" + (g.cozuldu ? " cozuldu" : ""), href: "#/oyun/gunluk" },
      Z.el("span", { class: "ikon" }, "📅"),
      Z.el("div", { class: "metin" },
        Z.el("strong", {}, "Günün Soruları"),
        Z.el("span", {}, g.cozuldu
          ? `Bugün çözdün ✓ (${g.puan} puan). Yarın yeni sorular gelecek.`
          : "Bugünün 5 sorusu seni bekliyor. Her gün çöz, serini büyüt!")),
      Z.el("div", { class: "seri" }, Z.el("b", {}, "🔥 " + g.seri), Z.el("small", {}, "gün seri")),
      g.paylas ? Z.el("button", {
        class: "btn ikincil", type: "button",
        onclick: (e) => { e.preventDefault(); e.stopPropagation(); Z.paylas(g.paylas); }
      }, "📤 Paylaş") : null,
      Z.el("span", { class: "btn tar" }, g.cozuldu ? "Tekrar bak" : "Çöz →"));
  }

  /* Rozetler */
  function rozetBolumu() {
    const liste = Z.rozetler.liste();
    const kazanilan = liste.filter((r) => r.kazanildi).length;
    return Z.el("section", {},
      Z.el("h2", { class: "bolum-baslik" }, "🏅 Rozetler", Z.el("small", {}, `${kazanilan}/${liste.length} kazanıldı`)),
      Z.el("div", { class: "rozet-izgara" }, liste.map((r) => Z.el("div", {
        class: "rozet" + (r.kazanildi ? " kazanildi" : ""),
        title: r.kazanildi ? r.kazanildi + " tarihinde kazanıldı" : "Henüz kazanılmadı"
      },
        Z.el("span", { class: "ikon" }, r.kazanildi ? r.ikon : "🔒"),
        Z.el("strong", {}, r.ad),
        Z.el("small", {}, r.aciklama)))));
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
      document.title = oyun.ad + " — Seyyah";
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

  /* Gündüz / gece atlası düğmesi */
  const temaBtn = document.getElementById("tema-btn");
  const temaCiz = () => {
    const gece = Z.tema.al() === "gece";
    temaBtn.textContent = gece ? "☀️" : "🌙";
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
  Z.oyuncuCiz();
  Z.rotaCiz();
})();
