import data from "@/data/brasilPortfolio.json";

export type PortfolioBlock =
  | { h: string }
  | { k?: string; t: string }
  | { li: { k?: string; t: string }[] }
  | { th: string[]; rows: string[][] };
export interface PortfolioSection { h: string; b: PortfolioBlock[] }
export interface PortfolioTrip {
  title: string;
  days: number;
  facts: { k: string; v: string }[];
  from: number | null;
  secs: PortfolioSection[];
}
export interface PortfolioSub { name: string; lugar: string[]; photo?: string; photoAlt?: string; trips: PortfolioTrip[] }

const PHOTO_ASSETS = import.meta.glob<{ url: string }>("@/assets/portfolio-brasil/*.asset.json", { eager: true, import: "default" });
/** CDN URL of a sub-destination photo, keyed by its file name in the portfolio data. */
export const portfolioPhotoUrl = (file?: string): string | null => {
  if (!file) return null;
  const hit = Object.entries(PHOTO_ASSETS).find(([k]) => k.endsWith(`/${file}.asset.json`));
  return hit?.[1].url ?? null;
};
export interface PortfolioDestino { name: string; subs: PortfolioSub[] }
export interface PortfolioRegion { name: string; intro: string; destinos: PortfolioDestino[] }

export const BRASIL_PORTFOLIO = data as unknown as PortfolioRegion[];

export const DURATION_BUCKETS = [
  { id: "curta", label: "Até 4 dias", test: (d: number) => d > 0 && d <= 4 },
  { id: "media", label: "5 a 7 dias", test: (d: number) => d >= 5 && d <= 7 },
  { id: "longa", label: "8 dias ou mais", test: (d: number) => d >= 8 },
] as const;

export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const tripIntro = (t: PortfolioTrip): string | null => {
  const s = t.secs.find((x) => x.h === "Introdução") ?? t.secs.find((x) => x.h === "");
  const b = s?.b.find((x) => "t" in x && !("k" in x && x.k)) as { t: string } | undefined;
  return b?.t ?? null;
};

export const tripSearchText = (t: PortfolioTrip, r: string, d: string, s: string) =>
  normalize([t.title, r, d, s, ...t.facts.map((f) => f.v), tripIntro(t) ?? ""].join(" "));

export const allTrips = () =>
  BRASIL_PORTFOLIO.flatMap((r) =>
    r.destinos.flatMap((d) => d.subs.flatMap((s) => s.trips.map((t) => ({ r, d, s, t })))),
  );

export const formatBRL = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
