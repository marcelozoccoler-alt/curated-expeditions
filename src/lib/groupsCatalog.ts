// Catálogo unificado de grupos (guia brasileiro + guia local) para busca por DESTINO.
// Usado nas páginas índice de grupos e nos blocos "Grupos nesta região" das páginas
// de destinos e regiões, maximizando descoberta interna e contexto para buscadores/IA.

import { DEPARTURES } from "@/pages/EmbarqueComACreate";
import { localGuideGroups, localGuidePriceLabel } from "@/lib/localGuideGroups";
import { GRUPOS_JAPAO_SAKURA_2027 } from "@/lib/gruposJapaoSakura2027";

/** Países cobertos por cada saída com guia brasileiro (chave = href da página). */
export const BRAZILIAN_GROUP_COUNTRIES: Record<string, string[]> = {
  "/grupos/grecia-maio-2027": ["Grécia"],
  "/grupos/grecia-junho-2027": ["Grécia"],
  "/grupos/escandinavia-agosto-2027": ["Dinamarca", "Noruega", "Suécia"],
  "/grupos/sicilia-malta-23-abril-2027": ["Itália", "Malta"],
  "/grupos/africa-zimbabue-botsuana-junho-2027": ["África do Sul", "Zimbábue", "Botsuana"],
  "/grupos/china-coreia-30-maio-2027": ["China", "Coreia do Sul"],
  "/grupos/suica-norte-italia-09-junho-2027": ["Suíça", "Itália"],
  "/grupos/mendoza-maio-2027": ["Argentina"],
  "/grupos/equador-galapagos-abril-2027": ["Equador"],
  "/grupos/irlanda-escocia-inglaterra-junho-2027": ["Irlanda", "Reino Unido"],
  "/grupos/africa-do-sul-2026": ["África do Sul"],
  "/grupos/africa-do-sul-outubro-2026": ["África do Sul"],
  "/grupos/africa-do-sul-primavera-2026": ["África do Sul"],
  "/grupos/africa-do-sul-reveillon-2027": ["África do Sul"],
  "/grupos/balcas-autenticos-2026": ["Croácia", "Bósnia e Herzegovina", "Montenegro", "Sérvia"],
  "/grupos/benelux-2026": ["Países Baixos", "Bélgica", "Luxemburgo"],
  "/grupos/chile-carretera-austral-2026": ["Chile"],
  "/grupos/china-2026": ["China"],
  "/grupos/china-primavera-2027": ["China"],
  "/grupos/colombia-2026": ["Colômbia"],
  "/grupos/coreia-japao-2026": ["Coreia do Sul", "Japão"],
  "/grupos/coreia-japao-cerejeiras-2027": ["Coreia do Sul", "Japão"],
  "/grupos/japao-sakura-03-abril-2027": ["Japão"],
  "/grupos/japao-sakura-07-abril-2027": ["Japão"],
  "/grupos/croacia-balcas-2026": ["Croácia", "Eslovênia", "Bósnia e Herzegovina", "Montenegro"],
  "/grupos/egito-2026": ["Egito"],
  "/grupos/egito-abril-2027": ["Egito"],
  "/grupos/equador-galapagos-2026": ["Equador"],
  "/grupos/equador-galapagos-carnaval-2027": ["Equador"],
  "/grupos/europa-do-leste-turquia-2026": ["Hungria", "Áustria", "República Tcheca", "Turquia"],
  "/grupos/grecia-2026": ["Grécia"],
  "/grupos/india-sri-lanka-holi-2027": ["Índia", "Sri Lanka"],
  "/grupos/islandia-2026": ["Islândia"],
  "/grupos/laponia-circulo-polar-2027": ["Finlândia", "Noruega"],
  "/grupos/laponia-natal-reveillon-2027": ["Finlândia", "Noruega"],
  "/grupos/jordania-2026": ["Jordânia"],
  "/grupos/lagos-chilenos-carnaval-2027": ["Chile", "Argentina"],
  "/grupos/marrocos-2026": ["Marrocos"],
  "/grupos/marrocos-maio-2027": ["Marrocos"],
  "/grupos/mexico-2026": ["México"],
  "/grupos/nepal-butao-2027": ["Nepal", "Butão"],
  "/grupos/patagonia-chilena-2026": ["Chile"],
  "/grupos/portugal-aldeias-historicas-2026": ["Portugal"],
  "/grupos/portugal-norte-sul-2026": ["Portugal"],
  "/grupos/suica-norte-italia-2026": ["Suíça", "Itália"],
  "/grupos/sul-italia-2026": ["Itália"],
  "/grupos/sul-italia-outubro-2026": ["Itália"],
  "/grupos/tailandia-2026": ["Tailândia"],
  "/grupos/tunisia-carnaval-2027": ["Tunísia"],
  "/grupos/tunisia-junho-2027": ["Tunísia"],
  "/grupos/carretera-austral-abril-2027": ["Chile"],
  "/grupos/caucaso-07-junho-2027": ["Armênia", "Geórgia", "Azerbaijão"],
  "/grupos/caucaso-21-junho-2027": ["Armênia", "Geórgia", "Azerbaijão"],
  "/grupos/sul-italia-junho-2027": ["Itália"],
  "/grupos/lagos-chilenos-julho-2027": ["Chile"],
  "/grupos/lagos-chilenos-maio-2027": ["Chile"],
  "/grupos/lagos-chilenos-junho-2027": ["Chile"],
  "/grupos/sul-italia-maio-2027": ["Itália"],
  "/grupos/sul-italia-31-maio-2027": ["Itália"],
  "/grupos/sul-italia-07-junho-2027": ["Itália"],
  "/grupos/sul-italia-14-junho-2027": ["Itália"],
  "/grupos/croacia-bosnia-montenegro-2027": ["Croácia", "Bósnia e Herzegovina", "Montenegro"],
  "/grupos/escandinavia-junho-2027": ["Dinamarca", "Noruega", "Suécia"],
  "/grupos/ilha-de-pascoa-2027": ["Chile"],
  "/grupos/singapura-tailandia-2027": ["Singapura", "Tailândia"],
  "/grupos/mendoza-carnaval-2027": ["Argentina"],
  "/grupos/mendoza-carnaval-06-fevereiro-2027": ["Argentina"],
  "/grupos/sul-italia-19-abril-2027": ["Itália"],
  "/grupos/lagos-chilenos-abril-2027": ["Chile"],
  "/grupos/escandinavia-abril-2027": ["Dinamarca","Noruega","Suécia"],
  "/grupos/sicilia-malta-maio-2027": ["Itália","Malta"],
  "/grupos/turquia-maio-2027": ["Turquia"],
  "/grupos/caucaso-maio-2027": ["Armênia","Geórgia","Azerbaijão"],
  "/grupos/africa-do-sul-maio-2027": ["África do Sul"],
  "/grupos/china-coreia-junho-2027": ["China","Coreia do Sul"],
  "/grupos/turquia-abril-2027": ["Turquia"],
  "/grupos/turquia-20-abril-2027": ["Turquia"],
  "/grupos/benelux-abril-2027": ["Países Baixos", "Bélgica", "Luxemburgo"],
  "/grupos/portugal-espanha-abril-2027": ["Portugal", "Espanha"],
  "/grupos/japao-maio-2027": ["Japão"],
  "/grupos/japao-27-maio-2027": ["Japão"],
  "/grupos/suica-norte-italia-maio-2027": ["Suíça", "Itália"],
  "/grupos/suica-norte-italia-junho-2027": ["Suíça", "Itália"],
  "/grupos/coreia-do-sul-maio-2027": ["Coreia do Sul"],
  "/grupos/salta-jujuy-carnaval-2027": ["Argentina"],
  "/grupos/turquia-grecia-maio-2027": ["Turquia", "Grécia"],
  "/grupos/egito-jordania-maio-2027": ["Egito", "Jordânia"],
  "/grupos/escandinavia-julho-2027": ["Dinamarca", "Noruega", "Suécia"],
  "/grupos/turquia-2026": ["Turquia"],
  "/grupos/turquia-reveillon-2027": ["Turquia"],
  "/grupos/vietna-laos-camboja-2027": ["Vietnã", "Laos", "Camboja"],
  "/grupos/sicilia-malta-abril-2027": ["Itália", "Malta"],
  "/grupos/baltico-maio-2027": ["Finlândia", "Estônia", "Letônia", "Lituânia"],
  "/grupos/escandinavia-maio-2027": ["Dinamarca", "Noruega", "Suécia"],
  "/grupos/polonia-tchequia-maio-2027": ["Polônia", "República Tcheca"],
  "/grupos/suica-carnaval-2027": ["Suíça", "Itália"],
  "/grupos/mendoza-reveillon-29-dezembro-2026": ["Argentina"],
  "/grupos/mendoza-reveillon-30-dezembro-2026": ["Argentina"],
  "/grupos/turquia-junho-2027": ["Turquia"],
  "/grupos/portugal-maio-2027": ["Portugal"],
  "/grupos/africa-do-sul-carnaval-2027": ["África do Sul"],
  "/grupos/patagonia-chilena-abril-2027": ["Chile"],
  "/grupos/salta-trem-das-nuvens-abril-2027": ["Argentina"],
  "/grupos/sul-italia-24-maio-2027": ["Itália"],
  "/grupos/canada-maio-2027": ["Canadá"],
  "/grupos/turquia-grecia-junho-2027": ["Turquia", "Grécia"],
  "/grupos/patagonia-chilena-junho-2027": ["Chile"],
  "/grupos/mendoza-junho-2027": ["Argentina"],
  "/grupos/croacia-bosnia-montenegro-18-junho-2027": ["Croácia", "Bósnia e Herzegovina", "Montenegro"],
  "/grupos/bulgaria-romenia-junho-2027": ["Bulgária", "Romênia"],
  "/grupos/mendoza-julho-2027": ["Argentina"],
  "/grupos/japao-julho-2027": ["Japão"],
  "/grupos/nova-york-agosto-2027": ["Estados Unidos"],
  "/grupos/lagos-chilenos-setembro-2027": ["Chile"],
  "/grupos/croacia-bosnia-montenegro-setembro-2027": ["Croácia", "Bósnia e Herzegovina", "Montenegro"],
  "/grupos/turquia-setembro-2027": ["Turquia"],
  "/grupos/japao-setembro-2027": ["Japão"],
  "/grupos/china-outubro-2027": ["China"],
};

