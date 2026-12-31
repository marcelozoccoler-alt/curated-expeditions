// @vitest-environment node
import { describe, expect, it } from "vitest";
import { buildHomeCriticalCss, injectHome, injectHomeCriticalCss } from "../../scripts/prerender-home";
import { renderHome } from "@/entry-home";

const PAGE = '<html><body><div id="root"></div></body></html>';
const BUILT_PAGE = '<html><head><link rel="stylesheet" crossorigin href="/assets/index-test.css"></head><body><div id="root"></div></body></html>';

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
  it("embuti o estilo essencial sem deixar as outras rotas sem o CSS completo", () => {
    const html = injectHomeCriticalCss(BUILT_PAGE, ".heading-hero{font-weight:600}");
    expect(html).toContain('<style id="home-critical-style">.heading-hero{font-weight:600}</style>');
    expect(html).toContain('id="app-styles" media="print" onload="this.media=\'all\'"');
    expect(html).toContain('if(location.pathname!=="/"){document.getElementById("app-styles").media="all"}');
    expect(html).toContain('<noscript><link rel="stylesheet" crossorigin href="/assets/index-test.css"></noscript>');
  });
  it("gera o CSS essencial com as classes da primeira tela", async () => {
    const css = await buildHomeCriticalCss(renderHome());
    expect(css).toContain(".heading-hero");
    expect(css).toContain(".hero-overlay");
    expect(css).toContain(".container-editorial");
    expect(css.length).toBeLessThan(30_000);
  });
});
