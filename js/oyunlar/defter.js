/* Seyahat Defteri: öğrendiklerin haritada boyanır; ilerlemeni yedekle ve taşı */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const TR_KUTU = [25.3, 35.5, 45.2, 42.5];

  const tanim = {
    id: "defter",
    ad: "Seyahat Defteri",
    ikon: "📔",
    kategori: "ozel", // ana sayfada ayrı kartla gösterilir
    aciklama: "Öğrendiğin ülkeler ve iller haritada boyanır.",
    baslat
  };

  /* Bir ülkeyi ya da ili soran oyunlar ve kayıt anahtarları */
  const ULKE_OYUNLARI = [
    ["baskentler", (u) => u.ad], ["bayraklar", (u) => u.ad], ["siluetler", (u) => u.ad],
    ["dunya-haritasi", (u) => u.ad], ["komsular", (u) => u.ad]
  ];
  const IL_OYUNLARI = [["plakalar", (il) => il.plaka], ["turkiye-haritasi", (il) => il.plaka]];

  /* Düzeyler: 0 keşfedilmedi · 1 zorlanıyorsun · 2 karşılaştın · 3 öğrendin · 4 ustasın */
  const DUZEYLER = [
    { ad: "Henüz keşfedilmedi", sinif: "d0" },
    { ad: "Zorlanıyorsun", sinif: "d1" },
    { ad: "Karşılaştın", sinif: "d2" },
    { ad: "Öğrendin", sinif: "d3" },
    { ad: "Ustasın", sinif: "d4" }
  ];
  function duzey(oyunlar, x, kayitlar) {
    const kutular = oyunlar.map(([id, f]) => kayitlar[id][String(f(x))]).filter((k) => k != null);
    if (!kutular.length) return 0;
    const ogrenilen = kutular.filter((k) => k >= 3).length;
    if (ogrenilen >= 2) return 4;
    if (ogrenilen === 1) return 3;
    return kutular.includes(0) ? 1 : 2;
  }

  /* Zayıf anahtarları okunur hâle getir */
  function okunur(oyunId, anahtar) {
    if (oyunId === "plakalar" || oyunId === "turkiye-haritasi") {
      const il = VERI.iller.find((x) => String(x.plaka) === anahtar);
      return il ? `${il.ad} (${String(il.plaka).padStart(2, "0")})` : anahtar;
    }
    if (oyunId === "hangi-yil") {
      const o = VERI.olaylar.find((x) => String(x.id) === anahtar);
      return o ? o.ad : anahtar;
    }
    return anahtar.split(":").filter((p) => p !== "tanim" && p !== "degil").join(" · ");
  }

  function baslat(sahne) {
    const kayitlar = {};
    Z.oyunlar.forEach((o) => { kayitlar[o.id] = Z.kayit.al("ogren:" + o.id, {}); });
    const ulkeDuzey = new Map(VERI.ulkeler.map((u) => [u, duzey(ULKE_OYUNLARI, u, kayitlar)]));
    const ilDuzey = new Map(VERI.iller.map((il) => [il, duzey(IL_OYUNLARI, il, kayitlar)]));
    const say = (m, f) => [...m.values()].filter(f).length;

    const ust = Z.el("div", { class: "oyun-ust" },
      Z.el("a", { class: "geri", href: "#/oyunlar" }, "← Oyunlar"),
      Z.el("h2", {}, Z.el("span", {}, "📔"), "Seyahat Defteri"));

    const seviye = Z.seviye(Z.xp());
    const ozet = Z.el("div", { class: "defter-ozet" },
      kutu(seviye.n, "", seviye.unvan),
      kutu(say(ulkeDuzey, (d) => d > 0), "/" + VERI.ulkeler.length, "ülke keşfedildi"),
      kutu(say(ulkeDuzey, (d) => d >= 3), "/" + VERI.ulkeler.length, "ülke öğrenildi"),
      kutu(say(ilDuzey, (d) => d >= 3), "/81", "il öğrenildi"),
      kutu(Z.ogrenme.ogrenilenToplam(), "", "soru öğrenildi"),
      kutu(Z.rozetler.liste().filter((r) => r.kazanildi).length, "/" + Z.rozetler.liste().length, "rozet"));

    const dunyaKap = Z.el("div", { class: "harita-kap defter-harita" }, Z.el("div", { class: "harita-yukleniyor" }, "🗺️ Harita yükleniyor…"));
    const trKap = Z.el("div", { class: "harita-kap defter-harita" }, Z.el("div", { class: "harita-yukleniyor" }, "🗺️ Harita yükleniyor…"));
    const lejant = Z.el("div", { class: "lejant" }, DUZEYLER.map((d) => Z.el("span", {}, Z.el("i", { class: "defter-lejant " + d.sinif }), d.ad)));

    sahne.replaceChildren(
      ust,
      Z.el("p", { class: "defter-giris" },
        "Oyunlarda doğru bildiğin her ülke ve il bu haritalarda boyanır. Bir yeri art arda üç kez doğru bilince \"öğrendin\" sayılır; " +
        "iki farklı oyunda öğrenince ustası olursun."),
      ozet,
      Z.el("h3", { class: "defter-baslik" }, "🌍 Dünya"),
      dunyaKap, lejant,
      kitaCubuklari(ulkeDuzey),
      Z.el("h3", { class: "defter-baslik" }, "🇹🇷 Türkiye"),
      trKap,
      Z.el("h3", { class: "defter-baslik" }, "📚 Oyunlara göre"),
      oyunTablosu(kayitlar),
      zayifListe(kayitlar),
      yedekBolumu());

    H.ulkeler().then((ulkeler) => {
      if (!dunyaKap.isConnected) return;
      dunyaCiz(dunyaKap, ulkeler, ulkeDuzey);
      turkiyeCiz(trKap, ulkeler, ilDuzey);
    }).catch(() => {
      [dunyaKap, trKap].forEach((k) => k.replaceChildren(Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Harita yüklenemedi; internet bağlantını kontrol et. Aşağıdaki bilgiler yine de güncel.")));
    });
  }

  function kutu(sayi, ek, yazi) {
    return Z.el("div", {}, Z.el("b", {}, sayi, Z.el("small", {}, ek)), yazi);
  }

  function dunyaCiz(kap, ulkeler, ulkeDuzey) {
    const proj = H.dunyaProj(160);
    const liste = ulkeler.filter((u) => u.id !== "010");
    const noIle = new Map(VERI.ulkeler.filter((u) => u.no).map((u) => [u.no, u]));
    const svg = Z.svg("svg", { role: "img", "aria-label": "Öğrendiğin ülkelerin haritası" });
    liste.forEach((u) => {
      const v = noIle.get(u.id);
      const d = v ? ulkeDuzey.get(v) : null;
      svg.appendChild(Z.svg("path", { d: H.yol(u, proj, 1), class: "ulke " + (v ? DUZEYLER[d].sinif : "pasif") },
        v ? Z.svg("title", {}, `${v.ad}: ${DUZEYLER[d].ad}`) : null));
    });
    kap.replaceChildren(svg);
    const k = H.kutu(liste, proj);
    H.yakinlastirma(svg, kap, { x: k.x - 6, y: k.y - 6, w: k.w + 12, h: k.h + 12 });
  }

  function turkiyeCiz(kap, ulkeler, ilDuzey) {
    const proj = H.yerelProj(39, 100);
    const g = H.bolgeKutusu(TR_KUTU, proj, 0);
    const svg = Z.svg("svg", { role: "img", "aria-label": "Öğrendiğin illerin haritası" });
    ulkeler.forEach((u) => {
      const k = H.kutu([u], proj);
      if (k.x > g.x + g.w || k.x + k.w < g.x || k.y > g.y + g.h || k.y + k.h < g.y) return;
      svg.appendChild(Z.svg("path", { d: H.yol(u, proj, 1), class: u.id === "792" ? "ulke tr-ulke" : "ulke pasif" }));
    });
    kap.replaceChildren(svg);
    H.yakinlastirma(svg, kap, g);
    const a = svg.getScreenCTM() ? svg.getScreenCTM().a : 1;
    VERI.iller.forEach((il) => {
      const [x, y] = proj([il.boylam, il.enlem]);
      const d = ilDuzey.get(il);
      svg.appendChild(Z.svg("circle", { cx: x, cy: y, r: (d >= 3 ? 7 : 5.5) / a, class: "defter-nokta " + DUZEYLER[d].sinif },
        Z.svg("title", {}, `${il.ad}: ${DUZEYLER[d].ad}`)));
    });
  }

  function kitaCubuklari(ulkeDuzey) {
    const kitalar = VERI.kitalar.filter((k) => k.id !== "tumu");
    return Z.el("div", { class: "defter-kitalar" }, kitalar.map((k) => {
      const ulkeler = VERI.ulkeler.filter((u) => u.kita === k.id);
      const ogrenilen = ulkeler.filter((u) => ulkeDuzey.get(u) >= 3).length;
      const yuzde = ulkeler.length ? Math.round((ogrenilen / ulkeler.length) * 100) : 0;
      return Z.el("div", { class: "defter-kita" },
        Z.el("span", { class: "ad" }, k.ad),
        Z.el("span", { class: "cubuk" }, Z.el("span", { style: { width: yuzde + "%" } })),
        Z.el("span", { class: "oran" }, `%${yuzde}`, Z.el("small", {}, ` ${ogrenilen}/${ulkeler.length}`)));
    }));
  }

  function oyunTablosu(kayitlar) {
    const oyunlar = Z.oyunlar.filter((o) => o.kategori === "cog" || o.kategori === "tar");
    return Z.el("div", { class: "defter-oyunlar" }, oyunlar.map((o) => {
      const d = Object.values(kayitlar[o.id]);
      const ogrenilen = d.filter((k) => k >= 3).length;
      const zayif = d.filter((k) => k === 0).length;
      return Z.el("a", { class: "defter-oyun " + o.kategori, href: "#/oyun/" + o.id },
        Z.el("span", { class: "ikon" }, o.ikon),
        Z.el("span", { class: "ad" }, o.ad),
        Z.el("span", { class: "sayilar" },
          d.length ? `${ogrenilen} öğrenildi · ${zayif} zayıf · ${d.length} görüldü` : "Henüz oynanmadı"));
    }));
  }

  function zayifListe(kayitlar) {
    const liste = [];
    Z.oyunlar.forEach((o) => {
      Object.entries(kayitlar[o.id]).forEach(([k, kutu]) => { if (kutu === 0) liste.push({ o, k }); });
    });
    if (!liste.length) return null;
    return Z.el("div", { class: "defter-zayif" },
      Z.el("h3", { class: "defter-baslik" }, "🎯 Tekrar etmen gerekenler"),
      Z.el("p", { class: "defter-giris" }, "Son karşılaşmanda yanlış bildiklerin. Bu oyunlarda daha sık karşına çıkacaklar."),
      Z.el("div", { class: "defter-etiketler" }, Z.karistir(liste).slice(0, 24).map(({ o, k }) =>
        Z.el("a", { href: "#/oyun/" + o.id, class: "defter-etiket " + o.kategori, title: o.ad }, o.ikon + " " + okunur(o.id, k)))));
  }

  /* ---------- Yedekleme ---------- */
  const ONEK = "zm:";
  function yedekBolumu() {
    const dosya = Z.el("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: () => {
      yukle(dosya.files[0]);
      dosya.value = "";
    } });
    return Z.el("section", { class: "defter-yedek" },
      Z.el("h3", { class: "defter-baslik" }, "💾 İlerlemeni yedekle"),
      Z.el("p", { class: "defter-giris" },
        "İlerlemen yalnızca bu tarayıcıda saklanıyor. Tarayıcı verilerini silmeden ya da telefon değiştirmeden önce bir yedek indir; " +
        "yeni cihazda \"Yedeği yükle\" ile kaldığın yerden devam et."),
      Z.el("div", { class: "sonuc-butonlar defter-yedek-butonlar" },
        Z.el("button", { class: "btn cog", type: "button", onclick: indir }, "⬇ Yedeği indir"),
        Z.el("button", { class: "btn ikincil", type: "button", onclick: () => dosya.click() }, "⬆ Yedeği yükle"),
        dosya));
  }

  function kayitlariOku() {
    const veri = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(ONEK)) veri[k] = localStorage.getItem(k);
    }
    return veri;
  }

  const nesne = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const sayi = (v) => Number.isSafeInteger(v) && v >= 0;
  const tarih = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v));

  function kayitGecerli(k, v) {
    if (k === "xp") return sayi(v);
    if (k === "ses") return typeof v === "boolean";
    if (k === "tema") return v === "gece" || v === "gunduz";
    if (k === "gunluk") return nesne(v) && tarih(v.son) && sayi(v.seri) && sayi(v.enIyi) &&
      sayi(v.puan) && typeof v.kutular === "string" && /^[🟩🟥]{5}$/u.test(v.kutular);
    if (k === "istatistik") return nesne(v) && sayi(v.bitirilen) &&
      nesne(v.oyunlar) && Object.values(v.oyunlar).every(sayi) &&
      nesne(v.kusursuz) && Object.values(v.kusursuz).every((n) => n === 1);
    if (k === "rozetler") return nesne(v) && Object.values(v).every(tarih);
    const oyun = /^(ayar|rekor|ogren):([\w-]+)$/.exec(k);
    if (!oyun || !Z.oyunBul(oyun[2])) return false;
    if (oyun[1] === "rekor") return sayi(v) && (!Z.oyunBul(oyun[2]).kesif || v <= 3);
    if (!nesne(v)) return false;
    if (oyun[1] === "ogren") return Object.values(v).every((n) => sayi(n) && n <= 5);
    if (k === "ayar:duello") return ["karisik", "cog", "tar"].includes(v.konu) &&
      ["5", "10"].includes(v.tur) && Array.isArray(v.adlar) && v.adlar.length === 2 &&
      v.adlar.every((ad) => typeof ad === "string");
    return Object.values(v).every((x) => typeof x === "string");
  }

  function ilerlemeVar(veri) {
    let varMi = false;
    for (const [anahtar, ham] of Object.entries(veri)) {
      if (!anahtar.startsWith(ONEK) || typeof ham !== "string") throw new Error("biçim");
      const k = anahtar.slice(ONEK.length);
      const v = JSON.parse(ham);
      if (!kayitGecerli(k, v)) throw new Error("kayıt");
      if (k === "gunluk" || (k === "istatistik" && v.bitirilen > 0) ||
          ((k === "xp" || k.startsWith("rekor:")) && v > 0) ||
          ((k === "rozetler" || k.startsWith("ogren:")) && Object.keys(v).length)) varMi = true;
    }
    return varMi;
  }

  function indir() {
    let veri;
    try {
      veri = kayitlariOku();
      if (!ilerlemeVar(veri)) return Z.toast("Henüz yedeklenecek ilerleme yok.");
    } catch {
      return Z.toast("⚠️ Kayıtlar okunamadı. Yedek oluşturulmadı.");
    }
    const blob = new Blob([JSON.stringify({ uygulama: "seyyah", surum: 1, tarih: new Date().toISOString(), veri }, null, 1)], { type: "application/json" });
    const a = Z.el("a", { href: URL.createObjectURL(blob), download: `seyyah-yedek-${Z.rozetler.bugun()}.json` });
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    Z.toast("💾 Yedek indirildi.");
  }

  // Önce yeni değerleri yaz. Yer kalmazsa eklenen anahtarları kaldırıp eski değerleri geri getir.
  function kayitlariDegistir(veri) {
    const eski = kayitlariOku();
    try {
      for (const [k, v] of Object.entries(veri)) localStorage.setItem(k, v);
      for (const k of Object.keys(eski)) if (!(k in veri)) localStorage.removeItem(k);
      return true;
    } catch {
      for (const k of Object.keys(veri)) if (!(k in eski)) localStorage.removeItem(k);
      for (const [k, v] of Object.entries(eski)) {
        if (localStorage.getItem(k) !== v) localStorage.setItem(k, v);
      }
      return false;
    }
  }

  async function yukle(f) {
    if (!f) return;
    let y;
    try {
      y = JSON.parse(await f.text());
      if (!y || y.uygulama !== "seyyah" || y.surum !== 1 || !nesne(y.veri)) throw new Error("biçim");
      if (!ilerlemeVar(y.veri)) return Z.toast("Bu yedekte ilerleme yok. Kayıtların değişmedi.");
    } catch {
      return Z.toast("⚠️ Yedek bozuk veya desteklenmiyor. Kayıtların değişmedi.");
    }
    try {
      if (!window.confirm(`Bu yedek ${y.tarih ? new Date(y.tarih).toLocaleDateString("tr-TR") : ""} tarihli. ` +
        "Yüklersen bu tarayıcıdaki şimdiki ilerlemenin yerini alacak. Devam edilsin mi?")) return;
      if (!kayitlariDegistir(y.veri)) return Z.toast("⚠️ Yedek yazılamadı. Eski kayıtların korundu.");
    } catch {
      return Z.toast("⚠️ Tarayıcı depolamasına erişilemedi. Kayıtlarını kontrol et.");
    }
    Z.tema.uygula(Z.tema.al());
    Z.ses.acik = Z.kayit.al("ses", true);
    Z.ayarCiz();
    Z.oyuncuCiz();
    Z.toast("✅ Yedek yüklendi. Kaldığın yerden devam!");
    Z.rotaCiz();
  }

  Z.oyunEkle(tanim);
})();
