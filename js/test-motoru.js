/* ==========================================================
   Çoktan seçmeli test motoru
   Başkentler, bayraklar ve plaka oyunları bunu kullanır.

   Z.coktanSecmeli(sahne, tanim, {
     sorular: [{ ust, metin | dugum | resim, secenekler, cevap, bilgi, hataSoru, anahtar }],
     (anahtar verilirse cevap akıllı tekrar için kaydedilir)
     sure: soru başına saniye (0 = süresiz),
     tekrar: aynı ayarlarla yeniden başlatan fonksiyon,
     ust, sayaclar(i, sonuclar): isteğe bağlı özel başlık ve sayaçlar,
     ogrenmeId: tekrar kayıtlarının tutulacağı oyun (varsayılan tanim.id),
     sonuc(s): ortak sonuç ekranının yerine geçen özel kapanış,
     bitince(s): isteğe bağlı; s.sonuclar = [{ dogru, kazanc, hiz }] soru sırasıyla
   })
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;

  Z.coktanSecmeli = function (sahne, tanim, ayar) {
    const sorular = ayar.sorular;
    const sure = ayar.sure || 0;
    let i = 0, puan = 0, dogruSayisi = 0, seri = 0, enIyiSeri = 0;
    let cevaplandi = false, zamanId = null, kalan = 0;
    const hatalar = [];
    const sonuclar = []; // soru başına sonuç (paylaşma ve düello için)

    const ust = ayar.ust || Z.oyunUst(tanim);
    const cubuk = Z.el("div", { class: "zaman-dolu" });
    const zamanCubugu = Z.el("div", { class: "zaman-cubugu" }, cubuk);
    if (!sure) zamanCubugu.hidden = true;
    const soruKart = Z.el("div", { class: "soru-kart" });
    const secenekKutu = Z.el("div", { class: "secenekler" });
    const bilgiYeri = Z.el("div", { "aria-live": "polite" });
    sahne.replaceChildren(ust.kok, zamanCubugu, soruKart, secenekKutu, bilgiYeri);

    function sayaclariGuncelle() {
      if (ayar.sayaclar) return ust.ayarla(ayar.sayaclar(i, sonuclar));
      ust.ayarla({ soru: `${Math.min(i + 1, sorular.length)}/${sorular.length}`, puan });
      ust.seri(seri);
    }

    function soruGoster() {
      window.scrollTo(0, 0);
      const s = sorular[i];
      sayaclariGuncelle();
      bilgiYeri.replaceChildren();
      if (!s.resim) return soruyuAc(s, s.dugum || Z.el("div", { class: "soru-metin" }, s.metin));

      // Görsel hazır olmadan seçenekleri ve sayacı etkinleştirme.
      secenekKutu.replaceChildren();
      cubuk.style.width = "0%";
      const durum = Z.el("div", { role: "status" }, "Görsel yükleniyor…");
      soruKart.replaceChildren(durum);
      const img = Z.el("img", { ...s.resim, draggable: "false" });
      img.onload = () => {
        if (durum.isConnected) soruyuAc(s, img);
      };
      img.onerror = () => {
        if (!durum.isConnected) return;
        durum.textContent = "Görsel yüklenemedi. Bağlantını kontrol et.";
        soruKart.appendChild(Z.el("button", { class: "btn cog", type: "button", onclick: soruGoster }, "Tekrar dene"));
      };
    }

    function soruyuAc(s, icerik) {
      cevaplandi = false;
      soruKart.replaceChildren(
        ...(s.ust ? [Z.el("div", { class: "soru-ust-yazi" }, s.ust)] : []),
        icerik
      );
      secenekKutu.replaceChildren(...s.secenekler.map((sec, k) =>
        Z.el("button", { class: "secenek", type: "button", "data-deger": sec, onclick: () => cevapla(sec) },
          Z.el("span", { class: "tus" }, k + 1),
          Z.el("span", {}, sec))));
      if (sure) zamanlayiciBaslat();
    }

    function zamanlayiciBaslat() {
      clearInterval(zamanId);
      const bitis = Date.now() + sure * 1000;
      kalan = sure;
      cubuk.style.width = "100%";
      cubuk.classList.remove("az");
      zamanId = Z.aralik(() => {
        kalan = Math.max(0, bitis - Date.now()) / 1000;
        cubuk.style.width = (kalan / sure) * 100 + "%";
        cubuk.classList.toggle("az", kalan < sure * 0.3);
        if (kalan <= 0) cevapla(null);
      }, 50);
    }

    function cevapla(secilen) {
      if (cevaplandi) return;
      cevaplandi = true;
      clearInterval(zamanId);
      const s = sorular[i];
      const dogru = secilen === s.cevap;
      if (s.anahtar != null) Z.ogrenme.kaydet(ayar.ogrenmeId || tanim.id, s.anahtar, dogru);

      secenekKutu.querySelectorAll(".secenek").forEach((b) => {
        b.disabled = true;
        const d = b.getAttribute("data-deger");
        if (d === s.cevap) b.classList.add("dogru");
        else if (d === secilen) b.classList.add("yanlis");
        else b.classList.add("soluk");
      });

      let kazanc = 0;
      const hizBonusu = dogru && sure ? Math.ceil((kalan / sure) * 5) : 0;
      if (dogru) {
        seri++;
        enIyiSeri = Math.max(enIyiSeri, seri);
        dogruSayisi++;
        kazanc = 10 + hizBonusu + Math.min(seri - 1, 5) * 2;
        puan += kazanc;
        Z.ses.dogru();
      } else {
        seri = 0;
        const soru = typeof s.hataSoru === "function" ? s.hataSoru() : s.hataSoru || s.metin;
        hatalar.push({ soru, cevap: s.cevap, not: s.bilgi });
        Z.ses.yanlis();
      }
      sonuclar.push({ dogru, kazanc, hiz: hizBonusu });
      sayaclariGuncelle();

      const sonMu = i === sorular.length - 1;
      const devam = Z.el("button", { class: "btn " + tanim.kategori, type: "button", onclick: ilerle },
        sonMu ? "Sonucu gör 🏁" : "Devam →");
      const baslik = dogru
        ? `Doğru! +${kazanc} puan`
        : (secilen === null ? "Süre doldu! " : "Yanlış! ") + "Doğru cevap: " + s.cevap;
      bilgiYeri.replaceChildren(
        Z.el("div", { class: "bilgi-kutusu " + (dogru ? "dogru" : "yanlis") },
          Z.el("span", { class: "emoji" }, dogru ? "✅" : secilen === null ? "⏰" : "❌"),
          Z.el("div", { class: "metin" },
            Z.el("div", { class: "baslik" }, baslik),
            s.bilgi ? Z.el("div", { class: "ek" }, s.bilgi) : null),
          devam));
      devam.focus({ preventScroll: true });
      if (devam.getBoundingClientRect().bottom > innerHeight) devam.scrollIntoView({ block: "nearest" });
    }

    function ilerle() {
      if (!cevaplandi) return;
      i++;
      if (i >= sorular.length) bitir();
      else soruGoster();
    }

    function bitir() {
      const s = {
        puan,
        dogru: dogruSayisi,
        toplam: sorular.length,
        hatalar,
        ek: [["en uzun seri", "🔥 " + enIyiSeri]],
        sonuclar,
        tekrar: ayar.tekrar
      };
      if (ayar.bitince) Object.assign(s, ayar.bitince(s) || {}); // ör. günün sorusu serisi
      if (ayar.sonuc) ayar.sonuc(s);
      else Z.sonuc(sahne, tanim, s);
    }

    /* 1-4 tuşlarıyla cevap ver (Enter, odaktaki "Devam" düğmesine basar) */
    Z.tus((e) => {
      if (e.repeat || cevaplandi || !sahne.contains(secenekKutu) || !/^[1-9]$/.test(e.key)) return;
      const b = secenekKutu.children[Number(e.key) - 1];
      if (b) {
        e.preventDefault();
        b.click();
      }
    });

    soruGoster();
  };
})();
