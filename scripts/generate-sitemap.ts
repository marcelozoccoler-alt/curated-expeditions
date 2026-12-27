/**
 * Generates public/sitemap.xml from the destination library and SEO rules.
 * Run via:  bun run scripts/generate-sitemap.ts
 *
 * Lists all indexable canonical URLs:
 *  - / (home)
 *  - /destinos (+ pagination)
 *  - /destinos?c=<continent> (+ pagination)
 *  - /destinos?tags=<single-tag> (+ pagination)
 *  - /destinos/<slug> for every destination
 */
import { RETIRED_GROUP_PATHS } from "../src/lib/groupPublication";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { destinations } from "../src/lib/destinations";
import { CONTINENTS, TAGS, CONTACT } from "../src/lib/types";
import { regions } from "../src/lib/regions";
import { stays } from "../src/lib/stays";
import hoteisLuxo from "../src/data/hoteisLuxo.json";
import { niches } from "../src/lib/niches";
import { brazilStates } from "../src/lib/brazilStates";
import { diaryPosts } from "../src/lib/diaryPosts";
import { pacotes } from "../src/lib/comercialPacotes";
import { riverCruises } from "../src/lib/riverCruises";
import { localGuideGroups } from "../src/lib/localGuideGroups";
import { BRAZIL_GUIDE_SLUGS } from "../src/lib/brazilGuides";
import { faqTopics } from "../src/lib/faqHub";
import { precoDestinos } from "../src/lib/precoDestinos";
import { VIAGEM_PATH, CIDADES } from "../src/lib/viagens/capitaisImperiais";
import { BRAZIL_PACKAGES, pkgPath } from "../src/lib/brazilPackage";


const __dirname = dirname(fileURLToPath(import.meta.url));
const PAGE_SIZE = 12;
const DOMAIN = CONTACT.domain.replace(/\/$/, "");

type Url = { loc: string; priority: number; changefreq: string };

const urls: Url[] = [];

const seen = new Set<string>();
const push = (path: string, priority = 0.5, changefreq = "weekly") => {
  // Normaliza barra final (evita URLs redirecionadas / duplicadas no Search Console)
  const clean = path.length > 1 ? path.replace(/\/$/, "") : path;
  // XML-escape & for query strings
  const loc = `${DOMAIN}${clean}`.replace(/&/g, "&amp;");
  if (seen.has(loc)) return;
  seen.add(loc);
  urls.push({ loc, priority, changefreq });
};

// Home
push("/", 1.0, "weekly");

// Destinos root + pagination
const total = destinations.length;
const rootPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
push("/destinos", 0.9, "weekly");

// Per continent
for (const c of CONTINENTS) {
  const count = destinations.filter(
    (d) => d.continent.toLowerCase() === c.name.toLowerCase()
  ).length;
  if (count === 0) continue;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  push(`/destinos?c=${c.id}`, 0.8);
}

// Per single tag
for (const t of TAGS) {
  const count = destinations.filter((d) => d.tags.includes(t.id)).length;
  if (count === 0) continue;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  push(`/destinos?tags=${t.id}`, 0.7);
}

// Individual destinations
for (const d of destinations) {
  push(`/destinos/${d.slug}`, 0.8, "monthly");
}

// Experiências index + per tag (with pagination)
push("/experiencias", 0.8, "weekly");
for (const t of TAGS) {
  const count = destinations.filter((d) => d.tags.includes(t.id)).length;
  if (count === 0) continue;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  push(`/experiencias/${t.id}`, 0.7);
}

// Hospedagens
push("/hospedagens", 0.8, "weekly");
for (const s of stays) push(`/hospedagens/${s.slug}`, 0.7, "monthly");
push("/hoteis-de-luxo", 0.8, "weekly");
for (const h of hoteisLuxo as { slug: string }[]) push(`/hoteis-de-luxo/${h.slug}`, 0.7, "monthly");

// Guias autorais
push("/guias", 0.8, "weekly");
for (const n of niches) push(`/guias/${n.slug}`, 0.8, "monthly");

// Short SEO regional landings (/:regionSlug)
for (const r of regions) push(`/${r.slug}`, 0.9, "weekly");

// Static pages
push("/sobre", 0.5, "monthly");
push("/contato", 0.5, "monthly");

// Brasil — landings temáticas + estados
push("/brasil-aventura", 0.85, "weekly");
push("/brasil-vivo", 0.85, "weekly");
push("/crie-seu-grupo", 0.85, "weekly");
push("/brasil", 0.85, "weekly");
for (const s of brazilStates) push(`/brasil/${s.slug}`, 0.7, "monthly");

