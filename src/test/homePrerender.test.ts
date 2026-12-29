// @vitest-environment node
import { describe, expect, it } from "vitest";
import { injectHome } from "../../scripts/prerender-home";
import { renderHome } from "@/entry-home";

const PAGE = '<html><body><div id="root"></div></body></html>';

describe("home pronta no HTML", () => {
  it("traz o título e o menu em português já no HTML", () => {
    const html = injectHome(PAGE, renderHome());
    expect(html).toContain("Create Travel — Viagens Sob Medida e Grupos com Guia Brasileiro");
    expect(html).toContain(">Destinos</a>");
  });
  it("deixa vazia a área das outras páginas, que usam o mesmo arquivo", () => {
    expect(injectHome(PAGE, "<h1>Home</h1>")).toContain('<div id="root"></div><template id="home-html">');
  });
  it("interrompe a publicação se a home sair sem título", () => {
    expect(() => injectHome(PAGE, "<div></div>")).toThrow();
  });
});
