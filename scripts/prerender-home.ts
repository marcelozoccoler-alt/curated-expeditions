import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import postcss, { type AcceptedPlugin } from "postcss";
import tailwindcss, { type Config as TailwindConfig } from "tailwindcss";
import autoprefixer from "autoprefixer";
import { transform } from "esbuild";
import { createRequire } from "node:module";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const EMPTY_ROOT = '<div id="root"></div>';
const APP_STYLESHEET = /<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="\/assets\/)[^>]*>/;

/** Gera apenas o CSS usado pela home estática, com a mesma configuração do site. */
export const buildHomeCriticalCss = async (home: string, root = process.cwd()) => {
  const require = createRequire(resolve(root, "package.json"));
  const loadConfig = require("tailwindcss/loadConfig") as (path: string) => TailwindConfig;
  const tailwindConfig = loadConfig(resolve(root, "tailwind.config.ts"));
  const sourcePath = resolve(root, "src/index.css");
  // O Tailwind 3 declara sua cópia interna do PostCSS; em execução, os plugins
  // usam a mesma API da versão principal do projeto.
  const plugins = [
    tailwindcss({ ...tailwindConfig, content: [{ raw: home, extension: "html" }] }),
    autoprefixer(),
  ] as unknown as AcceptedPlugin[];
  const result = await postcss(plugins).process(readFileSync(sourcePath, "utf8"), { from: sourcePath });
  const minified = await transform(result.css, { loader: "css", minify: true, target: "es2020" });
  return minified.code;
};

/**
 * Na home, o CSS essencial já acompanha o HTML e o restante deixa de bloquear a
 * primeira pintura. Nas outras rotas, o script imediato devolve o comportamento
 * normal ao mesmo arquivo, que também serve de fallback para elas.
 */
export const injectHomeCriticalCss = (html: string, criticalCss: string) => {
  const stylesheet = html.match(APP_STYLESHEET)?.[0];
  if (!stylesheet) throw new Error("[prerender-home] folha de estilo principal não encontrada");
  const asyncStylesheet = stylesheet.replace(
    "<link ",
    '<link id="app-styles" media="print" onload="this.media=\'all\'" ',
  );
  return html.replace(stylesheet, () =>
    `<style id="home-critical-style">${criticalCss}</style>${asyncStylesheet}` +
    '<script>if(location.pathname!=="/"){document.getElementById("app-styles").media="all"}</script>' +
    `<noscript>${stylesheet}</noscript>`,
  );
};

/**
 * O index.html também atende os endereços sem página própria. Por isso a home fica
 * num <template> inerte e só entra na tela quando o endereço é mesmo "/".
 */
export const injectHome = (html: string, home: string) => {
  if (!html.includes(EMPTY_ROOT)) throw new Error("[prerender-home] #root vazio não encontrado no index.html");
  if (!home.includes("<h1")) throw new Error("[prerender-home] a home foi gerada sem o título principal");
  return html.replace(EMPTY_ROOT, () => `${EMPTY_ROOT}<template id="home-html">${home}</template><script>if(location.pathname==="/"){var r=document.getElementById("root");r.setAttribute("data-home","");r.appendChild(document.getElementById("home-html").content.cloneNode(true))}</script>`);
};

/** Entrega a primeira tela da home pronta no HTML, sem esperar o JavaScript. */
export function prerenderHome(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "prerender-home",
    apply: "build",
    configResolved(c) { config = c; },
    closeBundle: {
      // Depois dos outros geradores, que usam o index.html original como modelo.
      order: "post",
      sequential: true,
      async handler() {
        const outDir = resolve(config.root, config.build.outDir);
        const ssrDir = resolve(config.root, "node_modules/.home-ssr");
        try {
          await build({
            root: config.root,
            mode: config.mode,
            configFile: false,
            publicDir: false,
            logLevel: "error",
            plugins: [react()],
            resolve: { alias: { "@": resolve(config.root, "src") } },
            ssr: { noExternal: ["react-helmet-async"] },
            build: { ssr: "src/entry-home.tsx", outDir: ssrDir, emptyOutDir: true, rollupOptions: { output: { entryFileNames: "home.mjs" } } },
          });
          const { renderHome } = await import(pathToFileURL(join(ssrDir, "home.mjs")).href + `?t=${Date.now()}`);
          const indexPath = join(outDir, "index.html");
          const home = renderHome();
          const criticalCss = await buildHomeCriticalCss(home, config.root);
          const html = injectHomeCriticalCss(injectHome(readFileSync(indexPath, "utf8"), home), criticalCss);
          writeFileSync(indexPath, html);
          console.log("[prerender-home] home estática pronta");
        } finally {
          rmSync(ssrDir, { recursive: true, force: true });
        }
      },
    },
  };
}