// Grupos com guia brasileiro — roteiros 2026/2027
const GRUPOS = [
  "grecia-maio-2027",
  "grecia-junho-2027",
  "escandinavia-agosto-2027",
  "sicilia-malta-23-abril-2027",
  "africa-zimbabue-botsuana-junho-2027",
  "china-coreia-30-maio-2027",
  "suica-norte-italia-09-junho-2027",
  "mendoza-maio-2027",
  "equador-galapagos-abril-2027",
  "irlanda-escocia-inglaterra-junho-2027",
  "mendoza-carnaval-2027",
  "mendoza-carnaval-06-fevereiro-2027",
  "sul-italia-19-abril-2027",
  "lagos-chilenos-abril-2027",
  "escandinavia-abril-2027",
  "sicilia-malta-maio-2027",
  "turquia-maio-2027",
  "caucaso-maio-2027",
  "africa-do-sul-maio-2027",
  "china-coreia-junho-2027",
  "turquia-abril-2027",
  "turquia-20-abril-2027",
  "benelux-abril-2027",
  "portugal-espanha-abril-2027",
  "japao-maio-2027",
  "japao-27-maio-2027",
  "suica-norte-italia-maio-2027",
  "suica-norte-italia-junho-2027",
  "coreia-do-sul-maio-2027",
  "salta-jujuy-carnaval-2027",
  "turquia-grecia-maio-2027",
  "egito-jordania-maio-2027",
  "escandinavia-julho-2027",
  "africa-do-sul-2026",
  "africa-do-sul-outubro-2026",
  "africa-do-sul-primavera-2026",
  "africa-do-sul-reveillon-2027",
  "africa-do-sul-reveillon-cape-town-2027",
  "balcas-autenticos-2026",
  "benelux-2026",
  "chile-carretera-austral-2026",
  "china-2026",
  "china-primavera-2027",
  "colombia-2026",
  "coreia-japao-2026",
  "coreia-japao-cerejeiras-2027",
  "japao-sakura-03-abril-2027",
  "japao-sakura-07-abril-2027",
  "croacia-balcas-2026",
  "egito-2026",
  "equador-galapagos-2026",
  "equador-galapagos-carnaval-2027",
  "europa-do-leste-turquia-2026",
  "grecia-2026",
  "india-sri-lanka-holi-2027",
  "islandia-2026",
  "laponia-circulo-polar-2027",
  "laponia-natal-reveillon-2027",
  "jordania-2026",
  "lagos-chilenos-carnaval-2027",
  "marrocos-2026",
  "marrocos-maio-2027",
  "mexico-2026",
  "nepal-butao-2027",
  "patagonia-chilena-2026",
  "portugal-aldeias-historicas-2026",
  "portugal-norte-sul-2026",
  "suica-norte-italia-2026",
  "sul-italia-2026",
  "sul-italia-outubro-2026",
  "tailandia-2026",
  "turquia-2026",
  "turquia-reveillon-2027",
  "tunisia-carnaval-2027",
  "tunisia-junho-2027",
  "carretera-austral-abril-2027",
  "caucaso-07-junho-2027",
  "caucaso-21-junho-2027",
  "sul-italia-junho-2027",
  "lagos-chilenos-julho-2027",
  "sul-italia-maio-2027",
  "sul-italia-31-maio-2027",
  "sul-italia-07-junho-2027",
  "sul-italia-14-junho-2027",
  "lagos-chilenos-maio-2027",
  "lagos-chilenos-junho-2027",
  "croacia-bosnia-montenegro-2027",
  "escandinavia-junho-2027",
  "ilha-de-pascoa-2027",
  "singapura-tailandia-2027",
  "egito-abril-2027",
  "vietna-laos-camboja-2027",
  "sicilia-malta-abril-2027",
  "baltico-maio-2027",
  "escandinavia-maio-2027",
  "polonia-tchequia-maio-2027",
  "suica-carnaval-2027",
  "mendoza-reveillon-29-dezembro-2026",
  "mendoza-reveillon-30-dezembro-2026",
  "turquia-junho-2027",
  "portugal-maio-2027",
  "africa-do-sul-carnaval-2027",
];
push("/embarque-com-a-create", 0.9, "weekly");
push("/carnaval-2027", 0.9, "weekly");
push("/japao-cerejeiras-2027", 0.9, "weekly");

