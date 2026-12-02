import thumbnail from "@/assets/films/capitais-imperiais-youtube.jpg.asset.json";

export const CAPITAIS_FILM = {
  title: "Capitais Imperiais — uma viagem em grupo Create Travel",
  description: "Momentos reais da viagem da Create Travel por Budapeste, Viena, Praga e Istambul em outubro de 2026: cultura, paisagens e encontros que permanecem depois da volta.",
  watchUrl: "https://www.youtube.com/watch?v=RY0xYv0RZK4",
  embedUrl: "https://www.youtube-nocookie.com/embed/RY0xYv0RZK4?autoplay=0&rel=0",
  thumbnailUrl: thumbnail.url,
};

export const capitaisFilmJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: CAPITAIS_FILM.title,
  description: CAPITAIS_FILM.description,
  thumbnailUrl: `https://createtravel.tur.br${CAPITAIS_FILM.thumbnailUrl}`,
  uploadDate: "2026-12-02",
  duration: "PT12M48S",
  embedUrl: CAPITAIS_FILM.embedUrl,
  url: CAPITAIS_FILM.watchUrl,
  inLanguage: "pt-BR",
  publisher: { "@type": "Organization", name: "Create Travel" },
};