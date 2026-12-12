/**
 * Lightweight summary of the Brasil portfolio for the home page, so the home does not
 * load the full portfolio data (≈1.4 MB) before painting. brasilPortfolioHome.test.ts
 * checks every number here against the full collection.
 */
import anavilhanas from "@/assets/portfolio-brasil-ia/anavilhanas-hero.webp.asset.json";
import chapada from "@/assets/portfolio-brasil-ia/chapada.webp.asset.json";
import bonito from "@/assets/portfolio-brasil-ia/bonito.webp.asset.json";

export const HOME_PORTFOLIO = { trips: 311, places: 66, states: 26 };

export const HOME_PORTFOLIO_HIGHLIGHTS = [
  { slug: "anavilhanas", name: "Anavilhanas", region: "Norte e Amazônia", trips: 4, from: 11450, photo: anavilhanas.url, alt: "Anavilhanas — Amazônia — AM" },
  { slug: "chapada-diamantina", name: "Chapada Diamantina", region: "Nordeste", trips: 20, from: 1880, photo: chapada.url, alt: "Chapada Diamantina — Bahia" },
  { slug: "bonito", name: "Bonito", region: "Centro-Oeste", trips: 21, from: 3201, photo: bonito.url, alt: "Bonito — Mato Grosso do Sul" },
];

export const homePlacePath = (slug: string) => `/roteiros-brasil/${slug}`;
export const homeFormatBRL = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