// High-intent commercial landing pages
push("/roteiro-sob-medida", 0.95, "weekly");
push("/quanto-custa", 0.9, "weekly");
push("/livro-autoral", 0.8, "weekly");
push(VIAGEM_PATH, 0.7, "weekly");
for (const c of CIDADES) push(`${VIAGEM_PATH}/${c.slug}`, 0.6, "weekly");
for (const d of precoDestinos) push(`/quanto-custa/${d.slug}`, 0.85, "weekly");
push("/perguntas-frequentes", 0.9, "weekly");
// FAQ dinâmico por continente/região e por experiência
for (const t of faqTopics) push(`/perguntas-frequentes/${t.kind}/${t.slug}`, 0.7, "weekly");
push("/depoimentos", 0.8, "monthly");
push("/grupos-guia-brasileiro", 0.95, "weekly");
push("/create-signature", 0.95, "weekly");
push("/lua-de-mel-personalizada", 0.9, "weekly");
for (const g of GRUPOS.filter((slug) => !RETIRED_GROUP_PATHS.includes(`/grupos/${slug}`))) push(`/grupos/${g}`, 0.85, "monthly");

// Grupos com guia local (saídas garantidas)
push("/grupos-guia-local", 0.95, "weekly");
for (const g of localGuideGroups) push(`/grupos-guia-local/${g.slug}`, 0.85, "monthly");


// Cruzeiros fluviais AmaWaterways
push("/cruzeiros-fluviais", 0.9, "weekly");
for (const c of riverCruises) push(`/cruzeiros-fluviais/${c.slug}`, 0.85, "monthly");

// Diário editorial
push("/diario", 0.9, "weekly");
for (const cat of ["cultura", "destino", "natureza", "roteiro", "curiosidades"]) {
  push(`/diario/categoria/${cat}`, 0.7, "weekly");
}
for (const p of diaryPosts) push(`/diario/${p.slug}`, 0.8, "monthly");


// Pacotes comerciais (alta intenção)
for (const p of pacotes) push(`/pacote/${p.slug}`, 0.9, "monthly");



// Multilingual incoming landing pages (target foreigners searching Brazil).
for (const pk of BRAZIL_PACKAGES) for (const lang of ["es", "en"] as const) push(pkgPath(pk, lang), 0.9, "monthly");
// Destination detail URLs /incoming/:slug redirect to /brazil-guides/:slug,
// so only the hub pages are listed here.
const INCOMING_LANGS = ["en", "es", "it", "de"] as const;
for (const lang of INCOMING_LANGS) {
  push(`/${lang}/incoming`, 0.9, "weekly");
  push(`/${lang}`, 0.85, "weekly");
}

// Novos mercados de origem: Incoming traduzido (conteúdo de destino em EN)
const INCOMING_EXTRA_LANGS = ["ja", "ko", "zh", "ar", "he"] as const;
for (const lang of INCOMING_EXTRA_LANGS) {
  push(`/${lang}/incoming`, 0.85, "weekly");
  push(`/${lang}`, 0.8, "weekly");
}

// Landing pages de conversão — destinos do Brasil (PT + multilíngue)
const BRASIL_LANDING_SLUGS = [
  "amazonia",
  "pantanal",
  "lencois-maranhenses",
  "rio-de-janeiro",
  "bonito",
  "foz-do-iguacu",
  "bahia",
  "fernando-de-noronha",
] as const;
push("/crie-sua-viagem", 0.9, "weekly");
for (const s of BRASIL_LANDING_SLUGS) {
  push(`/crie-sua-viagem/brasil/${s}`, 0.9, "monthly");
  for (const lang of ["en", "es"] as const) {
    push(`/${lang}/plan-your-trip/${s}`, 0.85, "monthly");
  }
}

// Multilingual variants of key landing pages
const LOCALIZED_PATHS = [
  "brasil-vivo",
  "brasil-aventura",
  "crie-seu-grupo",
  "embarque-com-a-create",
] as const;
for (const lang of INCOMING_LANGS) {
  for (const p of LOCALIZED_PATHS) push(`/${lang}/${p}`, 0.75, "weekly");
}

// Guias autorais do Brasil (hub + guias) nos 5 idiomas
push("/guias-brasil", 0.9, "weekly");
for (const s of BRAZIL_GUIDE_SLUGS) push(`/guias-brasil/${s}`, 0.85, "monthly");
for (const lang of INCOMING_LANGS) {
  push(`/${lang}/brazil-guides`, 0.85, "weekly");
  for (const s of BRAZIL_GUIDE_SLUGS) {
    push(`/${lang}/brazil-guides/${s}`, 0.8, "monthly");
  }
}




const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const outPath = resolve(__dirname, "../public/sitemap.xml");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, xml, "utf8");

console.log(`✅ sitemap.xml: ${urls.length} URLs → ${outPath}`);
