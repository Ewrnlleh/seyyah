/* Haritada Bul: adı verilen ülkeyi dünya haritasında tıkla */
(function () {
  "use strict";
  const Z = window.Z;
  const H = Z.harita;
  const TUR = 10;

  /* Kıta görünümleri: [batı boylam, güney enlem, doğu boylam, kuzey enlem] */
  const KITA_KUTULARI = {
    Avrupa: [-25, 34, 45, 71],
    Asya: [25, -11, 150, 56],
    Afrika: [-20, -36, 55, 38],
    Amerika: [-170, -57, -30, 72],
    Okyanusya: [110, -48, 180, 0]
  };

  /* Oyunda sorulmayan ama haritada görünen yerlerin Türkçe adları */
  const EK_ADLAR = {
    "304": "Grönland", "732": "Batı Sahra", "376": "İsrail", "275": "Filistin", "196": "Kıbrıs",
    "158": "Tayvan", "144": "Sri Lanka", "096": "Brunei", "626": "Doğu Timor", "430": "Liberya",
    "694": "Sierra Leone", "624": "Gine-Bissau", "270": "Gambiya", "226": "Ekvator Ginesi",
    "140": "Orta Afrika Cumhuriyeti", "108": "Burundi", "262": "Cibuti", "426": "Lesotho",
    "748": "Esvatini", "084": "Belize", "044": "Bahamalar", "630": "Porto Riko",
    "238": "Falkland Adaları", "540": "Yeni Kaledonya", "132": "Yeşil Burun", "174": "Komorlar",
    "480": "Mauritius", "020": "Andorra", "492": "Monako", "674": "San Marino", "336": "Vatikan",
    "438": "Lihtenştayn", "780": "Trinidad ve Tobago"
  };
  const ADDAN_AD = { "Kosovo": "Kosova", "N. Cyprus": "Kıbrıs", "Somaliland": "Somaliland" };

  const tanim = {
    id: "dunya-haritasi",
    ad: "Haritada Bul",
    ikon: "🗺️",
    kategori: "cog",
    aciklama: "Adı verilen ülkeyi dünya haritasında bul ve tıkla.",
    nasil: "Üstte bir ülke adı çıkar; haritada o ülkeye tıkla. İlk denemede bulursan 20, ikinci denemede 10 puan alırsın. " +
      "Haritayı sürükleyebilir, iki parmakla veya fare tekerleğiyle yakınlaşabilirsin.",
    baslat
  };

  function baslat(sahne) {
    Z.kurulum(sahne, tanim, [{ id: "kita", baslik: "Bölge", secimler: VERI.kitalar }],
      (secim) => oyna(sahne, secim));
  }

  /* Yolları bir kez hesapla (projeksiyon her kıtada aynı, yalnızca görünüm değişir) */
  let hazir = null;
  function hazirla() {
    if (hazir) return Promise.resolve(hazir);
    return H.ulkeler().then((ulkeler) => {
      const proj = H.dunyaProj(160);
      const liste = ulkeler.filter((u) => u.id !== "010").map((u) => { // Antarktika hariç
        let ana = null, alan = -1; // en büyük kara parçası (etiket ve boyut için)
        u.halkalar.forEach((h) => {
          const k = H.kutu([{ halkalar: [h] }], proj);
          if (k.w * k.h > alan) { alan = k.w * k.h; ana = k; }
        });
        return { id: u.id, ad: u.ad, d: H.yol(u, proj, 1), ana };
      });
      const k = H.kutu(ulkeler.filter((u) => u.id !== "010"), proj);
      hazir = { liste, proj, dunya: { x: k.x - 6, y: k.y - 6, w: k.w + 12, h: k.h + 12 } };
      return hazir;
    });
  }

  function oyna(sahne, secim) {
    const ust = Z.oyunUst(tanim);
    const kap = Z.el("div", { class: "harita-kap" }, Z.el("div", { class: "harita-yukleniyor" }, "🌍 Harita yükleniyor…"));
    const soruYazi = Z.el("div", { class: "harita-soru" });
    const ipucu = Z.el("div", { class: "harita-ipucu" });
    const sonucYazi = Z.el("div", { class: "sonuc-yazi" });
    const pasBtn = Z.el("button", { class: "btn ikincil", type: "button" }, "Bilmiyorum, göster");
    const devamBtn = Z.el("button", { class: "btn cog", type: "button" }, "Devam →");
    sahne.replaceChildren(ust.kok,
      Z.el("div", { class: "harita-ust" }, soruYazi, ipucu),
      kap,
      Z.el("div", { class: "harita-alt" }, sonucYazi, pasBtn, devamBtn));

    hazirla().then(kur).catch(() => {
      kap.replaceChildren(Z.el("div", { class: "harita-yukleniyor" },
        "⚠️ Harita yüklenemedi. İnternet bağlantını kontrol edip ",
        Z.el("button", { class: "btn", type: "button", onclick: () => oyna(sahne, secim) }, "tekrar dene")));
    });

    function kur(h) {
      if (!kap.isConnected) return;
      const gorunum = secim.kita === "tumu" ? h.dunya : H.bolgeKutusu(KITA_KUTULARI[secim.kita], h.proj);
      const veriNo = new Map(VERI.ulkeler.filter((v) => v.no).map((v) => [v.no, v]));
      const svg = Z.svg("svg", { role: "img", "aria-label": "Dünya haritası" });
      const ulkeKatmani = Z.svg("g");
      const isaretKatmani = Z.svg("g");
      svg.append(ulkeKatmani, isaretKatmani);

      const yollar = new Map(); // id → [path]  (aynı koda sahip birden çok parça olabilir)
      const anaKutu = new Map(); // id → en büyük kara parçasının kutusu
      h.liste.forEach((u) => {
        const v = veriNo.get(u.id);
        const kitada = v ? VERI.kitaUyar(v, secim.kita) : secim.kita === "tumu";
        const p = Z.svg("path", { d: u.d, class: "ulke " + (kitada ? "aday" : "pasif"), "data-id": u.id || "" });
        p.ingAd = u.ad;
        ulkeKatmani.appendChild(p);
        if (!u.id || u.id === "-99") return;
        if (!yollar.has(u.id)) yollar.set(u.id, []);
        yollar.get(u.id).push(p);
        const k = anaKutu.get(u.id);
        if (!k || u.ana.w * u.ana.h > k.w * k.h) anaKutu.set(u.id, u.ana);
      });

      // Görünümde tıklanamayacak kadar küçük ülkeler sorulmaz
      // (telefonda harita küçük olduğu için eşik ekrandaki piksel boyutuna göre de ayarlanır)
      const piksel = Math.min(kap.clientWidth / gorunum.w, (innerHeight * 0.72) / gorunum.h);
      const enAz = Math.max(gorunum.w * 0.006, 6 / piksel);
      const adaylar = VERI.ulkeler.filter((v) => v.no && VERI.kitaUyar(v, secim.kita) &&
        anaKutu.has(v.no) && anaKutu.get(v.no).w + anaKutu.get(v.no).h >= enAz);
      const sorular = Z.akilliSec(tanim.id, adaylar, Math.min(TUR, adaylar.length), (v) => v.ad);

      kap.replaceChildren(svg);
      const dunya = secim.kita === "tumu";
      kap.classList.toggle("dunya-genis", dunya);
      const gorus = H.yakinlastirma(svg, kap, gorunum, dunya);

      let i = 0, puan = 0, seri = 0, enIyiSeri = 0, dogruSayisi = 0, deneme = 0, cozuldu = false;
      const hatalar = [];

      const adBul = (id, ingAd) => (veriNo.get(id) || {}).ad || EK_ADLAR[id] || ADDAN_AD[ingAd] || ingAd || "başka bir yer";

      function etiket(id, yazi, renk, yedekYol) {
        let k = anaKutu.get(id);
        if (!k && yedekYol) {
          const b = yedekYol.getBBox();
          k = { x: b.x, y: b.y, w: b.width, h: b.height };
        }
        if (!k) return;
        const a = svg.getScreenCTM().a; // 1 SVG birimi kaç piksel
        isaretKatmani.appendChild(Z.svg("text", {
          x: k.x + k.w / 2, y: k.y + k.h / 2 + 5 / a, class: "harita-etiket",
          "font-size": 14 / a, "stroke-width": 3.5 / a, style: "fill:" + renk
        }, yazi));
      }

      function halka(id) {
        const k = anaKutu.get(id);
        if (!k) return;
        const a = svg.getScreenCTM().a;
        isaretKatmani.insertBefore(Z.svg("circle", {
          cx: k.x + k.w / 2, cy: k.y + k.h / 2, r: Math.max(k.w, k.h) / 2 + 12 / a, class: "hedef-halka"
        }), isaretKatmani.firstChild);
      }

      function turGoster() {
        const hedef = sorular[i];
        deneme = 0;
        cozuldu = false;
        ulkeKatmani.querySelectorAll(".dogru, .yanlis, .hedef")
          .forEach((p) => p.classList.remove("dogru", "yanlis", "hedef"));
        isaretKatmani.replaceChildren();
        svg.classList.add("oynanabilir");
        ust.ayarla({ tur: `${i + 1}/${sorular.length}`, puan });
        ust.seri(seri);
        soruYazi.replaceChildren("🔎 Bul: ", Z.el("span", {}, hedef.ad));
        ipucu.textContent = "Deneme hakkı: ●●";
        sonucYazi.replaceChildren();
        pasBtn.style.display = "";
        devamBtn.style.display = "none";
      }

      function coz(dogru) {
        cozuldu = true;
        svg.classList.remove("oynanabilir");
        const hedef = sorular[i];
        Z.ogrenme.kaydet(tanim.id, hedef.ad, dogru && deneme === 0); // ancak ilk denemede bulunan "bilindi" sayılır
        (yollar.get(hedef.no) || []).forEach((p) => p.classList.add(dogru ? "dogru" : "hedef"));
        let kazanc = 0;
        if (dogru) {
          if (deneme === 0) {
            seri++;
            enIyiSeri = Math.max(enIyiSeri, seri);
          }
          kazanc = deneme === 0 ? 20 + Math.min(seri - 1, 5) * 2 : 10;
          puan += kazanc;
          dogruSayisi++;
          Z.ses.dogru();
        } else {
          seri = 0;
          gorus.ortala(anaKutu.get(hedef.no));
          halka(hedef.no);
          hatalar.push({ soru: "🗺️ " + hedef.ad, cevap: hedef.kita + " · başkenti " + hedef.baskent, not: hedef.not });
        }
        etiket(hedef.no, hedef.ad, "var(--dogru)");
        ust.ayarla({ puan });
        ust.seri(seri);
        sonucYazi.replaceChildren(
          dogru ? `✅ Doğru! +${kazanc} puan` : `📍 ${hedef.ad} burada.`,
          Z.el("span", { class: "harita-ipucu", style: { display: "block", fontWeight: 500 } },
            `Başkenti ${hedef.baskent}. ` + (hedef.not || "")));
        pasBtn.style.display = "none";
        devamBtn.style.display = "";
        devamBtn.textContent = i === sorular.length - 1 ? "Sonucu gör 🏁" : "Devam →";
        devamBtn.focus({ preventScroll: true });
      }

      svg.addEventListener("click", (e) => {
        if (cozuldu) return;
        const p = e.target.closest("path.ulke");
        if (!p || p.classList.contains("yanlis")) return;
        const id = p.getAttribute("data-id");
        if (id && id === sorular[i].no) return coz(true);
        deneme++;
        (yollar.get(id) || [p]).forEach((x) => x.classList.add("yanlis"));
        const ad = adBul(id, p.ingAd);
        etiket(id, ad, "var(--yanlis)", p);
        Z.ses.yanlis();
        if (deneme >= 2) {
          coz(false);
        } else {
          ipucu.textContent = `Deneme hakkı: ●○ · Orası ${ad}!`;
        }
      });

      pasBtn.onclick = () => { if (!cozuldu) { Z.ses.yanlis(); coz(false); } };
      devamBtn.onclick = () => {
        i++;
        if (i < sorular.length) return turGoster();
        Z.sonuc(sahne, tanim, {
          puan,
          dogru: dogruSayisi,
          toplam: sorular.length,
          hatalar,
          ek: [["en uzun seri", "🔥 " + enIyiSeri]],
          tekrar: () => oyna(sahne, secim)
        });
      };

      turGoster();
    }
  }

  Z.oyunEkle(tanim);
})();
