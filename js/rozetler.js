/* ==========================================================
   Rozetler ve oyun istatistikleri
   Kayıt: "istatistik" → { bitirilen, oyunlar: { id: adet }, kusursuz: { id: 1 } }
          "rozetler"   → { rozetId: "YYYY-AA-GG" }
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;

  const ist = () => Object.assign({ bitirilen: 0, oyunlar: {}, kusursuz: {} }, Z.kayit.al("istatistik", {}));
  const gunlukSeri = () => (Z.kayit.al("gunluk", {}).enIyi || 0);
  const normalOyunlar = () => Z.oyunlar.filter((o) => o.kategori === "cog" || o.kategori === "tar");

  const ROZETLER = [
    { id: "ada-kasifi", ikon: "🏝️", ad: "Ada Kâşifi", aciklama: "Keşif Adaları’nda 9 yıldız topla.", kosul: () => Z.adaYildizlari() === 9 },
    { id: "ilk-adim", ikon: "👣", ad: "İlk Adım", aciklama: "İlk oyununu bitir.", kosul: (s) => s.bitirilen >= 1 },
    { id: "kusursuz", ikon: "💯", ad: "Kusursuz", aciklama: "Bir oyunda en az 5 sorunun hepsini doğru bil.", kosul: (s) => Object.keys(s.kusursuz).length >= 1 },
    { id: "azimli", ikon: "💪", ad: "Azimli", aciklama: "25 oyun bitir.", kosul: (s) => s.bitirilen >= 25 },
    { id: "kasif", ikon: "🧭", ad: "Her Yeri Gezdim", aciklama: "Bütün oyunları en az bir kez bitir.", kosul: (s) => normalOyunlar().every((o) => s.oyunlar[o.id]) },
    { id: "plaka", ikon: "🚗", ad: "Plaka Ustası", aciklama: "81 İl oyununu hatasız bitir.", kosul: (s) => s.kusursuz.plakalar },
    { id: "baskent", ikon: "🏛️", ad: "Başkent Bilgini", aciklama: "Başkent Avı'nı hatasız bitir.", kosul: (s) => s.kusursuz.baskentler },
    { id: "tarihci", ikon: "📜", ad: "Tarih Kurdu", aciklama: "Kim Kimdir? ve Antlaşmalar ve Savaşlar oyunlarını hatasız bitir.", kosul: (s) => s.kusursuz["kim-kimdir"] && s.kusursuz.antlasmalar },
    { id: "gunluk3", ikon: "📅", ad: "Alışkanlık", aciklama: "Günün sorularını 3 gün üst üste çöz.", kosul: () => gunlukSeri() >= 3 },
    { id: "gunluk7", ikon: "🔥", ad: "Bir Hafta Boyunca", aciklama: "Günün sorularını 7 gün üst üste çöz.", kosul: () => gunlukSeri() >= 7 },
    { id: "hafiza", ikon: "🧠", ad: "Hafıza Ustası", aciklama: "Akıllı tekrarda 100 soruyu öğren (art arda 3 kez doğru).", kosul: () => Z.ogrenme.ogrenilenToplam() >= 100 },
    { id: "seviye5", ikon: "🎖️", ad: "Yükselen Yıldız", aciklama: "5. seviyeye ulaş.", kosul: () => Z.seviye(Z.xp()).n >= 5 },
    { id: "seviye8", ikon: "⛵", ad: "Piri Reis'in İzinde", aciklama: "8. seviyeye ulaş.", kosul: () => Z.seviye(Z.xp()).n >= 8 }
  ];

  const bugun = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  Z.rozetler = {
    /* Bir oyun bittiğinde Z.sonuc çağırır */
    oyunBitti(tanim, sonuc) {
      const s = ist();
      if (tanim.kesif || tanim.kategori === "cog" || tanim.kategori === "tar") {
        s.bitirilen++;
        s.oyunlar[tanim.id] = (s.oyunlar[tanim.id] || 0) + 1;
        if (sonuc.toplam >= 5 && sonuc.dogru === sonuc.toplam) s.kusursuz[tanim.id] = 1;
        Z.kayit.yaz("istatistik", s);
      }
      this.kontrol();
    },
    /* Yeni kazanılan rozetleri kaydet ve duyur */
    kontrol() {
      const kazanilan = Z.kayit.al("rozetler", {});
      const s = ist();
      const yeni = ROZETLER.filter((r) => !kazanilan[r.id] && r.kosul(s));
      if (!yeni.length) return;
      yeni.forEach((r) => { kazanilan[r.id] = bugun(); });
      Z.kayit.yaz("rozetler", kazanilan);
      yeni.forEach((r, k) => setTimeout(() => {
        Z.toast(`${r.ikon} Yeni rozet: ${r.ad}!`);
        Z.ses.seviye();
      }, 2200 + k * 3800)); // seviye atlama bildirimiyle çakışmasın
    },
    liste() {
      const kazanilan = Z.kayit.al("rozetler", {});
      return ROZETLER.map((r) => Object.assign({ kazanildi: kazanilan[r.id] || null }, r));
    },
    bugun
  };
})();
