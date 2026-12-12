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

const PHOTO_ASSETS = import.meta.glob<{ url: string }>("@/assets/portfolio-brasil-ia/*.asset.json", { eager: true, import: "default" });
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

const slugify = (s: string) => normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export interface PortfolioPlace { slug: string; r: PortfolioRegion; d: PortfolioDestino; s: PortfolioSub }

/** One page per sub-destination; names shared across states get the state appended so URLs stay unique. */
export const PORTFOLIO_PLACES: PortfolioPlace[] = (() => {
  const all = BRASIL_PORTFOLIO.flatMap((r) => r.destinos.flatMap((d) => d.subs.map((s) => ({ r, d, s }))));
  const count = new Map<string, number>();
  all.forEach(({ s }) => count.set(slugify(s.name), (count.get(slugify(s.name)) ?? 0) + 1));
  return all.map((p) => {
    const base = slugify(p.s.name);
    return { ...p, slug: (count.get(base) ?? 0) > 1 ? `${base}-${slugify(p.d.name)}` : base };
  });
})();

export const placePath = (slug: string) => `/roteiros-brasil/${slug}`;
export const findPlace = (slug?: string) => PORTFOLIO_PLACES.find((p) => p.slug === slug);
export const placeOf = (s: PortfolioSub) => PORTFOLIO_PLACES.find((p) => p.s === s);

/** FAQs built only from the portfolio's own data — nothing invented. */
export const placeFaqs = ({ s, d }: PortfolioPlace) => {
  const days = s.trips.map((t) => t.days).filter((n) => n > 0);
  const prices = s.trips.map((t) => t.from).filter((n): n is number => !!n);
  const faqs: { q: string; a: string }[] = [
    {
      q: `Quantos roteiros a Create Travel tem para ${s.name}?`,
      a: `São ${s.trips.length} ${s.trips.length === 1 ? "roteiro" : "roteiros"} em ${s.name} (${d.name}): ${s.trips.map((t) => t.title).join("; ")}.`,
    },
  ];
  if (days.length)
    faqs.push({
      q: `Quantos dias são necessários para conhecer ${s.name}?`,
      a: Math.min(...days) === Math.max(...days)
        ? `Os roteiros desta coleção têm ${days[0]} dias, e a Create Travel ajusta datas e ritmo ao seu perfil.`
        : `Os roteiros desta coleção vão de ${Math.min(...days)} a ${Math.max(...days)} dias, e a Create Travel ajusta datas e ritmo ao seu perfil.`,
    });
  faqs.push({
    q: `Quanto custa uma viagem para ${s.name}?`,
    a: prices.length
      ? `Os roteiros partem de ${formatBRL(Math.min(...prices))} por pessoa em apartamento duplo, conforme período e hospedagem. Para o valor exato da sua data, consulte nossa equipe.`
      : `Os valores dependem de período e hospedagem — consulte nossa equipe para um orçamento personalizado.`,
  });
  faqs.push({
    q: `A Create Travel personaliza a viagem para ${s.name}?`,
    a: `Sim. A Create Travel é especialista em personalizar viagens: cada roteiro pode ser ajustado em datas, ritmo, hospedagem e experiências, e combinado com outros destinos do Brasil.`,
  });
  return faqs;
};
