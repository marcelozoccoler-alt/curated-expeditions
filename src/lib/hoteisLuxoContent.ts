/** Catálogo completo: usado só na geração das páginas, do sitemap e nos testes, nunca pelas páginas do navegador. */
import data from "../data/hoteisLuxo.json";
import { HOTEL_REGIONS, type LuxuryHotel } from "./hoteisLuxoShared";

export * from "./hoteisLuxoShared";

export const LUXURY_HOTELS = (data as unknown as LuxuryHotel[]).slice().sort(
  (a, b) =>
    HOTEL_REGIONS.indexOf(a.region as (typeof HOTEL_REGIONS)[number]) - HOTEL_REGIONS.indexOf(b.region as (typeof HOTEL_REGIONS)[number]) ||
    a.country.localeCompare(b.country, "pt") || a.city.localeCompare(b.city, "pt") || a.name.localeCompare(b.name, "pt"),
);

export const findHotel = (slug?: string) => LUXURY_HOTELS.find((h) => h.slug === slug);
export const relatedHotels = (hotel: LuxuryHotel) => LUXURY_HOTELS
  .filter(h => h.slug !== hotel.slug && (h.country === hotel.country || h.region === hotel.region))
  .sort((a,b) => Number(b.country === hotel.country) - Number(a.country === hotel.country)).slice(0,6);
