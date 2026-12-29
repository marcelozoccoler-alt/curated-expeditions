import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import pt from "./locales/pt.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import it from "./locales/it.json";
import de from "./locales/de.json";

export const SUPPORTED_LANGS = [
  "pt",
  "en",
  "es",
  "it",
  "de",
  "ja",
  "ko",
  "zh",
  "ar",
  "he",
] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

/**
 * Languages with fully translated editorial content (biomes, destinations,
 * conservation copy, incoming hero, etc.). Newer UI-supported languages
 * without their own translations fall back to English at the content layer.
 */
export const CONTENT_LANGS = ["pt", "en", "es", "it", "de"] as const;
export type ContentLang = (typeof CONTENT_LANGS)[number];

/** Map any UI Lang to a ContentLang. */
export const toContentLang = (lang: Lang): ContentLang =>
  (CONTENT_LANGS as readonly string[]).includes(lang)
    ? (lang as ContentLang)
    : "en";

export const LANG_LABELS: Record<Lang, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
  it: "Italiano",
  de: "Deutsch",
  ja: "日本語",
  ko: "한국어",
  zh: "中文",
  ar: "العربية",
  he: "עברית",
};

export const LANG_FLAGS: Record<Lang, string> = {
  pt: "🇧🇷",
  en: "🇬🇧",
  es: "🇪🇸",
  it: "🇮🇹",
  de: "🇩🇪",
  ja: "🇯🇵",
  ko: "🇰🇷",
  zh: "🇨🇳",
  ar: "🇦🇪",
  he: "🇮🇱",
};

/** Right-to-left languages */
export const RTL_LANGS: readonly Lang[] = ["ar", "he"];

/** @deprecated Kept for backward compatibility. */
export const UI_EXTRA_LANGS: readonly { id: string; label: string; flag: string; routeTo: string }[] = [];


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
      es: { translation: es },
      it: { translation: it },
      de: { translation: de },
    },
    // A home é sempre em português: fixar aqui mantém o texto igual ao da
    // versão estática e evita a troca visível de idioma na abertura.
    lng: typeof window === "undefined" || window.location.pathname === "/" ? "pt" : undefined,
    fallbackLng: "pt",
    supportedLngs: SUPPORTED_LANGS as unknown as string[],
    interpolation: { escapeValue: false },
    detection: {
      order: ["path", "localStorage", "navigator"],
      lookupFromPathIndex: 0,
      caches: ["localStorage"],
    },
  });

export default i18n;
