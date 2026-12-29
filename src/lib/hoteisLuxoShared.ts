/** Tipos, textos fixos e filtros do portfólio — sem os dados, para o navegador nunca baixar o catálogo inteiro. */
export interface HotelPhoto { file: string; alt: string; credit?: string }
export interface HotelSection { h: string; t: string[] }
export interface LuxuryHotel {
  slug: string;
  name: string;
  city: string;
  country: string;
  region: string;
  types: string[];
  subtitle: string;
  intro: string;
  lugar: string[];
  propriedade: HotelSection[];
  photos: HotelPhoto[];
  notice?: string;
}

/** Ordem editorial das regiões do portfólio. */
export const HOTEL_REGIONS = [
  "Brasil", "América do Sul", "América do Norte e Central", "Caribe", "Europa",
  "África e Ilhas", "Norte da África e Oriente Médio", "Ásia", "Oceania",
] as const;

export const HOTEL_TYPES: Record<string, string> = {
  praia: "Praia",
  cidade: "Cidade",
  "natureza-safari": "Natureza e safári",
  historico: "Histórico",
  "montanha-campo": "Montanha e campo",
  ilha: "Ilha",
};

/** Texto fixo no lugar do preço: o portfólio nunca publica valores. */
export const HOTEL_QUOTE_LINE =
  "Orçamento personalizado, reservas, forma de pagamento e outras informações: consulte nossa equipe.";
export const HOTEL_CLOSING =
  "A Create Travel é especialista em personalizar viagens: desenhamos a sua estada neste hotel dentro de um roteiro feito para o seu ritmo, as suas datas e o seu jeito de viajar.";

export const hotelPath = (slug: string) => `/hoteis-de-luxo/${slug}`;

export interface HotelFilters { regiao?: string; pais?: string; cidade?: string; tipo?: string }
export const filterHotels = <T extends Pick<LuxuryHotel, "region" | "country" | "city" | "types">>(list: T[], f: HotelFilters) =>
  list.filter((h) =>
    (!f.regiao || h.region === f.regiao) && (!f.pais || h.country === f.pais) &&
    (!f.cidade || h.city === f.cidade) && (!f.tipo || h.types.includes(f.tipo)));

export const HOTEL_PORTFOLIO_NAME = "Create Signature - Hotéis de Luxo";
export const HOTEL_PORTFOLIO_DESCRIPTION = "Create Signature - Hotéis de Luxo: o portfólio da Create Travel reúne palácios urbanos, refúgios de praia, lodges de safári e ilhas privativas no Brasil e no mundo, com orçamento personalizado pela nossa equipe.";
export const HOTEL_INTRO = [
  "Há hotéis em que se dorme e hotéis que se tornam o motivo da viagem. Um palácio diante de um canal, uma villa entre vinhedos, uma tenda aberta para a savana, uma casa sobre a areia onde o dia começa com o barulho do mar: este portfólio reúne propriedades em que a arquitetura, a mesa e o serviço contam a história do lugar onde estão.",
  "A coleção está organizada como se viaja: primeiro a região do mundo, depois o país e a cidade. Em cada página, o lugar e a propriedade são apresentados com contexto verificado — a história da casa, os quartos, a gastronomia, o bem-estar e as experiências que só existem ali.",
];
export const hotelDescription = (h: Pick<LuxuryHotel, "name" | "city" | "country" | "subtitle">) => `${h.name}, em ${h.city}, ${h.country}: ${h.subtitle}. O lugar, a propriedade e orçamento personalizado com a Create Travel.`;

/** Cartão do índice: só o que a lista e os filtros usam. */
export interface HotelCardData {
  slug: string; name: string; city: string; country: string; region: string; types: string[]; subtitle: string;
  photo?: { url: string; alt: string };
}
/** Ficha completa de um único hotel, com fotos e sugestões já resolvidas. */
export interface HotelPageData extends Omit<LuxuryHotel, "photos"> {
  photos: { url: string; alt: string; credit?: string }[];
  related: { slug: string; name: string; city: string }[];
}
export const HOTEL_DATA_BASE = "/dados/hoteis-luxo";
export const HOTEL_INDEX_URL = `${HOTEL_DATA_BASE}/indice.json`;
export const hotelDataUrl = (slug: string) => `${HOTEL_DATA_BASE}/ficha/${slug}.json`;
