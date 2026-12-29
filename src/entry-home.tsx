import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import type { ReactNode } from "react";
import App from "./App";
import "./i18n/config";

const HomeRouter = ({ children }: { children: ReactNode }) => <StaticRouter location="/">{children}</StaticRouter>;

/** Usado só no build: HTML da primeira tela da home, com a mesma árvore do navegador. */
export const renderHome = () =>
  renderToString(
    <HelmetProvider>
      <App Router={HomeRouter} />
    </HelmetProvider>,
  );
