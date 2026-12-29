import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const EMPTY_ROOT = '<div id="root"></div>';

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
          writeFileSync(indexPath, injectHome(readFileSync(indexPath, "utf8"), renderHome()));
          console.log("[prerender-home] home estática pronta");
        } finally {
          rmSync(ssrDir, { recursive: true, force: true });
        }
      },
    },
  };
}
