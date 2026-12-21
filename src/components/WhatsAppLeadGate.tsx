import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
export { openWhatsAppUrl, openWhatsAppMessage } from "@/lib/whatsappRuntime";

const WhatsAppLeadDialog = lazy(() =>
  import("@/components/WhatsAppLeadDialog").then((module) => ({
    default: module.WhatsAppLeadDialog,
  }))
);

/**
 * Intercepta os cliques em qualquer link wa.me do site (exceto o botão
 * flutuante e links marcados com data-no-gate). O formulário completo só é
 * carregado quando o visitante realmente abre o pré-briefing.
 */
export const WhatsAppLeadGate = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [targetUrl, setTargetUrl] = useState<string | null>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (!/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return;
      if (anchor.dataset.noGate !== undefined) return;
      if (anchor.classList.contains("whatsapp-float")) return;
      if (anchor.closest(".whatsapp-float")) return;

      event.preventDefault();
      event.stopPropagation();
      setTargetUrl(href);
      setHasOpened(true);
      setOpen(true);
    };
    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, []);

  if (!hasOpened) return null;

  return (
    <Suspense fallback={null}>
      <WhatsAppLeadDialog
        open={open}
        onOpenChange={setOpen}
        targetUrl={targetUrl}
        pathname={location.pathname}
      />
    </Suspense>
  );
};
