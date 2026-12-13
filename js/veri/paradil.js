/* Ülkelerin para birimleri ve resmî dilleri: "Ülke": [para birimi, resmî dil, (isteğe bağlı) öteki resmî diller]
   Öteki resmî diller hiçbir zaman yanlış şık olarak gösterilmez.
   Birden çok resmî dili olan ya da durumu tartışmalı ülkelerde dil null bırakıldı (dil sorusu sorulmaz).
   Batı ve Orta Afrika'daki ortak para "CFA frangı" olarak yazıldı. */
window.VERI = window.VERI || {};

VERI.paraDil = {
  // Avrupa
  "Almanya": ["Euro", "Almanca"], "Fransa": ["Euro", "Fransızca"], "İtalya": ["Euro", "İtalyanca"],
  "İspanya": ["Euro", "İspanyolca"], "Portekiz": ["Euro", "Portekizce"], "Birleşik Krallık": ["Sterlin", "İngilizce"],
  "İrlanda": ["Euro", null], "Hollanda": ["Euro", "Felemenkçe"], "Belçika": ["Euro", null], "Lüksemburg": ["Euro", null],
  "İsviçre": ["Frank", null], "Avusturya": ["Euro", "Almanca"], "Polonya": ["Zloti", "Lehçe"], "Çekya": ["Kron", "Çekçe"],
  "Slovakya": ["Euro", "Slovakça"], "Macaristan": ["Forint", "Macarca"], "Romanya": ["Ley", "Romence"],
  "Bulgaristan": ["Euro", "Bulgarca"], "Yunanistan": ["Euro", "Yunanca"], "Sırbistan": ["Dinar", "Sırpça"],
  "Hırvatistan": ["Euro", "Hırvatça"], "Slovenya": ["Euro", "Slovence"], "Bosna-Hersek": ["Mark", null],
  "Karadağ": ["Euro", "Karadağca"], "Arnavutluk": ["Lek", "Arnavutça"], "Kuzey Makedonya": ["Denar", null],
  "Kosova": ["Euro", null], "Moldova": ["Ley", "Romence"], "Ukrayna": ["Grivna", "Ukraynaca"], "Belarus": ["Ruble", null],
  "Rusya": ["Ruble", "Rusça"], "Litvanya": ["Euro", "Litvanca"], "Letonya": ["Euro", "Letonca"], "Estonya": ["Euro", "Estonca"],
  "Finlandiya": ["Euro", null], "İsveç": ["Kron", "İsveççe"], "Norveç": ["Kron", "Norveççe"], "Danimarka": ["Kron", "Danca"],
  "İzlanda": ["Kron", "İzlandaca"], "Malta": ["Euro", null],
  // Asya
  "Türkiye": ["Lira", "Türkçe"], "Gürcistan": ["Lari", "Gürcüce"], "Ermenistan": ["Dram", "Ermenice"],
  "Azerbaycan": ["Manat", null], "Kazakistan": ["Tenge", null], "Özbekistan": ["Som", "Özbekçe"],
  "Türkmenistan": ["Manat", "Türkmence"], "Kırgızistan": ["Som", null], "Tacikistan": ["Somoni", "Tacikçe"],
  "Afganistan": ["Afgani", null], "Pakistan": ["Rupi", "Urduca", ["İngilizce"]], "Hindistan": ["Rupi", "Hintçe", ["İngilizce"]],
  "Bangladeş": ["Taka", "Bengalce"], "Nepal": ["Rupi", "Nepalce"], "Butan": ["Ngultrum", "Dzongka"],
  "Çin": ["Yuan", "Çince"], "Japonya": ["Yen", "Japonca"], "Güney Kore": ["Won", "Korece"], "Kuzey Kore": ["Won", "Korece"],
  "Moğolistan": ["Tugrik", "Moğolca"], "Vietnam": ["Dong", "Vietnamca"], "Tayland": ["Baht", "Tayca"], "Laos": ["Kip", "Laoca"],
  "Kamboçya": ["Riel", "Kmerce"], "Myanmar": ["Kyat", "Birmanca"], "Malezya": ["Ringgit", "Malayca"],
  "Singapur": ["Dolar", null], "Endonezya": ["Rupiah", "Endonezce"], "Filipinler": ["Peso", null],
  "İran": ["Riyal", "Farsça"], "Irak": ["Dinar", null], "Suriye": ["Lira", "Arapça"], "Lübnan": ["Lira", "Arapça"],
  "Ürdün": ["Dinar", "Arapça"], "Suudi Arabistan": ["Riyal", "Arapça"], "Yemen": ["Riyal", "Arapça"], "Umman": ["Riyal", "Arapça"],
  "Birleşik Arap Emirlikleri": ["Dirhem", "Arapça"], "Katar": ["Riyal", "Arapça"], "Kuveyt": ["Dinar", "Arapça"],
  "Bahreyn": ["Dinar", "Arapça"],
  // Afrika
  "Mısır": ["Pound", "Arapça"], "Libya": ["Dinar", "Arapça"], "Tunus": ["Dinar", "Arapça"], "Cezayir": ["Dinar", null],
  "Fas": ["Dirhem", null], "Sudan": ["Pound", null], "Güney Sudan": ["Pound", "İngilizce"], "Etiyopya": ["Birr", null],
  "Eritre": ["Nakfa", null], "Somali": ["Şilin", null], "Kenya": ["Şilin", null], "Tanzanya": ["Şilin", "Svahili", ["İngilizce"]],
  "Uganda": ["Şilin", null], "Ruanda": ["Frank", null], "Nijerya": ["Naira", "İngilizce"], "Gana": ["Cedi", "İngilizce"],
  "Senegal": ["CFA frangı", "Fransızca"], "Mali": ["CFA frangı", null], "Nijer": ["CFA frangı", null], "Çad": ["CFA frangı", null],
  "Kamerun": ["CFA frangı", null], "Fildişi Sahili": ["CFA frangı", "Fransızca"], "Demokratik Kongo Cumhuriyeti": ["Frank", "Fransızca"],
  "Kongo Cumhuriyeti": ["CFA frangı", "Fransızca"], "Angola": ["Kwanza", "Portekizce"], "Zambiya": ["Kwacha", "İngilizce"],
  "Mozambik": ["Metical", "Portekizce"], "Madagaskar": ["Ariary", null], "Namibya": ["Dolar", "İngilizce"],
  "Botsvana": ["Pula", null], "Güney Afrika": ["Rand", null], "Moritanya": ["Ugiya", "Arapça"], "Burkina Faso": ["CFA frangı", null],
  "Gabon": ["CFA frangı", "Fransızca"], "Malavi": ["Kwacha", null], "Gine": ["Frank", "Fransızca"], "Togo": ["CFA frangı", "Fransızca"],
  // Amerika
  "Amerika Birleşik Devletleri": ["Dolar", "İngilizce"], "Kanada": ["Dolar", null], "Meksika": ["Peso", "İspanyolca"],
  "Küba": ["Peso", "İspanyolca"], "Jamaika": ["Dolar", "İngilizce"], "Haiti": ["Gourde", null], "Dominik Cumhuriyeti": ["Peso", "İspanyolca"],
  "Guatemala": ["Quetzal", "İspanyolca"], "Honduras": ["Lempira", "İspanyolca"], "El Salvador": ["Dolar", "İspanyolca"],
  "Nikaragua": ["Kordoba", "İspanyolca"], "Kosta Rika": ["Kolon", "İspanyolca"], "Panama": ["Balboa", "İspanyolca"],
  "Brezilya": ["Real", "Portekizce"], "Arjantin": ["Peso", "İspanyolca"], "Şili": ["Peso", "İspanyolca"], "Peru": ["Sol", null],
  "Kolombiya": ["Peso", "İspanyolca"], "Venezuela": ["Bolivar", "İspanyolca"], "Ekvador": ["Dolar", "İspanyolca"],
  "Bolivya": ["Boliviano", null], "Paraguay": ["Guarani", null], "Uruguay": ["Peso", "İspanyolca"], "Guyana": ["Dolar", "İngilizce"],
  "Surinam": ["Dolar", "Felemenkçe"],
  // Okyanusya
  "Avustralya": ["Dolar", "İngilizce"], "Yeni Zelanda": ["Dolar", null], "Papua Yeni Gine": ["Kina", null], "Fiji": ["Dolar", null],
  "Solomon Adaları": ["Dolar", "İngilizce"], "Vanuatu": ["Vatu", null], "Samoa": ["Tala", null], "Tonga": ["Paanga", null]
};

/* Para birimleri hakkında kısa notlar (cevaptan sonra gösterilir) */
VERI.paraNotlari = {
  "Euro": "Euro, Avrupa Birliği'nin ortak parasıdır; 2002'de banknot ve madenî para olarak kullanılmaya başlandı.",
  "CFA frangı": "CFA frangı, Batı ve Orta Afrika'da on dört ülkenin ortak kullandığı paradır.",
  "Rupi": "Rupi adı Sanskritçe 'gümüş' anlamındaki 'rupya'dan gelir.",
  "Peso": "Peso İspanyolca 'ağırlık' demektir; eski İspanyol gümüş sikkelerinden gelir.",
  "Dolar": "Dolar adı, eski Bohemya'daki 'thaler' gümüş sikkelerinden gelir.",
  "Riyal": "Riyal adı İspanyol 'real' (kraliyet) sikkesinden gelir.",
  "Dinar": "Dinar adı Roma'nın 'denarius' gümüş sikkesinden gelir.",
  "Kron": "Kron 'taç' demektir; Kuzey Avrupa ülkeleri ve Çekya kullanır.",
  "Lira": "Lira adı Latince 'libra' (bir pound ağırlık) kelimesinden gelir."
};
