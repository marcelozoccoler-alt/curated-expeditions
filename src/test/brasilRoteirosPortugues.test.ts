import { describe, expect, it } from "vitest";
import { destinations, getDestinationBySlug } from "../lib/destinations";
import { BRAZIL_PACKAGES, pkgPrice } from "../lib/brazilPackage";

describe("roteiros nacionais em português", () => {
  it("não publica roteiros nacionais com preço", () => {
    const national = destinations.filter((d) => d.country === "Brasil");
    expect(national.length).toBeGreaterThan(0);
    const priced = national.flatMap((d) => (d.itineraries ?? []).filter((it) => /\d/.test(it.pricePerPerson ?? "")));
    expect(priced).toEqual([]);
  });

  it("preserva os destinos e o roteiro do Jalapão sob consulta", () => {
    expect(getDestinationBySlug("brasil/bonito")?.name).toBe("Bonito & Serra da Bodoquena");
    expect(getDestinationBySlug("brasil/lencois-maranhenses")?.itineraries ?? []).toEqual([]);
    expect(getDestinationBySlug("brasil/jalapao")?.itineraries?.map((it) => it.pricePerPerson)).toEqual(["Sob consulta"]);
  });

  it("preserva o catálogo de pacotes Incoming e seus preços em outros idiomas", () => {
    expect(BRAZIL_PACKAGES.length).toBeGreaterThan(0);
    for (const pkg of BRAZIL_PACKAGES) {
      expect(pkgPrice(pkg, "es", "EUR")).toMatch(/\d/);
      expect(pkgPrice(pkg, "en", "EUR")).toMatch(/\d/);
    }
  });
});
