/* Ülke Silüetleri: şekline bakıp ülkeyi bul */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;

  const tanim = {
    id: "siluetler",
    ad: "Ülke Silüetleri",
    ikon: "🧩",
    kategori: "cog",
    aciklama: "Yalnızca sınırlarının şekline bakarak ülkeyi tanı.",
    nasil: "Ekranda bir ülkenin dış hatları çıkar; hangi ülke olduğunu bul. " +
      "Silüetler ölçeksizdir: küçük bir ülke de büyük bir ülke de aynı boyda görünür.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "kita", baslik: "Bölge", secimler: VERI.kitalar },
      {
        id: "sure", baslik: "Süre", secimler: [
          { id: "20", ad: "20 saniye" },
          { id: "0", ad: "Süresiz" }
        ]
      }
    ], (secim) => oyna(sahne, secim));
  }

  /* Halkanın kaba alanı ve merkezi (boylam/enlem cinsinden) */
  function olc(h) {
    let b0 = Infinity, b1 = -Infinity, e0 = Infinity, e1 = -Infinity, alan = 0;
    for (let i = 0; i < h.length; i++) {
      const [x, y] = h[i], [x2, y2] = h[(i + 1) % h.length];
      alan += x * y2 - x2 * y;
      if (x < b0) b0 = x; if (x > b1) b1 = x; if (y < e0) e0 = y; if (y > e1) e1 = y;
    }
    return { alan: Math.abs(alan) / 2, b: (b0 + b1) / 2, e: (e0 + e1) / 2, en: Math.max(b1 - b0, e1 - e0) };
  }

  /* Ülkenin ana kara parçası ve ona yakın adalar: denizaşırı toprakları (ör. Fransız Guyanası) at */
  function siluetYap(u) {
    const olcumler = u.halkalar.map(olc);
    const ana = olcumler.reduce((a, b) => (b.alan > a.alan ? b : a));
    // 180. boylamı geçen ülkelerde (Rusya, Fiji) karşı taraftaki parçaları ana parçanın yanına taşı
    const kaydir = (b) => (b - ana.b > 180 ? b - 360 : ana.b - b > 180 ? b + 360 : b);
    const yaricap = Math.max(8, ana.en * 1.2); // uzak adaları (ör. Galapagos, Madeira) dışarıda bırak
    const halkalar = u.halkalar
      .filter((h, i) => {
        const o = olcumler[i];
        return Math.hypot(kaydir(o.b) - ana.b, o.e - ana.e) <= yaricap && o.alan >= ana.alan * 0.002;
      })
      .map((h) => h.map(([b, e]) => [kaydir(b), e]));
    const parca = { halkalar };
    const proj = H.yerelProj(ana.e, 100);
    const k = H.kutu([parca], proj);
    const pay = Math.max(k.w, k.h) * 0.06;
    const hane = Math.max(k.w, k.h) < 50 ? 2 : 1;
    return {
      d: H.yol(parca, proj, hane),
      viewBox: [k.x - pay, k.y - pay, k.w + 2 * pay, k.h + 2 * pay].join(" "),
      kucuk: ana.en < 0.6 // ekranda anlamsız bir noktaya dönüşecek kadar küçük
    };
  }

  let hazir = null;
  function hazirla() {
    if (hazir) return Promise.resolve(hazir);
    return H.ulkeler().then((ulkeler) => {
      const idden = new Map(ulkeler.map((u) => [u.id, u]));
      const sekiller = new Map();
      VERI.ulkeler.forEach((ulke) => {
        const u = ulke.no && idden.get(ulke.no);
        if (!u) return;
        const s = siluetYap(u);
        if (s.d && !s.kucuk) sekiller.set(ulke.ad, s);
      });
      hazir = sekiller;
      return hazir;
    });
  }

  function siluet(s) {
    return Z.el("div", { class: "siluet-kap" },
      Z.svg("svg", { class: "siluet", viewBox: s.viewBox, role: "img", "aria-label": "Ülke silüeti" },
        Z.svg("path", { d: s.d })));
  }

  function oyna(sahne, secim) {
    const ust = Z.oyunUst(tanim);
    sahne.replaceChildren(ust.kok,
      Z.el("div", { class: "harita-yukleniyor" }, "🧩 Silüetler hazırlanıyor…"));

    hazirla().then((sekiller) => {
      if (!sahne.contains(ust.kok)) return;
      const uygun = VERI.ulkeler.filter((u) => sekiller.has(u.ad));
      const havuz = uygun.filter((u) => VERI.kitaUyar(u, secim.kita));
      const sorular = Z.akilliSec(tanim.id, havuz, Math.min(10, havuz.length), (u) => u.ad).map((u) => {
        // Çeldiriciler aynı kıtadan (şekiller ayırt edilebilir olsun diye silüeti olanlardan)
        const komsular = uygun.filter((x) => x.kita === u.kita && x !== u).map((x) => x.ad);
        return {
          ust: "Bu silüet hangi ülkenin?",
          dugum: siluet(sekiller.get(u.ad)),
          secenekler: Z.secenekler(u.ad, komsular.length >= 3 ? komsular : uygun.map((x) => x.ad).filter((a) => a !== u.ad)),
          cevap: u.ad,
          anahtar: u.ad,
          bilgi: `${u.ad} · ${u.kita} · Başkenti: ${u.baskent}.` + (u.not ? " " + u.not : ""),
          hataSoru: Z.el("span", { class: "siluet-mini" },
            Z.svg("svg", { viewBox: sekiller.get(u.ad).viewBox }, Z.svg("path", { d: sekiller.get(u.ad).d })))
        };
      });

      Z.coktanSecmeli(sahne, tanim, {
        sorular,
        sure: Number(secim.sure),
        tekrar: () => oyna(sahne, secim)
      });
    }).catch(() => {
      if (!sahne.contains(ust.kok)) return;
      sahne.replaceChildren(Z.oyunUst(tanim).kok, Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Harita verisi yüklenemedi. İnternet bağlantını kontrol edip ",
        Z.el("button", { class: "btn", type: "button", onclick: () => oyna(sahne, secim) }, "tekrar dene")));
    });
  }

  Z.oyunEkle(tanim);
})();
