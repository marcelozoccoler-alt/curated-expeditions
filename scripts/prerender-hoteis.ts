import type { Plugin, ResolvedConfig } from "vite";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import {
  LUXURY_HOTELS, HOTEL_REGIONS, HOTEL_PORTFOLIO_NAME, HOTEL_PORTFOLIO_DESCRIPTION,
  HOTEL_INTRO, HOTEL_CLOSING, HOTEL_QUOTE_LINE, hotelPath, hotelDescription, relatedHotels,
  HOTEL_INDEX_URL, hotelDataUrl, type HotelCardData, type HotelPageData,
} from "../src/lib/hoteisLuxoContent";

const SITE = "https://createtravel.tur.br";
/** Comporta o diretório completo (até 1.568 hotéis além das fichas existentes); a publicação aceita 50 mil arquivos. */
export const MAX_HOTEL_PAGES = 2000;
const esc = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const p = (s: string) => `<p>${esc(s)}</p>`;
const link = (path: string, name: string) => `<a href="${esc(path)}">${esc(name)}</a>`;

const ASSET_DIR = resolve(__dirname, "../src/assets/hoteis-luxo");
let photoUrls: Map<string, string> | undefined;
/** Endereço da foto oficial, pelo nome do arquivo registrado nos dados; null quando não há foto. */
export const hotelPhotoUrl = (file?: string): string | null => {
  photoUrls ??= new Map(readdirSync(ASSET_DIR).filter(f => f.endsWith(".asset.json")).map(f =>
    [f.replace(/\.asset\.json$/, ""), JSON.parse(readFileSync(join(ASSET_DIR, f), "utf8")).url as string]));
  return (file && photoUrls.get(file)) || null;
};

/** Dados que o navegador baixa: um índice leve e um arquivo por hotel, para a ficha não carregar o catálogo inteiro. */
export function hotelDataFiles(): Map<string, HotelCardData[] | HotelPageData> {
  const files = new Map<string, HotelCardData[] | HotelPageData>();
  files.set(HOTEL_INDEX_URL, LUXURY_HOTELS.map(({ slug, name, city, country, region, types, subtitle, photos }) => {
    const url = hotelPhotoUrl(photos[0]?.file);
    return { slug, name, city, country, region, types, subtitle, ...(url ? { photo: { url, alt: photos[0].alt } } : {}) };
  }));
  for (const h of LUXURY_HOTELS) files.set(hotelDataUrl(h.slug), {
    ...h,
    photos: h.photos.flatMap(({ file, alt, credit }) => {
      const url = hotelPhotoUrl(file);
      return url ? [{ url, alt, ...(credit ? { credit } : {}) }] : [];
    }),
    related: relatedHotels(h).map(({ slug, name, city }) => ({ slug, name, city })),
  });
  return files;
}

export function hotelStaticPages() {
  if (LUXURY_HOTELS.length + 1 > MAX_HOTEL_PAGES) throw new Error("Hotel prerender page limit exceeded");
  const closing = p(HOTEL_CLOSING) + p(HOTEL_QUOTE_LINE) + link("/contato", "Consultar nossa equipe");
  return [
    {
      path: "/hoteis-de-luxo", data: HOTEL_INDEX_URL, title: `${HOTEL_PORTFOLIO_NAME} | Create Travel`, description: HOTEL_PORTFOLIO_DESCRIPTION,
      body: `<h1>${esc(HOTEL_PORTFOLIO_NAME)}</h1>` + HOTEL_INTRO.map(p).join("") +
        HOTEL_REGIONS.map(r => `<section><h2>${esc(r)}</h2><ul>${LUXURY_HOTELS.filter(h => h.region === r).map(h =>
          `<li>${link(hotelPath(h.slug), `${h.name} · ${h.city} · ${h.country}`)}${p(h.subtitle)}</li>`).join("")}</ul></section>`).join("") + closing,
    },
    ...LUXURY_HOTELS.map(h => ({
      path: hotelPath(h.slug), data: hotelDataUrl(h.slug), title: `${h.name}, ${h.city}: hotel de luxo | Create Travel`, description: hotelDescription(h),
      body: `<nav>${link("/hoteis-de-luxo", HOTEL_PORTFOLIO_NAME)}</nav><h1>${esc(h.name)}</h1>` +
        p(`${h.region} · ${h.country} · ${h.city}`) + p(h.subtitle) + (h.notice ? p(h.notice) : "") + p(h.intro) +
        `<section><h2>O lugar</h2>${h.lugar.map(p).join("")}</section>` +
        `<section><h2>A propriedade</h2>${h.propriedade.map(s => `<h3>${esc(s.h)}</h3>${s.t.map(p).join("")}`).join("")}</section>` +
        closing + `<section><h2>Outras propriedades do portfólio</h2>${relatedHotels(h).map(x => link(hotelPath(x.slug), `${x.name} · ${x.city}`)).join(" ")}</section>`,
    })),
  ];
}

export function renderHotelHtml(template: string, page: ReturnType<typeof hotelStaticPages>[number]) {
  const url = SITE + page.path;
  const ld = { "@context": "https://schema.org", "@type": "WebPage", name: page.title, description: page.description, url };
  return template.replace(/<html lang="[^"]*">/, '<html lang="pt-BR">')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}">`)
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<meta (?:property="og:|name="twitter:)(?:title|description|url)"[^>]*>/g, "")
    .replace("</head>", `<link rel="preload" as="fetch" type="application/json" crossorigin href="${page.data}"><link rel="canonical" href="${url}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${url}"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root"><main>${page.body}</main></div>`);
}

export function prerenderHotels(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "prerender-hotels", configResolved(c) { config = c; },
    configureServer(server) {
      let files: ReturnType<typeof hotelDataFiles> | undefined;
      server.middlewares.use((req, res, next) => {
        const body = req.url?.startsWith("/dados/hoteis-luxo/") && (files ??= hotelDataFiles()).get(req.url.split("?")[0]);
        if (!body) return next();
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify(body));
      });
    },
    closeBundle() {
      if (config.command !== "build") return;
      const out = resolve(config.root, config.build.outDir);
      const template = readFileSync(join(out, "index.html"), "utf8");
      for (const [path, body] of hotelDataFiles()) {
        const file = join(out, path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, JSON.stringify(body));
      }
      const pages = hotelStaticPages();
      for (const page of pages) {
        const dir = join(out, page.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), renderHotelHtml(template, page));
      }
      console.log(`[prerender-hotels] wrote ${pages.length} static pages`);
    },
  };
}