import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { DEPARTURES } from "@/pages/EmbarqueComACreate";
import { RETIRED_GROUP_PATHS, isPublishedGroupDeparture } from "@/lib/groupPublication";
import { localGuideGroups } from "@/lib/localGuideGroups";
import { signatureTrips } from "@/lib/signatureTrips";
import { precoDestinos } from "@/lib/precoDestinos";
import { diaryPosts } from "@/lib/diaryPosts";

describe("retirada das saídas até 31/12/2026", () => {
  it("retira dezembro inclusive quando a volta ocorre em janeiro", () => {
    expect(isPublishedGroupDeparture(new Date(2026, 11, 31))).toBe(false);
    expect(isPublishedGroupDeparture(new Date(2027, 0, 1))).toBe(true);
    expect(isPublishedGroupDeparture(new Date(2027, 3, 3))).toBe(true);
  });
  it("mantém apenas saídas a partir de 2027 nos calendários", () => {
    expect(DEPARTURES.length).toBeGreaterThan(0);
    expect(DEPARTURES.every((d) => d.departureDate.getFullYear() >= 2027)).toBe(true);
    expect(DEPARTURES.some((d) => d.href === "/grupos/mendoza-carnaval-06-fevereiro-2027")).toBe(true);
    expect(localGuideGroups.length).toBeGreaterThan(0);
    expect(localGuideGroups.every((g) => g.departures.length > 0 && g.departures.every((d) => d >= "2027-01-01"))).toBe(true);
    expect(signatureTrips.every((g) => g.departureDate >= "2027-01-01")).toBe(true);
  });
  it("retira páginas antigas e seus links de preços, blog e descoberta", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const llms = readFileSync("public/llms.txt", "utf8");
    const full = readFileSync("public/llms-full.txt", "utf8");
    const refs = [...precoDestinos.flatMap((d) => d.grupos.map((g) => g.href)), ...diaryPosts.flatMap((p) => (p.relatedDestinations ?? []).map((d) => d.href))];
    for (const path of RETIRED_GROUP_PATHS) {
      expect(app).not.toContain(`path="${path}"`);
      expect(sitemap).not.toContain(`${path}</loc>`);
      expect(llms).not.toContain(`](${path})`);
      expect(full).not.toContain(`${path}\n`);
      expect(refs).not.toContain(path);
    }
    expect(app).toContain('path="/grupos/mendoza-carnaval-06-fevereiro-2027"');
    expect(app).toContain('path="/viagem/capitais-imperiais-2026"');
  });
});