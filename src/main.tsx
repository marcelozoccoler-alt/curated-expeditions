import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import "./i18n/config";

const root = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

// Na home publicada o topo já vem pronto no HTML (scripts/prerender-home.ts) e o
// React o assume sem redesenhar. Nas demais páginas, renderização normal.
if (root.hasAttribute("data-home")) {
  hydrateRoot(root, app, {
    // As partes sob demanda (avisos e seções abaixo da dobra) são esperadas aqui.
    onRecoverableError: (error) => {
      if (import.meta.env.DEV) console.warn(error);
    },
  });
} else {
  createRoot(root).render(app);
}
