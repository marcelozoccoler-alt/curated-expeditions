import { describe, expect, it } from "vitest";
import { GRUPOS_DEZEMBRO_2027 } from "../lib/gruposDezembro2027";
import { GRUPOS_LOTE } from "../lib/gruposLote";
import { BRAZILIAN_GROUP_COUNTRIES, getGroupsForTerms } from "../lib/groupsCatalog";

const cases = [
  ["patagonia-chilena-abril-2027", "21/04 (qua)", "27/04 (ter)", "4.198", "116", "USD 189"],
  ["salta-trem-das-nuvens-abril-2027", "25/04 (dom)", "03/05 (seg)", "2.781", "82", "USD 178"],
  ["sul-italia-24-maio-2027", "24/05 (seg)", "04/06 (sex)", "4.772", "115", "EUR 187"],
  ["canada-maio-2027", "24/05 (seg)", "02/06 (qua)", "5.488", "130", "USD 168"],
  ["turquia-grecia-junho-2027", "10/06 (qui)", "27/06 (dom)", "5.955", "160", "EUR 716"],
  ["mendoza-junho-2027", "16/06 (qua)", "21/06 (seg)", "2.282", "59", "USD 168"],
  ["patagonia-chilena-junho-2027", "16/06 (qua)", "22/06 (ter)", "3.598", "102", "USD 189"],
  ["croacia-bosnia-montenegro-18-junho-2027", "18/06 (sex)", "29/06 (ter)", "4.690", "129", "EUR 615"],
  ["bulgaria-romenia-junho-2027", "27/06 (dom)", "10/07 (sáb)", "4.789", "130", "EUR 620"],
  ["mendoza-julho-2027", "08/07 (qui)", "13/07 (ter)", "2.282", "59", "USD 168"],
  ["japao-julho-2027", "12/07 (seg)", "25/07 (dom)", "7.769", "203", "USD 716"],
  ["lagos-chilenos-setembro-2027", "02/09 (qui)", "10/09 (sex)", "2.656", "70", "USD 160"],
  ["croacia-bosnia-montenegro-setembro-2027", "10/09 (sex)", "21/09 (ter)", "4.598", "126", "EUR 615"],
  ["turquia-setembro-2027", "11/09 (sáb)", "24/09 (sex)", "3.998", "95", "EUR 711"],
  ["japao-setembro-2027", "22/09 (qua)", "05/10 (ter)", "7.757", "208", "USD 716"],
  ["china-outubro-2027", "12/10 (ter)", "26/10 (ter)", "6.300", "161", "USD 690"],
] as const;

describe("Saídas dos documentos recebidos em 03 e 04/12", () => {
  it("cadastra as 17 saídas uma única vez, com datas completas e destino no catálogo", () => {
    expect(GRUPOS_DEZEMBRO_2027).toHaveLength(17);
    expect(new Set(GRUPOS_DEZEMBRO_2027.map((g) => g.slug)).size).toBe(17);
    for (const group of GRUPOS_DEZEMBRO_2027) {
      expect(GRUPOS_LOTE.filter((g) => g.slug === group.slug)).toHaveLength(1);
      expect(BRAZILIAN_GROUP_COUNTRIES[`/grupos/${group.slug}`]).toEqual(group.countries);
      expect(group.itin.length).toBeGreaterThanOrEqual(6);
      expect(group.itin.every(([date]) => /^\d{2}\/\d{2} \(.+\)$/.test(date))).toBe(true);
    }
  });

  it.each(cases)("%s mantém primeira/última data, valor duplo, IOF e taxas", (slug, first, last, price, iof, tax) => {
    const group = GRUPOS_DEZEMBRO_2027.find((g) => g.slug === slug);
    expect(group).toBeDefined();
    if (!group) return;
    expect(group.prices[group.priceLabels ? group.priceLabels.indexOf("Apto duplo") : 1]).toEqual([price, iof]);
    expect(group.tax).toBe(tax);
    expect(group.itin[0][0]).toBe(first);
    expect(group.itin.at(-1)?.[0]).toBe(last);
  });

  it("Nova York mantém quádruplo, triplo, duplo e individual, sem café da manhã", () => {
    const group = GRUPOS_DEZEMBRO_2027.find((g) => g.slug === "nova-york-agosto-2027");
    expect(group?.priceLabels).toEqual(["Apto quádruplo", "Apto triplo", "Apto duplo", "Apto individual"]);
    expect(group?.prices).toEqual([["3.464", "83"], ["3.629", "88"], ["3.959", "99"], ["5.048", "133"]]);
    expect(group?.hotelBreakfast).toBe(false);
    expect(group?.inc).toContain("Hotel de primeira categoria na Times Square, sem café da manhã");
  });

  it("Canadá, Estados Unidos, Bulgária e Romênia passam a aparecer na busca por destino", () => {
    expect(getGroupsForTerms(["Canadá"]).some((g) => g.href === "/grupos/canada-maio-2027")).toBe(true);
    expect(getGroupsForTerms(["Estados Unidos"]).some((g) => g.href === "/grupos/nova-york-agosto-2027")).toBe(true);
    expect(getGroupsForTerms(["Bulgária", "Romênia"]).some((g) => g.href === "/grupos/bulgaria-romenia-junho-2027")).toBe(true);
  });
});
