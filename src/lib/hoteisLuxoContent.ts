import data from "../data/hoteisLuxo.json";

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

export const LUXURY_HOTELS = (data as unknown as LuxuryHotel[]).slice().sort(
  (a, b) =>
    HOTEL_REGIONS.indexOf(a.region as (typeof HOTEL_REGIONS)[number]) - HOTEL_REGIONS.indexOf(b.region as (typeof HOTEL_REGIONS)[number]) ||
    a.country.localeCompare(b.country, "pt") || a.city.localeCompare(b.city, "pt") || a.name.localeCompare(b.name, "pt"),
);

export const hotelPath = (slug: string) => `/hoteis-de-luxo/${slug}`;
export const findHotel = (slug?: string) => LUXURY_HOTELS.find((h) => h.slug === slug);

export interface HotelFilters { regiao?: string; pais?: string; cidade?: string; tipo?: string }
export const filterHotels = (list: LuxuryHotel[], f: HotelFilters) =>
  list.filter((h) =>
    (!f.regiao || h.region === f.regiao) && (!f.pais || h.country === f.pais) &&
    (!f.cidade || h.city === f.cidade) && (!f.tipo || h.types.includes(f.tipo)));

export const HOTEL_PORTFOLIO_NAME = "Create Signature - Hotéis de Luxo";
export const HOTEL_PORTFOLIO_DESCRIPTION = "Create Signature - Hotéis de Luxo: o portfólio da Create Travel reúne palácios urbanos, refúgios de praia, lodges de safári e ilhas privativas no Brasil e no mundo, com orçamento personalizado pela nossa equipe.";
export const HOTEL_INTRO = [
  "Há hotéis em que se dorme e hotéis que se tornam o motivo da viagem. Um palácio diante de um canal, uma villa entre vinhedos, uma tenda aberta para a savana, uma casa sobre a areia onde o dia começa com o barulho do mar: este portfólio reúne propriedades em que a arquitetura, a mesa e o serviço contam a história do lugar onde estão.",
  "A coleção está organizada como se viaja: primeiro a região do mundo, depois o país e a cidade. Em cada página, o lugar e a propriedade são apresentados com contexto verificado — a história da casa, os quartos, a gastronomia, o bem-estar e as experiências que só existem ali.",
];
export const relatedHotels = (hotel: LuxuryHotel) => LUXURY_HOTELS
  .filter(h => h.slug !== hotel.slug && (h.country === hotel.country || h.region === hotel.region))
  .sort((a,b) => Number(b.country === hotel.country) - Number(a.country === hotel.country)).slice(0,6);
export const hotelDescription = (h: LuxuryHotel) => `${h.name}, em ${h.city}, ${h.country}: ${h.subtitle}. O lugar, a propriedade e orçamento personalizado com a Create Travel.`;
