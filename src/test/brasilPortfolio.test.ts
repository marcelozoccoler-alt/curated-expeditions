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
  it("Pantanal Sul e Serra do Amolar não usa a taxa de R$ 150 como preço do pacote", () => {
    const trips = allTrips().filter(({ t }) => t.title === "Pantanal Sul e Serra do Amolar" || t.title === "Feriados — Pantanal Sul e Serra do Amolar");
    expect(trips).toHaveLength(2);
    for (const { t } of trips) expect(t.from, t.title).toBeNull();
  });
  it("o título público do cruzeiro no Pantanal não contém anotação interna", () => {
    const cruise = allTrips().find(({ t }) => t.title.startsWith("Cruzeiro no Pantanal — Porto Jofre x Corumbá"));
    expect(cruise?.t.title).toBe("Cruzeiro no Pantanal — Porto Jofre x Corumbá");
    expect(allTrips().every(({ t }) => !t.title.includes("(slug:"))).toBe(true);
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

describe("Correções 2 do portfólio", () => {
  const trips = () => allTrips().map(({ t }) => t);
  it("os dois Jalapão Volta Completa têm Dia 1 a Dia 6 sem pular", () => {
    for (const title of ["Jalapão — Volta Completa", "Jalapão Volta Completa"]) {
      const t = trips().find((x) => x.title === title)!;
      const dias = JSON.stringify(t.secs).match(/Dia \d/g)!;
      expect([...new Set(dias)]).toEqual(["Dia 1", "Dia 2", "Dia 3", "Dia 4", "Dia 5", "Dia 6"]);
    }
  });
  it("cruzeiro não lista Bebidas como não incluído", () => {
    const t = trips().find((x) => x.title === "Cruzeiro no Pantanal — Porto Jofre x Corumbá")!;
    const sec = JSON.stringify(t.secs.find((s) => s.h === "O que não inclui"));
    expect(sec).not.toContain('"t":"Bebidas"');
    expect(sec).toMatch(/contraditórias; consulte nossa equipe/);
  });
  it("roteiros sem preço não citam a linha 'Preço a partir de'", () => {
    for (const t of trips().filter((x) => x.from == null)) {
      expect(JSON.stringify(t.secs)).not.toContain("Preço a partir de");
    }
  });
});
