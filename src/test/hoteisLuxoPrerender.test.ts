// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { hotelDataFiles, hotelPhotoUrl, hotelStaticPages, MAX_HOTEL_PAGES, renderHotelHtml } from "../../scripts/prerender-hoteis";
import { HOTEL_INDEX_URL, hotelDataUrl, LUXURY_HOTELS, hotelPath, relatedHotels, type HotelPageData } from "../lib/hoteisLuxoContent";

describe("Descoberta do portfólio de hotéis", () => {
  it("publica uma página por hotel com o contexto verificado e links internos no HTML sem JavaScript", () => {
    const pages = hotelStaticPages();
    expect(pages).toHaveLength(1077);
    const index = pages.find(p => p.path === "/hoteis-de-luxo")!;
    for (const hotel of LUXURY_HOTELS) {
      expect(index.body).toContain(`href="${hotelPath(hotel.slug)}"`);
      const page = pages.find(p => p.path === hotelPath(hotel.slug))!;
      expect(page).toBeDefined();
      expect(page.body).toContain(hotel.intro.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"));
      expect(page.body).toContain('href="/hoteis-de-luxo"');
      const html = renderHotelHtml('<html lang="pt"><head><title>Home</title><meta name="description" content="Home"></head><body><div id="root"></div></body></html>', page);
      expect(html).toContain(`rel="canonical" href="https://createtravel.tur.br${hotelPath(hotel.slug)}"`);
    }
  });
  it("a página de um hotel baixa só a própria ficha, sem o catálogo inteiro", () => {
    const files = hotelDataFiles();
    expect(files.size).toBe(LUXURY_HOTELS.length + 1);
    expect(files.get(HOTEL_INDEX_URL)).toHaveLength(LUXURY_HOTELS.length);
    for (const h of LUXURY_HOTELS) {
      const page = files.get(hotelDataUrl(h.slug)) as HotelPageData;
      expect(page.intro).toBe(h.intro);
      expect(page.photos.map(p => p.url), h.slug).toEqual(h.photos.map(p => hotelPhotoUrl(p.file)));
      expect(JSON.stringify(page).length, h.slug).toBeLessThan(20_000);
    }
    for (const f of ["src/pages/HotelLuxo.tsx", "src/pages/HoteisLuxo.tsx", "src/lib/hoteisLuxo.ts", "src/lib/hoteisLuxoShared.ts"])
      expect(readFileSync(f, "utf8"), f).not.toMatch(/hoteisLuxoContent|hoteisLuxo\.json/);
  });
  it("comporta o diretório completo sem se aproximar do limite de arquivos da publicação", () => {
    // 336 fichas anteriores à ampliação + 1.568 endereços de hotéis do diretório + índice.
    expect(MAX_HOTEL_PAGES).toBeGreaterThanOrEqual(336 + 1568 + 1);
    expect(MAX_HOTEL_PAGES).toBeLessThan(50_000 / 10);
  });
  it("recomenda somente outras propriedades do mesmo país ou região", () => {
    for (const h of LUXURY_HOTELS) {
      const related = relatedHotels(h);
      expect(related).toHaveLength(Math.min(6, LUXURY_HOTELS.filter(x => x.slug !== h.slug && (x.country === h.country || x.region === h.region)).length));
      for (const r of related) {
        expect(r.slug).not.toBe(h.slug);
        expect(r.country === h.country || r.region === h.region).toBe(true);
      }
    }
  });
  it("não promete serviços sem confirmação durante a restauração do Burj Al Arab", () => {
    const hotel = LUXURY_HOTELS.find(h => h.slug === "jumeirah-burj-al-arab")!;
    expect(hotel.notice).toContain("sem data confirmada de reabertura");
    expect(hotel.propriedade.map(s => s.h)).not.toContain("Gastronomia");
  });
});
