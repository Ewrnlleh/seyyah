/* ==========================================================
   Akıllı tekrar (aralıklı tekrar)
   Her oyun, sorduğu her şeyin (ülke, il, kişi...) doğru/yanlış geçmişini tutar.
   Yanlış bilinenler sonraki oyunlarda daha sık, iyi bilinenler daha seyrek gelir.

   Kayıt: "ogren:<oyunId>" → { anahtar: kutu }
     kutu 0: en son yanlış bilindi · 1-5: art arda doğru bilinme sayısı
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;

  // Kutuya göre seçilme ağırlığı; hiç sorulmamış olanlar 1
  const AGIRLIK = [5, 2.5, 1.2, 0.6, 0.35, 0.2];
  const OGRENILDI = 3; // art arda 3 doğru: "öğrenildi" sayılır

  const oku = (oyunId) => Z.kayit.al("ogren:" + oyunId, {});

  Z.ogrenme = {
    kaydet(oyunId, anahtar, dogru) {
      if (anahtar == null) return;
      const d = oku(oyunId);
      const k = String(anahtar);
      d[k] = dogru ? Math.min(5, (d[k] || 0) + 1) : 0;
      Z.kayit.yaz("ogren:" + oyunId, d);
    },
    /* Son cevabı yanlış olan soru sayısı */
    zayifSayisi(oyunId) {
      return Object.values(oku(oyunId)).filter((k) => k === 0).length;
    },
    /* Tüm oyunlarda "öğrenildi" sayılan soru sayısı */
    ogrenilenToplam() {
      return Z.oyunlar.reduce((t, o) => t + Object.values(oku(o.id)).filter((k) => k >= OGRENILDI).length, 0);
    },
    zayifToplam() {
      return Z.oyunlar.reduce((t, o) => t + Z.ogrenme.zayifSayisi(o.id), 0);
    }
  };

  /* Havuzdan n öğe seç: zayıf olanlara öncelik ver, yine de her seferinde biraz rastgele olsun.
     Ağırlıklı, yerine koymadan seçim (her öğeye rastgele^(1/ağırlık) anahtarı verip en büyükleri al). */
  Z.akilliSec = function (oyunId, havuz, n, anahtarFn) {
    const d = oku(oyunId);
    return havuz
      .map((x) => {
        const k = d[String(anahtarFn(x))];
        const w = k == null ? 1 : AGIRLIK[k];
        return { x, s: Math.pow(Math.random(), 1 / w) };
      })
      .sort((a, b) => b.s - a.s)
      .slice(0, n)
      .map((o) => o.x);
  };
})();
