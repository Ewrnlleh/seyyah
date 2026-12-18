/* Service worker: siteyi telefona yüklenebilir ve internetsiz çalışır hâle getirir.
   - Sitenin kendi dosyaları: önce ağdan (her zaman en yeni sürüm), internet yoksa önbellekten.
   - Harita verisi ve bayraklar: önce önbellekten (değişmezler), yoksa ağdan alınıp saklanır.
   Kurulumda index.html okunur ve içindeki bütün CSS/JS dosyaları önbelleğe alınır;
   böylece yeni bir dosya eklendiğinde bu listeyi güncellemek gerekmez. */
const ONBELLEK = "seyyah-v4";
const HARITA = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(ONBELLEK);
    const sayfa = await fetch("./", { cache: "reload" });
    const html = await sayfa.clone().text();
    await c.put("./", sayfa);
    const dosyalar = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|png|webmanifest))"/g)].map((m) => m[1]);
    await c.addAll([...dosyalar, "ikonlar/fener.webp", "ikonlar/tapinak.webp", "ikonlar/iskele.webp",
      "ikonlar/deniz.svg", "ikonlar/kapadokya.webp", "ikonlar/oyunlar.webp",
      "ikonlar/seyyah.svg", "ikonlar/seyyah-192.png", "ikonlar/seyyah-512.png", "ikonlar/seyyah-maskeli-512.png"]);
    // Harita verisi büyük ama tek dosya; internetsiz harita oyunları için baştan alınır
    try { await c.add(new Request(HARITA, { mode: "cors" })); } catch (hata) { /* sonra yeniden denenir */ }
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const ad of await caches.keys()) if (ad === "zm-v2" || (ad.startsWith("seyyah-") && ad !== ONBELLEK)) await caches.delete(ad);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const istek = e.request;
  if (istek.method !== "GET") return;
  const url = new URL(istek.url);

  if (url.origin === location.origin) {
    // Ağ öncelikli: yeni sürüm yayımlanınca hemen gelsin, internet yoksa kayıtlı kopya
    e.respondWith((async () => {
      const c = await caches.open(ONBELLEK);
      try {
        const yanit = await fetch(istek);
        if (yanit.ok) c.put(istek, yanit.clone());
        return yanit;
      } catch (hata) {
        return (await c.match(istek, { ignoreSearch: true })) ||
          (istek.mode === "navigate" ? c.match("./") : Response.error());
      }
    })());
    return;
  }

  if (["cdn.jsdelivr.net", "flagcdn.com", "fonts.googleapis.com", "fonts.gstatic.com"].includes(url.hostname)) {
    // Önbellek öncelikli: harita, bayraklar ve yazı tipleri değişmez
    e.respondWith((async () => {
      const c = await caches.open(ONBELLEK);
      const kayitli = await c.match(istek);
      if (kayitli) return kayitli;
      const yanit = await fetch(istek);
      if (yanit.ok || yanit.type === "opaque") c.put(istek, yanit.clone());
      return yanit;
    })());
  }
});
