import data from "@/data/hoteisLuxo.json";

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

const PHOTO_ASSETS = import.meta.glob<{ url: string }>("@/assets/hoteis-luxo/*.asset.json", { eager: true, import: "default" });
/** URL da foto oficial do hotel, pelo nome do arquivo registrado nos dados; null quando não há foto. */
export const hotelPhotoUrl = (file?: string): string | null => {
  if (!file) return null;
  const hit = Object.entries(PHOTO_ASSETS).find(([k]) => k.endsWith(`/${file}.asset.json`));
  return hit?.[1].url ?? null;
};

export const hotelPath = (slug: string) => `/hoteis-de-luxo/${slug}`;
export const findHotel = (slug?: string) => LUXURY_HOTELS.find((h) => h.slug === slug);

export interface HotelFilters { regiao?: string; pais?: string; cidade?: string; tipo?: string }
export const filterHotels = (list: LuxuryHotel[], f: HotelFilters) =>
  list.filter((h) =>
    (!f.regiao || h.region === f.regiao) && (!f.pais || h.country === f.pais) &&
    (!f.cidade || h.city === f.cidade) && (!f.tipo || h.types.includes(f.tipo)));
