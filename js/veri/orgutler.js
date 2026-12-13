/* Uluslararası örgütler ve üyeleri
   Üye adları VERI.ulkeler'deki adlarla aynı olmalı (listede olmayan üyeler yazılmadı).
   "haric": üye olmayan ama yakın ilişkisi olduğu için "üye değil" sorularında
   yanıltıcı olabilecek ülkeler (gözlemciler, aday ülkeler vb.); bunlar hiç şık yapılmaz. */
window.VERI = window.VERI || {};

VERI.orgutler = [
  {
    id: "nato", ad: "NATO", kurulus: 1949,
    aciklama: "Kuzey Atlantik Antlaşması Örgütü: üyelerinden birine yapılan saldırıyı hepsine yapılmış sayan askerî ittifak. Türkiye 1952'de katıldı.",
    uyeler: ["Amerika Birleşik Devletleri", "Kanada", "Birleşik Krallık", "Fransa", "Almanya", "İtalya", "İspanya", "Portekiz",
      "Hollanda", "Belçika", "Lüksemburg", "Danimarka", "Norveç", "İzlanda", "Türkiye", "Yunanistan", "Polonya", "Çekya",
      "Slovakya", "Macaristan", "Romanya", "Bulgaristan", "Estonya", "Letonya", "Litvanya", "Slovenya", "Hırvatistan",
      "Arnavutluk", "Karadağ", "Kuzey Makedonya", "Finlandiya", "İsveç"],
    haric: []
  },
  {
    id: "ab", ad: "Avrupa Birliği", kurulus: 1993,
    aciklama: "27 Avrupa ülkesinin ekonomik ve siyasi birliği; üyelerin çoğu euro kullanır. Türkiye aday ülkedir.",
    uyeler: ["Almanya", "Avusturya", "Belçika", "Bulgaristan", "Çekya", "Danimarka", "Estonya", "Finlandiya", "Fransa",
      "Hırvatistan", "Hollanda", "İrlanda", "İspanya", "İsveç", "İtalya", "Letonya", "Litvanya", "Lüksemburg",
      "Macaristan", "Malta", "Polonya", "Portekiz", "Romanya", "Slovakya", "Slovenya", "Yunanistan"],
    haric: []
  },
  {
    id: "g20", ad: "G20", kurulus: 1999,
    aciklama: "Dünyanın en büyük ekonomilerinin bir araya geldiği forum; Türkiye kurucu üyelerdendir.",
    uyeler: ["Arjantin", "Avustralya", "Brezilya", "Kanada", "Çin", "Fransa", "Almanya", "Hindistan", "Endonezya", "İtalya",
      "Japonya", "Güney Kore", "Meksika", "Rusya", "Suudi Arabistan", "Güney Afrika", "Türkiye", "Birleşik Krallık",
      "Amerika Birleşik Devletleri"],
    haric: ["İspanya"] // üye değil ama her zirveye davet edilen kalıcı konuk
  },
  {
    id: "tdt", ad: "Türk Devletleri Teşkilatı", kurulus: 2009,
    aciklama: "Türk dili konuşan ülkelerin iş birliği örgütü; 2021'e kadar adı Türk Konseyi'ydi.",
    uyeler: ["Türkiye", "Azerbaycan", "Kazakistan", "Kırgızistan", "Özbekistan"],
    haric: ["Macaristan", "Türkmenistan"] // gözlemci üyeler
  },
  {
    id: "bmgk", ad: "BM Güvenlik Konseyi (daimi üyeler)", kurulus: 1945,
    aciklama: "Birleşmiş Milletler'de veto hakkına sahip beş daimi üye.",
    uyeler: ["Amerika Birleşik Devletleri", "Rusya", "Çin", "Birleşik Krallık", "Fransa"],
    haric: []
  },
  {
    id: "arap", ad: "Arap Birliği", kurulus: 1945,
    aciklama: "Arap ülkelerinin bölgesel örgütü; merkezi Kahire'dedir.",
    uyeler: ["Cezayir", "Bahreyn", "Mısır", "Irak", "Ürdün", "Kuveyt", "Lübnan", "Libya", "Moritanya", "Fas", "Umman",
      "Katar", "Suudi Arabistan", "Somali", "Sudan", "Suriye", "Tunus", "Birleşik Arap Emirlikleri", "Yemen"],
    haric: []
  }
];
