import { useQuery } from "@tanstack/react-query";
import { HOTEL_INDEX_URL, hotelDataUrl, type HotelCardData, type HotelPageData } from "./hoteisLuxoShared";

export * from "./hoteisLuxoShared";

/** null = o arquivo não existe (o site responde a página inicial no lugar do JSON). */
export async function fetchHotelJson<T>(url: string): Promise<T | null> {
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Falha ao carregar ${url}: ${res.status}`);
  if (!res.headers.get("content-type")?.includes("json")) return null;
  return res.json();
}

export const useHotelIndex = () =>
  useQuery({ queryKey: ["hoteis-luxo", "indice"], staleTime: Infinity, queryFn: () => fetchHotelJson<HotelCardData[]>(HOTEL_INDEX_URL) });

export const useHotelPage = (slug = "") =>
  useQuery({
    queryKey: ["hoteis-luxo", slug], staleTime: Infinity,
    queryFn: () => (/^[a-z0-9-]+$/.test(slug) ? fetchHotelJson<HotelPageData>(hotelDataUrl(slug)) : null),
  });