export type GroupKind = "brasileiro" | "local";

export interface CatalogGroup {
  kind: GroupKind;
  href: string;
  title: string;
  subtitle: string;
  /** Rótulo curto de data (ex.: "Set/26" ou "18 saídas 2027"). */
  dateLabel: string;
  /** Datas de saída em ISO para filtros por mês. */
  departures: string[];
  countries: string[];
  priceLabel: string;
  img?: string;
}

const localCountLabel = (n: number) =>
  n === 1 ? "1 saída garantida" : `${n} saídas garantidas`;

export const catalogGroups: CatalogGroup[] = [
  ...DEPARTURES.map((d) => ({
    kind: "brasileiro" as const,
    href: d.href,
    title: d.title,
    subtitle: d.subtitle,
    dateLabel: d.monthLabel,
    departures: [d.departureDate.toISOString().slice(0, 10)],
    countries: BRAZILIAN_GROUP_COUNTRIES[d.href] ?? [],
    priceLabel: d.fromPrice,
    img: d.img,
  })),
  ...GRUPOS_JAPAO_SAKURA_2027.map((g) => ({
    kind: "brasileiro" as const,
    href: `/grupos/${g.slug}`,
    title: g.title,
    subtitle: g.subtitle,
    dateLabel: "abr/27",
    departures: g.departureISO ? [g.departureISO] : [],
    countries: g.countries,
    priceLabel: `A partir de ${g.sym} ${g.prices[g.priceLabels?.indexOf("Apto duplo") ?? 0]?.[0]} por pessoa (parte terrestre, apto duplo)`,
    img: g.img,
  })),
  ...localGuideGroups.map((g) => ({
    kind: "local" as const,
    href: `/grupos-guia-local/${g.slug}`,
    title: g.title,
    subtitle: g.subtitle,
    dateLabel: localCountLabel(g.departures.length),
    departures: g.departures,
    countries: g.countries,
    priceLabel:
      localGuidePriceLabel(g) === "Sob consulta"
        ? "Valor sob consulta"
        : `A partir de ${localGuidePriceLabel(g)} por pessoa (apto duplo)`,
  })),
];

/** Todos os destinos (países) com grupos disponíveis, ordenados. */
export const catalogCountries = Array.from(
  new Set(catalogGroups.flatMap((g) => g.countries))
).sort((a, b) => a.localeCompare(b, "pt-BR"));

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Grupos que passam por um país/região (busca tolerante a acentos). */
export const getGroupsByCountry = (country: string, kind?: GroupKind) => {
  const target = normalize(country);
  return catalogGroups.filter(
    (g) =>
      (!kind || g.kind === kind) &&
      g.countries.some((c) => normalize(c) === target)
  );
};

/**
 * Grupos relacionados a um conjunto de termos (país, região ou destino).
 * Usado nas páginas de destino e de região para exibir saídas correspondentes.
 */
export const getGroupsForTerms = (terms: string[]) => {
  const targets = terms.map(normalize).filter(Boolean);
  if (targets.length === 0) return [];
  return catalogGroups.filter((g) =>
    g.countries.some((c) => targets.includes(normalize(c)))
  );
};
