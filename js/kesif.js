/* Keşif haritası ve süresiz üç soruluk ada turları */
(function () {
  "use strict";
  const Z = window.Z;
  const adalar = [
    { id: "fener", ad: "Başkent Feneri", oyun: "baskentler", sorular: baskentler },
    { id: "tapinak", ad: "Zaman Tapınağı", oyun: "hangi-yil", sorular: yillar },
    { id: "iskele", ad: "Anadolu İskelesi", oyun: "plakalar", sorular: iller }
  ];
  Z.adaYildizlari = () => adalar.reduce((n, a) => n + Z.rekor(a.id), 0);

  function baskentler() {
    return sec("baskentler", VERI.ulkeler, u => u.ad).map((u, i) => {
      const alan = i === 1 ? "ad" : "baskent";
      const yakin = VERI.ulkeler.filter(x => x.kita === u.kita && x !== u);
      return {
        ust: i === 1 ? "Hangi ülkenin başkenti?" : "Bu ülkenin başkenti neresi?",
        metin: i === 1 ? u.baskent : u.ad, anahtar: u.ad,
        cevap: u[alan], secenekler: Z.secenekler(u[alan], yakin.map(x => x[alan]), 3),
        bilgi: u.not
      };
    });
  }

  function yillar() {
    const havuz = VERI.olaylar.filter(o => !o.bilgi.includes("~"));
    return sec("hangi-yil", havuz, o => o.id).map(o => {
      const yil = VERI.yilYaz(o.yil);
      const yakin = havuz.filter(x => x.yil !== o.yil)
        .sort((a, b) => Math.abs(a.yil - o.yil) - Math.abs(b.yil - o.yil)).slice(0, 12);
      return {
        ust: "Hangi yıl?", metin: o.ad, anahtar: o.id, cevap: yil,
        secenekler: Z.secenekler(yil, yakin.map(x => VERI.yilYaz(x.yil)), 3), bilgi: o.bilgi
      };
    });
  }

  function iller() {
    const plaka = il => String(il.plaka).padStart(2, "0");
    return sec("plakalar", VERI.iller, il => il.plaka).map((il, i) => {
      const cevap = [il.ad, il.bolge, plaka(il)][i];
      const havuz = [VERI.iller.map(x => x.ad), Object.values(VERI.bolgeler), VERI.iller.map(plaka)][i];
      return {
        ust: ["Bu plaka hangi ilin?", "Hangi coğrafi bölgede?", "Plaka kodu kaç?"][i],
        metin: i === 0 ? plaka(il) : il.ad, anahtar: il.plaka, cevap,
        secenekler: Z.secenekler(cevap, havuz, 3), bilgi: il.not
      };
    });
  }

  function yildiz(kazanildi) {
    return Z.svg("svg", { viewBox: "0 0 24 24", class: "yildiz" + (kazanildi ? " altin" : ""), "aria-hidden": "true" },
      Z.svg("path", { d: "M12 1.6l3.25 6.7 7.4 1.1-5.35 5.2 1.26 7.4L12 18.54 5.44 22l1.26-7.4-5.35-5.2 7.4-1.1Z" }));
  }
  function yildizlar(n) {
    return Z.el("span", { class: "yildizlar", role: "img", "aria-label": n + " / 3 yıldız" },
      [1, 2, 3].map(i => yildiz(i <= n)));
  }

  const resim = ada => Z.el("img", { src: "ikonlar/" + ada.id + ".webp", alt: "", draggable: "false", width: 750, height: 685 });
  const adres = ada => "#/oyun/" + ada.id;

  function durak(ada) {
    const n = Z.rekor(ada.id);
    return Z.el("a", { class: "durak " + ada.id, href: adres(ada),
      "aria-label": ada.ad + " turuna başla. En iyi sonuç " + n + " / 3 yıldız." },
      resim(ada),
      Z.el("span", { class: "tabela" }, Z.el("strong", {}, ada.ad), yildizlar(n),
        Z.svg("svg", { class: "oynat", viewBox: "0 0 24 24", "aria-hidden": "true" },
          Z.svg("path", { d: "M7 4L20 12 7 20Z" }))));
  }

  function rota(sinif, yol) {
    return Z.svg("svg", { class: "yol " + sinif, viewBox: "0 0 1000 400", preserveAspectRatio: "none", "aria-hidden": "true" },
      Z.svg("path", { d: yol, "vector-effect": "non-scaling-stroke" }));
  }

  Z.kesif = function (sahne, gunluk) {
    const n = Z.adaYildizlari();
    const kart = Z.el("dialog", { class: "ada-kart", "aria-labelledby": "ada-rozet" },
      Z.el("div", { class: "posta" }, Z.el("strong", {}, "★ " + n + " / 9")),
      Z.el("h2", { id: "ada-rozet" }, "Ada Kâşifi"),
      Z.el("p", {}, n === 9 ? "Üç adada da üçte üç yaptın. Ada Kâşifi rozetini kazandın!"
        : "Her adada en iyi turun sayılır. Dokuz yıldızı toplayınca Ada Kâşifi rozetini kazanırsın."),
      adalar.map(a => Z.el("a", { href: adres(a) }, a.ad, yildizlar(Z.rekor(a.id)))),
      Z.el("button", { type: "button", class: "btn", onclick: () => kart.close() }, "Haritaya dön"));
    sahne.replaceChildren(
      kart,
      Z.el("div", { class: "kesif-baslik" },
        Z.el("h1", {}, "Keşif Adaları"),
        Z.el("p", {}, n === 9 ? "Tüm yıldızlar senin! Her adada yeni sorular var." : "Bir ada seç. Üç soruyu çöz, yıldızları topla."),
        Z.el("button", { type: "button", class: "toplam-yildiz", title: "Ada Kâşifi rozeti", "aria-haspopup": "dialog",
          "aria-label": n + " / 9 yıldız, ada sonuçlarını göster", onclick: () => kart.showModal() }, yildiz(true), n + " / 9")),
      Z.el("nav", { class: "adalar", "aria-label": "Üç soruluk keşif turları" },
        rota("yatay", "M130 270 C310 355 306 106 484 181 S672 350 867 249"),
        rota("dikey", "M230 80 C300 167 810 61 790 193 S230 210 222 330"),
        adalar.map(durak)),
      gunluk);
  };

  // Aynı oturumdaki son turun sorularını hemen tekrar sorma.
  const sonTur = new Map();
  function sec(oyun, havuz, anahtar) {
    const onceki = sonTur.get(oyun) || [];
    const sorular = Z.akilliSec(oyun, havuz.filter(x => !onceki.includes(x)), 3, anahtar);
    sonTur.set(oyun, sorular);
    return sorular;
  }

  function tur(sahne, ada) {
    const sayac = Z.el("span", { class: "adim", "aria-live": "polite" });
    const izler = Z.el("span", { class: "izler" });
    const baslik = Z.el("div", { class: "tur-baslik" },
      Z.el("a", { class: "donus", href: "#/" }, "‹ Harita"),
      Z.el("h1", {}, ada.ad), sayac);
    const ust = {
      kok: Z.el("div", { class: "tur-ust" }, baslik, izler, resim(ada)),
      ayarla({ i, sonuclar }) {
        sayac.textContent = (i + 1) + " / 3";
        izler.replaceChildren(...[0, 1, 2].map(k => {
          const cevap = sonuclar[k];
          const durum = cevap ? (cevap.dogru ? "bildi" : "kacti") : (k === i ? "simdi" : "");
          return Z.el("span", { class: durum }, cevap ? (cevap.dogru ? yildiz(true) : "×") : "");
        }));
      }
    };
    Z.coktanSecmeli(sahne, ada, {
      ust, sorular: ada.sorular(), ogrenmeId: ada.oyun,
      sayaclar: (i, sonuclar) => ({ i, sonuclar }),
      sonuc: s => bitir(sahne, ada, s)
    });
  }

  function bitir(sahne, ada, s) {
    const eski = Z.rekor(ada.id);
    if (s.dogru > eski) Z.kayit.yaz("rekor:" + ada.id, s.dogru);
    Z.xpEkle(s.puan);
    Z.rozetler.oyunBitti(ada, s);
    Z.ses.bitis();
    const sonraki = adalar[(adalar.indexOf(ada) + 1) % adalar.length];
    const tamam = Z.adaYildizlari() === 9 && eski < 3;
    if (tamam) Z.konfeti(24);
    window.scrollTo(0, 0);
    sahne.replaceChildren(Z.el("section", { class: "tur-sonu" }, resim(ada),
      yildizlar(s.dogru),
      Z.el("h1", {}, tamam ? "Ada Kâşifi oldun!" : s.dogru === 3 ? "Üçte üç!" : "Tur tamamlandı"),
      Z.el("p", {}, ada.ad + " · " + s.dogru + " doğru · +" + s.puan + " XP"),
      s.hatalar.length ? Z.el("div", { class: "tur-notlar" },
        s.hatalar.map(h => Z.el("p", {}, h.soru, " → ", Z.el("strong", {}, h.cevap)))) : null,
      Z.el("div", { class: "tur-eylem" },
        Z.el("a", { class: "btn", href: adres(sonraki) }, sonraki.ad + " →"),
        Z.el("button", { type: "button", class: "btn ikincil", onclick: () => Z.rotaCiz() }, "Yeni sorular")),
      Z.el("a", { href: "#/", class: "donus" }, "Haritaya dön")));
  }

  adalar.forEach(ada => Z.oyunEkle(Object.assign(ada, {
    kategori: "ozel", kesif: true, baslat: sahne => tur(sahne, ada)
  })));
})();
