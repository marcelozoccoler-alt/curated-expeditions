import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAPITAIS_FILM } from "@/lib/capitaisFilm";

export function CapitaisFilm({ context = "groups" }: { context?: "groups" | "book" }) {
  const [opened, setOpened] = useState(false);

  return (
    <section aria-labelledby="capitais-film-heading" className="py-12 sm:py-16 bg-background border-y border-border">
      <div className="container-editorial max-w-5xl">
        <p className="text-caption text-gold mb-3">Create Travel · Histórias de viagem</p>
        <h2 id="capitais-film-heading" className="font-serif text-3xl sm:text-4xl text-foreground leading-tight">Capitais Imperiais, pelas nossas lentes</h2>
        <p className="text-muted-foreground leading-relaxed mt-4 max-w-3xl">{CAPITAIS_FILM.description}</p>
        <div className="relative mt-7 aspect-video overflow-hidden rounded-lg bg-muted">
          {opened ? (
            <iframe
              src={CAPITAIS_FILM.embedUrl}
              title={CAPITAIS_FILM.title}
              className="absolute inset-0 w-full h-full border-0"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <>
              <img src={CAPITAIS_FILM.thumbnailUrl} alt="Parlamento de Budapeste iluminado à noite, refletido no Danúbio" loading="lazy" width={1280} height={720} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button onClick={() => setOpened(true)} size="lg" className="h-auto py-4 px-6 bg-primary text-primary-foreground border border-primary-foreground/30" aria-label="Assistir ao filme Capitais Imperiais">
                  <Play aria-hidden="true" /> Assistir ao filme
                </Button>
              </div>
            </>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-muted-foreground">Budapeste · Viena · Praga · Istambul — 12min48s</span>
          <Button asChild variant="link" className="px-0">
            <a href={CAPITAIS_FILM.watchUrl} target="_blank" rel="noopener noreferrer">Ver no YouTube <ExternalLink aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg" className="whitespace-normal h-auto min-h-11 py-3">
            <a href={context === "groups" ? "#saidas" : "/grupos-guia-brasileiro"}>Conhecer os próximos grupos <ArrowRight aria-hidden="true" /></a>
          </Button>
          {context === "groups" && (
            <Button asChild variant="outline" size="lg">
              <Link to="/livro-autoral"><BookOpen aria-hidden="true" /> Ler o livro da viagem</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}