import { describe, expect, it } from "vitest";
import { ANAVILHANAS_ITINERARY, DESTINATION_ITINERARIES, getDestinationItinerary } from "../lib/destinationItineraries";

describe("roteiro-piloto de Anavilhanas", () => {
  it("é a única exceção nacional com valores publicados", () => {
    expect(DESTINATION_ITINERARIES).toHaveLength(1);
    expect(DESTINATION_ITINERARIES[0].destinationSlug).toBe("brasil/amazonia/anavilhanas");
    expect(getDestinationItinerary("brasil/amazonia/anavilhanas")).toBe(ANAVILHANAS_ITINERARY);
    expect(getDestinationItinerary("brasil/bonito")).toBeUndefined();
  });

  it("mantém as três categorias e os seis períodos de cada tabela", () => {
    expect(ANAVILHANAS_ITINERARY.priceCategories.map((category) => category.name)).toEqual([
      "Chalé Standard",
      "Bangalô Luxo",
      "Bangalô Panorâmico",
    ]);
    for (const category of ANAVILHANAS_ITINERARY.priceCategories) {
      expect(category.rows).toHaveLength(6);
    }
  });

  it("mantém o menor valor do Chalé Standard duplo em R$ 12.729", () => {
    expect(ANAVILHANAS_ITINERARY.startingPrice).toBe(12729);
    expect(ANAVILHANAS_ITINERARY.priceLabel).toBe("R$ 12.729");
    const standard = ANAVILHANAS_ITINERARY.priceCategories[0];
    expect(standard.rows.find((row) => row.period === "20/02/2027 – 25/03/2027")).toMatchObject({
      double: "R$ 12.729",
      single: "R$ 15.729",
      child: "R$ 7.901",
    });
  });

  it("mantém o pagamento de 25% de entrada e saldo em até 10x sem juros", () => {
    expect(ANAVILHANAS_ITINERARY.payment).toBe("25% de entrada + saldo em até 10x sem juros no cartão*.");
    expect(ANAVILHANAS_ITINERARY.paymentNote).toContain("9 meses de antecedência");
  });

  it("apresenta os quatro dias, os traslados e a pensão completa", () => {
    expect(ANAVILHANAS_ITINERARY.days).toHaveLength(4);
    expect(ANAVILHANAS_ITINERARY.days[0].location).toBe("Manaus / Anavilhanas");
    expect(ANAVILHANAS_ITINERARY.days.at(-1)?.location).toBe("Anavilhanas / Manaus");
    expect(ANAVILHANAS_ITINERARY.includes).toContain("Traslados aeroporto de Manaus / lodge / aeroporto");
    expect(ANAVILHANAS_ITINERARY.includes).toContain("3 noites no Anavilhanas Jungle Lodge com pensão completa");
  });
});
