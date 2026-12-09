import { describe, expect, it } from "vitest";
import { allTrips, BRASIL_PORTFOLIO } from "@/lib/brasilPortfolio";

const money = (v: string) => { const m = v.match(/R\$\s*([\d.]+)/); return m ? Number(m[1].replace(/\./g, "")) : null; };
const json = JSON.stringify(BRASIL_PORTFOLIO);

describe("Portfólio Brasil", () => {
  it("tem exatamente 311 roteiros em 4 regiões", () => {
    expect(allTrips()).toHaveLength(311);
    expect(BRASIL_PORTFOLIO.map((r) => r.name)).toEqual(["Nordeste", "Norte e Amazônia", "Centro-Oeste", "Sudeste e Sul"]);
  });
  it("não cita operadoras, códigos, kit, seguro viagem nem plano de pagamento", () => {
    for (const re of [/Freeway/i, /\bPisa\b/i, /\bVenturas\b/i, /\b(FW|PI|VV)-\d/, /\bkits?\b/i, /seguro viagem/i, /10x/i, /25% de entrada/i, /sem juros/i, /DOCX/i])
      expect(json).not.toMatch(re);
  });
  it("preço 'a partir de' é o menor valor duplo da tabela", () => {
    for (const { t } of allTrips()) {
      const duplos: number[] = [];
      for (const s of t.secs) for (const b of s.b) if ("th" in b) {
        const idx = b.th.map((h, i) => (/^(duplo|dbl)/i.test(h) ? i : -1)).filter((i) => i >= 0);
        for (const r of b.rows) { if (/^(adicional|suplemento)/i.test(r[0] ?? "")) continue; for (const i of idx) { const v = money(r[i] ?? ""); if (v) duplos.push(v); } }
      }
      if (duplos.length && t.from) expect(t.from, t.title).toBe(Math.min(...duplos));
    }
  });
  it("regras específicas", () => {
    const trips = allTrips();
    expect(trips.some(({ t }) => t.from === 3601)).toBe(true);
    const ciclo = trips.find(({ t }) => /Cicloturismo.*Itacaré/.test(t.title))!.t;
    expect(ciclo.facts.map((f) => f.v).join(" ")).toMatch(/8 dias \/ 7 noites/);
    expect(ciclo.facts.map((f) => f.v).join(" ")).toMatch(/3\/5/);
    expect(trips.find(({ t }) => /Corumbau/.test(t.title))!.s.name).toBe("Corumbau");
    expect(trips.some(({ t }) => /Full Experience/.test(t.title) && t.days === 8)).toBe(false);
    expect(trips.every(({ t }) => JSON.stringify(t.secs).toLowerCase().includes("propriedade"))).toBe(true);
  });
});

import { PORTFOLIO_PLACES, placeFaqs } from "@/lib/brasilPortfolio";
describe("Páginas por lugar", () => {
  it("cada lugar tem endereço único e todos os roteiros aparecem em alguma página", () => {
    const slugs = PORTFOLIO_PLACES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(PORTFOLIO_PLACES.reduce((n, p) => n + p.s.trips.length, 0)).toBe(311);
  });
  it("preço da pergunta frequente é o menor 'a partir de' do lugar", () => {
    for (const p of PORTFOLIO_PLACES) {
      const prices = p.s.trips.map((t) => t.from).filter((n): n is number => !!n);
      const a = placeFaqs(p).find((f) => f.q.startsWith("Quanto custa"))!.a;
      if (prices.length) expect(a).toContain(`R$ ${Math.min(...prices).toLocaleString("pt-BR")}`);
      else expect(a).toMatch(/consulte nossa equipe/);
    }
  });
});
