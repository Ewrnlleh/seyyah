/* Para ve Dil: ülkelerin para birimlerini ve resmî dillerini bil */
(function () {
  "use strict";
  const Z = window.Z;
  const TUR = 10;

  const tanim = {
    id: "paradil",
    ad: "Para ve Dil",
    ikon: "💱",
    kategori: "cog",
    aciklama: "Yen nerede harcanır, Brezilya'da hangi dil konuşulur?",
    nasil: "Ülkelerin para birimlerini ve resmî dillerini bul. Adından tahmin edilebilecek kolay dilleri (Japonya–Japonca gibi) " +
      "sormuyoruz; geriye şaşırtıcı olanlar kalıyor.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [
      { id: "konu", baslik: "Konu", secimler: [{ id: "karisik", ad: "Karışık" }, { id: "para", ad: "💰 Para birimleri" }, { id: "dil", ad: "🗣️ Diller" }] },
      { id: "kita", baslik: "Bölge", secimler: VERI.kitalar },
      { id: "sure", baslik: "Süre", secimler: [{ id: "15", ad: "15 saniye" }, { id: "0", ad: "Süresiz" }] }
    ], (secim) => oyna(sahne, secim));
  }

  const kok = (s) => s.toLocaleLowerCase("tr").slice(0, 3);
  /* Dil adı ülke adından tahmin edilebiliyorsa (Japonya–Japonca, Kuzey Kore–Korece) sorma */
  const kolayDil = (ulke, dil) => ulke.split(/[\s-]+/).some((k) => kok(k) === kok(dil));

  function sorulabilirler(kita) {
    const liste = [];
    VERI.ulkeler.forEach((u) => {
      const v = VERI.paraDil[u.ad];
      if (!v || !VERI.kitaUyar(u, kita)) return;
      liste.push({ u, tur: "para", anahtar: u.ad + ":para" });
      if (v[1] && !kolayDil(u.ad, v[1])) liste.push({ u, tur: "dil", anahtar: u.ad + ":dil" });
    });
    return liste;
  }

  /* Aynı kıtadaki farklı değerler önce gelsin (daha zor çeldiriciler) */
  function celdiriciler(u, k, cevap) {
    const ayni = new Set(), diger = new Set();
    const oteki = k === 1 ? VERI.paraDil[u.ad][2] || [] : []; // ör. Hindistan'da İngilizce de resmî
    VERI.ulkeler.forEach((x) => {
      const v = VERI.paraDil[x.ad];
      if (!v || !v[k] || v[k] === cevap || oteki.includes(v[k])) return;
      (x.kita === u.kita ? ayni : diger).add(v[k]);
    });
    const a = Z.karistir([...ayni]), d = Z.karistir([...diger]);
    return a.slice(0, 3).concat(d).slice(0, 3);
  }

  function soruUret({ u, tur, anahtar }) {
    const [para, dil] = VERI.paraDil[u.ad];
    const bilgi = `${u.ad}: para birimi ${para}${dil ? ", resmî dili " + dil : ""}.` +
      (tur === "para" && VERI.paraNotlari[para] ? " " + VERI.paraNotlari[para] : "");
    if (tur === "dil") {
      return { ust: "🗣️ Resmî dil", metin: `${u.ad} ülkesinin resmî dili hangisidir?`, cevap: dil,
        secenekler: Z.karistir(celdiriciler(u, 1, dil).concat(dil)), bilgi, anahtar, hataSoru: "🗣️ " + u.ad };
    }
    // Yalnızca tek bir ülkenin kullandığı paralarda soru ters de sorulabilir ("Yen hangi ülkenin?")
    const kullananlar = Object.keys(VERI.paraDil).filter((a) => VERI.paraDil[a][0] === para);
    if (kullananlar.length === 1 && Math.random() < 0.5) {
      const komsu = VERI.ulkeler.filter((x) => x !== u && x.kita === u.kita && VERI.paraDil[x.ad]).map((x) => x.ad);
      return { ust: "💰 Para birimi", metin: `${para} hangi ülkenin para birimidir?`, cevap: u.ad,
        secenekler: Z.secenekler(u.ad, komsu), bilgi, anahtar, hataSoru: "💰 " + para };
    }
    return { ust: "💰 Para birimi", metin: `${u.ad} ülkesinin para birimi hangisidir?`, cevap: para,
      secenekler: Z.karistir(celdiriciler(u, 0, para).concat(para)), bilgi, anahtar, hataSoru: "💰 " + u.ad };
  }

  function oyna(sahne, secim) {
    const havuz = sorulabilirler(secim.kita).filter((s) => secim.konu === "karisik" || s.tur === secim.konu);
    const sorular = Z.akilliSec(tanim.id, havuz, Math.min(TUR, havuz.length), (s) => s.anahtar).map(soruUret);
    Z.coktanSecmeli(sahne, tanim, { sorular, sure: Number(secim.sure), tekrar: () => oyna(sahne, secim) });
  }

  Z.oyunEkle(tanim);
})();
