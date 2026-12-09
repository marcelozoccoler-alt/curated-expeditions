import { describe, expect, it } from "vitest";
import {
  BRASIL_PORTFOLIO,
  PORTFOLIO_PLACES,
  portfolioPhotoUrl,
} from "@/lib/brasilPortfolio";

/**
 * A home da Create Travel divulga o Portfólio Brasil com números lidos direto da
 * coleção, e três lugares em destaque. Se a coleção mudar de tamanho, ou se um dos
 * destaques sumir do portfólio, a home precisa ser atualizada junto — estes testes
 * avisam.
 */

const tripCount = BRASIL_PORTFOLIO.reduce(
  (n, r) => n + r.destinos.reduce((m, d) => m + d.subs.reduce((k, s) => k + s.trips.length, 0), 0),
  0,
);
const stateCount = BRASIL_PORTFOLIO.reduce((n, r) => n + r.destinos.length, 0);

describe("Portfólio Brasil na home", () => {
  it("traz 311 roteiros em 66 lugares de 26 estados", () => {
    expect(tripCount).toBe(311);
    expect(PORTFOLIO_PLACES.length).toBe(66);
    expect(stateCount).toBe(26);
  });

  it.each([
    ["anavilhanas", 11450],
    ["chapada-diamantina", 1880],
    ["bonito", 3201],
  ])("o destaque %s tem foto e preço a partir de R$ %i", (slug, from) => {
    const place = PORTFOLIO_PLACES.find((p) => p.slug === slug);
    expect(place).toBeDefined();
    expect(portfolioPhotoUrl(place!.s.photo)).toBeTruthy();
    const prices = place!.s.trips.map((t) => t.from).filter((n): n is number => !!n);
    expect(Math.min(...prices)).toBe(from);
  });
});

import { HOME_PORTFOLIO, HOME_PORTFOLIO_HIGHLIGHTS } from "@/lib/brasilPortfolioHome";

describe("resumo leve do portfólio usado na home", () => {
  it("bate com a coleção completa", () => {
    expect(HOME_PORTFOLIO).toEqual({ trips: tripCount, places: PORTFOLIO_PLACES.length, states: stateCount });
    for (const h of HOME_PORTFOLIO_HIGHLIGHTS) {
      const p = PORTFOLIO_PLACES.find((x) => x.slug === h.slug)!;
      const prices = p.s.trips.map((t) => t.from).filter((n): n is number => !!n);
      expect(h).toEqual({ slug: p.slug, name: p.s.name, region: p.r.name, trips: p.s.trips.length, from: Math.min(...prices), photo: portfolioPhotoUrl(p.s.photo), alt: `${p.s.name} — ${p.d.name}` });
    }
  });
});
