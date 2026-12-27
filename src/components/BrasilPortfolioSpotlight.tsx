import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HOME_PORTFOLIO, HOME_PORTFOLIO_HIGHLIGHTS, homePlacePath } from "@/lib/brasilPortfolioHome";

/** Lightweight links to the existing collection; never imports the full itinerary data. */
export const BrasilPortfolioSpotlight = () => (
  <section aria-label="Conheça o Portfólio Brasil" className="bg-muted/50 border-y border-gold/30">
    <div className="container-editorial py-8 md:py-10">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-caption text-gold mb-2">Portfólio Brasil · Create Travel</p>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground">Sua próxima viagem também pode ser pelo Brasil</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Explore {HOME_PORTFOLIO.trips} pacotes e roteiros em {HOME_PORTFOLIO.places} lugares de {HOME_PORTFOLIO.states} estados.
            Consulte o dia a dia, as hospedagens e as opções para personalizar sua viagem.
          </p>
        </div>
        <Link to="/roteiros-brasil" className="btn-accent inline-flex items-center justify-center gap-2 shrink-0">
          Conhecer o Portfólio Brasil <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <nav aria-label="Destaques do Portfólio Brasil" className="mt-5 flex flex-wrap gap-3">
        {HOME_PORTFOLIO_HIGHLIGHTS.map((place) => (
          <Link key={place.slug} to={homePlacePath(place.slug)} className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground hover:border-gold transition-colors">
            Pacotes em {place.name}
          </Link>
        ))}
      </nav>
    </div>
  </section>
);