/* ==========================================================
   Çekirdek: yardımcılar, kayıt, XP/seviye, ses, ortak ekranlar
   ========================================================== */
(function () {
  "use strict";
  const Z = (window.Z = window.Z || {});
  Z.oyunlar = [];

  /* ---------- DOM yardımcıları ---------- */
  function ozellikUygula(d, oz) {
    if (!oz) return;
    for (const k in oz) {
      const v = oz[k];
      if (v == null || v === false) continue;
      if (k === "html") d.innerHTML = v;
      else if (k === "text") d.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") d.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.assign(d.style, v);
      else d.setAttribute(k, v === true ? "" : v);
    }
  }
  function cocukEkle(d, cocuklar) {
    for (const c of cocuklar.flat(Infinity)) {
      if (c == null || c === false) continue;
      d.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    }
  }
  Z.el = function (etiket, oz, ...cocuklar) {
    const d = document.createElement(etiket);
    ozellikUygula(d, oz);
    cocukEkle(d, cocuklar);
    return d;
  };
  Z.svg = function (etiket, oz, ...cocuklar) {
    const d = document.createElementNS("http://www.w3.org/2000/svg", etiket);
    ozellikUygula(d, oz);
    cocukEkle(d, cocuklar);
    return d;
  };

  /* ---------- Rastgelelik ---------- */
  Z.karistir = function (dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  Z.sec = (dizi, n) => Z.karistir(dizi).slice(0, n);
  Z.rastgele = (dizi) => dizi[Math.floor(Math.random() * dizi.length)];

  /* Doğru cevap + havuzdan farklı çeldiriciler, karışık sırayla */
  Z.secenekler = function (dogru, havuz, adet = 4) {
    const celdirici = Z.karistir([...new Set(havuz)].filter((x) => x !== dogru)).slice(0, adet - 1);
    return Z.karistir([dogru, ...celdirici]);
  };

  /* ---------- Kayıt (localStorage) ---------- */
  const ONEK = "zm:";
  Z.kayit = {
    al(anahtar, varsayilan) {
      try {
        const v = localStorage.getItem(ONEK + anahtar);
        return v == null ? varsayilan : JSON.parse(v);
      } catch (e) {
        return varsayilan;
      }
    },
    yaz(anahtar, deger) {
      try { localStorage.setItem(ONEK + anahtar, JSON.stringify(deger)); } catch (e) { /* gizli mod vb. */ }
    }
  };
  Z.rekor = (id) => Z.kayit.al("rekor:" + id, 0);

  /* ---------- XP ve seviyeler ---------- */
  const UNVANLAR = [
    ["Meraklı Öğrenci", "Her şey bir soruyla başlar."],
    ["Çırak Gezgin", "Haritayı eline aldın bile."],
    ["Seyyah", "Diyar diyar dolaşan bir gezginsin."],
    ["Haritacı", "Dünyayı kâğıda dökmeye başladın."],
    ["Kâşif", "Bilinmeyen yerlerin peşindesin."],
    ["Tarihçi", "Geçmişin izini sürüyorsun."],
    ["Kâtip Çelebi", "Dünya coğrafyası Cihannüma'yı yazan 17. yüzyıl Osmanlı bilgini."],
    ["Piri Reis", "1513'te ünlü dünya haritasını çizen Osmanlı denizcisi."],
    ["Evliya Çelebi", "Seyahatname'yi yazan büyük Osmanlı gezgini."],
    ["İbn Haldun", "Mukaddime'yi yazan, tarih biliminin öncülerinden."]
  ];
  const seviyeBasi = (n) => 50 * n * (n - 1); // 1:0  2:100  3:300  4:600 ...

  Z.seviye = function (xp) {
    let n = 1;
    while (xp >= seviyeBasi(n + 1)) n++;
    const bas = seviyeBasi(n), son = seviyeBasi(n + 1);
    const u = UNVANLAR[Math.min(n, UNVANLAR.length) - 1];
    return { n, unvan: u[0], aciklama: u[1], xp, son, oran: (xp - bas) / (son - bas) };
  };
  Z.xp = () => Z.kayit.al("xp", 0);

  Z.xpEkle = function (miktar) {
    const once = Z.seviye(Z.xp());
    const yeniXp = Z.xp() + Math.max(0, Math.round(miktar));
    Z.kayit.yaz("xp", yeniXp);
    const sonra = Z.seviye(yeniXp);
    Z.oyuncuCiz();
    if (sonra.n > once.n) {
      setTimeout(() => {
        Z.toast(`🎉 Seviye atladın! Yeni unvanın: ${sonra.unvan}`);
        Z.konfeti();
        Z.ses.seviye();
      }, 900);
    }
    return sonra;
  };

  Z.oyuncuCiz = function () {
    const kap = document.getElementById("oyuncu");
    if (!kap) return;
    const s = Z.seviye(Z.xp());
    kap.title = s.unvan + " · " + s.xp + " / " + s.son + " XP · " + Z.ogrenme.ogrenilenToplam() + " soru öğrenildi";
    kap.replaceChildren(
      Z.el("span", { class: "seviye-rozet" }, s.n),
      Z.el("span", { class: "xp-yazi" }, s.xp + " XP"),
      Z.el("span", { class: "xp-cubuk" }, Z.el("span", { class: "xp-dolu", style: { width: Math.round(s.oran * 100) + "%" } }))
    );
    kap.setAttribute("aria-label", "Seviye " + s.n + ", " + kap.title);
  };

  /* ---------- Sayfa değişince temizlenen zamanlayıcı ve dinleyiciler ---------- */
  let temizlikler = [];
  Z.sonra = (fn, ms) => {
    const t = setTimeout(fn, ms);
    temizlikler.push(() => clearTimeout(t));
    return t;
  };
  Z.aralik = (fn, ms) => {
    const t = setInterval(fn, ms);
    temizlikler.push(() => clearInterval(t));
    return t;
  };
  Z.tus = (fn) => {
    document.addEventListener("keydown", fn);
    temizlikler.push(() => document.removeEventListener("keydown", fn));
  };
  Z.temizle = () => {
    temizlikler.forEach((f) => f());
    temizlikler = [];
  };

  /* ---------- Ses efektleri (dosya gerektirmez) ---------- */
  let sesBaglami = null;
  Z.ses = {
    acik: Z.kayit.al("ses", true),
    cal(notalar) {
      if (!this.acik) return;
      try {
        sesBaglami = sesBaglami || new (window.AudioContext || window.webkitAudioContext)();
        const t0 = sesBaglami.currentTime;
        notalar.forEach(([frekans, sure, gecikme = 0, tip = "sine"]) => {
          const o = sesBaglami.createOscillator();
          const g = sesBaglami.createGain();
          o.type = tip;
          o.frequency.value = frekans;
          g.gain.setValueAtTime(0.0001, t0 + gecikme);
          g.gain.exponentialRampToValueAtTime(0.15, t0 + gecikme + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + gecikme + sure);
          o.connect(g).connect(sesBaglami.destination);
          o.start(t0 + gecikme);
          o.stop(t0 + gecikme + sure + 0.05);
        });
      } catch (e) { /* ses desteklenmiyor */ }
    },
    dogru() { this.cal([[660, 0.12], [880, 0.2, 0.1]]); },
    yanlis() { this.cal([[220, 0.25, 0, "triangle"], [170, 0.3, 0.12, "triangle"]]); },
    bitis() { this.cal([[523, 0.15], [659, 0.15, 0.15], [784, 0.35, 0.3]]); },
    seviye() { this.cal([[523, 0.12], [659, 0.12, 0.12], [784, 0.12, 0.24], [1047, 0.45, 0.36]]); },
    tik() { this.cal([[1200, 0.04]]); }
  };

  /* ---------- Paylaşma: telefonda paylaşım menüsü, bilgisayarda panoya kopyalama ---------- */
  Z.siteAdresi = () => (location.protocol.startsWith("http") ? location.origin + location.pathname : "https://ewrnlleh.github.io/seyyah/");
  Z.paylas = async function (metin) {
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ text: metin });
        return;
      }
      await navigator.clipboard.writeText(metin);
      Z.toast("📋 Sonuç panoya kopyalandı; istediğin yere yapıştırabilirsin.");
    } catch (e) {
      if (e && e.name === "AbortError") return; // kullanıcı paylaşımı kapattı
      window.prompt("Kopyalayıp paylaş:", metin);
    }
  };

  /* ---------- Tema: gündüz (kâğıt) / gece atlası ---------- */
  Z.tema = {
    al() {
      const k = Z.kayit.al("tema", null);
      return k || (matchMedia("(prefers-color-scheme: dark)").matches ? "gece" : "gunduz");
    },
    uygula(t) {
      document.documentElement.dataset.tema = t;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = t === "gece" ? "#102522" : "#f7f8f5";
    },
    degistir() {
      const yeni = Z.tema.al() === "gece" ? "gunduz" : "gece";
      Z.kayit.yaz("tema", yeni);
      Z.tema.uygula(yeni);
      return yeni;
    }
  };
  Z.tema.uygula(Z.tema.al());

  /* ---------- Bildirim ve konfeti ---------- */
  let toastZamani;
  Z.toast = function (mesaj) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = Z.el("div", { class: "toast", role: "status" });
      document.body.appendChild(t);
    }
    t.textContent = mesaj;
    requestAnimationFrame(() => t.classList.add("goster"));
    clearTimeout(toastZamani);
    toastZamani = setTimeout(() => t.classList.remove("goster"), 3500);
  };

  Z.konfeti = function (adet = 90) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const renkler = ["#b8381f", "#1d6b63", "#1b3550", "#c4922b", "#1f1a14", "#e08a70", "#ecd394"];
    for (let i = 0; i < adet; i++) {
      const p = Z.el("div", {
        class: "konfeti",
        style: {
          left: Math.random() * 100 + "vw",
          background: Z.rastgele(renkler),
          animationDuration: 1.8 + Math.random() * 1.8 + "s",
          animationDelay: Math.random() * 0.5 + "s"
        }
      });
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4500);
    }
  };

  /* ---------- Oyun kaydı ----------
     tanim: { id, ad, ikon, kategori: "cog" | "tar", aciklama, nasil, baslat(sahne) } */
  Z.oyunEkle = (tanim) => Z.oyunlar.push(tanim);
  Z.oyunBul = (id) => Z.oyunlar.find((o) => o.id === id);

  /* ---------- Ortak oyun üst çubuğu ---------- */
  const SAYAC_ADLARI = { soru: "Soru", tur: "Tur", puan: "Puan", seri: "Seri", sure: "Süre" };
  Z.oyunUst = function (tanim) {
    window.scrollTo(0, 0);
    const sayaclar = {};
    const kutu = Z.el("div", { class: "sayaclar" });
    const kok = Z.el("div", { class: "oyun-ust" },
      tanim.id === "gunluk"
        ? Z.el("a", { class: "geri", href: "#/" }, "← Keşif")
        : Z.el("a", { class: "geri", href: "#/oyunlar" }, "← Oyunlar"),
      Z.el("h2", {}, Z.el("span", {}, tanim.ikon), tanim.ad),
      kutu);
    return {
      kok,
      ayarla(degerler) {
        for (const k in degerler) {
          if (!sayaclar[k]) {
            sayaclar[k] = Z.el("div", { class: "sayac " + k }, Z.el("small", {}, SAYAC_ADLARI[k] || k), Z.el("span"));
            kutu.appendChild(sayaclar[k]);
          }
          sayaclar[k].lastChild.textContent = degerler[k];
        }
      },
      seri(n) {
        this.ayarla({ seri: n >= 2 ? "🔥 " + n : n });
        sayaclar.seri.classList.toggle("aktif", n >= 2);
      }
    };
  };

  function zayifSatiri(id) {
    const n = Z.ogrenme ? Z.ogrenme.zayifSayisi(id) : 0;
    return n ? Z.el("p", { class: "tekrar-notu" },
      `🔁 Akıllı tekrar: son oyunlarda yanlış yaptığın ${n} soru bu oyunda daha sık karşına çıkacak.`) : null;
  }

  /* ---------- Kurulum ekranı (mod seçimi) ----------
     gruplar: [{ id, baslik, secimler: [{ id, ad }] }] */
  Z.kurulum = function (sahne, tanim, gruplar, baslat) {
    const kayitli = Z.kayit.al("ayar:" + tanim.id, {});
    const secim = {};
    gruplar.forEach((g) => {
      secim[g.id] = g.secimler.some((s) => s.id === kayitli[g.id]) ? kayitli[g.id] : g.secimler[0].id;
    });
    const rekor = Z.rekor(tanim.id);
    const baslatBtn = Z.el("button", {
      class: "btn buyuk " + tanim.kategori,
      type: "button",
      onclick: () => {
        Z.kayit.yaz("ayar:" + tanim.id, secim);
        Z.ses.tik();
        baslat(Object.assign({}, secim));
      }
    }, "Başla ▶");

    sahne.replaceChildren(
      Z.el("div", { class: "oyun-ust" }, Z.el("a", { class: "geri", href: "#/oyunlar" }, "← Oyunlar")),
      Z.el("div", { class: "kurulum" },
        Z.el("div", { class: "kurulum-baslik" },
          Z.el("span", { class: "ikon" }, tanim.ikon),
          Z.el("h2", {}, tanim.ad)),
        Z.el("p", { class: "aciklama" }, tanim.nasil || tanim.aciklama),
        gruplar.map((g) => Z.el("div", { class: "secim-grubu" },
          Z.el("h4", {}, g.baslik),
          Z.el("div", { class: "cipler" }, g.secimler.map((s) => {
            const b = Z.el("button", {
              class: "cip" + (secim[g.id] === s.id ? " secili" : ""),
              type: "button",
              onclick: () => {
                secim[g.id] = s.id;
                b.parentNode.querySelectorAll(".cip").forEach((c) => c.classList.toggle("secili", c === b));
              }
            }, s.ad);
            return b;
          }))
        )),
        Z.el("div", { class: "baslat-satir" },
          baslatBtn,
          Z.el("span", { class: "rekor-satir" },
            rekor ? "🏆 En iyi puanın: " + rekor : "Henüz rekorun yok. İlk rekoru sen kır!")),
        zayifSatiri(tanim.id)
      )
    );
    baslatBtn.focus({ preventScroll: true });
  };

  /* ---------- Sonuç ekranı ----------
     s: { puan, dogru, toplam, hatalar: [{ soru, cevap, not }], ek: [[ad, deger]], xp, tekrar } */
  Z.sonuc = function (sahne, tanim, s) {
    window.scrollTo(0, 0);
    const eskiRekor = Z.rekor(tanim.id);
    const yeniRekor = s.puan > eskiRekor;
    if (yeniRekor) Z.kayit.yaz("rekor:" + tanim.id, s.puan);
    const kazanilan = Math.round(s.xp != null ? s.xp : s.puan);
    Z.xpEkle(kazanilan);
    if (Z.rozetler) Z.rozetler.oyunBitti(tanim, s);

    const oran = s.toplam ? s.dogru / s.toplam : 0;
    const yorum = s.yorum || (
      oran === 1 ? "Kusursuz! Harikasın! 🌟" :
      oran >= 0.8 ? "Çok iyi! Neredeyse hepsi doğru. 👏" :
      oran >= 0.5 ? "Fena değil! Biraz pratikle ustalaşacaksın. 💪" :
      "Her yanlış, yeni bir şey öğrenmek demek. Tekrar dene! 📚");
    Z.ses.bitis();
    if (yeniRekor || oran === 1) Z.konfeti();

    const hatalar = s.hatalar || [];
    sahne.replaceChildren(
      Z.el("div", { class: "sonuc" },
        Z.el("h2", {}, tanim.ikon + " Oyun bitti!"),
        Z.el("p", { class: "yorum" }, yorum),
        Z.el("div", { class: "buyuk-puan" }, s.puan, Z.el("small", {}, " puan")),
        yeniRekor
          ? Z.el("div", { class: "yeni-rekor" }, "🏆 Yeni rekor!")
          : Z.el("div", { class: "rekor-satir" }, "En iyi puanın: " + eskiRekor),
        Z.el("div", { class: "sonuc-istatistik" },
          s.toplam ? Z.el("div", {}, Z.el("b", {}, s.dogru + "/" + s.toplam), "doğru") : null,
          (s.ek || []).map(([ad, deger]) => Z.el("div", {}, Z.el("b", {}, deger), ad)),
          Z.el("div", {}, Z.el("b", {}, "+" + kazanilan), "XP")),
        hatalar.length ? Z.el("div", { class: "hatalar" },
          Z.el("h3", {}, "📚 Bunları tekrar et"),
          hatalar.map((h) => Z.el("div", { class: "hata" },
            h.soru, " → ", Z.el("b", {}, h.cevap),
            h.not ? Z.el("span", { class: "not" }, h.not) : null))
        ) : null,
        Z.el("div", { class: "sonuc-butonlar" },
          s.paylas ? Z.el("button", { class: "btn tar", type: "button", onclick: () => Z.paylas(s.paylas) }, "📤 Sonucu paylaş") : null,
          Z.el("button", { class: "btn " + (tanim.kategori === "ozel" ? "" : tanim.kategori), type: "button", onclick: s.tekrar }, "↻ Tekrar oyna"),
          Z.el("button", { class: "btn ikincil", type: "button", onclick: () => Z.rotaCiz() }, "⚙ Ayarları değiştir"),
          Z.el("a", { class: "btn ikincil", href: "#/oyunlar" }, "🏠 Oyunlar"))
      )
    );
  };
})();
