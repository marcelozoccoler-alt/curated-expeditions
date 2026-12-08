import heroAsset from "@/assets/itineraries/anavilhanas/anavilhanas-hero.jpg.asset.json";
import igapoAsset from "@/assets/itineraries/anavilhanas/anavilhanas-igapo.jpg.asset.json";
import botoAsset from "@/assets/itineraries/anavilhanas/anavilhanas-boto.jpg.asset.json";
import sunriseAsset from "@/assets/itineraries/anavilhanas/anavilhanas-sunrise.jpg.asset.json";
import type { FAQ } from "@/lib/types";

export interface ItineraryPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ItineraryPriceRow {
  period: string;
  double: string;
  single: string;
  child: string;
  best?: boolean;
}

export interface ItineraryPriceCategory {
  name: string;
  from: string;
  rows: ItineraryPriceRow[];
}

export interface DestinationItinerary {
  id: string;
  destinationSlug: string;
  title: string;
  eyebrow: string;
  summary: string;
  chips: string[];
  intro: string[];
  highlights: string[];
  contextTitle: string;
  context: string[];
  seasons: { period: string; description: string }[];
  days: { day: string; location: string; description: string }[];
  notes: string;
  propertyTitle: string;
  property: string[];
  amenities: { title: string; description: string }[];
  accommodation: { title: string; description: string }[];
  includes: string[];
  excludes: string[];
  priceNote: string;
  startingPrice: number;
  highestPrice: number;
  currency: "BRL";
  priceLabel: string;
  payment: string;
  paymentNote: string;
  priceCategories: ItineraryPriceCategory[];
  optional: {
    title: string;
    description: string;
    rows: { period: string; single: string; double: string }[];
  };
  faqs: FAQ[];
  closing: string;
  hero: ItineraryPhoto;
  gallery: ItineraryPhoto[];
  widePhoto: ItineraryPhoto;
}

