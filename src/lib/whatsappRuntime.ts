import { CONTACT } from "@/lib/types";

/** Abre o WhatsApp de forma resiliente (iframes e in-app browsers). */
export const openWhatsAppUrl = (url: string) => {
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    try {
      window.top!.location.href = url;
    } catch {
      window.location.href = url;
    }
  }
};

export const openWhatsAppMessage = (message: string) =>
  openWhatsAppUrl(
    `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
  );
