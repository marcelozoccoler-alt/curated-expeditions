import { describe, expect, it } from "vitest";
import { GRUPOS_JAPAO_SAKURA_2027 } from "../lib/gruposJapaoSakura2027";
import { GRUPOS_LOTE } from "../lib/gruposLote";
import { BRAZILIAN_GROUP_COUNTRIES, getGroupsForTerms } from "../lib/groupsCatalog";

const expected = [
  {
    slug: "japao-sakura-03-abril-2027",
    departureISO: "2027-04-03",
    dates: "03 a 14 de abril de 2027",
    days: 12,
    first: "03/04 (sáb)",
    last: "14/04 (qua)",
    prices: [["7.753,12", ""], ["10.523,58", ""]],
  },
  {
    slug: "japao-sakura-07-abril-2027",
    departureISO: "2027-04-07",
    dates: "07 a 17 de abril de 2027",
    days: 11,
    first: "07/04 (qua)",
    last: "17/04 (sáb)",
    prices: [["6.584,99", ""], ["9.195,21", ""]],
  },
] as const;

describe("Grupos Japão Cerejeiras 2027", () => {
  it("registra as duas saídas uma única vez, com datas e valores dos PDFs", () => {
    expect(GRUPOS_JAPAO_SAKURA_2027).toHaveLength(2);
    for (const item of expected) {
      const group = GRUPOS_JAPAO_SAKURA_2027.find((g) => g.slug === item.slug);
      expect(group).toBeDefined();
      if (!group) continue;
      expect(GRUPOS_LOTE.filter((g) => g.slug === item.slug)).toHaveLength(1);
      expect(group.departureISO).toBe(item.departureISO);
      expect(group.dates).toBe(item.dates);
      expect(group.itin).toHaveLength(item.days);
      expect(group.itin[0][0]).toBe(item.first);
      expect(group.itin.at(-1)?.[0]).toBe(item.last);
      expect(group.prices).toEqual(item.prices);
      expect(group.priceLabels).toEqual(["Apto duplo", "Apto individual"]);
    }
  });

  it("deixa explícito que são produtos terrestres, sem prometer guia desde o Brasil", () => {
    for (const group of GRUPOS_JAPAO_SAKURA_2027) {
      expect(group.landOnly).toBe(true);
      expect(group.air).toBe("Não incluído");
      expect(group.tax).toBe("");
      expect(group.guideLabel).toBe("Acompanhamento no Japão");
      expect(group.not).toContain("Passagem aérea internacional e respectivas taxas");
      expect(group.inc.join(" ")).not.toContain("desde o Brasil");
      expect(JSON.stringify(group)).not.toMatch(/Abreu/i);
    }
  });

  it("inclui os dois grupos na busca por Japão", () => {
    const japan = getGroupsForTerms(["Japão"]).map((g) => g.href);
    for (const group of GRUPOS_JAPAO_SAKURA_2027) {
      expect(BRAZILIAN_GROUP_COUNTRIES[`/grupos/${group.slug}`]).toEqual(["Japão"]);
      expect(japan).toContain(`/grupos/${group.slug}`);
    }
  });
});