export const ANAVILHANAS_ITINERARY: DestinationItinerary = {
  id: "roteiro-anavilhanas",
  destinationSlug: "brasil/amazonia/anavilhanas",
  title: "Anavilhanas Jungle Lodge",
  eyebrow: "Amazonas · Rio Negro",
  summary: "Quatro dias em um dos maiores arquipélagos fluviais do mundo, com a floresta na porta do chalé e o silêncio do Rio Negro como trilha sonora.",
  chips: ["4 dias · 3 noites", "Saídas diárias", "Pensão completa", "Traslados Manaus–lodge incluídos"],
  intro: [
    "A Amazônia que mora no imaginário de quem sonha com ela tem um endereço: o arquipélago de Anavilhanas, um labirinto de mais de 400 ilhas desenhado pelo Rio Negro. É ali, na beira da floresta alagada, que fica o Anavilhanas Jungle Lodge — chalés de madeira com varanda e rede, e a sensação rara de estar longe de tudo sem abrir mão de uma boa cama e de uma mesa farta.",
    "Quem pesquisa quantos dias ficar em um lodge na Amazônia encontra neste roteiro a medida certa para uma primeira imersão: em quatro dias cabem a canoagem entre os igapós ao amanhecer, quando a água escura espelha a copa das árvores; a focagem noturna em busca de jacarés; a procura dos botos-cor-de-rosa; e a contemplação do nascer do sol na floresta. E cabem também as horas de nada — rede, rio e o coro de pássaros no fim da tarde.",
    "E como chegar a Anavilhanas a partir de Manaus? O desembarque na capital é seguido pela travessia do Rio Negro, de cerca de 30 minutos, e por um traslado de carro com ar-condicionado, de cerca de 3 horas, até a porta do lodge — tudo incluído, com saídas diárias.",
  ],
  highlights: [
    "Navegar de canoa pelos igapós e igarapés da floresta alagada",
    "Procurar botos-cor-de-rosa nas águas escuras do Rio Negro",
    "Sair à noite para a focagem de jacarés no arquipélago",
    "Aprender técnicas de arco e flecha da etnia Waimiri-Atroari",
    "Caminhar por trilhas de mata de terra firme e de igapó",
    "Visitar uma comunidade local e pescar piranhas",
    "Ver o sol nascer sobre a floresta a partir do rio",
    "Descansar na rede da varanda do chalé, com pensão completa",
  ],
  contextTitle: "O lugar — Anavilhanas e o Rio Negro",
  context: [
    "O Anavilhanas Jungle Lodge fica em Novo Airão, às margens do Rio Negro, em frente ao Parque Nacional de Anavilhanas — um dos maiores arquipélagos fluviais do mundo, com mais de 400 ilhas. Não é um cenário ao fundo: é o próprio roteiro, porque tudo aqui — os passeios, os horários, o que se vê da canoa — é ditado pelo nível do rio.",
    "Na cheia, a floresta alaga e os passeios são de canoa por entre as árvores do igapó. Na seca, de setembro a dezembro, o rio baixa, surgem as praias ribeirinhas e as ilhas do arquipélago podem ser caminhadas. Entre um extremo e outro fica a mata de terra firme, que nunca alaga e guarda as trilhas de caminhada.",
    "É desse mosaico de águas e matas que sai a vida que se procura nos passeios: botos-cor-de-rosa e tucuxis nas águas do Rio Negro, araras e tucanos cruzando o céu entre uma ilha e outra. A travessia do rio e o trajeto desde Manaus já fazem parte da transição entre a cidade e a floresta.",
  ],
  seasons: [
    { period: "Fevereiro e março", description: "Floresta verde e florida: ótima época para a canoa na mata inundada e para ver macacos." },
    { period: "Abril e maio", description: "Névoa ao amanhecer e pôr do sol colorido sobre o rio." },
    { period: "Junho a outubro", description: "Rio baixo, praias ribeirinhas e mais chance de ver mamíferos nas margens." },
    { period: "Novembro a janeiro", description: "Temporada ensolarada, com a mata cheia de frutas." },
  ],
  days: [
    {
      day: "Dia 1",
      location: "Manaus / Anavilhanas",
      description: "Desembarque em Manaus, travessia do Rio Negro (cerca de 30 minutos) e traslado de carro com ar-condicionado (cerca de 3h) até o lodge. Coquetel de boas-vindas, acomodação e reconhecimento do lodge. Após o jantar, passeio em pequenos barcos e focagem de jacarés nas canoas pelos igapós e igarapés.",
    },
    {
      day: "Dia 2",
      location: "Anavilhanas",
      description: "Dia dedicado às atividades do lodge: técnicas e prática com arco e flecha (etnia Waimiri-Atroari), canoagem pelos igapós e igarapés, visita à comunidade local, focagem noturna no arquipélago, trilha na mata de terra firme, procura de botos-cor-de-rosa, pescaria recreativa de piranhas ou trilha na mata de igapó e contemplação do nascer do sol.",
    },
    {
      day: "Dia 3",
      location: "Anavilhanas",
      description: "Dia dedicado às atividades do lodge, com a programação apresentada pela equipe na chegada.",
    },
    {
      day: "Dia 4",
      location: "Anavilhanas / Manaus",
      description: "Café da manhã e traslado ao aeroporto de Manaus.",
    },
  ],
  notes: "A ordem dos passeios é definida pelo lodge, que entrega a programação na chegada. Quem tem traslado de chegada ao aeroporto entre 11h e 14h perde o passeio da tarde do primeiro dia; quem tem voo de volta entre 13h e 19h perde o passeio da manhã do último dia. Na época da seca (setembro a dezembro), não é permitida a pesca no Parque Nacional — no lugar, caminhada pelas ilhas do arquipélago.",
  propertyTitle: "A propriedade — Anavilhanas Jungle Lodge",
  property: [
    "O Anavilhanas Jungle Lodge foi criado em 2007 com uma missão declarada: manter a floresta em pé — assim como as suas comunidades e os seus saberes. A arquitetura segue o estilo caboclo tradicional, com estruturas suspensas de madeira e materiais naturais, e os quartos têm varanda com rede.",
    "À mesa, o restaurante à la carte combina sabores amazônicos com culinária contemporânea e ingredientes locais. Os passeios são conduzidos por guias locais com experiência no ecossistema da região, com no máximo 8 pessoas por guia.",
    "As acomodações se dividem em três categorias, além da Villa Bacurau, que oferece mais espaço e privacidade para famílias: os Chalés, de aconchego com vista para o verde; os Bangalôs, de imersão na mata; e os Panorâmicos, com vista ampla para a floresta.",
  ],
  amenities: [
    { title: "Piscinas", description: "Com vista para o arquipélago de Anavilhanas" },
    { title: "Bar flutuante", description: "Sobre as águas do Rio Negro" },
    { title: "Sala de massagem", description: "Cercada pela mata" },
    { title: "Mirante", description: "Voltado para a imensidão do verde e das águas" },
    { title: "Biblioteca e lojinha", description: "Com artesanato de comunidades locais e indígenas" },
  ],
  accommodation: [
    { title: "Arquipélago de Anavilhanas", description: "Anavilhanas Jungle Lodge · 3 noites, pensão completa" },
    { title: "Chalé Standard", description: "27 m², varanda com rede, ar-condicionado, ducha quente e fria, frigobar e cofre. As tabelas trazem também o Bangalô Luxo e o Bangalô Panorâmico." },
  ],
  includes: [
    "Traslados aeroporto de Manaus / lodge / aeroporto",
    "3 noites no Anavilhanas Jungle Lodge com pensão completa",
    "Passeios mencionados no roteiro",
  ],
  excludes: ["Parte aérea", "Bebidas", "Qualquer serviço não mencionado como incluído"],
  priceNote: "Valores por pessoa, parte terrestre, em todos os períodos publicados — 6 períodos por categoria. O menor valor é o Chalé Standard em acomodação dupla.",
  startingPrice: 12729,
  highestPrice: 27062,
  currency: "BRL",
  priceLabel: "R$ 12.729",
  payment: "25% de entrada + saldo em até 10x sem juros no cartão*.",
  paymentNote: "* Condição válida para compras feitas com 9 meses de antecedência. Consulte no momento da reserva.",
  priceCategories: [
    {
      name: "Chalé Standard",
      from: "R$ 12.729",
      rows: [
        { period: "04/06/2026 – 22/12/2026", double: "R$ 13.140", single: "R$ 17.473", child: "R$ 8.773" },
        { period: "02/01/2027 – 05/02/2027", double: "R$ 14.895", single: "R$ 20.062", child: "R$ 10.068" },
        { period: "10/02/2027 – 20/02/2027", double: "R$ 14.895", single: "R$ 20.062", child: "R$ 10.068" },
        { period: "20/02/2027 – 25/03/2027", double: "R$ 12.729", single: "R$ 15.729", child: "R$ 7.901", best: true },
        { period: "28/03/2027 – 27/05/2027", double: "R$ 12.729", single: "R$ 15.729", child: "R$ 7.901", best: true },
        { period: "30/05/2027 – 20/12/2027", double: "R$ 14.895", single: "R$ 20.062", child: "R$ 10.068" },
      ],
    },
    {
      name: "Bangalô Luxo",
      from: "R$ 14.395",
      rows: [
        { period: "04/06/2026 – 22/12/2026", double: "R$ 14.140", single: "R$ 19.473", child: "R$ 9.773" },
        { period: "02/01/2027 – 05/02/2027", double: "R$ 16.062", single: "R$ 22.395", child: "R$ 11.234" },
        { period: "10/02/2027 – 20/02/2027", double: "R$ 16.062", single: "R$ 22.395", child: "R$ 11.234" },
        { period: "20/02/2027 – 25/03/2027", double: "R$ 14.395", single: "R$ 19.062", child: "R$ 9.568", best: true },
        { period: "28/03/2027 – 27/05/2027", double: "R$ 14.395", single: "R$ 19.062", child: "R$ 9.568", best: true },
        { period: "30/05/2027 – 20/12/2027", double: "R$ 16.062", single: "R$ 22.395", child: "R$ 11.234" },
      ],
    },
    {
      name: "Bangalô Panorâmico",
      from: "R$ 16.062",
      rows: [
        { period: "04/06/2026 – 22/12/2026", double: "R$ 16.140", single: "R$ 23.473", child: "R$ 11.773" },
        { period: "02/01/2027 – 05/02/2027", double: "R$ 18.395", single: "R$ 27.062", child: "R$ 13.568" },
        { period: "10/02/2027 – 20/02/2027", double: "R$ 18.395", single: "R$ 27.062", child: "R$ 13.568" },
        { period: "20/02/2027 – 25/03/2027", double: "R$ 16.062", single: "R$ 22.395", child: "R$ 11.234", best: true },
        { period: "28/03/2027 – 27/05/2027", double: "R$ 16.062", single: "R$ 22.395", child: "R$ 11.234", best: true },
        { period: "30/05/2027 – 20/12/2027", double: "R$ 18.395", single: "R$ 27.062", child: "R$ 13.568" },
      ],
    },
  ],
  optional: {
    title: "1 noite em Manaus — Hotel Juma Ópera",
    description: "Apto Standard Vista Jardim, com traslado e city tour de meio dia. Valores por pessoa:",
    rows: [
      { period: "Fev a jun/2026", single: "R$ 2.380", double: "R$ 1.400" },
      { period: "Jul a ago/2026", single: "R$ 2.850", double: "R$ 1.690" },
      { period: "Set a dez/2026", single: "R$ 2.630", double: "R$ 1.555" },
    ],
  },
  faqs: [
    {
      q: "Quando ir a Anavilhanas?",
      a: "Fevereiro e março favorecem a canoa na floresta inundada; abril e maio trazem névoa ao amanhecer; junho a outubro, rio baixo e praias ribeirinhas; novembro a janeiro, temporada ensolarada.",
    },
    {
      q: "Como chego ao lodge saindo de Manaus?",
      a: "O traslado do lodge parte de Manaus e está incluído: travessia do Rio Negro de cerca de 30 minutos e trajeto de carro com ar-condicionado de cerca de 3 horas, com saídas diárias.",
    },
    {
      q: "Preciso de vacina ou de algum cuidado de saúde?",
      a: "Antes da viagem, consulte um profissional de saúde sobre a vacina contra febre amarela, recomendada para a região e mais eficaz quando aplicada com pelo menos 10 dias de antecedência. Durante os passeios, use repelente nas partes expostas e siga as orientações dos guias.",
    },
    {
      q: "Como são os passeios e os guias?",
      a: "Os passeios são conduzidos por guias com experiência no ecossistema local, com no máximo 8 pessoas por guia. A ordem das atividades é definida pelo lodge, que entrega a programação na chegada.",
    },
    {
      q: "Quantos dias são ideais em um lodge na Amazônia?",
      a: "Quatro dias e três noites é a medida deste roteiro: tempo para passeios de rio e de floresta — canoagem, focagem, botos, trilhas e nascer do sol — sem pressa, e ainda sobrar tempo para a rede da varanda.",
    },
  ],
  closing: "A floresta não se apressa — e é exatamente por isso que ela fica na memória. Quando quiser ir, a gente desenha o caminho com você.",
  hero: {
    src: heroAsset.url,
    alt: "Vista aérea do arquipélago de Anavilhanas: canais escuros do Rio Negro serpenteando entre ilhas cobertas de floresta amazônica",
    caption: "Arquipélago de Anavilhanas, Rio Negro — mais de 400 ilhas desenhadas pelo rio",
    width: 1620,
    height: 1080,
  },
  gallery: [
    {
      src: igapoAsset.url,
      alt: "Canoa deslizando pela floresta alagada do igapó, com troncos saindo da água calma e a luz do sol entre as árvores",
      caption: "Canoagem no igapó — a floresta navegada por dentro",
      width: 1400,
      height: 937,
    },
    {
      src: botoAsset.url,
      alt: "Boto-cor-de-rosa emergindo na superfície do rio, com a floresta ao fundo",
      caption: "O boto-cor-de-rosa, morador mais famoso do Rio Negro",
      width: 1280,
      height: 896,
    },
  ],
  widePhoto: {
    src: sunriseAsset.url,
    alt: "Nascer do sol sobre o Rio Negro: céu dourado refletido nas águas calmas cercadas pela floresta",
    caption: "Nascer do sol no Rio Negro — um dos passeios do lodge",
    width: 1950,
    height: 650,
  },
};

export const DESTINATION_ITINERARIES: DestinationItinerary[] = [ANAVILHANAS_ITINERARY];

export const getDestinationItinerary = (destinationSlug: string) =>
  DESTINATION_ITINERARIES.find((itinerary) => itinerary.destinationSlug === destinationSlug);
