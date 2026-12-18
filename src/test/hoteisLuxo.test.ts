import { describe, expect, it } from "vitest";
import data from "@/data/hoteisLuxo.json";
import { filterHotels, HOTEL_QUOTE_LINE, HOTEL_REGIONS, HOTEL_TYPES, type LuxuryHotel } from "@/lib/hoteisLuxo";

const hotels = data as unknown as LuxuryHotel[];
const json = JSON.stringify(hotels);
const count = (r: string) => hotels.filter((h) => h.region === r).length;

describe("Portfólio de hotéis de luxo", () => {
  it("tem 50 propriedades na distribuição pedida por região", () => {
    expect(hotels).toHaveLength(50);
    expect(new Set(hotels.map((h) => h.slug)).size).toBe(50);
    expect(Object.fromEntries(HOTEL_REGIONS.map((r) => [r, count(r)]))).toEqual({
      "Brasil": 12, "Europa": 12, "América do Sul": 6, "Ásia": 6, "África e Ilhas": 5,
      "América do Norte e Central": 4, "Caribe": 2, "Norte da África e Oriente Médio": 2, "Oceania": 1,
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
    expect(filterHotels(hotels, { regiao: "Brasil" })).toHaveLength(12);
    expect(filterHotels(hotels, { regiao: "Oceania", pais: "Austrália", cidade: "Sydney" })).toHaveLength(1);
    for (const h of filterHotels(hotels, { tipo: "praia" })) expect(h.types).toContain("praia");
  });
  it("usa a frase fixa de orçamento no lugar do preço", () => {
    expect(HOTEL_QUOTE_LINE).toBe("Orçamento personalizado, reservas, forma de pagamento e outras informações: consulte nossa equipe.");
  });
});
