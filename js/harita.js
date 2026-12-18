/* ==========================================================
   Harita yardımcıları
   - Ülke sınırları: world-atlas (Natural Earth 1:50m), jsDelivr üzerinden
   - TopoJSON çözme, projeksiyon, SVG yolu, yakınlaştırma / kaydırma
   ========================================================== */
(function () {
  "use strict";
  const Z = window.Z;
  const H = (Z.harita = {});
  const ADRES = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";
  let yukleme = null;

  /* Ülke şekillerini bir kez indir, sonra hafızadan ver */
  H.ulkeler = function () {
    if (!yukleme) {
      yukleme = fetch(ADRES)
        .then((r) => {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(topoCoz)
        .catch((e) => {
          yukleme = null;
          throw e;
        });
    }
    return yukleme;
  };

  /* TopoJSON → [{ id, ad, halkalar: [[[boylam, enlem], ...], ...] }] */
  function topoCoz(topo) {
    const t = topo.transform;
    const yaylar = topo.arcs.map((yay) => {
      let x = 0, y = 0;
      return yay.map((p) => {
        if (!t) return [p[0], p[1]];
        x += p[0];
        y += p[1];
        return [x * t.scale[0] + t.translate[0], y * t.scale[1] + t.translate[1]];
      });
    });
    const halka = (dizinler) => {
      const noktalar = [];
      dizinler.forEach((d, k) => {
        const yay = d >= 0 ? yaylar[d] : yaylar[~d].slice().reverse();
        for (let j = k === 0 ? 0 : 1; j < yay.length; j++) noktalar.push(yay[j]);
      });
      return noktalar;
    };
    return topo.objects.countries.geometries
      .filter((g) => g.type === "Polygon" || g.type === "MultiPolygon")
      .map((g) => {
        const poligonlar = g.type === "Polygon" ? [g.arcs] : g.arcs;
        const halkalar = [];
        poligonlar.forEach((p) => p.forEach((h) => halkalar.push(...antimeridyendeBol(halka(h)))));
        return { id: g.id, ad: g.properties && g.properties.name, halkalar };
      });
  }

  /* ---------- Kara komşuları ----------
     TopoJSON'da iki ülkenin ortak sınırı aynı "yay" ile çizilir; ortak yayı olan ülkeler komşudur.
     Uzak denizaşırı topraklardan doğan komşulukları (Fransa–Brezilya gibi) saymamak için
     ortak yay en az birinin ana kara parçasında olmalı. Sonuç: Map(ülke no → Set(komşu no)) */
  let komsuSozu = null;
  const DENIZASIRI = new Set(["250-076", "250-740"]); // Fransız Guyanası üzerinden
  H.komsuluklar = function () {
    if (komsuSozu) return komsuSozu;
    komsuSozu = fetch(ADRES).then((r) => r.json()).then((topo) => {
      const sahipler = new Map(); // yay → [{ id, ana }]
      topo.objects.countries.geometries.forEach((g) => {
        if (g.type !== "Polygon" && g.type !== "MultiPolygon") return;
        const poligonlar = g.type === "Polygon" ? [g.arcs] : g.arcs;
        const boy = (p) => p[0].reduce((t, d) => t + topo.arcs[d < 0 ? ~d : d].length, 0);
        const ana = poligonlar.reduce((a, p) => (boy(p) > boy(a) ? p : a), poligonlar[0]);
        poligonlar.forEach((p) => p.forEach((halka) => halka.forEach((d) => {
          const y = d < 0 ? ~d : d;
          if (!sahipler.has(y)) sahipler.set(y, []);
          sahipler.get(y).push({ id: g.id, ana: p === ana });
        })));
      });
      const komsu = new Map();
      const ekle = (a, b) => {
        if (!komsu.has(a)) komsu.set(a, new Set());
        komsu.get(a).add(b);
      };
      sahipler.forEach((s) => {
        for (let i = 0; i < s.length; i++) {
          for (let j = i + 1; j < s.length; j++) {
            const [a, b] = [s[i], s[j]];
            if (a.id === b.id || !(a.ana || b.ana)) continue;
            if (DENIZASIRI.has(a.id + "-" + b.id) || DENIZASIRI.has(b.id + "-" + a.id)) continue;
            ekle(a.id, b.id);
            ekle(b.id, a.id);
          }
        }
      });
      return komsu;
    }).catch((e) => {
      komsuSozu = null;
      throw e;
    });
    return komsuSozu;
  };

  /* 180. boylamı geçen halkaları (Rusya'nın doğu ucu, Fiji...) iki yakaya böl;
     yoksa haritayı boydan boya kesen yatay çizgiler oluşur.
     Her parça harita kenarında başlar ve biter, böylece kapanış çizgisi kenarda kalır. */
  function antimeridyendeBol(h) {
    let n = h.length;
    if (n > 1 && h[0][0] === h[n - 1][0] && h[0][1] === h[n - 1][1]) n--; // tekrar eden kapanış noktası
    const gecer = (a, b) => Math.abs(b[0] - a[0]) > 180;
    let bas = -1;
    for (let i = 0; i < n; i++) {
      if (gecer(h[i], h[(i + 1) % n])) { bas = (i + 1) % n; break; }
    }
    if (bas === -1) return [h];

    const parcalar = [];
    let parca = [];
    for (let j = 0; j < n; j++) {
      const p = h[(bas + j) % n], q = h[(bas + j + 1) % n];
      parca.push(p);
      if (gecer(p, q)) {
        const yon = p[0] > 0 ? 1 : -1;
        const payda = q[0] + 360 * yon - p[0]; // p ve q tam ±180'deyse 0 olur
        const t = payda === 0 ? 0 : (180 * yon - p[0]) / payda;
        const enlem = p[1] + t * (q[1] - p[1]);
        parca.push([180 * yon, enlem]);
        parcalar.push(parca);
        parca = [[-180 * yon, enlem]];
      }
    }
    parcalar[0].unshift(parca[0]); // son geçişin kenar noktası ilk parçanın başıdır
    return parcalar;
  }

  /* ---------- Projeksiyonlar: [boylam, enlem] → [x, y] ---------- */

  /* Natural Earth projeksiyonu (dünya haritası için) */
  H.dunyaProj = function (olcek = 160) {
    const R = Math.PI / 180;
    const xKat = (p2, p4) => 0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4));
    const yHesap = (p) => {
      const p2 = p * p, p4 = p2 * p2;
      return p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    };
    const proj = ([boylam, enlem]) => {
      const l = boylam * R, p = enlem * R, p2 = p * p, p4 = p2 * p2;
      return [l * xKat(p2, p4) * olcek, -yHesap(p) * olcek];
    };
    // Tersi: y enleme göre tekdüze arttığı için enlem ikiye bölmeyle bulunur
    proj.ters = ([x, y]) => {
      const hedef = -y / olcek;
      let a = -Math.PI / 2, b = Math.PI / 2;
      for (let i = 0; i < 50; i++) {
        const m = (a + b) / 2;
        if (yHesap(m) < hedef) a = m; else b = m;
      }
      const p = (a + b) / 2, p2 = p * p;
      return [x / olcek / xKat(p2, p2 * p2) / R, p / R];
    };
    return proj;
  };

  /* Eşdikdörtgen projeksiyon (Türkiye gibi dar bölgeler için); tersi de var */
  H.yerelProj = function (merkezEnlem, olcek = 100) {
    const k = Math.cos((merkezEnlem * Math.PI) / 180);
    const proj = ([boylam, enlem]) => [boylam * k * olcek, -enlem * olcek];
    proj.ters = ([x, y]) => [x / (k * olcek), -y / olcek];
    return proj;
  };

  /* Şekli SVG yoluna çevir; aynı noktaya düşen ardışık noktaları atla */
  H.yol = function (ulke, proj, hane = 1) {
    const c = Math.pow(10, hane);
    let d = "";
    ulke.halkalar.forEach((h) => {
      let onceki = "", parca = "", say = 0;
      for (const p of h) {
        const [x, y] = proj(p);
        const s = Math.round(x * c) / c + " " + Math.round(y * c) / c;
        if (s === onceki) continue;
        parca += (say ? " " : "M") + s;
        onceki = s;
        say++;
      }
      if (say > 2) d += parca + "Z";
    });
    return d;
  };

  /* Ülkelerin projeksiyondaki sınır kutusu */
  H.kutu = function (ulkeler, proj) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const u of ulkeler) {
      for (const h of u.halkalar) {
        for (const p of h) {
          const [x, y] = proj(p);
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  };

  /* Boylam/enlem dikdörtgeninin projeksiyondaki kutusu (kıtaya yakınlaşmak için) */
  H.bolgeKutusu = function ([b0, e0, b1, e1], proj, pay = 0.03) {
    const noktalar = [];
    for (let i = 0; i <= 20; i++) {
      const b = b0 + ((b1 - b0) * i) / 20, e = e0 + ((e1 - e0) * i) / 20;
      noktalar.push([b, e0], [b, e1], [b0, e], [b1, e]);
    }
    const k = H.kutu([{ halkalar: [noktalar] }], proj);
    return { x: k.x - k.w * pay, y: k.y - k.h * pay, w: k.w * (1 + 2 * pay), h: k.h * (1 + 2 * pay) };
  };

  /* İki nokta arası kuş uçuşu mesafe (km) */
  H.mesafe = function ([b1, e1], [b2, e2]) {
    const r = Math.PI / 180;
    const de = (e2 - e1) * r, db = (b2 - b1) * r;
    const a = Math.sin(de / 2) ** 2 + Math.cos(e1 * r) * Math.cos(e2 * r) * Math.sin(db / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
  };

  /* Ekrandaki fare noktasını SVG koordinatına çevir */
  H.svgNokta = function (svg, e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [p.x, p.y];
  };

  /* ---------- Yakınlaştırma ve kaydırma ----------
     Tekerlek: yakınlaştır · Sürükle: kaydır · +/−/⟲ düğmeleri */
  H.yakinlastirma = function (svg, kap, temel, yatayKaydir = false) {
    let vb = Object.assign({}, temel);
    const enKucukGenislik = temel.w / 16;
    const uygula = () => svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const sinirla = () => {
      vb.x = Math.max(temel.x, Math.min(vb.x, temel.x + temel.w - vb.w));
      vb.y = vb.h > temel.h ? temel.y + (temel.h - vb.h) / 2
        : Math.max(temel.y, Math.min(vb.y, temel.y + temel.h - vb.h));
    };
    const ortala = (k) => {
      vb.x = k.x + (k.w - vb.w) / 2;
      vb.y = k.y + (k.h - vb.h) / 2;
      sinirla();
      uygula();
    };
    const olcekle = (kat, cx, cy) => {
      const yeniW = Math.min(temel.w, Math.max(enKucukGenislik, vb.w * kat));
      const k = yeniW / vb.w;
      vb = { x: cx - (cx - vb.x) * k, y: cy - (cy - vb.y) * k, w: vb.w * k, h: vb.h * k };
      sinirla();
      uygula();
    };
    const merkezdenOlcekle = (kat) => olcekle(kat, vb.x + vb.w / 2, vb.y + vb.h / 2);

    svg.style.touchAction = "none";
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const [x, y] = H.svgNokta(svg, e);
      olcekle(e.deltaY > 0 ? 1.25 : 0.8, x, y);
    }, { passive: false });

    let surukleme = null, suruklendi = false;
    const parmaklar = new Map(); // dokunmatik ekranda iki parmakla yakınlaştırma için
    let kistirma = null;
    const ikiParmak = () => [...parmaklar.values()];

    svg.addEventListener("pointerdown", (e) => {
      parmaklar.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (parmaklar.size === 2) {
        const [a, b] = ikiParmak();
        kistirma = { mesafe: Math.hypot(a.x - b.x, a.y - b.y) };
        surukleme = null;
        suruklendi = true; // yakınlaştırma bir tıklama sayılmasın
        return;
      }
      if (e.button !== 0) return;
      suruklendi = false;
      const olcek = svg.getScreenCTM().a; // 1 SVG birimi kaç piksel
      surukleme = { x: e.clientX, y: e.clientY, vb: Object.assign({}, vb), olcek, hareket: false };
    });
    svg.addEventListener("pointermove", (e) => {
      if (parmaklar.has(e.pointerId)) parmaklar.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (kistirma && parmaklar.size === 2) {
        const [a, b] = ikiParmak();
        const mesafe = Math.hypot(a.x - b.x, a.y - b.y);
        if (mesafe > 0 && kistirma.mesafe > 0) {
          const [cx, cy] = H.svgNokta(svg, { clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
          olcekle(kistirma.mesafe / mesafe, cx, cy);
          kistirma.mesafe = mesafe;
        }
        return;
      }
      if (!surukleme) return;
      const dx = e.clientX - surukleme.x, dy = e.clientY - surukleme.y;
      if (!surukleme.hareket && Math.hypot(dx, dy) < 6) return;
      if (!surukleme.hareket) {
        surukleme.hareket = true;
        svg.setPointerCapture(e.pointerId);
      }
      vb.x = surukleme.vb.x - dx / surukleme.olcek;
      vb.y = surukleme.vb.y - dy / surukleme.olcek;
      sinirla();
      uygula();
    });
    const birak = (e) => {
      parmaklar.delete(e.pointerId);
      if (parmaklar.size < 2) kistirma = null;
      if (surukleme && surukleme.hareket) suruklendi = true;
      surukleme = null;
    };
    svg.addEventListener("pointerup", birak);
    svg.addEventListener("pointercancel", birak);
    /* Sürüklemenin sonunda tıklama sayılmasın */
    svg.addEventListener("click", (e) => {
      if (suruklendi) {
        suruklendi = false;
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);

    const dugme = (yazi, baslik, fn) =>
      Z.el("button", { type: "button", title: baslik, "aria-label": baslik, onclick: fn }, yazi);
    kap.appendChild(Z.el("div", { class: "harita-kontrol" },
      yatayKaydir ? Z.el("span", { class: "kaydir-ipucu" }, "↔ Sürükle") : null,
      dugme("+", "Yakınlaştır", () => merkezdenOlcekle(0.7)),
      dugme("−", "Uzaklaştır", () => merkezdenOlcekle(1.4)),
      dugme("⟲", "Tüm harita", () => {
        vb.h *= temel.w / vb.w;
        vb.w = temel.w;
        ortala(temel);
      })));

    uygula();
    // Dar ekranda dünya yüksekliğini koru. Kıtalar arasında yatay kaydırılabilir.
    if (yatayKaydir) {
      const oran = svg.clientWidth / svg.clientHeight;
      if (oran > 0 && oran < temel.w / temel.h) {
        vb.w = temel.h * oran;
        ortala(temel);
      }
    }
    return {
      ortala,
      olcek: () => vb.w / temel.w,
      temelDegistir(yeni) {
        temel = Object.assign({}, yeni);
        vb = Object.assign({}, yeni);
        uygula();
      }
    };
  };
})();
