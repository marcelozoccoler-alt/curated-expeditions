import { describe, expect, it } from "vitest";
import data from "@/data/hoteisLuxo.json";
import { filterHotels, HOTEL_QUOTE_LINE, HOTEL_REGIONS, HOTEL_TYPES, type LuxuryHotel } from "@/lib/hoteisLuxo";
import { hotelPhotoUrl } from "../../scripts/prerender-hoteis";

const hotels = data as unknown as LuxuryHotel[];
const json = JSON.stringify(hotels);
const count = (r: string) => hotels.filter((h) => h.region === r).length;

describe("Portfólio de hotéis de luxo", () => {
  it("tem 1153 propriedades na distribuição editorial por região", () => {
    expect(hotels).toHaveLength(1153);
    expect(new Set(hotels.map((h) => h.slug)).size).toBe(1153);
    expect(Object.fromEntries(HOTEL_REGIONS.map((r) => [r, count(r)]))).toEqual({
      "Brasil": 68, "Europa": 500, "América do Sul": 84, "Ásia": 132, "África e Ilhas": 150,
      "América do Norte e Central": 110, "Caribe": 12, "Norte da África e Oriente Médio": 96, "Oceania": 1,
    });
  });
  it("nunca mostra preço, plano de pagamento, benefícios, operadora, diretório de origem nem links", () => {
    for (const re of [
      /R\$/, /US\$/, /USD/, /€/, /a partir de/i, /\bdi[áa]rias?\b/i, /sem juros/i, /parcel/i, /\b\d+x (de|sem)\b/,
      /Teresa\s*Perez/i, /upgrade/i, /noite[s]? gr[áa]tis/i, /early check/i, /late check/i, /cr[ée]dito de/i,
      /\bkits?\b/i, /seguro viagem/i, /https?:/i, /www\./i, /surpresa/i,
    ]) expect(json).not.toMatch(re);
  });
  it("toda propriedade tem lugar, propriedade, subtítulo e tipos válidos", () => {
    for (const h of hotels) {
      expect(h.subtitle.length, h.slug).toBeGreaterThan(10);
      expect(h.lugar.length, h.slug).toBeGreaterThan(0);
      expect(h.propriedade.length, h.slug).toBeGreaterThan(0);
      expect(h.types.length, h.slug).toBeGreaterThan(0);
      for (const t of h.types) expect(Object.keys(HOTEL_TYPES), h.slug).toContain(t);
    }
  });
  it("filtra por região, país, cidade e tipo", () => {
    expect(filterHotels(hotels, { regiao: "Brasil" })).toHaveLength(68);
    expect(filterHotels(hotels, { regiao: "Oceania", pais: "Austrália", cidade: "Sydney" })).toHaveLength(1);
    for (const h of filterHotels(hotels, { tipo: "praia" })) expect(h.types).toContain("praia");
  });
  it("inclui Sabora como propriedade única em Grumeti com duas fotos oficiais", () => {
    const sabora = hotels.filter(h => h.slug === "singita-sabora");
    expect(sabora).toHaveLength(1);
    expect([sabora[0].region, sabora[0].country, sabora[0].city]).toEqual(["África e Ilhas", "Tanzânia", "Grumeti"]);
    expect(sabora[0].photos).toHaveLength(2);
  });
  it("inclui Explore uma única vez em Grumeti com duas fotos oficiais", () => {
    const matches = hotels.filter(h => h.slug === "singita-explore");
    expect(matches).toHaveLength(1);
    expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "Tanzânia", "Grumeti"]);
    expect(matches[0].photos).toHaveLength(2);
  });
  it("usa a frase fixa de orçamento no lugar do preço", () => {
    expect(HOTEL_QUOTE_LINE).toBe("Orçamento personalizado, reservas, forma de pagamento e outras informações: consulte nossa equipe.");
  });
  it("inclui os lodges africanos por propriedade sem tratar Grumeti como um hotel", () => {
    const grumeti = filterHotels(hotels, { regiao: "África e Ilhas", pais: "Tanzânia", cidade: "Grumeti" });
    expect(grumeti.map(h => h.slug).sort()).toEqual(["singita-explore", "singita-faru-faru", "singita-sabora", "singita-sasakwa"]);
    expect(hotels.some(h => h.slug === "singita-grumeti")).toBe(false);
    for (const [slug, country, city] of [
      ["andbeyond-bateleur-camp", "Quênia", "Masai Mara"],
      ["andbeyond-sossusvlei-desert-lodge", "Namíbia", "Sossusvlei"],
    ]) {
      const hotel = hotels.find(h => h.slug === slug)!;
      expect([hotel.region, hotel.country, hotel.city]).toEqual(["África e Ilhas", country, city]);
      expect(hotel.photos).toHaveLength(3);
    }
    expect(grumeti.find(h => h.slug === "singita-faru-faru")!.photos.map(p => p.file))
      .toEqual(["singita-faru-faru-2.webp", "singita-faru-faru-3.webp"]);
  });
  it("situa os lodges sul-africanos da Singita na reserva certa", () => {
    for (const [slug, city] of [["singita-lebombo", "Parque Nacional Kruger"], ["singita-sweni", "Parque Nacional Kruger"], ["singita-boulders", "Sabi Sand"]]) {
      const hotel = hotels.find(h => h.slug === slug)!;
      expect([hotel.region, hotel.country, hotel.city]).toEqual(["África e Ilhas", "África do Sul", city]);
      expect(hotel.photos).toHaveLength(3);
    }
  });
  it("inclui Bush Lodge e River Lodge uma única vez em Sabi Sand", () => {
    for (const slug of ["sabi-sabi-bush-lodge", "lion-sands-river-lodge"]) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Sabi Sand"]);
      expect(matches[0].photos).toHaveLength(2);
    }
  });
  it("inclui Narina e Tinga uma única vez no lado Kruger de Lion Sands", () => {
    for (const slug of ["lion-sands-narina-lodge", "lion-sands-tinga-lodge"]) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Parque Nacional Kruger"]);
      expect(matches[0].photos.map(p => p.file)).toEqual([`${slug}-1.webp`, `${slug}-2.webp`]);
    }
    expect(hotels.some(h => h.slug === "lion-sands-hinkwenu-villa")).toBe(false);
  });
  it("conta The Highlands uma única vez em Ngorongoro sem separar as suítes", () => {
    const matches = hotels.filter(h => /highlands/i.test(h.name));
    expect(matches).toHaveLength(1);
    expect([matches[0].slug, matches[0].country, matches[0].city, matches[0].region]).toEqual(["the-highlands-ngorongoro", "Tanzânia", "Ngorongoro", "África e Ilhas"]);
    expect(matches[0].photos.map(p => p.file)).toEqual(["the-highlands-ngorongoro-1.webp", "the-highlands-ngorongoro-2.webp"]);
    expect(filterHotels(hotels, { pais: "Tanzânia", cidade: "Ngorongoro" }).map(h => h.slug)).toContain("the-highlands-ngorongoro");
  });
  it("conta Molori uma única vez em Madikwe, sem separar suítes e villas", () => {
    const matches = hotels.filter(h => /molori/i.test(h.name));
    expect(matches).toHaveLength(1);
    expect(matches[0].slug).toBe("molori-safari-lodge");
    expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Madikwe"]);
    expect(matches[0].photos.map(p => p.file)).toEqual(["molori-safari-lodge-1.webp", "molori-safari-lodge-2.webp"]);
    expect(filterHotels(hotels, { cidade: "Madikwe" }).map(h => h.slug).sort()).toEqual(["jamala-madikwe", "lelapa-lodge", "madikwe-hills", "molori-safari-lodge"]);
  });
  it("conta Lelapa uma vez em Madikwe, sem dividir as categorias de suítes", () => {
    const matches = hotels.filter(h => h.slug === "lelapa-lodge");
    expect(matches).toHaveLength(1);
    expect(matches[0].name).toBe("Lelapa Camp — Madikwe Safari Lodge");
    expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Madikwe"]);
    expect(matches[0].photos.map(p => p.file)).toEqual(["lelapa-lodge-1.webp", "lelapa-lodge-2.webp"]);
    expect(hotels.filter(h => /lelapa/i.test(h.name))).toHaveLength(1);
  });
  it("acrescenta as dez propriedades do lote africano uma única vez, no país e na região corretos", () => {
    for (const [slug, country, city] of [
      ["royal-malewane", "África do Sul", "Grande Kruger"], ["cheetah-plains", "África do Sul", "Sabi Sand"],
      ["la-residence-franschhoek", "África do Sul", "Franschhoek"], ["babylonstoren", "África do Sul", "Cape Winelands"],
      ["ellerman-house", "África do Sul", "Cidade do Cabo"], ["tswalu-motse", "África do Sul", "Kalahari"],
      ["tswalu-loapi", "África do Sul", "Kalahari"], ["angama-mara", "Quênia", "Masai Mara"],
      ["angama-amboseli", "Quênia", "Amboseli"], ["bisate-lodge", "Ruanda", "Parque Nacional dos Vulcões"],
    ]) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].city], slug).toEqual(["África e Ilhas", country, city]);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
      expect(matches[0].photos, slug).toHaveLength(2);
    }
    expect(hotels.filter(h => /tswalu/i.test(h.name))).toHaveLength(3);
  });
  it("completa a etapa da África com cada propriedade contada uma vez no seu país", () => {
    const paises = Object.fromEntries([...new Set(hotels.filter(h => h.region === "África e Ilhas").map(h => h.country))]
      .map(c => [c, filterHotels(hotels, { regiao: "África e Ilhas", pais: c }).length]));
    expect(paises).toEqual({
      "Botsuana": 21,
      "Ilhas Maurício": 7,
      "Madagascar": 3,
      "Moçambique": 4,
      "Namíbia": 5,
      "Quênia": 13,
      "Ruanda": 5,
      "Seychelles": 10,
      "São Tomé e Príncipe": 1,
      "Tanzânia": 19,
      "Uganda": 1,
      "Zimbábue": 6,
      "Zâmbia": 5,
      "África do Sul": 50,
    });
    for (const h of hotels) for (const p of h.photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    // Sem foto oficial acessível, a ficha fica sem foto em vez de usar imagem de outro lugar.
    for (const slug of ["four-seasons-mauritius-anahita", "four-seasons-desroches-island"])
      expect(hotels.find(h => h.slug === slug)!.photos).toEqual([]);
    expect(hotels.find(h => h.slug === "nyungwe-tea-forest-resort")!.notice).toContain("One&Only Nyungwe House");
  });
  it("acrescenta nove hotéis europeus novos, com país e fotos corretos", () => {
    const lote = [
      ["villa-deste", "Itália"], ["hotel-santa-caterina", "Itália"], ["hotel-il-pellicano", "Itália"],
      ["le-burgundy-paris", "França"],
      ["marbella-club", "Espanha"], ["finca-cortesin", "Espanha"], ["vila-joya", "Portugal"],
      ["gstaad-palace", "Suíça"], ["amanzoe", "Grécia"],
    ] as const;
    for (const [slug, country] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country], slug).toEqual(["Europa", country]);
      expect(matches[0].photos, slug).toHaveLength(2);
      for (const photo of matches[0].photos) expect(hotelPhotoUrl(photo.file), photo.file).toBeTruthy();
    }
    expect(hotels.filter(h => h.name === "La Réserve Paris")).toHaveLength(1);
    expect(hotels.filter(h => h.name === "La Residencia, A Belmond Hotel")).toHaveLength(1);
  });
  it("acrescenta onze hotéis europeus novos, com país e duas fotos oficiais", () => {
    const lote = [
      ["villa-la-massa", "Itália"],
      ["castello-di-reschio", "Itália"],
      ["sao-lourenco-do-barrocal", "Portugal"],
      ["kalesma-mykonos", "Grécia"],
      ["burgenstock-hotel-alpine-spa", "Suíça"],
      ["chateau-de-la-chevre-dor", "França"],
      ["domaine-les-crayeres", "França"],
      ["argos-in-cappadocia", "Turquia"],
      ["gleneagles", "Reino Unido"],
      ["nimb-hotel", "Dinamarca"],
      ["villa-dubrovnik", "Croácia"],
    ] as const;
    for (const [slug, country] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country], slug).toEqual(["Europa", country]);
      expect(matches[0].photos, slug).toHaveLength(2);
      for (const photo of matches[0].photos) expect(hotelPhotoUrl(photo.file), photo.file).toBeTruthy();
    }
  });
  it("não cadastra o mesmo hotel duas vezes com e sem o nome da rede", () => {
    const norm = (s: string) => s.normalize("NFD").replace(/[^a-zA-Z0-9]+/g, " ").toLowerCase().trim();
    const repeated: string[] = [];
    for (const a of hotels) for (const b of hotels)
      if (a !== b && a.country === b.country && ` ${norm(a.name)} `.includes(` ${norm(b.name)} `)) repeated.push(`${a.name} | ${b.name}`);
    // Mahé e Desroches são hotéis distintos; Casadelmar e La Plage Casadelmar também, em praias diferentes de Porto-Vecchio.
    expect(repeated).toEqual(["Four Seasons Resort Seychelles at Desroches Island | Four Seasons Resort Seychelles", "La Plage Casadelmar | Casadelmar"]);
    expect(hotels.filter(h => /messardi/i.test(h.slug)).map(h => h.slug)).toEqual(["airelles-saint-tropez-chateau-de-la-messardiere"]);
  });
  it("acrescenta o lote europeu 20 uma única vez, com nome vigente e duas fotos oficiais", () => {
    const lote = [
      ["le-sirenuse", "Itália", "Le Sirenuse"],
      ["palazzo-avino", "Itália", "Palazzo Avino"],
      ["monastero-santa-rosa", "Itália", "Monastero Santa Rosa Hotel & Spa"],
      ["jk-place-capri", "Itália", "J.K. Place Capri"],
      ["splendido-portofino", "Itália", "Splendido, A Belmond Hotel, Portofino"],
      ["villa-san-michele-florence", "Itália", "Villa San Michele, A Belmond Hotel"],
      ["castello-di-casole", "Itália", "Castello di Casole, A Belmond Hotel"],
      ["il-borro", "Itália", "Il Borro"],
      ["l-andana", "Itália", "L’Andana"],
      ["royal-riviera", "França", "Royal-Riviera"],
      ["les-sources-de-caudalie", "França", "Les Sources de Caudalie"],
      ["hotel-byblos-saint-tropez", "França", "Hôtel Byblos Saint-Tropez"],
      ["casadelmar", "França", "Casadelmar"],
      ["les-fermes-de-marie", "França", "Les Fermes de Marie"],
      ["le-grand-mazarin", "França", "Le Grand Mazarin"],
      ["puente-romano-marbella", "Espanha", "Puente Romano Marbella"],
      ["mas-de-torrent", "Espanha", "Mas de Torrent"],
      ["hotel-orfila", "Espanha", "Hotel Orfila"],
      ["vila-vita-parc", "Portugal", "Vila Vita Parc"],
      ["reids-palace-madeira", "Portugal", "Reid’s Palace, A Belmond Hotel, Madeira"],
      ["valverde-lisboa", "Portugal", "Valverde Lisboa"],
      ["herdade-da-malhadinha-nova", "Portugal", "Herdade da Malhadinha Nova"],
      ["les-trois-rois", "Suíça", "Grand Hotel Les Trois Rois"],
      ["the-alpina-gstaad", "Suíça", "The Alpina Gstaad"],
      ["grace-hotel-santorini", "Grécia", "Grace Hotel, Auberge Collection"],
      ["grand-hotel-stockholm", "Suécia", "Grand Hôtel"],
      ["hotel-dangleterre-copenhague", "Dinamarca", "Hotel d’Angleterre"],
      ["the-merrion-dublin", "Irlanda", "The Merrion Hotel"],
      ["hotel-sacher-salzburg", "Áustria", "Hotel Sacher Salzburg"],
      ["hotel-adlon-kempinski-berlin", "Alemanha", "Hotel Adlon Kempinski Berlin"],
      ["the-dylan-amsterdam", "Holanda", "The Dylan Amsterdam"],
    ] as const;
    for (const [slug, country, name] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].name], slug).toEqual(["Europa", country, name]);
      expect(matches[0].photos, slug).toHaveLength(2);
      for (const photo of matches[0].photos) expect(hotelPhotoUrl(photo.file), photo.file).toBeTruthy();
    }
  });
  it("acrescenta o lote europeu 21 uma única vez, com nome vigente e duas fotos oficiais", () => {
    const lote = [
      ["masseria-san-domenico", "Itália", "Masseria San Domenico"],
      ["casa-angelina", "Itália", "Casa Angelina"],
      ["hotel-caesar-augustus", "Itália", "Hotel Caesar Augustus"],
      ["villa-spalletti-trivelli", "Itália", "Villa Spalletti Trivelli"],
      ["l-albereta", "Itália", "L’Albereta"],
      ["villa-cora", "Itália", "Villa Cora"],
      ["nolinski-paris", "França", "Nolinski Paris"],
      ["airelles-val-disere", "França", "Airelles Val d’Isère"],
      ["pan-dei-palais", "França", "Pan Deï Palais"],
      ["hotel-belles-rives", "França", "Hôtel Belles Rives"],
      ["la-ferme-saint-simeon", "França", "La Ferme Saint Siméon"],
      ["les-hauts-de-loire", "França", "Les Hauts de Loire"],
      ["urso-hotel-spa", "Espanha", "URSO Hotel & Spa"],
      ["areias-do-seixo", "Portugal", "Areias do Seixo"],
      ["beau-rivage-geneve", "Suíça", "Beau-Rivage Genève"],
      ["riffelalp-resort", "Suíça", "Riffelalp Resort 2222m"],
      ["inverlochy-castle", "Reino Unido", "Inverlochy Castle Hotel"],
      ["porto-zante", "Grécia", "Porto Zante Villas & Spa"],
      ["belvedere-hotel-mykonos", "Grécia", "Belvedere Hotel"],
      ["esplanade-zagreb", "Croácia", "Esplanade Zagreb Hotel"],
    ] as const;
    for (const [slug, country, name] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].name], slug).toEqual(["Europa", country, name]);
      expect(matches[0].photos, slug).toHaveLength(2);
      for (const photo of matches[0].photos) expect(hotelPhotoUrl(photo.file), photo.file).toBeTruthy();
    }
  });
  it("acrescenta o lote europeu 22 uma única vez, com nome vigente e duas fotos oficiais", () => {
    const lote = [
      ["principe-di-savoia", "Itália", "Hotel Principe di Savoia"],
      ["como-castello-del-nero", "Itália", "COMO Castello Del Nero"],
      ["anantara-convento-di-amalfi", "Itália", "Anantara Convento di Amalfi Grand Hotel"],
      ["brunelleschi-hotel", "Itália", "Brunelleschi Hotel"],
      ["palazzo-ripetta", "Itália", "Palazzo Ripetta"],
      ["aman-le-melezin", "França", "Aman Le Mélézin"],
      ["chateau-la-cheneviere", "França", "Château La Chenevière"],
      ["le-royal-monceau", "França", "Le Royal Monceau – Raffles Paris"],
      ["a-quinta-da-auga", "Espanha", "A Quinta da Auga Hotel Spa Relais & Châteaux"],
      ["almanac-barcelona", "Espanha", "Almanac Barcelona"],
      ["quinta-do-paral", "Portugal", "Quinta do Paral"],
      ["palacio-ludovice", "Portugal", "Palácio Ludovice Wine Experience Hotel"],
      ["land-vineyards", "Portugal", "L’AND Vineyards"],
      ["viceroy-ombria", "Portugal", "Viceroy at Ombria Algarve"],
      ["cervo-mountain-resort", "Suíça", "CERVO Mountain Resort"],
      ["the-chedi-andermatt", "Suíça", "The Chedi Andermatt"],
      ["le-grand-bellevue", "Suíça", "Le Grand Bellevue"],
      ["the-dolli", "Grécia", "The Dolli at Acropolis"],
      ["das-stue", "Alemanha", "Das Stue"],
      ["amanruya", "Turquia", "Amanruya"],
      ["ariana-lodge", "Turquia", "Ariana Sustainable Luxury Lodge"],
      ["shangri-la-bosphorus", "Turquia", "Shangri-La Bosphorus, Istanbul"],
      ["cavo-tagoo-mykonos", "Grécia", "Cavo Tagoo Mykonos"],
      ["7pines-sardinia", "Itália", "7Pines Resort Sardinia"],
      ["le-kaila", "França", "Le Kaïla"],
      ["lesante-blu", "Grécia", "Lesante Blu Exclusive Beach Resort"],
      ["naxian-collection", "Grécia", "Naxian Collection"],
      ["andronis-minois", "Grécia", "Andronis Minois"],
      ["le-k2-palace", "França", "Le K2 Palace"],
      ["mykonos-grand", "Grécia", "Mykonos Grand Hotel & Resort"],
    ] as const;
    for (const [slug, country, name] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].name], slug).toEqual(["Europa", country, name]);
      expect(matches[0].photos, slug).toHaveLength(2);
      for (const photo of matches[0].photos) expect(hotelPhotoUrl(photo.file), photo.file).toBeTruthy();
    }
  });
  it("inclui o lote europeu 23 uma única vez com os nomes vigentes e fotos disponíveis", () => {
    const lote = [["rosewood-london", "Rosewood London", "Reino Unido", 2], ["hotel-cafe-royal", "Hotel Café Royal", "Reino Unido", 2], ["the-marylebone", "The Marylebone", "Reino Unido", 2], ["the-balmoral", "The Balmoral", "Reino Unido", 0], ["coworth-park", "Coworth Park", "Reino Unido", 2], ["hotel-continental-oslo", "Hotel Continental", "Noruega", 2], ["hotel-ranga", "Hotel Rangá", "Islândia", 2], ["hotel-borg", "Hotel Borg", "Islândia", 2], ["old-course-hotel", "Old Course Hotel", "Reino Unido", 2], ["taj-51-buckingham-gate", "Taj 51 Buckingham Gate Suites & Residences, London", "Reino Unido", 1]] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
    expect(hotels.find(h => h.slug === "coworth-park")!.notice).toContain("15 de março de 2027");
    expect(hotels.find(h => h.slug === "hotel-continental-oslo")!.notice).toContain("4 de janeiro");
  });
  it("inclui o lote europeu 24 sem duplicatas, com nome vigente e fotos oficiais disponíveis", () => {
    const lote = [["guarda-golf", "Guarda Golf Hotel & Residences", "Suíça", 2], ["nira-alpina", "Nira Alpina", "Suíça", 2], ["giardino-mountain", "Giardino Mountain", "Suíça", 2], ["crans-ambassador", "Crans Ambassador", "Suíça", 0], ["mandarin-oriental-palace-luzern", "Mandarin Oriental Palace, Luzern", "Suíça", 2], ["ritz-carlton-vienna", "The Ritz-Carlton, Vienna", "Áustria", 2], ["hotel-imperial-vienna", "Hotel Imperial, a Luxury Collection Hotel, Vienna", "Áustria", 2], ["kempinski-berchtesgaden", "Kempinski Hotel Berchtesgaden", "Alemanha", 2], ["park-hyatt-zurich", "Park Hyatt Zurich", "Suíça", 2], ["w-verbier", "W Verbier", "Suíça", 2]] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
    expect(hotels.find(h => h.slug === "hotel-imperial-vienna")!.notice).toContain("5 de fevereiro de 2027");
    expect(hotels.find(h => h.slug === "nira-alpina")!.notice).toContain("25 de junho");
  });
  it("inclui o lote europeu 25 sem duplicatas, com nome vigente e fotos oficiais disponíveis", () => {
    const lote = [
      ["the-retreat-blue-lagoon", "The Retreat at Blue Lagoon Iceland", "Islândia", 2],
      ["the-principal-madrid", "The Principal Madrid", "Espanha", 2],
      ["hotel-colon-gran-melia", "Hotel Colón Gran Meliá", "Espanha", 2],
      ["el-palace-barcelona", "El Palace Barcelona", "Espanha", 2],
      ["hotel-arts-barcelona", "Hotel Arts Barcelona", "Espanha", 2],
      ["hotel-unico-madrid", "Hotel Único Madrid", "Espanha", 2],
      ["son-vell-menorca", "Son Vell, Vestige Collection", "Espanha", 2],
      ["aguas-de-ibiza", "Aguas de Ibiza Grand Luxe Hotel", "Espanha", 2],
      ["sha-spain", "SHA Spain", "Espanha", 2],
      ["anantara-villa-padierna", "Anantara Villa Padierna Palace Benahavís Marbella Resort", "Espanha", 2],
      ["galleria-vik-milano", "Galleria Vik Milano – Townhouse Galleria", "Itália", 2],
      ["palazzo-parigi", "Palazzo Parigi Hotel & Grand Spa", "Itália", 2],
      ["hotel-vilon", "Hotel Vilòn", "Itália", 2],
      ["la-perla-corvara", "La Perla Corvara", "Itália", 2],
      ["collegio-alla-querce", "Collegio alla Querce, Auberge Collection", "Itália", 2],
      ["palazzo-seneca", "Palazzo Seneca", "Itália", 2],
      ["grand-hotel-miramare", "Grand Hotel Miramare", "Itália", 2],
      ["ca-sagredo", "Ca’ Sagredo Hotel", "Itália", 2],
      ["grand-hotel-excelsior-vittoria", "Grand Hotel Excelsior Vittoria", "Itália", 2],
      ["jk-place-roma", "J.K. Place Roma", "Itália", 1],
      ["grand-hotel-quisisana", "Grand Hotel Quisisana", "Itália", 2],
      ["castel-monastero", "Castel Monastero", "Itália", 2],
      ["fonteverde", "Fonteverde", "Itália", 2],
      ["la-fiermontina", "La Fiermontina Luxury Home", "Itália", 2],
      ["shangri-la-paris", "Shangri-La Paris", "França", 2],
      ["les-sources-de-cheverny", "Les Sources de Cheverny", "França", 2],
      ["cap-d-antibes-beach-hotel", "Cap d’Antibes Beach Hotel", "França", 2],
      ["fouquets-paris", "Fouquet’s Paris", "França", 2],
      ["le-coucou", "Le Coucou Méribel", "França", 2],
      ["hameau-albert-1er", "Hameau Albert 1er", "França", 1],
      ["les-barmes-de-l-ours", "Les Barmes de l’Ours", "França", 2],
      ["le-strato", "Le Strato", "França", 2],
      ["le-k2-chogori", "Le K2 Chogori", "França", 2],
      ["bill-and-coo", "Bill & Coo Mykonos", "Grécia", 2],
      ["mandarin-oriental-costa-navarino", "Mandarin Oriental, Costa Navarino", "Grécia", 2],
      ["amirandes", "Amirandes", "Grécia", 2],
      ["parilio", "Parīlio", "Grécia", 2],
      ["six-senses-kaplankaya", "Six Senses Kaplankaya", "Turquia", 2],
      ["ciragan-palace", "Çırağan Palace Kempinski Istanbul", "Turquia", 2],
      ["carlton-hotel-st-moritz", "Carlton Hotel St. Moritz", "Suíça", 1],
      ["the-park-gstaad", "The Park Gstaad, A Four Seasons Hotel", "Suíça", 1],
      ["six-senses-crans-montana", "Six Senses Crans-Montana", "Suíça", 2],
      ["grand-hotel-des-bains-kempinski", "Grand Hotel des Bains Kempinski St. Moritz", "Suíça", 2],
      ["grand-resort-bad-ragaz", "Grand Resort Bad Ragaz", "Suíça", 1],
      ["bela-vista-hotel-spa", "Bela Vista Hotel & Spa", "Portugal", 2],
      ["the-vintage-house", "The Vintage House Hotel", "Portugal", 2],
      ["monverde", "Monverde Wine Experience Hotel", "Portugal", 2],
      ["hotel-metropole-monte-carlo", "Hotel Metropole Monte-Carlo", "Mônaco", 2],
      ["oneonly-portonovi", "One&Only Portonovi", "Montenegro", 2],
      ["anantara-krasnapolsky", "Anantara Grand Hotel Krasnapolsky Amsterdam", "Holanda", 2],
      ["sofitel-legend-the-grand", "Sofitel Legend The Grand Amsterdam", "Holanda", 2],
    ] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
    expect(hotels.find(h => h.slug === "les-sources-de-cheverny")!.notice).toContain("4 de fevereiro");
    expect(hotels.find(h => h.slug === "hotel-arts-barcelona")!.notice).toContain("maio de 2027");
  });
  it("inclui o lote europeu 26 sem duplicatas, com nome vigente e fotos oficiais disponíveis", () => {
    const lote = [
      ["silica-hotel", "Silica Hotel", "Islândia", 2],
      ["canopy-reykjavik", "Canopy by Hilton Reykjavik City Centre", "Islândia", 2],
      ["deplar-farm", "Eleven Deplar Farm", "Islândia", 2],
      ["villa-agrippina", "Villa Agrippina Gran Meliá", "Itália", 2],
      ["don-serafino", "Locanda Don Serafino", "Itália", 2],
      ["le-fontanelle", "Hotel Le Fontanelle", "Itália", 2],
      ["palazzo-margherita", "Palazzo Margherita", "Itália", 2],
      ["first-dolce", "The First Dolce", "Itália", 2],
      ["st-regis-rome", "The St. Regis Rome", "Itália", 2],
      ["ancora-cortina", "Ancora Cortina", "Itália", 2],
      ["hotel-d-inghilterra", "Hotel d’Inghilterra", "Itália", 2],
      ["rosapetra", "Rosapetra Spa Resort", "Itália", 1],
      ["excelsior-florence", "The Excelsior, a Luxury Collection Hotel, Florence", "Itália", 2],
      ["relais-roncolo", "Relais Roncolo 1888", "Itália", 2],
      ["cala-del-porto", "Cala del Porto Resort", "Itália", 2],
      ["cervo-costa-smeralda", "Cervo Hotel, Costa Smeralda Resort", "Itália", 2],
      ["hotel-spinale", "Hotel Spinale", "Itália", 2],
      ["chalet-del-sogno", "Chalet del Sogno", "Itália", 2],
      ["le-massif", "Pestana Le Massif Courmayeur", "Itália", 2],
      ["terre-blanche", "Terre Blanche", "França", 2],
      ["le-pigonnet", "Hôtel Le Pigonnet", "França", 1],
      ["le-prieure", "Le Prieuré-Baumanière", "França", 2],
      ["la-tortiniere", "Domaine de la Tortinière", "França", 2],
      ["fitz-roy", "Le Fitz Roy", "França", 2],
      ["louise-de-la-valliere", "Château Louise de La Vallière", "França", 2],
      ["la-chaudanne", "Hôtel La Chaudanne", "França", 2],
      ["fouquets-courchevel", "Fouquet’s Courchevel", "França", 2],
      ["rosewood-courchevel", "Rosewood Courchevel", "França", 2],
      ["sax-paris", "Hôtel SAX Paris", "França", 2],
      ["m-de-megeve", "Le M de Megève", "França", 2],
      ["royal-deauville", "Le Royal Deauville", "França", 2],
      ["artigny", "Château d’Artigny", "França", 2],
      ["beauvois", "Château de Beauvois", "França", 2],
      ["la-mourra", "La Mourra", "França", 2],
      ["noirieux", "Château de Noirieux", "França", 2],
      ["esprit-saint-germain", "Hôtel Esprit Saint Germain", "França", 2],
      ["le-lana", "Le Lana", "França", 2],
      ["la-sivoliere", "Sivolière Hôtel & Résidence", "França", 2],
      ["alpaga", "L’Alpaga", "França", 2],
      ["altapura", "Altapura", "França", 2],
      ["mont-blanc-chamonix", "Hôtel Mont-Blanc Chamonix", "França", 2],
      ["annapurna", "Hôtel Annapurna", "França", 2],
      ["epi-baie-de-pampelonne", "Épi Baie de Pampelonne", "França", 2],
      ["monte-carlo-beach", "Monte-Carlo Beach", "França", 2],
      ["vedema", "Vedema, a Luxury Collection Resort, Santorini", "Grécia", 2],
      ["mystique", "Mystique, a Luxury Collection Hotel, Santorini", "Grécia", 2],
      ["nous-santorini", "NOŪS Santorini", "Grécia", 2],
      ["erema", "Eréma", "Grécia", 2],
      ["mykonos-blu", "Mykonos Blu", "Grécia", 1],
      ["myconian-korali", "Myconian Korali", "Grécia", 2],
      ["lesante-classic", "Lesante Classic Luxury Hotel & Spa", "Grécia", 2],
      ["milos-breeze", "Milos Breeze Boutique Hotel", "Grécia", 2],
      ["casa-delfino", "Casa Delfino Boutique Hotel", "Grécia", 2],
      ["liostasi", "Liostasi Hotel & Suites", "Grécia", 2],
      ["andronis-arcadia", "Andronis Arcadia", "Grécia", 2],
      ["st-george-lycabettus", "St. George Lycabettus Lifestyle Hotel", "Grécia", 2],
      ["st-regis-istanbul", "The St. Regis Istanbul", "Turquia", 2],
      ["park-hyatt-istanbul", "Park Hyatt Istanbul – Maçka Palas", "Turquia", 2],
      ["madrid-edition", "The Madrid EDITION", "Espanha", 2],
      ["barcelona-edition", "The Barcelona EDITION", "Espanha", 2],
      ["hospes-baeza", "Hospes Las Casas del Rey de Baeza", "Espanha", 2],
      ["mardavall", "The St. Regis Mardavall Mallorca Resort", "Espanha", 2],
      ["nomade-madrid", "Nômade Temple Madrid", "Espanha", 2],
      ["me-ibiza", "ME Ibiza", "Espanha", 2],
      ["marques-de-riscal", "Hotel Marqués de Riscal, a Luxury Collection Hotel, Elciego", "Espanha", 2],
      ["sublime-lisboa", "Sublime Lisboa", "Portugal", 2],
      ["martinhal-chiado", "Martinhal Chiado", "Portugal", 2],
      ["flor-da-rosa", "Pousada Mosteiro Crato", "Portugal", 2],
      ["tivoli-marina-vilamoura", "Tivoli Marina Vilamoura Algarve Resort", "Portugal", 2],
      ["tivoli-carvoeiro", "Tivoli Carvoeiro Algarve Resort", "Portugal", 2],
      ["altis-belem", "Altis Belém Hotel & Spa", "Portugal", 2],
      ["altis-avenida", "Altis Avenida Hotel", "Portugal", 2],
      ["experimental-porto", "Experimental Porto", "Portugal", 2],
      ["farol-hotel", "Farol Hotel", "Portugal", 2],
      ["frankfurter-hof", "Steigenberger Icon Frankfurter Hof", "Alemanha", 1],
      ["schweizerhof-grindelwald", "Romantik Hotel Schweizerhof Grindelwald", "Suíça", 2],
      ["fouquets-gstaad", "Fouquet’s Gstaad", "Suíça", 2],
      ["waldorf-amsterdam", "Waldorf Astoria Amsterdam", "Holanda", 2],
      ["le-manoir-aux-quat-saisons", "Le Manoir aux Quat’Saisons", "Reino Unido", 2],
      ["scotsman", "The Scotsman Hotel", "Reino Unido", 2],
      ["the-college-green-hotel-dublin", "The College Green Hotel Dublin, Autograph Collection", "Irlanda", 2],
      ["adriana-hvar", "Adriana Hvar Spa Hotel", "Croácia", 2],
      ["le-meridien-lav", "Le Méridien Lav, Split", "Croácia", 2],
      ["goldener-hirsch", "Hotel Goldener Hirsch, a Luxury Collection Hotel, Salzburg", "Áustria", 2],
      ["augustine-hotel-praga", "Augustine Hotel", "Tchéquia", 2],
    ] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
    expect(hotels.find(h => h.slug === "le-manoir-aux-quat-saisons")!.notice).toContain("2027");
    expect(hotels.find(h => h.slug === "terre-blanche")!.notice).toContain("25 de março");
  });
  it("inclui casas e villas de uso exclusivo, aprovadas por Marcelo, identificadas como tal", () => {
    const lote = [
      ["le-sarto", "Le Sarto", "França", 2],
      ["zannier-le-chalet", "Zannier Le Chalet", "França", 2],
      ["rocco-forte-private-villas", "Rocco Forte Private Villas", "Itália", 0],
      ["ultima-megeve", "Ultima Megève", "França", 2],
      ["ultima-crans-montana", "Ultima Crans-Montana", "Suíça", 2],
      ["ultima-quai-wilson-geneva", "Ultima Quai Wilson Geneva", "Suíça", 2],
      ["ultima-grand-villa-geneva", "Ultima Grand Villa Geneva", "Suíça", 2],
      ["le-grand-jardin-cannes-by-ultima-collection", "Le Grand Jardin Cannes by Ultima Collection", "França", 2],
      ["ultima-hotel-courchevel", "Ultima Hotel Courchevel", "França", 2],
    ] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      expect(JSON.stringify(matches[0].propriedade), slug).toMatch(/por inteiro|propriedade inteira|em conjunto|propriedade completa/);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
  });
  it("inclui os hotéis, casas e villas da etapa 28 na Europa, com nome vigente e sem duplicatas", () => {
    const lote = [
      ["ritz-carlton-istanbul", "The Ritz-Carlton, Istanbul", "Turquia", 2],
      ["four-seasons-sultanahmet", "Four Seasons Hotel Istanbul at Sultanahmet", "Turquia", 0],
      ["macakizi", "Maçakızı Hotel", "Turquia", 2],
      ["museum-hotel", "Museum Hotel", "Turquia", 2],
      ["anantara-new-york-palace-budapest", "Anantara New York Palace Budapest Hotel", "Hungria", 2],
      ["anantara-palais-hansen-vienna", "Anantara Palais Hansen Vienna Hotel", "Áustria", 2],
      ["the-florentin", "The Florentin", "Alemanha", 2],
      ["grand-hyatt-berlin", "Grand Hyatt Berlin", "Alemanha", 2],
      ["vier-jahreszeiten", "Hotel Vier Jahreszeiten Kempinski Munich", "Alemanha", 2],
      ["aman-sveti-stefan", "Aman Sveti Stefan", "Montenegro", 2],
      ["vestibul-palace", "Hotel Vestibul Palace", "Croácia", 2],
      ["bellevue-dubrovnik", "Hotel Bellevue Dubrovnik", "Croácia", 0],
      ["excelsior-dubrovnik", "Hotel Excelsior Dubrovnik", "Croácia", 0],
      ["konsulat", "Reykjavik Konsulat Hotel, Curio Collection by Hilton", "Islândia", 2],
      ["rocpool-reserve", "Rocpool Reserve", "Reino Unido", 2],
      ["hotel-du-vin-edinburgh", "Hotel du Vin Edinburgh", "Reino Unido", 2],
      ["six-senses-london", "Six Senses London", "Reino Unido", 2],
      ["the-london-edition", "The London EDITION", "Reino Unido", 2],
      ["four-seasons-hampshire", "Four Seasons Hotel Hampshire", "Reino Unido", 0],
      ["hotel-angleterre-residence", "Hôtel Angleterre", "Suíça", 2],
      ["six-senses-residences-courchevel", "Six Senses Residences Courchevel", "França", 2],
      ["le-chabichou", "Le Chabichou", "França", 0],
      ["suites-potiniere", "Les Suites de la Potinière", "França", 2],
      ["koh-i-nor", "Koh-I Nor", "França", 0],
      ["grand-hotel-des-alpes", "Grand Hôtel des Alpes", "França", 2],
      ["fleur-de-loire", "Fleur de Loire", "França", 0],
      ["intercontinental-bordeaux", "InterContinental Bordeaux – Le Grand Hotel", "França", 2],
      ["sofitel-paris-le-faubourg", "Sofitel Paris Le Faubourg", "França", 2],
      ["la-plage-casadelmar", "La Plage Casadelmar", "França", 2],
      ["intercontinental-barcelona", "InterContinental Barcelona", "Espanha", 2],
      ["el-palauet", "El Palauet", "Espanha", 0],
      ["nomade-ibiza", "Nômade Temple Ibiza", "Espanha", 2],
      ["quinta-da-pacheca", "Quinta da Pacheca – The Wine House Hotel", "Portugal", 2],
      ["as-janelas-verdes", "Heritage As Janelas Verdes Inn", "Portugal", 2],
      ["seteais", "Valverde Sintra Palácio de Seteais", "Portugal", 2],
      ["intercontinental-porto", "InterContinental Porto – Palácio das Cardosas", "Portugal", 2],
      ["palacio-estoril", "Palácio Estoril Hotel", "Portugal", 0],
      ["hyatt-ziva-madeira", "Hyatt Ziva Madeira", "Portugal", 2],
      ["canaves-ena", "Canaves Ena", "Grécia", 2],
      ["myconian-villa-collection", "Myconian Villa Collection", "Grécia", 2],
      ["myconian-ambassador", "Ambassador Mykonos", "Grécia", 2],
      ["new-hotel", "NEW Hotel", "Grécia", 2],
      ["grand-hotel-continental-siena", "Grand Hotel Continental Siena – Starhotels Collezione", "Itália", 2],
      ["helvetia-bristol", "Helvetia & Bristol Firenze – Starhotels Collezione", "Itália", 2],
      ["borgo-pignano", "Borgo Pignano Volterra", "Itália", 2],
      ["borgo-pignano-florence", "Borgo Pignano Florence", "Itália", 2],
      ["grand-hotel-portovenere", "Grand Hotel Portovenere", "Itália", 2],
      ["lefay-lago-di-garda", "Lefay Lago di Garda", "Itália", 2],
      ["due-torri", "Due Torri Hotel", "Itália", 2],
      ["majestic-bologna", "Grand Hotel Majestic “già Baglioni”", "Itália", 2],
      ["palazzina-grassi", "Palazzina Grassi", "Itália", 2],
      ["baglioni-luna", "Baglioni Hotel Luna", "Itália", 2],
      ["danieli", "Danieli, Venezia, A Four Seasons Hotel", "Itália", 0],
      ["baglioni-regina", "Baglioni Hotel Regina", "Itália", 2],
      ["intercontinental-rome", "InterContinental Rome Ambasciatori Palace", "Itália", 2],
      ["palazzo-manfredi", "Palazzo Manfredi", "Itália", 0],
      ["portrait-roma", "Portrait Roma", "Itália", 0],
      ["punta-tragara", "Punta Tragara", "Itália", 0],
      ["masseria-muzza", "Baglioni Masseria Muzza", "Itália", 2],
      ["palazzo-bozzi-corso", "La Fiermontina Palazzo Bozzi Corso", "Itália", 2],
      ["baglioni-sardinia", "Baglioni Resort Sardinia", "Itália", 2],
      ["forte-village", "Forte Village Resort", "Itália", 0],
    ] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      expect(hotels.filter(h => h.name === name), name).toHaveLength(1);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
  });
  it("inclui os 49 brasileiros pedidos e os sete russos aprovados sem duplicatas", () => {
    const lote = [
      ["anavilhanas-jungle-lodge", "Anavilhanas Jungle Lodge", "Brasil", 2],
      ["b-hotel-brasilia", "B Hotel Brasília", "Brasil", 2],
      ["barracuda-hotel-villas", "Barracuda Hotel & Villas", "Brasil", 2],
      ["botanique", "Botanique Hotel", "Brasil", 2],
      ["caiman-pantanal", "Caiman, Pantanal", "Brasil", 1],
      ["campo-bahia", "Campo Bahia Hotel Villas Spa", "Brasil", 1],
      ["carmel-charme", "Carmel Charme Resort", "Brasil", 2],
      ["carmel-taiba", "Carmel Taíba Exclusive Resort", "Brasil", 2],
      ["casa-brasileira", "Casa Brasileira Hotel Galeria", "Brasil", 0],
      ["casa-siara", "Casa Siará Hotel & Vilas", "Brasil", 2],
      ["casa-turquesa", "Casa Turquesa Maison D'Hôtes", "Brasil", 2],
      ["cristalino-lodge", "Cristalino Lodge", "Brasil", 2],
      ["fairmont-rio", "Fairmont Rio de Janeiro Copacabana", "Brasil", 1],
      ["fazenda-santa-vitoria", "Fazenda Santa Vitória", "Brasil", 2],
      ["felissimo", "Felissimo Exclusive Hotel", "Brasil", 2],
      ["fuso-concept-hotel", "Fuso Concept Hotel", "Brasil", 0],
      ["hamares", "Hamares Boutique Hotel", "Brasil", 2],
      ["casana", "Casana Hotel", "Brasil", 2],
      ["fasano-belo-horizonte", "Hotel Fasano Belo Horizonte", "Brasil", 2],
      ["jaguarindia-village", "Jaguaríndia Village", "Brasil", 2],
      ["santa-teresa-mgallery", "Santa Teresa Hotel RJ - MGallery", "Brasil", 2],
      ["hotel-unique", "Hotel Unique", "Brasil", 2],
      ["villas-de-trancoso", "Villas de Trancoso", "Brasil", 2],
      ["ibiti-projeto", "Ibiti Projeto", "Brasil", 2],
      ["insolito", "Insólito Boutique Hotel & Spa", "Brasil", 2],
      ["janeiro-hotel", "JANEIRO Hotel", "Brasil", 2],
      ["juma-amazon-lodge", "Juma Amazon Lodge", "Brasil", 0],
      ["juma-opera", "Juma Ópera Hotel", "Brasil", 2],
      ["kuara-hotel", "Kûara Hotel", "Brasil", 2],
      ["lk-design-hotel", "LK Design Hotel", "Brasil", 2],
      ["nannai-muro-alto", "NANNAI Muro Alto", "Brasil", 2],
      ["nannai-noronha", "NANNAI Noronha", "Brasil", 2],
      ["oiti-by-barracuda", "OITI by Barracuda", "Brasil", 2],
      ["pedras-do-patacho", "Pedras do Patacho Hotel Boutique", "Brasil", 2],
      ["pontal-dos-carneiros", "Pontal dos Carneiros Bungalows", "Brasil", 2],
      ["estrela-dagua", "Pousada Estrela D'Água", "Brasil", 2],
      ["pousada-literaria", "Pousada Literária", "Brasil", 2],
      ["maria-flor", "Pousada Maria Flor", "Brasil", 2],
      ["ronco-do-bugio", "Pousada Ronco do Bugio", "Brasil", 2],
      ["pousada-trijuncao", "Pousada Trijunção", "Brasil", 2],
      ["tutabel", "Pousada Tutabel", "Brasil", 2],
      ["rancho-do-peixe", "Rancho do Peixe", "Brasil", 2],
      ["saline-taiba", "Saline Taíba Boutique Beach Hotel", "Brasil", 2],
      ["toca-da-coruja", "Toca da Coruja", "Brasil", 2],
      ["unique-garden", "Unique Garden", "Brasil", 2],
      ["uxua", "UXUA Casa Hotel & Spa", "Brasil", 2],
      ["vila-da-santa", "Vila da Santa Hotel Boutique & Spa", "Brasil", 2],
      ["vila-santa-teresa", "Vila Santa Teresa", "Brasil", 2],
      ["villa-amazonia", "Hotel Villa Amazônia", "Brasil", 2],
      ["ru-lion-palace", "Four Seasons Hotel Lion Palace St. Petersburg", "Rússia", 1],
      ["ru-grand-hotel-europe", "Grand Hotel Europe", "Rússia", 1],
      ["ru-astoria", "Hotel Astoria", "Rússia", 2],
      ["ru-ararat-park", "Ararat Park Hyatt Moscow", "Rússia", 2],
      ["ru-carlton-moscow", "The Carlton, Moscow", "Rússia", 2],
      ["ru-legend-of-moscow", "Four Seasons Hotel Moscow", "Rússia", 2],
      ["ru-lotte-spb", "LOTTE HOTEL ST. PETERSBURG", "Rússia", 2],
    ] as const;
    for (const [slug, name, country, photos] of lote) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches, slug).toHaveLength(1);
      expect([matches[0].name, matches[0].country, matches[0].region], slug).toEqual([name, country, country === "Brasil" ? "Brasil" : "Europa"]);
      expect(matches[0].photos, slug).toHaveLength(photos);
      expect(hotels.filter(h => h.name === name), name).toHaveLength(1);
      for (const p of matches[0].photos) expect(hotelPhotoUrl(p.file), p.file).toBeTruthy();
    }
  });
  it("mantém todos os hotéis da Turquia sempre em Europa, inclusive os quatro anteriores", () => {
    const turkey = hotels.filter(h => h.country === "Turquia");
    expect(turkey).toHaveLength(16);
    for (const h of turkey) expect(h.region, h.slug).toBe("Europa");
    expect(filterHotels(hotels, { regiao: "Europa", pais: "Turquia" })).toHaveLength(16);
    expect(filterHotels(hotels, { regiao: "Norte da África e Oriente Médio", pais: "Turquia" })).toHaveLength(0);
  });
  it("não repete nomes de propriedades na mesma cidade", () => {
    const keys = hotels.map(h => `${h.name.toLowerCase()}|${h.city}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
  it("inclui Earth e Ivory uma única vez em Sabi Sand com duas fotos oficiais", () => {
    for (const slug of ["sabi-sabi-earth-lodge", "lion-sands-ivory-lodge"]) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Sabi Sand"]);
      expect(matches[0].photos.map(p => p.file)).toEqual([`${slug}-1.webp`, `${slug}-2.webp`]);
    }
    expect(hotels.some(h => h.slug === "lion-sands-fish-eagle-villa" || h.slug === "sabi-sabi-amber-villa")).toBe(false);
  });
  it("inclui Ebony em Sabi Sand sem contar a villa como hotel separado", () => {
    const ebony = hotels.find(h => h.slug === "singita-ebony")!;
    expect([ebony.country, ebony.city, ebony.region]).toEqual(["África do Sul", "Sabi Sand", "África e Ilhas"]);
    expect(ebony.photos).toHaveLength(2);
    expect(hotels.some(h => h.slug === "singita-ebony-villa")).toBe(false);
  });
  it("inclui Pamushana e Kwitonda uma única vez nas respectivas localizações", () => {
    for (const [slug, country, city, photos] of [
      ["singita-pamushana", "Zimbábue", "Malilangwe", 3],
      ["singita-kwitonda", "Ruanda", "Parque Nacional dos Vulcões", 2],
    ] as const) {
      const matches = hotels.filter(h => h.slug === slug);
      expect(matches).toHaveLength(1);
      expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", country, city]);
      expect(matches[0].photos).toHaveLength(photos);
    }
    expect(hotels.some(h => h.slug === "singita-kwitonda-lounge")).toBe(false);
    expect(hotels.some(h => h.slug === "singita-kataza-house" || h.slug === "singita-malilangwe-house")).toBe(false);
  });
  it("conta Castleton uma única vez em Sabi Sand, sem dividir os seis chalés", () => {
    const matches = hotels.filter(h => h.slug === "singita-castleton");
    expect(matches).toHaveLength(1);
    expect([matches[0].region, matches[0].country, matches[0].city]).toEqual(["África e Ilhas", "África do Sul", "Sabi Sand"]);
    expect(matches[0].photos.map(p => p.file)).toEqual(["singita-castleton-2.webp", "singita-castleton-3.webp"]);
    expect(hotels.filter(h => h.slug.startsWith("singita-castleton"))).toHaveLength(1);
  });
  it("preserva a localização oficial e usa o nome vigente dos hotéis que mudaram", () => {
    const address = hotels.find(h => h.slug === "address-downtown")!;
    expect([address.city, address.country, address.region]).toEqual(["Dubai", "Emirados Árabes Unidos", "Norte da África e Oriente Médio"]);
    const sereno = hotels.find(h => h.slug === "il-sereno")!;
    expect(sereno.name).toBe("Jumeirah Lake Como");
    expect(sereno.notice).toContain("Il Sereno");
    expect(hotels.find(h => h.slug === "hotel-pitrizza")!.name).toBe("Cheval Blanc Pitrizza");
    expect(hotels.filter(h => /^(Il Sereno|Hotel Pitrizza)|Bosphurus/.test(h.name))).toEqual([]);
    expect(sereno.notice).toContain("2027");
  });
  it("não inventa fotos nas quatro propriedades sem imagem aprovada deste lote", () => {
    for (const slug of ["il-sereno", "mandarin-oriental-barcelona", "park-hyatt-milano", "thompson-madrid-by-hyatt"]) {
      expect(hotels.find(h => h.slug === slug)?.photos, slug).toEqual([]);
    }
  });
  it("reúne as novas propriedades nas localizações corretas sem dividir os filtros", () => {
    const slugs = (filters: Parameters<typeof filterHotels>[1]) => filterHotels(hotels, filters).map(h => h.slug);
    expect(slugs({ pais: "Anguilla" })).toEqual(expect.arrayContaining(["cap-juluca", "four-seasons-anguilla"]));
    expect(slugs({ pais: "Seychelles" })).toContain("four-seasons-resort-seychelles");
    expect(slugs({ pais: "Japão", cidade: "Quioto" })).toEqual(expect.arrayContaining(["aman-kyoto", "park-hyatt-kyoto", "four-seasons-hotel-kyoto"]));
    expect(slugs({ pais: "África do Sul", cidade: "Joanesburgo" })).toEqual(expect.arrayContaining(["saxon-hotel-villas-and-spa", "four-seasons-hotel-the-westcliff-johannesburg"]));
    expect(hotels.some(h => ["África", "Caribe"].includes(h.country))).toBe(false);
  });
});
